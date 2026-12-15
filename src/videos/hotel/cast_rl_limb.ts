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
import { Pen, INK } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { P2, rgba, local, thru, mixP, rrect, ellPts, WHITE, cl01, lerp, INKS } from "./cast_kit";
import { SKIN_B, TEE, STRIPE, JOG, JOG_DK, SHOE, SOCK_R } from "./cast_bean";
import { TnHandP, tnHandP, mixTn, tnHand, HANDS, TnName } from "./cast_tn_hand";
import { Held, drawHeld } from "./cast_tn_props";
import { PALM_M, UPPER_M, FOREARM_M, HAND_M, SHOULDER_Y, SHOULDER_HW, HIP_Y, HIP_HW, ANKLE_Y, FOOT_M, FIST_D, RL_PAL, TIPTOE_DY } from "./story";

export type V3u = [number, number, number];
/** BEAN's card scale (card unit -> metres = SU * BEAN_SC) */
export const BEAN_SC = 0.98;
/** units per metre */
export const UM = 1 / (SU * BEAN_SC);
/** a body point in metres (x right of his centre line, y up from his soles) -> card units */
export const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export const L_UP = UPPER_M * UM, L_FORE = FOREARM_M * UM, L_HAND = HAND_M * UM, L_FOOT = FOOT_M * UM, FIST_U = FIST_D * UM;
export const L_THIGH = 0.25 * UM, L_SHIN = (HIP_Y - ANKLE_Y - 0.25) * UM;
export const SH_R = mU(-SHOULDER_HW, SHOULDER_Y), SH_L = mU(SHOULDER_HW, SHOULDER_Y);
export const HIP_R = mU(-HIP_HW, HIP_Y), HIP_L = mU(HIP_HW, HIP_Y);
/** the one arm width + ink weight (units) */
export const ARM_W = 0.074 * UM, INK_W = 4.6, LEG_W = 0.118 * UM;
const SHD = "#7a3a6a";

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
const dirOf = (an: number): P2 => [Math.sin(an), -Math.cos(an)];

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
export const handP = (n: HandName, side: -1 | 1, palm = true): HandP => tnHandP(n, side, palm);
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
/** the open hand's middle fingertip (units) */
export const tipOf = (A: ArmS): P2 => handPt(A, [0, -L_HAND]);
/** the palm / fist centre (units) */
export const palmOf = (A: ArmS): P2 => handPt(A, [0, -PALM_C]);
export const rlArm = (p: Pen, A: ArmS, part: "all" | "arm" | "hand" = "all") => {
  const skin = A.skin ?? SKIN_B, S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]];
  const an = handAng(A);
  if (part !== "hand") {
    // one continuous arm: a soft curve through the elbow, constant width, the same ink
    const curve = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
    p.g.lineCap = "round"; p.g.lineJoin = "round";
    // (QA fix A2) the arm keeps its TRUE width in the close-up window cards (inkScaled thins every lineWidth: undo it for the body)
    const aw = ARM_W / INKS.k;
    p.stroke(curve, aw + 2 * INK_W, INK); p.stroke(curve, aw, skin);
    // a soft shade along the underside of the forearm (the light is up-left)
    p.stroke(curve.slice(Math.floor(curve.length * 0.55)).map(([x, y]) => [x + 4, y + 5] as P2), aw * 0.3, rgba(SHD, 0.12));
    if (A.sleeve !== false) {
      // the short-sleeve cap: a fat striped tee cuff over the shoulder, ~40 % down the upper arm (its length on screen follows the arm's
      // own foreshortening, so a point at the lens shortens it too)
      // (QA fix A2) cw = the TRUE sleeve width (geometry: the stripe + hem span it); its stroke width undoes the ink scale
      const k = A.sleeveK ?? 0.42, e = mixP(S, E, k), cw = ARM_W + 15, cloth = A.cloth ?? TEE;
      p.stroke([S, e], cw / INKS.k + 2 * INK_W, INK); p.stroke([S, e], cw / INKS.k, cloth);
      const dx = e[0] - S[0], dy = e[1] - S[1], dl = Math.hypot(dx, dy) || 1, nn: P2 = [-dy / dl, dx / dl], m = mixP(S, e, 0.58);
      if (dl > 6) p.stroke([[m[0] + nn[0] * cw * 0.47, m[1] + nn[1] * cw * 0.47], [m[0] - nn[0] * cw * 0.47, m[1] - nn[1] * cw * 0.47]], Math.min(12, dl * 0.4) / INKS.k, rgba(A.stripe ?? STRIPE, 0.95));
      // the cuff hem
      if (dl > 4) { const h0: P2 = [e[0] + nn[0] * cw * 0.5, e[1] + nn[1] * cw * 0.5], h1: P2 = [e[0] - nn[0] * cw * 0.5, e[1] - nn[1] * cw * 0.5]; p.stroke([h0, h1], 3, rgba(INK, 0.55)); }
    }
  }
  if (part !== "arm") {
    local(p, W[0], W[1], an, () => {
      if (A.under) A.under(p, A);
      drawHeld(p, A.held, "under");
      tnHand(p, A.H, { skin, glowMid: A.glowMid });
      drawHeld(p, A.held, "over");
    }, A.hk ?? 1);
    // the forearm flows into the hand: an ink-free skin bridge over the wrist seam (only where the hand is not a front fist / you point)
    if (A.H.curl < 0.6 && A.H.you < 0.1 && A.bridge !== "none") {
      const v = dirOf(an), k = A.hk ?? 1;
      if (A.bridge === "short") {
        const g = p.g; g.save(); g.lineCap = "butt"; g.strokeStyle = skin; g.lineWidth = ARM_W / INKS.k - 2;
        g.beginPath(); g.moveTo(W[0] - v[0] * 12 * k, W[1] - v[1] * 12 * k); g.lineTo(W[0] + v[0] * 2.2 * k, W[1] + v[1] * 2.2 * k); g.stroke(); g.restore();
      }
      else p.stroke([[W[0] - v[0] * 8, W[1] - v[1] * 8], [W[0] + v[0] * 7, W[1] + v[1] * 7]], ARM_W / INKS.k - 2, skin);
    }
    // (Spare Part) the OVER layer after the bridge (THE TENDON on the wrist is never covered by the seam bridge)
    if (A.over) local(p, W[0], W[1], an, () => A.over!(p, A), A.hk ?? 1);
  }
};

