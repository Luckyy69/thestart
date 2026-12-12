// OWNER: cast (agent c). THE HAND LAW for "Two Noses": ONE finger-level hand, drawn by ONE function (tnHand), for EVERY hand in the short
// (BEAN in every shot + every scale incl. the two inserts, the map-reader, the philosopher: only the skin tone changes).
//   A tiny 3D model in HAND-LOCAL units (the wrist at 0,0,0; the fingers toward -y; x across; z toward the lens = the BACK of the hand):
//   a palm slab (PALM_M long), a 2-segment thumb, and FOUR SEPARATE fingers (index FING_M, middle MID_M, ring, little; FING_W wide), each a
//   3-joint chain [abduction, MCP, PIP, DIP] (radians: flex curls toward the palm = away from the lens in the back view). The canonical
//   model is a RIGHT hand seen from the BACK with the thumb on -x (so: BEAN's right hand, back to the lens, fingers up = thumb screen-left,
//   index, MIDDLE, ring, little to the right: exactly the finger map's view). side +1 mirrors it (a left hand); `tw` twists it about the
//   hand axis (0 = back to the lens .. PI = palm to the lens: palm <-> back blends ROTATE, never pop); `pt` pitches the fingers toward the
//   lens (the point AT the viewer). Projected with a mild perspective, the parts (palm, thumb, each finger) are DEPTH-SORTED and drawn as
//   inked capsules with: a shade side, NAILS on the backs of the last segments (when they face the lens), knuckle creases, knuckle bumps
//   (fists from the back), finger roots merged into the palm, and a soft OVERLAP SHADOW wherever a finger passes in front of another (the
//   crossed middle over the index).
// POSES (HANDS + crossPose): open, splay (jazz), rest, flat, fist, point, you (point at the lens), V, crossed, grip, thumbs. Blends are
// per joint (mixTn). crossPose(c, wig) animates THE CROSS (0-0.3 lift, 0.3-0.8 swing across IN FRONT of the index, 0.8-1 hook down).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, lerp, cl01 } from "./cast_kit";
import { PALM_M, MID_M, FING_M, FING_W } from "./story";
import { SU } from "../bridge/cast";

/** units per metre at BEAN's card scale (= cast_rl_limb UM; repeated to avoid an import cycle) */
const UMh = 1 / (SU * 0.98);
type V3h = [number, number, number];
export const PALM_U = PALM_M * UMh, MID_U = MID_M * UMh, IDX_U = FING_M * UMh, FW_U = FING_W * UMh;
/** finger roots (canonical: right hand, back view, thumb at -x), lengths, radii, segment fractions */
const ROOT: V3h[] = [[-15.2, -PALM_U + 0.4, 1.5], [-5.1, -PALM_U - 0.9, 1.8], [5.0, -PALM_U + 0.1, 1.6], [14.0, -PALM_U + 3.4, 1.2]];
const LEN = [IDX_U, MID_U, 0.94 * MID_U, 0.74 * MID_U];
const RAD = [FW_U * 0.5, FW_U * 0.51, FW_U * 0.485, FW_U * 0.43];
const SEGF = [0.46, 0.3, 0.24];
const THUMB_B: V3h = [-12.5, -7, -3.2], TH_L = [15.5, 14.5], TH_R = [6.3, 5.7, 4.8];
const HT = 5.6;
/** the palm outline (canonical, x / y) */
const OUT: [number, number][] = [[-15.5, 1.5], [-18.8, -8], [-21.2, -19.5], [-20.6, -28.5], [-17.2, -33.8], [-8, -35.6], [2, -35.8], [11, -34.8], [17.6, -31.4], [20.2, -22], [18.8, -10], [15.8, 1.5]];

