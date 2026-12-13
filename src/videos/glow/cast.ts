// OWNER: agent c (cast + fx). Every CHARACTER card for "Face Glow" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, glowAt, mirrorAt, superCamAt, lightsOutAt, turnAt, fourAt, memeAt, mothAt, endAt, cellAt, foodAt, beanSoles,
// scientistSoles, workerSoles, mirrorReflect) + body.ts contracts (blindAt.ring, switchAt.C, leverAt.grip, gaugeAt, camRigAt).
// Expressions land 0-3 frames before their word.
// LEAD PLACEHOLDER: the six / smell FINAL machinery (window cards, the 3D-solved arms, rlBean STANDING (the smell BEAN), safeTurn) drawing
// BEAN in ROUGH poses + LABELLED figures for THE SCIENTIST, THE WORKERS and THE MOTHS (cast_gl_chars.ts). READ the smell FINAL cast
// (src/videos/smell/cast.ts: the STANDING bean, standLegs, the presenting palm, the FOLLOW sign + the loop), the six FINAL cast
// (src/videos/six/cast.ts: safeTurn, the arm paths through the SIDES, the grips ON contract points, the meme head) + cast_tn_hand.ts +
// cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix (cast_gl*.ts / fx_gl*.ts).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; six QA A1 / A2 / B6 / B7 / B13) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character (BEAN, the scientist,
//   the workers; the moth has no hands). **NO hand pose may ever read as an obscene gesture, in ANY frame (flips + blends included): never a
//   lone upright MIDDLE finger.** There is NO pointing in this short. Every hand is OPEN (the surprised palms, the wonder palms, the shrug,
//   the "ta-da", the scientist's wave), a GRIP (the magnifier handle, the FOLLOW pole, the blind's pull ring: blindAt.ring, the wall switch:
//   switchAt.C, the shutter bulb, the lever: leverAt.grip, a food item in BOTH hands: story foodAt) or a FIST. Blend open <-> grip PER JOINT
//   (all four fingers together; never a frame where one finger stays out); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame
//   limb flips: blend WRIST TARGETS + re-solve (never mixArmS two far-apart solutions: six QA B13 noodle arms).** Arms NEVER tangle or cross
//   the chest: the right hand lives on his right side, the left on his left; every move runs OUT + UP the side. NOTHING at the crotch or lap
//   (the resting hands hang OUT at his sides, a little forward; no hands clasped in front of the hips); no stretched limbs (fixed lengths;
//   clamp: if a contract point is out of reach TELL THE LEAD); clamp every projected forearm to >= 0.7 x the upper arm (six QA A2). Faces
//   never cropped (land well inside the frame, including during glides and THE MEME push).
// THE CAST:
//   BEAN (shots 1, 3, 4, 5; the six / smell BEAN: SAME drawing, striped tee with SHORT SLEEVES, messy hair, red nose; navy joggers + grey
//     socks; STANDING at BEAN_L facing +z, never walks). HIS GLOW (glowAt): the cheeks tinted warm-rosy by glowAt.cheeks (0.3 = rosy, 1+ =
//     lit BULBS: round bright warm-white discs with a hot core on both cheeks (bloom), drawn ON the head card); the soft round AURA is fx's.
//     HOOK (1, 0-86; FRAME 0 = THE SCROLL-STOPPER = THE LOOP's landing): BIG + WHOLE below the hook text (hair top below HOOK_CLEAR_Y in
//       C1hook): THE SURPRISED face (hookAt.surprise: brows up, eyes wide, a small "o" mouth, eyes on the lens), BOTH OPEN palms raised
//       beside his face at shoulder height, OUT at his sides ("wait... me?": never in front of his face, never crossing); breathing idle
//       (hookAt.pump: cyc). "glowing" 18: a tiny shoulder-pop. "right now" 29-50 (wonder): he lowers his palms to chest height (out at his
//       sides, palms up) and looks DOWN at them, amazed. "Not a joke" 52 (deadpan): hands down to his sides, a FLAT face straight at the
//       lens, one slow blink (63). The push to his cheek (68-86): face whole.
//     THE MIRROR (3, 207-300; mirrorAt): he leans toward the cheval mirror (screen-left), the big MAGNIFYING GLASS in his RIGHT fist (a
//       short dark-wood handle in his grip, a brass ring + a glass lens), held up at his RIGHT eye from the side: the eye behind the lens is
//       drawn HUGE (2.2x, magnified), the other eye squeezed in a hard squint (mirrorAt.squint), tongue tip out in concentration; "too weak"
//       255+ (deflate): the magnifier droops OUT at his side, a disappointed pout, shoulders sag. HIS REFLECTION: a MIRRORED copy of his card
//       (Place.mirror) at story mirrorReflect(beanSoles) behind the glass (body draws the glass over it), clipped to the glass oval.
//     THE SUPER CAMERA (3, 300-420; superCamAt): the startled double-take at the revealed scientist (mirrorAt.startle 308: eyes pop, a hop of
//       the shoulders); then curious; in the dark (lightsOutAt.dark) his eyes wide white dots + his faint glow (the card darkens with the
//       look; his cheeks keep their faint warm tint); "camera" 374: frozen by the flash; peek at the screen (peek 378-386); "cheese" 384+: a
//       stiff toothy grin at the camera, hands at his sides.
//     THE TURN + 4 PM (4, 420-578; turnAt / fourAt): in the dark, then the flood: the squint (468-480), awe (482-516: open mouth, palms up
//       OUT at his sides); "four" 533 + proud (536-578): he holds both OPEN palms up at chest height OUT at his sides and admires his
//       brightening glow (glowAt.bright).
//     THE MEME (4, 577-634, C4meme: "THE PROUD NIGHTLIGHT", story header + memeAt): head still (the FRONT head), chin up a touch, cheeks
//       PUFFED (memeAt.puff) and lit like two round BULBS (glowAt.cheeks spring on 585), eyes CLOSED in bliss with a smug pursed little
//       smile; THE MOTH (cast_gl_chars) lands on his LEFT cheek bulb (screen-right) at 618; ONE EYE (his LEFT, the moth side) pops open
//       (memeAt.eyeOpen 612-620): a flat heavy lid, a tiny pupil, a dead one-eyed stare at the lens; the other eye stays shut, the smile
//       freezes. BIG + BOLD + READABLE at phone size (head ~40 % of the frame height). New for the channel.
//     FOLLOW (5, 634-723): the FOLLOW sign (cast_rl_bean followSignRl; the whole board in frame, >= 6 % of the frame height) on its POLE in
//       his LEFT fist (screen-right, high beside his head, never across his face) rising 636-646 (endAt.sign), a proud glowing grin, a wink on
//       "facts" 673; THE LOOP: the sign POOFs (poof: the WHOLE sign scales uniformly to 0 inside fx puffs: six QA C17), he settles back into
//       THE HOOK pose (host 694-716: both palms up beside his face, surprised) = frame 0 EXACTLY at 723 (pump, surprise).
//   THE SCIENTIST (3), THE WORKERS (2), THE MOTHS (4): cast_gl_chars.ts (see its header).
// CARDS: window cards facing the camera's VIEW direction. Keys start "bean" for BEAN (world.ts never near-culls them) and encode ALL state.
// BUILT (agent c): keyed FACE TRACKS (every value eases between keys, mouths cross-fade, the eyes aim at a SUBJECT) + arms re-solved from
// WRIST TARGETS on paths OUT at his sides (cast_tn_kit arm3 / armOnto / mixArmS, safeTurn) + the ONE finger-level hand. THE GLOW lives ON
// the head card (overHead: a warm wash + the rosy cheeks -> the lit cheek BULBS); THE MAGNIFIER is a GRIP in his RIGHT fist (the handle
// along the hand axis, the brass lens beyond the fist, the HUGE magnified eye drawn inside the lens); his REFLECTION is a mirrored copy of
// his card standing just behind the cheval glass, clipped to the glass oval.
import { Pen, INK, blobPts, headBlob } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import {
  V3, FPS, hookAt, glowAt, mirrorAt, superCamAt, lightsOutAt, turnAt, fourAt, memeAt, endAt, beanSoles, keys, GL_PAL, SCI_L, SCREEN_C, RIG_LENS,
  CLOCK_C, MIRROR_C,
} from "./story";
import { camB, Card, unitW, ndc, visH, worldU } from "./fx_cam";
import { P2, lerp, cl01, rgba, glow, local, thru, WHITE, alpha } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth, EYE_X, EYE_Y, IRIS_N } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, PALM_C, palmOf, mixHand, handPt, ArmS } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { glChars, glCharHead } from "./cast_gl_chars";
import { mirrorGlassAt } from "./body";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (standing at BEAN_L, every bedroom shot) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "scientist" | "workerA" | "workerB" | "moth";

