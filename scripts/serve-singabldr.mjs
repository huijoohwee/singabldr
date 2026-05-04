import { createReadStream, existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import net from "node:net";

function hasSingabldrAppBundle(dir) {
  // The shell's index.html expects this stable entry (generated in publish repo).
  // If missing, you'll only see CSS backgrounds (e.g. grid) but no voxels.
  return existsSync(resolve(dir, "assets", "app.rebundled.js"));
}

function findFirstExistingDir(candidates, { requireAppBundle = false } = {}) {
  for (const c of candidates) {
    if (!existsSync(c)) continue;
    if (requireAppBundle && !hasSingabldrAppBundle(c)) continue;
    return c;
  }
  return null;
}

const repoRoot = process.cwd();
const localShellDir = resolve(repoRoot, "singabldr");
const localShellAssetsDir = resolve(localShellDir, "assets");
const localShellEnabled = existsSync(localShellDir);
const devBezelSsoTEnabled = String(process.env.SINGABLDR_DEV_ENFORCE_BEZEL || "").trim() === "1";
const devProxyOrigin = String(process.env.SINGABLR_PROXY_ORIGIN || "https://airvio.co").trim().replace(/\/+$/, "");
const proxyApiPrefixes = ["/api/llm/", "/api/mirofish/", "/api/threads/", "/api/flowinfish/"];
// Default to 5175 to avoid clashing with other repos' Vite default (5173).
const preferredPort = Number(process.env.SINGABLR_PORT || 5175);

async function isPortAvailable(port) {
  const canBind = async (host) => {
    return await new Promise((resolvePromise) => {
      const server = net.createServer();
      server.unref();
      server.on("error", () => resolvePromise(false));
      server.listen({ port, host }, () => {
        server.close(() => resolvePromise(true));
      });
    });
  };

  // Must match the actual server binding mode (`host: "::"`). On macOS, a port can
  // appear "free" on 127.0.0.1 but still be taken on :: / dual-stack binds.
  const v6AllOk = await canBind("::");
  if (!v6AllOk) return false;
  // Also check IPv4 wildcard to avoid dual-stack surprises.
  const v4AllOk = await canBind("0.0.0.0");
  return v4AllOk;
}

async function pickAvailablePort(preferredPort, fallbacks) {
  const candidates = [preferredPort, ...(fallbacks || [])].filter(
    (p) => Number.isFinite(p) && p > 0
  );
  for (const port of candidates) {
    // eslint-disable-next-line no-await-in-loop
    if (await isPortAvailable(port)) return port;
  }
  return preferredPort;
}

const port = await pickAvailablePort(preferredPort, [preferredPort + 1, 5176, 5177, 5174]);

const candidates = [
  resolve(repoRoot, "content", "singabldr"),
  // Local shell (this repo) fallback: enables self-contained smoke-testing of SSOT changes
  // (UI tokens, overrides.css, SW cache-busting) without requiring sibling publish repos.
  resolve(repoRoot, "singabldr"),
  resolve(repoRoot, "..", "huijoohwee", "content", "singabldr"),
  resolve(repoRoot, "..", "..", "huijoohwee", "content", "singabldr"),
];

const singabldrDir = findFirstExistingDir(candidates, { requireAppBundle: true });
if (!singabldrDir) {
  // eslint-disable-next-line no-console
  console.error("[singabldr] Could not find Singabldr static directory.");
  // eslint-disable-next-line no-console
  console.error("[singabldr] NOTE: a valid directory must include assets/app.rebundled.js; otherwise voxels will not render.");
  // eslint-disable-next-line no-console
  console.error("[singabldr] Looked for:");
  for (const c of candidates) {
    // eslint-disable-next-line no-console
    console.error(`  - ${c}`);
  }
  process.exit(1);
}

// eslint-disable-next-line no-console
console.log(`[singabldr] Serving ${singabldrDir}`);
if (localShellEnabled) {
  // eslint-disable-next-line no-console
  console.log(`[singabldr] Local shell overrides enabled from ${localShellDir}`);
}
if (devBezelSsoTEnabled) {
  // eslint-disable-next-line no-console
  console.log("[singabldr] Dev bezel SSOT injection enabled.");
}
// The final port may differ after EADDRINUSE retries; we print it after binding.

const CONTENT_TYPE_BY_EXT = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const BEZEL_SSOT_STYLE_TAG_ID = "singabldr-bezel-ssot";
const BEZEL_SSOT = {
  borderColor: "#2d3436",
  borderWidthPx: 4,
  buttonBorderWidthPx: 3,
  chipBorderWidthPx: 2,
  settingsRadiusPx: 20,
  panelRadiusPx: 16,
  chipRadiusPx: 20,
  bubbleRadiusPx: 16,
  iframeRadiusPx: 16,
  shadow: "8px 8px 0 rgba(0, 0, 0, 0.1)",
  buttonShadow: "0 6px 0 #2d3436",
  chipShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  surfaceBg: "white",
  chipBg: "rgba(0, 0, 0, 0.2)",
  settingsSectionBorderWidthPx: 3,
  settingsSectionSummaryBg: "#f1f2f6",
};

function buildBezelRule(selectors, { radiusPx }) {
  return `${selectors.join(",\n")} {\n` +
    `  background: ${BEZEL_SSOT.surfaceBg} !important;\n` +
    `  border: ${BEZEL_SSOT.borderWidthPx}px solid ${BEZEL_SSOT.borderColor} !important;\n` +
    `  border-radius: ${radiusPx}px !important;\n` +
    `  box-shadow: ${BEZEL_SSOT.shadow} !important;\n` +
    `}`;
}

function buildOutlineRule(selectors, { radiusPx, borderWidthPx, background, boxShadow }) {
  return `${selectors.join(",\n")} {\n` +
    `  border: ${borderWidthPx}px solid ${BEZEL_SSOT.borderColor} !important;\n` +
    `  border-radius: ${radiusPx}px !important;\n` +
    (background ? `  background: ${background} !important;\n` : "") +
    (boxShadow ? `  box-shadow: ${boxShadow} !important;\n` : "") +
    `}`;
}

const BEZEL_SSOT_CSS = [
  buildBezelRule(["#settings-panel"], { radiusPx: BEZEL_SSOT.settingsRadiusPx }),
  buildBezelRule(["#superagent-panel", "#history-panel", "#watermark-dropdown", "#login-screen > div"], {
    radiusPx: BEZEL_SSOT.panelRadiusPx,
  }),
  buildOutlineRule(["#superagent-btn", "#dice-btn"], {
    radiusPx: BEZEL_SSOT.panelRadiusPx,
    borderWidthPx: BEZEL_SSOT.buttonBorderWidthPx,
    boxShadow: BEZEL_SSOT.buttonShadow,
  }),
  buildOutlineRule(["#watermark", "#quick-play-mode-btn"], {
    radiusPx: BEZEL_SSOT.chipRadiusPx,
    borderWidthPx: BEZEL_SSOT.chipBorderWidthPx,
    background: BEZEL_SSOT.chipBg,
    boxShadow: BEZEL_SSOT.chipShadow,
  }),
  buildOutlineRule(["#hud", ".citizen-bubble", ".mobility-chain-card", "iframe"], {
    radiusPx: BEZEL_SSOT.bubbleRadiusPx,
    borderWidthPx: BEZEL_SSOT.chipBorderWidthPx,
  }),
  `iframe {\n` +
    `  border-color: ${BEZEL_SSOT.borderColor} !important;\n` +
    `  border-radius: ${BEZEL_SSOT.iframeRadiusPx}px !important;\n` +
    `}`,
  `#settings-panel details[data-collapsible="1"] {\n` +
    `  border-color: ${BEZEL_SSOT.borderColor} !important;\n` +
    `  border-width: ${BEZEL_SSOT.settingsSectionBorderWidthPx}px !important;\n` +
    `}`,
  `#settings-panel details[data-collapsible="1"] > summary {\n` +
    `  background: ${BEZEL_SSOT.settingsSectionSummaryBg} !important;\n` +
    `}`,
].join("\n\n");

function isLikelySpaRoute(pathname) {
  if (!pathname) return true;
  if (pathname === "/") return true;
  if (pathname.startsWith("/assets/")) return false;
  if (pathname.startsWith("/content/singabldr/assets/")) return false;
  if (pathname.startsWith("/boards/")) return false;
  if (pathname.startsWith("/content/singabldr/boards/")) return false;
  if (pathname.startsWith("/@vite/")) return false;
  return !pathname.includes(".");
}

function normalizeSingabldrPathname(pathname) {
  const raw = String(pathname || "/");
  if (raw === "/content/singabldr" || raw === "/content/singabldr/") return "/";
  if (raw.startsWith("/content/singabldr/")) return raw.slice("/content/singabldr".length);
  return raw;
}

function toSafeFsPath(pathname) {
  const raw = normalizeSingabldrPathname(pathname);
  const cleaned = decodeURIComponent(raw.split("?")[0] || "/");
  // Ensure leading slash.
  const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  // Resolve inside singabldrDir; prevent traversal.
  const abs = resolve(singabldrDir, `.${normalized}`);
  const root = resolve(singabldrDir);
  if (!(abs === root || abs.startsWith(root + sep))) return null;
  return abs;
}

async function serveFile(res, absPath, { cacheControl } = {}) {
  const ext = extname(absPath).toLowerCase();
  const contentType = CONTENT_TYPE_BY_EXT[ext] || "application/octet-stream";
  res.statusCode = 200;
  res.setHeader("Content-Type", contentType);
  res.setHeader("Cache-Control", cacheControl || "no-store");
  return await new Promise((resolvePromise) => {
    const stream = createReadStream(absPath);
    stream.on("error", () => {
      res.statusCode = 500;
      res.end("Internal Server Error");
      resolvePromise();
    });
    stream.on("end", () => resolvePromise());
    stream.pipe(res);
  });
}

async function readRequestBuffer(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

function isProxyApiPath(pathname) {
  return proxyApiPrefixes.some((prefix) => pathname.startsWith(prefix));
}

async function proxyApiRequest(req, res, targetUrl) {
  const body =
    req.method && req.method !== "GET" && req.method !== "HEAD"
      ? await readRequestBuffer(req)
      : undefined;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers || {})) {
    if (value == null) continue;
    const lower = String(key).toLowerCase();
    if (lower === "host" || lower === "content-length" || lower === "connection") continue;
    if (Array.isArray(value)) {
      for (const entry of value) headers.append(key, entry);
      continue;
    }
    headers.set(key, String(value));
  }
  const upstream = await fetch(targetUrl, {
    method: req.method || "GET",
    headers,
    body,
    duplex: body ? "half" : undefined,
  });
  const upstreamBody = Buffer.from(await upstream.arrayBuffer());
  res.statusCode = upstream.status;
  for (const [key, value] of upstream.headers.entries()) {
    const lower = key.toLowerCase();
    if (
      lower === "content-length" ||
      lower === "transfer-encoding" ||
      lower === "connection" ||
      lower === "content-encoding"
    ) {
      continue;
    }
    res.setHeader(key, value);
  }
  if (!res.hasHeader("Cache-Control")) res.setHeader("Cache-Control", "no-store");
  res.end(upstreamBody);
}

