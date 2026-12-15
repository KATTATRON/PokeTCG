// Synthesized Web Audio API + PCM WAV HTMLAudioElement sound effects
// Cues:
// - playPackRip: crisp foil tear + metallic crinkle shimmer
// - playCardSwipe: soft tactile cardstock whoosh/flick
// - playHitPull: celebratory chime scaled by hit tier (rare / holo / chase)
//
// Hardened for iOS Safari, iOS Standalone Web App, and Android Chrome across
// phone screen lock/unlock, app switching, and tab backgrounding:
// 1. Never consumes recovery flags on touchstart/pointerdown (only on WebKit-valid
//    activation events: touchend, pointerup, click, keydown).
// 2. Verifies AudioContext.currentTime is actively advancing after resume() so a
//    frozen post-lock CoreAudio graph is immediately detected and replaced.
// 3. Falls back seamlessly to pre-synthesized 16-bit PCM WAV HTMLAudioElements
//    whenever AudioContext isn't verified ticking (guarantees audio on the very
//    first tap after unlocking a phone!).

const SOUND_ENABLED_KEY = 'poketcg_sound_enabled';

type CueName = 'rip' | 'swipe' | 'rare' | 'holo' | 'chase';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let audioVerifiedTicking = false;
let verifyTimerId: number | null = null;
let needsAudioRecovery = false;
let wasBackgrounded = false;
let listenersAttached = false;

let persistentSilentAudio: HTMLAudioElement | null = null;
let sfxAudio: HTMLAudioElement | null = null;
let hitAudio: HTMLAudioElement | null = null;
let hitAudioUnlocked = false;
let lastWavPlayedAt = 0;

const wavUrlCache: Partial<Record<CueName, string>> = {};

// Tiny 1-sample silent WAV to wake iOS/Android media session on user gesture
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function configureAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  try {
    const nav = navigator as Navigator & {
      audioSession?: { type: string };
    };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Not supported on all browsers
  }
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ||
    null
  );
}

// ============================================================
// 16-bit PCM WAV Synthesizer (zero external files, ~120 KB total)
// ============================================================
function encodeMonoWavBlobUrl(samples: Float32Array, sampleRate = 22050): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

function addToneToBuffer(
  out: Float32Array,
  sampleRate: number,
  freq: number,
  startSec: number,
  durationSec: number,
  volume: number,
  wave: 'sine' | 'triangle' = 'triangle'
): void {
  const startIdx = Math.max(0, Math.floor(startSec * sampleRate));
  const endIdx = Math.min(out.length, Math.floor((startSec + durationSec) * sampleRate));
  const attackSamples = Math.max(1, Math.floor(0.015 * sampleRate));

  for (let i = startIdx; i < endIdx; i++) {
    const t = (i - startIdx) / sampleRate;
    const progress = (i - startIdx) / Math.max(1, endIdx - startIdx);
    const env =
      i - startIdx < attackSamples
        ? (i - startIdx) / attackSamples
        : Math.pow(Math.max(0, 1 - progress), 2.2);
    const phase = (t * freq) % 1;
    const sample =
      wave === 'sine'
        ? Math.sin(2 * Math.PI * freq * t)
        : 4 * Math.abs(phase - 0.5) - 1;
    out[i] += sample * volume * env;
  }
}

