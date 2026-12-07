// OWNER: agent c (cast + fx). Every CHARACTER card for "Own Grey" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, lidsAt, eyeAt, turnAt, memeAt, endAt, curtainAt, beanSoles / beanFace / beanEye, heroMitt) + props (shirtAt,
// lidsChipAt, standAt) + body (canAt, monitorAt). Expressions land 0-3 frames before their word.
// Technique = swallow's FINAL cast.ts: every character is drawn in its own base card's units (soles O, scale S, facing the lens) and
// emitted as a WINDOW card (fx_cam zoomCard: same plane, same look) cropped to its content inside the visible frame, so close-ups (the palm
// push, the portal, the meme) stay sharp. Touch points are 3D points projected onto the card along the camera ray (worldU). Keys start
// "bean" for BEAN (world.ts never near-culls them). Drawings: cast_eg (the arms by palm + rotation, the BACK-OF-HAND palm clamp + the
// peek, the huge grin, THE PORTAL EYE, THE HEAD LID meme, the hero light catcher, the brain bean, the scientist, the POV lids hand) on top
// of the channel's BEAN kit (cast_nb body, cast_hmb head, cast_bsb yaw turn + FOLLOW sign); cast_p3 = THE REAL 3D POINTING ARM.
// THE CAST:
//   BEAN (the bedroom 1, 3, 5-8; soles story beanSoles; the SAME drawing, colours, striped tee + red nose in every shot):
//     HOOK 0-48 (= THE LOOP's landing): BIG, centred, both palms CLAMPED over his eyes (the backs of his hands, fingers up + tilted in,
//       elbows out wide, forearms continuous to the sleeves), a HUGE squished grin below them, cheeks pushed up + blushing, shoulders
//       hunched (the lean), a giggle bob on the fizz cycle (period 16, loopF); squish 10-24 (presses harder: the grin widens).
//     TRY 86-236: THE POINT (86-112: ONE REAL 3D right arm, cocked at the cut, thrust at the lens 88-89, held, back onto the 2D hang by
//       110 = the hand-off at 112, the 2D right arm hidden while it is up); eyes squeezed shut (121); the palms up over his eyes (143-150,
//       a pat 151); THE PAUSE still; THE PEEK (176-190: his LEFT hand's index + middle part into a V, his screen-right eye opens + looks at
//       the viewer, then shuts); hands down + "told you" (207-214: smug brows, a smirk; no head nod after 212); THE PORTAL EYE (212-242:
//       both eyes WIDE + STILL, no blink; the screen-right IRIS = EYEP_D across, pupil PUPIL_FR, its centre ON story EYEP_L: the head
//       carries the projection residual).
//     THE TURN 744-870: back 3/4 at the window, both fists ON the curtains (curtainAt edges, spread off the slit so they read beside his
//       head), the YANK riding the edges out, the release (752-758), a hand SHADING his eyes from the sun (752-770), the turn to the lens
//       (758-772), the walk into the beam (774-794), palms spread in the light (838-862).
//     THE SHIRT 870-983: his RIGHT hand ON shirtAt().grip (reaches the hook 854-862, lifts 862-872, holds it up in the beam), deadpan-proud;
//       his LEFT hand points at the GREY swatch (944-964); the realise (966-983: eyes widen, the free hand to his temple).
//     THE PEAK 983-1081: THE HEAD LID meme (cast_eg memeLid): both hands on his TEMPLES, eyes HUGE, a frame-pair tremble (983-998), the
//       squash (998), KA-BOOM: the lid pops up on its back hinge (1004 overshoot, wobble), the jaw drops, the deadpan blink (1026-1032).
//     FOLLOW 1081-1168: the FOLLOW sign IN his LEFT hand popping from LOW (chest) to beside his head (1081-1093), a ONE-EYE wink (1124-
//       1134); THE LOOP: his hand takes the sign STRAIGHT DOWN to his jogger pocket and stuffs it in (1136-1146: the board shrinks into the
//       pocket: no toss, no swing), both palms rise (dip 1146) and clamp over his eyes (1155) = frame 0 at 1168.
//   THE LIDS HAND (2): BEAN's own fist (skin + striped red cuff) on the chip's stick, ON lidsChipAt().grip, the forearm out bottom-right.
//   THE HERO LIGHT CATCHER (4): waits, warms (blush + sweat), turns side-on, crouches, BACKFLIPS (464-476) and lands with a squash, the
//     innocent shrug + look-around, the squeeze, THE POP (mitt thrust up at the contract heroMitt), watches the spark zip away.
//   THE BRAIN BEAN (4, HQ): sleepy at the dark monitor, the blip, THE JUMP + "LIGHT!" yell (mouthAt), the paint roller (its head ON
//     monitorAt().rollerP), the thumbs-up.
//   THE SCIENTIST (4, HQ): walks in carrying the can (ON canAt().grip), sets it down, the wind-up + LABEL SLAP (665), points at "= OWN
//     GREY" (702-712), a satisfied nod.
import { Pen, mul as mulC } from "../bridge/toon";
import { Stage, CamInfo, lidAt, q, prepStage, Place, SU } from "../bridge/cast";
import {
  EYE, V3, FPS, SHOTS, BEAN_HEAD_Y, HERO_L, BRAINB_L, SCI_IN_L, SCI_L, ROD_H, EYEP_D, PUPIL_FR, CHIP_GREY_L, HOME, hookAt, eyeAt, turnAt, memeAt,
  endAt, inHook, inRoom, beanSoles, beanFace, beanEye, loopF, keys, smooth, curtainAt, fizzPh,
} from "./story";
import { lidsChipAt, shirtAt } from "./props";
import { canAt, monitorAt, rollerAt, CAN_S } from "./body";
import { POSES, nbBody, NbBodyS, NB_HEAD, NB_SR, NB_SL, EYE_X, EYE_Y, IRIS_N, headDefaultsNB } from "./cast_nb";
import { yawBody, yawHead, followSign } from "./cast_bsb";
import { hmHead, HmHeadS } from "./cast_hmb";
import { POINT_POSE, FIST_POSE, OPEN_POSE, RELAX_POSE, mixPoseH, frameOf, handParts, projFor, projectParts, orderParts, handKey, drawHandSet, tierAt, Part, add, sub, mul, nrm, dot, len3 } from "./cast_p3";
import { CamB, camB, fromNdc, Card, cardOf, unitW, worldU, zoomCard } from "./fx_cam";
import { P2, cl01, mixP, SH_SKIN, rgba, thru, local, lerp, HandK } from "./cast_kit";
import { SKIN_B, TEE, B_A } from "./cast_bean";
import { reachArm } from "./cast_swb";
import { ik2 } from "./cast_hmini";
import {
  ArmS, mixArmS, egArm, wristS, HANG_R, HANG_L, bigGrin, wideEye, memeLid, MemeLidS, heroRod, HeroS, brainBean, BrainS, BRAIN_H, BRAIN_M, sciBean,
  SciS, SCI_H, lidsHand,
} from "./cast_eg";
import { EG_PAL } from "./story";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
/** blinks keyed on the LOOP time (frame mod TOTAL): 1167 flows into 0 */
const blinkAt = (t: number, i: number) => q(lidAt(loopF(F(t)) / FPS, i), 2);
const sm = smooth;
const ease = (f: number, a: number, d: number) => sm((f - a) / d);
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const win = (f: number, a: number, b: number) => f >= a && f < b;
const qP = (P: P2, n = 2): P2 => [Math.round(P[0] / n) * n, Math.round(P[1] / n) * n];
const qA = (A: ArmS): ArmS => ({ ...A, el: qP(A.el, 1), palm: qP(A.palm, 1), rot: q(A.rot, 100), hk: q(A.hk, 100), gap: q(A.gap ?? 0, 20), press: q(A.press ?? 0, 20) });

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale (head centre at BEAN_HEAD_Y) */
export const BEAN_SC = 0.98;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "hero" | "brain" | "sci";
/** the hero light catcher's soles + card scale (the SAME size as the crowd: ROD_H tall); the brain bean + the scientist (HQ) */
export const HERO_AT: V3 = at(EYE, ...HERO_L);
export const ROD_SC = ROD_H / 2.0;
export const BRAINB_AT: V3 = at(EYE, ...BRAINB_L);
export const BRAIN_SC = 0.6, SCI_SC = 0.75;
/** (QA-B 6) once the can is down (646) he steps back screen-left (646-658: SCI_BACK m) so his head + arm stay off the EIGENGRAU label */
const SCI_BACK = 0.32;
const sciBack = (f: number) => ease(f, 646, 12);
export const sciAt = (id: number, t: number): V3 => at(lerp3(at(EYE, ...SCI_IN_L), at(EYE, ...SCI_L), eyeAt(id, t).sci), -SCI_BACK * sciBack(F(t)), 0, 0);
const brainSoles = (id: number, t: number): V3 => at(BRAINB_AT, 0, 0.3 * eyeAt(id, t).jump, 0);

