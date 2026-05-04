import {
  accessSync,
  chmodSync,
  constants,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";

function ensureDir(path) {
  mkdirSync(path, { recursive: true });
}

function fail(message) {
  console.error(`[sync-pages] ${message}`);
  process.exit(1);
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    env: process.env,
    stdio: "inherit",
  });
  if (result.error) fail(`${command} failed: ${String(result.error?.message || result.error)}`);
  if (result.status !== 0) fail(`${command} ${args.join(" ")} exited with code ${result.status}`);
}

function copyFile(src, dst) {
  ensureDir(dirname(dst));
  const srcStat = statSync(src);
  if (!srcStat.isFile()) throw new Error(`[sync-pages] Source is not a file: ${src}`);
  const tmp = `${dst}.tmp.${process.pid}.${Date.now()}`;
  try {
    cpSync(src, tmp, { force: true });
    try {
      chmodSync(tmp, 0o644);
    } catch {}
    try {
      renameSync(tmp, dst);
    } catch (err) {
      const code = String(err && typeof err === "object" && "code" in err ? err.code : "");
      if (code === "EACCES" || code === "EPERM") {
        cpSync(src, dst, { force: true });
        try {
          chmodSync(dst, 0o644);
        } catch {}
        try {
          rmSync(tmp, { force: true });
        } catch {}
      } else {
        throw err;
      }
    }
  } catch (err) {
    try {
      rmSync(tmp, { force: true });
    } catch {}
    throw err;
  }
  const dstStat = statSync(dst);
  if (!dstStat.isFile()) throw new Error(`[sync-pages] Destination is not a file: ${dst}`);
  if (dstStat.size !== srcStat.size) {
    throw new Error(`[sync-pages] Size mismatch after copy: ${src} (${srcStat.size}) -> ${dst} (${dstStat.size})`);
  }
  accessSync(dst, constants.R_OK);
}

function writeTextFile(dst, text) {
  ensureDir(dirname(dst));
  const tmp = `${dst}.tmp.${process.pid}.${Date.now()}`;
  try {
    writeFileSync(tmp, text, "utf8");
    try {
      chmodSync(tmp, 0o644);
    } catch {}
    try {
      renameSync(tmp, dst);
    } catch (err) {
      const code = String(err && typeof err === "object" && "code" in err ? err.code : "");
      if (code === "EACCES" || code === "EPERM") {
        writeFileSync(dst, text, "utf8");
        try {
          chmodSync(dst, 0o644);
        } catch {}
        try {
          rmSync(tmp, { force: true });
        } catch {}
      } else {
        throw err;
      }
    }
  } catch (err) {
    try {
      rmSync(tmp, { force: true });
    } catch {}
    throw err;
  }
  if (readFileSync(dst, "utf8") !== text) throw new Error(`[sync-pages] Text mismatch after write: ${dst}`);
}

function buildContentIndexHtml(shellIndexPath) {
  const shellHtml = readFileSync(shellIndexPath, "utf8");
  return shellHtml.replace('<base href="/content/singabldr/" />', '<base href="./" />');
}

function findFirstExistingDir(candidates) {
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return null;
}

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
  return out.filter((p) => {
    if (seen.has(p)) return false;
    seen.add(p);
    return true;
  });
}

function listRelativeFiles(rootDir, prefix = "") {
  const out = [];
  const entries = readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = resolve(rootDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listRelativeFiles(abs, rel));
      continue;
    }
    if (entry.isFile()) out.push(rel);
  }
  return out;
}

function syncTree(srcRoot, dstRoot) {
  const files = listRelativeFiles(srcRoot);
  for (const rel of files) {
    const src = resolve(srcRoot, rel);
    const dst = resolve(dstRoot, rel);
    copyFile(src, dst);
    console.log(`[sync-pages] Copied asset: ${src} -> ${dst}`);
  }
}

function removeStaleAppArtifacts(assetsDir) {
  if (!existsSync(assetsDir)) return;
  const entries = readdirSync(assetsDir, { withFileTypes: true });
  for (const entry of entries) {
    const abs = resolve(assetsDir, entry.name);
    if (entry.isDirectory() && entry.name === "chunks") {
      rmSync(abs, { recursive: true, force: true });
      console.log(`[sync-pages] Removed stale chunks dir: ${abs}`);
      continue;
    }
    if (entry.isFile() && /^app-[A-Za-z0-9_-]+\.js$/.test(entry.name)) {
      rmSync(abs, { force: true });
      console.log(`[sync-pages] Removed stale hashed app bundle: ${abs}`);
    }
  }
}

const repoRoot = process.cwd();
const localShellDir = resolve(repoRoot, "singabldr");
const localShellAssetsDir = resolve(localShellDir, "assets");
const localBuildOutput = resolve(localShellAssetsDir, "app.rebundled.js");

