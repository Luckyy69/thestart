// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// LEAD PLACEHOLDER: ParkFx / BoneFx are EMPTY: build them from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash) as the upside FINAL
// lightfx_place.ts + lightfx_udkit.ts (src/videos/upside: READ-ONLY reference: its golden-hour park sun halo + haze + motes are the model for
// the park; its lens-window feathered glow is the model for THE SUN WINDOW; its gas chandelier flare + soft pool is the model for THE SITE
// FLOODLIGHT's clunk-on + the pool on the board).
// Contracts read: story aliveAt (the brick's glow), dayAt (night / sunA / moonA), floodAt (on / counter / buzz), BRICK_C / SUNWIN_C / SUNWIN_R
// / WORK_LAMPS / FLOOD_C / FLOOD_HEAD_Y / PLAN_C / YEARS_C / XRAY_C (positions), cast headAt (guards: never a glow over a face).
// Guards: never over a face, a label, the "?" puff, the hook-text band 0-75; no dark disc round any head; loop-safe idles in the park
// (cyc()); every colour holds >= 4 frames (the window's day / night swoops 296-314 included).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** THE PARK (1, 4): the sun halo + warm haze + motes + rims + the living brick's glow (aliveAt) */
export class ParkFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
/** THE BONE SITE (2) + THE PLAN CORNER (3): the sun window's day / night glow (dayAt, K.window), the work lamps (K.practicals), motes +
 *  brick dust; THE SITE FLOODLIGHT's bloom + pool (floodAt, K.flood / K.night), the counter's backlight, the poster's blue glow */
export class BoneFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
