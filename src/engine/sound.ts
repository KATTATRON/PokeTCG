const SOUND_PREF_KEY = 'pokevault_sound_enabled_v1';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export function loadSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(SOUND_PREF_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

/** Call inside a direct user tap/pointerdown handler to unlock iOS Safari AudioContext */
export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

/** Foil pack tearing cue: crisp crinkle + zipper-like foil sweep + low pop */
export function playPackRip(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Foil rip noise burst
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.6, now);
  filter.frequency.setValueAtTime(1400, now);
  filter.frequency.exponentialRampToValueAtTime(3800, now + 0.14);
  filter.frequency.exponentialRampToValueAtTime(1100, now + 0.34);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.16);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.36);

  // 2. Tactile foil pop at start
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);

  oscGain.gain.setValueAtTime(0.22, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);
}

/** Card flip / swipe flick cue: quick crisp cardstock whoosh */
export function playCardSwipe(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Cardstock air whoosh
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.2, now);
  filter.frequency.setValueAtTime(2600, now);
  filter.frequency.exponentialRampToValueAtTime(850, now + 0.09);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.1);

  // Subtle card snap
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.045);

  oscGain.gain.setValueAtTime(0.08, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Hit pull cue: 'rare' chime, 'holo' shimmer arpeggio, or 'chase' fanfare */
export function playHitPull(
  tier: 'rare' | 'holo' | 'chase',
  enabled = true
): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startOffset: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'triangle'
  ) => {
    const t = now + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  };

  if (tier === 'rare') {
    // Clean two-note rare chime (C5 -> G5)
    playNote(523.25, 0, 0.24, 0.12, 'triangle');
    playNote(783.99, 0.08, 0.34, 0.14, 'sine');
    return;
  }

  if (tier === 'holo') {
    // Shimmering ascending Holo arpeggio (C5 - E5 - G5 - B5 - D6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      playNote(f, idx * 0.065, 0.45, 0.13, 'triangle');
      playNote(f * 2, idx * 0.065 + 0.01, 0.3, 0.04, 'sine');
    });
    return;
  }

  // 'chase' (Charizard / Venusaur / Blastoise / God Pack) fanfare!
  const fanfare = [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.51];
  fanfare.forEach((f, idx) => {
    playNote(f, idx * 0.06, 0.65, 0.15, 'triangle');
    playNote(f * 2, idx * 0.06 + 0.015, 0.45, 0.055, 'sine');
  });
}
