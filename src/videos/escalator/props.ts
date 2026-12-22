// OWNER: agent b (props). The metro escalator + the three ride belts (props_belt: ONE motion function), the suitcase, the clock, the sled, the wall sign. Everything is posed by the ONE table (story).
import * as THREE from "three";
import { Escal, EscCol } from "./props_belt";
import { Suitcase } from "./props_case";
import { Clock } from "./props_clock";
import { Sled } from "./props_sled";
import { WallSign } from "./props_sign";
import { METRO, RIDE, ESC_DEG, ESC_W, STEPS, BELTS, BEAT, at, smooth, jolt, cloudAt, beltOff, rideLevel, shotAt, ES_PAL as P } from "./story";
const M0 = { nose: P.nose, brass: P.brass, belt: "#3a2148", beltHi: "#8a62a8" };
const METRO_C: EscCol = { ...M0, key: "m", tread: "#b9d3d8", rib: "#84a9b6", grooveT: "#557a8c", groove: "#35566c", riser: "#5c8ea0", riserLo: "#2c5268", side: "#0f8f92", sideHi: "#4fd6c4", sideLo: "#0b5c6c" };
/** the ride: the same escalator in three colours */
const RC: EscCol[] = [
  { ...M0, key: "r0", tread: "#ffd6e2", rib: "#eaa0bc", grooveT: "#b8608a", groove: "#8c2f5e", riser: "#e0668e", riserLo: "#8a2c5c", side: "#7a3cc8", sideHi: "#c49aff", sideLo: "#4c2392", belt: "#33205c", beltHi: "#8468c8" },
  { ...M0, key: "r1", tread: "#cdf2f4", rib: "#8accd8", grooveT: "#4a9cb4", groove: "#1c5c84", riser: "#3a9cc4", riserLo: "#1c5480", side: "#ff7a3c", sideHi: "#ffc08a", sideLo: "#c43c3c", belt: "#1c2c60", beltHi: "#6a88d0" },
  { ...M0, key: "r2", tread: "#e2d8ff", rib: "#b4a2ee", grooveT: "#7c68c4", groove: "#46348c", riser: "#8a6ce0", riserLo: "#44308a", side: "#17a890", sideHi: "#86f0cc", sideLo: "#0c6670", belt: "#4a1c44", beltHi: "#b060a0" },
];
/** THE WAKING (773): a lens lights up from the landing down to the foot, all doze off again as it stops (797 .. 804); one tiny jolt */
const wakeK = (f: number, i: number) => (f < BEAT.wake ? 0 : smooth((f - BEAT.wake - (f < 780 ? (3 - i) * 0.5 : 0)) / 2) * (1 - smooth((f - 796) / 8)));
export class Props {
  root = new THREE.Group(); private esc = new Escal(this.root, { o: METRO, deg: ESC_DEG, n: STEPS, w: ESC_W, col: METRO_C, nearWall: true, foot: 0.86, head: 0.4 });
  private ride = BELTS.map((b, i) => new Escal(this.root, { o: at(RIDE, b.x, b.y, 0), deg: 90, n: b.n, w: 1.9, col: RC[i], nearWall: false, foot: 0.175, head: 0.175 }));
  private box = new Suitcase(this.root); private clock = new Clock(this.root); private sled = new Sled(this.root); private sign = new WallSign(this.root);
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const pl = shotAt(f).place, metro = pl === "metro"; this.esc.set(metro, beltOff(f), (i) => wakeK(f, i), 0.12 * jolt(f, BEAT.wake, 0.12, 2) + 0.2 * jolt(f, BEAT.cough, 0.12, 1.6), Math.max(0, 1 - Math.abs(cloudAt(f)) / 1.7)); this.ride.forEach((e, i) => e.set(pl === "ride", ((rideLevel(i, f) % 1) + 1) % 1));
    this.box.update(metro, f); this.clock.update(metro, f); this.sled.update(pl === "test", f); this.sign.update(pl === "test", f);
  }
}
