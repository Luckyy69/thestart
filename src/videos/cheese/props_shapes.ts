// OWNER: agent b (props). THE NONSENSE SHAPES: six chunky, faceted lumps (our own polygons, unlike any letter, symbol or body part: no lobes, no stem, no waist, no arrow) + the goat's bites in them. Flat-shaded, chamfered, neutral vertex colours.
import * as THREE from "three";
import { hsh, extrude, merge } from "./props_kit";
import { pillow } from "./props_candy";
import type { Ch, Q2 } from "./glyphs";
/** counter-clockwise, in a .9 x 1 box */
const RAW: Partial<Record<Ch, Q2[]>> = {
  N0: [[0.1, 0], [0.68, 0.06], [0.62, 0.32], [0.9, 0.42], [0.76, 0.86], [0.44, 0.78], [0.24, 1], [0, 0.72], [0.16, 0.44]],
  N1: [[0, 0.04], [0.88, 0], [0.9, 0.38], [0.64, 0.42], [0.68, 0.72], [0.42, 0.72], [0.36, 1], [0.02, 0.88], [0.12, 0.5]],
  N2: [[0.06, 0.1], [0.5, 0], [0.56, 0.2], [0.9, 0.14], [0.8, 0.58], [0.9, 0.9], [0.44, 1], [0.38, 0.8], [0, 0.86], [0.13, 0.46]],
  N3: [[0.04, 0.06], [0.46, 0], [0.5, 0.17], [0.9, 0.1], [0.86, 0.56], [0.62, 0.6], [0.68, 0.97], [0.1, 0.9], [0, 0.48]],
  N4: [[0, 0.2], [0.36, 0], [0.88, 0.07], [0.9, 0.62], [0.68, 0.66], [0.62, 1], [0.28, 0.92], [0.27, 0.74], [0.05, 0.76]],
  N5: [[0, 0.06], [0.62, 0], [0.9, 0.3], [0.62, 0.44], [0.84, 0.72], [0.54, 1], [0.08, 0.9], [0.2, 0.52]],
};
/** corner bites [x, y, r] in the order they are taken */
const BITES: Partial<Record<Ch, [number, number, number][]>> = {
  N0: [[0.84, 0.92, 0.22]], N1: [[0.94, 0.02, 0.24]], N2: [[0.95, 0.95, 0.26], [0.0, 0.05, 0.23]], N3: [[0.74, 1.0, 0.24], [0.96, 0.05, 0.25]], N4: [[0.95, 0.01, 0.25], [-0.05, 0.16, 0.2]], N5: [[0.9, 0.7, 0.2]],
};
const inside = (P: Q2[], x: number, y: number) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
/** a bite in a FEW straight chips (the shape stays faceted) */
const chip = (P: Q2[], cx: number, cy: number, r: number): Q2[] => {
  const inn = (p: Q2) => Math.hypot(p[0] - cx, p[1] - cy) < r, out: Q2[] = [], n = P.length, X: number[] = [];
  for (let i = 0; i < n; i++) { const A = P[i], B = P[(i + 1) % n]; if (!inn(A)) out.push(A); for (let k = 0; k < 200; k++) { const p: Q2 = [A[0] + ((B[0] - A[0]) * k) / 200, A[1] + ((B[1] - A[1]) * k) / 200], q: Q2 = [A[0] + ((B[0] - A[0]) * (k + 1)) / 200, A[1] + ((B[1] - A[1]) * (k + 1)) / 200]; if (inn(p) !== inn(q)) { X.push(out.length); out.push(p); } } }
  if (X.length !== 2) return P; // (only clean corner bites)
  const wrap = X[1] !== X[0] + 1, i0 = wrap ? X[1] : X[0], A = out[i0], B = out[(i0 + 1) % out.length], a0 = Math.atan2(A[1] - cy, A[0] - cx); let d = Math.atan2(B[1] - cy, B[0] - cx) - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  if (!inside(P, cx + Math.cos(a0 + d / 2) * r, cy + Math.sin(a0 + d / 2) * r)) d += d > 0 ? -2 * Math.PI : 2 * Math.PI;
  const arc: Q2[] = [1, 2, 3, 4].map((k): Q2 => { const a = a0 + (d * k) / 5, q = r * (k % 2 ? 1.08 : 0.9); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }); out.splice(i0 + 1, 0, ...arc); return out;
};
export const lumpOutline = (c: Ch, stage: number): Q2[] => { let P = RAW[c] ?? []; for (const [x, y, r] of (BITES[c] ?? []).slice(0, stage)) P = chip(P, x, y, r); return P; };
/** the solid: a round-bevelled slab (no hard creases = calm ink) whose front + back are broken into low facets; the grey level per facet is in the vertex colours (about .6) */
export const lumpGeo = (c: Ch, stage: number, depth: number) => {
  const b = 0.06, P = lumpOutline(c, stage), n = P.length, D = depth / 2, I: Q2[] = P.map((B, i) => { const A = P[(i + n - 1) % n], C = P[(i + 1) % n], N = (p: Q2, q: Q2): Q2 => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-6; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; }, a = N(A, B), e = N(B, C), m = b / Math.max(0.6, 1 + a[0] * e[0] + a[1] * e[1]); return [B[0] + (a[0] + e[0]) * m, B[1] + (a[1] + e[1]) * m]; });
  const V2 = I.map(([x, y]) => new THREE.Vector2(x - 0.45, y)), body = pillow(merge([extrude(new THREE.Shape(V2), depth, b, 4)])), bp = body.getAttribute("position"), bc = new Float32Array(bp.count * 3);
  for (let i = 0; i < bp.count; i++) { const k = 0.52 + 0.16 * bp.getY(i); bc.set([k, k, k * 1.03], i * 3); } body.setAttribute("color", new THREE.BufferAttribute(bc, 3));
  const pos: number[] = [], col: number[] = []; let k = 0; const tri = (a: THREE.Vector3, d: THREE.Vector3, e: THREE.Vector3) => { const q = 0.5 + 0.24 * hsh(k++, 3 + c.charCodeAt(1)); for (const p of [a, d, e]) { pos.push(p.x, p.y, p.z); col.push(q, q, q * 1.03); } };
  for (const T of THREE.ShapeUtils.triangulateShape(V2, [])) for (const s of [1, -1]) { const v = T.map((i) => new THREE.Vector3(V2[i].x, V2[i].y, s * D)), m = v[0].clone().add(v[1]).add(v[2]).divideScalar(3), ar = v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).length() / 2, per = v[0].distanceTo(v[1]) + v[1].distanceTo(v[2]) + v[2].distanceTo(v[0]), inr = (2 * ar) / per; if (inr < 0.03) continue; m.z += s * inr * 0.26; for (let i = 0; i < 3; i++) { const A = v[i], B = v[(i + 1) % 3]; if ((new THREE.Vector3().crossVectors(B.clone().sub(A), m.clone().sub(A)).z > 0) === (s > 0)) tri(A, B, m); else tri(B, A, m); } }
  const f = new THREE.BufferGeometry(); f.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); f.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); f.computeVertexNormals(); return merge([body, f], true);
};
