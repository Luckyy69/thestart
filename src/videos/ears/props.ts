// OWNER: agent b (interior / props). The FURNITURE of "Ears" (3D, lit by world, ink-outlined):
//   BATH: THE VANITY (VANITY_X0..X1, front VANITY_Z1, top VANITY_TOP: a honey-wood cabinet with two rounded doors + round cream knobs (flat
//     discs), a cream counter slab) + THE BASIN (BASIN_C, BASIN_R: a round white bowl sunk in the counter + a LOW FLAT ROUND mixer puck behind
//     it: NO spout, NO tap stick), a coral TOWEL folded on the counter's right end (a soft rounded slab), a little round soap dish + a cute
//     round plant pot on the counter. Nothing stick-, knob- or tube-shaped at BEAN's belly / hip height (he stands in front of the vanity's
//     left half: its doors are plain, the knobs flat discs).
//   CLINIC: THE CABINET (CABINET_C, CABINET_W x CABINET_D, top CABINET_TOP: a cream rounded cabinet with drawers + flat round pulls), a padded
//     EXAM BENCH against the back wall behind the queue (a low cosy mint cushion slab on a solid plinth: no legs, no stirrups), a round stool
//     (a solid drum, no legs), a little round side plant. Keep THE MEASURE SPOT + the queue line clear.
//   PORCH: THE ROCKING CHAIR (ROCKER_C, seat SEAT_Y, HIGH arm tops CHAIR_ARM_Y = grandpa's chest-height rests: chunky honey wood, a coral seat
//     cushion + a back cushion, two WIDE curved rockers on the deck; NO thin spindles in front of grandpa's belly: the front of the seat is a
//     solid apron); it TILTS with story rockAt about the rockers' contact (cast tilts grandpa with it). A little round side table (a solid drum)
//     with a cosy mug-free plant + a folded blanket on the deck screen-left.
// BUILD (agent b): soft rounded slabs (body_ea_kit rboxGeo: rounded in the front view), honey-wood grain maps (body_ea_art woodTex), lathed
//   bowls / pots / drums. THE VANITY: a 4-door honey-wood cabinet on a dark recessed toe-kick, plain rounded door panels, FLAT disc knobs high
//   on the doors (above BEAN's hips), a cream counter slab; the basin = a shallow lathed white bowl on the counter (reads sunk) with a drain
//   dot; the mixer = a low flat puck (no spout, no lever). THE CLINIC: the cabinet = a cream rounded body on a dark plinth, a mint top, 3
//   drawers with flat mint disc pulls; THE EXAM BENCH (x 0.3..1.2, z -1.6..-1.3: behind QUEUE[1] / [2], clear of [3] / [4] + the shuffle) =
//   a solid plinth + a mint cushion + a cream pillow; the stool (a solid drum + cushion) and a plant in the screen-left corner.
//   THE ROCKER (local to ROCKER_C, the deck contact at y 0): two wide curved rockers (an extruded arc band, radius 1.1), two SOLID side panels
//   (no spindles) carrying the HIGH rounded arm tops (top = CHAIR_ARM_Y), a seat slab + a solid front apron (z +0.255), a tall rounded back
//   panel tilted back + a coral back cushion, the coral seat cushion (top = SEAT_Y). It tilts with rockAt about its group origin (the contact).
//   Side table + plant (screen-left of the chair, off the meme framing) + a folded check blanket on the deck.
import * as THREE from "three";
import { SHOTS, BATH, CLINIC, PORCH, EA_PAL, VANITY_X0, VANITY_X1, VANITY_Z1, VANITY_TOP, BA_BACK_Z, BASIN_C, BASIN_R, CABINET_C, CABINET_W, CABINET_D, CABINET_TOP,
  CL_BACK_Z, ROCKER_C, SEAT_Y, CHAIR_ARM_Y, rockAt, Place } from "./story";
import { colMat, texMat, mk, lathe } from "./body_dm_kit";
import { rboxGeo } from "./body_ea_kit";
import { woodTex, checkTex } from "./body_ea_art";

