// OWNER: agent b (interior / props + overlays). The PROPS of "Someone Staring", pure functions of (id, t). Art: body_start.ts.
//   THE PLAZA (1, 5; all still = loop-safe): saucers + cups + a sugar bowl on the other bistro tables (PLAZA_TABLES: nothing taller than a
//     cup), two potted bay trees in terracotta pots flanking the café front (x +-1.65: out of C1hook; BAY_TREES: drop them if the sets pass
//     already places bay trees), a chalk A-board menu with doodles only (no words), two flower planters at the facade foot, a bicycle leaning on
//     the far-left facade, a string of small warm bulbs under the awning (screen-right of C1hook: never under the hook letters).
//     Clear of: BEAN's zone + his spin + FOLLOW (screen-right of his head), the statue + 0.4 m, the watermark corner, the hook band.
//   GAZE HQ (2, 4): a filing cabinet (left), a cork board with doodled EYE notes + a "?" note (no words), a wall clock (no numbers; the second
//     hand ticks once a second), a brass coat hook with the guard's spare cap (right). (The desk mug + lamp are body's.)
//   THE VAGUE SHAPES (4, outside the eye windows; story SHAPE_F / shapeAt / SHAPE_C): A COAT RACK with a long coat on its shoulder hooks + a
//     round bowler hat on top (a person, for a split second): slides in from the right 524-530, out 538-544. A FACE POSTER (a generic cartoon
//     face, big round friendly eyes, a grin, no text) on a little A-frame standee: springs UP from flat (hinged at its foot, spring overshoot)
//     546-552, stays. (The pigeon is cast's.)
//   THE LAB (3): the testers' three LAB STOOLS (round seats under TESTER_SEATS, four splayed legs + a foot ring: never a single post), a white
//     trolley with round-bottomed flasks + beakers of coloured water + a clipboard (back right), a potted round-leaf plant (back-left corner), a
//     wall chart with simple coloured bars (no words) right of the bar meter.
//   OVERLAYS: none (none planned; Stare.tsx owns the hook / captions / watermark).
// Rules: nothing pops; no words; nothing in the watermark corner; nothing between the lens and a face / a label.
import * as THREE from "three";
import { SHOTS, PLAZA, BRAIN, LAB, Place, ST_PAL, FPS, SHAPE_C, SHAPE_F, PLAZA_TABLES, TABLE_Y, CAFE_Z, BR_BACK_Z, BR_X0, BR_X1, LAB_BACK_Z,
  TESTER_SEATS, shapeAt, spring, clamp01 } from "./story";
import { Batch, cylY, sph, rod3, boxG } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, hotMat, lathe, put } from "./body_stkit";
import { posterTex, aboardTex, corkTex, clockTex, chartTex, sheetTex } from "./body_start";

