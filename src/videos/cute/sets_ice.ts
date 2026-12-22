// OWNER: agent a (sets). THE ICE WORLD: one place used twice: round ICE (shots 1, 2, 3, 5, 7: pink winter sun) and round RIDGE (shot 6: night). THE MOUND (sets_mound), soft wind dunes, crisp
// turquoise ice slabs with light inside, bergs in the haze, the water (sets_water), the snow house (sets_house) and, at night, THE LETTER HILL: one broad snow hill over a frozen lake with an ice
// face, far out on the lake; its two snow steps are story LEDGES (blown up by HILL_K round the lens).
import * as THREE from "three";
import { Bat } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { V3, ICE, RIDGE, LEDGES, HILL_K, HILL_O, hillW, hash2, auroraAt, k1 } from "./story";
import { vn, sm } from "./sets_mat";
import { landMat, clearMat, floe, berg, dune } from "./sets_cukit";
import { buildMound } from "./sets_mound";
import { Water } from "./sets_water";
import { House } from "./sets_house";
import { sunNow } from "./sets_sky";
/** the lake in hill units */
const LAKE = HILL_O[1] + (-0.36 - HILL_O[1]) / HILL_K;
const field = (b: Bat, far: Bat, o: V3, night: boolean, mound: THREE.Object3D) => {
  const [X, , Z] = o, s = night ? 9 : 0; buildMound(b, o, mound);
  if (!night) floe(b, X, -0.02, Z - 1.5, 4.6, 3.6, 0.42, 3, 19);
  // dunes round the cast: broad, one behind the other
  for (const [x, z, w, h, d, q] of night ? [[-2.1, -1.2, 1.5, 0.72, 0.8, 1], [2.2, -1.3, 1.6, 0.8, 0.9, 2], [0.2, -1.1, 1.3, 0.34, 0.5, 3]] : [[-1.95, -1.15, 1.6, 0.74, 0.8, 1], [2.2, -1.35, 1.7, 0.86, 0.9, 2], [-0.5, -2.5, 2.2, 0.5, 0.9, 4], [3.3, -3.0, 1.9, 0.8, 1.0, 5], [-3.4, -2.6, 1.8, 0.74, 0.9, 6]]) dune(b, X + x, -0.08, Z + z, w, h, d, q + s);
  // ice slabs standing in the snow: low, broad, clear
  for (const [x, z, w, h, q] of night ? [[-2.7, -2.0, 1.7, 0.62, 31], [2.8, -2.2, 1.9, 0.66, 32]] : [[-1.35, -3.3, 1.7, 0.6, 31], [1.5, -3.6, 1.9, 0.72, 32], [-3.5, -3.9, 2.0, 0.8, 33], [3.9, -4.2, 2.2, 0.9, 34]]) berg(b, X + x, -0.12, Z + z, w, h, q + s, 0, "#ffc8d4", 0.3);
  // bergs over the water, further = hazier
  const hz = night ? "#4a6ad8" : "#d6c8fa";
  for (const [x, z, w, h, q, k] of [[7.0, -12, 4.2, 1.5, 6, 0.05], [-8.2, -13, 4.4, 1.5, 7, 0.05], [13.5, -27, 12, 3.8, 2, 0.14], [-14, -31, 13, 4.2, 1, 0.18], [1, -48, 15, 4.0, 3, 0.4], [-32, -46, 20, 5.6, 4, 0.42], [31, -44, 20, 5.8, 5, 0.42]]) if (!night || Math.abs(x) > 6) berg(b, X + x, -0.42, Z + z, w, h, q + s, k, hz);
  for (const [x, z, r, q] of [[5.2, -8.2, 1.2, 2], [-5.6, -9, 1.3, 1], [3.2, -16, 1.8, 4], [-4.4, -18, 2.0, 3]]) if (!night) floe(far, X + x, -0.2, Z + z, r, r * 0.6, 0.2, q + s, 11);
};
/** THE LETTER HILL (local to RIDGE) */
const HX = (x: number) => { const a = Math.abs(x + 0.15); return 1 - 0.42 * sm((a - 2.7) / 1.7) - 0.58 * sm((a - 4.2) / 3.2); };
/** the upper step ends in soft shoulders beside the word: the island is a snow mesa, not a shelf */
const HU = (x: number) => 1 - 0.62 * sm((Math.abs(x) - 2.0) / 0.95) + 0.06 * (vn(x * 1.4 + 5, 3) - 0.5);
const hill = (parent: THREE.Object3D) => {
  const b = new Bat(), [[, y1, z1, d1], [, y2, z2, d2]] = LEDGES, f1 = z1 + d1, f2 = z2 + d2, HI = new THREE.Color("#fff8fd"), LO = new THREE.Color("#8fa2f2"), c = new THREE.Color();
  // the snow: a profile swept across x (lip, step, lip, step, back), its edges wander softly
  const PR: [number, number, number][] = [[f1 + 0.08, y1 - 0.24, 1], [f1 + 0.13, y1 - 0.16, 1], [f1 + 0.08, y1 - 0.09, 1], [f1 - 0.06, y1 - 0.04, 1], [f1 - 0.28, y1, 0.5], [f1 - 0.6, y1, 0], [f2 + 0.14, y1 + 0.02, 0.2], [f2 + 0.12, y1 + 0.3, 1], [f2 + 0.15, y2 - 0.21, 1], [f2 + 0.08, y2 - 0.1, 1], [f2 - 0.06, y2 - 0.02, 1], [f2 - 0.3, y2, 0.4], [f2 - 1.1, y2, 0], [f2 - 1.8, y2 - 0.3, 0], [f2 - 3.2, y2 - 1.6, 0], [f2 - 4.4, LAKE - 0.3, 0]];
  const nx = 150, pos: number[] = [], col: number[] = [], idx: number[] = [], W = 7.6;
  for (let i = 0; i <= nx; i++) for (let j = 0; j < PR.length; j++) { const x = -W + (2 * W * i) / nx, k = HX(x), [z, y0, q] = PR[j], y = y0 > y1 + 0.05 ? y1 + (y0 - y1) * HU(x) : y0, wv = 0.2 * (vn(x * 1.15 + 3, j > 6 ? 9 : 2) - 0.5) + 0.1 * (vn(x * 2.7, j > 6 ? 5 : 1) - 0.5), drip = j === 0 || j === 7 ? -0.12 * vn(x * 1.7 + 8, j) : 0; pos.push(x, LAKE - 0.25 + (y - LAKE + 0.25) * k + drip * k, z - 0.045 * x * x + wv * q); const shade = j < 2 ? 0.75 : j === 2 ? 0.35 : j === 7 ? 0.7 : j === 8 ? 0.45 : 0.1; c.copy(HI).lerp(LO, Math.min(1, shade + 0.25 * sm((vn(x * 2.1, j * 0.9) - 0.5) / 0.3))); if (j > 5 && j < 9) c.lerp(LO.clone().set("#1b2f9c"), j === 8 ? 0.7 : 0.95); col.push(c.r, c.g, c.b); }
  for (let i = 0; i < nx; i++) for (let j = 0; j < PR.length - 1; j++) { const a = i * PR.length + j, d = a + PR.length; idx.push(a, d, a + 1, a + 1, d, d + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); b.add(g, landMat());
  // the ice faces under the lips: big flat facets, light inside
  const face = (yA: number, yB: number, z0: number, rows: number, seed: number, up = false) => { const n = 22, P = (i: number, j: number): number[] => { const x = -6.8 + (13.6 * (i + (j % 2) * 0.5 + 0.5 * (hash2(i, j + seed) - 0.5))) / n, k = HX(x), v = j / rows; return [x, LAKE - 0.25 + (yA + (yB - yA) * v * (up ? HU(x) : 1) - LAKE + 0.25) * k, z0 - 0.045 * x * x + 0.3 * (1 - v) + 0.34 * (hash2(i, j * 3 + seed) - 0.5)]; }, ps: number[] = [], cs: number[] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) { const q = [P(i, j), P(i + 1, j), P(i, j + 1), P(i + 1, j + 1)]; [[0, 1, 2], [1, 3, 2]].forEach((t, k) => { const h = hash2(i * 2 + k, j + seed * 5); for (const e of t) { ps.push(...q[e]); const v = (j + (e > 1 ? 1 : 0)) / rows; c.set(["#2c7cd0", "#3796d6", "#2869c0", "#47b2d8"][Math.floor(h * 3.99)]).lerp(HI.clone().set("#a4f4ea"), 0.4 * Math.pow(1 - v, 2)).lerp(LO.clone().set(up ? "#16247e" : "#1c3fa0"), up ? 0.62 + 0.12 * v : 0.3 * v); cs.push(c.r, c.g, c.b); } }); }
    const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(ps, 3)); m.setAttribute("color", new THREE.Float32BufferAttribute(cs, 3)); m.computeVertexNormals(); b.add(m, clearMat()); };
  face(LAKE - 0.25, y1 - 0.12, f1 - 0.16, 2, 3); face(y1 - 0.06, y2 - 0.13, f2 + 0.03, 2, 8, true);
  // low snow drifts at its waterline, open in the middle, so the ice shows
  for (const [x, z, w, h, d, q] of [[-2.35, -4.75, 1.3, 0.34, 0.5, 21], [2.45, -4.75, 1.4, 0.38, 0.5, 22], [-4.6, -5.0, 2.0, 0.6, 0.8, 26], [4.7, -5.0, 2.0, 0.66, 0.8, 27]]) dune(b, x, LAKE - 0.08, z, w, h, d, q, "#7f92ec", "#f6f6ff");
  b.build(parent, true);
};
export class IceShell {
  root = new THREE.Group(); private day = new THREE.Group(); private night = new THREE.Group(); private hill = new THREE.Group(); private water: Water; private house: House;
  constructor() {
    this.root.add(this.day, this.night); this.night.add(this.hill); this.hill.position.set(...hillW([0, 0, 0])); this.hill.scale.setScalar(HILL_K);
    for (const [o, n, g] of [[ICE, false, this.day], [RIDGE, true, this.night]] as [V3, boolean, THREE.Group][]) { const b = new Bat(), far = new Bat(); field(b, far, o, n, g); b.build(g, true); far.build(g, false, NOINK); }
    hill(this.hill); this.water = new Water(this.root, -0.36); this.house = new House(this.root);
  }
  update(f: number, night: boolean, tint: THREE.Color) {
    this.day.visible = !night; this.night.visible = night; this.house.update(f);
    const az = (Math.atan2(sunNow(f, new THREE.Vector3()).p.x, -sunNow(f, new THREE.Vector3()).p.z) * 180) / Math.PI; this.water.update(f, night, tint, az, auroraAt(f), f >= 230 && f < 605 ? k1(f, [[239, 0], [262, 1]]) : 0);
  }
}
