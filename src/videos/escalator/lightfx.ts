// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the lamps' glow (story lampAt: they glow up warm under the cloud), the round window's bloom, soft colour
// pools of the glass on the floor, CONTACT SHADOWS under every shoe, the hedgehog and its case.
import * as THREE from "three";
import { LookDef } from "./looks";
import { poseAt, footAt, hogAt, caseAt, lampAt, cloudAt, shotAt, M, N_DIR, CASE_DQ, hash2, cycSin, TEST, ES_PAL as P } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { LAMPS, lampW, ROSE } from "./sets_hall";
import { PORTS } from "./sets_test";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
/** soft dust hanging in the hall's light [s, q, y, size] */
const DUST = Array.from({ length: 30 }, (_, i): [number, number, number, number] => [1.5 + 7 * hash2(i, 1), -7 + 9 * hash2(i, 2), 1.2 + 5.5 * hash2(i, 3), 0.07 + 0.09 * hash2(i, 4)]);
const POOLS: [number, number, string][] = [[-1.4, -3.0, "#ff8a5c"], [1.2, -4.6, "#4ad0c0"], [2.8, -3.3, "#ffd060"], [-2.2, -6.0, "#c070ff"]];
export class LightFx {
  root = new THREE.Group(); private g: Glows; private dust: Glows; private sh: ShadePool[]; private pool: Pool[];
  constructor() {
    this.g = new Glows(this.root, [...LAMPS.map((q, i) => ({ p: V(lampW(i)), s: q[3] * 9 })), { p: V(M(ROSE[0] - 0.4, ROSE[1], ROSE[2])), s: ROSE[3] * 4.4 }, ...PORTS.map(([x, y]) => ({ p: V([TEST[0] + x, y, -3.2]), s: 2.6 }))], 0.3, true);
    this.dust = new Glows(this.root, DUST.map((q) => ({ p: V(M(q[0], q[1], q[2])), s: q[3] })), 0.3, true); this.sh = Array.from({ length: 6 }, () => new ShadePool(this.root)); this.pool = POOLS.map(() => new Pool(this.root));
  }
  update(_id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const pl = shotAt(f).place, metro = pl === "metro", k = lampAt(f), g = this.g, n = LAMPS.length, cov = Math.max(0, 1 - Math.abs(cloudAt(f)) / 1.7);
    for (let i = 0; i < n; i++) g.col(i, C("#ffb45a"), metro ? 0.12 + 0.5 * k : 0); g.col(n, C("#ffd890"), metro ? 0.3 * (1 - cov) : 0); PORTS.forEach((_, i) => g.col(n + 1 + i, C("#fff4c0"), pl === "test" ? 0.22 : 0)); g.commit(true);
    if (metro) DUST.forEach((q, i) => { this.dust.pos(i, V(M(q[0] + 0.2 * cycSin(f, 0.25, hash2(i, 5)), q[1], q[2] + 0.12 * cycSin(f, 0.25, hash2(i, 6))))); this.dust.col(i, C(cov > 0.5 ? "#ffd8a0" : "#fff0c0"), 0.3 * (0.6 + 0.4 * cycSin(f, 0.5, hash2(i, 7)))); }); this.dust.commit(metro);
    this.pool.forEach((p, i) => p.set(V(M(POOLS[i][0], POOLS[i][1], 0.02)), 0.95, 0.95, C(POOLS[i][2]), metro ? 0.3 * (1 - cov) : 0));
    // ---- contact shadows: one per shoe (it thins as the shoe lifts), the hedgehog, its case
    const col = C(pl === "metro" ? (cov > 0.5 ? "#1a2060" : "#5a2a4a") : pl === "ride" ? "#6a2a5a" : "#2a6a6a");
    (["bean", "pal"] as const).forEach((w, i) => { const o = poseAt(w, t); for (const sd of [-1, 1] as const) { const q = footAt(w, sd, f), S = this.sh[i * 2 + (sd > 0 ? 1 : 0)], up = Math.max(0, q.lift + o.hop - 0.02); S.set(V([q.w[0] + sd * 0.1, q.w[1] + 0.012, q.w[2] + 0.02]), 0.17, 0.11, col, o.on ? 0.6 * Math.max(0, 1 - up / 0.35) : 0); } });
    const h = hogAt(f), c = caseAt(f); this.sh[4].set(V([h.p[0], h.p[1] + 0.012, h.p[2] + 0.02]), 0.2, 0.12, col, metro ? 0.6 * (1 - 0.7 * h.air) : 0); this.sh[5].set(V([c.p[0] + N_DIR[0] * CASE_DQ, c.p[1] + 0.012, c.p[2] + N_DIR[2] * CASE_DQ + 0.02]), 0.15, 0.1, col, metro ? 0.55 * (1 - 0.7 * c.air) : 0); void P;
  }
}
