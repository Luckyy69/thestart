// OWNER: cast (agent c). The shared CARD + LIMB machinery for every "Two Noses" character (BEAN, the map-reader, the philosopher): the
// ruler FINAL's window cards (sharp close-ups), the camera projector of a card (3D card-local units <-> the card plane, with the inverse so a
// hand can be placed EXACTLY on a world contract point), the 3D-solved arm (arm3: 2-bone IK at fixed lengths, projected), mixArmS (blends
// RE-SOLVE the IK; the hand angle blends on the SHORTEST path: lerpAng / unwrap, ruler QA-A 2), and the INK SCALE for the extreme close-ups
// (the inserts sit ~20 px per card unit: every outline is thinned there so it never turns into a black slab).
import { Pen } from "../bridge/toon";
import { Place, SU } from "../bridge/cast";
import { V3, SHOTS, FPS } from "./story";
import { CamB, camB, fromNdc, Card, unitW, worldU, zoomCard, ndc, visH, cardDist } from "./fx_cam";
import { P2, lerp, mixP, INKS } from "./cast_kit";
import { V3u, ArmS, HandP, mixHand, solveArm, handAng, mix3u } from "./cast_rl_limb";
import { CamInfo } from "../bridge/cast";

export const F = (t: number) => Math.round(t * FPS);
export const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** (QA fix A2) unwrap b next to a (shortest path): an angle blend NEVER swings a limb the long way round */
export const unwrap = (a: number, b: number) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d; };
export const lerpAng = (a: number, b: number, u: number) => lerp(a, unwrap(a, b), u);
export const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
export const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
export const env = (f: number, f0: number, dec: number) => (f < f0 ? 0 : Math.exp(-(f - f0) / dec));
/** a damped spring-back (1 at f0 -> 0, with one overshoot) */
export const springBack = (f: number, f0: number) => (f < f0 ? 1 : Math.exp(-(f - f0) / 3.2) * Math.cos((f - f0) * 0.75));

// ---------------- the camera ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b - 1, f)); };
export const camOf = (id: number, f: number, cam?: CamInfo): CamB => {
  const B = camB(id, clampF(id, f));
  return cam ? { ...B, C: [cam.pos.x, cam.pos.y, cam.pos.z] } : B;
};
export const lightOf = (cam?: CamInfo) => {
  const sun = cam?.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam!.right.x + sun.z * cam!.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};

// ---------------- the projector of a card ----------------
/** card-local 3D units (x right, y DOWN, z toward the lens along the card normal) <-> the card plane (the camera's central projection) */
export const projector = (K: Card, C: V3) => {
  const dist = cardDist(K, C), n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], foot: V3 = [C[0] - n[0] * dist, C[1], C[2] - n[2] * dist];
  const Fu = worldU(K, foot, C), du = dist / (SU * K.S);
  const k = (z: number) => du / Math.max(1, du - z);
  const pr = (P: V3u): P2 => { const kk = k(P[2]); return [Fu[0] + (P[0] - Fu[0]) * kk, Fu[1] + (P[1] - Fu[1]) * kk]; };
  /** the 3D point at depth z that projects onto the card point U */
  const un = (U: P2, z: number): V3u => { const kk = k(z); return [Fu[0] + (U[0] - Fu[0]) / kk, Fu[1] + (U[1] - Fu[1]) / kk, z]; };
  const zOf = (X: V3) => dot(n, sub(X, K.O)) / (SU * K.S);
  /** a WORLD point -> card-local 3D units (exact) */
  const w3 = (X: V3): V3u => un(worldU(K, X, C), zOf(X));
  /** card-local 3D units -> WORLD */
  const world = (P: V3u): V3 => { const W = unitW(K, [P[0], P[1]]), s = P[2] * SU * K.S; return [W[0] + n[0] * s, W[1], W[2] + n[2] * s]; };
  return { pr, k, un, zOf, w3, world, du };
};
export type Proj = ReturnType<typeof projector>;