const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
type T3 = [number, number, number];

const standLegs = (pelvis: P2, spread = 0.11, dx = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + (sd * spread + dx) * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
// ======================================================================================================================
// THE ARMS (every pose OUT at his own side; blends re-solve the wrist targets)
// ======================================================================================================================
/** the resting arm: hanging OUT at his side, a little forward (never at the lap) */
const restArm = (J: Proj, S: P2, sd: -1 | 1, swing = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.085 * UM, S[1] + 0.46 * UM, (0.04 + swing) * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 });
/** (QA fix B9) the rest arm with the hand hanging OUT at his side, well outside the hip line (the meme push) */
const outRestArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.2 * UM, S[1] + 0.4 * UM, 0.04 * UM], [sd, 0.3, -0.25], handP("rest", sd, false), { ex: -sd * 0.2 });
/** the SURPRISED palm (side sd): open, palm to the lens, raised beside his face at shoulder height, OUT at his side */
const palmUpArm = (J: Proj, S: P2, sd: -1 | 1, pump = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.24 * UM, S[1] - (0.02 + 0.012 * pump) * UM, 0.14 * UM], [sd, 0.6, -0.3], { ...handP("open", sd, true), pt: 0.5 }, { ha: sd * 0.25 });
/** the WONDER palm (side sd): open, palm UP at chest height, out at his side (he looks down at it); lift raises it a touch (4 pm pride) */
const wonderArm = (J: Proj, S: P2, sd: -1 | 1, lift = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.17 * UM, S[1] + (0.17 - 0.05 * lift) * UM, 0.24 * UM], [sd, 0.5, -0.3], { ...handP("open", sd, true), pt: 0.6 }, { ha: sd * 1.4 });
/** the startle: both open palms flick up a little at chest height, out at his sides, palms to the lens */
const flinchArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.2 * UM, S[1] + 0.16 * UM, 0.16 * UM], [sd, 0.55, -0.3], { ...handP("open", sd, true), pt: 0.5 }, { ha: sd * 0.6 });
/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI. */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
/** a CONTACT point travelling A -> B on a smooth curve bowing OUT at his side (shoulder S, side sd): never across his body */
const viaSide = (S: P2, sd: -1 | 1, A: T3, B: T3, u: number, out = 0.3): T3 => {
  const v = sm(u);
  if (v <= 0) return A;
  if (v >= 1) return B;
  const w: T3 = [S[0] + sd * out * UM, lerp(A[1], B[1], 0.5) + 0.06 * UM, 0.1 * UM];
  const ctl: T3 = [2 * w[0] - 0.5 * (A[0] + B[0]), 2 * w[1] - 0.5 * (A[1] + B[1]), 2 * w[2] - 0.5 * (A[2] + B[2])];
  if (sd * (ctl[0] - 0.5 * (A[0] + B[0])) < 0) ctl[0] = 0.5 * (A[0] + B[0]);
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as T3;
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);

