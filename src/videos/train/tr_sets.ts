// OWNER: lead (sets). The places of "Your train isn't moving"; only the place of the shot is drawn. COMP the compartment, SIDE the red train from outside, PLAT the platform, CAB, ARROW, DESK, STAGE (inside his head), LAND the viaduct, BEACH.
import * as THREE from "three";
import { shotAt, trainAt, barAtF, barK, rollX, rollV, levelAt, clamp01, smooth, CWIN, SEAT, BLUEZ, PER, VB, RW, SIDE, PLAT, CAB, ARROW, DESK, STAGE, LAND, BEACH, BEARC, DOOR, DASH, SCREEN, AW, TABLE, POD, RAIL, V3 } from "./story";
import { Bat } from "./tr_bat";
import { freshMat } from "./tr_mat";
import { blk, Rmp } from "./tr_blk";
import { ramp } from "./tr_skit";
import { outline } from "./tr_line";
import { Glows } from "./tr_glow";
import { Pt, pic, blueTex, hallTex, rollTex, landSky, landFar, landNear, seaTex, patchTex, barTex, lightQuad, INKC } from "./tr_paint";
import { canvasTex } from "./tr_pkit";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = () => freshMat(0.24);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.Material, r = 0.03, hr = 0.04) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 8 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = false) => outline(B.build(g, cast), 0.004, 1, ff);
const PEACH: Rmp = ["#f4a274", "#ffd2a0"], CREAM: Rmp = ["#f4cc90", "#fff2cc"], MUST: Rmp = ["#f0982a", "#ffd25a"], TEAL: Rmp = ["#0e6a80", "#23a8a8"], CHERRY: Rmp = ["#a81c30", "#e8433c"], CORAL: Rmp = ["#c43440", "#f4684c"], PLUM: Rmp = ["#4a2266", "#7a3c8e"], VIO: Rmp = ["#4e2aa0", "#8a5ce8"], ORG: Rmp = ["#e8642e", "#ff9a4a"];

/** the blue train: a long side with its windows, sharp when it stands, smeared when it runs */
class Blue { g: THREE.Group; private a: THREE.Mesh; private b: THREE.Mesh; private n = 9;
  constructor(p: THREE.Object3D) { this.g = grp(p); const L = this.n * PER, mk = (s: boolean, z: number, o: number) => { const t = blueTex(s).clone(); t.needsUpdate = true; t.repeat.set(this.n, 1); const m = pic(this.g, t, L, 4.4, 0, -1.25, z, { clear: s, order: o }); return m; }; this.a = mk(false, 0, 0); this.b = mk(true, 0.01, 1); const B = new Bat(); blk(B, -0.06, 0.05, -1.2, 3.12, -1.2, 0.03, ["#16296e", "#2c50b8"], 0.02, mt()); blk(B, -0.1, 0.02, 0.2, 0.42, -0.06, 0.05, ["#ff6a3a", "#ffb060"], 0.02, lit()); done(B, this.g, false); }
  set(tail: number, v: number) { this.g.position.x = tail; (this.b.material as THREE.MeshBasicMaterial).opacity = smooth(v / (VB * 0.55)); this.b.visible = v > 0.002; void this.a; }
}
/** the painted world on its two square rollers, w wide, 1.6 k high, seen through a window */
class Roll { g: THREE.Group; private t: THREE.Texture[] = []; private m: THREE.Mesh; private bars: THREE.Group[] = [];
  constructor(p: THREE.Object3D, w: number, public k: number, gain = 1.06, rollers = true) { this.g = grp(p); this.t = [false, true].map((s) => { const t = rollTex(s).clone(); t.needsUpdate = true; t.repeat.set(w / (8 * k), 1); return t; }); pic(this.g, this.t[0], w, 1.6 * k, -w / 2, 0, 0, { gain }); this.m = pic(this.g, this.t[1], w, 1.6 * k, -w / 2, 0, 0.004, { gain, clear: true, order: 1 });
    if (rollers) for (const sd of [-1, 1]) { const q = grp(this.g, [sd * (w / 2 - 0.06), 0, 0.1]), B = new Bat(); blk(B, -0.09, 0.09, -0.05, 1.6 * k + 0.05, -0.09, 0.09, ["#d8722a", "#ffc04a"], 0.012, lit()); for (const y of [0.2, 0.75, 1.3]) blk(B, -0.098, 0.098, y * k, (y + 0.12) * k, -0.098, 0.098, ["#7a3a9a", "#9a5ac0"], 0.01, lit()); done(B, q, false); this.bars.push(q); } }
  /** f = the frame (its middle shows the place rollX) */
  update(f: number) { const w = 8 * this.k, x = rollX(f) * 1; for (const t of this.t) t.offset.x = 0.5 - t.repeat.x / 2 - x / w; const v = rollV(f); (this.m.material as THREE.MeshBasicMaterial).opacity = smooth((v - 0.04) / 0.07); this.m.visible = v > 0.041; for (const b of this.bars) b.rotation.y = (x / 0.13) * 0.55; }
}
const clockTex = () => canvasTex("trclock", 512, 512, (g) => { const p = new Pt(g, 1, 1, 512, -0.5, -0.5); p.r(-0.48, -0.48, 0.48, 0.48, ["#0f6a80", "#2ab0ac"], 0.02, 0.09); p.r(-0.38, -0.38, 0.38, 0.38, ["#ffe8b8", "#fffbe8"], 0.016, 0.05); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, x = Math.cos(a) * 0.31, y = Math.sin(a) * 0.31, s = i % 3 ? 0.014 : 0.026; p.r(x - s, y - s, x + s, y + s, INKC, 0, 0.004); } const hand = (a: number, l: number, w: number, c: string) => { g.save(); g.translate(p.X(0), p.Y(0)); g.rotate(a); g.fillStyle = c; g.fillRect((-w / 2) * 512, -l * 512, w * 512, (l + 0.05) * 512); g.restore(); }; hand((8 + 5 / 60) / 12 * Math.PI * 2, 0.17, 0.045, INKC); hand((5 / 60) * Math.PI * 2, 0.27, 0.034, "#c43440"); p.r(-0.035, -0.035, 0.035, 0.035, INKC, 0, 0.01); });

