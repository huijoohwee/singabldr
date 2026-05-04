import * as THREE from "three";
import { buildCoastlineLayer } from "./coastlineLayer.js";
import { resolveSemanticSkyline, buildSemanticDistrictSignature } from "./semanticSkylines.js";
import { buildSemanticSignature, buildWorldPointSignature } from "../utils/semanticSignature.js";

const DEFAULT_COLORS = Object.freeze({
  trunk: 0x6d4c41,
  leaves: 0x2ecc71,
  glass: 0xbfe9ff,
  stone: 0xefe8db,
  painted: 0xf8c291,
  matte: 0x95af6a,
  ship: 0x74b9ff,
  plane: 0xf5f6fa,
  heli: 0xffd166,
  car: 0xff7675,
  accent: 0x5bd3e7,
});
const overlayLayoutCache = new WeakMap();
const EMPTY_WORLD_POINTS = Object.freeze([]);
const AMBIENT_STYLE_COLORS = Object.freeze({
  civic: { color: 0xdfe8f2, emissive: 0x172233 },
  glass: { color: 0x8be9ff, emissive: 0x143a44 },
  heritage: { color: 0xf8c291, emissive: 0x342117 },
});
const AMBIENT_TAG_MULTIPLIERS = Object.freeze({
  airport: 1.26,
  bay: 1.08,
  cbd: 1.28,
  central: 1.16,
  city: 1.08,
  convention: 1.08,
  dining: 1.05,
  district: 1.08,
  east: 0.9,
  finance: 1.24,
  food: 0.94,
  gateway: 1.24,
  heritage: 0.86,
  island: 0.76,
  marina_bay: 1.18,
  nightlife: 1.14,
  shopping: 1.14,
  street_culture: 0.94,
  transport: 1.1,
  west: 0.92,
});
const AMBIENT_STYLE_PROFILES = Object.freeze({
  civic: Object.freeze({
    widthMin: 1.3,
    widthRange: 4.2,
    depthMin: 1.2,
    depthRange: 2.8,
    heightMin: 3.8,
    heightRange: 6.1,
    radiusMin: 4.6,
    radiusRange: 10.2,
    minDistance: 3.5,
  }),
  glass: Object.freeze({
    widthMin: 1.25,
    widthRange: 3.6,
    depthMin: 1.25,
    depthRange: 3.5,
    heightMin: 4.8,
    heightRange: 7.8,
    radiusMin: 4.8,
    radiusRange: 9.8,
    minDistance: 3.3,
  }),
  heritage: Object.freeze({
    widthMin: 1.15,
    widthRange: 2.4,
    depthMin: 1.15,
    depthRange: 2.2,
    heightMin: 2.4,
    heightRange: 3.8,
    radiusMin: 3.9,
    radiusRange: 7.6,
    minDistance: 2.9,
  }),
});

function getOverlayLayoutCache(boardDerived) {
  let cached = overlayLayoutCache.get(boardDerived);
  if (cached) return cached;
  cached = {
    ambientDistrictLayoutByKey: new Map(),
    treeLayoutByKey: new Map(),
  };
  overlayLayoutCache.set(boardDerived, cached);
  return cached;
}

function hashText(value) {
  const text = String(value || "");
  let hash = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seedValue) {
  let seed = hashText(seedValue) || 1;
  return function next() {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return ((seed >>> 0) % 1000000) / 1000000;
  };
}

function normalizePoint(value) {
  const coords = value?.geo?.coordinates || value?.geoOverlay?.coordinates;
  if (!Array.isArray(coords) || coords.length < 2) return null;
  const lon = Number(coords[0]);
  const lat = Number(coords[1]);
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return null;
  return { lon, lat };
}

function clampHeight(voxelSize, visualHeightVoxels, fallbackMultiplier) {
  const raw = Number(visualHeightVoxels);
  if (Number.isFinite(raw) && raw > 0) return raw * voxelSize;
  return voxelSize * fallbackMultiplier;
}

function toColorHex(value, fallback) {
  const raw = String(value || "").trim();
  if (!raw) return fallback;
  const normalized = raw.startsWith("#") ? raw.slice(1) : raw;
  const parsed = Number.parseInt(normalized, 16);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function makeStandardMaterial(colorHex, emissiveHex = 0x0f1720) {
  return new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.72,
    metalness: 0.08,
    emissive: emissiveHex,
    emissiveIntensity: 0.18,
  });
}