// ======================================================================================================================
// LEGS + FEET (joggers; sneakers, or the white SOCK with the big toe out of a HOLE)
// ======================================================================================================================
export type FootS =
  | { kind: "shoe"; sd: number; rot?: number; heel?: number }
  | { kind: "sock"; heel: P2; toe: P2; wiggle: number; squash?: number }
  | { kind: "sockFront"; sd: number; rot?: number }
  | { kind: "none" };
export type LegS = { H: P2; K: P2; A: P2; foot: FootS };
/** the leg's knee for hip H + ankle A (exact thigh + shin lengths, bending toward `sd` (+1 = the knee goes screen-right / up)) */
export const solveLeg = (H: P2, A: P2, pole: V3u): [P2, P2] => { const [K, A2] = ik3([H[0], H[1], 0], [A[0], A[1], 0], L_THIGH, L_SHIN, pole); return [[K[0], K[1]], [A2[0], A2[1]]]; };
/** the sneaker's sole-line offset under the ankle (units): the sole bottom lands ON the ground at ANKLE_Y */
export const SHOE_DY = ANKLE_Y * UM - 10 * (L_FOOT / 104);
/** a sneaker (heel-ankle point c, pointing sd), length L_FOOT */
export const rlShoe = (p: Pen, c: P2, sd: number, rot = 0, heelUp = 0) => local(p, c[0], c[1], rot, () => {
  const k = L_FOOT / 104, g = p.g;
  // TIPTOE: the heel lifts about the ball of the foot (which stays on the ground: the card itself rose TIPTOE_DY)
  if (heelUp > 0.001) { g.translate(sd * 36 * k, 8 * k + TIPTOE_DY * UM * heelUp); g.rotate(sd * 0.62 * heelUp); g.translate(-sd * 36 * k, -8 * k); }
  local(p, 0, 0, 0, () => {
    const sh: P2[] = [[-36 * sd, 0], [-38 * sd, -30], [-10 * sd, -36], [30 * sd, -26], [58 * sd, -14], [62 * sd, 4], [-36 * sd, 4]];
    p.poly(sh, SHOE, 5); p.poly([[-38 * sd, -2], [64 * sd, -2], [64 * sd, 10], [-38 * sd, 10]], WHITE, 4.5);
    p.stroke([[0, -30], [14 * sd, -20]], 3.4, WHITE); p.stroke([[10 * sd, -33], [24 * sd, -22]], 3.4, WHITE);
    p.ell(-28 * sd, -40, 16, 9, SOCK_R, 4);
  }, k);
});
/** the white SOCK in PROFILE (heel -> toe tip EXACTLY: the bench contract), toes along the heel->toe direction, a red cuff stripe, a
 *  ragged HOLE at the front with the big toe poking out (wiggle: -1..1 bends it). Its sole lies on the heel->toe line. */
