// OWNER: agent b (interior / props + overlays). The GAG MACHINES + LABELS of "Hotel", pure functions of (id, t) keyed off story clockAt /
// leftLampAt / soundAt / buttonAt / plateAt. The spec (lead):
//   THE HOTEL ROOM (shots 1 + 3, local to ROOM):
//   THE WALL CLOCK (WALLCLOCK_C, WALLCLOCK_R; clockAt): a round hotel wall clock (a dark rim, a cream face, 12 tick marks, NO digits, NO text,
//     NO brand), two bold hands: hour = hours / 12 turns, minute = hours turns; spin = a soft smear during THE TIME-LAPSES (98-122, 646-662);
//     ON 182 the minute hand TICKS 3:00 -> 3:01 with a little overshoot (tick). Loop-safe: 8:00 at 0 and 676 (hours mod 12).
//   THE ROOM KEY + ITS "1st NIGHT" FOB (KEY_C, KEY_TAG_C, KEY_TAG_W x KEY_TAG_H): a chunky brass cartoon key lying on the nightstand, its big
//     OVERSIZED red fob standing propped against the lamp base facing the lens: "1st" / "NIGHT" in two bold cream lines (>= 6 % of the frame
//     height in C1hook if at all possible: tell the lead the size you reach), a brass ring. Still (loop-safe).
//   THE "DO NOT DISTURB" HANGER (HANGER_C, HANGER_W x HANGER_H): a cream card door-hanger with a round hole over the door knob, "DO NOT" /
//     "DISTURB" in two lines + a little sleepy moon icon; a faint loop-safe sway (cyc). Readable in C1hook.
//   THE BRAIN HOUSE (shot 2, local to BRAIN):
//   THE GABLE PLATES (PLATE_L_C / PLATE_R_C, PLATE_W x PLATE_H; plateAt): chunky cream signboards with a gold rim on the two gable fronts:
//     "LEFT" and "RIGHT" (>= 6 % of the frame height in C2house: tell the lead if not); "LEFT" bounces a hair 324-329 (plateAt.l, exactly 1
//     from 329) and GLOWS warm ON "left half" 330-348 (plateAt.glow; its bloom is a's).
//   THE DESK LAMP (DLAMP_C base, DLAMP_BTN the round push button on the base, DLAMP_HEAD the shade; leftLampAt): a cute desk lamp (a round
//     base, a short STRAIGHT stem + one elbow, a round dome shade: never a long stick, no cord); ON 252 the bulb + shade light warm
//     (leftLampAt.desk with its overshoot); the base button dips under Lefty's palm (leftLampAt.press).
//   THE SOUND-METER (METER_C, METER_R; soundAt): a round needle gauge on a short stand: a cream face with a green -> yellow -> RED arc, a bold
//     ink needle (level 0..1 = the arc), no digits / text; ON "weird sound" 447-455 the needle JUMPS into the red (soundAt.level: a boing),
//     the red zone lights (soundAt.red).
//   THE WAKE UP BUTTON (WAKE_C, WAKE_R; buttonAt) + ITS PLATE (WAKE_LABEL_C, WAKE_LABEL_W x WAKE_LABEL_H on the desk's front face): a BIG round
//     red DOME on a chunky dark base (never a lever, stick or handle), squashing ~40 % under Lefty's slam (buttonAt.press 458-470), lighting
//     hot red ON 463 (lit); the plate "WAKE UP" (one line, bold, >= 6 % in C2desk), readable + still 455-472.
// Rules: nothing pops; "1st NIGHT", "DO NOT DISTURB", "LEFT", "RIGHT", "WAKE UP" are the ONLY words drawn here; the clock + the meter have no
// digits; nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped near a belly / hips; NO pipes / hoses / tubes /
// cables / wires.
// CONTRACTS (cast / fx read these, NOT the raw story points): wakeTopAt (the dome's top as it squashes: Lefty's slam palm lands here),
// lampBtnAt (the desk lamp's base button top: Lefty's press palm), meterTipAt (the needle tip: fx's jump ticks), clockBodyAt.
// BUILT (agent b): painted maps in body_ht_art.ts. DRAWN SIZES (bigger than the story stand-ins, for readability; see FOB_* / HANGER_D* /
// PLATE_D* / WAKE_D* below): the fob 0.44 x 0.36 (nudged to stand fully ON the nightstand top: FOB_C), the hanger 0.42 x 0.66 hanging from
// its hole (HANGER_HOLE_Y = the knob), the gable plates 1.8 x 0.62 chunky boards (front face at PLATE z + 0.16, so a gable face at PLATE z
// stays behind them), the WAKE UP plate 1.1 x 0.34.
import * as THREE from "three";
import {
  SHOTS, ROOM, BRAIN, V3, Place, WALLCLOCK_C, WALLCLOCK_R, KEY_C, KEY_TAG_C, HANGER_C, HANGER_H, NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP,
  PLATE_L_C, PLATE_R_C, DLAMP_C, DLAMP_BTN, DLAMP_HEAD, METER_C, METER_R, WAKE_C, WAKE_R, WAKE_LABEL_C, DESK_TOP,
  HT_PAL, clockAt, leftLampAt, soundAt, buttonAt, plateAt, cycSin,
} from "./story";
import { mk, colMat, texMat, hotMat, rrShape, extrude, lathe } from "./body_dm_kit";
import { rbox } from "./body_kit";
import { shapeTex, fobTex, hangerTex, plateTex, clockTex, meterTex, glowTex } from "./body_ht_art";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const P = HT_PAL;
// ---------------- drawn sizes (agent b) ----------------
export const FOB_W = 0.44, FOB_H = 0.36, FOB_TILT = 0.16;
/** the fob's centre: KEY_TAG_C, nudged so the whole tag stands ON the nightstand top */
export const FOB_C: V3 = [Math.min(KEY_TAG_C[0], NIGHTSTAND_C[0] + NIGHTSTAND_W / 2 - FOB_W / 2 - 0.01), NIGHTSTAND_TOP + (FOB_H / 2) * Math.cos(FOB_TILT) + 0.012, KEY_TAG_C[2]];
export const HANGER_DW = 0.42, HANGER_DH = 0.66;
/** the hanger's knob hole (its pivot) = near the top of the story HANGER box */
export const HANGER_HOLE_Y = HANGER_C[1] + HANGER_H / 2 - 0.06;
const HOLE_FROM_TOP = 0.1;
export const PLATE_DW = 1.8, PLATE_DH = 0.62, PLATE_DD = 0.12, PLATE_DZ = 0.1;
export const WAKE_DW = 1.1, WAKE_DH = 0.34;

