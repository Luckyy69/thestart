// OWNER: cast (agent c). THE BIG HAND: BEAN's arms + hands as REAL 3D CAPSULES (world metres) projected through the shot camera onto
// one camera-facing card in FRONT of them (every point is moved along its camera ray onto the card plane: it lands exactly where the 3D
// point is in EVERY camera: perspective-correct raised, flat on the table, side-on, folded). Drawn as a flat inked cartoon:
//   - one capsule per bone segment (tapered), skin fill + a soft crescent shade away from the light + an ink rim;
//   - each finger = a UNION of its 3 segments (inks first, fills after: one smooth inked sausage), knuckle creases + a NAIL on the back
//     of the tip (only where the back faces the lens), a pad line on the palm side;
//   - the PALM = a thick rounded slab (the hull of its back + palm outlines: a side band reads when seen low);
//   - painter's order: arm -> forearm -> fingers BEHIND the palm (the folded middle finger tucked under) -> palm -> thumb + fingers in
//     front (farthest first), each front finger "merges" into the palm at its knuckle (no mitten seam);
//   - the X-RAY (deskAt.xray): the skin turns cyan glass, ivory cartoon BONES (phalanges with knobbly ends, metacarpals, radius + ulna) +
//     long ivory TENDON strings from every fingertip down into the forearm (no muscle anywhere in the hand);
//   - the RIPPLE: soft lumps travelling up the forearm under the skin (rph), each with a crease tick.
// Also: the table-top SHADOW decal (a flat fx card: the hand's capsules projected from the desk lamp onto the table, dark where they
// touch, fading with height: the ring finger's shadow never separates).
import { Pen, INK } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { V3 } from "./story";
import { P2, WHITE, rgba, cl01, lerp } from "./cast_kit";
import { CamB, ndc, visH } from "./fx_cam";

// ---------------- small vector kit ----------------
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** rotate v about the unit axis k by angle a (Rodrigues) */
export const rot3 = (v: V3, k: V3, a: number): V3 => { const c = Math.cos(a), s = Math.sin(a), kv = cross(k, v), d = dot(k, v); return [v[0] * c + kv[0] * s + k[0] * d * (1 - c), v[1] * c + kv[1] * s + k[1] * d * (1 - c), v[2] * c + kv[2] * s + k[2] * d * (1 - c)]; };

// ---------------- the hand model (world metres; a LEFT or RIGHT hand) ----------------
/** a hand frame: W the wrist centre, v along the fingers, u across the knuckles (thumb -> little), n out of the BACK of the hand */
export type HandFrame = { W: V3; v: V3; u: V3; n: V3 };
/** the pose: flex[i] = [mcp, pip, dip] (rad, + = curl toward the palm, - = lift toward the back) for index..little (i 0..3); spread[i]
 *  (rad, + = toward the little side); thumb = [out (abduction from the palm edge), curl (toward the palm), tip curl, across (toward the
 *  little finger: a fist / point)]; k = size scale; lift[i] = an extra lift of finger i's tip (m, toward the back: the ring's strain) */
export type HandPose = { flex: number[][]; spread: number[]; thumb: [number, number, number, number]; k: number; lift?: number[]; shiv?: number[] };
export const HAND_K = 1;
const PL = 0.098, PT = 0.029, PWK = 0.112, PWW = 0.088;
const KU = [-0.041, -0.0135, 0.0135, 0.04], KV = [0.0, 0.007, 0.002, -0.011];
const FR = [0.0138, 0.0143, 0.0136, 0.0118];
const FLEN = [[0.05, 0.031, 0.026], [0.055, 0.035, 0.028], [0.051, 0.033, 0.026], [0.039, 0.025, 0.022]];
export const OPEN_POSE = (): HandPose => ({ flex: [[0.05, 0.08, 0.05], [0.04, 0.07, 0.05], [0.05, 0.08, 0.05], [0.06, 0.1, 0.06]], spread: [-0.16, -0.04, 0.07, 0.2], thumb: [0.62, 0.12, 0.12, 0], k: HAND_K });
export const FLAT_POSE = (): HandPose => ({ flex: [[0, 0.02, 0.02], [0, 0.02, 0.02], [0, 0.02, 0.02], [0, 0.02, 0.02]], spread: [-0.15, -0.04, 0.06, 0.19], thumb: [0.55, 0.05, 0.08, 0], k: HAND_K });
export const RELAX_POSE = (): HandPose => ({ flex: [[0.45, 0.6, 0.35], [0.5, 0.65, 0.4], [0.55, 0.7, 0.4], [0.6, 0.75, 0.45]], spread: [-0.08, -0.02, 0.04, 0.12], thumb: [0.4, 0.3, 0.3, 0.15], k: HAND_K });
export const FIST_POSE = (): HandPose => ({ flex: [[1.45, 1.6, 0.9], [1.5, 1.65, 0.9], [1.5, 1.65, 0.9], [1.5, 1.6, 0.9]], spread: [-0.04, 0, 0.03, 0.06], thumb: [0.25, 0.7, 0.5, 0.75], k: HAND_K });
export const POINT_POSE = (): HandPose => ({ flex: [[0, 0.03, 0.02], [1.5, 1.65, 0.9], [1.5, 1.65, 0.9], [1.5, 1.6, 0.9]], spread: [-0.03, 0, 0.03, 0.06], thumb: [0.3, 0.7, 0.5, 0.7], k: HAND_K });
export const mixPoseH = (a: HandPose, b: HandPose, u: number): HandPose => ({
  flex: a.flex.map((r, i) => r.map((x, j) => lerp(x, b.flex[i][j], u))), spread: a.spread.map((x, i) => lerp(x, b.spread[i], u)),
  thumb: a.thumb.map((x, i) => lerp(x, b.thumb[i], u)) as HandPose["thumb"], k: lerp(a.k, b.k, u), lift: b.lift ?? a.lift, shiv: b.shiv ?? a.shiv,
});
/** an orthonormal hand frame from the wrist, the finger direction and a hint for the back normal */
export const frameOf = (W: V3, v0: V3, nHint: V3, left: boolean): HandFrame => {
  const v = nrm(v0), n = nrm(sub(nHint, mul(v, dot(nHint, v))));
  // u (thumb -> little): for a LEFT hand with its back along n and fingers along v, the little finger is on the side of cross(v, n)
  const u = left ? nrm(cross(n, v)) : nrm(cross(v, n));
  return { W, v, u, n };
};
const PT_ = (Fr: HandFrame, k: number, a: number, b: number, c: number): V3 => add(Fr.W, add(mul(Fr.u, a * k), add(mul(Fr.v, b * k), mul(Fr.n, c * k))));

