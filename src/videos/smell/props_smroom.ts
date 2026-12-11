// OWNER: agent b (interior / props). The PROP BUILDERS of "Home Smell" (props.ts holds the contracts + the Props class). Local to their
// place (HOME / NOSE offsets are applied by the parent group). Generic designs, no words, no logos; every loop idle is cyc()-phased.
//   THE LIVING ROOM: Sofa (blue velvet, rolled arms, seat + back cushions, two orange throw cushions, a knitted throw, a glossy magazine,
//     THE CAT BED on the back's right end under the cat), Radiator (a white column radiator, brass valve) + THE SOCKS (three BIG stripy
//     socks draped over its top, one with a darned hole; they sway in the warm air), SideTable (a round pedestal table) + THE CURRY POT
//     (orange cast-iron, golden curry with potato + pea lumps, the lid AJAR on its back rim RATTLING, a short wooden ladle) + the unused
//     air-freshener can (the gag: still in its wrap), FloorLamp (a warm glowing drum shade), dressing: a wicker laundry basket spilling
//     MORE socks, fluffy slippers, the cat's bowl.
//   THE NOSE HQ: the reporter's swivel chair (red tufted back; reclines as he snoozes), a coffee mug (nose doodle), a neat stack of
//     papers, a polka-dot TISSUE BOX (a tissue box inside a nose), a warm angled desk lamp (a visible light source), a round-leaf
//     potted plant, a studio cable along the floor.
import * as THREE from "three";
import {
  SM_PAL, SOFA_L, SOFA_W, SOFA_D, SOFA_SEAT_H, SOFA_BACK_H, CAT_L, RADIATOR_L, RAD_W, RAD_H, SOCKS_L, SIDE_TABLE_L, SIDE_TABLE_H, POT_L, POT_R, POT_H,
  LAMP_L, LAMP_H, REPORTER_L, REPORTER_SEAT_H, DESK_H, HQ_LAMP_L, cycSin,
} from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { stripeTex, coverTex, mugTex, paperTex, tissueTex, bowlTex, throwTex, canTex, Knit } from "./body_smart";
import { crv, tubeUV, lathe, mk, paint, tex, glowSpr, capR, P3 } from "./body_smgeo";

const TAU = Math.PI * 2;
const ink = SM_PAL.ink;
const box = (w: number, h: number, d: number, r: number, x: number, y: number, z: number) => { const g = rbox(w, h, d, r, 3); g.translate(x, y, z); return g; };

