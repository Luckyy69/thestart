// OWNER: lead (sets). The places of "The yellow hat"; only the place of the shot is drawn. SHOP the quay before the hat shop, BRIDGE, QUAY nose to nose, MUSEUM, CLUB inside the head (two square windows = his eyes), BURST, STORE inside the shop, WALK along the bridge, WIDE the whole canal.
import * as THREE from "three";
import { shotAt, smooth, PL, Place, LEDGE, DECK, SHELF, STEP_Y, POD_Y, V3, BEAT, LITS, lidAt, bargeX, bossAt, nodAt, clamp01, k1, ring, win } from "./story";
import { Bat } from "./ha_bat";
import { freshMat } from "./ha_mat";
import { blk, Rmp } from "./ha_blk";
import { ramp } from "./ha_skit";
import { outline } from "./ha_line";
import { pic, patchTex, lightQuad, skyTex, rowTex, waterTex, flagTex, viewTex } from "./ha_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = (k = 0.26) => freshMat(k);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.Material, r = 0.03, hr = 0.04) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 8 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = false) => outline(B.build(g, cast), 0.004, 1, ff);
const PLUM: Rmp = ["#48205e", "#74367e"], DPLUM: Rmp = ["#2a1244", "#4a2468"], CORAL: Rmp = ["#c8403c", "#f87a56"], NEON: Rmp = ["#ff5a50", "#ff8a6a"], CREAM: Rmp = ["#f0b8a0", "#ffe4d0"], TEAL: Rmp = ["#0c6474", "#1ea09c"], COB: Rmp = ["#24429c", "#4a72dc"], STONE: Rmp = ["#5a66b4", "#a0aeec"], STONE2: Rmp = ["#4a549c", "#8490d8"], BRICK: Rmp = ["#a83e30", "#dc6c48"], PINK: Rmp = ["#c4587c", "#f498a0"], BLUE: Rmp = ["#3c58b0", "#7a9ae8"], LILA: Rmp = ["#6a48a8", "#a484dc"], LEAF: Rmp = ["#1a6a4c", "#3aa86a"];
const sun = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, floor: boolean, rot: number, k = 0.4, col = "#ff9a3a") => { const q = lightQuad(p, patchTex(), col); q.scale.set(w, h, 1); q.position.set(x, y, z); if (floor) q.rotation.set(-Math.PI / 2, 0, rot); else q.rotation.z = rot; (q.material as THREE.MeshBasicMaterial).opacity = k; return q; };
/** sky + the far row of houses */
const far = (R: THREE.Object3D, zs = -11, ry = 0.55, zr = -8.4, off = 0, gain = 1.12) => { pic(R, skyTex(), 20, 15, -10, -1.6, zs, { gain }); const t = rowTex().clone(); t.needsUpdate = true; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1.3, 1); t.offset.x = off; pic(R, t, 15.6, 3, -7.8, ry - 0.25, zr, { clear: true, order: 1, gain: 1.1 }); };
/** the canal laid flat */
const water = (R: THREE.Object3D, x: number, w: number, z0: number, z1: number, y = 0) => { const t = waterTex().clone(); t.needsUpdate = true; t.repeat.set(w / 4, (z1 - z0) / 4); const m = pic(R, t, w, z1 - z0, 0, 0, 0, { gain: 1.08 }); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(x, y, (z0 + z1) / 2); return t; };
const flags = (R: THREE.Object3D, x: number, w: number, z0: number, z1: number, y = 0.004) => { const t = flagTex().clone(); t.needsUpdate = true; t.repeat.set(w / 2, (z1 - z0) / 2); const m = pic(R, t, w, z1 - z0, 0, 0, 0, { gain: 1.02 }); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(x, y, (z0 + z1) / 2); };
/** a flower box: broad square blooms in broad square leaves */
const blooms = (B: Bat, x0: number, x1: number, y: number, z: number, m: THREE.Material, c: Rmp = ["#6a4ad8", "#a88cff"]) => { blk(B, x0, x1, y, y + 0.1, z - 0.07, z + 0.07, COB, 0.015, m); blk(B, x0 + 0.01, x1 - 0.01, y + 0.08, y + 0.15, z - 0.075, z + 0.075, LEAF, 0.02, m); const n = Math.max(2, Math.round((x1 - x0) / 0.2)); for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + 0.5)) / n, h = 0.02 * (i % 2); blk(B, x - 0.08, x + 0.08, y + 0.14 + h * 0.5, y + 0.192 + h * 0.5, z - 0.05, z + 0.09, i % 2 ? c : ["#c8d4ff", "#ffffff"], 0.005, m); } };
/** a square canal house: windows with broad cream frames, a stepped gable */
const house = (B: Bat, G: Bat, x: number, z: number, w: number, h: number, c: Rmp, m: THREE.Material, g: THREE.Material, cols: number, rows: number, y0 = 0, flower = -1) => { blk(B, x - w / 2, x + w / 2, y0 - 0.3, y0 + h, z - 0.5, z, c, 0.012, m); blk(B, x - w / 2 - 0.05, x + w / 2 + 0.05, y0 + h - 0.05, y0 + h + 0.06, z - 0.55, z + 0.07, CREAM, 0.012, m); blk(B, x - w * 0.33, x + w * 0.33, y0 + h + 0.05, y0 + h + 0.3, z - 0.5, z, c, 0.012, m); blk(B, x - w * 0.16, x + w * 0.16, y0 + h + 0.28, y0 + h + 0.5, z - 0.5, z, c, 0.012, m); blk(B, x - w * 0.19, x + w * 0.19, y0 + h + 0.48, y0 + h + 0.56, z - 0.52, z + 0.03, CREAM, 0.01, m);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const X = x - w / 2 + (w * (i + 0.5)) / cols, H = h / (rows + 0.25), Y = y0 + H * (j + 0.35), a = Math.min(0.2, (w / cols) * 0.33), b = H * 0.62; blk(B, X - a - 0.035, X + a + 0.035, Y - 0.035, Y + b + 0.035, z, z + 0.03, CREAM, 0.008, m); blk(G, X - a, X + a, Y, Y + b, z + 0.01, z + 0.04, (i + j) % 3 ? ["#2a4a98", "#5a8ad8"] : ["#ff9a60", "#ffc890"], 0.006, g); blk(B, X - 0.014, X + 0.014, Y, Y + b, z + 0.03, z + 0.05, CREAM, 0.003, m); if (j === flower) blooms(B, X - a - 0.03, X + a + 0.03, Y - 0.13, z + 0.1, m); } };
/** THE LEDGE in front: the calm ground of the words; below it panels and a long box of square blooms */
const ledge = (R: THREE.Object3D, c: Rmp, top: Rmp, inlay: Rmp, y = LEDGE.y, m = mt(), dy = 0.62) => { const g = grp(R), B = new Bat(); blk(B, -3, 3, -0.9, y - 0.05, LEDGE.z0 + 0.03, LEDGE.z1 - 0.02, c, 0.02, m); blk(B, -3, 3, y - 0.08, y, LEDGE.z0, LEDGE.z1, top, 0.02, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.92 - 0.42, i * 0.92 + 0.42, -0.8, y - 0.31, LEDGE.z1 - 0.045, LEDGE.z1 + 0.005, inlay, 0.02, m); for (let i = -2; i <= 2; i++) { const x = i * 0.92, Y = y - dy, z = LEDGE.z1 + 0.1; blk(B, x - 0.4, x + 0.4, Y - 0.3, Y, z - 0.09, z + 0.09, top, 0.02, m); blk(B, x - 0.38, x + 0.38, Y - 0.02, Y + 0.07, z - 0.1, z + 0.1, LEAF, 0.03, m); for (let k = 0; k < 3; k++) { const X = x - 0.25 + k * 0.25, h = 0.012 * ((k + i + 4) % 2); blk(B, X - 0.1, X + 0.1, Y + 0.05 + h, Y + 0.115 + h, z - 0.06, z + 0.125, (k + i + 4) % 2 ? ["#6a4ad8", "#a88cff"] : ["#c8d4ff", "#ffffff"], 0.006, m); blk(B, X - 0.035, X + 0.035, Y + 0.066 + h, Y + 0.1 + h, z + 0.1, z + 0.135, ["#1f4ad0", "#4a78f0"], 0.004, m); } } done(B, g); return g; };
/** the flat stone bridge: deck, rail, a broad square arch */
const bridge = (R: THREE.Object3D, z: number, deck: number, rail: number, x0: number, x1: number, arch: number, m: THREE.Material) => { const g = grp(R), B = new Bat(); plate(B, x0, x1, -0.5, deck, z - 0.5, z + 0.32, [[-arch, arch, -0.3, deck - 0.42]], STONE, m, 0.02, 0.1); blk(B, x0, x1, deck - 0.06, deck + 0.06, z + 0.2, z + 0.42, CREAM, 0.015, m); const n = Math.round((x1 - x0) / 0.62); for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + 0.5)) / n; blk(B, x - 0.25, x + 0.25, deck + 0.08, rail - 0.1, z + 0.27, z + 0.35, STONE2, 0.012, m); } blk(B, x0, x1, deck + 0.04, rail - 0.05, z + 0.2, z + 0.31, STONE, 0.01, m); blk(B, x0, x1, rail - 0.09, rail, z + 0.17, z + 0.41, CREAM, 0.018, m); done(B, g, true, true); return g; };
/** the broad flat barge */
const barge = (R: THREE.Object3D, z: number, y: number) => { const g = grp(R, [0, y, z]), B = new Bat(), m = mt(); blk(B, -0.95, 0.95, -0.25, 0.26, -0.35, 0.35, ["#0e5a4a", "#2a9a70"], 0.05, m); blk(B, -1.0, 1.0, 0.2, 0.3, -0.4, 0.4, CORAL, 0.02, m); blk(B, -0.56, 0.56, 0.28, 0.8, -0.28, 0.28, ["#b8486a", "#f08a94"], 0.03, m); for (const x of [-0.3, 0.3]) { blk(B, x - 0.17, x + 0.17, 0.42, 0.7, 0.27, 0.31, CREAM, 0.01, m); blk(B, x - 0.13, x + 0.13, 0.455, 0.665, 0.29, 0.33, ["#2a4a98", "#5a8ad8"], 0.006, m); } for (const sd of [-1, 1]) blooms(B, sd * 0.78 - 0.13, sd * 0.78 + 0.13, 0.29, 0.2, m); done(B, g); return g; };