/** a 3D capsule part */
export type Cap = { a: V3; b: V3; ra: number; rb: number };
/** one drawable PART: a union of capsules (a finger, the thumb, the forearm ...) or the palm slab */
export type Part = {
  id: string; caps: Cap[]; col: string; shade: string; ink: number;
  /** finger-like: joints (crease ticks), the nail on the last capsule's tip (back side normal), pad lines */
  joints?: { P: V3; d: V3; r: number; back: V3 }[]; nail?: { c: V3; d: V3; b: V3; r: number };
  /** the palm slab: back + front outlines (world) */
  slab?: { top: V3[]; bot: V3[]; nBack: V3 };
  /** merge this part's base into the palm (front fingers): the base point + radius */
  merge?: { P: V3; r: number };
  /** bones for the X-ray: polylines with radii */
  bones?: Cap[]; tendon?: V3[];
  /** "front" | "back" | "arm" (draw class) + the sort depth */
  cls?: "arm" | "back" | "palm" | "front"; depth?: number;
  /** a sleeve band: stripe ticks (the tee) */
  stripe?: { P: V3; d: V3; r: number; col: string };
  /** the forearm's ripple lumps: crease ticks at these points */
  lumps?: { P: V3; d: V3; r: number; k: number }[];
};

/** build a hand's parts (world). left = BEAN's left hand. skin colours given. */
export const handParts = (Fr: HandFrame, P: HandPose, skin: string, shadeC: string, ink: number, tag: string): Part[] => {
  const k = P.k, out: Part[] = [];
  // ---- the palm slab: a rounded trapezoid (wrist edge narrower), the thenar bulge on the thumb side ----
  const outline: [number, number][] = [];
  const N = 28;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const vv = PL * 0.5 + PL * 0.52 * s, w = lerp(PWW, PWK, cl01(0.5 + 0.5 * s)) * 0.5;
    const sq = Math.sign(c) * Math.pow(Math.abs(c), 0.55);
    let uu = w * sq;
    if (c < 0 && s < 0.4) uu -= 0.012 * Math.sin(Math.PI * cl01((0.4 - s) / 1.2)) * -c; // the thenar bulge (thumb side, low)
    outline.push([uu, Math.max(0.004, vv)]);
  }
  const thk = (b: number) => PT * 0.5 * lerp(1.0, 0.62, cl01(b / PL));
  const top = outline.map(([a, b]) => PT_(Fr, k, a, b, thk(b))), bot = outline.map(([a, b]) => PT_(Fr, k, a, b, -thk(b)));
  const palmC = PT_(Fr, k, 0, PL * 0.5, 0);
  const metac: Cap[] = KU.map((x, i) => ({ a: PT_(Fr, k, x * 0.55, 0.012, 0), b: PT_(Fr, k, x, PL + KV[i] - 0.006, 0), ra: 0.0045 * k, rb: 0.006 * k }));
  out.push({ id: `${tag}palm`, caps: [], col: skin, shade: shadeC, ink, slab: { top, bot, nBack: Fr.n }, bones: [...metac, { a: PT_(Fr, k, -0.02, 0.004, 0), b: PT_(Fr, k, 0.022, 0.004, 0), ra: 0.012 * k, rb: 0.012 * k }], cls: "palm", depth: 0, merge: { P: palmC, r: 0 } });
  // ---- the four fingers ----
  for (let i = 0; i < 4; i++) {
    const base = PT_(Fr, k, KU[i], PL + KV[i] - 0.004, 0);
    const d0 = nrm(add(mul(Fr.v, Math.cos(P.spread[i])), mul(Fr.u, Math.sin(P.spread[i]))));
    const ax = nrm(cross(Fr.n, d0)); // the flex axis (+ angle turns d toward -n: the palm side)
    let d = d0, back = Fr.n, Pp = base, th = 0;
    const caps: Cap[] = [], joints: Part["joints"] = [], bones: Cap[] = [], r0 = FR[i] * k;
    for (let j = 0; j < 3; j++) {
      th = P.flex[i][j];
      // + flex curls toward the palm (-n): rotate about ax so that d moves toward -n
      d = nrm(rot3(d, ax, th)); back = nrm(rot3(back, ax, th));
      let L = FLEN[i][j] * k;
      if (j === 0) L += 0.004 * k;
      const Q = add(Pp, mul(d, L));
      const ra = r0 * (1 - 0.06 * j), rb = r0 * (1 - 0.06 * (j + 1)) * (j === 2 ? 0.96 : 1);
      caps.push({ a: Pp, b: Q, ra, rb });
      bones.push({ a: add(Pp, mul(d, 0.004 * k)), b: add(Q, mul(d, j === 2 ? -0.006 * k : -0.002 * k)), ra: ra * 0.34, rb: rb * (j === 2 ? 0.3 : 0.34) });
      if (j > 0) joints.push({ P: Pp, d, r: ra, back });
      Pp = Q;
    }
    const tipBack = back, tipD = d, tip = Pp;
    const last = caps[2];
    const nailC = add(mix3(last.a, last.b, 0.52), mul(tipBack, last.rb * 0.62));
    // the ring's STRAIN: the tip rises a hair (lift, m, toward the back) + a sideways shiver (shiv, m): bent smoothly from the knuckle
    const lf = P.lift?.[i] ?? 0, sv = P.shiv?.[i] ?? 0;
    let tipShift: V3 = [0, 0, 0];
    if (lf || sv) {
      tipShift = add(mul(Fr.n, lf), mul(Fr.u, sv));
      caps[0].b = add(caps[0].b, mul(tipShift, 0.3)); caps[1].a = caps[0].b;
      caps[1].b = add(caps[1].b, mul(tipShift, 0.7)); caps[2].a = caps[1].b;
      caps[2].b = add(caps[2].b, tipShift);
    }
    out.push({
      id: `${tag}f${i + 1}`, caps, col: skin, shade: shadeC, ink, joints, nail: { c: add(nailC, mul(tipShift, 0.85)), d: tipD, b: tipBack, r: last.rb }, merge: { P: base, r: r0 * 0.95 },
      bones, tendon: [add(tip, mul(tipD, -0.008 * k)), ...caps.map((c) => c.a).reverse(), PT_(Fr, k, KU[i] * 0.4, 0.0, 0)],
    });
  }
  // ---- the thumb: metacarpal (the thenar) + 2 phalanges ----
  {
    const [ab, cu, tc, ac] = P.thumb;
    const base = PT_(Fr, k, -0.03, 0.022, -0.004);
    let d = nrm(add(mul(Fr.v, Math.cos(ab)), mul(Fr.u, -Math.sin(ab))));
    d = nrm(add(d, mul(Fr.n, -0.25)));
    // across (toward the little finger, over the palm) + curl (toward the palm side)
    d = nrm(add(mul(d, 1 - 0.5 * ac), add(mul(Fr.u, 0.9 * ac), mul(Fr.n, -0.6 * ac))));
    const ax = nrm(cross(Fr.n, d));
    const caps: Cap[] = [], joints: Part["joints"] = [], bones: Cap[] = [];
    let Pp = base, back = Fr.n;
    const lens = [0.042, 0.034, 0.03], rads = [0.019, 0.0165, 0.015];
    for (let j = 0; j < 3; j++) {
      const a = j === 0 ? 0 : j === 1 ? cu : tc;
      d = nrm(rot3(d, ax, a)); back = nrm(rot3(back, ax, a));
      const Q = add(Pp, mul(d, lens[j] * k));
      caps.push({ a: Pp, b: Q, ra: rads[j] * k * (j === 0 ? 1.15 : 1), rb: rads[Math.min(2, j + 1)] * k * (j === 2 ? 0.95 : 1) });
      bones.push({ a: add(Pp, mul(d, 0.004 * k)), b: add(Q, mul(d, -0.003 * k)), ra: rads[j] * k * 0.32, rb: rads[j] * k * 0.3 });
      if (j > 0) joints.push({ P: Pp, d, r: rads[j] * k, back });
      Pp = Q;
    }
    const last = caps[2];
    out.push({
      id: `${tag}f0`, caps, col: skin, shade: shadeC, ink, joints, nail: { c: add(mix3(last.a, last.b, 0.5), mul(back, last.rb * 0.6)), d, b: back, r: last.rb }, merge: { P: add(base, mul(d, 0.012 * k)), r: 0.017 * k },
      bones, tendon: [add(Pp, mul(d, -0.008 * k)), ...caps.map((c) => c.a).reverse(), PT_(Fr, k, -0.012, 0.0, 0)],
    });
  }
  void palmC;
  return out;
};

