// OWNER: agent c (cast + fx). Every CHARACTER card for "Earworm" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, notesAt, turnAt, chewAt, memeAt, endAt, beanSoles) + body.ts contracts (pantryAt.handle / .gum). Expressions land
// 0-3 frames before their word. The supporting characters (THE WORKER, THE SINGER): cast_ew_chars.ts.
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. NO hand pose may ever
//   read as an obscene gesture, in ANY frame (blends + flips included): never a lone upright middle finger. The ONLY point is BEAN's hook
//   point ("Try this" 56-90): his RIGHT index aimed at the LENS on a DIAGONAL (toward the image centre, slightly down), out at his side at chin
//   height, the other three fingers CURLED, the THUMB visible, never upright, never edge-on. Every other hand is OPEN (the temple clutch, the
//   awe palms), a GRIP (the pantry knob, the gum pack, the FOLLOW pole) or a FIST (the hands on the hips). Blends re-solve WRIST TARGETS on
//   paths OUT at his sides (mixArmS); hands blend per joint; safeTurn wherever a flat hand passes edge-on. Arms never cross the chest or a
//   face; nothing at the crotch or lap; no stretched limbs (fixed lengths; reachZ keeps far contract points EXACT on screen at a reachable
//   depth).
// BEAN (shots 1, 3, 5; the glow / smell BEAN, SAME drawing; STANDING at BEAN_L facing +z, never walks):
//   1 HOOK: ANNOYED (brows knitted, narrowed eyes, a tight mouth), his LEFT eye (screen-right) TWITCHING on every 2nd beat (the lid jumps +
//     twitch ticks), both hands CLUTCHING his temples (backs to the lens, fingers into the hair, elbows OUT wide; never over the eyes); the
//     judder on "head" 32; "Try this" 56-61: his RIGHT hand leaves the temple OUT through his side into THE POINT (a knowing smirk), back
//     82-90; breathing (cyc).
//   3 THE TURN: annoyed -> his LEFT fist on the pantry knob (pantryAt.handle 342-349) -> YANK 352 (the fist rides the knob, lets go 354) ->
//     AWE in the gold flood (open palms up OUT at his sides, glistening eyes, "ooh") -> his LEFT hand takes the GUM PACK ON pantryAt.gum
//     (362-368) -> brings it to chest height at his left side (368-376) -> a sly look -> the SHAKE (384-390) -> mouth WIDE for the pellet
//     (390-399, fx draws it) -> GULP 399 -> wind-up -> THE CHOMP 407 (the jaw SLAMS shut: head squash, balloon cheeks, eyes squeezed) ->
//     blissful chewing (the jaw on the chewAt beat, the head stretches with every chew).
//   5 THE MEME "THE SMUG CHEW" (593-652): heavy half-lids, his LEFT brow cocked, the head tipped back, a slow side chew, fists on his hips
//     (out at his sides, elbows wide); the bubble (fx) blown from PUCKERED lips 597-619, POP 619 -> the gum snaps back -> chewing on. FOLLOW
//     (656-706): the sign on its pole high in his LEFT fist (screen-right, never across his face), a chewing grin, the wink 693, the POOF
//     700-706, he stops chewing 708-722 and settles back into THE HOOK (714-734: annoyed, temples, the twitch) = frame 0 EXACTLY at 743.
import { Pen, INK } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, hookAt, notesAt, turnAt, chewAt, memeAt, endAt, beanSoles, EW_PAL, MOUTH_OFF, cycSin } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01, rgba, local, thru, WHITE, alpha } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth, IRIS_N, EYE_Y, MOUTH_C } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, PALM_C, palmOf, mixHand, HandP, L_UP, L_FORE } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, HEAD_R_U, rotP, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { ewChars, ewCharHead } from "./cast_ew_chars";
import { pantryAt } from "./body";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (standing at BEAN_L in every kitchen shot) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "worker" | "singer";

const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
type T3 = [number, number, number];
const HR = HEAD_R_U;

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
/** (CHANNEL SAFETY) near edge-on a flat hand turns toward horizontal + its fingers cup (graded curls: never one upright stick) */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001 || A.H.curl > 0.85) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
/** the resting arm OUT at his side, the hand well outside the hip line (never in toward the lap) */
const restArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.25 * UM, S[1] + 0.27 * UM, 0.12 * UM], [sd, 0.25, -0.3], handP("rest", sd, false), { ex: -sd * 0.2 });   // (QA B7) the elbow bent OUT: no hanging noodle forearm, the hand well outside the hip line
/** the open hand CLUTCHING his temple: the back to the lens, fingers up into the hair (slightly cupped), the elbow OUT wide; drawn over the
 *  head ("top" layer), beside the eyes, never over them. hc = the head centre (units). */