run("npm", ["run", "build:singabldr"], repoRoot);
if (!existsSync(localBuildOutput)) fail(`Missing local build output: ${localBuildOutput}`);

const candidates = buildPagesSingabldrDirCandidates(repoRoot);
const pagesSingabldrDir = findFirstExistingDir(candidates);
if (!pagesSingabldrDir) {
  console.error("[sync-pages] Could not find target /huijoohwee/content/singabldr directory.");
  console.error("[sync-pages] Looked for:");
  for (const c of candidates) console.error(`  - ${c}`);
  process.exit(1);
}

const pagesRepoRoot = resolve(pagesSingabldrDir, "..", "..");
const pagesShellDir = resolve(pagesRepoRoot, "singabldr");

const syncPairs = [
  [resolve(repoRoot, "script-singabuildr-0000.json"), resolve(pagesSingabldrDir, "script-singabuildr-0000.v2.json")],
  [resolve(repoRoot, "script-0000.json"), resolve(pagesSingabldrDir, "script-0000.json")],
  [resolve(repoRoot, "script-mobility-pwa.v1.json"), resolve(pagesSingabldrDir, "script-mobility-pwa.v1.json")],
  [resolve(repoRoot, "script-mobility-pwa.v1.json"), resolve(pagesShellDir, "script-mobility-pwa.v1.json")],
  [resolve(repoRoot, "singabldr.json"), resolve(pagesSingabldrDir, "boards", "singabldr.board.v2.json")],
  [resolve(repoRoot, "singabldr.json"), resolve(pagesShellDir, "boards", "singabldr.board.v2.json")],
  [resolve(repoRoot, "singabldr.geojson"), resolve(pagesSingabldrDir, "boards", "singabldr.landmarks.v2.geojson")],
  [resolve(repoRoot, "singabldr.geojson"), resolve(pagesShellDir, "boards", "singabldr.landmarks.v2.geojson")],
  [resolve(repoRoot, "singabldr.assets.json"), resolve(pagesSingabldrDir, "boards", "singabldr.assets.v2.json")],
  [resolve(repoRoot, "singabldr.assets.json"), resolve(pagesShellDir, "boards", "singabldr.assets.v2.json")],
  [resolve(repoRoot, "singabldr.elements.json"), resolve(pagesSingabldrDir, "boards", "singabldr.elements.v2.json")],
  [resolve(repoRoot, "singabldr.elements.json"), resolve(pagesShellDir, "boards", "singabldr.elements.v2.json")],
  [resolve(localShellDir, "index.html"), resolve(pagesShellDir, "index.html")],
  [resolve(localShellDir, "manifest.webmanifest"), resolve(pagesShellDir, "manifest.webmanifest")],
  [resolve(localShellDir, "manifest.webmanifest"), resolve(pagesSingabldrDir, "manifest.webmanifest")],
  [resolve(localShellDir, "sw.js"), resolve(pagesShellDir, "sw.js")],
  [resolve(localShellDir, "sw.js"), resolve(pagesSingabldrDir, "sw.js")],
  [resolve(localShellDir, "favicon.ico"), resolve(pagesShellDir, "favicon.ico")],
  [resolve(localShellDir, "favicon.ico"), resolve(pagesSingabldrDir, "favicon.ico")],
  [resolve(localShellDir, "flowinfish.prompts.json"), resolve(pagesShellDir, "flowinfish.prompts.json")],
  [resolve(localShellDir, "flowinfish.prompts.json"), resolve(pagesSingabldrDir, "flowinfish.prompts.json")],
  [resolve(localShellDir, "flowinfish.domains.json"), resolve(pagesShellDir, "flowinfish.domains.json")],
  [resolve(localShellDir, "flowinfish.domains.json"), resolve(pagesSingabldrDir, "flowinfish.domains.json")],
];

for (const [src, dst] of syncPairs) {
  if (!existsSync(src)) {
    console.warn(`[sync-pages] Skip missing: ${src}`);
    continue;
  }
  copyFile(src, dst);
  console.log(`[sync-pages] Copied: ${src} -> ${dst}`);
}

removeStaleAppArtifacts(resolve(pagesSingabldrDir, "assets"));
removeStaleAppArtifacts(resolve(pagesShellDir, "assets"));
syncTree(localShellAssetsDir, resolve(pagesSingabldrDir, "assets"));
syncTree(localShellAssetsDir, resolve(pagesShellDir, "assets"));

const contentIndexText = buildContentIndexHtml(resolve(localShellDir, "index.html"));
const contentIndexDst = resolve(pagesSingabldrDir, "index.html");
writeTextFile(contentIndexDst, contentIndexText);
console.log(`[sync-pages] Generated: ${resolve(localShellDir, "index.html")} -> ${contentIndexDst}`);
console.log("[sync-pages] Done.");
