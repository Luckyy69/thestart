// OWNER: agent b (interior / props). Small geometry + material helpers for "Home Smell"'s body + props builders:
//   tubeUV     a swept tube with UVs (u along, v around) and an elliptic, per-u radius (socks, the cat-bed rim, cables, the lamp arms)
//   lathe      a lathe around +y from [r, y] points (pots, lids, bells, mugs) with UVs
//   paint / tex  shared two-tone materials (vertex colours via body_mat Batch, or a painted map), NOINK glow sprites
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { tmat } from "./body_mat";

export type P3 = [number, number, number];
export const v = (p: P3) => new THREE.Vector3(...p);
/** a smooth curve through points (centripetal Catmull-Rom) */
export const crv = (pts: P3[]) => new THREE.CatmullRomCurve3(pts.map(v), false, "centripetal");
/** a tube swept along `curve`: n segments along, m around; rad(u) -> [r across (the hint side), r along the hint]; hint = the
 *  direction the second radius points to (stable frames, no Frenet twist). UV: u along (0..1), v around (0..1). Ends closed by
 *  the radius going to 0 (give rad() a rounded end), or left open. */
export const tubeUV = (curve: THREE.Curve<THREE.Vector3>, n: number, m: number, rad: (u: number) => [number, number], hint: P3 = [0, 1, 0]) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const H = v(hint).normalize(), T = new THREE.Vector3(), Nn = new THREE.Vector3(), B = new THREE.Vector3(), p = new THREE.Vector3();
  for (let i = 0; i <= n; i++) {
    const u = i / n; curve.getPointAt(u, p); curve.getTangentAt(u, T);
    B.crossVectors(T, H); if (B.lengthSq() < 1e-6) B.set(1, 0, 0).cross(T); B.normalize(); Nn.crossVectors(B, T).normalize();
    const [ra, rb] = rad(u);
    for (let j = 0; j <= m; j++) {
      const a = (j / m) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      pos.push(p.x + B.x * c * ra + Nn.x * s * rb, p.y + B.y * c * ra + Nn.y * s * rb, p.z + B.z * c * ra + Nn.z * s * rb);
      uv.push(u, j / m);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a = i * (m + 1) + j, b = a + 1, c = a + m + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
};
/** a rounded end profile: 1 in the middle, easing to 0 over the last `e` of u (and the first `s`) */
export const capR = (u: number, e = 0.12, s = 0) => {
  let k = 1;
  if (e > 0 && u > 1 - e) { const x = (u - (1 - e)) / e; k *= Math.sqrt(Math.max(0, 1 - x * x)); }
  if (s > 0 && u < s) { const x = (s - u) / s; k *= Math.sqrt(Math.max(0, 1 - x * x)); }
  return Math.max(0.0005, k);
};
/** a lathe around +y from [r, y] points */
export const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
const PM = new Map<string, THREE.MeshPhongMaterial>();
/** a plain painted two-tone material (cached by colour + kind) */
export const paint = (hex: string, o: { spec?: number; shin?: number; glow?: number; side?: THREE.Side; emi?: string } = {}) => {
  const key = [hex, o.spec ?? 0.12, o.shin ?? 24, o.glow ?? 0.18, o.side ?? 0, o.emi ?? ""].join("|");
  let m = PM.get(key);
  if (!m) {
    const s = o.spec ?? 0.12, gl = o.glow ?? 0.18, c = new THREE.Color(hex);
    m = twoTone(new THREE.MeshPhongMaterial({ color: hex, specular: new THREE.Color(s, s, s), shininess: o.shin ?? 24, side: o.side ?? THREE.FrontSide,
      emissive: o.emi ? new THREE.Color(o.emi) : c.clone().multiplyScalar(gl) }));
    PM.set(key, m);
  }
  return m;
};
/** a painted textured material (two-tone, a faint self-glow so painted faces stay readable in shade) */
export const tex = (map: THREE.Texture, glow = 0.16, side: THREE.Side = THREE.FrontSide) => tmat(map, "paint", glow, { side });
/** a mesh with shadows on, never culled */
export const mk = (g: THREE.BufferGeometry, m: THREE.Material, parent?: THREE.Object3D, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; if (parent) parent.add(o); return o;
};
/** a soft additive glow sprite (NOINK, no depth write) */
const GT = new Map<string, THREE.Texture>();
export const glowSpr = (inner: string, outer: string) => {
  const key = inner + outer; let tx = GT.get(key);
  if (!tx) {
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; GT.set(key, tx);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 6; return s;
};
/** an unlit textured plane (self-lit things: the sky, the glowing pane) */
export const basic = (map: THREE.Texture, o: { side?: THREE.Side; alphaTest?: number } = {}) => new THREE.MeshBasicMaterial({ map, side: o.side ?? THREE.FrontSide, alphaTest: o.alphaTest ?? 0, fog: false });