export const rlSock = (p: Pen, heel: P2, toe: P2, wiggle: number, squash = 0) => {
  const L = Math.hypot(toe[0] - heel[0], toe[1] - heel[1]) || 1, an = Math.atan2(toe[1] - heel[1], toe[0] - heel[0]);
  local(p, heel[0], heel[1], an, () => {
    // local: x along heel -> toe (0..L), y DOWN = into the sole... sole line at y 0, the foot rises toward -y
    const hk = 1 - 0.12 * squash, s = (x: number, y: number): P2 => [x, y * hk];
    const tipX = L - 13; // the sock's front; the big toe pokes out to L
    const sock: P2[] = [s(4, 0), s(tipX - 6, 0), s(tipX + 2, -5), s(tipX + 4, -14), s(tipX - 2, -24), s(tipX - 22, -30), s(L * 0.48, -36), s(L * 0.2, -40),
      s(10, -46), s(12, -78), s(-9, -82), s(-10, -44), s(-6, -16), s(-2, -2)]; // (QA fix C-gag) the heel's back ON the heel point
    // the sock is drawn with the toes toward +x. When the heel is on the RIGHT (toes screen-left) the local frame is rotated 180 deg, so
    // flip y to keep the sock upright.
    const up = Math.cos(an) < 0;
    const g = p.g; g.save(); if (up) g.scale(1, -1);
    p.poly(sock, RL_PAL.sock, 0);
    p.clip(sock, () => {
      p.poly([s(-30, -70), s(20, -70), s(20, -62), s(-30, -62)], RL_PAL.sockStripe, 0);
      p.poly([s(-30, -58), s(20, -58), s(20, -54), s(-30, -54)], RL_PAL.sockStripe, 0);
      p.ell(L * 0.3, -6 * hk, L * 0.6, 9, rgba("#b8b0c8", 0.35), 0);
      p.ell(-8, -10 * hk, 14, 10, rgba("#d8d0e0", 0.6), 0); // the heel patch
    });
    p.poly(sock, null, INK_W);
    // the HOLE at the front-top + THE BIG TOE poking out of it (wiggles)
    const hc = s(tipX - 4, -14);
    p.ell(hc[0], hc[1], 9, 11 * hk, "#3a2a3a", INK_W * 0.7);
    local(p, hc[0], hc[1], 0.35 * wiggle - 0.1, () => {
      const T: P2[] = [[-4, -8], [10, -10], [17, -5], [17, 4], [10, 8], [-4, 7]];
      p.poly(T, SKIN_B, INK_W * 0.9);
      p.ell(13, -2, 3.2, 4.2, "#ffe8ee", 2.2);
      p.stroke([[4, -7], [3, 6]], 2, rgba(INK, 0.35));
    });
    // two ragged threads round the hole
    p.stroke([[hc[0] - 9, hc[1] - 8 * hk], [hc[0] - 13, hc[1] - 13 * hk]], 2.4, rgba(INK, 0.8));
    p.stroke([[hc[0] - 3, hc[1] - 11 * hk], [hc[0] - 4, hc[1] - 17 * hk]], 2.4, rgba(INK, 0.8));
    g.restore();
  });
};
/** a jogger leg hip -> knee -> ankle + its foot */
export const rlLeg = (p: Pen, L: LegS, cloth = JOG, clothDk = JOG_DK) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  const curve = thru(L.H, L.K, L.A, 12);
  if (L.foot.kind === "sock") rlSock(p, L.foot.heel, L.foot.toe, L.foot.wiggle, L.foot.squash ?? 0);
  p.stroke(curve, LEG_W + 2 * 5, INK); p.stroke(curve, LEG_W, cloth);
  p.stroke(thru(mixP(L.H, L.K, 0.15), L.K, mixP(L.K, L.A, 0.7), 8).map(([x, y]) => [x + 9, y] as P2), 3, rgba(clothDk, 0.5));
  // the jogger cuff at the ankle
  const d: P2 = [L.A[0] - L.K[0], L.A[1] - L.K[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl], c = mixP(L.K, L.A, 0.9);
  p.stroke([[c[0] + n[0] * LEG_W * 0.52, c[1] + n[1] * LEG_W * 0.52], [c[0] - n[0] * LEG_W * 0.52, c[1] - n[1] * LEG_W * 0.52]], 9, clothDk);
  if (L.foot.kind === "shoe") rlShoe(p, [L.A[0], L.A[1] + SHOE_DY], L.foot.sd, L.foot.rot ?? 0, L.foot.heel ?? 0);
  if (L.foot.kind === "sockFront") local(p, L.A[0], L.A[1] + 0.05 * UM, L.foot.rot ?? 0, () => {
    const sd = L.foot.kind === "sockFront" ? L.foot.sd : 1, k = L_FOOT / 104;
    local(p, 0, 0, 0, () => { p.poly([[-34 * sd, 4], [-36 * sd, -30], [0, -36], [40 * sd, -24], [62 * sd, -8], [60 * sd, 6]], RL_PAL.sock, 5); p.poly([[-36 * sd, -24], [-6 * sd, -30], [-6 * sd, -22], [-36 * sd, -16]], RL_PAL.sockStripe, 0); }, k);
  });
};
/** ellipse helper re-export for callers */
export { ellPts };
