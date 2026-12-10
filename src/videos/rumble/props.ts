// OWNER: agent b (interior / props). The PROPS of "Muscle Rumble", pure functions of (id, t). BUILT (paintings in body_mrtex). The spec:
//   THE "20 / SEC" PLAQUE (3, THE HUM LAB; story PLAQUE_L, PLAQUE_W x PLAQUE_H, humAt.plaque): a brass-framed cream plaque on a little stand
//     (a visible foot / bracket: never floating) behind the seismograph, reading EXACTLY "20 / SEC" (bold dark ink, >= 6 % of the frame height
//     in C3drum); it POPS up on "twenty" (578-584: a scale-in with overshoot, never a 1-frame pop), held to the cut.
//   THE HEARING RULER (3; story RULER_*, HEAR_Y0, HUM_Y, humAt.humMark): a tall wooden height-chart ruler on the lab's back wall (RULER_Y0 ..
//     RULER_Y1), tick marks, its TOP part (HEAR_Y0 .. RULER_Y1) painted GREEN with a little EAR icon (the zone you can hear: NO words), the
//     part below grey. THE "HUM" MARKER: an orange arrow tag reading EXACTLY "HUM" that slides up the ruler (humMark 632-642, overshoot) and
//     STOPS at HUM_Y, clearly BELOW the green zone (the gap must read at phone size), then wobbles gently. Text >= 6 % in C3ruler.
//   THE FOLLOW sign, the guard's cap, the fans' glow-sticks: CAST's (drawn IN the hand / on the character).
import * as THREE from "three";
import { SHOTS, LAB, V3, Place, MR_PAL, PLAQUE_L, PLAQUE_W, PLAQUE_H, RULER_L, RULER_W, RULER_Y0, RULER_Y1, HEAR_Y0, HUM_Y, LAB_DESK_H, LAB_BACK_Z, humAt } from "./story";
import { Batch, cylY, sph, tmat } from "./body_mat";
import { rbox } from "./body_kit";
import { plaqueTex, rulerTex, humTagTex, TAG } from "./body_mrtex";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE "20 / SEC" PLAQUE (3): C its face centre, w / h, on (0..1.12 the pop: the whole plaque + its stand spring up from the seismograph's
 *  plinth deck, scale about the stand's foot) */
export const plaqueAt = (id: number, t: number) => ({ C: at(LAB, ...PLAQUE_L), w: PLAQUE_W, h: PLAQUE_H, on: humAt(id, t).plaque });
/** THE HEARING RULER (3): C its centre, w, y0 / y1 (world), hearY (the bottom of the green zone, world), mark (the HUM tag's world y: rises to
 *  HUM_Y), k (0..1.04 the slide). The tag rides the ruler's LEFT edge (its arrow tip at x = C.x - w / 2) the whole shot, parked at y0. */
export const rulerAt = (id: number, t: number) => {
  const k = humAt(id, t).humMark;
  return { C: at(LAB, ...RULER_L), w: RULER_W, y0: LAB[1] + RULER_Y0, y1: LAB[1] + RULER_Y1, hearY: LAB[1] + HEAR_Y0, mark: LAB[1] + RULER_Y0 + (HUM_Y - RULER_Y0) * k, k };
};

/** the seismograph plinth's deck height (body_mrseis: desk + feet + plinth) = the plaque stand's foot */
const DECK_Y = LAB_DESK_H + 0.084;
const BRASS = "#d8a640", BRASS_DK = "#a8742a";
const card = (w: number, h: number, map: THREE.Texture, glow: number, alpha = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow, { alphaTest: alpha }));
  m.layers.set(NOINK); m.frustumCulled = false; m.receiveShadow = true; return m;
};

