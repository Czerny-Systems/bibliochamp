# Bibliochamp v1.0.0

**Sixty-six books. Three attempts. One steal.**

Bibliochamp is the Bible Championship Arena by Czerny Systems
(https://www.czernysystems.com): a majestic sapphire-and-gold contest where
every question teaches. Two players alternate starting each question, get
three attempts each, and a failed question passes to the opponent as a steal
on a fresh board. Every reveal carries a verse and a nine-part explanation:
Who, What, When, Where, Why, How, Spiritual Truth, Points to Jesus, and
Culture Today.

![Bibliochamp hero](docs/screenshots/hero.svg)

![Bibliochamp animated demo](docs/demo/demo.svg)

## What is in v1.0.0

- **330 authored questions across all 66 books** (195 Old Testament, 135 New
  Testament; Foundation 73, Disciple 145, Scholar 64, Champion 48), each with
  four choices, a verse, a reference, and the full nine-part explanation.
- **15 web views**: arena home, match setup, live match arena, championship
  bracket, leaderboard, Daily Bread, study library, 66-book map, profile,
  achievements, history, settings and sound, rules, admin question browser,
  about. Mobile-first liquid glass in midnight sapphire and gold.
- **Match engine**: three attempts, steal, pass, attempt/difficulty/streak
  scoring, optional timer, sudden-death tiebreak, four CPU strengths,
  pass-and-play, league points (3 win, 4 blowout, 1 draw).
- **Championship**: eight entrants, single elimination, demo rivals labelled
  Demo, CPU strength rising Disciple, Scholar, Champion.
- **Daily Bread**: 31-day cycle of verse, topic, reflection, prayer, and
  reading, plus a deterministic five-question daily challenge.
- **Sound**: fully synthesized WebAudio pad soundtrack and arena effects; no
  audio files; mute, soundtrack, and volume controls.
- **API**: ASP.NET Core (.NET 8), 157 routes under `/api/v1` plus root and
  health, server-authoritative matches with hidden answers and idempotency,
  daily, championships, leagues, leaderboards, study, admin import, audit.
- **Packages**: `@czerny-systems/bibliochamp-shared` (npm, restricted,
  UNLICENSED) and `CzernySystems.Bibliochamp.Api` (NuGet, proprietary licence
  file inside the package).
- **Proof**: 55 frontend tests passing, frontend build passing, backend
  compiling and packing with 82 test cases written, 21 real desktop and
  phone screenshots, hero composite, animated demo, and a 22.4-second MP4.

## Honest limits

- Authentication is demo mode. Production deployment requires real OIDC/JWT
  auth in front of the API; do not expose the demo auth publicly.
- Realtime SignalR multiplayer is not wired. Local play, CPU, pass-and-play,
  and request/response API matches are what v1.0.0 ships.
- The backend seeds a labelled demo sample of 40 questions. Import the full
  330-question bank through the admin import endpoint for production content.
- Rerun `dotnet test apps/api/Bibliochamp.sln` on a machine with the .NET 8
  SDK before production reliance; the frontend suite and build were verified
  for this release, and the backend compiles and packs.
- The name Bibliochamp was checked clear in web search at naming time. That
  is a search check, not trademark clearance; obtain proper clearance before
  commercial launch under the name.

## Run it

```bash
npm ci
npm test
npm run build
npm run dev            # web arena on http://localhost:5173
dotnet run --project apps/api/Bibliochamp.Api   # API, /api/v1, Swagger in dev
docker compose up --build                       # web :8083, api :5080
```

## Licence: proprietary, all rights reserved

Bibliochamp, including its source code, question bank, explanations, daily
content, sound design, artwork, branding, and documentation, is the
exclusive property of Czerny Systems. **No permission is granted** to use,
copy, modify, publish, distribute, sublicense, sell, or create derivative
works without prior express written permission. Viewing the repository or
downloading a release or package is for evaluation only and grants no
licence. Commercial use requires a written licence from Czerny Systems:
https://www.czernysystems.com

Copyright (c) 2026 Czerny Systems. All rights reserved.
