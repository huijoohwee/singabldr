# Singabldr: Singapore Geospatial Monopoly (details)

## Overview
Singabldr is an interactive, browser-based 3D Monopoly-style board game built using Three.js. It features a procedurally generated voxel world modeled after the geospatial boundaries of Singapore, infused with a vibrant, bouncy voxel-town aesthetic.

---

## 1. User Flow (UX / Interaction)

The User Flow describes the journey a player takes from launching the game to completing a turn.

### Phase 1: Initialization & Onboarding
1. Launch: The user opens `monopoly.html` in a web browser.
2. Loading Screen: A "Generating Voxels..." screen is displayed while the game fetches the GeoJSON map data and calculates the 3D grid.
3. Observation: The loading screen fades, revealing the fully rendered 3D voxel map of Singapore. The user can immediately use their mouse to orbit, pan, and zoom around the island.
4. Hover Interaction: As the user moves their mouse over properties, the buildings "bounce" upward to indicate they are interactive.

### Phase 2: Gameplay Loop (Taking a Turn)
1. Identify Turn: The user checks the HUD (Heads Up Display) in the top-left corner. The current active player is highlighted in yellow.
2. Roll Dice: The user clicks the large, color-coded "Roll Dice 🎲" button in the bottom-right corner.
3. Animation: The dice result is displayed, the UI is temporarily locked, and the player's 3D token sequentially "hops" along the board spaces corresponding to the dice roll.
4. Property Landing: Once the token lands, the game checks the state of the property.
5. Action Decision (The UI Overlay):
   - If Unowned: The Property Details card slides in from the bottom left. The user can click Buy (deducts cash) or Pass.
   - If Owned by Current Player: The user clicks End Turn.
   - If Owned by Another Player: Rent is automatically deducted from the current player and transferred to the owner; the user clicks End Turn.
6. Turn Transition: The UI overlay hides, the "Roll Dice" button changes color to match the next player, and the loop repeats.

---

## 2. Work Flow (Application Logic & State Management)

The Work Flow outlines how the application manages the game's rules, turn sequence, and logical state under the hood.

1. Setup & Configuration
   - Initialize Three.js scene, camera, and lights.
   - Define global constants: Singapore GPS bounding box (`minLon`, `maxLon`, `minLat`, `maxLat`), grid size, and polygon geofencing boundaries.
   - Initialize state arrays: `players` (cash, board position), `boardSpaces` (property data, owner ID), and `customAnimations`.

2. Data Ingestion
   - Fetch `monopoly.json`.
   - Parse GeoJSON points and normalize their GPS coordinates to fit the 3D Cartesian grid.

3. Procedural Generation
   - Execute Point-in-Polygon checks against the Singapore outline to spawn voxel ground only within land boundaries.
   - Spawn properties, buildings, roads, trees, and dynamic entities (cars, pedestrians, aircraft, helicopter).

4. Turn Execution Logic
   - `diceBtn.addEventListener`: Triggers RNG for 2d6 and locks `isMoving` state.
   - `moveNext()`: Uses Tween.js to animate token hops between board spaces.
   - `handleLanded(space)`: Reads space state, updates DOM, and applies cash math.
   - `endTurn()`: Advances current player, unlocks dice button, and updates HUD.

5. Render Loop (`animate()`)
   - `requestAnimationFrame` updates animations and renders the scene.

---

## 3. Data Flow (Data Architecture & Transformation)

### 1) The Source: `monopoly.json`
The single source of truth for board layout; a GeoJSON `FeatureCollection`.

```json
{
  "type": "Feature",
  "geometry": { "type": "Point", "coordinates": [103.9893, 1.3601] },
  "properties": {
    "id": "changi",
    "name": "Changi Airport",
    "price": 500,
    "group": "Airport",
    "type": "landmark",
    "index": 99
  }
}
```

### 2) Transformation: GPS to 3D Cartesian
- `nx = (coords[0] - minLon) / lonRange`
- `nz = (coords[1] - minLat) / latRange`
- `x = (nx * gridWidth) - (gridWidth / 2)`
- `z = -((nz * gridHeight) - (gridHeight / 2))`

### 3) Instantiation: Data to Mesh
- `props.group` sets roof color.
- `props.price` sets building height.
- `props.id` routes to custom 3D generators.

### 4) State Binding: Mesh to Logical Board
```js
boardSpaces.push({
  mesh: hitMesh,
  props: props,
  owner: undefined,
  position: Vector3(x, y, z),
});
```

### 5) UI Synchronization: Logic to DOM
Update JS state first, then push updates into DOM (e.g., `updateHUD()`), so UI reflects underlying state.
