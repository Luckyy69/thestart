// OWNER: agent c (cast + fx). Every CHARACTER card for "Shower Star" (Canvas2D cards, ink outlines). Drawings: cast_hb.ts (BEAN's
// head: drawEyeFace eyes, continuous lids + brows, cross-faded mouths + the shower's singing mouths, blissful shut eyes, the pink
// SHOWER CAP + SHAMPOO-FOAM pompadour; hStand = the dry standing body), cast_sh.ts (the bare shower body, bare / tee arms with the
// SHAMPOO-BOTTLE MIC + the HAIRBRUSH drawn IN the hand, THE DIVA head, THE CAT, the singer's curls + cap + headphones, the
// engineer's beard + beanie + knob arm), cast_folk.ts (the ENGINEER + the SINGER bodies). All pure functions of (id, t) keyed off
// story.ts state (bathAt, hallAt, memeAt, studioAt). Expressions land 0-3 frames before their word.
// CARDS: BEAN = a body card + an ARMS card 3 mm in front (it shifts sideways with the reach so no hand meets a canvas edge) + a
// sharper HEAD card 3.5 cm in front (THE PEAK: the bigger DIVA head card). Keys start "bean" (world.ts never near-culls them).
// ARMS: every pose is an explicit (elbow, palm) key; poses cross-fade along a path (>= 6 frames), so an elbow never flips; the
// reaches (the curtain fling, the fog wipe) use a fixed-side 2-bone solve. Two-drawing alternations move ONE small part (the
// singing mouth, the diva's sway). HELD PROPS ARE DRAWN IN THE HAND on the arms card (the mic, the hairbrush, the duck).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  BATH, STUDIO, HALL, V3, FPS, SHOTS, camAt, BEAN_L, HB_L, CAT_L, SINGER_L, ENGINEER_L, BEANST_L, smooth, keys,
  bathAt, hallAt, memeAt, studioAt, wipeHand, echoAt, singerLift,
} from "./story";
import { HeadS, Mouth, headDefaults, hHead, hStand, UP_HEAD, PALM } from "./cast_hb";
import { sBody, bareArm, teeArm, Arm, solve, L_UP, L_FORE, hDiva, DIVA_HEAD, DIVA_K, drawCat, singerCurls, singerCap, sequins, duckInHand, beard, beanie, engArm } from "./cast_sh";
import { drawFolk, FolkDef, FolkS, FOLK_SEAT_Y } from "./cast_folk";
import { P2, Expr, mixP } from "./cast_kit";
import { B_A } from "./cast_bean";
import { curtainEdgeAt } from "./body";
import { knobGrip, KNOB_TILT } from "./props";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES: in the TUB (BATH + BEAN_L: shots 1-4 + the PEAK 6), in the HALL (HALL + HB_L: shot 5, dry), in
 *  the STUDIO (shot 8: hidden behind the desk, then he pops up STANDING ON A STEP behind it (soles +0.3 m, x BEANST_L - 0.1) so his
 *  palm reaches the whole wipe circle: CONTRACT NOTE for the lead) */
export const BEAN_SC = 0.95;
// (QA-B A#2/A#3) he pops up at the patch's RIGHT rim (x +0.2: never between the C8booth lens and the patch), LEANS 0.15 m into the
// glass while he wipes (706-714 in, 729-735 back out: his palm reaches the far rim with a bent elbow), then stands clear of the reveal
const STUDIO_BEAN: V3 = at(STUDIO, 0.2, 0.3, BEANST_L[2]);
const beanLean = (f: number) => -0.15 * rmp(f, 706, 8) * (1 - rmp(f, 729, 6));
export const beanAt = (id: number, t: number): V3 => {
  if (id === 5) return at(HALL, ...HB_L);
  if (id >= 7) { const r = studioAt(id, t).rise; return at(STUDIO_BEAN, beanLean(F(t)), -1.15 * (1 - r), 0); }
  return at(BATH, ...BEAN_L);
};
/** THE SINGER (shots 7, 8): soles SINGER_L; until 726 he belts crouched below the sill (the early wipe patch shows only tiles), then pops
 *  up into the cleared patch 727-735 (the cap + the duck read on "shower") */
export const SINGER_SC = 1.0;
export const SINGER_AT: V3 = at(STUDIO, ...SINGER_L);
// (QA-B B#18) the real singer stays crouched below the sill until 732 (the fog's painted GHOST stands in for him, story singerLift);
// both pop up together 732-737 ("shower" 735)
const singerO = (f: number): V3 => at(SINGER_AT, 0.03 * Math.sin((f / 60) * Math.PI * 2), f < 732 ? Math.min(singerLift(f), -0.65) : singerLift(f), 0);
/** THE ENGINEER (shots 7, 8): seated at ENGINEER_L facing the camera (the desk hides his lower half); his knob arm is its own card
 *  reaching in from off-frame (C7knob) with the palm ON props knobGrip */
