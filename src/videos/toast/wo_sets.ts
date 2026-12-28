// OWNER: lead (sets). The places of "Say TOAST too many times"; only the place of the shot is drawn. VER the breakfast veranda at sunrise; in his head: HALL the enormous warehouse, DESK the speaker, AISLE the race, HATCH, LANE the worn floor, NOOK the worker's shelf, SPLIT two storeys.
import * as THREE from "three";
import { shotAt, atTable, trenchAt, shutterAt, speakAt, sunAt, clockAt, lookMix, smooth, HALL, DESK, AISLE, HATCH, LANE, NOOK, SPLIT, TAB, CNT, SPK, SPK2, HOLE, SHUT, FL2, V3, BEAT } from "./story";
import { Bat, TRS } from "./wo_bat";
import { freshMat, texMat } from "./wo_mat";
import { blk, Rmp } from "./wo_blk";
import { ramp } from "./wo_skit";
import { outline } from "./wo_line";
import { Glows } from "./wo_glow";
import { NOINK } from "../bridge/ink";
import { pic, skyTex, sunTex, hillTex, wheatFar, wheatNear, farTex, signTex, spkTex, clockTex, crateTex, crateFace, patchTex, lightQuad, INKC } from "./wo_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = () => freshMat(0.24);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.MeshLambertMaterial, r = 0.03, hr = 0.04) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 8 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = false) => outline(B.build(g, cast), 0.004, 1, ff);
const CORAL: Rmp = ["#c43a34", "#ff7a4a"], BUTTER: Rmp = ["#f0a02e", "#ffd86a"], TEAL: Rmp = ["#0a5a6a", "#1c98a0"], CREAM: Rmp = ["#f4cc90", "#fff2cc"], COB: Rmp = ["#2436a8", "#4a72f0"], VIO: Rmp = ["#3e249c", "#7a52e0"], DEEP: Rmp = ["#2a1c80", "#4430b0"], MUST: Rmp = ["#f0982a", "#ffd25a"], RED: Rmp = ["#b8283a", "#ff6a4a"];
const WC: string[][] = [["#8a4222", "#c86a34"], ["#7a2438", "#b83c4c"], ["#1c4488", "#2a6ac0"], ["#9a5a14", "#d8901e"]], CI = [2, 3, 3, 2, 1, 2, 0, 2, 1, 0, 3, 2, 3];
/** a crate with its picture: x, y = the middle of the bottom, s = its size */
const crate = (B: Bat, P: Bat, i: number, x: number, y: number, z: number, s: number, ry = 0, m = mt(), glow = 0) => { const c = WC[CI[i]], M4 = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y + s / 2, z); B.add(ramp(new THREE.BoxGeometry(s, s, s * 0.8), M4.clone(), c[0], c[1]), m); P.add(crateFace(i, s * 0.985), texMat(crateTex(), glow), M4.clone().multiply(TRS(0, 0, s * 0.4 + 0.004))); };
const pics = (P: Bat, g: THREE.Object3D) => { for (const m of P.build(g)) { m.layers.set(NOINK); m.renderOrder = 0.4; } };
/** a broad shelf that faces the lens: rows of boards, crates on them */
const shelf = (B: Bat, P: Bat, x0: number, x1: number, y0: number, z: number, rows: number, pitch: number, s: number, seed: number, m: THREE.MeshLambertMaterial, o: { skip?: (r: number, c: number) => boolean; pick?: (r: number, c: number) => number; ph?: number; post?: boolean; c?: Rmp } = {}) => {
  const n = Math.max(1, Math.floor((x1 - x0) / pitch)), ph = o.ph ?? s + 0.24, w = (x1 - x0) / n; blk(B, x0 - 0.06, x1 + 0.06, y0 - 0.12, y0 + rows * ph + 0.1, z - s * 0.5 - 0.12, z - s * 0.5 - 0.02, DEEP, 0.004, m, 1);
  for (let r = 0; r <= rows; r++) blk(B, x0 - 0.08, x1 + 0.08, y0 + r * ph - 0.12, y0 + r * ph, z - s * 0.5, z + s * 0.46, o.c ?? COB, 0.012, m, 1);
  for (let r = 0; r < rows; r++) for (let c = 0; c < n; c++) { if (o.skip?.(r, c)) continue; const i = o.pick?.(r, c) ?? (seed * 5 + r * 7 + c * 4 + ((r * c) % 3)) % 12; crate(B, P, i, x0 + (c + 0.5) * w + 0.02 * (((r + c * 3 + seed) % 3) - 1), y0 + r * ph, z, s, 0, m); }
  if (o.post !== false) for (const x of [x0 - 0.08, x1 + 0.08]) blk(B, x - 0.09, x + 0.09, y0 - 0.12, y0 + rows * ph + 0.16, z - s * 0.5, z + s * 0.5, VIO, 0.012, m, 1); };
