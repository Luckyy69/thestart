// OWNER: agent c (cast). "Contagious Itch": THE SHARED FIGURE KIT for every character (BEAN + the stranger + the row + the operator + the
// detective + Brainy), on top of the ONE limb design (cast_rl_limb: arm3 / IK at fixed lengths) + the ONE finger-level hand (cast_tn_hand):
//   * sleeveArm: EVERY arm is a LONG SLEEVE to the wrist (cloth over shoulder -> elbow -> forearm, a ribbed CUFF at the wrist): no bare arm
//     curve is ever drawn; the hand is the finger-level hand.
//   * THE CLAW (clawH): the ONE scratch pose: all four fingers curled TOGETHER into a soft claw (fingertips forward), the thumb tucked. Blended
//     per joint (mixHand); never one finger out.
//   * seated 3D LEGS (seatLegs3 / drawLegs): solved in WORLD metres at the body contract lengths (thigh 0.25, shin 0.24) x the figure's scale,
//     thighs forward along the bench's facing, knees bent, soles on the gravel; projected on the figure's card (the arms' projector).
//   * the crew heads (headShape / crewMouth / hair / glasses: the name FINAL crew kit) for the generic characters.
//   * paths: viaUp (a wrist path that stays at CHEST height or above: never across the lap / belly / hips).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { V3 } from "./story";
import { P2, rgba, local, thru, mixP, rrect, WHITE, cl01, lerp, INKS } from "./cast_kit";
import { UM, ArmS, ARM_W, INK_W, LEG_W, ik3, V3u, rlArm, handP, HandP } from "./cast_rl_limb";
import { TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Proj, ArmX, arm3, mixArmS, sm } from "./cast_tn_kit";

export type Look = { skin: string; cloth: string; clothDk: string; cuff: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; sole: string };

// ======================================================================================================================
// THE HANDS
// ======================================================================================================================
/** THE CLAW: all four fingers curled TOGETHER (MCP + PIP + DIP), fingertips forward, the thumb tucked beside the index: the scratch pose.
 *  rake -1..1 = the scratch stroke (all four curl a touch more / less TOGETHER: never one finger) */
export const clawH = (sd: -1 | 1, palm = false, rake = 0): HandP => {
  const H = handP("rest", sd, palm), r = 0.18 * rake;
  return { ...H, fi: [[-0.07, 0.5 + r, 1.1 + r, 0.65], [0, 0.55 + r, 1.15 + r, 0.68], [0.06, 0.57 + r, 1.15 + r, 0.68], [0.13, 0.55 + r, 1.1 + r, 0.65]], thM: [-19, -17, -6], thT: [-15, -29, -11], curl: 0.62 };
};
/** a CLAP palm: fingers straight + together (flat), thumb along the side */
export const clapH = (sd: -1 | 1, palm: boolean): HandP => handP("flat", sd, palm);
/** the frozen REACH: a loose half-claw (fingers curled together, a hair from the hair) */
export const reachH = (sd: -1 | 1): HandP => {
  const H = handP("rest", sd, true);
  return { ...H, fi: [[-0.08, 0.42, 0.85, 0.5], [0, 0.46, 0.9, 0.52], [0.07, 0.48, 0.9, 0.52], [0.15, 0.46, 0.85, 0.5]], thM: [-20, -15, -4], thT: [-19, -28, -8], curl: 0.5 };
};