export const ENG_SC = 0.92;
export const ENG_AT: V3 = at(STUDIO, ...ENGINEER_L);
/** (QA-B B#9) he scoots his rolling chair 0.06 m toward the window to watch the wipe (718-736): his grin in the C8booth frame */
const engRoll = (f: number) => -0.06 * rmp(f, 718, 18);
const engAt = (f: number): V3 => at(ENG_AT, engRoll(f), 0, 0);
/** THE CAT (shot 5): sitting on the hall console at CAT_L (~0.5 m tall) */
export const CAT_SC = 0.37;
export const CAT_AT: V3 = at(HALL, ...CAT_L);

// ---- units ----
const BU = SU * BEAN_SC, HEAD_S = 0.5, HEAD_CY = 640, DIVA_S = 0.66, DIVA_CY = 600;
const beanW = (O: V3, P: P2): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];
const SH_R: P2 = [214, 462], SH_L: P2 = [386, 462];

// ---------------- the folk designs ----------------
const ENG_D: FolkDef = { seed: 131, skin: "#e8b48c", hair: "buzz", hairCol: "#5a3a22", top: "#3a4a5e", bottom: "#3a3a46", shoe: "#2a2a30", a: 102, build: 1.12, hy: 326, headphones: "#ff8a3a", cardigan: "#c88a3a", collar: "#3a4a5e" };
const ENG_BEARD = "#6a4428", ENG_BEANIE = "#3a6a8a";
const SINGER_D: FolkDef = { seed: 137, skin: "#c98a5e", hair: "bald", hairCol: "#2a1a22", top: "#d83aa8", bottom: "#3a2a5a", shoe: "#ffd23a", a: 98, build: 0.95, hy: 330 };
const folkO = (seat: V3, sc: number): V3 => [seat[0], seat[1] - (975 - FOLK_SEAT_Y) * SU * sc, seat[2]];

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.2, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** map a drawing made in another card's units (unit k0 m, origin A0) onto this card (scale S, origin O) */
const view = (k0: number, A0: V3, S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = k0 / s1, X0 = 300 + (A0[0] - O[0]) / s1, Y0 = 975 - (A0[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
type CardM = { O: V3; S: number };
const toUnits = (P: V3, O: V3, S: number): P2 => [300 + (P[0] - O[0]) / (SU * S), 975 - (P[1] - O[1]) / (SU * S)];
const onPlane = (cam: CamInfo, P: V3, zPlane: number): V3 => {
  const c: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], dz = P[2] - c[2];
  if (Math.abs(dz) < 1e-6) return P;
  const u = (zPlane - c[2]) / dz;
  return [c[0] + (P[0] - c[0]) * u, c[1] + (P[1] - c[1]) * u, zPlane];
};
/** a world point in a card's units, as the lens sees it */
const uOf = (cam: CamInfo, M: CardM, P: V3): P2 => toUnits(onPlane(cam, P, M.O[2]), M.O, M.S);
/** an arm pose key: elbow + palm + hand */
type PK = { el: P2; gp: P2; hand: Arm["hand"]; ex?: number };
/** eased pose keys [frame, pose]: elbow + palm move together along the cross-fade (the hand kind switches at the midpoint) */
const poseAt = (f: number, K: [number, PK][]): PK => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) {
    const [fa, A] = K[i], [fb, B] = K[i + 1];
    if (f < fb) { const u = smooth((f - fa) / (fb - fa)); return { el: mixP(A.el, B.el, u), gp: mixP(A.gp, B.gp, u), hand: u < 0.5 ? A.hand : B.hand, ex: (A.ex ?? 0) + ((B.ex ?? 0) - (A.ex ?? 0)) * u }; }
  }
  return K[K.length - 1][1];
};
/** mouth modes: a concrete mouth, or "SING" (the two singing drawings on frame pairs) / "LOW" (the deep boom pair) */
type MM = Mouth | "SING" | "LOW";
const mres = (m: MM, f: number): Mouth => (m === "SING" ? (Math.floor(f / 4) % 2 ? "singB" : "sing") : m === "LOW" ? (Math.floor(f / 4) % 2 ? "ooh" : "boom") : m);
/** mouth cross-fade keys [frame, mode] (each change fades over d frames; the alternations themselves are frame-pair swaps) */
const mouthSeq = (s: HeadS, f: number, seq: [number, MM][], d = 5) => {
  let i = 0;
  while (i < seq.length - 1 && f >= seq[i + 1][0]) i++;
  s.mouth = mres(seq[i][1], f);
  if (i > 0) { const k = (f - seq[i][0]) / d; if (k < 1) { s.mouth = mres(seq[i - 1][1], f); s.mouthB = mres(seq[i][1], f); s.mouthK = smooth(k); } }
};
/** a numeric face track: [frame, lookX, lookY, browIn, browOut, top, bulge, flush, sweat, shut] */
const faceTrack = (s: HeadS, f: number, K: number[][]) => {
  const [lx, ly, bi, bo, top, bu, fl, sw, sh] = keys(f, K);
  s.look = [lx, ly]; s.brow = [bi, bo]; s.top = top; s.bulge = bu; s.flush = fl; s.sweat = sw; s.shut = sh;
};

