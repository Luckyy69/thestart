// OWNER: cast + fx. Camera + card geometry shared by cast.ts and fx.ts (pure functions of story camAt):
//   camB(id, f)        the shot camera's basis (pos, forward, right, up, tan(fov / 2)) for the 1080 x 1920 frame
//   ndc / fromNdc      world <-> normalised screen (-1..1, y up) at a forward depth d
//   Card + helpers     a camera-facing character card (soles origin O, scale S, yaw): unit <-> world, the projection of a world point
//                      onto the card plane along the camera ray (so a hand drawn on the card lands ON a 3D handle), and the exact
//                      homothety about the camera that moves a card nearer the lens without changing how it looks (head / arms cards).
import { SU } from "../bridge/cast";
import { V3, camAt, camPlain, yawAt, widthAt } from "./story";
type P2 = [number, number];

export const ASPECT = 1080 / 1920;
export type CamB = { C: V3; F: V3; R: V3; U: V3; th: number };
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const basis = (c: { pos: V3; look: V3; fov: number }, roll: number): CamB => {
  const F = nrm(sub(c.look, c.pos)), R0 = nrm(cross(F, [0, 1, 0])), U0 = cross(R0, F), k = Math.cos(roll), n = Math.sin(roll);
  const R = R0.map((v, i) => v * k + U0[i] * n) as V3, U = U0.map((v, i) => v * k - R0[i] * n) as V3;
  return { C: c.pos, F, R, U, th: Math.tan((c.fov * Math.PI) / 360) };
};
/** the shot camera as it is drawn (with its roll) */
export const camB = (id: number, f: number): CamB => { const c = camAt(id, f); return basis(c, c.roll); };
/** world -> [x, y] in -1..1 (y up) + the forward depth d */
export const ndc = (B: CamB, P: V3): [number, number, number] => {
  const v = sub(P, B.C), d = Math.max(1e-3, dot(v, B.F));
  return [dot(v, B.R) / (d * B.th * ASPECT), dot(v, B.U) / (d * B.th), d];
};
/** normalised screen (x, y) at forward depth d -> world */
export const fromNdc = (B: CamB, x: number, y: number, d: number): V3 => {
  const a = x * d * B.th * ASPECT, b = y * d * B.th;
  return [B.C[0] + B.F[0] * d + B.R[0] * a + B.U[0] * b, B.C[1] + B.F[1] * d + B.R[1] * a + B.U[1] * b, B.C[2] + B.F[2] * d + B.R[2] * a + B.U[2] * b];
};
/** the frame height (m) seen at forward depth d */
export const visH = (B: CamB, d: number) => 2 * d * B.th;
/** screen px (1080 x 1920 space) of a world point */
export const px = (B: CamB, P: V3): [number, number] => { const [x, y] = ndc(B, P); return [(x + 1) * 540, (1 - y) * 960]; };

// ---------------- character cards ----------------
export type Card = { O: V3; S: number; yaw: number; roll?: number };
export const cardOf = (O: V3, S: number, C: V3, roll = 0): Card => ({ O, S, yaw: Math.atan2(C[0] - O[0], C[2] - O[2]), roll });
/** a design-unit point (x 300 = centre line, y 975 = soles) on the card -> world */
export const unitW = (K: Card, P: P2): V3 => {
  const s = SU * K.S, r = K.roll ?? 0, x0 = (P[0] - 300) * s, y0 = (975 - P[1]) * s;
  const lx = x0 * Math.cos(r) - y0 * Math.sin(r), ly = x0 * Math.sin(r) + y0 * Math.cos(r);
  return [K.O[0] + Math.cos(K.yaw) * lx, K.O[1] + ly, K.O[2] - Math.sin(K.yaw) * lx];
};
/** a world point X projected along the camera ray onto the card plane -> design units */
export const worldU = (K: Card, X: V3, C: V3): P2 => {
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], rt: V3 = [Math.cos(K.yaw), 0, -Math.sin(K.yaw)];
  const dX = sub(X, C), s = dot(n, sub(K.O, C)) / (dot(n, dX) || 1e-6), P: V3 = [C[0] + dX[0] * s, C[1] + dX[1] * s, C[2] + dX[2] * s];
  const lx = dot(rt, sub(P, K.O)), ly = P[1] - K.O[1], r = K.roll ?? 0;
  const x0 = lx * Math.cos(r) + ly * Math.sin(r), y0 = -lx * Math.sin(r) + ly * Math.cos(r), u = SU * K.S;
  return [300 + x0 / u, 975 - y0 / u];
};
/** the card's horizontal distance from the camera along its normal */
export const cardDist = (K: Card, C: V3) => Math.sin(K.yaw) * (C[0] - K.O[0]) + Math.cos(K.yaw) * (C[2] - K.O[2]);
/** the same card moved dz nearer the camera (an exact homothety about the lens: it looks identical, same units) */
export const nearer = (K: Card, C: V3, dz: number): Card => {
  const d = cardDist(K, C), r = Math.max(0.05, (d - dz) / Math.max(1e-3, d));
  return { O: [C[0] + (K.O[0] - C[0]) * r, C[1] + (K.O[1] - C[1]) * r, C[2] + (K.O[2] - C[2]) * r], S: K.S * r, yaw: K.yaw, roll: K.roll };
};
/** a window card on the same plane as K: scale K.S / zoom, its unit point `at` shows K's unit point `src` (for sharper close-ups) */
export const zoomCard = (K: Card, zoom: number, src: P2, at: P2): Card => {
  const S2 = K.S / zoom, W = unitW(K, src), s2 = SU * S2, r = K.roll ?? 0;
  const x0 = (at[0] - 300) * s2, y0 = (975 - at[1]) * s2, lx = x0 * Math.cos(r) - y0 * Math.sin(r), ly = x0 * Math.sin(r) + y0 * Math.cos(r);
  return { O: [W[0] - Math.cos(K.yaw) * lx, W[1] - ly, W[2] + Math.sin(K.yaw) * lx], S: S2, yaw: K.yaw, roll: K.roll };
};
/** draw K's units onto the zoomed card made by zoomCard(K, zoom, src, at) */
export const zoomDraw = (zoom: number, src: P2, at: P2, fn: (g: CanvasRenderingContext2D) => void) => (g: CanvasRenderingContext2D) => {
  g.save(); g.translate(at[0], at[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); fn(g); g.restore();
};

// ---------------- things that hang in front of the lens (pelmet, rail, boards): placed by the PICTURE (sx, sy = 0..1), dd metres behind the subject's distance (- = nearer)
export const scrAt = (id: number, f: number, sx: number, sy: number, dd: number): { p: V3; k: number; yaw: number } => { const c = camPlain(id, f), B = basis(c, 0), D = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]), d = D + dd; return { p: fromNdc(B, sx * 2 - 1, 1 - sy * 2, d), k: ((widthAt(f) / 1.2) * d) / D, yaw: (yawAt(f) * Math.PI) / 180 }; };
