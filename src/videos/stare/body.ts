// OWNER: agent b (interior / props). The GAG MACHINES of "Someone Staring", pure functions of (id, t) keyed off story dialAt / guardAt /
// alarmAt / cardsAt / testerAt / barAt / wrongAt. Art: body_start.ts; helpers: body_stkit.ts (+ the copied body_mat / body_kit).
//   THE GAZE-O-METER (GAZE HQ, shots 2 + 4; DIAL_C / DIAL_R / DIAL_SWING; dialAt; dialBodyAt): a big round DIAL in a chunky brass bezel on the
//     wall between the eye windows: a cream face, the upper half three sectors "AWAY" (green, left), the yellow "?" zone (three unsure dots),
//     "AT ME!" (red, right) lettered along the arc, ticks, a black arrow NEEDLE on a brass hub (angle = needle x DIAL_SWING from vertical,
//     + = screen-right). THE "?" (glyph drawQuestion, ~0.29 m tall) on the lower half, scaled from its centre by dialAt.q (settled ON 115).
//     THE SNAP: the "AT ME!" sector glows hot (dialAt.lit) + a red flash RING round the bezel (dialAt.snap, eased, never a strobe) + THE
//     READOUT: a brass-framed lightbox under the dial (smoked dark glass, no letters) that lights hot red with big white "AT ME!" capitals ON
//     the snap (the >= 6 % hero label: 1.12 x 0.34 m, letters ~0.21 m), each shot-4 snap too.
//   THE DESK + THE BIG RED BUTTON (GUARD_DESK_C, DESK_*; BUTTON_C / R; buttonTopAt): a dark-wood desk with a solid front (drawer fronts, flush
//     brass knobs), a green-glass banker's lamp + a mug; a short brass stand + a yellow collar carrying the glossy RED mushroom cap at the
//     guard's CHEST height; the cap sinks 2 cm + glows on guardAt.press.
//   THE ALARM BEACON (BEACON_C; alarmAt; beaconAt): a red dome in a brass cage on a hinge bracket above the dial: folded forward + dark until
//     525, flips UP with a little overshoot + lights (alarmAt.on 525-531), a bright reflector stripe sweeping round inside (alarmAt.spin) + a
//     soft halo when the lobe faces the lens.
//   THE CARD EASEL + THE FACE CARDS (THE LAB; CARDS_*; cardsAt; cardsBodyAt): a wooden A-frame easel (legs outside the board), a flip-pad of
//     three friendly cartoon faces whose eyes go crisp -> soft -> very soft round blobs; the top page swings up + over the binding (cardsAt.flip),
//     ending hidden behind the board before CARD_F - 2.
//   THE TESTER BUTTONS (TESTER_BTN; testerAt; testerButtonAt): three chunky white game-show PODIUMS (broad, not posts) in front of the testers,
//     a coloured band each, red caps at chest height that sink + glow on each press.
//   THE "AT ME!" BAR METER (BAR_C / W / H; barAt; barBodyAt): a cream enamel board (ticks, notch dots, a cool -> hot strip) with a flat-fronted
//     glass column filling RED to barAt.level (a bump on each tick, a hot meniscus), under a big cream plate "AT ME!" (drawPlate, 1.24 x 0.45 m)
//     in a brass frame that GLOWS with barAt.flash (a warm halo, slow pulse).
//   THE STATUE + "WRONG" (THE PLAZA, shot 5 only; STATUE_*; wrongAt; statueAt): a verdigris garden BUST of a generic bean (hair tufts, blank
//     round disc eyes, a calm closed smile, NO arms, nothing held) on a broad sandstone plinth (moulded cap + base), turned STATUE_YAW; the red
//     "WRONG" stamp (drawStamp) on the plinth front, slammed by wrongAt (stampAt: settled from 600), alpha up over its first 2 frames.
// CONTRACT NOTES (for the lead): the plinth is PLINTH_BW 0.95 m wide (PLINTH_W .62 was too narrow for a >= 6 % "WRONG"); statueAt.stamp = the
// stamp centre ON that face (y 0.5, 0.48 m out from STATUE_C along the yaw); statueAt.eyes uses the yaw. barBodyAt.label = the plate centre
// (BAR_C.x, 2.9). dialBodyAt adds `readout` (the "AT ME!" lightbox centre, y 1.02). For 6 % letters: "WRONG" (~0.14 m caps) needs a C5meme
// view <= ~2.4 m tall at the plinth; the readout (~0.21 m) a C2snap view <= ~3.5 m tall; the bar plate (~0.27 m) a C3row view <= ~4.5 m tall.
// Rules: nothing pops (scale / ease in); the ONLY words drawn: "AWAY", "AT ME!", "?", "WRONG"; nothing in the watermark corner; nothing over
// faces; hands meet things EXACTLY (buttonTopAt, testerButtonAt, cardsBodyAt.topEdge); nothing stick- or knob-shaped near a belly / hips.
import * as THREE from "three";
import {
  SHOTS, PLAZA, BRAIN, LAB, V3, Place, ST_PAL, FPS, DIAL_C, DIAL_R, DIAL_SWING, BEACON_C, BR_BACK_Z, GUARD_DESK_C, DESK_W, DESK_D, DESK_TOP,
  BUTTON_C, BUTTON_R, CARDS_C, CARD_W, CARD_H, CARDS_YAW, TESTER_BTN, TESTER_BTN_R, BAR_C, BAR_W, BAR_H, LAB_BACK_Z, STATUE_C, PLINTH_H,
  STATUE_YAW, STATUE_HEAD, PIGEON_PERCH, STAMP_F, dialAt, guardAt, alarmAt, cardsAt, testerAt, barAt, wrongAt, clamp01,
} from "./story";
import { NOINK } from "../bridge/ink";
import { Batch, cylY, sph, rod3, boxG, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, rrShape, extrude, lathe, fxCard, put } from "./body_stkit";
import {
  dialFaceTex, dialSectorGlowTex, ringGlowTex, questionTex, softGlowTex, rectGlowTex, readoutTex, cardFaceTex, cardBackTex, barBoardTex,
  barPlateTex, wrongStampTex, STAMP_PX, BARPLATE_PX,
} from "./body_start";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- layout (local to the place) ----------------
/** THE DIAL: the bezel's outer radius; the "?" centre offset (below the hub) + its card size */
const BEZEL_R = DIAL_R + 0.075, Q_DY = -0.205, Q_SIZE = 0.34;
/** THE READOUT lightbox under the dial (centre y, glass size) */
export const READOUT_Y = 1.02, READOUT_W = 1.12, READOUT_H = 0.34;
/** THE BEACON hinge (below the dome), the dome radius */
const BEACON_HINGE_Y = BEACON_C[1] - 0.1, DOME_R = 0.125;
/** THE BAR PLATE (centre y + size: bigger than BAR_LABEL_W / H for the >= 6 %) + the backing board */
export const BARPLATE_Y = 2.9, BARPLATE_W = 1.24, BARPLATE_H = (BARPLATE_W * BARPLATE_PX.h) / BARPLATE_PX.w;
const BOARD_W = 0.62, BOARD_H = 1.44;
/** THE STATUE: the plinth width (wider than PLINTH_W), the stamp (centre height, width, tilt) */
export const PLINTH_BW = 0.95;
const STAMP_Y = 0.5, STAMP_W = 0.84, STAMP_ROT = -0.1;
const yawDir = (d: number, y: number): V3 => [Math.sin(STATUE_YAW) * d, y, Math.cos(STATUE_YAW) * d];

