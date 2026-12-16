// OWNER: cast (agent c). THE LIMB LAW for "Human Ruler": BEAN's ONE limb renderer (arms, hands, legs, feet), used for EVERY BEAN pose in
// EVERY shot (the hook bands, the foot + forearm, the T-pose, the fist, the swoon, the FOLLOW grip, the loop).
//   * UNITS: BEAN card units (soles y 975, centre x 300; 1 unit = SU * BEAN_SC m). Metres convert ONCE here (UM units per metre).
//   * LENGTHS ARE CONTRACT (story BODY CONTRACT): L_UP (UPPER_M), L_FORE (FOREARM_M == FOOT_M), L_HAND (HAND_M: wrist -> middle fingertip),
//     the fist FIST_D across (== HEART_D), the shoulders SHOULDER_HW / SHOULDER_Y, the hips HIP_HW / HIP_Y, the legs (thigh + shin =
//     HIP_Y - ANKLE_Y). Arms are solved by 2-bone IK in 3D (x right, y DOWN, z TOWARD THE LENS, all in units) at EXACTLY these lengths and
//     drawn as their projection (x, y): arms never stretch, shrink or swap design; a point at the lens is the SAME arm foreshortened.
//   * ONE DESIGN: the striped-tee short-sleeve cap, a continuous peach arm of one width (ARM_W) from the sleeve to the wrist (a soft
//     rubber-hose bend through the elbow), ONE parametric hand (rlHand: curl / spread / thumb / index / you: open, splay, rest, flat, point,
//     point-at-you, fist (knuckles to the lens, FIST_D wide), grip) at ONE scale; joggers + blue sneakers, or the white SOCK with a HOLE
//     (the big toe out) in profile on the bench.
import { Pen } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { P2, ellPts, lerp } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { TnHandP, mixTn, tnHand, HANDS, TnName } from "./cast_tn_hand";
import { Held } from "./cast_tn_props";
import { PALM_M, UPPER_M, FOREARM_M, HAND_M, FOOT_M, FIST_D } from "./story";

export type V3u = [number, number, number];
/** BEAN's card scale (card unit -> metres = SU * BEAN_SC) */
export const BEAN_SC = 0.98;
/** units per metre */
export const UM = 1 / (SU * BEAN_SC);
export const L_UP = UPPER_M * UM, L_FORE = FOREARM_M * UM, L_HAND = HAND_M * UM, L_FOOT = FOOT_M * UM, FIST_U = FIST_D * UM;
/** the one arm width + ink weight (units) */
export const ARM_W = 0.074 * UM, INK_W = 4.6, LEG_W = 0.118 * UM;

// ---------------- 3D vector helpers (units) ----------------
const sub3 = (a: V3u, b: V3u): V3u => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a: V3u, b: V3u): V3u => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a: V3u, k: number): V3u => [a[0] * k, a[1] * k, a[2] * k];
const dot3 = (a: V3u, b: V3u) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len3 = (a: V3u) => Math.hypot(a[0], a[1], a[2]);
export const mix3u = (a: V3u, b: V3u, u: number): V3u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** 2-bone IK in 3D at EXACT lengths: the elbow (knee) for shoulder S, wrist target W (clamped to the reach: a limb never stretches),
 *  bending toward `pole` (a direction). Returns [elbow, wrist actually reached]. */
export const ik3 = (S: V3u, W: V3u, l1: number, l2: number, pole: V3u): [V3u, V3u] => {
  const D = sub3(W, S), d0 = len3(D) || 1e-6, d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(d0, l1 + l2 - 0.02)), u = mul3(D, 1 / d0);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let b = sub3(pole, mul3(u, dot3(pole, u)));
  const bl = len3(b);
  b = bl > 1e-6 ? mul3(b, 1 / bl) : [-u[1], u[0], 0];
  return [add3(add3(S, mul3(u, a)), mul3(b, h)), add3(S, mul3(u, d))];
};
/** the angle of a 2D direction in the hand convention (0 = up, + = toward screen-right) */
export const angOf = (a: P2, b: P2) => Math.atan2(b[0] - a[0], -(b[1] - a[1]));

