/**
 * Purpose: unit tests for the synthesized sound engine with a mock
 * AudioContext — autoplay safety, effects, soundtrack loop, persisted
 * mute/volume.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import { afterEach, describe, expect, it, vi } from "vitest";
import { SoundEngine, SOUND_SETTINGS_KEY, SOUNDTRACK_CHORDS, type StorageLike } from "./soundEngine";

// ===== Constants =====
class MockParam { value = 0; setValueAtTime = vi.fn(); exponentialRampToValueAtTime = vi.fn(); }
class MockOscillator {
  type = "sine"; frequency = new MockParam(); detune = new MockParam();
  connect = vi.fn(); start = vi.fn(); stop = vi.fn();
}
class MockGain { gain = new MockParam(); connect = vi.fn(); }
class MockFilter { type = "lowpass"; frequency = new MockParam(); connect = vi.fn(); }
class MockAudioContext {
  state = "suspended"; currentTime = 0; destination = {};
  oscillators: MockOscillator[] = [];
  resume = vi.fn(async () => { this.state = "running"; });
  createOscillator() { const o = new MockOscillator(); this.oscillators.push(o); return o; }
  createGain() { return new MockGain(); }
  createBiquadFilter() { return new MockFilter(); }
}
function memoryStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => { data.set(k, v); } };
}
function makeEngine(storage = memoryStorage()) {
  const contexts: MockAudioContext[] = [];
  const engine = new SoundEngine(
    () => { const c = new MockAudioContext(); contexts.push(c); return c as unknown as AudioContext; },
    storage,
  );
  return { engine, contexts, storage };
}

// ===== Core Logic =====
afterEach(() => { vi.useRealTimers(); });
describe("autoplay safety", () => {
  it("creates no AudioContext until unlock (a user gesture)", () => {
    const { engine, contexts } = makeEngine();
    engine.playCorrect(); // Silent no-op before unlock.
    expect(contexts).toHaveLength(0);
    expect(engine.isUnlocked).toBe(false);
    expect(engine.unlock()).toBe(true);
    expect(contexts).toHaveLength(1);
    expect(contexts[0].resume).toHaveBeenCalled(); // Suspended context is resumed.
  });
  it("unlock is idempotent", () => {
    const { engine, contexts } = makeEngine();
    engine.unlock(); engine.unlock();
    expect(contexts).toHaveLength(1);
  });
});
describe("effects", () => {
  it("each effect schedules oscillators after unlock", () => {
    const { engine, contexts } = makeEngine();
    engine.unlock();
    const before = contexts[0].oscillators.length;
    engine.playCorrect(); engine.playWrong(); engine.playPass(); engine.playSteal();
    engine.playTick(); engine.playCountdown(); engine.playWin(); engine.playLose();
    engine.playChampionship();
    expect(contexts[0].oscillators.length).toBeGreaterThan(before + 20);
    for (const osc of contexts[0].oscillators) {
      expect(osc.start).toHaveBeenCalled();
      expect(osc.stop).toHaveBeenCalled();
    }
  });
  it("muted engine schedules nothing", () => {
    const { engine, contexts } = makeEngine();
    engine.unlock(); engine.setMuted(true);
    const before = contexts[0].oscillators.length;
    engine.playCorrect(); engine.playWin();
    expect(contexts[0].oscillators.length).toBe(before);
  });
});
describe("settings persistence", () => {
  it("mute and volume persist and restore", () => {
    const storage = memoryStorage();
    const { engine } = makeEngine(storage);
    engine.setMuted(true); engine.setVolume(0.35);
    expect(storage.data.has(SOUND_SETTINGS_KEY)).toBe(true);
    const restored = makeEngine(storage).engine;
    expect(restored.settings.muted).toBe(true);
    expect(restored.settings.volume).toBeCloseTo(0.35);
  });
  it("volume clamps to 0..1 and corrupt storage falls back to defaults", () => {
    const { engine } = makeEngine();
    engine.setVolume(5); expect(engine.settings.volume).toBe(1);
    engine.setVolume(-2); expect(engine.settings.volume).toBe(0);
    const corrupt: StorageLike = { getItem: () => "{not json", setItem: () => undefined };
    const fallback = new SoundEngine(() => { throw new Error("unused"); }, corrupt);
    expect(fallback.settings.muted).toBe(false);
    expect(fallback.settings.volume).toBeGreaterThan(0);
  });
});
describe("soundtrack pad loop", () => {
  it("starts pad chords, advances on the timer, and stops cleanly", () => {
    vi.useFakeTimers();
    const { engine, contexts } = makeEngine();
    engine.startSoundtrack();
    expect(engine.isSoundtrackPlaying).toBe(true);
    const firstChordOscillators = contexts[0].oscillators.length;
    expect(firstChordOscillators).toBe(SOUNDTRACK_CHORDS[0].length * 2); // Detuned pairs.
    vi.advanceTimersByTime(6000); // Next chord.
    expect(contexts[0].oscillators.length).toBeGreaterThan(firstChordOscillators);
    engine.stopSoundtrack();
    expect(engine.isSoundtrackPlaying).toBe(false);
  });
  it("disabled soundtrack does not start; disabling stops a playing pad", () => {
    vi.useFakeTimers();
    const { engine } = makeEngine();
    engine.setSoundtrackEnabled(false);
    engine.startSoundtrack();
    expect(engine.isSoundtrackPlaying).toBe(false);
    engine.setSoundtrackEnabled(true);
    engine.startSoundtrack();
    expect(engine.isSoundtrackPlaying).toBe(true);
    engine.setSoundtrackEnabled(false);
    expect(engine.isSoundtrackPlaying).toBe(false);
  });
  it("starting twice does not double-schedule", () => {
    vi.useFakeTimers();
    const { engine, contexts } = makeEngine();
    engine.startSoundtrack();
    const count = contexts[0].oscillators.length;
    engine.startSoundtrack();
    expect(contexts[0].oscillators.length).toBe(count);
    engine.stopSoundtrack();
  });
});

// ===== Exports =====
// Test module; no exports.