// ---------------- CONTRACTS (world metres) ----------------
/** THE WALL CLOCK: C (world face centre) + clockAt */
export const clockBodyAt = (id: number, t: number) => ({ ...clockAt(id, t), C: at(ROOM, ...WALLCLOCK_C) });
/** THE WAKE UP dome's top (world) as it squashes under the slam (buttonAt.press): Lefty's flat palm lands HERE */
export const wakeTopAt = (t: number): V3 => at(BRAIN, WAKE_C[0], WAKE_C[1] + 0.05 + WAKE_R * (1 - 0.4 * buttonAt(t).press), WAKE_C[2]);
/** the desk lamp's round base button top (world) as it dips (leftLampAt.press): Lefty's press palm lands HERE */
export const lampBtnAt = (t: number): V3 => at(BRAIN, DLAMP_BTN[0], DLAMP_BTN[1] + 0.025 - 0.012 * leftLampAt(t).press, DLAMP_BTN[2]);
/** the sound-meter needle's tip (world) */
export const meterTipAt = (t: number): V3 => {
  const a = (-0.8 + 1.6 * soundAt(t).level) * Math.PI * 0.5;
  return at(BRAIN, METER_C[0] + Math.sin(a) * METER_R * 0.85, METER_C[1] - METER_R * 0.3 + Math.cos(a) * METER_R * 0.85, METER_C[2] + 0.03);
};

const put = <T extends THREE.Object3D>(g: THREE.Object3D, m: T, x: number, y: number, z: number): T => { m.position.set(x, y, z); g.add(m); return m; };
/** an extruded rounded card (depth d) wearing a painted face map (UV = shape coords) */
const faceCard = (w: number, h: number, d: number, r: number, map: THREE.Texture, glow = 0.3, shape?: THREE.Shape) =>
  mk(extrude(shape ?? rrShape(w, h, r), d, Math.min(0.01, d * 0.3)), texMat(shapeTex(map, w, h), glow));
