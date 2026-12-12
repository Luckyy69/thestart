// OWNER: agent c (cast). "Foot Six": BEAN's SEATED LEGS, solved in 3D WORLD METRES at the BODY CONTRACT lengths (thigh 0.25, shin 0.24)
// and drawn as their camera projection on his card (the same projector as the arms), so the raised right leg reads as a real bent leg
// reaching forward to the foot circle in front of the chair, from every camera.
//   * THE REACH FIX (the architect's flag: FOOT_C was out of reach of his short legs from the seat middle): BEAN sits SCOOTED FORWARD on the
//     seat (his pelvis SCOOT m ahead of the seat centre, still on the cushion) = how a short-legged kid actually sits to swing a foot. From
//     there every toe target of footAt (shots 1, 3, 4) is <= 0.40 m from the hip (the leg is 0.49 m): the knee always bends, never a stick.
//   * His feet do not reach the floor flat from this chair (seat 0.46 m, lower leg 0.30 m): the RESTING right foot touches the floor with its
//     TOES at FOOT_REST (pointed, a kid on a big chair), the left foot DANGLES just above the floor with a lazy loop-safe swing.
//   * The toe TIP is EXACTLY footAt.tip (the ankle is placed behind it along the foot); the trails read the same point.
//   * The socks: big bright YELLOW socks with RED stripes (SX_PAL.sock / sockStripe), a capsule foot (heel -> toe) that reads from any angle
//     (never a thin line end-on) + a striped cuff up the shin under the jogger hem.
import { Pen, INK } from "../bridge/toon";
import { V3, FPS, footAt, beanSoles, cycSin, SX_PAL } from "./story";
import { P2, rgba, mixP, cl01 } from "./cast_kit";
import { JOG, JOG_DK } from "./cast_bean";
import { UM, LEG_W, ik3, V3u } from "./cast_rl_limb";
import { Proj } from "./cast_tn_kit";

/** the pelvis slid forward on the seat (m, +z: toward the front edge) */
export const SCOOT = 0.1;
/** BEAN's window card is drawn on a plane this far in front of BEAN_L (m): in front of the seat's front edge, so the chair never cuts his
 *  thighs / knees; the card is an exact homothety of his body card (it looks identical from the lens) */
export const CARD_FRONT = 0.3;
const THIGH = 0.25, SHIN = 0.24, FOOT_TOE = 0.14, HEEL_BACK = 0.045;
export type Leg3 = { H: V3; K: V3; A: V3; heel: V3; toe: V3; cuff: V3 };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

/** the hip joints (world) of BEAN seated scooted forward; bounce = the seat bounce (m, up) */
export const hipW = (id: number, t: number, sd: -1 | 1, bounce = 0): V3 => { const O = beanSoles(id, t); return [O[0] + sd * 0.085, O[1] + 0.48 + bounce, O[2] + SCOOT + 0.03]; };
const solve = (H: V3, A: V3, pole: V3): V3 => {
  const [K] = ik3(H as V3u, A as V3u, THIGH, SHIN, pole as V3u);
  return K as V3;
};
const finishLeg = (H: V3, toe: V3, d: V3, pole: V3): Leg3 => {
  let A = sub(toe, mul(d, FOOT_TOE));
  // never stretched: if the ankle were out of reach the whole foot slides back along the hip line (never happens for footAt; a guard)
  const D = sub(A, H), L = Math.hypot(D[0], D[1], D[2]), Lm = THIGH + SHIN - 0.012;
  if (L > Lm) A = add(H, mul(D, Lm / L));
  const K = solve(H, A, pole), heel = add(sub(A, mul(d, HEEL_BACK)), [0, -0.035, 0]), cuff = add(A, mul(nrm(sub(K, A)), 0.075));
  return { H, K, A, heel, toe: add(A, mul(d, FOOT_TOE)), cuff };
};
/** BEAN's RIGHT leg: the toe tip ON footAt.tip; raised: the foot points forward + a little down + out (the toes lead the circle);
 *  down: the toes pointed to the floor */
export const legR3 = (id: number, t: number, bounce = 0): Leg3 => {
  const Ft = footAt(id, t), l = cl01(Ft.lift), H = hipW(id, t, -1, bounce);
  // the foot's pitch follows the circle a touch (toes lead: down on the way down, level on top)
  const ph = Math.sin(Ft.th) * 0.12 * l;
  // (QA fix A4) the raised foot is turned OUT to his side (toes out + forward), so heel, toe AND the shin read from the front cameras (never a
  // sock disc on the knee); the knee pole up + out: a clear bent knee with the shin hanging down to the foot
  const d = nrm(lerp3([-0.2, -0.86, 0.45], [-0.62, -0.38 + ph, 0.62], l));
  return finishLeg(H, Ft.tip, d, [-0.45, 1, -0.05]);
};
/** BEAN's LEFT leg: the knee over the seat edge, the shin hanging down under it, the toes pointed down (a lazy loop-safe swing): it stays
 *  out of the way of the raised right leg */
