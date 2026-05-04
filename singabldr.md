# Singabldr (canonical)

- Define Singabldr as a mobile-first, installable PWA geospatial voxel board game for Singapore.
- Keep SSOT in local checkout `/Users/huijoohwee/Documents/GitHub/singabldr`, keep the backing GitHub repo at `https://github.com/huijoohwee/singabldr`, and publish artifacts in `huijoohwee/content/singabldr` via `sync:pages` + `release:pages`.
- Use `data/README.md#canonical-vs-runtime` as the quick reference for canonical JSON sources versus published runtime filenames.
- Use `docs/documents/deploy-verification-checklist.md` to validate the live `airvio.co/singabldr` deploy after publish syncs and release commits.
- Treat `data/boards/*.json`, `data/scripts/*.json`, `data/flowinfish/*.json`, and `singabldr.geojson` as SSOT inputs; runtime/publish filenames are generated copies, not source owners.
- Enforce strict CSP, same-origin networking, and zero secret leakage in publish output.
- Optimize for low-churn rendering, coalesced scheduling, and responsive mobile interactions.
- Coalesce runtime preference subscriptions (single shared notify flush) so rapid switching does not fan-out redundant storage reads or rerender bursts.
- Centralize localStorage writes via `window.__SINGABLDR_PERSIST.lsSet(...)` (signature-dedupe + shared coalesced scheduler keys) to suppress repeated persistence churn under rapid switching.
- Add a Settings “UI style” selector (`singabldr.ui.style`: `blend|atlas|arcade|glass`) and apply via `<body data-sb-ui-style>` + `overrides.css` tokens for a Singapore civic/atlas + playful/arcade + minimalist/glass vibe.
- Add POI realism tokens (`points_of_interest.*.label/ui/visual`) and show optional thumbnails + chips in `#ui` via `boot-bubbles-ui.js` (cosmetic only; no bundle edits; coalesced DOM patching).
- For `atlas`/`blend`, use MRT line colors + URA/masterplan map grid + Marina Bay glass skyline tint (token-first CSS; avoid layout churn and avoid bundle edits).
- Increase Singapore plottable area by tightening `scene.bounds` (lon/lat) around Singapore so the same grid yields higher effective resolution without increasing render cost.
- Add `scene.boundsPresets` (`wide`/`core`) + `scene.boundsPresetDefault` tokens to allow switching between wide playable extent and core Singapore focus without rewriting canonical bounds.
- Centralize MRT palette tokens in `data/boards/singabldr.assets.json` / `data/boards/singabldr.json` (`palette.mrtLines`) and optionally in `data/boards/singabldr.elements.json` (`transportation.mrt.lines`) for SSOT reuse across UI + scripts.
- Add UI style config tokens in `data/boards/singabldr.assets.json` / `data/boards/singabldr.json` (`ui.storageKeys.uiStyle`, `ui.style.*`) so civic/atlas + arcade + glass behavior is driven by JSON tokens (CSS reads via `data-sb-ui-style`; boot script persists via the storage key token).
- Make runtime consume JSON UI tokens by fetching the published asset filenames `boards/singabldr.assets.v2.json` (with legacy runtime fallback `singabldr.assets.json`) while keeping canonical edits in `data/boards/singabldr.assets.json`, then applying CSS variables (focus/grid/skyline) + MRT legend order without bundle edits.
- Extend runtime token consumption to generate MRT-derived gradients for `--sb-accent-bar`, `--sb-chip-bg`, and CTA backgrounds (`--sb-cta-dice-bg`, `--sb-cta-superagent-bg`) using `ui.style.*GradientOrder` + `palette.mrtLines`.
- Make URA/masterplan grid colors/opacities runtime-driven from `data/boards/singabldr.assets.json` `atlas.grid.{minorColorHex,majorColorHex,minorOpacity,majorOpacity}` (applied to CSS vars; blend derives a softer minor grid).
- Make URA/masterplan grid spacing runtime-driven from `data/boards/singabldr.assets.json` `atlas.grid.{spacingVoxels,majorEvery}` and map to CSS vars `--sb-atlas-grid-{minor,major}-px` (blend uses a slightly wider derived minor spacing).
- To make style changes apparent in production, bump cache-busting query versions for `overrides.css` and boot scripts when changing vibe tokens (service-worker/CDN cache can otherwise mask diffs).
- Keep `singabldr/sw.js` under SSOT and bump its registration version in `boot-pwa.js` when making UI/vibe changes; SW must not `ignoreSearch`, otherwise `?v=` cache-busting is ineffective.
- To make MRT “pop” more, adjust `ui.style.mrtUiGradientOrder` / `cta*GradientOrder` and `ui.style.tokens.*.chipBgAlpha` in `data/boards/singabldr.assets.json`; runtime generates `--sb-accent-bar`, `--sb-chip-bg`, and CTA gradients from those tokens.
- Keep Mobility logic script-scoped (no Mobility globals) and attach/detach Mobility runtime listeners on activation only; keep bubbles UI low-churn with coalesced scheduling, functional `📍/➕/✖`, drag-handle UX, and `➕` spawning a child draft bubble + edge for user input (mobile-first).

See details: `singabldr.details.md`
