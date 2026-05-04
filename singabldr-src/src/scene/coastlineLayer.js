import * as THREE from "three";
import { buildSemanticSignature, buildWorldPointSignature } from "../utils/semanticSignature.js";

const coastlineLayoutCache = new WeakMap();

const COASTLINE_COLORS = Object.freeze({
  main: { color: 0xf2fff9, emissive: 0x1e6157, line: 0xbaf7ee },
  island: { color: 0xd6f7ee, emissive: 0x18453f, line: 0x91e8d8 },
  harbor: { color: 0xf9fff0, emissive: 0x2f5f54, line: 0xe5ffcc },
});
const HARBOR_TAGS = Object.freeze([
  "bay",
  "harborfront",
  "harbourfront",
  "marina_bay",
  "river",
  "waterfront",
]);

function getLayoutCache(boardDerived) {
  let cached = coastlineLayoutCache.get(boardDerived);
  if (cached) return cached;
  cached = new Map();
  coastlineLayoutCache.set(boardDerived, cached);
  return cached;
}

function buildLayoutKey(boardDerived, voxelSize) {
  const polygons = Array.isArray(boardDerived?.polygons) ? boardDerived.polygons : [];
  const polygonShapeSignature = polygons
    .map((poly) => {
      if (!Array.isArray(poly) || poly.length === 0) return "0";
      const head = poly[0];
      const tail = poly[poly.length - 1];
      return buildSemanticSignature([
        poly.length,
        Number(head?.[0]),
        Number(head?.[1]),
        Number(tail?.[0]),
        Number(tail?.[1]),
      ]);
    })
    .join(",");
  return buildSemanticSignature([boardDerived?.mainPolygonIndex ?? 0, voxelSize, polygonShapeSignature]);
}

function hasHarborTag(tags) {
  if (!Array.isArray(tags) || tags.length === 0) return false;
  for (let i = 0; i < tags.length; i++) {
    const tag = String(tags[i] || "").trim().toLowerCase();
    if (HARBOR_TAGS.includes(tag)) return true;
  }
  return false;
}