const clutchH = (sd: -1 | 1): HandP => ({ ...mixHand(handP("open", sd, false), handP("rest", sd, false), 0.42), tw: 0.3 });
const templeArm = (J: Proj, S: P2, sd: -1 | 1, hc: P2, pump = 0): ArmX =>
  armOnto(J, S, [hc[0] + sd * 1.02 * HR, hc[1] - (0.08 + 0.015 * pump) * HR], 0.05 * UM, [0, -PALM_C], sd * 0.2, clutchH(sd), [sd, 0.25, -0.15]);
/** the awe palm: open, palm UP toward the lens at chest height, OUT at his side */
const aweArm = (J: Proj, S: P2, sd: -1 | 1, lift = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.22 * UM, S[1] + (0.12 - 0.06 * lift) * UM, 0.2 * UM], [sd, 0.5, -0.3], { ...handP("open", sd, true), pt: 0.5 }, { ha: sd * 1.25 });
/** the fist on his HIP (the smug "hands on hips"): the fist at the side of his waist, OUTSIDE the body line, the elbow wide */
const hipArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.085 * UM, S[1] + 0.35 * UM, 0.0], [sd, -0.1, 0.05], handP("fist", sd, false), { ha: sd > 0 ? Math.PI + 0.45 : Math.PI - 0.45 });
/** THE POINT (his RIGHT hand, sd -1; QA A3): a side-ish 3/4 point OUT at his right side (screen-left) at chin height, the INDEX straight
 *  on a diagonal toward the image centre (slightly down, pitched a little toward the lens: its full length reads), the other three fingers
 *  CURLED, the THUMB up along the top of the fist (visible), the back of the hand three-quarters to the lens */
const POINT_H = (): HandP => {
  const H = handP("point", -1, false);
  return { ...H, tw: -0.3, pt: 0.95, D: 110, fi: [[-0.05, 0, 0.02, 0.01], [0.03, 1.6, 1.85, 1.0], [0.07, 1.62, 1.85, 1.0], [0.13, 1.58, 1.8, 0.95]], thM: [-24, -15, 0], thT: [-31, -26, 2] } as HandP;
};
const POINT_HA = 2.1;
const pointArm = (J: Proj, S: P2): ArmX => arm3(J, S, [S[0] - 0.22 * UM, S[1] - 0.1 * UM, 0.4 * UM], [-1, 0.6, -0.2], POINT_H(), { ha: POINT_HA });
/** the relaxed OPEN hand low OUT at his right side (the waypoint between the temple and the point): fingers down-out, never up */
const MID_HA = -2.55;
const lowOutArm = (J: Proj, S: P2): ArmX => arm3(J, S, [S[0] - 0.3 * UM, S[1] + 0.3 * UM, 0.1 * UM], [-1, 0.35, -0.3], handP("rest", -1, false), { ha: MID_HA });
/** shot 1 RIGHT arm: temple -> low out at the side -> THE POINT (54-61) ... back (82-91) the same way. Hands blend per joint, every
 *  finger together: clutch -> relaxed -> FIST -> point (out) / point -> FIST -> relaxed -> clutch (back): never a lone raised finger */
