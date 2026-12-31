# ADR 0005: Hash-routed static web arena, playable without a server

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

The arena should work offline, on any static host, and in screenshots, without server rewrites or accounts.

## Decision

React SPA with 15 hash routes, full question bank in the bundle, local-storage persistence, nginx SPA fallback in Docker.

## Consequences

Deep links are hash links; SEO for individual views is limited and accepted. Server features layer on through the API without breaking local play.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
