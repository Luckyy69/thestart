// OWNER: agent b (interior / props + overlays). The FURNITURE of "Planefood", pure functions of (id, t). The spec (lead):
//   THE CABIN (shots 1, 3, 5, local to CABIN; loop-safe):
//     BEAN'S SEAT (SEAT_X0..SEAT_X1 in x, cushion top SEAT_Y, back top SEATBACK_Y, armrests ARMREST_Y; just behind his card plane BEAN_CARD_Z):
//     a GENERIC economy seat: a padded back with rounded shoulders (seat), a lighter quilted lower-back pad, a cream headrest cover (seatHead)
//     flat on the back, a thick cushion, CHUNKY padded armrests on SOLID side panels (never sticks or knobs at his hips), a solid skirt to the
//     carpet (no legs); NO logos, NO text. The SEATBELT is drawn on BEAN's card (cast). The seat BEYOND THE AISLE (x 1.54..2.16: one empty
//     seat of the same build in BEAN's row, clear of the cart + crew at CART_STOP / CREW_C). (No seat AHEAD: it would sit between him and
//     every lens; the tray table hangs from it out of frame.) THE TRAY TABLE (TRAY_C its top centre at chest height TRAY_Y, TRAY_W x TRAY_D):
//     a solid grey-cream slab with soft rounded edges, a darker front edge, a moulded recess + the moulded CUP RING at CUP_REST (the juice
//     glass stands there 678+: cast's); NOTHING below it. THE SAD MEAL (MEAL_C, MEAL_W x MEAL_D): a grey airline box with low walls + a
//     divider: the MAIN (a lumpy grey mush heap, its foil lid half PEELED back, tilted up behind it), a pale bread
//     ROLL (back-right), a wobbly grey PUDDING cup (front-right), a tiny TOMATO half (front-left, red with a green leaf star; no stem).
//     The DENT: one scoop is missing from the mush on EVERY frame (the bite on his fork at frame 0 = 824); nothing on the meal moves while
//     his hands are busy elsewhere (so followAt.reset needs no meal change: loop-safe by construction).
//   THE FLAVOUR CLUB (shots 2, 4, local to TRAY): THE GIANT MEAL as a landscape on the tray top (all soft, round, cartoon): the lumpy grey
//     MUSH hill (MUSH_C, kept BEHIND the meter: its lumps sit back-left of METER_C), the giant golden-pale BREAD-ROLL dome (ROLL_C, a
//     golden crust cap), the wobbly PUDDING cup (PUD_C, a plain cup + a grey dome that jiggles), THE TOMATO half in its little cream bowl
//     (TOMATO_C: savory's home, a glossy red dome with a green leaf star), a few soft crumbs. Shot 4: everything wobbles softly with
//     ringsAt.hit (t-based: cuts both sides). Shot 2: a slow idle jiggle on the pudding only.
// Rules: nothing pops; no words; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-shaped anywhere; nothing at
// BEAN's belly height that reads as a stick or knob.
import * as THREE from "three";
import {
  SHOTS, CABIN, TRAY, Place, PF_PAL, SEAT_X0, SEAT_X1, SEAT_Y, SEATBACK_Y, ARMREST_Y, BEAN_CARD_Z, TRAY_C, TRAY_W, TRAY_D, MEAL_C,
  MEAL_W, MEAL_D, CUP_REST, MUSH_C, ROLL_C, PUD_C, TOMATO_C, METER_C, METER_R, GROUND_Y, ringsAt, flavourAt,
} from "./story";
import { Batch, T, rbox, sph, ringY, lathe, hsh } from "./body_pf_kit";

const P = PF_PAL;
const C = { seatHi: "#6e96d6", seatQuilt: "#6a90d0", trayHi: "#e6e2da", tomato: "#e8402a", leaf: "#5ab84a", bowl: "#f4ecdc", bowlDk: "#d8ccb4",
  crumb: "#e0c898", rollTop: "#e8c48a", cupWhite: "#eeeae4", foil: "#c6ccd6" };