const shot1Right = (J: Proj, S: P2, T0: ArmX, f: number): { A: ArmX; front: boolean } => {
  const P1 = pointArm(J, S), M = lowOutArm(J, S), fistH = { ...handP("fist", -1, false), tw: -0.3 } as HandP, restH = handP("rest", -1, false);
  // u: 0 = temple .. 1 = the point
  const u = f < 70 ? cl01((f - 54) / 7) : 1 - cl01((f - 82) / 9);
  if (u <= 0) return { A: T0, front: false };
  if (u >= 1) return { A: safeTurn(P1, 1, true), front: true };
  let A = u < 0.5 ? mixArmS(T0, M, sm(u / 0.5)) : mixArmS(M, P1, sm((u - 0.5) / 0.5));
  // the hand (per joint, all fingers together): temple clutch .. relaxed (u .45) .. fist (u .75) .. point (u 1, index opens LAST, already aimed)
  let H: HandP;
  if (u < 0.45) H = mixHand(T0.H, restH, sm(u / 0.45));
  else if (u < 0.75) H = mixHand(restH, fistH, sm((u - 0.45) / 0.3));
  else H = mixHand(fistH, P1.H, sm((u - 0.75) / 0.25));
  A = { ...A, H: { ...H, D: lerp(1400, 110, sm(u)) } };
  return { A: safeTurn(A, 1, u > 0.75), front: u > 0.3 };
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
/** the depth (units) at which a hand reaching the card point P from shoulder S is in comfortable reach (the screen point stays EXACT) */
const reachZ = (J: Proj, S: P2, P: P2, zWant: number, Lr = L_UP + L_FORE): number => {
  const ok = (z: number) => { const Q = J.un(P, z); return Math.hypot(Q[0] - S[0], Q[1] - S[1], Q[2]) <= 0.93 * Lr; };
  const z = Math.max(-0.25 * UM, Math.min(0.35 * UM, zWant));
  if (ok(z)) return z;
  for (let i = 1; i <= 16; i++) { const zz = z + (0.3 * UM - z) * (i / 16); if (ok(zz)) return zz; }
  return 0.3 * UM;
};
type V3u3 = [number, number, number];
/** a fist / grip with its palm centre ON world point X (screen-exact) */
const gripOn = (J: Proj, S: P2, sd: -1 | 1, X: V3, ha: number, H: HandP, pole: V3u3 = [sd, 0.4, -0.3]): ArmX => {
  const w = J.w3(X), P = J.pr(w), z = reachZ(J, S, P, w[2]);
  return armOnto(J, S, P, z, [0, -PALM_C], ha, H, pole);
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2, sy = 1): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K * sy], hc, tilt);

// ======================================================================================================================
// THE GUM PACK (in his LEFT grip, shot 3): a plain mint-green pack, a white stripe, two pink pellets peeking out of its open end; NO logo
// ======================================================================================================================
const PACK_W = 0.12 * UM, PACK_H = 0.07 * UM;
const packUnder = (shake: number) => (p: Pen) => {
  local(p, 0, -PALM_C, -Math.PI / 2 + 0.12 * shake, () => {
    const w = PACK_W, h = PACK_H, r = 0.012 * UM;
    const box: P2[] = [];
    for (const [cx, cy, a0] of [[w / 2 - r, -h / 2 + r, -90], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180]] as [number, number, number][]) for (let i = 0; i <= 4; i++) { const a = ((a0 + i * 22.5) * Math.PI) / 180; box.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    p.poly(box, EW_PAL.gumPack, 0);
    p.clip(box, () => {
      p.poly([[-w / 2, -h * 0.12], [w / 2, -h * 0.12], [w / 2, h * 0.14], [-w / 2, h * 0.14]], EW_PAL.gumStripe, 0);
      p.poly([[-w / 2, h * 0.28], [w / 2, h * 0.28], [w / 2, h / 2], [-w / 2, h / 2]], EW_PAL.gumPackDk, 0);
      p.ell(-w * 0.3, -h * 0.32, w * 0.16, h * 0.08, rgba(WHITE, 0.45), 0);
    });
    p.poly(box, null, 4.5);
    // the open end (local -x = toward the fingertips' side: up on screen when held): two round pink pellets
    for (const [x, y] of [[-w / 2 - 2, -h * 0.18], [-w / 2 - 4, h * 0.16]] as P2[]) { p.ell(x, y, 0.014 * UM, 0.012 * UM, EW_PAL.gum, 3.2); p.ell(x - 2, y - 2, 3, 2, rgba(WHITE, 0.7), 0); }
  });
};

