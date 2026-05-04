import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import net from "node:net";

function findFirstExistingDir(candidates) {
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return null;
}

function spawnChild(label, command, args, { cwd, env } = {}) {
  const child = spawn(command, args, {
    cwd,
    env: { ...process.env, ...(env || {}) },
    stdio: "inherit",
  });
  child.on("exit", (code, signal) => {
    const suffix = signal ? `signal=${signal}` : `code=${code}`;
    // eslint-disable-next-line no-console
    console.log(`[dev] ${label} exited (${suffix})`);
  });
  return child;
}

async function isPortAvailable(port) {
  const isListening = async (host) =>
    await new Promise((resolvePromise) => {
      const socket = net.createConnection({ host, port });
      let settled = false;
      const finish = (v) => {
        if (settled) return;
        settled = true;
        try {
          socket.destroy();
        } catch {
          // ignore
        }
        resolvePromise(v);
      };
      socket.setTimeout(220);
      socket.on("connect", () => finish(true));
      socket.on("timeout", () => finish(false));
      socket.on("error", () => finish(false));
    });

  // If any local loopback endpoint is already listening, treat the port as unavailable.
  // This avoids "split traffic" when two servers can bind the same port in different stacks.
  // eslint-disable-next-line no-await-in-loop
  if (await isListening("127.0.0.1")) return false;
  // eslint-disable-next-line no-await-in-loop
  if (await isListening("::1")) return false;

  const canBind = async (host) =>
    await new Promise((resolvePromise) => {
      const server = net.createServer();
      server.unref();
      server.on("error", () => resolvePromise(false));
      server.listen({ port, host }, () => server.close(() => resolvePromise(true)));
    });

  // Must match the actual server binding mode (`host: "::"`). On macOS, a port can
  // appear "free" on 127.0.0.1 but still be taken on :: / dual-stack binds.
  const v6AllOk = await canBind("::");
  if (!v6AllOk) return false;
  // Also check IPv4 wildcard to avoid dual-stack surprises.
  const v4AllOk = await canBind("0.0.0.0");
  return v4AllOk;
}

async function pickAvailablePort(preferredPort, fallbacks) {
  const candidates = [preferredPort, ...(fallbacks || [])].filter((p) => Number.isFinite(p) && p > 0);
  for (const port of candidates) {
    // eslint-disable-next-line no-await-in-loop
    if (await isPortAvailable(port)) return port;
  }
  return preferredPort;
}

function parseCliPort(argv) {
  for (let i = 0; i < argv.length; i++) {
    const a = String(argv[i] || "");
    if (a === "--port") {
      const next = Number(argv[i + 1]);
      return Number.isFinite(next) && next > 0 ? next : null;
    }
    const m = a.match(/^--port=(\d+)$/);
    if (m) {
      const n = Number(m[1]);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
  }
  return null;
}

const repoRoot = process.cwd();

// Default to 5175 to avoid clashing with other repos' Vite default (5173).
const cliPort = parseCliPort(process.argv.slice(2));
const envPort = Number(process.env.SINGABLDR_PORT || 0);
const portPreferred = Number.isFinite(cliPort) && cliPort > 0 ? cliPort : envPort > 0 ? envPort : 5175;
const strictPort = Number.isFinite(cliPort) && cliPort > 0;
const port = strictPort
  ? portPreferred
  : await pickAvailablePort(portPreferred, [portPreferred + 1, 5176, 5177, 5174]);

if (strictPort) {
  const ok = await isPortAvailable(port);
  if (!ok) {
    // eslint-disable-next-line no-console
    console.error(`[dev] Port ${port} is already in use. Stop the existing process or use a different --port.`);
    process.exit(1);
  }
}

// Serve the publish directory (Cloudflare Pages content) as static files.
// Singabldr is intentionally deployed as a static app; no external backends are required.
const singabldrCandidates = [
  resolve(repoRoot, "content", "singabldr"),
  resolve(repoRoot, "..", "huijoohwee", "content", "singabldr"),
  resolve(repoRoot, "..", "..", "huijoohwee", "content", "singabldr"),
];
const singabldrDir = findFirstExistingDir(singabldrCandidates);

// eslint-disable-next-line no-console
console.log("[dev] Starting Singabldr (static-only):");
if (!singabldrDir) {
  // eslint-disable-next-line no-console
  console.log("  - Singabldr: (not found) — skipping server");
  // eslint-disable-next-line no-console
  console.log("    Looked for:");
  for (const c of singabldrCandidates) {
    // eslint-disable-next-line no-console
    console.log(`      - ${c}`);
  }
  process.exit(1);
}

// eslint-disable-next-line no-console
console.log(`  - Singabldr: (static) starting...`);
// eslint-disable-next-line no-console
console.log(`    (Serving from: ${singabldrDir})`);
// serve-singabldr.mjs prints the final URL after binding (it may retry ports on EADDRINUSE).

// Use the repo's Node static server (serves a /@vite/client stub needed by prod bundle).
spawnChild(
  "singabldr",
  "node",
  ["./scripts/serve-singabldr.mjs"],
  { cwd: repoRoot, env: { SINGABLR_PORT: String(port) } },
);
