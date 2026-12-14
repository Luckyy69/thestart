// OWNER: agent b (interior / props). THE GAG MACHINES of "Body Alarm" (body.ts holds the contracts + the Body class; every animated value
// arrives as a plain number from the story / body contracts, so each class is a pure function of what it is given):
//   ROOM    BedsideTable (a round sage table on 3 splayed legs, a drawer + knob), AlarmClock (a chunky RED twin-bell clock: a round drum
//           on two brass ball feet, two brass bells + a brass hammer between them, a red top BUTTON, a BIG cream digital face drawn by
//           glyph drawClockFace in a Dyn canvas)
//   BRAIN   Dial (THE "SECRET ALARM" DIAL: a brass ring, a cream face (12 / 3 / 6 / 9), a red arrow hand with a dangling "WAKE" tag, a dark
//           window ABOVE the centre that pops "6:00", the crank gearbox + arm + red knob, the cream 2-line "SECRET / ALARM" plaque under it),
//           Tank (a glass tank on a brass plinth, brass bands + lid, glowing ORANGE hormone with round bubbles rising inside, the hanging
//           "WAKE-UP / HORMONE" plate), Valve (a red spoked wheel on a brass valve body, the outlet stub, the brass TAP spout under it),
//           PipeRun (the CLEAR glass pipe along HORMONE_PIPE: rounded elbows, brass collars, a soft highlight stripe, brass feeds down to
//           the blind rollers), WallClock (a round brass-rimmed wall clock, a big cream digital face), Gauge (the "WAKE" gauge: moon ->
//           sun arc, a red needle), Blind (an EYELID BLIND: a round pink lid with a lash fringe in the eye-window well + a brass roller with
//           the fabric roll), StatusSign (a grey POLE on a round foot, a dark board with glowing amber 2-line caps that rides up the pole
//           and flips from its blank back to its face), Armchair (a squashy plum armchair).
// Nothing reads as text except the words listed in body_alart.ts. Nothing pops (every appearance is scaled / slid / flipped in).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { AL_PAL, V3 } from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3, boxG, glassMesh, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, rrShape, extrude, lathe, glowDot, cl01, Dyn, put } from "./body_alkit";
import {
  plaqueTex, dialFaceTex, handTex, wakeTagTex, tankLabelTex, statusTex, statusBackTex, gaugeTex, drawLid, drawFace, drawDialWindow, knitTex, webTex,
  PLAQUE_PX, HAND_PX, HAND_PIVOT, TAG_PX, TANKLBL_PX, STATUS_PX, LID_PX, CLOCKF_PX, GAUGE_A,
} from "./body_alart";

const P = AL_PAL;
const TAU = Math.PI * 2;
const q = (v: number, n = 32) => Math.round(v * n);
/** a textured plane (painted two-tone Phong + self-glow) */
const card = (w: number, h: number, map: THREE.Texture, glow = 0.25, o: THREE.MeshPhongMaterialParameters = {}) => mk(new THREE.PlaneGeometry(w, h), texMat(map, glow, o), false);
const emi = (m: THREE.Mesh, k: number) => { (m.material as THREE.MeshPhongMaterial).emissive.setScalar(k); };

// ============================================================ THE BEDROOM
/** THE BEDSIDE TABLE: group origin = the table's floor centre (NIGHTSTAND_C); the top surface at `top` */
export class BedsideTable {
  root = new THREE.Group();
  constructor(r: number, top: number) {
    const B = new Batch(0.22), th = 0.04;
    B.add(cylY(r, th, 0, top - th / 2, 0, 40), P.table, "paint");
    B.add(torusZ(r - 0.004, 0.012, 0, 0, 0, 48, 8).rotateX(Math.PI / 2).translate(0, top - 0.004, 0), P.tableDk, "paint");
    B.add(cylY(r * 0.86, 0.13, 0, top - th - 0.065, 0, 32), P.table, "paint");                 // the apron / drawer drum
    B.add(boxG(r * 0.9, 0.085, 0.02, 0, top - th - 0.065, r * 0.84), P.tableDk, "paint");       // the drawer front
    B.add(sph(0.018, 0, top - th - 0.065, r * 0.86 + 0.02, 1, 1, 0.8), P.bell, "brass");        // the knob
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.5, x0 = Math.sin(a) * r * 0.55, z0 = Math.cos(a) * r * 0.55, x1 = Math.sin(a) * r * 0.82, z1 = Math.cos(a) * r * 0.82;
      B.add(rod3([x0, top - th - 0.12, z0], [x1, 0.02, z1], 0.022, 10, 0.016), P.tableDk, "paint");
      B.add(sph(0.022, x1, 0.02, z1), P.tableDk, "paint");
    }
    B.build(this.root);
  }
}

