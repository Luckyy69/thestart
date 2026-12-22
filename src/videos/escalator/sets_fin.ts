// OWNER: agent a (sets). THE FINISH shared by every set: one two-tone material with a soft gloss, a fresnel RIM and THE COLD TURN (COLD 0..1: under the cloud the warm albedos slide to blue-violet, so
// the blue hall is a different room, never muddy orange), lamp globes, clean arches (frames + panes, bendable onto the vault), broad-leaved plants, flower boxes, painter helpers.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph } from "./props_kit";
import { leafGeo, leafAt } from "./sets_mat";
import { ES_PAL as P, cloudAt, hash2 } from "./story";
export type G2 = CanvasRenderingContext2D;
export const COLD = { value: 0 };
/** 0 = warm light through the glass .. 1 = the cloud covers the window */
export const coldAt = (f: number) => { const c = Math.max(0, Math.min(1, (1.75 - Math.abs(cloudAt(f))) / 1.45)); return c * c * (3 - 2 * c); };
const FC = new Map<string, THREE.MeshPhongMaterial>();
/** a glossy two-tone vertex-colour material (map optional) with a soft rim */
export const fin = (key: string, o: { spec?: number; shin?: number; rim?: number; map?: THREE.Texture; side?: THREE.Side; glow?: number } = {}) => {
  let m = FC.get(key); if (m) return m; const { spec = 0.12, shin = 40, rim = 0.22, glow = 0, map, side = THREE.FrontSide } = o;
  m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, map: map ?? null, side, specular: new THREE.Color(spec, spec * 0.95, spec * 0.85), shininess: shin })); const base = m.onBeforeCompile, mm = m;
  m.onBeforeCompile = (sh, r) => {
    base.call(mm, sh, r); sh.uniforms.uCold = COLD;
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uCold;")
      .replace("#include <color_fragment>", `#include <color_fragment>
{ float cY = dot( diffuseColor.rgb, vec3( 0.30, 0.55, 0.15 ) ), warm = clamp( ( diffuseColor.r - diffuseColor.b ) * 2.2, 0.0, 1.0 ); vec3 cC = cY * vec3( 0.50, 0.62, 1.55 ) + diffuseColor.rgb * vec3( 0.20, 0.34, 0.5 ); diffuseColor.rgb = mix( diffuseColor.rgb, cC, uCold * mix( 0.45, 0.94, warm ) ); totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)}; }`)
      .replace("#include <aomap_fragment>", `{ float fr = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 3.0 ); reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.7 + 0.12 ) * mix( vec3( 1.0, 0.78, 0.5 ), vec3( 0.55, 0.75, 1.5 ), uCold ) * fr * ${rim.toFixed(3)}; }
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => `esFin_${rim}_${glow}`; FC.set(key, m); return m;
};
/** a round glass globe lit from inside: a hot heart, a warm amber edge (uK = glow 0..1) */
export const LAMP_K = { value: 0.25 };
let LM: THREE.ShaderMaterial | undefined;
export const lampMat = () => (LM ??= new THREE.ShaderMaterial({ uniforms: { uK: LAMP_K }, vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 p = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = -normalize( p.xyz ); gl_Position = projectionMatrix * p; }", fragmentShader: "uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float n = clamp( dot( normalize( vN ), normalize( vV ) ), 0.0, 1.0 ); vec3 a = mix( vec3( 0.86, 0.50, 0.20 ), vec3( 1.25, 0.56, 0.12 ), uK ), b = mix( vec3( 1.0, 0.86, 0.58 ), vec3( 2.2, 1.5, 0.62 ), uK ); gl_FragColor = vec4( mix( a, b, smoothstep( 0.12, 0.85, n ) ), 1.0 ); }" }));

// ---------------------------------------------------------------- arches (w = half width, h = full height; round head)
type P2 = [number, number];
const archPath = (w: number, h: number, ry = w, ns = 10, na = 40): P2[] => { const o: P2[] = [], s = h - ry; for (let i = 0; i < ns; i++) o.push([-w, (s * i) / ns]); for (let i = 0; i <= na; i++) { const a = Math.PI - (Math.PI * i) / na; o.push([w * Math.cos(a), s + ry * Math.sin(a)]); } for (let i = ns - 1; i >= 0; i--) o.push([w, (s * i) / ns]); return o; };
/** a frame of width t, depth d round an arched opening (closed sill if sill > 0): a clean quad strip, bevel-free */
export const archRim = (w: number, h: number, t: number, d: number, ry = w) => {
  const A = archPath(w, h, ry), B = archPath(w + t, h + t, ry + t), n = A.length, pos: number[] = [], z = d / 2, quad = (a: number[], b: number[], c: number[], e: number[]) => pos.push(...a, ...b, ...c, ...a, ...c, ...e);
  for (let i = 0; i < n - 1; i++) { const a = A[i], a2 = A[i + 1], b = B[i], b2 = B[i + 1]; quad([...b, z], [...a, z], [...a2, z], [...b2, z]); quad([...a, z], [...a, -z], [...a2, -z], [...a2, z]); quad([...b, -z], [...b, z], [...b2, z], [...b2, -z]); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
};
/** the filled arched pane (uv 0..1 over its box) */
export const archPane = (w: number, h: number) => {
  const pos: number[] = [], uv: number[] = [], ys: number[] = [], s = h - w; for (let i = 0; i <= 8; i++) ys.push((s * i) / 8); for (let i = 1; i <= 24; i++) ys.push(s + w * Math.sin((i / 24) * Math.PI * 0.5)); const hw = (y: number) => (y <= s ? w : Math.sqrt(Math.max(0, w * w - (y - s) ** 2)));
  const pt = (x: number, y: number) => { pos.push(x, y, 0); uv.push(x / (2 * w) + 0.5, y / h); }; for (let i = 0; i < ys.length - 1; i++) { const a = ys[i], b = ys[i + 1], p = hw(a), q = hw(b); pt(-p, a); pt(p, a); pt(q, b); pt(-p, a); pt(q, b); pt(-q, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
};
/** a wall slab (x0..x1, y0..y1, depth d, centred on z 0) with round-headed openings [cx, half width, sill, top] or a round one [cx, r, cy, -1] */
export const wallOpen = (x0: number, x1: number, y0: number, y1: number, d: number, holes: [number, number, number, number][], ry?: number) => {
  const s = new THREE.Shape(); s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.closePath();
  for (const [c, w, a, b] of holes) { const p = new THREE.Path(); if (b < 0) p.absarc(c, a, w, 0, Math.PI * 2, true); else { p.moveTo(c - w, a); const h = ry ?? w; p.lineTo(c - w, b - h); p.absellipse(c, b - h, w, h, Math.PI, 0, true, 0); p.lineTo(c + w, a); p.closePath(); } s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 40 }); g.translate(0, 0, -d / 2); return g;
};

// ---------------------------------------------------------------- green + flowers
const U = new THREE.Vector3();
export const leafMat = () => fin("esLeaf", { spec: 0.25, shin: 30, rim: 0.35, side: THREE.DoubleSide, glow: 0.06 });
/** a broad-leaved plant: arching wide leaves from one heart (k = size) */
export const bush = (b: Bat, x: number, y: number, z: number, k: number, seed = 0, n = 20, cols: string[] = [P.leaf, "#4cc06a", P.leafHi]) => {
  const m = leafMat();
  for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, u = (i + 0.5) / n, el = 1.35 - 1.15 * u, d = new THREE.Vector3(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)), L = k * (0.62 + 0.2 * hash2(i, seed)), c = cols[(i * 7 + Math.floor(seed)) % cols.length]; b.add(ramp(leafGeo(L, L * 0.46, 7, 0.22, 0.42), leafAt(new THREE.Vector3(x + d.x * k * 0.08, y + d.y * k * 0.06, z + d.z * k * 0.08), d, U.set(0, 1, 0.35).clone().add(d.clone().multiplyScalar(-0.3))), mulH(c, 0.55), c), m); }
};
/** a wide low round-cornered planter with a plant */
export const pot = (b: Bat, x: number, y: number, z: number, k: number, col: string, seed = 0) => { const m = fin("esSet"); b.add(ramp(rbox(0.95 * k, 0.5 * k, 0.8 * k, 0.17 * k, 5), TRS(x, y + 0.25 * k, z), mulH(col, 0.55), col), m); b.add(rbox(1.05 * k, 0.12 * k, 0.9 * k, 0.05 * k, 4), m, TRS(x, y + 0.5 * k, z), P.cream); bush(b, x, y + 0.5 * k, z, 1.15 * k, seed); };
/** a long flower box: a planter, soft leaves, fat round blossoms */
export const flowers = (b: Bat, x: number, y: number, z: number, w: number, col: string, bl: string[], seed = 0, far = false) => {
  const m = fin("esSet"), O = TRS(x, y, z), at = (q: THREE.Matrix4) => O.clone().multiply(q); b.add(ramp(rbox(w, 0.3, 0.34, 0.1, 4), at(TRS(0, 0.15, 0)), mulH(col, 0.6), col), m);
  if (far) { b.add(ramp(rbox(w - 0.1, 0.34, 0.4, 0.16, 5), at(TRS(0, 0.36, 0)), "#1f6a48", "#5ac86a"), m); const n = Math.round(w * 3.4); for (let i = 0; i < n; i++) { const k = 0.13 + 0.035 * hash2(i, seed), y1 = 0.52 + 0.08 * hash2(i, seed + 2), x1 = ((i + 0.5) / n - 0.5) * (w - 0.3), c = bl[(i + seed) % bl.length]; b.add(sph(k, 0, 0, 0, 1, 0.8, 0.7, 18), m, at(TRS(x1, y1, 0.12)), c); b.add(sph(k * 0.42, 0, 0, 0, 1, 1, 0.5, 12), m, at(TRS(x1, y1 + 0.02, 0.12 + k * 0.62)), "#ffd84a"); } return; }
  const lm = leafMat(); for (let i = 0; i < Math.round(w * 13); i++) { const u = (i + 0.5) / Math.round(w * 13), s = i % 3 ? 1 : -1; b.add(ramp(leafGeo(0.3, 0.17, 5, 0.2, 0.5), at(TRS((u - 0.5) * (w - 0.1), 0.24, 0.05 * s, (hash2(i, seed) - 0.5) * 2.4, 0.95 * s, 0)), mulH(P.leaf, 0.6), i % 2 ? "#4cc06a" : P.leafHi), lm); }
  const n = Math.round(w * 4.4); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, c = bl[(i + seed) % bl.length], r = 0.115 + 0.045 * hash2(i, seed + 4), px = (u - 0.5) * (w - 0.16), py = 0.42 + 0.13 * hash2(i, seed + 2), pz = 0.1 * (i % 2 ? 1 : -0.4); for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.2832 + i; b.add(sph(r * 0.62, 0, 0, 0, 1, 1, 0.55, 10), m, at(TRS(px + r * 0.62 * Math.cos(a), py + r * 0.62 * Math.sin(a), pz + 0.02)), c); } b.add(sph(r * 0.4, 0, 0, 0, 1, 1, 0.6, 10), m, at(TRS(px, py, pz + r * 0.42)), "#ffe27a"); }
};
// ---------------------------------------------------------------- painters
export const TAU = Math.PI * 2;
export const disc = (g: G2, x: number, y: number, r: number, c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
export const vgrad = (g: G2, y0: number, y1: number, st: [number, string][]) => { const l = g.createLinearGradient(0, y0, 0, y1); for (const [k, c] of st) l.addColorStop(k, c); return l; };
export const halo = (g: G2, x: number, y: number, r: number, rgb: string, a: number) => { const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, `rgba(${rgb},${a})`); l.addColorStop(0.4, `rgba(${rgb},${a * 0.45})`); l.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = l; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
/** a broad heap cloud, flat-bottomed, three tones */
export const cloud = (g: G2, x: number, y: number, s: number, c: [string, string, string]) => { const B: [number, number, number][] = [[0, 0, 1], [-0.95, 0.24, 0.72], [0.98, 0.22, 0.76], [-0.42, -0.42, 0.7], [0.5, -0.4, 0.66], [-1.6, 0.46, 0.46], [1.65, 0.46, 0.48]]; for (const [i, dx, dy, k] of [[0, 0, 0, 1], [1, -0.05, -0.12, 0.93], [2, -0.1, -0.26, 0.8]]) { g.save(); g.beginPath(); g.rect(x - 3 * s, y - 3 * s, 6 * s, (3.72 + dy) * s); g.clip(); g.fillStyle = c[i]; g.beginPath(); for (const [a, b, r] of B) { g.moveTo(x + (a + dx + r * k) * s, y + (b + dy) * s); g.arc(x + (a + dx) * s, y + (b + dy) * s, r * k * s, 0, TAU); } g.fill(); g.beginPath(); g.roundRect(x + (dx - 1.96 * k) * s, y + (dy + 0.06) * s, 3.98 * k * s, 0.66 * s, 0.33 * s); g.fill(); g.restore(); } };
/** a painted leaf (tip up at angle a) with a lighter half + a soft midrib */
export const pleaf = (g: G2, x: number, y: number, L: number, W: number, a: number, c0: string, c1: string) => { g.save(); g.translate(x, y); g.rotate(a); const p = (s: number) => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(s * W, -L * 0.25, s * W * 0.9, -L * 0.75, 0, -L); g.closePath(); g.fill(); }; g.fillStyle = c0; p(-1); g.fillStyle = c1; p(1); g.restore(); };
/** a soft block with an even vertex grid (it can be dented): w x h x d, edge radius r, standing on y = 0 at x 0..w */
export const softBlock = (w: number, h: number, d: number, r: number) => { const g = new THREE.BoxGeometry(w, h, d, 14, 44, 34); g.deleteAttribute("uv"); g.deleteAttribute("normal"); const p = g.getAttribute("position"), q = new THREE.Vector3(), c = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); c.set(THREE.MathUtils.clamp(q.x, r - w / 2, w / 2 - r), THREE.MathUtils.clamp(q.y, r - h / 2, h / 2 - r), THREE.MathUtils.clamp(q.z, r - d / 2, d / 2 - r)); q.sub(c); if (q.lengthSq() > 1e-9) { const n = q.clone().divideScalar(r), k = Math.max(Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)); q.normalize().multiplyScalar(r * k); } q.add(c); p.setXYZ(i, q.x + w / 2, q.y + h / 2, q.z); } return g; };