function getCueWavUrl(cue: CueName): string | null {
  if (typeof URL === 'undefined' || typeof Blob === 'undefined') return null;
  const cached = wavUrlCache[cue];
  if (cached) return cached;

  const sr = 22050;
  let samples: Float32Array;

  if (cue === 'swipe') {
    samples = new Float32Array(Math.floor(sr * 0.12));
    let lp = 0;
    for (let i = 0; i < samples.length; i++) {
      const t = i / sr;
      const env = t < 0.015 ? t / 0.015 : Math.exp(-(t - 0.015) * 28);
      const n = Math.random() * 2 - 1;
      lp = lp * 0.72 + n * 0.28;
      const thump = Math.sin(2 * Math.PI * (200 - t * 900) * t) * 0.12;
      samples[i] = (lp * 0.35 + thump) * env;
    }
  } else if (cue === 'rip') {
    samples = new Float32Array(Math.floor(sr * 0.42));
    let prev = 0;
    for (let i = 0; i < samples.length; i++) {
      const t = i / sr;
      const env =
        t < 0.025 ? t / 0.025 : t < 0.34 ? Math.exp(-(t - 0.025) * 7.5) : 0;
      const n = Math.random() * 2 - 1;
      const hp = n - prev * 0.65;
      prev = n;
      const snap = t < 0.09 ? Math.sin(2 * Math.PI * (300 - t * 2000) * t) * 0.22 : 0;
      samples[i] = hp * 0.32 * env + snap;
    }
    addToneToBuffer(samples, sr, 1080, 0.16, 0.22, 0.14, 'sine');
  } else if (cue === 'rare') {
    samples = new Float32Array(Math.floor(sr * 0.45));
    addToneToBuffer(samples, sr, 783.99, 0, 0.24, 0.24, 'triangle');
    addToneToBuffer(samples, sr, 987.77, 0.08, 0.34, 0.26, 'sine');
  } else if (cue === 'holo') {
    samples = new Float32Array(Math.floor(sr * 0.78));
    addToneToBuffer(samples, sr, 523.25, 0, 0.22, 0.22, 'triangle');
    addToneToBuffer(samples, sr, 659.25, 0.07, 0.24, 0.22, 'triangle');
    addToneToBuffer(samples, sr, 783.99, 0.14, 0.28, 0.24, 'triangle');
    addToneToBuffer(samples, sr, 1046.5, 0.21, 0.55, 0.28, 'sine');
  } else {
    samples = new Float32Array(Math.floor(sr * 1.12));
    addToneToBuffer(samples, sr, 523.25, 0, 0.26, 0.22, 'triangle');
    addToneToBuffer(samples, sr, 659.25, 0.06, 0.28, 0.22, 'triangle');
    addToneToBuffer(samples, sr, 783.99, 0.12, 0.3, 0.24, 'triangle');
    addToneToBuffer(samples, sr, 987.77, 0.18, 0.36, 0.24, 'triangle');
    addToneToBuffer(samples, sr, 1046.5, 0.25, 0.72, 0.28, 'sine');
    addToneToBuffer(samples, sr, 1567.98, 0.32, 0.65, 0.18, 'sine');
    addToneToBuffer(samples, sr, 2093.0, 0.4, 0.68, 0.14, 'sine');
  }

  try {
    const url = encodeMonoWavBlobUrl(samples, sr);
    wavUrlCache[cue] = url;
    return url;
  } catch {
    return null;
  }
}

function playCueViaHtmlAudio(cue: CueName, isDelayedEffect: boolean): void {
  if (typeof Audio === 'undefined') return;
  const nowMs = Date.now();
  if (cue === 'swipe' && nowMs - lastWavPlayedAt < 50) return;
  lastWavPlayedAt = nowMs;

  const url = getCueWavUrl(cue);
  if (!url) return;

  try {
    let target: HTMLAudioElement;
    if (isDelayedEffect) {
      if (!hitAudio) {
        hitAudio = new Audio();
        hitAudio.setAttribute('playsinline', 'true');
      }
      target = hitAudio;
    } else {
      if (!sfxAudio) {
        sfxAudio = new Audio();
        sfxAudio.setAttribute('playsinline', 'true');
      }
      target = sfxAudio;
    }

    target.pause();
    target.src = url;
    target.currentTime = 0;
    target.volume = 0.85;
    const p = target.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  } catch {
    // Ignore playback errors
  }
}

