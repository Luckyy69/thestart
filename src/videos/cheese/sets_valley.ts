// OWNER: agent a (sets). THE ALPINE LEDGE: meadow, the letters' bank, the goat's two broad boulders, the wide dairy hut with its stone roof (right shoulder), bushes, grass tufts, flower cushions (all lower
// than a shoe near people). No posts, fences, trunks or paths.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { sph } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { hm, heightGrid, spread } from "./sets_mat";
import { landMat, meadowMat } from "./sets_ground";
import { ramp, tuft, clump, bush, mixH } from "./sets_cekit";
import { CE_PAL as P, HUT, ROCK_F, ROCK_B, BANK_Z, V3, terrAt, hash2 } from "./story";
/** a broad faceted boulder: a squashed low-poly drum with a flat top at `top` (radii rx, rz) */
export const boulder = (rx: number, rz: number, top: number, seed: number, c0: string, c1: string) => {
  const N = 9, ring: [number, number][] = [[1.1, -0.12], [1.12, 0.38], [1.0, 0.78], [0.84, 1]], V = ring.map(([r, y], j) => Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.2832 + 0.2 * (hash2(i, seed + j) - 0.5) + j * 0.12, q = r * (1 + 0.12 * (hash2(i + 5, seed) - 0.5)); return new THREE.Vector3(Math.cos(a) * rx * q, y * top + (j === 1 || j === 2 ? 0.08 * top * (hash2(i, seed + 7 * j) - 0.5) : 0), Math.sin(a) * rz * q); }));
  const pos: number[] = [], col: number[] = [], A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), tri = (a: THREE.Vector3, b: THREE.Vector3, d: THREE.Vector3, k: number) => { for (const v of [a, b, d]) pos.push(v.x, v.y, v.z); c.copy(A).lerp(Z, k); for (let i = 0; i < 3; i++) col.push(c.r, c.g, c.b); };
  for (let j = 0; j < 3; j++) for (let i = 0; i < N; i++) { const a = V[j][i], b = V[j][(i + 1) % N], d = V[j + 1][i], e = V[j + 1][(i + 1) % N], k = 0.15 + 0.22 * j + 0.3 * hash2(i, j + seed); tri(a, d, b, k); tri(b, d, e, k + 0.08); }
  const mid = new THREE.Vector3(0, top, 0); for (let i = 0; i < N; i++) tri(V[3][i], mid, V[3][(i + 1) % N], 1);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
};
export class ValleyShell {
  root = new THREE.Group();
  constructor() {
    const m = landMat(), b = new Bat(), fb = new Bat(), fm = hm("ceFl", { vertexColors: true }), G = terrAt;
    const xs = spread(6, 0.16, 26, 1.12, 1.6), zs: number[] = []; for (let z = 5; z > -10; z -= 0.16) zs.push(z); for (let z = -10; z > -24; z -= 0.3) zs.push(z);
    const A = new THREE.Color(P.grass), D = new THREE.Color(P.grassLo), H = new THREE.Color(P.grassHi), gr = new THREE.Mesh(heightGrid(xs, zs, (x, z) => Math.max(-40, G(x, z)), (_x, z, y, c) => { c.copy(A).lerp(D, 0.35 * hash2(Math.floor(z * 2), 3)).lerp(H, Math.max(0, Math.min(0.5, y * 0.35))); if (y < -0.4) c.set(P.rock).lerp(D, 0.45); }), meadowMat()); gr.receiveShadow = true; gr.frustumCulled = false; this.root.add(gr);
    // the goat's boulders
    for (const [R, rx, rz, s] of [[ROCK_F, 0.44, 0.36, 3], [ROCK_B, 0.5, 0.36, 8]] as [V3, number, number, number][]) { b.add(boulder(rx, rz, R[1], s, P.rockLo, P.rockHi), m, TRS(R[0], 0, R[2])); for (let i = 0; i < 9; i++) fb.add(sph(0.05, 0, 0, 0, 1.6, 0.14, 1, 10), fm, TRS(R[0] + (hash2(i, s) - 0.5) * rx * 1.3, R[1] + 0.004, R[2] + (hash2(i, s + 2) - 0.5) * rz * 1.3), ["#8fd46a", "#5fae5c"][i % 2]); }
    for (const [x, z, rx, t, s] of [[-2.9, -2.6, 0.9, 0.62, 4], [3.1, -2.5, 0.8, 0.5, 9], [-4.6, -5.4, 1.4, 1.1, 12], [-3.4, -7.6, 1.1, 0.8, 15], [5.6, -6.4, 1.3, 0.9, 18]]) b.add(boulder(rx, rx * 0.8, t, s, P.rockLo, P.rockHi), m, TRS(x, G(x, z) - 0.05, z, s));
    // THE DAIRY HUT: wide, low, solid: a stone base, warm log walls, round-cornered window + door panels, a broad slab roof with round stones on it
    { const M = TRS(HUT[0], G(HUT[0], HUT[2]) - 0.05, HUT[2], -0.32), at = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => MM(M, TRS(x, y, z, ry, rx, rz)); b.rbox(m, 4.4, 0.6, 2.9, 0.12, at(0, 0.3, 0), P.stone, 3);
      for (let i = 0; i < 5; i++) b.rbox(m, 4.16, 0.32, 2.66, 0.13, at(0, 0.74 + 0.3 * i, 0), i % 2 ? P.wood : mixH(P.wood, P.woodHi, 0.45), 3); b.rbox(m, 1.0, 1.35, 0.14, 0.12, at(-0.95, 1.05, 1.36), P.woodDk, 3); b.rbox(m, 0.8, 1.15, 0.16, 0.1, at(-0.95, 1.0, 1.37), "#4fae8c", 3); for (const x of [0.55, 1.5]) { b.rbox(m, 0.74, 0.66, 0.14, 0.1, at(x, 1.32, 1.36), "#fff0d8", 3); b.rbox(m, 0.56, 0.48, 0.16, 0.08, at(x, 1.32, 1.37), "#ffc45a", 3); b.rbox(m, 0.8, 0.2, 0.26, 0.08, at(x, 0.92, 1.44), "#ff5f6a", 3); }
      for (const s of [-1, 1]) { b.rbox(m, 5.1, 0.17, 2.15, 0.07, at(0, 2.62, s * 0.92, 0, s * 0.42), P.stoneDk, 3); for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) b.add(ramp(sph(0.2, 0, 0, 0, 1.25, 0.62, 1, 14), MM(M, TRS(-2.1 + i * 0.84 + 0.16 * hash2(i, k), 2.86 - k * 0.42, s * (0.58 + k * 0.92), 0)), P.stoneDk, P.rockHi), m); } for (const x of [-1, 1]) b.add(new THREE.CylinderGeometry(1.36, 1.36, 0.12, 3), m, MM(M, TRS(x * 2.0, 2.2, 0, 0, 0, Math.PI / 2, [0.55, 1, 1])), mixH(P.wood, P.woodHi, 0.3)); }
    for (const [x, z, s, c] of [[-3.3, -4.0, 0.7, 1], [3.6, -3.9, 0.7, 3], [6.6, -9.4, 1.1, 0], [3.0, -9.4, 0.6, 2], [-5.2, -3.2, 0.9, 2], [5.2, -3.1, 0.9, 1]]) bush(b, m, x, G(x, z), z, s, P.grassLo, P.grassHi, P.petals[c], fb, fm);
    // soft tufts + flower cushions: the front stage only low ones, richer toward the edge
    for (let i = 0; i < 120; i++) { const x = -5 + 10 * hash2(i, 1), z = -7.8 + 9.4 * hash2(i, 2); if (Math.hypot(x - 0.2, z) < 0.95 || (z < BANK_Z + 0.6 && z > BANK_Z - 0.7 && Math.abs(x) < 2.4)) continue; tuft(fb, fm, x, G(x, z), z, 0.1 + 0.07 * hash2(i, 3), i, 4, "#238a50", "#bfe867"); }
    for (let i = 0; i < 40; i++) { const x = -4.6 + 9.2 * hash2(i, 11), z = -5.2 + 6.0 * hash2(i, 12); if (Math.hypot(x - 0.3, z) < 1.25) continue; clump(b, m, fb, fm, G, x, z, P.petals[i % 5], 6, i, 0.5, "#238a50", "#bfe867"); }
    b.build(this.root, true); fb.build(this.root, false, NOINK);
  }
}