// ================= BEAN: the shower (shots 1-4) =================
const MIC_ARM: PK = { el: [97, 446], gp: [232, 548], hand: "grip" };
/** (QA C#21) behind the closed curtain the shampoo mic is UP at his mouth (its bottle reads in the silhouette), lowered as he flings */
const MIC_UP: PK = { el: [130, 560], gp: [160, 476], hand: "grip" };
const P_SING: PK = { el: [480, 540], gp: [560, 440], hand: "open", ex: -0.3 };
const P_TADA: PK = { el: [482, 384], gp: [560, 240], hand: "splay" };
const P_EAR: PK = { el: [502, 478], gp: [452, 336], hand: "cup", ex: -0.5 };
const P_FIST: PK = { el: [480, 560], gp: [540, 430], hand: "fist" };
// (QA A#15) a proud FIST ON THE CHEST, the elbow down at his side (was a tangled "V" out to the frame edge)
const P_PROUD: PK = { el: [446, 572], gp: [352, 520], hand: "fist", ex: -0.2 };
const P_CONDUCT: PK = { el: [470, 560], gp: [520, 470], hand: "open", ex: -0.5 };
/** BEAN in the shower: head + the two arms (body units) */
const bathPose = (id: number, t: number, lt: number, cam: CamInfo, M: CardM) => {
  const f = F(t), B = bathAt(id, t), ph = Math.floor(f / 2) % 2, h = headDefaults(lt, ph), lid = blinkAt(t, 3);
  h.cap = 1; h.foam = q((f % 30) / 30, 10); h.wet = 0;
  // the face: eyes shut singing behind the curtain -> the showman fling (eyes open, a big grin at the camera) -> follows the wave
  // (delighted on its return) -> blissful (shut) on the smear -> "uh-oh" at the wobbly note -> relieved -> chin down + serious on
  // the booms -> smug + proud on "deep and rich"
  const E = echoAt(f), wx = cl(E.p[0] / 0.75, -1, 1) * (E.on > 0 ? 1 : 0), wy = cl(-(E.p[1] - 1.45) / 0.35, -1, 1) * (E.on > 0 ? 1 : 0);
  faceTrack(h, f, [
    [0, 0, 0, -10, -12, 0, 0, 0.2, 0, 1], [42, 0, 0, -10, -12, 0, 0, 0.2, 0, 1], [47, 0.1, 0.05, -18, -16, 0, 0.15, 0.25, 0, 0], [62, 0.1, 0.05, -18, -16, 0, 0.15, 0.25, 0, 0],
    [72, 0.1, -0.1, -8, -6, 0.3, 0, 0.2, 0, 0.5], [80, 0.1, -0.1, -8, -6, 0.3, 0, 0.2, 0, 0.5], [86, 0, 0, -10, -8, 0, 0.1, 0.2, 0, 0], [110, 0, 0, -10, -8, 0, 0.1, 0.2, 0, 0],
    [114, 0.5, 0, -26, -22, 0, 0.35, 0.3, 0, 0], [126, 0.5, 0, -26, -22, 0, 0.35, 0.3, 0, 0], [132, 0, 0, -14, -12, 0, 0.15, 0.25, 0, 0], [160, 0, 0, -14, -12, 0, 0.15, 0.25, 0, 0],
    [170, 0, 0, -12, -14, 0, 0, 0.3, 0, 1], [228, 0, 0, -12, -14, 0, 0, 0.3, 0, 1], [232, 0.75, -0.1, -16, 6, 0, 0.25, 0.25, 0.6, 0], [244, 0.85, -0.2, -16, 6, 0, 0.25, 0.25, 0.6, 0],
    [252, 0.8, -0.3, -18, -16, 0, 0.1, 0.35, 0, 0], [262, 0.8, -0.3, -18, -16, 0, 0.1, 0.35, 0, 0], [270, 0, 0, -10, -12, 0, 0, 0.3, 0, 0.5], [290, 0, 0, -10, -12, 0, 0, 0.3, 0, 0.5],
    [295, 0, 0.3, 12, -6, 0.38, 0, 0.2, 0, 0], [342, 0, 0.3, 12, -6, 0.38, 0, 0.2, 0, 0], [358, 0.1, 0.05, 6, -10, 0.45, 0, 0.35, 0, 0], [408, 0.1, 0.05, 6, -10, 0.45, 0, 0.35, 0, 0],
  ]);
  // follow the flying wave with the eyes (84-160, not while it is absorbed 112-128)
  if (f >= 84 && f < 162 && !(f >= 112 && f < 128)) { const k = rmp(f, 84, 4) * (1 - rmp(f, 156, 6)); h.look = [h.look[0] * (1 - k) + wx * 0.95 * k, h.look[1] * (1 - k) + wy * 0.6 * k]; }
  h.top = Math.max(h.top, (h.shut ?? 0) > 0.2 ? 0 : lid);
  // (QA C#23) the ping-pong: his head tips toward each hit (frame-held per bounce, eased)
  if (f >= 128 && f < 162) h.tilt = (h.tilt ?? 0) + 0.07 * wx * (1 - rmp(f, 156, 6));
  mouthSeq(h, f, [[0, "SING"], [46, "grin"], [64, "SING"], [112, "ooh"], [119, "grin"], [128, "SING"], [231, "wobble"], [250, "grin"], [264, "SING"], [294, "LOW"]]);
  // the mic hand (screen-left): fixed, a tiny bob with the beat
  const bob = q(3 * Math.sin((f / 16) * Math.PI * 2), 2);
  const mu = 1 - rmp(f, 44, 14), mic = poseAt(f, [[44, MIC_UP], [58, MIC_ARM]]);
  const R: Arm = { sh: SH_R, el: [mic.el[0], mic.el[1] + bob * 0.5], gp: [mic.gp[0], mic.gp[1] + bob], hand: "grip", mirror: false, held: "mic", rot: 0.15 + 0.25 * mu, ex: 0.35 };
  // the free hand (screen-right): sing -> the FLING (palm on the curtain edge, then released into a TA-DA) -> back to singing ->
  // cupped behind his ear for the echo's return -> conducting (bliss) -> the power fist on the booms -> palm on his proud chest
  let L: PK;
  if (f >= 40 && f < 62) {
    // (QA B#7) his fist RIDES the curtain's leading edge across (gripped at shoulder height, behind the frosted vinyl) until he lets
    // go at ~52-60 and the cloth flies on to the bunch on its own; the hand then opens up into the TA-DA
    const edge = uOf(cam, M, curtainEdgeAt(id, t)), follow = solve(SH_L, [Math.max(176, edge[0]), 500], 1);
    const grab = rmp(f, 40, 6), rel = rmp(f, 52, 8);
    const gp1 = mixP(P_SING.gp, follow.gp, grab), el1 = mixP(P_SING.el, follow.el, grab);
    L = { el: mixP(el1, P_TADA.el, rel), gp: mixP(gp1, P_TADA.gp, rel), hand: rel > 0.5 ? "splay" : grab > 0.5 ? "grip" : "open", ex: -0.3 * (1 - grab) };
  } else {
    const sway = 14 * Math.sin((f / 40) * Math.PI * 2);
    const cond: PK = { ...P_CONDUCT, gp: [P_CONDUCT.gp[0] + sway * 0.5, P_CONDUCT.gp[1] + sway] };
    L = poseAt(f, [[0, P_SING], [40, P_SING], [62, P_TADA], [72, P_TADA], [82, P_SING], [104, P_SING], [111, P_EAR], [124, P_EAR], [132, P_SING], [164, P_SING], [174, cond], [264, cond], [272, P_SING],
      [290, P_SING], [296, P_FIST], [342, P_FIST], [352, P_SING], [358, P_SING], [366, P_PROUD]]);
    if (f >= 296 && f < 342) { let dip = 0; for (const b of [296, 306, 317, 328]) { const d = f - b; if (d >= 0 && d < 10) dip = Math.max(dip, Math.sin((Math.PI * d) / 10)); } L = { ...L, gp: [L.gp[0], L.gp[1] + 16 * dip], el: [L.el[0], L.el[1] + 8 * dip] }; }
  }
  const Lr: Arm = { sh: SH_L, el: L.el, gp: L.gp, hand: L.hand, mirror: true, ex: L.ex };
  return { head: h, R, L: Lr, chest: B.chest };
};