class Comp {
  root = new THREE.Group(); private blue: Blue; private front: THREE.Group; private low: THREE.Group; private bars: THREE.Mesh[] = []; private patch: THREE.Mesh[] = []; private glow: Glows;
  constructor() {
    const R = this.root, m = mt(), h: Hole = [CWIN.x0, CWIN.x1, CWIN.y0, CWIN.y1];
    // outside: the hall, the bear's platform, the clock over him
    pic(R, hallTex(), 12, 8, -5.2, -1.4, -5.6, { gain: 1.25 }); { const B = new Bat(); blk(B, -7, 7, -0.6, 0, -5.4, -2.35, ["#8a4a7a", "#e8a888"], 0.02, m); blk(B, -7, 7, -0.05, 0.012, -2.62, -2.33, MUST, 0.01, m); done(B, R); pic(R, clockTex(), 0.46, 0.46, BEARC[0] - 0.23, 2.02, -3.2, { clear: true, order: 1 }); }
    this.blue = new Blue(R); this.blue.g.position.z = BLUEZ;
    // the wall of the carriage: warm cream over the window, a cherry base, a broad wooden frame
    { const B = new Bat(); plate(B, -2.4, 2.4, -0.05, 3.5, -0.62, -0.5, [h], PEACH, m); plate(B, CWIN.x0 - 0.12, CWIN.x1 + 0.12, CWIN.y0 - 0.12, CWIN.y1 + 0.12, -0.52, -0.44, [h], MUST, m, 0.05); done(B, R, true, true); }
    { const B = new Bat(); blk(B, -2.4, 2.4, 0, 0.8, -0.5, -0.465, CORAL, 0.01, m); blk(B, -2.4, 2.4, 0.7, 0.8, -0.5, -0.45, CREAM, 0.012, m); blk(B, -2.4, 2.4, -0.02, 0.12, -0.5, -0.44, PLUM, 0.01, m); blk(B, -2.4, 2.4, 2.62, 2.74, -0.5, -0.4, TEAL, 0.012, m); blk(B, -2.4, 2.4, 2.2, 2.27, -0.5, -0.46, CREAM, 0.01, m); blk(B, -2.4, 2.4, 2.74, 3.4, -0.5, -0.3, ["#ffc08a", "#ffe2b8"], 0.01, m); blk(B, -1.4, 1.4, CWIN.y0 - 0.16, CWIN.y0 - 0.09, -0.5, -0.34, CREAM, 0.014, m); done(B, R); }
    // the seats at both sides, the floor
    this.low = grp(R); { const B = new Bat(); for (const sd of [-1, 1]) { const x = sd * 1.42; blk(B, x - 0.46, x + 0.46, 0, 0.46, -0.42, 0.16, PLUM, 0.03, m); blk(B, x - 0.46, x + 0.46, 0.4, 0.54, -0.42, 0.2, TEAL, 0.03, m); blk(B, x - 0.46, x + 0.46, 0.52, 1.36, -0.44, -0.24, TEAL, 0.04, m); blk(B, x - 0.46, x + 0.46, 1.16, 1.3, -0.43, -0.215, CREAM, 0.02, m); } done(B, this.low); }
    { const B = new Bat(), C: Rmp[] = [["#6a2f72", "#8a4288"], ["#6a2f72", "#8a4288"], ["#ffb83a", "#ffd468"], ["#157a88", "#23a0a4"], ["#157a88", "#23a0a4"], ["#ffb83a", "#ffd468"], ["#6a2f72", "#8a4288"]], Z = [-0.6, -0.1, 0.3, 0.38, 0.74, 1.1, 1.18, 2.2]; for (let i = 0; i < 7; i++) blk(B, -2.4, 2.4, -0.1, 0, Z[i], Z[i + 1], C[i], 0.006, m); done(B, this.low); }
    // his case: square, on its own, on the floor
    { const B = new Bat(), x = 0.56, z = 0.12; blk(B, x - 0.19, x + 0.19, 0.01, 0.4, z - 0.09, z + 0.09, CORAL, 0.03, m); blk(B, x - 0.195, x + 0.195, 0.16, 0.24, z - 0.096, z + 0.096, CREAM, 0.012, m); blk(B, x - 0.075, x + 0.075, 0.4, 0.44, z - 0.02, z + 0.02, PLUM, 0.012, m); done(B, this.low); }
    // the seat in front: the calm ground of the words
    this.front = grp(R); { const B = new Bat(); blk(B, -1.8, 1.8, -0.4, SEAT.y - 0.05, SEAT.z0 + 0.03, SEAT.z1, CORAL, 0.03, m); blk(B, -1.8, 1.8, SEAT.y - 0.09, SEAT.y, SEAT.z0, SEAT.z1 + 0.03, MUST, 0.03, m); for (let i = -1; i <= 1; i++) blk(B, i * 0.9 - 0.42, i * 0.9 + 0.42, -0.4, 0.44, SEAT.z1 - 0.02, SEAT.z1 + 0.035, ["#8a2350", "#b8344e"], 0.04, m); blk(B, -1.8, 1.8, 0.46, 0.52, SEAT.z1 - 0.02, SEAT.z1 + 0.03, CREAM, 0.014, m); done(B, this.front); }
    // the sun: still patches of window light on the floor (the train stands), soft bands that wander when the other one passes
    for (let i = 0; i < 2; i++) { const q = lightQuad(this.low, patchTex(), "#ffb050"); q.rotation.x = -Math.PI / 2; q.rotation.z = 0.32; q.scale.set(0.95, 0.75, 1); q.position.set(-0.75 + i * 1.3, 0.004, 0.42); (q.material as THREE.MeshBasicMaterial).opacity = 0.34; this.patch.push(q); }
    for (const [z, y, w, hh] of [[-0.43, 2.25, 1.5, 2.4], [SEAT.z1 + 0.045, 0.5, 1.2, 1.4]]) { const q = lightQuad(R, barTex(), "#ffcf70", 6); q.scale.set(w, hh, 1); q.position.set(0, y, z); q.rotation.z = -0.25; this.bars.push(q); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(-1.4, 1.7, -0.9), s: 3.4 }], 0.2, true);
  }
  update(f: number) {
    const id = shotAt(f).id, t = trainAt(f), four = id === 4; this.front.visible = !four; this.low.visible = four; this.blue.g.visible = !!t && t.tail < 4.5; if (t) this.blue.set(t.tail, t.v);
    const u = barAtF(f), k = barK(f); this.bars.forEach((q, i) => { q.visible = u >= 0 && k > 0.02; q.position.x = -2.4 + 4.8 * u + 0.1 * i; (q.material as THREE.MeshBasicMaterial).opacity = 0.2 * k; });
    const o = t ? 1 - smooth((-(t.tail) + 1.2) / 2.2) : 1; this.glow.col(0, new THREE.Color("#ffb45a"), 0.34 * (0.35 + 0.65 * o)); this.glow.commit(true);
  }
}
class Side {
  root = new THREE.Group(); private blue: Blue;
  constructor() {
    const R = grp(this.root, SIDE), m = mt(), H: Hole[] = [RW.x[0], RW.x[1], RW.x[0] - 1.3, RW.x[1] + 1.3].map((x) => [x - RW.w, x + RW.w, RW.y0, RW.y1]);
    pic(R, hallTex(), 12, 8, -5.4, -1.4, -6.2, { gain: 1.25 }); { const B = new Bat(); blk(B, -8, 8, -0.8, 0, -6, -2.75, ["#8a4a7a", "#e8a888"], 0.02, m); done(B, R); }
    this.blue = new Blue(R); this.blue.g.position.z = -1.9;
    { const B = new Bat(); plate(B, -3, 3, 0.82, RW.roof, -0.06, 0.02, H, CREAM, m, 0.02, 0.05); done(B, R, true, true); const Q = new Bat(); for (const h of H) plate(Q, h[0] - 0.07, h[1] + 0.07, h[2] - 0.07, h[3] + 0.07, 0.0, 0.05, [h], CHERRY, m, 0.06, 0.05); done(Q, R, false, true); }
    { const B = new Bat(); blk(B, -3, 3, RW.roof - 0.04, RW.roof + 0.2, -1.0, 0.09, CHERRY, 0.05, m); blk(B, -3, 3, RW.ledge, 0.86, -0.1, 0.04, CHERRY, 0.012, m); blk(B, -3, 3, RW.ledge, 0.62, -0.1, 0.05, ["#ffe0a8", "#fff6dc"], 0.01, m); blk(B, -3, 3, RW.ledge - 0.07, RW.ledge, -0.1, 0.16, MUST, 0.014, m); blk(B, -3, 3, -0.74, RW.ledge - 0.06, -0.1, 0.02, ["#7a1830", "#c42c3a"], 0.012, m); blk(B, -3, 3, -0.72, -0.6, -0.1, 0.04, PLUM, 0.01, m);
      blk(B, -3, 3, -1.0, -0.7, -0.6, -0.12, ["#2a1440", "#43205e"], 0.01, m); done(B, R); }
    // the wheels: they do not turn; two square wedges sit in front of them
    { const B = new Bat(); for (const x of [-1.55, -0.72, 0.98, 1.8]) { const c = new THREE.CylinderGeometry(0.31, 0.31, 0.12, 44); B.add(ramp(c, new THREE.Matrix4().makeTranslation(x, -0.98, -0.02).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)), "#5a3a7a", "#8a62b0"), m); blk(B, x - 0.13, x + 0.13, -1.11, -0.85, 0.0, 0.08, MUST, 0.02, m); } for (const x of [-0.2, 0.44]) blk(B, x - 0.13, x + 0.13, -1.28, -1.02, -0.04, 0.12, ["#ffb42a", "#ffe06a"], 0.02, m); blk(B, -3, 3, -1.36, -1.28, -0.2, 0.2, ["#c88a9a", "#ffe0c0"], 0.01, m); blk(B, -3, 3, -2.2, -1.35, -0.9, 0.6, ["#5a2a5e", "#8a4678"], 0.01, m); done(B, R); }
    // seats seen through the glass
    { const B = new Bat(); for (const x of [0.21, 1.55, -1.1]) blk(B, x - 0.13, x + 0.13, 0.5, 1.5, -1.0, -0.4, TEAL, 0.03, m); done(B, R); }
  }
  update(f: number) { const t = trainAt(f); this.blue.g.visible = !!t && t.tail < 4; if (t) this.blue.set(t.tail, t.v); }
}
class Plat {
  root = new THREE.Group(); private clock: THREE.Group; private bag: THREE.Group; private trunk: THREE.Group; private patch: THREE.Mesh[] = [];
  constructor() {
    const R = grp(this.root, PLAT), m = mt(), z = DOOR.z, D: Hole = [DOOR.x - DOOR.w, DOOR.x + DOOR.w, 0.02, DOOR.h], W: Hole[] = [[0.3, 1.5, 1.0, 1.94], [-2.75, -1.5, 1.0, 1.94]];
    pic(R, hallTex(), 12, 8, -5.0, -1.0, -5.4, { gain: 1.25 });
    // the red train again, its door wide open; warm light and a seat inside
    { const B = new Bat(); plate(B, -3.4, 3.4, -0.4, 2.36, z - 0.08, z, [D, ...W], CHERRY, m, 0.02, 0.05); done(B, R, true, true); const Q = new Bat(); for (const h of W) plate(Q, h[0] - 0.08, h[1] + 0.08, h[2] - 0.08, h[3] + 0.08, z - 0.02, z + 0.04, [h], CREAM, m, 0.06, 0.05); plate(Q, D[0] - 0.09, D[1] + 0.09, -0.3, D[3] + 0.09, z - 0.02, z + 0.04, [D], MUST, m, 0.03, 0.05); done(Q, R, true, true); }
    { const B = new Bat(); blk(B, -3.4, 3.4, 2.3, 2.56, z - 1.2, z + 0.1, ["#8a1830", "#d8383a"], 0.04, m); for (const [a, b] of [[-3.4, D[0] - 0.09], [D[1] + 0.09, 3.4]]) { blk(B, a, b, 0.5, 0.64, z - 0.02, z + 0.03, CREAM, 0.01, m); blk(B, a, b, -0.1, 0.18, z - 0.02, z + 0.03, PLUM, 0.01, m); } blk(B, -3.4, 3.4, -0.2, 2.5, z - 1.3, z - 1.16, ["#ff9a5a", "#ffd8a0"], 0.01, lit()); blk(B, -3.4, 3.4, -0.2, 0.02, z - 1.2, z - 0.05, PLUM, 0.01, m); for (const x of [-0.2, 1.0, 2.1, -2.1]) { blk(B, x - 0.36, x + 0.36, 0, 1.3, z - 1.1, z - 0.8, TEAL, 0.04, m); blk(B, x - 0.36, x + 0.36, 1.1, 1.24, z - 1.12, z - 0.78, CREAM, 0.02, m); } done(B, R); }
    // the platform: broad calm bands along the train
    { const B = new Bat(), C: [number, number, Rmp][] = [[z + 0.03, -1.1, ["#a8508a", "#d878a0"]], [-1.1, -0.94, MUST], [-0.94, 0.34, ["#f0a07a", "#ffc49a"]], [0.34, 0.46, CREAM], [0.46, 1.2, ["#157a88", "#23a0a4"]], [1.2, 1.32, CREAM], [1.32, 2.6, ["#a8508a", "#d878a0"]]]; for (const [a, b, c] of C) blk(B, -4, 4, -0.12, 0, a, b, c, 0.006, m); done(B, R); }
    this.clock = grp(R); pic(this.clock, clockTex(), 0.44, 0.44, 0.28, 2.08, -0.5, { clear: true, order: 2 }); { const B = new Bat(); blk(B, 0.46, 0.54, 2.5, 3.6, -0.56, -0.5, TEAL, 0.01, m); done(B, this.clock, false); }
    this.bag = grp(R); { const B = new Bat(), x = -1.1, q = 0.1; blk(B, x - 0.19, x + 0.19, 0.01, 0.4, q - 0.09, q + 0.09, CORAL, 0.03, m); blk(B, x - 0.195, x + 0.195, 0.16, 0.24, q - 0.096, q + 0.096, CREAM, 0.012, m); blk(B, x - 0.075, x + 0.075, 0.4, 0.44, q - 0.02, q + 0.02, PLUM, 0.012, m); done(B, this.bag); }
    // a broad travelling trunk in front (the calm ground of the words)
    this.trunk = grp(R); { const B = new Bat(); blk(B, -1.5, 0.75, -0.2, 0.86, 0.4, 0.8, TEAL, 0.03, m); blk(B, -1.52, 0.77, 0.82, 0.93, 0.38, 0.83, MUST, 0.03, m); blk(B, -1.52, 0.77, 0.3, 0.38, 0.78, 0.83, MUST, 0.014, m); for (const x of [-1.05, 0.25]) blk(B, x - 0.13, x + 0.13, -0.2, 0.3, 0.78, 0.825, CREAM, 0.014, m); done(B, this.trunk); }
    for (let i = 0; i < 2; i++) { const q = lightQuad(R, patchTex(), "#ffb050"); q.rotation.x = -Math.PI / 2; q.rotation.z = 0.3; q.scale.set(1.5, 0.8, 1); q.position.set(-0.9 + i * 1.7, 0.005, -0.35 + 0.25 * i); (q.material as THREE.MeshBasicMaterial).opacity = 0.3; this.patch.push(q); }
  }
  update(f: number) { const id = shotAt(f).id; this.clock.visible = id === 12; this.bag.visible = id === 11; this.trunk.visible = id === 13; }
}
class Cab {
  root = new THREE.Group(); private roll: Roll; private dash: THREE.Group; private lamps: THREE.MeshLambertMaterial[] = [];
  constructor() {
    const R = grp(this.root, CAB), m = mt(), S = SCREEN, h: Hole = [S.x0, S.x1, S.y0, S.y1];
    this.roll = new Roll(R, 2.5, 0.86); this.roll.g.position.set(0, S.y0 - 0.04, S.z - 0.2);
    { const B = new Bat(); plate(B, -2.6, 2.6, -0.3, 4, S.z - 0.06, S.z, [h], ORG, m); plate(B, S.x0 - 0.13, S.x1 + 0.13, S.y0 - 0.13, S.y1 + 0.13, S.z - 0.02, S.z + 0.08, [h], VIO, m, 0.06, 0.05); done(B, R, true, true); }
    { const B = new Bat(); blk(B, -2.6, 2.6, 3.02, 3.16, S.z, S.z + 0.1, MUST, 0.014, m); blk(B, -2.6, 2.6, 3.16, 4, S.z, S.z + 0.3, VIO, 0.02, m); blk(B, -2.6, 2.6, 0.5, 1.12, S.z, S.z + 0.05, ["#b83a3a", "#e8603a"], 0.01, m); for (const x of [-0.47, 0.47]) { blk(B, x - 0.4, x + 0.4, 0.3, 1.24, S.z + 0.1, S.z + 0.28, TEAL, 0.05, m); blk(B, x - 0.4, x + 0.4, 1.06, 1.18, S.z + 0.08, S.z + 0.3, CREAM, 0.02, m); } blk(B, -2.6, 2.6, 0.5, 0.62, -0.5, 0.36, PLUM, 0.01, m); done(B, R); }
    // the dash: a broad calm front, a row of square lamps on its edge
    this.dash = grp(R); { const B = new Bat(); blk(B, -2, 2, -0.6, DASH.y - 0.06, DASH.z0 + 0.04, DASH.z1 - 0.04, ["#4a2590", "#7044cc"], 0.02, m); blk(B, -2, 2, DASH.y - 0.09, DASH.y, DASH.z0, DASH.z1, MUST, 0.03, m); blk(B, -2, 2, 0.12, 0.2, DASH.z1 - 0.06, DASH.z1, MUST, 0.014, m); for (let i = -1; i <= 1; i++) blk(B, i * 1.0 - 0.45, i * 1.0 + 0.45, -0.6, 0.08, DASH.z1 - 0.05, DASH.z1 - 0.01, ["#34186e", "#4e2a96"], 0.03, m); done(B, this.dash); }
    ["#ff5a4a", "#ffe06a", "#4fe0c0", "#ffe06a", "#ff5a4a"].forEach((c, i) => { const q = lit(); this.lamps.push(q); const B = new Bat(), x = -0.72 + i * 0.36; blk(B, x - 0.1, x + 0.1, DASH.y, DASH.y + 0.045, DASH.z1 - 0.2, DASH.z1 - 0.08, c, 0.012, q); done(B, this.dash, false); });
  }
  update(f: number) { this.roll.update(f); this.lamps.forEach((q, i) => { const v = 0.75 + 0.35 * Math.sin(f * 0.16 + i * 1.3); q.color.setScalar(v); }); }
}
class Arrow {
  root = new THREE.Group(); private roll: Roll;
  constructor() {
    const R = grp(this.root, ARROW), m = mt(), k = (AW.sy1 - AW.sy0 + 0.06) / 1.6, h1: Hole = [-0.98, 0.98, AW.sy0, AW.sy1], h2: Hole = [-AW.px, AW.px, AW.py0, AW.py1];
    this.roll = new Roll(R, 2.2, k); this.roll.g.position.set(0, AW.sy0 - 0.03, -0.2);
    { const B = new Bat(); plate(B, -2.6, 2.6, -1, 4.4, -0.1, 0, [h1, h2], ["#5a30b0", "#9a6cf0"], m, 0.02, 0.05); done(B, R, true, true); const Q = new Bat(); plate(Q, h1[0] - 0.1, h1[1] + 0.1, h1[2] - 0.1, h1[3] + 0.1, -0.02, 0.07, [h1], MUST, m, 0.05, 0.05); plate(Q, h2[0] - 0.13, h2[1] + 0.13, h2[2] - 0.2, h2[3] + 0.13, -0.02, 0.14, [h2], MUST, m, 0.05, 0.05); plate(Q, h2[0] - 0.06, h2[1] + 0.06, h2[2] - 0.06, h2[3] + 0.06, 0.1, 0.17, [h2], CREAM, m, 0.04, 0.05); done(Q, R, true, true); }
    // behind the portrait: a calm warm sky; under it the dash
    { const B = new Bat(); blk(B, -1, 1, 0.6, 2.4, -0.8, -0.7, ["#ff8a4a", "#ffd890"], 0.01, lit()); blk(B, -2.6, 2.6, -1, 0.56, -0.02, 0.16, ["#d8452e", "#ff7a3e"], 0.02, m); blk(B, -2.6, 2.6, 0.52, 0.63, -0.02, 0.24, CREAM, 0.02, m); blk(B, -2.6, 2.6, -0.1, 0.0, 0.1, 0.2, MUST, 0.014, m); for (const sd of [-1, 1]) for (const y of [1.0, 1.5, 2.0]) blk(B, sd * 0.92 - 0.14, sd * 0.92 + 0.14, y - 0.14, y + 0.14, -0.02, 0.05, ["#4a2590", "#6a3cc0"], 0.03, m); done(B, R); }
  }
  update(f: number) { this.roll.update(f); }
}
class Desk {
  root = new THREE.Group(); private roll: Roll; private lv: THREE.Group; private bub: THREE.Group; private lampM: THREE.MeshLambertMaterial; private glow: Glows;
  constructor() {
    const R = grp(this.root, DESK), m = mt(), h: Hole = [0.42, 1.5, 1.62, 2.4];
    this.roll = new Roll(R, 1.3, 0.54, 0.8, false); this.roll.g.position.set(0.96, 1.58, -0.75);
    { const B = new Bat(); plate(B, -2.8, 2.8, -0.4, 4, -0.66, -0.6, [h], ["#3a44a8", "#5a6ad0"], m); plate(B, h[0] - 0.1, h[1] + 0.1, h[2] - 0.1, h[3] + 0.1, -0.62, -0.54, [h], ["#c8842e", "#ffc860"], m, 0.05); done(B, R, true, true); }
    // the shelves: square boxes of old quiet files
    { const B = new Bat(), C: Rmp[] = [["#2a8a9a", "#4fc0c0"], ["#c85a5a", "#f08a6a"], ["#6a4ac0", "#9a7ae8"], ["#d8a04a", "#ffd88a"]]; for (const y of [1.36, 1.98, 2.6]) { blk(B, -1.7, 0.18, y - 0.07, y, -0.62, -0.3, ["#8a4a6a", "#c87a80"], 0.014, m); for (let i = 0; i < 5; i++) blk(B, -1.6 + i * 0.35, -1.29 + i * 0.35, y, y + 0.36 + 0.05 * ((i * 7 + y * 10) % 3), -0.58, -0.36, C[(i * 3 + Math.round(y * 3)) % 4], 0.02, m); } blk(B, -2.8, 2.8, 0.2, 1.0, -0.6, -0.55, ["#2a2c80", "#3e48a8"], 0.01, m); blk(B, -2.8, 2.8, 2.98, 3.12, -0.6, -0.5, ["#c8842e", "#ffc860"], 0.014, m); done(B, R); }
    { const B = new Bat(); blk(B, -2.2, 2.2, -0.8, TABLE.y - 0.06, TABLE.z0 + 0.04, TABLE.z1 - 0.05, ["#1f5a8a", "#2f86a8"], 0.02, m); blk(B, -2.2, 2.2, TABLE.y - 0.09, TABLE.y, TABLE.z0, TABLE.z1, ["#d8843a", "#ffc878"], 0.03, m); for (let i = -1; i <= 1; i++) { blk(B, i * 1.0 - 0.45, i * 1.0 + 0.45, -0.7, 0.2, TABLE.z1 - 0.06, TABLE.z1 - 0.02, ["#184a7a", "#256e98"], 0.03, m); } blk(B, -2.2, 2.2, 0.24, 0.31, TABLE.z1 - 0.06, TABLE.z1 - 0.01, ["#d8843a", "#ffc878"], 0.014, m); done(B, R); }
    // the square desk lamp at the left
    this.lampM = freshMat(0.7); { const B = new Bat(); blk(B, -0.9, -0.62, TABLE.y, TABLE.y + 0.05, 0.42, 0.66, PLUM, 0.014, m); blk(B, -0.8, -0.72, TABLE.y + 0.03, TABLE.y + 0.3, 0.5, 0.58, PLUM, 0.014, m); done(B, R); const Q = new Bat(); blk(Q, -0.98, -0.54, TABLE.y + 0.28, TABLE.y + 0.5, 0.42, 0.66, ["#ffb84a", "#ffe8a0"], 0.04, this.lampM); done(Q, R, false); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(-0.76, TABLE.y + 0.36, 0.7), s: 1.9 }], 0.05, true);
    // THE SPIRIT LEVEL, flat on the desk: a broad low frame, mint water, a square bubble between two marks
    this.lv = grp(R, [-0.2, TABLE.y, 0.84]); { const B = new Bat(), q = lit(); blk(B, -0.42, 0.42, 0, 0.2, -0.09, 0.09, ["#f0982a", "#ffd86a"], 0.03, m); blk(B, -0.3, 0.3, 0.045, 0.165, 0.05, 0.1, ["#4fd8b0", "#c0ffe0"], 0.012, q); for (const x of [-0.115, 0.115]) blk(B, x - 0.008, x + 0.008, 0.045, 0.165, 0.09, 0.106, INKC, 0.002, m); done(B, this.lv); this.bub = grp(this.lv); const K = new Bat(); blk(K, -0.075, 0.075, 0.065, 0.145, 0.09, 0.112, ["#f4fff8", "#ffffff"], 0.02, freshMat(0.5)); done(K, this.bub, false); }
  }
  update(f: number) { this.roll.update(f); const l = levelAt(f); this.lv.position.y = TABLE.y + l.jolt; this.lv.rotation.z = l.jolt * 0.6; this.bub.position.x = 0.2 * l.b; this.glow.col(0, new THREE.Color("#ffb04a"), 0.34 + 0.03 * Math.sin(f * 0.2)); this.glow.commit(true); }
}
class Stage {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, STAGE), m = mt(), B = new Bat();
    // broad flat folds of cloth, square swags
    for (let i = -4; i <= 4; i++) blk(B, i * 0.62 - 0.31, i * 0.62 + 0.31, 0, 4.4, -1.3, -1.12 + (i % 2 ? 0 : 0.07), i % 2 ? ["#e85a30", "#ff8a44"] : ["#ff7238", "#ffa858"], 0.03, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.98 - 0.47, i * 0.98 + 0.47, 3.0, 3.6, -1.0, -0.86, i % 2 ? VIO : ["#5a30b0", "#a07af0"], 0.05, m); blk(B, -2.6, 2.6, 2.92, 3.03, -1.0, -0.82, MUST, 0.014, m); blk(B, -2.6, 2.6, 3.5, 4.4, -1.0, -0.8, VIO, 0.02, m);
    blk(B, -2.6, 2.6, -0.3, 0.34, -1.1, 0.5, PLUM, 0.01, m);
    // the podium: three broad flat steps; the trophy has its own plinth
    blk(B, -0.66, 0.62, 0, POD.y, -0.4, 0.4, ["#4a2590", "#8a5ce8"], 0.02, m); blk(B, -0.7, 0.64, POD.y - 0.1, POD.y, -0.42, 0.43, MUST, 0.02, m); blk(B, 0.62, 1.16, 0, POD.y + 0.1, -0.36, 0.38, TEAL, 0.02, m); blk(B, 0.59, 1.19, POD.y, POD.y + 0.1, -0.38, 0.41, CREAM, 0.02, m); blk(B, -1.16, -0.56, 0, 0.6, 0.1, 0.6, CORAL, 0.02, m); blk(B, -1.19, -0.53, 0.5, 0.6, -0.32, 0.63, CREAM, 0.02, m);
    blk(B, -2.6, 2.6, -1.2, 0.3, 0.62, 0.9, ["#7a2060", "#b8346a"], 0.02, m); blk(B, -2.6, 2.6, 0.24, 0.36, 0.6, 0.94, MUST, 0.02, m); blk(B, -2.6, 2.6, -0.36, -0.28, 0.86, 0.93, MUST, 0.014, m); done(B, R);
    const q = lightQuad(R, patchTex(), "#ffc060"); q.scale.set(3.4, 3.4, 1); q.position.set(0, 1.7, -1.04); (q.material as THREE.MeshBasicMaterial).opacity = 0.26;
  }
  update(_f: number) { /* still */ }
}
class Land {
  root = new THREE.Group(); private far: THREE.Texture; private near: THREE.Texture[]; private pier: THREE.Group;
  constructor() {
    const R = grp(this.root, LAND), m = mt(); pic(R, landSky(), 12, 10, -6, -3.2, -7, { gain: 1.28 });
    const T = (t: THREE.Texture, w: number, h: number, x: number, y: number, z: number, rep: number, o: number) => { const q = t.clone(); q.needsUpdate = true; q.repeat.set(rep, 1); pic(R, q, w, h, x, y, z, { clear: true, order: o }); return q; };
    this.far = T(landFar(), 11, 3.4, -5.5, -0.35, -5, 1.3, 1); this.near = [T(landNear(true), 9, 3.2, -4.5, -1.0, -3, 1.05, 2)];
    // the viaduct: one broad calm parapet, wide flat arches under it
    { const B = new Bat(); blk(B, -4, 4, RAIL - 0.09, RAIL, -0.5, 0.42, MUST, 0.014, m); blk(B, -4, 4, 0.0, RAIL - 0.08, -0.46, 0.36, ["#e07a6a", "#ffb48a"], 0.012, m); blk(B, -4, 4, -0.08, 0.02, -0.5, 0.42, CREAM, 0.014, m); done(B, R); this.pier = grp(R); const Q = new Bat(); for (let i = -3; i <= 3; i++) { const x = i * 1.9; blk(Q, x - 0.3, x + 0.3, -2.4, -0.1, -0.4, 0.3, ["#a85a7a", "#f0a080"], 0.014, m); } done(Q, this.pier); }
  }
  update(f: number) { const g = f - 467; this.far.offset.x = 0.2 - 0.0016 * g; this.near.forEach((t) => (t.offset.x = 0.1 + -0.011 * g)); this.pier.position.x = -(((g * 0.13) % 1.9)); this.pier.position.x += 0; }
}
class Beach {
  root = new THREE.Group(); private wave: THREE.Group;
  constructor() {
    const R = grp(this.root, BEACH), m = mt(); pic(R, seaTex(), 10, 8, -5, -0.9, -3.4, { gain: 1.25 });
    { const B = new Bat(); const S = new THREE.Shape(); S.moveTo(-4, -2.4); S.lineTo(4, -2.4); for (let i = 0; i <= 80; i++) { const x = 4 - i * 0.1; S.lineTo(x, 0.0 + 0.03 * Math.sin(x * 1.7 + 0.6)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: 1.6, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, -0.75), "#e8944a", "#ffdc90"), m); done(B, R); }
    { const B = new Bat(); for (const [x, y, w] of [[-0.7, -0.62, 0.9], [0.62, -0.8, 0.8], [-0.1, -1.02, 1.1], [0.9, -0.5, 0.4]]) blk(B, x - w / 2, x + w / 2, y, y + 0.05, 0.8, 0.86, ["#f0a050", "#ffc878"], 0.02, m); B.build(R, false); }
    this.wave = grp(R); { const B = new Bat(); const S = new THREE.Shape(); S.moveTo(-4, -0.4); S.lineTo(4, -0.4); for (let i = 0; i <= 80; i++) { const x = 4 - i * 0.1; S.lineTo(x, 0.1 + 0.022 * Math.sin(x * 2.3)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: 0.05, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, -0.86), "#d8fff4", "#ffffff"), lit()); done(B, this.wave, false); }
    // the towel: one flat striped cloth; his case beside it
    { const B = new Bat(), C: Rmp[] = [["#0f9a9e", "#2fd0c4"], ["#ffe8bc", "#fff8e0"]]; for (let i = 0; i < 7; i++) blk(B, -1.0 + i * 0.2, -0.8 + i * 0.2, 0.02, 0.12, -0.42, 0.5, C[i % 2], 0.008, m); done(B, R); }
    { const B = new Bat(), x = 0.6, z = 0.32; blk(B, x - 0.23, x + 0.23, 0.0, 0.44, z - 0.1, z + 0.1, CORAL, 0.03, m); blk(B, x - 0.236, x + 0.236, 0.17, 0.26, z - 0.106, z + 0.106, CREAM, 0.012, m); blk(B, x - 0.09, x + 0.09, 0.44, 0.485, z - 0.02, z + 0.02, PLUM, 0.012, m); done(B, R); }
  }
  update(f: number) { this.wave.position.set(0.16 * Math.sin((f - 512) * 0.13), 0.02 * Math.sin((f - 512) * 0.26), 0); }
}
export class Sets {
  root = new THREE.Group(); private on = { comp: new Comp(), side: new Side(), plat: new Plat(), cab: new Cab(), arrow: new Arrow(), desk: new Desk(), stage: new Stage(), land: new Land(), beach: new Beach() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); void clamp01; }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
