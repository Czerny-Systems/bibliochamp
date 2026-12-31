# Bibliochamp Architecture

Bibliochamp is a monorepo with three deliverables that share one set of game
rules: a React web arena (`apps/web`), an ASP.NET Core API (`apps/api`), and
a shared TypeScript contracts package (`packages/shared`). The frontend is
fully playable on its own (the full 330-question bank ships in the bundle and
progress persists in browser local storage); the API provides the
server-authoritative version of the same game for accounts, leagues, and
admin content management.

```mermaid
flowchart LR
  Player[Player browser] --> Web[apps/web React arena<br/>15 hash-routed views]
  Web --> Engine[Pure match engine<br/>3 attempts, steal, scoring]
  Web --> Bank[330-question bank<br/>66 books, 9-part explanations]
  Web --> Sound[WebAudio sound engine<br/>synthesized, no files]
  Web --> Local[(localStorage<br/>profile, history, progress)]
  Web -. optional .-> API[apps/api ASP.NET Core .NET 8<br/>157 routes under /api/v1]
  API --> Services[Game, competition,<br/>daily services]
  Services --> Store[(IBibliochampStore<br/>in-memory demo seed;<br/>PostgreSQL in production)]
  Shared[packages/shared<br/>@czerny-systems/bibliochamp-shared] -. contracts .-> Web
  Shared -. route mirror .-> API
```

## Principles

- **One rulebook, two implementations.** The TypeScript engine
  (`apps/web/src/engine/matchEngine.ts`) and the C# services
  (`apps/api/Bibliochamp.Api/Services/`) encode identical constants: three
  attempts, base points 100/60/30, difficulty multipliers 1/1.5/2/3, streak
  bonus, league points. A rule change must land in both, plus
  [game-rules.md](game-rules.md) and an ADR.
- **Backend defines truth when connected.** Answers stay hidden in API
  responses until a question is resolved or explicitly revealed; the server
  scores, the client renders.
- **Honest demo labelling.** Seeded players, bracket rivals, and leaderboard
  rows that are not the player carry a visible Demo label in the UI and
  `IsDemo` in the data. Nothing seeded pretends to be a real person.
- **No secrets in the repo.** Configuration comes from appsettings plus
  environment or secret manager overrides; connection strings never commit.
- **Proprietary by default.** npm `UNLICENSED`, NuGet package carries the
  All Rights Reserved licence file and deliberately no open-source licence
  expression.

## Frontend structure

`App.tsx` is the shell: hash routing over 15 views, match orchestration, CPU
turns, timer, and one-time history recording. Pure logic lives outside React
in `engine/matchEngine.ts` (matches, brackets, daily selection, achievements,
validation) and `audio/soundEngine.ts` (synthesized effects and pad
soundtrack), which is why 55 tests run in Node without a DOM. Content lives
in `data/questions/` (eight authored sections), `data/daily.ts` (31-day
cycle), and `features/storage.ts` (local persistence plus labelled demo
leaderboard and bracket entrants). Styling is one design system in
`styles/app.css`: midnight sapphire neumorphism, gold throughout, Cinzel display type,
mobile first.

## Backend structure

Minimal APIs grouped by concern in `Endpoints/` (platform, players,
questions, matches, competition, study, admin), domain entities in
`Domain/`, request/response DTOs in `Dtos/`, validation in `Validation/`,
security headers and rate limiting in `Middleware/` and `Program.cs`, and
the store behind `IBibliochampStore`. The shipped store is a seeded
in-memory demo implementation; PostgreSQL is the canonical production
database and swaps in behind the same interface.

## Request lifecycle (API match answer)

1. Client posts an answer with an idempotency key to
   `POST /api/v1/matches/{id}/answer`.
2. Endpoint validates shape, loads the match, and checks turn, phase, and
   attempts remaining on the server.
3. `GameServices` applies the same scoring table as the frontend engine,
   eliminates the wrong choice for that player only, or opens the steal.
4. Response returns the new state without leaking the correct answer unless
   the question resolved.
5. An audit entry is written for admin-visible actions.

## What is not wired yet

Demo authentication, realtime SignalR, and PostgreSQL persistence are
documented seams, not shipped behaviour. See the honest limits in the root
README and [roadmap.md](roadmap.md).

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