// ================= BEAN: THE PEAK (the diva) =================
// (QA-B A#7) a BIG shampoo-bottle stadium mic (x1.8, a pump top) tilted toward the mouth, its pump just below + beside the mouth
// corner; the mic arm is its own card IN FRONT of the head card (the bottle sits over his cheek, never over the mouth)
const DIVA_GP: P2 = [122, 628], DIVA_EL = solve(SH_R, DIVA_GP, 1).el;
const DIVA_R: Arm = { sh: SH_R, el: DIVA_EL, gp: DIVA_GP, hand: "grip", mirror: false, held: "mic", rot: 0.52, ex: 0.4, big: 212 };
const divaPose = (id: number, t: number, lt: number) => {
  const Mm = memeAt(id, t), sw = Mm.sway;
  // (QA-B B#11) the raised fist pulled in from the right frame edge
  const L: Arm = { sh: SH_L, el: [470, 362], gp: [505 + (sw ? 3 : -3), 232 + (sw ? -4 : 2)], hand: "point", mirror: true, ex: 0.1 };
  return { R: DIVA_R, L, ds: { light: lt, sway: sw, belt: q(Mm.belt, 20), foam: q(Mm.foam, 12) } };
};

// ================= BEAN: the hallway (shot 5) =================
// (QA A#5) the hairbrush mic UP at his chin (the bristle head beside the mouth), the free hand out in an open "performer" palm
const BRUSH_ARM: Arm = { sh: SH_R, el: [128, 556], gp: [194, 474], hand: "grip", mirror: false, held: "brush", rot: 0.36, ex: 0.35 };
const P_HEART: PK = { el: [484, 548], gp: [560, 452], hand: "open", ex: -0.3 };
const P_CRACK: PK = { el: [490, 560], gp: [430, 470], hand: "splay" };
const hallPose = (id: number, t: number, lt: number) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, h = headDefaults(lt, ph), lid = blinkAt(t, 5);
  // earnest (soulful lids, worried-earnest brows, eyes up) -> the CRACK (eyes bulge, brows fly up) -> frozen deadpan at the camera
  faceTrack(h, f, [
    [408, 0.25, -0.55, -14, 4, 0.22, 0, 0, 0, 0], [416, 0.25, -0.55, -14, 4, 0.22, 0, 0, 0, 0], [418, 0, -0.25, -24, -18, 0, 0.75, 0.35, 0, 0], [426, 0, -0.25, -24, -18, 0, 0.75, 0.35, 0.5, 0],
    [431, 0, -0.1, 0, 0, 0.1, 0.2, 0.3, 0.8, 0], [438, 0.02, 0.06, 4, 4, 0.4, 0, 0.45, 1, 0], [448, 0.02, 0.06, 4, 4, 0.4, 0, 0.45, 1, 0],
  ]);
  h.top = Math.max(h.top, f >= 417 && f < 432 ? 0 : lid);
  mouthSeq(h, f, [[408, "SING"], [417, "crack"], [431, "flat"], [438, "squiggle"]]);
  const jolt = pls(f, 417, 2, 4, 6);
  const L0 = poseAt(f, [[408, P_HEART], [417, P_HEART], [425, P_CRACK]]);   // (QA-B B#15) eased over 8 frames (it snapped in 3)
  const L: Arm = { sh: SH_L, el: L0.el, gp: [L0.gp[0], L0.gp[1] - 8 * jolt], hand: L0.hand, mirror: true, ex: L0.ex };
  return { head: h, R: BRUSH_ARM, L };
};

