// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic.
// LEAD PLACEHOLDER: ParkFx / EyeFx / StudyFx are EMPTY: build them from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash) as the stomach
// FINAL lightfx_place.ts (src/videos/stomach: READ-ONLY reference: its golden-hour picnic sun halo + haze + motes are the model for the park;
// its ceiling lamp's feathered bloom + soft pool + amber turn are the model for THE GAS CHANDELIER's flare) and the rightear / blink FINAL
// lightfx_place.ts (club pools, the projector bloom: the model for the lens window's glow + the soft motes toward the screen).
// Contracts read: story lampAt (the flare + flutter), screenAt (on / glow), buttonAt (glow), LENSWIN_C / LENSWIN_R / SCREEN_C / FLIP_BTN_C /
// CHANDELIER_C / WINDOW_C (positions), cast headAt (guards: never a glow over a face).
// Guards: never over a face, a label, the "?" puff, the hook-text band 0-74; no dark disc round any head; loop-safe idles in the park
// (cyc()); world-fixed (THE ROLL turns them with the room: nothing to counter-rotate).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** THE PARK (1, 4): the sun halo + warm haze + motes + rims */
export class ParkFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
/** THE EYE CINEMA (2): the lens window's warm bloom + the soft feathered glow + motes toward the screen, the screen's reflected glow
 *  (screenAt), the sconces, the FLIP button's glow (buttonAt) */
export class EyeFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
/** THE STUDY (3): THE GAS CHANDELIER's glow (pilot -> the flare ON 249 -> steady + flutter: lampAt, K.lamp / K.dusk), the rug's warm pool,
 *  the window's dusk glow, warm motes */
export class StudyFx extends Base {
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
}