// ---------------- camera helpers ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b - 1, f)); };
const camOf = (id: number, f: number, cam?: CamInfo): CamB => {
  const B = camB(id, clampF(id, f));
  return cam ? { ...B, C: [cam.pos.x, cam.pos.y, cam.pos.z] } : B;
};
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
type BB = [number, number, number, number];
const visUnits = (K: Card, B: CamB): BB | null => {
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const X = fromNdc(B, x, y, 1), dX = sub(X, B.C), den = dot(n, dX), num = dot(n, sub(K.O, B.C));
    if (Math.abs(den) < 1e-6 || num / den <= 0) return null;
    const u = worldU(K, X, B.C);
    x0 = Math.min(x0, u[0]); x1 = Math.max(x1, u[0]); y0 = Math.min(y0, u[1]); y1 = Math.max(y1, u[1]);
  }
  return [x0, y0, x1, y1];
};
/** push a WINDOW card of base card K: the content bbox (units) cropped to the visible frame, zoomed so its canvas stays sharp */
const windowed = (out: Place[], B: CamB, key: string, K: Card, bb: BB, draw: (p: Pen) => void, o: { shadow?: boolean; cap?: number } = {}) => {
  let [x0, y0, x1, y1] = bb;
  const v = visUnits(K, B);
  let clipped = false;
  if (v) {
    const m = 0.02 * (v[3] - v[1]);
    const c = [Math.max(x0, v[0] - m), Math.max(y0, v[1] - m), Math.min(x1, v[2] + m), Math.min(y1, v[3] + m)];
    clipped = c[0] > x0 || c[1] > y0 || c[2] < x1 || c[3] < y1;
    [x0, y0, x1, y1] = c;
  }
  if (x1 - x0 < 2 || y1 - y0 < 2) return;
  const zoom = Math.max(0.2, Math.min(4, Math.floor(Math.min(1000 / (y1 - y0), 600 / (x1 - x0)) * 20) / 20));
  const src: P2 = [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)], AT: P2 = [300, 500];
  const W = zoomCard(K, zoom, src, AT);
  const size = tierAt(B, W.S, unitW(W, AT), o.cap ?? 2048);
  out.push({
    key: `${key}|w${zoom}|${src[0]},${src[1]}${o.shadow && !clipped ? "" : "|noshadow"}`,
    draw: (p) => { const g = p.g; g.save(); g.translate(AT[0], AT[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); draw(p); g.restore(); },
    x: W.O[0], y: W.O[1], z: W.O[2], scale: W.S, yaw: W.yaw, roll: W.roll ?? 0, size,
  });
};
/** horizontal facing angle (atan2(x, z)) -> the drawing yaw (0 = facing the lens, + = profile facing screen-right) */
const yawFor = (theta: number, O: V3, C: V3) => {
  const fv: V3 = [Math.sin(theta), 0, Math.cos(theta)], c = nrm([C[0] - O[0], 0, C[2] - O[2]]), R: V3 = [c[2], 0, -c[0]];
  return Math.atan2(dot(fv, R), dot(fv, c));
};
/** an arm whose palm lands on `palm` (units) with the hand at rotation `rot`: the elbow by IK, bent OUTWARD (away from his centre) */
const ikArm = (sh: P2, palm: P2, rot: number, hand: ArmS["hand"], hk = 0.42, k = 1.2): ArmS => {
  const A0: ArmS = { el: sh, palm, rot, hand, hk }, wr = wristS(A0);
  const a = ik2(sh, wr, 1, 106 * k, 100 * k)[0], b = ik2(sh, wr, -1, 106 * k, 100 * k)[0];
  const out = sh[0] < 300 ? -1 : 1;
  const el = (a[0] - 300) * out + 0.3 * a[1] > (b[0] - 300) * out + 0.3 * b[1] ? a : b;
  return { ...A0, el };
};

// ======================================================================================================================
// BEAN
// ======================================================================================================================
type SignSt = { c: P2; k: number; grip: P2 };
type BeanSt = {
  mode: "front" | "yaw"; yaw: number; lt: number; ph: number; h: HmHeadS; hn: P2;
  R: ArmS | null; L: ArmS | null; Rf: boolean; Lf: boolean; noR3: boolean;
  walk: number; step: number; sh: number; chest: number; grin: number; wide: number;
  meme: MemeLidS | null; sign: SignSt | null;
  /** yaw mode: the palms (units), the arms' reach 0..1, the hands */ hR?: P2; hL?: P2; arms?: number; handR?: HandK; handL?: HandK; gather?: boolean;
};
/** the drawn screen-right eye centre (units, head-local) */
const EYE_R: P2 = [EYE_X, EYE_Y];
/** THE PORTAL EYE's iris radius in BEAN units (story EYEP_D across) */
const IRIS_W = EYEP_D / 2 / (SU * BEAN_SC);
const SIGN_K = 1.32, STICK = 220;
/** THE PALM CLAMP over one eye (sd -1 = his RIGHT hand on his screen-left eye) */
const coverArm = (sd: number, hn: P2, squish: number, pat: number, peek: number): ArmS => {
  const pk = sd > 0 ? sm(peek) : 0;
  const palm: P2 = [hn[0] + sd * (EYE_X + 2 - 4 * squish) + 18 * pk, hn[1] + EYE_Y + 6 + 3 * pat + 42 * pk];
  return { el: [300 + sd * 184, 516 + 6 * squish], palm, rot: -sd * 0.32 * (1 - pk), hand: pk > 0.01 ? "backPeek" : "back", hk: 0.5, gap: pk, press: squish };
};
/** (QA A4) hang <-> palm clamp: the hand turns OUTWARD (fingers out to the side, never pointing in across his belly) and swings out on an
 *  arc (the elbow lifts out), so the in-betweens read as ONE arm rising, never a sideways "bone" hand at his belly */