// ======================================================================================================================
// THE MAGNIFIER (his RIGHT fist; the handle along the hand axis; the lens beyond the fist)
// ======================================================================================================================
const MAG_HL = 0.105 * UM, MAG_RL = 0.088 * UM;
/** the lens centre in hand-local units (wrist 0,0; fingers toward -y) */
const MAG_Q: P2 = [0, -PALM_C - MAG_HL - MAG_RL];
type MagS = { eye: number; blink: number; look: P2 };
const magUnder = (p: Pen) => {
  // the dark-wood handle (through the fist) + a brass ferrule under the lens ring
  const y0 = -PALM_C + 0.035 * UM, y1 = -PALM_C - MAG_HL - 2;
  p.g.lineCap = "round";
  p.stroke([[0, y0], [0, y1]], 0.028 * UM + 9, INK); p.stroke([[0, y0], [0, y1]], 0.028 * UM, "#7a4a2a");
  p.stroke([[-0.004 * UM, y0], [-0.004 * UM, y1]], 0.007 * UM, rgba(WHITE, 0.25));
  p.poly([[-0.02 * UM, y1 + 0.01 * UM], [0.02 * UM, y1 + 0.01 * UM], [0.017 * UM, y1 - 0.012 * UM], [-0.017 * UM, y1 - 0.012 * UM]], GL_PAL.brass, 4);
};
const magOver = (m: MagS) => (p: Pen, A?: ArmS) => {
  const c = MAG_Q, R = MAG_RL, ha = A ? (A.ha ?? 0) : 0;
  // the glass: a pale cool tint (+ THE HUGE EYE when the lens sits on his eye)
  const disc: P2[] = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; disc.push([c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R]); }
  p.poly(disc, rgba("#e4f4ff", 0.42), 0);
  if (m.eye > 0.01) p.clip(disc, () => alpha(p, m.eye, () => local(p, c[0], c[1], -ha, () => {
    // THE MAGNIFIED EYE (2.2x): skin round it, a big white, a huge brown iris aimed at the mirror, a slow comic blink
    p.ell(0, 0, R * 1.05, R * 1.05, GL_PAL.skin, 0);
    glow(p, R * 0.2, R * 0.75, R * 0.9, "#ff8a8a", 0.25);
    const ry = R * 0.72 * (1 - 0.92 * m.blink), lx = m.look[0] * R * 0.22, ly = m.look[1] * R * 0.16;
    if (ry > R * 0.08) {
      const wh: P2[] = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; wh.push([Math.cos(a) * R * 0.8, Math.sin(a) * ry]); }
      p.poly(wh, "#fffaf2", 0);
      p.clip(wh, () => {
        p.ell(lx, ly, R * 0.46, R * 0.46, "#b8742a", 0); p.ell(lx, ly, R * 0.46, R * 0.46, null, 4);
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.stroke([[lx + Math.cos(a) * R * 0.26, ly + Math.sin(a) * R * 0.26], [lx + Math.cos(a) * R * 0.4, ly + Math.sin(a) * R * 0.4]], 2.4, rgba("#f0c060", 0.6)); }
        p.ell(lx, ly, R * 0.22, R * 0.22, "#140c12", 0);
        p.dot(lx - R * 0.15, ly - R * 0.17, R * 0.1, WHITE); p.dot(lx + R * 0.13, ly + R * 0.1, R * 0.045, WHITE);
        p.stroke([[-R * 0.9, -ry * 0.98], [R * 0.9, -ry * 0.98]], 5, rgba("#e8a27e", 0.6));
      });
      p.poly(wh, null, 5.5);
      // three big lashes on the upper lid
      for (const k of [-0.5, 0, 0.5]) { const a = -Math.PI / 2 + k * 0.9, x = Math.cos(a) * R * 0.8, y = Math.sin(a) * ry; p.stroke([[x, y], [x + k * R * 0.16, y - R * 0.17]], 4.5, INK); }
    } else p.stroke(thru([-R * 0.82, 0], [0, R * 0.12], [R * 0.82, 0], 10), 6, INK);
  })));
  // the shine on the glass + the brass ring
  p.arc(c[0] - R * 0.08, c[1] - R * 0.08, R * 0.7, R * 0.7, 200, 250, 0.012 * UM, rgba(WHITE, 0.8));
  p.arc(c[0] + R * 0.05, c[1] + R * 0.05, R * 0.72, R * 0.72, 20, 45, 0.008 * UM, rgba(WHITE, 0.55));
  p.ell(c[0], c[1], R, R, null, 0.026 * UM + 9);
  p.arc(c[0], c[1], R, R, 0, 360, 0.026 * UM, GL_PAL.brass);
  p.arc(c[0], c[1], R, R, 200, 280, 0.008 * UM, rgba(WHITE, 0.6));
};