// ================= THE CABIN =================
/** one generic economy seat: centre x, back plane z, width w */
const seat = (B: Batch, cx: number, z: number, w: number) => {
  const backH = SEATBACK_Y - SEAT_Y + 0.08, by = SEAT_Y - 0.08 + backH / 2;
  B.add(T(rbox(w, backH, 0.18, 0.1, 4), cx, by, z - 0.04), P.seat, "soft");                                      // the back
  B.add(T(rbox(w * 0.84, (SEATBACK_Y - SEAT_Y) * 0.46, 0.05, 0.06, 4), cx, SEAT_Y + 0.27, z + 0.065), C.seatQuilt, "soft"); // the lower pad
  B.add(T(rbox(w * 0.9, 0.27, 0.05, 0.07, 4), cx, SEATBACK_Y - 0.17, z + 0.065), P.seatHead, "soft");           // the headrest cover
  B.add(T(rbox(w * 0.98, 0.15, 0.5, 0.07, 4), cx, SEAT_Y - 0.075, z + 0.3), P.seat, "soft");                     // the cushion
  B.add(T(rbox(w * 0.96, SEAT_Y - 0.15, 0.46, 0.05), cx, (SEAT_Y - 0.15) / 2, z + 0.28), P.seatDk, "soft");      // the skirt (solid)
  for (const s of [-1, 1]) {
    const ax = cx + s * (w / 2 + 0.045);
    B.add(T(rbox(0.1, 0.09, 0.5, 0.045), ax, ARMREST_Y, z + 0.27), P.seatDk, "soft");                             // the armrest pad
    B.add(T(rbox(0.07, ARMREST_Y - 0.04, 0.42, 0.03), ax, (ARMREST_Y - 0.04) / 2, z + 0.25), P.seatDk, "soft");   // its solid side panel
  }
};

/** the meal's mush lumps (local to the box centre): [x, y, z, r, sx, sy, sz]; the scoops that go (index order) */
const LUMPS: [number, number, number, number, number, number, number][] = [
  [-0.05, 0.04, 0.03, 0.036, 1.1, 0.85, 1], [-0.07, 0.05, -0.02, 0.042, 1.15, 0.9, 1], [-0.11, 0.04, 0.0, 0.036, 1, 0.85, 1],
  [-0.03, 0.04, -0.035, 0.034, 1.1, 0.8, 1], [-0.12, 0.038, 0.045, 0.03, 1, 0.8, 1],
];
/** how many scoops are gone at f: always the one on his fork at frame 0 (loop-safe) */
const scoopsAt = (_f: number) => 1;

class SadMeal {
  root = new THREE.Group();
  lumps: THREE.Group[] = [];
  constructor() {
    const [mx, my, mz] = MEAL_C, W = MEAL_W, D = MEAL_D, B = new Batch(0.24), Bf = new Batch(0.3);
    this.root.position.set(mx, my, mz);
    // the box: a base + low walls + a divider (main | roll / pudding)
    B.add(T(rbox(W, 0.016, D, 0.006), 0, 0.008, 0), P.mealBox, "paint");
    const wh = 0.034, wt = 0.012;
    for (const s of [-1, 1]) {
      B.add(T(rbox(W, wh, wt, 0.005), 0, wh / 2, s * (D / 2 - wt / 2)), P.mealBox, "paint");
      B.add(T(rbox(wt, wh, D, 0.005), s * (W / 2 - wt / 2), wh / 2, 0), P.mealBox, "paint");
    }
    const dx = W * 0.12;
    B.add(T(rbox(wt * 0.8, wh * 0.9, D - 0.01, 0.004), dx, wh * 0.45, 0), P.mealBox, "paint");
    B.add(T(rbox(W / 2 - dx - 0.01, wh * 0.8, wt * 0.8, 0.004), (dx + W / 2) / 2, wh * 0.4, 0.01), P.mealBox, "paint");
    // the foil lid: half peeled back, a crinkled sheet standing up behind the main (hinged on the back wall)
    const lid = rbox(W / 2 + dx - 0.02, 0.006, D * 0.5, 0.003, 2);
    lid.translate(0, 0, -D * 0.25); lid.applyMatrix4(new THREE.Matrix4().makeRotationX(0.3));
    Bf.add(T(lid, (dx - W / 2) / 2, wh, -D / 2 + 0.01), C.foil, "gloss");
    Bf.add(T(rbox(0.03, 0.004, D * 0.2, 0.002), (dx - W / 2) / 2 + 0.04, wh + 0.002, -D * 0.38), C.foil, "gloss"); // a torn foil scrap
    // the bread roll (back-right)
    const rx = (dx + W / 2) / 2 + 0.005, rz = -D * 0.24;
    B.add(sph(0.045, rx, 0.03, rz, 1.25, 0.72, 0.9), P.roll, "soft");
    // the pudding cup (front-right): a plain cup + a wobbly grey top
    const px = rx, pz = D * 0.24;
    B.add(lathe([[0.001, 0], [0.034, 0], [0.04, 0.045], [0.043, 0.047], [0.001, 0.047]], 28).translate(px, 0.016, pz), C.cupWhite, "gloss");
    B.add(sph(0.036, px, 0.064, pz, 1, 0.42, 1), P.pud, "gloss");
    // the tiny tomato half (front-left) with a green leaf star (no stem)
    const tx = -W / 2 + 0.05, tz = D / 2 - 0.05;
    B.add(sph(0.026, tx, 0.016, tz, 1, 0.75, 1, 20), C.tomato, "gloss");
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; B.add(sph(0.008, tx + Math.cos(a) * 0.009, 0.036, tz + Math.sin(a) * 0.009, 1.6, 0.4, 0.8), C.leaf, "soft"); }
    B.build(this.root); Bf.build(this.root);
    // the mush heap: lumps as separate groups (the scoops shrink away)
    const base = new Batch(0.22);
    base.add(sph(0.07, -0.07, 0.018, 0, 1.2, 0.42, 1.1), P.mush, "soft");
    base.build(this.root);
    for (const [x, y, z, r, sx, sy, sz] of LUMPS) {
      const g = new THREE.Group(), L = new Batch(0.22);
      L.add(sph(r, 0, 0, 0, sx, sy, sz), P.mush, "soft");
      L.build(g); g.position.set(x, y, z); this.root.add(g); this.lumps.push(g);
    }
  }
  update(f: number) {
    const n = scoopsAt(f);
    this.lumps.forEach((g, i) => {
      // lump 0 is the frame-0 bite, lumps 1 + 2 are spare scoops (each shrinks to a shallow dent, never vanishes in a frame)
      const gone = i === 0 ? Math.min(1, n) : i <= 2 ? Math.max(0, Math.min(1, n - i)) : 0;
      const s = 1 - 0.75 * gone;
      g.scale.set(s, s * 0.8 + 0.2 * (1 - gone), s);
    });
  }
}