const liftMix = (H: ArmS, C: ArmS, k: number, sd: number): ArmS => {
  if (k <= 0) return H; if (k >= 1) return C;
  const A = mixArmS({ ...H, rot: H.rot - sd * 2 * Math.PI, hand: "open" }, C, k), b = Math.sin(Math.PI * k);
  return { ...A, palm: [A.palm[0] + sd * 70 * b, A.palm[1] - 30 * b], el: [A.el[0] + sd * 40 * b, A.el[1]], hand: k < 0.12 ? H.hand : k < 0.55 ? "open" : C.hand };
};
/** (QA B8) his LEFT fist on his hip while the right arm POINTS (a clean point silhouette: no hanging arm behind the hand) */
const AKIMBO_L: ArmS = { el: [508, 540], palm: [404, 640], rot: -2.3, hand: "fist", hk: 0.42 };
const templeArm = (sd: number, hn: P2): ArmS => ({ el: [300 + sd * 196, 590], palm: [hn[0] + sd * 1.05 * B_A, hn[1] - 0.26 * B_A], rot: sd * 0.22, hand: "back", hk: 0.5 });
const HANG = (sd: number) => (sd < 0 ? HANG_R : HANG_L);
/** the FOLLOW sign hold: u (-0.08 dip .. 1.06) pops it from LOW (behind his shoulder) up to above his head; down 0..1 takes it back DOWN
 *  BEHIND him (behind his head + torso, shrinking out of sight there) while his fist rides the pole to his jogger pocket.
 *  (QA-B 4 + 5) the board is ALWAYS drawn BEHIND his head + body (drawBean): it never crosses his face, going up or down. */