// ---------------- CONTRACTS (world metres) ----------------
/** THE GAZE-O-METER: C (world: the face centre), r, tip (world: the needle tip), qC (world: the "?" centre), readout (world: the "AT ME!"
 *  lightbox centre), + dialAt */
export const dialBodyAt = (id: number, t: number) => {
  const D = dialAt(id, t), a = D.needle * DIAL_SWING, C = at(BRAIN, ...DIAL_C);
  return { ...D, C, r: DIAL_R, tip: [C[0] + Math.sin(a) * DIAL_R * 0.85, C[1] + Math.cos(a) * DIAL_R * 0.85, C[2] + 0.04] as V3, qC: at(C, 0, Q_DY, 0.03),
    readout: at(BRAIN, 0, READOUT_Y, BR_BACK_Z + 0.09) };
};
/** THE BIG RED BUTTON's cap top (world; the guard's palm lands HERE): sinks 0.02 m with guardAt.press */
export const buttonTopAt = (id: number, t: number): V3 => at(BRAIN, BUTTON_C[0], BUTTON_C[1] + 0.03 - 0.02 * guardAt(id, t).press, BUTTON_C[2]);
/** THE ALARM BEACON: C (world: the dome centre), on, spin, aim (unit world direction of the bright lobe: rotates about y with spin) */
export const beaconAt = (id: number, t: number) => {
  const A = alarmAt(id, t);
  return { ...A, C: at(BRAIN, ...BEACON_C), aim: [Math.sin(A.spin), 0, Math.cos(A.spin)] as V3 };
};
/** THE CARD EASEL: C (world: the card face centre), topEdge (world: the top card's top-edge centre: the scientist's grip), + cardsAt */
export const cardsBodyAt = (id: number, t: number) => ({ ...cardsAt(id, t), C: at(LAB, ...CARDS_C), topEdge: at(LAB, CARDS_C[0], CARDS_C[1] + CARD_H / 2, CARDS_C[2] + 0.02) });
/** a TESTER's button cap top (world; his palm lands HERE): sinks 0.02 m with testerAt(i).press */
export const testerButtonAt = (i: number, t: number): V3 => at(LAB, TESTER_BTN[i][0], TESTER_BTN[i][1] + 0.03 - 0.02 * testerAt(i, t).press, TESTER_BTN[i][2]);
/** THE BAR METER: C (world: the column centre), label (world: the "AT ME!" plate centre), fillTop (world: the top of the red fill), + barAt */
export const barBodyAt = (id: number, t: number) => {
  const B = barAt(id, t), C = at(LAB, ...BAR_C);
  return { ...B, C, label: at(LAB, BAR_C[0], BARPLATE_Y, BAR_C[2] + 0.04), fillTop: at(C, 0, -BAR_H / 2 + BAR_H * B.level, 0.06) };
};
/** THE STATUE: head (world: its head centre), eyes (world: its eyes' midpoint), perch (world: the pigeon's feet), stamp (world: the "WRONG"
 *  stamp centre on the plinth front), + wrong (the stamp scale) */
export const statueAt = (id: number, t: number) => ({
  head: at(PLAZA, ...STATUE_HEAD), eyes: at(PLAZA, ...at(STATUE_HEAD, ...yawDir(0.225, 0.04))), perch: at(PLAZA, ...PIGEON_PERCH),
  stamp: at(PLAZA, ...at([STATUE_C[0], 0, STATUE_C[2]], ...yawDir(PLINTH_BW / 2 + 0.006, STAMP_Y))), wrong: wrongAt(id, t),
});