// ======================================================================================================================
// THE HAND (local frame: the WRIST at 0,0, fingers toward -y; units). ONE parametric drawing:
//   curl   0 open .. 1 a FIST (four finger rolls side by side, knuckles up, FIST_U wide, the thumb across the front)
//   spread 0 fingers together .. 1 open .. 1.4 splayed (strain)
//   thumb  0 out at the side .. 1 wrapped across the front of the fist
//   index  0 .. 1 the index finger stays EXTENDED while the others curl (the point)
//   you    0 .. 1 that index comes AT the lens (foreshortened: a fat round fingertip + nail)
//   side   -1 his RIGHT hand (screen-left) / +1 his LEFT; palm: true = the palm faces the lens (the thumb toward his centre line)
// The middle fingertip of the open hand lands EXACTLY at L_HAND from the wrist; the fist's centre sits FIST_C from the wrist.
// ======================================================================================================================
export type HandP = TnHandP;
/** (Two Noses) THE HAND LAW: every hand is the ONE finger-level hand (cast_tn_hand tnHand); the old names map onto its poses */
export const HAND = HANDS;
export type HandName = TnName;
export const mixHand = (a: HandP, b: HandP, u: number): HandP => mixTn(a, b, u);
/** the fist / palm centre distance from the wrist (units, along the hand axis) */
export const PALM_C = 0.5 * PALM_M * UM + 1;
/** BEAN's hand (wrist-local): the finger-level hand */
export const rlHand = (p: Pen, H: HandP, skin = SKIN_B) => tnHand(p, H, { skin });

// ======================================================================================================================
// THE ARM (shoulder S, elbow E, wrist W in 3D units; drawn as the projection). Sleeve cap + one continuous bare arm + the hand.
// ======================================================================================================================
export type ArmS = {
  S: V3u; E: V3u; W: V3u; H: HandP;
  /** the hand axis on screen (rad, 0 = up); default = the forearm direction (+ ex) */ ha?: number; ex?: number;
  /** something drawn in the hand: before (under the fingers) / after (over them), hand-local (wrist at 0,0, fingers toward -y) */
  under?: (p: Pen, A?: ArmS) => void; over?: (p: Pen, A?: ArmS) => void;
  /** the sleeve: true = BEAN's striped tee cap */ sleeve?: boolean;
  /** the hand's perspective scale (a hand nearer the lens draws bigger) */ hk?: number;
  /** skin / sleeve colours (the artist reuses the renderer with his smock) */ skin?: string; cloth?: string; stripe?: string; sleeveK?: number;
  /** (Two Noses) a prop IN the hand (data: card keys stay exact) + the middle finger's highlight 0..1 */ held?: Held; glowMid?: number;
  /** (Spare Part) the wrist bridge: "short" = a butt-capped seam cover only (a palm-forward hand: the thumb + the heel of the palm stay clear) */ bridge?: "short" | "none";
};
/** the arm's elbow + wrist for a WRIST target (3D units) at exact lengths */
export const solveArm = (S: V3u, W: V3u, pole: V3u): [V3u, V3u] => ik3(S, W, L_UP, L_FORE, pole);
/** the 2D hand axis of an arm */
export const handAng = (A: ArmS): number => {
  if (A.ha !== undefined) return A.ha;
  const e: P2 = [A.E[0], A.E[1]], w: P2 = [A.W[0], A.W[1]];
  return angOf(e, w) + (A.ex ?? 0);
};
/** the hand-local point (x, y) of an arm -> card units */
export const handPt = (A: ArmS, q: P2): P2 => { const an = handAng(A), c = Math.cos(an), s = Math.sin(an), k = A.hk ?? 1; return [A.W[0] + k * (q[0] * c - q[1] * s), A.W[1] + k * (q[0] * s + q[1] * c)]; };
/** the palm / fist centre (units) */
export const palmOf = (A: ArmS): P2 => handPt(A, [0, -PALM_C]);

// ======================================================================================================================
// LEGS + FEET (joggers; sneakers, or the white SOCK with the big toe out of a HOLE)
// ======================================================================================================================
export type FootS =
  | { kind: "shoe"; sd: number; rot?: number; heel?: number }
  | { kind: "sock"; heel: P2; toe: P2; wiggle: number; squash?: number }
  | { kind: "sockFront"; sd: number; rot?: number }
  | { kind: "none" };
export type LegS = { H: P2; K: P2; A: P2; foot: FootS };
/** ellipse helper re-export for callers */
export { ellPts };