const POCKET: P2 = [414, 652];
const signHold = (u: number, down: number): { arm: ArmS; sg: SignSt | null } => {
  const d = sm(down), sc = (0.55 + 0.45 * Math.max(-0.2, u)) * (1 - 0.65 * d);
  const up: P2 = [512, 560 - 230 * u], grip: P2 = mixP(up, POCKET, d);
  const arm: ArmS = { el: mixP([476, 560 - 30 * cl01(u)], [452, 560], d), palm: grip, rot: 0.08 * d, hand: "fist", hk: 0.42 };
  const held: P2 = [up[0] - 70, up[1] - (STICK + 30) * sc], tucked: P2 = [318, 590];
  return { arm, sg: d < 0.999 ? { c: mixP(held, tucked, d), k: sc, grip } : null };
};
const beanState = (id: number, t: number, K: Card, C: V3, lt: number): BeanSt => {
  const f = F(t), ph = Math.floor(f / 2) % 2;
  const h: HmHeadS = { ...headDefaultsNB(lt, ph), balloon: 0, red: 0, strain: 0, peek: 0 };
  h.top = blinkAt(t, 3);
  const s: BeanSt = { mode: "front", yaw: 0, lt, ph, h, hn: [...NB_HEAD] as P2, R: HANG_R, L: HANG_L, Rf: false, Lf: false, noR3: false, walk: 0, step: 0, sh: 0, chest: 0, grin: 0, wide: 0, meme: null, sign: null };
  const cover = (k: number, squish: number, pat: number, peek: number, lean: number) => {
    if (k <= 0.001) return;
    s.R = liftMix(HANG_R, coverArm(-1, s.hn, squish, pat, 0), k, -1); s.L = liftMix(HANG_L, coverArm(1, s.hn, squish, pat, peek), k, 1);
    s.Rf = s.Lf = k > 0.02; s.sh = -10 * lean;
  };
  // ---------------- THE HOOK + TRY (the bedroom before the turn) ----------------
  if (inHook(id)) {
    const H = hookAt(id, t);
    if (id === 1) {
      const bob = 2.2 * Math.sin(2 * Math.PI * fizzPh(f));
      s.hn = [NB_HEAD[0], NB_HEAD[1] + 6 + bob];
      h.shut = 1; h.mouth = "grin"; h.cheeks = 0.7; h.blush = 0.7; h.brow = [-8, -8]; h.top = 0;
      s.grin = 1 + 0.3 * H.squish;
      cover(1, H.squish, 0, 0, 1);
      return s;
    }
    // shot 3: the head carries the projection residual so his screen-right eye sits ON story EYEP_L (THE PORTAL's out face)
    const E = worldU(K, beanEye(id, t), C), base: P2 = [NB_HEAD[0] + EYE_R[0], NB_HEAD[1] + EYE_R[1]];
    s.hn = [NB_HEAD[0] + Math.max(-30, Math.min(30, E[0] - base[0])), NB_HEAD[1] + Math.max(-30, Math.min(30, E[1] - base[1]))];
    s.noR3 = f >= ARM3[0] && f < ARM3_2D;
    if (f >= 86 && f < 116) s.L = mixArmS(AKIMBO_L, HANG_L, ease(f, 106, 9));
    h.look = [0, 0];
    // "Try it." (86-112): mischievous, brows up, a smirk at the lens
    if (f < 121) { h.mouth = f < 104 ? "grin" : "smirk"; h.brow = [-10, -6]; h.browAsym = q(-8 * (1 - ease(f, 104, 10)), 4); h.top = 0; }
    // "Close them" (121): squeezed shut; "cover them" (143-151): the palms up, a pat
    if (f >= 121) { h.shut = q(H.shut, 10); h.mouth = "content"; h.brow = [6, 0]; }
    if (f >= 143 && f < 207) { h.mouth = H.grin > 0.6 ? "grin" : "content"; h.cheeks = 0.4; h.blush = 0.4; }
    // THE PEEK (176-190): ONE eye (screen-right) opens between the parted fingers and looks at the viewer
    h.peek = q(H.peek, 20);
    if (H.peek > 0.02) { h.look = [-0.15, 0.05]; h.brow = [-6, 4]; }
    s.grin = f >= 196 && f < 210 ? q(H.grin * cl01((H.cover - 0.3) / 0.7), 20) : 0;
    cover(H.cover, 0, H.pat, H.peek, H.cover);
    // "told you" (207-226): hands down, smug brows + a smirk (no head nod: the eye stays still for THE PORTAL)
    if (f >= 207) { h.shut = q(H.shut, 10); h.mouth = "smirk"; h.brow = [-4, 2]; h.browAsym = q(-10 * H.smug, 2); h.look = [0, 0]; h.top = 0; }
    // THE PORTAL EYE (212-242): wide open + still
    if (H.wide > 0) { s.wide = q(H.wide, 20); h.bulge = q(H.wide, 20); h.top = 0; h.shut = 0; h.mouth = "ooh"; h.browAsym = 0; h.brow = [-10, -8]; }
    return s;
  }
  // ---------------- THE TURN + THE SHIRT (5-6) ----------------
  if (id === 5 || id === 6) {
    const Tn = turnAt(id, t), O = beanAt(id, t);
    const thC = Math.atan2(C[0] - O[0], C[2] - O[2]), th0 = Math.PI - 0.38;
    const yaw = q(yawFor(th0 + (thC - th0) * Tn.face, O, C), 100);
    s.yaw = yaw;
    // the expression track
    if (f < 752) { h.mouth = "tight"; h.brow = [4, 0]; }
    if (f >= 752 && f < 772) { h.top = q(0.55 * Tn.squint, 10); h.brow = [10, -2]; h.mouth = "tight"; }
    if (f >= 770) { h.top = blinkAt(t, 5); h.brow = [-12, -10]; h.mouth = "smirk"; h.browAsym = -8; h.look = [0, 0]; }
    if (f >= 800) { h.mouth = "smile"; h.browAsym = q(-6 * (1 - ease(f, 800, 10)), 2); h.brow = [-8, -6]; }
    if (Tn.spread > 0.3) { h.mouth = "grin"; h.look = [0, q(0.5 * Tn.spread, 10)]; }
    if (f >= 862) { h.mouth = "smirk"; h.brow = [-4, -2]; h.top = Math.max(0.25, blinkAt(t, 5)); h.look = f < 900 ? [-0.5, -0.2] : [0, 0]; }
    if (f >= 915 && f < 944) { h.mouth = "smile"; h.brow = [-12, -8]; h.top = blinkAt(t, 5); h.look = [-0.45, -0.1]; }
    if (Tn.point2 > 0.05) { h.look = [q(0.7 * Tn.point2, 10), 0]; h.mouth = "smile"; }
    if (Tn.realize > 0.02) { h.bulge = q(Tn.realize, 20); h.mouth = Tn.realize > 0.3 ? "ooh" : "smile"; h.brow = [-12, -10]; h.look = [0, 0]; h.top = 0; }
    // the curtain grips + the release + the shade
    const CU = curtainAt(id, t), sp = (1 - Math.min(1, CU.open)) * 0.4, lift = (1 - Math.min(1, CU.open)) * 0.1;
    const rel = 1 - Tn.grip, sq = Tn.squint;
    if (Math.abs(yaw) > 0.32) {
      s.mode = "yaw";
      // (QA-B 17) the hanging palm sits OUTSIDE his body's edge (beside the hip), on the shoulder's side
      const hangPalm = (sd: number): P2 => { const x = 300 + 86 * Math.sin(sd * Math.PI / 2 + yaw), fw = Math.sign(Math.sin(yaw)) || 1, out = Math.sign(x - 300) || sd; return [x + 14 * fw * Math.abs(Math.sin(yaw)) + sd * 6 * Math.cos(yaw) + out * 46 * Math.max(0, -Math.cos(yaw)), 668]; };
      const eR = worldU(K, at(CU.edgeR, sp, lift, 0), C), eL = worldU(K, at(CU.edgeL, -sp, lift, 0), C);
      const brow: P2 = [300 + 0.8 * B_A * Math.sin(0.8 * yaw), NB_HEAD[1] - 0.5 * B_A];
      s.hR = qP(mixP(mixP(eR, hangPalm(-1), rel), brow, sm(sq))); s.hL = qP(mixP(eL, hangPalm(1), rel));
      s.arms = q(1 - rel, 20); s.handR = s.arms > 0.4 ? "fist" : sq > 0.4 ? "open" : "rest"; s.handL = s.arms > 0.4 ? "fist" : "rest"; s.gather = s.arms > 0.4 && f < 751; // (QA-B 16) the cloth tufts leave his fists as the curtains fly out
      return s;
    }
    // facing the lens: the shade, the walk, the spread, the tee, the point, the realise
    const shR: P2 = [NB_SR[0], NB_SR[1]], shL: P2 = [NB_SL[0], NB_SL[1]];
    const shade: ArmS = { el: [150, 430], palm: [NB_HEAD[0] - 0.12 * B_A, NB_HEAD[1] - 0.6 * B_A], rot: 1.45, hand: "back", hk: 0.46 };
    let R = mixArmS(HANG_R, shade, sm(sq)), L: ArmS = HANG_L;
    if (Tn.walk > 0 && f < 794) {
      s.walk = 1; s.step = Math.floor((f - 774) / 3) % 4;
      const sw = [0, 1, 0, -1][s.step] * 14;
      R = { ...R, palm: [R.palm[0] + sw, R.palm[1]] }; L = { ...L, palm: [L.palm[0] - sw, L.palm[1]] };
    }
    const spreadR: ArmS = { el: [150, 560], palm: [96, 600], rot: -1.35, hand: "open", hk: 0.44 }, spreadL: ArmS = { el: [450, 560], palm: [504, 600], rot: 1.35, hand: "open", hk: 0.44 };
    R = mixArmS(R, spreadR, Tn.spread); L = mixArmS(L, spreadL, Tn.spread);
    // (QA-C 21) a slow breathing sway on his free hanging hand (period 73 frames, faded in 862-872), never frozen
    if (f >= 862) { const sw = Math.sin((2 * Math.PI * f) / 73) * ease(f, 862, 10); L = { ...L, palm: [L.palm[0] + 5 * sw, L.palm[1] - 4 * Math.abs(sw)], rot: L.rot + 0.06 * sw }; }
    // the tee: his RIGHT hand reaches the hook (854-862) then stays ON shirtAt().grip
    const S = shirtAt(id, t);
    if (f >= 850 && S.on) {
      const g = worldU(K, S.grip, C), gripA = ikArm(shR, [g[0], g[1] + 8], 0, "fist", 0.42);
      R = mixArmS(R, gripA, ease(f, 852, 10));
      s.Rf = g[0] > 260 && g[1] > 300; // reaching across his chest: the arm in front
    }
    // the point at the GREY swatch (his LEFT hand, the index toward it; the fingertip stops at the swatch's edge)
    if (Tn.point2 > 0.001) {
      const tg = worldU(K, at(HOME, ...CHIP_GREY_L), C), d: P2 = [tg[0] - shL[0], tg[1] - shL[1]], dl = Math.hypot(d[0], d[1]) || 1;
      const rot = Math.atan2(d[0], -d[1]), palm: P2 = [shL[0] + (d[0] / dl) * Math.min(150, dl - 110), shL[1] + (d[1] / dl) * Math.min(150, dl - 110)];
      L = mixArmS(L, ikArm(shL, palm, rot, "point", 0.42), Tn.point2);
    }
    // (QA-B 14) the realise hand rises CLOSE to his body (an inward arc, the elbow tucked): never over the "TOTAL DARKNESS" tag
    if (Tn.realize > 0.001) {
      const k = Tn.realize, A = mixArmS(L, { ...templeArm(1, NB_HEAD), el: [412, 578] }, k), b = Math.sin(Math.PI * k);
      L = { ...A, palm: [A.palm[0] - 70 * b, A.palm[1]], el: [A.el[0] - 30 * b, A.el[1]] };
    }
    s.R = R; s.L = L; s.Lf = Tn.realize > 0.3;
    return s;
  }
  // ---------------- THE PEAK (7): THE HEAD LID ----------------
  if (id === 7) {
    const M = memeAt(id, t), shake = M.tremble;
    s.hn = [NB_HEAD[0] + 2.4 * shake, NB_HEAD[1] + (shake > 0 ? -1 : shake < 0 ? 1 : 0)];
    s.meme = { light: lt, ph, bulge: q(M.bulge, 20), jaw: q(M.jaw, 20), lid: q(M.lid, 50), lidWob: q(M.lidWob, 100), blink: q(M.blink, 10), shake, glow: q(M.ring, 10) };
    s.R = templeArm(-1, s.hn); s.L = templeArm(1, s.hn); s.Rf = s.Lf = true; s.sh = -8;
    return s;
  }
  // ---------------- FOLLOW + THE LOOP (8) ----------------
  if (id === 8) {
    const E = endAt(id, t);
    h.mouth = "grin"; h.top = blinkAt(t, 7); h.look = [0, 0]; h.brow = [-6, -4];
    if (E.wink > 0.02) { h.wink = q(Math.min(1, E.wink * 1.6), 10); h.top = q(0.12 * cl01(E.wink * 1.6), 10); h.browAsym = -8; }
    const { arm, sg } = signHold(E.sign, E.down);
    s.sign = sg; s.L = arm; s.Lf = true;
    { const sw = Math.sin((2 * Math.PI * f) / 73) * (1 - ease(f, 1128, 12)); s.R = { ...HANG_R, palm: [HANG_R.palm[0] - 4 * sw, HANG_R.palm[1] - 3 * Math.abs(sw)], rot: HANG_R.rot - 0.05 * sw }; } // (QA-C 21)
    // THE LOOP: the palms rise (a dip 1146 = anticipation) + clamp = frame 0
    const pk = E.palms, dip = 120 * Math.max(0, -pk), lean = E.lean;
    const patE = E.pat * (1 - ease(f, 1160, 6)), bob = 2.2 * Math.sin(2 * Math.PI * fizzPh(f)) * E.fizz;
    if (f >= 1142) {
      s.hn = [NB_HEAD[0], NB_HEAD[1] + 6 * lean + bob];
      const u = cl01(pk);
      const fromL: ArmS = { ...signHold(1, 1).arm, palm: [POCKET[0], POCKET[1] + dip] }, fromR: ArmS = { ...HANG_R, palm: [HANG_R.palm[0], HANG_R.palm[1] + dip] };
      s.R = mixArmS(fromR, coverArm(-1, s.hn, 0, patE, 0), u); s.L = mixArmS(fromL, coverArm(1, s.hn, 0, patE, 0), u);
      s.Rf = s.Lf = u > 0.02; s.sh = -10 * lean;
      if (u > 0.5) { h.shut = 1; h.top = 0; h.wink = 0; h.cheeks = 0.7 * u; h.blush = 0.7 * u; h.brow = [-8, -8]; }
      s.grin = q(lerp(0.4, 1, u), 20);
    }
    return s;
  }
  return s;
};
/** BEAN's card + state for camera C */
const beanPlan = (id: number, t: number, C: V3, lt: number) => {
  const K = cardOf(beanAt(id, t), BEAN_SC, C);
  return { s: beanState(id, t, K, C, lt), K };
};
const drawBean = (p: Pen, s: BeanSt) => {
  if (s.mode === "yaw") { drawYaw(p, s); return; }
  const shR: P2 = [NB_SR[0], NB_SR[1] + s.sh], shL: P2 = [NB_SL[0], NB_SL[1] + s.sh];
  const bs: NbBodyS = { pose: { ...POSES.stand, sh: s.sh }, light: s.lt, ph: s.ph, pj: false, frontR: true, frontL: true, walk: s.walk, step: s.step, point: 0, chest: s.chest };
  // (QA-B 4 + 5) THE FOLLOW sign sits BEHIND him (head + body): his fist (drawn after) holds its pole
  if (s.sign) followSign(p, s.sign.c, 0, 1, s.sign.grip, SIGN_K * s.sign.k);
  nbBody(p, bs);
  // the jogger pocket (screen-right hip: THE LOOP stuffs the FOLLOW sign in here; always drawn = one design)
  p.stroke(thru([POCKET[0] - 30, POCKET[1] - 34], [POCKET[0] - 4, POCKET[1] - 18], [POCKET[0] + 14, POCKET[1] + 10], 8), 4, rgba("#241726", 0.6));
  if (s.R && !s.Rf && !s.noR3) egArm(p, shR, s.R, false);
  if (s.L && !s.Lf) egArm(p, shL, s.L, true);
  if (s.meme) memeLid(p, s.meme, s.hn);
  else {
    hmHead(p, s.h, s.hn);
    if (s.grin > 0.02 || s.wide > 0) local(p, s.hn[0], s.hn[1], s.h.tilt, () => {
      bigGrin(p, s.grin, s.ph);
      if (s.wide > 0) for (const sd of [-1, 1]) wideEye(p, sd * EYE_R[0], EYE_R[1], lerp(IRIS_N, IRIS_W, s.wide), lerp(0.4, PUPIL_FR, s.wide));
    });
  }
  if (s.R && s.Rf && !s.noR3) egArm(p, shR, s.R, false);
  if (s.L && s.Lf) egArm(p, shL, s.L, true);
};
const drawYaw = (p: Pen, s: BeanSt) => {
  const yaw = s.yaw, shR: P2 = [300 + 86 * Math.sin(-Math.PI / 2 + yaw), 462], shL: P2 = [300 + 86 * Math.sin(Math.PI / 2 + yaw), 462];
  const back = Math.cos(yaw) < 0, bd = back ? -1 : 1, hR = s.hR!, hL = s.hL!;
  const armR = () => reachArm(p, shR, hR, bd, s.handR ?? "rest", false, 1.24), armL = () => reachArm(p, shL, hL, -bd, s.handL ?? "rest", true, 1.24);
  // (QA-B 17) per arm: a raised hand (the curtain grip, the shade) goes behind him; the far arm HANGS at his side in front (never twisted
  // behind his back across his hip)
  const behindR = back && ((s.arms ?? 0) > 0.4 || hR[1] < 520), behindL = back && ((s.arms ?? 0) > 0.4 || hL[1] < 520);
  // the curtain cloth GATHERED in each fist (pleats bunching into the grip): it reads as grabbing the curtains
  if (s.gather) for (const H of [hR, hL]) for (const dx of [-1, 0, 1]) {
    const L = thru([H[0] + dx * 26, H[1] - 86], [H[0] + dx * 7, H[1] - 6], [H[0] + dx * 30, H[1] + 96], 8);
    p.stroke(L, 15, rgba(EG_PAL.curtainDk, 0.95)); p.stroke(L, 6, rgba("#5a6ab8", 0.9));
  }
  if (behindR) armR();
  if (behindL) armL();
  yawBody(p, { yaw, light: s.lt, ph: s.ph, reach: 0, noR: true, noL: true });
  yawHead(p, s.h, yaw, NB_HEAD);
  if (!behindR) armR();
  if (!behindL) armL();
};
const beanBB = (s: BeanSt): BB => (s.sign ? [Math.min(20, s.sign.c[0] - 280), Math.min(40, s.sign.c[1] - 140), Math.max(620, s.sign.c[0] + 280), 1000] : s.meme ? [20, -40, 600, 1000] : [-40, 40, 640, 1000]);