const glowSprite = (key: string, inner: string, outer: string, size: number) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(key, inner, outer), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
  s.scale.setScalar(size); s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 6; return s;
};
const emis = (m: THREE.Mesh, hex: string, k: number) => { const mt = m.material as THREE.MeshPhongMaterial; mt.emissive.set(hex).multiplyScalar(k); };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { room: new THREE.Group(), brain: new THREE.Group() };
  private clock = new THREE.Group(); private hourH = new THREE.Group(); private minH = new THREE.Group(); private ghosts: THREE.Group[] = [];
  private hanger = new THREE.Group();
  private plateL = new THREE.Group(); private plateLFace!: THREE.Mesh;
  private bulb!: THREE.Mesh; private shadeIn!: THREE.Mesh; private lampGlow!: THREE.Sprite; private btn = new THREE.Group();
  private needle = new THREE.Group(); private redArc!: THREE.Mesh;
  private dome = new THREE.Group(); private domeM!: THREE.Mesh; private domeGlow!: THREE.Sprite;
  constructor() {
    const r = this.groups.room, b = this.groups.brain;
    this.root.add(r, b); r.position.set(...ROOM); b.position.set(...BRAIN);
    this.buildClock(r); this.buildFob(r); this.buildHanger(r);
    this.buildPlates(b); this.buildDeskLamp(b); this.buildMeter(b); this.buildWake(b);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  // ---- THE WALL CLOCK: a dark rim ring, a cream face (ticks painted), two bold rounded hands + a centre cap; time-lapse ghost hands ----
  private buildClock(r: THREE.Group) {
    const R = WALLCLOCK_R, C = this.clock;
    C.position.set(...WALLCLOCK_C); r.add(C);
    const rim = mk(lathe([[R * 0.9, -0.03], [R * 1.08, -0.03], [R * 1.12, 0.0], [R * 1.1, 0.03], [R * 0.95, 0.04], [R * 0.9, 0.03]], 48), colMat(P.clockRim, {}, 0.1));
    rim.rotation.x = Math.PI / 2; C.add(rim);
    const face = mk(new THREE.CircleGeometry(R * 0.93, 48), texMat(clockTex(), 0.32)); face.position.z = 0.012; C.add(face);
    const handGeo = (len: number, w: number) => extrude(rrShape(w, len + w, w / 2, 0, len / 2 - w * 0.2), 0.012, 0.004);
    const handMat = colMat(P.clockHand, {}, 0.05);
    this.hourH.add(mk(handGeo(R * 0.5, 0.034), handMat)); this.minH.add(mk(handGeo(R * 0.78, 0.022), handMat));
    this.hourH.position.z = 0.03; this.minH.position.z = 0.042; C.add(this.hourH, this.minH);
    for (let i = 0; i < 3; i++) {
      const gh = new THREE.Group(), m = new THREE.Mesh(handGeo(R * 0.78, 0.03), new THREE.MeshBasicMaterial({ color: P.clockHand, transparent: true, opacity: 0, depthWrite: false }));
      m.layers.set(NOINK); gh.add(m); gh.position.z = 0.036; C.add(gh); this.ghosts.push(gh);
    }
    const cap = mk(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 20), colMat(P.lampBrass, {}, 0.2)); cap.rotation.x = Math.PI / 2; cap.position.z = 0.055; C.add(cap);
  }
  // ---- THE KEY + ITS BIG "1st NIGHT" FOB (propped up, facing the lens) ----
  private buildFob(r: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...FOB_C); g.rotation.x = -FOB_TILT; r.add(g);
    g.add(faceCard(FOB_W, FOB_H, 0.03, 0.07, fobTex(FOB_W / FOB_H), 0.34));
    // the brass ring through the grommet (a small upright torus on the top edge)
    const ring = mk(new THREE.TorusGeometry(0.042, 0.009, 10, 28), colMat(P.keyBrass, {}, 0.25)); ring.position.set(0, FOB_H / 2 - 0.03, 0); ring.rotation.y = Math.PI / 2; g.add(ring);
    // the chunky brass key lying flat on the nightstand at the fob's foot (a bow ring + a SHORT stubby blade with two bits)
    const kb = new THREE.Group(); kb.position.set(Math.max(KEY_C[0], FOB_C[0] + 0.06), NIGHTSTAND_TOP + 0.012, Math.max(KEY_C[2], FOB_C[2] + 0.07)); kb.rotation.y = 0.35; r.add(kb);
    const brass = colMat(P.keyBrass, {}, 0.25);
    const bow = mk(new THREE.TorusGeometry(0.035, 0.013, 10, 24), brass); bow.rotation.x = Math.PI / 2; kb.add(bow);
    put(kb, mk(rbox(0.1, 0.022, 0.03, 0.008), brass), 0.085, 0, 0);
    put(kb, mk(rbox(0.022, 0.022, 0.03, 0.006), brass), 0.115, 0, 0.022);
    put(kb, mk(rbox(0.018, 0.022, 0.022, 0.006), brass), 0.08, 0, 0.02);
  }
  // ---- THE "DO NOT DISTURB" HANGER on the door knob (pivot = the hole) ----
  private buildHanger(r: THREE.Group) {
    const H = this.hanger; H.position.set(HANGER_C[0], HANGER_HOLE_Y, HANGER_C[2]); r.add(H);
    const w = HANGER_DW, h = HANGER_DH;
    const s = rrShape(w, h, 0.06), hole = new THREE.Path(); hole.absarc(0, h / 2 - HOLE_FROM_TOP, 0.042, 0, Math.PI * 2, true); s.holes.push(hole);
    const card = faceCard(w, h, 0.012, 0.06, hangerTex(w / h, HOLE_FROM_TOP / h), 0.36, s); card.position.y = -(h / 2 - HOLE_FROM_TOP); H.add(card);
  }
  // ---- THE GABLE PLATES: chunky cream boards with a gold rim on a dark wooden backing ----
  private buildPlates(b: THREE.Group) {
    const mkPlate = (key: string, text: string, c: V3, grp: THREE.Group) => {
      grp.position.set(c[0], c[1], c[2] + PLATE_DZ); b.add(grp);
      const back = mk(rbox(PLATE_DW + 0.06, PLATE_DH + 0.06, PLATE_DD * 0.6, 0.05), colMat(P.bhWoodDk, {}, 0.12)); back.position.z = -PLATE_DD * 0.35; grp.add(back);
      const face = faceCard(PLATE_DW, PLATE_DH, PLATE_DD * 0.5, 0.08, plateTex(key, text, PLATE_DW / PLATE_DH, P.plate, P.plateInk, "#e8b84a"), 0.36);
      face.position.z = PLATE_DD * 0.1; grp.add(face);
      for (const sd of [-1, 1]) { const n = mk(new THREE.SphereGeometry(0.03, 12, 8), colMat(P.lampBrass, {}, 0.2)); n.scale.z = 0.5; n.position.set(sd * (PLATE_DW / 2 - 0.07), PLATE_DH / 2 - 0.07, PLATE_DD * 0.36); grp.add(n); }
      return face;
    };
    this.plateLFace = mkPlate("left", "LEFT", PLATE_L_C, this.plateL);
    mkPlate("right", "RIGHT", PLATE_R_C, new THREE.Group());
  }
  // ---- THE DESK LAMP: a round domed base with the push button, a SHORT straight stem, one elbow, a round dome shade, a bulb ----
  private buildDeskLamp(b: THREE.Group) {
    const teal = colMat(P.dlamp, {}, 0.14);
    put(b, mk(lathe([[0, 0], [0.19, 0], [0.2, 0.012], [0.17, 0.03], [0.06, 0.04], [0, 0.04]], 40), teal), DLAMP_C[0], DLAMP_C[1], DLAMP_C[2]);
    // the round push button (at DLAMP_BTN): a cream collar + a red cap that dips
    put(b, mk(new THREE.CylinderGeometry(0.045, 0.05, 0.012, 24), colMat("#fff4dc", {}, 0.2)), DLAMP_BTN[0], DLAMP_BTN[1] + 0.004, DLAMP_BTN[2]);
    this.btn.add(mk(lathe([[0, 0], [0.034, 0], [0.034, 0.012], [0.026, 0.022], [0, 0.025]], 24), colMat(P.wake, {}, 0.2)));
    this.btn.position.set(DLAMP_BTN[0], DLAMP_BTN[1], DLAMP_BTN[2]); b.add(this.btn);
    // the stem (straight up from the base centre) + one elbow + a short arm to the shade
    const elbow: V3 = [DLAMP_C[0] - 0.02, DLAMP_C[1] + 0.28, DLAMP_C[2]];
    const seg = (a: V3, c: V3, rad: number) => {
      const v = new THREE.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]), L = v.length();
      const m = mk(new THREE.CylinderGeometry(rad, rad, L, 14), teal); m.position.set((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); b.add(m);
    };
    seg([DLAMP_C[0], DLAMP_C[1] + 0.03, DLAMP_C[2]], elbow, 0.036);
    put(b, mk(new THREE.SphereGeometry(0.05, 16, 12), teal), ...elbow);
    seg(elbow, DLAMP_HEAD, 0.032);
    // the shade: a round dome (teal outside, warm cream inside that lights), tipped toward the desk front
    const sh = new THREE.Group(); sh.position.set(...DLAMP_HEAD); sh.rotation.set(-0.6, 0, 0.5); // (fix B2) tipped toward the lens + the desk: the lit cream inside shows b.add(sh);
    sh.add(mk(new THREE.SphereGeometry(0.13, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), teal));
    this.shadeIn = mk(new THREE.SphereGeometry(0.125, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), colMat(P.dlampShade, { side: THREE.BackSide }, 0.1)); sh.add(this.shadeIn);
    const lip = mk(new THREE.TorusGeometry(0.128, 0.012, 8, 32), teal); lip.rotation.x = Math.PI / 2; sh.add(lip);
    put(sh, mk(new THREE.SphereGeometry(0.03, 12, 8), teal), 0, 0.13, 0);
    this.bulb = mk(new THREE.SphereGeometry(0.05, 18, 12), hotMat(P.dlampShade, 0.6)); this.bulb.position.y = -0.01; sh.add(this.bulb);
    this.lampGlow = glowSprite("dlamp", "rgba(255,240,200,0.9)", "rgba(255,200,120,0.35)", 0.6); this.lampGlow.position.set(0, -0.06, 0); sh.add(this.lampGlow);
  }
  // ---- THE SOUND-METER: a round gauge on a short stand (rim, painted face, a red-zone light card, a bold needle) ----
  private buildMeter(b: THREE.Group) {
    const R = METER_R, rimMat = colMat(P.meterRim, {}, 0.12), y0 = DESK_TOP, yF = METER_C[1] - R * 1.05;
    put(b, mk(lathe([[0, 0], [0.09, 0], [0.085, 0.02], [0.04, 0.035], [0, 0.035]], 28), rimMat), METER_C[0], y0, METER_C[2] - 0.01);
    put(b, mk(new THREE.CylinderGeometry(0.03, 0.035, Math.max(0.02, yF - y0), 14), rimMat), METER_C[0], (y0 + yF) / 2 + 0.01, METER_C[2] - 0.01);
    const body = mk(new THREE.CylinderGeometry(R * 1.12, R * 1.12, 0.07, 40), rimMat); body.rotation.x = Math.PI / 2; put(b, body, METER_C[0], METER_C[1], METER_C[2] - 0.02);
    put(b, mk(new THREE.CircleGeometry(R, 40), texMat(meterTex(false), 0.32)), METER_C[0], METER_C[1], METER_C[2] + 0.017);
    this.redArc = new THREE.Mesh(new THREE.CircleGeometry(R, 40), new THREE.MeshBasicMaterial({ map: meterTex(true), transparent: true, depthWrite: false, toneMapped: false, opacity: 0, color: new THREE.Color(1.6, 1.2, 1.2) }));
    this.redArc.layers.set(NOINK); this.redArc.renderOrder = 4; put(b, this.redArc, METER_C[0], METER_C[1], METER_C[2] + 0.019);
    this.needle.add(mk(extrude(rrShape(0.018, R * 0.95, 0.009, 0, R * 0.38), 0.01, 0.003), colMat(P.needle, {}, 0.05)));
    const hub = mk(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 18), colMat(P.wake, {}, 0.2)); hub.rotation.x = Math.PI / 2; hub.position.z = 0.008; this.needle.add(hub);
    this.needle.position.set(METER_C[0], METER_C[1] - R * 0.3, METER_C[2] + 0.026); b.add(this.needle);
    put(b, mk(new THREE.TorusGeometry(R * 1.03, 0.014, 10, 40), rimMat), METER_C[0], METER_C[1], METER_C[2] + 0.02);
  }
  // ---- THE WAKE UP BUTTON: a chunky dark base + a big red DOME (squashes, lights) + the "WAKE UP" plate on the desk's front ----
  private buildWake(b: THREE.Group) {
    put(b, mk(lathe([[0, 0], [WAKE_R * 1.45, 0], [WAKE_R * 1.5, 0.02], [WAKE_R * 1.38, 0.05], [WAKE_R * 1.1, 0.055], [0, 0.055]], 40), colMat(P.wakeBase, {}, 0.12)), WAKE_C[0], WAKE_C[1], WAKE_C[2]);
    this.dome.position.set(WAKE_C[0], WAKE_C[1] + 0.05, WAKE_C[2]); b.add(this.dome);
    this.domeM = mk(new THREE.SphereGeometry(WAKE_R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), colMat(P.wake, { shininess: 70 }, 0.18)); this.dome.add(this.domeM);
    const hi = new THREE.Mesh(new THREE.SphereGeometry(WAKE_R * 0.22, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55, depthWrite: false }));
    hi.scale.set(1.3, 0.6, 0.5); hi.position.set(-WAKE_R * 0.4, WAKE_R * 0.72, WAKE_R * 0.45); hi.layers.set(NOINK); this.dome.add(hi);
    this.domeGlow = glowSprite("wake", "rgba(255,140,120,0.9)", "rgba(255,40,30,0.4)", WAKE_R * 5); this.domeGlow.position.set(WAKE_C[0], WAKE_C[1] + 0.1, WAKE_C[2] + 0.05); b.add(this.domeGlow);
    put(b, faceCard(WAKE_DW, WAKE_DH, 0.03, 0.05, plateTex("wake", "WAKE UP", WAKE_DW / WAKE_DH, P.wakePlate, P.wakeInk, P.wake), 0.38), WAKE_LABEL_C[0], WAKE_LABEL_C[1], WAKE_LABEL_C[2] + 0.012);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "room") {
      const C = clockAt(id, t), hh = ((C.hours % 12) + 12) % 12, mm = ((C.hours % 1) + 1) % 1;
      this.hourH.rotation.z = -(hh / 12) * Math.PI * 2; this.minH.rotation.z = -mm * Math.PI * 2;
      // THE TIME-LAPSE smear: 3 fading ghost minute hands trailing behind (spin only)
      const dm = Math.abs(C.hours - clockAt(id, t - 1 / 30).hours);
      this.ghosts.forEach((gh, i) => {
        gh.rotation.z = -(mm - Math.min(0.1, dm * 0.3) * (i + 1)) * Math.PI * 2;
        ((gh.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = C.spin * (0.32 - i * 0.09);
      });
      this.clock.rotation.z = 0.05 * C.tick * Math.sin(f * 1.7);
      this.hanger.rotation.z = 0.022 * cycSin(f);
      return;
    }
    const Pl = plateAt(t);
    this.plateL.scale.setScalar(Pl.l);
    emis(this.plateLFace, P.plateGlow, 0.3 * Pl.glow);
    const L = leftLampAt(t);
    this.btn.position.y = DLAMP_BTN[1] - 0.012 * L.press;
    const dk = Math.max(0, L.desk);
    (this.bulb.material as THREE.MeshBasicMaterial).color.set(P.dlampShade).multiplyScalar(0.55 + 1.6 * dk);
    emis(this.shadeIn, P.dlampGlow, 0.15 + 0.85 * dk);
    this.lampGlow.material.opacity = Math.min(1, 0.85 * dk);
    this.lampGlow.scale.setScalar(0.5 + 0.12 * dk);
    const S = soundAt(t);
    this.needle.rotation.z = -(-0.8 + 1.6 * S.level) * Math.PI * 0.5;
    (this.redArc.material as THREE.MeshBasicMaterial).opacity = S.red * (0.85 + 0.15 * Math.sin(f * 1.3));
    const Bt = buttonAt(t);
    this.dome.scale.set(1 + 0.15 * Bt.press, 1 - 0.4 * Bt.press, 1 + 0.15 * Bt.press);
    emis(this.domeM, P.wakeLit, 0.18 + 1.15 * Bt.lit);
    this.domeGlow.material.opacity = 0.95 * Bt.lit;
  }
}