/** the potted bay trees (set false if the sets pass already places them) */
export const BAY_TREES = true;
type P3 = [number, number, number];

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { plaza: new THREE.Group(), brain: new THREE.Group(), lab: new THREE.Group() };
  private coat!: THREE.Group; private poster!: THREE.Group; private posterHinge!: THREE.Group; private second!: THREE.Mesh;
  constructor() {
    const p = this.groups.plaza, b = this.groups.brain, l = this.groups.lab;
    this.root.add(p, b, l); p.position.set(...PLAZA); b.position.set(...BRAIN); l.position.set(...LAB);
    this.buildPlaza(p); this.buildHQ(b); this.buildShapes(b); this.buildLab(l);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================================================== THE PLAZA
  private buildPlaza(p: THREE.Group) {
    const B = new Batch(0.14);
    // cups + saucers + a sugar bowl on the other tables (all low)
    PLAZA_TABLES.forEach((T, i) => {
      const y = TABLE_Y, cup = (x: number, z: number) => {
        B.add(cylY(0.075, 0.012, T[0] + x, y + 0.006, T[2] + z, 24, 0.06), "#fbf8f2", "gloss");
        B.add(lathe([[0.001, 0], [0.032, 0], [0.04, 0.05], [0.036, 0.05], [0.03, 0.012], [0.001, 0.012]], 20).translate(T[0] + x, y + 0.012, T[2] + z), "#fbf8f2", "gloss");
        B.add(cylY(0.034, 0.004, T[0] + x, y + 0.05, T[2] + z, 20), ST_PAL.coffee, "gloss");
        B.add(put(new THREE.TorusGeometry(0.016, 0.005, 6, 12), T[0] + x + 0.045, y + 0.035, T[2] + z), "#fbf8f2", "gloss");
      };
      cup(-0.1, 0.06); if (i !== 1) cup(0.12, -0.08);
      if (i === 0) { B.add(sph(0.045, T[0] + 0.02, y + 0.035, T[2] + 0.12, 1, 0.75, 1, 20), "#f4f0ea", "gloss"); B.add(sph(0.014, T[0] + 0.02, y + 0.072, T[2] + 0.12), "#d8d0c4", "gloss"); }
    });
    // the potted bay trees (terracotta pots, a short trunk, a round clipped crown)
    if (BAY_TREES) for (const x of [-1.65, 1.65]) {
      const z = CAFE_Z + 0.42;
      B.add(lathe([[0.001, 0], [0.17, 0], [0.22, 0.42], [0.25, 0.42], [0.25, 0.47], [0.001, 0.47]], 28).translate(x, 0, z), ST_PAL.pot, "paint");
      B.add(cylY(0.21, 0.02, x, 0.462, z, 24), "#5a3a26", "matte");
      B.add(cylY(0.03, 0.75, x, 0.83, z, 10, 0.026), "#7a5236", "paint");
      B.add(sph(0.34, x, 1.42, z, 1, 1.02, 1, 24), ST_PAL.bay, "paint");
      B.add(sph(0.2, x - 0.12, 1.55, z + 0.18, 1, 1, 1, 16), "#5a9a52", "paint");
    }
    // the chalk A-board (doodles only), right of BEAN, in front of the café
    const ab = new THREE.Group(); ab.position.set(1.05, 0, CAFE_Z + 0.95); ab.rotation.y = -0.35; p.add(ab);
    const AB = new Batch(0.14);
    for (const s of [-1, 1]) AB.add(put(rbox(0.5, 0.72, 0.03, 0.012), 0, 0.42, s * 0.09, s * 0.13, 0, 0), "#8a5a32", "paint");
    AB.build(ab);
    const face = mk(new THREE.PlaneGeometry(0.42, 0.56), texMat(aboardTex(), 0.16), false); face.position.set(0, 0.44, 0.122); face.rotation.x = 0.13; ab.add(face);
    // the flower planters at the facade foot (rounded troughs + round blooms)
    for (const [x, w] of [[2.45, 0.9], [-2.75, 0.8]] as const) {
      const z = CAFE_Z + 0.22;
      B.add(put(rbox(w, 0.3, 0.26, 0.04), x, 0.15, z), "#e8b07a", "paint");
      B.add(put(rbox(w - 0.04, 0.06, 0.22, 0.02), x, 0.31, z), "#4a7a3a", "paint");
      for (let k = 0; k < 7; k++) { const u = (k + 0.5) / 7, bx = x - w / 2 + u * w, col = ["#ff6a7a", "#ffd23a", "#fff4e4", "#ff9a3a"][k % 4];
        B.add(sph(0.06, bx, 0.38 + 0.03 * (k % 2), z + (k % 2 ? 0.04 : -0.04), 1, 0.8, 1, 12), "#4a8a4a", "paint");
        B.add(sph(0.035, bx, 0.43 + 0.03 * (k % 2), z + (k % 2 ? 0.06 : -0.02), 1, 0.8, 1, 12), col, "gloss"); }
    }
    // the bicycle leaning on the far-left facade (round wheels, a simple frame, a basket)
    const bk = new THREE.Group(); bk.position.set(-3.35, 0, CAFE_Z + 0.25); bk.rotation.set(0, Math.PI / 2 - 0.12, 0.07); p.add(bk);
    const BK = new Batch(0.14), wr = 0.3;
    for (const x of [-0.5, 0.5]) { BK.add(put(new THREE.TorusGeometry(wr, 0.022, 8, 36), x, wr, 0), "#2a2a30", "rubber"); BK.add(put(new THREE.TorusGeometry(0.04, 0.012, 6, 14), x, wr, 0), "#c8ccd4", "chrome"); }
    const fr: [P3, P3][] = [[[-0.5, wr, 0], [-0.05, wr, 0]], [[-0.05, wr, 0], [0.32, 0.7, 0]], [[-0.5, wr, 0], [-0.15, 0.68, 0]], [[-0.15, 0.68, 0], [0.32, 0.7, 0]], [[-0.05, wr, 0], [-0.17, 0.72, 0]], [[0.5, wr, 0], [0.36, 0.82, 0]]];
    for (const [a, c] of fr) BK.add(rod3(a, c, 0.016, 8), "#3ab0a0", "gloss");
    BK.add(put(rbox(0.2, 0.05, 0.1, 0.02), -0.18, 0.76, 0), "#4a3424", "paint");
    BK.add(rod3([0.3, 0.86, -0.2], [0.3, 0.86, 0.2], 0.014, 8), "#c8ccd4", "chrome");
    BK.add(put(rbox(0.24, 0.16, 0.26, 0.03), 0.52, 0.76, 0), "#c8945a", "paint");
    BK.build(bk);
    // the string of warm bulbs under the awning (screen-right of C1hook only)
    const x0 = 1.45, x1 = 3.4, sy = 2.42, sz = CAFE_Z + 0.42, n = 9;
    const pts: P3[] = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([x0 + (x1 - x0) * u, sy - 0.14 * Math.sin(u * Math.PI), sz]); }
    for (let i = 1; i < pts.length; i++) B.add(rod3(pts[i - 1], pts[i], 0.005, 6), "#2a2a30", "rubber");
    for (const x of [x0, x1]) B.add(rod3([x, sy + 0.02, CAFE_Z + 0.02], [x, sy, sz], 0.008, 6), "#2a2a30", "rubber");
    B.build(p);
    const bulbM = hotMat("#ffd890", 1.25);
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; const bm = mk(new THREE.SphereGeometry(0.03, 12, 8), bulbM, false); bm.position.set(x0 + (x1 - x0) * u, sy - 0.14 * Math.sin(u * Math.PI) - 0.04, sz); p.add(bm); }
  }

  // ======================================================== GAZE HQ dressing
  private buildHQ(b: THREE.Group) {
    const B = new Batch(0.16), wz = BR_BACK_Z;
    // the filing cabinet (left): three drawers, recessed pulls
    const fx = BR_X0 + 0.5, fz = wz + 0.55;
    B.add(put(rbox(0.46, 1.0, 0.5, 0.025), fx, 0.5, fz), "#6a8aa0", "paint");
    for (let r = 0; r < 3; r++) { const y = 0.18 + r * 0.31; B.add(put(rbox(0.4, 0.27, 0.02, 0.014), fx, y, fz + 0.25), "#7a9ab0", "paint"); B.add(put(rbox(0.14, 0.035, 0.015, 0.012), fx, y + 0.06, fz + 0.262), "#2a3a48", "paint"); }
    // a potted round succulent + a lamp-free top: a stack of folders
    B.add(put(rbox(0.3, 0.06, 0.24, 0.01), fx - 0.02, 1.03, fz - 0.02), "#e8b03a", "paint");
    B.add(put(rbox(0.28, 0.05, 0.23, 0.01), fx + 0.01, 1.085, fz - 0.03), "#e8603a", "paint");
    // the cork board (left of the left eye window): brass pins on doodled notes
    const cork = mk(new THREE.PlaneGeometry(0.62, 0.465), texMat(corkTex(), 0.2), false); cork.position.set(BR_X0 + 0.5, 1.55, wz + 0.035); b.add(cork);
    B.add(put(rbox(0.66, 0.505, 0.03, 0.012), BR_X0 + 0.5, 1.55, wz + 0.015), "#6a4024", "paint");
    // the wall clock (right of the right eye window)
    const cx = BR_X1 - 0.45, cy = 2.42;
    B.add(put(new THREE.TorusGeometry(0.175, 0.022, 10, 40), cx, cy, wz + 0.04), ST_PAL.hqTrim, "brass");
    B.add(put(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 40).rotateX(Math.PI / 2), cx, cy, wz + 0.02), "#3a2a30", "paint");
    const cf = mk(new THREE.CircleGeometry(0.165, 40), texMat(clockTex(), 0.3), false); cf.position.set(cx, cy, wz + 0.042); b.add(cf);
    B.add(put(rbox(0.018, 0.09, 0.006, 0.003), cx - 0.03, cy + 0.03, wz + 0.05, 0, 0, 0.9), "#241726", "paint");     // the hour hand
    B.add(put(rbox(0.014, 0.13, 0.006, 0.003), cx + 0.045, cy + 0.045, wz + 0.054, 0, 0, -0.75), "#241726", "paint");  // the minute hand
    B.add(sph(0.014, cx, cy, wz + 0.06), ST_PAL.hqTrim, "brass");
    this.second = mk(new THREE.PlaneGeometry(0.008, 0.15).translate(0, 0.055, 0), hotMat("#e8303a", 0.9), false); this.second.position.set(cx, cy, wz + 0.058); b.add(this.second);
    // the coat hook + the guard's spare cap (right wall area, below the clock)
    const hx = BR_X1 - 0.45, hy = 1.72;
    B.add(put(rbox(0.12, 0.05, 0.02, 0.01), hx, hy + 0.04, wz + 0.02), ST_PAL.hqTrim, "brass");
    B.add(sph(0.024, hx, hy + 0.035, wz + 0.07), ST_PAL.hqTrim, "brass");
    B.add(sph(0.12, hx, hy - 0.04, wz + 0.1, 1, 0.55, 1, 24), ST_PAL.guardCap, "paint");                          // the cap crown
    B.add(put(new THREE.CylinderGeometry(0.11, 0.13, 0.02, 24, 1, false, -Math.PI / 2, Math.PI), hx, hy - 0.08, wz + 0.12), "#141a3a", "gloss");   // the peak
    B.add(sph(0.022, hx, hy - 0.03, wz + 0.215, 1, 1, 0.4, 12), ST_PAL.badge, "gloss");                           // the plain badge
    B.build(b);
  }

  // ======================================================== THE VAGUE SHAPES (shot 4)
  private buildShapes(b: THREE.Group) {
    // THE COAT RACK: a heavy round foot, a pole, shoulder hooks; a long trench coat on the hooks + a round bowler on top
    this.coat = new THREE.Group(); this.coat.position.set(...SHAPE_C.coat); this.coat.visible = false; b.add(this.coat);
    const C = new Batch(0.2);
    C.add(cylY(0.2, 0.05, 0, 0.025, 0, 24, 0.24), "#3a2a22", "paint");
    C.add(cylY(0.025, 1.72, 0, 0.88, 0, 10), "#5a3a26", "paint");
    C.add(sph(0.04, 0, 1.76, 0), "#5a3a26", "paint");
    C.add(lathe([[0.001, 1.62], [0.12, 1.6], [0.25, 1.52], [0.27, 1.4], [0.28, 0.95], [0.32, 0.5], [0.3, 0.47], [0.001, 0.47]], 30).scale(1, 1, 0.55), "#b88a52", "paint");   // the coat
    C.add(put(rbox(0.05, 0.9, 0.04, 0.02), 0, 1.0, 0.15), "#8a6232", "paint");                                       // the front seam / belt line
    C.add(put(rbox(0.5, 0.06, 0.2, 0.02), 0, 1.05, 0), "#8a6232", "paint");                                          // the belt
    for (const s of [-1, 1]) C.add(put(rbox(0.1, 0.62, 0.12, 0.05), s * 0.31, 1.18, 0, 0, 0, s * 0.06), "#a87a46", "paint");   // the hanging sleeves
    C.add(put(new THREE.TorusGeometry(0.11, 0.035, 8, 20), 0, 1.6, 0.02, Math.PI / 2, 0, 0), "#a87a46", "paint");   // the collar
    C.add(sph(0.14, 0, 1.86, 0, 1, 0.85, 1, 24), "#2a2a30", "paint");                                                // the bowler crown
    C.add(cylY(0.22, 0.02, 0, 1.79, 0, 28), "#2a2a30", "paint");                                                    // the brim
    C.add(cylY(0.142, 0.025, 0, 1.815, 0, 28), "#6a3a3a", "paint");                                                 // the band
    C.build(this.coat);
    // THE FACE POSTER on a little A-frame standee, hinged at its foot (springs up)
    this.poster = new THREE.Group(); this.poster.position.set(SHAPE_C.poster[0], SHAPE_C.poster[1] - 0.8, SHAPE_C.poster[2]); this.poster.visible = false; b.add(this.poster);
    this.posterHinge = new THREE.Group(); this.poster.add(this.posterHinge);
    const P = new Batch(0.2), pw = 0.9, ph = 1.12;
    P.add(put(rbox(pw + 0.08, ph + 0.08, 0.04, 0.02), 0, 0.12 + ph / 2, -0.03), "#f4ecd8", "paint");
    for (const s of [-1, 1]) P.add(rod3([s * 0.36, 0.14, -0.05], [s * 0.42, 0.0, -0.45], 0.022, 8), "#8a5a32", "paint");   // the back struts
    P.build(this.posterHinge);
    const pf = mk(new THREE.PlaneGeometry(pw, ph), texMat(posterTex(), 0.35), false); pf.position.set(0, 0.12 + ph / 2, -0.008); this.posterHinge.add(pf);
  }

  // ======================================================== THE LAB dressing
  private buildLab(l: THREE.Group) {
    const B = new Batch(0.16);
    // the testers' stools: round seats, four splayed legs, a foot ring
    for (const S of TESTER_SEATS) {
      const sy = S[1] - 0.07, x = S[0], z = S[2];
      B.add(cylY(0.17, 0.05, x, sy, z, 28, 0.16), "#2ab0a8", "gloss");
      for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; B.add(rod3([x + Math.cos(a) * 0.1, sy - 0.02, z + Math.sin(a) * 0.1], [x + Math.cos(a) * 0.19, 0.01, z + Math.sin(a) * 0.19], 0.012, 8), "#c8ccd4", "chrome"); }
      B.add(put(new THREE.TorusGeometry(0.15, 0.01, 6, 28), x, 0.2, z, Math.PI / 2, 0, 0), "#c8ccd4", "chrome");
    }
    // the white trolley (back right) with round flasks + beakers + a clipboard
    const tx = 2.45, tz = LAB_BACK_Z + 0.55, ty = 0.86;
    B.add(put(rbox(0.7, 0.04, 0.45, 0.015), tx, ty, tz), "#fafaf6", "gloss");
    B.add(put(rbox(0.66, 0.035, 0.41, 0.015), tx, 0.3, tz), "#fafaf6", "gloss");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.add(cylY(0.015, ty, tx + sx * 0.31, ty / 2, tz + sz * 0.19, 8), "#c8ccd4", "chrome"); B.add(sph(0.03, tx + sx * 0.31, 0.03, tz + sz * 0.19), "#3a3a44", "rubber"); }
    const flask = (x: number, z: number, r: number, col: string) => {
      B.add(sph(r, x, ty + 0.02 + r, z, 1, 1, 1, 20), "#e8f6ff", "gloss");
      B.add(sph(r * 0.86, x, ty + 0.02 + r * 0.92, z + 0.004, 1, 0.75, 1, 20), col, "gloss");
      B.add(cylY(r * 0.3, r * 1.1, x, ty + 0.02 + r * 2.4, z, 12), "#e8f6ff", "gloss");
      B.add(cylY(r * 0.36, r * 0.25, x, ty + 0.02 + r * 3.0, z, 12), "#c8945a", "paint");
    };
    flask(tx - 0.2, tz + 0.05, 0.08, "#ff6a9a"); flask(tx + 0.02, tz - 0.06, 0.065, "#5ac0ff"); flask(tx + 0.22, tz + 0.08, 0.055, "#8ae05a");
    for (const [x, z, col] of [[tx - 0.05, tz + 0.15, "#ffd23a"], [tx + 0.2, tz - 0.12, "#c08aff"]] as const) {
      B.add(lathe([[0.001, 0], [0.045, 0], [0.05, 0.12], [0.055, 0.125], [0.045, 0.125], [0.04, 0.01], [0.001, 0.01]], 20).translate(x, ty + 0.02, z), "#e8f6ff", "gloss");
      B.add(cylY(0.042, 0.07, x, ty + 0.055, z, 20), col, "gloss");
    }
    B.add(put(rbox(0.24, 0.32, 0.015, 0.01), tx - 0.05, 0.3 + 0.03, tz, -Math.PI / 2 + 0.05, 0, 0.3), "#8a5a32", "paint");   // a clipboard on the low shelf
    // the potted round-leaf plant (back-left corner)
    const px = -2.62, pz = LAB_BACK_Z + 0.32;
    B.add(lathe([[0.001, 0], [0.15, 0], [0.19, 0.4], [0.21, 0.4], [0.21, 0.44], [0.001, 0.44]], 24).translate(px, 0, pz), "#fafaf6", "gloss");
    for (let k = 0; k < 9; k++) { const a = k * 2.4, r = 0.1 + 0.08 * (k % 3); B.add(sph(0.11, px + Math.cos(a) * r, 0.6 + 0.12 * (k % 4), pz + Math.sin(a) * r, 1, 0.75, 1, 14), k % 2 ? "#4a9a5a" : "#5ab86a", "paint"); }
    // the wall chart (right of the bar meter)
    B.add(put(rbox(0.54, 0.415, 0.02, 0.01), 1.55, 2.25, LAB_BACK_Z + 0.012), "#3a8a7a", "paint");
    B.build(l);
    const ch = mk(new THREE.PlaneGeometry(0.5, 0.375), texMat(chartTex(), 0.25), false); ch.position.set(1.55, 2.25, LAB_BACK_Z + 0.024); l.add(ch);
    const sh = mk(new THREE.PlaneGeometry(0.2, 0.25), texMat(sheetTex(0), 0.2), false); sh.position.set(tx - 0.05, 0.36, tz); sh.rotation.set(-Math.PI / 2 + 0.05, 0, 0.3); l.add(sh);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place !== "brain") return;
    this.second.rotation.z = -Math.floor(f / FPS) * (Math.PI / 30);
    // THE COAT RACK slides in from the right (k), away to the right (out)
    const C = shapeAt(id, t, "coat");
    this.coat.visible = id === 4 && C.k > 0.001 && C.out < 0.999;
    this.coat.position.x = SHAPE_C.coat[0] + 1.1 * (1 - C.k) + 1.1 * C.out;
    // THE POSTER springs up from flat (hinged at its foot; a spring overshoot wobble)
    const s0 = SHAPE_F.poster - 6, P = shapeAt(id, t, "poster"), sp = f < s0 ? 0 : spring(f, s0, 0.6, 3);
    this.poster.visible = id === 4 && P.k > 0.001;
    this.posterHinge.rotation.x = -(Math.PI / 2) * (1 - Math.min(1.15, sp));
    void clamp01; void boxG;
  }
}