// ======================================================================================================================
// THE LONG-SLEEVED ARM (the ONE limb geometry; cloth to the wrist, a ribbed cuff, then the finger-level hand)
// ======================================================================================================================
export const SLEEVE_W = ARM_W + 0.03 * UM;
export const sleeveArm = (p: Pen, A: ArmS, L: Look, part: "all" | "arm" | "hand" = "all", lt = -2.3) => {
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]];
  if (part !== "hand") {
    const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
    const k = A.hk ?? 1, cw = SLEEVE_W / INKS.k, cuffE = mixP(E, W, 0.9);
    const bend = Math.hypot(E[0] - mixP(S, cuffE, 0.5)[0], E[1] - mixP(S, cuffE, 0.5)[1]) < 1;
    const curve = bend ? [S, E, cuffE] : thru(S, E, cuffE, 14);
    p.stroke(curve, cw + 2 * INK_W, INK); p.stroke(curve, cw, L.cloth);
    // a soft fold shade along the underside + a highlight along the top (the low warm sun)
    p.stroke(curve.slice(Math.floor(curve.length * 0.15)).map(([x, y]) => [x + 3, y + 0.32 * cw] as P2), cw * 0.3, rgba(L.clothDk, 0.4));
    p.stroke(curve.slice(1, Math.floor(curve.length * 0.6)).map(([x, y]) => [x - 2, y - 0.3 * cw] as P2), cw * 0.16, rgba("#fff0d8", 0.18));
    // the elbow crease (a short fold tick on the inside of the bend)
    const u: P2 = [S[0] - E[0], S[1] - E[1]], v: P2 = [W[0] - E[0], W[1] - E[1]], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1;
    const cosB = (u[0] * v[0] + u[1] * v[1]) / (lu * lv);
    if (cosB > -0.85 && lu > 8 && lv > 8) {
      const b: P2 = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], bl = Math.hypot(b[0], b[1]) || 1, c: P2 = [E[0] + (b[0] / bl) * cw * 0.22, E[1] + (b[1] / bl) * cw * 0.22], n: P2 = [-b[1] / bl, b[0] / bl];
      p.stroke([[c[0] + n[0] * cw * 0.22, c[1] + n[1] * cw * 0.22], [c[0] - n[0] * cw * 0.22, c[1] - n[1] * cw * 0.22]], 3, rgba(L.clothDk, 0.75 * cl01((cosB + 0.85) / 0.5)));
    }
    // THE RIBBED CUFF at the wrist (a short band, a touch wider, rib lines)
    const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, ud: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-ud[1], ud[0]];
    const c0 = mixP(E, W, 0.72), c1 = cuffE, hw = (cw * 0.55) * Math.max(0.7, k);
    const cf: P2[] = [[c0[0] + n[0] * hw, c0[1] + n[1] * hw], [c1[0] + n[0] * hw, c1[1] + n[1] * hw], [c1[0] - n[0] * hw, c1[1] - n[1] * hw], [c0[0] - n[0] * hw, c0[1] - n[1] * hw]];
    if (dl > 10) {
      p.poly(cf, L.cuff, 4);
      p.clip(cf, () => { for (let i = 1; i < 4; i++) { const c = mixP(c0, c1, i / 4); p.stroke([[c[0] + n[0] * hw, c[1] + n[1] * hw], [c[0] - n[0] * hw, c[1] - n[1] * hw]], 2, rgba(INK, 0.28)); } });
    }
    void lt;
  }
  if (part !== "arm") rlArm(p, { ...A, skin: L.skin, sleeve: false, bridge: "short" }, "hand");
};
/** the arm's 2D extent points (bounding boxes) */
export const armPts = (L: ArmS[]): P2[] => {
  const pts: P2[] = [];
  for (const A of L) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.2 * UM, A.W[1] - 0.22 * UM], [A.W[0] + 0.2 * UM, A.W[1] + 0.2 * UM], [A.E[0] - 0.08 * UM, A.E[1] - 0.08 * UM], [A.E[0] + 0.08 * UM, A.E[1] + 0.08 * UM]);
  return pts;
};

// ======================================================================================================================
// PATHS (wrist targets, card-local 3D units: x right, y DOWN, z toward the lens)
// ======================================================================================================================
/** a wrist path A -> B that never dips: the control point sits at the HIGHER of the two (min y) and the front-most z (+ a lift). Every
 *  transition travels at chest height or above (never across the lap / belly / hips). */
export const viaUp = (A: V3u, B: V3u, v: number, lift = 0.04): V3u => {
  const ctl: V3u = [0.5 * (A[0] + B[0]), Math.min(A[1], B[1]) - lift * UM, Math.max(A[2], B[2]) + 0.04 * UM];
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as V3u;
};
/** blend two arms along viaUp (wrist targets re-solved at the exact lengths; the hand blends per joint; ha on the shortest path) */
export const mixUp = (J: Proj, S: P2, a: ArmX, b: ArmX, u: number, lift = 0.04): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const m = mixArmS(a, b, u);
  if (!a.W3 || !b.W3 || !m.pole) return m;
  return arm3(J, S, viaUp(a.W3, b.W3, u, lift), m.pole, m.H, { ha: m.ha, ex: m.ex, under: m.under, over: m.over }, m.L1 ? [m.L1, m.L2!] : undefined);
};
/** (CHANNEL SAFETY) near edge-on a hand turns toward horizontal + its fingers CUP (graded curls: never one upright stick); 0 effect at tw 0 / PI */
export const safeT = (A: ArmX, dir: number): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b]) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};

