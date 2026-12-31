# Purpose: multi-stage container for the Bibliochamp web arena (static build
# served by nginx). Product: Bibliochamp by Czerny Systems
# (https://www.czernysystems.com). Copyright (c) 2026 Czerny Systems.
# All rights reserved. Proprietary.
# Build context: apps/web (matches docker-compose.yml: build ./apps/web,
# ports 8083:80). NOTE: the build needs the workspace root lockfile for a
# reproducible install; from the repo root prefer:
#   docker compose up --build
# Standalone: docker build -t bibliochamp-web apps/web

FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY index.html vite.config.ts tsconfig.json ./
COPY src ./src
RUN npm run build

FROM nginx:1.27-alpine AS runtime
# SPA fallback so hash/deep links always serve the arena shell.
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / { try_files $uri $uri/ /index.html; }\n  location /assets/ { expires 30d; add_header Cache-Control "public, immutable"; }\n}\n' > /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -q -O /dev/null http://localhost/ || exit 1
