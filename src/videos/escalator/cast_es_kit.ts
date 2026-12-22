// OWNER: agent c (cast). THE CAST KIT of "Escalator", distilled from the channel kits (blocks cast_kit / cast_tn_kit / cast_rl_limb: only what is used): Canvas2D helpers, the 2-bone
// arm IK, the card projector, the sharp WINDOW cards, the ink scale for close-ups.
import { Pen } from "../bridge/toon";
import { Place, SU, CamInfo } from "../bridge/cast";
import { V3, SHOTS, FPS } from "./story";
import { CamB, camB, fromNdc, Card, unitW, worldU, zoomCard, ndc, visH, cardDist } from "./fx_cam";

export type P2 = [number, number];
export type C3 = [number, number, number];
export const WHITE = "#ffffff";
/** the head radius in head units, the skin + hair of the channel */
export const B_A = 114, SKIN_B = "#ffdcc0", HAIR = "#6a3b22";
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const INKS = { k: 1 };
const rad = (d: number) => (d * Math.PI) / 180;
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const qbez = (a: P2, c: P2, b: P2, n = 12): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); }
  return out;
};
/** quadratic curve passing through k at its middle */
export const thru = (a: P2, k: P2, b: P2, n = 12) => qbez(a, [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], b, n);
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
export const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 6): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]] as const)
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};
export const glow = (p: Pen, x0: number, y0: number, r: number, col: string, a: number) => {
  if (a <= 0.01 || r <= 0) return;
  const g = p.g, gr = g.createRadialGradient(x0, y0, 0, x0, y0, r);
  gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0));
  g.fillStyle = gr; g.beginPath(); g.arc(x0, y0, r, 0, Math.PI * 2); g.fill();
};
export const local = (p: Pen, x: number, y: number, a: number, fn: () => void, k = 1, ky = k) => { const g = p.g; g.save(); g.translate(x, y); g.rotate(a); if (k !== 1 || ky !== 1) g.scale(k, ky); fn(); g.restore(); };
export const alpha = (p: Pen, a: number, fn: () => void) => { const g = p.g; g.save(); g.globalAlpha *= cl01(a); fn(); g.restore(); };
export const SH_SKIN: C3 = [0.95, 0.84, 0.86], SH_HAIR: C3 = [0.62, 0.6, 0.74], SH_CLOTH: C3 = [0.7, 0.72, 0.86];

// ---------------- the limb ----------------
export type V3u = [number, number, number];
const BEAN_SC = 0.98;
/** card units per metre */
export const UM = 1 / (SU * BEAN_SC);
export const L_UP = 0.26 * UM, L_FORE = 0.24 * UM;
export const HEAD_K = (0.22 * UM) / B_A;
const sub3 = (a: V3u, b: V3u): V3u => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a: V3u, b: V3u): V3u => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a: V3u, k: number): V3u => [a[0] * k, a[1] * k, a[2] * k];
const dot3 = (a: V3u, b: V3u) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len3 = (a: V3u) => Math.hypot(a[0], a[1], a[2]);
/** 2-bone IK in 3D at exact lengths, bending toward `pole` */
export const ik3 = (S: V3u, W: V3u, l1: number, l2: number, pole: V3u): [V3u, V3u] => {
  const D = sub3(W, S), d0 = len3(D) || 1e-6, d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(d0, l1 + l2 - 0.02)), u = mul3(D, 1 / d0);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let b = sub3(pole, mul3(u, dot3(pole, u)));
  const bl = len3(b);
  b = bl > 1e-6 ? mul3(b, 1 / bl) : [-u[1], u[0], 0];
  return [add3(add3(S, mul3(u, a)), mul3(b, h)), add3(S, mul3(u, d))];
};

// ---------------- keys + easing ----------------
export const F = (t: number) => Math.round(t * FPS);
export const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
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
  const dist = cardDist(K, C), n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], lim = dist * Math.tan(0.47), yc = K.O[1] + 0.85,
    // (the lens pitch is CLAMPED to 27 deg for the depth parallax of arms: a steep lens must never slide a sleeve over the face)
    Cc: V3 = [C[0], Math.max(yc - lim, Math.min(yc + lim, C[1])), C[2]], foot: V3 = [C[0] - n[0] * dist, Cc[1], C[2] - n[2] * dist];
  const Fu = worldU(K, foot, Cc), du = dist / (SU * K.S);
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

/** rotate a hand-local point by the hand angle (0 = fingers up) */
export const rotH = (q: P2, ha: number): P2 => [q[0] * Math.cos(ha) - q[1] * Math.sin(ha), q[0] * Math.sin(ha) + q[1] * Math.cos(ha)];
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
