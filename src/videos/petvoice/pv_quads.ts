// OWNER: lead. THE VOICE YOU CAN SEE: soft rounded cubes in eight colours. The stair that lifts the crown (UP), square rings out of the speakers (the silly one in colour, the normal one plain grey blue), the squares that come to rest on the grown-up dogs, the joy of the
// puppies (squares, pixel hearts, stars). Every piece is BORN small, grows, rides its own round path and SHRINKS away: nothing blinks. Pure function of (id, f).
import * as THREE from "three";
import { rbox, extrude } from "./pv_pkit";
import { blockMat } from "./pv_mat";
import { V3, VOICE, BEAT, BLASTS, BENCH, SHOTS, hash2, smooth, clamp01, speakersAt, beastsAt, stairBorn, restAt, k1, ring } from "./story";
import { headW } from "./pv_cast";
import { headTop } from "./pv_things";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
type K = 0 | 1 | 2; const N = [190, 60, 40];
const heart = () => { const M = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."], q: THREE.BufferGeometry[] = []; M.forEach((r, j) => [...r].forEach((c, i) => { if (c === "X") { const g = new THREE.BoxGeometry(0.144, 0.144, 0.24); g.translate((i - 3) * 0.143, (2.5 - j) * 0.143, 0); q.push(g); } })); return mergeGeometries(q); };
const star = () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.28 : 0.5; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return extrude(s, 0.24, 0.04, 3); };
/** the stair: from the right of his mouth up over his head to the crown's lower edge */
const STAIR: [number, number][] = [[0.35, 1.36], [0.46, 1.5], [0.53, 1.67], [0.53, 1.86], [0.44, 2.04], [0.28, 2.18], [0.08, 2.26]];
export class Quads {
  root = new THREE.Group(); private m: THREE.InstancedMesh[]; private n = [0, 0, 0]; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private c = new THREE.Color();
  constructor() { this.m = [rbox(1, 1, 0.62, 0.16, 3), heart(), star()].map((g, i) => { const m = new THREE.InstancedMesh(g, blockMat(), N[i]); m.frustumCulled = false; m.castShadow = false; m.setColorAt(0, new THREE.Color("#fff")); this.root.add(m); return m; }); }
  private put(k: K, p: V3, s: number, rz: number, col: string, ry = 0) { if (s < 0.004 || this.n[k] >= N[k]) return; const i = this.n[k]++; this.M.compose(new THREE.Vector3(...p), this.q.setFromEuler(this.e.set(0, ry, rz)), new THREE.Vector3(s, s, s)); this.m[k].setMatrixAt(i, this.M); this.m[k].setColorAt(i, this.c.set(col)); }
  /** a square ring out of a speaker: g = frames since the blast, R = how far */
  private ringOut(c: V3, r0: number, R: number, g: number, L: number, n: number, s: number, silly: boolean, seed: number) { if (g < 0 || g >= L) return; const u = g / L, e = 1 - Math.pow(1 - u, 1.8), r = r0 + (R - r0) * e, env = smooth((g + 1) / 3) * (1 - smooth((u - 0.6) / 0.4)); for (let i = 0; i < n; i++) { const a = ((i + (seed % 2) * 0.5) / n) * 4, sd = Math.floor(a), v = (a - sd) * 2 - 1, [x, y] = [[v, 1], [1, -v], [-v, -1], [-1, v]][sd], w = silly ? 0.07 * Math.sin(i * 1.7 + g * 0.5) : 0; this.put(0, [c[0] + x * (r + w), c[1] + y * (r + w) * 0.92, c[2] + 0.1 + 0.1 * e], s * env * (silly ? 0.8 + 0.5 * hash2(i, seed) : 0.75), silly ? 0.35 * Math.sin(i + g * 0.2) : 0, silly ? VOICE[(i + seed) % 8] : i % 2 ? "#8d9cc8" : "#a9b6dc"); } }
  /** squares babbled out of a mouth: born every st frames from f0, up and over to one side (dir), dead after L */
  private babble(id: number, f: number, who: "bean" | "knight", f0: number, st: number, L: number, dir: number, reach: number, up: number, s: number, stop = 1e9) { for (let j = 0; ; j++) { const b = f0 + j * st; if (b > f || b > stop) break; const g = f - b; if (g >= L) continue; const h = (q: number) => hash2(j + 5, q), m = headW(id, b / 30, who, 0.25 * dir, 0.5), u = g / L, e = 1 - Math.pow(1 - u, 1.7); this.put(0, [m[0] + dir * (0.16 + reach * (0.75 + 0.4 * h(1)) * e), m[1] + 0.02 + up * (0.7 + 0.5 * h(2)) * Math.pow(u, 1.25) + 0.03 * Math.sin(g * 0.6 + j), 0.24 + 0.05 * h(3)], s * (0.75 + 0.5 * h(4)) * smooth((g + 0.5) / 4) * (1 - smooth((u - 0.55) / 0.45)), 0.4 * Math.sin(g * 0.25 + j), VOICE[j % 8], 0.3 * Math.sin(j)); } }
  /** a joyful burst: up in a fan, then gently down, shrinking */
  private joy(c: V3, f: number, f0: number, n: number, rx: number, ry: number, L: number, s: number, seed: number, dz = 0.5) { const g0 = f - f0; if (g0 < 0) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(j + seed * 9, q), g = g0 - 3 * h(1), life = L * (0.7 + 0.3 * h(2)); if (g < 0 || g >= life) continue; const u = g / life, e = 1 - Math.pow(1 - u, 2.2), a = (j / n) * 2 - 1 + 0.12 * (h(3) - 0.5), k: K = h(4) < 0.42 ? 0 : h(4) < 0.76 ? 1 : 2; this.put(k, [c[0] + a * rx * e, c[1] + ry * (0.55 + 0.6 * h(5)) * (1 - 0.45 * a * a) * e - 0.25 * u * u, c[2] - dz * h(6)], s * (k ? 1.35 : 0.9) * (0.7 + 0.6 * h(7)) * smooth((g + 0.6) / 4) * (1 - smooth((u - 0.6) / 0.4)), 0.5 * Math.sin(g * 0.16 + j), k === 1 ? ["#ff4f86", "#ff7ad0", "#ff5a5a"][j % 3] : k === 2 ? ["#ffd23c", "#fff0a0"][j % 2] : VOICE[j % 8]); } }
  update(id: number, f: number) {
    this.n = [0, 0, 0]; const pl = SHOTS[id - 1].place;
    if (id === 1) this.babble(1, f, "bean", BEAT.melt + 4, 3, 21, 1, 0.42, 0.42, 0.085);
    if (id === 2) { STAIR.forEach(([x, y], i) => { const b = stairBorn(i), g = f - b; if (g < 0) return; const w = (i % 2 ? 0.02 : -0.02) * Math.sin(f * 0.5 + i); this.put(0, [x + w, y + 0.012 * Math.sin(f * 0.6 + i * 0.9), 0.22 - (i > 5 ? 0.12 : 0)], (0.125 + 0.012 * i) * (g < 3 ? 1.18 * smooth(g / 3) : 1 + ring(g, 3, 0.18, 2.4, 1)), 0.1 * Math.sin(i * 2 + f * 0.2), VOICE[i % 8]); }); this.babble(2, f, "bean", 61, 4, 14, 1, 0.2, 0.14, 0.07, 69); }
    if (id === 3) STAIR.forEach(([x, y], i) => { const g = f - 96, u = clamp01(g / (6 + i * 0.6)); this.put(0, [x + 0.12 * u * (i % 2 ? 1 : 0.4), y - 0.32 * u * u, 0.22 - (i > 5 ? 0.12 : 0)], (0.125 + 0.012 * i) * (1 - smooth((u - 0.35) / 0.65)), u * (i % 2 ? 1 : -1), VOICE[i % 8]); });
    if (pl === "yard" || pl === "bench") {
      for (const b of BLASTS) if (b.id === id) for (const s of speakersAt(id, f)) if (s.silly === b.silly) { const big = id === 7; this.ringOut([s.p[0], s.p[1] - (big ? 0 : 0.02), s.p[2]], big ? 0.72 : 0.66 * s.s, big ? 1.35 : id === 8 ? 1.25 : 0.98, f - b.f, big ? 20 : 22, b.silly ? 20 : 14, big ? 0.15 : 0.12 * (0.6 + s.s * 0.6), b.silly, b.f); if (b.silly && !big) this.ringOut([s.p[0], s.p[1], s.p[2] - 0.05], 0.66 * s.s, id === 8 ? 1.2 : 0.95, f - b.f - 6, 20, 16, 0.09, true, b.f + 1); }
      if (id === 6) this.ringOut(speakersAt(6, f)[0].p, 0.74, 1.05, f - BEAT.power, 14, 16, 0.08, true, 1);
      if (id === 8) for (const [q, s] of [[BEAT.loved, 1], [354, 2], [362, 3]] as [number, number][]) this.joy([BENCH[0], 1.25, -0.72], f, q, s === 1 ? 34 : 18, 0.95, 1.35, 27, 0.13, s, 0.4);
      // the squares that came to rest on the grown-up dogs
      if (id >= 9) for (const d of beastsAt(id, f)) { const i = ["old", "dogA", "dogB", "dogC"].indexOf(d.w); const L = restAt[d.w as "old"], S0 = d.w === "old" ? 0.15 : 0.1, top = d.p[1] + (headTop(d.w) / 100) * d.s * (1 + d.sq) + S0 * 0.42; if (f < L - 11) continue; const u = clamp01((f - L + 11) / 11), sl = d.w === "old" && id === 11 ? smooth((f - BEAT.slide) / 7) : 0, fall = d.w === "old" && id === 11 ? Math.max(0, f - BEAT.slide - 6) : 0; if (fall > 9) continue; this.put(0, [d.p[0] + (d.w === "old" ? 0.04 : 0.02) + (1 - u) * 0.25 + sl * 0.52, top + (id === 9 && f < L ? 0.8 * (1 - u * u) : 0) - 0.12 * sl * sl - 0.022 * fall * fall, d.p[2] + 0.05 + 0.12 * sl], S0 * (id === 9 ? smooth((f - L + 11) / 5) : 1) * (1 - smooth((fall - 6) / 3)), (id === 9 ? ring(f, L, 0.2, 3, 0.9) + (1 - u) * 1.2 : 0) + 0.06 * (i - 1.5) - 1.1 * sl, VOICE[[2, 0, 4, 6][i]]); }
    }
    if (id === 12) { this.babble(12, f, "bean", BEAT.burst + 3, 2.4, 20, 1, 0.42, 0.5, 0.09); this.joy([0, 1.75, -0.35], f, BEAT.burst, 26, 0.85, 0.75, 22, 0.11, 7, 0.3); }
    if (id === 15) this.joy([400, 2.2, -0.62], f, BEAT.baby + 1, 22, 1.0, 0.75, 26, 0.12, 5, 0.2);
    if (id === 17) this.joy([0.1, 1.7, -0.5], f, BEAT.parent, 24, 0.8, 1.2, 25, 0.11, 6, 0.3);
    if (id === 19) this.babble(19, f, "knight", BEAT.melt2 + 1, 1.6, 16, 1, 0.35, 0.4, 0.1);
    if (id === 20) { for (const [q, s] of [[803, 11], [811, 12], [818, 13]] as [number, number][]) this.joy([-0.05, 2.05, -0.5], f, q, 22, 0.95, 1.1, 24, 0.13, s, 0.3); }
    void k1; this.m.forEach((m, i) => { m.count = this.n[i]; m.visible = this.n[i] > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
}