/** one finger: [abduction (+ toward the little side), MCP, PIP, DIP] flex (+ curls toward the palm) */
export type Fj = [number, number, number, number];
export type TnHandP = {
  side: -1 | 1;
  /** twist about the hand axis: 0 = the back to the lens, PI = the palm to the lens */ tw: number;
  /** fingers pitched toward the lens (rad) */ pt: number;
  fi: [Fj, Fj, Fj, Fj];
  /** the thumb's knuckle + tip (canonical units) */ thM: V3h; thT: V3h;
  /** perspective distance (units) */ D?: number;
  /** compat summaries: curl 0 open .. 1 fist; you 0..1 the point at the lens; palm = tw > PI / 2 */ curl: number; you: number; palm: boolean;
  /** 0..1 the thumbs-up thumb (compat) */ tup?: number;
  /** per-finger DEPTH bias (units, + toward the lens) for the draw order: THE CROSS keeps the hooked middle IN FRONT of the index */ zb?: number[];
  /** (Spare Part) the thumb's BASE (CMC) override (canonical units; default THUMB_B): opposition rolls the thenar pad across the palm */ thB?: V3h;
  /** (Spare Part QA) EXPLICIT little-finger joints (canonical: root, PIP, DIP, tip): the test hand's pinky hooks IN toward the thumb (its
   *  bend reads in the palm view, never a foreshortened nub); blends per joint in mixTn */ pkJ?: [V3h, V3h, V3h, V3h];
};
const F0 = (a: number, m: number, p: number, d: number): Fj => [a, m, p, d];
const fist4 = (k = 1): [Fj, Fj, Fj, Fj] => [F0(-0.04, 1.5 * k, 1.75 * k, 0.9 * k), F0(0, 1.55 * k, 1.75 * k, 0.9 * k), F0(0.04, 1.55 * k, 1.75 * k, 0.9 * k), F0(0.09, 1.5 * k, 1.7 * k, 0.85 * k)];
type PoseDef = { fi: [Fj, Fj, Fj, Fj]; thM: V3h; thT: V3h; pt?: number; curl: number; you?: number };
const TH_FIST: [V3h, V3h] = [[-17, -19.5, -9], [-5, -28, -16]];
const TH_HOLD: [V3h, V3h] = [[-16, -20, -9], [4, -27.5, -15]];
/** the crossed hand's thumb: relaxed along the index side, its nail toward the lens */
const TH_X: [V3h, V3h] = [[-22, -14, -1], [-21, -28, 2]];
export const HANDS = {
  open: { fi: [F0(-0.1, 0.08, 0.08, 0.05), F0(0, 0.06, 0.08, 0.05), F0(0.09, 0.08, 0.1, 0.05), F0(0.2, 0.1, 0.12, 0.06)], thM: [-23, -13, -1], thT: [-31, -24.5, 0], curl: 0 },
  splay: { fi: [F0(-0.36, -0.12, 0.02, 0.02), F0(-0.1, -0.1, 0.02, 0.02), F0(0.15, -0.1, 0.02, 0.02), F0(0.44, -0.08, 0.04, 0.02)], thM: [-25.5, -9, 0], thT: [-38.5, -15, 1], curl: 0 },
  rest: { fi: [F0(-0.06, 0.35, 0.5, 0.3), F0(0, 0.4, 0.55, 0.32), F0(0.06, 0.45, 0.6, 0.35), F0(0.14, 0.5, 0.65, 0.35)], thM: [-19, -14, -5], thT: [-22, -26, -8], curl: 0.32 },
  flat: { fi: [F0(-0.04, 0.03, 0.02, 0.01), F0(0, 0.03, 0.02, 0.01), F0(0.04, 0.03, 0.02, 0.01), F0(0.1, 0.04, 0.03, 0.01)], thM: [-18.5, -15, -2], thT: [-21, -28, -2], curl: 0 },
  fist: { fi: fist4(), thM: TH_FIST[0], thT: TH_FIST[1], curl: 1 },
  point: { fi: [F0(-0.04, 0, 0.03, 0.01), ...fist4().slice(1)] as [Fj, Fj, Fj, Fj], thM: [-17, -20, -9], thT: [-3, -30, -15], curl: 1 },
  you: { fi: [F0(-0.02, -0.05, 0.02, 0.01), ...fist4().slice(1)] as [Fj, Fj, Fj, Fj], thM: [-17, -20, -9], thT: [-3, -30, -15], pt: 1.05, curl: 1, you: 1 },
  V: { fi: [F0(-0.24, 0, 0.02, 0.01), F0(0.2, 0, 0.02, 0.01), fist4()[2], fist4()[3]], thM: TH_HOLD[0], thT: TH_HOLD[1], curl: 0.5 },
  // (QA fix A1/B9) THE CROSS: a WIDE X crossing at mid-finger (the middle lifted toward the lens, IN FRONT of the index), both tips at the
  // same length side by side with a clear GAP; ring + little curled; the thumb out along the side (visible: never a two-finger mitten)
  crossed: { fi: [F0(0.6, 0.1, 0.12, 0.05), F0(-0.6, -0.22, 0.16, 0.06), fist4()[2], fist4()[3]], thM: TH_X[0], thT: TH_X[1], curl: 0.5 },
  grip: { fi: fist4(0.88), thM: [-18, -20, -8], thT: [-7, -31, -13], curl: 1 },
  thumbs: { fi: fist4(), thM: [-28, -10.5, -1.5], thT: [-43, -12, -1.5], curl: 1 },
} satisfies Record<string, PoseDef>;
export type TnName = keyof typeof HANDS;
export const tnHandP = (n: TnName, side: -1 | 1, palm = false): TnHandP => {
  const P = HANDS[n] as PoseDef;
  return { side, tw: palm ? Math.PI : 0, pt: P.pt ?? 0, fi: P.fi.map((q) => [...q]) as TnHandP["fi"], thM: [...P.thM], thT: [...P.thT], curl: P.curl, you: P.you ?? 0, palm };
};
const l3 = (a: V3h, b: V3h, u: number): V3h => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** blend two hands PER JOINT (the twist blends too: palm <-> back ROTATES through edge-on, never pops) */
export const mixTn = (a: TnHandP, b: TnHandP, u: number): TnHandP => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const tw = lerp(a.tw, b.tw, u);
  return {
    side: b.side, tw, pt: lerp(a.pt, b.pt, u), fi: a.fi.map((q, j) => q.map((v, k) => lerp(v, b.fi[j][k], u))) as TnHandP["fi"],
    thM: l3(a.thM, b.thM, u), thT: l3(a.thT, b.thT, u), D: b.D, curl: lerp(a.curl, b.curl, u), you: lerp(a.you, b.you, u), palm: tw > Math.PI / 2,
    pkJ: a.pkJ || b.pkJ ? (() => { const A = a.pkJ ?? pinkyJ(a), B = b.pkJ ?? pinkyJ(b); return [0, 1, 2, 3].map((i) => l3(A[i], B[i], u)) as [V3h, V3h, V3h, V3h]; })() : undefined,
    tup: lerp(a.tup ?? 0, b.tup ?? 0, u), thB: a.thB || b.thB ? l3(a.thB ?? THUMB_B, b.thB ?? THUMB_B, u) : undefined, zb: a.zb || b.zb ? [0, 1, 2, 3, 4].map((j) => lerp(a.zb?.[j] ?? 0, b.zb?.[j] ?? 0, u)) : undefined,
  };
};
/** the middle's PIP + DIP extra curl at the peak of its hook during the cross */
const CROSS_BEND = [1.25, 0.6];
/** the middle's extra LIFT toward the lens + the index's dip away from it at the peak of the pass */
const CROSS_LIFT = [-0.15, 0.2];
/** THE CROSS: c 0 = the V .. 1 = CROSSED (1.06 overshoot); wig = the middle finger's wiggle (-1..1) on "middle"; xl = the final X counter-
 *  rotated toward the thumb side by xl rad (the cross insert's hand is TILTED toward his nose: xl keeps BOTH legs of its X well off vertical) */
