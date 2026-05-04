import * as THREE from "three";
import { loadBoardCached } from "./utils/boardCache.js";
import { disposeObject3D } from "./utils/disposeThree.js";
import { buildBoardOverlays } from "./scene/boardOverlays.js";
import { buildWaterLayer } from "./scene/waterLayer.js";

/**
 * Singabldr (rebundled source).
 *
 * Focus:
 * - Voxel/grid granularity tuning with LOD + chunking (coarse-first → fine).
 * - Accurate coastline polygons (already in board JSON) including nearby MY/ID.
 * - Render-churn suppression: time-sliced build, coalesced rebuilds, no hot loops.
 *
 * Notes:
 * - The HTML UI is still served from `content/singabldr/index.html`.
 * - This module only owns the 3D canvas + core board loading loop.
 */

const DEFAULT_BOARD_FILE = "singabldr.board.v2.json";

const MS_PER_SLICE_BUDGET = 10;
const COARSE_MULTIPLIER = 2;

const LOD_DISTANCE_FINE_IN = 520;
const LOD_DISTANCE_FINE_OUT = 640;
const DEFAULT_TERRAIN = Object.freeze({
  enabled: true,
  heightMap: "perlin",
  maxElevation: 10,
  terraceStepVoxels: 0.5,
  noiseFrequency: 28,
  urbanFlattenStrength: 0.55,
  natureBoostStrength: 0.45,
  zoneTransitionSharpness: 0.58,
  zoneInfluenceRadiusScale: 1.0,
});
const TERRAIN_PRESET_KEY = "singabldr.map.terrain_preset";
const TERRAIN_PRESET_PROFILES = Object.freeze({
  balanced: Object.freeze({
    maxElevation: 10,
    terraceStepVoxels: 0.5,
    noiseFrequency: 28,
    urbanFlattenStrength: 0.55,
    natureBoostStrength: 0.45,
    zoneTransitionSharpness: 0.58,
    zoneInfluenceRadiusScale: 1.0,
  }),
  cinematic: Object.freeze({
    maxElevation: 12,
    terraceStepVoxels: 0.6,
    noiseFrequency: 24,
    urbanFlattenStrength: 0.42,
    natureBoostStrength: 0.68,
    zoneTransitionSharpness: 0.34,
    zoneInfluenceRadiusScale: 1.22,
  }),
  arcade: Object.freeze({
    maxElevation: 14,
    terraceStepVoxels: 0.85,
    noiseFrequency: 36,
    urbanFlattenStrength: 0.7,
    natureBoostStrength: 0.56,
    zoneTransitionSharpness: 0.84,
    zoneInfluenceRadiusScale: 0.86,
  }),
});
const LAND_COLORS = Object.freeze({
  coarse: 0x25c4b0,
  fine: 0x2ccf8f,
});
const boardDerivedSelectorCache = new WeakMap();
const SCHEDULER_KEYS = Object.freeze({
  STATUS: "status:update",
  BOARD_REBUILD: "board:rebuild",
  FINE_BUILD_PREFIX: "build:fine",
});
const coalescedState = new Map();
let lastStatusSignature = "";
function nowMs() {
  return typeof performance !== "undefined" && performance ? performance.now() : Date.now();
}

function safe(fn) {
  try {
    return fn();
  } catch {
    return undefined;
  }
}

function coalesce(key, fn) {
  const k = String(key || "default");
  const usedSharedScheduler = safe(() => {
    if (typeof window.__SINGABLDR_COALESCE === "function") {
      window.__SINGABLDR_COALESCE(k, fn);
      return true;
    }
    return false;
  });
  if (usedSharedScheduler) return;
  Promise.resolve().then(fn);
}

function coalesceBySignature(key, signature, fn) {
  const k = String(key || "default");
  const sig = String(signature || "");
  const token = { signature: sig };
  coalescedState.set(k, token);
  coalesce(k, () => {
    const current = coalescedState.get(k);
    if (current !== token) return;
    coalescedState.delete(k);
    fn();
  });
}

function setStatus(title, subtitle) {
  const nextTitle = String(title || "");
  const nextSubtitle = String(subtitle || "");
  const signature = `${nextTitle}\u0000${nextSubtitle}`;
  if (signature === lastStatusSignature) return;
  lastStatusSignature = signature;
  coalesceBySignature(SCHEDULER_KEYS.STATUS, signature, () => {
    safe(() => {
      const titleEl = document.getElementById("game-title");
      if (titleEl && titleEl.textContent !== nextTitle) titleEl.textContent = nextTitle;
    });
    safe(() => {
      const subEl = document.getElementById("game-subtitle");
      if (subEl && subEl.textContent !== nextSubtitle) subEl.textContent = nextSubtitle;
    });
  });
}

function normalizeUrl(u) {
  return new URL(String(u), window.location.href).toString();
}

function getSelectedBoardFile() {
  // Compatibility with existing HTML.
  const select = safe(() => document.getElementById("board-select"));
  const selected = safe(() => (select ? String(select.value || "").trim() : ""));
  return selected || DEFAULT_BOARD_FILE;
}

function wireBoardSelectReload() {
  const select = safe(() => document.getElementById("board-select"));
  if (!select) return;
  let lastChangeAt = 0;
  select.addEventListener("change", () => {
    const now = nowMs();
    if (now - lastChangeAt < 120) return;
    lastChangeAt = now;
    try {
      if (window.__SINGABLDR_BOARD_SWITCH_MODE === "inplace") {
        if (typeof window.__SINGABLDR_REQUEST_BOARD_REBUILD === "function") {
          window.__SINGABLDR_REQUEST_BOARD_REBUILD();
          return;
        }
      }
    } catch {}
    try {
      window.location.reload();
    } catch {}
  });
}

