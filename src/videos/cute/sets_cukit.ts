// OWNER: agent a (sets). Small shared kit of the Cute sets: vertical colour ramps baked into vertex colours, the two-tone land / ice materials, broad FACETED floes + icebergs, soft cloud-like
// SNOW DRIFTS, and the soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { vn, sm } from "./sets_mat";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hash2, CU_PAL as P } from "./story";

export type M4 = THREE.Matrix4;
let LM: THREE.Material | null = null, IM: THREE.Material | null = null, CM: THREE.Material | null = null;
/** lit vertex-colour snow (soft) / ice (a little gloss) */
export const landMat = () => (LM ??= twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })));
export const iceMat = () => (IM ??= twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, specular: "#6a90b0", shininess: 60 })));
/** clear turquoise ice with an INNER LIGHT (a share of its own colour glows, day and night) */
export const clearMat = () => { if (CM) return CM; const m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, specular: "#7ab4c8", shininess: 70 })), prev = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.26;"); }; m.customProgramCacheKey = () => "cuClear"; return (CM = m); };
/** place geo with mx, then bake a bottom -> top ramp c0 -> c1 (world y of the placed geo) */
export const ramp = (geo: THREE.BufferGeometry, mx: M4, c0: string, c1: string, pow = 1) => {
  const g = geo.applyMatrix4(mx); g.computeBoundingBox();
  const b = g.boundingBox as THREE.Box3, p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), h = Math.max(1e-4, b.max.y - b.min.y);
  for (let i = 0; i < p.count; i++) { c.copy(A).lerp(Z, Math.pow(Math.min(1, Math.max(0, (p.getY(i) - b.min.y) / h)), pow)); a.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
export const mul = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export const mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
/** a broad flat FLOE: an uneven many-sided snow plate with a faceted blue ice edge; top at y, radii rx / rz, thickness h */
export const floe = (b: Bat, x: number, y: number, z: number, rx: number, rz: number, h: number, seed: number, n = 13) => {
  const pos: number[] = [], col: number[] = [], C = (c: string) => new THREE.Color(c), cT = C(P.snow), cR = C("#ffffff"), cE = C(P.iceHi), cM = C(P.ice), cL = C(P.iceLo), R = Array.from({ length: n }, (_, i) => 0.86 + 0.24 * hash2(i, seed));
  const pt = (i: number, k: number, yy: number): number[] => { const a = ((i % n) / n) * 6.2832, r = R[i % n] * k; return [x + Math.cos(a) * rx * r, y + yy, z + Math.sin(a) * rz * r]; };
  const tri = (a: number[], q: number[], c: number[], ca: THREE.Color, cq: THREE.Color, cc: THREE.Color) => { pos.push(...a, ...q, ...c); for (const k of [ca, cq, cc]) col.push(k.r, k.g, k.b); };
  const L: [number, number, THREE.Color][] = [[0.94, 0, cT], [1.0, -0.05 * h - 0.02, cR], [1.015, -0.32 * h, cE], [0.98, -0.62 * h, cM], [1.0, -h, cL]];
  for (let i = 0; i < n; i++) { tri([x, y, z], pt(i + 1, 0.94, 0), pt(i, 0.94, 0), cT, cT, cT); for (let j = 0; j < L.length - 1; j++) { const [k0, y0, c0] = L[j], [k1, y1, c1] = L[j + 1], f = (hash2(i + j * 7, seed + 2) - 0.5) * 0.08 * (j > 0 ? 1 : 0); const A = pt(i, k0, y0), B = pt(i + 1, k0, y0), D = pt(i, k1 + f, y1), E = pt(i + 1, k1 + f, y1); tri(A, B, D, c0, c0, c1); tri(B, E, D, c0, c1, c1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); b.add(g, iceMat());
};
/** a BROAD faceted ICEBERG (always wider than tall): crisp turquoise facets in four tones, lighter toward the waterline (light inside the ice), soft snow on the top facets; haze 0..1 = toward hz */
const FAC = ["#2f9fd0", "#48bfdd", "#1f7fc4", "#6fd6e6"];
export const berg = (b: Bat, x: number, y: number, z: number, w: number, h: number, seed: number, haze = 0, hz = "#ffc8d4", dep = 0.36) => {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.getAttribute("position"), m = new Map<string, number>(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 100)).join(); if (!m.has(k)) m.set(k, 0.8 + 0.34 * hash2(m.size, seed)); const r = m.get(k)!; p.setXYZ(i, p.getX(i) * r, Math.max(-0.2, p.getY(i) * r), p.getZ(i) * r); }
  g.applyMatrix4(TRS(x, y, z, seed * 1.7, 0, 0, [w / 2, h, w * dep])); g.computeVertexNormals(); const nn = g.getAttribute("normal"), c = new Float32Array(p.count * 3), Z = new THREE.Color("#fbf4ff"), S = new THREE.Color("#c4c8f6"), G = new THREE.Color("#b4f6f4"), H = new THREE.Color(hz), q = new THREE.Color(), D = new THREE.Color("#0f5fa8");
  for (let i = 0; i < p.count; i += 3) { const up = nn.getY(i), top = Math.max(p.getY(i), p.getY(i + 1), p.getY(i + 2)) - y, sn = up > 0.66 && top > 0.45 * h; for (let j = i; j < i + 3; j++) { const u = Math.min(1, Math.max(0, (p.getY(j) - y) / h)); if (sn) q.copy(S).lerp(Z, Math.min(1, 0.35 + u)); else { q.set(FAC[Math.floor(hash2(i, seed) * 3.99)]); q.lerp(D, 0.3 * (1 - Math.abs(u - 0.35) * 1.6)); q.lerp(G, 0.55 * Math.pow(1 - u, 3) + 0.22 * u); } q.lerp(H, haze); c.set([q.r, q.g, q.b], j * 3); } } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); b.add(g, clearMat());
};
/** smooth maximum (k = the width of the blend, m) */
export const smax = (a: number, b: number, k: number) => { const h = Math.max(0, Math.min(1, 0.5 + (0.5 * (a - b)) / k)); return b + (a - b) * h + k * h * (1 - h); };
/** a height field over an ellipse (polar grid, dense where it matters): y = H(x, z) local to x0, z0; colour = col(x, z, y, steep 0..1) */
export const dome = (x0: number, z0: number, rx: number, rz: number, H: (x: number, z: number) => number, col: (x: number, z: number, y: number, st: number, c: THREE.Color) => void, nr = 34, na = 96) => {
  const n = (nr + 1) * (na + 1), pos = new Float32Array(n * 3), cl = new Float32Array(n * 3), idx: number[] = [], c = new THREE.Color(), e = 0.012;
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const r = 0.0005 + i / nr, a = (j / na) * Math.PI * 2, x = Math.cos(a) * r * rx, z = Math.sin(a) * r * rz, y = H(x, z), k = i * (na + 1) + j, st = Math.min(1, Math.hypot(H(x + e, z) - y, H(x, z + e) - y) / e / 1.6); pos.set([x0 + x, y, z0 + z], k * 3); col(x, z, y, st, c); cl.set([c.r, c.g, c.b], k * 3); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const k = i * (na + 1) + j, d = k + na + 1; idx.push(k, k + 1, d, k + 1, d + 1, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); const N = g.getAttribute("normal"); for (let j = 0; j <= na; j++) N.setXYZ(j, N.getX(2 * (na + 1)), N.getY(2 * (na + 1)), N.getZ(2 * (na + 1))); for (let i = 0; i <= nr; i++) { const k = i * (na + 1), d = k + na, v = new THREE.Vector3(N.getX(k) + N.getX(d), N.getY(k) + N.getY(d), N.getZ(k) + N.getZ(d)).normalize(); N.setXYZ(k, v.x, v.y, v.z); N.setXYZ(d, v.x, v.y, v.z); } return g;
};
/** a soft wind-blown SNOW DUNE: one broad smooth back with a lower shoulder and a blue lee side (never lumpy) */
export const dune = (b: Bat, x: number, y: number, z: number, w: number, h: number, d: number, seed: number, lo = "#96a4ee", hi = "#fff6fb") => {
  const s = hash2(seed, 3) > 0.5 ? 1 : -1, g2 = (u: number) => Math.exp(-u * u), L = new THREE.Color(lo), W = new THREE.Color(hi), T = new THREE.Color("#8fdcf0");
  const H = (X: number, Z: number) => { const u = X / w, v = Z / d, r = Math.hypot(u, v), a = g2((u + 0.12 * s) * 2.1) * g2(v * 1.9), k = 0.62 * g2((u - 0.42 * s) * 2.6) * g2((v - 0.18) * 2.2); return y + h * (smax(a, k, 0.12) * (1 - sm((r - 0.72) / 0.28)) + 0.03 * (vn(X * 5 + seed, Z * 4) - 0.5)) - 0.06 * sm((r - 0.7) / 0.3); };
  b.add(dome(x, z, w, d, H, (X, Z, Y, st, c) => { const u = (Y - y) / h, n = vn(X * 3.1 + seed * 3, Z * 2.3 + 5), band = sm((0.62 * u + 0.5 * n + (s * X) / w * 0.35 - 0.34) / 0.2); c.copy(L).lerp(W, 0.24 + 0.76 * band); c.lerp(T, 0.35 * sm((st - 0.7) / 0.3) * (1 - u)); }, 26, 72), landMat());
};
/** far soft cloud cards: [az, el, width] in degrees seen from the ice (NOINK, flat two-tone puffs, slow drift) */
export class CloudCards {
  g = new THREE.Group(); private m: THREE.MeshBasicMaterial[] = []; private it: { m: THREE.Mesh; x: number; k: number }[] = [];
  constructor(parent: THREE.Object3D, key: string, list: [number, number, number][], D: number, y0: number, top: string, mid: string, lo: string) {
    parent.add(this.g);
    list.forEach(([az, el, w], i) => {
      const v = i % 3, map = ctex(`${key}Cl${v}`, 512, 256, (g) => {
        const L = [[[110, 170, 58], [190, 128, 80], [292, 112, 92], [388, 150, 66], [444, 184, 42]], [[90, 182, 44], [160, 150, 66], [252, 122, 84], [348, 132, 76], [428, 174, 50]], [[120, 176, 52], [214, 140, 76], [314, 150, 68], [404, 180, 44]]][v];
        const puff = (dy: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r * k, y + dy); g.arc(x, y + dy, r * k, 0, 7); } g.fill(); };
        g.save(); g.beginPath(); g.rect(0, 0, 512, 214); g.clip();
        puff(0, 1, lo); g.globalCompositeOperation = "source-atop"; puff(-20, 0.98, mid); puff(-44, 0.86, top); g.restore();
        // a soft round foot instead of a cut line
        g.globalCompositeOperation = "destination-out"; const gr = g.createLinearGradient(0, 176, 0, 216); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = gr; g.fillRect(0, 176, 512, 60);
      });
      const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), me = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat), a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, W = 2 * D * Math.tan((w * Math.PI) / 360);
      me.position.set(Math.sin(a) * D, y0 + Math.tan(e) * D, -Math.cos(a) * D); me.rotation.set(0, -a, 0); me.scale.set(W * (i % 2 ? -1 : 1), W, 1); mat.side = THREE.DoubleSide; me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = 0;
      this.g.add(me); this.m.push(mat); this.it.push({ m: me, x: me.position.x, k: 0.6 + 0.8 * hash2(i, 5) });
    });
  }
  /** hide one card (e.g. behind the watermark) */
  show(i: number, on: boolean) { this.it[i].m.visible = on; }
  update(f: number, col: THREE.Color, op: number) { this.g.visible = op > 0.01; for (const m of this.m) { m.color.copy(col); m.opacity = op; } for (const q of this.it) q.m.position.x = q.x + 0.022 * q.k * f; }
}

