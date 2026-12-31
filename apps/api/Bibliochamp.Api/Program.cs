// ============================================================================
// Purpose: Composition root for the Bibliochamp API (.NET 8 minimal APIs).
//          Versioned /api/v1 routes, problem-details errors, rate limiting,
//          config-driven CORS, security headers, structured logging, Swagger.
//          Demo mode serves seeded demo players and a representative demo
//          question sample; production requires real OIDC/JWT auth and
//          PostgreSQL (see Configuration/ProductOptions.cs). No secrets here.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using Bibliochamp.Api.Configuration;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Endpoints;
using Bibliochamp.Api.Middleware;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.OpenApi.Models;

// ===== Core Logic =====
var builder = WebApplication.CreateBuilder(args);

// Configuration (appsettings + environment overrides; secrets via env/secret manager only).
builder.Services.Configure<ProductOptions>(builder.Configuration.GetSection("Product"));
builder.Services.Configure<CorsOptions>(builder.Configuration.GetSection("Cors"));
builder.Services.Configure<RateLimitOptions>(builder.Configuration.GetSection("RateLimiting"));
builder.Services.Configure<PersistenceOptions>(builder.Configuration.GetSection("Persistence"));
builder.Services.Configure<GameOptions>(builder.Configuration.GetSection("Game"));

var product = builder.Configuration.GetSection("Product").Get<ProductOptions>() ?? new ProductOptions();
var cors = builder.Configuration.GetSection("Cors").Get<CorsOptions>() ?? new CorsOptions();
var rateLimit = builder.Configuration.GetSection("RateLimiting").Get<RateLimitOptions>() ?? new RateLimitOptions();

// Seeded in-memory demo store behind the repository interface (PostgreSQL-ready).
builder.Services.AddSingleton<IBibliochampStore, InMemoryBibliochampStore>();

builder.Services.AddProblemDetails();
builder.Services.AddHealthChecks();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = $"{product.Name} API",
        Version = "v1",
        Description = $"Bible championship game API by {product.Company}. Demo players and a representative " +
                      "demo question sample are seeded and labelled demo; the full question bank lives in " +
                      "the frontend and loads through the admin import endpoint. Answers stay hidden until " +
                      "a question is resolved or revealed. Proprietary software; all rights reserved.",
        Contact = new OpenApiContact { Name = product.Company, Url = new Uri(product.Website) },
    });
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("WebClient", policy => policy
        .WithOrigins(cors.AllowedOrigins.ToArray())
        .AllowAnyHeader()
        .AllowAnyMethod());
});

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(context =>
        RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            factory: _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = rateLimit.PermitLimit,
                Window = TimeSpan.FromSeconds(rateLimit.WindowSeconds),
                QueueLimit = 0,
            }));
});

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
    options.SerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
});

var app = builder.Build();

// Structured request logging (method/path/status/duration; no payloads, no secrets).
app.Use(async (context, next) =>
{
    var started = DateTime.UtcNow;
    await next();
    app.Logger.LogInformation("{Method} {Path} -> {Status} in {ElapsedMs}ms",
        context.Request.Method, context.Request.Path, context.Response.StatusCode,
        (DateTime.UtcNow - started).TotalMilliseconds);
});

app.UseMiddleware<ProblemDetailsMiddleware>();
app.UseMiddleware<SecurityHeadersMiddleware>();
app.UseMiddleware<DemoRbacMiddleware>();
app.UseCors("WebClient");
app.UseRateLimiter();

if (app.Environment.IsDevelopment() || product.DemoMode)
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", $"{product.Name} API v1");
        options.DocumentTitle = $"{product.Name} API";
    });
}

// Root + unversioned health for load balancers; versioned health lives in MapPlatform.
app.MapGet("/", () => Results.Ok(new
{
    Product = product.Name,
    Company = product.Company,
    Website = product.Website,
    Version = product.Version,
    DemoMode = product.DemoMode,
    Api = "/api/v1",
    Swagger = "/swagger",
}));
app.MapHealthChecks("/health/live");
app.MapGet("/health", () => Results.Ok(new { Status = "Healthy", Timestamp = DateTime.UtcNow }));

var api = app.MapGroup("/api/v1");
api.MapPlatform();
api.MapPlayers();
api.MapQuestions();
api.MapDaily();
api.MapMatches();
api.MapCompetitions();
api.MapStudy();
api.MapAdmin();

app.Run();

// Exposed for potential WebApplicationFactory integration tests.
public partial class Program { }
