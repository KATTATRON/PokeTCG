// Synthesized Web Audio API + Preloaded Base64 PCM WAV HTMLAudioElement sound effects
// Cues:
// - playPackRip: crisp foil tear + metallic crinkle shimmer
// - playCardSwipe: soft tactile cardstock whoosh/flick
// - playHitPull: celebratory chime scaled by hit tier (rare / holo / chase)
//
// Hardened for iOS Safari, iOS Standalone Web App, and Android Chrome across
// switching browser tabs, switching apps, and locking/unlocking the phone:
// 1. Registered at startup via attachGlobalAudioUnlock() in main.tsx.
// 2. Disposes stale pre-background AudioContexts on hidden/pagehide/freeze and
//    recreates a fresh AudioContext cleanly on the next user interaction.
// 3. Never stalls newly recreated AudioContexts behind a 110ms verification delay;
//    schedules immediately when running or right as resume() resolves, with preloaded
//    PCM WAV HTMLAudioElement fallback if Web Audio cannot resume.

const SOUND_ENABLED_KEY = 'poketcg_sound_enabled';

type CueName = 'rip' | 'swipe' | 'rare' | 'holo' | 'chase';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let activeResumePromise: Promise<void> | null = null;
let audioVerifiedTicking = false;
let audioTrustedFromGesture = false;
let createdAfterForeground = false;
let verifyTimerId: number | null = null;
let needsAudioRecovery = false;
let wasBackgrounded = false;
let listenersAttached = false;

let persistentSilentAudio: HTMLAudioElement | null = null;
let hitAudio: HTMLAudioElement | null = null;
let hitAudioUnlocked = false;
let lastSwipePlayedAt = 0;

const wavDataUriCache: Partial<Record<CueName, string>> = {};
const sfxAudioPools: Partial<Record<CueName, HTMLAudioElement[]>> = {};
const sfxPoolCursor: Partial<Record<CueName, number>> = {};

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
// Base64 16-bit PCM WAV Synthesizer (zero network/blob issues)
// ============================================================
function encodeMonoWavDataUri(samples: Float32Array, sampleRate = 22050): string {
  const byteLength = 44 + samples.length * 2;
  const bytes = new Uint8Array(byteLength);
  const view = new DataView(bytes.buffer);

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

  let binary = '';
  const chunkSize = 8192;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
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

function getCueWavDataUri(cue: CueName): string | null {
  const cached = wavDataUriCache[cue];
  if (cached) return cached;
  if (typeof btoa === 'undefined') return null;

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
    const uri = encodeMonoWavDataUri(samples, sr);
    wavDataUriCache[cue] = uri;
    return uri;
  } catch {
    return null;
  }
}

function getPooledAudioElement(cue: CueName): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null;
  const uri = getCueWavDataUri(cue);
  if (!uri) return null;

  let pool = sfxAudioPools[cue];
  if (!pool) {
    const size = cue === 'swipe' ? 3 : 2;
    pool = Array.from({ length: size }, () => {
      const el = new Audio(uri);
      el.setAttribute('playsinline', 'true');
      el.preload = 'auto';
      el.volume = 0.85;
      try {
        el.load();
      } catch {
        // Ignore preload error
      }
      return el;
    });
    sfxAudioPools[cue] = pool;
    sfxPoolCursor[cue] = 0;
  }

  const idx = sfxPoolCursor[cue] ?? 0;
  sfxPoolCursor[cue] = (idx + 1) % pool.length;
  return pool[idx];
}

function safeRewindAndPlay(el: HTMLAudioElement): void {
  try {
    el.pause();
  } catch {
    // Ignore pause errors
  }
  // Never set currentTime = 0 while readyState === 0 (throws InvalidStateError on iOS Safari)
  if (el.readyState > 0) {
    try {
      el.currentTime = 0;
    } catch {
      // Ignore seek errors on streaming/unloaded media
    }
  }
  el.volume = 0.85;
  try {
    const p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  } catch {
    // Ignore play errors
  }
}

function playCueViaHtmlAudio(cue: CueName, isDelayedEffect: boolean): void {
  if (typeof Audio === 'undefined') return;
  const nowMs = Date.now();
  if (cue === 'swipe' && nowMs - lastSwipePlayedAt < 45) return;
  if (cue === 'swipe') lastSwipePlayedAt = nowMs;

  if (isDelayedEffect && hitAudio && hitAudioUnlocked) {
    const uri = getCueWavDataUri(cue);
    if (uri) {
      try {
        hitAudio.pause();
        if (hitAudio.src !== uri) {
          hitAudio.src = uri;
          hitAudio.load();
        } else if (hitAudio.readyState > 0) {
          hitAudio.currentTime = 0;
        }
        hitAudio.volume = 0.85;
        const p = hitAudio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
        return;
      } catch {
        // Fallback to pool below
      }
    }
  }

  const el = getPooledAudioElement(cue);
  if (el) {
    safeRewindAndPlay(el);
  }
}