class Shop {
  root = new THREE.Group(); private w: THREE.Texture; private spots: THREE.Mesh[]; private sweep: THREE.Mesh;
  constructor() {
    const R = grp(this.root, PL.shop), m = mt(), g = lit(0.3); far(R, -11, 0.7, -8.4, 0.18); this.w = water(R, 1.6, 9, -8.4, -1.7, -0.12); bridge(R, -4.6, 0.7, 1.1, -1.2, 5, 1.7, m);
    { const B = new Bat(); blk(B, 0.74, 1.8, 0.1, 0.98, -4.0, -3.3, STONE2, 0.02, m); blk(B, 0.68, 1.86, 0.9, 0.99, -4.05, -3.22, CREAM, 0.015, m); done(B, R); }
    // the hat shop: a big square window, a broad striped awning
    const W: Hole = [-1.28, -0.4, 0.8, 1.62], z = -1.3; { const B = new Bat(); plate(B, -3.4, -0.2, -0.1, 1.74, z - 0.14, z, [W], ["#a83a34", "#e87450"], m); done(B, R, true, true); const Q = new Bat(); plate(Q, W[0] - 0.09, W[1] + 0.09, W[2] - 0.09, W[3] + 0.09, z - 0.02, z + 0.06, [W], CREAM, m, 0.03, 0.02); blk(Q, -3.4, -0.17, 0, 0.62, z, z + 0.05, TEAL, 0.012, m); blk(Q, -3.4, -0.17, 0.6, 0.67, z, z + 0.08, CREAM, 0.012, m); blk(Q, -0.27, -0.14, 0, 1.72, z - 0.16, z + 0.03, CREAM, 0.012, m); done(Q, R, true, true); blooms(new Bat(), 0, 1, 0, 0, m); const F = new Bat(); blooms(F, W[0] - 0.02, W[1] + 0.02, W[2] - 0.22, z + 0.12, m); done(F, R); }
    { const B = new Bat(); for (let i = 0; i < 6; i++) { const x = -1.42 + i * 0.205; blk(B, x, x + 0.205, 1.53, 1.73, z, z + 0.34, i % 2 ? CREAM : COB, 0.012, m); } blk(B, -1.46, -0.15, 1.71, 1.755, z, z + 0.38, CORAL, 0.012, m); done(B, R); }
    { const B = new Bat(); blk(B, -2.2, -0.2, 0, 1.7, -2.35, -2.25, ["#ff9a70", "#ffc49a"], 0.01, g); blk(B, -2.2, -0.2, 1.62, 1.7, -2.25, -2.0, CREAM, 0.01, m); done(B, R, false); }
    // across the water on the right: the baker's house with the moon sign; the otter's low crate
    { const B = new Bat(), G = new Bat(); house(B, G, 2.0, -2.0, 1.36, 3.0, PINK, m, g, 2, 3); blk(B, 0.38, 0.96, -0.02, 0.42, -1.36, -0.84, COB, 0.03, m); blk(B, 0.35, 0.99, 0.34, 0.42, -1.39, -0.81, CREAM, 0.012, m); done(B, R); done(G, R, false); }
    { const B = new Bat(); blk(B, -3.4, 4, -0.5, 0, -1.7, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R, false); flags(R, 0.3, 7.4, -1.7, 0.4); }
    ledge(R, ["#1f3a8c", "#3f62cc"], CREAM, ["#182c70", "#2c4aa4"], LEDGE.y + 0.045, m, 0.42);
    this.sweep = sun(R, 0, 1.6, -1.2, 0.9, 3.4, false, -0.35, 0.0, "#ffd080");
    this.spots = [[0.62, 0.8, -1.16, 0.9, 1.2], [-0.82, 1.2, -1.8, 0.9, 1.0], [-0.64, 1.95, -1.28, 1.0, 0.6], [1.05, 1.3, -4.05, 1.6, 1.2], [0.82, 2.12, -1.98, 0.8, 0.7]].map(([x, y, q, w, h]) => sun(R, x, y, q, w, h, false, 0, 0, "#ffc860"));
  }
  update(f: number) { const id = shotAt(f).id; this.w.offset.x = f * 0.0011; const u = clamp01((f - 1) / 17); this.sweep.position.x = -1.7 + 3.4 * u; (this.sweep.material as THREE.MeshBasicMaterial).opacity = id === 1 && u < 1 ? 0.42 * Math.sin(u * Math.PI) : 0; this.spots.forEach((s, i) => { (s.material as THREE.MeshBasicMaterial).opacity = id === 4 ? 0.5 * smooth((f - LITS[i]) / 3) : 0; }); }
}
class Bridge {
  root = new THREE.Group(); private w: THREE.Texture; private b: THREE.Group;
  constructor() {
    const R = grp(this.root, PL.bridge), m = mt(), g = lit(0.3); far(R, -13, 0.9, -9.6, 0.42); this.w = water(R, 0, 16, -9.6, -0.6, 0.0); bridge(R, DECK.z, DECK.y, DECK.rail - 0.28, -6, 6, 2.1, m);
    { const B = new Bat(), G = new Bat(); house(B, G, -3.5, -5.9, 1.7, 3.6, BRICK, m, g, 3, 4); house(B, G, 3.6, -5.9, 1.7, 3.4, BLUE, m, g, 3, 4); done(B, R); done(G, R, false); }
    { const B = new Bat(); blk(B, 0.74, 1.72, -0.3, 1.36, -3.7, -3.2, STONE2, 0.02, m); blk(B, 0.68, 1.78, 1.32, 1.42, -3.76, -3.12, CREAM, 0.015, m); for (const sd of [-1, 1]) { blk(B, sd * 0.69 - 0.4, sd * 0.69 + 0.4, -0.1, 0.56, -0.66, -0.02, sd > 0 ? COB : PLUM, 0.02, m); blk(B, sd * 0.69 - 0.43, sd * 0.69 + 0.43, 0.54, 0.6, -0.7, 0.02, CREAM, 0.012, m); } blk(B, -3, 3, -0.4, 0.05, -0.8, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R); }
    this.b = barge(R, -3.1, 0.34); ledge(R, ["#7a2a4a", "#c04c62"], CREAM, ["#5c1f42", "#963a58"]);
  }
  update(f: number) { this.w.offset.x = f * 0.0012; this.b.position.x = bargeX(f); this.b.position.y = 0.34 + 0.012 * Math.sin(f * 0.14); }
}
class Quay {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.quay), m = mt(), g = lit(0.3); pic(R, skyTex(), 20, 15, -10, -1.6, -11, { gain: 1.12 });
    { const B = new Bat(), z = -2.0; blk(B, -4, 4, -0.2, 3.2, z - 0.3, z, ["#4c3f9e", "#7f74d4"], 0.01, m); blk(B, -4, 4, 0, 0.72, z, z + 0.05, ["#35297c", "#5548a8"], 0.012, m); blk(B, -4, 4, 0.7, 0.78, z, z + 0.08, CREAM, 0.012, m); for (const x of [-1.75, 0.02, 1.8]) { blk(B, x - 0.42, x + 0.42, 1.06, 2.14, z, z + 0.05, CREAM, 0.015, m); blk(B, x - 0.34, x + 0.34, 1.14, 2.06, z + 0.02, z + 0.07, ["#24407e", "#4a78c4"], 0.01, m); blk(B, x - 0.022, x + 0.022, 1.14, 2.06, z + 0.05, z + 0.1, CREAM, 0.004, m); blk(B, x - 0.34, x + 0.34, 1.58, 1.62, z + 0.05, z + 0.1, CREAM, 0.004, m); for (const sd of [-1, 1]) blk(B, x + sd * 0.64 - 0.19, x + sd * 0.64 + 0.19, 1.06, 2.14, z, z + 0.05, ["#c4446a", "#f08098"], 0.015, m); blooms(B, x - 0.44, x + 0.44, 0.9, z + 0.13, m); } blk(B, -4, 4, 2.26, 2.35, z, z + 0.14, CREAM, 0.012, m); blk(B, -4, 4, 2.35, 3.3, z, z + 0.08, ["#5a4cb0", "#8a80dc"], 0.012, m); done(B, R); }
    { const B = new Bat(); blk(B, -3.4, 4, -0.5, 0, -2, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R, false); } sun(R, -0.7, 1.5, -1.86, 2.2, 1.5, false, 0.25, 0.2, "#ff9a50"); ledge(R, TEAL, CREAM, ["#0a4a5a", "#11707a"]); void g;
  }
  update(_f: number) { /* still */ }
}
class Museum {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.museum), m = mt(), z = -0.5; { const B = new Bat(); blk(B, -4, 4, -0.3, 4, z - 0.2, z, ["#1c5a66", "#2f8a8c"], 0.01, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.5 - 0.115, i * 0.5 + 0.115, 0.7, 4, z, z + 0.012, ["#1a5060", "#2a7e82"], 0.004, m); blk(B, -4, 4, 2.3, 2.4, z, z + 0.12, CREAM, 0.012, m); blk(B, -4, 4, 2.4, 4, z, z + 0.08, ["#7a2a44", "#a83e54"], 0.012, m); blk(B, -4, 4, -0.3, 0.52, z, z + 0.05, ["#5a1f3c", "#8e3450"], 0.012, m); blk(B, -4, 4, 0.5, 0.58, z, z + 0.1, CREAM, 0.012, m); done(B, R); }
    // broad flat curtains on both sides
    { const B = new Bat(); for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const a = sd * (0.86 + i * 0.16), b = sd * (0.86 + i * 0.16 + 0.17); blk(B, Math.min(a, b), Math.max(a, b), 0.6, 2.5, z + 0.03, z + 0.12 + 0.04 * (i % 2), i % 2 ? CORAL : ["#a83038", "#e05a50"], 0.02, m); } done(B, R); }
    sun(R, 0, 1.4, z + 0.02, 1.9, 2.0, false, 0, 0.35, "#ffb060"); ledge(R, ["#6a2440", "#a83e58"], CORAL, ["#50183a", "#84304e"], 0.62);
  }
  update(_f: number) { /* still */ }
}
/** INSIDE THE HEAD: a night club of plum and coral; the two square windows are his eyes, the bright canal lies behind them */
class Club {
  root = new THREE.Group(); private step: THREE.Group; private lids: THREE.Group[] = []; private belt: THREE.Group; private carpet: THREE.Group; private view: THREE.Texture; private spot: THREE.Mesh; private door: THREE.Mesh; private pods: THREE.Group; private pools: THREE.Mesh[] = [];
  constructor() {
    const R = grp(this.root, PL.club), m = mt(), g = lit(0.42), z = -1.55, W: Hole[] = [[-1.24, -0.62, 1.34, 2.04], [0.62, 1.24, 1.34, 2.04]];
    this.view = viewTex().clone(); this.view.needsUpdate = true; this.view.repeat.set(0.75, 1); pic(R, this.view, 5, 2.4, -2.5, 0.86, z - 0.9, { gain: 1.35 });
    { const B = new Bat(); plate(B, -4, 4, -0.2, 4.2, z - 0.14, z, W, ["#3a1a5e", "#5e2c84"], m); done(B, R, true, true); const Q = new Bat(); for (const h of W) plate(Q, h[0] - 0.11, h[1] + 0.11, h[2] - 0.11, h[3] + 0.11, z - 0.02, z + 0.09, [h], ["#ffb8a4", "#ffe0d0"], m, 0.05, 0.05); for (const sd of [-1, 1]) { const a = sd * 0.94; blk(Q, a - 0.38, a + 0.38, 2.26, 2.37, z, z + 0.1, ["#5a2a2a", "#8a4a34"], 0.03, m); } done(Q, R, true, true); }
    for (const h of W) { const q = grp(R), B = new Bat(); blk(B, h[0] - 0.04, h[1] + 0.04, 0, 0.8, z - 0.1, z - 0.03, ["#e89a84", "#ffc8ac"], 0.03, m); blk(B, h[0] - 0.04, h[1] + 0.04, -0.03, 0.05, z - 0.11, z - 0.01, ["#5a2a4a", "#7a3a5a"], 0.02, m); done(B, q, false); this.lids.push(q); }
    // the door: broad and square, a frame of glowing coral, warm plum light behind it
    { const B = new Bat(); blk(B, -0.46, 0.46, 0, 2.06, z, z + 0.04, ["#7a2a7a", "#c0509a"], 0.02, m); blk(B, -0.4, -0.02, 0, 1.98, z + 0.02, z + 0.07, ["#5a1f70", "#8a3a94"], 0.015, m); blk(B, 0.02, 0.4, 0, 1.98, z + 0.02, z + 0.07, ["#5a1f70", "#8a3a94"], 0.015, m); for (const sd of [-1, 1]) for (const y of [0.55, 1.28]) blk(B, sd * 0.21 - 0.13, sd * 0.21 + 0.13, y, y + 0.55, z + 0.06, z + 0.09, ["#7a2f88", "#b0509e"], 0.015, m); done(B, R); const Q = new Bat(); for (const sd of [-1, 1]) blk(Q, sd * 0.45 - 0.045, sd * 0.45 + 0.045, 0, 2.14, z + 0.02, z + 0.13, NEON, 0.02, g); blk(Q, -0.495, 0.495, 2.05, 2.15, z + 0.02, z + 0.14, NEON, 0.02, g); done(Q, R, false); }
    { const B = new Bat(); blk(B, -4, 4, 2.62, 2.7, z, z + 0.12, NEON, 0.012, g); blk(B, -4, 4, 2.7, 4.2, z, z + 0.2, DPLUM, 0.02, m); blk(B, -4, 4, 0, 0.62, z, z + 0.04, ["#2a1244", "#48246c"], 0.012, m); for (let i = -4; i <= 4; i++) if (i) blk(B, i * 0.9 - 0.4, i * 0.9 + 0.4, 0.1, 0.54, z + 0.02, z + 0.07, i % 2 ? ["#3c1a60", "#62308c"] : ["#5a1f5a", "#8a3a80"], 0.02, m); done(B, R); }
    // the floor of large tiles, the belt, the calm front
    { const B = new Bat(); for (let i = -5; i <= 5; i++) for (let k = 0; k < 2; k++) blk(B, i * 0.6 - 0.292, i * 0.6 + 0.292, -0.1, -0.012, -1.5 + k * 0.6, -0.92 + k * 0.6, (i + k) % 2 ? ["#4a2470", "#5c2f88"] : ["#8a3a80", "#a04a90"], 0.01, m); done(B, R, false); }
    this.belt = grp(R); { const B = new Bat(); for (let i = -14; i <= 14; i++) blk(B, i * 0.3 - 0.138, i * 0.3 + 0.138, -0.06, 0, -0.3, 0.36, i % 2 ? ["#2f3f94", "#4a62c4"] : ["#26347e", "#3c52b0"], 0.012, m); done(B, this.belt, false); }
    this.carpet = grp(R); { const B = new Bat(); blk(B, -4, 4, -0.05, 0.012, -0.3, 0.37, ["#c23a48", "#e85a5a"], 0.008, m); blk(B, -4, 4, -0.05, 0.016, 0.26, 0.3, CREAM, 0.004, m); blk(B, -4, 4, -0.05, 0.016, -0.24, -0.2, CREAM, 0.004, m); done(B, this.carpet, false); }
    { const B = new Bat(); blk(B, -4, 4, -1.6, -0.03, 0.34, 0.52, ["#2e1450", "#542a80"], 0.02, m); blk(B, -4, 4, -0.09, 0.0, 0.32, 0.56, ["#ff7a6a", "#ffa890"], 0.015, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.92 - 0.42, i * 0.92 + 0.42, -1.4, -0.36, 0.48, 0.535, i % 2 ? ["#3c1a60", "#5a2c84"] : ["#4e1c58", "#74307a"], 0.025, m); for (let i = -12; i <= 12; i++) blk(B, i * 0.2 - 0.075, i * 0.2 + 0.075, -0.74, -0.6, 0.52, 0.56, (["#ff7a6a", "#ffa890"] as Rmp), 0.012, i % 2 ? m : g); done(B, R); }
    this.step = grp(R); { const B = new Bat(); blk(B, -0.62, 0.62, -1, 0, -0.95, -0.3, ["#3a2a90", "#5a48c0"], 0.02, m); blk(B, -0.66, 0.66, -0.07, 0.002, -0.98, -0.27, ["#ff7a6a", "#ffb098"], 0.012, g); done(B, this.step); }
    this.spot = sun(R, 0, 1.5, z + 0.15, 2.2, 2.4, false, 0, 0.0, "#ff9ab0"); this.door = sun(R, 0, 1.0, z + 0.12, 1.4, 2.2, false, 0, 0.18, "#ff70a0"); for (const x of [-0.66, 0, 0.66]) this.pools.push(sun(R, x, 0.024, 0.02, 0.62, 0.6, true, 0, 0, "#ffd890"));
    this.pods = grp(R); { const B = new Bat(); for (const sd of [-1, 1]) { blk(B, sd * 0.62 - 0.34, sd * 0.62 + 0.34, -0.2, POD_Y - 0.05, -0.95, -0.42, ["#3a2a90", "#5a48c0"], 0.02, m); blk(B, sd * 0.62 - 0.38, sd * 0.62 + 0.38, POD_Y - 0.07, POD_Y, -0.98, -0.38, ["#ff7a6a", "#ffb098"], 0.012, m); } done(B, this.pods); }
  }
  update(f: number) {
    const id = shotAt(f).id, L = lidAt(f), vip = id === 11 || id === 12; for (const q of this.lids) q.position.y = 2.08 - 0.74 * L; this.step.visible = STEP_Y[id] !== undefined; const b = bossAt(f); this.step.position.set(b ? b.p[0] - PL.club[0] : 0, STEP_Y[id] ?? -3, 0); this.carpet.visible = vip; this.belt.visible = !vip;
    const v = id === 6 ? 0.037 : id === 7 ? 0.066 : id === 8 ? (f < BEAT.stuffed + 4 ? 0.105 : 0) : 0; this.belt.position.x = id === 8 && v === 0 ? -((26 * 0.105) % 0.6) : -(((f - shotAt(f).a) * v) % 0.6);
    this.view.offset.x = id === 14 ? 0.05 + 0.006 * (f - 490) : 0.12 + 0.0008 * f; (this.spot.material as THREE.MeshBasicMaterial).opacity = id === 16 ? 0.55 * smooth((f - 588) / 5) : vip ? 0.4 : 0.12; this.pools.forEach((p, i) => { p.visible = vip; (p.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.1 * Math.sin(f * 0.3 + i * 2); });
    (this.door.material as THREE.MeshBasicMaterial).opacity = id === 14 ? 0.18 + 0.5 * Math.max(...BEAT.alarm.map((a) => win(f, a - 1, a + 11, 2, 7))) : 0.18; this.pods.visible = id === 11;
  }
}
class Burst {
  root = new THREE.Group(); private w: THREE.Texture;
  constructor() { const R = grp(this.root, PL.burst), m = mt(), g = lit(0.3); far(R, -11, 0.25, -7.6, 0.7); this.w = water(R, 0, 14, -7.6, -1.4, -0.1); { const B = new Bat(), G = new Bat(); house(B, G, -2.15, -4.4, 1.2, 1.3, TEAL, m, g, 2, 2); house(B, G, 2.2, -4.4, 1.25, 1.15, BRICK, m, g, 2, 2); blk(B, -4, 4, -0.5, 0, -1.4, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R); done(G, R, false); } ledge(R, ["#4a2a8c", "#7a50c4"], CREAM, ["#382070", "#5c3ca0"], LEDGE.y + 0.015, m, 0.5); }
  update(f: number) { this.w.offset.x = f * 0.0011; }
}
class Store {
  root = new THREE.Group(); private hats: THREE.Group[] = []; private spot: THREE.Mesh;
  constructor() {
    const R = grp(this.root, PL.store), m = mt(), g = lit(0.3), z = -1.0; { const B = new Bat(); blk(B, -4, 4, -0.2, 4, z - 0.2, z, ["#c04a5e", "#f0868a"], 0.01, m); for (const y of [1.52, 2.24]) { blk(B, -4, 4, y - 0.05, y, z, z + 0.34, CREAM, 0.012, m); blk(B, -4, 4, y - 0.12, y - 0.05, z, z + 0.26, ["#8a2f52", "#a83e5e"], 0.012, m); } blk(B, -4, 4, 0.2, 1.1, z, z + 0.05, ["#7a2648", "#a83a58"], 0.012, m); blk(B, -4, 4, 2.86, 2.96, z, z + 0.2, CREAM, 0.012, m); blk(B, -4, 4, 2.96, 4, z, z + 0.14, PLUM, 0.012, m); done(B, R); }
    // the other hats: plum, teal, coral, blue; square crowns on the shelves
    const C: Rmp[] = [["#5a2a8c", "#9058c8"], ["#0e6474", "#34aaa8"], ["#a82e4e", "#e0607a"], ["#2a4298", "#5c80e0"], ["#1a6a4c", "#44b478"]]; let k = 0; for (const [y, xs] of [[1.52, [-1.15, 0.52, 1.2]], [2.24, [-0.98, -0.3, 0.38, 1.06]]] as [number, number[]][]) for (const x of xs) { const q = grp(R, [x, y, z + 0.17]), B = new Bat(), c = C[k++ % 5]; blk(B, -0.27, 0.27, 0, 0.055, -0.14, 0.14, c, 0.012, m); blk(B, -0.17, 0.17, 0.05, 0.3, -0.1, 0.1, c, 0.025, m); blk(B, -0.176, 0.176, 0.07, 0.13, -0.105, 0.106, CREAM, 0.006, m); done(B, q); this.hats.push(q); }
    // the square box where THE hat waits
    { const B = new Bat(); blk(B, SHELF.x - 0.33, SHELF.x + 0.33, -0.2, SHELF.y - 0.05, -0.24, 0.2, ["#2f3f9c", "#5470d8"], 0.02, m); blk(B, SHELF.x - 0.37, SHELF.x + 0.37, SHELF.y - 0.07, SHELF.y + 0.01, -0.28, 0.2, CREAM, 0.015, m); blk(B, -4, 4, -0.4, 0, -1, 0.4, PLUM, 0.01, m); done(B, R); } this.spot = sun(R, SHELF.x, 1.3, z + 0.36, 1.3, 1.5, false, 0, 0.5, "#ffd890"); sun(R, -0.75, 1.75, z + 0.06, 1.3, 1.6, false, 0.2, 0.2); ledge(R, ["#0c5a6a", "#168a8e"], CORAL, ["#0a4a5a", "#11707a"]); void g;
  }
  update(f: number) { (this.spot.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - smooth((f - BEAT.leap) / 8)) + 0.05; this.hats.forEach((h, i) => { const u = clamp01((f - BEAT.clap - (i % 4)) / 7); h.position.y = (i < 3 ? 1.52 : 2.24) + 0.05 * Math.sin(u * Math.PI); h.rotation.z = 0.06 * win(f, 362, 384, 3, 3) * Math.sin(f * 0.5 + i * 2); }); }
}
class Walk {
  root = new THREE.Group(); private row: THREE.Group; private rail: THREE.Group; private lp: THREE.Group; private bp: THREE.Group; private w: THREE.Texture;
  constructor() {
    const R = grp(this.root, PL.walk), m = mt(), g = lit(0.3); pic(R, skyTex(), 20, 15, -10, -1.6, -11, { gain: 1.14 }); this.row = grp(R); { const t = rowTex().clone(); t.needsUpdate = true; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1.6, 1); t.offset.x = 0.3; pic(this.row, t, 19.2, 3, -9.6, 0.3, -7.6, { clear: true, order: 1, gain: 1.1 }); } this.w = water(R, 0, 16, -7.6, -1.3, -0.2);
    this.rail = grp(R); { const B = new Bat(); blk(B, -5, 5, 0, 0.62, -1.0, -0.86, STONE, 0.012, m); for (let i = -8; i <= 8; i++) blk(B, i * 0.62 - 0.26, i * 0.62 + 0.26, 0.1, 0.5, -0.88, -0.83, STONE2, 0.015, m); blk(B, -5, 5, 0.6, 0.7, -1.06, -0.78, CREAM, 0.018, m); done(B, this.rail); }
    const post = (c: Rmp, y: number, w: number) => { const q = grp(R), B = new Bat(); blk(B, -w, w, -0.1, y - 0.06, -0.92, -0.4, c, 0.02, m); blk(B, -w - 0.03, w + 0.03, y - 0.07, y, -0.96, -0.36, CREAM, 0.012, m); done(B, q); return q; }; this.lp = post(PLUM, 0.62, 0.44); this.bp = post(["#a83a4e", "#e86a6a"], 1.0, 0.32);
    { const B = new Bat(); blk(B, -5, 5, -0.5, 0, -1, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R, false); flags(R, 0, 10, -0.86, 0.4); } ledge(R, ["#24429c", "#4468d0"], CREAM, ["#1a3078", "#3250ac"], 0.62); void g;
  }
  update(f: number) { const g = f - 452; this.row.position.x = -0.0005 * g; this.rail.position.x = -((0.001 * g) % 0.62); this.lp.position.x = 0.855 - 0.001 * g; this.bp.position.x = -0.655 - 0.001 * g; this.w.offset.x = f * 0.0012; }
}
class Wide {
  root = new THREE.Group(); private w: THREE.Texture; private b: THREE.Group;
  constructor() {
    const R = grp(this.root, PL.wide), m = mt(), g = lit(0.32); far(R, -14, 0.8, -11, 0.1); this.w = water(R, 0, 18, -11, -0.9, 0); bridge(R, -7.6, 1.42, 1.98, -8, 8, 1.9, m);
    { const B = new Bat(), G = new Bat(); ([[-2.35, -3.4, 1.5, 3.1, BRICK, 2], [-3.0, -5.4, 1.6, 3.5, LILA, 2], [2.65, -4.0, 1.4, 3.3, TEAL, 1], [3.2, -5.8, 1.5, 3.0, PINK, 1]] as [number, number, number, number, Rmp, number][]).forEach(([x, z, w, h, c, fl]) => house(B, G, x, z, w, h, c, m, g, 3, 4, 0.2, fl)); done(B, R); done(G, R, false); }
    { const B = new Bat(); blk(B, -5, -0.95, -0.3, 0.35, -3.4, -2.3, STONE, 0.02, m); blk(B, 0.72, 5, -0.3, 0.35, -4.0, -2.8, STONE, 0.02, m); blooms(B, 1.0, 2.0, 0.34, -2.95, m); blooms(B, -2.1, -1.1, 0.34, -2.45, m); done(B, R); }
    this.b = barge(R, -3.1, 0.18); { const B = new Bat(); blk(B, -5, 5, -0.5, 0, -0.9, 0.4, ["#8a4a6a", "#d08a90"], 0.02, m); done(B, R, false); } ledge(R, ["#1f3a8c", "#3f62cc"], CREAM, ["#182c70", "#2c4aa4"], LEDGE.y, m, 0.9);
  }
  update(f: number) { this.w.offset.x = f * 0.0012; this.b.position.x = bargeX(f); this.b.position.y = 0.18 + 0.012 * Math.sin(f * 0.14); void nodAt; void k1; void ring; }
}
export class Sets {
  root = new THREE.Group(); private on: Record<Place, { root: THREE.Group; update: (f: number) => void }> = { shop: new Shop(), bridge: new Bridge(), quay: new Quay(), museum: new Museum(), club: new Club(), burst: new Burst(), store: new Store(), walk: new Walk(), wide: new Wide() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