// ============================================================ THE SOFA (+ the cat bed)
export const sofa = (parent: THREE.Object3D) => {
  const g = new THREE.Group(), B = new Batch(0.22), [sx, , sz] = SOFA_L, W = SOFA_W, D = SOFA_D, c = SM_PAL.sofa, dk = SM_PAL.sofaDk;
  g.position.set(sx, 0, sz); parent.add(g);
  const backZ = -D / 2 + 0.12, aw = 0.18;
  B.add(box(W - 0.2, 0.24, D - 0.06, 0.05, 0, 0.2, 0.01), dk);                                         // the base
  for (const [x, z] of [[-W / 2 + 0.12, D / 2 - 0.1], [W / 2 - 0.12, D / 2 - 0.1], [-W / 2 + 0.12, -D / 2 + 0.1], [W / 2 - 0.12, -D / 2 + 0.1]]) B.add(sph(0.045, x, 0.045, z, 1, 1, 1, 12), "#6a3a1a", "gloss");
  for (const s of [-1, 1]) {                                                                           // the rolled arms
    B.add(box(aw, 0.5, D, 0.06, s * (W / 2 - aw / 2), 0.33, 0), c);
    B.add(cylZ(0.105, D + 0.01, s * (W / 2 - aw / 2 + 0.01), 0.6, 0, 24), c);
    B.add(cylZ(0.07, 0.012, s * (W / 2 - aw / 2 + 0.01), 0.6, D / 2 + 0.006, 20), dk);                // the scroll face
  }
  B.add(box(W - 2 * aw + 0.02, SOFA_BACK_H - 0.3, 0.24, 0.06, 0, 0.3 + (SOFA_BACK_H - 0.3) / 2, backZ), c);   // the back (top flat at SOFA_BACK_H)
  const sw = (W - 2 * aw) / 2 - 0.01;
  for (const s of [-1, 1]) {
    B.add(box(sw, 0.15, D - 0.3, 0.06, s * (sw / 2 + 0.005), SOFA_SEAT_H - 0.075, 0.1), c);          // seat cushions
    const bc = box(sw - 0.02, 0.42, 0.15, 0.07, 0, 0, 0); bc.rotateX(-0.12); bc.translate(s * (sw / 2 + 0.005), 0.67, backZ + 0.18); B.add(bc, c);   // back cushions
    // tufting buttons
    for (const [bx, by] of [[-0.2, 0.62], [0.2, 0.62], [0, 0.76]]) B.add(sph(0.016, s * (sw / 2 + 0.005) + bx, by, backZ + 0.265 - (by - 0.67) * 0.12, 1, 1, 0.6, 8), dk);
  }
  for (const s of [-1, 1]) {                                                                          // the orange throw cushions
    const cu = rbox(0.36, 0.34, 0.13, 0.06, 3); cu.rotateX(-0.25); cu.rotateZ(s * 0.22); cu.translate(s * (W / 2 - aw - 0.22), 0.66, backZ + 0.3); B.add(cu, SM_PAL.cushion);
    B.add(sph(0.022, s * (W / 2 - aw - 0.22), 0.66, backZ + 0.37, 1, 1, 0.5, 10), "#e08a1a");
  }
  // THE CAT BED on the back's right end (a flat fleecy oval + a soft rim; the cat card sits in it at CAT_L)
  const cx = CAT_L[0] - sx, cz = CAT_L[2] - sz;
  B.add(box(0.5, 0.03, 0.23, 0.014, cx, SOFA_BACK_H + 0.015, cz - 0.04), "#fff0dc");
  const rim = new THREE.TorusGeometry(0.2, 0.026, 10, 40); rim.rotateX(Math.PI / 2); rim.scale(1.3, 1, 0.52); rim.translate(cx, SOFA_BACK_H + 0.03, cz - 0.04); B.add(rim, "#ff8a9a");
  B.build(g);
  // the knitted throw over the left arm (a drape: over the top + down the front)
  const tm = tex(throwTex(), 0.18), ax = -(W / 2 - aw / 2) + 0.01;
  const t1 = mk(rbox(0.26, 0.025, 0.5, 0.012, 2), tm, g, ax, 0.72, 0.05); t1.rotation.z = 0.05;
  const t2 = mk(rbox(0.26, 0.3, 0.025, 0.012, 2), tm, g, ax, 0.58, 0.31); t2.rotation.x = 0.1;
  // a glossy magazine on the seat (shapes only)
  const mg = mk(new THREE.BoxGeometry(0.2, 0.006, 0.27), [paint("#fff4e4"), paint("#fff4e4"), tex(coverTex(), 0.2), paint("#fff4e4"), paint("#fff4e4"), paint("#fff4e4")] as unknown as THREE.Material, g, -0.5, SOFA_SEAT_H + 0.004, 0.12);
  mg.rotation.y = 0.35;
  return g;
};

