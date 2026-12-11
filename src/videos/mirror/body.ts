// OWNER: agent b (interior / props). The GAG MACHINES of "Mirror Eyes", pure functions of (id, t) keyed off story gazeAt / boothAt / projAt /
// spliceAt / clockAt. BUILT (builders: body_miglass.ts THE GLASS, body_mibooth.ts the booth machines, body_miart.ts the canvases). The spec:
//   THE GLASS (bathroom shots; story MIRROR_*, gazeAt, mirrorCamAt): the mirror glass IN the opening at MIRROR_Z (the frame + bulbs are sets'):
//     from the MIRROR-CAM (mirrorCamAt true) it is a faint clean SHEEN (a soft diagonal highlight streak near the edges, never over his face),
//     a soft STEAM fog round the edges (heavier low + in the corners; shot 1: BEAN wipes a clear patch at face height 96-108 (hookAt.wipe):
//     the patch stays clear for the rest of shot 1; shots 4-6 a light edge fog only; equal at 0 and 1076). THE GAP (shot 1 only, gazeAt(1).gap):
//     a soft grey-blue VEIL over the opening (MI_PAL.glassVeil, alpha <= 0.35 * gap: the frame + bulbs stay lit, NEVER black, never a hard
//     frame) for the gap frames of every saccade. From inside the room (shot 2) the glass reads as a plain bright mirror surface seen at an
//     angle (a cool sheen; NO reflected room needed: the friend cam barely sees it).
//   THE VISION SWITCH (3; SWITCH_*, switchGrip, boothAt.sw): a chunky console pedestal (navy + brass) at SWITCH_L, its front face toward the
//     camera carrying a cream plate reading EXACTLY "ON" (left) | "OFF" (right) (>= 6 % of the frame height in C3switch, bold dark ink, a
//     little green lamp over ON + a red lamp over OFF lighting with the state), a steel toggle LEVER pivoting at SWITCH_PIVOT_Y swinging IN THE
//     SCREEN PLANE between SWITCH_A_ON and SWITCH_A_OFF, a red GRIP ball at switchGrip(k) (the operator's hands are ON it). Each throw lands with
//     a tiny overshoot (the lever already eases over 2 frames in story).
//   THE EYE-WINDOW (3; EYE_L, EYE_R, boothAt.shut / view, projAt.picture): the big round window in the back wall (sets cut the hole + the brass
//     ring) showing his LIVE VIEW: his own face in the mirror (a painted card: BEAN's face, big, his pupils at boothAt.view: they flip to the
//     other side on every re-open = the eyes MOVED), slightly soft + glowing like a screen. THE IRIS SHUTTER: 8 overlapping brass/dark blades
//     closing from the rim to the centre (shut 0 open .. 1 shut; a 2-frame snap). THE TURN: from 652 (projAt.picture) the projector paints the
//     NEXT frame (his face, eyes moved) ONTO the shut iris: the picture fades up OVER the closed blades, warm-tinted, with a gentle flicker
//     (loop-free, >= 4 frames per step).
//   THE PROJECTOR (3; PROJ_L, PROJ_LEVER_L, projAt): a chunky old 35 mm projector (grey-blue body, brass trim) on a tall stand (its feet ON
//     the floor), TWO REELS on top (spoked; spin with projAt.reel from 644), its lens aimed at the eye-window, a lamp housing with vents (the
//     lamp glow is lightfx's), its big ON LEVER (a red-knobbed handle) at PROJ_LEVER_L: down at 644 (projAt.yank: a CLACK jolt).
//   THE LIGHTBOX + THE FILM STRIP (3; LIGHTBOX_L, LIGHTBOX_TILT, FILM_FW, FILM_FH, filmFrame, BIN_L, spliceAt): a wooden editing table with a
//     glowing milky-glass top tilted toward the camera, a FILM STRIP across it (amber celluloid, dark sprocket edges + holes): three BIG frames:
//     [0 eyes-left] [1 THE GAP: solid black, pulsing a faint cold edge with spliceAt.glow] [2 eyes-right] (each a tiny painted BEAN face, eyes
//     clearly left / right). snip (736-742): the black frame is cut free (two little cut lines), lift (742-760): it rises, tips and drops INTO
//     the bin (BIN_L: a small round tin bin), slide (750-768): a COPY of frame 2 slides in from screen-right into the hole, tape (764-774):
//     two clear tape strips press over the joins. The strip then reads [eyes-left][eyes-right][eyes-right]. The scissors are in the editor's
//     hand (cast).
//   THE CLOCK (3; CLOCK_L, CLOCK_R, clockAt): a big round wall clock: cream face, brass rim, 60 tick marks (12 big), NO NUMERALS; a thin red
//     SECOND HAND that snaps one tick per clockAt.ticks step (the snap + a tiny overshoot is in the story value); THE STALL (816-862: stall):
//     the hand trembles (clockAt.wob) and BENDS like taffy (its tip lags, a soft S-curve), stretching a hair longer; the face does not move.
// Rules: nothing pops (scale / ease in); text spelled exactly ("ON", "OFF"); nothing in the watermark corner; nothing over faces.
import * as THREE from "three";
import {
  SHOTS, BATH, BOOTH, V3, Place, MIRROR_Z, MIRROR_X, MIRROR_W, MIRROR_Y0, MIRROR_Y1, SWITCH_A_ON, SWITCH_A_OFF, SWITCH_L, SWITCH_PIVOT_Y,
  SWITCH_LEN, SWITCH_FACE, EYE_L, EYE_R, LIGHTBOX_TILT, BIN_L, CLOCK_L, CLOCK_R, VISION_OFF, gazeAt, boothAt, projAt, spliceAt, clockAt,
  filmFrame, mirrorCamAt, wob, grow, smooth, FPS,
} from "./story";
import { Glass } from "./body_miglass";
import { VisionSwitch, EyeWindow, Projector, Lightbox, Clock, PROJ_LENS, PLEV_PHI0, plevGrip, CELL_H, gapRot } from "./body_mibooth";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const bez3 = (P: V3[], u: number): V3 => {
  const a = mix3(P[0], P[1], u), b = mix3(P[1], P[2], u), c = mix3(P[2], P[3], u), d = mix3(a, b, u), e = mix3(b, c, u);
  return mix3(d, e, u);
};
// ---------------- CONTRACTS (world metres) ----------------
/** THE GLASS (bathroom shots): C the opening centre (world, on the glass plane), w / h, veil (0..0.6: THE GAP veil alpha, shot 1),
 *  wipe (0..1 the wiped patch, shot 1 from 96: two open-palm circles, then held), mirrorCam (the camera is on the mirror side),
 *  edge (0..1 the edge steam), band (0..1 the low steam band: shot 1, and rising back in 1040-1070 so 1076 == 0) */