function createInstancedBoxMesh(name, instances, colorHex, emissiveHex) {
  if (!Array.isArray(instances) || instances.length === 0) return null;
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = makeStandardMaterial(colorHex, emissiveHex);
  const mesh = new THREE.InstancedMesh(geometry, material, instances.length);
  const dummy = new THREE.Object3D();
  mesh.name = name;
  mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

  for (let i = 0; i < instances.length; i++) {
    const instance = instances[i];
    dummy.position.set(Number(instance.x) || 0, Number(instance.y) || 0, Number(instance.z) || 0);
    dummy.rotation.set(0, Number(instance.rotationY) || 0, 0);
    dummy.scale.set(
      Math.max(0.2, Number(instance.width) || 1),
      Math.max(0.2, Number(instance.height) || 1),
      Math.max(0.2, Number(instance.depth) || 1),
    );
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }

  mesh.count = instances.length;
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function createBox(width, height, depth, material) {
  return new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
}

function createTwinDome(width, height, depth, material) {
  const group = new THREE.Group();
  const left = createBox(width, height, depth, material);
  left.position.x = -width * 0.42;
  left.position.y = height * 0.5;
  const right = createBox(width, height, depth, material);
  right.position.x = width * 0.42;
  right.position.y = height * 0.5;
  group.add(left, right);
  return group;
}

function createWheel(radius, thickness, material) {
  const group = new THREE.Group();
  const ring = createBox(thickness, radius * 2, thickness, material);
  ring.rotation.z = Math.PI * 0.1;
  ring.position.y = radius * 0.9;
  const hub = createBox(thickness * 1.2, thickness * 1.2, thickness * 1.2, material);
  hub.position.y = radius * 0.9;
  const legLeft = createBox(thickness * 0.9, radius * 1.5, thickness * 0.9, material);
  legLeft.position.set(-radius * 0.42, radius * 0.38, 0);
  legLeft.rotation.z = Math.PI * 0.12;
  const legRight = createBox(thickness * 0.9, radius * 1.5, thickness * 0.9, material);
  legRight.position.set(radius * 0.42, radius * 0.38, 0);
  legRight.rotation.z = -Math.PI * 0.12;
  group.add(ring, hub, legLeft, legRight);
  return group;
}

function createLandmarkGroup(pointOfInterest, voxelSize, overlayScale) {
  const visual = pointOfInterest?.visual || {};
  const ui = pointOfInterest?.ui || {};
  const materialName = String(visual.material || "").trim().toLowerCase();
  const modelName = String(pointOfInterest?.model || "").trim().toLowerCase();
  const presetName = String(visual.preset || "").trim().toLowerCase();
  const label = String(pointOfInterest?.label || "").trim().toLowerCase();

  const colorHex = materialName === "glass"
    ? toColorHex(visual.glassTintHex, DEFAULT_COLORS.glass)
    : materialName === "stone"
      ? DEFAULT_COLORS.stone
      : materialName === "painted"
        ? toColorHex(ui.accentHex, DEFAULT_COLORS.painted)
        : toColorHex(ui.accentHex, DEFAULT_COLORS.matte);
  const accentHex = toColorHex(ui.accentHex, DEFAULT_COLORS.accent);

  const height = clampHeight(voxelSize, visual.heightVoxels, 10) * overlayScale;
  const width = (modelName === "district" ? voxelSize * 8 : modelName === "mall" ? voxelSize * 6 : voxelSize * 4) * overlayScale;
  const depth = (modelName === "district" ? voxelSize * 6 : modelName === "park" ? voxelSize * 5 : voxelSize * 4) * overlayScale;
  const material = makeStandardMaterial(colorHex, materialName === "glass" ? 0x173b4f : 0x201a12);
  const accentMaterial = makeStandardMaterial(accentHex, 0x162533);
  const group = new THREE.Group();

  if (presetName.includes("glass_skyline") || label.includes("marina bay sands")) {
    const towerWidth = width * 0.24;
    const towerDepth = depth * 0.34;
    for (let i = 0; i < 3; i++) {
      const tower = createBox(towerWidth, height, towerDepth, material);
      tower.position.set((i - 1) * (towerWidth * 1.55), height * 0.5, 0);
      group.add(tower);
    }
    const skyPark = createBox(width * 1.12, voxelSize * 1.4 * overlayScale, depth * 0.5, accentMaterial);
    skyPark.position.y = height + voxelSize * overlayScale;
    group.add(skyPark);
    return group;
  }

  if (presetName.includes("airport_terminal") || label.includes("changi airport")) {
    const terminal = createBox(width * 1.4, height * 0.55, depth * 0.72, material);
    terminal.position.y = height * 0.28;
    const controlTower = createBox(width * 0.16, height * 0.8, depth * 0.16, accentMaterial);
    controlTower.position.set(width * 0.38, height * 0.4, 0);
    group.add(terminal, controlTower);
    return group;
  }

  if (label.includes("singapore flyer")) {
    group.add(createWheel(width * 0.42, voxelSize * 0.34 * overlayScale, accentMaterial));
    return group;
  }

  if (label.includes("esplanade")) {
    group.add(createTwinDome(width * 0.48, height * 0.62, depth * 0.5, material));
    return group;
  }

  if (presetName.includes("garden_glass") || presetName.includes("nature_dome")) {
    group.add(createTwinDome(width * 0.52, height * 0.72, depth * 0.5, material));
    const tower = createBox(width * 0.18, height * 0.9, depth * 0.18, accentMaterial);
    tower.position.y = height * 0.45;
    group.add(tower);
    return group;
  }

  if (presetName.includes("shophouse") || modelName === "mall") {
    const unitWidth = width * 0.22;
    for (let i = 0; i < 4; i++) {
      const unit = createBox(unitWidth, height * (0.78 + i * 0.04), depth * 0.78, material);
      unit.position.set((i - 1.5) * (unitWidth * 1.1), unit.position.y || (height * 0.4), 0);
      unit.position.y = height * (0.39 + i * 0.02);
      group.add(unit);
    }
    const roof = createBox(width * 0.98, voxelSize * 1.15 * overlayScale, depth * 0.82, makeStandardMaterial(0xffeaa7, 0x4a4030));
    roof.position.y = height * 0.84;
    group.add(roof);
    return group;
  }

  if (presetName.includes("forest") || modelName === "park") {
    for (let i = 0; i < 3; i++) {
      const trunkHeight = height * (0.34 + i * 0.08);
      const x = (i - 1) * width * 0.22;
      const trunk = createBox(width * 0.14, trunkHeight, depth * 0.14, makeStandardMaterial(DEFAULT_COLORS.trunk, 0x24160d));
      trunk.position.set(x, trunkHeight * 0.5, 0);
      const canopy = createBox(width * 0.34, width * 0.34, depth * 0.34, makeStandardMaterial(DEFAULT_COLORS.leaves, 0x0d2c1b));
      canopy.position.set(x, trunkHeight + width * 0.12, 0);
      group.add(trunk, canopy);
    }
    return group;
  }

  if (modelName === "district") {
    const towerA = createBox(width * 0.24, height, depth * 0.24, material);
    towerA.position.set(-width * 0.2, height * 0.5, 0);
    const towerB = createBox(width * 0.2, height * 0.82, depth * 0.2, accentMaterial);
    towerB.position.set(width * 0.06, height * 0.41, depth * 0.08);
    const towerC = createBox(width * 0.18, height * 0.66, depth * 0.18, material.clone());
    towerC.position.set(width * 0.28, height * 0.33, -depth * 0.08);
    group.add(towerA, towerB, towerC);
    return group;
  }

  const base = createBox(width, height, depth, material);
  base.position.y = height * 0.5;
  const crown = createBox(width * 0.6, voxelSize * 1.8 * overlayScale, depth * 0.6, accentMaterial);
  crown.position.y = height + voxelSize * overlayScale;
  group.add(base, crown);
  return group;
}

function buildPoiOverlay({ pointsOfInterest, poiOverlay, proj, voxelSize }) {
  const group = new THREE.Group();
  group.name = "board-poi-overlays";
  const worldPoints = [];
  const focusPoints = [];
  const overlayScale = Math.max(0.45, Math.min(1.1, Number(poiOverlay?.visualScale || 0.72)));

  const entries = Object.entries(pointsOfInterest || {});
  for (let i = 0; i < entries.length; i++) {
    const [id, pointOfInterest] = entries[i];
    const point = normalizePoint(pointOfInterest);
    if (!point) continue;
    const world = proj.lonLatToWorld(point.lon, point.lat, voxelSize);
    const mesh = createLandmarkGroup(pointOfInterest, voxelSize, overlayScale);
    mesh.name = `poi:${id}`;
    mesh.position.set(
      world.x + Number(pointOfInterest?.visual?.nudgeXVoxels || 0) * voxelSize,
      0,
      world.z + Number(pointOfInterest?.visual?.nudgeZVoxels || 0) * voxelSize,
    );
    group.add(mesh);
    worldPoints.push({ x: mesh.position.x, z: mesh.position.z });
    if (pointOfInterest?.focus) {
      focusPoints.push({ x: mesh.position.x, z: mesh.position.z });
    }
  }

  return { group, worldPoints, focusPoints };
}

function isAmbientDistrictCandidate(pointOfInterest) {
  if (!pointOfInterest || typeof pointOfInterest !== "object") return false;
  const modelName = String(pointOfInterest?.model || "").trim().toLowerCase();
  const presetName = String(pointOfInterest?.visual?.preset || "").trim().toLowerCase();
  if (modelName === "park") return false;
  if (presetName.includes("forest") || presetName.includes("nature")) return false;
  return true;
}

function resolveAmbientStyle(pointOfInterest) {
  const modelName = String(pointOfInterest?.model || "").trim().toLowerCase();
  const materialName = String(pointOfInterest?.visual?.material || "").trim().toLowerCase();
  const presetName = String(pointOfInterest?.visual?.preset || "").trim().toLowerCase();
  if (materialName === "glass" || presetName.includes("glass") || presetName.includes("neon")) return "glass";
  if (modelName === "district" || materialName === "stone" || presetName.includes("civic")) return "civic";
  return "heritage";
}

function resolveAmbientDensityProfile(pointOfInterest) {
  const modelName = String(pointOfInterest?.model || "").trim().toLowerCase();
  const kindName = String(pointOfInterest?.kind || "").trim().toLowerCase();
  const tags = Array.isArray(pointOfInterest?.tags)
    ? pointOfInterest.tags.map((tag) => String(tag || "").trim().toLowerCase()).filter(Boolean)
    : [];
  const semanticSkyline = resolveSemanticSkyline(pointOfInterest);
  const style = semanticSkyline.profile.styleOverride || resolveAmbientStyle(pointOfInterest);
  const styleProfile = AMBIENT_STYLE_PROFILES[style] || AMBIENT_STYLE_PROFILES.heritage;
  const baseCount = modelName === "district" ? 13 : modelName === "mall" ? 10 : kindName === "district" ? 9 : 6;
  let densityMultiplier = pointOfInterest?.focus ? 1.18 : 1;
  if (modelName === "district") densityMultiplier *= 1.08;
  if (modelName === "monument") densityMultiplier *= 0.92;
  for (let i = 0; i < tags.length; i++) {
    const multiplier = AMBIENT_TAG_MULTIPLIERS[tags[i]];
    if (Number.isFinite(multiplier)) densityMultiplier *= multiplier;
  }
  densityMultiplier *= semanticSkyline.profile.densityMultiplier;
  densityMultiplier = Math.max(0.62, Math.min(1.82, densityMultiplier));
  return {
    cluster: semanticSkyline.cluster,
    style,
    blockCount: Math.max(4, Math.min(22, Math.round(baseCount * densityMultiplier))),
    radiusMin:
      styleProfile.radiusMin * semanticSkyline.profile.radiusScale * Math.max(0.88, Math.min(1.16, densityMultiplier)),
    radiusRange:
      styleProfile.radiusRange * semanticSkyline.profile.radiusScale * Math.max(0.82, Math.min(1.12, densityMultiplier)),
    widthMin: styleProfile.widthMin * semanticSkyline.profile.widthScale,
    widthRange: styleProfile.widthRange * semanticSkyline.profile.widthScale,
    depthMin: styleProfile.depthMin * semanticSkyline.profile.depthScale,
    depthRange: styleProfile.depthRange * semanticSkyline.profile.depthScale,
    heightMin: styleProfile.heightMin * semanticSkyline.profile.heightScale * Math.max(0.84, Math.min(1.24, densityMultiplier)),
    heightRange:
      styleProfile.heightRange * semanticSkyline.profile.heightScale * Math.max(0.9, Math.min(1.36, densityMultiplier)),
    minDistance:
      styleProfile.minDistance
      * semanticSkyline.profile.minDistanceScale
      * Math.max(0.88, Math.min(1.08, 1.1 - (densityMultiplier - 1) * 0.24)),
    rotationRange: semanticSkyline.profile.rotationRange,
  };
}

function selectAmbientDistrictLayout({ boardDerived, pointsOfInterest, proj, voxelSize }) {
  const layoutCache = getOverlayLayoutCache(boardDerived).ambientDistrictLayoutByKey;
  const key = buildSemanticSignature([
    voxelSize,
    Object.keys(pointsOfInterest || {})
      .sort()
      .map((id) => buildSemanticDistrictSignature(pointsOfInterest[id], id))
      .join("|"),
  ]);
  const cached = layoutCache.get(key);
  if (cached) return cached;

  const reserved = [];
  const blocks = [];
  const entries = Object.entries(pointsOfInterest || {});
  for (let i = 0; i < entries.length; i++) {
    const [id, pointOfInterest] = entries[i];
    if (!isAmbientDistrictCandidate(pointOfInterest)) continue;
    const point = normalizePoint(pointOfInterest);
    if (!point) continue;
    const world = proj.lonLatToWorld(point.lon, point.lat, voxelSize);
    const centerX = world.x + Number(pointOfInterest?.visual?.nudgeXVoxels || 0) * voxelSize;
    const centerZ = world.z + Number(pointOfInterest?.visual?.nudgeZVoxels || 0) * voxelSize;
    reserved.push({ x: centerX, z: centerZ });

    const rng = createRng(`ambient:${id}:${centerX}:${centerZ}:${voxelSize}`);
    const densityProfile = resolveAmbientDensityProfile(pointOfInterest);
    const maxAttempts = densityProfile.blockCount * 9;
    let accepted = 0;
    let attempts = 0;

    while (accepted < densityProfile.blockCount && attempts < maxAttempts) {
      attempts++;
      const angle = rng() * Math.PI * 2;
      const radius = voxelSize * (densityProfile.radiusMin + rng() * densityProfile.radiusRange);
      const x = centerX + Math.cos(angle) * radius;
      const z = centerZ + Math.sin(angle) * radius;
      let blocked = false;
      const minDistance = voxelSize * densityProfile.minDistance;
      for (let j = 0; j < reserved.length; j++) {
        const dx = reserved[j].x - x;
        const dz = reserved[j].z - z;
        if (dx * dx + dz * dz < minDistance * minDistance) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;

      const width = voxelSize * (densityProfile.widthMin + rng() * densityProfile.widthRange);
      const depth = voxelSize * (densityProfile.depthMin + rng() * densityProfile.depthRange);
      const heightMultiplier = densityProfile.heightMin + rng() * densityProfile.heightRange;
      const height = voxelSize * heightMultiplier;
      const jitter = 0.82 + rng() * 0.34;
      blocks.push({
        style: densityProfile.style,
        cluster: densityProfile.cluster,
        x,
        y: height * 0.5,
        z,
        width: width * jitter,
        height: height * (0.9 + rng() * 0.2),
        depth: depth * (0.86 + rng() * 0.28),
        rotationY: (rng() - 0.5) * densityProfile.rotationRange,
      });
      reserved.push({ x, z });
      accepted++;
    }
  }

  const next = {
    blocks,
    blockedWorldPoints: reserved.length > 0 ? reserved : EMPTY_WORLD_POINTS,
  };
  layoutCache.set(key, next);
  return next;
}

function buildAmbientDistrictOverlay({ boardDerived, pointsOfInterest, proj, voxelSize }) {
  const group = new THREE.Group();
  group.name = "board-ambient-district-overlays";
  const layout = selectAmbientDistrictLayout({ boardDerived, pointsOfInterest, proj, voxelSize });

  for (const [style, palette] of Object.entries(AMBIENT_STYLE_COLORS)) {
    const instances = layout.blocks.filter((block) => block.style === style);
    const mesh = createInstancedBoxMesh(`ambient:${style}`, instances, palette.color, palette.emissive);
    if (mesh) group.add(mesh);
  }

  return {
    group,
    blockedWorldPoints: Array.isArray(layout.blockedWorldPoints) ? layout.blockedWorldPoints : EMPTY_WORLD_POINTS,
  };
}

function selectTreeLayout({ boardDerived, count, bounds, isLand, proj, voxelSize, blockedWorldPoints }) {
  const layoutCache = getOverlayLayoutCache(boardDerived).treeLayoutByKey;
  const key = buildSemanticSignature([count, voxelSize, buildWorldPointSignature(blockedWorldPoints, 2)]);
  const cached = layoutCache.get(key);
  if (cached) return cached;

  const rng = createRng(`trees:${bounds.minLon}:${bounds.minLat}:${count}:${voxelSize}`);
  const minDistance = voxelSize * 6.2;
  const layout = [];
  let accepted = 0;
  let attempts = 0;
  const maxAttempts = Math.max(200, count * 30);

  while (accepted < count && attempts < maxAttempts) {
    attempts++;
    const lon = bounds.minLon + rng() * (bounds.maxLon - bounds.minLon);
    const lat = bounds.minLat + rng() * (bounds.maxLat - bounds.minLat);
    if (!isLand(lon, lat)) continue;
    const world = proj.lonLatToWorld(lon, lat, voxelSize);
    let blocked = false;
    for (let i = 0; i < blockedWorldPoints.length; i++) {
      const dx = blockedWorldPoints[i].x - world.x;
      const dz = blockedWorldPoints[i].z - world.z;
      if (dx * dx + dz * dz < minDistance * minDistance) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;

    const trunkHeight = voxelSize * (1.05 + rng() * 0.65);
    const crownSize = voxelSize * (1.5 + rng() * 1.0);
    layout.push({
      x: world.x,
      z: world.z,
      trunkHeight,
      crownSize,
      crownOffsetY: trunkHeight + crownSize * 0.45,
    });
    accepted++;
  }

  layoutCache.set(key, layout);
  return layout;
}

function buildTreeOverlay({ boardDerived, count, bounds, isLand, proj, voxelSize, blockedWorldPoints }) {
  const group = new THREE.Group();
  group.name = "board-tree-overlays";
  const layout = selectTreeLayout({ boardDerived, count, bounds, isLand, proj, voxelSize, blockedWorldPoints });
  const trunks = [];
  const canopies = [];

  for (let i = 0; i < layout.length; i++) {
    const tree = layout[i];
    trunks.push({
      x: tree.x,
      y: tree.trunkHeight * 0.5,
      z: tree.z,
      width: voxelSize * 0.55,
      height: tree.trunkHeight,
      depth: voxelSize * 0.55,
    });
    canopies.push({
      x: tree.x,
      y: tree.crownOffsetY,
      z: tree.z,
      width: tree.crownSize,
      height: tree.crownSize,
      depth: tree.crownSize,
    });
  }

  const trunkMesh = createInstancedBoxMesh("trees:trunks", trunks, DEFAULT_COLORS.trunk, 0x24160d);
  const canopyMesh = createInstancedBoxMesh("trees:canopies", canopies, DEFAULT_COLORS.leaves, 0x0d2c1b);
  if (trunkMesh) group.add(trunkMesh);
  if (canopyMesh) group.add(canopyMesh);
  return group;
}

function buildVehicleMesh(type, voxelSize) {
  const group = new THREE.Group();
  if (type === "plane") {
    const body = createBox(voxelSize * 5.4, voxelSize * 0.95, voxelSize * 1.0, makeStandardMaterial(DEFAULT_COLORS.plane, 0x1f2d3d));
    const wing = createBox(voxelSize * 1.4, voxelSize * 0.28, voxelSize * 6.2, makeStandardMaterial(DEFAULT_COLORS.plane, 0x1f2d3d));
    const tail = createBox(voxelSize * 1.1, voxelSize * 0.22, voxelSize * 1.8, makeStandardMaterial(DEFAULT_COLORS.plane, 0x1f2d3d));
    wing.position.y = voxelSize * 0.1;
    tail.position.set(-voxelSize * 2.2, voxelSize * 0.45, 0);
    group.add(body, wing, tail);
    return group;
  }
  if (type === "heli") {
    const body = createBox(voxelSize * 2.8, voxelSize * 1.1, voxelSize * 1.4, makeStandardMaterial(DEFAULT_COLORS.heli, 0x44330f));
    const tail = createBox(voxelSize * 3.1, voxelSize * 0.28, voxelSize * 0.28, makeStandardMaterial(DEFAULT_COLORS.heli, 0x44330f));
    tail.position.x = -voxelSize * 2.1;
    const rotor = createBox(voxelSize * 4.6, voxelSize * 0.12, voxelSize * 0.2, makeStandardMaterial(0x2d3436, 0x111111));
    rotor.position.y = voxelSize * 1.0;
    rotor.name = "rotor";
    group.add(body, tail, rotor);
    return group;
  }
  if (type === "ship") {
    const hull = createBox(voxelSize * 5.2, voxelSize * 1.1, voxelSize * 1.9, makeStandardMaterial(DEFAULT_COLORS.ship, 0x12314d));
    const deck = createBox(voxelSize * 2.2, voxelSize * 1.0, voxelSize * 1.3, makeStandardMaterial(0xf5f6fa, 0x33404d));
    const bridge = createBox(voxelSize * 1.0, voxelSize * 0.8, voxelSize * 0.9, makeStandardMaterial(0xdfe6e9, 0x33404d));
    deck.position.y = voxelSize * 0.9;
    deck.position.x = -voxelSize * 0.45;
    bridge.position.set(-voxelSize * 1.4, voxelSize * 1.65, 0);
    group.add(hull, deck, bridge);
    return group;
  }
  const color = type === "car" ? DEFAULT_COLORS.car : 0xb2bec3;
  const car = createBox(voxelSize * 1.8, voxelSize * 0.7, voxelSize * 1.0, makeStandardMaterial(color, 0x1b1b1b));
  group.add(car);
  return group;
}

function resolveTreeCount(boardElements, boardDerived, pointsOfInterest) {
  const explicitCount = Number(boardElements?.nature?.trees?.count);
  if (Number.isFinite(explicitCount) && explicitCount > 0) return Math.min(160, Math.round(explicitCount));

  const bounds = boardDerived?.bounds || {};
  const areaScale = Math.max(
    0,
    (Number(bounds.maxLon || 0) - Number(bounds.minLon || 0))
      * (Number(bounds.maxLat || 0) - Number(bounds.minLat || 0)),
  );
  const poiCount = Object.keys(pointsOfInterest || {}).length;
  const derivedCount = Math.round(areaScale * 900 + poiCount * 0.9);
  return Math.max(36, Math.min(140, derivedCount || 72));
}

function buildAnimatedVehicles({ boardElements, bounds, proj, voxelSize }) {
  const group = new THREE.Group();
  group.name = "board-vehicle-overlays";
  const updaters = [];
  const transport = boardElements?.transportation || {};
  const vehicleEntries = [
    ["plane", transport.plane],
    ["heli", transport.heli],
    ["ship", transport.ship],
  ];
  const center = proj.lonLatToWorld((bounds.minLon + bounds.maxLon) * 0.5, (bounds.minLat + bounds.maxLat) * 0.5, voxelSize);
  const radiusBase = Math.max(voxelSize * 24, Math.min(bounds.maxLon - bounds.minLon, bounds.maxLat - bounds.minLat) * 800);

  for (let i = 0; i < vehicleEntries.length; i++) {
    const [type, vehicle] = vehicleEntries[i];
    if (!vehicle || typeof vehicle !== "object") continue;
    const count = Math.max(1, Math.min(6, Number(vehicle?.count || (type === "plane" ? 2 : type === "ship" ? 3 : 1))));
    for (let j = 0; j < count; j++) {
      const mesh = buildVehicleMesh(type, voxelSize);
      mesh.name = `${type}:${j}`;
      group.add(mesh);

      const radius = Math.max(voxelSize * 10, Number(vehicle?.radius || radiusBase * (type === "ship" ? 0.98 : type === "heli" ? 0.28 : 0.78)));
      const speed = Number(vehicle?.defaultSpeed || vehicle?.speed || 0.0035);
      const y = Number(vehicle?.y ?? (type === "ship" ? -3 : voxelSize * 12));
      const phase = (j / count) * Math.PI * 2;

      updaters.push((timeMs) => {
        const t = Number(timeMs || 0) * 0.001;
        if (type === "plane") {
          const angle = phase + t * speed * 8;
          mesh.position.set(center.x + Math.cos(angle) * radius, Math.max(voxelSize * 14, y * 0.78), center.z + Math.sin(angle) * radius * 0.64);
          mesh.rotation.y = -angle;
          return;
        }
        if (type === "heli") {
          const angle = phase + t * speed * 4;
          mesh.position.set(
            center.x + Math.cos(angle) * (radius * 0.9),
            Math.max(voxelSize * 8, y * 0.5) + Math.sin(angle * 2.6) * (voxelSize * 1.2),
            center.z + Math.sin(angle * 1.4) * (radius * 0.55),
          );
          mesh.rotation.y = -angle;
          const rotor = mesh.getObjectByName("rotor");
          if (rotor) rotor.rotation.y = t * 18;
          return;
        }
        if (type === "ship") {
          const angle = phase + t * speed * 2.4;
          mesh.position.set(center.x + Math.cos(angle) * (radius * 1.05), y, center.z + Math.sin(angle) * (radius * 0.88));
          mesh.rotation.y = -angle + Math.PI * 0.5;
          return;
        }
      });
    }
  }

  const carCount = 8;
  for (let i = 0; i < carCount; i++) {
    const mesh = buildVehicleMesh("car", voxelSize);
    mesh.name = `car:${i}`;
    group.add(mesh);
    const phase = (i / carCount) * Math.PI * 2;
    updaters.push((timeMs) => {
      const t = Number(timeMs || 0) * 0.001;
      const angle = phase + t * 0.032;
      mesh.position.set(
        center.x + Math.cos(angle) * (radiusBase * 0.52),
        voxelSize * 0.45,
        center.z + Math.sin(angle * 1.4) * (radiusBase * 0.22),
      );
      mesh.rotation.y = -angle;
    });
  }

  return {
    group,
    update(timeMs) {
      for (let i = 0; i < updaters.length; i++) updaters[i](timeMs);
    },
    animated: updaters.length > 0,
  };
}

export function buildBoardOverlays({ boardElements, boardDerived, voxelSize, proj }) {
  const group = new THREE.Group();
  group.name = "board-overlays";
  const pointsOfInterest = boardElements?.points_of_interest || {};
  const coastlineLayer = buildCoastlineLayer({ boardDerived, pointsOfInterest, proj, voxelSize });
  group.add(coastlineLayer);
  const poiOverlayConfig = boardElements?.poi_overlay || {};
  const natureTrees = resolveTreeCount(boardElements, boardDerived, pointsOfInterest);
  const poiOverlay = buildPoiOverlay({ pointsOfInterest, poiOverlay: poiOverlayConfig, proj, voxelSize });
  group.add(poiOverlay.group);
  const ambientDistrictOverlay = buildAmbientDistrictOverlay({
    boardDerived,
    pointsOfInterest,
    proj,
    voxelSize,
  });
  group.add(ambientDistrictOverlay.group);

  const treeOverlay = buildTreeOverlay({
    boardDerived,
    count: natureTrees,
    bounds: boardDerived.bounds,
    isLand: boardDerived.polygonTester,
    proj,
    voxelSize,
    blockedWorldPoints: [
      ...poiOverlay.worldPoints,
      ...ambientDistrictOverlay.blockedWorldPoints,
    ],
  });
  group.add(treeOverlay);

  const animatedVehicles = buildAnimatedVehicles({
    boardElements,
    bounds: boardDerived.bounds,
    proj,
    voxelSize,
  });
  group.add(animatedVehicles.group);

  return {
    group,
    worldPoints: poiOverlay.worldPoints,
    focusPoints: poiOverlay.focusPoints,
    animated: animatedVehicles.animated,
    update(timeMs) {
      animatedVehicles.update(timeMs);
    },
  };
}
