function normalizeTextToken(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizeNumericToken(value, scale = 1) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "0";
  return String(Math.round(parsed * scale));
}

function normalizeArrayTokens(values) {
  if (!Array.isArray(values) || values.length === 0) return "";
  const tokens = [];
  for (let i = 0; i < values.length; i++) {
    const normalized = normalizeTextToken(values[i]);
    if (normalized) tokens.push(normalized);
  }
  tokens.sort();
  return tokens.join(",");
}

export function buildSemanticSignature(parts) {
  if (!Array.isArray(parts) || parts.length === 0) return "";
  const tokens = [];
  for (let i = 0; i < parts.length; i++) {
    const value = parts[i];
    if (Array.isArray(value)) {
      tokens.push(`[${normalizeArrayTokens(value)}]`);
      continue;
    }
    if (typeof value === "number") {
      tokens.push(normalizeNumericToken(value, 1000));
      continue;
    }
    if (typeof value === "boolean") {
      tokens.push(value ? "1" : "0");
      continue;
    }
    tokens.push(normalizeTextToken(value));
  }
  return tokens.join("|");
}

export function buildWorldPointSignature(points, precision = 10) {
  if (!Array.isArray(points) || points.length === 0) return "";
  const tokens = [];
  const scale = Math.max(1, Number(precision) || 1);
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const x = Number(point?.x);
    const z = Number(point?.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    tokens.push(`${normalizeNumericToken(x, scale)}:${normalizeNumericToken(z, scale)}`);
  }
  tokens.sort();
  return tokens.join("|");
}