export const glassAt = (id: number, t: number) => {
  const f = t * FPS, G = gazeAt(id, t);
  const edge = id === 1 ? 1 : id === 6 ? 0.6 + 0.4 * grow(f, 1040, 1070) : 0.6, band = id === 1 ? 1 : id === 6 ? grow(f, 1040, 1070) : 0;
  return {
    C: at(BATH, MIRROR_X, (MIRROR_Y0 + MIRROR_Y1) / 2, MIRROR_Z), w: MIRROR_W, h: MIRROR_Y1 - MIRROR_Y0, veil: id === 1 ? 0.6 * G.gap : 0,
    wipe: id === 1 ? Math.min(1, Math.max(0, (f - 96) / 12)) : 0, mirrorCam: SHOTS[id - 1].place === "bath" && mirrorCamAt(id, f), edge, band,
    // (QA B9) the breath patch on the glass (forms 78-94 in front of his chin; wiped 96-108 by `wipe`); 0 at frame 0 + 1076 (THE LOOP)
    breath: id === 1 ? grow(f, 78, 94) : 0,
  };
};
/** the switch lever's landing overshoot (rad, + = screen-right): a quick springy settle after every throw */
const leverKick = (f: number) => {
  let land = -1e9, dir = 0;
  for (const [a, b] of VISION_OFF) { if (f >= a && a > land) { land = a; dir = 1; } if (f >= b && b > land) { land = b; dir = -1; } }
  const d = f - land;
  return d < 0 || d > 14 ? 0 : dir * 0.13 * Math.sin(d * 1.6) * Math.exp(-d / 2.4);
};
/** THE VISION SWITCH (3): grip (world: the operator's hands; the red grip centre, overshoot included), a (rad from vertical-up,
 *  + = screen-right), k (0 ON .. 1 OFF) */