// ======================================================================================================================
// SEATED LEGS (3D, world metres; projected on the figure's card)
// ======================================================================================================================
export type Leg3 = { H: V3; K: V3; A: V3; heel: V3; toe: V3 };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
/** both seated legs [his RIGHT (screen-left), his LEFT]: hip centre `hip` (world, the hip JOINT height), facing `yaw` (rad about y from +z),
 *  metre scale m (figure scale / BEAN's), feet spread `spread` (m), knees `kneeOut` (m) apart extra, the ankles `fwd` (m) ahead of the hips.
 *  The soles land ON the ground (y = ground), toes forward; a leg that cannot reach dangles a touch (never stretched). */
export const seatLegs3 = (hip: V3, yaw: number, m: number, ground: number, o: { spread?: number; fwd?: number; kneeOut?: number; toeOut?: number; lift?: [number, number] } = {}): [Leg3, Leg3] => {
  const fw: V3 = [Math.sin(yaw), 0, Math.cos(yaw)], rt: V3 = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const T = 0.25 * m, Sh = 0.24 * m, mk = (sd: -1 | 1, lift: number): Leg3 => {
    const H = add(hip, mul3(rt, sd * 0.085 * m));
    let A = add(add(add(hip, mul3(rt, sd * (o.spread ?? 0.11) * m)), mul3(fw, (o.fwd ?? 0.26) * m)), [0, 0, 0]);
    A = [A[0], ground + 0.075 * m + lift, A[2]];
    const D = sub(A, H), L = Math.hypot(D[0], D[1], D[2]), Lm = T + Sh - 0.012 * m;
    if (L > Lm) A = add(H, mul3(D, Lm / L));
    const pole = add(add(mul3(fw, 1), [0, 0.35, 0]), mul3(rt, sd * (o.kneeOut ?? 0.15)));
    const [K] = ik3(H as V3u, A as V3u, T, Sh, pole as V3u) as unknown as [V3, V3];
    const tdir = add(mul3(fw, 0.97), mul3(rt, sd * (o.toeOut ?? 0.22)));
    const tl = Math.hypot(tdir[0], tdir[2]) || 1, td: V3 = [tdir[0] / tl, 0, tdir[2] / tl];
    const heel: V3 = [A[0] - td[0] * 0.05 * m, A[1] - 0.05 * m, A[2] - td[2] * 0.05 * m], toe: V3 = [A[0] + td[0] * 0.17 * m, A[1] - 0.055 * m, A[2] + td[2] * 0.17 * m];
    return { H, K, A, heel, toe };
  };
  return [mk(-1, o.lift?.[0] ?? 0), mk(1, o.lift?.[1] ?? 0)];
};
type L2 = { H: P2; K: P2; A: P2; heel: P2; toe: P2; kH: number; kK: number; kA: number; kT: number };
export const projLeg = (J: Proj, L: Leg3): L2 => {
  const q = (X: V3) => { const w = J.w3(X); return { p: J.pr(w), k: J.k(w[2]) }; };
  const H = q(L.H), K = q(L.K), A = q(L.A), he = q(L.heel), to = q(L.toe);
  return { H: H.p, K: K.p, A: A.p, heel: he.p, toe: to.p, kH: H.k, kK: K.k, kA: A.k, kT: to.k };
};
export const legPts2 = (q: L2): P2[] => [q.H, q.K, q.A, q.heel, q.toe];
const capsule = (a: P2, b: P2, ra: number, rb: number, n = 10): P2[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 1e-3) { const r = Math.max(ra, rb), o: P2[] = []; for (let i = 0; i < 2 * n; i++) { const q = (i / (2 * n)) * Math.PI * 2; o.push([a[0] + Math.cos(q) * r, a[1] + Math.sin(q) * r]); } return o; }
  const an = Math.atan2(dy, dx), dr = Math.max(-0.95, Math.min(0.95, (ra - rb) / L)), al = Math.acos(dr), o: P2[] = [];
  for (let i = 0; i <= n; i++) { const q = an + al + (i / n) * (2 * Math.PI - 2 * al); o.push([a[0] + Math.cos(q) * ra, a[1] + Math.sin(q) * ra]); }
  for (let i = 0; i <= n; i++) { const q = an - al + (i / n) * 2 * al; o.push([b[0] + Math.cos(q) * rb, b[1] + Math.sin(q) * rb]); }
  return o;
};
/** one seated leg (trousers + a sneaker / shoe capsule): thigh + shin as ONE inked silhouette, a knee crease, the hem, the shoe */
const leg2 = (p: Pen, q: L2, L: Look) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  const wT = (LEG_W * 1.22 * (q.kH + q.kK)) / 2, wS = (LEG_W * (q.kK + q.kA)) / 2;
  // the shoe first (the hem covers its top)
  const rh = 0.04 * UM * q.kA, rt = 0.046 * UM * q.kT, sh = capsule(q.heel, q.toe, rh, rt);
  p.poly(sh, L.shoe, 0);
  p.clip(sh, () => {
    const d: P2 = [q.toe[0] - q.heel[0], q.toe[1] - q.heel[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl];
    const sg = n[1] > 0 ? 1 : -1;
    p.stroke([q.heel, q.toe].map(([x, y]) => [x + n[0] * sg * rt * 0.9, y + n[1] * sg * rt * 0.9] as P2), rt * 0.55, L.sole);
    p.ell(q.toe[0] - (d[0] / dl) * rt * 0.4, q.toe[1] - (d[1] / dl) * rt * 0.4 - rt * 0.3, rt * 0.3, rt * 0.18, rgba(WHITE, 0.5), 0);
    const m = mixP(q.heel, q.toe, 0.45);
    p.stroke([[m[0] - n[0] * sg * rt * 0.6, m[1] - n[1] * sg * rt * 0.6], [m[0] + n[0] * sg * rt * 0.1, m[1] + n[1] * sg * rt * 0.1]], 3, rgba(L.shoeDk, 0.8));
  });
  p.poly(sh, null, 4.6);
  const top = q.A;
  p.stroke([q.H, q.K], wT + 10, INK); p.stroke([q.K, top], wS + 10, INK);
  p.stroke([q.H, q.K], wT, L.pants); p.stroke([q.K, top], wS, L.pants);
  p.stroke([[q.H[0], q.H[1] + wT * 0.28], [q.K[0], q.K[1] + wT * 0.3]], 4, rgba(L.pantsDk, 0.45));
  p.stroke([[q.K[0] + wS * 0.25, q.K[1] + wS * 0.2], [top[0] + wS * 0.25, top[1]]], 3, rgba(L.pantsDk, 0.45));
  const u: P2 = [q.H[0] - q.K[0], q.H[1] - q.K[1]], v: P2 = [top[0] - q.K[0], top[1] - q.K[1]], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1;
  const cosB = (u[0] * v[0] + u[1] * v[1]) / (lu * lv);
  if (cosB > -0.8) {
    const b: P2 = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], bl = Math.hypot(b[0], b[1]) || 1, r = wS * 0.42;
    const c: P2 = [q.K[0] + (b[0] / bl) * r, q.K[1] + (b[1] / bl) * r], n: P2 = [-b[1] / bl, b[0] / bl];
    p.stroke([[c[0] + n[0] * r * 0.55, c[1] + n[1] * r * 0.55], [c[0], c[1]], [c[0] - n[0] * r * 0.55, c[1] - n[1] * r * 0.55]], 4, rgba(L.pantsDk, 0.7 * Math.min(1, (cosB + 0.8) / 0.5)));
  }
  // the hem over the shoe's top
  const d: P2 = [top[0] - q.K[0], top[1] - q.K[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl], c = mixP(q.K, top, 0.94);
  p.stroke([[c[0] + n[0] * wS * 0.56, c[1] + n[1] * wS * 0.56], [c[0] - n[0] * wS * 0.56, c[1] - n[1] * wS * 0.56]], 10, INK);
  p.stroke([[c[0] + n[0] * wS * 0.52, c[1] + n[1] * wS * 0.52], [c[0] - n[0] * wS * 0.52, c[1] - n[1] * wS * 0.52]], 6, L.pantsDk);
  // the KNEE cap (the thigh comes toward the lens: a round knee reads the lap)
  p.ell(q.K[0], q.K[1], wT * 0.5, wT * 0.46, L.pants, 0);
  p.ell(q.K[0] - wT * 0.12, q.K[1] - wT * 0.14, wT * 0.2, wT * 0.12, rgba(WHITE, 0.18), 0);
};
/** THE LAP: the far leg first (the one further from the lens), then the near one */
export const drawLegs = (p: Pen, R: L2, Lf: L2, L: Look) => {
  const zR = R.kK, zL = Lf.kK;
  if (zR >= zL) { leg2(p, Lf, L); leg2(p, R, L); } else { leg2(p, R, L); leg2(p, Lf, L); }
};
export const legKey = (q: L2) => [q.H, q.K, q.A, q.heel, q.toe].map(([x, y]) => [Math.round(x), Math.round(y)]);
/** standing legs (2D, the worker / the detective): hip -> ankle, the knee slightly bent, the shoes */
export const standLeg2 = (pelvis: P2, sd: -1 | 1, ax: number, up = 0): L2 => {
  const H: P2 = [pelvis[0] + sd * 0.09 * UM, pelvis[1]], A: P2 = [300 + ax * UM, 975 - (0.075 + up) * UM];
  const [K] = ik3([H[0], H[1], 0], [A[0], A[1], 0], 0.25 * UM, 0.24 * UM, [sd * 0.15, 0, 1]);
  const heel: P2 = [A[0] - sd * 0.03 * UM, A[1] + 0.05 * UM], toe: P2 = [A[0] + sd * 0.13 * UM, A[1] + 0.055 * UM];
  return { H, K: [K[0], K[1]], A, heel, toe, kH: 1, kK: 1, kA: 1, kT: 1 };
};