// ============================================================ THE RADIATOR + THE SOCKS
export const SOCK_KNITS: Knit[] = [
  { base: SM_PAL.sockA, stripe: SM_PAL.stripeCream, toe: "#fff4e4", cuff: "#fff4e4", n: 5 },
  { base: SM_PAL.sockB, stripe: "#fff4e4", toe: "#ffcf3a", cuff: "#ffcf3a", n: 4 },
  { base: SM_PAL.sockC, stripe: SM_PAL.sockA, toe: "#e0303a", cuff: "#e0303a", n: 5, hole: true },
];
/** one sock draped over a bar: local origin = the bar top; back flap -z, the leg hangs down the front (+z), the foot kicks forward */
const sockGeo = (len = 1, kick = 1): THREE.BufferGeometry => {
  const pts: P3[] = [[0, -0.1, -0.05], [0, -0.01, -0.045], [0, 0.034, -0.005], [0, 0.0, 0.045], [0, -0.14 * len, 0.06], [0, -0.27 * len, 0.064], [0, -0.33 * len, 0.09], [0, -0.345 * len, 0.15 * kick], [0, -0.335 * len, 0.21 * kick]];
  return tubeUV(crv(pts), 72, 20, (u) => { const k = capR(u, 0.08); return [0.03 * k * (u < 0.15 ? 0.8 : 1), (0.06 + (u > 0.75 ? 0.006 : 0)) * k]; }, [1, 0, 0]);
};
export class Radiator {
  root = new THREE.Group(); private socks: THREE.Group[] = [];
  constructor() {
    const R = this.root, B = new Batch(0.3), [rx, , rz] = RADIATOR_L, W = RAD_W, n = 9, pitch = W / n;
    R.position.set(rx, 0, rz);
    for (let i = 0; i < n; i++) B.add(box(pitch * 0.78, RAD_H - 0.1, 0.07, 0.03, -W / 2 + pitch * (i + 0.5), 0.07 + (RAD_H - 0.1) / 2 + 0.02, 0), SM_PAL.radiator, "gloss");
    B.add(cylX(0.022, W - 0.02, 0, 0.12, 0, 16), SM_PAL.radiatorDk, "gloss"); B.add(cylX(0.022, W - 0.02, 0, RAD_H - 0.05, 0, 16), SM_PAL.radiatorDk, "gloss");
    for (const s of [-1, 1]) B.add(box(0.05, 0.08, 0.1, 0.01, s * (W / 2 - 0.08), 0.04, 0), SM_PAL.radiatorDk);
    B.add(cylY(0.014, 0.12, W / 2 + 0.04, 0.06, 0, 12), "#c8ccd4", "chrome");                     // the pipe down
    B.add(cylX(0.016, 0.06, W / 2 + 0.015, 0.12, 0, 12), "#c8ccd4", "chrome");
    B.add(cylY(0.028, 0.04, W / 2 + 0.04, 0.16, 0, 16), SM_PAL.handle, "brass");                 // the valve knob
    B.add(sph(0.022, W / 2 + 0.04, 0.19, 0, 1, 0.6, 1, 12), SM_PAL.handle, "brass");
    B.build(R);
    // THE SOCKS (BIG: ~0.33 m legs + a kicked foot), draped over the top rail; each in its own pivot group (the warm-air sway)
    const xs = [-0.29, 0.0, 0.29], lens = [1.0, 0.92, 1.06], kicks = [1, 0.85, 1.1];
    SOCK_KNITS.forEach((k, i) => {
      const sg = new THREE.Group(); sg.position.set(xs[i] + (SOCKS_L[0] - rx), SOCKS_L[1] - 0.01, SOCKS_L[2] - rz - 0.01); R.add(sg); this.socks.push(sg);
      const m = mk(sockGeo(lens[i], kicks[i]), tex(stripeTex(`rad${i}`, k), 0.24, THREE.DoubleSide), sg); m.rotation.y = (i - 1) * 0.12;
    });
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(f: number) {
    this.socks.forEach((s, i) => { s.rotation.x = 0.045 * cycSin(f, 1, i * 0.31); s.rotation.z = 0.02 * cycSin(f, 1, 0.25 + i * 0.27); });
  }
}

// ============================================================ THE SIDE TABLE + THE CURRY POT (+ the air freshener)
export const LID = { pivotZ: -POT_R * 0.98, tilt: 0.24 };
export class SideTable {
  root = new THREE.Group(); private lid = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.24), [tx, , tz] = SIDE_TABLE_L, H = SIDE_TABLE_H, wood = SM_PAL.sideTable;
    R.position.set(tx, 0, tz);
    B.add(lathe([[0, H - 0.045], [0.33, H - 0.045], [0.345, H - 0.03], [0.345, H - 0.012], [0.33, H], [0, H]], 48), wood);
    B.add(cylY(0.034, H - 0.16, 0, 0.12 + (H - 0.16) / 2, 0, 16), wood);
    B.add(sph(0.05, 0, 0.13, 0, 1, 0.7, 1, 16), wood);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; B.add(rod3([0, 0.14, 0], [Math.cos(a) * 0.26, 0.015, Math.sin(a) * 0.26], 0.022, 10, 0.016), wood); B.add(sph(0.022, Math.cos(a) * 0.26, 0.015, Math.sin(a) * 0.26, 1, 0.7, 1, 10), "#5a3a1a"); }
    B.add(cylY(0.17, 0.012, 0, H + 0.006, 0, 32), "#c8945a");                                 // the cork trivet
    // THE POT (orange cast iron, a fat rim, two loop handles)
    const pr = POT_R, ph = POT_H, y0 = H + 0.012;
    B.add(lathe([[0, y0], [pr * 0.82, y0], [pr * 0.97, y0 + 0.03], [pr, y0 + 0.08], [pr, y0 + ph - 0.03], [pr * 1.03, y0 + ph - 0.012], [pr * 1.02, y0 + ph], [pr * 0.93, y0 + ph], [pr * 0.93, y0 + ph - 0.07], [0, y0 + ph - 0.07]], 48), SM_PAL.pot, "gloss");
    for (const s of [-1, 1]) { const hd = new THREE.TorusGeometry(0.042, 0.013, 10, 20, Math.PI); hd.rotateZ(-s * Math.PI / 2); hd.translate(s * (pr + 0.005), y0 + ph - 0.06, 0); B.add(hd, SM_PAL.potDk, "gloss"); }
    B.add(cylY(pr * 0.92, 0.01, 0, y0 + ph - 0.03, 0, 40), SM_PAL.curry);                       // the golden curry surface
    for (let i = 0; i < 11; i++) {                                                               // lumps: potato cubes, peas, carrot
      const a = i * 2.4, r = 0.03 + (i % 4) * 0.035, x = Math.cos(a) * r, z = Math.sin(a) * r, y = y0 + ph - 0.024;
      if (i % 3 === 0) { const g = rbox(0.034, 0.026, 0.034, 0.008, 1); g.rotateY(a); g.translate(x, y, z); B.add(g, "#fff0b0"); }
      else if (i % 3 === 1) B.add(sph(0.012, x, y + 0.002, z, 1, 1, 1, 8), "#6ac040", "gloss");
      else B.add(sph(0.014, x, y, z, 1.4, 0.7, 1, 8), "#ff8a2a", "gloss");
    }
    // the short wooden ladle handle poking UP out of the gap (front-right)
    B.add(rod3([0.04, y0 + ph - 0.05, 0.05], [0.12, y0 + ph + 0.1, 0.15], 0.012, 10, 0.014), "#c88a4a");
    B.add(sph(0.016, 0.12, y0 + ph + 0.1, 0.15, 1, 1, 1, 10), "#c88a4a");
    // the unused air-freshener can (its cap still sealed: the gag)
    const cxz: [number, number] = [-0.17, 0.24];
    B.add(lathe([[0, H], [0.03, H], [0.03, H + 0.125], [0.022, H + 0.14], [0, H + 0.14]], 24).translate(cxz[0], 0, cxz[1]), "#c8ccd4", "chrome");
    B.build(R);
    const can = mk(new THREE.CylinderGeometry(0.0305, 0.0305, 0.1, 24, 1, true), tex(canTex(), 0.25), R, cxz[0], H + 0.065, cxz[1]); can.rotation.y = -0.6;
    mk(cylY(0.024, 0.03, 0, 0, 0, 16), paint("#ff6a8a", { spec: 0.5, shin: 60 }), R, cxz[0], H + 0.155, cxz[1]);
    // THE LID (ajar: resting on the back rim, tilted up at the front; its knob on top) in a pivot group at the back rim
    const lm = paint(SM_PAL.pot, { spec: 0.65, shin: 80, glow: 0.2 });
    const lg = lathe([[0, 0.045], [0.05, 0.043], [0.14, 0.03], [pr * 1.04, 0.008], [pr * 1.05, 0], [pr * 0.9, 0.0], [0, 0.01]], 48);
    mk(lg, lm, this.lid, 0, 0, -LID.pivotZ);
    mk(lathe([[0, 0], [0.02, 0], [0.016, 0.02], [0.03, 0.03], [0.03, 0.045], [0, 0.05]], 24), paint(SM_PAL.potDk, { spec: 0.4, shin: 40 }), this.lid, 0, 0.043, -LID.pivotZ);
    this.lid.position.set(0, y0 + ph, LID.pivotZ); R.add(this.lid);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** lid 0..1 = potAt.lid (the rattle lift), f for the jiggle */
  update(f: number, lid: number) {
    this.lid.rotation.x = -(LID.tilt + 0.1 * lid);
    this.lid.rotation.z = 0.03 * lid * cycSin(f, 8);
    this.lid.position.y = SIDE_TABLE_H + 0.012 + POT_H + 0.008 * lid;
  }
}
void POT_L;