export const switchAt = (id: number, t: number) => {
  const k = boothAt(id, t).sw, a = SWITCH_A_ON + (SWITCH_A_OFF - SWITCH_A_ON) * k + (id === 3 ? leverKick(t * FPS) : 0);
  const grip: V3 = [SWITCH_L[0] + SWITCH_LEN * Math.sin(a), SWITCH_PIVOT_Y + SWITCH_LEN * Math.cos(a), SWITCH_L[2] + SWITCH_FACE + 0.06];
  return { grip: at(BOOTH, ...grip), a, k };
};
/** THE EYE-WINDOW (3): C (world), r, shut (0..1 the iris), view (-1 / +1 the gaze on the picture), picture (0..1 the projected next frame) */
export const eyeWindowAt = (id: number, t: number) => {
  const B = boothAt(id, t);
  return { C: at(BOOTH, ...EYE_L), r: EYE_R, shut: B.shut, view: B.view, picture: projAt(id, t).picture };
};
/** the projector's ON lever angle (rad above the horizontal at its hub): a little lift-off as the editor grips it (638-644), the CLACK
 *  down with the lamp (644-647) + a bounce */
const plevPhi = (id: number, f: number) => {
  if (id !== 3) return PLEV_PHI0;
  const on = Math.min(1, projAt(3, f / FPS).on), antic = 0.07 * (f < 644 ? smooth((f - 638) / 5) : 1 - on);
  return PLEV_PHI0 + antic - 0.62 * on + 0.08 * Math.sin(Math.max(0, f - 647) * 1.4) * wob(f, 647, 1, 4);
};
/** THE PROJECTOR (3): lens (world: the beam's origin, the lens glass centre), lever (world: the editor's grip on the ON lever's red grip),
 *  on (0..1.25 the lamp), reel (rad), dir (world unit: the lens axis, toward the eye-window) */
export const projectorAt = (id: number, t: number) => {
  const P = projAt(id, t), f = t * FPS, lens = at(BOOTH, ...PROJ_LENS), E = at(BOOTH, ...EYE_L), d = [E[0] - lens[0], E[1] - lens[1], E[2] - lens[2]], l = Math.hypot(d[0], d[1], d[2]);
  return { lens, lever: at(BOOTH, ...plevGrip(plevPhi(id, f))), on: P.on, reel: P.reel, dir: [d[0] / l, d[1] / l, d[2] / l] as V3 };
};
/** THE FILM STRIP (3): frames (world centres of the 3 frames), gapPos (world: the cut-out black frame now: on the strip -> lifted, arcing
 *  over -> dropped INTO the bin, where it stays), copyPos (world: the COPY of the next frame peeling off frame 2 and sliding into the hole),
 *  tape (0..1); snip (0..1) */
