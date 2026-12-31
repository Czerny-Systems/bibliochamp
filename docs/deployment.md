# Bibliochamp Deployment

Three supported shapes: local development, Docker compose for evaluation,
and a production topology that adds the pieces v1.0.0 deliberately leaves to
the deployer (real auth, PostgreSQL, TLS).

## Local development

```bash
npm ci
npm run dev                 # web arena, http://localhost:5173
dotnet run --project apps/api/Bibliochamp.Api   # API + Swagger (dev)
npm test                    # 55 frontend tests
dotnet test apps/api/Bibliochamp.sln            # backend tests
```

The web arena is fully playable without the API. Point a connected client
at the API base `/api/v1` when exercising server matches.

## Docker compose (evaluation)

```bash
docker compose up --build   # web on :8083, api on :5080
```

`apps/web/Dockerfile` builds the static arena and serves it with nginx
(SPA fallback, immutable asset caching, healthcheck). `apps/api/Dockerfile`
publishes the .NET 8 API into a non-root runtime image with a `/health`
healthcheck. Compose wires web to depend on api; the arena still plays
locally if the API is down.

## Production topology

```mermaid
flowchart LR
  Users --> TLS[TLS reverse proxy / platform]
  TLS --> Web[Static web arena<br/>CDN or nginx]
  TLS --> API[API container<br/>ASPNETCORE_ENVIRONMENT=Production]
  API --> PG[(PostgreSQL<br/>canonical store)]
  API --> IdP[OIDC identity provider<br/>real auth, admin roles]
  API --> Secrets[Secret manager / env<br/>connection strings]
```

Production checklist:

1. Replace demo auth with OIDC/JWT; enforce admin roles; never expose
   demo-login publicly.
2. Swap the in-memory store for PostgreSQL behind `IBibliochampStore`;
   run migrations; schedule backups; test a restore.
3. Import the full 330-question bank via admin import (validate first);
   confirm `/admin/coverage` shows all 66 books.
4. Set CORS origins to the real web origin only; keep rate limiting on.
5. Terminate TLS, set HSTS, and serve the web build with immutable caching
   on hashed assets.
6. Supply every secret via environment or secret manager; rotate anything
   that ever touched a shell history or chat.
7. Wire health checks (`/health/live`, `/health/ready`) into the platform;
   alert on readiness failures and 5xx rate.
8. Rerun `dotnet test` and `npm test` in CI on the exact release tag.

## Packages

Tagged releases publish `@czerny-systems/bibliochamp-shared` (npm, GitHub
Packages, restricted) and `CzernySystems.Bibliochamp.Api` (NuGet, GitHub
Packages) via `.github/workflows/publish-packages.yml`, and attach the web
dist, tarball, NuGet package, demo MP4, and hero image to the GitHub
Release via `release.yml`. Packages are proprietary; see LICENSE.

## Rollback

Static web: redeploy the previous dist tarball. API: redeploy the previous
container image; database migrations must be backward-compatible within a
release line. Content: re-import the previous bank export; audit log shows
what changed.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
