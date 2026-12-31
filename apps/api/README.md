# Bibliochamp — API

Bible championship game backend by Czerny Systems: https://www.czernysystems.com

C# ASP.NET Core minimal APIs on .NET 8, layered as `Endpoints/ Services/
Domain/ Data/ Dtos/ Validation/ Middleware/ Configuration/`. All routes are
versioned under `/api/v1` with RFC 7807 problem-details errors.

> **Proprietary.** Copyright (c) 2026 Czerny Systems. All rights reserved.
> No permission is granted to use, copy, modify, distribute, or create
> derivative works from this software without prior express written
> permission from Czerny Systems: https://www.czernysystems.com
> The NuGet package (`CzernySystems.Bibliochamp.Api`, version 1.0.0) carries
> the proprietary `LICENSE` file and deliberately has no open-source license
> expression.

> **Demo data, labelled.** Seeded players are demo players (`isDemo: true`)
> and the seeded questions are a representative demo sample across the books.
> The full question bank lives in the frontend and is loaded into this API
> through `POST /api/v1/admin/questions/import` (dry-run first with
> `POST /api/v1/admin/questions/import/validate`). Auth is demo-labelled:
> `X-User` / `X-Role` headers and `/auth/demo-login` are stand-ins, not
> production authentication. Production requires real OIDC/JWT auth and
> PostgreSQL behind `Data/IBibliochampStore.cs` (connection string via
> environment / secret manager only — never in source or appsettings).

## Run

```bash
cd apps/api
dotnet run --project Bibliochamp.Api   # http://localhost:5080, Swagger at /swagger
dotnet test Bibliochamp.sln            # xUnit game-engine/service tests
dotnet pack Bibliochamp.Api/Bibliochamp.Api.csproj -c Release
```

Docker (non-root, multi-stage; matches the root `docker-compose.yml`):

```bash
cd apps/api
docker build -t bibliochamp-api .
docker run --rm -p 5080:8080 bibliochamp-api
```

## Configuration

`appsettings.json` / `appsettings.Production.json` plus environment overrides:
`Product__Name`, `Cors__AllowedOrigins__0`, `RateLimiting__PermitLimit`,
`ConnectionStrings__Postgres` (secret; env/secret manager only).

## Game rules (server-authoritative)

- The question owner gets **3 attempts**. A correct answer scores
  **100 / 60 / 30** by attempt, multiplied by difficulty
  (foundation ×1, disciple ×1.5, scholar ×2, champion ×3).
- After the third wrong attempt, or a **pass**, a one-shot **steal** opens
  for the opponent, worth **30 × difficulty**. The opponent may also decline.
- **Streaks** are tracked per player (a wrong attempt, pass, or missed steal
  breaks the streak); best streaks feed leaderboards and achievements.
- The **answer and explanation stay hidden** in every public question and
  live-match payload until the question is resolved; then the reveal is
  included. `POST /api/v1/questions/{id}/reveal` is the explicit study-mode
  reveal and is audited.
- **Idempotency:** send `Idempotency-Key` (header or body) on match actions
  and creates; replays return the stored result without double-scoring or
  consuming another attempt.
- Question ownership alternates each question in a duel. Finished matches
  update lifetime player aggregates exactly once.
- Championships are seeded single-elimination brackets (standard seeding,
  byes for top seeds); recording a bracket result advances the winner, and a
  championship-linked match advances its bracket slot automatically.
- Daily verse/topic/reflection/challenge are **deterministic** per UTC date:
  the same date always yields the same content on every server.

## Route map (`/api/v1`, 130+ routes)

- Platform: `health`, `health/live`, `health/ready`, `version`, `product`,
  demo `auth/*`, `settings`, `books`, `categories`, `difficulties`,
  `search`, `audit-log` (+ CSV export), `stats/overview`
- Players: CRUD, `stats`, `rank`, `history`, `matches`, `achievements`,
  `bookmarks`, `notes`, `study-progress`
- Questions: list/filter/search/random/count/coverage, by-book/category/
  difficulty, get (answer hidden), `reveal`, `explanation`
- Daily: `daily`, `daily/{date}`, `verse`, `topic`, `reflection`, `reading`,
  `challenge`, `challenge/{date}/attempt`, `history`
- Matches: create/get/list/active/completed/by-player, `state`,
  `scoreboard`, `history`, `current-question`, `result`, `start`, `answer`,
  `pass`, `steal`, `steal/decline`, `next`, `finish`, `forfeit`, `rematch`
- Championships: CRUD, entrants, `start`, `bracket`, `matches`, result,
  `advance`, `finish`, `standings`; leagues/divisions CRUD + standings +
  members; leaderboards (overall/weekly/monthly/all-time/streaks/accuracy/
  by-book/by-difficulty); achievements catalog/player/evaluate
- Study: bookmarks, notes, `study/books`, per-player 66-book progress,
  summary, complete, sessions
- Admin (`X-Role: Admin` demo header): overview, coverage, full question
  CRUD, import + import validation, export, players, suspend/reinstate,
  reset-stats, audit log, demo seed reset

Rate limiting (per IP), config-driven CORS, security headers, structured
request logging, Swagger/OpenAPI, `/health` and `/health/live` are built in.
Every mutation writes an audit-log entry (`GET /api/v1/audit-log`).

Built by [Czerny Systems](https://www.czernysystems.com).
Canonical link: https://www.czernysystems.com