// ======================================================================================================================
// THE FACE TRACKS
// ======================================================================================================================
type Subj = "lens" | "palms" | "mirror" | "sci" | "screen" | "rig" | "clock" | "down";
type Face = {
  look: Subj; lm: number; lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; mS: number; mDx: number; mDy: number;
  blush: number; bulge: number; shut: number; shutR: number; shutL: number; tilt: number; iris: number;
};
const BASE: Face = { look: "lens", lm: 0, lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", mS: 1, mDx: 0, mDy: 0, blush: 0, bulge: 0, shut: 0, shutR: 0, shutL: 0, tilt: 0, iris: 1 };
const fc = (o: Partial<Face>): Face => ({ ...BASE, ...o });
/** THE HOOK (frame 0 == 723): wide-eyed SURPRISE at the lens, brows sky-high, a small round "o" */
const SURP = fc({ brow: [-17, -17], bulge: 0.38, mouth: "ooh", mS: 1.2, blush: 0.15 });
const WONDER = fc({ look: "palms", lm: 0.95, brow: [-13, -9], bulge: 0.15, mouth: "ooh", mS: 1.05, blush: 0.2 });
/** "Not a joke": the DEADPAN: heavy flat lids, a flat line mouth, dead level brows, eyes on the lens */
const DEAD = fc({ top: 0.5, bot: 0.06, brow: [5, 5], mouth: "flat", mS: 0.92 });
const FOCUS = fc({ look: "mirror", lm: 0.7, brow: [6, -3], mouth: "tongue", shutL: 0.3 });
/** THE MAGNIFIER: the other eye (his LEFT, screen-right) squeezed shut hard, the tongue tip out, the brow knitted */
const MAG = fc({ look: "mirror", lm: 0.7, brow: [10, -6], asym: -6, mouth: "tongue", shutL: 1, tilt: -0.05 });
const POUT = fc({ look: "down", lm: 0.45, top: 0.3, brow: [-9, 7], mouth: "wobble", mS: 0.95, tilt: 0.03 });
const CURIOUS = fc({ look: "sci", lm: 0.85, brow: [-4, -9], asym: 8, mouth: "meh" });
const STARTLE = fc({ look: "sci", lm: 1, brow: [-22, -22], bulge: 0.65, mouth: "ooh", mS: 1.3 });
const SMILE_SCI = fc({ look: "sci", lm: 0.9, brow: [-8, -10], mouth: "smile", mS: 1.05, blush: 0.15 });
const DARK = fc({ look: "sci", lm: 0.6, brow: [-14, -12], bulge: 0.35, mouth: "tight" });
const DARK2 = fc({ look: "lens", lm: 0, brow: [-16, -16], bulge: 0.45, mouth: "ooh", mS: 0.9 });
const FROZEN = fc({ look: "rig", lm: 0.4, brow: [-24, -24], bulge: 0.8, mouth: "gasp", mS: 1.0 });
const PEEK = fc({ look: "screen", lm: 1, top: 0.22, brow: [-6, -10], mouth: "tight" });
const CHEESE = fc({ look: "rig", lm: 0.6, top: 0.08, brow: [-12, -12], mouth: "forced", mS: 1.32, blush: 0.2 });
const DARK4 = fc({ look: "lens", brow: [-10, -10], bulge: 0.3, mouth: "tight" });
const CLOCKW = fc({ look: "clock", lm: 0.95, brow: [-14, -12], bulge: 0.3, mouth: "ooh", mS: 0.9 });
const DING = fc({ look: "clock", lm: 0.95, brow: [-22, -22], bulge: 0.6, mouth: "ooh", mS: 1.35 });
const SQ = fc({ top: 0.78, bot: 0.45, brow: [9, 2], mouth: "gritted", mS: 0.95, tilt: 0.05 });
const AWE = fc({ look: "lens", lm: 0, ly: -0.2, brow: [-18, -18], bulge: 0.3, mouth: "ooh", mS: 1.35, blush: 0.2 });
const CLOCK2 = fc({ look: "clock", lm: 0.9, brow: [-10, -12], mouth: "smile", mS: 1.1, blush: 0.25 });
const PROUDP = fc({ look: "palms", lm: 0.8, top: 0.12, brow: [-12, -14], mouth: "content", mS: 1.2, blush: 0.4 });
const PROUD = fc({ top: 0.14, brow: [-12, -14], asym: 6, mouth: "content", mS: 1.25, blush: 0.4, tilt: -0.03 });
/** THE MEME "THE PROUD NIGHTLIGHT": eyes CLOSED in bliss, chin up, a smug pursed little smile */
const MEME = fc({ shut: 1, brow: [-9, -12], mouth: "content", mS: 0.72, mDy: -3, blush: 0.3, tilt: -0.025 });
/** ...ONE EYE (his LEFT = screen-right) pops open: a flat heavy lid, a tiny pupil, a dead one-eyed stare at the lens */
const MEME1 = fc({ shutR: 1, top: 0.46, bot: 0.04, brow: [-9, 5], asym: -2, mouth: "content", mS: 0.68, mDy: -3, blush: 0.3, tilt: -0.025, iris: 0.62 });
const GRIN = fc({ top: 0.08, brow: [-12, -14], asym: 6, mouth: "grin", mS: 1.32, blush: 0.38, tilt: -0.03 });
/** [arrival frame, face, transition frames (default 6)] */
type FK = [number, Face, number?];
const TRACKS: Record<number, FK[]> = {
  1: [[0, SURP], [26, SURP], [34, WONDER, 7], [53, DEAD, 4]],
  3: [[207, FOCUS], [214, MAG, 5], [256, POUT, 8], [300, POUT], [305, CURIOUS, 4], [308, STARTLE, 2], [320, SMILE_SCI, 8], [341, DARK, 5], [349, DARK2, 3],
    [366, DARK, 6], [375, FROZEN, 1], [381, PEEK, 3], [387, CHEESE, 3]],
  4: [[420, DARK4], [446, CLOCKW, 6], [467, DING, 2], [471, SQ, 3], [486, AWE, 6], [516, CLOCK2, 8], [537, PROUDP, 5], [558, PROUD, 6], [582, MEME, 5],
    [612, MEME], [620, MEME1, 8]],
  5: [[634, GRIN], [694, GRIN], [716, SURP, 18]],
};
const faceAt = (id: number, f: number): { a: Face; b: Face; u: number } => {
  const K = TRACKS[id];
  if (!K) return { a: BASE, b: BASE, u: 0 };
  let a = K[0][1];
  for (let i = 1; i < K.length; i++) {
    const [fk, b, d0] = K[i], d = d0 ?? 6, f0 = Math.max(K[i - 1][0], fk - d);
    if (f < f0) return { a, b: a, u: 0 };
    if (f < fk) return { a, b, u: sm((f - f0) / Math.max(1, fk - f0)) };
    a = b;
  }
  return { a, b: a, u: 0 };
};
const applyFace = (h: NbHeadS, s: RlBeanS, fa: { a: Face; b: Face; u: number }, aim: (q: Subj) => P2) => {
  const { a, b, u } = fa, L = (k: keyof Face) => lerp(a[k] as number, b[k] as number, u);
  const va = aim(a.look), vb = aim(b.look);
  const la: P2 = [va[0] * a.lm + a.lx, va[1] * a.lm + a.ly], lb: P2 = [vb[0] * b.lm + b.lx, vb[1] * b.lm + b.ly];
  h.look = [lerp(la[0], lb[0], u), lerp(la[1], lb[1], u)];
  h.top = L("top"); h.bot = L("bot"); h.brow = [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)]; h.browAsym = L("asym");
  h.mouthS = L("mS"); h.mouthDx = L("mDx"); h.mouthDy = L("mDy"); h.blush = L("blush"); h.bulge = L("bulge"); h.R = IRIS_N * L("iris");
  const sh = L("shut");
  h.shut = 0; h.shutE = [Math.max(sh, L("shutR")), Math.max(sh, L("shutL"))];
  // QA fix B12: a different mouth SWAPS in a narrow band of the face blend (~1-3 frames), never a long double-exposed crossfade
  const mk = cl01((u - 0.45) / 0.12);
  if (a.mouth === b.mouth || mk < 0.01) { h.mouth = a.mouth; h.mouthB = undefined; }
  else if (mk > 0.99) { h.mouth = b.mouth; h.mouthB = undefined; }
  else { h.mouth = a.mouth; h.mouthB = b.mouth; h.mouthK = mk; }
  s.headTilt = L("tilt");
};

