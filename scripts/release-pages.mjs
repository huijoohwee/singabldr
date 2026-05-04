import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import { getSingabldrJsonPaths } from "./singabldr-json-paths.mjs";

function fail(message) {
  // eslint-disable-next-line no-console
  console.error(`[release:pages] ${message}`);
  process.exit(1);
}

function run(command, args, { cwd, allowFailure } = {}) {
  const r = spawnSync(command, args, {
    cwd,
    env: process.env,
    stdio: "inherit",
  });
  if (r.error) fail(`${command} failed: ${String(r.error?.message || r.error)}`);
  if (!allowFailure && r.status !== 0) {
    fail(`${command} ${args.join(" ")} exited with code ${r.status}`);
  }
  return r;
}

function runCapture(command, args, { cwd, allowFailure } = {}) {
  const r = spawnSync(command, args, {
    cwd,
    env: process.env,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (r.error) fail(`${command} failed: ${String(r.error?.message || r.error)}`);
  if (!allowFailure && r.status !== 0) {
    // eslint-disable-next-line no-console
    console.error(r.stderr || "");
    fail(`${command} ${args.join(" ")} exited with code ${r.status}`);
  }
  return { status: r.status ?? 0, stdout: r.stdout || "", stderr: r.stderr || "" };
}

function findFirstExistingDir(candidates) {
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return null;
}

function findGitRoot(startDir) {
  let dir = startDir;
  for (let i = 0; i < 12; i++) {
    if (!dir) return null;
    if (existsSync(resolve(dir, ".git"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
  return null;
}

function parseArgs(argv) {
  const out = { dryRun: false };
  for (const a of argv) {
    if (a === "--dry-run") out.dryRun = true;
  }
  return out;
}

function assertIncludes(filePath, needle, label) {
  if (!existsSync(filePath)) fail(`Missing required file: ${filePath}`);
  const text = readFileSync(filePath, "utf8");
  if (!text.includes(needle)) fail(`Missing required ${label} in ${filePath}`);
}

function assertMatches(filePath, pattern, label) {
  if (!existsSync(filePath)) fail(`Missing required file: ${filePath}`);
  const text = readFileSync(filePath, "utf8");
  if (!pattern.test(text)) fail(`Missing required ${label} in ${filePath}`);
}

function assertNoForbiddenTerms(filePath, terms) {
  if (!existsSync(filePath)) return;
  const text = readFileSync(filePath, "utf8");
  for (const term of terms) {
    if (text.includes(term)) fail(`Forbidden term "${term}" found in ${filePath}`);
  }
}

function assertFileNonEmpty(filePath, label) {
  if (!existsSync(filePath)) fail(`Missing required file: ${label} (${filePath})`);
  const s = statSync(filePath);
  if (!s.isFile()) fail(`Required path is not a file: ${label} (${filePath})`);
  if (!(s.size > 0)) fail(`Required file is empty: ${label} (${filePath})`);
}

function assertFileSizeMatches(srcPath, dstPath, label) {
  assertFileNonEmpty(srcPath, `${label} (src)`);
  assertFileNonEmpty(dstPath, `${label} (dst)`);
  const a = statSync(srcPath).size;
  const b = statSync(dstPath).size;
  if (a !== b) fail(`Size mismatch: ${label} src=${a} dst=${b} (${dstPath})`);
}

function sha256OfFile(path) {
  const buf = readFileSync(path);
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function assertFileShaMatches(srcPath, dstPath, label) {
  assertFileNonEmpty(srcPath, `${label} (src)`);
  assertFileNonEmpty(dstPath, `${label} (dst)`);
  const a = sha256OfFile(srcPath);
  const b = sha256OfFile(dstPath);
  if (a !== b) fail(`Content mismatch (sha256): ${label} (${dstPath})`);
}

function buildContentIndexHtml(shellIndexPath) {
  const shellHtml = readFileSync(shellIndexPath, "utf8");
  return shellHtml.replace('<base href="/content/singabldr/" />', '<base href="./" />');
}

function assertFileTextMatches(expectedText, dstPath, label) {
  assertFileNonEmpty(dstPath, `${label} (dst)`);
  const actual = readFileSync(dstPath, "utf8");
  if (actual !== expectedText) fail(`Text mismatch: ${label} (${dstPath})`);
}

function assertShellIndexAssetsExist(indexPath, assetsDir, label) {
  if (!existsSync(indexPath)) fail(`Missing required file: ${indexPath}`);
  const html = readFileSync(indexPath, "utf8");
  const pattern = /(?:src|href)="\.\/assets\/([^"#?]+)(?:\?[^"]*)?"/g;
  let match = pattern.exec(html);
  while (match) {
    const rel = String(match[1] || "").trim();
    if (rel && !existsSync(resolve(assetsDir, rel))) {
      fail(`Missing shell asset for ${label}: ${resolve(assetsDir, rel)}`);
    }
    match = pattern.exec(html);
  }
}

const args = parseArgs(process.argv.slice(2));
const scriptPath = fileURLToPath(import.meta.url);
const scriptsDir = dirname(scriptPath);
const repoRoot = resolve(scriptsDir, "..");

const LS_KEY_RELEASE_PAGES_PUSH = "RELEASE_PAGES_PUSH";

// 1) Sync SSOT -> Pages publish repo
run("node", [resolve(repoRoot, "scripts", "sync-pages.mjs")], { cwd: repoRoot });

// 2) Locate Pages publish repo root
function buildPagesSingabldrDirCandidates(startDir) {
  const out = [];

  const explicitDir = String(process.env.SINGABLDR_PAGES_SINGABLDR_DIR || "").trim();
  if (explicitDir) out.push(resolve(explicitDir));

  const explicitRepoRoot = String(process.env.SINGABLDR_PAGES_REPO_ROOT || "").trim();
  if (explicitRepoRoot) out.push(resolve(explicitRepoRoot, "content", "singabldr"));

  let dir = startDir;
  for (let depth = 0; depth < 6; depth += 1) {
    out.push(resolve(dir, "huijoohwee", "content", "singabldr"));
    out.push(resolve(dir, "..", "huijoohwee", "content", "singabldr"));
    dir = resolve(dir, "..");
  }

  const seen = new Set();
  return out.filter(p => {
    if (seen.has(p)) return false;
    seen.add(p);
    return true;
  });
}

const pagesCandidates = buildPagesSingabldrDirCandidates(repoRoot);
const pagesSingabldrDir = findFirstExistingDir(pagesCandidates);
if (!pagesSingabldrDir) {
  fail("Could not find /huijoohwee/content/singabldr (Pages publish directory).");
}

const pagesRepoRoot = findGitRoot(pagesSingabldrDir);
if (!pagesRepoRoot) {
  fail(`Could not find a git repo root for: ${pagesSingabldrDir}`);
}

// 2.5) Validate synced artifacts are present + readable (do not release placeholders)
const pagesSingabldrRoot = resolve(pagesRepoRoot, "content", "singabldr");
const pagesShellRoot = resolve(pagesRepoRoot, "singabldr");
const localShellRoot = resolve(repoRoot, "singabldr");
const localShellAssetsRoot = resolve(localShellRoot, "assets");
const jsonPaths = getSingabldrJsonPaths(repoRoot);
const expectedContentIndexHtml = buildContentIndexHtml(resolve(localShellRoot, "index.html"));
const requiredCopies = [
  {
    label: "board",
    src: jsonPaths.board,
    dst: resolve(pagesSingabldrRoot, "boards", "singabldr.board.v2.json"),
  },
  {
    label: "shell board",
    src: jsonPaths.board,
    dst: resolve(pagesShellRoot, "boards", "singabldr.board.v2.json"),
  },
  {
    label: "landmarks geojson",
    src: resolve(repoRoot, "singabldr.geojson"),
    dst: resolve(pagesSingabldrRoot, "boards", "singabldr.landmarks.v2.geojson"),
  },
  {
    label: "shell landmarks geojson",
    src: resolve(repoRoot, "singabldr.geojson"),
    dst: resolve(pagesShellRoot, "boards", "singabldr.landmarks.v2.geojson"),
  },
  {
    label: "assets json",
    src: jsonPaths.boardAssets,
    dst: resolve(pagesSingabldrRoot, "boards", "singabldr.assets.v2.json"),
  },
  {
    label: "shell assets json",
    src: jsonPaths.boardAssets,
    dst: resolve(pagesShellRoot, "boards", "singabldr.assets.v2.json"),
  },
  {
    label: "elements json",
    src: jsonPaths.boardElements,
    dst: resolve(pagesSingabldrRoot, "boards", "singabldr.elements.v2.json"),
  },
  {
    label: "shell elements json",
    src: jsonPaths.boardElements,
    dst: resolve(pagesShellRoot, "boards", "singabldr.elements.v2.json"),
  },
  {
    label: "demo script",
    src: jsonPaths.demoScript,
    dst: resolve(pagesSingabldrRoot, "script-0000.json"),
  },
  {
    label: "demo chat script (versioned)",
    src: jsonPaths.swarmLoopScript,
    dst: resolve(pagesSingabldrRoot, "script-singabuildr-0000.v2.json"),
  },
  {
    label: "mobility script",
    src: jsonPaths.mobilityScript,
    dst: resolve(pagesSingabldrRoot, "script-mobility-pwa.v1.json"),
  },
  {
    label: "shell mobility script",
    src: jsonPaths.mobilityScript,
    dst: resolve(pagesShellRoot, "script-mobility-pwa.v1.json"),
  },
  {
    label: "shell index",
    src: resolve(localShellRoot, "index.html"),
    dst: resolve(pagesShellRoot, "index.html"),
  },
  {
    label: "shell manifest",
    src: resolve(localShellRoot, "manifest.webmanifest"),
    dst: resolve(pagesShellRoot, "manifest.webmanifest"),
  },
  {
    label: "content manifest",
    src: resolve(localShellRoot, "manifest.webmanifest"),
    dst: resolve(pagesSingabldrRoot, "manifest.webmanifest"),
  },
  {
    label: "service worker (content)",
    src: resolve(localShellRoot, "sw.js"),
    dst: resolve(pagesSingabldrRoot, "sw.js"),
  },
  {
    label: "service worker (shell)",
    src: resolve(localShellRoot, "sw.js"),
    dst: resolve(pagesShellRoot, "sw.js"),
  },
  {
    label: "shell prompts",
    src: jsonPaths.flowinfishPrompts,
    dst: resolve(pagesShellRoot, "flowinfish.prompts.json"),
  },
  {
    label: "content prompts",
    src: jsonPaths.flowinfishPrompts,
    dst: resolve(pagesSingabldrRoot, "flowinfish.prompts.json"),
  },
  {
    label: "shell domains",
    src: jsonPaths.flowinfishDomains,
    dst: resolve(pagesShellRoot, "flowinfish.domains.json"),
  },
  {
    label: "content domains",
    src: jsonPaths.flowinfishDomains,
    dst: resolve(pagesSingabldrRoot, "flowinfish.domains.json"),
  },
  {
    label: "shell app bundle",
    src: resolve(localShellAssetsRoot, "app.rebundled.js"),
    dst: resolve(pagesShellRoot, "assets", "app.rebundled.js"),
  },
  {
    label: "content app bundle",
    src: resolve(localShellAssetsRoot, "app.rebundled.js"),
    dst: resolve(pagesSingabldrRoot, "assets", "app.rebundled.js"),
  },
];
for (const item of requiredCopies) {
  // Some repos may intentionally omit certain optional artifacts; only validate those that exist in SSOT.
  if (!existsSync(item.src)) continue;
  assertFileSizeMatches(item.src, item.dst, item.label);
}
// ENFORCE SSOT: these must match exactly (FORBID direct edits in publish repo).
for (const item of requiredCopies) {
  if (!existsSync(item.src)) continue;
  if (item.label.indexOf("boot asset") >= 0 || item.label.indexOf("overrides css") >= 0) {
    assertFileShaMatches(item.src, item.dst, `SSOT asset: ${item.label}`);
  }
}
assertFileTextMatches(expectedContentIndexHtml, resolve(pagesSingabldrRoot, "index.html"), "content index");
assertFileShaMatches(resolve(localShellRoot, "index.html"), resolve(pagesShellRoot, "index.html"), "shell index");
assertShellIndexAssetsExist(resolve(localShellRoot, "index.html"), localShellAssetsRoot, "local shell");
assertShellIndexAssetsExist(resolve(pagesShellRoot, "index.html"), resolve(pagesShellRoot, "assets"), "pages shell");
assertShellIndexAssetsExist(resolve(pagesSingabldrRoot, "index.html"), resolve(pagesSingabldrRoot, "assets"), "pages content");

// 3) Hard safety checks: refuse to deploy local-only secrets/docs
const forbiddenPaths = [
  resolve(pagesRepoRoot, "content", "singabldr", "user-secrets.local.json"),
  resolve(pagesRepoRoot, "content", "singabldr", "user-secrets.json"),
  resolve(pagesRepoRoot, "content", "singabldr", "LLM_KEYS.md"),
];
for (const p of forbiddenPaths) {
  if (existsSync(p)) fail(`Forbidden file exists (must not deploy): ${p}`);
}

const rootHeaders = resolve(pagesRepoRoot, "_headers");
assertIncludes(rootHeaders, "Content-Security-Policy:", "CSP policy");
assertIncludes(rootHeaders, "connect-src 'self'", "same-origin connect-src");
assertIncludes(rootHeaders, "Strict-Transport-Security:", "HSTS policy");

const singabldrIndex = resolve(pagesRepoRoot, "content", "singabldr", "index.html");
assertMatches(
  singabldrIndex,
  /<script[^>]+type="module"[^>]+src="\.\/assets\/(?:app-[^"]+\.js|app\.rebundled\.js)(?:\?[^"]*)?"/,
  "module app entry",
);
assertIncludes(singabldrIndex, "manifest.webmanifest", "PWA manifest link");
assertIncludes(singabldrIndex, "boot-pwa.js", "PWA boot entry");
assertFileNonEmpty(resolve(pagesRepoRoot, "content", "singabldr", "manifest.webmanifest"), "PWA manifest");
assertFileNonEmpty(resolve(pagesRepoRoot, "content", "singabldr", "sw.js"), "service worker");
assertFileNonEmpty(resolve(pagesRepoRoot, "content", "singabldr", "assets", "boot-pwa.js"), "PWA boot script");
assertFileNonEmpty(resolve(pagesRepoRoot, "content", "singabldr", "assets", "app.rebundled.js"), "content app bundle");
assertFileNonEmpty(resolve(pagesRepoRoot, "singabldr", "assets", "app.rebundled.js"), "shell app bundle");

const forbiddenTerms = [
  ["Deer", "Flow"].join(""),
  ["deer", "flow"].join(""),
  ["Miro", "Fish"].join(""),
  ["Miro", "fish"].join(""),
  ["miro", "fish"].join(""),
  ["Infini", "Town"].join(""),
  ["infini", "town"].join(""),
];
assertNoForbiddenTerms(resolve(pagesRepoRoot, "content", "singabldr", "assets", "app.rebundled.js"), forbiddenTerms);
assertNoForbiddenTerms(singabldrIndex, forbiddenTerms);
assertNoForbiddenTerms(resolve(pagesRepoRoot, "singabldr", "assets", "app.rebundled.js"), forbiddenTerms);
assertNoForbiddenTerms(resolve(pagesRepoRoot, "singabldr", "index.html"), forbiddenTerms);

// 4) Stage + commit
const stageAll = String(process.env.RELEASE_STAGE_ALL || "") === "1";
const commitMessage =
  String(process.env.RELEASE_MSG || "").trim() ||
  `sync(singabldr): pages ${new Date().toISOString().slice(0, 10)}`;

const rel = (absPath) => absPath.replace(pagesRepoRoot.replace(/\/+$/, "") + "/", "");

const singabldrContentDir = resolve(pagesRepoRoot, "content", "singabldr");
const singabldrShellDir = resolve(pagesRepoRoot, "singabldr");
const targets = [rel(singabldrContentDir), rel(singabldrShellDir)];

// ENFORCE: release pipeline must be the only path to change prod.
// Refuse to proceed if there are changes outside the allowed staging targets.
const statusAll = runCapture("git", ["status", "--porcelain", "-z"], { cwd: pagesRepoRoot });
if (statusAll.stdout) {
  const entries = statusAll.stdout.split("\0").filter(Boolean);
  const allow = new Set(targets);
  const allowDirPrefixes = targets
    .map((t) => String(t || "").replace(/\/+$/, ""))
    .filter((t) => t && existsSync(resolve(pagesRepoRoot, t)) && statSync(resolve(pagesRepoRoot, t)).isDirectory());
  const illegal = [];
  for (const raw of entries) {
    const line = String(raw);
    const rest = line.slice(3).trim();
    if (!rest) continue;
    const path = rest.includes(" -> ") ? rest.split(" -> ").pop().trim() : rest;
    // Scope enforcement to the deploy surface. (Tooling files like package.json may change
    // independently, but should be handled via explicit "stage all" maintenance commits.)
    const isDeploySurface = path.startsWith("content/singabldr/") || path.startsWith("singabldr/");
    const isAllowed =
      allow.has(path) ||
      allowDirPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
    if (isDeploySurface && !isAllowed) illegal.push(path);
  }
  if (illegal.length > 0) {
    fail(
      `FORBIDDEN: publish repo has local edits outside SSOT release targets.\n` +
        `Move changes to singabldr (SSOT) then run release:pages.\n` +
        `Unexpected paths:\n- ${illegal.join("\n- ")}`,
    );
  }
}

if (args.dryRun) {
  // eslint-disable-next-line no-console
  console.log(`[release:pages] DRY RUN`);
  // eslint-disable-next-line no-console
  console.log(`[release:pages] pagesRepoRoot=${pagesRepoRoot}`);
  // eslint-disable-next-line no-console
  console.log(`[release:pages] stageAll=${stageAll}`);
  // eslint-disable-next-line no-console
  console.log(`[release:pages] would stage:\n- ${targets.join("\n- ")}`);
  // eslint-disable-next-line no-console
  console.log(`[release:pages] would commit: ${commitMessage}`);
  process.exit(0);
}

run("git", ["add", ...targets], { cwd: pagesRepoRoot });

const status = runCapture("git", ["status", "--porcelain", "--", ...targets], { cwd: pagesRepoRoot });
if (!status.stdout.trim()) {
  // eslint-disable-next-line no-console
  console.log("[release:pages] No changes to commit (already up to date).");
  process.exit(0);
}

run("git", ["commit", "-m", commitMessage], { cwd: pagesRepoRoot });

// 5) Optional push (disabled by default; enable explicitly via env)
const shouldPush =
  String(process.env.RELEASE_PUSH || "").trim() === "1" ||
  String(process.env[LS_KEY_RELEASE_PAGES_PUSH] || "").trim() === "1";

if (shouldPush) {
  run("git", ["push"], { cwd: pagesRepoRoot });
  // eslint-disable-next-line no-console
  console.log("[release:pages] Pushed.");
}
// eslint-disable-next-line no-console
console.log("[release:pages] Done.");
