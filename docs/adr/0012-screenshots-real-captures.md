# ADR 0012: Screenshots are real captures, never generated imagery

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

Marketing images that do not match the product erode trust and break on first contact.

## Decision

Headless Chromium captures the built frontend at desktop and phone sizes, clicking Start Match and Enter the Championship for real; hero/demo/MP4 composite around unaltered captures; SVG wrappers keep images text-pushable.

## Consequences

Docs always show the shipping UI, including demo labels. Recapture is one script after UI changes; PNG/MP4 stay local binaries while SVGs travel with text pushes.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
