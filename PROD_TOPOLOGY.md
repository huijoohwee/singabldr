# Production Topology (external-stack-free)

Singabldr production is **static-first** and **max-security**:
- No external upstream stack dependencies
- No cross-origin browser networking (CSP `connect-src 'self'`)
- All optional LLM calls go through **same-origin Cloudflare Pages Functions** (server-side keys only)

Companion topology directive: `docs/documents/singabldr-cross-repo-publish-topology.md`

---

## 1) Components

| Component | Where it runs | Purpose |
|---|---|---|
| Singabldr UI | Cloudflare Pages (`huijoohwee` repo) | Static app served publicly at `/singabldr/`, backed by `/content/singabldr/` in the publish repo |
| Pages Functions | Cloudflare Pages Functions (`huijoohwee/functions/*`) | Same-origin `/api/llm/*` + `__chat_proxy/*` (optional) |
| Local SimEngine | Browser (boot script) | Local-only simulation stream with legacy-safe compatibility shim |

> Note: the legacy simulation API path is maintained **only as a compatibility surface** for the existing frontend bundle. It is implemented locally (no upstream/proxy).

---

## 2) Public URLs (production)

| Public URL | Serves |
|---|---|
| `https://airvio.co/singabldr/` | Singabldr UI |
| `https://airvio.co/api/llm/*` | Same-origin LLM proxy (Pages Function) |
| `https://airvio.co/__chat_proxy/*` | Optional OpenAI-compatible proxy (Pages Function) |

---

## 3) DNS

Use a normal Cloudflare Pages custom domain mapping for `airvio.co` (or `www`), as configured in Cloudflare Pages.

No additional “stack host” DNS records are required.

---

## 4) Cloudflare Pages environment variables

These are set in **Cloudflare Pages → Settings → Environment variables** for the Pages project connected to `huijoohwee`.

### A) LLM Proxy (recommended)

| Variable | Example | Notes |
|---|---|---|
| `KNOWGRPH_CHAT_PROXY_OPENAI_API_KEY` | `sk-...` | Used by `__chat_proxy` / some `/api/llm/*` routes (server-side only) |
| `KNOWGRPH_CHAT_PROXY_ALLOWED_HOSTS` | `api.openai.com` | Allowlist for upstream hosts |

> Keep browser CSP as `connect-src 'self'` and route all LLM calls through same-origin functions.

---

## 5) Security checklist (production)

- [ ] CSP `connect-src 'self'` enforced for `/content/singabldr/*` and `/singabldr/*`
- [ ] Multiplayer/WebSockets disabled by default
- [ ] oEmbed disabled by policy (no provider HTML injection)
- [ ] BYOK disabled in production (no client-side API keys)
- [ ] Only same-origin `/api/*` calls from the browser