async function tryServePath(res, absPath, { cacheControl = "no-store", transformHtml = false } = {}) {
  if (!existsSync(absPath)) return false;
  if (transformHtml && extname(absPath).toLowerCase() === ".html") {
    await serveTransformedIndexHtml(res, absPath);
    return true;
  }
  await serveFile(res, absPath, { cacheControl });
  return true;
}

async function serveTransformedIndexHtml(res, absPath) {
  const html = await readFile(absPath, "utf8");
  const hiddenLoading = html.replace('<div id="loading">', '<div id="loading" style="display:none">');
  const rewritten = (() => {
    if (!devBezelSsoTEnabled) return hiddenLoading;
    const alreadyInjected = hiddenLoading.includes(`id="${BEZEL_SSOT_STYLE_TAG_ID}"`);
    const styleTag = `<style id="${BEZEL_SSOT_STYLE_TAG_ID}">${BEZEL_SSOT_CSS}</style>`;
    return alreadyInjected
      ? hiddenLoading
      : hiddenLoading.includes("</head>")
        ? hiddenLoading.replace("</head>", `  ${styleTag}\n</head>`)
        : `${styleTag}\n${hiddenLoading}`;
  })();
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(rewritten);
}

async function serveTransformedAppBundle(res, absPath) {
  const js = await readFile(absPath, "utf8");
  // 1) Force fine LOD to become visible at default camera distances in local dev.
  //    This avoids the "stuck on terrain silhouette" impression when the fine group
  //    exists but remains hidden (distance threshold too tight for the local viewport).
  const js1 = js.replace(
    /const nf = "singabldr\.board\.json", qs = 10, rf = 2, sf = 520, af = 640;/,
    'const nf = "singabldr.board.json", qs = 10, rf = 2, sf = 5000, af = 8000;',
  );

  // 2) Hide the #loading overlay once the app reaches a non-loading title.
  //    We inject a tiny MutationObserver at the end of the bundle (robust against minification changes).
  const js2 =
    js1 +
    '\n;try{var __sb_t=document.getElementById("game-title");var __sb_l=document.getElementById("loading");if(__sb_t&&__sb_l){var __sb_hide=function(){try{var s=String(__sb_t.textContent||"");if(s&&s.indexOf("Generating")<0&&s.indexOf("Loading")<0)__sb_l.style.display="none";}catch{}};__sb_hide();new MutationObserver(__sb_hide).observe(__sb_t,{childList:true,subtree:true,characterData:true});}}catch{}\n';

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(js2);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname || "/";
    const normalizedPathname = normalizeSingabldrPathname(pathname);

    // Dev/prod path normalizer:
    // Some builds compute URLs like /content/content/singabldr/... (double "content").
    // Normalize these to /content/singabldr/... so JSON registries load correctly.
    if (pathname.startsWith("/content/content/singabldr")) {
      const fixedPath = pathname.replace("/content/content/singabldr", "/content/singabldr");
      res.statusCode = 307;
      res.setHeader("Location", `${fixedPath}${url.search || ""}`);
      res.setHeader("Cache-Control", "no-store");
      res.end();
      return;
    }

    if (pathname === "/api/llm/session/key" && (req.method || "GET").toUpperCase() === "DELETE") {
      res.statusCode = 204;
      res.setHeader("Cache-Control", "no-store");
      res.end();
      return;
    }

    if (isProxyApiPath(pathname)) {
      await proxyApiRequest(req, res, `${devProxyOrigin}${pathname}${url.search || ""}`);
      return;
    }

    // Local dev should reflect the same stable SSOT bundle path used by production.
    if (
      pathname === "/" ||
      pathname === "/index.html" ||
      pathname === "/singabldr" ||
      pathname === "/singabldr/" ||
      pathname === "/singabldr/index.html" ||
      pathname === "/content/singabldr" ||
      pathname === "/content/singabldr/" ||
      pathname === "/content/singabldr/index.html"
    ) {
      const indexHtml = localShellEnabled ? resolve(localShellDir, "index.html") : resolve(singabldrDir, "index.html");
      if (existsSync(indexHtml)) {
        await serveTransformedIndexHtml(res, indexHtml);
        return;
      }
    }

    if (pathname === "/singabldr/sw.js" || pathname === "/content/singabldr/sw.js") {
      const sw = resolve(singabldrDir, "sw.js");
      if (existsSync(sw)) {
        await serveFile(res, sw, { cacheControl: "no-store" });
        return;
      }
    }

    if (pathname === "/singabldr/manifest.webmanifest" || pathname === "/content/singabldr/manifest.webmanifest") {
      const manifest = localShellEnabled
        ? resolve(localShellDir, "manifest.webmanifest")
        : resolve(singabldrDir, "manifest.webmanifest");
      if (existsSync(manifest)) {
        await serveFile(res, manifest, { cacheControl: "no-store" });
        return;
      }
    }

    if (pathname === "/singabldr/favicon.ico" || pathname === "/content/singabldr/favicon.ico") {
      const favicon = resolve(singabldrDir, "favicon.ico");
      if (existsSync(favicon)) {
        await serveFile(res, favicon, { cacheControl: "no-store" });
        return;
      }
    }

    if (
      localShellEnabled &&
      (pathname === "/assets/boot-mobility-preset.js" ||
        pathname === "/singabldr/assets/boot-mobility-preset.js" ||
        pathname === "/content/singabldr/assets/boot-mobility-preset.js")
    ) {
      if (await tryServePath(res, resolve(localShellAssetsDir, "boot-mobility-preset.js"))) return;
    }
    if (
      localShellEnabled &&
      (pathname === "/assets/boot-flowinfish-chat-guard.js" ||
        pathname === "/singabldr/assets/boot-flowinfish-chat-guard.js" ||
        pathname === "/content/singabldr/assets/boot-flowinfish-chat-guard.js")
    ) {
      if (await tryServePath(res, resolve(localShellAssetsDir, "boot-flowinfish-chat-guard.js"))) return;
    }
    if (
      localShellEnabled &&
      (pathname === "/assets/boot-bubbles-ui.js" ||
        pathname === "/singabldr/assets/boot-bubbles-ui.js" ||
        pathname === "/content/singabldr/assets/boot-bubbles-ui.js")
    ) {
      if (await tryServePath(res, resolve(localShellAssetsDir, "boot-bubbles-ui.js"))) return;
    }
    if (
      localShellEnabled &&
      (pathname === "/assets/boot-pwa.js" ||
        pathname === "/singabldr/assets/boot-pwa.js" ||
        pathname === "/content/singabldr/assets/boot-pwa.js")
    ) {
      if (await tryServePath(res, resolve(localShellAssetsDir, "boot-pwa.js"))) return;
    }
    if (
      localShellEnabled &&
      (pathname === "/assets/overrides.css" ||
        pathname === "/singabldr/assets/overrides.css" ||
        pathname === "/content/singabldr/assets/overrides.css")
    ) {
      if (await tryServePath(res, resolve(localShellAssetsDir, "overrides.css"))) return;
    }
    if (normalizedPathname === "/script-mobility-pwa.v1.json") {
      const localMobilityScript = resolve(repoRoot, "script-mobility-pwa.v1.json");
      if (await tryServePath(res, localMobilityScript)) return;
    }

    // Serve board-related SSOT directly from the dev repo (singabldr).
    // Rationale:
    // - the publish directory may contain empty/permission-locked placeholder files
    // - local dev should always reflect the SSOT JSON in this repo
    if (
      normalizedPathname === "/boards/singabldr.json" ||
      normalizedPathname === "/boards/singabldr.board.json" ||
      normalizedPathname === "/boards/singabldr.board.v2.json" ||
      normalizedPathname === "/singabldr.json"
    ) {
      const ssot = resolve(repoRoot, "singabldr.json");
      if (existsSync(ssot)) {
        await serveFile(res, ssot, { cacheControl: "no-store" });
        return;
      }
    }

    if (
      normalizedPathname === "/boards/singabldr.assets.json" ||
      normalizedPathname === "/boards/singabldr.assets.v2.json"
    ) {
      const ssot = resolve(repoRoot, "singabldr.assets.json");
      if (existsSync(ssot)) {
        await serveFile(res, ssot, { cacheControl: "no-store" });
        return;
      }
    }

    if (
      normalizedPathname === "/boards/singabldr.elements.json" ||
      normalizedPathname === "/boards/singabldr.elements.v2.json"
    ) {
      const ssot = resolve(repoRoot, "singabldr.elements.json");
      if (existsSync(ssot)) {
        await serveFile(res, ssot, { cacheControl: "no-store" });
        return;
      }
    }

    if (
      normalizedPathname === "/boards/singabldr.landmarks.geojson" ||
      normalizedPathname === "/boards/singabldr.landmarks.v2.geojson"
    ) {
      const ssot = resolve(repoRoot, "singabldr.geojson");
      if (existsSync(ssot)) {
        await serveFile(res, ssot, { cacheControl: "no-store" });
        return;
      }
    }

    // Production build bundle (visually correct). The local publish directory may not
    // contain the hashed filename, so we proxy it from airvio when missing.
    if (/^\/assets\/app-[^/]+\.js$/i.test(pathname)) {
      const localPath = resolve(singabldrDir, `.${pathname}`);
      if (existsSync(localPath)) {
        await serveFile(res, localPath, { cacheControl: "no-store" });
        return;
      }
      // Proxy from the canonical production host.
      const remoteUrl = `https://airvio.co/content/singabldr${pathname}${url.search || ""}`;
      const r = await fetch(remoteUrl);
      if (!r.ok) {
        res.statusCode = 502;
        res.end(`Bad Gateway (proxy): ${remoteUrl}`);
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/javascript; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.end(await r.text());
      return;
    }

    if (pathname === "/assets/app.rebundled.js") {
      const rebundled = resolve(singabldrDir, "assets", "app.rebundled.js");
      if (existsSync(rebundled)) {
        await serveFile(res, rebundled, { cacheControl: "no-store" });
        return;
      }
    }

    // Vite client is referenced by the production bundle. When running the static
    // publish directory locally, we provide a tiny no-op stub so the app can boot.
    if (pathname === "/@vite/client") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/javascript; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.end("/* stubbed for static dev */\nexport {};\n");
      return;
    }

    const abs = toSafeFsPath(normalizedPathname);
    if (!abs) {
      res.statusCode = 400;
      res.end("Bad Request");
      return;
    }

    // Directory → index.html
    let candidate = abs;
    try {
      const s = await stat(candidate);
      if (s.isDirectory()) candidate = resolve(candidate, "index.html");
    } catch {
      // Not found; maybe SPA route
      if (isLikelySpaRoute(normalizedPathname)) {
        candidate = resolve(singabldrDir, "index.html");
      } else {
        res.statusCode = 404;
        res.end("Not Found");
        return;
      }
    }

    await serveFile(res, candidate, {
      cacheControl:
        normalizedPathname.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-store",
    });
  } catch {
    res.statusCode = 500;
    res.end("Internal Server Error");
  }
});