export const filmAt = (id: number, t: number) => {
  const S = spliceAt(id, t), fr = [0, 1, 2].map((i) => at(BOOTH, ...filmFrame(i)));
  const n: V3 = [0, Math.sin(LIGHTBOX_TILT), Math.cos(LIGHTBOX_TILT)], bin = at(BOOTH, ...BIN_L);
  const P1: V3 = [fr[1][0] - 0.05, fr[1][1] + n[1] * 0.25 + 0.1, fr[1][2] + n[2] * 0.25];
  const P2: V3 = [bin[0] + 0.02, bin[1] + 0.75, bin[2] + 0.04], P3: V3 = [bin[0] + 0.01, bin[1] + 0.22, bin[2] + 0.01];
  const gapPos = S.lift <= 0 ? fr[1] : bez3([fr[1], P1, P2, P3], S.lift);
  const lift = 0.06 * Math.sin(Math.PI * S.slide), cp = mix3(fr[2], fr[1], S.slide);
  const copyPos: V3 = [cp[0], cp[1] + n[1] * (lift + 0.002), cp[2] + n[2] * (lift + 0.002)];
  // (QA2 A5) the cut frame's TOP EDGE (the editor pinches it there: his fist above the frame, never inside the black picture); the same
  // rotation as Lightbox.update
  const e = new THREE.Euler(...gapRot(S.lift));
  const v = new THREE.Vector3(0, CELL_H / 2 + 0.02, 0.01).applyEuler(e), gapTop: V3 = [gapPos[0] + v.x, gapPos[1] + v.y, gapPos[2] + v.z];
  return { frames: fr, gapPos, gapTop, copyPos, tape: S.tape, snip: S.snip, glow: S.glow, lift: S.lift, slide: S.slide };
};
/** THE CLOCK (3): C (world), r, ang (rad clockwise from 12: the second hand), bend (0..1 the taffy stretch), wob (-1..1) */
export const clockHandAt = (id: number, t: number) => {
  const K = clockAt(id, t);
  return { C: at(BOOTH, ...CLOCK_L), r: CLOCK_R, ang: (K.ticks * Math.PI * 2) / 60, bend: K.stall, wob: K.wob };
};

const loc = (p: V3): V3 => [p[0] - BOOTH[0], p[1] - BOOTH[1], p[2] - BOOTH[2]];
export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bath: new THREE.Group(), booth: new THREE.Group() };
  private glass: Glass; private sw: VisionSwitch; private eye: EyeWindow; private proj: Projector; private lb: Lightbox; private clock: Clock;
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    const b = this.groups.bath; b.position.set(...BATH);
    this.glass = new Glass(MIRROR_X, MIRROR_Y0, MIRROR_Z, MIRROR_W, MIRROR_Y1 - MIRROR_Y0); b.add(this.glass.root);
    const o = this.groups.booth; o.position.set(...BOOTH);
    this.sw = new VisionSwitch(); o.add(this.sw.root);
    this.eye = new EyeWindow(); o.add(this.eye.root);
    this.proj = new Projector(); o.add(this.proj.root);
    this.lb = new Lightbox(o); o.add(this.lb.root);
    this.clock = new Clock(); o.add(this.clock.root);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "bath") {
      const G = glassAt(id, t);
      // THE GAP's lid bands follow the camera's view centre on the glass (the line of sight through the glass plane)
      const C = _cam.position, d = new THREE.Vector3(); _cam.getWorldDirection(d);
      const tz = Math.abs(d.z) > 1e-4 ? (MIRROR_Z - C.z) / d.z : 0, lidY = C.y + d.y * tz;
      const lidH = Math.max(0.2, Math.abs(tz) * Math.tan((_cam.fov * Math.PI) / 360));
      this.glass.update({ edge: G.edge, band: G.band, wipe: G.wipe, veil: G.veil, breath: G.breath, lidY: lidY - BATH[1], lidH, mirrorCam: G.mirrorCam });
    }
    if (place === "booth") {
      const S = switchAt(id, t), E = eyeWindowAt(id, t), Pj = projAt(id, t), Fm = filmAt(id, t), Ck = clockHandAt(id, t), Sp = spliceAt(id, t);
      this.sw.update(S.a, S.k, 1);
      this.eye.update(E.shut, E.view, E.picture, Pj.flood, f);
      this.proj.update(Pj.on, Pj.reel, plevPhi(id, f), Pj.yank, f);
      this.lb.update(Sp, loc(Fm.gapPos), loc(Fm.copyPos), f);
      this.clock.update(Ck.ang, Ck.bend, Ck.wob);
    }
  }
}
