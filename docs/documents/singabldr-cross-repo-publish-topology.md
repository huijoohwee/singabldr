# Singabldr Cross-Repo Publish Topology

Canonical companion for the clean end-state topology shared with `knowgrph`.

## Scope

- Local Dev checkout: `/Users/huijoohwee/Documents/GitHub/singabldr`
- Dev GitHub repo: `https://github.com/huijoohwee/singabldr`
- Shared publish repo: `huijoohwee`
- Public route: `airvio.co/singabldr`
- Sibling app route: `airvio.co/knowgrph`

## Directives

| Surface | Directive | SSOT | Publish Target | Public Route |
| --- | --- | --- | --- | --- |
| App source | Keep all Singabldr source, build config, shell assets, and release logic in the local `singabldr` checkout backed by `huijoohwee/singabldr`; forbid source copies inside `huijoohwee`. | `singabldr` | `huijoohwee/content/singabldr`, `huijoohwee/singabldr` | `airvio.co/singabldr` |
| Publish boundary | Treat `huijoohwee` as artifact-only for Singabldr; allow deploy config, headers, redirects, and shared Functions there. | `singabldr` | `huijoohwee` | `airvio.co/singabldr` |
| Route ownership | Keep `/singabldr` assets, redirects, manifests, and shell logic isolated from Knowgrph route assumptions. | `singabldr` | `huijoohwee/_redirects`, `huijoohwee/content/singabldr` | `airvio.co/singabldr` |
| Release flow | Build and validate in `singabldr`, sync only Singabldr surfaces into `huijoohwee`, then push the publish repo for Cloudflare Pages. | `singabldr` | `huijoohwee` | `airvio.co/singabldr` |
| Drift control | Fix stale paths, route leakage, and runtime drift at the Singabldr source or shared publish config root; never patch generated outputs downstream. | `singabldr` | `huijoohwee` | `airvio.co/singabldr` |

## Companion

- Canonical deploy doc: `DEPLOY_CLOUDFLARE_PAGES_SINGABLDR.md`
- Cloudflare routing inspection checklist: `docs/documents/singabldr-cloudflare-routing-inspection-checklist.md`
- Shared publish contract: `PROD_TOPOLOGY.md`
- Shared sibling doc: `knowgrph/docs/documents/knowgrph-cross-repo-publish-topology.md`
