# Bibliochamp Admin Guide

For operators of the API and content. The web admin view (`#/admin`) is a
read-only question browser for inspection; real administration happens
through the `/api/v1/admin` endpoints with proper auth in production
(demo auth in this build is for evaluation only).

## Daily checks

- `/api/v1/admin/overview`: player, question, and match counts; demo mode
  flag. Confirm the environment is the one you think it is.
- `/api/v1/admin/coverage`: per-book question counts. Production target:
  330 questions, all 66 books present.
- `/api/v1/admin/audit-log`: recent admin actions with actor and target.

## Content operations

1. **Export** the current bank: `GET /api/v1/admin/questions/export`.
   Keep the export as the rollback point.
2. **Validate** the new bank: `POST /api/v1/admin/questions/import/validate`.
   Fix every rejected row (unknown book, duplicate choices, missing
   explanation section) before importing.
3. **Import:** `POST /api/v1/admin/questions/import`. The import is audited.
4. **Verify coverage** and spot-check three explanations end to end in the
   study library.
5. **Record** the content change in the changelog.

Single-question fixes use `POST/PUT/DELETE /api/v1/admin/questions/{id}`
under the same validation.

## Player moderation

`GET /api/v1/admin/players` lists players including demo flags.
Suspend, reinstate, and reset-stats endpoints act on one player at a time
and write audit entries. Reset-stats is destructive to that player's
record; export first if there is any dispute.

## Seed management

`POST /api/v1/admin/seed/reset` restores the labelled demo seed (40 sample
questions, demo players, demo championship). This is an evaluation tool.
Running it against production data would be an incident; the runbook covers
recovery. In production, demo records must never mix into real leaderboards.

## Settings

Product, CORS, rate-limit, persistence, and game options bind from
configuration (`ProductOptions.cs`). Game-rule constants (attempts, base
points) are published rules: changing them is a product decision requiring
docs, tests, and an ADR, not an admin tweak.

## Security reminders

Admin routes require real admin roles in production; demo auth grants no
such assurance. Secrets come from the secret manager. Audit log exports
(CSV) may contain operational detail; handle as internal data.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
