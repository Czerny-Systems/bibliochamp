// =============================================================================
// Purpose: capture REAL screenshots of the built Bibliochamp web arena
// (apps/web/dist) with headless Chromium over the DevTools protocol.
// No generated imagery: every PNG is a direct browser capture. Each view is
// saved twice into docs/screenshots/: <slug>.png (full fidelity, local) and
// <slug>.svg (text wrapper embedding a JPEG, survives text-only pushes).
// Desktop 1440x900 and phone 390x844 (slug suffix -phone). Match arena is
// reached by really clicking Start Match; championship bracket by really
// clicking Enter the Championship. Demo rivals are labelled Demo in-app.
// Pattern adapted from the Czernova ERP capture script (zero npm deps:
// system/Playwright-cache Chromium + Node built-in WebSocket/fetch).
// Usage: npm run build && node scripts/capture-screenshots.mjs [--only a,b]
//        node scripts/capture-screenshots.mjs --list | --dry-run
// Env: CHROME_PATH=/path/to/chrome (optional override)
// Next: python3 scripts/build-demo-assets.py
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// =============================================================================

// -----------------------------------------------------------------------------
// Imports
// -----------------------------------------------------------------------------
import { spawn } from "node:child_process"; // launch headless Chromium
import { createHash } from "node:crypto"; // manifest checksums
import { createServer } from "node:http"; // static server for apps/web/dist
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"; // fs
import { extname, join, resolve } from "node:path"; // path helpers
import { fileURLToPath } from "node:url"; // locate repo root

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------
const REPO_ROOT = resolve(fileURLToPath(new URL("..", import.meta.url))); // repo root
const DIST_DIR = join(REPO_ROOT, "apps/web/dist"); // built frontend
const OUT_DIR = join(REPO_ROOT, "docs/screenshots"); // capture destination
const DEBUG_PORT = 9337; // Chromium remote-debugging port (localhost only)
const DESKTOP = { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }; // desktop arena
const PHONE = { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }; // phone arena
const RENDER_WAIT_MS = 700; // settle time per view
const LOAD_TIMEOUT_MS = 25000; // hard cap waiting for a view
const MIN_BODY_TEXT = 200; // a real arena view renders more than this
const JPEG_QUALITY = 78; // JPEG embedded in the SVG wrapper
const FIXED_TIMEZONE = "America/New_York"; // deterministic daily content
const FIXED_LOCALE = "en-US"; // deterministic formatting

// Views: slug, hash route, keywords proving the right view, optional in-page
// action (real click) before capture, and which viewports to capture.
const SCREENS = [
  { slug: "home", hash: "#/home", keywords: ["bibliochamp", "sixty-six books"], viewports: ["desktop", "phone"] },
  { slug: "play", hash: "#/play", keywords: ["prepare for battle", "start match"], viewports: ["desktop", "phone"] },
  { slug: "match", hash: "#/play", keywords: ["to answer", "attempt"], viewports: ["desktop", "phone"],
    action: "clickButton('Start Match')" },
  { slug: "championship", hash: "#/championship", keywords: ["championship", "quarterfinal"], viewports: ["desktop", "phone"],
    action: "clickButton('Enter the Championship')" },
  { slug: "leaderboard", hash: "#/leaderboard", keywords: ["leaderboard", "demo"], viewports: ["desktop"] },
  { slug: "daily", hash: "#/daily", keywords: ["daily bread", "verse of the day"], viewports: ["desktop", "phone"] },
  { slug: "study", hash: "#/study", keywords: ["study library", "questions found"], viewports: ["desktop", "phone"] },
  { slug: "books", hash: "#/books", keywords: ["66-book map", "old testament"], viewports: ["desktop", "phone"] },
  { slug: "profile", hash: "#/profile", keywords: ["profile", "career points"], viewports: ["desktop"] },
  { slug: "achievements", hash: "#/achievements", keywords: ["achievements", "unlocked"], viewports: ["desktop"] },
  { slug: "settings", hash: "#/settings", keywords: ["settings", "soundtrack"], viewports: ["desktop"] },
  { slug: "help", hash: "#/help", keywords: ["rules of the arena", "scoring"], viewports: ["desktop"] },
  { slug: "admin", hash: "#/admin", keywords: ["admin", "question"], viewports: ["desktop"] },
  { slug: "about", hash: "#/about", keywords: ["about", "czerny"], viewports: ["desktop"] },
];
const MIME_TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon",
  ".json": "application/json", ".woff2": "font/woff2" };

