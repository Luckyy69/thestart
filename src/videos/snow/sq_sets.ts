// OWNER: lead (sets). The places of "Snow EATS sound"; only the place of the shot is drawn. VILLAGE (eight arrangements and hours of the same square), CUT the open snow, HALL + GRID + SHAFT + DORM + GATE = the crystal hotel, RAIL = the low front that carries the words.
import * as THREE from "three";
import { shotAt, smooth, PL, Place, V3, BEAT, GR, DO, TOTAL, cellAt, lampOn, shutAt, shaftY, bellAt, rideAt, sunAt, nightAt, snowAt, hash2, k1 } from "./story";
import { NOINK } from "../bridge/ink";
import { Bat } from "./sq_bat";
import { freshMat } from "./sq_mat";
import { blk, Rmp } from "./sq_blk";
import { ramp } from "./sq_skit";
import { outline } from "./sq_line";
import { pic, patchTex, lightQuad, skyTex, SkyK, railTex, RailK, RAIL_W, RAIL_H, RAIL_UP, shutTex, cellTex, runnerTex } from "./sq_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = () => freshMat(0.26);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.Material, r = 0.03, hr = 0.04) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 8 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = false) => outline(B.build(g, cast), 0.004, 1, ff);
const CREAM: Rmp = ["#f0c890", "#fff0c8"], WOOD: Rmp = ["#6a3048", "#9a4c50"], GOLD: Rmp = ["#f2a444", "#ffd884"], BRICK: Rmp = ["#b02c3c", "#f0604a"], TEAL: Rmp = ["#0a6a78", "#22aca4"], MUST: Rmp = ["#e0862a", "#ffc850"], PLUM: Rmp = ["#48205e", "#74367e"], SNOW: Rmp = ["#a49cf4", "#fbf2ff"], ICE: Rmp = ["#5a92ec", "#c8eaff"], ICE2: Rmp = ["#4474d8", "#8ec0fa"], FROST: Rmp = ["#2f8cae", "#a4ece8"];
const sun = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, floor: boolean, rot: number, k = 0.4, col = "#ff9a3a") => { const q = lightQuad(p, patchTex(), col); q.scale.set(w, h, 1); q.position.set(x, y, z); if (floor) q.rotation.set(-Math.PI / 2, 0, rot); else q.rotation.z = rot; (q.material as THREE.MeshBasicMaterial).opacity = k; return q; };
/** a snow bank: everything under a gently wavy line */
const bank = (B: Bat, x0: number, x1: number, y: number, z0: number, z1: number, c: Rmp, m: THREE.Material, ph = 0, a = 0.022) => { const S = new THREE.Shape(), n = 90; S.moveTo(x0, -2); S.lineTo(x1, -2); for (let i = 0; i <= n; i++) { const x = x1 - ((x1 - x0) * i) / n; S.lineTo(x, y + a * Math.sin(x * 1.9 + ph) + a * 0.5 * Math.sin(x * 4.3 + ph * 2)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z0), c[0], c[1], 5), m); };
type HouseO = { win?: Hole[]; mid?: boolean; dep?: number; sill?: boolean; slab?: number };
/** a broad square timber house with one thick flat slab of snow: x = its middle, y0 its foot, z its front */
const house = (B: Bat, Q: Bat, q: THREE.Material, m: THREE.Material, x: number, y0: number, w: number, h: number, z: number, c: Rmp, o: HouseO = {}) => {
  const a = x - w / 2, b = x + w / 2, dp = o.dep ?? 0.7, sl = o.slab ?? 0.17; blk(B, a, b, y0, y0 + h, z - dp, z, c, 0.02, m); blk(B, a - 0.03, b + 0.03, y0, y0 + 0.14, z - dp, z + 0.04, PLUM, 0.015, m);
  for (const s of [a, b - 0.085]) blk(B, s, s + 0.085, y0, y0 + h, z - 0.05, z + 0.035, WOOD, 0.012, m); blk(B, a, b, y0 + h - 0.12, y0 + h - 0.02, z - 0.05, z + 0.045, WOOD, 0.012, m); if (o.mid !== false) blk(B, a, b, y0 + h * 0.4, y0 + h * 0.4 + 0.07, z - 0.05, z + 0.04, WOOD, 0.012, m);
  for (const [x0, x1, u0, u1] of o.win ?? []) { plate(B, x + x0 - 0.05, x + x1 + 0.05, y0 + u0 - 0.05, y0 + u1 + 0.05, z, z + 0.06, [[x + x0, x + x1, y0 + u0, y0 + u1]], CREAM, m, 0.02, 0.012); blk(Q, x + x0 - 0.01, x + x1 + 0.01, y0 + u0 - 0.01, y0 + u1 + 0.01, z - 0.01, z + 0.012, ["#ffab34", "#fff09a"], 0.004, q); const cx = x + (x0 + x1) / 2; blk(B, cx - 0.018, cx + 0.018, y0 + u0, y0 + u1, z + 0.01, z + 0.045, CREAM, 0.006, m); blk(B, x + x0 - 0.075, x + x1 + 0.075, y0 + u0 - 0.075, y0 + u0 - 0.035, z, z + 0.11, WOOD, 0.01, m); blk(B, x + x0 - 0.07, x + x1 + 0.07, y0 + u0 - 0.045, y0 + u0 + 0.012, z + 0.02, z + 0.115, SNOW, 0.02, m); }
  blk(B, a - 0.11, b + 0.11, y0 + h, y0 + h + 0.07, z - dp - 0.1, z + 0.17, WOOD, 0.014, m); blk(B, a - 0.09, b + 0.09, y0 + h + 0.055, y0 + h + 0.055 + sl, z - dp - 0.08, z + 0.15, SNOW, 0.05, m);
};
/** broad layered firs: three flat boards of green with snow on them */
const fir = (B: Bat, m: THREE.Material, x: number, y: number, z: number, k = 1) => { for (let j = 0; j < 3; j++) { const w = (0.36 - 0.085 * j) * k; blk(B, x - w, x + w, y + j * 0.23 * k, y + (j * 0.23 + 0.2) * k, z - 0.12, z + 0.02 * -j, ["#0a5a68", "#1f9a86"], 0.02, m); blk(B, x - w + 0.02, x + w - 0.02, y + (j * 0.23 + 0.17) * k, y + (j * 0.23 + 0.235) * k, z - 0.12, z + 0.02, SNOW, 0.02, m); } };
type HS = [number, number, number, number, number, Rmp, HouseO?];
type VO = { sky: SkyK; hs: HS[]; firs?: number[][]; g?: number; col?: Rmp; light?: string; lk?: number; fl?: number };
const FL = Array.from({ length: 34 }, (_, i) => ({ x: (hash2(i, 1) - 0.5) * 5.2, z: -0.8 - 2.4 * hash2(i, 2), s: 0.042 + 0.05 * hash2(i, 3), p: hash2(i, 4), n: 1 + Math.floor(hash2(i, 5) * 3), r: hash2(i, 6) }));
class Village {
  root = new THREE.Group(); protected R: THREE.Group; protected m = mt(); private fl: THREE.Mesh[] = []; protected sky: THREE.Mesh;
  constructor(place: Place, protected o: VO) {
    const R = (this.R = grp(this.root, PL[place])), m = this.m, q = lit(), B = new Bat(), Q = new Bat(), G = new Bat(); this.sky = pic(R, skyTex(o.sky), 10, 10.5, -5, -3.5, -8, { gain: 1.1 });
    for (const [x, w, h, z, y0, c, ho] of o.hs) house(B, Q, q, m, x, y0, w, h, z, c, ho); for (const [x, y, z, k] of o.firs ?? []) fir(B, m, x, y, z, k);
    const y = o.g ?? 0, c = o.col ?? SNOW; bank(G, -5, 5, y + 0.34, -6, -3.4, [c[0], c[1]], m, 1); bank(G, -5, 5, y + 0.16, -3.4, -1.5, c, m, 2.2); bank(G, -5, 5, y, -1.5, 1.2, c, m, 0.5, 0.008); done(G, R, false); done(B, R); done(Q, R, false);
    for (const [x, z, w, l] of [[-0.7, -0.4, 1.5, 0.5], [0.8, 0.1, 1.6, 0.4], [0.1, -1.1, 2.4, 0.4], [-0.3, 0.45, 1.8, 0.3]] as number[][]) sun(R, x, y + 0.03, z, w, l, true, 0.18, o.lk ?? 0.42, o.light ?? "#ff9a3a");
    if (o.fl !== 0) for (const e of FL) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color("#e8e4ff"), fog: false })); p.layers.set(NOINK); p.scale.setScalar(e.s); R.add(p); this.fl.push(p); }
  }
  update(f: number) { this.fl.forEach((p, i) => { const e = FL[i], u = (((f % TOTAL) / TOTAL) * e.n * 2 + e.p) % 1; p.position.set(e.x + 0.14 * Math.sin((u + e.r) * Math.PI * 2 * 2), 4.6 - 5.4 * u, e.z); p.rotation.z = 0.5 * Math.sin((u + e.p) * Math.PI * 6); }); }
}
const SQ_H = (l: Rmp, r: Rmp): HS[] => [[-0.82, 1.32, 1.62, -2.3, 0.2, l, { win: [[-0.5, -0.2, 0.18, 0.5], [0.2, 0.5, 0.18, 0.5]] }], [0.86, 1.3, 1.5, -2.35, 0.2, r, { win: [[-0.5, -0.2, 0.18, 0.5], [0.2, 0.5, 0.18, 0.5]] }], [-2.4, 1.3, 1.5, -2.9, 0.2, BRICK], [2.45, 1.4, 1.7, -2.9, 0.2, TEAL]];
class Wide extends Village {
  private bell: THREE.Group;
  constructor() { super("wide", { sky: "blue", hs: [[-0.98, 1.0, 1.62, -2.2, 0.15, TEAL, { win: [[-0.36, -0.08, 0.2, 0.5], [0.1, 0.38, 0.2, 0.5]] }], [1.36, 0.95, 1.2, -2.1, 0.15, MUST, { win: [[-0.34, -0.06, 0.62, 0.92], [0.08, 0.36, 0.62, 0.92]] }], [-2.4, 1.3, 1.5, -2.9, 0.2, BRICK], [2.7, 1.3, 1.6, -2.7, 0.2, BRICK]] });
    const B = new Bat(), m = this.m, z = -2.35, x = 0.22; plate(B, x - 0.54, x + 0.54, 0.1, 1.9, z - 0.1, z, [[x - 0.36, x + 0.36, 1.1, 1.74]], BRICK, m, 0.02, 0.02); blk(B, x - 0.5, x + 0.5, 0.1, 1.88, z - 0.62, z - 0.55, ["#3a2a86", "#6a50b8"], 0.02, m); for (const s of [-1, 1]) blk(B, x + s * 0.49 - 0.05, x + s * 0.49 + 0.05, 0.1, 1.88, z - 0.05, z + 0.04, WOOD, 0.012, m); blk(B, x - 0.54, x + 0.54, 0.94, 1.03, z, z + 0.08, WOOD, 0.012, m); blk(B, x - 0.68, x + 0.68, 1.88, 1.96, z - 0.7, z + 0.16, WOOD, 0.014, m); blk(B, x - 0.66, x + 0.66, 1.94, 2.12, z - 0.68, z + 0.14, SNOW, 0.05, m); done(B, this.R);
    this.bell = grp(this.R, [x, 1.72, z - 0.28]); const Q = new Bat(); blk(Q, -0.07, 0.07, -0.1, 0.02, -0.05, 0.05, WOOD, 0.01, m); blk(Q, -0.17, 0.17, -0.36, -0.08, -0.12, 0.12, GOLD, 0.04, m); blk(Q, -0.225, 0.225, -0.44, -0.34, -0.15, 0.15, ["#d87a24", "#ffb84a"], 0.02, m); done(Q, this.bell); }
  update(f: number) { super.update(f); this.bell.rotation.z = bellAt(f); }
}
/** MELT: the sun comes over the ridge; later the cold night falls over the same place */
class Melt extends Village {
  private s: THREE.Group; private n: THREE.Mesh;
  constructor() { super("melt", { sky: "melt", hs: SQ_H(BRICK, TEAL).map(([x, w, h, z, y, c, o]) => [x * 1.05, w, h - 0.12, z, y, c, o]), col: ["#d890b8", "#fff0d4"], light: "#ffb84a", lk: 0.4, fl: 0 });
    this.s = grp(this.R, [0.1, 0, -7.4]); const g = lightQuad(this.s, patchTex(), "#ffd060", 1); g.scale.set(2.8, 2.6, 1); (g.material as THREE.MeshBasicMaterial).opacity = 0.4; const B = new Bat(); blk(B, -0.62, 0.62, -0.5, 0.5, -0.05, 0, ["#ff8a1e", "#ffd23a"], 0.05, freshMat(0.3)); done(B, this.s, false);
    this.n = pic(this.R, skyTex("night"), 10, 10.5, -5, -3.5, -7.2, { gain: 1.0, clear: true, order: 2 }); }
  update(f: number) { const k = nightAt(f); this.s.position.y = 1.9 + 1.25 * sunAt(f) - 1.6 * k; (this.n.material as THREE.MeshBasicMaterial).opacity = k; this.n.visible = k > 0.002; }
}
class Bounce extends Village {
  private step: THREE.Group;
  constructor() { super("bounce", { sky: "morn", hs: [[-0.62, 1.16, 1.5, -1.5, 0, TEAL, { win: [[-0.4, -0.12, 0.9, 1.2], [0.1, 0.38, 0.9, 1.2]] }], [0.66, 1.0, 1.58, -1.05, 0, MUST, { win: [[-0.34, -0.06, 0.95, 1.24], [0.08, 0.36, 0.95, 1.24]] }], [-2.1, 1.3, 1.5, -2.2, 0, BRICK, { win: [[0.1, 0.4, 0.7, 1.0]] }], [2.0, 1.2, 1.7, -1.9, 0, BRICK, { win: [[-0.4, -0.1, 0.7, 1.0]] }]], col: ["#d886c8", "#ffeae4"], light: "#ffc04a", fl: 0 }); this.step = grp(this.R); const B = new Bat(), m = this.m; blk(B, -0.24, 2.4, -1, 0.42, -0.34, 0.28, ["#c878d0", "#ffeae8"], 0.05, m); blk(B, -2.4, 2.4, -1, 0.3, -1.0, -0.36, ["#b070d0", "#ffd4d8"], 0.05, m); done(B, this.step); sun(this.step, 0.9, 0.43, 0.0, 1.0, 0.24, true, 0.1, 0.5, "#ffc04a"); }
  update(f: number) { this.step.visible = shotAt(f).id === 19; }
}
class Tuck extends Village { constructor() { super("tuck", { sky: "dusk", hs: SQ_H(MUST, BRICK).map(([x, w, h, z, y, c, o]) => [x, w, h, z, y, c, o]), firs: [[0.02, 0.5, -2.9, 1.1]] }); const B = new Bat(), m = this.m; blk(B, -2.6, 2.6, -1, 0.275, -0.6, 0.27, ["#8a6ad8", "#ffdcec"], 0.05, m); done(B, this.R); } }
/** FULL: the village rides on the back of the big one */
class Full extends Village {
  private up: THREE.Group;
  constructor() { super("full", { sky: "dusk", hs: [[-2.5, 1.0, 1.0, -2.6, 0.1, BRICK], [2.55, 1.0, 1.1, -2.6, 0.1, TEAL]] }); this.up = grp(this.R); const B = new Bat(), Q = new Bat(), q = lit(), m = this.m; for (const [x, w, h, z, c, W] of [[-0.98, 0.66, 0.5, -0.82, BRICK, 1], [-0.16, 0.74, 0.62, -0.9, TEAL, 1], [0.6, 0.6, 0.44, -0.8, MUST, 1], [1.28, 0.56, 0.56, -0.86, BRICK, 1]] as [number, number, number, number, Rmp, number][]) house(B, Q, q, m, x, -0.24, w, h + 0.42, z, c, { win: [[-w * 0.33, -w * 0.33 + 0.16, h + 0.06, h + 0.23], [w * 0.33 - 0.16, w * 0.33, h + 0.06, h + 0.23]], mid: false, dep: 0.4, slab: 0.13 }); done(B, this.up, false); done(Q, this.up, false); }
  update(f: number) { super.update(f); this.up.position.y = rideAt(f) - 0.03; this.up.rotation.z = 0.006 * Math.sin(f * 0.4); }
}
/** the back of the passages: square panels whose lamps go on and off */
const cells = (p: THREE.Object3D, L: { x: number; y: number }[], w: number, z: number) => L.map(({ x, y }) => { const q = pic(p, cellTex(), w, w, x - w / 2, y - w / 2, z); return q.material as THREE.MeshBasicMaterial; });
const DARK = new THREE.Color("#2c4aa8"), WARM = new THREE.Color("#ffb85a"), COLDC = new THREE.Color("#2a8a9c"), AMB = new THREE.Color("#d8745a"), tmpC = new THREE.Color();
class Cut {
  root = new THREE.Group();
  constructor() { const R = grp(this.root, PL.cut), m = mt(); pic(R, skyTex("blue"), 10, 10.5, -5, -3.7, -8, { gain: 1.1 }); const H: Hole[] = [], C: { x: number; y: number }[] = []; for (let j = 0; j < 4; j++) for (let i = -3; i <= 3; i++) { const x = i * 0.46, y = -0.26 - j * 0.46; H.push([x - 0.18, x + 0.18, y - 0.17, y + 0.17]); C.push({ x, y }); }
    { const B = new Bat(), Q = new Bat(), q = lit(); house(B, Q, q, m, -0.95, -0.2, 0.95, 1.35, -1.9, MUST, { win: [[-0.3, -0.04, 0.55, 0.82], [0.1, 0.36, 0.55, 0.82]] }); house(B, Q, q, m, 0.35, -0.2, 0.9, 1.15, -2.3, BRICK, { win: [[-0.3, -0.04, 0.5, 0.78], [0.1, 0.36, 0.5, 0.78]] }); house(B, Q, q, m, 1.5, -0.2, 0.95, 1.4, -2.0, TEAL); done(B, R); done(Q, R, false); }
    { const B = new Bat(); plate(B, -2, 2, -2.4, 0.0, -0.16, -0.04, H, ["#6a86ea", "#ccd8ff"], m, 0.01, 0.03); done(B, R, true, true); const Q = new Bat(); blk(Q, -2, 2, -0.05, 0.012, -1.4, -0.14, SNOW, 0.01, m); done(Q, R); const E = new Bat(); blk(E, -2, 2, -0.055, 0.02, -0.15, -0.01, SNOW, 0.025, m); done(E, R); }
    cells(R, C, 0.5, -0.62).forEach((c, i) => c.color.set(["#ffb85a", "#ff9a62", "#ffc878"][i % 3])); sun(R, 0.5, 0.05, -0.6, 1.6, 0.4, true, 0.1, 0.5); }
  update(_f: number) { /* the camera dives */ }
}
class HallS {
  root = new THREE.Group();
  constructor() { const R = grp(this.root, PL.hall), m = mt(), q = lit();
    for (let i = 0; i < 6; i++) { const z = -0.95 - i * 0.85, B = new Bat(), W = 0.92; plate(B, -2.6, 2.6, -0.3, 3.6, z - 0.1, z, [[-W, W, 0.0, 2.1], ...([-1, 1] as number[]).flatMap((s) => [0.42, 1.02, 1.62].map((y): Hole => [s * 1.24 - 0.17, s * 1.24 + 0.17, y - 0.17, y + 0.17]))], i % 2 ? ICE2 : ICE, m, 0.02, 0.05); done(B, R, true, true); const Q = new Bat(); for (const s of [-1, 1]) { blk(Q, s * (W - 0.09) - 0.085, s * (W - 0.09) + 0.085, 1.72, 1.9, z - 0.02, z + 0.12, ["#ffa834", "#fff0a0"], 0.02, q); } done(Q, R, false); const K = new Bat(); for (const s of [-1, 1]) blk(K, s * (W - 0.09) - 0.11, s * (W - 0.09) + 0.11, 1.89, 1.95, z - 0.03, z + 0.15, GOLD, 0.01, m); blk(K, -W, W, 2.02, 2.1, z - 0.06, z + 0.03, GOLD, 0.01, m); done(K, R); for (const s of [-1, 1]) sun(R, s * 0.82, 1.7, z + 0.13, 0.95, 0.95, false, 0, 0.3, "#ffa040"); }
    cells(R, ([-1, 1] as number[]).flatMap((s) => [0.42, 1.02, 1.62].map((y) => ({ x: s * 1.24, y }))), 0.5, -1.3).forEach((c) => c.color.copy(WARM)); { const B = new Bat(); blk(B, -2, 2, -0.3, 3, -6.3, -6.2, ["#ff9a4a", "#fff0a8"], 0.01, lit()); done(B, R, false); }
    { const t = runnerTex().clone(); t.needsUpdate = true; t.repeat.set(1, 6); const p = pic(R, t, 1.25, 7.5, 0, 0, 0, { gain: 1.1 }); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.012, -2.6); const B = new Bat(); blk(B, -2.6, 2.6, -0.3, 0, -6.4, 1.2, ["#3a62c8", "#7aa8f0"], 0.01, m); done(B, R, false); } }
  update(_f: number) { /* still */ }
}
class Grid {
  root = new THREE.Group(); private c: THREE.MeshBasicMaterial[]; private s: THREE.Mesh[]; private L: { x: number; y: number; i: number; j: number }[] = []; private lamp: THREE.Mesh[]; private warm: THREE.Group; private cold: THREE.Group;
  constructor() { const R = grp(this.root, PL.grid), m = mt(), H: Hole[] = [], h = GR.h; for (let j = GR.r0; j <= GR.r1; j++) for (let i = -GR.cols; i <= GR.cols; i++) { const [x, y] = cellAt(i, j); this.L.push({ x, y, i, j }); H.push([x - h, x + h, y - h, y + h]); }
    const mk = (a: Rmp, b: Rmp) => { const g = grp(R), B = new Bat(); plate(B, -2.3, 2.3, -0.85, 3.85, -0.1, 0, H, a, m, 0.02, 0.035); done(B, g, true, true); const Q = new Bat(); for (let j = GR.r0; j <= GR.r1 + 1; j++) { const y = GR.y0 + (j - 0.5) * GR.p; blk(Q, -2.3, 2.3, y - 0.035, y + 0.035, -0.62, -0.1, b, 0.01, m); } done(Q, g); return g; }; this.warm = mk(ICE, ICE2); this.cold = mk(FROST, ["#1f6c8c", "#4aa4b4"]);
    this.c = cells(R, this.L, GR.p, -0.64); this.lamp = this.L.map(({ x, y }) => { const q = sun(R, x, y + 0.04, -0.6, 0.62, 0.55, false, 0, 0.5, "#ffb040"); return q; }); const t = shutTex(); this.s = this.L.map(({ x, y }) => pic(R, t, 0.4, 0.4, x - 0.2, y - 0.2, -0.108, { gain: 1.02 })); this.s.forEach((q, n) => (q.material as THREE.MeshBasicMaterial).color.set(["#ffffff", "#c8d8ff", "#fff0d8", "#d8fff0", "#e4d0ff"][(this.L[n].i * 2 + this.L[n].j * 3 + 20) % 5])); }
  update(f: number) { const id = shotAt(f).id; this.warm.visible = id !== 15; this.cold.visible = id === 15; this.L.forEach(({ x, i, j }, n) => { const on = id === 8 ? smooth((f - lampOn(i, j)) / 4) : id === 11 ? 1 : 0.0; this.c[n].color.copy(id === 15 ? COLDC : DARK).lerp(WARM, on); const lm = this.lamp[n]; lm.visible = on > 0.01; (lm.material as THREE.MeshBasicMaterial).opacity = 0.35 * on; const u = shutAt(f, i, j), s = this.s[n]; s.visible = u > 0.02; s.scale.x = Math.max(0.01, u); s.position.x = x + 0.2 * (1 - u); }); }
}
class Shaft {
  root = new THREE.Group(); private mv: THREE.Group; private bk: THREE.Group; private c: THREE.MeshBasicMaterial[];
  constructor() { const R = grp(this.root, PL.shaft), m = mt(), P = 0.62; this.mv = grp(R); this.bk = grp(R); const C: { x: number; y: number }[] = [];
    { const B = new Bat(); for (const s of [-1, 1]) { const H: Hole[] = []; for (let j = -3; j <= 11; j++) { const y = 0.35 + j * P; for (const x of [0.64, 1.2]) { H.push([Math.min(s * (x - 0.2), s * (x + 0.2)), Math.max(s * (x - 0.2), s * (x + 0.2)), y - 0.2, y + 0.2]); C.push({ x: s * x, y }); } } plate(B, s > 0 ? 0.38 : -1.6, s > 0 ? 1.6 : -0.38, -1.9, 7.4, -0.12, 0, H, ICE, m, 0.02, 0.035); for (let j = -3; j <= 12; j++) { const y = 0.04 + j * P; blk(B, Math.min(s * 0.4, s * 1.6), Math.max(s * 0.4, s * 1.6), y - 0.03, y + 0.03, -0.62, -0.1, ICE2, 0.01, m); blk(B, Math.min(s * 0.36, s * 1.6), Math.max(s * 0.36, s * 1.6), y - 0.035, y + 0.035, -0.02, 0.05, j % 2 ? GOLD : ["#e8606a", "#ff9a8a"], 0.012, m); } } done(B, this.mv, false); }
    this.c = cells(this.mv, C, 0.5, -0.64); this.c.forEach((c, i) => c.color.set(["#ffb85a", "#ff9a62", "#ffc878", "#f0889a"][(i * 7) % 4])); { const B = new Bat(); blk(B, -0.5, 0.5, -1.2, 0.71, -0.55, 0.14, ["#e8606a", "#ffa88a"], 0.03, m); for (const x of [-0.31, 0, 0.31]) blk(B, x - 0.12, x + 0.12, 0.34, 0.6, 0.1, 0.165, GOLD, 0.02, m); blk(B, -0.54, 0.54, 0.64, 0.71, -0.55, 0.18, GOLD, 0.015, m); done(B, this.mv, false); }
    { const B = new Bat(); for (let j = -4; j <= 8; j++) blk(B, -1, 1, j * 0.9, j * 0.9 + 0.84, -1.6, -1.5, j % 2 ? ["#2f58c4", "#5a8ae8"] : ["#4a48b8", "#7a78e0"], 0.03, m); for (let j = -4; j <= 8; j++) for (const x of [-0.2, 0.2]) blk(B, x - 0.13, x + 0.13, j * 0.9 + 0.29, j * 0.9 + 0.55, -1.5, -1.44, j % 2 ? ["#ffa834", "#fff0a0"] : ["#8ec0fa", "#d4ecff"], 0.03, m); done(B, this.bk); } }
  update(f: number) { const y = shaftY(f); this.mv.position.y = y; this.bk.position.y = y * 0.62; }
}
class Dorm {
  root = new THREE.Group(); private c: THREE.MeshBasicMaterial[];
  constructor() { const R = grp(this.root, PL.dorm), m = mt(), H: Hole[] = [], C: { x: number; y: number }[] = [], h = DO.h; for (let j = -1; j < 5; j++) for (let i = -2; i <= 2; i++) { const x = i * DO.p, y = DO.y0 + j * DO.p; H.push([x - h, x + h, y - h, y + h]); C.push({ x, y }); }
    const B = new Bat(); plate(B, -2.2, 2.2, -0.6, 4.2, -0.1, 0, H, ["#6a5ad0", "#b0a4f4"], m, 0.02, 0.05); done(B, R, true, true); const Q = new Bat(); for (let j = -1; j <= 5; j++) { const y = DO.y0 + (j - 0.5) * DO.p; blk(Q, -2.2, 2.2, y - 0.05, y + 0.135, -0.7, -0.1, ["#7a4a9c", "#c88ac0"], 0.01, m); } for (const { x, y } of C) blk(Q, x - 0.36, x - 0.33, y - 0.4, y + 0.4, -0.7, -0.1, ["#5a48b0", "#8a78d8"], 0.004, m); done(Q, R, false); this.c = cells(R, C, DO.p, -0.72);
    const K = new Bat(), q = lit(); for (const { x, y } of C) blk(K, x + 0.13, x + 0.25, y + 0.16, y + 0.27, -0.6, -0.5, ["#ff9a3a", "#ffe08a"], 0.012, q); done(K, R, false); for (const { x, y } of C) sun(R, x + 0.14, y + 0.12, -0.48, 0.6, 0.55, false, 0, 0.32, "#ff9040"); }
  update(_f: number) { this.c.forEach((c) => c.color.copy(tmpC.copy(DARK).lerp(AMB, 0.62))); }
}
class Gate {
  root = new THREE.Group();
  constructor() { const R = grp(this.root, PL.gate), m = mt(), H: Hole[] = [[-0.74, 0.74, 0.44, 2.04]]; for (const s of [-1, 1]) for (const y of [0.3, 0.76, 1.22, 1.68, 2.14, 2.6]) H.push([s * 1.02 - 0.15, s * 1.02 + 0.15, y - 0.15, y + 0.15]); for (let i = -1; i <= 1; i++) H.push([i * 0.46 - 0.15, i * 0.46 + 0.15, 2.45, 2.75]); const B = new Bat(); plate(B, -1.9, 1.9, -0.6, 3.6, -0.08, 0, H, FROST, m, 0.02, 0.04); done(B, R, true, true); const F = new Bat(); plate(F, -0.86, 0.86, 0.32, 2.16, -0.02, 0.05, [H[0]], ["#ff9a4a", "#ffe08a"], m, 0.04, 0.03); done(F, R, true, true);
    const t = shutTex(); for (const [a, b, c, d] of H.slice(1)) pic(R, t, b - a + 0.03, d - c + 0.03, a - 0.015, c - 0.015, -0.085, { gain: 1.0 }); { const Q = new Bat(); blk(Q, -1, 1, 0.2, 2.3, -2.2, -2.1, ["#ff9a4a", "#ffe9a0"], 0.01, lit()); for (const s of [-1, 1]) blk(Q, s * 0.72 - 0.2, s * 0.72 + 0.2, 0.3, 2.2, -1.3, -1.2, ICE2, 0.02, m); blk(Q, -1, 1, 0.2, 0.52, -2.1, -0.3, ["#c03a58", "#f0705a"], 0.02, m); done(Q, R, false); } { const K = new Bat(); blk(K, -2, 2, -0.6, 0.12, -0.02, 0.6, ["#1f6c8c", "#8ae0e0"], 0.03, m); done(K, R); } }
  update(_f: number) { /* the card slams */ }
}
/** THE RAIL: painted, always at the same height of the picture; it slides a little against the world like something near */
const RK: Record<number, RailK> = { 1: "blue", 2: "roofs", 3: "hush", 4: "blue", 5: "roofs", 6: "cut", 7: "inn", 8: "grid", 9: "roofs", 10: "shaft", 11: "grid", 12: "dorm", 13: "melt", 14: "melt", 15: "frost", 16: "gate", 17: "ice", 18: "bounce", 19: "ice", 20: "tuck", 21: "full", 22: "blue" };
class Rail {
  root = new THREE.Group(); private p = new Map<RailK, THREE.Mesh>();
  private get(k: RailK, order = 0) { let q = this.p.get(k); if (!q) { q = pic(this.root, railTex(k), RAIL_W, RAIL_H, 0, 0, 0, { gain: 1.0, clear: k === "night", order }); q.position.set(0, RAIL_UP - RAIL_H / 2, k === "night" ? 0.0004 : 0); (q.material as THREE.MeshBasicMaterial).alphaTest = k === "night" ? 0 : 0.5; this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const k = RK[id]; for (const q of this.p.values()) q.visible = false; this.get(k).visible = true; const n = nightAt(f); if (n > 0.002) { const q = this.get("night", 3); q.visible = true; (q.material as THREE.MeshBasicMaterial).opacity = n; }
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), F = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = id === 6 ? 0.28 : 1.9, H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(F, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
export class Sets {
  root = new THREE.Group(); private rail = new Rail();
  private on: Record<Place, { root: THREE.Group; update: (f: number) => void }> = {
    sq: new Village("sq", { sky: "blue", hs: SQ_H(TEAL, MUST), firs: [[0.02, 0.62, -3.1, 1.05]] }), wide: new Wide(), roofs: new Village("roofs", { sky: "blue", hs: [[-1.02, 1.1, 1.36, -1.7, 0, BRICK, { win: [[-0.4, -0.12, 0.92, 1.2], [0.12, 0.4, 0.92, 1.2]] }], [1.02, 1.1, 0.86, -0.85, 0, TEAL], [0.1, 0.9, 1.1, -2.2, 0, MUST, { win: [[-0.32, -0.06, 0.62, 0.9], [0.08, 0.34, 0.62, 0.9]] }], [1.75, 1.1, 1.7, -2.2, 0, BRICK, { win: [[-0.4, -0.1, 1.0, 1.3]] }], [-2.3, 1.1, 1.6, -2.1, 0, MUST]], firs: [[0.95, 0.9, -2.6, 1.2]] }),
    cut: new Cut(), hall: new HallS(), grid: new Grid(), shaft: new Shaft(), dorm: new Dorm(), melt: new Melt(), gate: new Gate(),
    ice: new Village("ice", { sky: "morn", hs: [[-0.98, 1.4, 1.5, -2.2, 0.2, MUST, { win: [[-0.5, -0.2, 0.2, 0.5], [0.22, 0.52, 0.2, 0.5]] }], [0.98, 1.2, 1.36, -2.2, 0.2, TEAL, { win: [[-0.45, -0.15, 0.2, 0.5], [0.15, 0.45, 0.2, 0.5]] }], [2.5, 1.2, 1.6, -2.7, 0.2, BRICK], [-2.6, 1.2, 1.6, -2.7, 0.2, BRICK]], col: ["#d886c8", "#ffeae4"], light: "#ffc04a", fl: 0 }), bounce: new Bounce(), tuck: new Tuck(), full: new Full(),
  };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); this.root.add(this.rail.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); this.rail.update(id, f, cam); void BEAT; void snowAt; void k1; }
}