function polygonBounds(poly) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    if (!p || p.length < 2) continue;
    const x = Number(p[0]);
    const y = Number(p[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  if (!Number.isFinite(minX)) return null;
  return { minX, minY, maxX, maxY };
}

// Ray-casting point-in-polygon (lon/lat space).
function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 0.0) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function makePolygonTester(polygonsRaw) {
  const polys = Array.isArray(polygonsRaw) ? polygonsRaw : [];
  const compiled = [];
  for (const poly of polys) {
    if (!Array.isArray(poly) || poly.length < 3) continue;
    const bounds = polygonBounds(poly);
    if (!bounds) continue;
    compiled.push({ poly, bounds });
  }
  return function isLand(lon, lat) {
    for (let i = 0; i < compiled.length; i++) {
      const c = compiled[i];
      const b = c.bounds;
      if (lon < b.minX || lon > b.maxX || lat < b.minY || lat > b.maxY) continue;
      if (pointInPolygon(lon, lat, c.poly)) return true;
    }
    return false;
  };
}

function makeLonLatProjector(bounds, cols, rows) {
  const lonSpan = bounds.maxLon - bounds.minLon;
  const latSpan = bounds.maxLat - bounds.minLat;
  return {
    gridToLonLat(ix, iy) {
      const lon = bounds.minLon + ((ix + 0.5) / cols) * lonSpan;
      const lat = bounds.minLat + ((iy + 0.5) / rows) * latSpan;
      return { lon, lat };
    },
    lonLatToWorld(lon, lat, voxelSize) {
      const nx = (lon - bounds.minLon) / lonSpan; // 0..1
      const ny = (lat - bounds.minLat) / latSpan; // 0..1
      const x = (nx - 0.5) * cols * voxelSize;
      const z = (ny - 0.5) * rows * voxelSize;
      return { x, z };
    },
  };
}

function selectBoardDerived(board) {
  const cached = safe(() => boardDerivedSelectorCache.get(board));
  if (cached) return cached;
  const bounds = computeBoundsFromBoard(board);
  const grid = getGridFromBoard(board);
  const polygons = Array.isArray(board?.scene?.polygons) ? board.scene.polygons : [];
  const mainPolygonIndex = Number.isFinite(Number(board?.scene?.mainPolygonIndex))
    ? Math.max(0, Math.floor(Number(board.scene.mainPolygonIndex)))
    : 0;
  const features = Array.isArray(board?.features) ? board.features : [];
  const next = {
    bounds,
    grid,
    polygons,
    mainPolygonIndex,
    features,
    polygonTester: makePolygonTester(polygons),
    buildGridCache: new Map(),
    poiWorldPositionsCache: new Map(),
  };
  safe(() => {
    boardDerivedSelectorCache.set(board, next);
  });
  return next;
}

function buildSelectorCacheKey(width, height, voxelSize) {
  const w = Number(width);
  const h = Number(height);
  const v = Number(voxelSize);
  return `${w}:${h}:${v}`;
}

function selectBuildGrid(derived, voxelSize) {
  const key = buildSelectorCacheKey(derived.grid.width, derived.grid.height, voxelSize);
  const cached = derived.buildGridCache.get(key);
  if (cached) return cached;
  const cols = Math.max(1, Math.floor(derived.grid.width / voxelSize));
  const rows = Math.max(1, Math.floor(derived.grid.height / voxelSize));
  const proj = makeLonLatProjector(derived.bounds, cols, rows);
  const lonByCol = new Float64Array(cols);
  const latByRow = new Float64Array(rows);
  const xByCol = new Float32Array(cols);
  const zByRow = new Float32Array(rows);
  for (let ix = 0; ix < cols; ix++) {
    lonByCol[ix] = derived.bounds.minLon + ((ix + 0.5) / cols) * (derived.bounds.maxLon - derived.bounds.minLon);
    xByCol[ix] = (ix - cols / 2) * voxelSize;
  }
  for (let iy = 0; iy < rows; iy++) {
    latByRow[iy] = derived.bounds.minLat + ((iy + 0.5) / rows) * (derived.bounds.maxLat - derived.bounds.minLat);
    zByRow[iy] = (iy - rows / 2) * voxelSize;
  }
  const next = {
    cols,
    rows,
    max: cols * rows,
    proj,
    lonByCol,
    latByRow,
    xByCol,
    zByRow,
  };
  derived.buildGridCache.set(key, next);
  return next;
}

function selectPoiWorldPositions(derived, voxelSize) {
  const key = String(voxelSize);
  const cached = derived.poiWorldPositionsCache.get(key);
  if (cached) return cached;
  const { proj } = selectBuildGrid(derived, voxelSize);
  const out = [];
  for (const f of derived.features) {
    const coords = f?.geometry?.coordinates;
    if (!Array.isArray(coords) || coords.length < 2) continue;
    const lon = Number(coords[0]);
    const lat = Number(coords[1]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
    const { x, z } = proj.lonLatToWorld(lon, lat, voxelSize);
    out.push({ x, z });
  }
  derived.poiWorldPositionsCache.set(key, out);
  return out;
}

function createRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.style.position = "fixed";
  renderer.domElement.style.inset = "0";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.zIndex = "0";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.background = "transparent";
  document.body.appendChild(renderer.domElement);
  return renderer;
}

function createCamera() {
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 5000);
  camera.position.set(420, 520, 420);
  camera.lookAt(0, 0, 0);
  return camera;
}

function computeCompositionFromWorldPoints(worldPoints, fallbackTarget, fallbackDistance) {
  const points = Array.isArray(worldPoints) ? worldPoints.filter((point) => Number.isFinite(point?.x) && Number.isFinite(point?.z)) : [];
  if (!points.length) {
    return {
      targetX: fallbackTarget.x,
      targetZ: fallbackTarget.z,
      distance: fallbackDistance,
    };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let sumX = 0;
  let sumZ = 0;
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    if (point.x < minX) minX = point.x;
    if (point.x > maxX) maxX = point.x;
    if (point.z < minZ) minZ = point.z;
    if (point.z > maxZ) maxZ = point.z;
    sumX += point.x;
    sumZ += point.z;
  }

  const centroidX = sumX / points.length;
  const centroidZ = sumZ / points.length;
  const spanX = Math.max(1, maxX - minX);
  const spanZ = Math.max(1, maxZ - minZ);

  return {
    targetX: centroidX,
    targetZ: centroidZ,
    distance: Math.max(360, Math.min(1120, Math.max(spanX, spanZ) * 1.55)),
  };
}