/** a warm lamp: a broad low square shade, its light under it */
const lampOf = (B: Bat, L: Bat, x: number, y: number, z: number, s: number, m: THREE.MeshLambertMaterial, l: THREE.MeshLambertMaterial) => { const g = new THREE.CylinderGeometry(0.3 * s, 0.56 * s, 0.26 * s, 4, 1); g.rotateY(Math.PI / 4); B.add(ramp(g.toNonIndexed(), TRS(x, y, z), "#d8452e", "#ff8a4a"), m); blk(B, x - 0.035 * s, x + 0.035 * s, y + 0.12 * s, y + 6, z - 0.035 * s, z + 0.035 * s, DEEP, 0.002, m, 1); blk(L, x - 0.3 * s, x + 0.3 * s, y - 0.19 * s, y - 0.12 * s, z - 0.3 * s, z + 0.3 * s, ["#ffe28a", "#fff6c8"], 0.01, l, 1); };
/** the square speaker on the wall */
class Speaker { g: THREE.Group; private face: THREE.Mesh; constructor(p: THREE.Object3D, x: number, y: number, z: number, h: number) { this.g = grp(p, [x, y, z]); const B = new Bat(), m = mt(); blk(B, -h * 1.05, h * 1.05, -h * 1.05, h * 1.05, -0.02, 0.16, RED, 0.04, m); blk(B, -h * 0.95, h * 0.95, -h * 1.62, -h * 1.02, -0.02, 0.2, MUST, 0.03, m); blk(B, -h * 0.8, h * 0.8, -h * 1.5, -h * 1.16, 0.17, 0.215, ["#22104a", "#3a1c70"], 0.02, m); done(B, this.g); this.face = pic(this.g, spkTex(), h * 1.94, h * 1.94, -h * 0.97, -h * 0.97, 0.166, { clear: true, order: 1 }); void this.face; } set(k: number, f: number) { const s = 1 + 0.07 * k * (0.6 + 0.4 * Math.sin(f * 2.4)); this.g.scale.set(s, 1 + 0.05 * k * Math.cos(f * 2.1), 1); } }