export const crossPose = (side: -1 | 1, c: number, wig = 0, xl = 0): TnHandP => {
  const V = tnHandP("V", side), X = tnHandP("crossed", side);
  const u1 = cl01(c / 0.3), u2 = cl01((c - 0.33) / 0.25), u3 = cl01((c - 0.8) / 0.2), ov = Math.max(0, c - 1) / 0.06;
  const sm = (x: number) => x * x * (3 - 2 * x);
  const H = { ...V, fi: V.fi.map((q) => [...q]) as TnHandP["fi"] };
  const m = H.fi[1], i = H.fi[0];
  // (CHANNEL-SAFETY fix) the two fingers must NEVER line up into one lone upright finger: the middle first BENDS hard (lifted toward the
  // lens + curled at PIP/DIP: a short HOOK), so its tip sweeps across the index's SHAFT far below the index tip (a T / narrow X: both tips +
  // both outlines always visible); the index only leans in toward the little side once the hook is across; the middle straightens OVER it
  // last into the wide X (middle tip toward the thumb side)
  const bend = sm(cl01(c / 0.5)) * (1 - sm(cl01((c - 0.62) / 0.28)));
  m[1] = lerp(lerp(V.fi[1][1], -0.35, sm(u1)), X.fi[1][1], sm(u3)) + CROSS_LIFT[0] * bend;
  m[0] = lerp(V.fi[1][0], X.fi[1][0] - xl - 0.05 * ov, sm(u2));
  m[2] = lerp(V.fi[1][2], X.fi[1][2], sm(u3)) + CROSS_BEND[0] * bend; m[3] = lerp(V.fi[1][3], X.fi[1][3], sm(u3)) + CROSS_BEND[1] * bend;
  const ui = sm(cl01((c - 0.35) / 0.4));
  i[0] = lerp(V.fi[0][0], X.fi[0][0] - xl, ui); i[1] = lerp(V.fi[0][1], X.fi[0][1], ui); i[2] = lerp(V.fi[0][2], X.fi[0][2], ui);
  i[1] += CROSS_LIFT[1] * bend;
  // the middle is drawn IN FRONT of the index for the whole cross (it passes over it, never behind)
  H.zb = [0, 30 * sm(cl01(c / 0.2)), 0, 0];
  // the wiggle on "middle": a quick side-to-side + a little bob (the V only)
  m[0] += 0.16 * wig * (1 - u2); m[1] += 0.12 * Math.abs(wig) * (1 - u2);
  // the thumb: out along the side from the start (the hand never reads as a two-finger mitten)
  H.thM = [...X.thM]; H.thT = [...X.thT];
  return H;
};