// ================= BEAN: the studio (shot 8) =================
const studioPose = (id: number, t: number, lt: number, cam: CamInfo, M: CardM) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, h = headDefaults(lt, ph), lid = blinkAt(t, 9);
  // sneaky pop-up (eyes on the window) -> curious wiping -> delighted at the reveal -> turns to the camera: a knowing smirk
  faceTrack(h, f, [
    [698, -0.85, 0.1, 10, 2, 0.3, 0, 0, 0, 0], [710, -0.85, 0.1, 10, 2, 0.3, 0, 0, 0, 0], [714, -0.9, 0.0, -10, -8, 0, 0.1, 0, 0, 0], [732, -0.9, 0.0, -10, -8, 0, 0.1, 0, 0, 0],
    [736, -0.9, -0.1, -24, -20, 0, 0.4, 0.2, 0, 0], [744, -0.9, -0.1, -24, -20, 0, 0.4, 0.2, 0, 0], [750, 0.05, 0.05, 6, -14, 0.3, 0, 0.15, 0, 0], [800, 0.05, 0.05, 6, -14, 0.3, 0, 0.15, 0, 0],
  ]);
  h.asym = 10 * rmp(f, 748, 6);
  h.top = Math.max(h.top, f >= 734 && f < 746 ? 0 : lid);
  mouthSeq(h, f, [[690, "tight"], [712, "ooh"], [735, "grin"], [748, "smirk"]]);
  // the wiping hand (screen-left): ON story wipeHand (a fixed-side solve, the elbow DOWN: it never flips) 712-734, raised 702-711,
  // (QA-B A#2) wipeHand is STUDIO-local: it was projected as a world point (the palm sat parked at the frame's left edge); the arm 15 % longer (a cartoon stretch) so the far rim is reached with a bent elbow; the path ends on the patch's right
  // rim beside him (734) and the arm drops back to his side 734-742: it never crosses the singer popping up (732-737)
  const restR: PK = { el: [160, 590], gp: [200, 700], hand: "rest" };
  const wp = (k: number) => solve(SH_R, uOf(cam, M, at(STUDIO, ...wipeHand(k))), -1, L_UP * 1.15, (L_FORE + PALM) * 1.15);
  const s0 = wp(712), sv = wp(Math.max(712, Math.min(734, f))), sEnd = wp(734);
  let R: PK;
  if (f < 712) R = poseAt(f, [[702, restR], [711, { el: s0.el, gp: s0.gp, hand: "open" }]]);
  else if (f < 734) R = { el: sv.el, gp: sv.gp, hand: "open" };
  else R = poseAt(f, [[734, { el: sEnd.el, gp: sEnd.gp, hand: "open" }], [742, restR]]);
  const Rr: Arm = { sh: SH_R, el: R.el, gp: R.gp, hand: R.hand, mirror: false, ex: -0.3 };
  // (QA-B A#1) the free hand (screen-right): at his side -> a big THUMBS UP (the thumb straight UP) in front of his chest, below + right
  // of his chin, clear of the engineer (746-756)
  const restL: PK = { el: [440, 590], gp: [420, 700], hand: "rest" }, thumb: PK = { el: [512, 600], gp: [452, 542], hand: "thumb" };
  const L = poseAt(f, [[744, restL], [756, thumb]]);
  const Lr: Arm = { sh: SH_L, el: L.el, gp: L.gp, hand: L.hand, mirror: true, ex: L.hand === "thumb" ? 0 : -0.3, hk: L.hand === "thumb" ? 1.3 + 0.75 * rmp(f, 748, 8) : 1 };
  return { head: h, R: Rr, L: Lr };
};

