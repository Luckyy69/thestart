// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the signs' + the box's glow (story powerAt), warm pools on the wet street, the screen's glow, contact shadows.
// It also feeds the night materials (sets_night NIGHT): the look's night tint + warm wall light, and the signs' / the screen's coloured light on the houses.
import * as THREE from "three";
import { LookDef } from "./looks";
import { powerAt, signAt, signScale, BOX, PK_PAL as P, shotAt, carAt, cityAt, LOT, LOT_CARS, lotCarAt, SCREEN_C, BEAN_CINE, ROW_X, BAY_Z, hookSide, cycSin, V3 } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { NIGHT } from "./sets_night";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
const NP = 7;
export class LightFx {
  root = new THREE.Group(); private g: Glows; private sh: ShadePool[]; private pl: Pool[];
  constructor() { this.g = new Glows(this.root, Array.from({ length: 7 }, () => ({ p: V([0, 0, 0]), s: 1, bias: -0.4 })), 0.3, true); this.sh = Array.from({ length: 1 + ROW_X.length + 4 }, () => new ShadePool(this.root)); this.pl = Array.from({ length: NP }, () => new Pool(this.root)); }
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, l: LookDef) {
    const st = shotAt(f).place === "street", p = powerAt(f), k = signScale(f), g = this.g, c = cityAt(f), hk = hookSide(f), E = signAt("eye", f), A = signAt("ear", f), N = NIGHT, eye = C(P.eyeNeon), ear = C(P.earNeon);
    N.uNk.value.set(...l.night); N.uWarm.value.set(...l.warm); N.uHaze.value.set(...l.haze);
    if (st) { const u = p.eye * (hk ? 1.5 : 1.3) + p.popEye, v = p.ear * (hk ? 1.5 : 1.3) + p.popEar; N.uAp.value.set(E[0], E[1] - 0.6, E[2] + 1.2); N.uAc.value.set(eye.r, eye.g, eye.b).multiplyScalar(0.85 * u); N.uBp.value.set(A[0], A[1] - 0.6, A[2] + 1.2); N.uBc.value.set(ear.r, ear.g, ear.b).multiplyScalar(0.85 * v); }
    else { const fl = 0.92 + 0.08 * cycSin(f, 1); N.uAp.value.set(LOT[0], 5.5, LOT[2] + 8); N.uAc.value.set(0.55, 0.75, 1.15).multiplyScalar(19 * fl); N.uBp.value.set(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 1.6); N.uBc.value.set(0.7, 0.8, 1.2).multiplyScalar(0.7 * fl); }
    g.pos(0, V([E[0], E[1], E[2] - 0.5]), 6.4 * k); g.col(0, eye, st ? 0.62 * p.eye + 0.3 * p.popEye : 0); g.pos(1, V([A[0], A[1], A[2] - 0.5]), 6.4 * k); g.col(1, ear, st ? 0.62 * p.ear + 0.3 * p.popEar : 0);
    g.pos(2, V([BOX[0] - 0.58 * p.k, BOX[1] - 0.12, BOX[2] + 0.6]), 2.6); g.col(2, C(P.gold), st && !hk ? 0.3 * p.store : 0); g.pos(3, V([SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 1.4]), 14); g.col(3, C("#8a9aff"), st ? 0 : 0.42);
    g.pos(4, V([SCREEN_C[0], 0.5, SCREEN_C[2] + 1.8]), 6); g.col(4, C("#7ab4ff"), st ? 0 : 0.12); g.pos(5, V([0, 0, 0]), 1); g.col(5, C("#000000"), 0); g.pos(6, V([0, 0, 0]), 1); g.col(6, C("#000000"), 0); g.commit(true);
    // coloured light on the wet ground round the car (street) / between the rows (cinema)
    const car = carAt(f); [["#ff5aa8", -1.75, 1.5], ["#ffb04a", 1.6, 0.5], ["#36d8e8", 0.3, 2.6]].forEach(([h, x, z], i) => this.pl[i].set(V([car.p[0] + (x as number), 0.02, car.p[2] + (z as number)]), 1.9, 1.1, C(h as string), st ? 0.14 + 0.16 * c.pulse : 0));
    [["#ffb45a", -5.2], ["#ff8a5a", -2.2], ["#ffb45a", 1.4], ["#ff7ab0", 4.8]].forEach(([h, x], i) => this.pl[3 + i].set(V([x as number, 0.018, -3.5]), 2.1, 1.0, C(h as string), st && !hk ? 0.26 * ((x as number) > 0 ? c.R : c.L) * (1 + 0.4 * c.pulse) : 0));
    const sc = C("#0c0630"), put = (i: number, q: V3, a: number) => this.sh[i].set(V([q[0], q[1] + 0.014, q[2] + 0.1]), 1.14, 1.42, sc, a);
    put(0, car.p, st ? 0.9 * (1 - 1.2 * Math.min(0.5, car.hop)) : 0); ROW_X.forEach((x, i) => put(1 + i, [x, 0, BAY_Z], st && !hk ? 0.88 : 0)); LOT_CARS.forEach((q, i) => put(1 + ROW_X.length + i, lotCarAt(i, f).p, st ? 0 : 0.88)); this.sh[4 + ROW_X.length].set(V([BEAN_CINE[0], 0.014, BEAN_CINE[2] + 0.03]), 0.42, 0.25, sc, st ? 0 : 0.75);
  }
}
