// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the sun's bloom + its round glints on the sea, THE WET BOARDS (the lamps' own mirror images: soft round
// pools exactly where the lens sees them; the sky + the wheel in the boards: sets_mat wetMat), warm haze low over the fair, the portraits' halo (story litAt), the glow behind BEAN at "you!",
// CONTACT SHADOWS under everybody, under the prints and the solid pieces.
import * as THREE from "three";
import { LookDef } from "./looks";
import { poseAt, printAt, crowdAt, shotAt, ORIGIN, BEAT, PORT, COUNTER, BLOCK, POUF, litAt, curtainAt, wheelK, hash2, cycSin, smooth, Who, Place, V3 } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { racSc } from "./cast";
import { sunNow, nightK, sunUp } from "./sets_sky";
import { wheelPos } from "./sets_stagecraft";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
const GL = 22, NP = 16, HZ = 3, WHO: Who[] = ["bean", "pal", "rac", "ada", "bo"], COLS = ["#ffb45a", "#ff8a6a", "#ffd98a", "#ff7aa0"];
/** solid pieces that stand on the boards: [x, z, rx, rz] */
const SOLID: Record<Place, [number, number, number, number][]> = { walk: [[POUF.c[0], POUF.c[2] + 0.04, 0.62, 0.56], [3.6, -6.3, 0.9, 0.7], [6.4, -7.9, 1.7, 1.1]], booth: [[COUNTER.x0 + 2.4, COUNTER.z0 - 0.05, 2.9, 0.34], [-0.72, -1.3, 0.95, 0.55], [1.72, -1.4, 1.6, 0.5]], stage: [[0.52, 0.02, 0.62, 0.58], [0, -2.2, 2.6, 0.4]], pier: [[BLOCK.c[0], BLOCK.c[2] + 0.05, 0.72, 0.56], [-1.75, -1.42, 0.85, 0.6], [1.85, -1.5, 0.95, 0.65], [0, -2.25, 5, 0.34]] };
export class LightFx {
  root = new THREE.Group(); private g: Glows; private pools: Pool[]; private who: ShadePool[]; private mini: ShadePool[]; private pr: ShadePool; private sol: ShadePool[];
  constructor() { this.g = new Glows(this.root, Array.from({ length: 5 + GL + HZ }, () => ({ p: V(0, 0, 0), s: 1 })), 0.3, true); this.pools = Array.from({ length: NP }, () => new Pool(this.root)); this.sol = Array.from({ length: 4 }, () => new ShadePool(this.root)); this.who = WHO.map(() => new ShadePool(this.root)); this.mini = Array.from({ length: 7 }, () => new ShadePool(this.root)); this.pr = new ShadePool(this.root); }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const pl = shotAt(f).place, o = ORIGIN[pl], S = sunNow(f, cam.position), g = this.g, n = nightK(f), up = pl === "stage" ? 0 : sunUp(f), turn = f >= 189 && f < 230;
    g.pos(0, S.p, S.r * (turn ? 7.5 : 9)); g.col(0, C(turn ? "#ff8a3c" : "#ffa04a"), (turn ? 0.62 : 0.42) * up);
    const W = wheelPos(f), wk = W ? wheelK(f) : 0, full = pl === "pier" ? smooth((f - 668) / 14) : 0; if (W) g.pos(1, V(o[0] + W[0], W[1], W[2] - 1.2), W[3] * 3.3); g.col(1, C(full > 0.02 ? "#ff7a2e" : "#ff8a4a"), 0.22 * wk * (1 + 0.35 * full));
    for (const [i, sd] of (["M", "P"] as const).entries()) { g.pos(2 + i, V(o[0] + (sd === "M" ? PORT.xM : PORT.xP), PORT.y, PORT.z - 0.3), 3.5); g.col(2 + i, C("#ffc070"), pl === "stage" ? 0.5 * litAt(sd, f) * curtainAt(f) : 0); }
    // "you!": the full wheel lights BEAN's edge from behind (a soft glow behind his shoulders, never over his face)
    const b = poseAt("bean", t); g.pos(4, V(b.p[0], b.p[1] + 1.15, b.p[2] - 0.55), 2.7); g.col(4, C("#ffb050"), b.on ? 0.42 * full : 0);
    for (let i = 0; i < GL; i++) { const u = (i + 0.5) / GL, z = -14 - 190 * u * u, dx = S.p.x - cam.position.x, dz = S.p.z - cam.position.z, k = (cam.position.z - z) / -dz; g.pos(5 + i, V(cam.position.x + dx * k + (hash2(i, 1) - 0.5) * (1.6 + 9 * u), -0.95, z), 0.9 + 6 * u); g.col(5 + i, C("#ffd080"), up * 0.5 * (0.6 + 0.4 * cycSin(f, 0.5, hash2(i, 3)))); }
    // warm haze low over the fair (behind the tents)
    for (let i = 0; i < HZ; i++) { g.pos(5 + GL + i, V(o[0] + (i - 1) * 20, 1.5, -34), 34); g.col(5 + GL + i, C(n > 0.5 ? "#ff5a90" : "#ffb070"), pl === "stage" ? 0 : 0.15 - 0.05 * full); }
    g.commit(true);
    // the lamps' mirror images in the boards: a lamp at height h, z behind, is seen in the floor where the ray to its image meets y = 0
    const lampK = pl === "stage" ? 0.9 : pl === "walk" ? 0.35 + 0.65 * n : n, cx = cam.position.x, cy = Math.max(0.3, cam.position.y), cz = cam.position.z;
    this.pools.forEach((p, i) => { const h = 1.6 + 2.6 * hash2(i, 3), lz = pl === "stage" ? -2.6 : -5.2 - 6 * hash2(i, 6), lx = o[0] + (i / (NP - 1) - 0.5) * (pl === "stage" ? 5 : 13) + 0.5 * hash2(i, 4), u = cy / (cy + h), x = cx + (lx - cx) * u, z = cz + (lz - cz) * u; p.set(V(x, 0.012, z), 0.15 + 0.1 * u + 0.08 * hash2(i, 7), 0.34 + 0.2 * hash2(i, 8), C(COLS[i % 4]), (0.42 + 0.06 * cycSin(f, 0.5, hash2(i, 8))) * lampK * (1 + 0.5 * full)); });
    const sh = C(n > 0.5 ? "#321452" : "#5e3052"); this.sol.forEach((s, i) => { const q = SOLID[pl][i]; s.set(q ? V(o[0] + q[0], 0.011, o[2] + q[1]) : V(0, -9, 0), q?.[2] ?? 1, q?.[3] ?? 1, sh, q && !(pl === "stage" && i === 0 && f >= 487) ? 0.62 : 0); });
    const top = (w: Who, y: number) => (w === "rac" ? y : 0);
    // a wide soft one + the dark core right under the soles come from ONE pool: k falls with the hop
    WHO.forEach((w, i) => { const q = poseAt(w, t), k = q.on ? Math.max(0, 1 - q.hop / 0.9) : 0; this.who[i].set(V(q.p[0] + 0.02, top(w, q.p[1]) + 0.014, q.p[2] + 0.03), (w === "rac" ? 0.27 * racSc(f) : 0.42) * (1 - 0.3 * (1 - k)), (w === "rac" ? 0.17 * racSc(f) : 0.24) * (1 - 0.3 * (1 - k)), sh, 0.74 * k); });
    const cr = crowdAt(f); this.mini.forEach((m, i) => { const q = cr[i]?.pose; m.set(q ? V(q.p[0], 0.014, q.p[2] + 0.02) : V(0, -9, 0), 0.25, 0.14, sh, q ? 0.68 * Math.max(0, 1 - q.hop / 0.6) : 0); });
    const P0 = printAt(f), P: { on: boolean; c: V3; rx: number } = { ...P0, c: P0.foot ?? P0.c }, onC = pl === "booth", y = onC ? COUNTER.top : 0.62, h = Math.max(0, P.c[1] - y - (P.rx > 1 ? 0 : 0.45)); this.pr.set(V(P.c[0], y + 0.014, onC ? Math.max(P.c[2], COUNTER.z0 + 0.12) : P.c[2]), 0.46, P.rx > 1 ? 0.42 : 0.15, sh, P.on && f !== BEAT.reveal && !(f > BEAT.rise + 1 && f < BEAT.silent0) ? 0.66 * Math.max(0, 1 - h / 0.8) : 0);
  }
}