// ============================================================ THE FLOOR LAMP
export const floorLamp = (parent: THREE.Object3D) => {
  const g = new THREE.Group(), B = new Batch(0.2); g.position.set(LAMP_L[0], 0, LAMP_L[2]); parent.add(g);
  B.add(lathe([[0, 0], [0.17, 0], [0.175, 0.012], [0.14, 0.035], [0.03, 0.045], [0, 0.045]], 32), "#2e2440", "gloss");
  B.add(cylY(0.014, LAMP_H - 0.2, 0, 0.04 + (LAMP_H - 0.2) / 2, 0, 12), SM_PAL.handle, "brass");
  B.add(cylY(0.03, 0.06, 0, LAMP_H - 0.13, 0, 12), SM_PAL.handle, "brass");
  B.build(g);
  // the fabric drum shade: lit from inside (emissive), double-sided; the bulb + a glow sprite
  const sh = new THREE.CylinderGeometry(0.19, 0.25, 0.32, 40, 1, true);
  mk(sh, paint(SM_PAL.lampShade, { side: THREE.DoubleSide, emi: "#ffb456", spec: 0.05 }), g, 0, LAMP_H, 0);
  for (const y of [LAMP_H - 0.16, LAMP_H + 0.16]) { const r = mk(new THREE.TorusGeometry(y < LAMP_H ? 0.25 : 0.19, 0.008, 6, 40), paint("#c87a2a"), g, 0, y, 0); r.rotation.x = Math.PI / 2; }
  mk(sph(0.055, 0, 0, 0, 1, 1.2, 1, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.4, 1.3), fog: false }), g, 0, LAMP_H - 0.04, 0).castShadow = false;
  const gl = glowSpr("rgba(255,230,170,1)", "rgba(255,170,80,0.45)"); gl.position.set(0, LAMP_H - 0.1, 0); gl.scale.setScalar(0.75); g.add(gl);
  g.traverse((o) => { o.frustumCulled = false; });
  return g;
};

