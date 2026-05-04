# Deploy Verification Checklist

## Overview

- **Context**: `airvio.co/singabldr` production deployment validation
- **Intent**: confirm the deployed mirror matches upstream SSOT and serves the cleaned runtime path
- **Directive**: verify the live site with explicit checks; forbid stale assets, broken routing, silent runtime failures, and unnecessary widget loading

## CID Checklist

- [ ] API; confirm same-origin `/api/*` requests succeed when the app uses them; forbid CORS failures, misrouted functions, or silent `5xx` responses.
- [ ] Assets; load `https://airvio.co/singabldr/assets/boot.js`, `boot-widget-mode.js`, and `app.rebundled.js`; forbid `404`, stale mirrors, or mismatched boot files.
- [ ] Board Data; load `https://airvio.co/singabldr/boards/singabldr.board.v2.json`, `singabldr.assets.v2.json`, and `singabldr.elements.v2.json`; forbid stale JSON, broken schema, or empty payloads.
- [ ] Caching; hard-refresh and compare the `boot.js` response headers and body; forbid service-worker, browser, or CDN stale-cache drift.
- [ ] Navigation; open `https://airvio.co/singabldr` in a clean session; forbid redirect loops, broken base paths, or blank first paint.
- [ ] Runtime; inspect browser console and network during first load; forbid fetch-hook errors, infinite retries, or duplicate-wrapper side effects.
- [ ] Service Worker; verify the latest `sw.js` controls the page only after refresh; forbid an old worker serving pre-cleanup assets.
- [ ] Widget Mode; activate widget mode explicitly and confirm the large widget bundle loads only there; forbid widget-bundle loading on the default path.

## Quick Pass

1. Open `https://airvio.co/singabldr` in an incognito window.
2. Confirm the main scene renders and key interactions work.
3. Check DevTools for red console errors and repeated failing requests.
4. Verify production `boot.js` no longer contains the removed legacy wrapper blocks.
5. Confirm a normal page load does not fetch the large widget bundle unless widget mode is active.