const basic = (map: THREE.Texture | null, hex = "#ffffff") => new THREE.MeshBasicMaterial({ map, color: hex, toneMapped: false });
const holedRect = (w: number, h: number, r: number, hw: number, hh: number, hr: number) => { const s = rrShape(w, h, r); s.holes.push(rrShape(hw, hh, hr)); return s; };
const ring = (R: number, r: number) => { const s = new THREE.Shape(); s.absarc(0, 0, R, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(h); return s; };
const backOut = (u: number, s = 1.9) => { const x = clamp01(u) - 1; return 1 + x * x * ((s + 1) * x + s); };
/** verdigris patina: re-colour a built mesh per vertex (seeded noise + lighter on up-facing parts) */
const patina = (m: THREE.Mesh, base: string, hi: string, dk: string) => {
  const g = m.geometry, p = g.getAttribute("position"), n = g.getAttribute("normal"), c = g.getAttribute("color") as THREE.BufferAttribute;
  const A = new THREE.Color(base), H = new THREE.Color(hi), D = new THREE.Color(dk), o = new THREE.Color(), own = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    own.setRGB(c.getX(i), c.getY(i), c.getZ(i));
    if (Math.abs(own.r - A.r) + Math.abs(own.g - A.g) + Math.abs(own.b - A.b) > 0.02) continue;   // only the base verdigris (eyes / smile keep theirs)
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const nz = Math.sin(x * 23.1 + y * 17.3) * Math.sin(z * 19.7 - y * 11.1) * 0.5 + Math.sin(x * 61 + z * 47 + y * 53) * 0.25;
    const up = Math.max(0, n.getY(i));
    o.copy(A).lerp(H, clamp01(0.18 + 0.45 * up + 0.15 * nz)).lerp(D, clamp01(-nz * 0.25));
    c.setXYZ(i, o.r, o.g, o.b);
  }
  c.needsUpdate = true;
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { plaza: new THREE.Group(), brain: new THREE.Group(), lab: new THREE.Group() };
  // GAZE HQ
  private needle!: THREE.Group; private q!: THREE.Mesh; private secGlow!: THREE.Mesh; private flash!: THREE.Mesh;
  private readOn!: THREE.Mesh; private readHalo!: THREE.Mesh;
  private beacon!: THREE.Group; private domeMat!: THREE.MeshBasicMaterial; private stripe!: THREE.Mesh; private beaconHalo!: THREE.Mesh;
  private cap!: THREE.Group; private capMat!: THREE.MeshPhongMaterial;
  // THE LAB
  private under!: THREE.MeshPhongMaterial; private page!: THREE.Group; private pageMat!: THREE.MeshPhongMaterial; private faces: THREE.Texture[] = [];
  private tcaps: THREE.Group[] = []; private tcapMats: THREE.MeshPhongMaterial[] = [];
  private fill!: THREE.Mesh; private meniscus!: THREE.Mesh; private plateMat!: THREE.MeshPhongMaterial; private plateHalo!: THREE.Mesh; private topGlow!: THREE.Mesh;
  // THE PLAZA
  private statue!: THREE.Group; private stamp!: THREE.Mesh;
  constructor() {
    const p = this.groups.plaza, b = this.groups.brain, l = this.groups.lab;
    this.root.add(p, b, l); p.position.set(...PLAZA); b.position.set(...BRAIN); l.position.set(...LAB);
    this.buildDial(b); this.buildBeacon(b); this.buildDesk(b);
    this.buildEasel(l); this.buildPodiums(l); this.buildBar(l);
    this.buildStatue(p);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================================================== THE GAZE-O-METER + THE READOUT
  private buildDial(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...DIAL_C); b.add(g);
    const B = new Batch(0.16), ry = READOUT_Y - DIAL_C[1];
    B.add(put(new THREE.CylinderGeometry(BEZEL_R + 0.01, BEZEL_R + 0.03, 0.06, 64).rotateX(Math.PI / 2), 0, 0, -0.035), "#3a2a30", "paint");   // the housing
    B.add(put(extrude(ring(BEZEL_R, DIAL_R - 0.004), 0.075, 0.022), 0, 0, 0.012), ST_PAL.hqTrim, "brass");                                         // the bezel
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; B.add(sph(0.014, Math.cos(a) * (BEZEL_R - 0.035), Math.sin(a) * (BEZEL_R - 0.035), 0.05, 1, 1, 0.6, 10), "#f0d890", "brass"); }
    // the readout lightbox under the dial: a dark box + a brass frame, joined to the bezel by a short brass neck
    B.add(put(rbox(READOUT_W + 0.08, READOUT_H + 0.08, 0.1, 0.03), 0, ry, -0.03), "#2a1a24", "paint");
    B.add(put(extrude(holedRect(READOUT_W + 0.13, READOUT_H + 0.13, 0.06, READOUT_W - 0.005, READOUT_H - 0.005, 0.035), 0.05, 0.014), 0, ry, 0.03), ST_PAL.hqTrim, "brass");
    B.add(put(rbox(0.16, -ry - DIAL_R - READOUT_H / 2 - 0.02, 0.05, 0.015), 0, (ry + READOUT_H / 2 - DIAL_R) / 2, -0.03), ST_PAL.hqTrim, "brass");
    for (const s of [-1, 1]) B.add(sph(0.016, s * (READOUT_W / 2 + 0.035), ry, 0.06, 1, 1, 0.6, 10), "#f0d890", "brass");
    B.build(g);
    const face = mk(new THREE.CircleGeometry(DIAL_R, 72), texMat(dialFaceTex(), 0.34, { shininess: 30 }), false); face.position.z = 0.006; g.add(face);
    // the lit "AT ME!" sector (additive) + the SNAP ring
    this.secGlow = fxCard(DIAL_R * 2, DIAL_R * 2, dialSectorGlowTex(), { add: true, order: 6 }); this.secGlow.position.z = 0.012; this.secGlow.visible = false; g.add(this.secGlow);
    this.flash = fxCard(BEZEL_R * 2.9, BEZEL_R * 2.9, ringGlowTex("snap", "255,70,50"), { add: true, order: 6 }); this.flash.position.z = 0.06; this.flash.visible = false; g.add(this.flash);
    // the "?" (scaled from its centre)
    this.q = fxCard(Q_SIZE, Q_SIZE, questionTex(), { order: 7 }); this.q.position.set(0, Q_DY, 0.022); this.q.visible = false; g.add(this.q);
    // THE NEEDLE: a black arrow (tapered blade + a fat arrowhead), a short round counterweight, the brass hub
    this.needle = new THREE.Group(); this.needle.position.z = 0.03; g.add(this.needle);
    const L = DIAL_R * 0.86, s = new THREE.Shape();
    s.moveTo(-0.016, -0.02); s.lineTo(-0.008, L - 0.085); s.lineTo(-0.036, L - 0.09); s.lineTo(0, L); s.lineTo(0.036, L - 0.09); s.lineTo(0.008, L - 0.085); s.lineTo(0.016, -0.02); s.closePath();
    const NB = new Batch(0.1);
    NB.add(extrude(s, 0.014, 0.004, 2), ST_PAL.needle, "gloss");
    NB.add(sph(0.03, 0, -0.045, 0, 1, 1, 0.45, 16), ST_PAL.needle, "gloss");
    NB.add(put(new THREE.CylinderGeometry(0.045, 0.05, 0.03, 32).rotateX(Math.PI / 2), 0, 0, 0.012), ST_PAL.hqTrim, "brass");
    NB.add(sph(0.026, 0, 0, 0.03, 1, 1, 0.7, 16), "#f0d890", "brass");
    NB.build(this.needle);
    // THE READOUT glass: off (smoked dark) + on (hot red "AT ME!", opacity = lit) + its halo
    const off = mk(new THREE.PlaneGeometry(READOUT_W, READOUT_H), basic(readoutTex(false)), false); off.position.set(0, ry, 0.024); g.add(off);
    this.readOn = fxCard(READOUT_W, READOUT_H, readoutTex(true), { order: 6 }); this.readOn.position.set(0, ry, 0.027); this.readOn.visible = false; g.add(this.readOn);
    this.readHalo = fxCard(READOUT_W * 1.9, READOUT_H * 3.2, rectGlowTex("readout", "255,60,40"), { add: true, order: 5 }); this.readHalo.position.set(0, ry, -0.02); this.readHalo.visible = false; g.add(this.readHalo);
  }

  // ======================================================== THE ALARM BEACON
  private buildBeacon(b: THREE.Group) {
    const B = new Batch(0.14), z0 = BR_BACK_Z + 0.01, hz = BEACON_C[2];
    B.add(put(rbox(0.2, 0.1, 0.03, 0.012), BEACON_C[0], BEACON_HINGE_Y - 0.02, z0 + 0.015), ST_PAL.hqTrim, "brass");                     // the wall plate
    B.add(put(rbox(0.06, 0.05, hz - z0, 0.012), BEACON_C[0], BEACON_HINGE_Y - 0.02, (z0 + hz) / 2), ST_PAL.hqTrim, "brass");             // the bracket arm
    B.add(put(new THREE.CylinderGeometry(0.022, 0.022, 0.16, 16).rotateZ(Math.PI / 2), BEACON_C[0], BEACON_HINGE_Y, hz), "#8a6a2a", "brass"); // the hinge pin
    B.build(b);
    this.beacon = new THREE.Group(); this.beacon.position.set(BEACON_C[0], BEACON_HINGE_Y, hz); b.add(this.beacon);
    const DB = new Batch(0.14);
    DB.add(cylY(DOME_R + 0.01, 0.05, 0, 0.03, 0, 32, DOME_R + 0.02), "#2a2a34", "gloss");                                       // the base
    DB.add(cylY(DOME_R + 0.015, 0.016, 0, 0.058, 0, 32), ST_PAL.hqTrim, "brass");                                         // the brass ring
    for (let i = 0; i < 4; i++) DB.add(put(new THREE.TorusGeometry(DOME_R + 0.008, 0.006, 6, 24, Math.PI), 0, 0.065, 0, 0, (i * Math.PI) / 4, 0), ST_PAL.hqTrim, "brass");  // the cage
    DB.add(sph(0.016, 0, 0.065 + DOME_R + 0.01, 0, 1, 0.7, 1, 10), ST_PAL.hqTrim, "brass");
    DB.build(this.beacon);
    // the dome (unlit basic: dark when off, hot when on) + the rotating reflector stripe shell (additive) + the halo
    this.domeMat = basic(null, "#5a1418");
    this.beacon.add(mk(new THREE.SphereGeometry(DOME_R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.065, 0), this.domeMat, false));
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 64;
    const c2 = cv.getContext("2d")!, gr = c2.createLinearGradient(0, 0, 256, 0);
    gr.addColorStop(0, "rgba(255,200,170,0)"); gr.addColorStop(0.4, "rgba(255,200,170,0)"); gr.addColorStop(0.5, "rgba(255,244,226,1)"); gr.addColorStop(0.6, "rgba(255,200,170,0)"); gr.addColorStop(1, "rgba(255,200,170,0)");
    c2.fillStyle = gr; c2.fillRect(0, 0, 256, 64);
    const stex = new THREE.CanvasTexture(cv); stex.colorSpace = THREE.SRGBColorSpace;
    this.stripe = mk(new THREE.SphereGeometry(DOME_R * 1.015, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.065, 0),
      new THREE.MeshBasicMaterial({ map: stex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), false);
    this.stripe.layers.set(NOINK); this.stripe.renderOrder = 6; this.stripe.visible = false; this.beacon.add(this.stripe);
    this.beaconHalo = fxCard(0.9, 0.9, softGlowTex("beacon", "255,60,40"), { add: true, order: 7 }); this.beaconHalo.position.set(BEACON_C[0], BEACON_C[1] + 0.02, BEACON_C[2] + 0.12); this.beaconHalo.visible = false; b.add(this.beaconHalo);
  }

  // ======================================================== THE DESK + THE BIG RED BUTTON
  private buildDesk(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(GUARD_DESK_C[0], 0, GUARD_DESK_C[2]); b.add(g);
    const W = DESK_W, D = DESK_D, T = DESK_TOP, B = new Batch(0.16);
    B.add(put(rbox(W + 0.06, 0.05, D + 0.06, 0.018), 0, T - 0.025, 0), ST_PAL.desk, "gloss");                     // the top
    B.add(put(rbox(W - 0.02, T - 0.09, D - 0.04, 0.02), 0, 0.04 + (T - 0.09) / 2, 0), ST_PAL.deskDk, "paint");  // the body (a solid front)
    B.add(put(rbox(W, 0.05, D - 0.02, 0.015), 0, 0.025, 0), "#2e1a14", "paint");                                  // the kick plinth
    // drawer fronts (2 columns x 2 rows) with flush round brass knobs
    for (const sx of [-1, 1]) for (let r = 0; r < 2; r++) {
      const x = sx * (W / 4 - 0.005), y = 0.1 + (r + 0.5) * ((T - 0.17) / 2);
      B.add(put(rbox(W / 2 - 0.05, (T - 0.17) / 2 - 0.03, 0.02, 0.012), x, y, D / 2 - 0.01), ST_PAL.desk, "paint");
      B.add(put(new THREE.CylinderGeometry(0.016, 0.018, 0.008, 16).rotateX(Math.PI / 2), x, y, D / 2 + 0.004), ST_PAL.hqTrim, "brass");
    }
    B.add(put(rbox(W + 0.07, 0.014, 0.02, 0.006), 0, T - 0.055, D / 2 + 0.02), ST_PAL.hqTrim, "brass");          // a brass edge strip
    // the banker's lamp (back right): a round base, a short brass neck, a green glass shade
    const lx = W / 2 - 0.12, lz = -D / 2 + 0.11;
    B.add(cylY(0.07, 0.025, lx, T + 0.012, lz, 24, 0.075), ST_PAL.hqTrim, "brass");
    B.add(cylY(0.012, 0.16, lx, T + 0.1, lz, 10), ST_PAL.hqTrim, "brass");
    B.add(sph(0.075, lx, T + 0.2, lz, 1.7, 0.6, 1, 24), ST_PAL.deskLamp, "gloss");
    // the guard's mug (front right): white, a navy band, a ring handle
    const mx = W / 2 - 0.14, mz = D / 2 - 0.1;
    B.add(lathe([[0.001, 0], [0.042, 0], [0.045, 0.01], [0.045, 0.1], [0.04, 0.1], [0.04, 0.02], [0.001, 0.02]], 28).translate(mx, T, mz), "#fbf8f2", "gloss");
    B.add(cylY(0.0455, 0.02, mx, T + 0.06, mz, 28), "#2a3a7a", "gloss");
    B.add(put(new THREE.TorusGeometry(0.027, 0.008, 8, 16), mx + 0.05, T + 0.055, mz), "#fbf8f2", "gloss");
    // the button stand (a short brass column) + the yellow collar
    const bx = BUTTON_C[0] - GUARD_DESK_C[0], bz = BUTTON_C[2] - GUARD_DESK_C[2];
    B.add(cylY(0.085, 0.02, bx, T + 0.01, bz, 28, 0.095), ST_PAL.hqTrim, "brass");
    B.add(cylY(0.04, BUTTON_C[1] - T - 0.04, bx, T + (BUTTON_C[1] - T - 0.04) / 2 + 0.01, bz, 20), ST_PAL.hqTrim, "brass");
    B.add(cylY(BUTTON_R + 0.025, 0.03, bx, BUTTON_C[1] - 0.012, bz, 32, BUTTON_R + 0.03), "#ffd23a", "gloss");
    B.add(cylY(BUTTON_R + 0.026, 0.008, bx, BUTTON_C[1] + 0.002, bz, 32), "#241726", "gloss");
    B.build(g);
    // the lamp's warm bulb glow under the shade (hot)
    const bulb = mk(new THREE.CylinderGeometry(0.02, 0.02, 0.18, 12).rotateZ(Math.PI / 2), hotMat("#fff0b0", 1.6), false); bulb.position.set(lx, T + 0.165, lz); g.add(bulb);
    // THE CAP (moves with the press): a glossy red mushroom dome
    this.cap = new THREE.Group(); this.cap.position.set(bx, BUTTON_C[1], bz); g.add(this.cap);
    this.capMat = colMat(ST_PAL.button, { shininess: 90, specular: new THREE.Color(0.6, 0.55, 0.55) }, 0.18) as THREE.MeshPhongMaterial;
    this.cap.add(mk(new THREE.SphereGeometry(BUTTON_R, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.03 / BUTTON_R, 1), this.capMat));
    this.cap.add(mk(new THREE.CylinderGeometry(BUTTON_R, BUTTON_R, 0.012, 32).translate(0, -0.006, 0), this.capMat));
  }

  // ======================================================== THE CARD EASEL + THE FACE CARDS
  private buildEasel(l: THREE.Group) {
    const g = new THREE.Group(); g.position.set(CARDS_C[0], 0, CARDS_C[2]); g.rotation.y = CARDS_YAW; l.add(g);
    const yc = CARDS_C[1], top = yc + CARD_H / 2, bot = yc - CARD_H / 2, wood = ST_PAL.easel, B = new Batch(0.14);
    B.add(put(rbox(CARD_W + 0.07, CARD_H + 0.07, 0.025, 0.012), 0, yc, -0.025), "#8a5a36", "paint");               // the backing board
    B.add(put(rbox(CARD_W - 0.01, CARD_H - 0.02, 0.012, 0.004), 0, yc - 0.004, -0.006), "#efe6d2", "paint");      // the pad's stack edge
    for (const s of [-1, 1]) B.add(rod3([s * 0.34, top + 0.1, -0.03], [s * 0.47, 0.01, 0.2], 0.022, 10), wood, "paint");   // the front legs (outside the board)
    B.add(rod3([0, top + 0.05, -0.06], [0, 0.01, -0.6], 0.02, 10), wood, "paint");                                // the back leg
    B.add(rod3([-0.36, top + 0.07, -0.04], [0.36, top + 0.07, -0.04], 0.018, 10), wood, "paint");                 // the top rail
    B.add(put(rbox(CARD_W + 0.16, 0.04, 0.11, 0.014), 0, bot - 0.04, 0.03), wood, "paint");                      // the ledge
    for (const s of [-1, 1]) B.add(sph(0.026, s * 0.47, 0.02, 0.2, 1, 0.6, 1), "#4a3424", "rubber");
    // the binding: a brass bar + rings along the top edge
    B.add(put(rbox(CARD_W + 0.02, 0.03, 0.03, 0.01), 0, top + 0.02, 0.0), ST_PAL.hqTrim, "brass");
    for (let i = 0; i < 6; i++) B.add(put(new THREE.TorusGeometry(0.016, 0.004, 6, 14), -0.24 + i * 0.096, top + 0.012, 0.014, 0, Math.PI / 2, 0), "#d8d8e0", "chrome");
    B.build(g);
    this.faces = [0, 1, 2].map((k) => cardFaceTex(k));
    this.under = texMat(this.faces[0], 0.28, { shininess: 10 }) as THREE.MeshPhongMaterial;
    const u = mk(new THREE.PlaneGeometry(CARD_W, CARD_H), this.under, false); u.position.set(0, yc, 0.002); g.add(u);
    // the flipping page: pivots on the binding (top edge), hangs down; a cardboard back
    this.page = new THREE.Group(); this.page.position.set(0, top + 0.014, 0.012); this.page.visible = false; g.add(this.page);
    this.pageMat = texMat(this.faces[0], 0.28, { shininess: 10 }) as THREE.MeshPhongMaterial;
    this.page.add(mk(new THREE.PlaneGeometry(CARD_W, CARD_H).translate(0, -CARD_H / 2 - 0.014, 0), this.pageMat, false));
    this.page.add(mk(new THREE.PlaneGeometry(CARD_W, CARD_H).translate(0, -CARD_H / 2 - 0.014, 0).rotateY(Math.PI), texMat(cardBackTex(), 0.2), false));
  }

  // ======================================================== THE TESTER PODIUMS + BUTTONS
  private buildPodiums(l: THREE.Group) {
    const bands = [ST_PAL.testerA, ST_PAL.testerB, ST_PAL.testerC];
    TESTER_BTN.forEach((P, i) => {
      const g = new THREE.Group(); g.position.set(P[0], 0, P[2]); l.add(g);
      const top = P[1] - 0.04, B = new Batch(0.16);
      B.add(put(rbox(0.42, 0.06, 0.32, 0.02), 0, 0.03, 0), "#3a4a52", "paint");                                  // the dark foot
      B.add(put(rbox(0.36, top - 0.1, 0.27, 0.04), 0, 0.06 + (top - 0.1) / 2, 0), ST_PAL.pedestal, "gloss");    // the podium body
      B.add(put(rbox(0.365, 0.07, 0.275, 0.02), 0, top * 0.62, 0), bands[i], "gloss");                          // the coloured band
      B.add(put(rbox(0.4, 0.045, 0.3, 0.018), 0, top - 0.02, 0), "#e8ecea", "gloss");                            // the top slab
      B.add(cylY(TESTER_BTN_R + 0.024, 0.026, 0, top + 0.013, 0, 32, TESTER_BTN_R + 0.03), "#c8ccd4", "chrome");  // the collar
      B.add(sph(0.022, 0, top * 0.62, 0.142, 1, 1, 0.5, 12), "#fff4b0", "gloss");                                 // a little lamp on the band
      B.build(g);
      const cg = new THREE.Group(); cg.position.set(0, P[1], 0); g.add(cg);
      const m = colMat(ST_PAL.button, { shininess: 90, specular: new THREE.Color(0.6, 0.55, 0.55) }, 0.18) as THREE.MeshPhongMaterial;
      cg.add(mk(new THREE.SphereGeometry(TESTER_BTN_R, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.03 / TESTER_BTN_R, 1), m));
      cg.add(mk(new THREE.CylinderGeometry(TESTER_BTN_R, TESTER_BTN_R, 0.014, 28).translate(0, -0.007, 0), m));
      this.tcaps.push(cg); this.tcapMats.push(m);
    });
  }

  // ======================================================== THE "AT ME!" BAR METER
  private buildBar(l: THREE.Group) {
    const g = new THREE.Group(); g.position.set(BAR_C[0], 0, BAR_C[2]); l.add(g);
    const y0 = BAR_C[1] - BAR_H / 2, B = new Batch(0.14), wz = LAB_BACK_Z - BAR_C[2];
    B.add(put(rbox(BOARD_W + 0.08, BOARD_H + 0.08, 0.035, 0.02), 0, BAR_C[1], 0.0), ST_PAL.hqTrim, "brass");     // the brass frame
    B.add(put(rbox(BAR_W + 0.06, 0.05, 0.14, 0.02), 0, y0 - 0.015, 0.07), ST_PAL.hqTrim, "brass");               // the column's foot cap
    B.add(put(rbox(BAR_W + 0.06, 0.05, 0.14, 0.02), 0, y0 + BAR_H + 0.015, 0.07), ST_PAL.hqTrim, "brass");       // the column's top cap
    // the plate's brass frame + a dark back + 2 wall brackets
    B.add(put(extrude(holedRect(BARPLATE_W + 0.1, BARPLATE_H + 0.1, 0.07, BARPLATE_W - 0.01, BARPLATE_H - 0.01, 0.06), 0.05, 0.014), 0, BARPLATE_Y, 0.03), ST_PAL.hqTrim, "brass");
    B.add(put(rbox(BARPLATE_W + 0.02, BARPLATE_H + 0.02, 0.04, 0.03), 0, BARPLATE_Y, 0.0), "#3a2a30", "paint");
    for (const s of [-1, 1]) B.add(boxG(0.05, 0.05, Math.max(0.02, -wz), s * 0.3, BARPLATE_Y, wz / 2), ST_PAL.hqTrim);
    B.build(g);
    const board = mk(new THREE.PlaneGeometry(BOARD_W, BOARD_H), texMat(barBoardTex(), 0.3), false); board.position.set(0, BAR_C[1], 0.019); g.add(board);
    // the fill (a red rounded slab, scaled in y from its bottom) + the hot meniscus + the glass front
    this.fill = mk(rbox(BAR_W - 0.07, 1, 0.07, 0.025).translate(0, 0.5, 0), colMat(ST_PAL.barFill, { shininess: 70 }, 0.35), false);
    this.fill.position.set(0, y0 + 0.01, 0.075); g.add(this.fill);
    this.meniscus = mk(new THREE.PlaneGeometry(BAR_W - 0.08, 0.022), hotMat("#ff9a7a", 1.5), false); this.meniscus.position.set(0, y0, 0.113); g.add(this.meniscus);
    const glass = glassMesh(rbox(BAR_W, BAR_H, 0.11, 0.05), "#dff4ff", 0.16, 0.55); glass.position.set(0, BAR_C[1], 0.07); g.add(glass);
    this.topGlow = fxCard(0.55, 0.26, softGlowTex("bartop", "255,90,60"), { add: true, order: 6 }); this.topGlow.position.set(0, y0, 0.13); this.topGlow.visible = false; g.add(this.topGlow);
    // THE PLATE + its halo
    this.plateMat = texMat(barPlateTex(), 0.32) as THREE.MeshPhongMaterial;
    const plate = mk(new THREE.PlaneGeometry(BARPLATE_W, BARPLATE_H), this.plateMat, false); plate.position.set(0, BARPLATE_Y, 0.035); g.add(plate);
    this.plateHalo = fxCard(BARPLATE_W * 1.9, BARPLATE_H * 2.6, rectGlowTex("barplate", "255,150,70"), { add: true, order: 3 }); this.plateHalo.position.set(0, BARPLATE_Y, -0.01); this.plateHalo.visible = false; g.add(this.plateHalo);
  }

  // ======================================================== THE STATUE + "WRONG"
  private buildStatue(p: THREE.Group) {
    const g = new THREE.Group(); g.position.set(STATUE_C[0], 0, STATUE_C[2]); g.rotation.y = STATUE_YAW; p.add(g); this.statue = g;
    const W = PLINTH_BW, H = PLINTH_H, S = new Batch(0.1);
    S.add(put(rbox(W + 0.1, 0.1, W + 0.1, 0.02), 0, 0.05, 0), ST_PAL.plinthDk, "matte");                         // the base step
    S.add(put(rbox(W + 0.05, 0.05, W + 0.05, 0.02), 0, 0.12, 0), ST_PAL.plinth, "matte");                         // the base moulding
    S.add(put(rbox(W, H - 0.29, W, 0.02), 0, 0.145 + (H - 0.29) / 2, 0), ST_PAL.plinth, "matte");                  // the die
    S.add(put(rbox(W + 0.05, 0.05, W + 0.05, 0.02), 0, H - 0.12, 0), ST_PAL.plinth, "matte");                      // the cap moulding
    S.add(put(rbox(W + 0.1, 0.08, W + 0.1, 0.025), 0, H - 0.05, 0), "#f2dcae", "matte");                         // the cap slab
    S.build(g);
    // THE BUST (verdigris): a round socle, chest + shoulders (no arms), a jumper collar, a neck, the bean head, ears, a hair cap (top-back
    // only) + forelock tufts, BLANK disc eyes, a round nose, a calm closed smile
    const V = new Batch(0.34), hy = STATUE_HEAD[1];
    V.add(cylY(0.17, 0.05, 0, H + 0.025, 0, 32, 0.2), ST_PAL.statue, "paint");
    V.add(cylY(0.12, 0.08, 0, H + 0.09, 0, 32, 0.15), ST_PAL.statue, "paint");
    V.add(lathe([[0.001, 0.13], [0.13, 0.13], [0.2, 0.17], [0.27, 0.26], [0.31, 0.36], [0.3, 0.44], [0.24, 0.5], [0.13, 0.54], [0.001, 0.55]], 40).scale(1, 1, 0.62).translate(0, H, 0), ST_PAL.statue, "paint");   // the bust: chest + round shoulders
    V.add(put(new THREE.TorusGeometry(0.11, 0.024, 10, 32), 0, H + 0.53, 0.0, Math.PI / 2 - 0.12, 0, 0), ST_PAL.statue, "paint");   // the collar
    V.add(cylY(0.085, 0.16, 0, H + 0.6, 0, 24, 0.095), ST_PAL.statue, "paint");                                   // the neck
    V.add(sph(0.25, 0, hy, 0, 1, 1.08, 0.95, 40), ST_PAL.statue, "paint");                                        // the head
    for (const s of [-1, 1]) V.add(sph(0.06, s * 0.245, hy - 0.01, -0.01, 0.6, 1, 0.9, 16), ST_PAL.statue, "paint");   // the ears
    V.add(put(new THREE.SphereGeometry(0.262, 40, 14, 0, Math.PI * 2, 0, Math.PI * 0.46).scale(1, 1.06, 0.98), 0, hy + 0.02, -0.02, -0.42, 0, 0), ST_PAL.statue, "paint");   // the hair cap
    for (const [x, y, z, r, rz] of [[-0.12, 0.215, 0.135, 0.1, 0.5], [0.02, 0.245, 0.125, 0.11, 0.1], [0.14, 0.2, 0.13, 0.09, -0.5]] as const)
      V.add(put(sph(r, 0, 0, 0, 1, 0.45, 0.8, 18), x, hy + y, z, 0.35, 0, rz), ST_PAL.statue, "paint");          // a swoopy fringe
    V.add(sph(0.045, 0, hy - 0.03, 0.236, 1, 0.9, 0.8, 16), ST_PAL.statue, "paint");                              // the nose
    for (const s of [-1, 1]) V.add(sph(0.05, s * 0.09, hy + 0.04, 0.21, 1, 1.15, 0.42, 20), ST_PAL.statueHi, "paint");   // BLANK DISC EYES
    V.add(put(new THREE.TorusGeometry(0.065, 0.009, 8, 20, Math.PI * 0.62), 0, hy - 0.055, 0.214, -0.25, 0, Math.PI * 1.19), ST_PAL.statueDk, "paint");   // the calm smile
    for (const m of V.build(g)) patina(m, ST_PAL.statue, ST_PAL.statueHi, ST_PAL.statueDk);
    // THE "WRONG" STAMP on the plinth front (NOINK card; slams in via wrongAt)
    const sh = (STAMP_W * STAMP_PX.h) / STAMP_PX.w;
    this.stamp = fxCard(STAMP_W, sh, wrongStampTex(), { order: 6 }); this.stamp.position.set(0, STAMP_Y, W / 2 + 0.006); this.stamp.rotation.z = STAMP_ROT; this.stamp.visible = false; g.add(this.stamp);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "brain") {
      // ---- THE GAZE-O-METER ----
      const D = dialAt(id, t);
      this.needle.rotation.z = -D.needle * DIAL_SWING;
      this.q.visible = D.q > 0.01; this.q.scale.setScalar(Math.max(0.01, D.q)); (this.q.material as THREE.MeshBasicMaterial).opacity = clamp01(D.q * 2.5);
      this.secGlow.visible = D.lit > 0.01; (this.secGlow.material as THREE.MeshBasicMaterial).color.setScalar(1.4 * D.lit);
      this.flash.visible = D.snap > 0.02; (this.flash.material as THREE.MeshBasicMaterial).color.setScalar(1.8 * D.snap); this.flash.scale.setScalar(1 + 0.12 * (1 - D.snap));
      // THE READOUT: lit with dialAt.lit (shot 4: each snap; residual glow)
      const lit = D.lit, ro = this.readOn.material as THREE.MeshBasicMaterial;
      this.readOn.visible = lit > 0.01; ro.opacity = clamp01(lit * 1.25); ro.color.setScalar(1.0 + 0.25 * D.snap);
      this.readHalo.visible = lit > 0.01; (this.readHalo.material as THREE.MeshBasicMaterial).color.setScalar(0.85 * lit + 0.6 * D.snap);
      // ---- THE BEACON ----
      const A = alarmAt(id, t), up = backOut(A.on);
      this.beacon.rotation.x = 1.35 * (1 - up);
      this.domeMat.color.set("#5a1418").lerp(new THREE.Color(2.4, 0.35, 0.28), clamp01(A.on * 1.4));
      this.stripe.visible = A.on > 0.05; this.stripe.rotation.y = A.spin; (this.stripe.material as THREE.MeshBasicMaterial).color.setScalar(1.6 * A.on);
      const face = Math.max(0, Math.cos(A.spin));
      this.beaconHalo.visible = A.on > 0.02; (this.beaconHalo.material as THREE.MeshBasicMaterial).color.setScalar(A.on * (0.55 + 0.75 * face));
      // ---- THE BUTTON ----
      const G = guardAt(id, t);
      this.cap.position.y = BUTTON_C[1] - 0.02 * G.press;
      this.capMat.emissive.set(ST_PAL.button).multiplyScalar(0.18 + 0.5 * G.press);
    } else if (place === "lab") {
      // ---- THE CARDS ----
      const C = cardsAt(id, t), flipping = C.flip > 0;
      this.under.map = this.faces[Math.min(2, C.shown + (flipping ? 1 : 0))]; this.under.emissiveMap = this.under.map;
      this.page.visible = flipping;
      if (flipping) {
        this.pageMat.map = this.faces[C.shown]; this.pageMat.emissiveMap = this.pageMat.map;
        const u = clamp01(C.flip * 1.2), e = u * u * (3 - 2 * u);
        this.page.rotation.x = -Math.PI * 1.62 * e;
      }
      // ---- THE PODIUM BUTTONS ----
      this.tcaps.forEach((cg, i) => {
        const T = testerAt(i, t);
        cg.position.y = TESTER_BTN[i][1] - 0.02 * T.press;
        this.tcapMats[i].emissive.set(ST_PAL.button).multiplyScalar(0.18 + 0.55 * T.press);
      });
      // ---- THE BAR ----
      const Bb = barAt(id, t), y0 = BAR_C[1] - BAR_H / 2;
      const lv = clamp01(Bb.level + 0.012 * Bb.tick * Math.sin(Bb.tick * 9)), h = Math.max(0.01, BAR_H * lv - 0.02);
      this.fill.scale.y = h; this.meniscus.position.y = y0 + 0.01 + h;
      this.topGlow.visible = Bb.tick > 0.02 || Bb.flash > 0.02; this.topGlow.position.y = y0 + 0.01 + h;
      (this.topGlow.material as THREE.MeshBasicMaterial).color.setScalar(0.9 * Bb.tick + 0.25 * Bb.flash);
      this.plateMat.emissive.setScalar(0.32 + 0.18 * Bb.flash);
      this.plateHalo.visible = Bb.flash > 0.01; (this.plateHalo.material as THREE.MeshBasicMaterial).color.setScalar(0.9 * Bb.flash);
    } else {
      // ---- THE STATUE (shot 5 only) + "WRONG" ----
      this.statue.visible = id === 5;
      const k = wrongAt(id, t), a = clamp01((f - (STAMP_F.wrong - 7)) / 2);
      this.stamp.visible = k > 0.01 && a > 0.01; this.stamp.scale.setScalar(Math.max(0.01, k));
      const m = this.stamp.material as THREE.MeshBasicMaterial; m.opacity = a; m.color.setScalar(0.92);
    }
  }
}