// ======================================================================================================================
// TORSO + CREW HEADS
// ======================================================================================================================
export const torsoPts = (tc: P2, w = 1.04, seed = 61, h = 1) => blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY * h, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
/** a long-sleeved TOP on the torso (sweatshirt / jumper / hoodie / boiler suit / trench): fill + the shared details (crew rib, hem rib,
 *  side creases, the warm rim); extra = the garment's own details (clipped) */
export const drawTop = (p: Pen, tc: P2, lean: number, L: Look, lt: number, o: { w?: number; seed?: number; rib?: boolean; extra?: (p: Pen) => void; neck?: boolean } = {}) => {
  local(p, tc[0], tc[1], lean, () => {
    const tp = torsoPts([0, 0], o.w ?? 1.04, o.seed ?? 61);
    p.shadedFill(tp, L.cloth, L.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.62 * TORSO_RX, 0.2 * TORSO_RY], [sd * 0.7 * TORSO_RX, 0.48 * TORSO_RY], [sd * 0.58 * TORSO_RX, 0.74 * TORSO_RY], 6), 2.6, rgba(L.clothDk, 0.5));
      if (o.rib !== false) {
        p.poly(rrect(-1.2 * TORSO_RX, 0.8 * TORSO_RY, 1.2 * TORSO_RX, 1.2 * TORSO_RY, 0), L.cuff, 0);
        for (let i = -6; i <= 6; i++) p.stroke([[i * 0.16 * TORSO_RX, 0.82 * TORSO_RY], [i * 0.16 * TORSO_RX, 1.1 * TORSO_RY]], 1.6, rgba(INK, 0.22));
        p.stroke([[-1.2 * TORSO_RX, 0.8 * TORSO_RY], [1.2 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
      }
      if (o.extra) o.extra(p);
      p.stroke(thru([-0.96 * TORSO_RX, 0.1 * TORSO_RY], [-0.7 * TORSO_RX, -0.75 * TORSO_RY], [0, -TORSO_RY], 10), 6, rgba("#ffe0b0", 0.3));
    });
    p.poly(tp, null, 5);
    if (o.neck !== false) {
      // the crew-neck RIB (a curved band round the neck hole)
      const nb = [...thru([-0.075 * UM, -TORSO_RY + 0.012 * UM], [0, -TORSO_RY + 0.07 * UM], [0.075 * UM, -TORSO_RY + 0.012 * UM], 10), ...thru([0.05 * UM, -TORSO_RY + 0.0 * UM], [0, -TORSO_RY + 0.04 * UM], [-0.05 * UM, -TORSO_RY + 0.0 * UM], 8)];
      p.poly(nb, L.cuff, 3.6);
    }
  });
};
export const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number, ears = true) => {
  if (ears) for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#8a4a2a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  return hp;
};
export type CMouth = "flat" | "o" | "O" | "smile" | "grin" | "bliss" | "sigh" | "tight" | "pucker" | "wobble";
const MOUTH_C = "#5a1424";
/** every crew mouth (head-local; u = a / 50): NEVER a tongue. "O" = THE YAWN (a tall round dark O, top teeth, no tongue); k = its size */
export const crewMouth = (p: Pen, kind: CMouth, mx: number, my: number, u: number, k = 1) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (kind) {
    case "flat": p.stroke([[mx - 9 * u, my + 1.5 * u], [mx + 9 * u, my + 1.5 * u]], 3.6 * u, INK); break;
    case "tight": p.stroke(thru([mx - 7 * u, my + 2 * u], [mx, my + 0.5 * u], [mx + 7 * u, my + 2.5 * u], 6), 3.4 * u, INK); break;
    case "o": p.ell(mx, my + 2 * u, 4.6 * u, 5.8 * u, MOUTH_C, 2.8 * u); break;
    case "pucker": { p.ell(mx, my + 2 * u, 3.6 * u, 3.4 * u, "#e0607e", 2.6 * u); p.ell(mx, my + 2 * u, 1.3 * u, 1.3 * u, MOUTH_C, 0); break; }
    case "O": {
      const rx = (6 + 6 * k) * u, ry = (7 + 11 * k) * u, o: P2[] = [];
      for (let i = 0; i < 36; i++) { const t = (i / 36) * Math.PI * 2; o.push([mx + Math.cos(t) * rx, my + 4 * u + Math.sin(t) * ry]); }
      p.poly(o, MOUTH_C, 2.8 * u); p.clip(o, () => p.poly(rrect(mx - rx, my + 4 * u - ry - 2 * u, mx + rx, my + 4 * u - ry + 3.2 * u, 1.2 * u), WHITE, 0)); p.poly(o, null, 2.8 * u);
      break;
    }
    case "smile": p.stroke(thru([mx - 10 * u, my - 1 * u], [mx, my + 5 * u], [mx + 10 * u, my - 1 * u], 8), 3.4 * u, INK); break;
    case "bliss": { // a blissful open smile (dark, top teeth, no tongue)
      const m = thru([mx - 12 * u, my - 1.5 * u], [mx, my + 10 * u], [mx + 12 * u, my - 1.5 * u], 14);
      p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(mx - 14 * u, my - 3 * u, mx + 14 * u, my + 2 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u);
      for (const sd of [-1, 1]) p.arc(mx + sd * 13 * u, my - 1 * u, 2 * u, 2.4 * u, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 2 * u);
      break;
    }
    case "sigh": p.ell(mx, my + 2 * u, 5.2 * u, 3.6 * u, MOUTH_C, 2.6 * u); break;
    case "grin": {
      const m = thru([mx - 13 * u, my - 1 * u], [mx, my + 10 * u], [mx + 13 * u, my - 1 * u], 14);
      p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(mx - 14 * u, my - 3 * u, mx + 14 * u, my + 2.5 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u); break;
    }
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 10; i++) q.push([mx - 9 * u + i * 1.8 * u, my + 2 * u + 1.4 * u * Math.sin(i * 1.7)]); p.stroke(q, 3.2 * u, INK); break; }
  }
};
export type Hair = "curly" | "short" | "bun" | "tuft" | "none";
export const hairOn = (p: Pen, kind: Hair, col: string, a: number) => {
  const hi = mul(col, [1.9, 1.8, 1.7]);
  switch (kind) {
    case "short": p.poly(thru([-0.95 * a, -0.25 * a], [0, -1.22 * a], [0.95 * a, -0.25 * a], 14).concat(thru([0.9 * a, -0.4 * a], [0, -0.82 * a], [-0.9 * a, -0.4 * a], 10)), col, 4.5); break;
    case "tuft": p.poly(thru([-0.95 * a, -0.25 * a], [0, -1.22 * a], [0.95 * a, -0.25 * a], 14).concat(thru([0.9 * a, -0.4 * a], [0, -0.82 * a], [-0.9 * a, -0.4 * a], 10)), col, 4.5);
      p.poly([[-0.1 * a, -0.95 * a], [0.05 * a, -1.35 * a], [0.18 * a, -0.95 * a]], col, 4); break;
    case "bun": p.ell(0, -1.2 * a, 0.3 * a, 0.26 * a, col, 4.5); p.poly(thru([-0.97 * a, -0.15 * a], [0, -1.15 * a], [0.97 * a, -0.15 * a], 14).concat(thru([0.92 * a, -0.35 * a], [0.1 * a, -0.75 * a], [-0.92 * a, -0.35 * a], 10)), col, 4.5); break;
    case "curly": {
      const C: [number, number, number][] = [];
      for (let j = 0; j < 11; j++) { const an = Math.PI * (1.02 + (j / 10) * 0.96); C.push([Math.cos(an) * 0.9 * a, -0.22 * a + Math.sin(an) * 0.98 * a, 0.25]); }
      for (let j = 0; j < 5; j++) C.push([(-0.5 + j * 0.25) * a, -0.86 * a - 0.08 * a * Math.sin(j * 1.3), 0.22]);
      for (const [x, y, r] of C) p.ell(x, y, r * a, r * 0.94 * a, col, 4);
      for (const [x, y, r] of C) p.arc(x - 0.03 * a, y - 0.02 * a, r * 0.5 * a, r * 0.42 * a, 200, 330, 2.6, rgba(hi, 0.8));
      break;
    }
    case "none": break;
  }
};
export const roundGlasses = (p: Pen, a: number, sx: number, ex: number) => {
  for (const sd of [-1, 1]) p.ell(sx + sd * ex, -0.05 * a, 0.23 * a, 0.22 * a, rgba("#e8f6ff", 0.22), 4.2);
  p.stroke(thru([sx - ex + 0.22 * a, -0.08 * a], [sx, -0.14 * a], [sx + ex - 0.22 * a, -0.08 * a], 6), 4, INK);
  for (const sd of [-1, 1]) p.stroke([[sx + sd * (ex + 0.23 * a), -0.1 * a], [sd * 0.95 * a, -0.14 * a]], 3.6, INK);
  for (const sd of [-1, 1]) p.stroke(thru([sx + sd * ex - 0.12 * a, -0.17 * a], [sx + sd * ex - 0.06 * a, -0.2 * a], [sx + sd * ex, -0.2 * a], 5), 2.6, rgba(WHITE, 0.75));
};
/** a knitted BEANIE (the stranger: green, a ribbed fold-up band, a pom) */
export const beanie = (p: Pen, a: number, col: string, ph = 0) => {
  const dk = mul(col, [0.75, 0.75, 0.78]);
  const cap = thru([-1.0 * a, -0.28 * a], [0, -1.62 * a], [1.0 * a, -0.28 * a], 18);
  p.poly(cap, col, 4.6);
  p.clip(cap, () => { for (let i = -4; i <= 4; i++) p.stroke(thru([i * 0.2 * a, -0.4 * a], [i * 0.16 * a, -0.9 * a], [i * 0.07 * a, -1.3 * a], 6), 2.4, rgba(dk, 0.6)); });
  const band = [...thru([-1.04 * a, -0.18 * a], [0, -0.5 * a], [1.04 * a, -0.18 * a], 14), ...thru([1.02 * a, -0.42 * a], [0, -0.74 * a], [-1.02 * a, -0.42 * a], 14)];
  p.poly(band, dk, 4.4);
  p.clip(band, () => { for (let i = -10; i <= 10; i++) p.stroke([[i * 0.1 * a, -0.85 * a], [i * 0.1 * a, -0.1 * a]], 2, rgba(INK, 0.22)); });
  local(p, 0.04 * a, -1.5 * a, 0.1 * Math.sin(ph), () => { p.ell(0, -0.12 * a, 0.2 * a, 0.19 * a, mul(col, [1.15, 1.1, 1.05]), 4.2); p.arc(-0.04 * a, -0.16 * a, 0.1 * a, 0.08 * a, 200, 320, 2.4, rgba(WHITE, 0.5)); });
};
export { lerp };
