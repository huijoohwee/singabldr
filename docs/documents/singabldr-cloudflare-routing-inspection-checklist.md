# Singabldr Cloudflare Routing Inspection Checklist

CID frames Cloudflare routing inspection, SRP focuses deploy-surface checks, RAO aligns operator actions, SVO clarifies verification steps.

## Scope

- App route: `https://airvio.co/singabldr/`
- Content route: `https://airvio.co/content/singabldr/`
- Publish repo: `https://github.com/huijoohwee/huijoohwee`
- Expected Pages project source: `huijoohwee`
- Deploy surfaces:
  - `huijoohwee/singabldr/**`
  - `huijoohwee/content/singabldr/**`

## Context

- Cloudflare Pages routing and deploy settings for the Singabldr shell surface.

## Intent

- Isolate shell-route drift, verify deploy-source alignment, and prevent stale `/singabldr/*` artifacts from diverging from `/content/singabldr/*`.

## Directives

### CID Mantras

- [ ] Assets; verify shell and content asset parity; forbid stale shell-only bundle drift
- [ ] Branches; confirm production deploy source; forbid detached or non-production branch deploys
- [ ] Caching; inspect cache and service-worker behavior; forbid stale asset reuse after publish sync
- [ ] Domain; verify custom-domain route ownership; forbid route overlap with sibling app surfaces
- [ ] Headers; confirm shell and content header parity; forbid inconsistent cache or CSP policy between routes
- [ ] Output Root; validate Pages output root; forbid alternate publish directories for `/singabldr/*`
- [ ] Redirects; inspect rewrite and redirect rules; forbid shell rewrites that bypass synced publish files
- [ ] Routes; compare `/singabldr/*` and `/content/singabldr/*` responses; forbid unresolved shell-content divergence
- [ ] Service Workers; verify registration scope and active version; forbid legacy shell control after deploy
- [ ] Triggers; confirm GitHub commit to Pages deployment flow; forbid silent deploy failures after publish pushes

### CID Table

| Context | Intent | Directive |
| --- | --- | --- |
| Assets | Verify route-level artifact parity | - [ ] Compare shell and content assets; confirm synchronized bytes; forbid stale shell-only bundle drift |
| Branches | Preserve production source integrity | - [ ] Confirm production branch source; preserve deploy lineage; forbid detached or preview-only branch deploys |
| Caching | Prevent stale runtime reuse | - [ ] Inspect cache headers and cache keys; preserve fresh route swaps; forbid stale asset reuse after publish sync |
| Domain | Preserve route ownership clarity | - [ ] Validate custom-domain mappings; preserve surface isolation; forbid route overlap with sibling app surfaces |
| Headers | Preserve security and cache consistency | - [ ] Compare shell and content headers; preserve policy parity; forbid inconsistent cache or CSP policy between routes |
| Output Root | Preserve single publish root | - [ ] Validate Pages output root; preserve SSOT publish mapping; forbid alternate publish directories for `/singabldr/*` |
| Redirects | Preserve rewrite correctness | - [ ] Inspect redirect and rewrite rules; preserve shell-content alignment; forbid shell rewrites that bypass synced publish files |
| Routes | Isolate surface divergence | - [ ] Compare `/singabldr/*` and `/content/singabldr/*` responses; isolate route drift; forbid unresolved shell-content divergence |
| Service Workers | Prevent stale client control | - [ ] Inspect service-worker scope and version; preserve route freshness; forbid legacy shell control after deploy |
| Triggers | Preserve deploy observability | - [ ] Confirm GitHub-to-Pages trigger chain; preserve deploy accountability; forbid silent deploy failures after publish pushes |

## Operational Checklist

### Assets

- [ ] Compare live and publish-repo hashes for:
  - `/singabldr/assets/app.rebundled.js`
  - `/content/singabldr/assets/app.rebundled.js`
  - `/singabldr/assets/boot-widget-mode.js`
  - `/content/singabldr/assets/boot-widget-mode.js`