// ---------------- the 3D model ----------------
type Seg = { a: V3h; b: V3h; ra: number; rb: number; nd: V3h };
const nrm = (a: V3h): V3h => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const add = (a: V3h, b: V3h): V3h => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3h, b: V3h): V3h => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3h, k: number): V3h => [a[0] * k, a[1] * k, a[2] * k];
const crs = (a: V3h, b: V3h): V3h => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const fingerSegs = (j: number, q: Fj): Seg[] => {
  const out: Seg[] = [], ab = q[0];
  let a = 0, P = ROOT[j];
  for (let k = 0; k < 3; k++) {
    a += q[k + 1];
    const d: V3h = [Math.sin(ab) * Math.cos(a), -Math.cos(ab) * Math.cos(a), -Math.sin(a)], nd: V3h = [Math.sin(ab) * Math.sin(a), -Math.cos(ab) * Math.sin(a), Math.cos(a)];
    const Q = add(P, mul(d, LEN[j] * SEGF[k]));
    const r0 = RAD[j] * (1 - 0.05 * k), r1 = RAD[j] * (k === 2 ? 0.86 : 1 - 0.05 * (k + 1));
    out.push({ a: P, b: Q, ra: r0, rb: r1, nd });
    P = Q;
  }
  return out;
};
/** the little finger's joints (canonical: root, PIP, DIP, tip) of a hand: explicit (pkJ) or from its joint angles */
export const pinkyJ = (H: TnHandP): [V3h, V3h, V3h, V3h] => { if (H.pkJ) return H.pkJ; const S = fingerSegs(3, H.fi[3]); return [S[0].a, S[0].b, S[1].b, S[2].b]; };
/** the segments through explicit joints (radii as fingerSegs; the back of each segment = its side facing +z, the back of the hand) */
const jointSegs = (j: number, P: V3h[]): Seg[] => P.slice(1).map((Q, k) => {
  const A = P[k], d = nrm(sub(Q, A)), up: V3h = [0, 0, 1], nd = nrm(sub(up, mul(d, d[2])));
  return { a: A, b: Q, ra: RAD[j] * (1 - 0.05 * k), rb: RAD[j] * (k === 2 ? 0.86 : 1 - 0.05 * (k + 1)), nd };
});
const digitSegs = (H: TnHandP, j: number): Seg[] => (j === 3 && H.pkJ ? jointSegs(3, H.pkJ) : fingerSegs(j, H.fi[j]));
const thumbSegs = (H: TnHandP): Seg[] => {
  const tu = cl01(H.tup ?? 0);
  const M0 = tu > 0 ? l3(H.thM, HANDS.thumbs.thM as V3h, tu) : H.thM, T0 = tu > 0 ? l3(H.thT, HANDS.thumbs.thT as V3h, tu) : H.thT;
  const B = H.thB ?? THUMB_B, M = add(B, mul(nrm(sub(M0, B)), TH_L[0])), T = add(M, mul(nrm(sub(T0, M)), TH_L[1]));
  // the thumb's back (nail side): perpendicular to its tip segment, toward (-x, +z) (canonical)
  const d = nrm(sub(T, M)), w = nrm(crs(d, [0, 0, 1])), nd0 = nrm(add(mul([-0.75, 0, 0.66], 1), mul(d, 0)));
  const nd = nrm(sub(nd0, mul(d, nd0[0] * d[0] + nd0[1] * d[1] + nd0[2] * d[2])));
  void w;
  return [{ a: B, b: M, ra: TH_R[0], rb: TH_R[1], nd }, { a: M, b: T, ra: TH_R[1], rb: TH_R[2], nd }];
};

// ---------------- the view: mirror (side), twist, pitch, perspective ----------------
type Vw = { x: number; y: number; z: number; s: number };
const viewer = (H: TnHandP) => {
  const ct = Math.cos(H.tw), st = Math.sin(H.tw), cp = Math.cos(H.pt), sp = Math.sin(H.pt), mx = H.side === 1 ? -1 : 1, D = H.D ?? 1400;
  const rot = (P: V3h): V3h => {
    const x0 = P[0] * mx, y0 = P[1], z0 = P[2];
    const x1 = x0 * ct + z0 * st, z1 = -x0 * st + z0 * ct;
    const y2 = y0 * cp + z1 * sp, z2 = -y0 * sp + z1 * cp;
    return [x1, y2, z2];
  };
  const pr = (P: V3h): Vw => { const R = rot(P), s = D / Math.max(D * 0.25, D - R[2]); return { x: R[0] * s, y: R[1] * s, z: R[2], s }; };
  /** a direction's z after the view (does it face the lens?) */
  const dz = (d: V3h) => rot(d)[2] - rot([0, 0, 0])[2];
  return { pr, rot, dz };
};