/** THE ALARM CLOCK: group origin = CLOCK_C (world; yawed by the caller); the drum centre at local y DRUM_Y. Exposes local points. */
export const CLK = { R: 0.15, D: 0.11, DRUM_Y: 0.04, FACE_W: 0.25, BELL_X: 0.105, BELL_Y: 0.175, BTN: [0, 0.215, -0.032] as V3, FEET_Y: -0.14 };
export class AlarmClock {
  root = new THREE.Group();
  private hop = new THREE.Group(); private hammer = new THREE.Group(); private button: THREE.Mesh; private face: THREE.Mesh; private dyn = new Dyn(CLOCKF_PX.w, CLOCKF_PX.h);
  private glow: THREE.Sprite;
  constructor() {
    this.root.add(this.hop);
    const { R, D, DRUM_Y: y0 } = CLK, B = new Batch(0.25);
    // the drum: a red round body, a rolled back edge, a brass bezel ring on the front
    B.add(cylZ(R, D, 0, y0, 0, 48), P.clock, "gloss");
    B.add(torusZ(R - 0.004, 0.014, 0, y0, D / 2, 48, 10), P.bell, "brass");
    B.add(torusZ(R - 0.006, 0.01, 0, y0, -D / 2, 48, 8), P.clockDk, "gloss");
    B.add(cylZ(R * 0.55, 0.02, 0, y0, -D / 2 - 0.01, 28), P.clockDk, "gloss");                    // the back plate
    // two brass ball feet on little stems
    for (const s of [-1, 1]) { B.add(rod3([s * 0.07, y0 - R + 0.02, 0], [s * 0.1, CLK.FEET_Y + 0.02, 0], 0.012), P.bellDk, "brass"); B.add(sph(0.022, s * 0.1, CLK.FEET_Y, 0, 1, 0.8, 1), P.bell, "brass"); }
    // the two bells (brass domes tilted outward) on short posts + the arched bell bracket
    for (const s of [-1, 1]) {
      const bx = s * CLK.BELL_X, by = y0 + CLK.BELL_Y;
      const bell = lathe([[0.001, 0.07], [0.025, 0.066], [0.05, 0.045], [0.064, 0.012], [0.068, 0], [0.06, 0], [0.001, 0.004]], 32);
      bell.rotateZ(-s * 0.55); bell.translate(bx, by - 0.02, 0);
      B.add(bell, P.bell, "brass", THREE.DoubleSide);
      B.add(sph(0.012, bx - s * 0.035, by + 0.035, 0), P.bellDk, "brass");
      B.add(rod3([s * 0.05, y0 + R * 0.9, 0], [bx - s * 0.01, by - 0.01, 0], 0.009), P.bellDk, "brass");
    }
    B.build(this.hop);
    // the top BUTTON (pressed by BEAN's fingertips: moves down with tap)
    this.button = mk(cylY(0.026, 0.024, 0, 0, 0, 24), colMat(P.clock, {}, 0.2)); this.button.position.set(CLK.BTN[0], CLK.BTN[1] - 0.012, CLK.BTN[2]); this.hop.add(this.button);
    const stem = mk(cylY(0.012, 0.03, CLK.BTN[0], y0 + R + 0.005, CLK.BTN[2], 12), colMat(P.bellDk, {}, 0.1)); this.hop.add(stem);
    // THE HAMMER: a brass arm pivoting at the top centre (in front of the button), a ball striker between the bells
    const HB = new Batch(0.25); HB.add(rod3([0, 0, 0], [0, 0.085, 0], 0.007), P.bellDk, "brass"); HB.add(sph(0.017, 0, 0.09, 0), P.bell, "brass"); HB.build(this.hammer);
    this.hammer.position.set(0, y0 + R - 0.005, 0.03); this.hop.add(this.hammer);
    // THE FACE (Dyn: drawClockFace) + a soft warm glow in front of it
    this.face = mk(new THREE.PlaneGeometry(CLK.FACE_W, CLK.FACE_W * (CLOCKF_PX.h / CLOCKF_PX.w)), texMat(this.dyn.tex, 0.6, { transparent: true, alphaTest: 0.05 }), false);
    this.face.position.set(0, y0, D / 2 + 0.004); this.hop.add(this.face);
    this.glow = glowDot("clockface", "rgba(255,200,120,0.55)", "rgba(255,170,90,0.18)"); this.glow.scale.setScalar(0.62); this.glow.position.set(0, y0, -D / 2 - 0.06); this.hop.add(this.glow);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** K = clockAt (bed); f = frame */
  update(K: { text: string; flip: number; ring: number; hammer: number; shake: number; tap: number; glow: number }, f: number) {
    this.hop.position.y = 0.012 * K.shake;
    this.hop.rotation.z = K.ring ? 0.05 * K.hammer * K.shake : 0;
    this.button.position.y = CLK.BTN[1] - 0.012 - 0.012 * K.tap;
    // hammer: 0 = FROZEN a hair from the RIGHT bell (frame 0); +-1 = striking either bell (a 2-drawing rattle)
    this.hammer.rotation.z = -(K.ring ? 0.62 * K.hammer : 0.5);
    this.dyn.set(`${K.text}|${q(K.glow, 20)}|${q(K.flip, 12)}`, (g) => drawFace(g, K.text, { glow: K.glow, flip: K.flip }));
    emi(this.face, 0.45 + 0.35 * K.glow);
    (this.glow.material as THREE.SpriteMaterial).opacity = 0.55 + 0.45 * K.glow;
    void f;
  }
}

// ============================================================ THE BRAIN NIGHT SHIFT
/** THE "SECRET ALARM" DIAL: group origin = DIAL_C (local to its place parent). plaque: local centre + size; crank: local hub (CRANK_C - DIAL_C) */
export const DIALK = { faceR: 0.445, handL: 0.46, handW: 0.115, tip: 0.36, win: [0, 0.215] as [number, number], winW: 0.42, plaqueW: 1.1 };
export class Dial {
  root = new THREE.Group();
  private face: THREE.Mesh; private hand = new THREE.Group(); private tag = new THREE.Group(); private win: THREE.Mesh; private winDyn = new Dyn(CLOCKF_PX.w, CLOCKF_PX.h);
  private plaque: THREE.Mesh; private plaqueGlow: THREE.Sprite; private faceGlow: THREE.Sprite; private arm = new THREE.Group(); private shake = new THREE.Group();
  readonly plaqueC: V3; readonly plaqueH: number;
  constructor(R: number, plaqueC: V3, crankHub: V3) {
    this.root.add(this.shake);
    const B = new Batch(0.2), S = this.shake;
    // the brass body: a back drum, a fat front ring, 4 rivets
    B.add(cylZ(R, 0.05, 0, 0, -0.025, 64), P.dialDk, "brass");
    const ring = new THREE.Shape(); ring.absarc(0, 0, R, 0, TAU, false); const hole = new THREE.Path(); hole.absarc(0, 0, DIALK.faceR, 0, TAU, true); ring.holes.push(hole);
    B.add(extrude(ring, 0.07, 0.014).translate(0, 0, 0.02), P.dial, "brass");
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + TAU / 8; B.add(sph(0.018, Math.cos(a) * (R - 0.028), Math.sin(a) * (R - 0.028), 0.058, 1, 1, 0.6), P.dialDk, "brass"); }
    // the crank gearbox: a brass drum on the rim's lower right + a bridge to the ring
    const [hx, hy, hz] = crankHub;
    B.add(cylZ(0.06, hz + 0.03, hx, hy, (hz - 0.06) / 2, 28), P.dial, "brass");
    // the bridge: a straight brass post from the ring's rim (directly above the hub) down to the gearbox
    const ry = Math.abs(hx) < R ? -Math.sqrt(R * R - hx * hx) * 0.97 : hy * 0.8;
    B.add(rod3([hx, ry, 0.0], [hx, hy, 0.0], 0.035), P.dialDk, "brass");
    B.build(S);
    // the cream face (lights up on "clock")
    this.face = mk(new THREE.CircleGeometry(DIALK.faceR, 64), texMat(dialFaceTex(), 0.25), false); this.face.position.z = 0.03; S.add(this.face);
    this.faceGlow = glowDot("dialface", "rgba(255,236,180,0.5)", "rgba(255,200,120,0.15)"); this.faceGlow.scale.setScalar(R * 3.2); this.faceGlow.position.z = -0.08; S.add(this.faceGlow);
    // the "6:00" window ABOVE the centre (the hand points DOWN at six: the window stays clear)
    const ww = DIALK.winW, wh = ww * (CLOCKF_PX.h / CLOCKF_PX.w);
    this.win = mk(new THREE.PlaneGeometry(ww, wh), texMat(this.winDyn.tex, 0.55, { transparent: true, alphaTest: 0.05 }), false); this.win.position.set(DIALK.win[0], DIALK.win[1], 0.034); S.add(this.win);
    const WB = new Batch(0.2); WB.add(extrude(rrShape(ww + 0.045, wh + 0.045, 0.075), 0.012, 0.004).translate(DIALK.win[0], DIALK.win[1], 0.025), P.dialDk, "brass"); WB.build(S);
    this.win.renderOrder = 2;
    // THE HAND (a red arrow; pivot at the centre) + its brass centre cap; THE "WAKE" TAG dangling from its tip (always upright)
    const hl = DIALK.handL, hw = hl * (HAND_PX.w / HAND_PX.h);
    const hg = new THREE.PlaneGeometry(hw, hl); hg.translate(0, hl * (0.5 - HAND_PIVOT), 0);
    const hand = mk(hg, texMat(handTex(), 0.3, { transparent: true, alphaTest: 0.4 }), false); hand.layers.set(NOINK); this.hand.add(hand);
    this.hand.position.z = 0.045; S.add(this.hand);
    const CB = new Batch(0.25); CB.add(sph(0.045, 0, 0, 0.055, 1, 1, 0.55), P.dial, "brass"); CB.add(sph(0.015, 0, 0, 0.078), P.dialDk, "brass"); CB.build(S);
    const tw = 0.2, th = tw * (TAG_PX.h / TAG_PX.w), tg = new THREE.PlaneGeometry(tw, th); tg.translate(0, -th / 2 + 0.008, 0);
    const tag = mk(tg, texMat(wakeTagTex(), 0.35, { transparent: true, alphaTest: 0.4 }), false); tag.layers.set(NOINK); this.tag.add(tag);
    const ring2 = mk(torusZ(0.012, 0.004, 0, 0.004, 0, 16, 6), colMat(P.dialDk, {}, 0.2)); this.tag.add(ring2);
    this.tag.position.z = 0.056; S.add(this.tag);
    // THE CRANK: an arm from the hub to the knob (radius 0.07 = the dialBodyAt.knob contract) + a red knob with a grip stub
    const AB = new Batch(0.25);
    AB.add(rod3([0, 0, 0], [0.07, 0, 0], 0.014), P.dial, "brass"); AB.add(cylZ(0.026, 0.03, 0, 0, -0.01, 18), P.dial, "brass");
    AB.add(sph(0.034, 0.07, 0, 0.0), P.valve, "gloss"); AB.add(cylZ(0.016, 0.06, 0.07, 0, 0.03, 12), P.valve, "gloss");
    AB.build(this.arm); this.arm.position.set(hx, hy, hz); this.root.add(this.arm);
    // THE PLAQUE (2 lines "SECRET" / "ALARM"): brass-edged cream plate on the wall under the dial (lights up on "secret")
    this.plaqueC = plaqueC; const pw = DIALK.plaqueW, ph = pw * (PLAQUE_PX.h / PLAQUE_PX.w); this.plaqueH = ph;
    const PB = new Batch(0.2); PB.add(rbox(pw + 0.03, ph + 0.03, 0.035, 0.03).translate(plaqueC[0], plaqueC[1], plaqueC[2] - 0.02), P.dialDk, "brass"); PB.build(this.root);
    this.plaque = card(pw, ph, plaqueTex(), 0.3); this.plaque.position.set(plaqueC[0], plaqueC[1], plaqueC[2] + 0.0); this.root.add(this.plaque);
    this.plaqueGlow = glowDot("plaque", "rgba(255,236,170,0.6)", "rgba(255,200,110,0.2)"); this.plaqueGlow.scale.set(pw * 1.7, ph * 2.2, 1); this.plaqueGlow.position.set(plaqueC[0], plaqueC[1], plaqueC[2] - 0.05); this.root.add(this.plaqueGlow);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** D = dialAt; f = frame; moving = the hand's angular speed (rad / frame) */
  update(D: { angle: number; crank: number; set: number; setK: number; glow: number; face: number; tick: number }, f: number, moving: number, lit: number) {
    this.hand.rotation.z = -D.angle;
    const tip = DIALK.tip, tx = Math.sin(D.angle) * tip, ty = Math.cos(D.angle) * tip;
    this.tag.position.set(tx, ty, 0.056);
    this.tag.rotation.z = THREE.MathUtils.clamp(-moving * 4, -0.5, 0.5) + 0.25 * D.set * Math.sin(f * 1.3) + 0.12 * D.tick * Math.sin(f * 1.6);
    this.arm.rotation.z = D.crank;
    this.shake.position.x = 0.006 * D.set * Math.sin(f * 2.2); this.shake.position.y = 0.004 * D.set * Math.sin(f * 2.9 + 1);
    this.winDyn.set(`w|${q(D.setK, 40)}`, (g) => drawDialWindow(g, D.setK));
    emi(this.face, (0.22 + 0.5 * D.face) * lit);
    (this.faceGlow.material as THREE.SpriteMaterial).opacity = D.face * lit;
    emi(this.plaque, (0.3 + 0.55 * D.glow) * Math.max(0.6, lit));
    (this.plaqueGlow.material as THREE.SpriteMaterial).opacity = D.glow * lit;
  }
}

/** THE HORMONE TANK: group origin = TANK_C (the floor centre). label: local plate centre (in front of the glass, hung on 2 brass straps) */
export const TANKK = { plinth: 0.13, top: 1.56, labelW: 0.98 };
export class Tank {
  root = new THREE.Group();
  private liquid: THREE.Mesh; private liqMat: THREE.MeshPhongMaterial; private bubbles: THREE.Mesh[] = []; private glow: THREE.Sprite; private label: THREE.Mesh; private glass: THREE.Mesh;
  private dust: THREE.Mesh; private top: THREE.Mesh;
  constructor(R: number, H: number, labelC: V3) {
    const B = new Batch(0.2), y0 = TANKK.plinth, y1 = TANKK.top;
    B.add(lathe([[0.001, 0], [R + 0.06, 0], [R + 0.06, 0.05], [R + 0.03, y0 - 0.02], [R + 0.01, y0], [0.001, y0]], 48), P.dialDk, "brass");
    for (const y of [y0 + 0.02, y1 - 0.02]) B.add(torusZ(R + 0.012, 0.026, 0, 0, 0, 56, 10).rotateX(Math.PI / 2).translate(0, y, 0), P.dial, "brass");
    B.add(torusZ(R + 0.008, 0.016, 0, 0, 0, 56, 8).rotateX(Math.PI / 2).translate(0, (y0 + y1) / 2, 0), P.dial, "brass");
    B.add(lathe([[0.001, H - 0.02], [0.06, H - 0.03], [R * 0.55, H - 0.07], [R * 0.9, y1 + 0.04], [R + 0.03, y1 + 0.01], [R + 0.03, y1], [0.001, y1]], 48), P.dial, "brass");
    B.add(sph(0.05, 0, H, 0), P.dialDk, "brass");
    // the label straps (from the top band down to the plate's top corners)
    const lx = labelC[0], lz = labelC[2], lw = TANKK.labelW, lh = lw * (TANKLBL_PX.h / TANKLBL_PX.w);
    for (const s of [-1, 1]) B.add(rod3([lx + s * lw * 0.36, y1 - 0.02, Math.sqrt(Math.max(0, (R + 0.02) ** 2 - (s * lw * 0.36) ** 2))], [lx + s * lw * 0.36, labelC[1] + lh / 2, lz - 0.015], 0.012), P.dialDk, "brass");
    B.add(rbox(lw + 0.03, lh + 0.03, 0.03, 0.03).translate(lx, labelC[1], lz - 0.018), P.dialDk, "brass");
    B.build(this.root);
    // the glass + the hormone
    this.glass = glassMesh(new THREE.CylinderGeometry(R, R, y1 - y0, 56, 1, true).translate(0, (y0 + y1) / 2, 0), "#dff2ff", 0.16, 0.6); this.root.add(this.glass);
    this.liqMat = colMat(P.hormone, { shininess: 60 }, 0.5);
    this.liquid = mk(new THREE.CylinderGeometry(R - 0.035, R - 0.035, 1, 48), this.liqMat, false); this.root.add(this.liquid);
    this.top = mk(new THREE.CircleGeometry(R - 0.035, 48).rotateX(-Math.PI / 2), colMat(P.hormoneHi, {}, 0.7), false); this.root.add(this.top);
    this.top.add(mk(torusZ(R - 0.04, 0.012, 0, 0, 0, 48, 6).rotateX(Math.PI / 2), colMat("#fff0c0", {}, 0.8), false));
    // the glass glints: two soft vertical white streaks on the front-left of the glass (NOINK)
    const gm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.3, 1.35), transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false });
    for (const [a, w] of [[-0.62, 0.07], [-0.36, 0.025], [0.55, 0.03]] as [number, number][]) {
      const gl = mk(new THREE.CylinderGeometry(R + 0.004, R + 0.004, y1 - y0 - 0.12, 8, 1, true, Math.PI / 2 + a - w / R, (2 * w) / R).translate(0, (y0 + y1) / 2, 0), gm, false);
      gl.layers.set(NOINK); gl.renderOrder = 6; this.root.add(gl);
    }
    // a small blank pressure gauge on a stub at the tank's upper left
    const GB = new Batch(0.25), ga = -2.1, gx = Math.cos(ga) * (R + 0.08), gz = -Math.sin(ga) * (R + 0.08);
    GB.add(rod3([Math.cos(ga) * R, 1.32, -Math.sin(ga) * R], [gx, 1.32, gz], 0.018), P.dialDk, "brass");
    GB.add(cylY(0.085, 0.035, 0, 0, 0, 32).rotateX(Math.PI / 2).rotateY(Math.PI / 2 - ga).translate(gx, 1.32, gz), P.dial, "brass");
    GB.build(this.root);
    const bm = colMat(P.hormoneHi, { transparent: true, opacity: 0.9 }, 0.7);
    for (let i = 0; i < 9; i++) { const b = mk(new THREE.SphereGeometry(1, 14, 10), bm, false); this.bubbles.push(b); this.root.add(b); }
    this.glow = glowDot("tank", "rgba(255,170,80,0.5)", "rgba(255,130,40,0.16)"); this.glow.scale.set(R * 4.2, H * 1.5, 1); this.glow.position.set(0, H * 0.45, -R * 0.2); this.root.add(this.glow);
    this.label = card(lw, lh, tankLabelTex(), 0.3); this.label.position.set(lx, labelC[1], lz); this.root.add(this.label);
    // shot 4: a grey dust film inside the empty glass
    this.dust = mk(new THREE.CylinderGeometry(R - 0.01, R - 0.01, 0.05, 40), colMat("#8a7a6a", { transparent: true, opacity: 0.7 }, 0.1), false); this.dust.position.y = y0 + 0.025; this.root.add(this.dust);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** H = hormoneAt; f = frame; R = radius */
  update(H: { tank: number; label: number; dry: number; flow: number }, f: number, R: number) {
    const y0 = TANKK.plinth, full = (TANKK.top - y0 - 0.06) * 0.86 * cl01(H.tank), on = H.tank > 0.01;
    this.liquid.visible = on; this.liquid.scale.set(1, Math.max(0.001, full), 1); this.liquid.position.y = y0 + full / 2;
    this.top.visible = on; this.top.position.y = y0 + full + 0.001;
    this.liqMat.emissive.set(P.hormone).multiplyScalar(0.5 + 0.12 * H.flow);
    this.glow.visible = on; this.dust.visible = H.dry > 0.5;
    this.bubbles.forEach((b, i) => {
      const per = 70 + 23 * (i % 4), u = (((f + i * 37) / per) % 1 + 1) % 1, a = i * 2.4;
      const r = 0.018 + 0.012 * ((i * 7) % 3), yy = y0 + 0.08 + u * (full - 0.14);
      b.visible = on && full > 0.2; b.scale.setScalar(r * (0.7 + 0.3 * Math.sin(u * Math.PI)));
      b.position.set(Math.cos(a) * R * 0.55 + 0.02 * Math.sin(f * 0.11 + i), yy, Math.sin(a) * R * 0.55 + R * 0.25);
    });
    emi(this.label, 0.3 + 0.55 * H.label);
  }
}

