# Bibliochamp Security

Security posture for v1.0.0, stated plainly including what is **not** done.

## Shipped

- **Hidden answers.** API question payloads omit the correct index and
  explanation until the question resolves or an explicit reveal is
  requested. The server scores; clients cannot grade themselves.
- **Server-authoritative turns.** Turn order, attempts remaining, phase
  transitions, and steal eligibility are checked server-side on every
  action.
- **Idempotency.** Answer and pass actions accept idempotency keys; a
  retried request returns the original result instead of double-scoring.
- **Validation everywhere.** Request DTOs and question imports are
  validated (shape, ranges, known books, nine explanation sections) before
  touching the store.
- **Rate limiting and CORS.** Global fixed-window rate limiter (429 on
  excess), CORS restricted to configured origins.
- **Security headers** via middleware; problem-details errors that do not
  leak internals.
- **No secrets in the repo.** Configuration via appsettings plus
  environment or secret manager. Connection strings are supplied at deploy
  time, never committed.
- **Audit log.** Admin actions (import, suspend, reinstate, reset) write
  audit entries, exportable as CSV.
- **Non-root containers.** Both Dockerfiles run as non-root users.
- **Demo labelling.** Seeded data is marked demo in UI and payloads, so demo
  state is never mistaken for production state.

## Not shipped: read before deploying

- **Authentication is demo mode.** `/auth/demo-login` and guest sessions
  exist for evaluation. Production requires real OIDC/JWT auth, role checks
  on admin routes, and per-player authorization on player-scoped routes.
  Do not expose the demo API to the public internet as-is.
- **Persistence is in-memory demo seed.** Restarting reseeds. Production
  uses PostgreSQL behind `IBibliochampStore` with migrations and backups.
- **Realtime is not wired.** No SignalR hub ships in v1.0.0, so there is no
  realtime attack surface, and also no realtime multiplayer. Both halves of
  that sentence matter.
- **Transport security is the deployer's job:** terminate TLS at the
  reverse proxy or platform, set HSTS, and keep the API off plain HTTP
  publicly.

## Content integrity

Question-bank changes go through validation and review; the bank tests fail
CI on malformed content. Admin import validates before applying, and the
audit log records who imported what.

## Reporting

Report a vulnerability privately through Czerny Systems
(https://www.czernysystems.com) rather than a public issue. Bibliochamp is
proprietary software; security research does not grant a licence to use,
copy, or redistribute it.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