/** (Spare Part) the canonical 3D model, exported for the test hand's contact solve */
export const TN_GEO = { ROOT, LEN, RAD, SEGF, THUMB_B, TH_L, TH_R, HT };
/** (Spare Part) digit i's tip PAD centre in CANONICAL 3D (0 thumb, 1 index .. 4 little; before the view) */
export const tnTip3 = (H: TnHandP, i: number): V3h => {
  if (i === 0) { const s = thumbSegs(H)[1]; return add(s.b, mul(nrm(sub(s.b, s.a)), -s.rb * 0.15)); }
  const S = digitSegs(H, i - 1)[2];
  return add(S.b, mul(nrm(sub(S.b, S.a)), -S.rb * 0.15));
};
/** (Spare Part) a canonical point -> hand-local 2D (the same view as tnHand) + its view depth */
export const tnProj = (H: TnHandP, P: V3h): [number, number, number] => { const q = viewer(H).pr(P); return [q.x, q.y, q.z]; };

// ---------------- 2D helpers ----------------
const capPts = (a: P2, b: P2, ra: number, rb: number, n = 9): P2[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 1e-4) { const r = Math.max(ra, rb), o: P2[] = []; for (let i = 0; i < 2 * n; i++) { const t = (i / (2 * n)) * Math.PI * 2; o.push([a[0] + Math.cos(t) * r, a[1] + Math.sin(t) * r]); } return o; }
  const ux = dx / L, uy = dy / L, ang = Math.atan2(uy, ux), dr = Math.max(-0.999, Math.min(0.999, (ra - rb) / L)), al = Math.acos(dr);
  const o: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = ang + al + (i / n) * (2 * Math.PI - 2 * al); o.push([a[0] + Math.cos(t) * ra, a[1] + Math.sin(t) * ra]); }
  for (let i = 0; i <= n; i++) { const t = ang - al + (i / n) * 2 * al; o.push([b[0] + Math.cos(t) * rb, b[1] + Math.sin(t) * rb]); }
  return o;
};
const fillP = (g: CanvasRenderingContext2D, pts: P2[], col: string | CanvasGradient) => { g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fillStyle = col; g.fill(); };
const pathP = (g: CanvasRenderingContext2D, polys: P2[][]) => { g.beginPath(); for (const pts of polys) { pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); } };
const hull2 = (pts: P2[]): P2[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
const chaikin = (pts: P2[], it = 2): P2[] => {
  let P = pts;
  for (let k = 0; k < it; k++) { const o: P2[] = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } P = o; }
  return P;
};
const shadeOf = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return `rgb(${Math.round(r * k)},${Math.round(g * (k - 0.06))},${Math.round(b * (k - 0.02))})`; };

// ---------------- landmarks (hand-local 2D units, before the arm's rotation + hk) ----------------
/** fingertip i (0 thumb, 1 index, 2 middle, 3 ring, 4 little): the tip PAD point (2D) + its depth */
export const tnTip = (H: TnHandP, i: number): P2 => {
  const V = viewer(H);
  if (i === 0) { const s = thumbSegs(H)[1]; const q = V.pr(add(s.b, mul(nrm(sub(s.b, s.a)), s.rb * 0.6))); return [q.x, q.y]; }
  const S = digitSegs(H, i - 1)[2], q = V.pr(add(S.b, mul(nrm(sub(S.b, S.a)), S.rb * 0.55)));
  return [q.x, q.y];
};
/** THE RUB (QA fix A1, every rubbing hand: BEAN 2 + 5, the philosopher 4): the crossed pair comes in from the screen-left side at RUB_HA
 *  (fingers up-and-across toward the nose, ~60 deg off vertical: never an upright lone finger), the back of the hand to the lens (the palm
 *  toward his face), and the GAP between the two tips lands on the FRONT / TOP of the nose ball (the tips straddle its centre, one each
 *  side; never under it at the nostrils). rubTarget = the card point the gap lands on for a nose centre Nc + radius rn (card units). */
export const RUB_HA = 1.2;
/** the rubbing hand: the thumb tucked behind the curled fingers (it never pokes toward his eye) */
export const rubHand = (H: TnHandP): TnHandP => ({ ...H, thM: [...TH_HOLD[0]], thT: [...TH_HOLD[1]] });
export const rubTarget = (Nc: P2, rn: number, rub: number): P2 => [Nc[0] + 0.25 * rn + 1.6 * rub, Nc[1] - 0.22 * rn + 2.4 * rub];
/** THE GAP between the crossed fingertips (the middle of the index + middle tips) + their distance (2D units) */
export const tnGap = (H: TnHandP): { c: P2; w: number } => {
  const a = tnTip(H, 1), b = tnTip(H, 2);
  return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], w: Math.hypot(a[0] - b[0], a[1] - b[1]) };
};