// ======================================================================================================================
// THE FACE TRACKS
// ======================================================================================================================
type Subj = "lens" | "pantry" | "pack" | "pellet";
type Face = {
  look: Subj; lm: number; lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; mS: number;
  blush: number; bulge: number; shut: number; tilt: number; iris: number; glisten: number;
};
const BASE: Face = { look: "lens", lm: 0, lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", mS: 1, blush: 0, bulge: 0, shut: 0, tilt: 0, iris: 1, glisten: 0 };
const fc = (o: Partial<Face>): Face => ({ ...BASE, ...o });
/** THE HOOK (frame 0 == 743): ANNOYED at the lens: brows knitted + down, eyes narrowed, a tight flat mouth */
const ANNOY = fc({ top: 0.34, bot: 0.12, brow: [17, -3], mouth: "tight", mS: 1.18, iris: 0.92 });
/** "Try this": a KNOWING look: one brow up (screen-left), a smirk, eyes on the lens */
const KNOW = fc({ top: 0.14, bot: 0.06, brow: [-5, -9], asym: 13, mouth: "smirk", mS: 1.08 });
const SNAP = fc({ look: "pantry", lm: 1, brow: [-14, -16], bulge: 0.35, mouth: "ooh", mS: 0.9 });
const AWE = fc({ look: "pack", lm: 0.9, ly: -0.05, brow: [-22, -22], bulge: 0.6, mouth: "ooh", mS: 1.4, blush: 0.35, glisten: 1 });
const SLY = fc({ look: "pack", lm: 0.95, top: 0.22, brow: [9, -10], asym: 12, mouth: "smirk", mS: 1.12, blush: 0.2 });
const WAIT = fc({ look: "pellet", lm: 1, brow: [-18, -18], bulge: 0.45 });
const CATCH = fc({ look: "lens", lm: 0, brow: [-24, -24], bulge: 0.75 });
const WIND = fc({ look: "lens", top: 0.2, brow: [8, -10], bulge: 0.1 });
const CHOMP = fc({ shut: 1, brow: [15, -6], blush: 0.5, tilt: 0.03 });
const BLISS = fc({ top: 0.48, bot: 0.12, brow: [-10, -14], blush: 0.45, tilt: -0.02 });
/** THE MEME "THE SMUG CHEW": heavy half-lids, his LEFT brow (screen-right) cocked high, the other low, the head tipped back */
const MEME = fc({ top: 0.56, bot: 0.1, brow: [-2, -4], asym: -24, blush: 0.25, tilt: -0.06, iris: 0.95 });
const GRIN = fc({ top: 0.08, brow: [-12, -14], asym: 6, blush: 0.38, tilt: -0.03 });
/** [arrival frame, face, transition frames (default 6)] */
type FK = [number, Face, number?];
const TRACKS: Record<number, FK[]> = {
  1: [[0, ANNOY], [56, ANNOY], [60, KNOW, 4], [82, KNOW], [89, ANNOY, 6]],
  3: [[330, ANNOY], [350, ANNOY], [353, SNAP, 3], [359, AWE, 4], [377, SLY, 6], [389, SLY], [392, WAIT, 3], [399, CATCH, 2], [404, WIND, 4], [407, CHOMP, 2], [416, BLISS, 8]],
  5: [[593, MEME], [648, MEME], [660, GRIN, 10], [714, GRIN], [732, ANNOY, 16]],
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
  h.mouthS = L("mS"); h.blush = L("blush"); h.bulge = L("bulge"); h.R = IRIS_N * L("iris");
  h.shut = L("shut") > 0.5 ? 1 : 0;
  // a different mouth SWAPS in a narrow band of the face blend (never a long double-exposed crossfade: glow QA B12)
  const mk = u < 0.5 ? 0 : 1;
  if (a.mouth === b.mouth || mk < 0.01) { h.mouth = a.mouth; h.mouthB = undefined; }
  else if (mk > 0.99) { h.mouth = b.mouth; h.mouthB = undefined; }
  else { h.mouth = a.mouth; h.mouthB = b.mouth; h.mouthK = mk; }
  s.headTilt = L("tilt");
  s.glisten = L("glisten");
};

// ======================================================================================================================
// THE CHEW MOUTH (drawn ON the head card right after the head, head-local: the nb mouth is switched off while it shows)
// ======================================================================================================================
type ChewS = { open: number; side: number; smile: number; pucker: number; gum: number; snap: number };
const NO_MOUTH = "none" as Mouth;
const chewMouth = (p: Pen, c: ChewS) => {
  const a = B_A, mx = c.side * 9, my = 0.45 * a + 2;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (c.pucker > 0.02) {
    // PUCKERED lips (blowing the bubble): a small round rose ring, a dark centre
    alpha(p, cl01(c.pucker * 1.6), () => {
      p.ell(mx, my + 4, 13, 11, "#ff8a96", 4.8);
      p.ell(mx, my + 4.5, 5.5, 4.5, MOUTH_C, 0);
      p.ell(mx - 4, my, 3.4, 2.2, rgba(WHITE, 0.6), 0);
    });
    if (c.pucker > 0.6) return;
  }
  const o = cl01(c.open), wHalf = 27 - 6 * o + 7 * c.smile;
  if (o < 0.07) {
    // closed: a pressed smile that curls up on the chewing side + a gum bump crease in that cheek
    const up = 6 + 9 * c.smile, sd = c.side >= 0 ? 1 : -1;
    p.stroke(thru([mx - wHalf, my - up * (sd < 0 ? 1.25 : 0.7)], [mx, my + 6 + 5 * c.smile], [mx + wHalf, my - up * (sd > 0 ? 1.25 : 0.7)], 10), 7, INK);
    for (const s2 of [-1, 1]) p.arc(mx + s2 * (wHalf + 3), my - up * 0.8, 4, 5, s2 < 0 ? 90 : 270, s2 < 0 ? 270 : 450, 3, INK);
    const ck = Math.abs(c.side);
    if (ck > 0.15) alpha(p, cl01((ck - 0.15) * 2), () => p.arc(mx + sd * (wHalf + 18), my - 14, 9, 13, sd > 0 ? 300 : 120, sd > 0 ? 400 : 220, 3.6, rgba(INK, 0.55)));
    return;
  }
  // open: a dark rounded mouth (top lip arc + a deep chin-ward bowl), the upper teeth, the round PINK gum inside (never a tongue)
  const ht = 4 + 40 * o, top = my - 3 - 4 * c.smile, bot = top + ht;
  const shape: P2[] = [...thru([mx - wHalf, top], [mx, top - 4 * c.smile + 2], [mx + wHalf, top], 10), ...thru([mx + wHalf, top], [mx + wHalf * 0.55, bot], [mx - wHalf * 0.55, bot], 10).slice(1), ...thru([mx - wHalf * 0.55, bot], [mx - wHalf, top + ht * 0.35], [mx - wHalf, top], 6).slice(1)];
  p.poly(shape, MOUTH_C, 0);
  p.clip(shape, () => {
    p.poly([[mx - wHalf, top - 2], [mx + wHalf, top - 2], [mx + wHalf, top + 6.5], [mx - wHalf, top + 6.5]], WHITE, 0);
    p.stroke([[mx - wHalf, top + 6.5], [mx + wHalf, top + 6.5]], 1.8, rgba(INK, 0.5));
    if (c.gum > 0.02) {
      const r = (6 + 9 * o) * c.gum, gy = bot - r * 0.85 + 2 * c.snap;
      p.ell(mx + c.side * 5, gy, r * 1.15, r, EW_PAL.gum, 2.8);
      p.ell(mx + c.side * 5 - r * 0.4, gy - r * 0.4, r * 0.35, r * 0.22, rgba(WHITE, 0.75), 0);
    }
  });
  p.poly(shape, null, 5.5);
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; sy: number; signC?: P2; pack?: P2; key: unknown[] };
const finish = (K: Card, J: Proj, st: RlBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2; pack?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.44 * UM], [hc[0] - 0.36 * UM, hc[1]], [hc[0] + 0.36 * UM, hc[1] + 0.2 * UM], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.18 * UM, A.W[1]], [A.W[0] - 0.18 * UM, A.W[1]], [A.W[0], A.W[1] - 0.2 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, sy: st.headSY ?? 1, key, ...o };
};
/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze off-axis) */
const faceCard = (O: V3, id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
const SIGN_K = 1.0, SIGN_GX = 0.27, SIGN_GY = 1.12, SIGN_DX = 0.04, SIGN_DY = 0.6;
/** the twitch envelope of his LEFT eye (loop-safe: the hook's flutter on every 2nd beat) */
const twitchOf = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return hookAt(id, t).twitch;
  if (id === 3) return notesAt(id, t).twitch * (1 - ramp(f, 350, 4));
  if (id === 5) return notesAt(id, t).twitch * endAt(id, t).annoy;
  return 0;
};