// -----------------------------------------------------------------------------
// Core Logic: Chromium discovery + static server
// -----------------------------------------------------------------------------
function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const home = process.env.HOME ?? "";
  const candidates = [
    ...globSync(join(home, ".cache/ms-playwright/chromium-*/chrome-linux64/chrome")),
    ...globSync(join(home, ".cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")),
    "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome", "/opt/meta-chromium/chrome",
  ];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Chromium found; set CHROME_PATH to a chrome/chromium binary.");
  return found;
}
function serveDist(distDir) {
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const filePath = join(distDir, urlPath === "/" ? "index.html" : urlPath);
    const target = existsSync(filePath) && extname(filePath) ? filePath : join(distDir, "index.html");
    res.writeHead(200, { "Content-Type": MIME_TYPES[extname(target)] ?? "application/octet-stream" });
    res.end(readFileSync(target));
  });
  return new Promise((resolveServer) =>
    server.listen(0, "127.0.0.1", () => resolveServer({ server, port: server.address().port })));
}

// -----------------------------------------------------------------------------
// Core Logic: minimal CDP client (Node built-in WebSocket, no dependencies)
// -----------------------------------------------------------------------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); // promise delay
async function connectCdp() {
  let targets = null;
  for (let attempt = 0; attempt < 50 && !targets; attempt++) {
    try { targets = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json(); }
    catch { await sleep(200); }
  }
  const page = targets?.find((t) => t.type === "page");
  if (!page) throw new Error("Chromium debugging target never appeared.");
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => { socket.onopen = resolveOpen; socket.onerror = rejectOpen; });
  let nextId = 1;
  const pending = new Map();
  let inflight = 0;
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Network.requestWillBeSent") inflight++;
    else if (message.method === "Network.loadingFinished" || message.method === "Network.loadingFailed") {
      inflight = Math.max(0, inflight - 1);
    } else if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  const send = (method, params = {}) => new Promise((resolveSend) => {
    const id = nextId++;
    pending.set(id, resolveSend);
    socket.send(JSON.stringify({ id, method, params }));
  });
  return { socket, send, inflight: () => inflight };
}
async function evaluate(send, expression) {
  const reply = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (reply.result?.exceptionDetails) {
    throw new Error(`evaluate failed: ${reply.result.exceptionDetails.exception?.description ?? expression}`);
  }
  return reply.result?.result?.value;
}

// -----------------------------------------------------------------------------
// Core Logic: deterministic rendering + waits + capture
// -----------------------------------------------------------------------------
async function applyViewport(send, viewport) {
  await send("Emulation.setDeviceMetricsOverride", viewport);
  await send("Emulation.setTimezoneOverride", { timezoneId: FIXED_TIMEZONE });
  await send("Emulation.setLocaleOverride", { locale: FIXED_LOCALE }).catch(() => {});
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
}
async function waitForRender(send, cdp, screen) {
  const started = Date.now();
  let lastState = null;
  while (Date.now() - started < LOAD_TIMEOUT_MS) {
    const state = await evaluate(send, `({
      ready: document.readyState, text: document.body?.innerText ?? "",
      title: document.title,
      fontsReady: document.fonts ? document.fonts.status === "loaded" : true })`);
    lastState = state;
    const lower = state.text.toLowerCase();
    const keywordHit = screen.keywords.every((k) => lower.includes(k));
    if (state.ready === "complete" && state.fontsReady && cdp.inflight() === 0
        && state.text.length > MIN_BODY_TEXT && keywordHit) {
      await sleep(RENDER_WAIT_MS);
      return state;
    }
    await sleep(250);
  }
  throw new Error(`did not render (keywords: ${screen.keywords.join("|")}; ` +
    `title="${lastState?.title}" text=${lastState?.text.length} chars)`);
}
function svgWrapper(slug, jpegBase64, width, height) {
  const title = `Bibliochamp ${slug} - real app capture (demo rivals labelled Demo in-app)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" ` +
    `viewBox="0 0 ${width} ${height}" role="img"><title>${title}</title>` +
    `<image width="${width}" height="${height}" href="data:image/jpeg;base64,${jpegBase64}"/></svg>\n`;
}
async function captureScreen(send, cdp, baseUrl, screen, viewportName) {
  const viewport = viewportName === "phone" ? PHONE : DESKTOP;
  const slug = viewportName === "phone" ? `${screen.slug}-phone` : screen.slug;
  await applyViewport(send, viewport);
  // Fresh storage per capture so brackets/history never leak between views.
  await send("Page.navigate", { url: `${baseUrl}/#/home` });
  await sleep(600);
  await evaluate(send, "localStorage.clear(); sessionStorage.clear(); true");
  await send("Page.reload", { ignoreCache: true }); // React state must forget prior captures too
  await sleep(600);
  await send("Page.navigate", { url: `${baseUrl}/${screen.hash}` });
  await sleep(500);
  if (screen.action) {
    // Real click on the real button, exactly as a player would.
    const clicked = await evaluate(send, `(() => {
      const clickButton = (label) => {
        const btn = [...document.querySelectorAll("button")]
          .find((b) => b.innerText.toLowerCase().includes(label.toLowerCase()));
        if (!btn) return false; btn.click(); return true;
      };
      return ${screen.action};
    })()`);
    if (!clicked) throw new Error(`${slug}: action button not found (${screen.action})`);
    await sleep(900); // countdown / bracket build settle
  }
  const state = await waitForRender(send, cdp, screen);
  await evaluate(send, "window.scrollTo(0, 0); true");
  await sleep(200);
  const png = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const jpeg = await send("Page.captureScreenshot", { format: "jpeg", quality: JPEG_QUALITY, captureBeyondViewport: false });
  const pngBuffer = Buffer.from(png.result.data, "base64");
  const width = viewport.width * viewport.deviceScaleFactor;
  const height = viewport.height * viewport.deviceScaleFactor;
  const svgText = svgWrapper(slug, jpeg.result.data, width, height);
  writeFileSync(join(OUT_DIR, `${slug}.png`), pngBuffer);
  writeFileSync(join(OUT_DIR, `${slug}.svg`), svgText);
  console.log(`${slug}.png route=${screen.hash} viewport=${viewportName} title="${state.title}" ` +
    `png=${Math.round(pngBuffer.length / 1024)}KB svg=${Math.round(svgText.length / 1024)}KB`);
  return { slug, route: screen.hash, viewport: viewportName, title: state.title,
    width, height, pngBytes: pngBuffer.length, svgBytes: svgText.length,
    pngSha256: createHash("sha256").update(pngBuffer).digest("hex") };
}

