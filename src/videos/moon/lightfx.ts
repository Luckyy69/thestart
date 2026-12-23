// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everybody + the camera + the print, the light of the giant moon on the sand, warm light motes at night.
import * as THREE from "three";
import { LookDef } from "./looks";
import { FOLKS, Who, shotAt, hash2, cycSin, nightAt, flashAt, BOX, BOX_S, PRINT, hookSide, BEAT, LAB, WHERE, placeOf } from "./story";
import { actAt } from "./cast_mo_act";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
const MO = Array.from({ length: 26 }, (_, i) => [-1.5 + 3 * hash2(i, 1), 0.5 + 2.3 * hash2(i, 2), -1.4 - 3 * hash2(i, 3), 0.06 + 0.08 * hash2(i, 4)]);
export class LightFx {
  root = new THREE.Group(); private who: ShadePool[]; private sh: ShadePool[]; private m: Glows; private p: Pool;
  constructor() { this.who = [0, 1, 2, 3].map(() => new ShadePool(this.root)); this.sh = [0, 1].map(() => new ShadePool(this.root)); this.p = new Pool(this.root); this.m = new Glows(this.root, MO.map((q) => ({ p: V(q[0], q[1], q[2]), s: q[3] })), 0.4, true); }
  update(_id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const lab = shotAt(f).place === "lab", n = nightAt(f), c = C(lab ? "#6a2a4a" : n > 0.5 ? "#1c1c62" : "#7a3050"); ([...FOLKS, "fox"] as Who[]).forEach((w, i) => { const o = actAt(w, t), k = o.on ? Math.max(0, 1 - o.hop / 0.7) : 0, fx = w === "fox"; this.who[i].set(V(o.p[0] + (fx ? 0.03 : 0), o.p[1] + 0.012, o.p[2] + 0.02), fx ? 0.27 : 0.4, fx ? 0.16 : 0.23, c, 0.6 * k); });
    const A = !lab, pr = f >= BEAT.printLand && !hookSide(f); this.sh[0].set(V(BOX[0], BOX[1] + 0.008, BOX[2] + 0.02), BOX_S[0] * 0.72, BOX_S[2] * 0.8, c, A ? 0.55 : 0); this.sh[1].set(V(PRINT[0], PRINT[1] + 0.01, PRINT[2] + 0.02), 0.3, 0.09, c, A && pr ? 0.55 : 0);
    this.p.set(V(BOX[0] - 0.3, 0.02, BOX[2] + 0.9), 1.6, 1.2, C("#fff0c8"), 0.8 * flashAt(f));
    // fireflies drift behind the people at night
    const s = WHERE(f), b = placeOf("bean", f), cx = s === "C" ? 15 : s === "A" ? 0 : -3.4, cz = s === "C" ? 7 : s === "A" ? 0 : 3, on = !lab && n > 0.05 && !!b; if (on) MO.forEach((q, i) => { this.m.pos(i, V(cx + q[0] + 0.2 * cycSin(f, 0.125, hash2(i, 5)), q[1] + 0.12 * cycSin(f, 0.125, hash2(i, 6)), cz + q[2])); this.m.col(i, C(i % 3 ? "#ffd27a" : "#ffb0c8"), 0.55 * n * Math.pow(0.5 + 0.5 * cycSin(f, 0.25 + 0.125 * (i % 3), hash2(i, 7)), 1.5)); }); this.m.commit(on); void LAB;
  }
}
