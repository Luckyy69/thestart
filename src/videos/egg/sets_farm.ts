// OWNER: agent a (sets). THE OUTDOORS: one ground (story terrAt) for the yard, the knoll the letters stand on, the rolling meadow and the far hill; the hay bale the hen stands on, the
// big round-roofed red barn, chunky wide-plank fences at the sides, sunflowers, round trees, bales, pumpkins, a flock of round background hens.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, extrude } from "./props_kit";
import { hm, heightGrid, vn } from "./sets_mat";
import { ramp, tree, blossom, sunflower, farHen, mixH, tuft, clover, bush, clump } from "./sets_egkit";
import { landMat, groundMat, PATH_F, Blob } from "./sets_ground";
import { groundAt, SUNFLOWERS, FLOCK, flockOn, PUMPKINS, FARM_CLUMPS, HILL_CLUMPS, PATH } from "./sets_layout";
import { BALE_C, BALE_SIZE, BARN_C, HILL, HEN_HILL, EG_PAL as P, hash2, smooth, cycSin } from "./story";
const G = groundAt;
const range = (a: number, b: number, s: (x: number) => number) => { const o = [a]; while (o[o.length - 1] < b) o.push(Math.min(b, o[o.length - 1] + s(o[o.length - 1]))); return o; };
/** a big soft hay bale: a round-cornered block, two red bands, painted straw (never outlined), loose straw at the foot */
export const bale = (b: Bat, fb: Bat, m: THREE.Material, fm: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, ry = 0) => {
  b.add(ramp(rbox(w, h, d, 0.12, 6), TRS(x, y + h / 2, z, ry), P.baleDk, P.bale), m); const M = TRS(x, y + h / 2, z, ry), A = (q: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(M, q);
  for (const u of [-0.29, 0.29]) b.add(rbox(0.07, h + 0.03, d + 0.03, 0.03, 4), m, A(TRS(u * w, 0, 0)), "#e2553a");
  for (let i = 0; i < 46; i++) { const top = i % 3 === 0, u = (hash2(i, 1) - 0.5) * 0.84; if (Math.abs(Math.abs(u) - 0.29) < 0.085) continue; const q = sph(0.05, 0, 0, 0, 1.5 + hash2(i, 7), 0.24, 0.16, 8); fb.add(q, fm, A(top ? TRS(u * w, h / 2 - 0.001, (hash2(i, 2) - 0.5) * d * 0.76, (hash2(i, 3) - 0.5) * 1.6) : TRS(u * w, (hash2(i, 2) - 0.5) * h * 0.74, d / 2 - 0.001, 0, 0, (hash2(i, 3) - 0.5) * 0.7)), i % 2 ? "#ffe79a" : "#d98f2c"); }
};
const barn = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, ry: number) => {
  const M = TRS(x, y, z, ry, 0, 0, s), A = (q: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(M, q), W = 5.2, H = 3.4, D = 5, F = D / 2;
  const arch = (w: number, h: number, r: number) => { const q = new THREE.Shape(); q.moveTo(-w / 2, 0); q.lineTo(w / 2, 0); q.lineTo(w / 2, h); q.absellipse(0, h, w / 2, r, 0, Math.PI, false, 0); q.lineTo(-w / 2, 0); return q; };
  const top = (u: number) => H + 2.1 * Math.sqrt(Math.max(0, 1 - (u / (W / 2)) ** 2));
  b.add(ramp(extrude(arch(W, H, 2.1), D, 0.12, 4), A(TRS(0, 0, 0)), P.barnDk, P.barn), m);
  // wide round-edged planks, every other one a warmer red
  for (let i = 0; i < 11; i++) { const u = -2.35 + i * 0.47, h = top(Math.abs(u) + 0.16) - 0.06; b.add(ramp(rbox(0.43, h, 0.09, 0.035, 3), A(TRS(u, h / 2, F + 0.03)), i % 2 ? "#a51d33" : "#bc2733", i % 2 ? "#e23c38" : "#f2543f"), m); }
  const roof = new THREE.Shape(); roof.absellipse(0, 0, W / 2 + 0.42, 2.55, 0, Math.PI, false, 0); roof.absellipse(0, 0, W / 2 - 0.06, 2.08, Math.PI, 0, true, 0); b.add(ramp(extrude(roof, D + 0.7, 0.1, 4), A(TRS(0, H, 0)), "#5a2a86", P.roof), m);
  const eave = new THREE.Shape(); eave.absellipse(0, 0, W / 2 + 0.06, 2.2, 0, Math.PI, false, 0); eave.absellipse(0, 0, W / 2 - 0.16, 1.98, Math.PI, 0, true, 0); b.add(extrude(eave, 0.16, 0.05, 3), m, A(TRS(0, H, F + 0.12)), P.trim);
  b.add(rbox(W + 0.1, 0.2, 0.16, 0.06, 3), m, A(TRS(0, 2.72, F + 0.1)), P.trim); for (const sd of [-1, 1]) b.add(rbox(0.24, H, 0.18, 0.06, 3), m, A(TRS(sd * (W / 2 - 0.06), H / 2, F + 0.08)), P.trim);
  // the big round-topped door: two leaves, planks, a cream cross on each
  b.add(extrude(arch(2.6, 1.35, 0.95), 0.18, 0.06, 3), m, A(TRS(0, 0, F + 0.1)), P.trim); b.add(ramp(extrude(arch(2.2, 1.3, 0.8), 0.18, 0.05, 3), A(TRS(0, 0, F + 0.17)), "#7a1a30", "#b52a36"), m);
  for (const sd of [-1, 1]) { b.add(rbox(1.0, 1.24, 0.06, 0.04, 3), m, A(TRS(sd * 0.54, 0.66, F + 0.3)), "#d8433c"); for (const r of [-1, 1]) b.add(rbox(1.42, 0.11, 0.05, 0.025, 2), m, A(TRS(sd * 0.54, 0.66, F + 0.34 + 0.01 * r, 0, 0, r * 0.88)), P.trim); }
  // the hay loft: a round-cornered hatch full of straw (the gable above stays calm: the watermark sits there)
  b.add(rbox(1.36, 1.0, 0.14, 0.09, 4), m, A(TRS(0, 3.42, F + 0.12)), P.trim); b.add(rbox(1.12, 0.76, 0.14, 0.07, 4), m, A(TRS(0, 3.42, F + 0.16)), "#5a1c3a"); for (const [dx, dy, r] of [[-0.36, 3.14, 0.2], [0, 3.17, 0.25], [0.36, 3.13, 0.2], [-0.18, 3.32, 0.16], [0.2, 3.33, 0.17]]) b.add(ramp(sph(r, 0, 0, 0, 1.1, 0.85, 0.6, 18), A(TRS(dx, dy, F + 0.26)), P.baleDk, P.bale), m);
};
/** a chunky fence run: wide round-topped planks, close together, on two broad rails */
const fence = (b: Bat, m: THREE.Material, x0: number, z0: number, x1: number, z1: number) => {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.5), ry = -Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, h = 0.95 + 0.07 * hash2(i, x0); b.add(ramp(rbox(0.4, h, 0.13, 0.06, 4), TRS(x, G(x, z) + h / 2 - 0.05, z, ry, 0, 0.05 * (hash2(i, 9) - 0.5)), P.fenceDk, P.fence), m); }
  for (const y of [0.3, 0.68]) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u; b.add(rbox(0.54, 0.14, 0.1, 0.04, 3), m, TRS(x, G(x, z) + y, z - 0.08, ry), "#e8c0b0"); }
};
const pumpkin = (b: Bat, m: THREE.Material, x: number, z: number, s: number) => { const y = G(x, z); for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.283; b.add(ramp(sph(0.2 * s, 0, 0, 0, 0.8, 1, 0.8, 16), TRS(x + Math.cos(a) * 0.15 * s, y + 0.18 * s, z + Math.sin(a) * 0.15 * s), "#d85a1a", "#ff9a2e"), m); } b.add(sph(0.08 * s, 0, 0, 0, 1.6, 0.7, 1, 10), m, TRS(x + 0.05 * s, y + 0.39 * s, z, 0, 0, 0.3), P.leaf); };
const FC = ["#ffffff", "#ff6fa6", "#ffd23a", "#a98cff"];
export class FarmShell {
  root = new THREE.Group(); barn = new THREE.Group(); private flock: THREE.Group[] = [];
  constructor() {
    const m = landMat(), b = new Bat(), fb = new Bat(), fm = hm("egFl", { vertexColors: true });
    // ---- contact shadows baked into the ground
    const shF: Blob[] = [[BALE_C[0] + 0.05, BALE_C[2] + 0.02, 0.82, 0.62], [3.0, -2.85, 1.0, 0.7], [-3.4, -1.9, 1.0, 0.75], ...SUNFLOWERS.map(([x, z, , s]): Blob => [x + 0.05, z, 0.38 * s, 0.26 * s]), ...PUMPKINS.map(([x, z, s]): Blob => [x + 0.04, z, 0.5 * s, 0.38 * s]), ...FLOCK.map(([x, z, s]): Blob => [x, z, 0.36 * s, 0.26 * s]), ...FARM_CLUMPS.map(([x, z]): Blob => [x, z, 0.5, 0.26])];
    const shH: Blob[] = [[HEN_HILL[0] - HILL[0] - 0.14, HEN_HILL[2] - HILL[2], 0.8, 0.64], ...[[-3.6, -2.2, 0.75], [-4.4, -2.9, 1.0], [3.7, -2.4, 0.8], [4.7, -3.2, 1.1], [-6.6, -6.5, 1.3], [7.0, -7.0, 1.4], [-5.4, -3.8, 1.3], [5.8, -4.2, 1.4]].map(([x, z, s]): Blob => [x, z, 0.9 * s, 0.65 * s]), ...HILL_CLUMPS.map(([x, z]): Blob => [x, z, 0.5, 0.26])];
    // ---- the ground
    const near = (v: number, c: number) => Math.abs(v - c), xs = range(-80, 110, (x) => 0.2 + 0.17 * Math.max(0, Math.min(near(x, 0), near(x, HILL[0])) - 5.5)), zs = range(-130, 12, (z) => 0.17 + 0.17 * Math.max(0, Math.min(near(z, -3.6), near(z, HILL[2] - 3.6)) - 5)).reverse();   // (z runs from the lens away: the faces look UP)
    const C = (h: string) => new THREE.Color(h), gr = C(P.grass), lo = C("#3fae52"), far = C(P.far), hg = C("#3f9f7c"), hv = C("#7ed084"), t = new THREE.Color();
    const land = new THREE.Mesh(heightGrid(xs, zs, G, (x, z, y, c) => {
      const n = vn(x * 0.35, z * 0.35); c.copy(lo).lerp(gr, 0.35 + 0.65 * n); const d = Math.hypot(x, z); c.lerp(far, 0.4 * smooth((d - 34) / 60));
      const hx = x - HILL[0], hz = z - HILL[2], k = smooth((17 - Math.hypot(hx, (hz + 3.5) / 1.3)) / 7); t.copy(hg).lerp(hv, 0.25 + 0.75 * n); c.lerp(t, k); void y;
    }), groundMat(shF, shH)); land.receiveShadow = true; land.castShadow = false; land.frustumCulled = false; this.root.add(land);
    // ---- the hen's bale + more bales
    bale(b, fb, m, fm, BALE_C[0], 0, BALE_C[2], BALE_SIZE[0], BALE_SIZE[1], BALE_SIZE[2]); bale(b, fb, m, fm, 3.0, G(3.0, -2.85) - 0.12, -2.85, 1.15, 0.66, 0.8, -0.2); bale(b, fb, m, fm, -3.4, 0, -1.9, 1.2, 0.68, 0.85, 0.25);
    const bb = new Bat(); barn(bb, m, BARN_C[0], G(BARN_C[0], BARN_C[2]) - 0.3, BARN_C[2], 1.25, 0.32); bb.build(this.barn, true); this.root.add(this.barn); barn(b, m, -21, G(-21, -30) - 0.3, -30, 0.8, 0.5);
    fence(b, m, -7.5, -2.0, -3.6, -3.1); fence(b, m, 4.3, -2.6, 8.5, -1.8); fence(b, m, 5.4, -10.8, 11.5, -12.5); fence(b, m, -13, -12.5, -9.6, -12);
    for (const [x, z, h, s, r] of SUNFLOWERS) sunflower(b, m, x, G(x, z) - 0.05, z, h, s, r);
    for (const [x, z, s] of [[-11, -14, 2.1], [4.6, -20, 2.0], [23, -18, 2.6], [-15, -24, 2.8], [2.0, -27, 2.4], [28, -30, 2.4], [-1, -35, 2.7], [-22, -18, 2.6], [28, -20, 2.7], [-9, -40, 3], [9, -42, 3], [38, -34, 3.2], [47, -58, 3.0], [14.5, -50, 2.6], [-24, -38, 3.2], [8.4, -24, 1.9]] as number[][]) tree(b, m, x, z, s, P.tree, P.treeHi, hash2(x, z) > 0.55 ? "#ffd0e0" : undefined, fb, fm, "#9a5436", G(x, z) - 0.15);
    for (const [x, z, s] of PUMPKINS) pumpkin(b, m, x, z, s);
    // ---- the crest: low round bushes behind the letters' feet, a broken line of grass along the edge, flower clumps, clover, pebbles by the path
    for (const [x, z, s, c] of [[-3.95, -8.3, 1.1, 1], [-1.05, -8.9, 0.75, 0], [1.05, -8.9, 0.8, 2], [3.75, -8.5, 0.95, 1], [5.2, -8.6, 1.3, 0], [-5.6, -9.4, 1.4, 3]] as number[][]) bush(b, m, x, G(x, z) - 0.08, z, s, "#2f9a58", "#9be055", FC[c], fb, fm);
    for (let i = 0; i < 34; i++) { const x = -4.4 + 8.8 * ((i + 0.7 * hash2(i, 61)) / 34), z = -6.1 - 0.35 * hash2(i, 62); if (hash2(i, 63) < 0.3) continue; tuft(fb, fm, x, G(x, z), z, 0.17 + 0.13 * hash2(i, 64), i, 5); }
    const pathX = (q: number[], z: number) => q[0] + q[1] * Math.sin((z + 1.4) * q[2]);
    FARM_CLUMPS.forEach(([x, z, c, n], i) => clump(b, m, fb, fm, G, x, z, FC[c], n, i + 1, 1.05)); HILL_CLUMPS.forEach(([x, z, c, n], i) => clump(b, m, fb, fm, G, HILL[0] + x, HILL[2] + z, ["#fff2ff", "#ff86c0", "#ffd86a", "#b8a0ff"][c], n, i + 31, 1, "#2a7f74", "#93e08a"));
    for (let i = 0; i < 150; i++) { const hill = i % 5 > 2, lx = (hash2(i, 71) - 0.5) * 9, lz = -1.9 - 4.1 * hash2(i, 72), x = hill ? HILL[0] + lx : lx, z = hill ? HILL[2] + lz : lz; if (Math.abs(lx - pathX(hill ? PATH.hill : PATH.farm, lz)) < 0.62) continue; if (i % 3) clover(fb, fm, x, G(x, z), z, 0.8 + 0.5 * hash2(i, 73), i); else tuft(fb, fm, x, G(x, z), z, 0.14 + 0.1 * hash2(i, 74), i + 200, 4, hill ? "#2a7f74" : P.grassLo, hill ? "#93e08a" : P.grassHi); }
    for (let i = 0; i < 26; i++) { const hill = i % 2 === 1, lz = -1.7 - 4.0 * hash2(i, 81), sd = hash2(i, 82) > 0.5 ? 1 : -1, lx = pathX(hill ? PATH.hill : PATH.farm, lz) + sd * (0.44 + 0.02 * lz + 0.1 * hash2(i, 83)), x = hill ? HILL[0] + lx : lx, z = hill ? HILL[2] + lz : lz, r = 0.035 + 0.06 * hash2(i, 84) ** 2; b.add(ramp(sph(r, 0, 0, 0, 1.3, 0.75, 1, 14), TRS(x, G(x, z) + r * 0.3, z, i), hill ? "#7a68b8" : "#b98a78", hill ? "#cdb8f4" : "#ffe6cc"), m); }
    for (let i = 0; i < 26; i++) { const x = (hash2(i, 31) - 0.5) * 6, z = 1.2 - 2.6 * hash2(i, 32); if (Math.hypot(x - 0.2, z) < 1.1) continue; const r = 0.04 + 0.05 * hash2(i, 33); b.add(ramp(sph(r, 0, 0, 0, 1.4, 0.7, 1, 12), TRS(x, 0.01, z, i), "#b8764a", "#ffdca6"), m); }
    // the crest of the hill gets its own grass line
    for (let i = 0; i < 30; i++) { const x = -4.2 + 8.6 * ((i + 0.7 * hash2(i, 91)) / 30), z = -6.1 - 0.3 * hash2(i, 92); if (hash2(i, 93) < 0.35) continue; tuft(fb, fm, HILL[0] + x, G(HILL[0] + x, HILL[2] + z), HILL[2] + z, 0.16 + 0.12 * hash2(i, 94), i + 77, 5, "#2a7f74", "#93e08a"); }
    // the meadow under the flight: round bushes with blossoms, big flower clumps, a few bales (low: the small THE stays visible from the yard)
    for (let i = 0; i < 96; i++) { const x = 4 + 32 * hash2(i, 51), z = -10.5 - 30 * hash2(i, 52), y = G(x, z), s = 0.75 + 0.75 * hash2(i, 53), off = Math.abs(x * 44 + z * 30) / 53.3; if (Math.hypot(x - HILL[0], z - HILL[2]) < 10.5 || off < 2.6) continue; if (i % 3) bush(b, m, x, y - 0.1, z, s, i % 2 ? P.tree : "#2f9a58", i % 2 ? P.treeHi : P.grassHi, FC[i % 4], fb, fm); else clump(b, m, fb, fm, G, x, z, FC[(i >> 1) % 4], 8, i, 2.3); }
    for (const [x, z, r] of [[14.5, -15.5, 0.4], [8.5, -19.5, -0.5], [24.5, -27.5, 0.2], [17.5, -33, 0.8]]) bale(b, fb, m, fm, x, G(x, z) - 0.05, z, 1.9, 1.1, 1.3, r);
    b.build(this.root, true); fb.build(this.root, false, NOINK);
    // ---- the flock: each hen her own mesh (a slow peck + sway; hidden where she would touch a head)
    FLOCK.forEach(([x, z, s, c, r]) => { const g = new THREE.Group(), q = new Bat(); farHen(q, m, 0, 0, 0, s, ["#fff4e4", "#f2a45a", "#e0704a"][c], r); q.build(g, true); g.position.set(x, G(x, z) - 0.02, z); this.root.add(g); this.flock.push(g); });
  }
  update(f: number) {
    const q = f >= 721 && f < 808 ? PATH.end : PATH.farm; PATH_F.value.set(q[0], q[1], q[2], q[3]);
    this.flock.forEach((g, i) => { g.visible = flockOn(i, f); const k = Math.max(0, cycSin(f, 0.5, hash2(i, 5))); g.rotation.z = (i % 2 ? 1 : -1) * 0.05 * cycSin(f, 1, hash2(i, 6)); g.rotation.x = 0.22 * k * k * k; }); }
}
