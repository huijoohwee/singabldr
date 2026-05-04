# Singabldr → Cloudflare Pages (airvio.co/singabldr)

This local repo checkout (`singabldr`, backed by `https://github.com/huijoohwee/singabldr`) is the **SSOT** for:
- board JSON (`data/boards/singabldr.json`, `data/boards/singabldr.assets.json`, `data/boards/singabldr.elements.json`)
- board GeoJSON (`singabldr.geojson`) for external tooling / validation
- demo scripts (`data/scripts/script-0000.json`, `data/scripts/script-singabuildr-0000.json`)

Production hosting is served from the **publish repo**:
- `huijoohwee/content/singabldr` (Cloudflare Pages)

The sync/release flow is intentionally **copy → commit** (no direct deploy from this repo).

Companion topology directive: `docs/documents/singabldr-cross-repo-publish-topology.md`
Companion inspection checklist: `docs/documents/singabldr-cloudflare-routing-inspection-checklist.md`
Companion deploy verification checklist: `docs/documents/deploy-verification-checklist.md`
Companion canonical/runtime reference: `data/README.md#canonical-vs-runtime`

---

## 1) Cloudflare Pages project settings (publish repo: `huijoohwee`)

In Cloudflare Pages:
1. Create/Select project connected to GitHub repo: `huijoohwee`
2. **Framework preset**: None
3. **Build command**: *(leave empty / none)*
4. **Build output directory**: `.`

Why: the Pages site is served directly from repo contents, including:
- `_redirects` (rewrites for `/singabldr/*` and `/content/singabldr/*`)
- `_headers` (security headers / CSP / caching)
- `content/singabldr/**` (the app)

### Custom domain
Attach the custom domain `airvio.co` (or the intended domain) to the Pages project.

> Note: the public route is `airvio.co/singabldr`, while the published app files continue to live under `content/singabldr` in the publish repo.

---

## 2) Dev → Prod update workflow

### A) Update SSOT content (this repo)
Edit any of:
- `data/boards/singabldr.json`
- `data/boards/singabldr.assets.json`
- `data/boards/singabldr.elements.json`
- `data/scripts/script-0000.json`
- `data/scripts/script-singabuildr-0000.json`

### B) Sync into the Pages publish directory (local)
From this repo root:
```bash
npm run sync:pages
```

**Policy: Dev (SSOT) → Prod (publish)**
- Treat `singabldr` as the **ONLY SSOT**.
- **FORBID** hand-editing the publish repo (`huijoohwee/content/singabldr/**`) directly.
- If you need to change prod UI assets (e.g. `assets/boot-*.js`, `assets/overrides.css`), edit:
  - `singabldr/singabldr/assets/**`
  then run `npm run release:pages`.

This copies SSOT files into:
- `../huijoohwee/content/singabldr/**` (or `../../huijoohwee/...` depending on checkout layout)

Notes:
- The publish repo uses **stable versioned filenames** (e.g. `singabldr.board.v2.json`, `script-singabuildr-0000.v2.json`) as generated runtime outputs copied from canonical `data/...` sources; `_redirects` rewrites keep legacy URLs working and do not change SSOT ownership.
- Legacy board/script URLs are served via `_redirects` + `assets/boot.js` URL aliasing, so the runtime never depends on
  unreadable/placeholder legacy files (max-security + correctness).

### C) Commit into the publish repo (local)
From this repo root:
```bash
npm run release:pages
```

This will:
1. run `sync:pages`
2. refuse to deploy forbidden files (safety check)
3. `git add` only the expected synced targets (or everything if `RELEASE_STAGE_ALL=1`)
4. `git commit` in the publish repo

Optional:
```bash
RELEASE_MSG="sync(singabldr): <message>" npm run release:pages
```

### D) Push publish repo to trigger Pages
In the publish repo (`huijoohwee`), push the commit to GitHub.
Cloudflare Pages deploys automatically from the configured production branch.

---

## 3) Local verification (no Cloudflare required)

Serve the publish directory locally:
```bash
npm run dev:singabldr
```

Then open:
- `http://localhost:5173/`

This serves the actual publish directory (`huijoohwee/content/singabldr`) so you can verify rewrites and asset paths.

---

## 4) Security notes (production)

- CSP and headers are defined in `huijoohwee/_headers`.
- BYOK (client-side API keys) is **disabled in production** by default (non-localhost).
- Multiplayer / WebSockets are forced off by `content/singabldr/assets/boot.js` (production hardening).
