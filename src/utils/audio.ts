/**
 * Audio synthesis utility for realistic, crisp queue notification chimes.
 * Uses Web Audio API oscillator nodes (pure client-side, zero external assets).
 */

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isAudioEnabled(): boolean {
  return soundEnabled;
}

export function toggleAudio(enabled?: boolean): boolean {
  soundEnabled = enabled !== undefined ? enabled : !soundEnabled;
  if (soundEnabled) {
    getAudioContext();
  }
  return soundEnabled;
}

/**
 * Modern 3-note harmonic elevator/airport arrival chime (F#4 -> A4 -> C#5).
 * Crisp, polite, and ambient.
 */
export function playQueueChime(): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = [
      { freq: 739.99, time: 0.0, dur: 0.35, gain: 0.22 }, // F#5
      { freq: 880.00, time: 0.18, dur: 0.35, gain: 0.24 }, // A5
      { freq: 1108.73, time: 0.36, dur: 0.65, gain: 0.26 }, // C#6
    ];

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.7, ctx.currentTime);
    masterGain.connect(ctx.destination);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.time);

      // Smooth attack and decay envelope
      const startTime = ctx.currentTime + n.time;
      noteGain.gain.setValueAtTime(0.001, startTime);
      noteGain.gain.exponentialRampToValueAtTime(n.gain, startTime + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + n.dur);

      osc.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(startTime);
      osc.stop(startTime + n.dur);
    });
  } catch {
    // Graceful fallback if audio context fails
  }
}

/**
 * Short soft affirmative ping for button clicks and timer updates
 */
export function playSoftPing(): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, ctx.currentTime); // B5

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // Ignore
  }
}
