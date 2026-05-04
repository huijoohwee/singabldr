import * as THREE from "three";

const DEFAULT_WATER = Object.freeze({
  coastBlendOpacity: 0.3,
  color: 0x7fc8d4,
  enabled: true,
  harborEdgeLift: 0.2,
  level: -2,
  opacity: 1,
  waveSpeed: 0.5,
});

function toNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toColor(value, fallback) {
  const raw = String(value || "").trim();
  if (!raw) return fallback;
  const normalized = raw.startsWith("#") ? raw : `#${raw}`;
  try {
    return new THREE.Color(normalized).getHex();
  } catch {
    return fallback;
  }
}

function readWaterConfig(board) {
  const water = board?.geography?.water || {};
  const enabled = water.enabled !== false;
  return {
    coastBlendOpacity: Math.max(0.08, Math.min(0.58, toNumber(water.coastBlendOpacity, DEFAULT_WATER.coastBlendOpacity))),
    enabled,
    harborEdgeLift: Math.max(0, Math.min(0.6, toNumber(water.harborEdgeLift, DEFAULT_WATER.harborEdgeLift))),
    color: toColor(water.color, DEFAULT_WATER.color),
    level: toNumber(water.level, DEFAULT_WATER.level),
    opacity: Math.max(0.15, Math.min(1, toNumber(water.opacity, DEFAULT_WATER.opacity))),
    waveSpeed: Math.max(0, Math.min(2.5, toNumber(water.waveSpeed, DEFAULT_WATER.waveSpeed))),
  };
}

export function buildWaterLayer({ board, grid, voxelSize }) {
  const water = readWaterConfig(board);
  if (!water.enabled) return null;

  const width = Math.max(grid.width * 1.8, 180);
  const depth = Math.max(grid.height * 1.8, 180);
  const slabHeight = Math.max(voxelSize * 3.2, 5.5);
  const group = new THREE.Group();
  group.name = "water-layer";

  const slabMaterial = new THREE.MeshStandardMaterial({
    color: water.color,
    transparent: water.opacity < 0.999,
    opacity: Math.max(0.42, water.opacity * 0.72),
    roughness: 0.22,
    metalness: 0.1,
    emissive: new THREE.Color(water.color).multiplyScalar(0.18),
    emissiveIntensity: 1,
  });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(width, slabHeight, depth), slabMaterial);
  slab.name = "water:slab";
  slab.position.y = water.level - slabHeight * 0.5;
  group.add(slab);

  const shimmerMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(water.color).offsetHSL(0, 0, 0.08),
    transparent: true,
    opacity: Math.max(0.18, water.opacity * 0.28),
    roughness: 0.08,
    metalness: 0.18,
    emissive: new THREE.Color(water.color).multiplyScalar(0.28),
    emissiveIntensity: 1,
    side: THREE.DoubleSide,
  });
  const shimmer = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.96, depth * 0.96), shimmerMaterial);
  shimmer.name = "water:shimmer";
  shimmer.rotation.x = -Math.PI * 0.5;
  const shimmerBaseY = water.level + voxelSize * 0.12;
  shimmer.position.y = shimmerBaseY;
  group.add(shimmer);

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(water.color).offsetHSL(0, 0, -0.04),
    transparent: true,
    opacity: 0.7,
    roughness: 0.34,
    metalness: 0.1,
    emissive: new THREE.Color(water.color).multiplyScalar(0.14),
    emissiveIntensity: 1,
  });
  const rim = new THREE.Mesh(new THREE.BoxGeometry(width * 0.985, voxelSize * 0.9, depth * 0.985), rimMaterial);
  rim.name = "water:rim";
  rim.position.y = water.level + voxelSize * 0.22;
  group.add(rim);

  const coastBlendMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(water.color).offsetHSL(0, -0.04, 0.12),
    transparent: true,
    opacity: water.coastBlendOpacity,
    roughness: 0.16,
    metalness: 0.12,
    emissive: new THREE.Color(water.color).multiplyScalar(0.24),
    emissiveIntensity: 1,
    side: THREE.DoubleSide,
  });
  const coastBlend = new THREE.Mesh(new THREE.RingGeometry(width * 0.34, width * 0.5, 96), coastBlendMaterial);
  coastBlend.name = "water:coast-blend";
  coastBlend.rotation.x = -Math.PI * 0.5;
  const coastBlendBaseY = water.level + voxelSize * (0.08 + water.harborEdgeLift);
  coastBlend.position.y = coastBlendBaseY;
  coastBlend.scale.z = depth / width;
  group.add(coastBlend);

  const shimmerBaseOpacity = shimmerMaterial.opacity;
  const coastBlendBaseOpacity = coastBlendMaterial.opacity;
  const slabBaseOpacity = slabMaterial.opacity;
  const rimBaseOpacity = rimMaterial.opacity;
  const waveSpeed = water.waveSpeed;
  const waveAmplitudeY = voxelSize * 0.04;
  const waveAmplitudeOpacity = 0.06;
  let fallbackLandMode = false;

  function applyWaterMode() {
    if (fallbackLandMode) {
      slabMaterial.opacity = Math.max(0.08, slabBaseOpacity * 0.28);
      rimMaterial.opacity = Math.max(0.08, rimBaseOpacity * 0.24);
      shimmer.visible = false;
      coastBlend.visible = false;
      slabMaterial.emissiveIntensity = 0.28;
      rimMaterial.emissiveIntensity = 0.2;
      return;
    }
    slabMaterial.opacity = slabBaseOpacity;
    rimMaterial.opacity = rimBaseOpacity;
    shimmer.visible = true;
    coastBlend.visible = true;
    slabMaterial.emissiveIntensity = 1;
    rimMaterial.emissiveIntensity = 1;
  }

  applyWaterMode();
  group.userData.animated = waveSpeed > 0.01;
  group.userData.setFallbackLandMode = (enabled) => {
    fallbackLandMode = Boolean(enabled);
    applyWaterMode();
  };
  group.userData.update = (timeMs) => {
    if (fallbackLandMode) return;
    const time = Number(timeMs || 0) * 0.001;
    const phase = time * waveSpeed * 2.4;
    shimmer.position.y = shimmerBaseY + Math.sin(phase) * waveAmplitudeY;
    coastBlend.position.y = coastBlendBaseY + Math.cos(phase * 0.7) * waveAmplitudeY * 0.55;
    shimmerMaterial.opacity = Math.max(0.12, Math.min(0.72, shimmerBaseOpacity + Math.sin(phase * 1.1) * waveAmplitudeOpacity));
    coastBlendMaterial.opacity = Math.max(0.08, Math.min(0.64, coastBlendBaseOpacity + Math.cos(phase * 0.85) * waveAmplitudeOpacity * 0.6));
  };

  return group;
}