// ---------------- hand / head / mouth contracts ----------------
/** the head centre of a character at (id, t) (for fx / lightfx placement): "bean" | "singer" | "engineer" | "cat" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  const f = F(t);
  if (who === "singer") return at(singerO(f), 0, (975 - 300) * SU * SINGER_SC, 0.02);
  if (who === "engineer") { const E = engAt(f); return [E[0], E[1] + (FOLK_SEAT_Y - ENG_D.hy) * SU * ENG_SC, E[2] + 0.02]; }
  if (who === "cat") return at(CAT_AT, 0, (975 - 520) * SU * CAT_SC, 0.02);
  const O = beanAt(id, t);
  if (id === 6) { const w = beanW(O, DIVA_HEAD); return [w[0], w[1], O[2] + 0.035]; }
  const w = beanW(O, UP_HEAD); return [w[0], w[1], O[2] + 0.035];
};
/** BEAN's singing mouth (world): the voice-waves + notes leave from here (bath + hall + the peak); the singer's in the studio */
export const mouthAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "singer") return at(headAt(id, t, "singer"), 0, -0.11, 0.03);
  const H = headAt(id, t);
  if (id === 6) return at(H, 0.02, -0.5 * B_A * DIVA_K * BU, 0.01);
  return at(H, 0, -0.5 * B_A * BU, 0.01);
};
/** the top of BEAN's mic / hairbrush (world): "+100" and the notes pop off it */
export const micTopAt = (id: number, t: number): V3 => {
  const O = beanAt(id, t), A = id === 6 ? DIVA_R : id === 5 ? BRUSH_ARM : { gp: MIC_ARM.gp, rot: 0.15 };
  const r = A.rot ?? 0, Ln = id === 6 ? 0.79 * (DIVA_R.big ?? 118) : 100;
  return at(beanW(O, [A.gp[0] + Math.sin(r) * Ln, A.gp[1] - Math.cos(r) * Ln]), 0, 0, id === 6 ? 0.05 : 0.02);
};
/** a hand point for fx / props: "bean" = his free hand (shot 1 46-52 the curtain edge; shot 8 the WIPING palm on story wipeHand,
 *  then the thumbs-up hand), "engineer" (ON props knobGrip while he grabs), "singer" (the duck) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  const f = F(t);
  if (who === "engineer") return studioAt(id, t).grab > 0.5 ? knobGrip(id, t) : at(ENG_AT, 0.25, 0.4, 0.3);
  if (who === "singer") return at(singerO(f), -0.12, (975 - 600) * SU * SINGER_SC, 0.05);
  if (id === 1 && f >= 46 && f < 50) return curtainEdgeAt(id, t);
  if (id === 8 && f >= 712 && f < 736) return at(STUDIO, ...wipeHand(f));
  const O = beanAt(id, t);
  if (id === 8) return at(beanW(O, [410, 470]), 0, 0, 0.04);
  if (id === 6) return at(beanW(O, [505, 232]), 0, 0, 0.004);
  return at(beanW(O, P_SING.gp), 0, 0, 0.004);
};

// ================= the stage =================
const local0 = (p: Pen, x: number, y: number, fn: () => void) => { p.g.save(); p.g.translate(x, y); fn(); p.g.restore(); };
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  /** the ARMS card: the body card's units, shifted sideways (in 10-unit steps) so every hand + held thing sits inside the canvas */
  const armsCard = (key: string, O: V3, arms: Arm[], size: [number, number, number], draw: (p: Pen) => void, dz = 0.003) => {
    const xs: number[] = [];
    for (const A of arms) xs.push(A.sh[0], A.el[0] - 40, A.el[0] + 40, A.gp[0] - 95, A.gp[0] + 95);
    const shf = Math.round(((Math.min(...xs) + Math.max(...xs)) / 2 - 300) / 10) * 10;
    push(`${key}|${shf}`, (p) => { p.g.save(); p.g.translate(-shf, 0); draw(p); p.g.restore(); }, [O[0] + shf * BU, O[1], O[2] + dz], BEAN_SC, { yaw: 0, size });
  };
  // ---------------- BEAN ----------------
  if (id !== 7) {
    const O = beanAt(id, t), M: CardM = { O, S: BEAN_SC }, size = tierOf(id, t, cam, at(O, 0, 1.0, 0), 2.0);
    if (id <= 4) {
      const s = bathPose(id, t, lt, cam, M), sil = bathAt(id, t).sil, sk = q(sil, 8), chest = q(s.chest, 20);
      // shot 1: a dark SILHOUETTE behind the closed curtain (fades to his colours 38-46, still covered)
      const dark = (fn: (p: Pen) => void) => (p: Pen) => { fn(p); if (sk > 0.01) { const g = p.g; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = `rgba(36,24,52,${0.9 * sk})`; g.fillRect(-4000, -4000, 8000, 8000); g.restore(); } };
      const fph = Math.floor(f / 6) % 2;
      push(`beanB|sh|${sk}|${chest}|${fph}`, dark((p) => sBody(p, lt, chest, fph * 0.5)), O, BEAN_SC, { yaw: 0, size });
      armsCard(`beanA|sh|${sk}|${fkey([s.R, s.L])}`, O, [s.R, s.L], size, dark((p) => { bareArm(p, s.R); bareArm(p, s.L); }));
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${sk}|${fkey(s.head)}`, view(BU, O, HEAD_S, HO, dark((p) => hHead(p, s.head, UP_HEAD))), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.2) });
    } else if (id === 6) {
      // THE PEAK: the diva (the meme is fully on from 448 and never fades: the curtain wipe covers it)
      const d = divaPose(id, t, lt), fph = Math.floor(f / 6) % 2;
      push(`beanB|diva|${fph}`, (p) => sBody(p, lt, 0.7, fph * 0.5), O, BEAN_SC, { yaw: 0, size });
      armsCard(`beanA|diva|${fkey([d.L])}`, O, [d.L], size, (p) => bareArm(p, d.L));
      armsCard(`beanA|divaM|${fkey([d.R])}`, O, [d.R], size, (p) => bareArm(p, d.R), 0.042);
      const DW = beanW(O, DIVA_HEAD), DO: V3 = [DW[0], DW[1] - (975 - DIVA_CY) * SU * DIVA_S, O[2] + 0.035];
      push(`beanDiva|${fkey(d.ds)}`, view(BU, O, DIVA_S, DO, (p) => hDiva(p, d.ds)), DO, DIVA_S, { yaw: 0, size: tierOf(id, t, cam, DW, 1.5) });
    } else if (id === 5) {
      const s = hallPose(id, t, lt);
      push(`beanB|hall`, (p) => hStand(p, lt, 0, 0), O, BEAN_SC, { yaw: 0, size });
      // (QA A#5) the BRUSH arm is its own card IN FRONT of the head card (+4.2 cm): the bristle head sits at his mouth, not hidden
      // behind his jaw
      armsCard(`beanA|hall|${fkey([s.L])}`, O, [s.L], size, (p) => teeArm(p, s.L));
      armsCard(`beanA|hallB|${fkey([s.R])}`, O, [s.R], size, (p) => teeArm(p, s.R), 0.042);
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.head)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.head, UP_HEAD)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    } else if (id === 8 && studioAt(id, t).rise > 0.001) {
      const s = studioPose(id, t, lt, cam, M);
      push(`beanB|studio`, (p) => hStand(p, lt, 0, 0), O, BEAN_SC, { yaw: 0, size });
      armsCard(`beanA|st|${fkey([s.R, s.L])}`, O, [s.R, s.L], size, (p) => { teeArm(p, s.R); teeArm(p, s.L); });
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.head)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.head, UP_HEAD)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    }
  }
  // ---------------- THE CAT (shot 5) ----------------
  if (place === "hall") {
    const H = hallAt(id, t), cs = { light: lt, k: q(H.cat, 20), lid: q(0.55 + 0.45 * pls(f % 70, 30, 5, 4, 5), 10), ph: H.cat > 0.5 ? Math.floor(f / 2) % 2 : 0 };
    push(`cat|${fkey(cs)}`, (p) => drawCat(p, cs), CAT_AT, CAT_SC, { yaw: 0, cap: 1280 });
  }
  // ---------------- THE STUDIO: the singer + the engineer ----------------
  if (place === "studio") {
    const St = studioAt(id, t), ph = Math.floor(f / 2) % 2;
    // THE SINGER: belting with eyes shut, a rubber duck at chest height, the other fist pumping on frame pairs (a small move)
    {
      const SO = singerO(f), sq = St.reveal > 0.5 ? (Math.floor(f / 6) % 2) * 0.6 : 0, sway = q(0.05 * Math.sin((f / 30) * Math.PI * 2), 40), pump = Math.floor(f / 8) % 2, sp = Math.floor(f / 6) % 3;
      const fs: FolkS = {
        d: SINGER_D, seated: false, prop: "", arms: "lap", face: { e: "laugh", shake: 0 }, yawn: 0, ph, lid: 0, light: lt, shift: 0, tilt: sway, suck: 0, perk: 0,
        armsFn: (p, K) => {
          local0(p, K.H[0], K.H[1], () => singerCurls(p, K.a, SINGER_D.hairCol));
          sequins(p, K.tc, sp);
          const duckP: P2 = [K.SR[0] + 40, K.tc[1] - 30], up: P2 = [K.SL[0] + 90, K.H[1] + 40 + (pump ? -10 : 0)];
          K.arm(K.SR, [K.SR[0] - 40, K.tc[1] + 30], [duckP[0] + 30, duckP[1] + 30], "grip", false, 0.8);
          duckInHand(p, [duckP[0] + 6, duckP[1] + 10], 150, sq);   // (QA-B B#19) >= 5 % of the frame
          K.arm(K.SL, [K.SL[0] + 70, K.SL[1] + 40], up, "fist", true, 0.2);
        },
        frontFn: (p, K) => singerCap(p, K.a, lt),
      };
      push(`singer|${fkey({ ...fs, d: 0, sq, pump, sp })}`, (p) => drawFolk(p, fs), SO, SINGER_SC, { yaw: 0, cap: 1280 });
    }
    // THE ENGINEER: nodding to the groove; "here we go" while he cranks; a delighted laugh + nod at the reveal
    {
      const nod = q(0.045 * Math.sin((f / 20) * Math.PI * 2), 40), e: Expr = St.eng > 0.5 ? "laugh" : St.grab > 0.3 ? "sly" : "hum";
      const fs: FolkS = {
        d: ENG_D, seated: true, prop: "", arms: "lap", face: { e, look: St.grab > 0.3 ? [-0.8, 0.5] : [0, 0] }, yawn: 0, ph, lid: e === "hum" ? 0 : blinkAt(t, 13), light: lt,
        shift: St.grab > 0.3 ? -0.3 : 0, tilt: nod + (St.eng > 0.5 ? 0.04 : 0), suck: 0, perk: 0,
        frontFn: (p, K) => { beard(p, K.a, ENG_BEARD); beanie(p, K.a, ENG_BEANIE, lt); },
      };
      push(`eng|${fkey({ ...fs, d: 0 })}`, (p) => drawFolk(p, fs), folkO(engAt(f), ENG_SC), ENG_SC, { yaw: 0, cap: 1280 });
      // his knob arm (its own card, just in front of the knob): it slides in from off-frame along its own axis, the palm ON knobGrip
      if (St.grab > 0.01) {
        // (QA-B A#5) the arm reaches in from below (through the LED arc's free bottom gap, left of the MAX showerhead icon), the
        // fingertips on the cap's bottom rim; the card floats 6 cm OUT along the knob face's normal (the tilted knob pierced the upright card)
        const kg = knobGrip(id, t), dirW: V3 = [0.45, -0.75, 0.5], S = ENG_SC, slide = (1 - St.grab) * 0.55, NR: V3 = [0, Math.cos(KNOB_TILT), Math.sin(KNOB_TILT)];
        const n = Math.hypot(...dirW), d: V3 = [dirW[0] / n, dirW[1] / n, dirW[2] / n];
        // the fingertips' world point, then the card is slid 0.3 m TOWARD THE LENS along that ray (+ scaled down to match): an upright
        // card cannot lie on the tilted module face, so it sat half buried in it; this way it floats clear in front of the whole module
        const tip: V3 = [kg[0] + d[0] * slide + NR[0] * 0.01, kg[1] + d[1] * slide + NR[1] * 0.01, kg[2] + d[2] * slide + NR[2] * 0.01];
        const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], D0 = Math.hypot(tip[0] - C[0], tip[1] - C[1], tip[2] - C[2]), kk = Math.max(0.45, D0 - 0.3) / D0, S2 = S * kk;
        const palm: V3 = [C[0] + (tip[0] - C[0]) * kk, C[1] + (tip[1] - C[1]) * kk, C[2] + (tip[2] - C[2]) * kk];
        const PU: P2 = [150, 820], O: V3 = [palm[0] - (PU[0] - 300) * SU * S2, palm[1] - (975 - PU[1]) * SU * S2, palm[2]];
        const du: P2 = [0.36, 0.93], dn = Math.hypot(du[0], du[1]), turn = q((St.knob - 0.18) / 0.88, 20);
        push(`engArm|${turn}`, (p) => engArm(p, PU, [du[0] / dn, du[1] / dn], ENG_D.cardigan!, ENG_D.skin, turn), O, S2, { cap: 1280 });
      }
    }
  }
  return out;
};