- [ ] Confirm the live shell HTML references the same version query as the publish shell `index.html`
- [ ] Record byte-size mismatches before making routing changes

### Branches

- [ ] Open Cloudflare Pages project for `huijoohwee`
- [ ] Confirm the production branch is `main`
- [ ] Confirm the latest production deployment includes the latest expected publish-repo commit
- [ ] Record deploy status, commit SHA, and deployment timestamp

### Caching

- [ ] Inspect response headers for `/singabldr/` and `/content/singabldr/`
- [ ] Compare `cache-control`, `cf-cache-status`, `etag`, and `last-modified` where present
- [ ] Hard-refresh in browser and retest with direct asset URLs
- [ ] Confirm no CDN rule pins `/singabldr/assets/*` to stale cache behavior

### Domain

- [ ] Confirm `airvio.co` is attached to the correct Pages project
- [ ] Confirm there is no conflicting Worker, redirect rule, or secondary Pages project owning `/singabldr/*`
- [ ] Confirm sibling routes such as `/knowgrph/*` do not shadow `/singabldr/*`

### Headers

- [ ] Compare shell vs content headers for:
  - `content-type`
  - `cache-control`
  - `content-security-policy`
  - `service-worker-allowed` if present
- [ ] Confirm shell and content surfaces inherit the same `_headers` policy where intended

### Output Root

- [ ] Confirm Pages project settings:
  - Framework preset: `None`
  - Build command: empty
  - Build output directory: `.`
- [ ] Confirm the live shell route is served from repo root `singabldr/**`
- [ ] Confirm the content route is served from `content/singabldr/**`
- [ ] Forbid alternate artifact roots, duplicate shell copies, or generated preview directories

### Redirects

- [ ] Inspect `_redirects` in the publish repo
- [ ] Confirm `/singabldr/*` rewrites resolve to the intended shell files
- [ ] Confirm `/content/singabldr/*` rewrites resolve directly to synced content files
- [ ] Confirm no fallback rewrite routes `/singabldr/assets/*` to an older artifact path

### Routes

- [ ] Compare live route behavior for:
  - `/singabldr/`
  - `/singabldr/assets/app.rebundled.js`
  - `/content/singabldr/`
  - `/content/singabldr/assets/app.rebundled.js`
- [ ] If content matches but shell does not, isolate the problem to shell routing or shell deploy selection
- [ ] If both routes drift, isolate the problem to publish sync or production deployment state

### Service Workers

- [ ] In browser DevTools, inspect active service worker for `airvio.co`
- [ ] Confirm the active worker script matches the current publish-repo `sw.js`
- [ ] Confirm the registration scope does not retain an older `/singabldr/*` shell
- [ ] Clear service worker and storage once before final route verification

### Triggers

- [ ] Confirm the latest push to `huijoohwee/main` created a production deployment
- [ ] Confirm the deployment completed without build-system overrides or skipped artifact publication
- [ ] If production remains stale after a successful deployment, capture deployment ID and escalate as a Pages routing/config issue

## Evidence Capture

- [ ] Record current production commit SHA from Cloudflare Pages
- [ ] Record current publish-repo commit SHA from GitHub
- [ ] Record hash and size for shell and content app bundles
- [ ] Record exact live HTML references for `app.rebundled.js` and `boot-widget-mode.js`
- [ ] Record whether mismatch exists in shell only or in both shell and content

## Exit Criteria

- [ ] `/singabldr/assets/app.rebundled.js` matches `huijoohwee/singabldr/assets/app.rebundled.js`
- [ ] `/content/singabldr/assets/app.rebundled.js` matches `huijoohwee/content/singabldr/assets/app.rebundled.js`
- [ ] `/singabldr/` and `/content/singabldr/` reference the expected versioned shell assets
- [ ] Cloudflare Pages production deployment references the intended `huijoohwee/main` commit
- [ ] No redirect, cache, or service-worker layer preserves stale shell-only artifacts
