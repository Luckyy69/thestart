// OWNER: agent b (interior / props). THE GAG MACHINES of "Dreams" (body.ts holds the contracts + the Body class; every animated value arrives
// as a plain number from the story contracts, so each class is a pure function of what it is given):
//   BEDROOM  AlarmClock (a chunky RED twin-bell clock: a round drum on two brass ball feet, two brass bells + a brass hammer, an ANALOGUE
//            cream face (tick dots, no digits) with two ink hands + a soft motion smear during the time-lapses)
//   CINEMA   Screen (the screen surface: blank cream -> the dream (drawDream) in a Dyn canvas), Projector (a chunky teal projector on a low
//            wheeled cart: a brass lens barrel toward the screen, a round lamp vent on its back, TWO round REELS (solid discs with round holes)
//            on short brass posts on top, turning once on; THE ON DOME on a brass bracket on its right side), Console (a navy rounded console:
//            a flat-printed deck (dials + faders drawn flat), the cream "SAVE" plate on its FRONT, THE SAVE ROCKER (two chunky halves "ON" /
//            "OFF" rocking on one pivot, the pressed half lit) on the deck, THE REC LAMP (a dark box with a red glass face + "REC") on the deck's
//            right), SavedBox (a wooden keepsake box on a little stand: hollow, the brass 2-line plate on its front, the lid on its back hinge,
//            a cobweb in the inside back corner, a round grey DUST BUNNY with dot eyes that rolls over the front-right rim onto the stand's ledge).
// Nothing pops (every change eases); no pipes / hoses / cables / film ribbons; nothing stick- or knob-shaped near a belly.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { DM_PAL, V3 } from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3, boxG, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, lathe, glowDot, cl01, Dyn, mixHex } from "./body_dm_kit";
import {
  clockFaceTex, clockHandTex, smearTex, HANDP, savePlateTex, SAVE_PX, rockFaceTex, ROCK_PX, recGlassTex, recTextTex, REC_PX, boxLabelTex, BOXL_PX,
  deckTex, reelTex, ventTex, webTex, bunnyFaceTex, woodTex, drawScreen, SCREEN_PX,
} from "./body_dm_art";
import { Dream } from "./story";

const P = DM_PAL;
const TAU = Math.PI * 2;
const q = (v: number, n = 32) => Math.round(v * n);
/** a textured plane (painted two-tone Phong + self-glow) */
const card = (w: number, h: number, map: THREE.Texture, glow = 0.3, o: THREE.MeshPhongMaterialParameters = {}) => mk(new THREE.PlaneGeometry(w, h), texMat(map, glow, o), false);
const emi = (m: THREE.Mesh, k: number) => { (m.material as THREE.MeshPhongMaterial).emissive.setScalar(k); };

