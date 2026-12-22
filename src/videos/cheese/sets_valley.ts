// OWNER: agent a (sets). THE ALPINE LEDGE: meadow, the letters' bank, the goat's two broad boulders, the wide dairy hut with its stone roof (right shoulder), bushes, grass tufts, flower cushions (all lower
// than a shoe near people), the broad grass KNOLL behind the cast (calm, wide). No posts, fences, trunks or paths.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { sph } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { hm, heightGrid, spread, sm } from "./sets_mat";
import { landMat, meadowMat, grassMat, sunPatch, WIND } from "./sets_ground";
import { ramp, blades, clump, blossom, bush, mixH } from "./sets_cekit";
import { CE_PAL as P, HUT, ROCK_F, ROCK_B, BANK_Z, V3, terrAt, hash2, clockOf } from "./story";
/** a broad faceted boulder: a squashed low-poly drum with a flat top at `top` (radii rx, rz) */
export const boulder = (rx: number, rz: number, top: number, seed: number, c0: string, c1: string) => {
  const N = 9, ring: [number, number][] = [[1.1, -0.12], [1.12, 0.38], [1.0, 0.78], [0.84, 1]], V = ring.map(([r, y], j) => Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.2832 + 0.2 * (hash2(i, seed + j) - 0.5) + j * 0.12, q = r * (1 + 0.12 * (hash2(i + 5, seed) - 0.5)); return new THREE.Vector3(Math.cos(a) * rx * q, y * top + (j === 1 || j === 2 ? 0.08 * top * (hash2(i, seed + 7 * j) - 0.5) : 0), Math.sin(a) * rz * q); }));
  const pos: number[] = [], col: number[] = [], A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), tri = (a: THREE.Vector3, b: THREE.Vector3, d: THREE.Vector3, k: number) => { for (const v of [a, b, d]) pos.push(v.x, v.y, v.z); c.copy(A).lerp(Z, k); for (let i = 0; i < 3; i++) col.push(c.r, c.g, c.b); };
  for (let j = 0; j < 3; j++) for (let i = 0; i < N; i++) { const a = V[j][i], b = V[j][(i + 1) % N], d = V[j + 1][i], e = V[j + 1][(i + 1) % N], k = 0.15 + 0.22 * j + 0.3 * hash2(i, j + seed); tri(a, d, b, k); tri(b, d, e, k + 0.08); }
  // the table: a ring of low facets round a calm middle, each a touch lighter or cooler
  const mid = new THREE.Vector3(0, top, 0), M = Array.from({ length: N }, (_, i) => { const a = ((i + 0.6) / N) * 6.2832, q = 0.42 + 0.16 * hash2(i, seed + 31); return new THREE.Vector3(Math.cos(a) * rx * q, top, Math.sin(a) * rz * q); }); for (let i = 0; i < N; i++) { const n = (i + 1) % N; tri(V[3][i], M[i], V[3][n], 0.74 + 0.2 * hash2(i, seed + 32)); tri(V[3][n], M[i], M[n], 0.84 + 0.16 * hash2(i, seed + 33)); tri(M[i], mid, M[n], 0.93 + 0.07 * hash2(i, seed + 34)); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
};
/** THE KNOLL: a broad soft grass hump that carries ROCK_B (calm + wide behind the heads); its front ends 0.7 m behind the cast */
const KN: [number, number, number, number, number] = [0.42, -1.95, 2.3, 1.2, 0.5];   // x, z, rx, rz, h
const G = (x: number, z: number) => { const d = Math.hypot((x - KN[0]) / KN[2], (z - KN[1]) / KN[3]); return terrAt(x, z) + KN[4] * sm((1 - d) / 0.85); };
/** drifts of wild flowers: [x, z, spread, clumps, petal, petal] */
const DRIFTS: [number, number, number, number, number, number][] = [[-1.75, -1.5, 0.5, 6, 1, 0], [-2.5, -3.2, 0.7, 8, 2, 0], [1.75, -1.25, 0.42, 5, 3, 0], [2.4, -2.9, 0.7, 8, 1, 2], [-0.95, -3.5, 0.6, 6, 3, 4], [1.15, -3.7, 0.6, 6, 2, 0], [-1.9, -4.75, 0.55, 6, 1, 0], [2.1, -5.0, 0.6, 7, 4, 0], [0.2, -4.7, 0.5, 5, 0, 2], [-3.6, -5.7, 0.7, 8, 3, 1], [3.7, -5.6, 0.7, 8, 0, 1], [-2.7, -7.6, 0.6, 6, 2, 1], [2.7, -7.7, 0.6, 6, 1, 3], [-1.15, 0.9, 0.3, 3, 0, 2], [1.75, 0.8, 0.35, 3, 2, 0], [-3.3, -0.8, 0.6, 6, 4, 0], [3.3, -1.0, 0.6, 6, 0, 1]];
export class ValleyShell {
  root = new THREE.Group();
  update(f: number) { WIND.value = clockOf(f) / 30; }
  constructor() {
    const m = landMat(), b = new Bat(), fb = new Bat(), fm = hm("ceFl", { vertexColors: true });
    const xs = spread(6, 0.16, 26, 1.12, 1.6), zs: number[] = []; for (let z = 5; z > -10; z -= 0.16) zs.push(z); for (let z = -10; z > -24; z -= 0.3) zs.push(z);
    const A = new THREE.Color(P.grass), D = new THREE.Color(P.grassLo), H = new THREE.Color(P.grassHi), gr = new THREE.Mesh(heightGrid(xs, zs, (x, z) => Math.max(-40, G(x, z)), (x, z, y, c) => { c.copy(A).lerp(D, 0.3 * hash2(Math.floor(z * 2), 3)).lerp(H, Math.max(0, Math.min(0.42, y * 0.3 + 0.12 * Math.sin(x * 1.3 + z)))); if (y < -0.4) c.set(P.rock).lerp(D, 0.45); }), meadowMat()); gr.receiveShadow = true; gr.frustumCulled = false; this.root.add(gr);
    // the goat's boulders: broad, low, bedded in the grass, a few flat moss pads
    for (const [R, rx, rz, s] of [[ROCK_F, 0.5, 0.4, 3], [ROCK_B, 0.72, 0.42, 8]] as [V3, number, number, number][]) { b.add(boulder(rx, rz, R[1], s, P.rockLo, "#e6d8dc"), m, TRS(R[0], 0, R[2])); for (let i = 0; i < 16; i++) { const a = i * 0.62 + s, q = 0.72 + 0.14 * hash2(i, s); if (Math.sin(a) > 0.2 || hash2(i, s + 3) > 0.6) continue; fb.add(sph(0.04 + 0.025 * hash2(i, s + 5), 0, 0, 0, 1.6, 0.16, 1, 10), fm, TRS(R[0] + Math.cos(a) * rx * q, R[1] + 0.002, R[2] + Math.sin(a) * rz * q), ["#a9cf86", "#8fc07a", "#c3d8a0"][i % 3]); } }
    for (const [x, z, rx, t, s] of [[-2.9, -2.6, 0.95, 0.5, 4], [3.2, -2.4, 0.9, 0.42, 9], [-4.6, -5.4, 1.5, 0.95, 12], [-3.5, -7.7, 1.2, 0.6, 15], [5.6, -6.4, 1.4, 0.75, 18]]) b.add(boulder(rx, rx * 0.8, t, s, P.rockLo, "#e0d2dc"), m, TRS(x, G(x, z) - 0.06, z, s));
    // THE DAIRY HUT: wide, low, solid: a stone base, warm log walls, shutters, flower boxes, glowing windows, a broad slab roof with round stones on it
    { const M = TRS(HUT[0], terrAt(HUT[0], HUT[2]) - 0.05, HUT[2], -0.32), at = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => MM(M, TRS(x, y, z, ry, rx, rz));
      for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) b.rbox(m, 0.72, 0.3, 2.9 - 0.02 * i, 0.09, at(-1.83 + i * 0.74 + (j ? 0.12 : -0.1), 0.15 + 0.3 * j, 0), mixH(P.stoneDk, "#d8cbd6", 0.25 + 0.6 * hash2(i, j + 4)), 3);
      for (let i = 0; i < 5; i++) b.rbox(m, 4.16, 0.32, 2.66, 0.13, at(0, 0.74 + 0.3 * i, 0), i % 2 ? P.wood : mixH(P.wood, P.woodHi, 0.55), 3);
      b.rbox(m, 1.02, 1.4, 0.14, 0.1, at(-0.95, 1.05, 1.36), "#ffe6c2", 3); b.rbox(m, 0.8, 1.18, 0.18, 0.08, at(-0.95, 1.0, 1.37), "#2f9a90", 3); for (const q of [0, 1]) b.rbox(m, 0.6, 0.42, 0.2, 0.06, at(-0.95, 0.74 + 0.54 * q, 1.38), "#48c0ae", 3);
      for (const x of [0.62, 1.52]) { b.rbox(m, 0.6, 0.66, 0.14, 0.08, at(x, 1.36, 1.36), "#fff0d8", 3); b.rbox(fm, 0.44, 0.48, 0.16, 0.06, at(x, 1.36, 1.37), "#ffd45e", 3); b.rbox(m, 0.44, 0.05, 0.18, 0.02, at(x, 1.36, 1.37), "#fff0d8"); b.rbox(m, 0.82, 0.22, 0.3, 0.07, at(x, 0.93, 1.46), "#8a4630", 3);
        for (let k = 0; k < 7; k++) { const p = new THREE.Vector3(x - 0.33 + k * 0.11, 1.09 + 0.05 * (k % 2), 1.6).applyMatrix4(M); blossom(fb, fm, [p.x, p.y, p.z], 0.062, P.petals[[1, 0, 2, 1, 0, 1, 2][k]]); } }
      for (const s of [-1, 1]) { b.rbox(m, 5.1, 0.17, 2.15, 0.07, at(0, 2.62, s * 0.92, 0, s * 0.42), P.stoneDk, 3); for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) b.rbox(m, 0.76, 0.1, 0.78, 0.045, at(-2.2 + i * 0.735 + (r % 2 ? 0.12 : -0.1), 2.98 - 0.27 * r - 0.02 * (i % 2), s * (0.32 + 0.62 * r), 0, s * 0.45), mixH(P.stoneDk, "#cfc0de", 0.15 + 0.6 * hash2(i + 9 * r, s + 2)), 2);
        for (let i = 0; i < 5; i++) b.add(ramp(sph(0.19, 0, 0, 0, 1.3, 0.6, 1, 14), MM(M, TRS(-1.9 + i * 0.95 + 0.2 * hash2(i, s), 2.66 - 0.1 * (i % 2), s * (1.25 + 0.2 * (i % 2)), 0)), P.stoneDk, P.rockHi), m); } for (const x of [-1, 1]) b.add(new THREE.CylinderGeometry(1.36, 1.36, 0.12, 3), m, MM(M, TRS(x * 2.0, 2.2, 0, 0, 0, Math.PI / 2, [0.55, 1, 1])), mixH(P.wood, P.woodHi, 0.3));
      b.rbox(m, 1.0, 0.75, 0.8, 0.1, at(1.2, 3.12, -0.2), mixH(P.stone, "#e8dce0", 0.4), 3); }
    for (const [x, z, s, c] of [[-3.3, -4.0, 0.7, 1], [3.6, -3.9, 0.7, 3], [6.6, -9.4, 1.1, 0], [3.0, -9.6, 0.62, 2], [-5.2, -3.2, 0.9, 2], [5.2, -3.1, 0.9, 1], [-3.0, -8.9, 0.7, 0], [-4.4, -7.6, 0.8, 1]]) bush(b, m, x, G(x, z), z, s, "#1f7a4e", P.grassHi, P.petals[c], fb, fm);
    // THE GRASS: tapered blades, denser + longer where the sun lies, short near the cast and at the letters' feet
    const pos: number[] = [], cl: number[] = [], uv: number[] = [], lo = new THREE.Color("#1f8148"), h1 = new THREE.Color("#a8de52"), h2 = new THREE.Color("#5cc055"), hc = new THREE.Color();
    for (let i = 0; i < 4200; i++) { const q = hash2(i, 1), x = (q - 0.5) * (6.4 + 5 * hash2(i, 4)), z = -9.4 + 10.6 * Math.pow(hash2(i, 2), 0.85), near = Math.hypot((x - 0.3) / 1.5, z) < 0.75, L = z < BANK_Z + 0.75 && z > BANK_Z - 0.6 && Math.abs(x) < 2.5, inR = (R: V3, a: number, c: number) => Math.hypot((x - R[0]) / a, (z - R[2]) / c) < 1; if (inR(ROCK_F, 0.56, 0.46) || inR(ROCK_B, 0.8, 0.5)) continue; const s = sunPatch(x, z); blades(pos, cl, uv, x, G(x, z), z, (near ? 0.055 : L ? 0.07 : 0.1 + 0.075 * hash2(i, 3)) * (0.8 + 0.35 * s), i, near ? 4 : 6, lo, hc.copy(h2).lerp(h1, 0.25 + 0.75 * s)); }
    const gg = new THREE.BufferGeometry(), up = new Float32Array(pos.length); for (let i = 1; i < up.length; i += 3) up[i] = 1; gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); gg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); gg.setAttribute("normal", new THREE.BufferAttribute(up, 3)); const gm = new THREE.Mesh(gg, grassMat()); gm.receiveShadow = true; gm.frustumCulled = false; gm.layers.set(NOINK); this.root.add(gm);
    // flowers stand together in drifts, never a carpet of single dots
    DRIFTS.forEach(([x, z, r, n, c, d], j) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + j, q = r * Math.sqrt((i + 0.3) / n), X = x + Math.cos(a) * q * 1.5, Z = z + Math.sin(a) * q * 0.7; clump(b, m, fb, fm, G, X, Z, P.petals[i % 3 === 2 ? d : c], 6, j * 20 + i, z > -2 ? 0.4 : 0.52, "#238a50", "#bfe867"); } });
    b.build(this.root, true); fb.build(this.root, false, NOINK);
  }
}
