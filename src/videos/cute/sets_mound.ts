// OWNER: agent a (sets). THE MOUND everybody stands behind: a sculpted snow heap. Flat round top (story MOUND_TOP: the chick's toes), overlapping wind drifts down the front, a painted snow
// skin (crystals, a winding trail of tiny three-toed footprints that ends at the chick), small ice pebbles, and round glints that twinkle in the shade.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { V3, MOUND_C, MOUND_TOP, CHICK_ICE, hash2, k1 } from "./story";
import { vn, sm } from "./sets_mat";
import { clearMat, dome, smax } from "./sets_cukit";
const RX = 0.98, RB = 0.5, RF = 0.37, REACH = 1.9;
/** wind drifts down the front: three long unbroken waves [z, height] as functions of x (never single round lobes) */
const WV: ((x: number) => [number, number])[] = [
  (x) => [0.87 + 0.035 * Math.sin(x * 2.3 + 0.8), 0.522 + 0.02 * Math.sin(x * 2.9 + 2.2) + 0.007 * Math.sin(x * 6.1)],
  (x) => [1.06 + 0.04 * Math.sin(x * 1.9 + 3.4), 0.432 + 0.03 * Math.sin(x * 2.2 + 4.6) + 0.008 * Math.sin(x * 5.3 + 1)],
  (x) => [1.27 + 0.04 * Math.sin(x * 2.1 + 1.2), 0.3 + 0.03 * Math.sin(x * 1.8 + 0.7)],
];
/** soft fill at the sides [x, z, half width, half depth, height] */
const DR: number[][] = [[-1.25, 0.6, 0.4, 0.3, 0.46], [1.3, 0.62, 0.4, 0.3, 0.46]];
const base = (x: number, z: number) => { const w = z - MOUND_C[2], r = Math.hypot(x / RX, w / (w > 0 ? RF : RB)); return MOUND_TOP * k1(r, [[0, 1], [0.56, 1], [0.8, 0.945], [0.93, 0.78], [1.03, 0.52], [1.16, 0.2], [1.4, 0.03], [1.8, -0.06]]); };
const driftY = (x: number, z: number) => { let y = -0.1; for (const [a, c, w, d, h] of DR) { const u = (x - a) / w, v = (z - c) / d; y = Math.max(y, h * Math.exp(-u * u * 1.1 - v * v * (v > 0 ? 1.3 : 0.8)) - 0.02); } for (const w of WV) { const [c, h] = w(x), v = (z - c) / 0.095; y = Math.max(y, h * Math.exp(-v * v * (v > 0 ? 1.2 : 0.8) - Math.pow(Math.abs(x) / 1.55, 6)) - 0.02); } return y; };
/** the snow surface (local to the place) */
export const moundY = (x: number, z: number) => { const b = base(x, z), f = sm((z - 0.62) / 0.2); return smax(b, driftY(x, z), 0.02) + 0.012 * f * (vn(x * 7, z * 8) - 0.5); };
// the skin: x -1.9 .. 1.9 across, s = z + (top - y) down the front (so the steep front face gets true, unstretched paint)
const SX = 3.8, S0 = -0.3, SS = 2.8, W = 3072, HH = 2264, u2 = (x: number) => ((x + SX / 2) / SX) * W, v2 = (s: number) => ((s - S0) / SS) * HH, PX = W / SX;
const sOf = (z: number, y: number) => z + (MOUND_TOP - y);
/** the trail: [x, s] from the lower left to the chick's toes, winding */
const TRAIL: [number, number][] = [[-0.7, 1.66], [-0.6, 1.53], [-0.46, 1.43], [-0.34, 1.32], [-0.27, 1.19], [-0.29, 1.05], [-0.36, 0.92], [-0.34, 0.79], [-0.25, 0.7], [-0.15, 0.62]];
const skin = () => ctex("cuMound", W, HH, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, HH);
  // crystals: small round grains, white + pale blue + a few turquoise
  for (let i = 0; i < 2100; i++) { const x = r() * W, y = v2(0.45) + r() * (HH - v2(0.45)), k = r(), q = 1.8 + 6.4 * k * k * k; g.globalAlpha = 0.9; g.fillStyle = i % 9 === 0 ? "#7fd8ee" : i % 3 === 0 ? "#b4bff6" : "#ffffff"; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  // the footprints: three short round toes + a small heel, pressed in (blue) with a white lower lip
  TRAIL.forEach(([x, s], i) => { const n = TRAIL[Math.min(TRAIL.length - 1, i + 1)], p = TRAIL[Math.max(0, i - 1)], a = Math.atan2(n[1] - p[1], n[0] - p[0]), sd = i % 2 ? 1 : -1, k = 0.06 * PX, sq = s < 0.95 ? 0.8 : 1;
    const draw = (c: string, o: number, m: number) => { g.save(); g.translate(u2(x) - Math.sin(a) * sd * 0.045 * PX, v2(s) + Math.cos(a) * sd * 0.045 * PX + o); g.scale(1, sq); g.rotate(a); g.fillStyle = c; for (const t of [-0.72, 0, 0.72]) { g.save(); g.rotate(t); g.beginPath(); g.ellipse(k * 0.52, 0, k * 0.42 * m, k * 0.225 * m, 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, k * 0.34 * m, 0, 7); g.fill(); g.restore(); };
    draw("#ffffff", 5, 1.25); draw("#7f90ea", 0, 1); draw("#98a8f4", 3, 0.72); });
});
let MM: THREE.MeshLambertMaterial | null = null;
export const buildMound = (b: Bat, o: V3, parent: THREE.Object3D) => {
  const H = (x: number, z: number) => moundY(x, z + MOUND_C[2]), A = new THREE.Color("#8d9cf0"), Z = new THREE.Color("#fff7fc"), Q = new THREE.Color("#9fdcf4");
  const g = dome(0, MOUND_C[2], RX * REACH, RF * REACH * 1.75, H, (x, z, y, _st, c) => { const Zz = z + MOUND_C[2], bs = base(x, Zz), dr = driftY(x, Zz), u = Math.max(0, Math.min(1, y / MOUND_TOP)), fold = Math.exp(-Math.pow((bs - dr) / 0.05, 2)) * sm((Zz - 0.6) / 0.1), n = vn(x * 3.3 + 4, Zz * 4.4);
    let cr = sm((bs - 0.53) / 0.07); for (const [a, cz, w, d, h] of DR) { const q = (x - a) / (w * 1.15), v = (Zz - cz + 0.02) / (d * (Zz > cz ? 0.75 : 0.9)); cr = Math.max(cr, Math.exp(-q * q * 1.3 - v * v) * (y > 0.5 * h ? 1 : sm(y / (0.5 * h)))); } for (const w of WV) { const [cz, h] = w(x), v = (Zz - cz + 0.02) / (0.095 * (Zz > cz ? 0.8 : 0.9)); cr = Math.max(cr, Math.exp(-v * v) * (y > 0.6 * h ? 1 : 0.4)); } const fr = sm((Zz - 0.58) / 0.14); c.copy(Z).lerp(A, Math.max(0, Math.min(1, fr * (0.74 * (1 - cr) + 0.5 * (n - 0.5) + 0.3 * (vn(x * 8 + 2, y * 13) - 0.5))))); c.lerp(A, 0.5 * fold); c.lerp(A, 0.5 * Math.exp(-Math.pow((Math.abs(x) - 0.42) / 0.26, 2) - Math.pow((Zz - 0.0) / 0.1, 2))); c.lerp(Q, 0.22 * sm((0.3 - u) / 0.3)); }, 92, 200);
  const p = g.getAttribute("position"), uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) uv.set([(p.getX(i) + SX / 2) / SX, 1 - (sOf(p.getZ(i), p.getY(i)) - S0) / SS], i * 2); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  MM ??= twoTone(new THREE.MeshLambertMaterial({ vertexColors: true, map: skin() })); const m = new THREE.Mesh(g, MM); m.position.set(...o); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; parent.add(m);
  // a small flat plate over the grid's pole (its hair-thin slivers would print an ink speck between the chick's toes)
  { const d = new THREE.CircleGeometry(0.07, 28).rotateX(-Math.PI / 2), q = d.getAttribute("position"), n = q.count, cl = new Float32Array(n * 3), v = new Float32Array(n * 2); for (let i = 0; i < n; i++) { cl.set([Z.r, Z.g, Z.b], i * 3); v.set([(q.getX(i) + SX / 2) / SX, 1 - (q.getZ(i) + MOUND_C[2] - S0) / SS], i * 2); } d.setAttribute("color", new THREE.BufferAttribute(cl, 3)); d.setAttribute("uv", new THREE.BufferAttribute(v, 2)); const e = new THREE.Mesh(d, MM); e.position.set(o[0], o[1] + MOUND_TOP + 0.0015, o[2] + MOUND_C[2]); e.receiveShadow = true; parent.add(e); }
  // ice pebbles: small flat faceted stones in loose threes, off the middle line
  const PB: number[][] = [[-0.3, 0.8, 0.042], [-0.22, 0.84, 0.028], [-0.34, 0.87, 0.022], [0.46, 0.69, 0.04], [0.55, 0.73, 0.026], [0.41, 0.74, 0.02], [0.7, 0.62, 0.036], [0.77, 0.66, 0.024], [-0.56, 0.9, 0.034], [-0.48, 0.93, 0.022], [-0.62, 0.94, 0.018], [-0.98, 0.93, 0.05], [-0.88, 1.0, 0.034], [-1.05, 1.03, 0.028], [0.66, 0.99, 0.052], [0.77, 1.07, 0.034], [0.56, 1.08, 0.026], [0.88, 0.84, 0.026], [0.95, 0.89, 0.038], [0.85, 0.92, 0.02], [1.12, 0.72, 0.05], [1.2, 0.82, 0.032], [-0.5, 1.3, 0.04], [-0.59, 1.36, 0.026], [-0.4, 1.37, 0.03]];
  PB.forEach(([x, z, r], i) => { const q = new THREE.IcosahedronGeometry(1, 0), a = q.getAttribute("position"), cl = new Float32Array(a.count * 3), c = new THREE.Color(); for (let j = 0; j < a.count; j++) { c.set(["#4cc4e2", "#7fe0ee", "#2f9ad4", "#c4f6fa"][Math.floor(hash2(Math.floor(j / 3), i) * 3.99)]); cl.set([c.r, c.g, c.b], j * 3); } q.setAttribute("color", new THREE.BufferAttribute(cl, 3)); q.applyMatrix4(TRS(o[0] + x, o[1] + moundY(x, z) + r * 0.36, o[2] + z, i * 1.3, 0.2, 0.15, [r * 1.25, r * 0.68, r * 0.95])); q.computeVertexNormals(); b.add(q, clearMat()); });
  void CHICK_ICE;
};
/** the twinkling glints of the snow (local x, y, z, size, phase): only low on the front, never near a face */
export const GLINTS: [number, number, number, number, number][] = Array.from({ length: 34 }, (_, i): [number, number, number, number, number] => { const x = -1.15 + 2.3 * hash2(i, 31), z = 0.74 + 0.6 * hash2(i, 32); return [x, moundY(x, z) + 0.008, z + 0.012, 0.045 + 0.05 * hash2(i, 33), hash2(i, 34)]; });