const cabin = (g: THREE.Group) => {
  const B = new Batch(0.22);
  const cx = (SEAT_X0 + SEAT_X1) / 2, w = SEAT_X1 - SEAT_X0, z = BEAN_CARD_Z - 0.18;
  seat(B, cx, z, w);
  // the seat beyond the aisle (BEAN's row; empty; clear of the crew blob)
  seat(B, 1.85, z, 0.62);
  // THE TRAY TABLE: a solid slab, a darker front edge, a moulded recess, the cup ring
  const [tx, ty, tz] = TRAY_C;
  B.add(T(rbox(TRAY_W, 0.036, TRAY_D, 0.016, 4), tx, ty - 0.018, tz), P.tray, "paint");
  B.add(T(rbox(TRAY_W * 0.97, 0.018, 0.03, 0.008), tx, ty - 0.026, tz + TRAY_D / 2 - 0.012), P.trayDk, "paint");
  B.add(T(rbox(TRAY_W * 0.9, 0.003, TRAY_D * 0.84, 0.0015), tx, ty + 0.0005, tz - 0.004), C.trayHi, "paint");
  B.add(ringY(0.046, 0.006, CUP_REST[0], ty + 0.003, CUP_REST[2], 40, 8), P.trayDk, "paint");
  B.build(g);
};

