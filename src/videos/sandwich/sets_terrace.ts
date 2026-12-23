// OWNER: lead (sets). THE PICNIC TERRACE over the lake: a plank deck, the long table under its indigo cloth, the inn with lit windows on the left shore, layered cherry crowns, wide red parasols, warm stone basins,
// twelve square lanterns that go on one by one, flower boxes, bushes. Round things are low + wide; nothing thin stands upright near people.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { heightGrid, sm, vn, hm } from "./sets_mat";
import { landMat, GN } from "./sets_ground";
import { bush, tuft, blossom, mixH, ramp } from "./sets_sakit";
import { rbox, sph, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { SA_PAL as P, TABLE, hash2, lantAt, duskAt, cycSin, platesAt, plateHop, V3 } from "./story";
import { Glows, Pool } from "./lightfx_kit";
const STONE = { lo: "#5b5f8e", mid: "#8b8fb4", hi: "#c9c6d6", band: "#a59cc0" };
/** a wide weathered slab: a superellipse plan with stepped strata, a flat top at y = top (its colour bands are baked) */
export const slab = (rx: number, rz: number, top: number, foot: number, seed: number, flare = 0.3) => {
  const nx = 96, bands = Math.max(2, Math.min(5, Math.round(top / 0.2))), c = new THREE.Color(), H = (h: string) => new THREE.Color(h), c0 = H(STONE.lo), c1 = H(STONE.mid), c2 = H(STONE.hi), cb = H(STONE.band), pos: number[] = [], cl: number[] = [], idx: number[] = [], e = 0.78;
  type Row = [number, number, number, number]; const strips: [Row, Row][] = []; let y = foot, k = 1 + flare;
  for (let j = 0; j < bands; j++) { const last = j === bands - 1, y1 = last ? top * 0.95 : top * Math.pow((j + 1 - 0.32 * vn(seed * 3.1, j)) / bands, 0.92), pale = (j + Math.floor(seed)) % 3 === 1 ? 1 : 0, kb = k - flare * 0.06, k1 = 1 + flare * (1 - (j + 1) / (bands - 1 || 1)); strips.push([[y, k, pale, j], [y1, kb, pale, j]]); if (!last) { strips.push([[y1, kb, 2, j], [y1 + 0.012, k1, 2, j + 1]]); k = k1; y = y1 + 0.012; } else { strips.push([[y1, kb, 0, j], [top, kb - 0.05, 2, j]]); strips.push([[top, kb - 0.05, 2, j], [top + 0.005, 0.5, 2, j]]); strips.push([[top + 0.005, 0.5, 2, j], [top + 0.006, 0.001, 2, j]]); } }
  const wob = (a: number, j: number) => 1 + 0.07 * Math.sin(a * 2 + seed) + 0.035 * Math.sin(a * 5 + seed * 2) + 0.012 * Math.sin(a * 7 + j * 1.7);
  strips.forEach((S, n) => { const o = pos.length / 3; S.forEach(([yy, kk, q, jw], m) => { for (let i = 0; i <= nx; i++) { const a = ((i % nx) / nx) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), w = kk < 0.6 ? 1 : wob(a, jw); pos.push(rx * kk * w * Math.sign(ca) * Math.pow(Math.abs(ca), e), yy + (kk < 0.6 || yy <= foot ? 0 : 0.012 * Math.sin(a * 3 + seed)), rz * kk * w * Math.sign(sa) * Math.pow(Math.abs(sa), e)); const u = Math.max(0, yy / top); if (q === 2) c.copy(c2).lerp(cb, 0.3); else { c.copy(c0).lerp(c1, sm(0.25 + u * 1.3)); c.lerp(cb, q ? 0.55 : 0.0); if (m === 1) c.lerp(c2, 0.4); } c.multiplyScalar(0.9 + 0.2 * vn(i * 0.35 + seed, n)); cl.push(c.r, c.g, c.b); } }); if (n === strips.length - 1) { for (let i = 0; i < nx / 2; i++) { const a = o + i, b = o + nx - i; idx.push(a, b, a + 1, b, b - 1, a + 1); } return; } for (let i = 0; i < nx; i++) { const a = o + i, b = a + nx + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
// ---------------------------------------------------------------- tables (shared with the diner + the study)
/** THE CLOTH of the table's front: a small quiet pattern on a deep ground (the captions stand on it) */
export const clothTex = (key: string, ground: string, a: string, b: string) => canvasTex("saCloth" + key, 512, 512, (g) => {
  g.fillStyle = ground; g.fillRect(0, 0, 512, 512); const n = 4, s = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) * s, y = (j + 0.5) * s; g.save(); g.translate(x, y); if ((i + j) % 2) { g.fillStyle = a; for (let k = 0; k < 4; k++) { g.save(); g.rotate((k * Math.PI) / 2); g.beginPath(); g.moveTo(0, -4); g.lineTo(13, -17); g.lineTo(0, -34); g.lineTo(-13, -17); g.closePath(); g.fill(); g.restore(); } } else { g.strokeStyle = b; g.lineWidth = 6; g.lineJoin = "round"; g.strokeRect(-20, -20, 40, 40); g.fillStyle = b; g.fillRect(-6, -6, 12, 12); } g.restore(); }
}, true);
type TB = { x0: number; x1: number; z0: number; z1: number; top: number };
/** a long block table: a thick plank top, a runner, a cloth that hangs down to the floor on the lens side (no legs) */
export const table = (parent: THREE.Object3D, B: TB, cloth: THREE.Texture, wood: [string, string], hem: string, planks = 3) => {
  const b = new Bat(), L = landMat(), W = B.x1 - B.x0, cx = (B.x0 + B.x1) / 2, dz = (B.z1 - B.z0) / planks, cb = new Bat(), t = cloth.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; const cm = hm("saClothM" + cloth.uuid, { map: t });
  for (let i = 0; i < planks; i++) b.rbox(L, W, 0.06, dz - 0.008, 0.018, TRS(cx, B.top - 0.03, B.z0 + dz * (i + 0.5)), mixH(wood[0], wood[1], (i * 0.618) % 1), 3);
  b.box(L, B.x0 + 0.03, 0, B.z0 + 0.03, B.x1 - 0.03, B.top - 0.06, B.z1 - 0.03, mixH(wood[0], "#3a2050", 0.45)); b.box(L, B.x0 - 0.006, B.top - 0.118, B.z1 - 0.004, B.x1 + 0.006, B.top - 0.094, B.z1 + 0.018, hem);
  // the cloth: a front with soft folds (uv in metres)
  const g = new THREE.PlaneGeometry(W, B.top - 0.06, Math.round(W * 26), 1), p = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, y = p.getY(i) + (B.top - 0.06) / 2, k = 1 - y / (B.top - 0.06); p.setXYZ(i, x, y, B.z1 + 0.004 + k * (0.022 + 0.016 * Math.sin(x * 11 + 0.8 * Math.sin(x * 3)))); uv.setXY(i, x / 0.42, y / 0.42); } g.computeVertexNormals(); cb.add(g, cm);
  b.build(parent, true); cb.build(parent, true);
};
/** A SQUARE PLATE (white with a coloured rim), .42 x .34 m */
export const plateGeo = (b: Bat, M: THREE.Matrix4, rim = "#4d7fe0", s = 1) => { const L = landMat(); b.rbox(L, 0.42 * s, 0.022, 0.34 * s, 0.01, MM(M, TRS(0, 0.013, 0)), rim, 3); b.rbox(L, 0.4 * s, 0.012, 0.32 * s, 0.006, MM(M, TRS(0, 0.022, 0)), "#ffffff", 3); b.rbox(L, 0.29 * s, 0.006, 0.21 * s, 0.003, MM(M, TRS(0, 0.027, 0)), "#e9e4f6", 2); };
/** the plates of a picture: a small pool of square plates that follow story platesAt */
export class Plates {
  g: THREE.Group[]; constructor(parent: THREE.Object3D, n: number, private o: V3, rim?: string) { this.g = Array.from({ length: n }, () => { const q = new THREE.Group(), b = new Bat(); plateGeo(b, TRS(0, 0, 0), rim); b.build(q, true); parent.add(q); return q; }); }
  update(id: number, f: number) { const L = platesAt(id, f), h = plateHop(id, f); this.g.forEach((q, i) => { const p = L[i]; q.visible = !!p; if (p) { q.position.set(p[0] - this.o[0], p[1] - this.o[1] + h, p[2] - this.o[2]); q.rotation.z = h * (i ? -1.2 : 1.2); } }); }
}
// ---------------------------------------------------------------- the cherry trees
const tree = (b: Bat, fb: Bat, x: number, y: number, z: number, s: number, sd: number, lobes: [number, number, number, number][]) => {
  const L = landMat(), bark = "#6e4152", V = (a: number, q: number, c: number) => new THREE.Vector3(x + a * s, y + q * s, z + c * s);
  b.tube(L, [V(0.1, -0.2, 0), V(0, 0.5, 0), V(-0.2, 1.05, 0), V(-0.75, 1.6, 0)], 0.17 * s, 18, bark, 10); b.tube(L, [V(-0.06, 0.7, 0), V(0.3, 1.2, 0.05), V(0.9, 1.65, 0)], 0.12 * s, 14, bark, 9); b.tube(L, [V(-0.1, 0.9, 0), V(0.05, 1.5, -0.1), V(0.0, 2.0, -0.2)], 0.1 * s, 12, bark, 8);
  lobes.forEach(([lx, ly, lz, r], j) => {   // each lobe: a heap of small puffs, deep rose below, pale on top
    const lo = mixH("#b8447e", "#d85a94", hash2(sd, j)), hi = mixH("#ffc4dc", "#fff0f2", hash2(sd + 1, j)); b.add(ramp(sph(r * s, 0, 0, 0, 1.2, 0.72, 0.9, 26), TRS(x + lx * s, y + ly * s, z + lz * s), lo, mixH("#ff9cc4", hi, 0.35)), L);
    for (let k = 0; k < 11; k++) { const a = -0.3 + (k / 10) * 3.74, e = hash2(j + sd * 3, k), q = r * (0.36 + 0.2 * e), X = Math.cos(a) * r * 1.08, Y = Math.sin(a) * r * 0.6, Z = 0.35 * r * (hash2(k, j + sd) + 0.2); b.add(ramp(sph(q * s, 0, 0, 0, 1.12, 0.86, 0.9, 16), TRS(x + (lx + X) * s, y + (ly + Y) * s, z + (lz + Z) * s), mixH(lo, "#f07aae", 0.35), hi), L); }
    for (let k = 0; k < 30; k++) { const a = hash2(k, j + 7 * sd) * 6.283, q = Math.sqrt(hash2(k, j + 9 * sd)), X = Math.cos(a) * q * r * 1.35, Y = Math.sin(a) * q * r * 0.85; blossom(fb, L, [x + (lx + X) * s, y + (ly + Y) * s, z + (lz + r * (1.05 - 0.45 * q * q)) * s], (0.028 + 0.022 * hash2(k, 5)) * s, P.petals[k % 4]); }
  });
};
/** a WIDE LOW PARASOL: a flat eight-sided canopy with a cream valance (its short post ends behind a square bench) */
const parasol = (b: Bat, x: number, y: number, z: number, r: number, h: number, c: string, ry: number) => {
  const L = landMat(), M = TRS(x, y, z, ry); b.box(L, -0.05, 0, -0.05, 0.05, h, 0.05, "#7a4a3a", M);
  for (let i = 0; i < 8; i++) { const a0 = (i / 8) * 6.2832, a1 = ((i + 1) / 8) * 6.2832, P3 = (a: number, k: number, yy: number): [number, number, number] => [Math.cos(a) * r * k, h + yy, Math.sin(a) * r * k], q = [P3(a0, 1, 0), P3(a1, 1, 0), [0, h + 0.3 * r, 0], P3(a0, 1, 0), P3(a1, 1, -0.1 * r), P3(a1, 1, 0), P3(a0, 1, 0), P3(a0, 1, -0.1 * r), P3(a1, 1, -0.1 * r), P3(a1, 0.98, 0), P3(a0, 0.98, 0), [0, h + 0.1 * r, 0]].flat() as number[], g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(q.slice(0, 9), 3)); g.computeVertexNormals(); b.add(g, DS(), M, i % 2 ? c : mixH(c, "#ff8a5a", 0.5)); const g2 = new THREE.BufferGeometry(); g2.setAttribute("position", new THREE.Float32BufferAttribute(q.slice(9, 27), 3)); g2.computeVertexNormals(); b.add(g2, DS(), M, "#fff0d4"); }
  b.rbox(L, 1.5 * r, 0.12, 0.62, 0.03, TRS(x, y + 0.42, z + 0.25, ry * 0), "#c97a4a"); b.box(L, x - 0.68 * r, y, z - 0.02, x + 0.68 * r, y + 0.38, z + 0.5, "#8a4a40"); b.rbox(L, 1.2 * r, 0.05, 0.66, 0.02, TRS(x, y + 0.5, z + 0.25), "#e8433f");
};
let dsm: THREE.MeshLambertMaterial | null = null;
const DS = () => (dsm ??= hm("saDS", { vertexColors: true, side: THREE.DoubleSide }));
/** THE LANTERNS [x, y, z] (centres): hanging in the trees on their cord, on the inn's eaves, on the deck's edge */
const LANT: V3[] = [[-2.3, 2.92, -6.4], [2.5, 2.96, -6.6], [-1.2, 2.72, -6.4], [1.35, 2.74, -6.6], [0.08, 2.64, -6.5], [-3.5, 3.2, -6.4], [3.75, 3.24, -6.7], [-1.62, 0.26, -3.5], [1.86, 0.26, -3.5], [5.0, 0.3, -7.6], [-5.2, 0.3, -7.6], [0.2, 0.26, -3.9]];
export class Terrace {
  root = new THREE.Group(); private pl: Plates; private L: THREE.Mesh[]; private lm: THREE.MeshBasicMaterial[]; private g: Glows; private pool: Pool[]; private wm = new THREE.MeshBasicMaterial({ color: "#ffd073", fog: false }); private wg: Glows; private tub: THREE.ShaderMaterial;
  constructor() {
    const b = new Bat(), fb = new Bat(), wb = new Bat(), L = landMat();
    // THE DECK: honey planks, wide, running away from the lens, a darker kerb at the water
    for (let i = 0; i < 46; i++) { const x = -7.6 + i * 0.335; b.box(L, x, -0.1, -4.5, x + 0.322, 0, 4.2, mixH("#c97a4e", "#e8a468", hash2(i, 1))); } b.rbox(L, 16, 0.2, 0.3, 0.04, TRS(0, -0.02, -4.55), "#8f4f48"); for (let i = 0; i < 12; i++) b.box(L, -7.4 + i * 1.33, -0.9, -4.5, -7.15 + i * 1.33, -0.1, -4.3, "#6e3e4a");
    // THE TABLE
    table(this.root, TABLE, clothTex("T", "#34409c", "#6f86e0", "#5468c8"), ["#d98f56", "#f0b878"], "#ffd9a0"); b.rbox(L, 3.5, 0.008, 0.36, 0.003, TRS(-0.1, TABLE.top + 0.003, 0.63), "#fff0d6"); for (const z of [0.475, 0.785]) b.box(L, -1.85, TABLE.top + 0.004, z - 0.008, 1.65, TABLE.top + 0.0085, z + 0.008, "#ff6f61");
    // low square things at its two ends: a lacquer box of cut fruit, folded napkins, a wide tray of flowers
    b.rbox(L, 0.4, 0.09, 0.3, 0.015, TRS(-1.28, TABLE.top + 0.05, 0.56, 0.08), "#c23a3f"); b.rbox(L, 0.35, 0.02, 0.25, 0.008, TRS(-1.28, TABLE.top + 0.09, 0.56, 0.08), "#4a1a30"); for (let i = 0; i < 6; i++) b.rbox(L, 0.085, 0.07, 0.085, 0.018, TRS(-1.39 + 0.11 * (i % 3), TABLE.top + 0.115, 0.5 + 0.115 * Math.floor(i / 3), 0.2 * i), ["#ff7a5a", "#ffd23a", "#7fd06a"][(i * 2) % 3]);
    // THE LAND: a green shore on the left with the inn, a rocky one on the right
    const xs: number[] = [], zs: number[] = []; for (let x = -40; x <= 40; x += 0.6) xs.push(x); for (let z = -4.6; z > -44; z -= 0.5) zs.push(z);
    const land = (x: number, z: number) => { const edgeL = -2.7 - 0.055 * (-z - 5) * 1.5 - 0.5 * Math.sin(z * 0.5) - 0.012 * Math.pow(Math.max(0, -z - 24), 2), edgeR = 3.5 + 0.12 * (-z - 5) + 0.5 * Math.sin(z * 0.62 + 1) + 0.02 * Math.pow(Math.max(0, -z - 16), 2), d = Math.max(edgeL - x, x - edgeR); return -0.95 + 1.0 * sm((d + 0.6) / 1.4) + 1.6 * sm((d - 2.5) / 12) + 0.12 * (vn(x * 0.8, z * 0.8) - 0.5); };
    const c0 = new THREE.Color("#3f9a5c"), c1 = new THREE.Color("#a8d86a"), c2 = new THREE.Color("#e8c890"), grid = heightGrid(xs, zs, land, (x, z, y, c) => { c.copy(c0).lerp(c1, sm(vn(x * 0.5, z * 0.5) * 1.2)); c.lerp(c2, sm((0.02 - y) / 0.22)); }); const lm = new THREE.Mesh(grid, L); lm.receiveShadow = true; lm.frustumCulled = false; this.root.add(lm);
    // THE INN: two long floors, deep teal roofs with upturned corners, cream walls, dark beams, warm windows
    { const X = -5.1, Z = -14.5, R = MM(TRS(X, land(X, Z + 2) + 0.1, Z), TRS(0, 0, 0, 0.2)), at = (x: number, y: number, z: number, rz = 0, rx = 0) => MM(R, TRS(x, y, z, 0, rx, rz)), roof = (x: number, y: number, W: number, D: number) => { for (let r = 0; r < 4; r++) for (const q of [-1, 1]) b.rbox(L, W - r * 0.16, 0.13, D * 0.3, 0.04, at(x, y + r * 0.2, q * (D * 0.5 - r * D * 0.13), 0, q * 0.5), r % 2 ? "#2f8a94" : "#247480"); b.rbox(L, W * 0.86, 0.22, 0.3, 0.08, at(x, y + 0.86, 0), "#1c5a70"); for (const s of [-1, 1]) for (const q of [-1, 1]) b.rbox(L, 0.7, 0.12, 0.5, 0.04, at(x + s * (W / 2 - 0.05), y + 0.02, q * D * 0.5, s * 0.35, q * 0.4), "#247480"); };
      const floor = (x: number, y: number, W: number, H: number, D: number, n: number) => { b.box(L, x - W / 2, y, -D / 2, x + W / 2, y + H, D / 2, "#fbe6c4", R); b.box(L, x - W / 2 - 0.03, y, -D / 2 - 0.03, x + W / 2 + 0.03, y + 0.24, D / 2 + 0.03, "#7e3f3c", R); b.box(L, x - W / 2 - 0.03, y + H - 0.14, -D / 2, x + W / 2 + 0.03, y + H, D / 2 + 0.03, "#7e3f3c", R); for (let i = 0; i <= n; i++) { const q = x - W / 2 + (W * i) / n; b.box(L, q - 0.06, y, D / 2, q + 0.06, y + H, D / 2 + 0.05, "#7e3f3c", R); if (i < n) { const m = q + W / n / 2, w = W / n * 0.34; wb.box(this.wm, m - w, y + 0.42, D / 2 + 0.01, m + w, y + H - 0.32, D / 2 + 0.03, undefined, R); for (const u of [-0.33, 0.33]) b.box(L, m + u * w * 1.5 - 0.02, y + 0.42, D / 2 + 0.02, m + u * w * 1.5 + 0.02, y + H - 0.32, D / 2 + 0.05, "#7e3f3c", R); b.box(L, m - w, y + 0.42 + (H - 0.74) * 0.5 - 0.02, D / 2 + 0.02, m + w, y + 0.42 + (H - 0.74) * 0.5 + 0.02, D / 2 + 0.05, "#7e3f3c", R); } } };
      floor(0, 0, 6.4, 1.85, 3, 6); roof(0, 1.9, 7.4, 4.1); floor(-0.4, 2.7, 4.2, 1.4, 2.3, 4); roof(-0.4, 4.15, 5.1, 3.2); b.rbox(L, 7.2, 0.18, 1.5, 0.05, at(0, 0.02, 2.1), "#a85c48"); }
    // CHERRY TREES: wide layered crowns, left + right, one further back
    tree(b, fb, -3.75, -0.05, -7.4, 1.35, 1, [[-1.35, 1.9, 0, 0.78], [-0.45, 2.3, -0.1, 0.72], [0.5, 2.12, 0.1, 0.66], [1.3, 1.84, 0.05, 0.5], [-0.2, 1.75, 0.3, 0.55], [-1.9, 1.5, 0.2, 0.5]]); tree(b, fb, 4.15, -0.05, -7.9, 1.42, 2, [[1.3, 1.95, 0, 0.76], [0.35, 2.32, -0.1, 0.74], [-0.6, 2.06, 0.1, 0.64], [-1.35, 1.76, 0.05, 0.46], [0.2, 1.7, 0.3, 0.52], [2.0, 1.6, 0.1, 0.6]]);
    tree(b, fb, 7.4, 0.4, -16.5, 1.9, 3, [[-1.3, 1.7, 0, 0.62], [-0.4, 2.2, 0, 0.8], [0.7, 2.0, 0, 0.7], [1.5, 1.7, 0, 0.5], [0, 1.6, 0.3, 0.5]]); tree(b, fb, -11.5, 1.2, -21, 2.2, 4, [[-1.2, 1.8, 0, 0.7], [-0.2, 2.2, 0, 0.8], [0.9, 1.9, 0, 0.66], [1.6, 1.5, 0, 0.45], [0, 1.6, 0.3, 0.5]]); tree(b, fb, 10.5, 1.0, -26, 2.4, 5, [[-1.3, 1.7, 0, 0.62], [-0.3, 2.2, 0, 0.8], [0.8, 2.0, 0, 0.7], [1.5, 1.6, 0, 0.5], [0, 1.5, 0.3, 0.5]]);
    // the cord of the lanterns: one soft sag from tree to tree
    b.tube(L, [-4.4, -3.5, -2.3, -1.2, 0.08, 1.35, 2.5, 3.75, 4.8].map((x) => new THREE.Vector3(x, 3.02 + 0.031 * x * x, -6.52)), 0.016, 60, "#5a3a4e", 6);
    parasol(b, 3.0, 0.0, -10.4, 1.35, 1.65, "#e23b3f", 0.2); parasol(b, -3.6, -0.02, -10.4, 1.2, 1.55, "#e23b3f", 0.5);
    // THE BASINS: two uneven stone rims with warm water at the edge of the deck
    const TUB: [number, number, number, number, number, number][] = [[1.05, -2.95, 0.98, 0.6, 0.34, 3], [-1.55, -3.35, 0.74, 0.5, 0.28, 8]]; this.tub = new THREE.ShaderMaterial({ fog: false, uniforms: { uT: { value: 0 }, uD: { value: 0 } }, vertexShader: "varying vec2 q; varying vec3 w; void main(){ q = position.xy; vec4 a = modelMatrix * vec4( position, 1.0 ); w = a.xyz; gl_Position = projectionMatrix * viewMatrix * a; }", fragmentShader: `uniform float uT, uD; varying vec2 q; varying vec3 w; ${GN.replace("varying vec3 vWp;", "")} void main(){ float n = gn( w.xz * vec2( 5.0, 9.0 ) + uT ); vec3 c = mix( vec3( 0.12, 0.72, 0.74 ), vec3( 0.03, 0.4, 0.62 ), uD ); c *= 0.86 + 0.3 * n; c = mix( c, vec3( 0.85, 1.0, 0.98 ) * mix( 1.0, 0.7, uD ), smoothstep( 0.68, 0.76, n ) * 0.6 + smoothstep( 0.8, 1.0, length( q ) ) * 0.4 ); gl_FragColor = vec4( c, 1.0 ); }` });
    for (const [x, z, rx, rz, h, s] of TUB) { b.add(slab(rx, rz, h, -0.05, s, 0.1), L, TRS(x, 0, z)); const w = new THREE.Mesh(new THREE.CircleGeometry(1, 48), this.tub); w.rotation.x = -Math.PI / 2; w.scale.set(rx * 0.78, rz * 0.74, 1); w.position.set(x, h + 0.016, z); w.layers.set(NOINK); this.root.add(w); }
    // flower boxes at the water, bushes + stones on the shores
    for (const [x, w, c] of [[-3.0, 1.3, 0], [2.7, 1.3, 1], [-4.6, 1.3, 2], [4.4, 1.3, 0], [0.0, 1.0, 3]] as number[][]) { b.rbox(L, w, 0.26, 0.36, 0.04, TRS(x, 0.13, -4.12), "#a35a4a"); b.box(L, x - w / 2 + 0.04, 0.15, -3.95, x + w / 2 - 0.04, 0.19, -3.93, "#ffd9a0"); for (let i = 0; i < 4; i++) bush(b, L, x - w * 0.36 + (w * 0.72 * i) / 3, 0.22, -4.12, 0.24, P.bushDk, P.bushHi, P.petals[(i + c) % 4], fb, L); }
    const BU: number[][] = [[-3.6, -8.8, 0.9], [-5.2, -7.0, 0.8], [-2.9, -12.2, 0.7], [-7.4, -11.4, 1.0], [5.2, -9.4, 0.9], [3.9, -12.4, 0.8], [6.4, -12.6, 1.2], [-9.5, -17, 1.4], [8.8, -18, 1.4], [5.2, -7.0, 0.8], [-3.6, -18.5, 1.1], [6.6, -21, 1.3]]; BU.forEach(([x, z, s], i) => bush(b, L, x, land(x, z) - 0.05, z, s, P.bushDk, i % 2 ? P.bushHi : "#6cc77a", P.petals[i % 4], fb, L));
    [[3.3, -6.2, 0.8, 0.5, 0.5, 2], [-3.1, -6.0, 0.7, 0.45, 0.4, 5], [4.3, -14.6, 1.0, 0.7, 0.7, 7], [-2.4, -9.8, 0.6, 0.4, 0.3, 11], [2.3, -8.4, 0.55, 0.4, 0.2, 14], [0.9, -13.5, 0.8, 0.5, 0.16, 17], [-1.4, -17, 0.9, 0.5, 0.2, 19]].forEach(([x, z, rx, rz, h, s]) => b.add(slab(rx, rz, h, -0.6, s, 0.2), L, TRS(x, Math.max(-0.45, land(x, z)), z, s)));
    for (let i = 0; i < 60; i++) { const sd = i % 2 ? 1 : -1, z = -5.2 - 16 * hash2(i, 2), x = sd * (3.2 + 6 * hash2(i, 1)), y = land(x, z); if (y < -0.05) continue; tuft(b, L, x, y, z, 0.3 + 0.2 * hash2(i, 3), i, 5); if (i % 3 === 0) blossom(fb, L, [x + 0.1, y + 0.25, z + 0.1], 0.06, P.petals[i % 4]); }
    b.build(this.root, true); fb.build(this.root, false, NOINK); wb.build(this.root, false, NOINK);
    // THE LANTERNS: square paper boxes in a dark frame
    this.lm = LANT.map(() => new THREE.MeshBasicMaterial({ color: "#ffd073", fog: false })); this.L = LANT.map(([x, y, z], i) => { const q = new THREE.Group(), fr = new Bat(), k = i < 7 ? 1 : 0.95; const pm = new THREE.Mesh(rbox(0.36 * k, 0.4 * k, 0.36 * k, 0.03), this.lm[i]); pm.layers.set(NOINK); q.add(pm); for (const s of [-1, 1]) { fr.rbox(L, 0.44 * k, 0.06, 0.44 * k, 0.02, TRS(0, s * 0.22 * k, 0), "#5a2f44"); for (const u of [-1, 1]) fr.box(L, s * 0.185 * k - 0.016, -0.2 * k, u * 0.185 * k - 0.016, s * 0.185 * k + 0.016, 0.2 * k, u * 0.185 * k + 0.016, "#5a2f44"); } fr.box(L, -0.18 * k, -0.01, 0.178 * k, 0.18 * k, 0.01, 0.2 * k, "#5a2f44"); if (i < 7) fr.box(L, -0.02, 0.2, -0.02, 0.02, 0.36, 0.02, "#5a2f44"); fr.build(q, false); q.position.set(x, y, z); this.root.add(q); return pm; });
    this.g = new Glows(this.root, LANT.map(([x, y, z]) => ({ p: new THREE.Vector3(x, y, z), s: 2.3, bias: 0.3 })), 0.6, true); this.pool = LANT.slice(7).map(() => new Pool(this.root)); this.wg = new Glows(this.root, [{ p: new THREE.Vector3(-4.6, 1.0, -12.2), s: 6 }, { p: new THREE.Vector3(-2.8, 1.0, -12.4), s: 5 }, { p: new THREE.Vector3(-4.9, 3.5, -12.6), s: 5 }], 0.6, true);
    this.pl = new Plates(this.root, 2, [0, 0, 0]);
  }
  update(id: number, f: number) {
    const d = duskAt(id, f), C = new THREE.Color("#ffb04e"), off = new THREE.Color("#f3dfc0"), on = new THREE.Color("#ffc55e"); this.pl.update(id, f); this.tub.uniforms.uT.value = 1.5 * cycSin(f, 1 / 16); this.tub.uniforms.uD.value = d;
    LANT.forEach(([x, , z], i) => { const k = lantAt(i, id, f), u = Math.max(0, Math.min(1, k)); this.lm[i].color.copy(off).lerp(on, u).multiplyScalar(0.92 + 0.55 * u + 0.5 * Math.max(0, k - 1)); this.g.col(i, C, (0.04 + 0.62 * d) * k); if (i >= 7) this.pool[i - 7].set(new THREE.Vector3(x, 0.02, z + 0.2), 1.0, 0.8, C, 0.5 * d * u); }); this.g.commit(true);
    this.wm.color.set("#ffd073").multiplyScalar(0.92 + 0.5 * d); for (let i = 0; i < 3; i++) this.wg.col(i, C, 0.08 + 0.4 * d); this.wg.commit(true);
  }
}
