# Bibliochamp Testing

What is tested, where, and how to run it. Counts are measured from the
source tree, not aspirational.

## Frontend: 55 tests, all passing

```bash
npm test          # vitest run, Node environment, no DOM needed
npm run build     # tsc -b && vite build
```

| Suite | Tests | Covers |
| --- | ---: | --- |
| `engine/matchEngine.test.ts` | 40 | Attempts, steal fresh board, pass, timer, scoring table, streak cap, tiebreak, CPU model, bracket advance/simulate, daily determinism, achievements, book progress |
| `audio/soundEngine.test.ts` | 9 | Cue structure, mute/volume clamping, soundtrack toggle, persistence, silent failure without WebAudio |
| `data/bank.test.ts` | 6 | 330 questions, 66 books, testament split, difficulty mix, four distinct choices, all nine explanation sections present |

Pure-logic architecture is what makes this possible: the engine and sound
engine take inputs and return state, so tests assert rules directly instead
of clicking through a DOM.

## Backend: 82 test cases written

```bash
dotnet test apps/api/Bibliochamp.sln -c Release
```

53 `[Fact]` methods plus 4 `[Theory]` methods with 29 `[InlineData]` rows
across `MatchEngineTests.cs`, `BracketDailyTests.cs`, and
`SeedValidationTests.cs`: scoring and steal rules server-side, bracket
advancement, daily selection, seed integrity (labelled demo data, hidden
answers, coverage). The backend compiles and packs; **rerun `dotnet test`
on a machine with the .NET 8 SDK before production reliance**, and treat CI
(`.github/workflows/ci.yml`) as the gate on every push.

## Screenshot verification

`node scripts/capture-screenshots.mjs` captures 21 real desktop and phone
views from the built frontend with headless Chromium, including clicking
Start Match and Enter the Championship for real. Each capture must render
its expected keywords or the script fails, and `manifest.json` records
route, viewport, title, and checksums. `python3 scripts/build-demo-assets.py`
rebuilds the hero, animated demo SVG, and MP4 from those captures.

## Manual QA checklist (release)

- Play a full CPU match and a pass-and-play match; force a steal, a pass, a
  timer expiry, and a tiebreak.
- Complete the daily challenge; confirm completion marks and history entry.
- Enter the championship, simulate demo matches, play your quarterfinal.
- Study search, bookmark, note; check the 66-book map moves after a correct
  answer.
- Toggle mute, soundtrack, volume; reload and confirm persistence.
- Phone viewport: nav wraps, choices stack, scoreboard readable.
- API: Swagger loads in dev, hidden answers absent from question payloads,
  idempotent answer retry does not double-score.

## What is not tested yet

No end-to-end browser test suite, no load test, and no accessibility audit
tooling in CI. Those are roadmap items, stated here so nobody mistakes the
55 + 82 for total coverage.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
