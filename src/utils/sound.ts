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
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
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
  playTone(enabled, 523.25, 0.09, 'triangle', 0.055);
  window.setTimeout(() => playTone(enabled, 659.25, 0.09, 'triangle', 0.055), 55);
  window.setTimeout(() => playTone(enabled, 783.99, 0.15, 'triangle', 0.065), 115);
}