// ---------------- the arm (3D IK at fixed lengths, projected) ----------------
export type ArmX = ArmS & { W3?: V3u; pole?: V3u; J?: Proj; L1?: number; L2?: number };
export type ArmO = { ha?: number; ex?: number; under?: (p: Pen, A?: ArmS) => void; over?: (p: Pen, A?: ArmS) => void } & Partial<Pick<ArmS, "held" | "glowMid" | "skin" | "cloth" | "stripe" | "sleeveK" | "sleeve" | "bridge">>;
/** an arm solved in 3D: shoulder S (2D, z 0) -> wrist target Wt (3D) at exact lengths (L1/L2 override BEAN's for the other characters) */
export const arm3 = (J: Proj, S2: P2, Wt: V3u, pole: V3u, H: HandP, o: ArmO = {}, L?: [number, number]): ArmX => {
  const S: V3u = [S2[0], S2[1], 0];
  const [E, W] = L ? ik3L(S, Wt, L[0], L[1], pole) : solveArm(S, Wt, pole);
  const pE = J.pr(E), pW = J.pr(W);
  const { ha, ex, under, over, ...rest } = o;
  return { S, E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, ex, hk: J.k(W[2]), under, over, W3: Wt, pole, J, L1: L?.[0], L2: L?.[1], ...rest };
};
const ik3L = (S: V3u, W: V3u, l1: number, l2: number, pole: V3u): [V3u, V3u] => {
  const D: V3u = [W[0] - S[0], W[1] - S[1], W[2] - S[2]], d0 = Math.hypot(D[0], D[1], D[2]) || 1e-6, d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(d0, l1 + l2 - 0.02)), u: V3u = [D[0] / d0, D[1] / d0, D[2] / d0];
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pd = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2];
  let b: V3u = [pole[0] - u[0] * pd, pole[1] - u[1] * pd, pole[2] - u[2] * pd];
  const bl = Math.hypot(b[0], b[1], b[2]);
  b = bl > 1e-6 ? [b[0] / bl, b[1] / bl, b[2] / bl] : [-u[1], u[0], 0];
  return [[S[0] + u[0] * a + b[0] * h, S[1] + u[1] * a + b[1] * h, S[2] + u[2] * a + b[2] * h], [S[0] + u[0] * d, S[1] + u[1] * d, S[2] + u[2] * d]];
};
/** rotate a hand-local point by the hand angle (0 = fingers up) */
export const rotH = (q: P2, ha: number): P2 => [q[0] * Math.cos(ha) - q[1] * Math.sin(ha), q[0] * Math.sin(ha) + q[1] * Math.cos(ha)];
/** an arm whose HAND-LOCAL point q lands EXACTLY on the card point P at depth z (hand angle ha) */
export const armOnto = (J: Proj, S2: P2, P: P2, z: number, q: P2, ha: number, H: HandP, pole: V3u, o: ArmO = {}, L?: [number, number]): ArmX => {
  const hk = J.k(z), r = rotH(q, ha), W2: P2 = [P[0] - hk * r[0], P[1] - hk * r[1]];
  return arm3(J, S2, J.un(W2, z), pole, H, { ...o, ha }, L);
};
/** blend two arm poses: the WRIST TARGETS + poles + hands blend and the arm is RE-SOLVED at the exact lengths (never shrinks mid-blend) */
export const mixArmS = (a: ArmX, b: ArmX, u: number): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const ha = a.ha !== undefined || b.ha !== undefined ? lerpAng(a.ha ?? handAng(a), b.ha ?? handAng(b), u) : undefined;
  const o: ArmO = { ha, ex: ha === undefined ? lerp(a.ex ?? 0, b.ex ?? 0, u) : undefined, under: u < 0.5 ? a.under ?? b.under : b.under ?? a.under, over: u < 0.5 ? a.over ?? b.over : b.over ?? a.over, held: u < 0.5 ? a.held : b.held, glowMid: lerp(a.glowMid ?? 0, b.glowMid ?? 0, u), skin: b.skin, cloth: b.cloth, stripe: b.stripe, sleeveK: b.sleeveK, sleeve: b.sleeve, bridge: u < 0.5 ? a.bridge : b.bridge };
  if (a.W3 && b.W3 && a.pole && b.pole && b.J) return arm3(b.J, mixP([a.S[0], a.S[1]], [b.S[0], b.S[1]], u), mix3u(a.W3, b.W3, u), mix3u(a.pole, b.pole, u), mixHand(a.H, b.H, u), o, b.L1 ? [b.L1, b.L2!] : undefined);
  return { ...b, S: mix3u(a.S, b.S, u), E: mix3u(a.E, b.E, u), W: mix3u(a.W, b.W, u), H: mixHand(a.H, b.H, u), ...o, hk: lerp(a.hk ?? 1, b.hk ?? 1, u) };
};
/** the arm state for a card key (functions dropped; their presence flagged) */
export const armKey = (A: ArmS) => ({ ...A, J: undefined, u: !!A.under, o: !!A.over });