// ============================================================
// Web Audio Lifecycle & Freeze Detection
// ============================================================
function closeStaleContext(): void {
  if (verifyTimerId !== null) {
    window.clearTimeout(verifyTimerId);
    verifyTimerId = null;
  }
  audioVerifiedTicking = false;
  if (!audioCtx) return;
  const stale = audioCtx;
  audioCtx = null;
  noiseBuffer = null;
  try {
    stale.onstatechange = null;
    if (stale.state !== 'closed') {
      void stale.close().catch(() => {});
    }
  } catch {
    // Ignore close errors
  }
}

function scheduleClockVerification(ctx: AudioContext): void {
  if (verifyTimerId !== null) {
    window.clearTimeout(verifyTimerId);
  }
  const t0 = ctx.currentTime;
  verifyTimerId = window.setTimeout(() => {
    verifyTimerId = null;
    if (audioCtx !== ctx) return;
    if ((ctx.state as string) === 'running' && ctx.currentTime > t0 + 0.01) {
      audioVerifiedTicking = true;
      needsAudioRecovery = false;
      wasBackgrounded = false;
    } else {
      // Context stayed suspended or CoreAudio clock froze after phone lock
      audioVerifiedTicking = false;
      needsAudioRecovery = true;
    }
  }, 110);
}

function createFreshAudioContext(): AudioContext | null {
  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) return null;

  configureAudioSession();
  const ctx = new AudioCtx();
  audioVerifiedTicking = false;
  ctx.onstatechange = () => {
    const state = ctx.state as string;
    if (state === 'interrupted' || state === 'suspended' || state === 'closed') {
      audioVerifiedTicking = false;
      needsAudioRecovery = true;
    } else if (state === 'running') {
      scheduleClockVerification(ctx);
    }
  };
  audioCtx = ctx;
  noiseBuffer = null;
  return ctx;
}

function getAudioContext(recreateIfNeeded = false): AudioContext | null {
  if (typeof window === 'undefined') return null;

  if (audioCtx) {
    const state = audioCtx.state as string;
    if (
      state === 'closed' ||
      state === 'interrupted' ||
      (recreateIfNeeded && (wasBackgrounded || (needsAudioRecovery && !audioVerifiedTicking)))
    ) {
      closeStaleContext();
    }
  }

  if (!audioCtx) {
    try {
      return createFreshAudioContext();
    } catch {
      return null;
    }
  }

  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.5);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function playSilentBuffer(ctx: AudioContext): void {
  try {
    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Ignore
  }
}

function primeHtmlAudioElements(): void {
  if (typeof Audio === 'undefined') return;
  try {
    if (!persistentSilentAudio) {
      persistentSilentAudio = new Audio(SILENT_WAV_DATA_URI);
      persistentSilentAudio.setAttribute('playsinline', 'true');
      persistentSilentAudio.preload = 'auto';
      persistentSilentAudio.volume = 0.01;
    }
    persistentSilentAudio.currentTime = 0;
    const p1 = persistentSilentAudio.play();
    if (p1 && typeof p1.catch === 'function') p1.catch(() => {});

    if (!hitAudioUnlocked) {
      if (!hitAudio) {
        hitAudio = new Audio();
        hitAudio.setAttribute('playsinline', 'true');
      }
      hitAudio.src = SILENT_WAV_DATA_URI;
      hitAudio.volume = 0.01;
      const p2 = hitAudio.play();
      if (p2 && typeof p2.then === 'function') {
        p2.then(() => {
          hitAudioUnlocked = true;
        }).catch(() => {});
      } else {
        hitAudioUnlocked = true;
      }
    }
  } catch {
    // Ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const saved = localStorage.getItem(SOUND_ENABLED_KEY);
    if (saved === null) return true;
    return saved === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
  } catch {
    // Ignore storage failures
  }
}

/**
 * Unlock / recover audio inside a real user activation (touchend / pointerup / click / keydown).
 * Recreates dead/interrupted AudioContexts and re-primes HTMLAudioElement channels after phone lock.
 */