async function listenWithRetries(serverInstance, preferred, fallbacks) {
  const candidates = [preferred, ...(fallbacks || [])].filter((p) => Number.isFinite(p) && p > 0);
  for (const p of candidates) {
    // eslint-disable-next-line no-await-in-loop
    const ok = await new Promise((resolvePromise) => {
      function onError(err) {
        serverInstance.off("listening", onListening);
        serverInstance.off("error", onError);
        const code = String(err && typeof err === "object" && "code" in err ? err.code : "");
        if (code === "EADDRINUSE") return resolvePromise(false);
        // eslint-disable-next-line no-console
        console.error(`[singabldr] Server error: ${code || "ERR"}`);
        resolvePromise(false);
      }
      function onListening() {
        serverInstance.off("error", onError);
        resolvePromise(true);
      }
      serverInstance.once("error", onError);
      serverInstance.once("listening", onListening);
      try {
        // Bind IPv4 wildcard so localhost/127.0.0.1 resolve to the same server process
        // and do not diverge via separate IPv6 listeners.
        serverInstance.listen({ host: "0.0.0.0", port: p });
      } catch {
        serverInstance.off("error", onError);
        serverInstance.off("listening", onListening);
        resolvePromise(false);
      }
    });
    if (ok) {
      const bound = (() => {
        try {
          const addr = serverInstance.address();
          if (addr && typeof addr === "object" && "port" in addr) return Number(addr.port) || p;
        } catch {}
        return p;
      })();
      // eslint-disable-next-line no-console
      console.log(`[singabldr] http://localhost:${bound}/`);
      // eslint-disable-next-line no-console
      console.log(`[singabldr] Node static server listening on :${bound}`);
      return bound;
    }
  }
  throw new Error(`[singabldr] Could not bind to any port (tried: ${candidates.join(", ")})`);
}

await listenWithRetries(server, port, [port + 1, 5176, 5177]);

const shutdown = () => {
  try {
    server.close(() => process.exit(0));
  } catch {
    process.exit(0);
  }
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