/** THE VALVE: the wheel (centre VALVE_C, plane z + 0.04: the grips contract), the brass valve body behind it, the tank feed, the outlet stub
 *  to the glass pipe, THE TAP spout under it (mouth at SPOUT_C, pointing down). Group origin = the place origin (local coordinates). */
export class Valve {
  root = new THREE.Group();
  private wheel = new THREE.Group(); private web: THREE.Mesh;
  constructor(C: V3, D: number, spout: V3, tankC: V3, tankR: number, pipe0: V3) {
    const B = new Batch(0.22), bz = C[2] - 0.07;
    // the valve body (a brass ball + flanges)
    B.add(sph(0.075, C[0], C[1], bz), P.dial, "brass");
    B.add(cylZ(0.022, 0.12, C[0], C[1], C[2] - 0.015, 14), P.dialDk, "brass");                       // the stem to the wheel
    // the feed from the tank wall (left) + the outlet stub to the glass pipe (right)
    const dx = C[0] - tankC[0], dz = bz - tankC[2], n = Math.hypot(dx, dz), sx = tankC[0] + (dx / n) * (tankR - 0.02), sz = tankC[2] + (dz / n) * (tankR - 0.02);
    B.add(rod3([sx, C[1], sz], [C[0] - 0.05, C[1], bz], 0.035), P.dial, "brass");
    B.add(cylX(0.05, 0.03, sx + (dx / n) * 0.03, C[1], sz + (dz / n) * 0.03, 18).rotateY(0), P.dialDk, "brass");
    B.add(rod3([C[0] + 0.05, C[1], bz], [pipe0[0] - 0.01, pipe0[1], pipe0[2] - 0.005], 0.035), P.dial, "brass");
    // THE TAP: down from the body, an elbow forward, a flared mouth pointing down at the spout point
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(C[0], C[1] - 0.06, bz), new THREE.Vector3(C[0], spout[1] + 0.12, bz), new THREE.Vector3(C[0], spout[1] + 0.08, (bz + spout[2]) / 2 + 0.01), new THREE.Vector3(spout[0], spout[1] + 0.05, spout[2])], false, "centripetal");
    B.add(new THREE.TubeGeometry(curve, 24, 0.026, 12, false), P.dial, "brass");
    B.add(lathe([[0.024, 0.05], [0.028, 0.02], [0.04, 0.0], [0.03, 0.0]], 20).translate(spout[0], spout[1], spout[2]), P.dialDk, "brass", THREE.DoubleSide);
    B.build(this.root);
    // THE WHEEL (red, 5 spokes, a hub, 5 knobbly grips on the rim)
    const r = D / 2, WB = new Batch(0.28);
    WB.add(torusZ(r - 0.02, 0.024, 0, 0, 0, 56, 12), P.valve, "gloss");
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + Math.PI / 2; WB.add(rod3([0, 0, 0], [Math.cos(a) * (r - 0.02), Math.sin(a) * (r - 0.02), 0], 0.014), P.valve, "gloss"); WB.add(sph(0.026, Math.cos(a + TAU / 10) * (r - 0.02), Math.sin(a + TAU / 10) * (r - 0.02), 0, 1, 1, 1), P.clockDk, "gloss"); }
    WB.add(cylZ(0.045, 0.05, 0, 0, 0, 24), P.valve, "gloss"); WB.add(sph(0.026, 0, 0, 0.028), P.dial, "brass");
    WB.build(this.wheel); this.wheel.position.set(C[0], C[1], C[2] + 0.04); this.root.add(this.wheel);
    // the dry-day cobweb between the tap and the wheel (shot 4)
    this.web = mk(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: webTex(), transparent: true, depthWrite: false, opacity: 0.8 }), false);
    this.web.layers.set(NOINK); this.web.position.set(spout[0] + 0.06, spout[1] + 0.1, spout[2] + 0.02); this.web.rotation.z = Math.PI; this.root.add(this.web);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(spin: number, dry: number) { this.wheel.rotation.z = -spin; this.web.visible = dry > 0.5; }
}

