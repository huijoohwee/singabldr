SSOT=node_modules/agentic-os/guides/SYSTEM-PROMPT-RUNTIME.md; obey always.
D=node_modules/agentic-os/docs; follow adlc-runtime-rules.md and the product/deploy/rollback workflows.
Run `npm run lane -- <scope> --write=<paths>` from canonical; edit only its registered checkout.
Use `npm run land` for protected handoff and `npm run end -- --ref=<lane> --stopped` from canonical.
Keep runtime contracts owner-local, neutral, offline-capable, and free of upstream runtime dependencies.