export class Props {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { lab: new THREE.Group() };
  private plaque = new THREE.Group(); private tag = new THREE.Group();
  constructor() {
    const g = this.groups.lab!;
    this.root.add(g);
    g.position.set(LAB[0], LAB[1], LAB[2]);
    // ---------------- THE PLAQUE on its brass stand (pivot = the stand's foot on the plinth deck) ----------------
    const [px, py, pz] = PLAQUE_L, foot = DECK_Y, bot = py - PLAQUE_H / 2 - 0.025;
    const B = new Batch(0.25);
    for (const sx of [-1, 1]) {
      const x = sx * (PLAQUE_W / 2 - 0.08);
      B.add(cylY(0.028, 0.012, x, 0.006, 0, 18), BRASS_DK, "brass");
      B.add(cylY(0.009, bot - foot + 0.01, x, (bot - foot) / 2 + 0.005, -0.004, 10), BRASS, "brass");
      B.add(sph(0.014, x, bot - foot, -0.004, 1, 0.8, 1, 10), BRASS_DK, "brass");
    }
    B.add(rbox(PLAQUE_W + 0.05, PLAQUE_H + 0.05, 0.03, 0.018).translate(0, py - foot, 0), BRASS, "brass");
    B.build(this.plaque);
    const face = card(PLAQUE_W, PLAQUE_H, plaqueTex(), 0.35); face.position.set(0, py - foot, 0.017); this.plaque.add(face);
    this.plaque.position.set(px, foot, pz); g.add(this.plaque);
    // ---------------- THE HEARING RULER (a wooden board on the back wall) ----------------
    const [rx, ry, rz] = RULER_L, rh = RULER_Y1 - RULER_Y0, fr = 0.022;
    const RB = new Batch(0.22);
    RB.add(rbox(RULER_W, rh, 0.035, 0.015).translate(rx, ry, rz), MR_PAL.labWood, "paint");
    // two brass wall brackets (it hangs: never floating)
    for (const y of [RULER_Y1 - 0.12, RULER_Y0 + 0.12]) RB.add(rbox(RULER_W + 0.06, 0.05, 0.02, 0.008).translate(rx, y, rz - 0.022), BRASS, "brass");
    RB.add(rbox(0.04, 0.04, 0.05, 0.01).translate(rx, RULER_Y1 + 0.02, rz - 0.01), BRASS_DK, "brass");
    RB.build(g);
    const face2 = card(RULER_W - 2 * fr, rh - 2 * fr, rulerTex(RULER_Y0 + fr, RULER_Y1 - fr, HEAR_Y0), 0.3); face2.position.set(rx, ry, rz + 0.0185); g.add(face2);
    // ---------------- THE "HUM" TAG (pivot = its arrow tip on the ruler's left edge) ----------------
    const sh = new THREE.Shape(), w = TAG.w, h = TAG.h, tp = TAG.tip;
    sh.moveTo(0, 0); sh.lineTo(-tp, h / 2); sh.lineTo(-w + 0.03, h / 2); sh.quadraticCurveTo(-w, h / 2, -w, h / 2 - 0.03); sh.lineTo(-w, -h / 2 + 0.03);
    sh.quadraticCurveTo(-w, -h / 2, -w + 0.03, -h / 2); sh.lineTo(-tp, -h / 2); sh.closePath();
    const TB = new Batch(0.3);
    TB.add(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }).translate(0, 0, -0.02), MR_PAL.rumbleDk, "paint");
    // the brass clip that grips the ruler's edge (so the tag rides it: a handle)
    TB.add(rbox(0.07, 0.11, 0.06, 0.01).translate(0.02, 0, -0.012), BRASS, "brass");
    TB.build(this.tag);
    const tf = card(w, h, humTagTex(), 0.35, 0.5); tf.position.set(-w / 2, 0, 0.002); this.tag.add(tf);
    this.tag.position.set(rx - RULER_W / 2, RULER_Y0, rz + 0.04); g.add(this.tag);
    void LAB_BACK_Z;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * 30;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === place;
    if (place !== "lab") return;
    const Pq = plaqueAt(id, t); this.plaque.visible = Pq.on > 0.001; this.plaque.scale.setScalar(Math.max(0.001, Pq.on));
    const Ru = rulerAt(id, t);
    this.tag.position.y = Ru.mark - LAB[1];
    // the stall: a strained shiver while it climbs, then a gentle settle wobble (period RING_P-ish, small)
    const climb = f >= 632 && f < 646 ? Math.sin((f - 632) * 2.6) * 0.03 * Math.sin(Math.PI * (f - 632) / 14) : 0;
    const settle = f >= 642 ? 0.06 * Math.sin((f - 642) * 0.55) * Math.exp(-(f - 642) / 9) + 0.015 * Math.sin((f - 642) * 0.17) * Math.min(1, (f - 642) / 10) : 0;
    this.tag.rotation.z = climb + settle;
  }
}