/** THE GLASS PIPE along a polyline (rounded elbows r = bend), brass collars at the ends + joints, a soft highlight stripe; feeds = x positions
 *  on the LAST horizontal run where a brass stub drops to a roller at y rollerY, z rollerZ */
export class PipeRun {
  root = new THREE.Group();
  constructor(pts: V3[], rad: number, bend: number, feeds: number[], rollerY: number, rollerZ: number) {
    const path = new THREE.CurvePath<THREE.Vector3>(), V = (p: V3) => new THREE.Vector3(...p);
    let cur = V(pts[0]);
    for (let i = 1; i < pts.length; i++) {
      const A = V(pts[i - 1]), Bp = V(pts[i]), last = i === pts.length - 1;
      const dir = Bp.clone().sub(A).normalize();
      const end = last ? Bp : Bp.clone().addScaledVector(dir, -bend);
      path.add(new THREE.LineCurve3(cur.clone(), end));
      if (!last) { const Cn = V(pts[i + 1]), d2 = Cn.clone().sub(Bp).normalize(), out = Bp.clone().addScaledVector(d2, bend); path.add(new THREE.QuadraticBezierCurve3(end, Bp.clone(), out)); cur = out; }
    }
    const L = path.getLength(), segs = Math.max(40, Math.round(L * 60));
    this.root.add(glassMesh(new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, segs, rad, 20, false), "#e8f6ff", 0.2, 0.62));
    // the highlight stripe (a thin pale rod just inside the glass, up-front)
    const hl = new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, segs, rad * 0.12, 6, false);
    const hp = hl.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < hp.count; i++) hp.setXYZ(i, hp.getX(i) - rad * 0.35, hp.getY(i) + rad * 0.4, hp.getZ(i) + rad * 0.55);
    const hm = mk(hl, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.45, 1.5), transparent: true, opacity: 0.55, toneMapped: false, depthWrite: false }), false); hm.layers.set(NOINK); hm.renderOrder = 5; this.root.add(hm);
    const B = new Batch(0.22);
    const collar = (p: V3, d: THREE.Vector3) => { const g = new THREE.CylinderGeometry(rad * 1.3, rad * 1.3, 0.05, 20); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...p); B.add(g, P.dial, "brass"); };
    for (let i = 0; i < pts.length; i++) {
      const d = i < pts.length - 1 ? V(pts[i + 1]).sub(V(pts[i])) : V(pts[i]).sub(V(pts[i - 1]));
      if (i === 0 || i === pts.length - 1) collar(pts[i], d);
      else { const A = V(pts[i]).addScaledVector(V(pts[i]).sub(V(pts[i - 1])).normalize(), -bend - 0.02), Bq = V(pts[i]).addScaledVector(V(pts[i + 1]).sub(V(pts[i])).normalize(), bend + 0.02); collar([A.x, A.y, A.z], V(pts[i]).sub(V(pts[i - 1]))); collar([Bq.x, Bq.y, Bq.z], V(pts[i + 1]).sub(V(pts[i]))); }
    }
    const e = pts[pts.length - 1]; B.add(sph(rad * 1.25, e[0], e[1], e[2], 1, 1, 1), P.dial, "brass");
    // the feeds down to the blind rollers (brass stubs)
    const yRun = pts[pts.length - 1][1], zRun = pts[pts.length - 1][2];
    for (const x of feeds) { B.add(rod3([x, yRun - rad * 0.6, zRun], [x, rollerY + 0.02, rollerZ], 0.022), P.dial, "brass"); B.add(sph(0.034, x, yRun - rad * 0.9, zRun), P.dialDk, "brass"); }
    B.build(this.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

/** THE WALL CLOCK: group origin = its face centre; a brass ring + back disc; THE BIG cream digital face (Dyn) */
export const WALLK = { R: 0.3, faceW: 0.5 };
export class WallClock {
  root = new THREE.Group();
  private face: THREE.Mesh; private dyn = new Dyn(CLOCKF_PX.w, CLOCKF_PX.h);
  constructor() {
    const B = new Batch(0.22), R = WALLK.R;
    B.add(cylZ(R, 0.04, 0, 0, -0.02, 56), "#2a2a44", "gloss");
    B.add(torusZ(R, 0.03, 0, 0, 0.0, 64, 12), P.wallClockRim, "brass");
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; B.add(sph(0.012, Math.sin(a) * (R - 0.035), Math.cos(a) * (R - 0.035), 0.004, 1, 1, 0.5), P.dial, "brass"); }
    B.add(sph(0.03, 0, R + 0.03, -0.01), P.dial, "brass");
    B.build(this.root);
    this.face = mk(new THREE.PlaneGeometry(WALLK.faceW, WALLK.faceW * (CLOCKF_PX.h / CLOCKF_PX.w)), texMat(this.dyn.tex, 0.45, { transparent: true, alphaTest: 0.05 }), false);
    this.face.position.z = 0.012; this.root.add(this.face);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(K: { text: string; flip: number; roll: number; glow: number }, lit: number) {
    this.dyn.set(`${K.text}|${q(K.flip, 12)}|${q(K.roll, 4)}`, (g) => drawFace(g, K.text, { glow: 0.35, flip: K.flip, roll: K.roll }));
    emi(this.face, (0.42 + 0.3 * K.flip) * lit);
  }
}

/** THE WAKE GAUGE: group origin = its centre */
export class Gauge {
  root = new THREE.Group();
  private needle = new THREE.Group(); private face: THREE.Mesh;
  constructor(D: number) {
    const R = D / 2, B = new Batch(0.22);
    B.add(cylZ(R, 0.04, 0, 0, -0.02, 48), P.dialDk, "brass"); B.add(torusZ(R, 0.022, 0, 0, 0.004, 56, 10), P.dial, "brass");
    B.add(sph(0.026, 0, 0, 0.03, 1, 1, 0.6), P.dial, "brass"); B.build(this.root);
    this.face = mk(new THREE.CircleGeometry(R - 0.012, 48), texMat(gaugeTex(), 0.35), false); this.face.position.z = 0.008; this.root.add(this.face);
    const NB = new Batch(0.3); const sh = new THREE.Shape(); sh.moveTo(-0.011, -0.03); sh.lineTo(0.011, -0.03); sh.lineTo(0.004, R * 0.78); sh.lineTo(-0.004, R * 0.78); sh.closePath();
    NB.add(extrude(sh, 0.008, 0.002), P.needle, "gloss"); NB.build(this.needle); this.needle.position.z = 0.02; this.root.add(this.needle);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(level: number, shudder: number, f: number) { this.needle.rotation.z = -(-GAUGE_A + 2 * GAUGE_A * cl01(level)) + 0.05 * shudder * Math.sin(f * 2.7); }
}

/** THE EYELID BLIND: group origin = the eye-window centre (on the wall plane). The lid (Dyn) sits in the window well behind the wall face; the
 *  brass roller + its fabric roll above the window, in front of the wall. */
export const BLINDK = { lidZ: -0.03, rollerDY: 0.42, rollerZ: 0.045 };
export class Blind {
  root = new THREE.Group();
  private dyn = new Dyn(LID_PX, LID_PX); private lid: THREE.Mesh; private roll: THREE.Mesh;
  constructor(D: number) {
    this.lid = mk(new THREE.PlaneGeometry(D, D), texMat(this.dyn.tex, 0.3, { transparent: true, alphaTest: 0.5 }), false); this.lid.layers.set(NOINK); this.lid.position.z = BLINDK.lidZ; this.root.add(this.lid);
    const B = new Batch(0.22), w = D + 0.12, y = BLINDK.rollerDY, z = BLINDK.rollerZ;
    B.add(cylX(0.022, w, 0, y, z, 16), P.dial, "brass");
    for (const s of [-1, 1]) { B.add(sph(0.034, s * w / 2, y, z), P.dial, "brass"); B.add(boxG(0.03, 0.03, z + 0.02, s * w / 2, y, z / 2 - 0.01), P.dialDk, "brass"); }
    B.build(this.root);
    this.roll = mk(cylX(1, D - 0.02, 0, 0, 0, 24), colMat(P.lid, {}, 0.25)); this.roll.position.set(0, y, z); this.root.add(this.roll);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(open: number, flutter: number, f: number) {
    const ph = f * 0.9;
    this.dyn.set(`${q(open, 96)}|${q(flutter, 10)}|${flutter > 0.02 ? Math.round(ph * 2) : 0}`, (g) => drawLid(g, open, flutter, ph));
    const r = 0.03 + 0.028 * cl01(open);
    this.roll.scale.set(1, r, r);
  }
}

/** THE STATUS SIGN: group origin = the pole foot (STATUS_POLE_L). The board (W x H) rides up the pole (its centre at boardY) and flips about
 *  the pole from its blank back (parked) to its face (up). */
export const STATK = { W: 1.06, poleTop: 2.12, off: 0.065 };
export class StatusSign {
  root = new THREE.Group();
  private board = new THREE.Group(); private front: THREE.Mesh; private faces = new Map<string, THREE.Texture>(); private text = "";
  readonly H: number;
  constructor() {
    const W = STATK.W, H = W * (STATUS_PX.h / STATUS_PX.w); this.H = H;
    const B = new Batch(0.2);
    B.add(lathe([[0.001, 0], [0.22, 0], [0.22, 0.03], [0.18, 0.055], [0.05, 0.07], [0.001, 0.07]], 40), "#3a3448", "gloss");
    B.add(cylY(0.028, STATK.poleTop, 0, STATK.poleTop / 2, 0, 16), P.pole, "chrome");
    B.add(sph(0.045, 0, STATK.poleTop + 0.02, 0), P.dial, "brass");
    B.build(this.root);
    const SB = new Batch(0.15);
    SB.add(rbox(W + 0.04, H + 0.04, 0.05, 0.03).translate(0, 0, STATK.off), "#1a1424", "gloss");
    SB.add(cylY(0.045, 0.16, 0, 0, 0, 18), P.dialDk, "brass");                                           // the sliding collar
    SB.add(boxG(0.05, 0.1, STATK.off - 0.02, 0, 0, STATK.off / 2), P.dialDk, "brass");
    SB.build(this.board);
    this.front = card(W, H, statusBackTex(), 0.6); this.front.position.z = STATK.off + 0.027; this.board.add(this.front);
    const back = card(W, H, statusBackTex(), 0.25); back.rotation.y = Math.PI; back.position.z = STATK.off - 0.027; this.board.add(back);
    this.root.add(this.board);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private face(text: string) {
    let t = this.faces.get(text);
    if (!t) {
      const w = text.split(" "), split = text === "1 HOUR BEFORE" ? 2 : 1;   // "1 HOUR" / "BEFORE", "NO" / "HORMONE"
      t = statusTex(w.slice(0, split).join(" "), w.slice(split).join(" ")); this.faces.set(text, t);
    }
    return t;
  }
  /** S = statusAt; boardY = the board centre's height above the foot (statusSignAt) */
  update(S: { text: string; up: number; flip: number }, boardY: number, f: number) {
    if (S.text && S.text !== this.text) { this.text = S.text; const m = this.front.material as THREE.MeshPhongMaterial; m.map = this.face(S.text); m.emissiveMap = m.map; m.needsUpdate = true; }
    this.board.visible = !!S.text;
    this.board.position.y = boardY;
    // (QA B8) never turn the unlit back to the lens: the lit face stays front, the board pops in / out by scale
    this.board.rotation.y = 0; const sc = Math.max(0.001, Math.min(1, cl01(S.up) * 1.6)); this.board.scale.setScalar(sc * sc * (3 - 2 * sc));
    this.board.rotation.z = 0.03 * S.flip * Math.sin(f * 1.7);
    emi(this.front, 0.5 + 0.4 * S.flip);
  }
}

/** THE ARMCHAIR (squashy plum, facing +z): group origin = CHAIR_L (the floor centre); seat cushion top at y 0.42 */
export class Armchair {
  root = new THREE.Group();
  constructor() {
    const B = new Batch(0.22);
    B.add(rbox(0.82, 0.24, 0.64, 0.08).translate(0, 0.22, 0), P.chair, "matte");               // the base
    B.add(rbox(0.6, 0.11, 0.56, 0.05).translate(0, 0.37, 0.03), P.chair, "matte");             // the seat cushion (top 0.425)
    B.add(rbox(0.82, 0.62, 0.2, 0.09).translate(0, 0.62, -0.24), P.chairDk, "matte");          // the back (top ~0.93)
    for (const s of [-1, 1]) B.add(rbox(0.17, 0.3, 0.64, 0.075).translate(s * 0.34, 0.46, 0.0), P.chair, "matte"); // the arms (top 0.61)
    for (const [x, z] of [[-0.33, 0.24], [0.33, 0.24], [-0.33, -0.24], [0.33, -0.24]]) B.add(cylY(0.03, 0.1, x, 0.05, z, 10, 0.022), P.bedDk, "paint");
    // the tufted buttons on the back
    for (const [x, y] of [[-0.2, 0.7], [0.2, 0.7], [0, 0.56]]) B.add(sph(0.018, x, y, -0.135, 1, 1, 0.6), P.chairDk, "gloss");
    B.build(this.root);
    // a knitted blanket draped over the back + the left arm
    const bl = mk(rbox(0.5, 0.02, 0.4, 0.008, 2), texMat(knitTex(), 0.18)); bl.position.set(-0.08, 0.94, -0.2); bl.rotation.set(-0.3, 0.2, 0.05); this.root.add(bl);
    const bl2 = mk(rbox(0.32, 0.4, 0.02, 0.008, 2), texMat(knitTex(), 0.18)); bl2.position.set(-0.1, 0.78, -0.355); bl2.rotation.set(0.05, 0.2, 0.02); this.root.add(bl2);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
export { put };
