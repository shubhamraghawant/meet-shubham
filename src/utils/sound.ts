let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

const PENTATONIC_HZ = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

function scheduleTone(
  ctx: AudioContext,
  frequency: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec = 0,
): void {
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

export function playTone(
  enabled: boolean,
  frequency = 523.25,
  durationSec = 0.08,
  type: OscillatorType = 'sine',
  gainPeak = 0.06,
): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    scheduleTone(ctx, frequency, durationSec, type, gainPeak);
  } catch {
    // Ignore audio context autoplay errors silently.
  }
}

export function playBubblePop(enabled: boolean, index: number): void {
  const note = PENTATONIC_HZ[Math.abs(index) % PENTATONIC_HZ.length];
  playTone(enabled, note, 0.11, 'triangle', 0.075);
}

export function playPacketTick(enabled: boolean, isAlert = false): void {
  if (isAlert) {
    playTone(enabled, 311.13, 0.14, 'sawtooth', 0.045);
    return;
  }
  playTone(enabled, 659.25, 0.055, 'sine', 0.04);
}

export function playSparkChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    scheduleTone(ctx, 523.25, 0.09, 'triangle', 0.055, 0);
    scheduleTone(ctx, 659.25, 0.09, 'triangle', 0.055, 0.055);
    scheduleTone(ctx, 783.99, 0.15, 'triangle', 0.065, 0.115);
  } catch {
    // Ignore audio context autoplay errors silently.
  }
}
