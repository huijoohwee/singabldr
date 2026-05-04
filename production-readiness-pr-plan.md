# Production Readiness Plan (backend-free)

This plan assumes Singabldr production is:
- hosted on **Cloudflare Pages**
- **static-only + same-origin Pages Functions**
- **no external stack dependencies**

---

## Checklist

### Security (max level)
- [ ] CSP `connect-src 'self'` for `/content/singabldr/*` and `/singabldr/*`
- [ ] No cross-origin API base overrides in production (`window.__API_BASE` is same-origin)
- [ ] Disable oEmbed / third-party embeds (policy)
- [ ] Disable multiplayer/WebSockets by default
- [ ] Ensure any keys live only in Pages env vars (never in client JS)

### Performance
- [ ] Shared coalesced scheduler for all “burst” work (runtime + storage subscriptions)
- [ ] Dedupe/caching for repeated GET fetches (boards/scripts/config)
- [ ] Skip no-op `localStorage.setItem` writes
- [ ] Coalesce `storage` event handlers by key
- [ ] Local SimEngine stream shim: avoid network + reduce render churn

### Deployment
- [ ] Publish repo: `huijoohwee/content/singabldr`
- [ ] Cloudflare Pages settings: no build command, output directory `.`
- [ ] Validate locally with `npm run dev:singabldr` in `singabldr`
