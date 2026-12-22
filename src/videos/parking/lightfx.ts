// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the signs' + the box's glow (story powerAt), warm pools on the wet street, the screen's glow, contact shadows.
import * as THREE from "three";
import { LookDef } from "./looks";
import { powerAt, signAt, signScale, BOX, PK_PAL as P, shotAt, carAt, cityAt, LOT_CARS, lotCarAt, SCREEN_C, BEAN_CINE, ROW_X, BAY_Z, hookSide, V3 } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private g: Glows; private sh: ShadePool[]; private pl: Pool[];
  constructor() { this.g = new Glows(this.root, Array.from({ length: 5 }, () => ({ p: V([0, 0, 0]), s: 1, bias: -0.4 })), 0.3, true); this.sh = Array.from({ length: 1 + ROW_X.length + 4 }, () => new ShadePool(this.root)); this.pl = [0, 1, 2].map(() => new Pool(this.root)); }
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const st = shotAt(f).place === "street", p = powerAt(f), k = signScale(f), g = this.g, c = cityAt(f), hk = hookSide(f), E = signAt("eye", f), A = signAt("ear", f);
    g.pos(0, V([E[0], E[1], E[2] - 0.5]), 5.2 * k); g.col(0, C(P.eyeNeon), st ? 0.75 * p.eye : 0); g.pos(1, V([A[0], A[1], A[2] - 0.5]), 5.2 * k); g.col(1, C(P.earNeon), st ? 0.75 * p.ear : 0);
    g.pos(2, V([BOX[0] - 0.7 * p.k, BOX[1], BOX[2] + 0.6]), 2.2); g.col(2, C(P.gold), st && !hk ? 0.32 * p.store : 0); g.pos(3, V([SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 1.4]), 13); g.col(3, C("#a88aff"), st ? 0 : 0.35); g.pos(4, V([0, 0, 0]), 1); g.col(4, C("#000000"), 0); g.commit(true);
    const car = carAt(f); [["#ff5aa8", -1.5, 1.6], ["#ffb04a", 1.4, 0.6], ["#36d8e8", 0.2, 2.4]].forEach(([h, x, z], i) => this.pl[i].set(V([car.p[0] + (x as number), 0.02, car.p[2] + (z as number)]), 1.7, 1.0, C(h as string), st ? 0.2 + 0.18 * c.pulse : 0));
    const sc = C("#120a3a"), put = (i: number, q: V3, a: number) => this.sh[i].set(V([q[0], q[1] + 0.014, q[2] + 0.1]), 1.12, 1.35, sc, a);
    put(0, car.p, st ? 0.85 * (1 - 1.2 * Math.min(0.5, car.hop)) : 0); ROW_X.forEach((x, i) => put(1 + i, [x, 0, BAY_Z], st && !hk ? 0.8 : 0)); LOT_CARS.forEach((q, i) => put(1 + ROW_X.length + i, lotCarAt(i, f).p, st ? 0 : 0.8)); this.sh[4 + ROW_X.length].set(V([BEAN_CINE[0], 0.014, BEAN_CINE[2] + 0.03]), 0.4, 0.23, sc, st ? 0 : 0.7);
  }
}