// ---------------- THE 3D RIGHT ARM: "Try it." (86-112): cock, POINT at the lens (foreshortened), hold, back onto the 2D hang ----------------
const ARM3: [number, number] = [86, 112];
/** (QA A4) the 2D right arm is back from here: the 3D arm lands on the 2D hang by 108 and dissolves into it 107-111 (one design) */
const ARM3_2D = 106;
const arm3Alpha = (f: number) => 1 - ease(f, ARM3_2D, 2);
const PT3_INK = 0.0085;
const pointK = (f: number) => keys(f, [[86, 0], [88, 0.78], [89, 1.07], [91, 0.97], [93, 1], [103, 1.02], [104, 1.02]])[0];
type ArmPlan = { parts: Part[]; Fr: ReturnType<typeof frameOf>; tip: V3; alpha: number };
const tipOfPart = (parts: Part[], pid: string): V3 => { const c = parts.find((x) => x.id === pid)!.caps[2]; return add(c.b, mul(nrm(sub(c.b, c.a)), c.rb)); };
const armPlan = (id: number, t: number, B: CamB, K: Card): ArmPlan | null => {
  const f = F(t);
  if (id !== 3 || f < ARM3[0] || f >= ARM3[1]) return null;
  const R = B.R, U = B.U;
  const sh = unitW(K, [214, 466]), toC = nrm(sub(B.C, sh));
  // the 2D right arm's HANG (wrist + elbow, a hair in front of the card): the 3D arm lands EXACTLY on it (110) and holds there (110-111)
  // before the hand-off at ARM3[1] = 112 (no pose pop on the seamless boundary)
  const Wr = add(unitW(K, wristS(HANG_R)), mul(toC, 0.03)), Er = add(unitW(K, HANG_R.el), mul(toC, 0.03));
  const Wc = add(unitW(K, [156, 524]), mul(toC, 0.05));
  // THE POINT: the hand thrust toward the lens, CENTRED under his chin, the index aimed AT the lens (foreshortened, the forearm from his
  // shoulder)
  // (QA B8) the index aims up + across at the viewer at a clear angle (its whole length reads: a POINT, not a fist), thumb up, the
  // other fingers curled; the hand a little lower (off his mouth)
  const dS = len3(sub(B.C, sh)), Wp = fromNdc(B, 0.04, -0.4, dS - 0.5);
  const d = len3(sub(B.C, Wp)), aim = add(add(B.C, mul(U, 0.02 * d)), mul(R, -0.42 * d));
  const vPt = nrm(sub(aim, Wp)), nPt = nrm(add(mul(R, -1), mul(U, 0.3)));
  const vC = nrm(add(toC, mul(U, 0.12))), nC = nPt;
  const vH = nrm(sub(Wr, Er)), nH0 = nrm(add(mul(toC, -1), mul(R, -0.25)));
  // (QA A4 / C25) cocked at the cut (86 is a HARD cut: no hang frames), the thrust, held, back onto the hang by 108
  const kp = f < 104 ? pointK(f) : 1, ke = cl01(kp), kh = f < 104 ? 0 : ease(f, 104, 3);
  const W0 = Wc;
  const Wpt = f < 104 ? add(W0, mul(sub(Wp, W0), kp)) : Wp;
  const vpt = f < 104 ? nrm(add(mul(vC, 1 - ke), mul(vPt, ke))) : vPt, npt = f < 104 ? nrm(add(mul(nC, 1 - ke), mul(nPt, ke))) : nPt;
  let W = add(Wpt, mul(sub(Wr, Wpt), kh));
  const v = nrm(add(mul(vpt, 1 - kh), mul(vH, kh))), nH = nrm(add(mul(npt, 1 - kh), mul(nH0, kh)));
  const HANG_POSE = mixPoseH(OPEN_POSE(), RELAX_POSE(), 0.35);
  const ptPose = f < 104 ? mixPoseH(FIST_POSE(), POINT_POSE(), cl01(kp * 1.5)) : POINT_POSE();
  const pose = { ...mixPoseH(ptPose, HANG_POSE, kh), k: 2.3 + (1.0 - 2.3) * kh };
  const L1 = 0.28 + (len3(sub(Er, sh)) - 0.28) * kh, L2 = 0.29 + (len3(sub(Wr, Er)) - 0.29) * kh;
  { const dW = sub(W, sh), lW = len3(dW), LM = L1 + L2 - 0.004; if (lW > LM) W = add(sh, mul(dW, LM / lW)); } // never stretch the arm
  const ink = PT3_INK * (1 - 0.35 * kh);
  const Fr = frameOf(W, v, nH, false), hand = handParts(Fr, pose, SKIN_B, mulC(SKIN_B, SH_SKIN), ink, "qR");
  const tip = tipOfPart(hand, "qRf1");
  const dv = sub(W, sh), d0 = len3(dv), dd = Math.min(d0, L1 + L2 - 0.002), ux = mul(dv, 1 / Math.max(1e-4, d0));
  const a = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const bdP = add(mul(U, -1), mul(R, -0.6)), bdH = sub(Er, sh), bd = add(mul(bdP, 1 - kh), mul(nrm(bdH), kh * 2));
  const bend = nrm(sub(bd, mul(ux, dot(bd, ux))));
  const el = add(add(sh, mul(ux, a)), mul(bend, hh)), sl = add(sh, mul(sub(el, sh), 0.55 - 0.1 * kh));
  const rk = 1 - 0.2 * kh;
  const arm: Part[] = [
    { id: "qRup", caps: [{ a: sl, b: el, ra: 0.046 * rk, rb: 0.043 * rk }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink, cls: "arm" },
    { id: "qRsl", caps: [{ a: sh, b: sl, ra: 0.066 * (1 - 0.3 * kh), rb: 0.062 * (1 - 0.3 * kh) }], col: TEE, shade: mulC(TEE, [0.78, 0.7, 0.7]), ink, cls: "arm" },
    { id: "qRfa", caps: [{ a: el, b: W, ra: 0.043 * rk, rb: 0.037 * rk }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink, cls: "arm" },
  ];
  return { parts: [...arm, ...hand], Fr, tip, alpha: arm3Alpha(f) };
};
const pushArm = (out: Place[], B: CamB, P: ArmPlan, lt: number) => {
  const all = P.parts;
  const pts = all.flatMap((pp) => pp.caps.flatMap((c) => [{ P: c.a, r: c.ra }, { P: c.b, r: c.rb }])).concat(all.filter((pp) => pp.slab).flatMap((pp) => pp.slab!.top.map((Q) => ({ P: Q, r: 0.016 }))));
  const J = projFor(B, pts, 0.02);
  const items = orderParts(projectParts(J, all, B, P.Fr.n));
  const key = `beanPT|${handKey(items, `${lt}`)}`;
  const a = Math.round(P.alpha * 10) / 10;
  if (a <= 0.02) return;
  out.push({ key: key + `|a${a}|noshadow`, x: J.O[0], y: J.O[1], z: J.O[2], scale: J.S, yaw: J.yaw, roll: 0, size: tierAt(B, J.S, lerp3(J.O, J.Q, 0.5)), draw: (p) => { p.g.save(); p.g.globalAlpha *= a; drawHandSet(p, { items, xray: 0, light: lt, key }); p.g.restore(); } });
};
/** the 3D index fingertip while the point arm is up (fx: the "you!" ticks) */
export const pointTipAt = (id: number, t: number): V3 | null => {
  const B = camOf(id, F(t)), { K } = beanPlan(id, t, B.C, -2.3), P = armPlan(id, t, B, K);
  return P ? P.tip : null;
};

// ======================================================================================================================
// INSIDE THE EYE: the hero, the brain bean, the scientist
// ======================================================================================================================
const heroState = (id: number, t: number, lt: number): HeroS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, E = eyeAt(id, t);
  const s: HeroS = { light: lt, ph, yaw: 0, flip: 0, hop: 0, squash: 0, warm: q(E.warm, 20), sweat: q(E.warm, 10), eyes: "open", look: [0, -0.1], mouth: "smile", mitt: 0, shrug: 0, lid: blinkAt(t, 11) };
  if (f < 440) { s.look = [q(0.5 * Math.sin((f - 268) / 14), 10), -0.2]; if (E.wave > 0.05) s.mitt = q(0.4 * E.wave, 10); }
  if (f >= 440 && f < 464) { s.mouth = "wobble"; s.look = [0.5, 0.2]; s.lid = 0; }
  // the anticipation: he turns side-on (456-462) and crouches (460-464)
  s.yaw = q(ease(f, 456, 6) * (1 - ease(f, 480, 8)), 20);
  if (f >= 458 && f < 464) { s.squash = q(0.45 * ease(f, 458, 5), 20); s.eyes = "squeeze"; }
  // THE BACKFLIP (464-476): a full rotation about his middle, up + back down; stretched in the air; the landing squash (476)
  if (f >= 464 && f < 476) { s.flip = q(E.flip, 50); s.hop = q(300 * Math.sin(Math.PI * E.flip), 1); s.squash = -0.18; s.eyes = "wide"; s.mouth = "open"; }
  if (f >= 476) { s.squash = q(0.55 * E.land, 20); }
  if (f >= 476 && f < 490) { s.eyes = "open"; s.mouth = "o"; s.look = [0, 0]; s.lid = f >= 482 && f < 485 ? 1 : 0; }
  // "all by itself": the innocent shrug + look-around, whistling
  if (E.shrug > 0.02) { s.shrug = q(E.shrug, 20); s.mouth = "o"; s.look = [q(0.8 * Math.sin((f - 490) / 4), 10), -0.3]; s.lid = 0; }
  if (f >= 516 && f < 528) { s.mouth = "smile"; s.look = [0, 0]; }
  if (E.squeeze > 0.02) { s.eyes = "squeeze"; s.squash = q(0.35 * E.squeeze, 20); s.mouth = "wobble"; }
  // POP! (535): the mitt thrust up, eyes wide, a delighted open mouth
  if (f >= 535) { s.eyes = "wide"; s.mouth = "grin"; s.mitt = q(1 - 0.5 * ease(f, 538, 8), 20); s.squash = q(-0.15 * (1 - ease(f, 535, 6)), 20); s.lid = 0; }
  if (f >= 548) { s.look = [0.55, 0.6]; s.mouth = "o"; }
  return s;
};
const brainState = (id: number, t: number, K: Card, C: V3, lt: number): BrainS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, E = eyeAt(id, t), M = monitorAt(id, t);
  const s: BrainS = { light: lt, ph, eyes: "sleepy", look: [0, 0.2], mouth: "flat", armR: null, armL: null, handR: "rest", handL: "rest", tuck: 0, roller: null };
  if (f >= 588) { s.eyes = "wide"; s.mouth = "o"; s.look = [0, 0]; }
  if (E.jump > 0.01 || win(f, 592, 612)) {
    s.tuck = q(cl01(E.jump), 20);
    const fl = ph ? 10 : -10;
    s.armR = [140, 130 + fl]; s.armL = [460, 130 - fl]; s.handR = s.handL = "splay";
  }
  if (E.yell > 0.02) s.mouth = "yell";
  if (f >= 612) { s.eyes = "open"; s.mouth = "grin"; s.look = [-0.3, -0.5]; }
  // (QA-B 8) the roller is the 3D one (body rollerAt): his hands go ON its handle (projected), each arm's reach CLAMPED to 1.3x its rest
  // length (never a noodle into the scientist's coat); after 700 it is held upright at his side, then the thumbs-up beside his head
  const R3 = rollerAt(id, t), rh = worldU(K, R3.head, C), rg = worldU(K, R3.grip, C);
  s.roller = null;
  const SHB = { R: [190, 470] as P2, L: [410, 470] as P2 }, REACH = 0.95 * 233;
  const reach = (sh: P2, P: P2): P2 => { const d: P2 = [P[0] - sh[0], P[1] - sh[1]], l = Math.hypot(d[0], d[1]); return l <= REACH ? P : [sh[0] + (d[0] * REACH) / l, sh[1] + (d[1] * REACH) / l]; };
  if (f >= 638 && R3.held > 0.02) {
    const onH = (u: number): P2 => qP(mixP(rh, rg, u));
    s.armR = reach(SHB.R, onH(0.82)); s.armL = reach(SHB.L, onH(0.6)); s.handR = s.handL = "grip";
    if (f >= 650) { s.look = [q(Math.max(-1, Math.min(1, (rh[0] - 300) / 400)), 10), -0.8]; s.mouth = f < 700 ? "smile" : "grin"; }
  }
  if (E.thumbs > 0.02) { s.armL = qP(mixP(s.armL ?? [450, 700], [478, 300], E.thumbs)); s.handL = E.thumbs > 0.5 ? "thumbup" : "grip"; s.eyes = "happy"; s.mouth = "grin"; }
  return s;
};
const sciState = (id: number, t: number, K: Card, C: V3, lt: number): SciS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, E = eyeAt(id, t), Cn = canAt(id, t);
  const walking = (E.sci > 0.001 && E.sci < 0.999) || (f >= 646 && f < 658);
  const shL: P2 = [388, 430];
  const restL: ArmS = { el: [404, 560], palm: [404, 690], rot: -Math.PI - 0.1, hand: "rest", hk: 0.42 };
  const restR: ArmS = { el: [190, 560], palm: [204, 650], rot: Math.PI + 0.12, hand: "rest", hk: 0.42 };
  const s: SciS = { light: lt, ph, step: (f >> 2) % 2, walk: walking ? 1 : 0, look: [0.3, 0], mouth: "smile", brow: 0, nod: 0, lid: blinkAt(t, 13), armL: restL, armR: restR, clip: true };
  const canU = (P: V3): P2 => worldU(K, P, C);
  // carrying the can (ON canAt().grip) until it is set down (646), then the hand lets go
  const carry = ikArm(shL, canU(Cn.grip), 0, "grip", 0.42, 1.3);
  let L = f < 646 ? carry : mixArmS(carry, restL, ease(f, 646, 8));
  // THE LABEL SLAP: the wind-up (654-662: the open hand up high), the slap ON the label (662-665), held, back (672-682)
  const wind: ArmS = { el: [470, 360], palm: [520, 150], rot: -0.5, hand: "open", hk: 0.46 };
  // (QA-B 6) the slap lands on the label's LEFT END (its tape tab), then the hand drops BELOW the label by 668: the word reads clean
  const labelL = canU(at(Cn.P, -0.36 * CAN_S, 0.335 * CAN_S, 0.13 * CAN_S));
  const slapL = ikArm(shL, labelL, 0.9, "open", 0.46, 1.3);
  const under: ArmS = { el: [470, 560], palm: [560, 660], rot: 0.5, hand: "open", hk: 0.46 };
  if (f >= 652) L = mixArmS(L, wind, ease(f, 652, 8));
  if (f >= 662) L = mixArmS(L, slapL, ease(f, 662, 3));
  if (f >= 666) L = mixArmS(L, under, ease(f, 666, 3));
  if (f >= 676) L = mixArmS(L, restL, ease(f, 676, 10));
  // the point at "= OWN GREY" (702-724): the index from below + left of the tag, never over its letters; then the nod
  if (f >= 700) { const own = canU(at(Cn.P, -0.4 * CAN_S, 0.08 * CAN_S, 0.13 * CAN_S)), d: P2 = [own[0] - shL[0], own[1] - shL[1]], rot = Math.atan2(d[0], -d[1]), dl = Math.hypot(d[0], d[1]) || 1, r = Math.min(0.8, 230 / dl); L = mixArmS(L, ikArm(shL, [shL[0] + d[0] * r, shL[1] + d[1] * r], rot, "point", 0.42, 1.3), ease(f, 700, 6) * (1 - ease(f, 724, 8))); }
  s.armL = qArm(L);
  if (f >= 636 && f < 700) { s.look = [0.7, 0.4]; s.brow = -4; }
  if (win(f, 660, 668)) { s.mouth = "tight"; s.brow = 6; }
  if (f >= 665 && f < 700) s.mouth = "grin";
  if (f >= 700) { s.look = [0, 0]; s.mouth = "content"; }
  if (f >= 712) { s.nod = q(Math.sin(((f - 712) / 10) * Math.PI) * (1 - ease(f, 722, 8)), 20); s.lid = 0.35; }
  return s;
};
const qArm = (A: ArmS): ArmS => qA(A);

