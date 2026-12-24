// OWNER: lead. JOY YOU CAN SEE: chunky square hearts, stars and flat paper confetti. Every piece is BORN small, rides its own round path and SHRINKS away: nothing blinks, nothing crosses a face. Pure function of (id, f).
import * as THREE from "three";
import { rbox, extrude } from "./bt_pkit";
import { blockMat } from "./bt_mat";
import { V3, CONF, BEAT, GALA, PAPER, GCHAIR, SHOTS, JUDGE, RIVAL, hash2, smooth, inBox } from "./story";
import { headW } from "./bt_cast";
type K = 0 | 1 | 2; const N = [160, 90, 60];
const heart = () => { const s = new THREE.Shape(), u = 0.2; [[-1.5, 2], [-0.5, 2], [-0.5, 1.2], [0.5, 1.2], [0.5, 2], [1.5, 2], [1.5, 1.2], [2.5, 1.2], [2.5, -0.4], [1.6, -0.4], [1.6, -1.4], [0.7, -1.4], [0.7, -2.3], [-0.7, -2.3], [-0.7, -1.4], [-1.6, -1.4], [-1.6, -0.4], [-2.5, -0.4], [-2.5, 1.2], [-1.5, 1.2]].forEach(([x, y], q) => (q ? s.lineTo(x * u, y * u) : s.moveTo(x * u, y * u))); s.closePath(); return extrude(s, 0.26, 0.035, 2); };
const star = () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.28 : 0.5; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return extrude(s, 0.24, 0.04, 3); };
const RED = ["#ff3f6a", "#ff6ab0", "#ff5a4a"];
export class Quads {
  root = new THREE.Group(); private m: THREE.InstancedMesh[]; private n = [0, 0, 0]; private yaw = 0; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private c = new THREE.Color();
  constructor() { this.m = [rbox(1, 1, 0.1, 0.03, 2), heart(), star()].map((g, i) => { const m = new THREE.InstancedMesh(g, blockMat(), N[i]); m.frustumCulled = false; m.castShadow = false; m.setColorAt(0, new THREE.Color("#fff")); this.root.add(m); return m; }); }
  private put(k: K, p: V3, s: number, rz: number, col: string, ry = 0, rx = 0) { if (s < 0.034 || this.n[k] >= N[k]) return; const i = this.n[k]++; this.M.compose(new THREE.Vector3(...p), this.q.setFromEuler(this.e.set(rx, ry + this.yaw, rz, "YXZ")), new THREE.Vector3(s, s, s)); this.m[k].setMatrixAt(i, this.M); this.m[k].setColorAt(i, this.c.set(col)); }
  /** hearts float up out of the crown of a head to both sides: born every st frames from f0 to f1 */
  private hearts(id: number, f: number, who: "bean" | "mini", f0: number, f1: number, st: number, s: number, reach = 0.42, up = 0.62, L = 24, side = 0) { for (let j = 0; f0 + j * st <= Math.min(f, f1); j++) { const b = f0 + j * st, g = f - b; if (g >= L) continue; const h = (q: number) => hash2(j + 5, q), d = side || (j % 2 ? 1 : -1), m = headW(id, b / 30, who, 0.75 * d, -0.95), u = g / L, e = 1 - Math.pow(1 - u, 1.7); this.put(1, [m[0] + Math.cos(this.yaw) * d * (0.05 + reach * (0.4 + 0.7 * h(1)) * e), m[1] + 0.05 + up * (0.7 + 0.5 * h(2)) * Math.pow(u, 1.15), m[2] - Math.sin(this.yaw) * d * (0.05 + reach * (0.4 + 0.7 * h(1)) * e)].map((v, i) => v - [Math.sin(this.yaw), 0, Math.cos(this.yaw)][i] * (0.2 + 0.06 * h(3))) as V3, s * (0.75 + 0.5 * h(4)) * smooth((g + 0.8) / 4) * (1 - smooth((u - 0.55) / 0.45)), 0.25 * Math.sin(g * 0.25 + j), RED[j % 3], 0.3 * Math.sin(j)); } }
  /** a joyful burst: up in a fan with a gap in the middle, then gently down, shrinking */
  private joy(c: V3, f: number, f0: number, n: number, rx: number, ry: number, L: number, s: number, seed: number, dz = 0.5, gap = 0, kinds: [number, number] = [0.42, 0.76]) { const g0 = f - f0; if (g0 < 0) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(j + seed * 9, q), g = g0 - 3 * h(1), life = L * (0.7 + 0.3 * h(2)); if (g < 0 || g >= life) continue; const u = g / life, e = 1 - Math.pow(1 - u, 2.2), a0 = (j / n) * 2 - 1 + 0.12 * (h(3) - 0.5), a = Math.sign(a0) * (gap + (1 - gap) * Math.abs(a0)), k: K = h(4) < kinds[0] ? 0 : h(4) < kinds[1] ? 1 : 2; this.put(k, [c[0] + a * rx * (gap + (1 - gap) * e), c[1] + ry * (0.55 + 0.6 * h(5)) * (1 - 0.45 * a0 * a0) * e - 0.25 * u * u, c[2] - dz * h(6)], s * (k ? 1.35 : 0.8) * (0.7 + 0.6 * h(7)) * smooth((g + 0.6) / 4) * (1 - smooth((u - 0.6) / 0.4)), 0.5 * Math.sin(g * 0.16 + j), k === 1 ? RED[j % 3] : k === 2 ? ["#ffd23c", "#fff0a0"][j % 2] : CONF[j % 8], k ? 0 : 0.8 * Math.sin(g * 0.2 + j), k ? 0 : 0.7 * Math.sin(g * 0.17 + 2 * j)); } }
  /** soft confetti rain behind the heads (two slow bands) */
  private rain(o: V3, f: number, f0: number, n: number, w: number, top: number, bot: number, s: number, stars = 0.2) { for (let j = 0; j < n; j++) { const h = (q: number) => hash2(j + 31, q), P = 70 + 30 * h(1), t0 = f0 + 16 * h(2), g = f - t0; if (g < 0) continue; const u = (g / P) % 1, y = top - (top - bot) * u, k: K = h(6) < stars ? 2 : 0; this.put(k, [o[0] + (h(3) - 0.5) * w + 0.08 * Math.sin(g * 0.1 + j), o[1] + y, o[2] - 0.8 * h(4)], s * (k ? 1.3 : 1) * (0.7 + 0.6 * h(5)) * smooth(u * 8) * (1 - smooth((u - 0.85) / 0.15)) , 0.6 * Math.sin(g * 0.08 + j), k ? ["#ffd23c", "#fff0a0"][j % 2] : CONF[j % 8], 0.9 * Math.sin(g * 0.11 + j), 0.6 * Math.sin(g * 0.09 + 2 * j)); } }
  update(id: number, f: number) {
    this.n = [0, 0, 0]; this.yaw = (({ 4: -60, 6: 58, 19: -60, 20: 48, 23: 48 } as Record<number, number>)[id] ?? 0) * Math.PI / 180; const pl = SHOTS[id - 1].place;
    if (id === 1) this.hearts(1, f, "bean", BEAT.lastSlam + 2, 22, 3, 0.085);
    if (id === 5) this.hearts(5, f, "bean", BEAT.built + 1, 145, 3.4, 0.1, 0.3); if (id === 6) { this.hearts(6, f, "bean", 134, 158, 5, 0.09, 0.2, 0.62, 24, -1); this.hearts(6, f, "bean", BEAT.love, 176, 2.2, 0.13, 0.26, 0.52, 24, -1); }
    if (id === 14) { this.joy([PAPER[0], 1.9, -0.75], f, BEAT.price23 + 2, 44, 1.5, 1.4, 30, 0.12, 3, 0.4, 0.45, [0.62, 0.8]); this.rain([PAPER[0], 0, -1.0], f, BEAT.price23 + 4, 34, 3.4, 3.5, 1.0, 0.1, 0.1); }
    if (id === 13) for (const w of ["mk0", "mk1"] as const) void w;
    if (pl === "gala" && id === 15) this.rain([GALA[0], 0, -1.5], f, 460, 16, 4.4, 4.4, 1.6, 0.14, 0.6);
    if (id === 16) this.hearts(16, f, "mini", 581, 604, 4, 0.09, 0.3); if (id === 17) { this.joy([GALA[0] + GCHAIR[0], 1.7, -1.0], f, BEAT.frameLand, 46, 1.5, 1.5, 30, 0.13, 5, 0.3, 0.3, [0.3, 0.3]); this.rain([GALA[0], 0, -1.6], f, BEAT.frameLand + 2, 26, 5, 4.4, 1.2, 0.15, 0.6); }
    if (id === 18) this.hearts(18, f, "bean", 678, 688, 4, 0.09, 0.3);
    if (id === 19) for (const [u, s] of [[-0.75, 1], [0, 2], [0.75, 3]]) this.joy(inBox(RIVAL, u, 2.95, -0.5), f, BEAT.your + s, 9, 0.42, 0.75, 20, 0.12, s, 0.2, 0.3, [0, 1]);
    if (id === 20) for (const [u, s] of [[-1.12, 1], [1.12, 3]]) this.joy(inBox(JUDGE, u, 2.95, -0.35), f, 702 + s, 12, 0.5, 0.9, 27, 0.12, s, 0.2, 0.3, [0, 1]);
    if (id === 22) this.hearts(22, f, "bean", BEAT.proud, 827, 1, 0.16, 0.8, 0.95, 16); if (id === 24) this.hearts(24, f, "bean", 829, 838, 1.5, 0.1, 0.4, 0.5, 14);
    this.m.forEach((m, i) => { m.count = this.n[i]; m.visible = this.n[i] > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
}
