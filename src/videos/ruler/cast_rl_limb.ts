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
import { P2, rgba, local, thru, mixP, rrect, ellPts, WHITE, cl01, lerp } from "./cast_kit";
import { SKIN_B, TEE, STRIPE, JOG, JOG_DK, SHOE, SOCK_R } from "./cast_bean";
import { UPPER_M, FOREARM_M, HAND_M, SHOULDER_Y, SHOULDER_HW, HIP_Y, HIP_HW, ANKLE_Y, FOOT_M, FIST_D, RL_PAL, TIPTOE_DY } from "./story";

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
export type HandP = { curl: number; spread: number; thumb: number; index: number; you: number; side: -1 | 1; palm: boolean; /** 0..1 the thumb stands straight out sideways (a thumbs-up when the hand lies flat) */ tup?: number };
export const HAND = {
  open: { curl: 0, spread: 1, thumb: 0, index: 0, you: 0 },
  splay: { curl: 0, spread: 1.4, thumb: 0, index: 0, you: 0 },
  rest: { curl: 0.32, spread: 0.3, thumb: 0.15, index: 0, you: 0 },
  flat: { curl: 0, spread: 0.12, thumb: 0.1, index: 0, you: 0 },
  fist: { curl: 1, spread: 0, thumb: 1, index: 0, you: 0 },
  point: { curl: 1, spread: 0, thumb: 1, index: 1, you: 0 },
  you: { curl: 1, spread: 0, thumb: 1, index: 1, you: 1 },
  grip: { curl: 1, spread: 0, thumb: 1, index: 0, you: 0 },
} as const;
export type HandName = keyof typeof HAND;
export const handP = (n: HandName, side: -1 | 1, palm = true): HandP => ({ ...HAND[n], side, palm });
export const mixHand = (a: HandP, b: HandP, u: number): HandP => (u <= 0 ? a : u >= 1 ? b : {
  curl: lerp(a.curl, b.curl, u), spread: lerp(a.spread, b.spread, u), thumb: lerp(a.thumb, b.thumb, u), index: lerp(a.index, b.index, u),
  you: lerp(a.you, b.you, u), side: b.side, palm: u < 0.5 ? a.palm : b.palm, tup: lerp(a.tup ?? 0, b.tup ?? 0, u),
});
/** the fist / palm centre distance from the wrist (units, along the hand axis) */
export const PALM_C = 0.047 * UM;
const FW = FIST_U;
/** a rounded capsule from B to T (half-widths wb, wt) with an ink rim + a soft shade on one side */
const capsule = (p: Pen, B: P2, T: P2, wb: number, wt: number, skin: string, ink = INK_W, shade = 0.16) => {
  const dx = T[0] - B[0], dy = T[1] - B[1], L = Math.hypot(dx, dy), d: P2 = L > 1e-6 ? [dx / L, dy / L] : [0, -1], n: P2 = [-d[1], d[0]];
  const pts: P2[] = [];
  // the back cap round B (angles 90..270 deg from the axis), then the front cap round T (-90..90)
  for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI; pts.push([B[0] + (d[0] * Math.cos(a) + n[0] * Math.sin(a)) * wb, B[1] + (d[1] * Math.cos(a) + n[1] * Math.sin(a)) * wb]); }
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI; pts.push([T[0] + (d[0] * Math.cos(a) + n[0] * Math.sin(a)) * wt, T[1] + (d[1] * Math.cos(a) + n[1] * Math.sin(a)) * wt]); }
  p.poly(pts, skin, 0);
  if (shade > 0) p.clip(pts, () => p.poly([[B[0] + n[0] * wb * 0.25, B[1] + n[1] * wb * 0.25], [B[0] + n[0] * wb * 3, B[1] + n[1] * wb * 3], [T[0] + n[0] * wt * 3 + d[0] * wt * 2, T[1] + n[1] * wt * 3 + d[1] * wt * 2], [T[0] + n[0] * wt * 0.25 + d[0] * wt * 2, T[1] + n[1] * wt * 0.25 + d[1] * wt * 2]], rgba(SHD, shade), 0));
  if (ink > 0) p.poly(pts, null, ink);
  return pts;
};
/** BEAN's hand (wrist-local). Draws in this order: palm block, fingers, thumb (each continuous in every parameter: no pops). */
export const rlHand = (p: Pen, H: HandP, skin = SKIN_B) => {
  const c = cl01(H.curl), ts = (H.side === -1 ? 1 : -1) * (H.palm ? 1 : -1), th = cl01(H.thumb), ix = cl01(H.index), yu = cl01(H.you);
  const g = p.g;
  g.save();
  // the palm / back block: an oval palm (open) -> the fist's rounded block (curl 1)
  const pw = lerp(23, FW / 2 - 1, c), ph = lerp(21, 20, c), pc = -lerp(PALM_C * 0.94, PALM_C * 0.82, c);
  const palm = rrect(-pw, pc - ph, pw, pc + ph, lerp(19, 13, c), 6);
  p.poly(palm, skin, 0);
  p.clip(palm, () => p.ell(ts * -8, pc + 10, pw * 0.9, ph * 0.8, rgba(SHD, 0.1), 0));
  p.poly(palm, null, INK_W);
  // the four fingers: index (thumb side) -> pinky. Open: upright sausages fanned by spread; curled: rolls standing on the block's top
  const sp = lerp(10, FW / 4 - 0.2, c), xs = [1.5, 0.5, -0.5, -1.5].map((k) => ts * k * sp), Lf = [24, 29.5, 27, 20.5], fan = [0.17, 0.055, -0.055, -0.17];
  const order = [3, 2, 1, 0];
  for (const i of order) {
    if (i === 0 && yu > 0.01 && ix > 0.5) continue; // the at-you index is drawn last (in front)
    const ci = i === 0 ? c * (1 - ix) : c;
    const w = lerp(5.6, FW / 8 + 0.6, ci), Lx = Lf[i] + (i === 0 ? 9 * ix * c : 0), a = ts * fan[i] * H.spread * (1 - ci);
    // open: an upright finger from its root on the palm; curled: a fat roll standing on the block (knuckle on top)
    const B0: P2 = [xs[i], -34 + Math.abs(xs[i]) * 0.12], T0: P2 = [B0[0] + Math.sin(a) * (Lx - w), B0[1] - Math.cos(a) * (Lx - w)];
    const Bf: P2 = [xs[i], pc - ph + 12], Tf: P2 = [xs[i], pc - ph - 2 + Math.abs(i - 1.5) * 1.2];
    const B = mixP(B0, Bf, ci), T = mixP(T0, Tf, ci);
    const cap = capsule(p, B, T, w, w, skin, INK_W, 0.14);
    if (ci > 0.55) p.clip(cap, () => p.stroke([[B[0] - w, (B[1] + T[1]) / 2 + 2], [B[0] + w, (B[1] + T[1]) / 2 + 2]], 2.2, rgba(INK, 0.45 * ci)));
    if (i === 0 && ix > 0.5 && c > 0.5) p.ell(T[0], T[1] + 2, 3, 3.6, "#ffe0e6", 1.8); // the pointing index's nail
  }
  // finger roots that sit ON the open palm: a skin cover over them (fades away as they curl)
  if (c < 0.98) { g.save(); g.globalAlpha *= 1 - c; p.clip(palm, () => p.poly(rrect(-pw + 3, -36.5, pw - 3, pc + ph - 3, 10), skin, 0)); g.restore(); }
  if (H.palm && c < 0.7) p.stroke(thru([ts * 14, pc + 4], [0, pc + 10], [-ts * 16, pc - 2], 8), 2.2, rgba(INK, 0.3 * (1 - c / 0.7)));
  // THE POINT AT THE LENS: the index foreshortened toward us (a fat fingertip disc + nail), drawn in front of the curled fingers
  if (yu > 0.01 && ix > 0.5) {
    const B: P2 = [xs[0] * 0.6, pc - ph + 2], T: P2 = [B[0] + ts * 2 * yu, B[1] - lerp(26, 13, yu)];
    capsule(p, B, T, lerp(5.6, 7.5, yu), lerp(5.6, 10.5, yu), skin, INK_W, 0.12);
    p.ell(T[0], T[1] + 0.5, 6.4 * yu, 5.2 * yu, "#ffd0d8", INK_W * 0.7);       // the nail (seen head-on)
    p.ell(T[0] - 1.8, T[1] - 1.2, 2.2 * yu, 1.5 * yu, rgba(WHITE, 0.85), 0);
  }
  // the thumb: out at the side (open) -> across the front of the fist (curl)
  {
    const B: P2 = [ts * lerp(19, pw - 3, th), lerp(pc + 6, pc + ph - 9, th)];
    const tu = cl01(H.tup ?? 0), a = lerp(lerp(ts * (0.95 + 0.35 * Math.max(0, H.spread - 1)), -ts * 1.5, th), ts * 1.62, tu), L = lerp(lerp(19, FW * 0.62, th), 25, tu), w = lerp(6, 7.2, th);
    const T: P2 = [B[0] + Math.sin(a) * L, B[1] - Math.cos(a) * L];
    capsule(p, B, T, w, w, skin, INK_W, 0.12);
    if (th < 0.98 && tu < 0.5) { g.save(); g.globalAlpha *= 1 - th; p.ell(B[0] - ts * 3, B[1] + 2, 7, 7, skin, 0); g.restore(); }
    if (tu > 0.3) p.ell(T[0], T[1], 3.2, 3.2, "#ffe0e6", 1.6); // the thumbnail of the thumbs-up
  }
  g.restore();
};