const P = EA_PAL;
const POT = "#e08a5a", SOAP = "#c8b8f0";
/** a rounded slab w x h x d centred on (x, y, z) */
const slab = (parent: THREE.Object3D, mat: THREE.Material, w: number, h: number, d: number, r: number, x: number, y: number, z: number, b = 0.012, shadow = true) => {
  const m = mk(rboxGeo(w, h, d, r, Math.min(b, d / 2 - 0.001, r)), mat, shadow); m.position.set(x, y, z); parent.add(m); return m;
};
/** a flat disc knob / pull facing +z */
const disc = (parent: THREE.Object3D, hex: string, r: number, x: number, y: number, z: number) => {
  const m = mk(lathe([[0, 0], [r, 0], [r, 0.006], [r * 0.8, 0.012], [0, 0.012]], 24), colMat(hex), false); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); parent.add(m); return m;
};
/** a cute round potted plant (pot 0 .. 0.105, leaf balls above), scaled by s */
const plant = (parent: THREE.Object3D, x: number, y: number, z: number, s = 1) => {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  g.add(mk(lathe([[0, 0], [0.05, 0], [0.065, 0.085], [0.072, 0.09], [0.072, 0.105], [0.06, 0.105], [0, 0.1]], 28), colMat(POT)));
  const leafM = colMat(P.leaf, {}, 0.15), leafDk = colMat(P.leafDk, {}, 0.15);
  const balls: [number, number, number, number, THREE.Material][] = [[0, 0.17, 0, 0.065, leafM], [-0.045, 0.145, 0.02, 0.045, leafDk], [0.05, 0.15, 0.015, 0.047, leafM], [0.01, 0.215, -0.01, 0.045, leafDk]];
  for (const [lx, ly, lz, r, m] of balls) { const b = mk(new THREE.SphereGeometry(r, 18, 12), m); b.position.set(lx, ly, lz); g.add(b); }
  return g;
};

