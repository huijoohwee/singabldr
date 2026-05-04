# Singabldr JSON Layout

- `data/boards/`: canonical board, asset, and element JSON.
- `data/scripts/`: canonical script presets consumed by dev/prod publish flows.
- `data/flowinfish/`: canonical FlowinFish prompt and domain packs.
- `data/scene/`: canonical scene-level JSON tokens.

## Canonical vs Runtime

- Canonical source paths live under `data/...` and are the only files you should edit for JSON content changes.
- Runtime filenames such as `boards/singabldr.board.v2.json`, `boards/singabldr.assets.v2.json`, `script-0000.json`, and `flowinfish.prompts.json` are generated or published outputs.
- Legacy runtime fallbacks may still exist for compatibility, but they do not change SSOT ownership.

Rules:
- Edit JSON here, not in publish mirrors or generated runtime copies.
- Treat `singabldr/singabldr/*.json` and publish-repo JSON files as generated outputs when they exist.
- Route dev serving and publish sync through `scripts/singabldr-json-paths.mjs` so path ownership stays centralized.
