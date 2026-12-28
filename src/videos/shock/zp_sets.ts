// OWNER: lead (sets). The places of "You shocked the door"; only the place of the shot is drawn. WALL (three times: the first door, the same from its other side, the next door), LONG the endless hall along the carpet, HALL from the side, TUFT in the pile, VOLT, AIR, WIN, GLASS, LEAP, TOWN.
import * as THREE from "three";
import { shotAt, smooth, STEP, PL, Place, BENCH, DESK, SILL, PANE, TUFT_Y, BANK, V3, BEAT, hash2, ring } from "./story";
import { Bat } from "./zp_bat";
import { freshMat } from "./zp_mat";
import { blk, Rmp } from "./zp_blk";
import { ramp } from "./zp_skit";
import { outline } from "./zp_line";
import { pic, coldTex, airTex, carpetTex, runnerTex, stormSky, rowTex, patchTex, lightQuad } from "./zp_paint";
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
const PLUM: Rmp = ["#48205e", "#74367e"], DPLUM: Rmp = ["#331548", "#54286a"], SAFF: Rmp = ["#e88a24", "#ffc84e"], GOLD: Rmp = ["#f2a444", "#ffd884"], TEAL: Rmp = ["#0c6474", "#1ea09c"], CORAL: Rmp = ["#c8403c", "#f87a56"], CREAM: Rmp = ["#f4cc90", "#fff2cc"], NAVY: Rmp = ["#1f2f7a", "#3a55b8"], COLD: Rmp = ["#2f62b8", "#6a9ee8"], SNOW: Rmp = ["#8ab0f0", "#e8f2ff"];
/** the carpet laid flat: along x (or along z with turn), len metres, its near border towards the lens */
const carpet = (p: THREE.Object3D, len: number, x: number, z: number, wide = 1.3, turn = 0) => { const t = carpetTex().clone(); t.needsUpdate = true; t.repeat.set(len / 4, 1); const m = pic(p, t, len, wide, -len / 2, -wide / 2, 0, { gain: 1.08 }); m.rotation.set(-Math.PI / 2, 0, turn); m.position.set(x, 0.006, z); return t; };
/** the next big rug towards the lens: no plain floor in the lowest part of the picture */
const rug2 = (p: THREE.Object3D, len: number, x: number, z = 1.72) => { const g = grp(p, [0, 0.012, 0]); return carpet(g, len, x + 1.3, z, 1.3); };
/** the calm lane between the two rugs: the ground of the words */
const lane = (p: THREE.Object3D, c: Rmp) => { const B = new Bat(), m = mt(); blk(B, -7, 7, -0.03, 0.011, 0.37, 1.08, CREAM, 0.003, m); blk(B, -7, 7, -0.03, 0.017, 0.405, 1.045, c, 0.003, m); done(B, p, false); };
/** a long field of evening sun on a floor or a wall */
const sun = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, floor: boolean, rot: number, k = 0.4, col = "#ff9a3a") => { const q = lightQuad(p, patchTex(), col); q.scale.set(w, h, 1); q.position.set(x, y, z); if (floor) q.rotation.set(-Math.PI / 2, 0, rot); else q.rotation.z = rot; (q.material as THREE.MeshBasicMaterial).opacity = k; return q; };
/** a broad window in a frame, the cold town behind it (x0 .. x1, y0 .. y1 at z); off = which part of the town */
const pane = (p: THREE.Object3D, h: Hole, z: number, off: number, gain = 1.12) => { const w = h[1] - h[0] + 0.5, t = coldTex().clone(); t.needsUpdate = true; t.repeat.set(w / 5.2, 1); t.offset.x = off; pic(p, t, w, 2.6, h[0] - 0.25, h[2] - 0.62, z, { gain }); };

