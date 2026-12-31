/**
 * Purpose: Bibliochamp synthesized sound — ambient pad soundtrack and game
 * effects (correct, wrong, pass, steal, tick, countdown, win fanfare, lose
 * tone, championship stinger) generated with WebAudio, no audio files.
 * Why: zero-asset majestic sound that is autoplay-safe (the AudioContext is
 * only created/resumed from a user gesture) with persisted mute and volume.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
// No imports: this module talks only to the WebAudio and storage platform APIs.

// ===== Constants =====
export const SOUND_SETTINGS_KEY = "bibliochamp.sound"; // localStorage key for mute/volume.
export const DEFAULT_VOLUME = 0.7; // Comfortable default master volume (0..1).
export const SOUNDTRACK_CHORD_SECONDS = 6; // Each pad chord sustains this long.
export const SOUNDTRACK_GAIN = 0.05; // Pad sits quietly under the game.
/** Midnight pad progression: Dm9 – Bbmaj7 – Fmaj7 – A7sus (frequencies in Hz). */
export const SOUNDTRACK_CHORDS: readonly (readonly number[])[] = [
  [146.83, 220.0, 261.63, 329.63], // D3 A3 C4 E4 (Dm9 colour).
  [116.54, 174.61, 220.0, 293.66], // Bb2 F3 A3 D4 (Bbmaj7).
  [174.61, 220.0, 261.63, 329.63], // F3 A3 C4 E4 (Fmaj7).
  [110.0, 164.81, 220.0, 293.66], // A2 E3 A3 D4 (A7sus, pulls home).
];
const NOTE = { // Named frequencies for effect melodies.
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, C6: 1046.5, A3: 220.0, F3: 174.61,
} as const;

// ===== Types / Interfaces =====
export interface SoundSettings { muted: boolean; volume: number; soundtrack: boolean }
export interface StorageLike { getItem(key: string): string | null; setItem(key: string, value: string): void }
type AudioContextFactory = () => AudioContext;

// ===== Core Logic =====
function defaultStorage(): StorageLike | null {
  try { return typeof localStorage !== "undefined" ? localStorage : null; } catch { return null; }
}
function defaultContextFactory(): AudioContext {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return new Ctor();
}
/** Synthesized sound engine; injectable context/storage keep it testable. */
export class SoundEngine {
  private context: AudioContext | null = null; // Created lazily on first gesture.
  private master: GainNode | null = null; // Master gain honoring mute/volume.
  private padNodes: OscillatorNode[] = []; // Live soundtrack oscillators.
  private padTimer: ReturnType<typeof setInterval> | null = null; // Chord-advance timer.
  private chordIndex = 0; // Current pad chord.
  settings: SoundSettings; // Persisted user preferences.

