// Synthesized Web Audio API sound effects (zero external audio dependencies)
// Cues:
// - playPackRip: crisp foil tear + metallic crinkle shimmer
// - playCardSwipe: soft tactile cardstock whoosh/flick
// - playHitPull: celebratory chime scaled by hit tier (rare / holo / chase)
//
// Hardened for iOS Safari & Android Chrome tab/app switching:
// Tracks visibilitychange / pagehide / blur / pageshow / AudioContext.onstatechange
// and synchronously refreshes suspended/interrupted/stale contexts on the next tap.

const SOUND_ENABLED_KEY = 'poketcg_sound_enabled';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let audioUnlocked = false;
let silentHtmlAudioUnlocked = false;
let needsAudioRecovery = false;
let wasBackgrounded = false;
let listenersAttached = false;
let persistentSilentAudio: HTMLAudioElement | null = null;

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

function closeStaleContext(): void {
  if (!audioCtx) return;
  const stale = audioCtx;
  audioCtx = null;
  noiseBuffer = null;
  audioUnlocked = false;
  try {
    stale.onstatechange = null;
    if (stale.state !== 'closed') {
      void stale.close().catch(() => {});
    }
  } catch {
    // Ignore close errors on already-disposed contexts
  }
}

function createFreshAudioContext(): AudioContext | null {
  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) return null;

  configureAudioSession();
  const ctx = new AudioCtx();
  ctx.onstatechange = () => {
    const state = ctx.state as string;
    if (state === 'interrupted' || state === 'suspended') {
      audioUnlocked = false;
      needsAudioRecovery = true;
    } else if (state === 'running') {
      audioUnlocked = true;
      needsAudioRecovery = false;
    }
  };
  audioCtx = ctx;
  noiseBuffer = null;
  return ctx;
}

function getAudioContext(recreateIfStale = false): AudioContext | null {
  if (typeof window === 'undefined') return null;

  if (audioCtx) {
    const state = audioCtx.state as string;
    if (
      state === 'closed' ||
      state === 'interrupted' ||
      (recreateIfStale && (wasBackgrounded || state !== 'running'))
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

function triggerSilentHtmlAudio(): void {
  if (typeof Audio === 'undefined') return;
  try {
    if (!persistentSilentAudio) {
      persistentSilentAudio = new Audio(SILENT_WAV_DATA_URI);
      persistentSilentAudio.setAttribute('playsinline', 'true');
      persistentSilentAudio.preload = 'auto';
      persistentSilentAudio.volume = 0.01;
    }
    persistentSilentAudio.currentTime = 0;
    const p = persistentSilentAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        silentHtmlAudioUnlocked = true;
      }).catch(() => {});
    } else {
      silentHtmlAudioUnlocked = true;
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
 * Unlock / recover Web Audio on user interaction (especially iOS Safari & Android Chrome
 * after switching tabs, minimizing, or locking the screen).
 */
export function unlockAudio(fromUserGesture = true): AudioContext | null {
  configureAudioSession();

  if (fromUserGesture && (!silentHtmlAudioUnlocked || needsAudioRecovery || wasBackgrounded)) {
    triggerSilentHtmlAudio();
  }

  const ctx = getAudioContext(fromUserGesture && (wasBackgrounded || needsAudioRecovery));
  if (!ctx) return null;

  const state = ctx.state as string;
  if (fromUserGesture || !audioUnlocked || needsAudioRecovery || state !== 'running') {
    if (state !== 'running') {
      try {
        void ctx.resume().then(() => {
          if ((ctx.state as string) === 'running') {
            audioUnlocked = true;
            needsAudioRecovery = false;
            wasBackgrounded = false;
          }
        }).catch(() => {});
      } catch {
        // Ignore resume errors
      }
    }

    playSilentBuffer(ctx);

    if (fromUserGesture) {
      wasBackgrounded = false;
      if ((ctx.state as string) === 'running') {
        audioUnlocked = true;
        needsAudioRecovery = false;
      }
    }
  }

  return ctx;
}

/**
 * Attaches global gesture and lifecycle listeners once so audio unlocks on first tap
 * and cleanly recovers whenever the player returns from another tab or app on mobile.
 */
export function attachGlobalAudioUnlock(): void {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  const handleGesture = () => {
    unlockAudio(true);
  };

  const markBackgrounded = (hardBackground: boolean) => {
    audioUnlocked = false;
    needsAudioRecovery = true;
    if (hardBackground) {
      wasBackgrounded = true;
      silentHtmlAudioUnlocked = false;
    }
  };

  const attemptForegroundResume = () => {
    needsAudioRecovery = true;
    configureAudioSession();
    if (!audioCtx) return;
    const state = audioCtx.state as string;
    if (state === 'suspended') {
      try {
        void audioCtx.resume().catch(() => {});
      } catch {
        // Wait for next user tap
      }
    }
  };

  // Keep listeners active across the whole session so returning from background always recovers
  window.addEventListener('touchstart', handleGesture, { passive: true, capture: true });
  window.addEventListener('touchend', handleGesture, { passive: true, capture: true });
  window.addEventListener('pointerdown', handleGesture, { passive: true, capture: true });
  window.addEventListener('click', handleGesture, { passive: true, capture: true });
  window.addEventListener('keydown', handleGesture, { passive: true, capture: true });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      markBackgrounded(true);
    } else if (document.visibilityState === 'visible') {
      attemptForegroundResume();
    }
  });

  window.addEventListener('pagehide', () => markBackgrounded(true));
  window.addEventListener('blur', () => markBackgrounded(false));
  window.addEventListener('pageshow', attemptForegroundResume);
  window.addEventListener('focus', attemptForegroundResume);
}

