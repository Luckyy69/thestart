// OWNER: agent a (sets). "Earworm" (copied from glow sets_glkit) geometry helpers (copied from six sets_sxkit) shared by sets_room + sets_cell: a tessellated SURFACE (a wall / floor / ceiling in
// the plane o + U u + V v, rect holes cut exactly on grid lines, uv in METRES, a per-vertex colour = baked soft AO: the blue shade that
// pools in the corners, an optional displacement along the normal), a tied-back CURTAIN panel, and an elliptic TUBE ring.
import * as THREE from "three";

export type Hole = [number, number, number, number];   // [ua, ub, va, vb]
const lines = (a: number, b: number, step: number, extra: number[]) => {
  const n = Math.max(1, Math.ceil((b - a) / step)), out: number[] = [];
  for (let i = 0; i <= n; i++) out.push(a + ((b - a) * i) / n);
  for (const e of extra) if (e > a + 1e-4 && e < b - 1e-4) out.push(e);
  out.sort((p, q) => p - q);
  return out.filter((v, i) => i === 0 || v - out[i - 1] > 1e-4);
};
/** a surface o + U u + V v (U, V unit; the face normal = U x V), u0..u1 x v0..v1 minus rect holes; vertex colour col(p) (p = local point);
 *  disp(u, v) = offset along the normal (smooth normals) */
export const surf = (o: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, u0: number, u1: number, v0: number, v1: number, holes: Hole[], step: number,
  col: (p: THREE.Vector3) => THREE.Color, disp?: (u: number, v: number) => number) => {
  const us = lines(u0, u1, step, holes.flatMap((h) => [h[0], h[1]])), vs = lines(v0, v1, step, holes.flatMap((h) => [h[2], h[3]]));
  const N = new THREE.Vector3().crossVectors(U, V).normalize(), nu = us.length, pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
  const p = new THREE.Vector3();
  for (let j = 0; j < vs.length; j++) for (let i = 0; i < nu; i++) {
    const u = us[i], v = vs[j], d = disp ? disp(u, v) : 0;
    p.copy(o).addScaledVector(U, u).addScaledVector(V, v).addScaledVector(N, d);
    pos.push(p.x, p.y, p.z); uv.push(u, v);
    const c = col(p); cl.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < nu - 1; i++) {
    const um = (us[i] + us[i + 1]) / 2, vm = (vs[j] + vs[j + 1]) / 2;
    if (holes.some((h) => um > h[0] && um < h[1] && vm > h[2] && vm < h[3])) continue;
    const a = j * nu + i, b = a + 1, c = a + nu + 1, e = a + nu;
    idx.push(a, b, c, a, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** a TIED-BACK curtain panel (local: x from the outer edge xo toward the inner edge xo + dir * w, y y0..y1, folds in z round 0): gathered
 *  to `pinch` of its width at the tie height yt; vertex colours darken the fold troughs. The pivot (0, 0, 0) = the outer top corner. */
export const tiedCurtain = (w: number, y0: number, y1: number, yt: number, dir: 1 | -1, seed: number, amp = 0.03, pinch = 0.32) => {
  const nu = 28, nv = 36, pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, y = y0 + (y1 - y0) * v;
    const wf = y > yt ? pinch + (1 - pinch) * Math.pow(sm((y - yt) / (y1 - yt)), 0.75) : pinch + 0.26 * sm((yt - y) / (yt - y0));
    const x = dir * u * w * wf, ph = u * 7.5 * Math.PI + seed + 0.5 * Math.sin(u * 9 + seed), s = Math.sin(ph);
    const a = amp * (0.6 + 0.4 / Math.sqrt(wf)) * (y > yt ? 1 : 1.1);
    pos.push(x, y - y1, a * s);
    uv.push(u * w, y);
    const c = 0.66 + 0.34 * (0.5 + 0.5 * s); cl.push(c, c, c);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, b, c, a, c, e); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a round tube following an ellipse (half sizes a, b) in the XY plane, centred on 0, tube radius r */
export const ellRing = (a: number, b: number, r: number, seg = 64, rs = 12) => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < seg; i++) { const t = (i / seg) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * a, Math.sin(t) * b, 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), seg, r, rs, true);
};