// ======================================================================================================================
// THE GLOW ON THE HEAD CARD (overHead: drawn right after the head)
// ======================================================================================================================
type GlowS = { face: number; cheeks: number; pulse: number; puff: number; dark: number };
/** the cheek centre (head-local) at puff pf: the puffed cheek balls sit a touch lower + further out */
const cheekHL = (sd: number, pf: number): P2 => [sd * (0.6 + 0.03 * pf) * B_A, (0.38 + 0.08 * pf) * B_A];
/** 0..1 how far the cheeks are lit BULBS (glowAt.cheeks: ~0.3 rosy .. 1.4 bulbs) */
export const bulbK = (c: number) => sm(cl01((c - 0.62) / 0.55));
const glowOnHead = (p: Pen, G: GlowS) => {
  const a = B_A, hp = blobPts(0, 0, headBlob(23, a, 0));
  // the warm inner light: the face itself glows (stronger in the dark, where it is the only warm thing on him)
  const wash = Math.min(0.42, (0.12 + 0.22 * G.dark) * G.face * (1 + 0.1 * G.pulse));
  p.clip(hp, () => {
    glow(p, 0, 0.18 * a, 1.05 * a, GL_PAL.glowHi, wash);
    for (const sd of [-1, 1]) { const c = cheekHL(sd, G.puff); glow(p, c[0], c[1], 0.36 * a, "#ffb08a", Math.min(0.75, 0.25 + 0.6 * Math.min(G.cheeks, 0.7)) * (1 + 0.06 * G.pulse)); }
  });
  // THE BULBS: two round warm-white lamps on the cheeks with a hot core + a bloom (spring on "cheeks" 585)
  const k = bulbK(G.cheeks);
  if (k < 0.01) return;
  for (const sd of [-1, 1]) {
    // QA fix B10: a HOT yellow-white core in an orange rim + a warm bloom (they read as lit bulbs, not pale discs); the spring shows (clamp 1.5)
    const c = cheekHL(sd, G.puff), rb = 0.2 * a * (0.55 + 0.45 * k) * (1 + 0.05 * G.pulse) * Math.min(1.5, 0.75 + 0.25 * G.cheeks);
    glow(p, c[0], c[1], rb * 2.9, "#ffa040", 0.7 * k);
    glow(p, c[0], c[1], rb * 1.8, "#ffd060", 0.9 * k);
    alpha(p, k, () => {
      p.ell(c[0], c[1], rb * 1.1, rb * 1.04, "#ff8a1e", 4);
      p.ell(c[0], c[1], rb * 0.9, rb * 0.85, "#ffe048", 0);
      glow(p, c[0], c[1], rb * 0.8, "#ffffff", 1);
      // a tiny warm filament loop (it reads as a little lamp at phone size)
      p.stroke(thru([c[0] - rb * 0.38, c[1] + rb * 0.12], [c[0], c[1] - rb * 0.42], [c[0] + rb * 0.38, c[1] + rb * 0.12], 10), 3.2, rgba("#ff9a2a", 0.85));
      p.dot(c[0] - rb * 0.38, c[1] - rb * 0.38, rb * 0.16, rgba(WHITE, 0.95));
    });
  }
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; key: unknown[]; lens?: P2 };
const finish = (K: Card, J: Proj, st: RlBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2; lens?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.44 * UM], [hc[0] - 0.36 * UM, hc[1]], [hc[0] + 0.36 * UM, hc[1] + 0.2 * UM], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.18 * UM, A.W[1]], [A.W[0] - 0.18 * UM, A.W[1]], [A.W[0], A.W[1] - 0.2 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, key, ...o };
};
/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze off-axis) */
const faceCard = (O: V3, id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
const SIGN_K = 0.6, SIGN_GX = 0.27, SIGN_GY = 1.12, SIGN_DX = 0.02, SIGN_DY = 0.47;

const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t), O = beanAt(id, t), G = glowAt(id, t), Lo = lightsOutAt(id, t);
  const K = faceCard(O, id, fi), J = projector(K, C);
  // ---- the body: breathing, the hops, the lean toward the mirror ----
  const Hk = hookAt(id, t), E = endAt(id, t), M = mirrorAt(id, t), Me = memeAt(id, t);
  const pump = id === 1 ? Hk.pump : id === 5 ? E.pump : 0;
  let hop = 0, lean = 0, headDy = 0.006 * UM * pump;
  if (id === 1) { hop = 0.012 * bump(f, 15, 9); headDy -= 0.018 * UM * bump(f, 15, 9) - 0.008 * UM * bump(f, 50, 8); }
  if (id === 3) {
    lean = -0.07 * M.lean * (1 - 0.6 * M.deflate);
    hop = 0.03 * bump(f, 306, 9) + 0.012 * bump(f, 373, 6);
    headDy += 0.02 * UM * M.deflate * (1 - ramp(f, 300, 8)) - 0.025 * UM * bump(f, 306, 9);
  }
  if (id === 4) { hop = 0.02 * bump(f, 465, 8) + 0.01 * bump(f, 532, 10); headDy += -0.01 * UM * Me.bliss + 0.004 * UM * Math.sin(f * 0.21) * Me.meme; }
  if (id === 5) { hop = 0.012 * bump(f, 636, 10); }
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], B = bodyPts(pelvis, lean), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const s: RlBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1),
    layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso,
  };
  let signC: P2 | undefined, lens: P2 | undefined;
  const extra: P2[] = [];
  const key: unknown[] = [];
  const hc0: P2 = [B.head[0], B.head[1] + headDy];
  if (id === 1) {
    // the surprised palms (0-27) -> the wonder palms (27-35) -> hands down to his sides for the deadpan (48-56)
    const kW = ramp(f, 27, 8), kD = ramp(f, 48, 8);
    for (const sd of [-1, 1] as const) {
      const S = sd < 0 ? B.shR : B.shL;
      const A = safeTurn(mixArmS(mixArmS(palmUpArm(J, S, sd, Hk.pump), wonderArm(J, S, sd), kW), restArm(J, S, sd), kD), 1);
      if (sd < 0) s.armR = A; else s.armL = A;
    }
  } else if (id === 3) {
    const Sc = superCamAt(id, t);
    // THE MAGNIFIER (his RIGHT fist): at his side -> up on his right eye (207-216) -> droops back OUT to his side on "too weak" (262-274)
    const g = M.glass, eyeC = hpt(hc0, 0, [-EYE_X, EYE_Y]);
    const restP: P2 = [B.shR[0] - 0.1 * UM, B.shR[1] + 0.44 * UM], restZ = 0.06 * UM;
    const droop = sm(M.deflate);
    const down = armOnto(J, B.shR, restP, restZ, [0, -PALM_C], -0.35 - 0.35 * droop, handP("grip", -1, false), [-1, 0.3, -0.4]);
    const up = armOnto(J, B.shR, eyeC, 0.2 * UM, MAG_Q, 0.62, handP("grip", -1, false), [-1, 0.75, -0.45]);
    const mag: MagS = { eye: sm(cl01((g - 0.82) / 0.18)), blink: bump(f, 240, 9), look: [-0.55, 0.05] };
    let aR = mixArmS(down, up, sm(g));
    // the startle (306) jerks the magnifier hand up a little at his side
    aR = mixArmS(aR, armOnto(J, B.shR, [restP[0] - 0.05 * UM, restP[1] - 0.14 * UM], restZ + 0.06 * UM, [0, -PALM_C], -0.7, handP("grip", -1, false), [-1, 0.3, -0.4]), bump(f, 305, 12));
    s.armR = { ...aR, under: magUnder, over: magOver(mag) };
    s.layerR = "top";
    lens = handPt(s.armR, MAG_Q);
    extra.push([lens[0] - MAG_RL * 1.4, lens[1] - MAG_RL * 1.4], [lens[0] + MAG_RL * 1.4, lens[1] + MAG_RL * 1.4]);
    key.push(Math.round(mag.eye * 20), Math.round(mag.blink * 20), Math.round(g * 40));
    // the LEFT hand: at his side; the startle flicks it up, open
    s.armL = safeTurn(mixArmS(restArm(J, B.shL, 1), flinchArm(J, B.shL, 1), bump(f, 305, 14)), 1);
    void Sc;
  } else if (id === 4) {
    const Tn = turnAt(id, t), Fo = fourAt(id, t);
    // awe (482+) -> the proud palms (536-578): both OPEN palms up at chest height OUT at his sides, held through; down for THE MEME
    const kUp = ramp(f, 480, 8) * (1 - ramp(f, 571, 8)), lift = sm(Fo.proud);
    for (const sd of [-1, 1] as const) {
      const S = sd < 0 ? B.shR : B.shL;
      // QA fix B9: after the proud palms the hands drop OUT at his sides (outside the hip line), never in toward his waist / lap
      const base = f >= 540 ? outRestArm(J, S, sd) : restArm(J, S, sd);
      const A = safeTurn(mixArmS(mixArmS(base, flinchArm(J, S, sd), 0.8 * bump(f, 464, 12)), wonderArm(J, S, sd, lift), kUp), 1);
      if (sd < 0) s.armR = A; else s.armL = A;
    }
    void Tn;
  } else if (id === 5) {
    const host = sm(E.host);
    // the LEFT arm: THE FOLLOW sign high beside his head (screen-right) -> after the poof back to the hook palms (re-solved, out at his side)
    const up = sm((f - 634) / 9), R0 = restArm(J, B.shL, 1), G0: T3 = [palmOf(R0)[0], palmOf(R0)[1], 0.04 * UM];
    const Sg: T3 = [300 + SIGN_GX * UM, 975 - SIGN_GY * UM, 0.1 * UM];
    const T = viaSide(B.shL, 1, G0, Sg, up, 0.36);
    const gUp = armOnto(J, B.shL, [T[0], T[1]], T[2], [0, -PALM_C], lerp(0.25, 0.04, up), mixHand(handP("rest", 1, false), handP("grip", 1, false), up), [1, 0.5, -0.4]);
    s.armL = safeTurn(mixArmS(gUp, palmUpArm(J, B.shL, 1, E.pump), host), 1);
    s.armR = safeTurn(mixArmS(restArm(J, B.shR, -1), palmUpArm(J, B.shR, -1, E.pump), host), 1);
    // THE POOF: the whole sign shrinks uniformly to nothing (690-696) inside fx's puffs; the board rides up the pole on the rise
    const ks = 1 - sm(cl01((f - 690) / 5.5));
    if (f < 696 && E.sign > 0.001) {
      const Wp = palmOf(gUp), c: P2 = [Wp[0] + SIGN_DX * UM, Wp[1] - SIGN_DY * UM], kr = Math.min(1, E.sign);
      s.preL = { kind: "draw", draw: (p) => smallSign(p, c, Wp, kr, ks, E.sign) };
      signC = [lerp(Wp[0], c[0], kr), lerp(Wp[1], c[1], kr)];
      extra.push([c[0] + 0.32 * UM, c[1] - 0.17 * UM], [c[0] - 0.32 * UM, c[1] + 0.17 * UM]);
      key.push(Math.round(kr * 40), Math.round(ks * 40), Math.round(E.sign * 60));
    }
  }
  // ---- the face ----
  const aim = (q: Subj): P2 => {
    let T: P2 | null = null;
    if (q === "down") return [0, 1];
    if (q === "palms") { const a = palmOf(s.armR), b = palmOf(s.armL); T = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
    else if (q === "mirror") T = J.pr(J.w3(MIRROR_C));
    else if (q === "sci") T = J.pr(J.w3(at(SCI_L, 0, 1.3, 0)));
    else if (q === "screen") T = J.pr(J.w3(SCREEN_C));
    else if (q === "rig") T = J.pr(J.w3(RIG_LENS));
    else if (q === "clock") T = J.pr(J.w3(CLOCK_C));
    if (!T) return [0, 0];
    const dx = T[0] - hc0[0], dy = T[1] - hc0[1], dl = Math.hypot(dx, dy) || 1;
    return [dx / dl, dy / dl];
  };
  applyFace(h, s, faceAt(id, fi), aim);
  if (id === 1) { const bl = bump(f, 59, 11); h.top = Math.max(h.top, 0.995 * bl); h.bot = Math.max(h.bot, 0.3 * bl); }
  if (id === 4 && Me.puff > 0.001) h.cheeks = 0.95 * Me.puff + 0.08 * bump(f, 585, 6);
  if (id === 5) {
    if (E.wink > 0.02) h.wink = Math.min(1, 1.5 * Math.sin(Math.PI * cl01((f - 669) / 15)));
    h.mouthS = (h.mouthS ?? 1) + 0.12 * bump(f, 669, 15);
  }
  // THE GLOW on the head card
  const Gs: GlowS = { face: G.face, cheeks: G.cheeks, pulse: G.pulse, puff: h.cheeks, dark: Lo.dark };
  h.blush = Math.max(h.blush, 0.15 + 0.85 * Math.min(0.6, G.cheeks));
  s.overHead = { kind: "draw", draw: (p) => { const Bq = bodyPts(s.pelvis, s.lean), hc: P2 = [Bq.head[0], Bq.head[1] + (s.headDy ?? 0)]; local(p, hc[0], hc[1], s.headTilt, () => glowOnHead(p, Gs), HEAD_K); } };
  s.headDy = headDy;
  key.push(Math.round(G.face * 30), Math.round(G.cheeks * 30), Math.round(G.pulse * 6), Math.round(Lo.dark * 10));
  return finish(K, J, s, key, extra, { signC, lens });
};
/** THE FOLLOW SIGN (5): the board beside + ABOVE his head (screen-right), the pole held high in his LEFT fist */
const smallSign = (p: Pen, c: P2, grip: P2, k: number, ks: number, pop: number) => {
  const g = p.g;
  if (k < 0.02 || ks < 0.02) return;
  // k = the rise (the board travels up the pole), ks = THE POOF (the whole sign shrinks in place), pop = the overshoot on the rise
  const top: P2 = [lerp(grip[0], c[0], k), lerp(grip[1], c[1], k)], pw = Math.min(1, ks * 1.5);
  g.lineCap = "butt"; p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], (0.022 * UM + 9) * pw, INK); p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM * pw, "#c8925a"); g.lineCap = "round";
  const kk = SIGN_K * Math.min(k, ks) * Math.max(1, pop), px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(top[0], top[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 4 || id === 5;
const PLAN_CACHE = new Map<string, Plan>();
const planAt = (id: number, t: number) => {
  const k = `${id}|${t.toFixed(5)}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, camOf(id, F(t)).C, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return glCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** BEAN's CHEEK centres (world: the centre of the drawn cheek glow / bulb): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const cheekAt = (id: number, t: number, side: "R" | "L"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), side === "R" ? -0.1 : 0.1, 1.22, 0.05);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, cheekHL(side === "R" ? -1 : 1, P.s.head.cheeks)));
};
/** (fx / moth) the drawn radius (m) of the cheek bulb at (id, t) (0 when the cheeks are only rosy) */
export const bulbR = (id: number, t: number): number => {
  const G = glowAt(id, t), k = bulbK(G.cheeks);
  return k * 0.2 * 0.22 * 1.1 * (0.55 + 0.45 * k) * Math.min(1.5, 0.75 + 0.25 * G.cheeks);
};
/** (fx / the moth) a head-local point of BEAN (head units: B_A = the radius; x screen-right, y down) -> world, on his drawn card */
export const headPtAt = (id: number, t: number, v: P2): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, v));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** (fx) the magnifier's lens centre (world, shot 3), null otherwise */
export const magAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const P = planAt(id, t);
  return P.lens ? unitW(P.K, P.lens) : null;
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 5); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// HIS REFLECTION (3): a MIRRORED copy of his card standing just behind the cheval glass, clipped to the glass oval
// ======================================================================================================================
const reflection = (out: Stage, B: ReturnType<typeof camOf>, id: number, t: number, Pl: Plan, stKey: string) => {
  const Gl = mirrorGlassAt(id, t), n: V3 = [Math.sin(Gl.yaw), 0, Math.cos(Gl.yaw)], hz: V3 = [Math.cos(Gl.yaw), 0, -Math.sin(Gl.yaw)], C = B.C;
  // the camera must see the glass's FRONT
  if ((C[0] - Gl.C[0]) * n[0] + (C[2] - Gl.C[2]) * n[2] <= 0.05) return;
  const back = 0.16, O: V3 = [Gl.C[0] - n[0] * back - hz[0] * 0.04, Gl.C[1] - 1.17, Gl.C[2] - n[2] * back - hz[2] * 0.04];
  const Fw = B.F, Kr: Card = { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
  // the glass oval (inset a touch inside the frame) seen from the lens, in the reflection card's units
  const oval: P2[] = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2, x = Math.cos(a) * Gl.w * 0.47, y = Math.sin(a) * Gl.h * 0.47;
    oval.push(worldU(Kr, [Gl.C[0] + hz[0] * x, Gl.C[1] + y, Gl.C[2] + hz[2] * x], C));
  }
  const [bx0, by0, bx1, by1] = Pl.bb, ob = bbOf(oval, 4), bb: BB = [Math.max(600 - bx1, ob[0]), Math.max(by0, ob[1]), Math.min(600 - bx0, ob[2]), Math.min(by1, ob[3])];
  if (bb[2] - bb[0] < 4 || bb[3] - bb[1] < 4) return;
  windowed(out.places, B, `beanMirror|${id}|${stKey}|${fkey(oval[0])}|${fkey(oval[10])}`, Kr, bb, (p: Pen) => p.clip(oval, () => {
    const g = p.g; g.save(); g.translate(600, 0); g.scale(-1, 1); rlBean(p, Pl.s); g.restore();
    // the silvered glass: a soft cool sheen over the reflection
    p.poly(oval, rgba("#cfe0f0", 0.18), 0);
  }), { cap: 1280 });
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: s.mid ? 1 : 0, preL: s.preL ? 1 : 0, overHead: 0, x: Pl.key };
    const stKey = fkey(st);
    windowed(out.places, B, `beanB|${id}|${stKey}`, Pl.K, Pl.bb, (p: Pen) => rlBean(p, s), { shadow: true });
    if (id === 3 && f < 312) reflection(out, B, id, t, Pl, stKey);
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  glChars(out, B, id, t, C, (v) => headPtAt(id, t, v), bulbR(id, t));
  void keys;
  return out;
};