export function unlockAudio(fromUserActivation = true): AudioContext | null {
  configureAudioSession();

  if (fromUserActivation && (!hitAudioUnlocked || needsAudioRecovery || wasBackgrounded)) {
    primeHtmlAudioElements();
  }

  const ctx = getAudioContext(fromUserActivation && (wasBackgrounded || needsAudioRecovery));
  if (!ctx) return null;

  const state = ctx.state as string;
  if (fromUserActivation && (state !== 'running' || !audioVerifiedTicking || needsAudioRecovery)) {
    if (state !== 'running') {
      try {
        void ctx
          .resume()
          .then(() => {
            if (audioCtx === ctx && (ctx.state as string) === 'running') {
              playSilentBuffer(ctx);
              scheduleClockVerification(ctx);
            }
          })
          .catch(() => {});
      } catch {
        // Ignore resume errors
      }
    } else {
      playSilentBuffer(ctx);
      scheduleClockVerification(ctx);
    }
  }

  if (fromUserActivation) {
    wasBackgrounded = false;
  }

  return ctx;
}

/**
 * Attaches lifecycle and gesture listeners once so audio recovers reliably after
 * locking/reopening the phone screen, switching apps, or changing tabs.
 */
export function attachGlobalAudioUnlock(): void {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  const handleActivation = () => {
    unlockAudio(true);
  };

  const markPhoneLockedOrHidden = () => {
    audioVerifiedTicking = false;
    hitAudioUnlocked = false;
    needsAudioRecovery = true;
    wasBackgrounded = true;
    // Proactively dispose pre-lock AudioContext so next tap builds a clean CoreAudio graph
    closeStaleContext();
  };

  const handleForegroundReturn = () => {
    needsAudioRecovery = true;
    audioVerifiedTicking = false;
    configureAudioSession();
  };

  // Only bind WebKit-valid user activation events (NOT touchstart/pointerdown)
  window.addEventListener('touchend', handleActivation, { passive: true, capture: true });
  window.addEventListener('pointerup', handleActivation, { passive: true, capture: true });
  window.addEventListener('click', handleActivation, { passive: true, capture: true });
  window.addEventListener('keydown', handleActivation, { passive: true, capture: true });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      markPhoneLockedOrHidden();
    } else if (document.visibilityState === 'visible') {
      handleForegroundReturn();
    }
  });

  window.addEventListener('pagehide', markPhoneLockedOrHidden);
  window.addEventListener('freeze' as keyof WindowEventMap, markPhoneLockedOrHidden);
  window.addEventListener('pageshow', handleForegroundReturn);
  window.addEventListener('resume' as keyof WindowEventMap, handleForegroundReturn);
  window.addEventListener('focus', handleForegroundReturn);
  window.addEventListener('blur', () => {
    if (document.visibilityState === 'hidden') {
      markPhoneLockedOrHidden();
    } else {
      needsAudioRecovery = true;
    }
  });
}

function schedulePackRipWebAudio(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const buffer = getNoiseBuffer(ctx);

  const tearSrc = ctx.createBufferSource();
  tearSrc.buffer = buffer;

  const tearFilter = ctx.createBiquadFilter();
  tearFilter.type = 'bandpass';
  tearFilter.frequency.setValueAtTime(1400, now);
  tearFilter.frequency.exponentialRampToValueAtTime(5400, now + 0.16);
  tearFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.3);
  tearFilter.Q.setValueAtTime(2.6, now);

  const tearGain = ctx.createGain();
  tearGain.gain.setValueAtTime(0.001, now);
  tearGain.gain.linearRampToValueAtTime(0.28, now + 0.025);
  tearGain.gain.exponentialRampToValueAtTime(0.14, now + 0.17);
  tearGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  tearSrc.connect(tearFilter);
  tearFilter.connect(tearGain);
  tearGain.connect(ctx.destination);
  tearSrc.start(now);
  tearSrc.stop(now + 0.35);

  const snapOsc = ctx.createOscillator();
  snapOsc.type = 'triangle';
  snapOsc.frequency.setValueAtTime(320, now);
  snapOsc.frequency.exponentialRampToValueAtTime(95, now + 0.08);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.18, now);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  snapOsc.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapOsc.start(now);
  snapOsc.stop(now + 0.1);

  const shimmerOsc = ctx.createOscillator();
  shimmerOsc.type = 'sine';
  shimmerOsc.frequency.setValueAtTime(880, now + 0.16);
  shimmerOsc.frequency.exponentialRampToValueAtTime(1320, now + 0.32);

  const shimmerGain = ctx.createGain();
  shimmerGain.gain.setValueAtTime(0.001, now + 0.16);
  shimmerGain.gain.linearRampToValueAtTime(0.08, now + 0.2);
  shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

  shimmerOsc.connect(shimmerGain);
  shimmerGain.connect(ctx.destination);
  shimmerOsc.start(now + 0.16);
  shimmerOsc.stop(now + 0.42);
}

