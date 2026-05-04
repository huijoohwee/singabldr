/* Singabldr terrain preset settings bridge.
 * - Persists user-selected terrain preset mode.
 * - Exposes runtime mode for renderer.
 * - Triggers in-place board rebuild when available.
 */
(function singabldrBootMapTerrainPreset() {
  "use strict";

  var LS_KEY_TERRAIN_PRESET = "singabldr.map.terrain_preset";
  var TERRAIN_PRESET_VALUES = {
    balanced: true,
    cinematic: true,
    arcade: true,
  };

  function safe(fn, fallback) {
    try {
      var value = fn();
      return value === undefined ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function normalizeMode(value) {
    var mode = String(value || "").trim().toLowerCase();
    if (TERRAIN_PRESET_VALUES[mode]) return mode;
    return "balanced";
  }

  function getStoredMode() {
    var persisted = safe(function () {
      return localStorage.getItem(LS_KEY_TERRAIN_PRESET);
    }, "");
    return normalizeMode(persisted);
  }

  function setStoredMode(mode) {
    var normalized = normalizeMode(mode);
    safe(function () {
      localStorage.setItem(LS_KEY_TERRAIN_PRESET, normalized);
    });
    return normalized;
  }

  function applyRuntimeMode(mode) {
    var normalized = normalizeMode(mode);
    safe(function () {
      window.__SINGABLDR_TERRAIN_PRESET_MODE = normalized;
    });
    safe(function () {
      document.body.dataset.singabldrTerrainPreset = normalized;
    });
    return normalized;
  }

  function requestRebuild() {
    var rebuilt = safe(function () {
      if (typeof window.__SINGABLDR_REQUEST_BOARD_REBUILD === "function") {
        window.__SINGABLDR_REQUEST_BOARD_REBUILD();
        return true;
      }
      return false;
    }, false);
    if (rebuilt) return;
    safe(function () {
      window.location.reload();
    });
  }

  function updateHelp(mode) {
    var helpEl = safe(function () {
      return document.getElementById("terrain-preset-help");
    }, null);
    if (!helpEl) return;
    var message = "Balanced keeps smooth readability; Cinematic boosts natural relief; Arcade sharpens district contrast.";
    if (mode === "cinematic") message = "Cinematic mode active: softer transitions and richer nature elevation.";
    else if (mode === "arcade") message = "Arcade mode active: chunkier steps and stronger district edge contrast.";
    else if (mode === "balanced") message = "Balanced mode active: default readability with moderate terrain variation.";
    helpEl.textContent = message;
  }

  function wire() {
    var select = safe(function () {
      return document.getElementById("terrain-preset-select");
    }, null);
    var initialMode = applyRuntimeMode(getStoredMode());
    updateHelp(initialMode);
    if (!select) return;
    select.value = initialMode;

    select.addEventListener("change", function () {
      var nextMode = setStoredMode(select.value);
      applyRuntimeMode(nextMode);
      updateHelp(nextMode);
      requestRebuild();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire, { once: true });
  } else {
    wire();
  }
})();