type Theme = { wall: Rmp; low: Rmp; band: Rmp; post: Rmp; bench: Rmp; top: Rmp; inlay: Rmp };
class Wall {
  root = new THREE.Group(); private bench: THREE.Group; private floor: THREE.Group;
  constructor(place: Place, dx: number, T: Theme, private bon: number[]) {
    const R = grp(this.root, PL[place]), m = mt(), sd = dx > 0 ? -1 : 1, W: Hole = sd < 0 ? [-2.0, -0.86, 1.04, 1.86] : [0.86, 2.0, 1.04, 1.86], z = -0.5;
    pane(R, W, z - 0.3, place === "end" ? 0.05 : 0.45);
    { const B = new Bat(); plate(B, -3.2, 3.2, -0.1, 3.4, z - 0.12, z, [W], T.wall, m); done(B, R, true, true); const Q = new Bat(); plate(Q, W[0] - 0.1, W[1] + 0.1, W[2] - 0.1, W[3] + 0.1, z - 0.02, z + 0.06, [W], CREAM, m, 0.04, 0.03); const cx = (W[0] + W[1]) / 2; blk(Q, cx - 0.03, cx + 0.03, W[2], W[3], z - 0.04, z + 0.03, CREAM, 0.01, m); done(Q, R, true, true); }
    { const B = new Bat(), a = dx - 0.5, b = dx + 0.5;
      for (const [x0, x1] of [[-3.2, a - 0.14], [b + 0.14, 3.2]]) { blk(B, x0, x1, 0, 0.8, z, z + 0.035, T.low, 0.01, m); blk(B, x0, x1, 0.8, 0.87, z, z + 0.055, CREAM, 0.012, m); blk(B, x0, x1, 0, 0.1, z, z + 0.05, DPLUM, 0.01, m); }
      blk(B, a - 0.14, a - 0.015, 0, 1.97, z, z + 0.09, T.post, 0.014, m); blk(B, b + 0.015, b + 0.14, 0, 1.97, z, z + 0.09, T.post, 0.014, m); blk(B, a - 0.02, b + 0.02, 0, 1.97, z, z + 0.03, DPLUM, 0.01, m);
      // the broad calm band over the door (the ground of the hook text)
      blk(B, -3.2, 3.2, 1.945, 2.62, z, z + 0.1, T.band, 0.012, m); blk(B, -3.2, 3.2, 2.62, 2.69, z, z + 0.16, SAFF, 0.014, m); blk(B, -3.2, 3.2, 2.69, 3.5, z, z + 0.13, CORAL, 0.02, m); done(B, R); }
    sun(R, dx - sd * -0.75 + (sd < 0 ? 0.02 : -0.02), 1.42, z + 0.012, 0.95, 0.95, false, 0.12 * sd, 0.34); sun(R, dx, 2.36, z + 0.112, 1.7, 0.4, false, 0.0, 0.12);
    this.floor = grp(R); { const B = new Bat(); blk(B, -3.4, 3.4, -0.2, 0, -0.6, 3, ["#a85a34", "#e09a50"], 0.01, m); blk(B, -3.4, 3.4, -0.02, 0.004, 0.86, 0.93, SAFF, 0.004, m); blk(B, -3.4, 3.4, -0.02, 0.006, 0.93, 1.6, PLUM, 0.004, m); blk(B, -3.4, 3.4, -0.02, 0.004, 1.6, 1.68, SAFF, 0.004, m); done(B, this.floor, false); }
    carpet(this.floor, 6.8, 0, 0.17); rug2(this.floor, 6.8, 0); lane(this.floor, place === "end" ? TEAL : PLUM); sun(this.floor, -0.6 * -sd, 0.012, 0.1, 1.5, 0.9, true, 0.35, 0.3);
    // the low chest in front: the calm ground of the words; the cat has her own step before it
    this.bench = grp(R); { const B = new Bat(), y = BENCH.y; blk(B, -2.4, 2.4, -0.4, y - 0.05, BENCH.z0 + 0.03, BENCH.z1 - 0.02, T.bench, 0.02, m); blk(B, -2.4, 2.4, y - 0.075, y, BENCH.z0, BENCH.z1, T.top, 0.02, m); blk(B, -2.4, 2.4, 0.26, 0.31, BENCH.z1 - 0.03, BENCH.z1 + 0.01, T.top, 0.012, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.8 - 0.36, i * 0.8 + 0.36, -0.2, 0.24, BENCH.z1 - 0.04, BENCH.z1 + 0.005, T.inlay, 0.02, m); blk(B, -2.4, 2.4, -0.6, STEP.y - 0.03, BENCH.z1 + 0.02, STEP.z + 0.16, PLUM, 0.02, m); blk(B, -2.4, 2.4, STEP.y - 0.04, STEP.y, BENCH.z1 + 0.02, STEP.z + 0.18, T.top, 0.014, m); done(B, this.bench); }
    void hash2;
  }
  update(f: number) { const b = this.bon.includes(shotAt(f).id); this.bench.visible = b; this.floor.visible = !b; }
}
/** THE LONG HALL: straight down the carpet, windows on the left and right, the low sun in long bright fields across it */
class Long {
  root = new THREE.Group(); private run: THREE.Group; private dark: THREE.Group; private glow: THREE.Mesh[] = [];
  constructor() {
    const R = grp(this.root, PL.long), m = mt(), P = 1.6; this.run = grp(R);
    { const t = runnerTex().clone(); t.needsUpdate = true; t.repeat.set(24 / 3.2, 1); const q = pic(this.run, t, 24, 2.7, -12, -1.35, 0, { gain: 1.05 }); q.rotation.set(-Math.PI / 2, 0, Math.PI / 2); q.position.set(0, 0.006, -6); }
    { const B = new Bat(); for (let i = -10; i < 3; i++) { const z = i * P; for (const sd of [-1, 1]) { const a = (x: number) => sd * x; blk(B, Math.min(a(1.62), a(1.9)), Math.max(a(1.62), a(1.9)), 0, 3.0, z - 0.3, z + 0.3, i % 2 ? SAFF : GOLD, 0.02, m); blk(B, Math.min(a(1.66), a(1.9)), Math.max(a(1.66), a(1.9)), 0, 0.8, z - 0.8, z + 0.8, PLUM, 0.01, m); blk(B, Math.min(a(1.6), a(1.9)), Math.max(a(1.6), a(1.9)), 0.8, 0.9, z - 0.8, z + 0.8, CREAM, 0.01, m); } blk(B, -1.9, 1.9, 2.92, 3.14, z - 0.3, z + 0.3, i % 2 ? CORAL : TEAL, 0.02, m); } done(B, this.run); }
    { const B = new Bat(); blk(B, -1.9, 1.9, -0.2, 0, -18, 5, ["#a85a34", "#e09a50"], 0.01, m); blk(B, -2, 2, 3.1, 3.4, -18, 5, PLUM, 0.01, m); done(B, R, false); const Q = new Bat(), q = lit(); for (const sd of [-1, 1]) blk(Q, sd * 1.96 - 0.04, sd * 1.96 + 0.04, 0.8, 3.1, -18, 5, ["#ffb890", "#6aa0f0"], 0.005, q); done(Q, R, false); }
    // the far end: a calm bright square of evening
    { const B = new Bat(); blk(B, -2, 2, 0, 3.2, -15.4, -15.2, ["#ff9a4a", "#ffe08a"], 0.01, lit()); done(B, R, false); }
    for (let i = -8; i < 3; i++) this.glow.push(sun(this.run, 0.25, 0.012, (i + 0.5) * P, 2.7, 0.75, true, 0.3, 0.22));
    // what the door saw: broad flat violet boards close in from the sides
    this.dark = grp(R); { const B = new Bat(); for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 0.62 + i * 0.2, z = -0.9 - i * 0.7; const a = sd * x, b = sd * (x + 1.6); blk(B, Math.min(a, b), Math.max(a, b), -0.5, 3.6, z - 0.05, z, i % 2 ? ["#3a1470", "#6a2ab4"] : ["#5a1f9a", "#8a40d0"], 0.02, m); } done(B, this.dark, false); }
    const q = sun(this.dark, 0, 1.3, -0.8, 1.9, 2.3, false, 0, 0.55, "#ff9a2a"); void q;
  }
  update(f: number) { const mon = shotAt(f).id === 3; this.dark.visible = mon; const v = mon ? 0.02 : 0.034; this.run.position.z = -(((f * v) % 3.2)); for (const q of this.glow) q.visible = !mon; }
}
class Hall {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.hall), m = mt(), z = -1.05, H: Hole[] = []; for (let i = -3; i <= 3; i++) H.push([i * 1.75 - 0.56, i * 1.75 + 0.56, 0.98, 2.24]);
    H.forEach((h, i) => pane(R, h, z - 0.35, 0.13 * i));
    { const B = new Bat(); plate(B, -7, 7, -0.1, 4, z - 0.12, z, H, ["#e8922e", "#ffc65a"], m); done(B, R, true, true); const Q = new Bat(); for (const h of H) { plate(Q, h[0] - 0.1, h[1] + 0.1, h[2] - 0.1, h[3] + 0.1, z - 0.02, z + 0.06, [h], CREAM, m, 0.04, 0.03); const cx = (h[0] + h[1]) / 2; blk(Q, cx - 0.03, cx + 0.03, h[2], h[3], z - 0.03, z + 0.03, CREAM, 0.01, m); blk(Q, h[0] - 0.13, h[1] + 0.13, h[2] - 0.13, h[2] - 0.06, z, z + 0.14, SAFF, 0.012, m); } done(Q, R, true, true); }
    { const B = new Bat(); blk(B, -7, 7, 0, 0.74, z, z + 0.04, PLUM, 0.01, m); blk(B, -7, 7, 0.74, 0.81, z, z + 0.06, CREAM, 0.01, m); blk(B, -7, 7, 0, 0.1, z, z + 0.06, DPLUM, 0.01, m); for (let i = -6; i <= 6; i++) blk(B, i * 0.875 - 0.36, i * 0.875 + 0.36, 0.2, 0.64, z + 0.02, z + 0.06, i % 2 ? CORAL : TEAL, 0.02, m); blk(B, -7, 7, 2.5, 2.58, z, z + 0.12, CREAM, 0.012, m); blk(B, -7, 7, 2.58, 3.0, z, z + 0.09, PLUM, 0.012, m); blk(B, -7, 7, 3.0, 4, z, z + 0.2, CORAL, 0.02, m); done(B, R); }
    { const B = new Bat(); blk(B, -7, 7, -0.2, 0, -1.2, 3, ["#a85a34", "#e09a50"], 0.01, m); blk(B, -7, 7, -0.02, 0.005, 0.86, 0.93, SAFF, 0.004, m); blk(B, -7, 7, -0.02, 0.006, 0.93, 1.5, PLUM, 0.004, m); blk(B, -7, 7, -0.02, 0.006, 1.5, 1.6, SAFF, 0.004, m); done(B, R, false); }
    carpet(R, 14, 0, 0.17); rug2(R, 14, 0); lane(R, TEAL); H.forEach((h) => sun(R, h[0] + 0.95, 0.012, -0.05, 1.2, 0.8, true, 0.5, 0.42));
  }
  update(_f: number) { /* still: he walks */ }
}
/** IN THE PILE: a field of big flat square tufts, the hall far behind */
class Tuft {
  root = new THREE.Group(); private low: THREE.Group; private back: THREE.Group;
  constructor() {
    const R = grp(this.root, PL.tuft), m = mt(), C: Rmp[] = [["#0c6474", "#23aca4"], ["#c43a3a", "#ff8460"], ["#e8a860", "#fff0c0"], ["#5a2a78", "#8a48a4"]]; this.back = grp(R);
    { const B = new Bat(), S = 0.36, pat = (i: number, k: number) => { const a = ((i % 6) + 6) % 6; return k === 0 ? 0 : (a + k) % 6 < 2 ? 1 : (a + k * 2) % 6 < 3 ? 3 : (a + k) % 6 === 4 ? 2 : 0; }; this.low = grp(R); for (let k = -5; k <= 0; k++) for (let i = -8; i <= 8; i++) { const h = TUFT_Y - 0.05 + 0.055 * hash2(i, k + 9) + 0.02 * -k; blk(B, i * S - S / 2 + 0.012, i * S + S / 2 - 0.012, -0.5, h, 0.24 + k * S - S / 2 + 0.012, 0.24 + k * S + S / 2 - 0.012, C[pat(i, k)], 0.045, m); } done(B, this.low); }
    { const B = new Bat(); blk(B, -4, 4, -1, TUFT_Y - 0.1, 0.44, 0.72, ["#0a5868", "#14868c"], 0.05, m); blk(B, -4, 4, -1, 0.1, 0.7, 0.86, ["#b8342f", "#e8604a"], 0.04, m); blk(B, -4, 4, 0.1, 0.17, 0.7, 0.84, CREAM, 0.02, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.56 - 0.24, i * 0.56 + 0.24, -1, 0.02, 0.8, 0.9, i % 2 ? ["#5a2a78", "#8a48a4"] : ["#d88a34", "#ffcc70"], 0.05, m); done(B, this.low); }
    { const B = new Bat(), z = -3.4; blk(B, -5, 5, 0, 1.2, z, z + 0.1, PLUM, 0.01, m); blk(B, -5, 5, 1.2, 1.32, z, z + 0.16, CREAM, 0.01, m); blk(B, -5, 5, 1.3, 5, z - 0.1, z, ["#f09a38", "#ffd46a"], 0.01, m); for (const x of [-1.7, 0.75]) { blk(B, x - 0.95, x + 0.95, 1.7, 3.6, z, z + 0.08, CREAM, 0.03, m); blk(B, x - 0.8, x + 0.8, 1.85, 3.45, z + 0.04, z + 0.12, ["#ffb890", "#5a90e8"], 0.01, lit()); blk(B, x - 0.05, x + 0.05, 1.85, 3.45, z + 0.06, z + 0.15, CREAM, 0.01, m); } done(B, this.back, false); }
    sun(this.back, -0.3, 2.3, -3.2, 5, 3.6, false, 0.3, 0.2);
  }
  update(f: number) { const id = shotAt(f).id, g = f - 229; this.low.visible = true; this.low.position.y = id === 7 ? -0.4 : 0; this.back.position.set(id === 7 ? 0.9 - 0.022 * g : 0, id === 7 ? -0.75 + 0.1 * Math.abs(Math.sin((g / 10.9) * Math.PI)) : 0, 0); }
}
class Volt {
  root = new THREE.Group(); private m1 = lit();
  constructor() {
    const R = grp(this.root, PL.volt), m = mt();
    // broad square steps, one inside the other, like a great stage opening
    { const B = new Bat(), C: Rmp[] = [["#3a1a78", "#5a2ca8"], ["#6a2a9a", "#9a48c0"], ["#b83a80", "#e86a8a"], ["#e86a3a", "#ff9a50"]]; C.forEach((c, i) => { const w = 1.35 - i * 0.26, y = 3.3 - i * 0.3; blk(B, -3 - 0, -w, -0.4, 4.4, -0.75 - i * 0.18, -0.65 - i * 0.18, c, 0.02, m); blk(B, w, 3, -0.4, 4.4, -0.75 - i * 0.18, -0.65 - i * 0.18, c, 0.02, m); blk(B, -3, 3, y, 4.6, -0.76 - i * 0.18, -0.66 - i * 0.18, c, 0.02, m); }); blk(B, -3, 3, -0.4, 4.4, -1.5, -1.4, ["#ff9a3a", "#ffd86a"], 0.01, this.m1); done(B, R); }
    { const B = new Bat(), y = DESK.y; blk(B, -2.4, 2.4, -0.8, y - 0.06, DESK.z0 + 0.02, DESK.z1 - 0.03, ["#0d6070", "#1a9094"], 0.02, m); blk(B, -2.4, 2.4, y - 0.08, y, -0.1, DESK.z1, SAFF, 0.025, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.8 - 0.36, i * 0.8 + 0.36, -0.6, 0.5, DESK.z1 - 0.06, DESK.z1 - 0.01, i % 2 ? ["#8a2a5c", "#c04c72"] : ["#0a4552", "#0f626e"], 0.03, m); done(B, R); }
    sun(R, 0, 1.6, -1.38, 2.6, 2.8, false, 0, 0.3, "#ffb040");
  }
  update(f: number) { void f; this.m1.color.setScalar(1.02); }
}
class Air {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.air), m = mt(); pic(R, airTex(), 10, 8, -5, -1.35, -5.2, { gain: 1.15 });
    { const B = new Bat(), q = lit(); for (const [x, z, w, h, c] of [[-1.55, -2.6, 0.9, 0.95, ["#3a4aa0", "#5f78d0"]], [-0.75, -3.4, 0.8, 0.7, ["#6a4aa8", "#9474d0"]], [1.7, -3.2, 1.0, 1.0, ["#2a5a98", "#4a8cc8"]], [0.35, -4.2, 0.9, 0.6, ["#4a3a90", "#7060c0"]]] as [number, number, number, number, Rmp][]) { blk(B, x - w / 2, x + w / 2, 0.3, 0.62 + h, z - 0.3, z, c, 0.02, m); blk(B, x - w / 2 - 0.09, x + w / 2 + 0.09, 0.6 + h, 0.78 + h, z - 0.4, z + 0.1, SNOW, 0.05, m); for (const s of [-1, 1]) blk(B, x + s * w * 0.24 - 0.09, x + s * w * 0.24 + 0.09, 0.62 + h * 0.4, 0.62 + h * 0.4 + 0.2, z - 0.05, z + 0.03, ["#ffb030", "#ffe07a"], 0.01, q); }
      for (const [y, z0, z1, c] of [[0.72, -4.6, -2.0, ["#7aa4ec", "#c4dcff"]], [0.62, -2.0, -0.5, ["#6a98e8", "#b4d0ff"]], [0.6, -0.5, 0.36, ["#86aef0", "#dcecff"]]] as [number, number, number, Rmp][]) { const S = new THREE.Shape(); S.moveTo(-4, -1); S.lineTo(4, -1); for (let i = 0; i <= 80; i++) { const x = 4 - i * 0.1; S.lineTo(x, y + 0.02 * Math.sin(x * 2.1 + z0)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z0), c[0], c[1]), m); } done(B, R); }
    // the wall of the garden in front: the calm ground of the words
    { const B = new Bat(); blk(B, -3, 3, -1, 0.5, 0.36, 0.66, ["#28409a", "#3f62c4"], 0.02, m); blk(B, -3, 3, 0.46, 0.6, 0.32, 0.7, SNOW, 0.05, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.8 - 0.36, i * 0.8 + 0.36, -0.7, 0.27, 0.62, 0.68, i % 2 ? ["#4a3a9a", "#7058c4"] : ["#1f3280", "#3450a8"], 0.03, m); done(B, R); }
  }
  update(_f: number) { /* still */ }
}
class Win {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.win), m = mt(), h: Hole = [SILL.x0, SILL.x1, SILL.y, SILL.top], z = SILL.z; pane(R, h, z - 0.75, 0.3, 1.18);
    { const B = new Bat(); plate(B, -3, 3, -0.2, 3.4, z - 0.12, z, [h], ["#8a3a74", "#c8608a"], m); done(B, R, true, true); const Q = new Bat(); plate(Q, h[0] - 0.12, h[1] + 0.12, h[2] - 0.05, h[3] + 0.12, z - 0.02, z + 0.08, [h], CREAM, m, 0.04, 0.03); done(Q, R, true, true); }
    { const B = new Bat(); blk(B, -3, 3, 2.36, 2.46, z, z + 0.12, SAFF, 0.012, m); blk(B, -3, 3, 2.46, 3.4, z, z + 0.09, PLUM, 0.012, m); blk(B, -3, -0.62, 1.0, 2.36, z, z + 0.05, ["#e07a3a", "#ffb45a"], 0.02, m); blk(B, -0.08, 0.94, SILL.y - 0.07, SILL.y + 0.01, z, z + 0.42, SAFF, 0.02, m); blk(B, -3, 3, 0, 0.8, z, z + 0.05, TEAL, 0.01, m);
      blk(B, -2.4, 2.4, -0.6, DESK.y - 0.03, 0.28, 0.5, CORAL, 0.02, m); blk(B, -2.4, 2.4, DESK.y - 0.04, DESK.y + 0.03, 0.24, 0.53, SAFF, 0.025, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.8 - 0.36, i * 0.8 + 0.36, -0.5, 0.56, 0.47, 0.52, i % 2 ? ["#5a2468", "#8a3e84"] : ["#a02c44", "#c8464e"], 0.03, m); done(B, R); }
    sun(R, -0.95, 1.6, z + 0.06, 1.5, 1.3, false, 0.2, 0.32);
  }
  update(_f: number) { /* still */ }
}
class Glass {
  root = new THREE.Group(); private sheen: THREE.Mesh;
  constructor() {
    const R = grp(this.root, PL.glass), m = mt(), h: Hole = [-PANE.x, PANE.x, PANE.y0, PANE.y1];
    { const B = new Bat(); blk(B, -2, 2, 0.3, 3, -1.6, -1.5, ["#ff9a44", "#ffd87a"], 0.01, lit()); blk(B, -2, 2, 0.3, 1.02, -1.5, -1.42, PLUM, 0.01, m); done(B, R, false); const Q = new Bat(); plate(Q, -3, 3, -0.6, 3.6, -0.12, 0, [h], COLD, m, 0.02, 0.04); done(Q, R, true, true); const F = new Bat(); plate(F, h[0] - 0.12, h[1] + 0.12, h[2] - 0.12, h[3] + 0.12, -0.02, 0.07, [h], NAVY, m, 0.05, 0.03); done(F, R, true, true); }
    // big flat stones, snow on the sill and on the ledge above
    { const B = new Bat(); for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) { const x = i * 0.62 + (j % 2 ? 0.31 : 0), y = -0.35 + j * 0.44; if (x + 0.3 > h[0] - 0.13 && x - 0.3 < h[1] + 0.13 && y + 0.43 > h[2] - 0.13 && y < h[3] + 0.16) continue; blk(B, x - 0.285, x + 0.285, y + 0.02, y + 0.42, -0.02, 0.025, (i * 3 + j * 5) % 4 ? ["#2a58b0", "#4f84dc"] : ["#5a48b8", "#8a78e0"], 0.02, m); } blk(B, -0.86, 0.86, PANE.y0 - 0.17, PANE.y0 - 0.1, 0, 0.2, NAVY, 0.012, m); blk(B, -0.84, 0.84, PANE.y0 - 0.12, PANE.y0 + 0.0, 0.0, 0.19, SNOW, 0.05, m); blk(B, -0.92, 0.92, PANE.y1 + 0.13, PANE.y1 + 0.22, 0, 0.18, NAVY, 0.012, m); blk(B, -0.9, 0.9, PANE.y1 + 0.2, PANE.y1 + 0.34, 0, 0.17, SNOW, 0.05, m); blk(B, -3, 3, -0.8, 0.18, 0.02, 0.4, SNOW, 0.05, m); done(B, R); }
    this.sheen = sun(R, 0.1, 1.46, -0.03, 0.9, 1.5, false, -0.5, 0.12, "#a0c8ff");
  }
  update(f: number) { this.sheen.position.x = -0.1 + 0.004 * (f - 419); void ring; }
}
class Leap {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.leap), m = mt(), z = -0.62;
    { const B = new Bat(); blk(B, -4, 4, -0.2, 5, z - 0.6, z - 0.5, ["#5a2494", "#3a1a7a"], 0.01, m); for (let i = 0; i < 4; i++) { const w = 2.3 - i * 0.42; blk(B, 0.35 - w, 0.35 + w, -0.2, 4.3 - i * 0.62, z - 0.5 + i * 0.05, z - 0.45 + i * 0.05, ([["#6a2aa4", "#4a2090"], ["#8a34b0", "#6a2aa4"], ["#b83e9a", "#8a34b0"], ["#e85a7a", "#c4449a"]] as Rmp[])[i], 0.03, m); } blk(B, 0.56 - 0.64, 0.56 + 0.64, 0, 2.06, z - 0.2, z + 0.12, SAFF, 0.02, m); blk(B, 0.56 - 0.52, 0.56 + 0.52, 0, 1.95, z, z + 0.15, DPLUM, 0.01, m); done(B, R); }
    { const B = new Bat(); blk(B, -4, 4, -0.2, 0, -1.4, 3, ["#7a3a5a", "#b8604a"], 0.01, m); blk(B, -4, 4, -0.02, 0.005, 0.86, 0.95, SAFF, 0.004, m); blk(B, -4, 4, -0.02, 0.006, 0.95, 1.7, DPLUM, 0.004, m); done(B, R, false); } carpet(R, 8, 0, 0.17); rug2(R, 8, 0); lane(R, PLUM);
  }
  update(_f: number) { /* still */ }
}
class Town {
  root = new THREE.Group(); private rows: THREE.Group[] = [];
  constructor() {
    const R = grp(this.root, PL.town), m = mt(); pic(R, stormSky(), 12, 10, -6, -3.2, -6.5, { gain: 1.15 }); pic(R, rowTex(), 8, 1.6, -4.1, -0.3, -3.0, { clear: true, order: 1 });
    const q = lit(); [[-1.5, [[-2.6, 0.7, 0.5], [-1.5, 0.8, 0.62], [-0.35, 0.7, 0.4], [0.75, 0.8, 0.66], [1.9, 0.7, 0.5], [2.9, 0.8, 0.62]]], [-0.5, [[-2.2, 0.62, 0.4], [-1.02, 0.5, 0.5], [0.5, 0.52, 0.42], [1.35, 0.5, 0.54], [2.4, 0.6, 0.4]]]].forEach(([z, L], k) => { const g = grp(R), B = new Bat(), Q = new Bat(); (L as number[][]).forEach(([x, w, h], i) => { const c = ([["#4a3098", "#8058cc"], ["#a83a78", "#e06a98"], ["#2a4a98", "#5080d0"]] as Rmp[])[(i + k) % 3]; blk(B, x - w / 2, x + w / 2, -0.3, h, (z as number) - 0.3, z as number, c, 0.02, m); blk(B, x - w / 2 - 0.06, x + w / 2 + 0.06, h - 0.02, h + 0.1, (z as number) - 0.36, (z as number) + 0.05, ["#a090e8", "#f0e8ff"], 0.04, m); for (const s of [-1, 1]) blk(Q, x + s * w * 0.23 - 0.055, x + s * w * 0.23 + 0.055, h * 0.45, h * 0.45 + 0.13, (z as number) - 0.05, (z as number) + 0.02, ["#ffb030", "#fff08a"], 0.008, q); }); done(B, g); done(Q, g, false); this.rows.push(g); });
    // the snowy bank in front: the calm ground of the words
    { const B = new Bat(), bank = (y: number, z0: number, z1: number, c: Rmp, ph: number) => { const S = new THREE.Shape(); S.moveTo(-5, -2); S.lineTo(5, -2); for (let i = 0; i <= 100; i++) { const x = 5 - i * 0.1; S.lineTo(x, y + 0.022 * Math.sin(x * 1.9 + ph)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z0), c[0], c[1]), m); }; bank(0.0, -2.2, 0.16, ["#6a58c8", "#b0a4f4"], 1); bank(BANK, 0.18, 0.5, ["#4a3aa8", "#8a78e0"], 0.4); bank(-0.32, 0.52, 0.9, ["#6a2a8a", "#b04aa4"], 2.2); for (let i = -3; i <= 3; i++) { const x = i * 0.86 + 0.2, y = -0.36 - 0.07 * Math.abs(i % 2); blk(B, x - 0.32, x + 0.32, -1.6, y, 0.92, 1.1, i % 2 ? ["#2a4a98", "#5080d0"] : ["#4a3098", "#8058cc"], 0.02, m); blk(B, x - 0.38, x + 0.38, y - 0.02, y + 0.1, 0.9, 1.16, ["#a090e8", "#f0e8ff"], 0.04, m); for (const s of [-1, 1]) blk(B, x + s * 0.15 - 0.07, x + s * 0.15 + 0.07, y - 0.24, y - 0.1, 1.08, 1.12, ["#ffb030", "#fff08a"], 0.01, q); } done(B, R); }
  }
  update(f: number) { const g = f - 565; this.rows.forEach((r, k) => (r.position.x = -(0.004 + 0.006 * k) * (g - 26))); void smooth; void BEAT; }
}
const T1: Theme = { wall: ["#ee9636", "#ffce66"], low: PLUM, band: ["#4a2066", "#6a3280"], post: CORAL, bench: ["#0c5a6a", "#168a8e"], top: SAFF, inlay: ["#0a4a5a", "#11707a"] }, T2: Theme = { wall: ["#c8506a", "#f49080"], low: TEAL, band: ["#3a2a86", "#5a46b0"], post: SAFF, bench: ["#8a2a5c", "#c04c72"], top: GOLD, inlay: ["#6a1f4e", "#983a62"] }, T3: Theme = { wall: ["#6a4ab8", "#a07ae0"], low: NAVY, band: ["#24307c", "#3a4ca4"], post: CREAM, bench: ["#b84a2e", "#e87a44"], top: GOLD, inlay: ["#94382c", "#c45a3a"] };
export class Sets {
  root = new THREE.Group(); private on: Record<Place, { root: THREE.Group; update: (f: number) => void }> = { end: new Wall("end", 0.4, T1, [1, 2, 19]), rev: new Wall("rev", -0.4, T2, [4]), mat: new Wall("mat", 0.44, T3, [18]), long: new Long(), hall: new Hall(), tuft: new Tuft(), volt: new Volt(), air: new Air(), win: new Win(), glass: new Glass(), leap: new Leap(), town: new Town() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