function createScene() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a0a, 0.0008);
  return scene;
}

function setupLights(scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const dir = new THREE.DirectionalLight(0xffffff, 0.45);
  dir.position.set(300, 600, 150);
  scene.add(dir);
}

function createCameraRig(camera, domEl, { onChange } = {}) {
  const state = {
    target: new THREE.Vector3(0, 0, 0),
    distance: 760,
    yaw: -Math.PI / 4.8,
    pitch: 1.0,
    dragging: false,
    dragMode: "pan",
    pointerId: null,
    lastX: 0,
    lastY: 0,
    pointers: new Map(),
    pinchDistance: 0,
    pinchMidX: 0,
    pinchMidY: 0,
  };

  domEl.style.touchAction = "none";
  domEl.addEventListener("contextmenu", (ev) => ev.preventDefault());

  function apply() {
    const cx = Math.cos(state.yaw);
    const sx = Math.sin(state.yaw);
    const cp = Math.cos(state.pitch);
    const sp = Math.sin(state.pitch);
    const x = state.target.x + state.distance * cp * cx;
    const z = state.target.z + state.distance * cp * sx;
    const y = state.target.y + state.distance * sp;
    camera.position.set(x, y, z);
    camera.lookAt(state.target);
    try {
      onChange?.();
    } catch {}
  }

  function clamp() {
    state.distance = Math.min(Math.max(state.distance, 180), 1700);
    state.pitch = Math.min(Math.max(state.pitch, 0.48), 1.38);
  }

  function pan(dx, dy) {
    // Pan on XZ plane; scale by distance so drag feels consistent.
    const scale = state.distance / 760;
    const panSpeed = 0.55 * scale;
    const right = new THREE.Vector3(Math.cos(state.yaw + Math.PI / 2), 0, Math.sin(state.yaw + Math.PI / 2));
    const forward = new THREE.Vector3(Math.cos(state.yaw), 0, Math.sin(state.yaw));
    state.target.addScaledVector(right, -dx * panSpeed);
    state.target.addScaledVector(forward, dy * panSpeed);
  }

  function orbit(dx, dy) {
    state.yaw -= dx * 0.0085;
    state.pitch += dy * 0.0065;
    clamp();
  }

  function zoomByScale(scaleMultiplier) {
    if (!Number.isFinite(scaleMultiplier) || scaleMultiplier <= 0) return;
    state.distance *= scaleMultiplier;
    clamp();
  }

  function getPinchSnapshot() {
    const pointers = Array.from(state.pointers.values());
    if (pointers.length < 2) return null;
    const a = pointers[0];
    const b = pointers[1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return {
      distance: Math.hypot(dx, dy),
      midX: (a.x + b.x) * 0.5,
      midY: (a.y + b.y) * 0.5,
    };
  }

  domEl.addEventListener(
    "wheel",
    (ev) => {
    ev.preventDefault();
    const delta = Math.sign(ev.deltaY);
    zoomByScale(delta > 0 ? 1.08 : 0.92);
    apply();
    },
    { passive: false },
  );

  domEl.addEventListener("pointerdown", (ev) => {
    state.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (state.pointers.size >= 2) {
      const pinch = getPinchSnapshot();
      state.dragging = false;
      state.pointerId = null;
      state.dragMode = "pan";
      state.pinchDistance = pinch?.distance || 0;
      state.pinchMidX = pinch?.midX || ev.clientX;
      state.pinchMidY = pinch?.midY || ev.clientY;
      domEl.setPointerCapture?.(ev.pointerId);
      return;
    }
    state.dragging = true;
    state.pointerId = ev.pointerId;
    state.dragMode = ev.button === 2 || ev.shiftKey || ev.altKey ? "orbit" : "pan";
    state.lastX = ev.clientX;
    state.lastY = ev.clientY;
    domEl.setPointerCapture?.(ev.pointerId);
  });

  domEl.addEventListener("pointermove", (ev) => {
    if (state.pointers.has(ev.pointerId)) {
      state.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    }
    if (state.pointers.size >= 2) {
      const pinch = getPinchSnapshot();
      if (!pinch) return;
      if (state.pinchDistance > 0 && pinch.distance > 0) {
        zoomByScale(state.pinchDistance / pinch.distance);
      }
      const dx = pinch.midX - state.pinchMidX;
      const dy = pinch.midY - state.pinchMidY;
      state.pinchDistance = pinch.distance;
      state.pinchMidX = pinch.midX;
      state.pinchMidY = pinch.midY;
      pan(dx, dy);
      apply();
      return;
    }
    if (!state.dragging || state.pointerId !== ev.pointerId) return;
    const dx = ev.clientX - state.lastX;
    const dy = ev.clientY - state.lastY;
    state.lastX = ev.clientX;
    state.lastY = ev.clientY;
    if (state.dragMode === "orbit") orbit(dx, dy);
    else pan(dx, dy);
    apply();
  });

  function clearPointer(pointerId) {
    state.pointers.delete(pointerId);
    if (state.pointerId === pointerId) {
      state.dragging = false;
      state.pointerId = null;
    }
    if (state.pointers.size < 2) {
      state.pinchDistance = 0;
    }
  }

  domEl.addEventListener("pointerup", (ev) => {
    clearPointer(ev.pointerId);
  });
  domEl.addEventListener("pointercancel", (ev) => {
    clearPointer(ev.pointerId);
  });

  clamp();
  apply();
  return {
    get distance() {
      return state.distance;
    },
    setDistance(distance) {
      state.distance = Number.isFinite(distance) ? distance : state.distance;
      clamp();
      apply();
    },
    setTarget(x, z, y = state.target.y) {
      state.target.x = x;
      state.target.z = z;
      state.target.y = Number.isFinite(y) ? y : state.target.y;
      apply();
    },
    setAngles(yaw, pitch) {
      if (Number.isFinite(yaw)) state.yaw = yaw;
      if (Number.isFinite(pitch)) state.pitch = pitch;
      clamp();
      apply();
    },
  };
}

function createLandMaterial() {
  return new THREE.MeshStandardMaterial({
    color: LAND_COLORS.coarse,
    vertexColors: true,
    metalness: 0.18,
    roughness: 0.55,
    emissive: 0x001a1a,
    emissiveIntensity: 0.9,
  });
}

function readTerrainConfig(board) {
  const terrain = board?.geography?.terrain || {};
  const maxElevation = Number(terrain.maxElevation);
  const terraceStepVoxels = Number(terrain.terraceStepVoxels);
  const noiseFrequency = Number(terrain.noiseFrequency);
  const urbanFlattenStrength = Number(terrain.urbanFlattenStrength);
  const natureBoostStrength = Number(terrain.natureBoostStrength);
  const zoneTransitionSharpness = Number(terrain.zoneTransitionSharpness);
  const zoneInfluenceRadiusScale = Number(terrain.zoneInfluenceRadiusScale);
  const fromBoard = {
    enabled: terrain.enabled !== false,
    heightMap: String(terrain.heightMap || DEFAULT_TERRAIN.heightMap).trim().toLowerCase() || DEFAULT_TERRAIN.heightMap,
    maxElevation: Number.isFinite(maxElevation) ? Math.max(2, Math.min(24, maxElevation)) : DEFAULT_TERRAIN.maxElevation,
    terraceStepVoxels: Number.isFinite(terraceStepVoxels)
      ? Math.max(0.2, Math.min(2.0, terraceStepVoxels))
      : DEFAULT_TERRAIN.terraceStepVoxels,
    noiseFrequency: Number.isFinite(noiseFrequency) ? Math.max(10, Math.min(56, noiseFrequency)) : DEFAULT_TERRAIN.noiseFrequency,
    urbanFlattenStrength: Number.isFinite(urbanFlattenStrength)
      ? Math.max(0, Math.min(1, urbanFlattenStrength))
      : DEFAULT_TERRAIN.urbanFlattenStrength,
    natureBoostStrength: Number.isFinite(natureBoostStrength)
      ? Math.max(0, Math.min(1, natureBoostStrength))
      : DEFAULT_TERRAIN.natureBoostStrength,
    zoneTransitionSharpness: Number.isFinite(zoneTransitionSharpness)
      ? Math.max(0, Math.min(1, zoneTransitionSharpness))
      : DEFAULT_TERRAIN.zoneTransitionSharpness,
    zoneInfluenceRadiusScale: Number.isFinite(zoneInfluenceRadiusScale)
      ? Math.max(0.65, Math.min(1.75, zoneInfluenceRadiusScale))
      : DEFAULT_TERRAIN.zoneInfluenceRadiusScale,
  };
  return applyTerrainPreset(fromBoard);
}

function getTerrainPresetMode() {
  const fromRuntime = safe(() => String(window.__SINGABLDR_TERRAIN_PRESET_MODE || "").trim().toLowerCase());
  if (fromRuntime && TERRAIN_PRESET_PROFILES[fromRuntime]) return fromRuntime;
  const fromStorage = safe(() => String(localStorage.getItem(TERRAIN_PRESET_KEY) || "").trim().toLowerCase());
  if (fromStorage && TERRAIN_PRESET_PROFILES[fromStorage]) return fromStorage;
  return "balanced";
}

function applyTerrainPreset(baseConfig) {
  const mode = getTerrainPresetMode();
  const preset = TERRAIN_PRESET_PROFILES[mode];
  if (!preset) return baseConfig;
  const merged = {
    ...baseConfig,
    ...preset,
  };
  return merged;
}

const TERRAIN_URBAN_TAGS = Object.freeze([
  "cbd",
  "finance",
  "gateway",
  "central",
  "transport",
  "airport",
  "shopping",
  "nightlife",
  "city",
  "convention",
]);
const TERRAIN_NATURE_TAGS = Object.freeze([
  "nature",
  "park",
  "wildlife",
  "island",
  "mangrove",
  "waterfront",
  "bay",
  "river",
  "city_in_nature",
]);

function normalizeTags(tags) {
  if (!Array.isArray(tags)) return [];
  const out = [];
  for (let i = 0; i < tags.length; i++) {
    const tag = String(tags[i] || "").trim().toLowerCase();
    if (tag) out.push(tag);
  }
  return out;
}

function tagScore(tags, candidates) {
  let score = 0;
  for (let i = 0; i < tags.length; i++) {
    if (candidates.includes(tags[i])) score += 1;
  }
  return score;
}

function createTerrainBiasResolver({ boardDerived, boardElements, terrainConfig }) {
  const pointsOfInterest = boardElements?.points_of_interest || {};
  const entries = Object.entries(pointsOfInterest);
  if (!entries.length) return () => 0;
  const bounds = boardDerived.bounds;
  const lonSpan = Math.max(0.000001, bounds.maxLon - bounds.minLon);
  const latSpan = Math.max(0.000001, bounds.maxLat - bounds.minLat);
  const sharpness = Number.isFinite(terrainConfig?.zoneTransitionSharpness) ? terrainConfig.zoneTransitionSharpness : DEFAULT_TERRAIN.zoneTransitionSharpness;
  const radiusScale = Number.isFinite(terrainConfig?.zoneInfluenceRadiusScale)
    ? terrainConfig.zoneInfluenceRadiusScale
    : DEFAULT_TERRAIN.zoneInfluenceRadiusScale;
  // 0 = smoother district blending, 1 = sharper boundaries.
  const influenceExponent = 0.9 + sharpness * 2.0;
  const mixedZoneBias = 0.18 + (1 - sharpness) * 0.14;
  const anchors = [];

  for (let i = 0; i < entries.length; i++) {
    const [, pointOfInterest] = entries[i];
    const coordinates = pointOfInterest?.geo?.coordinates || pointOfInterest?.geoOverlay?.coordinates;
    if (!Array.isArray(coordinates) || coordinates.length < 2) continue;
    const lon = Number(coordinates[0]);
    const lat = Number(coordinates[1]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
    const model = String(pointOfInterest?.model || "").trim().toLowerCase();
    const tags = normalizeTags(pointOfInterest?.tags);
    const urbanScore = tagScore(tags, TERRAIN_URBAN_TAGS) + (model === "district" || model === "mall" ? 1 : 0);
    const natureScore = tagScore(tags, TERRAIN_NATURE_TAGS) + (model === "park" ? 2 : 0);
    if (urbanScore <= 0 && natureScore <= 0) continue;

    const bias = natureScore > urbanScore ? 1 : -1;
    const scoreDelta = Math.abs(natureScore - urbanScore) || 1;
    const radiusFactorBase = bias > 0 ? 0.14 : 0.11;
    const radiusFactor = radiusFactorBase * radiusScale * (1.2 - sharpness * 0.4);
    anchors.push({
      lon,
      lat,
      lonRadius: lonSpan * radiusFactor,
      latRadius: latSpan * radiusFactor,
      bias,
      strength: Math.max(0.3, Math.min(1.25, scoreDelta * 0.42)),
    });
  }

  if (!anchors.length) return () => 0;

  return function resolveTerrainBias(lon, lat) {
    let weightedBias = 0;
    let totalWeight = 0;
    for (let i = 0; i < anchors.length; i++) {
      const anchor = anchors[i];
      const nx = (lon - anchor.lon) / anchor.lonRadius;
      const ny = (lat - anchor.lat) / anchor.latRadius;
      const d2 = nx * nx + ny * ny;
      if (d2 >= 1) continue;
      const influence = Math.pow(1 - d2, influenceExponent);
      const weight = influence * anchor.strength;
      weightedBias += anchor.bias * weight;
      totalWeight += weight;
    }
    if (totalWeight <= 0.000001) return 0;
    const rawBias = Math.max(-1, Math.min(1, weightedBias / totalWeight));
    if (Math.abs(rawBias) <= mixedZoneBias) return 0;
    const normalized = (Math.abs(rawBias) - mixedZoneBias) / Math.max(0.0001, 1 - mixedZoneBias);
    const eased = Math.pow(Math.max(0, Math.min(1, normalized)), 0.78 + sharpness * 0.9);
    return rawBias < 0 ? -eased : eased;
  };
}

function fract(value) {
  return value - Math.floor(value);
}

function hash2(x, y, seed) {
  const h = Math.sin(x * 127.1 + y * 311.7 + seed * 0.017) * 43758.5453123;
  return fract(h);
}

function smoothstep01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function valueNoise2D(x, y, seed) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = x0 + 1;
  const y1 = y0 + 1;
  const sx = smoothstep01(x - x0);
  const sy = smoothstep01(y - y0);
  const n00 = hash2(x0, y0, seed);
  const n10 = hash2(x1, y0, seed);
  const n01 = hash2(x0, y1, seed);
  const n11 = hash2(x1, y1, seed);
  const nx0 = lerp(n00, n10, sx);
  const nx1 = lerp(n01, n11, sx);
  return lerp(nx0, nx1, sy);
}

function layeredNoise2D(x, y, seed) {
  let value = 0;
  let amplitude = 0.6;
  let frequency = 1;
  let sumAmplitude = 0;
  for (let i = 0; i < 4; i++) {
    value += valueNoise2D(x * frequency, y * frequency, seed + i * 31) * amplitude;
    sumAmplitude += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return sumAmplitude > 0 ? value / sumAmplitude : 0;
}

function quantizeTerrain(value, step) {
  const safeStep = Math.max(0.2, step);
  return Math.round(value / safeStep) * safeStep;
}

function computeTerrainMetrics({ lon, lat, terrainConfig, terrainBias, voxelSize }) {
  const baseHeight = voxelSize * 1.6;
  if (!terrainConfig?.enabled || terrainConfig.heightMap !== "perlin") {
    return { y: voxelSize * 0.8, scaleY: 1, colorMix: 0.4 };
  }
  const noiseX = lon * terrainConfig.noiseFrequency;
  const noiseY = lat * terrainConfig.noiseFrequency;
  const baseNoise = layeredNoise2D(noiseX, noiseY, 97);
  const detailNoise = layeredNoise2D(noiseX * 2.2, noiseY * 2.2, 241);
  const ridged = 1 - Math.abs(baseNoise * 2 - 1);
  const combined = Math.max(0, Math.min(1, baseNoise * 0.65 + ridged * 0.2 + detailNoise * 0.15));
  const flattenScale = terrainBias < 0 ? 1 - Math.abs(terrainBias) * terrainConfig.urbanFlattenStrength : 1;
  const boostScale = terrainBias > 0 ? 1 + terrainBias * terrainConfig.natureBoostStrength : 1;
  const reliefScale = Math.max(0.28, Math.min(1.85, flattenScale * boostScale));
  const elevationVoxels = quantizeTerrain(
    combined * terrainConfig.maxElevation * 0.36 * reliefScale,
    terrainConfig.terraceStepVoxels,
  );
  const height = Math.max(voxelSize * 1.1, Math.min(voxelSize * (1 + terrainConfig.maxElevation * 0.42), baseHeight + elevationVoxels * voxelSize));
  return {
    y: height * 0.5,
    scaleY: height / baseHeight,
    colorMix: Math.max(0, Math.min(1, combined * (0.9 + reliefScale * 0.14))),
  };
}

function mixHexColors(aHex, bHex, t) {
  const a = new THREE.Color(aHex);
  const b = new THREE.Color(bHex);
  return a.lerp(b, Math.max(0, Math.min(1, t)));
}

function buildLandSurfaceFallback({ boardDerived, proj, voxelSize, waterLevel }) {
  const polygons = Array.isArray(boardDerived?.polygons) ? boardDerived.polygons : [];
  if (!polygons.length || !proj || typeof proj.lonLatToWorld !== "function") return null;

  const group = new THREE.Group();
  group.name = "terrain-surface-fallback";
  const mainPolygonIndex = Number.isFinite(boardDerived?.mainPolygonIndex) ? boardDerived.mainPolygonIndex : 0;
  const resolvedWaterLevel = Number.isFinite(waterLevel) ? waterLevel : -2;
  const waterSlabHeight = Math.max(voxelSize * 3.2, 5.5);
  const waterTopY = resolvedWaterLevel + waterSlabHeight * 0.5;
  const landBaseY = waterTopY + voxelSize * 1.18;
  const landThickness = Math.max(voxelSize * 1.35, 1.8);

  for (let polygonIndex = 0; polygonIndex < polygons.length; polygonIndex++) {
    const polygon = polygons[polygonIndex];
    if (!Array.isArray(polygon) || polygon.length < 3) continue;
    const points = [];
    for (let i = 0; i < polygon.length; i++) {
      const point = polygon[i];
      if (!Array.isArray(point) || point.length < 2) continue;
      const lon = Number(point[0]);
      const lat = Number(point[1]);
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
      const world = proj.lonLatToWorld(lon, lat, voxelSize);
      points.push(new THREE.Vector2(world.x, world.z));
    }
    if (points.length < 3) continue;

    const isMain = polygonIndex === mainPolygonIndex;
    const shape = new THREE.Shape(points);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: landThickness,
      bevelEnabled: false,
      steps: 1,
      curveSegments: 2,
    });
    const positionAttr = geometry.getAttribute("position");
    if (positionAttr) {
      for (let i = 0; i < positionAttr.count; i++) {
        const x = positionAttr.getX(i);
        const zAsY = positionAttr.getY(i);
        const depth = positionAttr.getZ(i);
        const baseNoise = layeredNoise2D(x * 0.038, zAsY * 0.038, 509 + polygonIndex * 13);
        const detailNoise = layeredNoise2D(x * 0.091, zAsY * 0.091, 883 + polygonIndex * 17);
        const relief = (baseNoise * 0.72 + detailNoise * 0.28) * voxelSize * (isMain ? 1.42 : 1.18);
        positionAttr.setZ(i, depth + relief);
      }
      positionAttr.needsUpdate = true;
      geometry.computeVertexNormals();
    }
    const material = new THREE.MeshStandardMaterial({
      color: isMain ? 0x6f9a46 : 0x5d8440,
      roughness: 0.8,
      metalness: 0.06,
      emissive: isMain ? 0x141f0d : 0x111b0a,
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = isMain ? "terrain-surface:main" : `terrain-surface:island-${polygonIndex}`;
    mesh.rotation.x = -Math.PI * 0.5;
    mesh.position.y = landBaseY;
    group.add(mesh);
  }

  return group.children.length > 0 ? group : null;
}

function resolveLandColor(name) {
  if (name === "fine") return LAND_COLORS.fine;
  if (name === "coarse") return LAND_COLORS.coarse;
  return LAND_COLORS.coarse;
}

async function buildLandInstancedMesh({
  name,
  boardDerived,
  terrainBiasResolver,
  voxelSize,
  terrainConfig,
  onProgress,
  signal,
}) {
  const grid = selectBuildGrid(boardDerived, voxelSize);
  const cols = grid.cols;
  const rows = grid.rows;
  const max = grid.max;
  const proj = grid.proj;
  const isLand = boardDerived.polygonTester;

  const geometry = new THREE.BoxGeometry(voxelSize, voxelSize * 1.6, voxelSize);
  const material = createLandMaterial();
  material.color = new THREE.Color(resolveLandColor(name));

  const mesh = new THREE.InstancedMesh(geometry, material, max);
  mesh.name = name;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  mesh.frustumCulled = false;

  const dispose = () => {
    try {
      mesh.geometry?.dispose?.();
    } catch {}
    try {
      const m = mesh.material;
      if (Array.isArray(m)) m.forEach((x) => x?.dispose?.());
      else m?.dispose?.();
    } catch {}
  };

  const dummy = new THREE.Object3D();
  const lowColor = LAND_COLORS.coarse;
  const highColor = name === "fine" ? 0x7cf9cf : 0x66dec3;
  let count = 0;
  let processed = 0;
  const started = nowMs();

  try {
    for (let iy = 0; iy < rows; iy++) {
      let sliceStart = nowMs();
      for (let ix = 0; ix < cols; ix++) {
        if (signal?.aborted) throw new Error("aborted");

        const lon = grid.lonByCol[ix];
        const lat = grid.latByRow[iy];
        if (!isLand(lon, lat)) {
          processed++;
          continue;
        }

        const x = grid.xByCol[ix];
        const z = grid.zByRow[iy];
        const terrain = computeTerrainMetrics({
          lon,
          lat,
          terrainConfig,
          terrainBias: terrainBiasResolver?.(lon, lat) || 0,
          voxelSize,
        });
        dummy.position.set(x, terrain.y, z);
        dummy.scale.set(1, terrain.scaleY, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(count, dummy.matrix);
        mesh.setColorAt(count, mixHexColors(lowColor, highColor, terrain.colorMix));
        count++;
        processed++;

        if (nowMs() - sliceStart > MS_PER_SLICE_BUDGET) {
          mesh.count = count;
          mesh.instanceMatrix.needsUpdate = true;
          onProgress?.({
            phase: name,
            processed,
            total: max,
            visible: count,
            elapsedMs: Math.round(nowMs() - started),
          });
          await new Promise((r) => requestAnimationFrame(r));
          sliceStart = nowMs();
        }
      }

      if (nowMs() - sliceStart > MS_PER_SLICE_BUDGET) {
        mesh.count = count;
        mesh.instanceMatrix.needsUpdate = true;
        onProgress?.({
          phase: name,
          processed,
          total: max,
          visible: count,
          elapsedMs: Math.round(nowMs() - started),
        });
        await new Promise((r) => requestAnimationFrame(r));
      }
    }

    mesh.count = count;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    onProgress?.({
      phase: name,
      processed: max,
      total: max,
      visible: count,
      elapsedMs: Math.round(nowMs() - started),
      done: true,
    });
    return { mesh, cols, rows, proj };
  } catch (e) {
    dispose();
    throw e;
  }
}

function buildPoiMarkers(features, voxelSize) {
  const group = new THREE.Group();
  group.name = "poi";

  const geom = new THREE.SphereGeometry(voxelSize * 0.9, 16, 16);
  const mat = new THREE.MeshStandardMaterial({ color: 0xff4757, emissive: 0x220000, emissiveIntensity: 0.6 });

  for (const p of features || []) {
    const x = Number(p?.x);
    const z = Number(p?.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    const m = new THREE.Mesh(geom, mat);
    m.position.set(x, voxelSize * 2.0, z);
    group.add(m);
  }
  return group;
}

function computeBoundsFromBoard(board) {
  const b = board?.scene?.bounds;
  const minLon = Number(b?.minLon);
  const maxLon = Number(b?.maxLon);
  const minLat = Number(b?.minLat);
  const maxLat = Number(b?.maxLat);
  if (![minLon, maxLon, minLat, maxLat].every(Number.isFinite)) {
    throw new Error("invalid_bounds");
  }
  return { minLon, maxLon, minLat, maxLat };
}

function getGridFromBoard(board) {
  const g = board?.scene?.grid;
  const width = Number(g?.width);
  const height = Number(g?.height);
  const voxelSize = Number(g?.voxelSize);
  if (![width, height, voxelSize].every(Number.isFinite)) throw new Error("invalid_grid");
  return { width, height, voxelSize };
}

function makeAbortController() {
  try {
    return new AbortController();
  } catch {
    return null;
  }
}

async function main() {
  wireBoardSelectReload();

  setStatus("Loading…", "Fetching board data");

  const renderer = createRenderer();
  const camera = createCamera();
  const scene = createScene();
  setupLights(scene);

  // Render-on-demand scheduler: avoid a hot 60fps loop when the scene is idle.
  let renderScheduled = false;
  let forceContinuous = false;
  let lastInteractionAt = 0;
  let idleContinuousTimer = null;

  function clearIdleContinuousTimer() {
    if (idleContinuousTimer == null) return;
    try {
      clearTimeout(idleContinuousTimer);
    } catch {}
    idleContinuousTimer = null;
  }

  function scheduleIdleContinuousCheck() {
    clearIdleContinuousTimer();
    if (!forceContinuous) return;
    idleContinuousTimer = setTimeout(() => {
      idleContinuousTimer = null;
      if (!forceContinuous) return;
      const idleMs = nowMs() - lastInteractionAt;
      if (idleMs > 180) {
        forceContinuous = false;
        return;
      }
      scheduleIdleContinuousCheck();
    }, 120);
  }

  function requestRender(mode) {
    if (mode === "continuous") {
      forceContinuous = true;
      lastInteractionAt = nowMs();
      scheduleIdleContinuousCheck();
    }
    coalesceBySignature("render", String(forceContinuous), () => {
      if (renderScheduled) return;
      renderScheduled = true;
      requestAnimationFrame((ts) => {
        renderScheduled = false;
        // LOD visibility can change as distance crosses thresholds.
        updateLodVisibility();
        waterLayer?.userData?.update?.(ts);
        overlays?.update?.(ts);
        renderer.render(scene, camera);
        if (forceContinuous || overlays?.animated || waterLayer?.userData?.animated) requestRender();
      });
    });
  }

  const rig = createCameraRig(camera, renderer.domElement, {
    onChange: () => requestRender("continuous"),
  });

  let activeLod = "coarse";
  let coarse = null;
  let fine = null;
  let overlays = null;
  let poi = null;
  let waterLayer = null;

  /** @type {AbortController | null} */
  let activeAbort = null;
  let buildToken = 0;
  let runtimeSubscriptionsBound = false;
  let lastProgressSignature = "";
  let lastProgressFlushAt = 0;

  function abortActiveWork() {
    clearIdleContinuousTimer();
    try {
      activeAbort?.abort?.();
    } catch {}
    activeAbort = makeAbortController();
    return activeAbort ? activeAbort.signal : null;
  }

  function cleanupScene() {
    if (coarse?.group) {
      try {
        scene.remove(coarse.group);
      } catch {}
      disposeObject3D(coarse.group);
    }
    if (fine?.group) {
      try {
        scene.remove(fine.group);
      } catch {}
      disposeObject3D(fine.group);
    }
    if (poi) {
      try {
        scene.remove(poi);
      } catch {}
      disposeObject3D(poi);
    }
    if (waterLayer) {
      try {
        scene.remove(waterLayer);
      } catch {}
      disposeObject3D(waterLayer);
    }
    if (overlays?.group) {
      try {
        scene.remove(overlays.group);
      } catch {}
      disposeObject3D(overlays.group);
    }
    coarse = null;
    fine = null;
    overlays = null;
    poi = null;
    waterLayer = null;
    activeLod = "coarse";
  }

  function updateLodVisibility() {
    const d = rig.distance;
    const wantFine = activeLod === "fine" ? d < LOD_DISTANCE_FINE_OUT : d < LOD_DISTANCE_FINE_IN;
    const next = wantFine && fine ? "fine" : "coarse";
    if (next === activeLod) return;
    activeLod = next;
    if (coarse?.group) coarse.group.visible = activeLod === "coarse";
    if (fine?.group) fine.group.visible = activeLod === "fine";
    requestRender();
  }

  function onProgress(p) {
    const pct = p.total ? Math.round((p.processed / p.total) * 100) : 0;
    const signature = `${String(p.phase || "")}|${pct}|${Number(p.visible || 0)}|${Boolean(p.done)}`;
    const now = nowMs();
    if (!p.done && signature === lastProgressSignature && now - lastProgressFlushAt < 120) return;
    if (!p.done && now - lastProgressFlushAt < 66) return;
    lastProgressSignature = signature;
    lastProgressFlushAt = now;
    setStatus("Generating Voxels…", `${p.phase} • ${pct}% • visible=${p.visible ?? 0} • ${p.elapsedMs ?? 0}ms`);
    requestRender();
  }

  async function loadAndBuildBoard() {
    const token = ++buildToken;
    const file = getSelectedBoardFile();

    cleanupScene();
    const signal = abortActiveWork();

    setStatus("Loading…", `Fetching board data (${file})`);

    const [board, boardElements] = await Promise.all([
      loadBoardCached({ file, signal }),
      loadBoardCached({ file: "singabldr.elements.v2.json", signal }),
    ]);
    if (token !== buildToken) throw new Error("stale_build");

    const boardDerived = selectBoardDerived(board);
    const bounds = boardDerived.bounds;
    const grid = boardDerived.grid;
    const waterLevel = Number(board?.geography?.water?.level);
    let isLandFallbackActive = false;
    const terrainConfig = readTerrainConfig(board);
    const terrainBiasResolver = createTerrainBiasResolver({ boardDerived, boardElements, terrainConfig });
    waterLayer = buildWaterLayer({
      board,
      grid,
      voxelSize: grid.voxelSize,
    });
    if (waterLayer) {
      scene.add(waterLayer);
      waterLayer?.userData?.setFallbackLandMode?.(false);
    }

    setStatus("Generating Voxels…", "coarse (fast start)");
    const coarseVoxel = grid.voxelSize * COARSE_MULTIPLIER;

    const coarseBuild = await buildLandInstancedMesh({
      name: "coarse",
      boardDerived,
      terrainBiasResolver,
      voxelSize: coarseVoxel,
      terrainConfig,
      onProgress,
      signal,
    });
    if (token !== buildToken) throw new Error("stale_build");

    coarse = { voxelSize: coarseVoxel, proj: coarseBuild.proj, group: new THREE.Group() };
    coarse.group.add(coarseBuild.mesh);
    if ((coarseBuild?.mesh?.count || 0) <= 0) {
      const fallbackSurface = buildLandSurfaceFallback({
        boardDerived,
        proj: coarseBuild.proj,
        voxelSize: coarseVoxel,
        waterLevel,
      });
      if (fallbackSurface) {
        coarse.group.add(fallbackSurface);
        isLandFallbackActive = true;
        setStatus("Generating Voxels…", "coarse fallback terrain active");
      }
    }
    if (isLandFallbackActive) waterLayer?.userData?.setFallbackLandMode?.(true);
    scene.add(coarse.group);

    poi = buildPoiMarkers(selectPoiWorldPositions(boardDerived, coarseVoxel), coarseVoxel);
    scene.add(poi);

    overlays = buildBoardOverlays({
      boardElements,
      boardDerived,
      voxelSize: coarseVoxel,
      proj: coarseBuild.proj,
    });
    scene.add(overlays.group);

    const midLon = (bounds.minLon + bounds.maxLon) / 2;
    const midLat = (bounds.minLat + bounds.maxLat) / 2;
    const mid = coarseBuild.proj.lonLatToWorld(midLon, midLat, coarseVoxel);
    const overlayFocus = computeCompositionFromWorldPoints(
      overlays?.focusPoints?.length ? overlays.focusPoints : overlays?.worldPoints,
      { x: mid.x, z: mid.z },
      Math.max(420, Math.min(980, Math.max(grid.width, grid.height) * 1.15)),
    );
    const composedTargetX = mid.x * 0.32 + overlayFocus.targetX * 0.68;
    const composedTargetZ = mid.z * 0.32 + overlayFocus.targetZ * 0.68;
    const fittedDistance = Math.max(420, Math.min(980, overlayFocus.distance));
    rig.setAngles(-Math.PI / 4.4, 0.98);
    rig.setTarget(composedTargetX, composedTargetZ);
    rig.setDistance(fittedDistance);
    requestRender();
    if (overlays?.animated) requestRender("continuous");

    setStatus("Generating Voxels…", "fine (building in background)");
    const fineVoxel = grid.voxelSize;

    coalesceBySignature(`${SCHEDULER_KEYS.FINE_BUILD_PREFIX}:${file}`, String(fineVoxel), async () => {
      try {
        const fineBuild = await buildLandInstancedMesh({
          name: "fine",
          boardDerived,
          terrainBiasResolver,
          voxelSize: fineVoxel,
          terrainConfig,
          onProgress,
          signal,
        });
        if (token !== buildToken) return;
        fine = { voxelSize: fineVoxel, proj: fineBuild.proj, group: new THREE.Group() };
        fine.group.add(fineBuild.mesh);
        if ((fineBuild?.mesh?.count || 0) <= 0) {
          const fallbackSurface = buildLandSurfaceFallback({
            boardDerived,
            proj: fineBuild.proj,
            voxelSize: fineVoxel,
            waterLevel,
          });
          if (fallbackSurface) {
            fine.group.add(fallbackSurface);
            isLandFallbackActive = true;
          }
        }
        if (isLandFallbackActive) waterLayer?.userData?.setFallbackLandMode?.(true);
        fine.group.visible = false;
        scene.add(fine.group);
        const baseSubtitle = board?.subtitle || "Geospatial Voxel World";
        setStatus(
          board?.name || "Singabldr",
          isLandFallbackActive ? `${baseSubtitle} • terrain fallback active` : baseSubtitle,
        );
        requestRender();
      } catch (e) {
        if (token !== buildToken) return;
        setStatus("Singabldr", "Fine LOD build failed; using coarse.");
        requestRender();
        // eslint-disable-next-line no-console
        console.warn("fine build failed", e);
      }
    });
  }

  function requestBoardRebuild() {
    const boardFile = getSelectedBoardFile();
    coalesceBySignature(SCHEDULER_KEYS.BOARD_REBUILD, boardFile, () => {
      void loadAndBuildBoard().catch((e) => {
        setStatus("Error", e instanceof Error ? e.message : "failed_to_rebuild");
      });
    });
  }

  try {
    await loadAndBuildBoard();
  } catch (e) {
    setStatus("Error", e instanceof Error ? e.message : "failed_to_init");
    // eslint-disable-next-line no-console
    console.error(e);
    abortActiveWork();
  }

  safe(() => {
    if (runtimeSubscriptionsBound) return;
    runtimeSubscriptionsBound = true;
    window.__SINGABLDR_REQUEST_BOARD_REBUILD = requestBoardRebuild;
  });

  // Initial render.
  requestRender();

  window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    requestRender();
  });
}

main();