// ---------------- projection onto a camera-facing card ----------------
export type Proj = { O: V3; S: number; yaw: number; nh: V3; rt: V3; C: V3; cx: number; cy: number; Q: V3 };
/** a card plane facing the camera, in front of every given point (+ margin): S fits the points' projection into 540 x 920 units */
export const projFor = (B: CamB, pts: { P: V3; r: number }[], margin = 0.012, Sfix?: number): Proj => {
  const C = B.C;
  let cx = 0, cz = 0;
  for (const q of pts) { cx += q.P[0]; cz += q.P[2]; }
  cx /= pts.length; cz /= pts.length;
  const H: V3 = [cx, 0, cz], nh = nrm([C[0] - H[0], 0, C[2] - H[2]]), yaw = Math.atan2(nh[0], nh[2]), rt: V3 = [Math.cos(yaw), 0, -Math.sin(yaw)];
  let off = -1e9;
  for (const q of pts) off = Math.max(off, dot(sub(q.P, H), nh) + q.r);
  const dc = dot(sub(C, H), nh);
  off = Math.min(off + margin, dc - 0.08);
  const Q: V3 = add(H, mul(nh, off));
  // plane coords (metres) of every point
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  const pc = (P: V3) => { const dX = sub(P, C), s = dot(nh, sub(Q, C)) / (dot(nh, dX) || 1e-6), X = add(C, mul(dX, s)); return [dot(rt, sub(X, Q)), X[1] - Q[1], s] as const; };
  for (const q of pts) { const [lx, ly, s] = pc(q.P), r = q.r * s; x0 = Math.min(x0, lx - r); x1 = Math.max(x1, lx + r); y0 = Math.min(y0, ly - r); y1 = Math.max(y1, ly + r); }
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const S = Sfix ?? Math.max((x1 - x0) / (520 * SU), (y1 - y0) / (900 * SU), 0.05);
  const O = add(add(Q, mul(rt, mx)), [0, my - 475 * SU * S, 0]);
  return { O, S, yaw, nh, rt, C, cx: mx, cy: my, Q };
};
/** world -> card units + the projected scale factor (metres on the card per metre at the point) */
export const pj = (J: Proj, P: V3): [number, number, number] => {
  const dX = sub(P, J.C), s = dot(J.nh, sub(J.Q, J.C)) / (dot(J.nh, dX) || 1e-6), X = add(J.C, mul(dX, s)), u = SU * J.S;
  return [300 + dot(J.rt, sub(X, J.O)) / u, 975 - (X[1] - J.O[1]) / u, s / u];
};
/** the card for a Proj (fx_cam Card) */
export const cardOfProj = (J: Proj) => ({ O: J.O, S: J.S, yaw: J.yaw, roll: 0 });
/** the canvas tier for a card of scale S whose drawing centre sits at the world point M */
export const tierAt = (B: CamB, S: number, M: V3, cap = 2048): [number, number, number] => {
  const d = Math.max(0.15, ndc(B, M)[2]), pxH = ((1000 * SU * S) / visH(B, d)) * 2560;
  let h = 2048;
  for (const T of [400, 800, 1280, 2048]) if (pxH * 0.92 <= T) { h = T; break; }
  h = Math.min(cap, h);
  return [Math.round(h * 0.6), h, h / 1000];
};