// ======================================================================================================================
// THE ARM (shoulder S, elbow E, wrist W in 3D units; drawn as the projection). Sleeve cap + one continuous bare arm + the hand.
// ======================================================================================================================
export type ArmS = {
  S: V3u; E: V3u; W: V3u; H: HandP;
  /** the hand axis on screen (rad, 0 = up); default = the forearm direction (+ ex) */ ha?: number; ex?: number;
  /** something drawn in the hand: before (under the fingers) / after (over them), hand-local (wrist at 0,0, fingers toward -y) */
  under?: (p: Pen) => void; over?: (p: Pen) => void;
  /** the sleeve: true = BEAN's striped tee cap */ sleeve?: boolean;
  /** the hand's perspective scale (a hand nearer the lens draws bigger) */ hk?: number;
  /** skin / sleeve colours (the artist reuses the renderer with his smock) */ skin?: string; cloth?: string; stripe?: string; sleeveK?: number;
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
    p.stroke(curve, ARM_W + 2 * INK_W, INK); p.stroke(curve, ARM_W, skin);
    // a soft shade along the underside of the forearm (the light is up-left)
    p.stroke(curve.slice(Math.floor(curve.length * 0.55)).map(([x, y]) => [x + 4, y + 5] as P2), ARM_W * 0.3, rgba(SHD, 0.12));
    if (A.sleeve !== false) {
      // the short-sleeve cap: a fat striped tee cuff over the shoulder, ~40 % down the upper arm (its length on screen follows the arm's
      // own foreshortening, so a point at the lens shortens it too)
      const k = A.sleeveK ?? 0.42, e = mixP(S, E, k), cw = ARM_W + 15, cloth = A.cloth ?? TEE;
      p.stroke([S, e], cw + 2 * INK_W, INK); p.stroke([S, e], cw, cloth);
      const dx = e[0] - S[0], dy = e[1] - S[1], dl = Math.hypot(dx, dy) || 1, nn: P2 = [-dy / dl, dx / dl], m = mixP(S, e, 0.58);
      if (dl > 6) p.stroke([[m[0] + nn[0] * cw * 0.47, m[1] + nn[1] * cw * 0.47], [m[0] - nn[0] * cw * 0.47, m[1] - nn[1] * cw * 0.47]], Math.min(12, dl * 0.4), rgba(A.stripe ?? STRIPE, 0.95));
      // the cuff hem
      if (dl > 4) { const h0: P2 = [e[0] + nn[0] * cw * 0.5, e[1] + nn[1] * cw * 0.5], h1: P2 = [e[0] - nn[0] * cw * 0.5, e[1] - nn[1] * cw * 0.5]; p.stroke([h0, h1], 3, rgba(INK, 0.55)); }
    }
  }
  if (part !== "arm") {
    local(p, W[0], W[1], an, () => {
      if (A.under) A.under(p);
      rlHand(p, A.H, skin);
      if (A.over) A.over(p);
    }, A.hk ?? 1);
    // the forearm flows into the hand: an ink-free skin bridge over the wrist seam (only where the hand is not a front fist / you point)
    if (A.H.curl < 0.6 && A.H.you < 0.1) {
      const v = dirOf(an);
      p.stroke([[W[0] - v[0] * 8, W[1] - v[1] * 8], [W[0] + v[0] * 7, W[1] + v[1] * 7]], ARM_W - 2, skin);
    }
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