const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t), O = beanAt(id, t);
  const K = faceCard(O, id, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Tn = turnAt(id, t), Ch = chewAt(id, t), Me = memeAt(id, t);
  // ---- the body: breathing, the judder, the hops ----
  const pump = id === 1 ? Hk.pump : id === 5 ? E.pump : id === 3 ? cycSin(f) * (1 - ramp(f, 352, 8)) : 0;
  let hop = 0, lean = 0, headDy = 0.006 * UM * pump, tiltX = 0;
  if (id === 1) {
    tiltX = 0.07 * Hk.judder * Math.sin((f - 32) * 1.7);
    headDy -= 0.012 * UM * Hk.judder;
  }
  if (id === 3) {
    hop = 0.025 * bump(f, 405, 8) + 0.012 * bump(f, 352, 7);
    lean = 0.1 * ramp(f, 344, 5) * (1 - ramp(f, 353, 6)) + 0.07 * (ramp(f, 360, 4) * (1 - ramp(f, 368, 6)));
  }
  if (id === 5) hop = 0.012 * bump(f, 648, 10);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], B = bodyPts(pelvis, lean), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const s: RlBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1),
    layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso,
  };
  let signC: P2 | undefined, pack: P2 | undefined;
  const extra: P2[] = [];
  const key: unknown[] = [];
  // ---- the CHEW (the jaw, the side shift, the head stretch, the cheeks) ----
  let chew: ChewS | null = null, sy = 1, puff = 0;
  if (id === 3 && f >= 389) {
    // wait open for the pellet (390-399) -> GULP 399 -> wind up (400-405) -> THE CHOMP 407 (slam shut) -> chewing on the beat
    const wait = ramp(f, 389, 3) * (1 - ramp(f, 397.5, 1.5)), wind = ramp(f, 400, 4) * (1 - ramp(f, 406, 1)), slam = f >= 406.5 ? 1 : 0;
    const ph = ((((f * 48) / 743) % 1) + 1) % 1, base = f >= 409 ? Ch.on * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph)) * 0.8 : 0;
    const settle = ramp(f, 409, 5);
    const open = Math.max(0.85 * wait, wind, 0.3 * bump(f, 398, 4), base * settle);
    const big = slam * Ch.big;
    sy = 1 + 0.07 * open - 0.1 * big + 0.035 * Math.sin(Math.max(0, f - 407) * 0.9) * big;
    puff = 0.72 * big + 0.12 * (1 - open) * settle * Ch.on;
    chew = { open, side: 0, smile: f >= 412 ? 0.55 * Tn.relief : 0, pucker: 0, gum: f >= 399 ? 1 : 0, snap: 0 };
  }
  if (id === 5 && f < 724) {
    const blow = ramp(f, 596, 4) * (1 - ramp(f, 619, 1.5)), on = Ch.on, open = Ch.jaw * 0.85;
    sy = 1 + 0.06 * open;
    puff = 0.1 * on * (1 - open) + 0.22 * blow + 0.2 * bump(f, 619, 7);
    chew = { open, side: Ch.side, smile: lerp(0.15, 0.85, ramp(f, 652, 10)) * (1 - E.annoy), pucker: blow, gum: 1, snap: bump(f, 619, 8) };
  }
  if (chew) key.push(Math.round(chew.open * 40), Math.round(chew.side * 20), Math.round(chew.smile * 20), Math.round(chew.pucker * 20), Math.round(chew.snap * 10));
  headDy += (sy - 1) * 0.85 * HR;
  s.headSY = sy;
  const hc0: P2 = [B.head[0], B.head[1] + headDy];

  // ---- the ARMS ----
  if (id === 1) {
    s.armL = templeArm(J, B.shL, 1, hc0, Hk.pump); s.layerL = "top";
    // the RIGHT hand: temple -> low OUT at his side -> THE POINT (55-62) -> back the same way (82-91)
    const T0 = templeArm(J, B.shR, -1, hc0, Hk.pump), R = shot1Right(J, B.shR, T0, f);
    s.armR = R.A; s.layerR = R.front ? "front" : "top";
  } else if (id === 3) {
    const Pn = pantryAt(id, t), gripH = handP("grip", 1, false), fistH = handP("fist", 1, false);
    // RIGHT: temple -> awe palm (351-358) -> down OUT at his side (380-392)
    const tR = templeArm(J, B.shR, -1, hc0, pump), aR = aweArm(J, B.shR, -1, sm(Tn.awe)), rR = restArm(J, B.shR, -1);
    let armR = mixArmS(tR, aR, ramp(f, 351, 7));
    armR = mixArmS(armR, rR, ramp(f, 380, 12));
    s.armR = safeTurn(armR, 1); s.layerR = f < 354 ? "top" : "front";
    // LEFT: temple -> the KNOB (342-349, fist ON pantryAt.handle) -> rides the yank -> lets go 354 -> awe palm -> the PACK (361-366: ON
    // pantryAt.gum) -> carry to chest height at his left side (368-376) -> the SHAKE (384-390) -> holds it at his side
    const tL = templeArm(J, B.shL, 1, hc0, pump);
    const relF = 353, onKnob = gripOn(J, B.shL, 1, pantryAt(id, Math.min(f, relF) / FPS).handle, Math.PI / 2 + 0.1, mixHand(gripH, fistH, 0.5), [1, 0.35, -0.3]);
    const aL = aweArm(J, B.shL, 1, sm(Tn.awe));
    const onPack = gripOn(J, B.shL, 1, Pn.gum, 0.35, mixHand({ ...handP("open", 1, false), tw: 0.25 }, gripH, ramp(f, 364, 3)), [1, 0.35, -0.3]);
    const chest: T3 = [B.shL[0] + 0.2 * UM, B.shL[1] + 0.08 * UM, 0.24 * UM];   // (QA B6) real chest height, beside his left shoulder
    const shk = f >= 384 && f < 391 ? (Math.floor((f - 384) / 2) % 2 ? 1 : -1) * Math.sin(Math.PI * cl01((f - 384) / 6.5)) : 0;
    const held = arm3(J, B.shL, [chest[0], chest[1] - 0.035 * UM * shk, chest[2]], [1, 0.45, -0.3], gripH, { ha: 0.25 + 0.3 * shk });
    let armL: ArmX;
    if (f < 352) armL = mixArmS(tL, onKnob, ramp(f, 342, 7));
    else if (f < 361) armL = mixArmS(onKnob, aL, ramp(f, relF - 0.5, 3.5));   // (QA B5) lets go as the door flies: an eased bend, never a locked straight arm
    else if (f < 368) armL = mixArmS(aL, onPack, ramp(f, 361, 5));
    else armL = mixArmS(onPack, held, ramp(f, 368, 8));
    const hasPack = f >= 368;
    if (hasPack) armL = { ...armL, under: packUnder(shk) };
    s.armL = safeTurn(armL, 1); s.layerL = f < 344 ? "top" : "front";
    if (hasPack) { pack = palmOf(s.armL); key.push(Math.round(shk * 10)); }
  } else if (id === 5) {
    const host = sm(E.host);
    // RIGHT: fist on his hip (the meme) -> the temple (714-734)
    const hipR = hipArm(J, B.shR, -1), tR = templeArm(J, B.shR, -1, hc0, E.pump);
    s.armR = safeTurn(mixArmS(hipR, tR, host), 1); s.layerR = host > 0.75 ? "top" : "front";
    // LEFT: fist on his hip -> THE FOLLOW sign high beside his head (644-653, landing ON "Follow" 653, screen-right) -> after the poof -> the temple (714-734)
    const hipL = hipArm(J, B.shL, 1), up = sm((f - 644) / 9), G0p = palmOf(hipL), G0: T3 = [G0p[0], G0p[1], 0];
    const Sg: T3 = [300 + SIGN_GX * UM, 975 - SIGN_GY * UM, 0.1 * UM];
    const Tq = viaSide(B.shL, 1, G0, Sg, up, 0.4);
    const gUp = armOnto(J, B.shL, [Tq[0], Tq[1]], Tq[2], [0, -PALM_C], lerp(Math.PI + 0.45, 0.04, up), mixHand(handP("fist", 1, false), handP("grip", 1, false), up), [1, 0.5, -0.4]);
    const armUp = f < 644 ? hipL : gUp;
    const tL = templeArm(J, B.shL, 1, hc0, E.pump);
    s.armL = safeTurn(mixArmS(armUp, tL, host), 1); s.layerL = host > 0.75 ? "top" : "front";
    // THE POOF: the whole sign shrinks uniformly (700-705.5) inside fx's puffs; the board rides up the pole on the rise
    const ks = 1 - sm(cl01((f - 700) / 5.5));
    if (f < 706 && E.sign > 0.001) {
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
    if (q === "pantry") T = J.pr(J.w3(pantryAt(id, t).bulb));
    else if (q === "pack") T = pack ?? J.pr(J.w3(pantryAt(id, t).gum));
    else if (q === "pellet") { const u = cl01((f - 390) / 9), A = pack ?? J.pr(J.w3(pantryAt(id, t).gum)); T = [lerp(A[0], hc0[0], u), lerp(A[1], hc0[1], u) - 0.3 * UM * Math.sin(Math.PI * u)]; }
    if (!T) return [0, 0];
    const dx = T[0] - hc0[0], dy = T[1] - hc0[1], dl = Math.hypot(dx, dy) || 1;
    return [dx / dl, dy / dl];
  };
  applyFace(h, s, faceAt(id, fi), aim);
  if (chew) { h.mouth = NO_MOUTH; h.mouthB = undefined; }
  s.headTilt += tiltX;
  // THE TWITCH: his LEFT eye (screen-right) jumps + flutter ticks
  const tw = twitchOf(id, t);
  if (tw > 0.02) { h.twitchE = tw > 0.45 ? 1 : 0; h.tick = cl01(tw * 1.6); }
  if (id === 5) {
    // the meme brow wiggle after the pop + the wink on "facts" 693
    const d = Math.max(0, f - 619);
    h.browAsym = (h.browAsym ?? 0) - 10 * Me.meme * Math.sin(d * 0.8) * cl01(d / 2) * Math.exp(-d / 10);
    if (E.wink > 0.02) h.wink = Math.min(1, 1.5 * Math.sin(Math.PI * cl01((f - 689) / 15)));
  }
  h.cheeks = 0; h.puff = puff;
  if (chew) {
    const ch = chew, tiltNow = s.headTilt, syNow = sy;
    s.overHead = { kind: "draw", draw: (p) => { const Bq = bodyPts(s.pelvis, s.lean), hc: P2 = [Bq.head[0], Bq.head[1] + (s.headDy ?? 0)]; local(p, hc[0], hc[1], tiltNow, () => chewMouth(p, ch), HEAD_K, HEAD_K * syNow); } };
  }
  s.headDy = headDy;
  key.push(Math.round(sy * 200), Math.round(puff * 40), Math.round(tw * 10));
  return finish(K, J, s, key, extra, { signC, pack });
};
/** THE FOLLOW SIGN (5): the board beside + ABOVE his head (screen-right), the pole held high in his LEFT fist */
const smallSign = (p: Pen, c: P2, grip: P2, k: number, ks: number, pop: number) => {
  const g = p.g;
  if (k < 0.02 || ks < 0.02) return;
  const top: P2 = [lerp(grip[0], c[0], k * ks), lerp(grip[1], c[1], k * ks)], pw = Math.min(1, ks * 1.5);   // (QA C19) the pole shrinks with the board
  g.lineCap = "butt"; p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], (0.022 * UM + 9) * pw, INK); p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM * pw, "#c8925a"); g.lineCap = "round";
  const kk = SIGN_K * Math.min(k, ks) * Math.max(1, pop), px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(top[0], top[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 5;
const PLAN_CACHE = new Map<string, Plan>();
const planAt = (id: number, t: number) => {
  const k = `${id}|${t.toFixed(5)}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, camOf(id, F(t)).C, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return ewCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y], P.sy));
};
/** BEAN's MOUTH centre (world, the drawn lips: the pellet's target + the meme bubble's origin); story MOUTH_OFF is the rough version */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), MOUTH_OFF[0], 1.28 + MOUTH_OFF[1], MOUTH_OFF[2]);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A + 4], P.sy));
};
/** a head-local point of BEAN (head units: B_A = the radius; x screen-right, y down) -> world, on his drawn card */
export const headPtAt = (id: number, t: number, v: P2): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, v, P.sy));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, EYE_Y], P.sy));
};
/** BEAN's CHEEK centres (world): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const cheekAt = (id: number, t: number, side: "R" | "L"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), side === "R" ? -0.1 : 0.1, 1.22, 0.05);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [(side === "R" ? -0.62 : 0.62) * B_A, 0.42 * B_A], P.sy));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** (fx) THE GUM PACK's open end in his LEFT grip (world, shot 3 from 368; the pellet hops out of it), null otherwise */
export const packAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const P = planAt(id, t);
  if (!P.pack) return null;
  return unitW(P.K, [P.pack[0], P.pack[1] - 0.075 * UM]);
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
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: s.mid ? 1 : 0, preL: s.preL ? 1 : 0, overHead: s.overHead ? 1 : 0, x: Pl.key };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => rlBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  ewChars(out, B, id, t, C);
  return out;
};