/** the palm slab's silhouette (hand-local 2D) for a view */
const palmPoly = (V: ReturnType<typeof viewer>): P2[] => {
  const top = OUT.map(([x, y]) => V.pr([x, y, HT * (0.55 + 0.45 * Math.cos(x / 30))])), bot = OUT.map(([x, y]) => V.pr([x, y, -HT]));
  return chaikin(hull2([...top, ...bot].map((q) => [q.x, q.y] as P2)), 2);
};
/** (Spare Part QA) the palm silhouette of a hand (hand-local 2D) + the convex hull helper (the test wrist's joint) */
export const tnPalm2 = (H: TnHandP): P2[] => palmPoly(viewer(H));
export const tnHull = (pts: P2[], smooth = 2): P2[] => chaikin(hull2(pts), smooth);
// ======================================================================================================================
// THE DRAWING (hand-local: wrist at 0,0, fingers toward -y)
// ======================================================================================================================
export type TnStyle = { skin: string; shade?: string; nail?: string; ink?: number; glowMid?: number };
type Part = { kind: "palm" | "finger" | "thumb"; j: number; z: number; segs: (Seg & { A: Vw; B: Vw })[] };
export const tnHand = (p: Pen, H: TnHandP, st: TnStyle) => {
  const g = p.g, V = viewer(H), skin = st.skin, sh = st.shade ?? shadeOf(skin, 0.86), ink = st.ink ?? 2.4, nailC = st.nail ?? "#ffeae4";
  g.save();
  g.lineJoin = "round"; g.lineCap = "round";
  const parts: Part[] = [];
  const mkPart = (kind: Part["kind"], j: number, segs: Seg[]): Part => {
    const S = segs.map((s) => ({ ...s, A: V.pr(s.a), B: V.pr(s.b) }));
    let z = 0, w = 0;
    S.forEach((s, k) => { const ww = k === 0 ? 1.2 : 1; z += ((s.A.z + s.B.z) / 2) * ww; w += ww; });
    return { kind, j, z: z / w, segs: S };
  };
  for (let j = 0; j < 4; j++) { const P = mkPart("finger", j, digitSegs(H, j)); P.z += H.zb?.[j] ?? 0; parts.push(P); }
  { const T = mkPart("thumb", 0, thumbSegs(H)); T.z += H.zb?.[4] ?? 0; parts.push(T); }
  // the palm slab
  const palm2 = palmPoly(V);
  const palmZ = V.pr([0, -17, 0]).z;
  parts.push({ kind: "palm", j: -1, z: palmZ + 0.5, segs: [] });
  parts.sort((a, b) => a.z - b.z);
  const backK = V.dz([0, 0, 1]);           // > 0: the back of the hand faces the lens
  const drawn: { j: number; polys: P2[][] }[] = [];
  const segPolys = (pt: Part, grow: number) => pt.segs.map((s) => capPts([s.A.x, s.A.y], [s.B.x, s.B.y], s.ra * s.A.s + grow, s.rb * s.B.s + grow));
  for (const pt of parts) {
    if (pt.kind === "palm") {
      // ink rim + fill (a soft light from the upper left)
      g.lineWidth = ink * 2; g.strokeStyle = INK; pathP(g, [palm2]); g.stroke();
      fillP(g, palm2, skin);
      g.save(); pathP(g, [palm2]); g.clip();
      let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
      for (const q of palm2) { mnx = Math.min(mnx, q[0]); mxx = Math.max(mxx, q[0]); mny = Math.min(mny, q[1]); mxy = Math.max(mxy, q[1]); }
      const gr = g.createLinearGradient(mnx, mny, mxx, mxy);
      gr.addColorStop(0, rgba("#ffffff", 0.22)); gr.addColorStop(0.45, rgba("#ffffff", 0)); gr.addColorStop(1, rgba("#7a3a5a", 0.16));
      g.fillStyle = gr; g.fillRect(mnx - 2, mny - 2, mxx - mnx + 4, mxy - mny + 4);
      if (backK > 0.2) {
        // the back of the hand: faint tendons wrist -> each knuckle
        g.strokeStyle = rgba("#c87a6a", 0.28 * backK); g.lineWidth = ink * 0.7;
        for (let j = 0; j < 4; j++) { const a = V.pr([ROOT[j][0] * 0.35, -6, HT]), b = V.pr([ROOT[j][0] * 0.92, ROOT[j][1] + 5, HT]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
      } else if (backK < -0.2) {
        // the palm: two soft creases
        g.strokeStyle = rgba(INK, 0.22 * -backK); g.lineWidth = ink * 0.65;
        const c1 = [V.pr([-16, -22, -HT]), V.pr([-4, -26, -HT]), V.pr([14, -25, -HT])], c2 = [V.pr([-15, -15, -HT]), V.pr([-9, -9, -HT]), V.pr([-6, -2, -HT])];
        for (const c of [c1, c2]) { g.beginPath(); g.moveTo(c[0].x, c[0].y); g.quadraticCurveTo(c[1].x, c[1].y, c[2].x, c[2].y); g.stroke(); }
      }
      g.restore();
      drawn.push({ j: -1, polys: [palm2] });
      continue;
    }
    const fing = pt.kind === "finger";
    const ink2 = segPolys(pt, ink), fill = segPolys(pt, 0);
    // (THE CROSS) a soft overlap shadow of this digit on every digit already drawn under it
    for (const d of drawn) {
      // (Spare Part) the OPPOSED thumb (thB set) also casts its soft shadow on the palm (it reads as a digit lying across it)
      if (d.j < 0 && !(pt.kind === "thumb" && H.thB)) continue;
      g.save(); pathP(g, d.polys); g.clip();
      g.fillStyle = rgba("#8a3a4a", 0.32);
      for (const q of fill) fillP(g, q.map(([x, y]) => [x + 2.2, y + 3.2] as P2), rgba("#8a3a4a", 0.3));
      g.restore();
    }
    for (const q of ink2) fillP(g, q, INK);
    const col = fing && pt.j === 1 && (st.glowMid ?? 0) > 0.01 ? mixHex(skin, "#fff2b0", 0.55 * (st.glowMid ?? 0)) : skin;
    for (const q of fill) fillP(g, q, col);
    // the shade side (away from the upper-left light)
    g.save(); pathP(g, fill); g.clip();
    g.strokeStyle = sh;
    for (const s of pt.segs) { const r = s.ra * s.A.s; g.lineWidth = r * 0.85; g.beginPath(); g.moveTo(s.A.x + r * 0.5, s.A.y + r * 0.45); g.lineTo(s.B.x + r * 0.5, s.B.y + r * 0.45); g.stroke(); }
    // a soft highlight along the lit side
    g.strokeStyle = rgba("#ffffff", 0.32);
    for (const s of pt.segs) { const r = s.ra * s.A.s; g.lineWidth = r * 0.32; g.beginPath(); g.moveTo(s.A.x - r * 0.45, s.A.y - r * 0.2); g.lineTo(s.B.x - r * 0.45, s.B.y - r * 0.2); g.stroke(); }
    g.restore();
    // knuckle creases at the joints (two little ticks on the back of the finger, when the back faces us)
    g.strokeStyle = rgba(INK, 0.62); g.lineWidth = ink * 0.55;
    for (let k = 1; k < pt.segs.length; k++) {
      const s = pt.segs[k], prev = pt.segs[k - 1];
      if (V.dz(s.nd) < 0.15 && V.dz(prev.nd) < 0.15) continue;
      const c: P2 = [s.A.x, s.A.y], dx = pt.segs[k].B.x - prev.A.x, dy = pt.segs[k].B.y - prev.A.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r = s.ra * s.A.s * 0.62;
      if (Math.hypot(s.B.x - s.A.x, s.B.y - s.A.y) < s.ra * 0.8) continue;
      for (const o of [-0.22, 0.22]) { g.beginPath(); g.moveTo(c[0] - nx * r + (dx / l) * o * r, c[1] - ny * r + (dy / l) * o * r); g.lineTo(c[0] + nx * r * 0.55 + (dx / l) * o * r, c[1] + ny * r * 0.55 + (dy / l) * o * r); g.stroke(); }
    }
    // the NAIL on the back of the last segment (when it faces the lens)
    const L = pt.segs[pt.segs.length - 1], fz = V.dz(L.nd);
    if (fz > 0.08) {
      const d = nrm(sub(L.b, L.a)), r = L.rb, side = nrm(crs(d, L.nd));
      const c0 = add(add(L.b, mul(d, -r * (fing ? 0.5 : 0.7))), mul(L.nd, r * 0.78));
      const C2 = V.pr(c0), A2 = V.pr(add(c0, mul(d, r * (fing ? 0.68 : 0.62)))), B2 = V.pr(add(c0, mul(side, r * 0.66)));
      const E: P2[] = [];
      for (let i = 0; i < 22; i++) { const t = (i / 22) * Math.PI * 2; E.push([C2.x + (A2.x - C2.x) * Math.cos(t) + (B2.x - C2.x) * Math.sin(t), C2.y + (A2.y - C2.y) * Math.cos(t) + (B2.y - C2.y) * Math.sin(t)]); }
      g.globalAlpha = Math.min(1, fz / 0.3);
      fillP(g, E, nailC); g.strokeStyle = rgba(INK, 0.85); g.lineWidth = ink * 0.6; pathP(g, [E]); g.stroke();
      // the nail's lunula line + a highlight
      g.strokeStyle = rgba("#e8a8a0", 0.7); g.lineWidth = ink * 0.4;
      g.beginPath(); g.moveTo(C2.x - (A2.x - C2.x) * 0.55 + (B2.x - C2.x) * 0.6, C2.y - (A2.y - C2.y) * 0.55 + (B2.y - C2.y) * 0.6); g.lineTo(C2.x - (A2.x - C2.x) * 0.55 - (B2.x - C2.x) * 0.6, C2.y - (A2.y - C2.y) * 0.55 - (B2.y - C2.y) * 0.6); g.stroke();
      g.fillStyle = rgba("#ffffff", 0.75); g.beginPath(); g.arc(C2.x + (A2.x - C2.x) * 0.3 - (B2.x - C2.x) * 0.3, C2.y + (A2.y - C2.y) * 0.3 - (B2.y - C2.y) * 0.3, Math.hypot(B2.x - C2.x, B2.y - C2.y) * 0.26, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
    }
    // finger roots merge into the palm (drawn after the palm only): a skin cover over the root, clipped to the palm
    const palmDrawn = drawn.find((d) => d.j === -1);
    if (fing && palmDrawn && H.fi[pt.j][1] < 0.9 && !((H.zb?.[pt.j] ?? 0) > 1 && H.thB)) {
      const s0 = pt.segs[0], r = s0.ra * s0.A.s;
      g.save(); pathP(g, [palm2]); g.clip();
      const k = 0.4, e: P2 = [lerp(s0.A.x, s0.B.x, k), lerp(s0.A.y, s0.B.y, k)];
      g.strokeStyle = skin; g.lineWidth = 2 * r + 0.6; g.beginPath(); g.moveTo(s0.A.x - (s0.B.x - s0.A.x) * 0.6, s0.A.y - (s0.B.y - s0.A.y) * 0.6); g.lineTo(e[0], e[1]); g.stroke();
      g.restore();
    }
    // (Spare Part) the OPPOSED thumb (thB set) lies over the palm: its base end merges into the thenar pad (a skin cover clipped to the palm)
    if (pt.kind === "thumb" && H.thB && palmDrawn) {
      const s0 = pt.segs[0], r = s0.ra * s0.A.s;
      g.save(); pathP(g, [palm2]); g.clip();
      g.strokeStyle = skin; g.lineWidth = 2 * r - 0.4; g.beginPath(); g.moveTo(s0.A.x - (s0.B.x - s0.A.x) * 0.8, s0.A.y - (s0.B.y - s0.A.y) * 0.8); g.lineTo(lerp(s0.A.x, s0.B.x, 0.3), lerp(s0.A.y, s0.B.y, 0.3)); g.stroke();
      g.restore();
    }
    // the fist's KNUCKLE bump (a curled finger seen from the back): a skin bump + an ink arc over the palm's top edge
    if (fing && backK > 0.3 && H.fi[pt.j][1] > 0.9 && palmDrawn) {
      const kq = V.pr(add(ROOT[pt.j], [0, 0, HT * 0.4])), r = RAD[pt.j] * 1.08 * kq.s;
      g.fillStyle = skin; g.beginPath(); g.ellipse(kq.x, kq.y, r, r * 0.82, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = INK; g.lineWidth = ink * 1.1; g.beginPath(); g.ellipse(kq.x, kq.y, r, r * 0.82, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
      g.fillStyle = rgba("#ffffff", 0.35); g.beginPath(); g.ellipse(kq.x - r * 0.25, kq.y - r * 0.35, r * 0.4, r * 0.22, 0, 0, Math.PI * 2); g.fill();
    }
    drawn.push({ j: pt.kind === "thumb" ? 9 : pt.j, polys: fill });
  }
  // (QA fix B5) THE POINT AT THE LENS ("you" pose): the index comes straight at us, so it is drawn as the classic FORESHORTENED fingertip
  // (a fat round pad + its nail disc) in front of the curled fist; it grows in with the blend (never pops)
  const yk = cl01(((H.you ?? 0) - 0.5) * 2);
  if (yk > 0.01) {
    const S = fingerSegs(0, H.fi[0]), a = V.pr(S[0].a), m = V.pr(S[1].a), c: P2 = [lerp(a.x, m.x, 0.7), lerp(a.y, m.y, 0.7) - RAD[0] * 0.3], r = RAD[0] * 1.6 * yk * m.s;
    g.fillStyle = INK; g.beginPath(); g.arc(c[0], c[1], r + ink * 1.1, 0, Math.PI * 2); g.fill();
    g.fillStyle = skin; g.beginPath(); g.arc(c[0], c[1], r, 0, Math.PI * 2); g.fill();
    g.save(); g.beginPath(); g.arc(c[0], c[1], r, 0, Math.PI * 2); g.clip();
    g.fillStyle = rgba("#7a3a5a", 0.2); g.beginPath(); g.arc(c[0] + r * 0.35, c[1] + r * 0.4, r * 0.95, 0, Math.PI * 2); g.fill();
    g.restore();
    // the nail disc on the top of the tip (facing us + up), its highlight, the pad crease
    g.fillStyle = nailC; g.beginPath(); g.ellipse(c[0] - r * 0.05, c[1] - r * 0.32, r * 0.55, r * 0.42, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = rgba(INK, 0.85); g.lineWidth = ink * 0.7; g.stroke();
    g.fillStyle = rgba("#ffffff", 0.8); g.beginPath(); g.ellipse(c[0] - r * 0.22, c[1] - r * 0.42, r * 0.16, r * 0.1, -0.4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = rgba(INK, 0.4); g.lineWidth = ink * 0.6; g.beginPath(); g.arc(c[0], c[1] + r * 0.1, r * 0.55, Math.PI * 0.2, Math.PI * 0.8); g.stroke();
  }
  g.restore();
};
const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
};
