import { resolve } from "node:path";

export function getSingabldrJsonPaths(repoRoot) {
  const jsonRoot = resolve(repoRoot, "data");
  return Object.freeze({
    jsonRoot,
    boardsRoot: resolve(jsonRoot, "boards"),
    scriptsRoot: resolve(jsonRoot, "scripts"),
    flowinfishRoot: resolve(jsonRoot, "flowinfish"),
    sceneRoot: resolve(jsonRoot, "scene"),
    board: resolve(jsonRoot, "boards", "singabldr.json"),
    boardAssets: resolve(jsonRoot, "boards", "singabldr.assets.json"),
    boardElements: resolve(jsonRoot, "boards", "singabldr.elements.json"),
    scene: resolve(jsonRoot, "scene", "scene.json"),
    demoScript: resolve(jsonRoot, "scripts", "script-0000.json"),
    mobilityScript: resolve(jsonRoot, "scripts", "script-mobility-pwa.v1.json"),
    swarmLoopScript: resolve(jsonRoot, "scripts", "script-singabuildr-0000.json"),
    flowinfishPrompts: resolve(jsonRoot, "flowinfish", "flowinfish.prompts.json"),
    flowinfishDomains: resolve(jsonRoot, "flowinfish", "flowinfish.domains.json"),
  });
}

export function getSingabldrDevJsonRouteEntries(repoRoot) {
  const paths = getSingabldrJsonPaths(repoRoot);
  return [
    {
      source: paths.mobilityScript,
      requestPaths: ["/script-mobility-pwa.v1.json"],
    },
    {
      source: paths.demoScript,
      requestPaths: ["/script-0000.json"],
    },
    {
      source: paths.swarmLoopScript,
      requestPaths: ["/script-singabuildr-0000.json", "/script-singabuildr-0000.v2.json"],
    },
    {
      source: paths.board,
      requestPaths: [
        "/boards/singabldr.json",
        "/boards/singabldr.board.json",
        "/boards/singabldr.board.v2.json",
        "/singabldr.json",
      ],
    },
    {
      source: paths.boardAssets,
      requestPaths: ["/boards/singabldr.assets.json", "/boards/singabldr.assets.v2.json"],
    },
    {
      source: paths.boardElements,
      requestPaths: ["/boards/singabldr.elements.json", "/boards/singabldr.elements.v2.json"],
    },
    {
      source: paths.flowinfishPrompts,
      requestPaths: ["/flowinfish.prompts.json"],
    },
    {
      source: paths.flowinfishDomains,
      requestPaths: ["/flowinfish.domains.json"],
    },
  ];
}