// ---------------- 2D drawing (card units) ----------------
type C2 = { a: P2; b: P2; ra: number; rb: number };
/** the outline polygon of a 2D tapered capsule */
export const capPts = (c: C2, n = 14): P2[] => {
  const dx = c.b[0] - c.a[0], dy = c.b[1] - c.a[1], d = Math.hypot(dx, dy);
  const circ = (x: number, y: number, r: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 2 * n; i++) { const t = (i / (2 * n)) * Math.PI * 2; o.push([x + Math.cos(t) * r, y + Math.sin(t) * r]); } return o; };
  if (d <= Math.abs(c.ra - c.rb) + 1e-3) return c.ra >= c.rb ? circ(c.a[0], c.a[1], c.ra) : circ(c.b[0], c.b[1], c.rb);
  const ph = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (c.ra - c.rb) / d)));
  const o: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = ph + al + ((2 * Math.PI - 2 * al) * i) / n; o.push([c.a[0] + Math.cos(t) * c.ra, c.a[1] + Math.sin(t) * c.ra]); }
  for (let i = 0; i <= n; i++) { const t = ph - al + ((2 * al) * i) / n; o.push([c.b[0] + Math.cos(t) * c.rb, c.b[1] + Math.sin(t) * c.rb]); }
  return o;
};
const hull = (pts: P2[]): P2[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
/** a pre-projected drawable (computed in castAt, drawn later by the pool) */
export type D2 = {
  id: string; caps: C2[]; col: string; shade: string; ink: number; cls: string; depth: number;
  joints: { P: P2; n: P2; w: number; back: boolean }[]; nail?: { pts: P2[]; k: number }; slab?: { hull: P2[]; face: P2[]; back: boolean };
  merge?: { P: P2; r: number }; bones: C2[]; tendon: P2[]; stripe?: { a: P2; b: P2; w: number; col: string }; lumps: { P: P2; n: P2; w: number; k: number }[];
};
export type HandDraw = { items: D2[]; xray: number; light: number; key: string };
const q1 = (v: number) => Math.round(v * 10) / 10;

/** project parts for a camera + card: sorted, classified (behind / front of the palm), with screen-space joint ticks */
export const projectParts = (J: Proj, parts: Part[], B: CamB, palmN?: V3, refDepth?: number): D2[] => {
  /** ink: P.ink is the line width in metres AT refDepth (the body card's distance), so the arm's ink matches the body's on screen */
  const inkU = (w: number) => Math.max(1.6, (w * (dot(J.nh, sub(J.Q, J.C)) / (refDepth ?? dot(J.nh, sub(J.Q, J.C))))) / (SU * J.S));
  const camDir = (P: V3) => nrm(sub(B.C, P));
  const palm = parts.find((p) => p.slab);
  const pc = palm ? mix3(palm.slab!.top[0], palm.slab!.bot[Math.floor(palm.slab!.bot.length / 2)], 0.5) : null;
  let palmCentre: V3 | null = null;
  if (palm) { let s: V3 = [0, 0, 0]; for (const q of palm.slab!.top) s = add(s, q); for (const q of palm.slab!.bot) s = add(s, q); palmCentre = mul(s, 1 / (2 * palm.slab!.top.length)); }
  void pc;
  const out: D2[] = [];
  for (const P of parts) {
    const caps: C2[] = P.caps.map((c) => { const A = pj(J, c.a), Bq = pj(J, c.b); return { a: [A[0], A[1]], b: [Bq[0], Bq[1]], ra: c.ra * A[2], rb: c.rb * Bq[2] }; });
    let mid: V3 = [0, 0, 0], nm = 0;
    for (const c of P.caps) { mid = add(mid, add(c.a, c.b)); nm += 2; }
    if (P.slab) { for (const q of P.slab.top) { mid = add(mid, q); nm++; } }
    mid = mul(mid, 1 / Math.max(1, nm));
    const depth = len3(sub(mid, B.C));
    let cls: string = P.cls ?? "front";
    if (!P.cls && palmCentre && palmN) {
      // a finger part is BEHIND the palm when its outer half lies on the far side of the palm plane from the lens
      const sideCam = Math.sign(dot(sub(B.C, palmCentre), palmN)) || 1;
      const outer = P.caps.length >= 2 ? mix3(P.caps[1].a, P.caps[P.caps.length - 1].b, 0.6) : mid;
      const sd = dot(sub(outer, palmCentre), palmN) * sideCam;
      cls = sd < -0.03 ? "back" : "front";
    }
    const joints = (P.joints ?? []).map((jt) => {
      const A = pj(J, jt.P), Bq = pj(J, add(jt.P, mul(jt.d, 0.01))), dx = Bq[0] - A[0], dy = Bq[1] - A[1], l = Math.hypot(dx, dy) || 1;
      return { P: [A[0], A[1]] as P2, n: [-dy / l, dx / l] as P2, w: jt.r * A[2] * 0.62 * Math.min(1, l / (0.01 * A[2]) + 0.3), back: dot(jt.back, camDir(jt.P)) > 0 };
    });
    let nail: D2["nail"];
    if (P.nail) {
      const N = P.nail, vis = dot(N.b, camDir(N.c));
      if (vis > 0.08) {
        const sd = nrm(cross(N.d, N.b)), pts: P2[] = [];
        for (let i = 0; i < 16; i++) { const t = (i / 16) * Math.PI * 2; const W = add(N.c, add(mul(sd, Math.cos(t) * N.r * 0.62), mul(N.d, Math.sin(t) * N.r * 0.78 + (Math.sin(t) > 0 ? 0.002 : 0)))); const A = pj(J, add(W, mul(N.b, 0.002))); pts.push([A[0], A[1]]); }
        nail = { pts, k: cl01((vis - 0.08) / 0.25) };
      }
    }
    let slab: D2["slab"];
    if (P.slab) {
      const T2 = P.slab.top.map((q) => { const A = pj(J, q); return [A[0], A[1]] as P2; }), Bt = P.slab.bot.map((q) => { const A = pj(J, q); return [A[0], A[1]] as P2; });
      const back = dot(P.slab.nBack, camDir(palmCentre ?? mid)) > 0;
      slab = { hull: hull([...T2, ...Bt]), face: back ? T2 : Bt, back };
    }
    const merge = P.merge && P.merge.r > 0 ? (() => { const A = pj(J, P.merge!.P); return { P: [A[0], A[1]] as P2, r: P.merge!.r * A[2] }; })() : undefined;
    const bones = (P.bones ?? []).map((c) => { const A = pj(J, c.a), Bq = pj(J, c.b); return { a: [A[0], A[1]] as P2, b: [Bq[0], Bq[1]] as P2, ra: c.ra * A[2], rb: c.rb * Bq[2] }; });
    const tendon = (P.tendon ?? []).map((q) => { const A = pj(J, q); return [A[0], A[1]] as P2; });
    const stripe = P.stripe ? (() => { const A = pj(J, P.stripe!.P), Bq = pj(J, add(P.stripe!.P, mul(P.stripe!.d, 0.01))), dx = Bq[0] - A[0], dy = Bq[1] - A[1], l = Math.hypot(dx, dy) || 1; const w = P.stripe!.r * A[2]; return { a: [A[0] - (dy / l) * w, A[1] + (dx / l) * w] as P2, b: [A[0] + (dy / l) * w, A[1] - (dx / l) * w] as P2, w: 0.012 * A[2], col: P.stripe!.col }; })() : undefined;
    const lumps = (P.lumps ?? []).map((L) => { const A = pj(J, L.P), Bq = pj(J, add(L.P, mul(L.d, 0.01))), dx = Bq[0] - A[0], dy = Bq[1] - A[1], l = Math.hypot(dx, dy) || 1; return { P: [A[0], A[1]] as P2, n: [-dy / l, dx / l] as P2, w: L.r * A[2], k: L.k }; });
    out.push({ id: P.id, caps, col: P.col, shade: P.shade, ink: inkU(P.ink), cls, depth, joints, nail, slab, merge, bones, tendon, stripe, lumps });
  }
  return out;
};
/** the draw order: arms first (as listed), then BEHIND parts (farthest first), the palm, then FRONT parts (farthest first) */
export const orderParts = (items: D2[]): D2[] => {
  const arm = items.filter((d) => d.cls === "arm"), back = items.filter((d) => d.cls === "back").sort((a, b) => b.depth - a.depth);
  const palm = items.filter((d) => d.cls === "palm"), front = items.filter((d) => d.cls === "front").sort((a, b) => b.depth - a.depth);
  return [...arm, ...back, ...palm, ...front];
};
/** a stable key for a projected hand (rounded geometry + the look) */
export const handKey = (items: D2[], extra: string) => {
  let h = 0;
  const mixN = (v: number) => { h = (h * 31 + Math.round(v * 4)) | 0; };
  for (const d of items) { for (const c of d.caps) { mixN(c.a[0]); mixN(c.a[1]); mixN(c.b[0]); mixN(c.b[1]); mixN(c.ra); mixN(c.rb); } if (d.slab) for (const q of d.slab.hull) { mixN(q[0]); mixN(q[1]); } mixN(d.nail ? d.nail.k * 10 : -1); for (const l of d.lumps) { mixN(l.P[0]); mixN(l.P[1]); mixN(l.k * 20); } mixN(d.depth * 100); }
  return `${items.length}|${h}|${extra}`;
};

const XRAY = "#5ae0ff", XRAY_DK = "#1a7ab8", BONE = "#f4f8ff";
const mixC = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), u = cl01(t);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
const chaikin = (P: P2[], n: number): P2[] => {
  let A = P;
  for (let it = 0; it < n; it++) { const o: P2[] = []; for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } A = o; }
  return A;
};
/** draw one projected part (fills + inks + details) */
const drawPart = (p: Pen, d: D2, light: number, xr0: number) => {
  const xr = /(up|sl)$/.test(d.id) ? 0 : xr0;
  const g = p.g, col = xr > 0.01 ? mixC(d.col, XRAY, 0.72 * xr) : d.col, sh = xr > 0.01 ? mixC(d.shade, XRAY_DK, 0.7 * xr) : d.shade;
  const lx = Math.cos(light), ly = Math.sin(light);
  if (d.slab) {
    const H = chaikin(d.slab.hull, 2);
    p.poly(H, null, d.ink * 2);
    p.poly(H, mixC(d.col.startsWith("#") ? d.col : "#ffffff", d.shade, 0.55), 0);
    if (xr > 0.01) p.poly(H, sh, 0);
    // the visible face (back or palm) a touch lighter, the side band darker
    const F = d.slab.face;
    p.poly(F, col, 0);
    p.clip(F, () => {
      let cx = 0, cy = 0;
      for (const q of F) { cx += q[0] / F.length; cy += q[1] / F.length; }
      let R = 0;
      for (const q of F) R = Math.max(R, Math.hypot(q[0] - cx, q[1] - cy));
      const gr = g.createRadialGradient(cx + lx * R * 0.35, cy + ly * R * 0.35, R * 0.4, cx + lx * R * 0.2, cy + ly * R * 0.2, R * 1.25);
      gr.addColorStop(0, rgba("#ffffff", 0)); gr.addColorStop(1, xr > 0.01 ? rgba(XRAY_DK, 0.35) : "rgba(150,60,90,0.22)");
      g.fillStyle = gr; g.fillRect(cx - R * 2, cy - R * 2, R * 4, R * 4);
      if (!d.slab!.back && xr < 0.5) {
        // palm creases (the palm side): a life line + a heart line
        const s = R / 60;
        p.stroke([[cx - 28 * s, cy - 6 * s], [cx - 6 * s, cy + 2 * s], [cx + 22 * s, cy - 10 * s]], 3 * s, rgba(INK, 0.28 * (1 - xr)));
        p.stroke([[cx - 26 * s, cy + 26 * s], [cx - 14 * s, cy + 6 * s], [cx - 2 * s, cy - 2 * s]], 3 * s, rgba(INK, 0.22 * (1 - xr)));
      }
    });
    p.poly(H, null, d.ink);
    return;
  }
  if (!d.caps.length) return;
  const polys = d.caps.map((c) => capPts(c));
  // the ink silhouette (union)
  for (const P of polys) { p.path(P, true); g.lineWidth = d.ink * 2; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  // the shade + the lit core (a crescent away from the light)
  for (const P of polys) { p.path(P, true); g.fillStyle = sh; g.fill(); }
  for (const c of d.caps) {
    const k = 0.28, o: P2 = [lx * k, ly * k];
    const cc: C2 = { a: [c.a[0] + o[0] * c.ra, c.a[1] + o[1] * c.ra], b: [c.b[0] + o[0] * c.rb, c.b[1] + o[1] * c.rb], ra: c.ra * 0.8, rb: c.rb * 0.8 };
    p.clip(capPts(c), () => { p.path(capPts(cc), true); g.fillStyle = col; g.fill(); });
  }
  // a soft highlight stripe
  for (const c of d.caps) { const o = 0.45; p.stroke([[c.a[0] + lx * c.ra * o, c.a[1] + ly * c.ra * o], [c.b[0] + lx * c.rb * o, c.b[1] + ly * c.rb * o]], Math.max(1, Math.min(c.ra, c.rb) * 0.22), rgba(WHITE, 0.18 * (1 - xr))); }
  // the forearm sleeve stripe
  if (d.stripe) p.stroke([d.stripe.a, d.stripe.b], Math.max(2, d.stripe.w * 2.2), d.stripe.col);
  // ripple lumps: a soft bump highlight + a crease tick each
  // (QA fix A1) each lump reads as a hump crawling under the skin: a dark under-shade crescent, a lit top, and two ink CREASE arcs
  // (skin stretched round its ends) that travel with it
  for (const L of d.lumps) {
    if (L.k < 0.05) continue;
    const a = cl01(L.k), t: P2 = [L.n[1], -L.n[0]], w = L.w;
    g.save(); g.beginPath();
    for (const P of polys) { g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
    g.clip();
    p.ell(L.P[0] - lx * w * 0.32, L.P[1] - ly * w * 0.32, w * 0.95, w * 0.8, rgba(d.shade.startsWith("#") ? d.shade : "#c08070", 0.6 * a), 0);
    p.ell(L.P[0] + lx * w * 0.3, L.P[1] + ly * w * 0.3, w * 0.5, w * 0.38, rgba(WHITE, 0.35 * a), 0);
    g.restore();
    for (const sd of [-1, 1]) {
      const c: P2 = [L.P[0] + t[0] * sd * w * 0.9, L.P[1] + t[1] * sd * w * 0.9], b = 0.22 * sd, e = 0.62;
      const q0: P2 = [c[0] + L.n[0] * w * e - t[0] * b * w, c[1] + L.n[1] * w * e - t[1] * b * w], q2: P2 = [c[0] - L.n[0] * w * e - t[0] * b * w, c[1] - L.n[1] * w * e - t[1] * b * w];
      p.stroke([q0, [(q0[0] + c[0]) / 2 + t[0] * b * w * 0.25, (q0[1] + c[1]) / 2 + t[1] * b * w * 0.25], c, [(q2[0] + c[0]) / 2 + t[0] * b * w * 0.25, (q2[1] + c[1]) / 2 + t[1] * b * w * 0.25], q2], Math.max(2, w * 0.09), rgba(INK, 0.55 * a));
    }
  }
  // knuckle creases (back: two little wrinkle arcs; palm side: one line)
  for (const j of d.joints) {
    if (j.w < 1) continue;
    const a: P2 = [j.P[0] - j.n[0] * j.w, j.P[1] - j.n[1] * j.w], b: P2 = [j.P[0] + j.n[0] * j.w, j.P[1] + j.n[1] * j.w];
    p.stroke([a, b], Math.max(1.2, j.w * 0.16), rgba(INK, (j.back ? 0.42 : 0.3) * (1 - 0.6 * xr)));
    if (j.back) { const t: P2 = [j.n[1], -j.n[0]], s = j.w * 0.28; p.stroke([[a[0] * 0.8 + b[0] * 0.2 + t[0] * s, a[1] * 0.8 + b[1] * 0.2 + t[1] * s], [a[0] * 0.2 + b[0] * 0.8 + t[0] * s, a[1] * 0.2 + b[1] * 0.8 + t[1] * s]], Math.max(1, j.w * 0.12), rgba(INK, 0.28 * (1 - 0.6 * xr))); }
  }
  // the nail
  if (d.nail) {
    const N = d.nail.pts;
    p.poly(N, mixC("#ffd6cc", XRAY, 0.6 * xr), Math.max(1.2, d.ink * 0.4));
    let cx = 0, cy = 0; for (const q of N) { cx += q[0] / N.length; cy += q[1] / N.length; }
    p.ell(cx - (N[4][0] - cx) * 0.3, cy - (N[4][1] - cy) * 0.3, Math.max(1, Math.hypot(N[0][0] - cx, N[0][1] - cy) * 0.2), Math.max(1, Math.hypot(N[4][0] - cx, N[4][1] - cy) * 0.14), rgba(WHITE, 0.45), 0);
  }
};
/** the X-ray layer over a part: ivory bones with knobbly joints, the tendon strings */
const drawBones = (p: Pen, d: D2, xr: number) => {
  if (xr < 0.02 || (!d.bones.length && d.tendon.length < 2)) return;
  const g = p.g; g.save(); g.globalAlpha *= cl01(xr);
  for (const b of d.bones) {
    const P = capPts(b);
    p.poly(P, BONE, Math.max(1.2, b.ra * 0.35));
    p.ell(b.a[0], b.a[1], b.ra * 1.35, b.ra * 1.35, BONE, Math.max(1.2, b.ra * 0.3));
    p.ell(b.b[0], b.b[1], b.rb * 1.35, b.rb * 1.35, BONE, Math.max(1.2, b.rb * 0.3));
  }
  if (d.tendon.length >= 2) {
    const w = d.bones.length ? Math.max(1.5, d.bones[0].ra * 0.42) : 2;
    p.stroke(d.tendon, w * 2.2, rgba("#0a2a4a", 0.5));
    p.stroke(d.tendon, w, "#fff4dc");
  }
  g.restore();
};
/** draw the whole hand/arm set (ordered) */
export const drawHandSet = (p: Pen, H: HandDraw) => {
  const xr = cl01(H.xray);
  for (const d of H.items) {
    drawPart(p, d, H.light, xr);
    if (d.merge && d.cls === "front" && d.merge.r > 0.5) {
      // merge the finger's root into the palm: refill a disc (no ink) over the seam
      const g = p.g; const col = xr > 0.01 ? mixC(d.col, XRAY, 0.72 * xr) : d.col;
      g.beginPath(); g.arc(d.merge.P[0], d.merge.P[1], d.merge.r * 0.86, 0, Math.PI * 2); g.fillStyle = col; g.fill();
    }
  }
  if (xr > 0.02) for (const d of H.items) drawBones(p, d, xr);
};

// ---------------- the table-top SHADOW decal (flat fx card) ----------------
/** project capsules from a point light L onto the plane y = Y; returns 2D (x, z) capsules + their height above the plane */
export type ShadowCap = { a: [number, number]; b: [number, number]; ra: number; rb: number; h: number };
export const shadowCaps = (caps: Cap[], L: V3, Y: number): ShadowCap[] => caps.map((c) => {
  const pr = (P: V3): [number, number, number] => { const hL = L[1] - Y, hP = P[1] - Y, s = hL / Math.max(1e-3, hL - hP); return [L[0] + (P[0] - L[0]) * s, L[2] + (P[2] - L[2]) * s, s]; };
  const A = pr(c.a), Bq = pr(c.b);
  return { a: [A[0], A[1]], b: [Bq[0], Bq[1]], ra: c.ra * A[2] * 1.05, rb: c.rb * Bq[2] * 1.05, h: Math.max(0, Math.min(c.a[1], c.b[1]) - Y) };
});
/** draw the decal: centre (x0, z0), size (m) w x h on a cw x ch canvas */
export const drawShadow = (p: Pen, S: ShadowCap[], x0: number, z0: number, w: number, h: number, cw: number, ch: number, k: number) => {
  const g = p.g, X = (x: number) => ((x - x0) / w + 0.5) * cw, Z = (z: number) => (0.5 + (z - z0) / h) * ch, M = cw / w;
  g.save();
  g.filter = `blur(${Math.round(0.006 * M)}px)`;
  for (const s of S) {
    const a = 0.5 * k * Math.exp(-s.h / 0.025);
    if (a < 0.01) continue;
    const P = capPts({ a: [X(s.a[0]), Z(s.a[1])], b: [X(s.b[0]), Z(s.b[1])], ra: s.ra * M, rb: s.rb * M });
    p.path(P, true); g.fillStyle = `rgba(40,20,40,${a.toFixed(3)})`; g.fill();
  }
  g.restore();
};
