# Bibliochamp Roadmap

Direction after v1.0.0, in dependency order. Nothing here is a promise or a
date; it is the honest queue. Proprietary product planning by Czerny
Systems (https://www.czernysystems.com).

## Now: make v1.0.0 production-real

1. **Real authentication:** OIDC/JWT, admin roles, per-player authorization;
   retire demo-login from any public deployment.
2. **PostgreSQL persistence** behind `IBibliochampStore` with migrations,
   backups, and a tested restore.
3. **Full-bank import path** exercised end to end: validate, import 330,
   prove 66-book coverage, export round-trip.
4. **Backend test gate:** `dotnet test` green in CI on every push; add API
   integration tests over HTTP.
5. **Trademark clearance** for the Bibliochamp name before commercial
   launch (web search check is not clearance).

## Next: connected play

6. **Realtime matches with SignalR:** server-authoritative rooms, reconnect
   handling, spectator-safe state (hidden answers stay hidden).
7. **Accounts-backed seasons:** hosted championship brackets, league
   divisions with promotion, weekly and monthly leaderboards that are real
   because the players are.
8. **Cross-device progress:** bookmarks, notes, study progress, and history
   synced through the API instead of local storage only.
9. **Daily streaks and reminders** with honest opt-in notifications.

## Later: depth

10. **Question bank growth:** deepen thin books toward an even per-book
    floor; seasonal packs (Advent, Easter, Psalms) under the same
    nine-part standard.
11. **Daily cycle expansion** from 31 entries toward a full year.
12. **Study plans:** guided reading tied to book progress, spaced repetition
    over missed questions.
13. **Accessibility audit** against WCAG, chart text equivalents, bracket
    screen-reader pass.
14. **Native shells** (iOS/Android) over the same engine and contracts if
    the web arena proves demand.
15. **Church and classroom modes:** group codes, teacher dashboards, printable
    explanation sheets. Only with safeguarding and privacy review first.

## Explicitly not planned

- Pay-to-win mechanics, loot anything, or streak-shaming dark patterns.
- Presenting demo data as live community activity, ever.
- Open-sourcing the question bank or explanations; content is the product.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