export const legL3 = (id: number, t: number, bounce = 0): Leg3 => {
  const f = t * FPS, O = beanSoles(id, t), H = hipW(id, t, 1, bounce), sw = cycSin(f, 1, 0.25);
  const A: V3 = [O[0] + 0.115, O[1] + 0.2 + 0.008 * sw + bounce * 0.6, O[2] + SCOOT + 0.12 + 0.025 * sw];
  const d = nrm([0.03, -0.82, 0.38]);
  return finishLeg(H, add(A, mul(d, FOOT_TOE)), d, [0.2, 0.25, 1]);
};

// ---------------- drawing (card units; J = the body card's projector) ----------------
const capsule = (a: P2, b: P2, ra: number, rb: number, n = 10): P2[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 1e-3) { const r = Math.max(ra, rb), o: P2[] = []; for (let i = 0; i < 2 * n; i++) { const q = (i / (2 * n)) * Math.PI * 2; o.push([a[0] + Math.cos(q) * r, a[1] + Math.sin(q) * r]); } return o; }
  const an = Math.atan2(dy, dx), dr = Math.max(-0.95, Math.min(0.95, (ra - rb) / L)), al = Math.acos(dr), o: P2[] = [];
  for (let i = 0; i <= n; i++) { const q = an + al + (i / n) * (2 * Math.PI - 2 * al); o.push([a[0] + Math.cos(q) * ra, a[1] + Math.sin(q) * ra]); }
  for (let i = 0; i <= n; i++) { const q = an - al + (i / n) * 2 * al; o.push([b[0] + Math.cos(q) * rb, b[1] + Math.sin(q) * rb]); }
  return o;
};
type L2 = { H: P2; K: P2; A: P2; heel: P2; toe: P2; cuff: P2; kH: number; kK: number; kA: number; kT: number };
const proj = (J: Proj, L: Leg3): L2 => {
  const q = (X: V3) => { const w = J.w3(X); return { p: J.pr(w), k: J.k(w[2]) }; };
  const H = q(L.H), K = q(L.K), A = q(L.A), he = q(L.heel), to = q(L.toe), cu = q(L.cuff);
  return { H: H.p, K: K.p, A: A.p, heel: he.p, toe: to.p, cuff: cu.p, kH: H.k, kK: K.k, kA: A.k, kT: to.k };
};
/** the projected leg points (card units) for bounding boxes */
export const legPts = (J: Proj, L: Leg3): P2[] => { const q = proj(J, L); return [q.H, q.K, q.A, q.heel, q.toe]; };
/** the striped yellow sock: the cuff (ankle -> up the shin) + the foot capsule (heel -> toe) */
const sock = (p: Pen, q: L2) => {
  const g = p.g, w = LEG_W * 0.5;
  // the foot: a capsule, the toe end a little rounder; a darker sole along its underside; a red toe cap + a red band across the arch
  const rh = 0.039 * UM * q.kA, rt = 0.044 * UM * q.kT;
  const foot = capsule(q.heel, q.toe, rh, rt);
  p.poly(foot, SX_PAL.sock, 0);
  p.clip(foot, () => {
    const d: P2 = [q.toe[0] - q.heel[0], q.toe[1] - q.heel[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]];
    // the sole side = the side away from the knee
    const kv: P2 = [q.K[0] - q.A[0], q.K[1] - q.A[1]], sgn = kv[0] * n[0] + kv[1] * n[1] > 0 ? -1 : 1;
    // two red bands across the foot (the stripes read at any angle) + a darker sole edge + a soft sheen on the toes
    for (const k of [0.3, 0.6]) { const m = mixP(q.heel, q.toe, k); p.stroke([[m[0] + n[0] * rt * 2, m[1] + n[1] * rt * 2], [m[0] - n[0] * rt * 2, m[1] - n[1] * rt * 2]], Math.max(5, rt * 0.36), SX_PAL.sockStripe); }
    p.stroke([q.heel, q.toe].map(([x, y]) => [x + n[0] * sgn * rt * 0.95, y + n[1] * sgn * rt * 0.95] as P2), rt * 0.5, rgba(SX_PAL.sockDk, 0.6));
    p.ell(q.toe[0] - u[0] * rt * 0.35 - n[0] * sgn * rt * 0.3, q.toe[1] - u[1] * rt * 0.35 - n[1] * sgn * rt * 0.3, rt * 0.32, rt * 0.2, rgba("#ffffff", 0.55), 0);
  });
  p.poly(foot, null, 5);
  // the cuff up the shin (drawn over the foot's back end): yellow with two red bands
  const cf = capsule(q.A, q.cuff, w * q.kA, w * q.kA * 1.02, 8);
  p.poly(cf, SX_PAL.sock, 0);
  p.clip(cf, () => {
    for (const k of [0.35, 0.72]) { const c = mixP(q.A, q.cuff, k), d: P2 = [q.cuff[0] - q.A[0], q.cuff[1] - q.A[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl]; p.stroke([[c[0] + n[0] * w * 2, c[1] + n[1] * w * 2], [c[0] - n[0] * w * 2, c[1] - n[1] * w * 2]], Math.max(6, 0.018 * UM * q.kA), SX_PAL.sockStripe); }
  });
  p.poly(cf, null, 5);
  void g;
};
/** one seated leg: thigh (hip -> knee) + shin (knee -> sock cuff) as ONE inked silhouette (both inks first, then both fills: a seamless
 *  bent knee, never a ball), a soft knee crease, the sock, the jogger hem over the cuff top */
const leg = (p: Pen, q: L2) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  const wT = LEG_W * 1.2 * (q.kH + q.kK) / 2, wS = LEG_W * (q.kK + q.kA) / 2;
  const top = mixP(q.cuff, q.A, 0.15);
  p.stroke([q.H, q.K], wT + 10, INK); p.stroke([q.K, top], wS + 10, INK);
  p.stroke([q.H, q.K], wT, JOG); p.stroke([q.K, top], wS, JOG);
  // the fold shading: a darker seam along the thigh's underside + down the shin's back
  p.stroke([[q.H[0], q.H[1] + wT * 0.28], [q.K[0], q.K[1] + wT * 0.3]], 4, rgba(JOG_DK, 0.4));
  p.stroke([[q.K[0] + wS * 0.25, q.K[1] + wS * 0.2], [top[0] + wS * 0.25, top[1]]], 3, rgba(JOG_DK, 0.45));
  // the knee crease: a short arc on the inside of the bend (only when the leg is clearly bent on screen)
  const u: P2 = [q.H[0] - q.K[0], q.H[1] - q.K[1]], v: P2 = [top[0] - q.K[0], top[1] - q.K[1]], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1;
  const cosB = (u[0] * v[0] + u[1] * v[1]) / (lu * lv);
  if (cosB > -0.8) {
    const b: P2 = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], bl = Math.hypot(b[0], b[1]) || 1, r = wS * 0.42;
    const c: P2 = [q.K[0] + (b[0] / bl) * r, q.K[1] + (b[1] / bl) * r], n: P2 = [-b[1] / bl, b[0] / bl];
    p.stroke([[c[0] + n[0] * r * 0.55, c[1] + n[1] * r * 0.55], [c[0], c[1]], [c[0] - n[0] * r * 0.55, c[1] - n[1] * r * 0.55]], 4, rgba(JOG_DK, 0.7 * Math.min(1, (cosB + 0.8) / 0.5)));
  }
  sock(p, q);
  const d: P2 = [q.cuff[0] - q.K[0], q.cuff[1] - q.K[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl], c = mixP(q.K, q.cuff, 0.97);
  p.stroke([[c[0] + n[0] * wS * 0.56, c[1] + n[1] * wS * 0.56], [c[0] - n[0] * wS * 0.56, c[1] - n[1] * wS * 0.56]], 10, INK);
  p.stroke([[c[0] + n[0] * wS * 0.52, c[1] + n[1] * wS * 0.52], [c[0] - n[0] * wS * 0.52, c[1] - n[1] * wS * 0.52]], 7, JOG_DK);
};
/** THE LAP (drawn over the tee hem, under the front arms): the left leg, then the right (the raised one, nearer the lens) */
export const drawLap = (J: Proj, R: Leg3, L: Leg3) => {
  const qR = proj(J, R), qL = proj(J, L);
  return (p: Pen) => { leg(p, qL); leg(p, qR); };
};
export const lapKey = (J: Proj, R: Leg3, L: Leg3) => { const a = proj(J, R), b = proj(J, L); return [a.K, a.A, a.toe, a.heel, b.K, b.A, b.toe].map(([x, y]) => [Math.round(x * 2) / 2, Math.round(y * 2) / 2]); };