// ============================================================ dressing: the laundry basket (+ MORE socks), slippers, the cat bowl
export const dressing = (parent: THREE.Object3D) => {
  const g = new THREE.Group(), B = new Batch(0.22); parent.add(g);
  // the wicker basket (woven bands) by the radiator
  const bx = -2.62, bz = -2.18;
  for (let i = 0; i < 6; i++) B.add(lathe([[0.19 + i * 0.006, 0.02 + i * 0.05], [0.195 + i * 0.006, 0.045 + i * 0.05]], 32).translate(bx, 0, bz), i % 2 ? "#d8a860" : "#b8884a");
  B.add(lathe([[0, 0.0], [0.19, 0.0], [0.19, 0.02], [0, 0.02]], 32).translate(bx, 0, bz), "#b8884a");
  B.add(new THREE.TorusGeometry(0.23, 0.018, 8, 40).rotateX(Math.PI / 2).translate(bx, 0.32, bz), "#9a6a3a");
  B.add(sph(0.2, bx, 0.3, bz, 1, 0.35, 1, 20), "#9ad0ff");                                     // a bundled towel on top
  // the cat bowl (pink, a fish-bone band) near the sofa's right end
  const cb: [number, number] = [1.0, -1.62];
  B.add(lathe([[0.075, 0.035], [0.065, 0.03]], 24).translate(cb[0], 0, cb[1]), "#c8945a");
  // fluffy pink slippers (rounded + a pom-pom each) by the sofa
  for (const [x, z, r] of [[-1.02, -1.42, 0.25], [-0.84, -1.47, -0.12]] as [number, number, number][]) {
    const s = rbox(0.11, 0.06, 0.26, 0.04, 3); s.rotateY(r); s.translate(x, 0.03, z); B.add(s, "#ff9fc0");
    B.add(sph(0.032, x + Math.sin(r) * 0.1, 0.07, z + Math.cos(r) * 0.1, 1, 1, 1, 10), "#fff0f6");
  }
  B.build(g);
  mk(lathe([[0, 0.0], [0.07, 0.0], [0.095, 0.05], [0.085, 0.055], [0.06, 0.012], [0, 0.012]], 32), tex(bowlTex(), 0.25, THREE.DoubleSide), g, cb[0], 0, cb[1]);
  // MORE SOCKS: two flopping over the basket rim + one fallen on the floor
  const sk = (i: number, x: number, y: number, z: number, ry: number, rx: number, s = 0.8) => { const m = mk(sockGeo(0.75, 0.9), tex(stripeTex(`rad${i}`, SOCK_KNITS[i]), 0.24, THREE.DoubleSide), g, x, y, z); m.rotation.set(rx, ry, 0); m.scale.setScalar(s); return m; };
  sk(0, bx + 0.12, 0.34, bz + 0.16, 0.5, 0.1); sk(1, bx - 0.15, 0.33, bz + 0.12, -0.6, 0.15);
  const fl = sk(2, -2.2, 0.03, -1.85, 1.2, -1.45, 0.8); void fl;
  g.traverse((o) => { o.frustumCulled = false; });
  void ink;
  return g;
};

