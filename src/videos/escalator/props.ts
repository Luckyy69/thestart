// OWNER: agent b (props). The metro escalator + the three ride belts (props_belt: ONE motion function), the suitcase, the clock, the sled, the wall sign. Everything is posed by the ONE table (story).
import * as THREE from "three";
import { Escal, EscCol } from "./props_belt";
import { Suitcase } from "./props_case";
import { Clock } from "./props_clock";
import { Sled } from "./props_sled";
import { WallSign } from "./props_sign";
import { METRO, RIDE, ESC_DEG, ESC_W, STEPS, BELTS, at, beltOff, rideLevel, shotAt, ES_PAL as P } from "./story";
const METRO_C: EscCol = { step: P.step, top: P.stepTop, dk: P.stepDk, nose: P.nose, side: P.side, sideHi: P.sideHi, cap: P.cap };
const RC: EscCol[] = [{ step: "#e8407a", top: "#ff7aa8", dk: "#9c2560", nose: "#ffe08a", side: "#7a3cc8", sideHi: "#a46cf0", cap: "#ffc83c" }, { step: "#ff8a2e", top: "#ffb45a", dk: "#b8481c", nose: "#fff3d4", side: "#1f7fd8", sideHi: "#5ab4ff", cap: "#ffe08a" }, { step: "#17a88c", top: "#5adcb0", dk: "#0c6a6a", nose: "#ffd23a", side: "#e2553a", sideHi: "#ff8a5c", cap: "#fff3d4" }];
export class Props {
  root = new THREE.Group(); private esc = new Escal(this.root, { o: METRO, deg: ESC_DEG, n: STEPS, w: ESC_W, col: METRO_C, nearWall: true });
  private ride = BELTS.map((b, i) => new Escal(this.root, { o: at(RIDE, b.x, b.y, 0), deg: 90, n: b.n, w: 1.9, col: RC[i], nearWall: false }));
  private box = new Suitcase(this.root); private clock = new Clock(this.root); private sled = new Sled(this.root); private sign = new WallSign(this.root);
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const pl = shotAt(f).place, metro = pl === "metro"; this.esc.set(metro, beltOff(f)); this.ride.forEach((e, i) => e.set(pl === "ride", ((rideLevel(i, f) % 1) + 1) % 1));
    this.box.update(metro, f); this.clock.update(metro, f); this.sled.update(pl === "test", f); this.sign.update(pl === "test", f);
  }
}