  constructor(
    private readonly createContext: AudioContextFactory = defaultContextFactory,
    private readonly storage: StorageLike | null = defaultStorage(),
  ) {
    this.settings = this.loadSettings(); // Restore mute/volume/soundtrack choice.
  }
  private loadSettings(): SoundSettings {
    try {
      const raw = this.storage?.getItem(SOUND_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SoundSettings>;
        return {
          muted: Boolean(parsed.muted),
          volume: Math.min(1, Math.max(0, parsed.volume ?? DEFAULT_VOLUME)),
          soundtrack: parsed.soundtrack !== false,
        };
      }
    } catch { /* Corrupt settings fall back to defaults. */ }
    return { muted: false, volume: DEFAULT_VOLUME, soundtrack: true };
  }
  private persist(): void {
    try { this.storage?.setItem(SOUND_SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* Storage may be unavailable. */ }
  }
  /** Create/resume the context. Call from a user gesture (autoplay-safe). */
  unlock(): boolean {
    try {
      if (!this.context) {
        this.context = this.createContext();
        this.master = this.context.createGain();
        this.master.gain.value = this.settings.muted ? 0 : this.settings.volume;
        this.master.connect(this.context.destination);
      }
      if (this.context.state === "suspended") void this.context.resume();
      return true;
    } catch { return false; }
  }
  get isUnlocked(): boolean { return this.context !== null; }
  get isSoundtrackPlaying(): boolean { return this.padTimer !== null; }
  setMuted(muted: boolean): void {
    this.settings.muted = muted; this.persist();
    if (this.master && this.context) {
      this.master.gain.setValueAtTime(muted ? 0 : this.settings.volume, this.context.currentTime);
    }
  }
  setVolume(volume: number): void {
    this.settings.volume = Math.min(1, Math.max(0, volume)); this.persist();
    if (this.master && this.context && !this.settings.muted) {
      this.master.gain.setValueAtTime(this.settings.volume, this.context.currentTime);
    }
  }
  setSoundtrackEnabled(enabled: boolean): void {
    this.settings.soundtrack = enabled; this.persist();
    if (!enabled) this.stopSoundtrack();
  }
  /** One enveloped oscillator tone; the building block of every effect. */
  private tone(frequency: number, startOffset: number, duration: number,
    type: OscillatorType = "sine", peakGain = 0.18): void {
    if (!this.context || !this.master || this.settings.muted) return; // Silent until unlocked/unmuted.
    const start = this.context.currentTime + startOffset;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type; oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start); // Click-free attack.
    gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration); // Smooth release.
    oscillator.connect(gain); gain.connect(this.master);
    oscillator.start(start); oscillator.stop(start + duration + 0.05);
  }
  private sequence(notes: readonly number[], stepSeconds: number, duration: number,
    type: OscillatorType = "triangle", peakGain = 0.18): void {
    notes.forEach((frequency, i) => this.tone(frequency, i * stepSeconds, duration, type, peakGain));
  }
  playCorrect(): void { this.sequence([NOTE.E4, NOTE.G4, NOTE.C5, NOTE.E5], 0.09, 0.35); } // Rising arpeggio.
  playWrong(): void { this.sequence([NOTE.A3, NOTE.F3], 0.16, 0.32, "sawtooth", 0.08); } // Low two-tone fall.
  playPass(): void { this.sequence([NOTE.G4, NOTE.E4], 0.12, 0.25, "sine", 0.12); } // Gentle hand-off.
  playSteal(): void { this.sequence([NOTE.D4, NOTE.F4, NOTE.A4], 0.08, 0.3, "square", 0.07); } // Urgent steal alert.
  playTick(): void { this.tone(1200, 0, 0.06, "square", 0.05); } // Clock tick.
  playCountdown(): void { this.sequence([NOTE.A4, NOTE.A4, NOTE.A4, NOTE.C6], 0.5, 0.4, "sine", 0.14); } // 3-2-1-go.
  playWin(): void { // Fanfare: rising line into a held tonic chord.
    this.sequence([NOTE.C4, NOTE.E4, NOTE.G4, NOTE.C5, NOTE.E5, NOTE.G5], 0.13, 0.5, "triangle", 0.2);
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f) => this.tone(f, 0.82, 1.1, "triangle", 0.12));
  }
  playLose(): void { this.sequence([NOTE.E4, NOTE.D4, NOTE.C4, NOTE.A3], 0.28, 0.55, "sine", 0.14); } // Descending line.
  playChampionship(): void { // Stinger: fanfare plus bell-like crown notes.
    this.playWin();
    this.sequence([NOTE.G5, NOTE.E5, NOTE.C6, NOTE.G5, NOTE.C6], 0.22, 0.9, "sine", 0.1);
  }
  /** Start the ambient pad loop (no-op until unlocked or if disabled). */
  startSoundtrack(): void {
    if (!this.settings.soundtrack || this.padTimer !== null) return;
    if (!this.unlock() || !this.context) return; // Needs a gesture first.
    this.playPadChord();
    this.padTimer = setInterval(() => this.playPadChord(), SOUNDTRACK_CHORD_SECONDS * 1000);
  }
  stopSoundtrack(): void {
    if (this.padTimer !== null) { clearInterval(this.padTimer); this.padTimer = null; }
    for (const node of this.padNodes) { try { node.stop(); } catch { /* Already stopped. */ } }
    this.padNodes = [];
  }
  private playPadChord(): void {
    if (!this.context || !this.master) return;
    const chord = SOUNDTRACK_CHORDS[this.chordIndex % SOUNDTRACK_CHORDS.length];
    this.chordIndex += 1; // Advance the progression.
    const now = this.context.currentTime;
    const filter = this.context.createBiquadFilter(); // Warm low-pass for the pad.
    filter.type = "lowpass"; filter.frequency.value = 900;
    const padGain = this.context.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.exponentialRampToValueAtTime(SOUNDTRACK_GAIN, now + 1.8); // Slow swell in.
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + SOUNDTRACK_CHORD_SECONDS + 1.5); // Long tail out.
    filter.connect(padGain); padGain.connect(this.master);
    for (const frequency of chord) {
      for (const detune of [-4, 4]) { // Detuned pair = liquid chorus width.
        const oscillator = this.context.createOscillator();
        oscillator.type = "triangle"; oscillator.frequency.value = frequency; oscillator.detune.value = detune;
        oscillator.connect(filter);
        oscillator.start(now); oscillator.stop(now + SOUNDTRACK_CHORD_SECONDS + 1.6);
        this.padNodes.push(oscillator);
      }
    }
    this.padNodes = this.padNodes.slice(-chord.length * 4); // Bound node bookkeeping.
  }
}
/** Shared engine instance for the app; context stays uncreated until a gesture. */
export const soundEngine = new SoundEngine();

// ===== Exports =====
// SoundEngine, soundEngine, and constants are exported inline above.