// ================= THE FLAVOUR CLUB =================
/** the mush hill's lumps (world-local), kept BEHIND the meter (back-left of METER_C) */
const mushLumps = (): [number, number, number, number, number, number][] => {
  const bx = Math.min(MUSH_C[0], METER_C[0] - 0.35), bz = Math.min(MUSH_C[2], METER_C[2] - METER_R * 1.2 - 0.55);
  return [[bx, bz, 0.95, 1.3, 0.5, 1], [bx + 0.7, bz - 0.25, 0.6, 1.2, 0.62, 1], [bx - 0.6, bz + 0.2, 0.55, 1.2, 0.55, 1], [bx + 0.2, bz + 0.35, 0.5, 1.3, 0.5, 1],
    [bx - 0.25, bz - 0.4, 0.62, 1.1, 0.75, 1]];
};
class Club {
  root = new THREE.Group();
  wob: { g: THREE.Group; k: number; ph: number }[] = [];
  pud = new THREE.Group();
  tom = new THREE.Group();
  constructor() {
    const piece = (x: number, z: number, k: number, ph: number) => { const g = new THREE.Group(); g.position.set(x, GROUND_Y, z); this.root.add(g); this.wob.push({ g, k, ph }); return g; };
    // THE MUSH hill
    { const M = mushLumps(), g = piece(M[0][0], M[0][1], 0.6, 0), B = new Batch(0.22);
      for (const [x, z, r, sx, sy, sz] of M) B.add(sph(r, x - M[0][0], 0, z - M[0][1], sx, sy, sz, 28), P.mush, "soft");
      for (let i = 0; i < 7; i++) B.add(sph(0.14 + 0.08 * hsh(i, 1), (hsh(i, 2) - 0.5) * 1.6, 0.32 + 0.12 * hsh(i, 3), (hsh(i, 4) - 0.5) * 0.8, 1.2, 0.6, 1), P.mushDk, "soft");
      B.build(g); }
    // THE BREAD ROLL dome + its golden crust cap
    { const g = piece(ROLL_C[0], ROLL_C[2], 0.4, 1.3), B = new Batch(0.24);
      B.add(sph(1.0, 0, 0, 0, 1.25, 0.75, 1, 40), P.roll, "soft");
      B.add(sph(0.92, 0, 0.12, 0.05, 1.18, 0.62, 0.92, 40), C.rollTop, "soft");
      B.build(g); }
    // THE PUDDING: a plain cup + a wobbly grey dome (its own jiggle group)
    { const g = piece(PUD_C[0], PUD_C[2], 0.3, 2.1), B = new Batch(0.24);
      const pts: [number, number][] = [[0.001, 0], [0.6, 0], [0.7, 0.62], [0.76, 0.66], [0.001, 0.66]];
      B.add(lathe(pts, 48), C.cupWhite, "gloss");
      B.add(T(ringY(0.735, 0.045, 0, 0.64, 0, 64, 12), 0, 0, 0), C.cupWhite, "gloss");                       // the rolled cup lip
      B.build(g);
      const Bp = new Batch(0.24);
      Bp.add(sph(0.66, 0, 0, 0, 1, 0.5, 1, 36), P.pud, "gloss");
      Bp.add(sph(0.3, -0.12, 0.22, -0.05, 1, 0.3, 1), "#bcb8b4", "gloss");
      Bp.build(this.pud); this.pud.position.set(0, 0.66, 0); g.add(this.pud); }
    // THE TOMATO half in its little bowl
    { const g = piece(TOMATO_C[0], TOMATO_C[2], 0.5, 0.7), B = new Batch(0.24);
      B.add(lathe([[0.001, 0], [0.26, 0], [0.4, 0.1], [0.46, 0.2], [0.42, 0.22], [0.001, 0.12]], 48), C.bowl, "gloss");
      B.build(g);
      // the tomato dome + its leaf star in their own group: it shrinks away as SAVORY pops up out of it (shot 4), so it never sits over
      // SAVORY's face
      const Bt = new Batch(0.24);
      Bt.add(sph(0.33, 0, 0.16, 0, 1, 0.62, 1, 36), C.tomato, "gloss");
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; Bt.add(T(sph(0.07, 0, 0, 0, 1.8, 0.35, 0.8), Math.cos(a) * 0.08, 0.36, Math.sin(a) * 0.08, 0, -a, 0), C.leaf, "soft"); }
      Bt.add(sph(0.05, 0, 0.37, 0, 1, 0.7, 1), C.leaf, "soft");
      Bt.build(this.tom); g.add(this.tom); }
    // soft crumbs round the roll
    { const B = new Batch(0.22);
      for (let i = 0; i < 9; i++) { const x = ROLL_C[0] + (hsh(i, 7) - 0.5) * 3.2, z = ROLL_C[2] + 1.0 + hsh(i, 8) * 0.6; B.add(sph(0.05 + 0.05 * hsh(i, 9), x, 0.03, z, 1.2, 0.7, 1), C.crumb, "soft"); }
      B.build(this.root); }
  }
  update(id: number, t: number) {
    const h = id === 4 ? ringsAt(t).hit : 0;
    const tk = id === 4 ? 1 - Math.min(1, Math.max(0, flavourAt(t, "savory").on)) : 1;
    this.tom.visible = tk > 0.02; this.tom.scale.setScalar(Math.max(0.02, tk));
    for (const { g, k, ph } of this.wob) {
      const ky = 1 + 0.05 * k * h * Math.sin(t * 28 + ph);
      g.scale.set(1 / Math.sqrt(ky), ky, 1 / Math.sqrt(ky));
    }
    // the pudding: a slow jelly idle + the noise hits
    const j = 0.025 * Math.sin(t * 4.2) + 0.09 * h * Math.sin(t * 34);
    this.pud.scale.set(1 - j * 0.5, 1 + j, 1 - j * 0.5);
    this.pud.rotation.z = 0.03 * Math.sin(t * 2.6) + 0.05 * h * Math.sin(t * 22);
  }
}

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { cabin: new THREE.Group(), tray: new THREE.Group() };
  private meal = new SadMeal();
  private club = new Club();
  constructor() {
    const c = this.groups.cabin, t = this.groups.tray;
    this.root.add(c, t); c.position.set(...CABIN); t.position.set(...TRAY);
    cabin(c); c.add(this.meal.root); t.add(this.club.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "cabin") this.meal.update(f); else this.club.update(id, t);
  }
}