// -----------------------------------------------------------------------------
// Exports / entry point
// -----------------------------------------------------------------------------
async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log("Usage: node scripts/capture-screenshots.mjs [--only home,match] [--list] [--dry-run]");
    return;
  }
  const onlyIdx = argv.indexOf("--only");
  const only = onlyIdx >= 0 ? new Set(argv[onlyIdx + 1].split(",").map((s) => s.trim())) : null;
  const screens = only ? SCREENS.filter((s) => only.has(s.slug)) : SCREENS;
  if (argv.includes("--list")) {
    for (const s of SCREENS) console.log(`${s.slug.padEnd(14)} ${s.hash} [${s.viewports.join("+")}]`);
    return;
  }
  const chromePath = findChrome();
  const distReady = existsSync(join(DIST_DIR, "index.html"));
  if (argv.includes("--dry-run")) {
    console.log(`DRY RUN chromium=${chromePath} dist=${distReady ? "built" : "NOT BUILT"} ` +
      `views=${screens.length} captures=${screens.reduce((n, s) => n + s.viewports.length, 0)}`);
    return;
  }
  if (!distReady) throw new Error("apps/web/dist/index.html missing; run npm run build first.");
  mkdirSync(OUT_DIR, { recursive: true });
  const { server, port } = await serveDist(DIST_DIR);
  const baseUrl = `http://127.0.0.1:${port}`;
  const chrome = spawn(chromePath, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--force-color-profile=srgb", `--window-size=${DESKTOP.width},${DESKTOP.height}`,
    `--remote-debugging-port=${DEBUG_PORT}`, "--remote-debugging-address=127.0.0.1",
    "--user-data-dir=/tmp/bibliochamp-capture-profile", "about:blank",
  ], { stdio: "ignore" });
  const manifest = [];
  const failures = [];
  try {
    const cdp = await connectCdp();
    const { socket, send } = cdp;
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Network.enable");
    await send("Page.addScriptToEvaluateOnNewDocument", {
      source: `document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = "*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}";
        document.head.appendChild(style);
      });`,
    });
    for (const screen of screens) {
      for (const viewportName of screen.viewports) {
        try { manifest.push(await captureScreen(send, cdp, baseUrl, screen, viewportName)); }
        catch (error) { failures.push(error.message); console.error(`FAILED ${screen.slug}/${viewportName}: ${error.message}`); }
      }
    }
    socket.close();
  } finally {
    chrome.kill();
    server.close();
  }
  writeFileSync(join(OUT_DIR, "manifest.json"),
    JSON.stringify({ captures: manifest, failures }, null, 2) + "\n");
  console.log(`Done: ${manifest.length} captures -> ${OUT_DIR}`);
  if (failures.length) process.exit(1);
  console.log("Next: python3 scripts/build-demo-assets.py");
}
main().catch((error) => { console.error(error.message ?? error); process.exit(1); });
