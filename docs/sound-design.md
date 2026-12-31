# Bibliochamp Sound Design

Every sound in Bibliochamp is synthesized live with WebAudio. There are no
audio files to download, licence, or cache-bust, and the arena sounds the
same offline as online. The engine is `apps/web/src/audio/soundEngine.ts`
(178 lines) with 9 unit tests.

## The palette

Midnight arena, not arcade cabinet: warm sine and triangle tones, a slow pad
under everything, gold-medal brightness reserved for winning moments.

| Cue | Design | Moment |
| --- | --- | --- |
| Correct | Rising arpeggio E4-G4-C5-E5 | You score |
| Wrong | Low two-tone fall, soft sawtooth | Attempt spent |
| Pass | Gentle descending hand-off | You pass to the steal |
| Steal | Urgent square-wave alert D4-F4-A4 | Steal chance opens |
| Tick | Short high clock tick | Final seconds of turn timer |
| Countdown | Three pulses into a bright go note | Match start |
| Win | Fanfare line into a held tonic chord | Match won |
| Lose | Descending line, unhurried | Match lost |
| Championship | Fanfare plus bell-like crown notes | Bracket crowned |
| Soundtrack | Slow ambient pad chord progression | Under the whole arena |

## Rules the engine enforces

- **Autoplay-safe:** the audio context unlocks on the first user gesture;
  nothing sounds before the player interacts.
- **Player control:** mute, soundtrack on/off, and volume persist on-device
  in Settings, with test buttons for the main cues.
- **No surprise loudness:** one master gain, conservative cue gains, volume
  clamped 0 to 1.
- **Failure is silent, never fatal:** if WebAudio or storage is unavailable,
  the game plays normally without sound. Sound is seasoning, not a
  dependency.
- **Deterministic and testable:** cue definitions are data (note sequences,
  timing, waveform), so tests assert structure without listening.

## Accessibility notes

No information is carried by sound alone: steal, timer, and result states
all have visible banners, pips, and text. Players who mute lose nothing but
atmosphere. See [accessibility.md](accessibility.md).

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
