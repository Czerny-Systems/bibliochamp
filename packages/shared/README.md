# @czerny-systems/bibliochamp-shared

Shared TypeScript contracts for **Bibliochamp** by
[Czerny Systems](https://www.czernysystems.com): domain types, game-rule
constants, API request shapes, and the `/api/v1` route table, mirroring the
ASP.NET Core API in `apps/api`. One source of truth for the shapes the web
arena and any other client exchange with the API.

- Version: 1.0.0
- License: **Proprietary — All Rights Reserved** (`UNLICENSED` in
  `package.json`). Copyright (c) 2026 Czerny Systems. No permission is
  granted to use, copy, modify, distribute, or create derivative works from
  this package without prior express written permission from Czerny Systems:
  https://www.czernysystems.com
- Repository: https://github.com/Czerny-Systems/bibliochamp
  (directory `packages/shared`)
- Packages: https://github.com/orgs/Czerny-Systems/packages

## Install

This package is published to GitHub Packages with restricted access. Point
the `@czerny-systems` scope at the GitHub registry in your project's
`.npmrc`:

```ini
@czerny-systems:registry=https://npm.pkg.github.com
```

GitHub Packages requires authentication. Add a token with `read:packages`
scope (never commit it):

```ini
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then:

```bash
npm install @czerny-systems/bibliochamp-shared@1.0.0
```

## Usage

```ts
import { API_ROUTES, BOOK_NAMES, GAME_RULES, pointsForAttempt } from "@czerny-systems/bibliochamp-shared";
import type { Match, Player, Question, QuestionPublic } from "@czerny-systems/bibliochamp-shared";
```

The package ships compiled ESM (`dist/index.js`) with TypeScript
declarations (`dist/index.d.ts`). It has no runtime dependencies and
requires Node.js 20+ (or any modern bundler).

## What is inside

| Area | Contents |
|---|---|
| Domain | Testament, Difficulty, Category, Explanation, Question / QuestionPublic / QuestionRevealed, Player, Match, MatchActionResult, DailyContent, Championship, BracketMatch, League, Division, achievements, bookmarks, notes, study progress, settings, audit entries, the 66 `BOOK_NAMES` |
| Game rules | `GAME_RULES` (3 attempts, 100/60/30 base points, 30-point steal, difficulty multipliers) plus `pointsForAttempt` / `pointsForSteal` display helpers — the server remains the authority |
| API | Request shapes for every write endpoint, question import report shapes, RFC 7807 `ProblemDetails`, `toQuestionWriteRequest` |
| Routes | `API_BASE` and `API_ROUTES` constants for the `/api/v1` surface |

## Honesty notes

These are contracts, not a running system. Demo players and the
representative demo question sample served by the API are labelled demo;
the full question bank lives in the frontend and loads through the admin
import endpoint. Public question payloads never carry the correct index or
explanation — the answer stays hidden until resolution or reveal.

Built by [Czerny Systems](https://www.czernysystems.com).
Canonical link: https://www.czernysystems.com