class Ver {
  root = new THREE.Group(); private sun: THREE.Mesh; private sunG: THREE.Mesh; private far: THREE.Mesh; private near: THREE.Mesh; private table: THREE.Group; private low: THREE.Group; private patch: THREE.Mesh; private stand: THREE.Group;
  constructor() {
    const R = this.root, m = mt(); pic(R, skyTex(), 16, 11, -8, -3, -8, { gain: 1.1 }); this.sun = pic(R, sunTex(), 4, 4, -2, -2, -7.8, { clear: true, order: 1, gain: 1.2 }); this.sunG = pic(R, sunTex(), 9, 9, -4.5, -4.5, -7.75, { clear: true, order: 2 }); this.sunG.visible = false;
    pic(R, hillTex(), 16, 5, -8, -3, -7.4, { clear: true, order: 3 }); this.far = pic(R, wheatFar(), 16, 4.4, -8, -3, -5.6, { clear: true, order: 4 }); this.near = pic(R, wheatNear(), 16, 4.4, -8, -3, -3.4, { clear: true, order: 5 });
    // the porch: a teal eave with a coral edge, broad coral posts, a butter-yellow railing of three planks, wide floor boards
    { const B = new Bat(); blk(B, -3, 3, 2.62, 3.6, -1.35, 0.6, TEAL, 0.02, m); blk(B, -3, 3, 2.44, 2.64, -1.42, -1.24, CORAL, 0.02, m); blk(B, -3, 3, 2.38, 2.46, -1.44, -1.2, BUTTER, 0.012, m); for (const x of [-1.42, 1.42]) { blk(B, x - 0.2, x + 0.2, -0.1, 2.5, -1.4, -1.16, CORAL, 0.02, m); blk(B, x - 0.25, x + 0.25, 2.2, 2.4, -1.44, -1.12, BUTTER, 0.02, m); blk(B, x - 0.25, x + 0.25, 0, 0.2, -1.44, -1.12, BUTTER, 0.02, m); } for (const [a, b] of [[0.12, 0.34], [0.38, 0.6], [0.64, 0.86]]) blk(B, -3, 3, a, b, -1.32, -1.24, a > 0.6 ? BUTTER : ["#e08a2a", "#ffc452"], 0.014, m); blk(B, -3, 3, -0.1, 0.8, -1.38, -1.33, ["#c86a22", "#e8902e"], 0.004, m, 1); blk(B, -3, 3, 0.87, 0.94, -1.36, -1.18, CORAL, 0.02, m); done(B, R); }
    this.table = grp(R); { const B = new Bat(); blk(B, -2.4, 2.4, -0.8, TAB.y - 0.06, TAB.z0 + 0.05, TAB.z1 - 0.05, ["#0b6470", "#1a8c94"], 0.02, m); for (let i = 0; i < 4; i++) { const z = TAB.z0 + i * 0.16; blk(B, -2.4, 2.4, TAB.y - 0.08, TAB.y, z, z + 0.158, i % 2 ? ["#ff8a4c", "#ffa05c"] : ["#ff9c5a", "#ffb46c"], 0.008, m); } blk(B, -2.4, 2.4, TAB.y - 0.1, TAB.y - 0.015, TAB.z1 - 0.012, TAB.z1 + 0.012, RED, 0.008, m); blk(B, -2.4, 2.4, 0.32, 0.38, TAB.z1 - 0.055, TAB.z1 - 0.02, BUTTER, 0.012, m); for (let i = -1; i <= 1; i++) blk(B, i * 0.78 - 0.35, i * 0.78 + 0.35, -0.5, 0.27, TAB.z1 - 0.055, TAB.z1 - 0.025, ["#084c5c", "#0f6e7a"], 0.02, m); done(B, this.table); }
    this.low = grp(R); { const B = new Bat(), Z0 = [-1.5, -1.05, -0.6, -0.15, 0.3]; for (let i = 0; i < 4; i++) blk(B, -3, 3, -0.12, 0, Z0[i], Z0[i + 1] - 0.004, i % 2 ? ["#ffb44c", "#ffc860"] : ["#f8a23c", "#ffba50"], 0.006, m); blk(B, -3, 3, -0.16, 0.012, 0.3, 0.36, RED, 0.012, m); blk(B, -3, 3, -0.8, -0.14, 0.24, 0.33, ["#0b6470", "#1a8c94"], 0.012, m); blk(B, -3, 3, -0.46, -0.4, 0.3, 0.345, BUTTER, 0.008, m); blk(B, -3, 3, -1.6, -0.62, 0.3, 0.6, ["#b8541e", "#f0a038"], 0.012, m); done(B, this.low); }
    // the little serving block of the finale
    this.stand = grp(R); { const B = new Bat(); blk(B, -0.22, 0.24, 0, 0.3, 0.16, 0.44, CORAL, 0.02, m); blk(B, -0.25, 0.27, 0.28, 0.34, 0.13, 0.47, BUTTER, 0.014, m); done(B, this.stand); }
    this.patch = lightQuad(R, patchTex(), "#ffb050"); this.patch.rotation.x = -Math.PI / 2;
  }
  update(f: number) { const id = shotAt(f).id, t = atTable(id), k = sunAt(f), s = id === 7 ? 0.8 : 1.04; this.table.visible = t; this.low.visible = !t; this.stand.visible = id === 22; const y = id === 21 || id === 22 ? 1.75 + 0.34 * (k - 0.9) : 1.86; this.sun.scale.setScalar(k * s); this.sun.position.set(id === 7 ? -1.0 : id === 5 ? 0.0 : id === 6 ? -1.0 : id === 2 ? -0.95 : id === 4 ? -1.0 : id === 22 ? 0 : -0.1, y, -7.8); this.sunG.visible = false; const w = Math.sin(f * 0.13); this.far.position.x = 0.03 * w; this.near.position.x = 0.07 * Math.sin(f * 0.13 + 0.8); this.near.position.y = -0.8 + 0.01 * w + (id === 22 ? 0.02 * Math.sin(f * 0.6) : 0); this.patch.position.set(0.5, t ? TAB.y + 0.004 : 0.004, t ? 0.66 : -0.4); this.patch.scale.set(t ? 0.9 : 1.6, t ? 0.42 : 0.8, 1); (this.patch.material as THREE.MeshBasicMaterial).opacity = 0.34; }
}
class Hall {
  root = new THREE.Group(); private glow: Glows; private L: THREE.Vector3[] = []; private sign: THREE.Group; private lipA: THREE.Group; private lipB: THREE.Group;
  constructor() {
    const R = grp(this.root, HALL), m = mt(), l = lit(); pic(R, farTex(), 24, 18, -12, -0.1, -12, { gain: 1.0 }); const B = new Bat(), P = new Bat(), Q = new Bat();
    // wings of shelves, one behind the other, up into the violet dark
    for (const [z, x, s, rows, k] of [[-2.1, 1.3, 0.82, 8, 1], [-5.0, 1.5, 0.84, 9, 2], [-8.2, 1.7, 0.86, 9, 3]] as number[][]) for (const sd of [-1, 1]) shelf(B, P, sd > 0 ? x : -x - 3.1, sd > 0 ? x + 3.1 : -x, 0.14, z, rows, 1.02, s, k * 3 + (sd > 0 ? 1 : 5), m, { c: k === 1 ? COB : ["#2c34a4", "#4458d8"] });
    // the lane: broad calm bands that run into the depth
    for (const [a, b, c] of [[-6, -1.15, ["#3a2aa0", "#4a38b8"]], [-1.15, -0.95, MUST], [-0.95, 0.95, ["#5a42cc", "#6a54dc"]], [0.95, 1.15, MUST], [1.15, 6, ["#3a2aa0", "#4a38b8"]]] as [number, number, Rmp][]) for (let i = 0; i < 6; i++) blk(B, a, b, -0.1, 0, 0.42 - (i + 1) * 2.1, 0.42 - i * 2.1, c, 0.002, m, 1);
    blk(B, -6, 6, -0.16, 0.012, 0.42, 0.5, MUST, 0.012, m); blk(B, -6, 6, -1.4, -0.14, 0.36, 0.46, ["#2c1f88", "#4a38c0"], 0.012, m); this.lipA = grp(R); { const D = new Bat(); blk(D, -6, 6, -1.12, -1.04, 0.42, 0.485, MUST, 0.01, m); done(D, this.lipA); } this.lipB = grp(R); { const D = new Bat(); blk(D, -6, 6, -0.72, -0.65, 0.42, 0.49, MUST, 0.01, m); for (let i = 0; i < 8; i++) blk(D, -3.1 + i * 0.8, -2.42 + i * 0.8, -1.4, -0.82, 0.44, 0.49, ["#4430b0", "#6248d8"], 0.02, m, 1); done(D, this.lipB); }
    for (const [x, z, s] of [[-0.86, -1.4, 0.8], [0.86, -1.4, 0.8], [-1.0, -5.4, 1.0], [1.0, -5.4, 1.0]]) { const y = z < -3 ? 3.1 : 2.5; lampOf(B, Q, x, y, z, s, m, l); this.L.push(new THREE.Vector3(x, y - 0.17, z + 0.1)); }
    done(B, R); done(Q, R, false); pics(P, R); // the sign hangs over it all
    this.sign = grp(R); { const S = new Bat(), R = this.sign; for (const x of [-1.2, 1.2]) blk(S, x - 0.06, x + 0.06, 3.55, 9, -0.92, -0.86, DEEP, 0.004, m, 1); done(S, R); } pic(this.sign, signTex(), 3.4, 0.72, -1.7, 2.95, -0.8, { clear: true, order: 2, gain: 1.1 });
    this.glow = new Glows(R, this.L.map((p) => ({ p, s: 2.1 })), 0.2, true);
  }
  update(f: number) { const nine = shotAt(f).id === 9; this.sign.visible = this.lipA.visible = nine; this.lipB.visible = !nine; this.L.forEach((_p, i) => this.glow.col(i, new THREE.Color("#ffb04a"), 0.42 + 0.03 * Math.sin(f * 0.11 + i))); this.glow.commit(true); }
}
class Desk {
  root = new THREE.Group(); private sp: Speaker; private glow: Glows;
  constructor() {
    const R = grp(this.root, DESK), m = mt(), l = lit(), B = new Bat(), P = new Bat(), Q = new Bat(); blk(B, -3, 3, -0.4, 4.6, -1.7, -1.6, DEEP, 0.004, m, 1); shelf(B, P, -1.75, 1.75, 0.55, -1.2, 4, 0.86, 0.66, 4, m, {});
    // the panel behind the speaker, the counter
    blk(B, SPK.x - 0.62, SPK.x + 0.62, 0.7, 2.66, -0.6, -0.46, VIO, 0.03, m); blk(B, SPK.x - 0.68, SPK.x + 0.68, 2.6, 2.74, -0.62, -0.4, MUST, 0.02, m);
    counter(B, m); lampOf(B, Q, 0.56, 2.62, -0.2, 0.9, m, l); done(B, R); done(Q, R, false); pics(P, R); this.sp = new Speaker(R, SPK.x, SPK.y + 0.1, SPK.z, SPK.h); this.glow = new Glows(R, [{ p: new THREE.Vector3(0.56, 2.4, 0), s: 2.6 }, { p: new THREE.Vector3(SPK.x, SPK.y, 0), s: 2.2 }], 0.1, true);
  }
  update(f: number) { const k = speakAt(f); this.sp.set(k, f); this.glow.col(0, new THREE.Color("#ffb04a"), 0.4); this.glow.col(1, new THREE.Color("#ff8a3a"), 0.34 * k); this.glow.commit(true); }
}
/** the counter: its plain front = the calm ground of the words */
const counter = (B: Bat, m: THREE.MeshLambertMaterial) => { blk(B, -3, 3, -1.2, CNT.y - 0.05, CNT.z0, CNT.z1 - 0.06, COB, 0.02, m); blk(B, -3, 3, CNT.y - 0.08, CNT.y, CNT.z0 - 0.04, CNT.z1, MUST, 0.02, m); blk(B, -3, 3, 0.02, 0.09, CNT.z1 - 0.07, CNT.z1 - 0.02, MUST, 0.012, m); for (let i = -1; i <= 1; i++) blk(B, i * 0.94 - 0.42, i * 0.94 + 0.42, -1.1, -0.05, CNT.z1 - 0.07, CNT.z1 - 0.03, DEEP, 0.02, m); };
class Aisle {
  root = new THREE.Group(); private low: THREE.Group; private lip: THREE.Group; private glow: Glows; private lamps: THREE.Vector3[] = [];
  constructor() {
    const R = grp(this.root, AISLE), m = mt(), l = lit(), B = new Bat(), P = new Bat(), Q = new Bat(); pic(R, farTex(), 24, 18, -7, -2.6, -6, { gain: 1 }); shelf(B, P, -2.4, 12.6, 0.16, -1.1, 3, 1.25, 0.92, 7, m, { ph: 1.22, post: false }); for (let x = -2.4; x < 12.7; x += 2.5) blk(B, x - 0.1, x + 0.1, 0, 3.9, -1.5, -0.6, VIO, 0.014, m, 1);
    blk(B, -3, 13, -1.2, 0, -1.7, -0.36, ["#3c2ca4", "#5844c8"], 0.002, m, 1); blk(B, -3, 13, -0.02, 0.012, -0.5, -0.36, MUST, 0.004, m, 1); done(B, R); pics(P, R); for (let i = 0; i < 6; i++) { const x = -1.2 + i * 2.5; lampOf(Q, Q, x, 3.1, -0.4, 0.9, l, l); this.lamps.push(new THREE.Vector3(x, 2.9, -0.2)); } done(Q, R, false);
    this.low = grp(R); { const D = new Bat(); blk(D, -3, 13, -0.8, 0, -0.37, 0.36, ["#5a42cc", "#6e58e0"], 0.002, m, 1); done(D, this.low); } this.lip = grp(R); { const D = new Bat(); blk(D, -3, 13, -0.1, 0.0, 0.36, 0.5, MUST, 0.012, m, 1); blk(D, -3, 13, -1.6, -0.09, 0.34, 0.47, ["#2c1f88", "#4a38c0"], 0.012, m, 1); blk(D, -3, 13, -0.74, -0.67, 0.42, 0.5, MUST, 0.01, m, 1); for (let i = 0; i < 20; i++) blk(D, -3 + i * 0.8, -3 + 0.68 + i * 0.8, -1.5, -0.84, 0.44, 0.495, ["#4430b0", "#6248d8"], 0.02, m, 1); done(D, this.lip); }
    this.glow = new Glows(R, this.lamps.map((p) => ({ p, s: 2.6 })), 0.1, true);
  }
  update(f: number) { const d = trenchAt(f); this.low.position.y = -d - 0.001; this.lamps.forEach((_p, i) => this.glow.col(i, new THREE.Color("#ffb04a"), 0.36)); this.glow.commit(true); }
}
class Hatch {
  root = new THREE.Group(); private shut: THREE.Group; private glow: Glows; private sun: THREE.Mesh;
  constructor() {
    const R = grp(this.root, HATCH), m = mt(), H: Hole = [HOLE.x0, HOLE.x1, HOLE.y0, HOLE.y1], z = HOLE.z; pic(R, skyTex(), 8, 5.5, -4, -0.6, -3, { gain: 1.14 }); this.sun = pic(R, sunTex(), 2.4, 2.4, -0.8, 0.35, -2.9, { clear: true, order: 1, gain: 1.2 });
    { const B = new Bat(); plate(B, -2.8, 2.8, -0.4, 4.4, z - 0.12, z, [H], ["#3a249a", "#7a52e0"], m, 0.02, 0.05); plate(B, HOLE.x0 - 0.13, HOLE.x1 + 0.13, HOLE.y0 - 0.13, HOLE.y1 + 0.13, z - 0.04, z + 0.08, [H], MUST, m, 0.05, 0.05); done(B, R, true, true); }
    { const B = new Bat(), P = new Bat(); blk(B, HOLE.x0 - 0.2, HOLE.x1 + 0.2, HOLE.y0 - 0.16, HOLE.y0 - 0.06, z, z + 0.3, RED, 0.02, m); blk(B, HOLE.x0 - 0.2, HOLE.x1 + 0.2, HOLE.y1 + 0.13, HOLE.y1 + 0.44, z - 0.02, z + 0.2, COB, 0.02, m); counter(B, m); for (const y of [1.0, 1.62, 2.24, 2.86]) { blk(B, -1.5, -0.34, y - 0.07, y, z - 0.02, z + 0.22, COB, 0.012, m); } [[-1.0, 1.62, 1], [-0.57, 1.62, 6], [-1.0, 2.24, 3], [-0.57, 2.24, 0], [-0.57, 2.86, 4], [-1.0, 2.86, 11]].forEach(([x, y, i]) => crate(B, P, i, x, y, z + 0.1, 0.4, 0, m)); blk(B, -2.8, 2.8, 2.96, 3.06, z, z + 0.1, MUST, 0.012, m); done(B, R); pics(P, R); }
    this.shut = grp(R); { const B = new Bat(); shutter(B, HOLE.x0 - 0.02, HOLE.x1 + 0.02, HOLE.y0 - 0.04, HOLE.y1 + 0.02, z - 0.1, z - 0.05, m, false); done(B, this.shut, false); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3((HOLE.x0 + HOLE.x1) / 2, 1.5, z + 0.1), s: 3.4 }], 0.1, true);
  }
  update(f: number) { const id = shotAt(f).id, s = id === 20 ? shutterAt(f) : 0; this.shut.position.y = (1 - s) * 1.12; this.shut.visible = s > 0.02; this.sun.visible = true; const k = id === 13 ? smooth((f - BEAT.given + 3) / 4) : 1 - s; this.glow.col(0, new THREE.Color("#ffc04a"), 0.12 + 0.34 * k); this.glow.commit(true); }
}
/** broad square slats with a house on them (HOME); win = a little square window that shows what stays behind it */
const shutter = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: THREE.MeshLambertMaterial, win: boolean) => { const n = 5, h = (y1 - y0) / n, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; if (win) { plate(B, x0, x1, y0, y1, z0, z1, [[cx - 0.24, cx + 0.24, cy - 0.25, cy + 0.19]], TEAL, m, 0.01, 0.05); plate(B, cx - 0.3, cx + 0.3, cy - 0.31, cy + 0.25, z1 - 0.01, z1 + 0.04, [[cx - 0.22, cx + 0.22, cy - 0.23, cy + 0.17]], CREAM, m, 0.02, 0.05); blk(B, cx - 0.38, cx + 0.38, cy + 0.25, cy + 0.32, z1 - 0.01, z1 + 0.04, RED, 0.012, m); blk(B, cx - 0.27, cx + 0.27, cy + 0.32, cy + 0.385, z1 - 0.01, z1 + 0.04, RED, 0.012, m); return; } for (let i = 0; i < n; i++) blk(B, x0, x1, y0 + i * h, y0 + (i + 1) * h - 0.008, z0, z1, TEAL, 0.012, m); };
class Lane {
  root = new THREE.Group(); private low: THREE.Group; private glow: Glows; private sp: Speaker;
  constructor() {
    const R = grp(this.root, LANE), m = mt(), l = lit(), B = new Bat(), P = new Bat(), Q = new Bat(); blk(B, -3.4, 3.4, -0.4, 5, -1.75, -1.65, DEEP, 0.004, m, 1); shelf(B, P, -1.9, 1.9, 0.12, -1.25, 5, 0.94, 0.74, 9, m, { ph: 0.98, post: false });
    // the board for the orders
    blk(B, -1.16, 1.16, 1.24, 2.68, -0.62, -0.52, ["#2a1c80", "#4836b8"], 0.02, m); blk(B, -1.22, 1.22, 2.64, 2.76, -0.66, -0.46, MUST, 0.02, m); blk(B, -1.22, 1.22, 1.16, 1.28, -0.66, -0.44, MUST, 0.02, m); for (let i = 0; i < 6; i++) { const x = i % 2 ? 0.56 : -0.56, y = 2.2 - Math.floor(i / 2) * 0.42; blk(B, x - 0.48, x + 0.48, y + 0.03, y + 0.35, -0.54, -0.5, ["#5a3cc8", "#7a5ae8"], 0.02, m); }
    // the floor, cut open: at both ends it is as high as ever
    blk(B, -3.4, 3.4, -1.4, 0, -1.7, -0.3, ["#3c2ca4", "#5844c8"], 0.004, m, 1); for (const sd of [-1, 1]) { blk(B, sd > 0 ? 1.02 : -3.4, sd > 0 ? 3.4 : -1.02, -1.5, 0, -0.32, 0.36, ["#3c2ca4", "#6a54dc"], 0.006, m, 1); blk(B, sd > 0 ? 1.02 : -3.4, sd > 0 ? 3.4 : -1.02, -0.07, 0.012, -0.34, 0.375, MUST, 0.008, m, 1); }
    for (const [y, c] of [[-0.12, CORAL], [-0.2, TEAL], [-0.28, BUTTER]] as [number, Rmp][]) blk(B, -1.03, 1.03, y - 0.05, y, -0.302, -0.285, c, 0.002, m, 1);
    lampOf(Q, Q, -1.0, 3.9, 0, 0.8, l, l); lampOf(Q, Q, 1.0, 3.9, 0, 0.8, l, l); done(B, R); done(Q, R, false); pics(P, R); this.sp = new Speaker(R, 0.62, 3.14, -0.5, 0.27);
    this.low = grp(R); { const D = new Bat(); blk(D, -1.015, 1.015, -1.6, 0, -0.31, 0.34, ["#4430b4", "#8a70f4"], 0.004, m, 1); blk(D, -1.015, 1.015, -0.06, 0.006, -0.312, 0.352, ["#c4a8ff", "#dccaff"], 0.006, m, 1); done(D, this.low); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(-1, 3.6, 0.2), s: 2.4 }, { p: new THREE.Vector3(1, 3.6, 0.2), s: 2.4 }], 0.1, true);
  }
  update(f: number) { this.low.position.y = -trenchAt(f) - 0.004; this.sp.set(Math.max(...BEAT.orders.map((e) => (f < e - 1 ? 0 : Math.exp(-Math.max(0, f - e) / 3)))), f); for (const i of [0, 1]) this.glow.col(i, new THREE.Color("#ffb04a"), 0.36); this.glow.commit(true); }
}
class Nook {
  root = new THREE.Group(); private hand: THREE.Group; private glow: Glows; private lampM: THREE.MeshLambertMaterial;
  constructor() {
    const R = grp(this.root, NOOK), m = mt(), B = new Bat(), P = new Bat(), Q = new Bat(); this.lampM = freshMat(0.6); blk(B, -3, 3, -0.4, 4.4, -1.35, -1.25, VIO, 0.004, m, 1); for (const y of [0.0, 2.95]) blk(B, -3, 3, y, y + 0.16, -1.27, -1.16, COB, 0.012, m, 1);
    for (let i = 0; i < 3; i++) blk(B, -3, 3, i * 0.42 + 0.02, i * 0.42 + 0.43, -1.24, -1.2, i % 2 ? ["#4a34c0", "#5e48d8"] : ["#4430b0", "#5640cc"], 0.01, m, 1); blk(B, -3, 3, 1.28, 1.38, -1.24, -1.12, MUST, 0.014, m); // his own shelf at the right: he leans on its broad side
    blk(B, 0.62, 0.78, 0, 3.5, -0.5, 0.2, COB, 0.02, m); shelf(B, P, 0.86, 2.1, 0.14, -0.2, 3, 0.62, 0.56, 3, m, { ph: 0.9, post: false, pick: (r, c) => (r === 0 && c === 0 ? 12 : (r * 5 + c * 3 + 1) % 12) });
    // the shelves far back at the left, the clock's panel
    shelf(B, P, -2.2, -0.75, 0.16, -0.95, 2, 0.66, 0.5, 6, m, { ph: 0.72, post: false }); blk(B, -0.59, 0.58, 1.62, 2.84, -1.26, -1.12, DEEP, 0.03, m);
    for (const [a, b, c] of [[-1.3, -0.42, ["#3c2ca4", "#5844c8"]], [-0.42, 0.42, ["#5a42cc", "#6e58e0"]]] as [number, number, Rmp][]) blk(B, -3, 3, -0.1, 0, a, b, c, 0.004, m, 1); blk(B, -3, 3, -0.13, 0.012, 0.42, 0.5, MUST, 0.012, m); blk(B, -3, 3, -1.4, -0.12, 0.36, 0.46, ["#2c1f88", "#4a38c0"], 0.012, m); blk(B, -3, 3, -0.74, -0.67, 0.42, 0.49, MUST, 0.01, m); for (let i = 0; i < 7; i++) blk(B, -2.74 + i * 0.8, -2.74 + 0.68 + i * 0.8, -1.5, -0.84, 0.44, 0.495, ["#4430b0", "#6248d8"], 0.02, m, 1);
    lampOf(B, Q, 0.12, 2.98, 0.1, 0.0001, m, this.lampM); { const g = new THREE.CylinderGeometry(0.22, 0.42, 0.22, 4, 1); g.rotateY(Math.PI / 4); B.add(ramp(g.toNonIndexed(), TRS(-1.02, 1.98, -0.2), "#d8452e", "#ff8a4a"), m); blk(Q, -1.24, -0.8, 1.8, 1.87, -0.42, 0.02, ["#ffe28a", "#fff6c8"], 0.01, this.lampM, 1); blk(B, -1.05, -0.99, 2.08, 4.4, -0.23, -0.17, DEEP, 0.004, m, 1); }
    done(B, R); done(Q, R, false); pics(P, R); pic(R, clockTex(), 0.98, 0.98, -0.49, 1.74, -1.1, { clear: true, order: 1 }); this.hand = grp(R, [0, 2.23, -1.08]); { const D = new Bat(); blk(D, -0.022, 0.022, -0.05, 0.27, 0, 0.02, "#d8302e", 0.004, m, 1); blk(D, -0.045, 0.045, -0.045, 0.045, 0.004, 0.034, INKC, 0.01, m, 1); for (const x of this.hand.children) void x; done(D, this.hand, false); } { const D = new Bat(), S0 = grp(R, [0, 2.23, -1.09]); blk(D, -0.028, 0.028, 0, 0.17, 0, 0.012, INKC, 0.004, m, 1); D.build(S0); S0.rotation.z = 2.1; }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(-1.02, 1.7, 0.1), s: 3.6 }], 0.1, true);
  }
  update(f: number) { const [, , k] = lookMix(f), n = shotAt(f).id === 19; this.hand.rotation.z = -clockAt(f) - 1.2; this.glow.col(0, new THREE.Color("#ff9a3a"), n ? 0.42 + 0.16 * k : 0.34); this.glow.commit(true); }
}
class Split {
  root = new THREE.Group(); private shut: THREE.Group; private sp: Speaker; private glow: Glows;
  constructor() {
    const R = grp(this.root, SPLIT), m = mt(), l = lit(), H: Hole = [SHUT.x0, SHUT.x1, SHUT.y0, SHUT.y1], z = SHUT.z;
    // upstairs: where the sound comes in
    { const B = new Bat(), P = new Bat(), Q = new Bat(); blk(B, -3, 3, 1.7, 4.8, -0.9, -0.8, ["#c4482e", "#ff8a4a"], 0.004, m, 1); blk(B, -3, 3, 3.5, 3.62, -0.82, -0.7, MUST, 0.012, m); for (const x of [-1.35, 0.0, 1.35]) blk(B, x - 0.05, x + 0.05, 1.9, 4.8, -0.82, -0.76, CORAL, 0.01, m, 1); blk(B, -3, 3, FL2 - 0.2, FL2, -0.9, 0.36, MUST, 0.02, m); blk(B, -3, 3, FL2 - 0.32, FL2 - 0.18, -0.9, 0.3, RED, 0.012, m);
      // downstairs: where the meanings live
      plate(B, -3, 3, -0.4, FL2 - 0.3, z - 0.06, z, [H], ["#34229a", "#5e44d0"], m, 0.004, 0.02); for (const [a, b, c] of [[-1.3, -0.4, DEEP], [-0.4, 0.42, ["#5a42cc", "#6e58e0"]]] as [number, number, Rmp][]) blk(B, -3, 3, -0.1, 0, a, b, c, 0.004, m, 1); blk(B, -3, 3, -0.13, 0.012, 0.42, 0.5, MUST, 0.012, m); blk(B, -3, 3, -1.6, -0.12, 0.36, 0.46, ["#2c1f88", "#4a38c0"], 0.012, m); blk(B, -3, 3, -0.76, -0.69, 0.42, 0.49, MUST, 0.01, m); for (let i = 0; i < 7; i++) blk(B, -2.74 + i * 0.8, -2.74 + 0.68 + i * 0.8, -1.5, -0.84, 0.44, 0.495, ["#4430b0", "#6248d8"], 0.02, m, 1);
      done(B, R, true, true); const F2 = new Bat(); plate(F2, H[0] - 0.1, H[1] + 0.1, H[2] - 0.1, H[3] + 0.1, z - 0.02, z + 0.08, [H], MUST, m, 0.04, 0.06); done(F2, R, true, true);
      const C = new Bat(); blk(C, H[0] - 0.2, H[1] + 0.2, H[2] - 0.2, H[3] + 0.2, z - 0.62, z - 0.5, ["#ff8a2a", "#ffdc6a"], 0.004, freshMat(0.5), 1); blk(C, H[0] - 0.2, H[1] + 0.2, H[2] - 0.1, H[2] + 0.04, z - 0.5, z - 0.04, COB, 0.012, m, 1); // his shelf at the left: he leans on it
      blk(C, -1.16, -0.98, 0, FL2 - 0.32, -0.3, 0.2, COB, 0.02, m); [[-1.5, 0.0, 5], [-1.5, 0.64, 7]].forEach(([x, y, i]) => crate(C, P, i, x, y, -0.05, 0.6, 0, m)); done(C, R); pics(P, R); void Q; void l; }
    this.sp = new Speaker(R, SPK2.x, SPK2.y, -0.76, SPK2.h); this.shut = grp(R); { const B = new Bat(); shutter(B, H[0] - 0.03, H[1] + 0.03, H[2] - 0.03, H[3] + 0.03, z - 0.14, z - 0.085, m, true); done(B, this.shut, false, true); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(0.52, 0.82, z + 0.12), s: 2.6 }], 0.1, true);
  }
  update(f: number) { const s = shutterAt(f); this.shut.position.y = (1 - s) * 0.9; this.shut.visible = s > 0.01; this.sp.set(speakAt(f), f); this.glow.col(0, new THREE.Color("#ffb03a"), 0.46 - 0.34 * s + 0.03 * Math.sin(f * 0.3)); this.glow.commit(true); }
}
export class Sets {
  root = new THREE.Group(); private mk = { ver: () => new Ver(), hall: () => new Hall(), desk: () => new Desk(), aisle: () => new Aisle(), hatch: () => new Hatch(), lane: () => new Lane(), nook: () => new Nook(), split: () => new Split() }; private on = new Map<string, { root: THREE.Group; update: (f: number) => void }>();
  update(_id: number, f: number) { const p = shotAt(f).place; let o = this.on.get(p); if (!o) { o = this.mk[p](); this.on.set(p, o); this.root.add(o.root); } for (const [q, x] of this.on) x.root.visible = q === p; o.update(f); }
}