function getPlayableContext(): AudioContext | null {
  const ctx = unlockAudio(true);
  if (!ctx) return null;
  if ((ctx.state as string) !== 'running') {
    try {
      void ctx.resume().catch(() => {});
    } catch {
      // Ignore
    }
  }
  return ctx;
}

/**
 * Plays a realistic foil booster pack rip & metallic crinkle cue.
 */
export function playPackRip(enabled = true): void {
  if (!enabled) return;
  const ctx = getPlayableContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const buffer = getNoiseBuffer(ctx);

    // Layer 1: Crisp foil tear (swept bandpass noise)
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

    // Layer 2: Subtle crisp foil snap transient at the start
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

    // Layer 3: High sparkle pop when pack opens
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
  } catch {
    // Fail silently if audio playback is restricted
  }
}

/**
 * Plays a light, tactile cardstock swipe sound when moving between cards.
 */
export function playCardSwipe(enabled = true): void {
  if (!enabled) return;
  const ctx = getPlayableContext();
  if (!ctx) return;

  try {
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

    // Very soft cardstock thump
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
  } catch {
    // Fail silently
  }
}

/**
 * Plays a celebratory audio cue when revealing a rare / holo / chase card.
 */
export function playHitPull(
  tier: 'rare' | 'holo' | 'chase',
  enabled = true
): void {
  if (!enabled) return;
  const ctx = getPlayableContext();
  if (!ctx) return;

  try {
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
      // Crisp 2-note rare chime (G5 -> B5)
      playNote(783.99, 0, 0.24, 0.1, 'triangle');
      playNote(987.77, 0.08, 0.34, 0.11, 'sine');
    } else if (tier === 'holo') {
      // Bright 3-note Holo fanfare (C5 -> E5 -> G5 -> C6)
      playNote(523.25, 0, 0.22, 0.11, 'triangle');
      playNote(659.25, 0.07, 0.24, 0.11, 'triangle');
      playNote(783.99, 0.14, 0.28, 0.12, 'triangle');
      playNote(1046.5, 0.21, 0.55, 0.13, 'sine');
    } else {
      // Iconic Big Three / Grail Chase fanfare (C5 -> E5 -> G5 -> B5 -> C6 + octave sparkle)
      playNote(523.25, 0, 0.26, 0.12, 'triangle');
      playNote(659.25, 0.06, 0.28, 0.12, 'triangle');
      playNote(783.99, 0.12, 0.3, 0.13, 'triangle');
      playNote(987.77, 0.18, 0.36, 0.13, 'triangle');
      playNote(1046.5, 0.25, 0.72, 0.15, 'sine');
      playNote(1567.98, 0.32, 0.65, 0.09, 'sine');
      playNote(2093.0, 0.4, 0.68, 0.07, 'sine');
    }
  } catch {
    // Fail silently
  }
}