function collectHarborAnchorPoints(pointsOfInterest, proj, voxelSize) {
  const out = [];
  const entries = Object.values(pointsOfInterest || {});
  for (let i = 0; i < entries.length; i++) {
    const pointOfInterest = entries[i];
    if (!hasHarborTag(pointOfInterest?.tags)) continue;
    const coordinates = pointOfInterest?.geo?.coordinates || pointOfInterest?.geoOverlay?.coordinates;
    if (!Array.isArray(coordinates) || coordinates.length < 2) continue;
    const lon = Number(coordinates[0]);
    const lat = Number(coordinates[1]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
    const world = proj.lonLatToWorld(lon, lat, voxelSize);
    out.push({ x: world.x, z: world.z });
  }
  return out;
}

function buildHarborEdgeLayout(mainTiles, harborAnchors, voxelSize) {
  if (!Array.isArray(mainTiles) || mainTiles.length === 0 || !Array.isArray(harborAnchors) || harborAnchors.length === 0) {
    return [];
  }
  const radius = voxelSize * 16;
  const radiusSquared = radius * radius;
  const selectedIndices = new Set();
  for (let i = 0; i < harborAnchors.length; i++) {
    const anchor = harborAnchors[i];
    for (let j = 0; j < mainTiles.length; j++) {
      const tile = mainTiles[j];
      const dx = tile.x - anchor.x;
      const dz = tile.z - anchor.z;
      if (dx * dx + dz * dz <= radiusSquared) selectedIndices.add(j);
    }
  }
  const out = [];
  for (const index of selectedIndices) {
    const tile = mainTiles[index];
    out.push({
      x: tile.x,
      z: tile.z,
      y: voxelSize * 0.2,
      width: tile.width * 0.92,
      height: voxelSize * 0.38,
      depth: tile.depth * 0.66,
      rotationY: tile.rotationY,
    });
  }
  return out;
}

function pushPolylinePoints(points, world, minDistanceSquared) {
  const last = points.length > 0 ? points[points.length - 1] : null;
  if (!last) {
    points.push(world);
    return;
  }
  const dx = world.x - last.x;
  const dz = world.z - last.z;
  if (dx * dx + dz * dz >= minDistanceSquared) {
    points.push(world);
  }
}

function selectCoastlineLayout({ boardDerived, pointsOfInterest, proj, voxelSize }) {
  const layoutCache = getLayoutCache(boardDerived);
  const harborAnchors = collectHarborAnchorPoints(pointsOfInterest, proj, voxelSize);
  const key = buildSemanticSignature([
    buildLayoutKey(boardDerived, voxelSize),
    buildWorldPointSignature(harborAnchors, 2),
  ]);
  const cached = layoutCache.get(key);
  if (cached) return cached;

  const minLinePointDistance = voxelSize * 1.1;
  const minLinePointDistanceSquared = minLinePointDistance * minLinePointDistance;
  const tileSpacing = voxelSize * 2.15;
  const mainPolygonIndex = Number.isFinite(boardDerived?.mainPolygonIndex) ? boardDerived.mainPolygonIndex : 0;
  const lineLoops = [];
  const mainTiles = [];
  const islandTiles = [];
  const polygons = Array.isArray(boardDerived?.polygons) ? boardDerived.polygons : [];

  for (let polygonIndex = 0; polygonIndex < polygons.length; polygonIndex++) {
    const polygon = polygons[polygonIndex];
    if (!Array.isArray(polygon) || polygon.length < 3) continue;
    const isMain = polygonIndex === mainPolygonIndex;
    const linePoints = [];

    for (let i = 0; i < polygon.length; i++) {
      const point = polygon[i];
      if (!Array.isArray(point) || point.length < 2) continue;
      const world = proj.lonLatToWorld(Number(point[0]), Number(point[1]), voxelSize);
      pushPolylinePoints(linePoints, world, minLinePointDistanceSquared);

      const nextPoint = polygon[(i + 1) % polygon.length];
      if (!Array.isArray(nextPoint) || nextPoint.length < 2) continue;
      const nextWorld = proj.lonLatToWorld(Number(nextPoint[0]), Number(nextPoint[1]), voxelSize);
      const dx = nextWorld.x - world.x;
      const dz = nextWorld.z - world.z;
      const segmentLength = Math.hypot(dx, dz);
      if (!Number.isFinite(segmentLength) || segmentLength < voxelSize * 0.9) continue;

      const rotationY = Math.atan2(dz, dx);
      const steps = Math.max(1, Math.floor(segmentLength / tileSpacing));
      const target = isMain ? mainTiles : islandTiles;
      for (let step = 0; step < steps; step++) {
        const t = (step + 0.5) / steps;
        const x = world.x + dx * t;
        const z = world.z + dz * t;
        target.push({
          x,
          y: voxelSize * (isMain ? 0.28 : 0.24),
          z,
          width: Math.max(voxelSize * 1.05, segmentLength / steps),
          height: voxelSize * (isMain ? 0.7 : 0.56),
          depth: voxelSize * (isMain ? 1.22 : 0.96),
          rotationY,
        });
      }
    }

    if (linePoints.length >= 3) {
      lineLoops.push({
        isMain,
        points: linePoints,
      });
    }
  }

  const harborTiles = buildHarborEdgeLayout(mainTiles, harborAnchors, voxelSize);
  const next = { lineLoops, mainTiles, islandTiles, harborTiles };
  layoutCache.set(key, next);
  return next;
}

function createInstancedCoastMesh(name, instances, palette) {
  if (!Array.isArray(instances) || instances.length === 0) return null;
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({
    color: palette.color,
    roughness: 0.42,
    metalness: 0.08,
    emissive: palette.emissive,
    emissiveIntensity: 0.22,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, instances.length);
  const dummy = new THREE.Object3D();
  mesh.name = name;
  mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

  for (let i = 0; i < instances.length; i++) {
    const instance = instances[i];
    dummy.position.set(instance.x, instance.y, instance.z);
    dummy.rotation.set(0, instance.rotationY, 0);
    dummy.scale.set(instance.width, instance.height, instance.depth);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }

  mesh.count = instances.length;
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

export function buildCoastlineLayer({ boardDerived, pointsOfInterest, proj, voxelSize }) {
  const group = new THREE.Group();
  group.name = "coastline-layer";
  const layout = selectCoastlineLayout({ boardDerived, pointsOfInterest, proj, voxelSize });

  const mainMesh = createInstancedCoastMesh("coastline:main", layout.mainTiles, COASTLINE_COLORS.main);
  const islandMesh = createInstancedCoastMesh("coastline:islands", layout.islandTiles, COASTLINE_COLORS.island);
  const harborMesh = createInstancedCoastMesh("coastline:harbor", layout.harborTiles, COASTLINE_COLORS.harbor);
  if (mainMesh) group.add(mainMesh);
  if (islandMesh) group.add(islandMesh);
  if (harborMesh) group.add(harborMesh);

  for (let i = 0; i < layout.lineLoops.length; i++) {
    const loop = layout.lineLoops[i];
    const palette = loop.isMain ? COASTLINE_COLORS.main : COASTLINE_COLORS.island;
    const points = loop.points.map(point => new THREE.Vector3(point.x, voxelSize * 0.58, point.z));
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: palette.line,
      transparent: true,
      opacity: loop.isMain ? 0.72 : 0.54,
    });
    const line = new THREE.LineLoop(geometry, material);
    line.name = loop.isMain ? "coastline:outline-main" : `coastline:outline-island-${i}`;
    group.add(line);
  }

  return group;
}
