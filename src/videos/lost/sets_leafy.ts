// OWNER: agent a (sets). THE LEAFY SHAPES of Lost: one closed, wide, cloud-like surface per crown (big overlapping clumps + a scalloped leafy edge), painted leaf clusters (leafMat) and mossy
// bark (barkMat). RULE: every crown is WIDER THAN TALL, flat below, never a tall lobe on two side lobes.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { hash2 } from "./story";
export type Ball = [number, number, number, number];
type P3 = [number, number, number];
const fib = (n: number, seed: number): P3[] => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + seed + 0.5 * hash2(i, seed); return [Math.cos(a) * r, y, Math.sin(a) * r]; });
/** a leafy cloud: the outside of `B` (balls round the origin) seen from the origin, + `n` leaf scallops `amp` m deep; the part under the origin is flattened to `flat`.
 *  Vertex colours: plum below and in the folds, white on top (the hue comes per instance) */
export const leafy = (B: Ball[], w: number, h: number, n: number, amp: number, flat: number, dy: number, seed: number, lowCol = "#54307c", bumpN = 0.34) => {
  const S = fib(n, seed), rho = 2.25 / Math.sqrt(n), g = new THREE.SphereGeometry(1, w, h), p = g.getAttribute("position"), N = g.getAttribute("normal"), C = new Float32Array(p.count * 3), lo = new THREE.Color(lowCol), W = new THREE.Color("#ffffff"), c = new THREE.Color();
  B = [...B, [0, 0, 0, 1.55 * Math.max(...B.map((q) => q[3]))]]; let fold = 0; const R = (x: number, y: number, z: number, k: number): P3 => {
    const L = Math.hypot(x, y, z); x /= L; y /= L; z /= L; let m = 0, m2 = 0; for (const [a, b, d, r] of B) { const q = x * a + y * b + z * d, D = r * r - (a * a + b * b + d * d) + q * q; if (D < 0) continue; const t = q + Math.sqrt(D); if (t > m) { m2 = m; m = t; } else if (t > m2) m2 = t; }
    fold = Math.min(1, (m - m2) / 0.3); if (k > 0) { let e = 0; for (const s of S) { const q = 2 - 2 * (x * s[0] + y * s[1] + z * s[2]); if (q < rho * rho) e = Math.max(e, 1 - q / (rho * rho)); } m += amp * k * (Math.sqrt(e) - 0.6); }
    const Y = y * m; return [x * m, (Y < 0 ? Y * flat : Y) + dy, z * m];
  };
  const nrm = (d: P3, k: number): P3 => { const u: P3 = Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [d[2], 0, -d[0]], ul = Math.hypot(...u), U = u.map((v) => v / ul), V = [d[1] * U[2] - d[2] * U[1], d[2] * U[0] - d[0] * U[2], d[0] * U[1] - d[1] * U[0]], e = 0.05, q = (s: number, T: number[]) => R(d[0] + s * e * T[0], d[1] + s * e * T[1], d[2] + s * e * T[2], k), a = q(1, U), b = q(-1, U), a2 = q(1, V), b2 = q(-1, V), A = a.map((v, i) => v - b[i]), Z = a2.map((v, i) => v - b2[i]); const o: P3 = [A[1] * Z[2] - A[2] * Z[1], A[2] * Z[0] - A[0] * Z[2], A[0] * Z[1] - A[1] * Z[0]], l = Math.hypot(...o) || 1, sg = o[0] * d[0] + o[1] * d[1] + o[2] * d[2] < 0 ? -1 : 1; return [(sg * o[0]) / l, (sg * o[1]) / l, (sg * o[2]) / l]; };
  let y0 = 1e9, y1 = -1e9; const F: number[] = [];
  for (let i = 0; i < p.count; i++) { const d: P3 = [p.getX(i), p.getY(i), p.getZ(i)], a = nrm(d, 0), b = nrm(d, 1), q = R(...d, 1); F.push(fold); const m = a.map((v, j) => v * (1 - bumpN) + b[j] * bumpN), l = Math.hypot(...m) || 1; p.setXYZ(i, ...q); N.setXYZ(i, m[0] / l, m[1] / l, m[2] / l); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  for (let i = 0; i < p.count; i++) { const u = (p.getY(i) - y0) / (y1 - y0), s = Math.min(1, Math.max(0, (u - 0.02) / 0.72)); c.copy(lo).lerp(W, Math.pow(s, 0.8) * (0.62 + 0.38 * F[i])); C.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(C, 3)); return g;
};
/** a low ring of seven clumps, a second ring of four or five on top of it, one small one in the middle */
const CROWN: Ball[][] = [
  [[1.47, -0.05, -0.17, 0.76], [0.88, -0.08, 1.10, 0.85], [-0.13, -0.03, 1.34, 0.79], [-1.25, -0.13, 0.48, 0.84], [-1.39, -0.02, -0.53, 0.72], [-0.52, -0.01, -1.33, 0.78], [0.78, -0.24, -1.17, 0.76], [0.61, 0.48, 0.55, 0.75], [-0.44, 0.49, 0.69, 0.72], [-0.41, 0.54, -0.72, 0.74], [0.80, 0.46, -0.33, 0.76], [0.11, 0.86, 0.08, 0.68]],
  [[1.46, -0.04, 0.05, 0.87], [0.98, -0.24, 1.12, 0.79], [-0.18, -0.02, 1.43, 0.74], [-0.97, -0.11, 0.98, 0.81], [-1.36, -0.18, 0.18, 0.87], [-0.89, -0.04, -1.03, 0.74], [0.04, -0.25, -1.36, 0.86], [0.89, 0.01, -1.05, 0.86], [0.77, 0.53, 0.42, 0.80], [-0.11, 0.55, 0.87, 0.84], [-0.77, 0.50, -0.19, 0.74], [-0.39, 0.49, -0.66, 0.79], [0.50, 0.49, -0.68, 0.76], [0.16, 0.86, -0.01, 0.68]],
  [[1.40, -0.21, -0.02, 0.86], [1.05, -0.02, 0.96, 0.73], [-0.34, -0.24, 1.40, 0.78], [-1.31, -0.06, 0.53, 0.75], [-1.27, -0.12, -0.49, 0.87], [-0.29, -0.15, -1.44, 0.84], [0.72, -0.07, -1.18, 0.84], [0.64, 0.48, 0.42, 0.75], [-0.15, 0.47, 0.84, 0.83], [-0.74, 0.50, -0.18, 0.78], [-0.47, 0.59, -0.66, 0.73], [0.65, 0.53, -0.42, 0.83], [-0.15, 0.86, -0.20, 0.68]],
];
export const CROWN_Y = 2.3;
/** a tree crown (4.5 m wide, 2.6 m tall). detail 2 = near, 1 = middle, 0 = the far red sea; cy = the height of its middle */
export const crownAt = (v: number, detail: number, cy = CROWN_Y) => leafy(CROWN[v % 3], [26, 56, 96][detail], [13, 28, 48][detail], [40, 90, 150][detail], [0.08, 0.17, 0.2][detail], 0.85, cy, v * 1.7 + 0.3);
/** a bough: a crown whose lit top leans toward the lens (+z) */
export const boughAt = () => leafy(CROWN[1], 110, 56, 190, 0.32, 0.9, 0, 4.4, "#54307c", 0.6).applyMatrix4(new THREE.Matrix4().makeRotationX(1.05));
/** a LOW leafy bush: 1.5 m wide, .7 m tall */
export const bushAt = (v: number, detail = 1) => leafy(v ? [[-0.42, 0, 0.1, 0.36], [0.4, 0.02, 0.05, 0.4], [0.05, 0, 0.36, 0.36], [0, 0, -0.35, 0.36], [0.05, 0.18, 0, 0.36], [-0.25, 0.1, -0.12, 0.33]] : [[-0.5, 0, 0, 0.32], [-0.15, 0.04, 0.3, 0.38], [0.35, 0, 0.22, 0.38], [0.52, 0.02, -0.12, 0.32], [0, 0, -0.32, 0.38], [0.1, 0.16, 0, 0.36], [-0.28, 0.14, 0, 0.34]], detail ? 44 : 22, detail ? 22 : 12, 54, 0.075, 0.3, 0.12, v + 0.9, "#2c2f6c", 0.3);
/** a small rosette of round leaves (.5 m wide, .25 m tall): the teal / moss green undergrowth */
export const fernGeo = () => {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], lo = new THREE.Color("#7f8fc0"), W = new THREE.Color("#ffffff"), c = new THREE.Color();
  for (let k = 0; k < 11; k++) { const inn = k >= 7, a = inn ? (k - 7) * 1.571 + 0.5 : (k / 7) * 6.283, L = inn ? 0.19 : 0.25, el = inn ? 1.0 : 0.42, g = new THREE.SphereGeometry(1, 10, 6), m = new THREE.Matrix4().makeRotationY(-a).multiply(new THREE.Matrix4().makeTranslation(0.03, 0.01, 0)).multiply(new THREE.Matrix4().makeRotationZ(el)).multiply(new THREE.Matrix4().makeTranslation(L * 0.55, 0, 0)).multiply(new THREE.Matrix4().makeScale(L * 0.55, 0.03, 0.125)); const s = g.applyMatrix4(m).toNonIndexed(), p = s.getAttribute("position"), n = s.getAttribute("normal"); for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); c.copy(lo).lerp(W, Math.min(1, Math.max(0, p.getY(i) / 0.2))); col.push(c.r, c.g, c.b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return g;
};
/** a WIDE short trunk with five fat roots that run out over the ground */
export const trunkAt = (detail = 1) => {
  const g = new THREE.LatheGeometry([[1.5, -1.0], [1.14, -0.05], [0.92, 0.12], [0.77, 0.3], [0.68, 0.55], [0.63, 0.9], [0.65, 1.3], [0.75, 1.7], [0.9, 2.1]].map(([r, y]) => new THREE.Vector2(r, y)), detail ? 40 : 14), p = g.getAttribute("position"), C = new Float32Array(p.count * 3), a0 = new THREE.Color("#4a2a58"), a1 = new THREE.Color("#c27650"), a2 = new THREE.Color("#3a2050"), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), k = 1 + 0.55 * Math.pow(0.5 + 0.5 * Math.cos(a * 5), 2.4) * Math.max(0, 1 - Math.max(0, y) / 0.7) + 0.045 * Math.cos(a * 5) + 0.03 * Math.sin(a * 3 + y * 2); p.setXYZ(i, p.getX(i) * k, y, p.getZ(i) * k); c.copy(a0).lerp(a1, Math.min(1, Math.max(0, y / 0.9))); if (y > 1.1) c.lerp(a2, Math.min(1, (y - 1.1) / 0.8)); C.set([c.r, c.g, c.b], i * 3); }
  g.computeVertexNormals(); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); return g;
};
const VARY = (sh: { vertexShader: string; fragmentShader: string }) => { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOP; varying vec3 vWN;").replace("#include <begin_vertex>", `#include <begin_vertex>
vOP = position;
#ifdef USE_INSTANCING
vWN = mat3( modelMatrix ) * mat3( instanceMatrix ) * objectNormal; vOP += instanceMatrix[ 3 ].xyz * 0.37;
#else
vWN = mat3( modelMatrix ) * objectNormal;
#endif`); };
const COMMON = `#include <common>
varying vec3 vOP; varying vec3 vWN;
float h13( vec3 p ){ p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float n13( vec3 p ){ vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( h13( i ), h13( i + vec3( 1, 0, 0 ) ), f.x ), mix( h13( i + vec3( 0, 1, 0 ) ), h13( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( h13( i + vec3( 0, 0, 1 ) ), h13( i + vec3( 1, 0, 1 ) ), f.x ), mix( h13( i + vec3( 0, 1, 1 ) ), h13( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
// one painted round leaf per cell: x = coverage, y = random, z = upper (+) / lower (-) half
vec3 lf( vec3 p, float s, float keep, float aa ){ vec3 q = p / s, i = floor( q ), f = fract( q ) - 0.5; float a = h13( i + 3.7 ), b = h13( i + 19.3 ), t = 6.283 * h13( i + 61.0 ); f -= ( vec3( a, b, h13( i + 47.0 ) ) - 0.5 ) * 0.3; float c = cos( t ), d = sin( t ); f.xz = vec2( f.x * c + f.z * d, - f.x * d + f.z * c ); f.xy = vec2( f.x * 0.82 + f.y * 0.57, - f.x * 0.57 + f.y * 0.82 ); float r = length( f * vec3( 1.0, 2.0, 1.25 ) ); return vec3( step( h13( i + 91.0 ), keep ) * ( 1.0 - smoothstep( 0.35 - aa, 0.37 + aa, r ) ), b, f.y ); }`;
const RIMF = `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.2 ) * smoothstep( -0.1, 0.75, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.6 + vec3( 0.16, 0.1, 0.04 ) ) * uLitCol * rF * 0.62; }
#endif
#include <aomap_fragment>`;
let LF: THREE.MeshLambertMaterial | null = null; const BK: (THREE.MeshLambertMaterial | undefined)[] = [];
/** leaves: painted leaf clusters in three tones (they fade out in the distance: no speckle) + a warm light rim */
export const leafMat = () => {
  if (LF) return LF; const m = (LF = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); VARY(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", COMMON).replace("#include <color_fragment>", `#include <color_fragment>
{ vec3 b = diffuseColor.rgb; float px = length( fwidth( vOP ) ) * 0.5, up = normalize( vWN ).y, f1 = 1.0 - smoothstep( 0.03, 0.09, px ), f2 = 1.0 - smoothstep( 0.016, 0.05, px ), n = n13( vOP * 1.25 );
  vec3 hi = b * vec3( 1.22, 1.34, 1.05 ) + vec3( 0.13, 0.085, 0.0 ), dk = b * vec3( 0.66, 0.5, 0.78 );
  b = mix( b, dk, 0.5 * smoothstep( 0.5, 0.56, n ) * ( 1.0 - 0.6 * smoothstep( 0.2, 0.9, up ) ) ); b = mix( b, hi, 0.42 * smoothstep( 0.52, 0.6, n13( vOP * 1.7 + 9.0 ) ) * smoothstep( 0.0, 0.7, up ) );
  vec3 A = lf( vOP, 0.36, 0.6, px / 0.36 ), B = lf( vOP + 5.3, 0.25, 0.55, px / 0.25 );
  b = mix( b, A.y < 0.5 ? dk : mix( b, hi, 0.75 ), A.x * 0.62 * f1 ); b = mix( b, B.y < 0.42 - 0.3 * up ? dk : hi, B.x * 0.7 * f2 ); diffuseColor.rgb = b; }`).replace("#include <aomap_fragment>", RIMF); };
  m.customProgramCacheKey = () => "loLeafy2"; return m;
};
/** bark: soft vertical furrows + lighter plates, moss creeping up from the roots (object space, the axis = x = z = 0). top > 0 = THE STUMP: moss hangs down from its rim (height `top`) too */
/** how far the moss hangs over the stump's rim at angle a (m; the same curve as in the shader) */
export const mossDrip = (a: number) => 0.13 + 0.055 * Math.sin(a * 9 + 1) + 0.035 * Math.sin(a * 17) + 0.02 * Math.sin(a * 5 + 2);
export const barkMat = (top = 0) => {
  const id = top > 0 ? 1 : 0, old = BK[id]; if (old) return old; const m = (BK[id] = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); VARY(sh); sh.vertexShader = sh.vertexShader.replace("vOP += instanceMatrix[ 3 ].xyz * 0.37;", ""); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", COMMON + "\nfloat mossDrip( float a ){ return 0.13 + 0.055 * sin( a * 9.0 + 1.0 ) + 0.035 * sin( a * 17.0 ) + 0.02 * sin( a * 5.0 + 2.0 ); }").replace("#include <color_fragment>", `#include <color_fragment>
{ vec3 b = diffuseColor.rgb; float px = length( fwidth( vOP ) ), a = atan( vOP.z, vOP.x ), f = 1.0 - smoothstep( 0.02, 0.08, px ), w = a * 11.0 + 1.3 * sin( vOP.y * 3.1 + a * 2.0 ) + 0.7 * sin( vOP.y * 7.0 + a * 5.0 ), s = sin( w );
  float fur = smoothstep( 0.62, 0.86, s ) * smoothstep( 0.25, 0.5, n13( vec3( a * 3.0, vOP.y * 2.6, 3.0 ) ) ), pl = smoothstep( 0.3, 0.0, abs( s + 0.35 ) ) * smoothstep( 0.45, 0.6, n13( vec3( a * 4.0, vOP.y * 4.0, 8.0 ) ) );
  b = mix( b, b * vec3( 0.42, 0.36, 0.62 ), fur * 0.85 * f ); b = mix( b, b * 1.35 + vec3( 0.06, 0.03, 0.0 ), pl * 0.6 * f );
  float mo = smoothstep( 0.0, 0.12, 0.34 + 0.34 * n13( vec3( vOP.xz * 2.4, 1.0 ) ) - 0.12 * sin( a * 5.0 ) - vOP.y ) * smoothstep( -0.1, 0.35, normalize( vWN ).y + 0.25 )${top > 0 ? ` * 0.0 + smoothstep( -0.012, 0.012, vOP.y - ${top.toFixed(3)} + mossDrip( a ) ) + smoothstep( 0.03, 0.0, vOP.y - 0.07 - 0.06 * n13( vec3( vOP.xz * 5.0, 2.0 ) ) )` : ""}; mo = min( mo, 1.0 ); b = mix( b, mix( vec3( 0.012, 0.13, 0.1 ), vec3( 0.13, 0.36, 0.06 ), smoothstep( 0.35, 0.65, n13( vOP * 6.0 ) ) ), mo * 0.9 ); diffuseColor.rgb = b; }`).replace("#include <aomap_fragment>", RIMF); };
  m.customProgramCacheKey = () => "loBark3" + id; return m;
};
let RK: THREE.MeshLambertMaterial | null = null;
/** boulders: soft painted plates + speckles, moss on everything that looks up */
export const rockMat = () => {
  if (RK) return RK; const m = (RK = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); VARY(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", COMMON).replace("#include <color_fragment>", `#include <color_fragment>
{ vec3 b = diffuseColor.rgb; float px = length( fwidth( vOP ) ) * 0.5, n = n13( vOP * vec3( 2.1, 3.4, 2.1 ) ) * 0.65 + n13( vOP * 5.0 ) * 0.35, f = 1.0 - smoothstep( 0.02, 0.06, px );
  b = mix( b, b * vec3( 0.8, 0.76, 0.9 ), smoothstep( 0.5, 0.54, n ) ); b = mix( b, b * 1.3 + 0.03, smoothstep( 0.36, 0.32, n ) ); vec3 A = lf( vOP, 0.2, 0.5, px / 0.2 ); b = mix( b, A.y < 0.5 ? b * 0.7 : b * 1.35, A.x * 0.6 * f );
  float mo = smoothstep( 0.5, 0.6, normalize( vWN ).y + 0.32 * ( n13( vOP * 2.2 + 7.0 ) - 0.5 ) ); b = mix( b, mix( vec3( 0.015, 0.15, 0.11 ), vec3( 0.16, 0.4, 0.06 ), smoothstep( 0.35, 0.65, n13( vOP * 7.0 ) ) ), mo * 0.92 ); diffuseColor.rgb = b; }`).replace("#include <aomap_fragment>", RIMF); };
  m.customProgramCacheKey = () => "loRock1"; return m;
};
