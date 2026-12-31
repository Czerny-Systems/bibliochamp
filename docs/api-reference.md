# Bibliochamp API Reference

ASP.NET Core (.NET 8) minimal APIs. **157 routes under `/api/v1`**, plus
`GET /` and `GET /health` at the root. Swagger/OpenAPI is served in
development. Errors use problem-details shape. Answers are hidden in
question responses until a question is resolved or explicitly revealed.
Auth in this build is demo mode (see [security.md](security.md)); production
requires real OIDC/JWT.

Route counts below are counted from the endpoint source files.

## Platform (25 routes, `PlatformEndpoints.cs`)

Health (`/health`, `/health/live`, `/health/ready`), `/version`, `/product`,
demo auth (`/auth/demo-login`, `/auth/guest`, `/auth/me`, `/auth/session`,
`/auth/logout`, `/auth/refresh`), settings (`/settings`, `/settings/{key}`),
books (`/books`, `/books/{book}`, `/books/{book}/questions`), `/categories`,
`/difficulties`, `/search`, audit log (`/audit-log`, `/audit-log/export.csv`,
`/audit-log/{id}`), and `/stats/overview`. All paths above are under
`/api/v1`.

## Players (14 routes, `PlayerEndpoints.cs`)

CRUD on `/players` and `/players/{id}` (GET, POST, PUT, PATCH, DELETE),
plus `/players/{id}/stats`, `/rank`, `/history`, `/matches`,
`/achievements`, `/bookmarks`, `/notes`, and `/study-progress`.

## Questions and daily (21 routes, `QuestionEndpoints.cs`)

`/questions` with `/search`, `/random`, `/count`, `/coverage`,
`/by-book/{book}`, `/by-category/{category}`, `/by-difficulty/{difficulty}`,
`/{id}`, `POST /{id}/reveal`, and `/{id}/explanation`. Daily:
`/daily`, `/daily/{date}`, `/daily/verse`, `/daily/topic`,
`/daily/reflection`, `/daily/reading`, `/daily/challenge`,
`/daily/challenge/{date}`, `/daily/history`, and
`POST /daily/challenge/{date}/attempt`.

## Matches (21 routes, `MatchEndpoints.cs`)

`/matches` lists (all, `/active`, `/completed`, `/player/{playerId}`),
create, get, delete, `/state`, `/scoreboard`, `/history`,
`/current-question`, `/result`, and the turn actions `POST /{id}/start`,
`/answer`, `/pass`, `/steal`, `/steal/decline`, `/next`, `/finish`,
`/forfeit`, `/rematch`. Answer and pass actions accept idempotency keys so
a retried request cannot double-score.

## Competition (44 routes, `CompetitionEndpoints.cs`)

Championships: list, `/active`, create, get, update, delete, entrants
(add/remove), `POST /{id}/start`, `/bracket`, `/matches`,
`POST /matches/{bracketMatchId}/result`, `POST /advance`, `POST /finish`,
`/standings`. Leagues and divisions: CRUD, divisions under leagues,
standings, division members. Leaderboards: `/leaderboards` plus `/overall`,
`/weekly`, `/monthly`, `/all-time`, `/streaks`, `/accuracy`,
`/by-book/{book}`, `/by-difficulty/{difficulty}`. Achievements: catalog,
by id, by player, and `POST /achievements/player/{playerId}/evaluate`.

## Study (17 routes, `StudyEndpoints.cs`)

Bookmarks and notes CRUD (`/bookmarks`, `/notes` with `/{id}`), study books
(`/study/books`, `/study/books/{book}`), per-player progress
(`/study/progress/{playerId}`, `/summary`, `PUT .../{book}`,
`POST .../{book}/complete`), and study sessions (`POST /study/sessions`,
`GET /study/sessions/{playerId}`).

## Admin (15 routes, `AdminEndpoints.cs`)

`/admin/overview`, `/admin/coverage`, question management
(`/admin/questions` CRUD plus `/export`), import
(`POST /admin/questions/import/validate`, `POST /admin/questions/import`),
player moderation (`/admin/players`, suspend, reinstate, reset-stats),
`/admin/audit-log`, and `POST /admin/seed/reset`.

## Conventions

- Versioned base path `/api/v1`; breaking changes get a new version.
- The shared package mirrors these routes as typed constants
  (`packages/shared/src/routes.ts`) so TypeScript clients never hand-type
  URLs.
- Rate limiting returns 429; CORS origins are configuration-driven.
- Demo seed data is labelled demo in payloads (`isDemo`) wherever the shape
  supports it.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