// ======================================================================================================================
// HEAD / HAND CONTRACTS (world; story camera)
// ======================================================================================================================
/** the head centre of a character at (id, t) (for fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  switch (who) {
    case "hero": return at(HERO_AT, 0, (975 - 440) * SU * ROD_SC, 0.02);
    case "brain": return at(brainSoles(id, t), 0, (975 - BRAIN_H[1]) * SU * BRAIN_SC, 0.02);
    case "sci": return at(sciAt(id, t), 0, (975 - SCI_H[1]) * SU * SCI_SC, 0.02);
    default: {
      if (!inRoom(id)) return at(beanAt(id, t), 0, BEAN_HEAD_Y, 0);
      const C = camOf(id, F(t)).C, { s, K } = beanPlan(id, t, C, -2.3);
      return unitW(K, s.hn);
    }
  }
};
/** the drawn MOUTH (world; the "LIGHT!" bubble uses mouthAt(id, t, "brain")) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "brain") return at(brainSoles(id, t), 0, (975 - BRAIN_M[1] - 18) * SU * BRAIN_SC, 0.03);
  if (who !== "bean" || !inRoom(id)) return at(headAt(id, t, who), 0, -0.08, 0.04);
  const C = camOf(id, F(t)).C, { s, K } = beanPlan(id, t, C, -2.3);
  return unitW(K, [s.hn[0], s.hn[1] + 0.48 * B_A]);
};
/** BEAN's screen-right eye (world) = story beanEye (THE PORTAL's out face: the iris centre is drawn EXACTLY here 212-242) */
export const eyeAt3 = (id: number, t: number): V3 => beanEye(id, t);
/** BEAN's palms (world): R = his RIGHT (screen-left) hand, L = his LEFT (screen-right). The cover: both ON his eyes; the curtain grip;
 *  the tee (R, ON shirtAt().grip); the FOLLOW sign (L) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  const f = F(t);
  if (id === 3 && side === "R" && f >= ARM3[0] && f < ARM3[1]) { const P = pointTipAt(id, t); if (P) return P; }
  if (!inRoom(id)) return at(beanAt(id, t), side === "R" ? -0.25 : 0.25, 0.9, 0.05);
  const C = camOf(id, f).C, { s, K } = beanPlan(id, t, C, -2.3);
  if (s.mode === "yaw") return unitW(K, (side === "R" ? s.hR : s.hL) ?? [300, 600]);
  const A = side === "R" ? s.R : s.L;
  return unitW(K, A ? A.palm : [300, 680]);
};
/** THE FIZZ sources (world): the gaps between his clamped fingers (2 per hand), while the palms cover his eyes (fx) */
export const fizzSrc = (id: number, t: number): V3[] => {
  if (!inRoom(id)) return [];
  const C = camOf(id, F(t)).C, { s, K } = beanPlan(id, t, C, -2.3), out: V3[] = [];
  for (const A of [s.R, s.L]) {
    if (!A || (A.hand !== "back" && A.hand !== "backPeek")) continue;
    const d: P2 = [Math.sin(A.rot), -Math.cos(A.rot)], n: P2 = [Math.cos(A.rot), Math.sin(A.rot)], k = A.hk;
    for (const [u, v] of [[0, 70], [0, 120]] as [number, number][]) out.push(unitW(K, [A.palm[0] + d[0] * v * k + n[0] * u * k, A.palm[1] + d[1] * v * k + n[1] * u * k]));
  }
  return out;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  // ---------------- THE BEDROOM: BEAN (+ the 3D point) ----------------
  if (inRoom(id)) {
    const { s, K } = beanPlan(id, t, C, lt);
    const st = { ...s, R: s.R && qA(s.R), L: s.L && qA(s.L), hn: qP(s.hn, 1), lt: 0 };
    windowed(P, B, `beanB|${id}|${fkey(st)}|${lt}`, K, beanBB(s), (p) => drawBean(p, s), { shadow: id !== 7 });
    const AP = armPlan(id, t, B, K);
    if (AP) pushArm(P, B, AP, lt);
  }
  // ---------------- THE EYELID VIEW: BEAN's own hand on the chip's stick ----------------
  if (id === 2) {
    const Cp = lidsChipAt(id, t);
    if (Cp.on) {
      const S = 0.55, O = at(Cp.grip, 0, -(975 - 500) * SU * S, 0);
      windowed(P, B, "beanLidsHand", cardOf(O, S, C), [150, 380, 760, 1120], (p) => lidsHand(p), { shadow: false, cap: 1280 });
    }
  }
  // ---------------- INSIDE THE EYE ----------------
  if (id === 4) {
    if (f < 575) {
      const hs = heroState(id, t, lt), Kh = cardOf(HERO_AT, ROD_SC, C);
      const bb: BB = hs.flip > 0 || hs.hop > 0 ? [-360, -380, 960, 1260] : [20, -40, 720, 1000];
      windowed(P, B, `hero|${fkey(hs)}`, Kh, bb, (p) => heroRod(p, hs), { shadow: false, cap: 2048 });
    }
    if (f >= 560) {
      const Kb = cardOf(brainSoles(id, t), BRAIN_SC, C), bs = brainState(id, t, Kb, C, lt);
      const xs = [20, 580, bs.roller ? bs.roller.head[0] - 120 : 300, bs.roller ? bs.roller.head[0] + 120 : 300];
      const ys = [60, 1000, bs.roller ? bs.roller.head[1] - 60 : 500];
      windowed(P, B, `brain|${fkey(bs)}`, Kb, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], (p) => brainBean(p, bs), { shadow: false, cap: 2048 });
      const E = eyeAt(id, t);
      if (E.sci > 0.001) {
        const Ks = cardOf(sciAt(id, t), SCI_SC, C), ss = sciState(id, t, Ks, C, lt);
        windowed(P, B, `sci|${fkey(ss)}`, Ks, [20, 40, 680, 1000], (p) => sciBean(p, ss), { shadow: false, cap: 2048 });
      }
    }
  }
  return out;
};
void HOME;
