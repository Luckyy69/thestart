// OWNER: agent a (sets). STAGECRAFT per cut: the backdrop pieces that are placed BY THE LENS (screen x / y 0..1, y down, at a reference frame + a depth), so the wheel, the lamp arcs and the setting sun
// always sit in the open sky of their own shot. They stand still in the world while the shot runs.
import * as THREE from "three";
import { camAt, shotAt, ORIGIN, BEAT, V3 } from "./story";
type Seg = { a: number; b: number };
/** a screen point at depth d (m along the lens axis), in the coordinates of the shot's place; + the visible width there */
export const fromScr = (f: number, sx: number, sy: number, d: number): { p: V3; w: number } => {
  const s = shotAt(f), c = camAt(s.id, f), o = ORIGIN[s.place], C = new THREE.Vector3(...c.pos), F = new THREE.Vector3(...c.look).sub(C).normalize(), R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F), th = Math.tan((c.fov * Math.PI) / 360);
  const q = C.addScaledVector(F, d).addScaledVector(R, (2 * sx - 1) * th * 0.5625 * d).addScaledVector(U, (1 - 2 * sy) * th * d); return { p: [q.x - o[0], q.y - o[1], q.z - o[2]], w: 2 * th * 0.5625 * d };
};
export const toScr = (f: number, p: V3): [number, number] => {
  const s = shotAt(f), c = camAt(s.id, f), o = ORIGIN[s.place], C = new THREE.Vector3(...c.pos), F = new THREE.Vector3(...c.look).sub(C).normalize(), R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F), th = Math.tan((c.fov * Math.PI) / 360), v = new THREE.Vector3(p[0] + o[0], p[1] + o[1], p[2] + o[2]).sub(C), d = v.dot(F); return [0.5 + v.dot(R) / (d * th * 0.5625 * 2), 0.5 - v.dot(U) / (d * th * 2)];
};
/** THE WHEEL per cut: [reference frame, hub x, hub y, radius (share of the frame width), depth] */
const WH: (Seg & { r: number; x: number; y: number; k: number; d: number })[] = [
  { a: 56, b: 90, r: 73, x: 0.84, y: 0.1, k: 0.3, d: 30 }, { a: 90, b: 117, r: 102, x: 0.48, y: 0.27, k: 0.27, d: 30 }, { a: 117, b: 148, r: 132, x: 0.5, y: 0.27, k: 0.27, d: 30 }, { a: 148, b: 168, r: 158, x: 0.57, y: 0.25, k: 0.27, d: 30 }, { a: 168, b: 189, r: 178, x: 0.5, y: 0.27, k: 0.28, d: 30 },
  { a: 189, b: 230, r: 208, x: 0.31, y: 0.365, k: 0.34, d: 30 }, { a: 230, b: 270, r: 250, x: 0.44, y: 0.29, k: 0.28, d: 30 }, { a: 270, b: 311, r: 290, x: 0.8, y: 0.17, k: 0.34, d: 30 },
  { a: 311, b: 339, r: 325, x: 0.96, y: 0.2, k: 0.34, d: 30 }, { a: 339, b: 371, r: 369, x: 0.98, y: 0.2, k: 0.34, d: 30 }, { a: 371, b: 395, r: 385, x: 0.76, y: 0.18, k: 0.34, d: 30 },
  { a: 598, b: 642, r: 620, x: 0.68, y: 0.27, k: 0.34, d: 26 }, { a: 642, b: 693, r: 680, x: 0.69, y: 0.31, k: 0.37, d: 26 },
  { a: 693, b: 731, r: 712, x: 0.64, y: 0.31, k: 0.3, d: 30 }, { a: 731, b: 752, r: 742, x: 0.6, y: 0.27, k: 0.27, d: 30 }, { a: 752, b: 763, r: 758, x: 0.45, y: 0.285, k: 0.27, d: 30 }, { a: 763, b: 783, r: 770, x: 0.59, y: 0.26, k: 0.28, d: 30 },
];
const WC = new Map<number, [number, number, number, number]>();
/** [x, y, z, R] in the place's coordinates, or null (the stage, the hook) */
export const wheelPos = (f: number): [number, number, number, number] | null => { const q = WH.find((s) => f >= s.a && f < s.b); if (!q) return null; let v = WC.get(q.a); if (!v) { const s = fromScr(q.r, q.x, q.y, q.d); WC.set(q.a, (v = [...s.p, s.w * q.k])); } return v; };
/** THE LAMP ARCS per cut: from / to (screen), sag (share of the height), depth, lamps, radius (share of the width). Lamps that would come into the watermark corner are left out */
export type Arc = { x0: number; y0: number; x1: number; y1: number; sag: number; d: number; n: number; r: number; u0?: number; u1?: number };
export const ARCS: (Seg & { ref: number; arcs: Arc[] })[] = [
  { a: 56, b: 90, ref: 73, arcs: [{ x0: -0.06, y0: 0.15, x1: 0.62, y1: 0.03, sag: 0.05, d: 9, n: 10, r: 0.013 }] },
  { a: 90, b: 117, ref: 103, arcs: [{ x0: 0.3, y0: 0.05, x1: 1.06, y1: -0.02, sag: 0.05, d: 9, n: 10, r: 0.014 }] },
  { a: 117, b: 148, ref: 132, arcs: [{ x0: -0.06, y0: 0.06, x1: 1.06, y1: 0.04, sag: 0.05, d: 9, n: 14, r: 0.013 }] },
  { a: 148, b: 168, ref: 158, arcs: [{ x0: 0.36, y0: 0.03, x1: 1.06, y1: 0.0, sag: 0.04, d: 9, n: 9, r: 0.014 }] },
  { a: 168, b: 189, ref: 178, arcs: [{ x0: -0.06, y0: 0.06, x1: 1.06, y1: 0.03, sag: 0.05, d: 9, n: 14, r: 0.014 }] },
  { a: 189, b: 230, ref: 210, arcs: [{ x0: -0.1, y0: 0.18, x1: 1.12, y1: 0.06, sag: 0.036, d: 9, n: 15, r: 0.0175, u0: 0, u1: 1 }, { x0: 0.44, y0: 0.03, x1: 1.14, y1: -0.01, sag: 0.04, d: 12, n: 11, r: 0.011, u0: 0.5, u1: 1 }, { x0: 0.5, y0: 0.33, x1: 1.02, y1: 0.24, sag: 0.03, d: 13, n: 9, r: 0.01, u0: 0.55, u1: 1 }] },
  { a: 230, b: 270, ref: 250, arcs: [{ x0: 0.36, y0: 0.03, x1: 1.08, y1: 0.02, sag: 0.055, d: 9, n: 9, r: 0.016 }, { x0: -0.05, y0: 0.2, x1: 0.62, y1: 0.12, sag: 0.05, d: 14, n: 13, r: 0.009 }] },
  { a: 270, b: 311, ref: 290, arcs: [{ x0: -0.06, y0: 0.13, x1: 1.08, y1: 0.0, sag: 0.05, d: 9, n: 14, r: 0.015 }] },
  { a: 311, b: 339, ref: 325, arcs: [{ x0: 0.6, y0: 0.02, x1: 1.3, y1: 0.03, sag: 0.055, d: 9, n: 10, r: 0.015 }] },
  { a: 339, b: 371, ref: 369, arcs: [{ x0: -1.2, y0: 0.03, x1: 1.3, y1: 0.03, sag: 0.05, d: 9, n: 30, r: 0.015 }] },
  { a: 371, b: 395, ref: 385, arcs: [{ x0: 0.36, y0: 0.02, x1: 1.12, y1: 0.05, sag: 0.055, d: 9, n: 10, r: 0.016 }, { x0: 0.36, y0: 0.31, x1: 1.12, y1: 0.36, sag: 0.03, d: 15, n: 14, r: 0.009 }] },
  { a: 598, b: 642, ref: 620, arcs: [{ x0: -0.08, y0: 0.1, x1: 1.1, y1: 0.01, sag: 0.04, d: 9, n: 14, r: 0.014 }] },
  { a: 642, b: 693, ref: 680, arcs: [{ x0: -0.08, y0: 0.0, x1: 1.08, y1: 0.0, sag: 0.05, d: 9, n: 13, r: 0.016 }] },
  { a: 693, b: 731, ref: 712, arcs: [{ x0: -0.06, y0: 0.05, x1: 1.08, y1: 0.03, sag: 0.05, d: 9, n: 14, r: 0.016 }, { x0: 0.4, y0: 0.02, x1: 1.1, y1: -0.02, sag: 0.04, d: 13, n: 12, r: 0.009 }] },
  { a: 731, b: 752, ref: 742, arcs: [{ x0: -0.06, y0: 0.04, x1: 1.08, y1: 0.07, sag: 0.05, d: 9, n: 14, r: 0.015 }] },
  { a: 752, b: 763, ref: 758, arcs: [{ x0: 0.3, y0: 0.03, x1: 1.08, y1: 0.0, sag: 0.05, d: 9, n: 10, r: 0.015 }] },
  { a: 763, b: 783, ref: 772, arcs: [{ x0: -0.06, y0: 0.05, x1: 1.08, y1: 0.02, sag: 0.05, d: 9, n: 14, r: 0.015 }] },
];
/** inside the watermark corner at any time of the shot? */
export const inCorner = (a: number, b: number, p: V3, r = 0.02) => [a, (a + b) / 2, b - 1].some((f) => { const [x, y] = toScr(Math.floor(f), p); return x > -0.05 && x - r < 0.46 && y > -0.05 && y - 0.4 * r < 0.13; });
/** THE SETTING SUN of 189-230: screen place at frame 205; it sinks between the two tent roofs behind the raccoon and is gone when the lamps are half way */
export const SUNSET = { a: 189, b: 230, r: 4.1, az: -11.6, el0: 17.4, el1: 2.5, gone: 220 };
void BEAT;