function scheduleCardSwipeWebAudio(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const buffer = getNoiseBuffer(ctx);

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(2800, now + 0.08);
  filter.Q.setValueAtTime(1.8, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.11);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.055);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.05, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

function scheduleHitPullWebAudio(
  ctx: AudioContext,
  tier: 'rare' | 'holo' | 'chase'
): void {
  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startOffset: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'triangle'
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);

    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.linearRampToValueAtTime(volume, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (tier === 'rare') {
    playNote(783.99, 0, 0.24, 0.1, 'triangle');
    playNote(987.77, 0.08, 0.34, 0.11, 'sine');
  } else if (tier === 'holo') {
    playNote(523.25, 0, 0.22, 0.11, 'triangle');
    playNote(659.25, 0.07, 0.24, 0.11, 'triangle');
    playNote(783.99, 0.14, 0.28, 0.12, 'triangle');
    playNote(1046.5, 0.21, 0.55, 0.13, 'sine');
  } else {
    playNote(523.25, 0, 0.26, 0.12, 'triangle');
    playNote(659.25, 0.06, 0.28, 0.12, 'triangle');
    playNote(783.99, 0.12, 0.3, 0.13, 'triangle');
    playNote(987.77, 0.18, 0.36, 0.13, 'triangle');
    playNote(1046.5, 0.25, 0.72, 0.15, 'sine');
    playNote(1567.98, 0.32, 0.65, 0.09, 'sine');
    playNote(2093.0, 0.4, 0.68, 0.07, 'sine');
  }
}

/**
 * Plays a realistic foil booster pack rip & metallic crinkle cue.
 */
export function playPackRip(enabled = true): void {
  if (!enabled) return;
  const ctx = unlockAudio(true);

  if (ctx && (ctx.state as string) === 'running' && audioVerifiedTicking) {
    try {
      schedulePackRipWebAudio(ctx);
      return;
    } catch {
      // Fallback below
    }
  }

  playCueViaHtmlAudio('rip', false);
}

/**
 * Plays a light, tactile cardstock swipe sound when moving between cards.
 */
export function playCardSwipe(enabled = true): void {
  if (!enabled) return;
  const ctx = unlockAudio(true);

  if (ctx && (ctx.state as string) === 'running' && audioVerifiedTicking) {
    try {
      scheduleCardSwipeWebAudio(ctx);
      return;
    } catch {
      // Fallback below
    }
  }

  playCueViaHtmlAudio('swipe', false);
}

/**
 * Plays a celebratory audio cue when revealing a rare / holo / chase card.
 */
export function playHitPull(
  tier: 'rare' | 'holo' | 'chase',
  enabled = true
): void {
  if (!enabled) return;
  const ctx = unlockAudio(false);

  if (ctx && (ctx.state as string) === 'running' && audioVerifiedTicking) {
    try {
      scheduleHitPullWebAudio(ctx, tier);
      return;
    } catch {
      // Fallback below
    }
  }

  playCueViaHtmlAudio(tier, true);
}