export class Props {
  root = new THREE.Group();
  private bath = new THREE.Group(); private clinic = new THREE.Group(); private porch = new THREE.Group(); private rocker = new THREE.Group();
  constructor() {
    this.bath.position.set(...BATH); this.clinic.position.set(...CLINIC); this.porch.position.set(...PORCH);
    this.root.add(this.bath, this.clinic, this.porch);
    this.buildBath(); this.buildClinic(); this.buildPorch();
  }
  private buildBath() {
    const B = this.bath;
    const wood = texMat(woodTex(P.vanity, P.vanityDk), 0.12), woodDk = colMat(P.vanityDk);
    const vw = VANITY_X1 - VANITY_X0, vd = VANITY_Z1 - BA_BACK_Z, vx = (VANITY_X0 + VANITY_X1) / 2, vz = (VANITY_Z1 + BA_BACK_Z) / 2;
    const ctrH = 0.045, bodyH = VANITY_TOP - ctrH;
    // toe-kick + body + counter
    slab(B, woodDk, vw - 0.06, 0.08, vd - 0.06, 0.01, vx, 0.04, vz - 0.03, 0.005);
    slab(B, wood, vw, bodyH - 0.07, vd, 0.03, vx, 0.07 + (bodyH - 0.07) / 2, vz, 0.015);
    slab(B, colMat(P.counter, {}, 0.18), vw + 0.05, ctrH, vd + 0.05, 0.02, vx, bodyH + ctrH / 2, vz + 0.015, 0.01);
    // 4 plain rounded door panels + FLAT disc knobs (high, above BEAN's hips)
    const n = 4, gap = 0.035, dw = (vw - 0.08 - gap * (n - 1)) / n, dh = bodyH - 0.07 - 0.09, dy = 0.07 + 0.045 + dh / 2;
    for (let i = 0; i < n; i++) {
      const x = VANITY_X0 + 0.04 + dw / 2 + i * (dw + gap);
      slab(B, wood, dw, dh, 0.022, 0.04, x, dy, VANITY_Z1 + 0.011, 0.007, false);
      slab(B, woodDk, dw - 0.08, dh - 0.08, 0.008, 0.03, x, dy, VANITY_Z1 + 0.024, 0.003, false);
      disc(B, P.counter, 0.026, x + (i % 2 ? -1 : 1) * (dw / 2 - 0.06), dy + dh / 2 - 0.07, VANITY_Z1 + 0.024);
    }
    // THE BASIN: a shallow white bowl on the counter (reads sunk) + a drain dot; the LOW FLAT mixer puck behind it (no spout)
    const R = BASIN_R;
    const bowl = mk(lathe([[0, 0.006], [R * 0.55, 0.01], [R * 0.85, 0.024], [R * 0.97, 0.034], [R + 0.014, 0.034], [R + 0.018, 0.02], [R + 0.014, 0]], 56), colMat(P.basin, { side: THREE.DoubleSide }, 0.2));
    bowl.position.set(BASIN_C[0], VANITY_TOP, BASIN_C[2]); B.add(bowl);
    const drain = mk(new THREE.CircleGeometry(0.022, 24), colMat(P.basinDk), false); drain.rotation.x = -Math.PI / 2; drain.position.set(BASIN_C[0], VANITY_TOP + 0.0075, BASIN_C[2]); B.add(drain);
    const mixer = mk(lathe([[0, 0], [0.05, 0], [0.05, 0.018], [0.04, 0.028], [0, 0.028]], 32), colMat(P.basinDk)); mixer.position.set(BASIN_C[0], VANITY_TOP, BA_BACK_Z + 0.075); B.add(mixer);
    const mixTop = mk(lathe([[0, 0], [0.028, 0], [0.028, 0.006], [0, 0.008]], 24), colMat(P.basin)); mixTop.position.set(BASIN_C[0], VANITY_TOP + 0.028, BA_BACK_Z + 0.075); B.add(mixTop);
    // THE TOWEL: two folded coral layers + a cream band
    const tx = VANITY_X1 - 0.21, tz = -1.24, tm = colMat(P.towel, {}, 0.15);
    slab(B, tm, 0.32, 0.05, 0.23, 0.024, tx, VANITY_TOP + 0.025, tz, 0.012);
    slab(B, tm, 0.3, 0.045, 0.22, 0.022, tx + 0.006, VANITY_TOP + 0.072, tz - 0.004, 0.012);
    slab(B, colMat(P.teeStripe), 0.301, 0.014, 0.222, 0.006, tx + 0.006, VANITY_TOP + 0.072, tz - 0.004, 0.004, false);
    // the soap dish + a soap bar, the little plant pot
    const dish = mk(lathe([[0, 0], [0.05, 0], [0.065, 0.014], [0.068, 0.018], [0.06, 0.016], [0, 0.008]], 28), colMat(P.basin)); dish.scale.set(1, 1, 0.72); dish.position.set(-0.08, VANITY_TOP, -1.32); B.add(dish);
    slab(B, colMat(SOAP, {}, 0.2), 0.07, 0.026, 0.045, 0.012, -0.08, VANITY_TOP + 0.024, -1.32, 0.008, false);
    plant(B, -1.35, VANITY_TOP, -1.3, 1.0); // the counter's left end (beside the cake), clear of BEAN's hands in C1hook
  }
  private buildClinic() {
    const C = this.clinic;
    // THE CABINET: cream body on a dark plinth, a mint top, 3 drawers with flat mint pulls
    const cx = CABINET_C[0], cz = CABINET_C[2], top = CABINET_TOP;
    slab(C, colMat(P.cabinetDk), CABINET_W - 0.05, 0.06, CABINET_D - 0.05, 0.01, cx, 0.03, cz - 0.01, 0.005);
    slab(C, colMat(P.cabinet, {}, 0.12), CABINET_W, top - 0.1, CABINET_D, 0.035, cx, 0.06 + (top - 0.1) / 2, cz, 0.015);
    slab(C, colMat(P.doc, {}, 0.12), CABINET_W + 0.03, 0.04, CABINET_D + 0.03, 0.02, cx, top - 0.02, cz, 0.01);
    const dh = (top - 0.1 - 0.08) / 3;
    for (let i = 0; i < 3; i++) {
      const y = 0.06 + 0.03 + dh / 2 + i * (dh + 0.01);
      slab(C, colMat(P.cabinet, {}, 0.18), CABINET_W - 0.07, dh - 0.01, 0.02, 0.025, cx, y, cz + CABINET_D / 2 + 0.01, 0.006, false);
      disc(C, P.docDk, 0.024, cx, y, cz + CABINET_D / 2 + 0.02);
    }
    // THE EXAM BENCH (behind QUEUE[1] / [2]): a solid plinth + a mint cushion + a cream pillow
    const bx = 0.75, bz = CL_BACK_Z + 0.16;
    slab(C, colMat(P.cabinetDk), 0.9, 0.3, 0.26, 0.03, bx, 0.15, bz, 0.01);
    slab(C, colMat(P.doc, {}, 0.14), 0.96, 0.11, 0.3, 0.05, bx, 0.355, bz, 0.03);
    const pil = mk(new THREE.SphereGeometry(0.1, 24, 14), colMat(P.coat, {}, 0.2)); pil.scale.set(1.15, 0.45, 0.9); pil.position.set(bx + 0.33, 0.44, bz); C.add(pil);
    // the stool (a solid drum + cushion) + a corner plant
    const stool = mk(lathe([[0, 0], [0.17, 0], [0.17, 0.4], [0, 0.4]], 36), colMat(P.cabinetDk)); stool.position.set(-1.9, 0, -0.5); C.add(stool);
    const cush = mk(lathe([[0, 0], [0.18, 0], [0.185, 0.03], [0.16, 0.06], [0, 0.065]], 36), colMat(P.doc)); cush.position.set(-1.9, 0.4, -0.5); C.add(cush);
    plant(C, -1.95, 0, -1.32, 2.4);
  }
  private buildPorch() {
    const R = this.rocker; R.position.set(ROCKER_C[0], 0, ROCKER_C[2]); this.porch.add(R);
    const wood = texMat(woodTex(P.rocker, P.rockerDk), 0.12), woodDk = colMat(P.rockerDk), cush = colMat(P.rockCush, {}, 0.15);
    // two WIDE curved rockers (an arc band in z-y, extruded along x)
    const Rr = 1.1, half = 0.44, th = 0.055;
    const yb = (z: number) => Rr - Math.sqrt(Rr * Rr - z * z);
    const rs = new THREE.Shape();
    rs.moveTo(-half, yb(-half));
    for (let k = 1; k <= 24; k++) { const z = -half + (2 * half * k) / 24; rs.lineTo(z, yb(z)); }
    for (let k = 24; k >= 0; k--) { const z = -half + (2 * half * k) / 24; rs.lineTo(z, yb(z) + th); }
    rs.closePath();
    const rg = new THREE.ExtrudeGeometry(rs, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 }); rg.translate(0, 0, -0.025); rg.rotateY(-Math.PI / 2);
    for (const s of [-1, 1]) { const m = mk(rg, woodDk); m.position.x = s * 0.29; R.add(m); }
    // two SOLID side panels (no spindles) carrying the HIGH arm tops
    const armTop = CHAIR_ARM_Y, z0 = -0.24, z1 = 0.24, y0 = 0.05, y1 = armTop - 0.05, rr = 0.06, sp = new THREE.Shape();
    sp.moveTo(z0, y0); sp.lineTo(z1, y0); sp.lineTo(z1, y1 - rr); sp.quadraticCurveTo(z1, y1, z1 - rr, y1); sp.lineTo(z0 + rr, y1); sp.quadraticCurveTo(z0, y1, z0, y1 - rr); sp.closePath();
    const sg = new THREE.ExtrudeGeometry(sp, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 }); sg.translate(0, 0, -0.0225); sg.rotateY(-Math.PI / 2);
    for (const s of [-1, 1]) {
      const m = mk(sg, wood); m.position.x = s * 0.31; R.add(m);
      slab(R, wood, 0.1, 0.05, 0.62, 0.022, s * 0.31, armTop - 0.025, 0.03, 0.01);
    }
    // the seat slab + the solid front apron
    slab(R, wood, 0.6, 0.05, 0.52, 0.02, 0, SEAT_Y - 0.075, 0, 0.01);
    slab(R, wood, 0.62, SEAT_Y - 0.11, 0.045, 0.04, 0, 0.06 + (SEAT_Y - 0.11) / 2, 0.255, 0.012);
    // the tall rounded back panel (tilted back) + the coral back cushion
    const back = new THREE.Group(); back.position.set(0, SEAT_Y - 0.05, -0.25); back.rotation.x = -0.12; R.add(back);
    slab(back, wood, 0.6, 0.72, 0.05, 0.14, 0, 0.36, 0, 0.012);
    slab(back, cush, 0.5, 0.5, 0.07, 0.12, 0, 0.32, 0.055, 0.03);
    // the coral seat cushion (top = SEAT_Y)
    slab(R, cush, 0.54, 0.05, 0.47, 0.025, 0, SEAT_Y - 0.025, 0.01, 0.02);
    // side table (a solid drum) + plant, a folded check blanket on the deck (screen-left)
    const T = this.porch;
    const tbl = mk(lathe([[0, 0], [0.15, 0], [0.13, 0.03], [0.13, 0.46], [0.2, 0.47], [0.2, 0.5], [0, 0.5]], 36), wood); tbl.position.set(-0.85, 0, -0.1); T.add(tbl);
    plant(T, -0.85, 0.5, -0.1, 1.2);
    const blanket = texMat(checkTex("#b8a8e8", "#fff4dc"), 0.12);
    slab(T, blanket, 0.42, 0.06, 0.3, 0.03, -1.3, 0.03, 0.45, 0.02);
    slab(T, blanket, 0.4, 0.055, 0.28, 0.027, -1.29, 0.088, 0.44, 0.02);
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    const place: Place = SHOTS[id - 1].place;
    this.bath.visible = place === "bath"; this.clinic.visible = place === "clinic"; this.porch.visible = place === "porch";
    if (place === "porch") this.rocker.rotation.x = rockAt(t);
  }
}
