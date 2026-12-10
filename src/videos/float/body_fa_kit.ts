// OWNER: agent b (interior / props). "Floating Arm" machine kit: a shader-extended two-tone Phong (xPhong: the world's sun / shade
// lighting + custom uniforms, a uv varying, colour + emissive hooks, an optional vertex hook), a UV'd TUBE along a dense centre line
// (analytic normals incl. the taper: no seam crease, so the ink pass never draws a line along the tube), a polyline smoother, and the
// time helpers (piecewise keys, springs). Pure + deterministic.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";

export type P3 = [number, number, number];
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
/** piecewise-smooth keys [frame, value] (eased between keys, held outside) */
export const kz = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (f <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * sm((f - K[i - 1][0]) / (K[i][0] - K[i - 1][0]));
  return K[K.length - 1][1];
};
/** a damped decaying sine (0 before f0) */
export const ring = (f: number, f0: number, w = 1.6, d = 6) => (f < f0 ? 0 : Math.sin((f - f0) * w) * Math.exp(-(f - f0) / d));

type Hooks = { vDecl?: string; vBegin?: string; fDecl?: string; fColor?: string; fEmit?: string };
/** a two-tone Phong (the world's lighting) with extra uniforms + shader hooks. `key` must be unique per hook set. */
export const xPhong = (key: string, p: THREE.MeshPhongMaterialParameters, U: Record<string, THREE.IUniform>, o: Hooks) => {
  const m = twoTone(new THREE.MeshPhongMaterial(p));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vXuv;\n" + (o.vDecl ?? ""))
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvXuv = uv;\n" + (o.vBegin ?? ""));
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vXuv;\n" + (o.fDecl ?? ""))
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + (o.fColor ?? ""))
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + (o.fEmit ?? ""));
  };
  m.customProgramCacheKey = () => "faX1_" + key;
  return m;
};

/** smooth a dense polyline (moving average, endpoints pinned) */
export const smoothPts = (P: THREE.Vector3[], win = 4, iters = 3) => {
  let A = P.map((p) => p.clone());
  for (let it = 0; it < iters; it++) {
    const B = A.map((p) => p.clone());
    for (let i = 1; i < A.length - 1; i++) {
      const s = new THREE.Vector3(); let n = 0;
      for (let k = -win; k <= win; k++) { const j = i + k; if (j < 0 || j >= A.length) continue; s.add(A[j]); n++; }
      B[i].copy(s.multiplyScalar(1 / n));
    }
    A = B;
  }
  return A;
};

/** a tube along dense centre points. rad(u) per sample (u = arc-length fraction). uv = (u, v around: v 0 = the side facing `face`).
 *  Normals are analytic (radial, tilted by the taper), so the u/v seam never creases. Open ends (taper to 0 or hide them). */
export const tubeAlong = (pts: THREE.Vector3[], rad: (u: number) => number, seg = 18, face = new THREE.Vector3(0, 0, 1)) => {
  const n = pts.length, L: number[] = [0];
  for (let i = 1; i < n; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L[n - 1] || 1;
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  const T = new THREE.Vector3(), N1 = new THREE.Vector3(), N2 = new THREE.Vector3(), R = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    T.subVectors(b, a).normalize();
    N1.copy(face).addScaledVector(T, -face.dot(T));
    if (N1.lengthSq() < 1e-6) N1.set(0, 1, 0).addScaledVector(T, -T.y);
    N1.normalize(); N2.crossVectors(T, N1).normalize();
    const u = L[i] / tot, r = rad(u);
    const ds = Math.max(1e-4, L[Math.min(n - 1, i + 1)] - L[Math.max(0, i - 1)]);
    const dr = (rad(L[Math.min(n - 1, i + 1)] / tot) - rad(L[Math.max(0, i - 1)] / tot)) / ds;
    for (let j = 0; j <= seg; j++) {
      const th = (j / seg) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
      R.copy(N1).multiplyScalar(c).addScaledVector(N2, s);
      pos.push(pts[i].x + R.x * r, pts[i].y + R.y * r, pts[i].z + R.z * r);
      const nn = R.clone().addScaledVector(T, -dr).normalize();
      nor.push(nn.x, nn.y, nn.z);
      uv.push(u, j / seg);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
    const a = i * (seg + 1) + j, b = a + 1, c = a + seg + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return { geo: g, len: tot, L };
};
/** sample a Catmull-Rom curve densely (for the tube builder) */
export const curvePts = (P: P3[], n = 60) => {
  const c = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p)), false, "centripetal");
  return c.getSpacedPoints(n);
};
