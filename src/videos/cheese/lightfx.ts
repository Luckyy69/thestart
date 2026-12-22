// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the sun's bloom, the cells' halos + floor pools (story cellAt.e), the golden glow behind the proud letter, light motes
// drifting in the cave, THE ECHO (one soft wide wave out of the right ridge per answer; pale, never pink), CONTACT SHADOWS under everything that stands.
import * as THREE from "three";
import { LookDef } from "./looks";
import { CE_PAL as P, LETTERS, LET_W, letterAt, cellAt, cellOn, CELL_P, CELL_S, CAVE, DAIS, wordAt, poseAt, shotAt, REPS, clockOf, hookSide, fogAt, terrAt, hash2, cycSin, win, BEAT } from "./story";
import { Glows, Pool, ShadePool, Wave } from "./lightfx_kit";
import { sunNow } from "./sets_sky";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
const MOTES = Array.from({ length: 34 }, (_, i) => [-2.6 + 5.2 * hash2(i, 1), 0.3 + 3.6 * hash2(i, 2), -4.6 + 3.2 * hash2(i, 3), 0.05 + 0.09 * hash2(i, 4)]);
/** sleeping lights: tiny soft dots in the dark of the ceiling + far wall, twinkling; brighter while the cells are awake */
const STARS = Array.from({ length: 130 }, (_, i) => { const a = -0.95 + 1.9 * hash2(i, 21), r = 8.6 + 3.2 * hash2(i, 22); return [Math.sin(a) * r, 2.6 + 4.2 * Math.pow(hash2(i, 23), 0.8), -Math.cos(a) * r, 0.05 + 0.11 * Math.pow(hash2(i, 24), 3)]; });
/** wide coloured air far behind the terraces */
const AIR: [number, number, number, number, string][] = [[-3.4, 2.4, -7.4, 7, "#18b8d8"], [3.6, 2.9, -7.8, 7, "#c04ae0"], [0, 4.4, -8.6, 8, "#5a48ff"], [-1.0, 1.4, -5.4, 4.5, "#ff8a5a"]];
const ECHO: [number, number, number] = [150, 34, -420];
export class LightFx {
  root = new THREE.Group(); private g: Glows; private m: Glows; private st: Glows; private air: Glows; private sh: ShadePool[]; private who: ShadePool[]; private pools: Pool[]; private waves: Wave[];
  constructor() {
    this.g = new Glows(this.root, [{ p: V([0, 0, 0]), s: 1 }, { p: V([DAIS[0], DAIS[1] + 0.45, DAIS[2] - 0.35]), s: 2.6 }, ...CELL_P.map((p) => ({ p: V([p[0], p[1] + CELL_S / 2, p[2]]), s: 1.5, bias: -0.3 }))], 0.3, true); this.m = new Glows(this.root, MOTES.map((q) => ({ p: V([CAVE[0] + q[0], q[1], q[2]]), s: q[3] })), 0.3, true);
    this.st = new Glows(this.root, STARS.map((q) => ({ p: V([CAVE[0] + q[0], q[1], q[2]]), s: q[3] * 2.2 })), 0.3, true); this.air = new Glows(this.root, AIR.map((q) => ({ p: V([CAVE[0] + q[0], q[1], q[2]]), s: q[3] })), 0.3, true);
    this.sh = LETTERS.map(() => new ShadePool(this.root)); this.who = [0, 1, 2].map(() => new ShadePool(this.root)); this.pools = CELL_P.map(() => new Pool(this.root)); this.waves = [0, 1].map(() => new Wave(this.root, 150, 14));
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const cave = shotAt(f).place === "cave", S = sunNow(f, cam.position), g = this.g, F = fogAt(f); g.pos(0, S.p, S.r * 9); g.col(0, C("#ffb45a"), cave ? 0 : 0.34 * (1 - F) + 0.14 * win(f, 667, 694, 8, 3)); const awake = cave ? [0, 1, 2, 3, 4].reduce((a, i) => a + cellAt(i, f).e, 0) / 5 : 0;
    const one = wordAt(0, f); g.col(1, C("#ffb02e"), cave && one.on && one.h > 0.6 ? 0.42 + 0.35 * Math.exp(-Math.abs(f - BEAT.shine) / 5) : 0); CELL_P.forEach((p, i) => { const c = cellAt(i, f), k = cave && cellOn(i, f) ? c.e : 0; g.pos(2 + i, V([p[0], p[1] + CELL_S / 2 + c.hop, p[2]])); g.col(2 + i, C(P.cells[i]), 0.6 * k * k + 0.04 * k); this.pools[i].set(V([p[0], p[1] + 0.012, p[2]]), 0.55, 0.42, C(P.cells[i]), 0.6 * k); }); g.commit(true);
    if (cave) MOTES.forEach((q, i) => { this.m.pos(i, V([CAVE[0] + q[0] + 0.12 * cycSin(f, 0.125, hash2(i, 5)), q[1] + 0.1 * cycSin(f, 0.125, hash2(i, 6)), q[2]])); this.m.col(i, C(["#9fe8ff", "#d8b0ff", "#ffd28a"][i % 3]), 0.4 * (0.6 + 0.4 * cycSin(f, 0.25, hash2(i, 7)))); }); this.m.commit(cave);
    if (cave) { STARS.forEach((_q, i) => this.st.col(i, C(["#8ff4ff", "#c8a8ff", "#ffe0a0"][i % 7 === 0 ? 2 : i % 2]), (0.35 + 0.65 * Math.pow(0.5 + 0.5 * cycSin(f, 0.25 + 0.25 * (i % 3), hash2(i, 25)), 2)) * (0.7 + 0.6 * awake))); AIR.forEach((q, i) => this.air.col(i, C(q[4]), 0.1 + 0.26 * awake)); } this.st.commit(cave); this.air.commit(cave);
    // THE ECHO: the ridge answers, each time paler + smaller
    this.waves.forEach((w, j) => { let r = -1, k = 0; if (hookSide(f)) for (const R of REPS) { const a = clockOf(f) - R.echo[j]; if (a >= 0 && a < 13) { r = 20 + 9.5 * a; k = 0.34 * (0.35 + 0.65 * R.fresh) * (1 - a / 13) * Math.min(1, (a + 1) / 3); } } w.set(V(ECHO), r, 6 + 0.12 * r, C("#fff2d8"), k); });
    const shC = C(cave ? "#1e1262" : "#2c5a4a"); LETTERS.forEach((q, i) => { const o = letterAt(q, f), up = Math.max(0, o.p[1] - q.p[1]), k = o.on ? Math.max(0, 1 - up / 0.9) : 0; this.sh[i].set(V([o.p[0], terrAt(o.p[0], o.p[2]) + 0.025, o.p[2] + 0.1]), 0.52 * LET_W, 0.32, shC, 0.62 * k); });
    (["bean", "pal", "goat"] as const).forEach((n, i) => { const o = poseAt(n, t), k = o.on ? Math.max(0, 1 - o.hop / 0.9) : 0; this.who[i].set(V([o.p[0] + 0.02, o.p[1] + 0.014, o.p[2] + 0.03]), n === "goat" ? 0.3 + 0.11 * o.fat : 0.4, n === "goat" ? 0.2 : 0.23, shC, 0.62 * k); });
  }
}