// ============================================================ THE BEDROOM
/** THE ALARM CLOCK: group origin = ALARM_C (the drum centre; yawed by the caller). Exposes local points. */
export const CLK = { R: 0.125, D: 0.1, FEET_Y: -0.14, BELL_X: 0.09, BELL_Y: 0.15 };
export class AlarmClock {
  root = new THREE.Group();
  private hop = new THREE.Group(); private hammer = new THREE.Group(); private hourH = new THREE.Group(); private minH = new THREE.Group(); private smear: THREE.Mesh;
  constructor() {
    this.root.add(this.hop);
    const { R, D } = CLK, B = new Batch(0.25);
    B.add(cylZ(R, D, 0, 0, 0, 48), P.alarm, "gloss");
    B.add(torusZ(R - 0.003, 0.013, 0, 0, D / 2, 48, 10), P.bell, "brass");
    B.add(torusZ(R - 0.005, 0.009, 0, 0, -D / 2, 48, 8), P.alarmDk, "gloss");
    B.add(cylZ(R * 0.55, 0.02, 0, 0, -D / 2 - 0.01, 28), P.alarmDk, "gloss");
    for (const s of [-1, 1]) { B.add(rod3([s * 0.06, -R + 0.02, 0], [s * 0.09, CLK.FEET_Y + 0.02, 0], 0.011), P.bellDk, "brass"); B.add(sph(0.02, s * 0.09, CLK.FEET_Y, 0, 1, 0.8, 1), P.bell, "brass"); }
    for (const s of [-1, 1]) {
      const bx = s * CLK.BELL_X, by = CLK.BELL_Y;
      const bell = lathe([[0.001, 0.064], [0.022, 0.061], [0.037, 0.051], [0.048, 0.035], [0.055, 0.017], [0.058, 0], [0.05, 0.002], [0.001, 0.006]], 32);
      bell.rotateZ(-s * 0.45); bell.translate(bx, by - 0.02, 0);
      B.add(bell, P.bell, "brass", THREE.DoubleSide);
      B.add(sph(0.011, bx - s * 0.03, by + 0.03, 0), P.bellDk, "brass");
      B.add(rod3([s * 0.045, R * 0.9, 0], [bx - s * 0.01, by - 0.01, 0], 0.008), P.bellDk, "brass");
    }
    B.add(sph(0.016, 0, R + 0.012, -0.01, 1, 0.7, 1), P.alarmDk, "gloss");     // a round top cap (no button gag in this short)
    B.build(this.hop);
    const HB = new Batch(0.25); HB.add(rod3([0, 0, 0], [0, 0.072, 0], 0.006), P.bellDk, "brass"); HB.add(sph(0.015, 0, 0.077, 0), P.bell, "brass"); HB.build(this.hammer);
    this.hammer.position.set(0, R - 0.005, 0.02); this.hop.add(this.hammer);
    // the face + the hands (pivot at the centre)
    const face = mk(new THREE.CircleGeometry(R - 0.012, 48), texMat(clockFaceTex(), 0.45), false); face.position.z = D / 2 + 0.003; this.hop.add(face);
    this.smear = mk(new THREE.PlaneGeometry((R - 0.02) * 2, (R - 0.02) * 2), new THREE.MeshBasicMaterial({ map: smearTex(), transparent: true, depthWrite: false, opacity: 0 }), false);
    this.smear.layers.set(NOINK); this.smear.position.z = D / 2 + 0.005; this.hop.add(this.smear);
    const hand = (kind: "hour" | "min", L: number, z: number, grp: THREE.Group) => {
      const w = L * (HANDP.w / HANDP.h), g = new THREE.PlaneGeometry(w, L); g.translate(0, L * (0.5 - HANDP.pivot), 0);
      const m = mk(g, texMat(clockHandTex(kind), 0.2, { transparent: true, alphaTest: 0.4 }), false); m.layers.set(NOINK); grp.add(m); grp.position.z = z; this.hop.add(grp);
    };
    hand("hour", 0.12, D / 2 + 0.007, this.hourH); hand("min", 0.155, D / 2 + 0.009, this.minH);
    const cap = mk(cylZ(0.011, 0.006, 0, 0, D / 2 + 0.011, 16), colMat(P.alarm, {}, 0.2)); this.hop.add(cap);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(A: { hours: number; spin: number; ring: number; hammer: number; shake: number }) {
    this.hop.position.y = 0.012 * A.shake;
    this.hop.rotation.z = A.ring ? 0.05 * A.hammer * A.shake : 0;
    this.hammer.rotation.z = A.ring ? 0.6 * A.hammer : 0;
    const h = ((A.hours % 12) + 12) % 12;
    this.hourH.rotation.z = -(h / 12) * TAU;
    this.minH.rotation.z = -(h % 1) * TAU;
    this.smear.rotation.z = this.minH.rotation.z;
    (this.smear.material as THREE.MeshBasicMaterial).opacity = 0.8 * A.spin;
  }
}

// ============================================================ THE DREAM CINEMA
/** THE SCREEN: group origin = SCREEN_C; the picture plane w x h facing +z */
export class Screen {
  root = new THREE.Group();
  private pic: THREE.Mesh; private dyn = new Dyn(SCREEN_PX.w, SCREEN_PX.h);
  constructor(w: number, h: number) {
    const B = new Batch(0.2); B.add(boxG(w + 0.06, h + 0.06, 0.04, 0, 0, -0.025), "#3a2030", "matte"); B.build(this.root);
    this.pic = mk(new THREE.PlaneGeometry(w, h), texMat(this.dyn.tex, 0.4), false); this.pic.receiveShadow = false; this.root.add(this.pic);
  }
  update(S: { on: number; dream: Dream; ph: number; play: number; loop: number }) {
    const on = q(S.on, 12) / 12, ph = Math.floor(S.ph / 4) * 4, lp = q(S.loop, 36) / 36, wave = q(S.play, 8) / 8;
    this.dyn.set(`${S.dream}|${on}|${on > 0 ? ph : 0}|${lp}|${wave}`, (g) => drawScreen(g, S.dream, on, (ph / 60) % 1, { loop: lp, wave }));
    emi(this.pic, 0.42 + 0.3 * S.on + 0.18 * S.play);
  }
}

/** THE PROJECTOR: group origin = PROJ_C (the body centre). btnL = the ON dome's TOP (local, unpressed). */
export const PRJ = { W: 0.42, H: 0.42, D: 0.6, reelR: 0.125, reelX: 0.14, reelY: 0.385 };
export class Projector {
  root = new THREE.Group();
  private body = new THREE.Group(); private reels: THREE.Group[] = []; private dome = new THREE.Group(); private lens: THREE.Mesh; private vent: THREE.Mesh; private glow: THREE.Sprite;
  constructor(btnL: V3) {
    const { W, H, D } = PRJ, floorY = -0.6;
    this.root.add(this.body);
    // ---- the cart (static): a shelf, 4 legs, 4 round wheels, a lower shelf ----
    const C = new Batch(0.22), shelfY = -H / 2 - 0.02;
    C.add(rbox(W + 0.12, 0.035, D + 0.12, 0.012).translate(0, shelfY, 0), P.projDk, "paint");
    C.add(rbox(W + 0.06, 0.025, D + 0.06, 0.01).translate(0, floorY + 0.12, 0), P.projDk, "paint");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = sx * (W / 2 + 0.03), z = sz * (D / 2 + 0.03);
      C.add(cylY(0.016, shelfY - floorY - 0.06, x, (shelfY + floorY + 0.06) / 2, z, 10), P.projBrass, "brass");
      C.add(cylX(0.035, 0.03, x, floorY + 0.035, z, 18), "#2e2e3e", "rubber");
      C.add(cylX(0.014, 0.034, x, floorY + 0.035, z, 10), P.projBrass, "brass");
    }
    C.build(this.root);
    // ---- the body (jolts on the click) ----
    const B = new Batch(0.25);
    B.add(rbox(W, H, D, 0.06), P.proj, "gloss");
    B.add(rbox(W + 0.012, 0.03, D + 0.012, 0.012).translate(0, -H / 2 + 0.03, 0), P.projBrass, "brass");     // a brass belt
    B.add(rbox(W * 0.7, 0.05, D * 0.6, 0.02).translate(0, H / 2 + 0.02, 0.02), P.projDk, "gloss");           // the top deck
    // the lens barrel (toward the screen, -z) with brass rings
    B.add(cylZ(0.085, 0.16, 0, -0.02, -D / 2 - 0.07, 32), P.projDk, "gloss");
    B.add(torusZ(0.088, 0.014, 0, -0.02, -D / 2 - 0.15, 32, 8), P.projBrass, "brass");
    B.add(torusZ(0.088, 0.012, 0, -0.02, -D / 2 - 0.01, 32, 8), P.projBrass, "brass");
    // the lamp housing drum on the back (+z: the camera side in C2now) carrying the round vent
    B.add(cylZ(0.11, 0.06, 0, 0.03, D / 2 + 0.02, 32), P.projDk, "gloss");
    B.add(torusZ(0.11, 0.012, 0, 0.03, D / 2 + 0.05, 32, 8), P.projBrass, "brass");
    // the two reel posts (short brass posts) + hubs
    for (const s of [-1, 1]) { B.add(rod3([s * 0.07, H / 2 + 0.03, 0.02], [s * PRJ.reelX, PRJ.reelY, 0.02], 0.016), P.projBrass, "brass"); }
    // the ON dome's bracket (a brass disc shelf on the right side) + its collar
    B.add(cylY(0.07, 0.022, btnL[0], btnL[1] - 0.062, btnL[2], 28), P.projBrass, "brass");
    B.add(rbox(0.07, 0.05, 0.1, 0.015).translate(W / 2 + 0.01, btnL[1] - 0.085, btnL[2]), P.projBrass, "brass");
    B.build(this.body);
    // the reels (solid discs + the hole-print on both faces), turning about z
    for (const s of [-1, 1]) {
      const g = new THREE.Group(); g.position.set(s * PRJ.reelX, PRJ.reelY, 0.02);
      const RB = new Batch(0.25); RB.add(cylZ(PRJ.reelR, 0.03, 0, 0, 0, 40), "#b8bcc8", "chrome"); RB.add(torusZ(PRJ.reelR, 0.008, 0, 0, 0, 40, 6), "#8a8ea0", "chrome"); RB.build(g);
      for (const z of [0.016, -0.016]) { const f = card(PRJ.reelR * 2, PRJ.reelR * 2, reelTex(), 0.25, { transparent: true, alphaTest: 0.3 }); f.position.z = z; if (z < 0) f.rotation.y = Math.PI; g.add(f); }
      this.body.add(g); this.reels.push(g);
    }
    // the lens glass (hot when on) + the lamp vent (hot when on) + a soft warm glow sprite at the vent
    this.lens = mk(new THREE.CircleGeometry(0.07, 32), hotMat("#20304a", 1), false); this.lens.position.set(0, -0.02, -D / 2 - 0.152); this.lens.rotation.y = Math.PI; this.body.add(this.lens);
    this.vent = mk(new THREE.CircleGeometry(0.085, 32), new THREE.MeshBasicMaterial({ map: ventTex(), toneMapped: false, color: "#3a3040" }), false); this.vent.position.set(0, 0.03, D / 2 + 0.053); this.body.add(this.vent);
    this.glow = glowDot("projvent", "rgba(255,220,150,0.9)", "rgba(255,180,90,0.25)"); this.glow.scale.setScalar(0.001); this.glow.position.set(0, 0.03, D / 2 + 0.1); this.body.add(this.glow);
    // THE ON DOME (a red glossy dome; top at btnL; pressed down by press)
    const DB = new Batch(0.3); const dg = new THREE.SphereGeometry(0.048, 28, 14, 0, TAU, 0, Math.PI / 2); DB.add(dg, "#e8303a", "gloss"); DB.add(torusZ(0.048, 0.008, 0, 0, 0, 28, 6).rotateX(Math.PI / 2), P.projBrass, "brass"); DB.build(this.dome);
    this.dome.position.set(btnL[0], btnL[1] - 0.048, btnL[2]); this.body.add(this.dome);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  readonly domeY0 = 0;
  update(Pr: { press: number; on: number; spin: number; click: number }, btnL: V3) {
    this.body.position.y = 0.01 * Pr.click * Math.sin(Pr.click * 6);
    this.body.rotation.z = 0.012 * Pr.click;
    this.dome.position.y = btnL[1] - 0.048 - 0.02 * Pr.press; this.dome.scale.set(1 + 0.08 * Pr.press, 1 - 0.25 * Pr.press, 1 + 0.08 * Pr.press);
    for (const r of this.reels) r.rotation.z = -Pr.spin;
    const on = cl01(Pr.on);
    (this.lens.material as THREE.MeshBasicMaterial).color.copy(mixHex("#20304a", "#fff0c0", on)).multiplyScalar(1 + 0.8 * Pr.on);
    (this.vent.material as THREE.MeshBasicMaterial).color.copy(mixHex("#3a3040", P.projLamp, on)).multiplyScalar(1 + 0.5 * Pr.on);
    this.glow.scale.setScalar(0.001 + 0.42 * Pr.on); (this.glow.material as THREE.SpriteMaterial).opacity = 0.8 * on;
  }
}

/** THE CONSOLE (+ THE SAVE ROCKER + THE REC LAMP + the "SAVE" plate): group origin = CONSOLE_C (its floor centre). Layout (local): */
export const CNS = {
  bodyH: 0.56, deckT: 0.04,
  /** the rocker: pivot (local to the console, = SAVE_C relative), half size w x h x d, the tilt angle each way */
  rockHalf: [0.27, 0.19, 0.2] as V3, rockA: 0.1,
  /** the rocker's x offset from SAVE_C (right, so "ON" stays in the C2panel frame; the OFF half's right end stays clear of the REC lamp) */
  rockDX: 0.07,
  /** the REC lamp's x offset from REC_C (left: its right end stays inside the C2panel frame) */
  recDX: -0.045,
  /** the "SAVE" plate on the console FRONT: centre y, width */
  plateY: 0.33, plateW: 0.56,
  /** the REC lamp: box w x h x d, the face tilt back */
  recBox: [0.34, 0.25, 0.16] as V3, recTilt: 0.14,
};
/** THE ROCKER's OFF-half top (pivot-local) for a rocker value v (1 ON .. 0 OFF): the top-BACK of the OFF half (the palm lands here, above the
 *  "OFF" caps on its front face) */
export const rockerTopL = (v: number): V3 => {
  const a = CNS.rockA * (2 * v - 1), x = CNS.rockHalf[0] / 2 + 0.005, y = 0.005 + CNS.rockHalf[1];
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), -0.035];
};
export class Console {
  root = new THREE.Group();
  private rocker = new THREE.Group(); private onFace: THREE.Mesh; private offFace: THREE.Mesh; private onTop: THREE.Mesh; private offTop: THREE.Mesh;
  private recGlass: THREE.Mesh; private recGlow: THREE.Sprite;
  constructor(w: number, d: number, rockL: V3, recL: V3) {
    const H = CNS.bodyH, fz = d / 2;
    const B = new Batch(0.25);
    B.add(rbox(w, H, d, 0.05).translate(0, H / 2, 0), P.console, "gloss");
    B.add(rbox(w + 0.03, CNS.deckT, d + 0.03, 0.015).translate(0, H + CNS.deckT / 2, 0), P.consoleDk, "gloss");
    B.add(rbox(w + 0.02, 0.06, d + 0.02, 0.02).translate(0, 0.03, 0), P.consoleDk, "paint");              // the kick plinth
    B.add(rbox(w + 0.036, 0.018, d + 0.036, 0.008).translate(0, H + CNS.deckT, 0), P.projBrass, "brass");  // the brass deck lip
    // the rocker housing (a brass bezel tray on the deck)
    const [hw, , hd] = CNS.rockHalf;
    B.add(rbox(2 * hw + 0.07, 0.03, hd + 0.07, 0.012).translate(rockL[0], H + CNS.deckT + 0.01, rockL[2]), P.projBrass, "brass");
    // the REC lamp's base (a short brass plinth) + its dark box (tilted back)
    const [rw, rh, rd] = CNS.recBox;
    B.add(rbox(rw * 0.7, 0.035, rd + 0.02, 0.012).translate(recL[0], H + CNS.deckT + 0.015, recL[2]), P.projBrass, "brass");
    B.build(this.root);
    const lamp = new THREE.Group(); lamp.position.set(recL[0], recL[1], recL[2]); lamp.rotation.x = -CNS.recTilt; this.root.add(lamp);
    const LB = new Batch(0.25); LB.add(rbox(rw, rh, rd, 0.04), P.recBox, "gloss"); LB.build(lamp);
    const gw = rw - 0.05, gh = gw * (REC_PX.h / REC_PX.w);
    this.recGlass = mk(new THREE.PlaneGeometry(gw, gh), new THREE.MeshBasicMaterial({ map: recGlassTex(), toneMapped: false, color: P.recOff }), false); this.recGlass.position.z = rd / 2 + 0.003; lamp.add(this.recGlass);
    const txt = card(gw, gh, recTextTex(), 0.55, { transparent: true, alphaTest: 0.35 }); txt.position.z = rd / 2 + 0.006; lamp.add(txt);
    this.recGlow = glowDot("rec", "rgba(255,90,80,0.9)", "rgba(255,40,40,0.3)"); this.recGlow.position.z = rd / 2 + 0.06; this.recGlow.scale.setScalar(0.001); lamp.add(this.recGlow);
    // the deck print (flat dials + faders) on the deck top
    const deck = card(w - 0.02, d - 0.02, deckTex(), 0.25); deck.rotation.x = -Math.PI / 2; deck.position.y = H + CNS.deckT + 0.0015; this.root.add(deck);
    // the "SAVE" plate on the FRONT (facing the lens), under the rocker
    const pw = CNS.plateW, ph = pw * (SAVE_PX.h / SAVE_PX.w);
    const plate = card(pw, ph, savePlateTex(), 0.4); plate.position.set(rockL[0], CNS.plateY, fz + 0.011); this.root.add(plate);
    const PB = new Batch(0.25); PB.add(rbox(pw + 0.03, ph + 0.03, 0.012, 0.01).translate(rockL[0], CNS.plateY, fz + 0.001), P.projBrass, "brass"); PB.build(this.root);
    // THE ROCKER: one rigid two-half block on a pivot at the housing's top (rotation about z)
    this.rocker.position.set(rockL[0], H + CNS.deckT + 0.025, rockL[2]); this.root.add(this.rocker);
    const [, rh2, rd2] = CNS.rockHalf;
    const half = (s: -1 | 1, word: "ON" | "OFF") => {
      const cx = s * (hw / 2 + 0.005), col = word === "ON" ? P.rockOn : P.rockOff;
      const m = mk(rbox(hw, rh2, rd2, 0.025).translate(cx, 0.005 + rh2 / 2, 0), colMat(col, { shininess: 60 }, 0.15)); this.rocker.add(m);
      const fw = hw - 0.016, fh = fw * (ROCK_PX.h / ROCK_PX.w);
      const face = card(fw, Math.min(fh, rh2 - 0.012), rockFaceTex(word), 0.35); face.position.set(cx, 0.005 + rh2 / 2, rd2 / 2 + 0.002); this.rocker.add(face);
      return [face, m] as const;
    };
    [this.onFace, this.onTop] = half(-1, "ON"); [this.offFace, this.offTop] = half(1, "OFF");
    const pin = mk(cylX(0.022, 2 * hw + 0.05, 0, 0.012, 0, 16), colMat(P.projBrass, {}, 0.1)); this.rocker.add(pin);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(Sv: { v: number; clack: number }, Rc: { lit: number }) {
    this.rocker.rotation.z = CNS.rockA * (2 * Sv.v - 1);
    this.rocker.position.y = CNS.bodyH + CNS.deckT + 0.025 - 0.004 * Sv.clack;
    // the pressed-down half is LIT
    emi(this.onFace, 0.3 + 0.55 * Sv.v); emi(this.offFace, 0.3 + 0.55 * (1 - Sv.v));
    emi(this.onTop, 0.12 + 0.4 * Sv.v); emi(this.offTop, 0.12 + 0.4 * (1 - Sv.v));
    const lit = cl01(Rc.lit);
    (this.recGlass.material as THREE.MeshBasicMaterial).color.copy(mixHex(P.recOff, P.recOn, lit)).multiplyScalar(1 + 0.7 * lit);
    this.recGlow.scale.setScalar(0.001 + 0.75 * lit); (this.recGlow.material as THREE.SpriteMaterial).opacity = 0.75 * lit;
  }
}

/** THE SAVED DREAMS BOX: group origin = BOX_C (its floor centre). Layout (local): */
export const SBX = { standTop: 0.18, wall: 0.035, plateY: 0.41, plateW: 0.64, ledge: 0.27, lidT: 0.05, lidA: 1.75 };
/** the dust bunny's roll path (local to the box) for u 0..1: hidden inside -> up over the front-RIGHT rim (the camera side) -> down onto the stand's front ledge */
const BUNNY_K: [number, V3][] = [[0, [0.2, 0.25, -0.05]], [0.42, [0.33, 0.665, 0.2]], [0.56, [0.35, 0.64, 0.275]], [0.84, [0.35, SBX.standTop + 0.045, SBX.ledge]], [1, [0.35, SBX.standTop + 0.045, SBX.ledge]]];
export const bunnyPosL = (u: number): V3 => {
  let i = 0; while (i < BUNNY_K.length - 2 && u > BUNNY_K[i + 1][0]) i++;
  const [u0, A] = BUNNY_K[i], [u1, Bk] = BUNNY_K[i + 1], k = cl01((u - u0) / (u1 - u0)), e = i === 2 ? k * k : k * k * (3 - 2 * k);
  const p: V3 = [A[0] + (Bk[0] - A[0]) * e, A[1] + (Bk[1] - A[1]) * e, A[2] + (Bk[2] - A[2]) * e];
  if (u > 0.84) p[1] += 0.03 * Math.abs(Math.sin(((u - 0.84) / 0.16) * Math.PI)) * (1 - (u - 0.84) / 0.16);   // one little bounce
  return p;
};
export class SavedBox {
  root = new THREE.Group();
  private hinge = new THREE.Group(); private web = new THREE.Group(); private bunny = new THREE.Group(); private bunnyBall = new THREE.Group();
  constructor(w: number, d: number, h: number) {
    const st = SBX.standTop, t = SBX.wall, wh = h - st;
    const wood = woodTex("box", P.box, P.boxDk), woodIn = woodTex("boxin", "#b8844a", P.boxDk);
    // the stand: a top plate (a ledge in front) on 4 short turned legs
    const S = new Batch(0.22);
    S.add(rbox(w + 0.14, 0.035, 2 * SBX.ledge + 0.04, 0.012).translate(0, st - 0.0175, 0.02), P.boxDk, "paint");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) S.add(cylY(0.03, st - 0.035, sx * (w / 2 + 0.02), (st - 0.035) / 2, sz * (d / 2 + 0.01), 14, 0.022), P.boxDk, "paint");
    S.build(this.root);
    // the hollow box: bottom + 4 walls (wood map), dark corner posts, brass corner caps
    const wm = texMat(wood, 0.22), wi = texMat(woodIn, 0.18);
    const panel = (pw: number, ph: number, pd: number, x: number, y: number, z: number, m = wm) => { const o = mk(rbox(pw, ph, pd, 0.008), m); o.position.set(x, y, z); this.root.add(o); return o; };
    panel(w, t, d, 0, st + t / 2, 0, wi);
    panel(w, wh, t, 0, st + wh / 2, d / 2 - t / 2);            // front
    panel(w, wh, t, 0, st + wh / 2, -d / 2 + t / 2, wi);       // back (its inside shows when open)
    panel(t, wh, d - 2 * t, -w / 2 + t / 2, st + wh / 2, 0);   // left
    panel(t, wh, d - 2 * t, w / 2 - t / 2, st + wh / 2, 0);    // right
    const K = new Batch(0.25);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      K.add(rbox(0.05, wh + 0.01, 0.05, 0.012).translate(sx * (w / 2 - 0.012), st + wh / 2, sz * (d / 2 - 0.012)), P.boxDk, "paint");
      K.add(sph(0.026, sx * (w / 2 - 0.012), st + 0.02, sz * (d / 2 - 0.012), 1, 0.7, 1), P.projBrass, "brass");
    }
    // the brass hinges on the back
    for (const sx of [-0.22, 0.22]) K.add(cylX(0.018, 0.09, sx, h, -d / 2 - 0.005, 12), P.projBrass, "brass");
    K.build(this.root);
    // the label plate on the front
    const pw = SBX.plateW, ph = pw * (BOXL_PX.h / BOXL_PX.w);
    const plate = card(pw, ph, boxLabelTex(), 0.4); plate.position.set(0, SBX.plateY, d / 2 + 0.005); this.root.add(plate);
    // THE LID on its back hinge: a wooden slab + a rim + a brass front latch (the operator's palms lift its front edge)
    this.hinge.position.set(0, h, -d / 2); this.root.add(this.hinge);
    const lid = mk(rbox(w + 0.03, SBX.lidT, d + 0.03, 0.016), texMat(wood, 0.24)); lid.position.set(0, SBX.lidT / 2, d / 2); this.hinge.add(lid);
    const LB = new Batch(0.25);
    LB.add(rbox(w * 0.7, 0.02, d * 0.7, 0.008).translate(0, SBX.lidT + 0.008, d / 2), P.boxDk, "paint");
    LB.add(rbox(0.08, 0.05, 0.02, 0.008).translate(0, SBX.lidT / 2 - 0.01, d + 0.02), P.projBrass, "brass");
    LB.build(this.hinge);
    // the cobweb in the inside back-left corner (sways a hair)
    this.web.position.set(-w / 2 + t + 0.002, h - 0.03, -d / 2 + t + 0.004); this.root.add(this.web);
    const wc = mk(new THREE.PlaneGeometry(0.2, 0.2).translate(0.1, -0.1, 0), new THREE.MeshBasicMaterial({ map: webTex(), transparent: true, depthWrite: false, color: "#ffffff" }), false);
    wc.layers.set(NOINK); wc.renderOrder = 5; this.web.add(wc);
    // THE DUST BUNNY: a fuzzy grey ball (a round core + soft lumps) + a face card (dot eyes, a tiny smile), rolling
    const BB = new Batch(0.28);
    BB.add(sph(0.045, 0, 0, 0, 1, 1, 1, 18), P.dust, "matte");
    for (let i = 0; i < 14; i++) { const a = i * 2.39996, yy = 1 - (i + 0.5) / 7, rr2 = Math.sqrt(Math.max(0, 1 - yy * yy)); BB.add(sph(0.017, Math.cos(a) * rr2 * 0.042, yy * 0.042, Math.sin(a) * rr2 * 0.042, 1, 1, 1, 8), i % 4 ? P.dust : "#d8d2e0", "matte"); }
    BB.build(this.bunnyBall);
    this.bunny.add(this.bunnyBall);
    const face = mk(new THREE.PlaneGeometry(0.085, 0.085), new THREE.MeshBasicMaterial({ map: bunnyFaceTex(), transparent: true, alphaTest: 0.3, depthWrite: false }), false);
    face.layers.set(NOINK); face.position.z = 0.062; face.renderOrder = 6; this.bunny.add(face);
    this.root.add(this.bunny);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(Bx: { lid: number; bunny: number; sway: number }) {
    this.hinge.rotation.x = -Bx.lid * SBX.lidA;
    this.web.rotation.z = 0.04 * Bx.sway;
    const u = Bx.bunny, p = bunnyPosL(u);
    this.bunny.visible = u > 0.001;
    this.bunny.position.set(...p);
    this.bunnyBall.rotation.x = u * 9.0;     // rolling forward
    const land = u > 0.84 ? Math.sin(((u - 0.84) / 0.16) * Math.PI) : 0;
    this.bunny.scale.set(1 + 0.12 * land, 1 - 0.14 * land, 1 + 0.12 * land);
  }
}
void glowDot; void hotMat;
