# Bibliochamp — Web

The majestic Bible championship arena: head-to-head contests across all 66
books, three attempts per player, a steal after three fails, a championship
bracket, daily devotion and challenge, study library, and a 66-book progress
map — in a midnight sapphire and gold liquid-glass theme with synthesized
WebAudio sound.

Built by Czerny Systems — https://www.czernysystems.com

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest: engine, sound, question-bank integrity
npm run build    # tsc + vite production build
```

## Structure

- `src/engine/matchEngine.ts` — pure game logic (attempts, steal, scoring,
  CPU, bracket, league, achievements, daily seed, validation, book progress)
- `src/audio/soundEngine.ts` — synthesized soundtrack pad and effects
- `src/data/questions/` — the eight-section question bank plus index
- `src/data/daily.ts` — daily devotion entries (`DAILY_ENTRIES`, `dailyForDate`)
- `src/features/storage.ts` — local persistence and labelled demo data
- `src/components/ui.tsx` — shared liquid-glass primitives and SVG charts
- `src/App.tsx` — hash-routed views

## License

Copyright © Czerny Systems. All Rights Reserved.

Proprietary software. No part of this codebase may be copied, distributed,
modified, or reused in any form without prior written permission from
Czerny Systems.
