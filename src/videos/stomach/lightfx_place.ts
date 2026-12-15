// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// LEAD PLACEHOLDER: ParkFx / StomachFx are EMPTY: build them from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash) as the rightear FINAL
// lightfx_place.ts (src/videos/rightear: READ-ONLY reference: its golden-hour sun halo + haze + motes are the model for the picnic; its club
// pools + soft round spots are the model for the lamp's feathered pool; its "YES" neon bloom is the model for the lamp bloom + the amber turn)
// and the blink FINAL lightfx_place.ts (the projector bloom). The acid's lime up-glow = a soft additive WallWash / Pool rising off the surface
// (never a beam).
// Contracts read: story acidAt / gaugeAt / bigPlateAt / warnAt (strengths), LAMP_C / POOL_C / ACID_Y / TILE_* / GAUGE_C / ACID_PLATE_C /
// BIG_PLATE_C / WARN_C / MON_C (positions), cast headAt (guards: never a glow over a face).
// Guards: never over a face, a label, the thought bubble, the hook-text band 0-70; no dark disc round any head; loop-safe idles at the picnic
// (cyc()).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** THE PICNIC (1, 5): the sun halo + warm haze + motes + rims */
export class ParkFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
/** THE STOMACH (2-4): THE LAMP's bloom + feathered pool (white -> AMBER on the turn: warnAt.lamp, K.amber), the acid's lime up-glow (acidAt),
 *  the plate / gauge / monitor glows, a light pink haze */
export class StomachFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
