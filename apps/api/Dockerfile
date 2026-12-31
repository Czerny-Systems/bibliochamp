# Purpose: Multi-stage, non-root container for the Bibliochamp API.
# Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
# Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
# Build context: apps/api (matches docker-compose.yml: build ./apps/api,
# ports 5080:8080).
#   docker build -t bibliochamp-api .
#   docker run --rm -p 5080:8080 bibliochamp-api

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY Bibliochamp.sln ./
COPY Bibliochamp.Api/Bibliochamp.Api.csproj Bibliochamp.Api/
RUN dotnet restore Bibliochamp.Api/Bibliochamp.Api.csproj
COPY Bibliochamp.Api/ Bibliochamp.Api/
RUN dotnet publish Bibliochamp.Api/Bibliochamp.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
# Non-root runtime user.
RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/* \
    && addgroup --system appgroup && adduser --system --ingroup appgroup appuser
COPY --from=build /app/publish ./
USER appuser
ENV ASPNETCORE_ENVIRONMENT=Production \
    ASPNETCORE_URLS=http://+:8080 \
    DOTNET_EnableDiagnostics=0
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD curl -f http://localhost:8080/health || exit 1
ENTRYPOINT ["dotnet", "Bibliochamp.Api.dll"]
