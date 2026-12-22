// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the sun's bloom (swallowed by the tipped E), the moon's halo, the school windows' glow + floor pools,
// THE DRAIN's soft round wave ring, THE DUSK shadow pool, CONTACT SHADOWS under everything that stands or lands (they gather while a letter falls).
import * as THREE from "three";
import { LookDef } from "./looks";
import { LETTERS, ITEM, itemAt, poseAt, shadeAt, shotAt, BEAT, SCHOOL, BOARD_Z, DRAIN_C, drainR, k1, V3, hash2, cycSin } from "./story";
import { Glows, Pool, ShadePool, Wave } from "./lightfx_kit";
import { WINS } from "./sets_school";
import { groundAt } from "./sets_layout";
import { sunNow, moonAt } from "./sets_sky";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
const STAND = [...LETTERS, ITEM.bigEgg, ITEM.realEgg, ITEM.lastEgg];
/** soft chalk dust hanging in the window light behind the cast [x, y, z, size] */
const DUST = Array.from({ length: 26 }, (_, i): [number, number, number, number] => [-1.9 + 3.8 * hash2(i, 1), 1.5 + 2.0 * hash2(i, 2), -2.45 + 0.9 * hash2(i, 3), 0.05 + 0.07 * hash2(i, 4)]);
export class LightFx {
  root = new THREE.Group(); private g: Glows; private sh: ShadePool[]; private who: ShadePool[]; private dusk: ShadePool; private wp: Pool[]; private wave: Wave; private dust: Glows;
  constructor() {
    this.g = new Glows(this.root, [{ p: V([0, 0, 0]), s: 1 }, { p: V([0, 0, 0]), s: 1 }, ...WINS.map(([x, y]) => ({ p: V([SCHOOL[0] + x, y, BOARD_Z + 0.2]), s: 2.6 })), { p: V([SCHOOL[0] + 1.0, 2.75, BOARD_Z + 0.16]), s: 3.4 }, { p: V([SCHOOL[0] - 2.6, 2.1, BOARD_Z + 0.16]), s: 3.0 }], 0.3, true);
    this.sh = STAND.map(() => new ShadePool(this.root)); this.who = [0, 1, 2].map(() => new ShadePool(this.root)); this.dusk = new ShadePool(this.root); this.wp = [0, 1].map(() => new Pool(this.root));
    this.wave = new Wave(this.root, 26, 1.5); this.dust = new Glows(this.root, DUST.map((q) => ({ p: V([SCHOOL[0] + q[0], q[1], q[2]]), s: q[3] })), 0.3, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const pl = shotAt(f).place, S = sunNow(f, cam.position), g = this.g, farm = pl === "farm", school = pl === "school", hush = farm && f >= BEAT.drain && f < 341 ? 0.45 : 1;
    g.pos(0, S.p, S.r * 9); g.col(0, C("#ffb45a"), farm ? 0.42 * hush * (1 - 0.35 * shadeAt(t)) : 0);
    const MO = moonAt(f), a = (MO[0] * Math.PI) / 180, e = (MO[1] * Math.PI) / 180, D = 227; g.pos(1, V([cam.position.x + Math.sin(a) * Math.cos(e) * D, cam.position.y + Math.sin(e) * D, cam.position.z - Math.cos(a) * Math.cos(e) * D]), 120); g.col(1, C("#ff9ac0"), pl === "hill" ? 0.3 * k1(f, [[600, 0], [612, 1]]) : 0);
    WINS.forEach((_, i) => g.col(2 + i, C("#ffcf80"), school ? 0.3 : 0)); const N = 2 + WINS.length; g.col(N, C("#ffdc90"), school ? 0.13 : 0); g.col(N + 1, C("#b8f0c0"), school ? 0.07 : 0); g.commit(true);
    // chalk dust drifting before the board (it follows the empty wall 374-441, thinner later)
    if (school) DUST.forEach((q, i) => { this.dust.pos(i, V([SCHOOL[0] + q[0] + 0.1 * cycSin(f, 0.25, hash2(i, 5)), q[1] + 0.08 * cycSin(f, 0.22, hash2(i, 6)), q[2]])); this.dust.col(i, C("#fff4d0"), 0.34 * (0.6 + 0.4 * cycSin(f, 0.5, hash2(i, 7)))); }); this.dust.commit(school && f < 509);
    // THE DRAIN: one soft round wave rolls out of the letters
    const wr = farm ? drainR(f) : -1; this.wave.set(V([DRAIN_C[0], DRAIN_C[1], DRAIN_C[2] + 0.75]), wr, 0.6 + 0.06 * wr, C("#f0dcff"), wr > 0 ? 0.8 * k1(f, [[296, 0], [298, 1], [303, 0.8], [308, 0]]) : 0);
    this.wp.forEach((p, i) => p.set(V([SCHOOL[0] + (i ? 1.5 : -1.5), 0.012, -0.5]), 0.95, 0.6, C("#ffc870"), school ? 0.34 : 0));
    // ---- contact shadows
    const shC = C(pl === "hill" ? "#2a1860" : pl === "school" ? "#4a1c30" : "#6a3a5a");
    STAND.forEach((q, i) => { const o = itemAt(q, f), on = o.on && !school && (id !== 4 || f < BEAT.fall || !q.id.startsWith("the")), small = q.h < 0.5, gy = small ? q.p[1] : groundAt(o.p[0], o.p[2]), up = Math.max(0, o.p[1] - gy), k = on ? Math.max(0, 1 - up / (small ? 0.5 : 2.6)) : 0, w = (small ? 0.12 : 0.5) * q.h * o.s / (small ? q.h * 1.0 : 1); this.sh[i].set(V([o.p[0], gy + 0.02, o.p[2] + 0.1 * q.h]), small ? 0.15 : w, small ? 0.1 : w * 0.7, shC, 0.62 * k * k); });
    (["bean", "pal", "hen"] as const).forEach((n, i) => { const o = poseAt(n, t), k = o.on ? Math.max(0, 1 - o.hop / 0.9) : 0; this.who[i].set(V([o.p[0] + 0.02, o.p[1] + 0.012, o.p[2] + 0.03]), n === "hen" ? 0.27 : 0.4, n === "hen" ? 0.17 : 0.23, shC, 0.62 * k); });
    const du = farm ? shadeAt(t) : 0; this.dusk.set(V([-1.6 + 1.4 * du, 0.02, -2.4 + 2.2 * du] as V3), 6, 4.2, C("#8a5a9a"), 0.55 * du * k1(f, [[341, 0], [346, 1]]));
  }
}
