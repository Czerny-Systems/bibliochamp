# Bibliochamp Operations Runbook

For whoever is on call for a deployed Bibliochamp. Assumes the production
topology in [deployment.md](deployment.md): TLS proxy, static web, API
container, PostgreSQL, OIDC, secret manager.

## Health signals

- `GET /health/live`: process up. `GET /health/ready`: store reachable and
  seed/import state sane. Alert on readiness failure for 2 minutes.
- `GET /api/v1/stats/overview`: players, questions, matches; a sudden
  question-count drop means content trouble, not traffic.
- 5xx rate, 429 rate (rate limiting working or an abusive client), p95
  answer-action latency.

## Common incidents

### API down, web up
The arena still plays locally; connected features degrade. Check container
logs, readiness, database connectivity, and recent deploys. Roll back the
API image first, investigate second.

### Question bank incomplete after import
Check `/api/v1/admin/coverage`. Re-run import validate, fix rejected rows,
re-import; import is audited. Confirm 330 questions and 66 books before
announcing recovery.

### Demo data visible in production
Seeded demo records carry `IsDemo`. If demo players appear in a production
leaderboard, the production store was seeded wrongly: purge demo records,
verify `DemoMode` configuration, and audit how the seed ran.

### Auth failures spike
Check the OIDC provider status and clock skew before touching Bibliochamp.
Demo-login must never be re-enabled as a workaround in production.

### Rate limiting legitimate players
Inspect 429 sources; a shared NAT (church, school) can look like one heavy
client. Raise `RateLimiting:PermitLimit` deliberately, record the change,
and watch abuse signals.

## Routine operations

- **Backups:** automated PostgreSQL backups with a quarterly restore test
  into a scratch environment. A backup never restored is a rumour.
- **Content updates:** export current bank, validate new bank, import,
  check coverage, spot-check explanations, note it in the changelog.
- **Secret rotation:** rotate database and OIDC secrets on schedule and on
  any suspected exposure; secrets live only in the secret manager.
- **Releases:** tag, CI green (frontend 55, backend suite), release
  workflow publishes packages and artifacts, smoke-test the arena and
  `/health/ready`, then announce.

## Escalation

Product and licensing decisions belong to Czerny Systems
(https://www.czernysystems.com). Do not improvise public statements about
player data, rankings, or incidents; state what is verified, label the
rest unknown.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
