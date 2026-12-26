// OWNER: lead (sets). THE SOUND POST ROOM: warm coral walls, mint trims, square hatches (the ears), one long belt with a calm berry front, the brain's window with the duck-shaped cloud, the shelf with four square lamps, the split wall (outside over inside), the REPLAY button.
import * as THREE from "three";
import { Bat } from "./hu_bat";
import { freshMat } from "./hu_mat";
import { blk, Rmp } from "./hu_blk";
import { canvasTex, hotMat } from "./hu_pkit";
import { outline } from "./hu_line";
import { sign } from "./hu_geo";
import { Glows } from "./hu_glow";
import { NOINK } from "../bridge/ink";
import { grp, flat, plate, layer } from "./hu_camp";
import { BELT, BT, HAT, WIN, SORT, NOOK, SHELF, LAMPS, SPLIT, BTN, BEAT, V3, bubAt, lampsAt, btnAt, duckAt, flashAt, shotAt, smooth, hash2 } from "./story";
const C = new THREE.Color(), COR: Rmp = ["#e8604e", "#ff9474"], COR2: Rmp = ["#f0705a", "#ffa684"], MINT: Rmp = ["#2aa890", "#a4f8d8"], BERRY: Rmp = ["#7a1e4a", "#a8345a"], PLUM: Rmp = ["#4a1e5a", "#6e2e72"], GOLD: Rmp = ["#f09a2a", "#ffe07a"], CREAM: Rmp = ["#f0c890", "#fff2d4"];
/** the belt: moving tiles on top, a calm front, a mint rail, a low row of broad drawers */
class Belt {
  g: THREE.Group; private t: THREE.Group;
  constructor(p: THREE.Object3D, private speed = 0, zf = BELT.z1) {
    const g = (this.g = grp(p)), B = new Bat(), m = freshMat(0.06), { y, z0 } = BELT, z1 = zf; blk(B, -2.4, 2.4, y - 0.1, y - 0.03, z0 - 0.02, z1 + 0.01, MINT, 0.015, m); blk(B, -2.4, 2.4, y - 0.52, y - 0.09, z0, z1 - 0.03, BERRY, 0.012, m); blk(B, -2.4, 2.4, y - 0.6, y - 0.5, z0, z1 + 0.02, MINT, 0.018, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.58 - 0.275, i * 0.58 + 0.275, y - 1.15, y - 0.62, z0, z1 - 0.02, i % 2 ? PLUM : ["#5a2668", "#84387e"], 0.02, m); blk(B, -2.4, 2.4, -2.2, y - 1.14, z0 - 0.1, z1 + 0.1, ["#331448", "#4a1e5a"], 0.01, m); outline(B.build(g, true), 0.004);
    this.t = grp(g); const Q = new Bat(); for (let i = -9; i <= 9; i++) blk(Q, i * 0.27 - 0.12, i * 0.27 + 0.12, y - 0.05, y, z0 + 0.02, z1 - 0.02, ["#5a2668", "#7a3a80"], 0.008, m); outline(Q.build(this.t, true), 0.004);
  }
  update(f: number) { this.t.position.x = ((f * this.speed) % 0.27 + 0.27) % 0.27; }
}
/** the wall: broad coral panels, a mint rail, a floor */
const wall = (g: THREE.Object3D, z = -1.0, m = freshMat(0.08), x0 = -4, x1 = 4) => { const B = new Bat(); for (let i = x0; i <= x1; i++) blk(B, i * 0.98 - 0.485, i * 0.98 + 0.485, 0.7, 5, z - 0.2, z, i % 2 ? COR : COR2, 0.015, m); blk(B, x0, x1, -0.2, 0.72, z - 0.1, z + 0.06, ["#b83a58", "#d8545e"], 0.015, m); blk(B, x0, x1, 0.66, 0.76, z - 0.1, z + 0.1, MINT, 0.02, m); blk(B, x0, x1, -0.4, -0.1, z, 0.4, PLUM, 0.01, m); outline(B.build(g, true), 0.004); return m; };
export class Sort {
  root = grp(new THREE.Group(), ...SORT); private belt = new Belt(this.root, 0.02); private sh: THREE.Group[] = []; private lamp: THREE.MeshBasicMaterial[] = []; private glow: Glows;
  constructor() {
    const R = this.root; wall(R); const { x, y, r, z } = HAT;
    for (const sd of [-1, 1]) { const g = grp(R, sd * x, y, z), B = new Bat(), m = freshMat(0.3); plate(B, -r - 0.1, r + 0.1, -r - 0.1, r + 0.1, -0.02, 0.1, 0.06, [-r, r, -r, r, 0.03], MINT, m); blk(B, -r - 0.04, r + 0.04, -r - 0.04, r + 0.04, -0.06, 0.012, ["#ffd89a", "#fff4c8"], 0.01, freshMat(0.7)); blk(B, -r - 0.16, r + 0.16, -r - 0.17, -r - 0.07, 0, 0.2, GOLD, 0.025, m); outline(B.build(g, true), 0.004, 1, true);
      const s = grp(g), K = new Bat(); for (let i = 0; i < 4; i++) blk(K, -r - 0.01, r + 0.01, -r + i * r * 0.5 + 0.005, -r + (i + 1) * r * 0.5 - 0.005, 0.015, 0.06, ["#f0705a", "#ffa684"], 0.02, m); outline(K.build(s, false), 0.004); this.sh.push(s); const l = hotMat("#ffd24a", 1), P = new Bat(); blk(P, -0.2, 0.2, r + 0.16, r + 0.32, 0, 0.1, "#ffffff", 0.03, l); outline(P.build(g, false), 0.004); this.lamp.push(l); }
    // the broad beam between and over the hatches
    { const B = new Bat(), m = freshMat(0.1); blk(B, -3, 3, 2.98, 3.12, z, z + 0.24, MINT, 0.03, m); for (let i = -3; i <= 3; i++) blk(B, i * 0.72 - 0.34, i * 0.72 + 0.34, 3.12, 3.7, z, z + 0.16, i % 2 ? GOLD : CREAM, 0.03, m); blk(B, -0.24, 0.24, 1.55, 2.62, z - 0.02, z + 0.05, ["#d84e50", "#f07a62"], 0.03, m); for (let i = 0; i < 3; i++) blk(B, -0.17, 0.17, 1.63 + i * 0.32, 1.88 + i * 0.32, z + 0.03, z + 0.09, i === 1 ? MINT : CREAM, 0.02, m); outline(B.build(R, true), 0.004); }
    this.glow = new Glows(R, [-1, 1].map((sd) => ({ p: new THREE.Vector3(SORT[0] + sd * x, y + r + 0.24, z + 0.2), s: 1.2 })), 0.05, true);
  }
  update(f: number) { this.belt.update(f < BEAT.bubLand ? 0 : f); const id = shotAt(f).id; this.sh.forEach((s, i) => { const u = i === 0 && id === 7 ? 1 - smooth((f - 256) / 6) : 0; s.position.y = (HAT.r + 0.01) * u; s.scale.y = Math.max(0.01, 1 - u); s.visible = u < 0.97; }); const on = id === 7 ? smooth((f - BEAT.lampOn) / 2) : smooth((f - BEAT.recorded) / 2); this.lamp.forEach((l, i) => { l.color.set("#c86a3a").lerp(C.set("#ffe27a").multiplyScalar(1.3), on); this.glow.col(i, C.set("#ffb42a"), 0.4 * on); }); this.glow.commit(on > 0.01); }
}
/** the duck-shaped cloud: broad flat layered sheets */
const duck = (p: THREE.Object3D) => {
  const g = grp(p), S = (pts: [number, number][], z: number, c: Rmp, m: THREE.Material) => { const s = new THREE.Shape(); new THREE.SplineCurve([...pts, pts[0]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(120).forEach((v, i) => (i ? s.lineTo(v.x, v.y) : s.moveTo(v.x, v.y))); const B = new Bat(); B.add(new THREE.ShapeGeometry(s), m, new THREE.Matrix4().makeTranslation(0, 0, z), undefined); void c; const o = B.build(g, false); o.forEach((q) => q.layers.set(NOINK)); return o; };
  const w = new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffffff").multiplyScalar(1.02) }), sh = new THREE.MeshBasicMaterial({ color: "#d8dcff" }), or = new THREE.MeshBasicMaterial({ color: "#ffb23a" }), ink = new THREE.MeshBasicMaterial({ color: "#3a2a5e" });
  const body: [number, number][] = [[-0.12, 0.06], [0.06, 0.09], [0.24, 0.12], [0.42, 0.24], [0.46, 0.12], [0.44, -0.08], [0.34, -0.19], [0.0, -0.22], [-0.26, -0.2], [-0.36, -0.08], [-0.34, 0.04], [-0.42, 0.12], [-0.43, 0.28], [-0.34, 0.37], [-0.18, 0.37], [-0.1, 0.28], [-0.1, 0.16]];
  S(body.map(([x, y]) => [x + 0.02, y - 0.035]), 0, ["", ""], sh); S([[-0.4, 0.27], [-0.58, 0.25], [-0.6, 0.19], [-0.54, 0.15], [-0.4, 0.15]], 0.01, ["", ""], or); S(body, 0.02, ["", ""], w); S([[0.0, 0.0], [0.2, 0.03], [0.34, 0.1], [0.32, -0.06], [0.16, -0.12], [0.0, -0.09]], 0.03, ["", ""], sh);
  { const B = new Bat(); blk(B, -0.335, -0.275, 0.23, 0.29, 0.03, 0.04, "#ffffff", 0.004, ink); B.build(g, false, NOINK); } return g;
};
export class Nook {
  root = grp(new THREE.Group(), ...NOOK); private belt = new Belt(this.root, 0.029); private duck: THREE.Group;
  constructor() {
    const R = this.root, z = -1.0, W: [number, number, number, number, number] = [0.04, 1.0, 1.52, 2.62, 0.05]; const m = freshMat(0.08), B = new Bat(); plate(B, -4, 4, 0.7, 5, z - 0.16, z, 0.02, W, COR2, m); blk(B, -4, 4, -0.2, 0.72, z - 0.1, z + 0.06, ["#b83a58", "#d8545e"], 0.015, m); blk(B, -4, 4, 0.66, 0.76, z - 0.1, z + 0.1, MINT, 0.02, m); blk(B, -4, 4, -0.4, -0.1, z, 0.4, PLUM, 0.01, m); outline(B.build(R, true), 0.004, 1, true);
    { const Q = new Bat(), n = freshMat(0.25); plate(Q, W[0] - 0.12, W[1] + 0.12, W[2] - 0.12, W[3] + 0.12, z - 0.04, z + 0.08, 0.06, W, CREAM, n); blk(Q, W[0] - 0.2, W[1] + 0.2, W[2] - 0.2, W[2] - 0.09, z, z + 0.24, MINT, 0.02, n); outline(Q.build(R, true), 0.004, 1, true); }
    const sky = new THREE.MeshBasicMaterial({ vertexColors: true }); layer(R, -1.5, 3, 0.8, () => 3.4, z - 1.4, ["#ffe6b8", "#58c8e8"], sky); layer(R, -1.5, 3, 0.8, (x) => 1.7 + 0.05 * Math.sin(x * 3), z - 1.3, ["#ffd0b0", "#ffc0b4"], sky); this.duck = duck(R); this.duck.scale.setScalar(0.78); this.duck.position.set(0.5, 2.12, z - 0.7);
    // the armchair: one broad square block with two square arms
    { const Q = new Bat(), n = freshMat(0.1); blk(Q, -1.08, 0.16, 0.5, 1.95, -0.62, -0.32, ["#1a8a80", "#4ad8b4"], 0.12, n); blk(Q, -1.0, 0.08, 0.4, 0.95, -0.5, 0.24, ["#1a8a80", "#4ad8b4"], 0.06, n); for (const x of [-1.16, 0.06]) blk(Q, x, x + 0.18, 0.4, 1.16, -0.5, 0.26, ["#14707a", "#2ab8a4"], 0.05, n); outline(Q.build(R, true), 0.004); }
  }
  update(f: number) { this.belt.update(f); this.duck.position.x = 0.5 + duckAt(f); this.duck.position.y = 2.1 + 0.02 * Math.sin(f * 0.12); }
}
/** four square lamps in a broad plate */
class LampRow {
  g: THREE.Group; private m: THREE.MeshBasicMaterial[] = []; private gl: Glows;
  constructor(p: THREE.Object3D, private o: V3, x: number, y: number, z: number, r: number, private q: number, idx = [0, 1, 2, 3], mul = 1) {
    const g = (this.g = grp(p, x, y, z)), B = new Bat(), n = idx.length, W = (n * q) / 2; blk(B, -W - 0.05, W + 0.05, -r - 0.06, r + 0.06, -0.06, 0, ["#6a2a6e", "#8a3e86"], 0.03, freshMat(0.1)); outline(B.build(g, true), 0.004); idx.forEach((_, i) => { const cx = (i - (n - 1) / 2) * q, F = new Bat(); blk(F, cx - r - 0.018, cx + r + 0.018, -r - 0.018, r + 0.018, -0.01, 0.025, CREAM, 0.02, freshMat(0.1)); outline(F.build(g, false), 0.004); const m = hotMat("#ffffff", 1), P = new Bat(); blk(P, cx - r + 0.012, cx + r - 0.012, -r + 0.012, r - 0.012, 0.0, 0.045, "#ffffff", 0.02, m); outline(P.build(g, false), 0.004); this.m.push(m); }); this.gl = new Glows(p, idx.map((_, i) => ({ p: new THREE.Vector3(o[0] + x + (i - (n - 1) / 2) * q, o[1] + y, o[2] + z + 0.1), s: r * 7 * mul })), 0.05, true); this.idx = idx; void this.o; void this.q;
  }
  private idx: number[];
  update(f: number) { const L = lampsAt(f); this.idx.forEach((k, i) => { const v = L[k]; this.m[i].color.set("#4a2258").lerp(C.set("#7af5c4").multiplyScalar(1.12), Math.min(1, v)); if (v > 1) this.m[i].color.lerp(C.set("#fffbe0").multiplyScalar(1.5), Math.min(1, (v - 1) * 2.6)); this.gl.col(i, C.set("#3affb0"), 0.34 * v); }); this.gl.commit(true); }
}
export class Shelf {
  root = grp(new THREE.Group(), ...SHELF); private belt = new Belt(this.root, 0.02); private row: LampRow; private lift: THREE.Group;
  constructor() {
    const R = this.root; wall(R); const B = new Bat(), m = freshMat(0.1); blk(B, -0.02, 1.08, 1.42, 1.52, -0.95, 0.12, GOLD, 0.03, m); blk(B, 0.06, 1.0, 1.52, 2.42, -0.99, -0.9, ["#b83a58", "#d8545e"], 0.03, m); for (const x of [-0.06, 1.0]) blk(B, x, x + 0.12, 1.3, 2.56, -0.95, -0.2, MINT, 0.03, m); blk(B, -0.08, 1.14, 2.5, 2.62, -0.97, -0.1, MINT, 0.03, m); outline(B.build(R, true), 0.004);
    { const Q = new Bat(), n = freshMat(0.1); blk(Q, -1.16, 0.0, 0.4, 1.72, -0.8, -0.5, ["#1a8a80", "#4ad8b4"], 0.12, n); blk(Q, -1.08, -0.06, 0.3, 0.78, -0.66, 0.1, ["#1a8a80", "#4ad8b4"], 0.06, n); for (const x of [-1.2, -0.08]) blk(Q, x, x + 0.16, 0.3, 0.98, -0.66, 0.12, ["#14707a", "#2ab8a4"], 0.05, n); outline(Q.build(R, true), 0.004); }
    { const m2 = new THREE.MeshBasicMaterial({ color: "#ffe2a4", transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }); for (const a of [0, 1]) for (const b of [0, 1]) flat(R, 0.42, 0.46, m2, -0.98 + a * 0.47, 2.3 + b * 0.51, -0.985, 2); }
    this.row = new LampRow(R, SHELF, 0.53, 1.31, 0.14, 0.085, 0.25); this.lift = grp(R); { const Q = new Bat(); blk(Q, 0.06, 0.98, -0.05, 0, 0.2, 0.62, GOLD, 0.02, m); outline(Q.build(this.lift, true), 0.004); }
  }
  update(f: number) { this.belt.update(350); this.row.update(f); const b = bubAt(f)!; this.lift.position.set(0, b.p[1], b.p[2] - 0.36); this.lift.visible = f < 367; }
}
export class Lamps {
  root = grp(new THREE.Group(), ...LAMPS); private belt = new Belt(this.root, 0); private row: LampRow; private m: THREE.MeshLambertMaterial;
  constructor() { const R = this.root; this.m = wall(R); const B = new Bat(), m = freshMat(0.1); blk(B, -0.78, 0.78, 2.18, 2.28, -0.95, 0.2, GOLD, 0.03, m); for (const sd of [-1, 1]) blk(B, sd * 0.86 - 0.08, sd * 0.86 + 0.08, 2.06, 3.3, -0.95, 0.0, MINT, 0.03, m); blk(B, -0.98, 0.98, 3.22, 3.36, -0.97, 0.06, MINT, 0.03, m); blk(B, -0.72, 0.72, 2.28, 3.2, -0.99, -0.9, ["#b83a58", "#d8545e"], 0.02, m); outline(B.build(R, true), 0.004); this.row = new LampRow(R, LAMPS, 0, 1.96, 0.2, 0.125, 0.36); }
  update(f: number) { this.belt.update(0); this.row.update(f); void this.m; }
}
export class Split {
  root = grp(new THREE.Group(), ...SPLIT); private belt = new Belt(this.root, 0, 0.5); private row: LampRow;
  constructor() {
    const R = this.root, B = new Bat(), m = freshMat(0.08), { x0, x1, y0, y1, z } = WIN; plate(B, -3, 3, 0.7, 5.5, z - 0.12, z, 0.02, [x0, x1, y0, y1 + 0.5, 0.04], COR2, m); blk(B, -3, 3, -0.3, 0.72, z - 0.1, z + 0.05, ["#b83a58", "#d8545e"], 0.012, m); blk(B, -3, 3, 0.66, 0.75, z - 0.08, z + 0.08, MINT, 0.02, m); outline(B.build(R, true), 0.004, 1, true); { const Q = new Bat(); blk(Q, -3, 3, y0 - 0.13, y0 + 0.02, z - 0.06, z + 0.18, MINT, 0.025, m); outline(Q.build(R, true), 0.004); }
    const q = () => new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), G = grp(R, 0, 0, 0); layer(G, -6, 6, 0.5, () => 6, -8, ["#ffd88a", "#ff9a7a"], q()); layer(G, -7, 7, 0.5, (x) => 3.0 + 0.95 * Math.max(0, 1 - Math.abs(x + 1.4) / 2.6) + 0.02 * Math.sin(x), -7.6, ["#f08a90", "#c8649a"], q()); layer(G, -7, 7, 0.5, (x) => 2.72 + 0.6 * Math.max(0, 1 - Math.abs(x - 2.0) / 2.8), -7.2, ["#a8508c", "#7a3f8a"], q()); layer(G, -7, 7, 0.5, () => 2.46, -6.6, ["#1a8a9c", "#6ac4b0"], q());
    this.row = new LampRow(R, SPLIT, 0.58, 1.38, z + 0.1, 0.1, 0.2, [0], 1.0);
  }
  update(f: number) { this.belt.update(0); this.row.update(f); }
}
export class Btn {
  root = grp(new THREE.Group(), ...BTN); private belt = new Belt(this.root, 0, 0.5); private cap: THREE.Group; private capM = freshMat(0.2); private glow: Glows; private mail: THREE.Group[] = []; private bulbs: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, { w, y0, y1, z0, z1 } = BT; wall(R); const B = new Bat(), m = freshMat(0.1); blk(B, -w - 0.1, w + 0.1, y0 - 0.02, y0 + 0.16, z0 - 0.06, z1 - 0.12, GOLD, 0.03, m); for (const sd of [-1, 1]) blk(B, sd * 1.52 - 0.3, sd * 1.52 + 0.3, 0.7, 3.4, -0.98, -0.6, MINT, 0.05, m); blk(B, -2.2, 2.2, 3.06, 3.24, -0.98, -0.4, MINT, 0.04, m); for (let i = -3; i <= 3; i++) blk(B, i * 0.7 - 0.33, i * 0.7 + 0.33, 3.24, 3.9, -0.98, -0.5, i % 2 ? GOLD : CREAM, 0.03, m); blk(B, -1.0, 1.0, 1.36, 2.86, -0.99, -0.9, ["#c84458", "#e86660"], 0.05, m); outline(B.build(R, true), 0.004);
    this.bulbs = hotMat("#ffe08a", 1); { const P = new Bat(); for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) blk(P, sd * 1.06 - 0.055 + (sd < 0 ? 0 : 0), sd * 1.06 + 0.055, 1.46 + i * 0.36, 1.7 + i * 0.36, -0.98, -0.88, "#ffffff", 0.02, this.bulbs); outline(P.build(R, false), 0.004); }
    const g = (this.cap = grp(R)), Q = new Bat(); blk(Q, -w, w, y0 + 0.02, y1, z0, z1, ["#d8283e", "#ff6a52"], 0.07, this.capM); outline(Q.build(g, true), 0.004); const t = canvasTex("huReplay", 1536, 400, (c) => sign(c, "REPLAY", 768, 214, 330, "#ffffff", "#5a0c34", 0.12, 1430)); flat(g, 1.0, 0.26, new THREE.MeshBasicMaterial({ map: t, transparent: true }), 0, (y0 + y1) / 2 + 0.06, z1 + 0.006, 5);
    this.glow = new Glows(R, [{ p: new THREE.Vector3(BTN[0], 1.7, -0.7), s: 5 }], 0.05, true);
    const cols: Rmp[] = [MINT, CREAM, GOLD, ["#8a68e8", "#c0a4ff"]]; for (let i = 0; i < 14; i++) { const q = grp(R), K = new Bat(); blk(K, -0.13, 0.13, -0.085, 0.085, -0.012, 0.012, cols[i % 4], 0.012, freshMat(0.25)); outline(K.build(q, false), 0.004); this.mail.push(q); }
  }
  update(f: number) {
    this.belt.update(f); const h = flashAt(f), d = btnAt(f); this.cap.position.y = -d; this.capM.color.setRGB(1, 1, 1).lerp(C.set("#ffd45a").multiplyScalar(1.5), 0.45 * h); this.bulbs.color.set("#b85a3a").lerp(C.set("#ffe88a").multiplyScalar(1.35), h > 0.01 ? 1 : 0.15); this.glow.col(0, C.set("#ffc04a"), 0.55 * h); this.glow.commit(h > 0.01);
    this.mail.forEach((q, i) => { const g = f - BEAT.flood - hash2(i, 2) * 9, sd = i % 2 ? 1 : -1, x = sd * (0.92 + 0.32 * hash2(i, 4)), y = 0.2 + (0.09 + 0.05 * hash2(i, 6)) * g; q.visible = g > 0; q.position.set(x + 0.05 * Math.sin(g * 0.2 + i), y, -0.7 + 0.0 * i); q.rotation.set(0.35 * Math.sin(g * 0.17 + i), 0.6 * Math.sin(g * 0.13 + i * 2), 0.3 * Math.sin(g * 0.1 + i)); });
  }
}