// ---------------- window cards ----------------
export type BB = [number, number, number, number];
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
const tierAt = (B: CamB, S: number, M: V3, cap = 2048): [number, number, number] => {
  const d = Math.max(0.15, ndc(B, M)[2]), pxH = ((1000 * SU * S) / visH(B, d)) * 2560;
  let h = 2048;
  for (const T of [400, 800, 1280, 2048]) if (pxH * 0.92 <= T) { h = T; break; }
  h = Math.min(cap, h);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** final-output px per card unit for card K seen from B */
export const pxPerUnit = (B: CamB, K: Card) => { const d = Math.max(0.1, ndc(B, K.O)[2]); return (2560 / visH(B, d)) * SU * K.S; };
/** the ink scale for a card: 1 at the wide shots (~2 px / unit), thinner in the close-ups (never a black slab) */
export const inkK = (B: CamB, K: Card) => Math.max(0.28, Math.min(1, Math.sqrt(2.2 / pxPerUnit(B, K))));
/** draw with every lineWidth scaled by k (a context proxy: the drawing code is unchanged) */
export const inkScaled = (p: Pen, k: number, fn: () => void) => {
  if (Math.abs(k - 1) < 0.02) { fn(); return; }
  const g0 = p.g;
  const px = new Proxy(g0, {
    get: (t, prop) => { const v = (t as unknown as Record<string | symbol, unknown>)[prop]; return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(t) : v; },
    set: (t, prop, v) => { (t as unknown as Record<string | symbol, unknown>)[prop] = prop === "lineWidth" ? (v as number) * k : v; return true; },
  });
  (p as unknown as { g: CanvasRenderingContext2D }).g = px;
  const k0 = INKS.k; INKS.k = k;
  try { fn(); } finally { (p as unknown as { g: CanvasRenderingContext2D }).g = g0; INKS.k = k0; }
};
/** push a WINDOW card of base card K: the content bbox (units) cropped to the visible frame, zoomed so its canvas stays sharp */
export const windowed = (out: Place[], B: CamB, key: string, K: Card, bb: BB, draw: (p: Pen) => void, o: { shadow?: boolean; cap?: number; ink?: number } = {}) => {
  let [x0, y0, x1, y1] = bb;
  const v = visUnits(K, B);
  let clipped = false;
  if (v) {
    const m = 0.03 * (v[3] - v[1]);
    const c = [Math.max(x0, v[0] - m), Math.max(y0, v[1] - m), Math.min(x1, v[2] + m), Math.min(y1, v[3] + m)];
    clipped = c[0] > x0 || c[1] > y0 || c[2] < x1 || c[3] < y1;
    [x0, y0, x1, y1] = c;
  }
  if (x1 - x0 < 1 || y1 - y0 < 1) return;
  const zoom = Math.max(0.2, Math.min(40, Math.floor(Math.min(1000 / (y1 - y0), 600 / (x1 - x0)) * 20) / 20));
  const src: P2 = [Math.round((x0 + x1) / 2 * 4) / 4, Math.round((y0 + y1) / 2 * 4) / 4], AT: P2 = [300, 500];
  const W = zoomCard(K, zoom, src, AT);
  const size = tierAt(B, W.S, unitW(W, AT), o.cap ?? 2048);
  const ik = Math.round((o.ink ?? inkK(B, K)) * 20) / 20;
  out.push({
    key: `${key}|w${zoom}|${src[0]},${src[1]}|i${ik}${o.shadow && !clipped ? "" : "|noshadow"}`,
    draw: (p) => { const g = p.g; g.save(); g.translate(AT[0], AT[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); inkScaled(p, ik, () => draw(p)); g.restore(); },
    x: W.O[0], y: W.O[1], z: W.O[2], scale: W.S, yaw: W.yaw, roll: W.roll ?? 0, size,
  });
};
export const bbOf = (pts: P2[], m: number): BB => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return [x0 - m, y0 - m, x1 + m, y1 + m];
};