// ============================================================
// Web Audio Lifecycle & Clock Freeze Detection
// ============================================================
function closeStaleContext(): void {
  if (verifyTimerId !== null) {
    window.clearTimeout(verifyTimerId);
    verifyTimerId = null;
  }
  activeResumePromise = null;
  audioVerifiedTicking = false;
  audioTrustedFromGesture = false;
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
      audioVerifiedTicking = false;
      audioTrustedFromGesture = false;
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
  createdAfterForeground = true;
  activeResumePromise = null;
  ctx.onstatechange = () => {
    if (audioCtx !== ctx) return;
    const state = ctx.state as string;
    if (state === 'interrupted' || state === 'suspended' || state === 'closed') {
      audioVerifiedTicking = false;
      audioTrustedFromGesture = false;
      needsAudioRecovery = true;
      if (state === 'interrupted' || state === 'closed') {
        wasBackgrounded = true;
        createdAfterForeground = false;
      }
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
    const shouldDisposeStale =
      state === 'closed' ||
      state === 'interrupted' ||
      (recreateIfNeeded &&
        (!createdAfterForeground ||
          wasBackgrounded ||
          (needsAudioRecovery && !audioVerifiedTicking && state !== 'running')));
    if (shouldDisposeStale) {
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
    getPooledAudioElement('swipe');
    getPooledAudioElement('rip');

    if (!persistentSilentAudio) {
      persistentSilentAudio = new Audio(SILENT_WAV_DATA_URI);
      persistentSilentAudio.setAttribute('playsinline', 'true');
      persistentSilentAudio.preload = 'auto';
      persistentSilentAudio.volume = 0.01;
    }
    if (persistentSilentAudio.readyState > 0) {
      try {
        persistentSilentAudio.currentTime = 0;
      } catch {
        // Ignore
      }
    }
    const p1 = persistentSilentAudio.play();
    if (p1 && typeof p1.catch === 'function') p1.catch(() => {});

    if (!hitAudioUnlocked) {
      if (!hitAudio) {
        hitAudio = new Audio(SILENT_WAV_DATA_URI);
        hitAudio.setAttribute('playsinline', 'true');
        hitAudio.preload = 'auto';
      } else {
        hitAudio.src = SILENT_WAV_DATA_URI;
      }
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

function ensureResumeStarted(ctx: AudioContext): Promise<void> {
  if ((ctx.state as string) === 'running') {
    return Promise.resolve();
  }
  if (activeResumePromise) {
    return activeResumePromise;
  }
  try {
    const p = ctx
      .resume()
      .then(() => {
        if (audioCtx === ctx && (ctx.state as string) === 'running') {
          playSilentBuffer(ctx);
          scheduleClockVerification(ctx);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (activeResumePromise === p) {
          activeResumePromise = null;
        }
      });
    activeResumePromise = p;
    return p;
  } catch {
    return Promise.resolve();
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
 * Unlock / recover audio inside user activations (pointerdown / pointerup / touchend / click / keydown).
 * Recreates dead/interrupted AudioContexts after tab or app switches and primes fallback audio channels.
 */
export function unlockAudio(
  fromUserActivation = true,
  primeFallbackMedia = true
): AudioContext | null {
  configureAudioSession();

  if (
    fromUserActivation &&
    primeFallbackMedia &&
    (!hitAudioUnlocked || needsAudioRecovery || wasBackgrounded)
  ) {
    primeHtmlAudioElements();
  }

  const shouldRecreate =
    fromUserActivation && (wasBackgrounded || needsAudioRecovery);
  const ctx = getAudioContext(shouldRecreate);
  if (!ctx) return null;

  const state = ctx.state as string;
  if (fromUserActivation) {
    audioTrustedFromGesture = true;
    wasBackgrounded = false;
    if (state !== 'running') {
      void ensureResumeStarted(ctx);
    } else if (!audioVerifiedTicking || needsAudioRecovery) {
      playSilentBuffer(ctx);
      scheduleClockVerification(ctx);
    }
  }

  return ctx;
}

/**
 * Attaches lifecycle and gesture listeners once so audio recovers reliably after
 * switching browser tabs, switching apps on mobile, or locking/reopening the screen.
 */
export function attachGlobalAudioUnlock(): void {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  const handleLightActivation = () => {
    unlockAudio(true, false);
  };

  const handleFullActivation = () => {
    unlockAudio(true, true);
  };

  const markBackgroundedOrSwitched = () => {
    audioVerifiedTicking = false;
    audioTrustedFromGesture = false;
    createdAfterForeground = false;
    hitAudioUnlocked = false;
    needsAudioRecovery = true;
    wasBackgrounded = true;
    // Dispose pre-background AudioContext so next tap builds a fresh CoreAudio/AudioTrack graph
    closeStaleContext();
  };

  const handleSoftBlur = () => {
    audioVerifiedTicking = false;
    audioTrustedFromGesture = false;
    createdAfterForeground = false;
    needsAudioRecovery = true;
  };

  const handleForegroundReturn = () => {
    needsAudioRecovery = true;
    audioVerifiedTicking = false;
    audioTrustedFromGesture = false;
    createdAfterForeground = false;
    hitAudioUnlocked = false;
    configureAudioSession();
    // On Android Chrome & Desktop, proactively attempt resume if a context exists
    if (audioCtx && (audioCtx.state as string) === 'suspended') {
      void ensureResumeStarted(audioCtx);
    }
  };

  // Capture-phase listeners run BEFORE React handlers (covering taps, card drags, swipes, and key presses)
  window.addEventListener('pointerdown', handleLightActivation, { passive: true, capture: true });
  window.addEventListener('touchstart', handleLightActivation, { passive: true, capture: true });
  window.addEventListener('pointerup', handleFullActivation, { passive: true, capture: true });
  window.addEventListener('touchend', handleFullActivation, { passive: true, capture: true });
  window.addEventListener('mousedown', handleFullActivation, { passive: true, capture: true });
  window.addEventListener('click', handleFullActivation, { passive: true, capture: true });
  window.addEventListener('keydown', handleFullActivation, { passive: true, capture: true });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      markBackgroundedOrSwitched();
    } else if (document.visibilityState === 'visible') {
      handleForegroundReturn();
    }
  });

  window.addEventListener('pagehide', markBackgroundedOrSwitched);
  window.addEventListener('freeze' as keyof WindowEventMap, markBackgroundedOrSwitched);
  window.addEventListener('pageshow', handleForegroundReturn);
  window.addEventListener('resume' as keyof WindowEventMap, handleForegroundReturn);
  window.addEventListener('focus', handleForegroundReturn);
  window.addEventListener('blur', handleSoftBlur);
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

function playCue(
  cue: CueName,
  fromUserActivation: boolean,
  isDelayedEffect: boolean,
  scheduleWebAudio: (ctx: AudioContext) => void
): void {
  const ctx = unlockAudio(fromUserActivation);
  if (ctx) {
    const state = ctx.state as string;
    if (state === 'running' && (audioVerifiedTicking || audioTrustedFromGesture)) {
      try {
        scheduleWebAudio(ctx);
        return;
      } catch {
        // Fallback below
      }
    } else if (state === 'suspended' && (fromUserActivation || audioTrustedFromGesture || activeResumePromise)) {
      let played = false;
      const fallbackTimer = window.setTimeout(() => {
        if (!played) {
          played = true;
          playCueViaHtmlAudio(cue, isDelayedEffect);
        }
      }, 75);

      void ensureResumeStarted(ctx).then(() => {
        if (played) return;
        if (audioCtx === ctx && (ctx.state as string) === 'running') {
          window.clearTimeout(fallbackTimer);
          played = true;
          try {
            scheduleWebAudio(ctx);
          } catch {
            playCueViaHtmlAudio(cue, isDelayedEffect);
          }
        }
      });
      return;
    }
  }

  playCueViaHtmlAudio(cue, isDelayedEffect);
}

/**
 * Plays a realistic foil booster pack rip & metallic crinkle cue.
 */
export function playPackRip(enabled = true): void {
  if (!enabled) return;
  playCue('rip', true, false, schedulePackRipWebAudio);
}

/**
 * Plays a light, tactile cardstock swipe sound when moving between cards.
 */
export function playCardSwipe(enabled = true): void {
  if (!enabled) return;
  const nowMs = Date.now();
  if (nowMs - lastSwipePlayedAt < 45) return;
  lastSwipePlayedAt = nowMs;
  playCue('swipe', true, false, scheduleCardSwipeWebAudio);
}

/**
 * Plays a celebratory audio cue when revealing a rare / holo / chase card.
 */
export function playHitPull(
  tier: 'rare' | 'holo' | 'chase',
  enabled = true
): void {
  if (!enabled) return;
  playCue(tier, false, true, (ctx) => scheduleHitPullWebAudio(ctx, tier));
}
