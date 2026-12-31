# ADR 0006: Synthesized WebAudio sound, no audio files

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

Licensed music and effects add cost, weight, and rights questions; silence makes the arena feel flat.

## Decision

All cues and the ambient pad soundtrack are synthesized from note data in soundEngine.ts; unlock on first gesture; mute/volume persisted.

## Consequences

Zero audio assets to ship or licence; cue structure is unit-testable. Timbre range is narrower than sampled audio and accepted as the arena's voice.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
