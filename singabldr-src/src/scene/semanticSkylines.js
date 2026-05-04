import { buildSemanticSignature } from "../utils/semanticSignature.js";

const CLUSTER_TAG_WEIGHTS = Object.freeze({
  finance: Object.freeze(["finance", "cbd", "gateway", "transport", "convention"]),
  waterfront: Object.freeze(["marina_bay", "bay", "waterfront", "river", "harborfront", "harbourfront"]),
  nightlife: Object.freeze(["nightlife", "dining", "shopping", "city"]),
  heritage: Object.freeze(["culture_heritage", "heritage", "history", "street_culture"]),
  nature: Object.freeze(["nature", "park", "wildlife", "city_in_nature", "island"]),
});

const CLUSTER_SKYLINE_PROFILES = Object.freeze({
  finance: Object.freeze({
    densityMultiplier: 1.18,
    heightScale: 1.24,
    widthScale: 0.94,
    depthScale: 0.92,
    radiusScale: 1.02,
    minDistanceScale: 1.06,
    rotationRange: Math.PI * 0.42,
    styleOverride: "glass",
  }),
  waterfront: Object.freeze({
    densityMultiplier: 1.12,
    heightScale: 1.08,
    widthScale: 1.08,
    depthScale: 0.92,
    radiusScale: 1.18,
    minDistanceScale: 0.96,
    rotationRange: Math.PI * 0.32,
    styleOverride: "glass",
  }),
  nightlife: Object.freeze({
    densityMultiplier: 1.2,
    heightScale: 1.04,
    widthScale: 0.96,
    depthScale: 0.96,
    radiusScale: 0.94,
    minDistanceScale: 0.9,
    rotationRange: Math.PI * 0.5,
  }),
  heritage: Object.freeze({
    densityMultiplier: 0.88,
    heightScale: 0.76,
    widthScale: 1.14,
    depthScale: 1.06,
    radiusScale: 0.9,
    minDistanceScale: 0.86,
    rotationRange: Math.PI * 0.22,
    styleOverride: "heritage",
  }),
  nature: Object.freeze({
    densityMultiplier: 0.8,
    heightScale: 0.66,
    widthScale: 1.22,
    depthScale: 1.14,
    radiusScale: 1.24,
    minDistanceScale: 0.84,
    rotationRange: Math.PI * 0.2,
    styleOverride: "heritage",
  }),
  mixed: Object.freeze({
    densityMultiplier: 1,
    heightScale: 1,
    widthScale: 1,
    depthScale: 1,
    radiusScale: 1,
    minDistanceScale: 1,
    rotationRange: Math.PI * 0.36,
  }),
});

function normalizeTags(pointOfInterest) {
  if (!Array.isArray(pointOfInterest?.tags)) return [];
  const out = [];
  for (let i = 0; i < pointOfInterest.tags.length; i++) {
    const tag = String(pointOfInterest.tags[i] || "").trim().toLowerCase();
    if (tag) out.push(tag);
  }
  out.sort();
  return out;
}

export function resolveSemanticSkyline(pointOfInterest) {
  const tags = normalizeTags(pointOfInterest);
  const scores = new Map();
  for (const [cluster, weightedTags] of Object.entries(CLUSTER_TAG_WEIGHTS)) {
    let score = 0;
    for (let i = 0; i < tags.length; i++) {
      if (weightedTags.includes(tags[i])) score += 1;
    }
    if (score > 0) scores.set(cluster, score);
  }
  let cluster = "mixed";
  let bestScore = -1;
  for (const [name, score] of scores.entries()) {
    if (score > bestScore) {
      bestScore = score;
      cluster = name;
    }
  }
  return {
    cluster,
    profile: CLUSTER_SKYLINE_PROFILES[cluster] || CLUSTER_SKYLINE_PROFILES.mixed,
  };
}

export function buildSemanticDistrictSignature(pointOfInterest, id) {
  const point = pointOfInterest?.geo?.coordinates || pointOfInterest?.geoOverlay?.coordinates;
  const tags = normalizeTags(pointOfInterest);
  return buildSemanticSignature([
    id,
    pointOfInterest?.kind,
    pointOfInterest?.model,
    pointOfInterest?.visual?.preset,
    pointOfInterest?.visual?.material,
    Number(pointOfInterest?.visual?.nudgeXVoxels || 0),
    Number(pointOfInterest?.visual?.nudgeZVoxels || 0),
    Number(point?.[0]),
    Number(point?.[1]),
    tags,
    pointOfInterest?.focus === true,
  ]);
}