// ============================================================ THE NOSE HQ props
export class HqProps {
  root = new THREE.Group(); private back = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.24), [cx, , cz] = REPORTER_L, sh = REPORTER_SEAT_H, y = DESK_H;
    // the swivel chair: 5-star base + wheels, gas column, seat; the tufted red back in a recline group
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.3, ex = cx + Math.cos(a) * 0.26, ez = cz + Math.sin(a) * 0.26; B.add(rod3([cx, 0.08, cz], [ex, 0.05, ez], 0.018), "#3a3a4a", "gloss"); B.add(sph(0.03, ex, 0.03, ez, 1, 1, 0.7, 10), "#241726"); }
    B.add(cylY(0.03, sh - 0.12, cx, 0.08 + (sh - 0.12) / 2, cz, 12), "#c8ccd4", "chrome");
    B.add(box(0.48, 0.08, 0.46, 0.035, cx, sh - 0.04, cz), "#d83a4a");
    B.build(R);
    const BB = new Batch(0.24);
    BB.add(box(0.5, 0.66, 0.09, 0.04, 0, 0.33, 0), "#d83a4a");
    for (let i = 0; i < 6; i++) BB.add(sph(0.014, -0.14 + (i % 3) * 0.14, 0.24 + Math.floor(i / 3) * 0.2, 0.046, 1, 1, 0.5, 8), "#8a1a2a");
    BB.add(rod3([0, -0.08, -0.02], [0, 0.06, -0.02], 0.018), "#c8ccd4", "chrome");
    BB.build(this.back);
    this.back.position.set(cx, sh + 0.06, cz - 0.24); R.add(this.back);
    // the coffee mug (nose doodle) + coffee
    const mx = -0.7, mz = -0.74;
    mk(new THREE.CylinderGeometry(0.045, 0.042, 0.1, 28, 1, true), tex(mugTex(), 0.25, THREE.DoubleSide), R, mx, y + 0.05, mz).rotation.y = -0.4;
    const B2 = new Batch(0.24);
    B2.add(cylY(0.042, 0.006, mx, y + 0.003, mz, 24), "#ffcf3a"); B2.add(cylY(0.04, 0.004, mx, y + 0.085, mz, 24), "#5a3a1a");
    B2.add(new THREE.TorusGeometry(0.028, 0.009, 8, 16, Math.PI).rotateZ(-Math.PI / 2).translate(mx + 0.047, y + 0.05, mz), "#ffcf3a");
    // a neat stack of papers in front of the reporter
    for (let i = 0; i < 3; i++) { const p = new THREE.BoxGeometry(0.17, 0.004, 0.23); p.rotateY(0.08 * (i - 1)); p.translate(0.07, y + 0.003 + i * 0.004, -0.5); B2.add(p, "#fffcf2", "matte"); }
    // the tissue box (+ a tissue puff)
    const tx = 0.7, tz = -0.48;
    B2.add(sph(0.028, tx, y + 0.1, tz, 1.3, 1.1, 0.9, 10), "#ffffff", "matte"); B2.add(sph(0.022, tx + 0.02, y + 0.12, tz + 0.01, 1, 1.2, 0.8, 10), "#ffffff", "matte");
    // the desk lamp (base, two arms, a conical shade aimed at the desk front)
    const [lx, , lz] = HQ_LAMP_L;
    B2.add(lathe([[0, 0], [0.07, 0], [0.072, 0.012], [0.05, 0.024], [0, 0.026]], 24).translate(lx, y, lz), "#2e8a7a", "gloss");
    B2.add(rod3([lx, y + 0.02, lz], [lx - 0.02, y + 0.3, lz + 0.05], 0.011), "#2e8a7a", "gloss");
    B2.add(rod3([lx - 0.02, y + 0.3, lz + 0.05], [lx - 0.1, y + 0.36, lz + 0.14], 0.011), "#2e8a7a", "gloss");
    B2.add(sph(0.02, lx - 0.02, y + 0.3, lz + 0.05, 1, 1, 1, 10), "#d8a83a", "brass");
    // a round-leaf potted plant on the floor (screen-right) + a studio cable on the floor
    const px = 1.55, pz = -1.55;
    B2.add(lathe([[0, 0], [0.14, 0], [0.18, 0.28], [0.2, 0.3], [0.2, 0.33], [0, 0.33]], 24).translate(px, 0, pz), "#e07a4a");
    B2.add(cylY(0.17, 0.01, px, 0.325, pz, 24), "#5a3a2a");
    for (let i = 0; i < 7; i++) {
      const a = i * 2.1, r = 0.08 + (i % 3) * 0.06, lxx = px + Math.cos(a) * r, lzz = pz + Math.sin(a) * r, ly = 0.55 + (i % 4) * 0.12;
      B2.add(rod3([px, 0.32, pz], [lxx, ly, lzz], 0.008), "#3e8a3a");
      const lf = sph(0.11, 0, 0, 0, 1, 0.22, 0.8, 14); lf.rotateZ(Math.cos(a) * 0.5); lf.rotateX(-Math.sin(a) * 0.5); lf.translate(lxx, ly + 0.02, lzz); B2.add(lf, i % 2 ? "#4aa84a" : "#3e8a3a");
    }
    B2.build(R);
    const tb = mk(rbox(0.13, 0.085, 0.1, 0.012, 2), tex(tissueTex(), 0.25), R, tx, y + 0.0425, tz); tb.rotation.y = -0.25;
    const ps = mk(new THREE.PlaneGeometry(0.17, 0.23), tex(paperTex(), 0.3), R, 0.07, y + 0.0155, -0.5); ps.rotation.set(-Math.PI / 2, 0, 0.08); ps.castShadow = false;
    // the desk lamp's shade (open cone, glowing inside) + bulb glow
    const shade = mk(new THREE.CylinderGeometry(0.035, 0.09, 0.12, 28, 1, true), paint("#2e8a7a", { side: THREE.DoubleSide, spec: 0.5, shin: 60, emi: "#3a2a10" }), R, lx - 0.13, y + 0.33, lz + 0.18);
    shade.rotation.set(0.75, 0, 0.35);
    const bulb = mk(sph(0.03, 0, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 2.3, 1.2), fog: false }), R, lx - 0.15, y + 0.3, lz + 0.21); bulb.castShadow = false;
    const gl = glowSpr("rgba(255,235,180,1)", "rgba(255,180,90,0.4)"); gl.position.set(lx - 0.16, y + 0.28, lz + 0.23); gl.scale.setScalar(0.4); R.add(gl);
    const cab = crv([[-0.25, 0.012, -0.9], [-0.7, 0.012, -1.3], [-1.3, 0.012, -1.0], [-1.8, 0.012, -1.6], [-2.6, 0.012, -1.7]]);
    mk(tubeUV(cab, 80, 8, () => [0.013, 0.013]), paint("#2e2440", { spec: 0.4, shin: 40 }), R);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(snooze: number, breath: number) {
    this.back.rotation.x = -(0.12 + 0.22 * snooze + 0.01 * breath * snooze);
  }
}
