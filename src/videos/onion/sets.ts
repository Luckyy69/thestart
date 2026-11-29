// OWNER: sets agent. "Tiny Bomb": the golden-hour KITCHEN (shots 1, 3, 6; at NIGHT in shot 6 until the lights snap back;
// sets_kitchen.ts) and the moonlit vegetable GARDEN (shot 5; sets_garden.ts). Layout: story.ts header. KITCHEN =
// (0,0,0), FIELD = (3000,0,0). The contract positions live in sets_layout.ts (no import cycle) and are re-exported here:
// cast.ts, props.ts, fx.ts, lightfx.ts and the cameras import them from "./sets".
// Each place lights itself with its OWN shader rig (sets_kit.ts imat, technique ear/sets_cabin.ts): the frozen world sun
// of the shot (looks.ts sunAz / sunEl, the same formula as world.shotSun) reaches the kitchen only through the window
// aperture (analytic: frame, cross mullion, the basil + garlic silhouettes) and reads the world shadow map inside that
// patch; the garden is outdoors (the moon reaches everything, world shadow map). Rigs per look, blended through
// LOOK_RAMPS exactly like world.lookAt. Textures: sets_tex.ts. Cut-out planes (scarecrow, hills) live on NOINK.
import * as THREE from "three";
import { SHOTS, KITCHEN, FIELD, V3 } from "./story";
import { Kitchen } from "./sets_kitchen";
import { Garden } from "./sets_garden";
export { KITCH, COUNTER, type Win, WINDOWS, LAMP_AT, BASKET_AT, BED, BULBS, PUDDLE_AT, PUDDLE_R, MOON_AT, MOON_R } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
const DEBUG_CAM = false as boolean; // sets-only framing check (OFF for the real render)
/** per shot: [px, py, pz, lx, ly, lz, fov] (local to the shot's place) */
const DEBUG_VIEW: Record<number, number[]> = { 1: [0.2, 1.4, 2.4, -0.3, 1.3, -1.5, 62], 5: [0.3, 1.1, 3.4, 0.0, 0.8, -3, 62], 6: [0.04, 0.98, 0.25, 0.0, 1.55, -0.6, 58] };
export class Sets {
  root = new THREE.Group();
  private kitchen = new Kitchen();
  private garden = new Garden();
  constructor() { this.root.add(this.kitchen.root, this.garden.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    if (DEBUG_CAM && DEBUG_VIEW[id]) {
      const o: V3 = place === "field" ? FIELD : KITCHEN, d = DEBUG_VIEW[id];
      cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.kitchen.root.visible = place === "kitchen";
    this.garden.root.visible = place === "field";
    if (this.kitchen.root.visible) this.kitchen.update(id, t, f);
    if (this.garden.root.visible) this.garden.update(id, t, f);
  }
}
