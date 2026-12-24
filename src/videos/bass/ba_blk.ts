// OWNER: lead (sets). The building kit of "Bass": big calm stone blocks with a soft edge, baked height gradients, broad flat leaves, sign panels.
import * as THREE from "three";
import { Bat, TRS } from "./ba_bat";
import { landMat, cleanMat } from "./ba_mat";
import { rbox } from "./ba_pkit";
import { ramp, mixH } from "./ba_skit";
import { hash2 } from "./story";
export type Rmp = [string, string];
/** one rounded block from corner to corner with a height gradient */
export const blk = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: Rmp, r = 0.05, m: THREE.Material = landMat()) => B.add(ramp(rbox(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), r, 3), TRS((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), c[0], c[1]), m);
/** a wall of a few BIG blocks (rows x cols, every other row shifted) with one long gradient over the whole height; gap = the joint */
export const courses = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, rows: number, cols: number, c: Rmp, o: { gap?: number; r?: number; seed?: number; m?: THREE.Material; joint?: string } = {}) => {
  const gap = o.gap ?? 0.03, H = (y1 - y0) / rows, W = (x1 - x0) / cols, sd = o.seed ?? 1; blk(B, x0 + gap, x1 - gap, y0 + gap, y1 - gap, z0 - gap * 1.5, z1, [o.joint ?? mixH(c[0], "#5a2a4a", 0.35), o.joint ?? mixH(c[1], "#5a2a4a", 0.3)], 0.01, o.m);
  for (let j = 0; j < rows; j++) { const off = j % 2 ? 0.5 : 0, n = cols + (off ? 1 : 0); for (let i = 0; i < n; i++) { const a = Math.max(x0, x0 + (i - off) * W), b = Math.min(x1, x0 + (i - off + 1) * W); if (b - a < 0.05) continue; const k = 0.1 * (hash2(i + sd * 3.7, j + sd) - 0.5), ya = y0 + j * H, u0 = j / rows, u1 = (j + 1) / rows, sh = (q: string) => mixH(q, k > 0 ? "#fff2c8" : "#a04a5a", Math.abs(k) * 1.6); blk(B, a + gap / 2, b - gap / 2, ya + gap / 2, ya + H - gap / 2, z0, z1 + 0.02, [sh(mixH(c[0], c[1], u0)), sh(mixH(c[0], c[1], u1))], o.r ?? 0.06, o.m); } }
};
/** THE BROAD FLAT LEAF: as wide as it is long, a blunt tip, slightly folded along a pale middle; lies in the xz plane, stem at the origin, tip toward +z, length 1 */
let LEAF: THREE.BufferGeometry | null = null;
const leafGeo = () => {
  if (LEAF) return LEAF; const P: number[] = [], C: number[] = [], N = 26, M = 8, hw = (u: number) => 0.52 * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, u * 0.985 + 0.015), 0.66)), 0.72), pt = (i: number, j: number): [number, number, number] => { const u = i / N, v = (j / M) * 2 - 1, w = hw(u); return [v * w, 0.09 * Math.abs(v) * w * 2 + 0.16 * Math.sin(u * 2.4) - 0.1 * v * v * w, u]; };
  const put = (i: number, j: number) => { const p = pt(i, j), v = Math.abs((j / M) * 2 - 1); P.push(...p); const k = v < 0.08 ? 1.45 : 0.86 + 0.2 * v; C.push(k, k, k * (v < 0.08 ? 0.9 : 1)); };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { put(i, j); put(i + 1, j); put(i + 1, j + 1); put(i, j); put(i + 1, j + 1); put(i, j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); LEAF = g; return g;
};
let LFM: THREE.Material | null = null; const leafMat = () => { if (!LFM) { LFM = cleanMat().clone(); const src = cleanMat(); LFM.onBeforeCompile = (s, r) => { src.onBeforeCompile.call(LFM as THREE.Material, s, r); s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.85;"); }; LFM.customProgramCacheKey = () => "baLeafDS"; LFM.side = THREE.DoubleSide; } return LFM; };
/** a leaf of length L from the point p, toward az (deg, 0 = +z), lifted by el (deg) */
export const leaf = (B: Bat, p: [number, number, number], L: number, az: number, el: number, col: string, w = 1, roll = 0) => {
  const g = leafGeo().clone(), c = g.getAttribute("color") as THREE.BufferAttribute, K = new THREE.Color(col); for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * K.r, c.getY(i) * K.g, c.getZ(i) * K.b);
  B.add(g, leafMat(), new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler((-el * Math.PI) / 180, (az * Math.PI) / 180, (roll * Math.PI) / 180, "YXZ")), new THREE.Vector3(L * w, L, L)));
};
export const GREENS = ["#3cb84e", "#2aa060", "#6cd040", "#229078", "#a0e040"];
/** a low clump of broad leaves fanning out over an edge */
export const clump = (B: Bat, p: [number, number, number], L: number, n: number, az0: number, az1: number, el: number, seed: number) => { for (let i = 0; i < n; i++) { const h = (q: number) => hash2(seed + i * 1.7, q), u = n > 1 ? i / (n - 1) : 0.5; leaf(B, [p[0] + 0.12 * L * (h(1) - 0.5), p[1] - 0.05 * L * h(5), p[2] + 0.12 * L * (h(2) - 0.5)], L * (0.75 + 0.4 * h(3)), az0 + (az1 - az0) * u + 14 * (h(4) - 0.5), el * (0.5 + 0.9 * h(6)), GREENS[Math.floor(h(7) * GREENS.length)], 1.05, 24 * (h(8) - 0.5)); } };
