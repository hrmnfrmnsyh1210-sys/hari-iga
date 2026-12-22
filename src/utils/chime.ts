let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Ignore autoplay restriction silently
    });
  }
  return sharedAudioCtx;
}

// Soft D-major / B-minor music-box pentatonic frequencies (gentle twilight mood)
const CHIME_NOTES = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];

export function playSoftChime(noteIndex?: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const freq =
    noteIndex !== undefined
      ? CHIME_NOTES[Math.abs(noteIndex) % CHIME_NOTES.length]
      : CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.015, now);
  harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

  osc.connect(gain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 2.2);
  harmonic.stop(now + 0.9);
}

export function playArpeggioChord(): void {
  const notes = [0, 2, 3, 5];
  notes.forEach((n, idx) => {
    window.setTimeout(() => playSoftChime(n), idx * 110);
  });
}
