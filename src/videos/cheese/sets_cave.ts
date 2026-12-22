// OWNER: agent a (sets). THE CRYSTAL CAVE (the brain): the cast's floor, the broad amber dais of the golden letter (+ the goat), behind it a raised MIRROR LAKE (y .66, held by a low rim) out of which the five
// cells' broad terraces rise; low crystal banks, a far wall of dim facets, broad ceiling clusters, a sky of sleeping lights. Every crystal is a cut gem: a soft gradient inside each facet, a thin bright edge,
// and it takes the LIGHT OF THE CELLS (story cellAt.e): bright when they jump, deep violet (never black) when they sleep. Silhouettes: broad + faceted only, never tall + narrow.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";

import { rimMat } from "./sets_mat";
import { NOISE, noink } from "./sets_far";
import { CAVE, CELL_P, CELL_S, DAIS, WORD_C, CE_PAL as P, hash2, cellAt, wordAt, shotAt, clamp01 } from "./story";
const X0 = CAVE[0];
/** the mirror lake's level */
export const LAKE_C = 0.66;
const GEM = { uDim: { value: 1 }, uCP: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -50, 0, 0)) }, uCC: { value: P.cells.map((h) => new THREE.Color(h)).concat(new THREE.Color("#ffb02e")) } };
const gemMat = () => {
  const m = rimMat("ceGem", { vertexColors: true, flatShading: true, specular: "#9a8ad0", shininess: 55, rim: 0.7, trans: 0.3, rimCol: "#9fd8ff", transCol: "#c8a0ff" }), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, GEM);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec2 vBc; varying float vCut;").replace("#include <begin_vertex>", `#include <begin_vertex>\nvBc = uv; vWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vCut = modelMatrix[1][1] < 0.0 ? ${(LAKE_C - 0.002).toFixed(3)} - vWp.y : ( vWp.z < -1.72 ? vWp.y - ${(LAKE_C - 0.002).toFixed(3)} : 1.0 ); if ( vWp.y < ${LAKE_C.toFixed(2)} && modelMatrix[1][1] < 0.0 ) vWp.y = ${(2 * LAKE_C).toFixed(2)} - vWp.y;`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec2 vBc; varying float vCut; uniform float uDim; uniform vec4 uCP[ 6 ]; uniform vec3 uCC[ 6 ];")
      .replace("#include <color_fragment>", `#include <color_fragment>
if ( vCut < 0.0 ) discard;
{ vec3 b = vec3( vBc, 1.0 - vBc.x - vBc.y ); float e = min( b.x, min( b.y, b.z ) ), w = fwidth( e ); diffuseColor.rgb *= mix( 0.7, 1.2, smoothstep( 0.0, 1.0, b.y * 0.75 + b.x * 0.25 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.45 + 0.05, 0.75 * ( 1.0 - smoothstep( 0.012, 0.03 + w * 1.5, e ) ) ); }`)
      .replace("#include <aomap_fragment>", `reflectedLight.directDiffuse *= uDim; reflectedLight.directSpecular *= uDim; if ( vWp.z < -1.72 ) reflectedLight.directDiffuse += vec3( 0.05, 0.62, 0.78 ) * ( 0.12 + 0.3 * uDim ) * exp( - max( 0.0, vWp.y - ${LAKE_C.toFixed(2)} ) * 3.4 ) * ( 0.5 + 0.5 * vBc.y );
for ( int i = 0; i < 6; i ++ ) { vec3 l = uCP[ i ].xyz - vWp; float d2 = dot( l, l ); vec3 lv = normalize( ( viewMatrix * vec4( l, 0.0 ) ).xyz ); float nl = dot( geometryNormal, lv ); vec3 hv = normalize( lv + geometryViewDir ); float k = uCP[ i ].w / ( 0.35 + 1.5 * d2 ); reflectedLight.directDiffuse += uCC[ i ] * k * ( ( 0.3 + 0.7 * clamp( nl, 0.0, 1.0 ) ) * ( 0.55 * diffuseColor.rgb + 0.16 ) + 0.35 * pow( max( 0.0, dot( geometryNormal, hv ) ), 24.0 ) ); }
#include <aomap_fragment>`);
  }; m.customProgramCacheKey = () => "ceGem1"; return m;
};
/** a broad cut crystal block: `rings` of flat facets up to a flat top at `top`; uv = barycentric (the gem shader) */
export const gem = (rx: number, rz: number, top: number, seed: number, c0: string, c1: string, N = 9, table = false) => {
  const ring: [number, number][] = table ? [[1.1, -0.05], [1.13, 0.42], [1.04, 0.84], [0.92, 1]] : [[1.1, -0.12], [1.14, 0.36], [1.0, 0.76], [0.8, 1]], J = ring.length;
  const V = ring.map(([r, y], j) => Array.from({ length: N }, (_, i) => { const a = ((i + 0.5 * (j % 2)) / N) * 6.2832 + 0.16 * (hash2(i, seed + j) - 0.5), q = r * (1 + 0.13 * (hash2(i + 5 + j, seed) - 0.5)); return new THREE.Vector3(Math.cos(a) * rx * q, y * top + (j === 1 || j === 2 ? 0.1 * top * (hash2(i, seed + 7 * j) - 0.5) : 0), Math.sin(a) * rz * q); }));
  const pos: number[] = [], cl: number[] = [], uv: number[] = [], A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), tri = (a: THREE.Vector3, b: THREE.Vector3, d: THREE.Vector3, k: number) => { for (const v of [a, b, d]) pos.push(v.x, v.y, v.z); uv.push(1, 0, 0, 1, 0, 0); c.copy(A).lerp(Z, clamp01(k)); for (let i = 0; i < 3; i++) cl.push(c.r, c.g, c.b); };
  for (let j = 0; j < J - 1; j++) for (let i = 0; i < N; i++) { const n = (i + 1) % N, k = 0.05 + 0.24 * j + 0.42 * hash2(i, j + seed), o = j % 2; if (o) { tri(V[j][i], V[j + 1][n], V[j][n], k); tri(V[j][i], V[j + 1][i], V[j + 1][n], k + 0.14); } else { tri(V[j][i], V[j + 1][i], V[j][n], k); tri(V[j][n], V[j + 1][i], V[j + 1][n], k + 0.14); } }
  // the table: an inner ring of facets round a calm middle
  const M = Array.from({ length: N }, (_, i) => { const a = ((i + 0.25) / N) * 6.2832; return new THREE.Vector3(Math.cos(a) * rx * 0.5, top, Math.sin(a) * rz * 0.5); }), mid = new THREE.Vector3(0, top, 0), U = V[J - 1];
  for (let i = 0; i < N; i++) { const n = (i + 1) % N; tri(U[i], M[i], U[n], 0.68 + 0.3 * hash2(i, seed + 40)); tri(U[n], M[i], M[n], 0.78 + 0.25 * hash2(i, seed + 41)); tri(M[i], mid, M[n], 0.86 + 0.14 * hash2(i, seed + 42)); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
};
const VI: [string, string] = ["#3c1a9a", "#a878ff"], TE: [string, string] = [P.tealDk, "#3fe0d2"], AM: [string, string] = ["#9c3f2a", "#ffc25a"], RO: [string, string] = ["#7a2090", "#ff8fc8"], BL: [string, string] = ["#2a2ea8", "#7fb0ff"];
export class CaveShell {
  root = new THREE.Group(); private wall: THREE.ShaderMaterial; private lake: THREE.ShaderMaterial;
  constructor() {
    const m = gemMat(), b = new Bat(), S = new Bat(), add = (q: Bat, x: number, z: number, rx: number, rz: number, y0: number, top: number, s: number, c: [string, string], N = 9, table = false) => q.add(gem(rx, rz, top - y0, s, c[0], c[1], N, table), m, TRS(X0 + x, y0, z));
    // the stage: one broad floor, the dais, the lake's low rim (in front of the water, behind the dais)
    add(b, 0.15, 0.2, 3.3, 1.45, -0.3, 0, 5, ["#3a1f9a", "#7450d8"], 13, true); add(b, DAIS[0] - X0, DAIS[2], 1.12, 0.55, -0.16, DAIS[1], 21, AM, 13, true);
    for (const [x, z, rx, rz, c, s] of [[-2.35, -1.62, 1.35, 0.1, TE, 61], [2.5, -1.62, 1.35, 0.1, VI, 62]] as [number, number, number, number, [string, string], number][]) add(b, x, z, rx, rz, -0.3, LAKE_C + 0.012, s, c, 9);
    // the five terraces: islands of the lake, broad and low
    const T: [number, number, number, number, [string, string]][] = [[-1.42, 0, 0.84, 0.31, BL], [-1.3, 0, 0.78, 0.4, TE], [0, -0.35, 1.7, 0.78, ["#43189a", "#a466f4"]], [1.3, 0, 0.78, 0.4, BL], [1.42, 0, 0.84, 0.31, TE]];
    CELL_P.forEach((p, i) => add(S, T[i][0], p[2] + T[i][1], T[i][2], T[i][3], LAKE_C - 0.06, p[1], 30 + i, T[i][4], i === 2 ? 15 : 9)); add(S, 0, -4.1, 2.9, 0.9, LAKE_C - 0.06, 1.72, 44, BL, 13);
    // low banks round the lake, warm ones between the cool ones
    for (const [x, z, r, t, c] of [[-3.1, -3.2, 1.0, 1.55, BL], [3.1, -3.3, 1.05, 1.5, AM], [-3.4, -4.9, 1.6, 2.5, AM], [3.5, -5.2, 1.7, 2.7, VI], [-1.7, -6.0, 1.7, 2.9, TE], [1.8, -6.3, 1.8, 3.1, BL], [-5.4, -6.6, 2.4, 3.8, VI], [5.7, -6.8, 2.4, 3.9, TE], [0, -8.4, 2.8, 3.7, VI], [-3.6, -9.0, 2.4, 4.4, RO], [3.9, -9.2, 2.5, 4.6, AM]] as [number, number, number, number, [string, string]][]) add(S, x, z, r, r * 0.62, LAKE_C - 0.06, t, x * 9 + 50, c, 9);
    for (const [x, z, r, t, c] of [[-2.1, 1.2, 0.6, 0.26, TE], [2.4, 1.1, 0.6, 0.26, RO]] as [number, number, number, number, [string, string]][]) add(b, x, z, r, r * 0.7, -0.05, t, x * 9 + 50, c);
    // the ceiling: broad low upside-down clusters in three depths (never above a head)
    for (const [x, y, z, r, t, c] of [[-2.7, 6.0, -4.6, 1.8, 1.3, TE], [3.1, 6.0, -5.2, 1.9, 1.2, VI], [0, 6.3, -6.2, 2.7, 1.25, BL], [-5.4, 6.2, -5.6, 2.2, 1.7, VI], [5.6, 6.2, -5.6, 2.2, 1.7, RO], [-2.9, 7.0, -8.2, 2.6, 1.9, RO], [2.7, 7.0, -8.6, 2.7, 1.8, TE], [0, 7.5, -10, 3.4, 2.0, VI], [-6.4, 7.6, -9.6, 3.0, 2.3, BL], [6.5, 7.6, -9.6, 3.0, 2.3, AM]] as [number, number, number, number, number, [string, string]][]) b.add(gem(r, r * 0.7, t, x * 5 + 90, c[0], c[1], 9), m, TRS(X0 + x, y, z, 0, Math.PI, 0));
    b.build(this.root, false); for (const q of S.build(this.root, false)) { const r = noink(new THREE.Mesh(q.geometry, m)); r.matrixAutoUpdate = false; r.matrix.makeScale(1, -1, 1).setPosition(0, 2 * LAKE_C, 0); this.root.add(r); }
    // the water: a dark glass sheet over the mirrored crystals, slow round ripples, the cells' colours swim in it
    this.lake = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { ...GEM, uT: { value: 0 } }, vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `varying vec3 vW; uniform float uT, uDim; uniform vec4 uCP[ 6 ]; uniform vec3 uCC[ 6 ]; ${NOISE}
        void main(){ vec2 p = vW.xz; float n = n2( p * vec2( 1.6, 4.2 ) + vec2( 0.12 * uT, 0.0 ) ), r = n2( p * vec2( 3.4, 9.0 ) - vec2( 0.16 * uT, 0.1 * uT ) ), far = smoothstep( -2.0, -9.0, vW.z ); vec3 c = mix( vec3( 0.03, 0.2, 0.5 ), vec3( 0.12, 0.09, 0.45 ), far ) * uDim; float a = 0.36, h = smoothstep( 0.62, 0.72, n * 0.55 + r * 0.45 ); c = mix( c, vec3( 0.35, 0.85, 1.0 ) * uDim, 0.7 * h ); a += 0.4 * h;
          vec3 v = normalize( vW - cameraPosition ), m = reflect( v, normalize( vec3( ( n - 0.5 ) * 0.16, 1.0, ( r - 0.5 ) * 0.2 ) ) ); for ( int i = 0; i < 6; i ++ ) { vec3 l = uCP[ i ].xyz - vW; float d = length( l ), s = max( 0.0, dot( m, l / d ) ); c += uCC[ i ] * uCP[ i ].w * ( 1.5 * pow( s, 60.0 ) + 0.4 * pow( s, 9.0 ) ) / ( 0.6 + 0.4 * d ); }
          gl_FragColor = vec4( c, a ); }` });
    const lk = noink(new THREE.Mesh(new THREE.PlaneGeometry(36, 16), this.lake), 0.5); lk.rotation.x = -Math.PI / 2; lk.position.set(X0, LAKE_C, -9.59); this.root.add(lk);
    // the far wall: big dim facets, teal over the water, violet above, warm veins of amber glow, sleeping lights
    const pos: number[] = [], cl: number[] = [], uv: number[] = [], N = 17, R = 9, W = (i: number, j: number) => { const a = -1.5 + (3 * i) / N, r = 14.5 + 2.4 * (hash2(i, j) - 0.5) - 0.62 * j; return new THREE.Vector3(X0 + Math.sin(a) * r, -1 + j * 1.6 + 0.8 * (hash2(j, i) - 0.5), -Math.cos(a) * r * 0.95 - 0.6); }, c = new THREE.Color(), A = new THREE.Color("#1a93b4"), V = new THREE.Color("#5a30c4"), T2 = new THREE.Color("#2a146e"), Q = new THREE.Color("#c25a8a");
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const p = W(i, j), q = W(i + 1, j), r = W(i, j + 1), s = W(i + 1, j + 1); for (const [k, t] of [[0, [p, q, r]], [1, [q, s, r]]] as [number, THREE.Vector3[]][]) { const h = j / R; c.copy(A).lerp(V, Math.min(1, h * 2.1)).lerp(T2, Math.max(0, h * 1.5 - 0.55)).multiplyScalar(0.7 + 0.9 * hash2(i * 2 + k, j)).lerp(Q, hash2(i, j + k * 7 + 3) > 0.86 ? 0.4 : 0); uv.push(1, 0, 0, 1, 0, 0); for (const v of t) { pos.push(v.x, v.y, v.z); cl.push(c.r, c.g, c.b); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    this.wall = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, vertexColors: true, uniforms: { ...GEM, uT: { value: 0 } }, vertexShader: "varying vec3 vW, vC; varying vec2 vB; void main(){ vB = uv; vC = color; vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `varying vec3 vW, vC; varying vec2 vB; uniform float uDim, uT; uniform vec4 uCP[ 6 ]; uniform vec3 uCC[ 6 ]; void main(){ vec3 b = vec3( vB, 1.0 - vB.x - vB.y ); float e = min( b.x, min( b.y, b.z ) ); vec3 c = vC * mix( 0.6, 1.4, b.y * 0.7 + b.x * 0.3 ); c = mix( c, c * 1.5 + 0.02, 0.6 * ( 1.0 - smoothstep( 0.01, 0.03, e ) ) ); c *= uDim; for ( int i = 0; i < 6; i ++ ) { vec2 d = vW.xy - uCP[ i ].xy * vec2( 1.0, 1.0 ); c += uCC[ i ] * uCP[ i ].w * 0.16 * exp( - dot( d, d ) * 0.09 ) * ( 0.5 + b.y ); } gl_FragColor = vec4( c, 1.0 ); }` });
    this.root.add(noink(new THREE.Mesh(g, this.wall)));
  }
  /** the cave breathes with its cells: bright when they answer, a deep violet hush when they sleep */
  update(f: number) {
    if (shotAt(f).place !== "cave") return; let e = 0; const U = GEM.uCP.value; for (let i = 0; i < 5; i++) { const c = cellAt(i, f), p = CELL_P[i]; e += c.e / 5; U[i].set(p[0], p[1] + CELL_S * 0.6 + c.hop, p[2] + 0.42, 0.62 * Math.pow(c.e, 1.3)); }
    let n = 0, x = 0, y = 0; for (let i = 0; i < 6; i++) { const w = wordAt(i, f); if (w.on) { n++; x += w.p[0]; y += w.p[1]; } } if (n) U[5].set(x / n, y / n + 0.35, WORD_C[2] + 0.3, n === 1 ? 0.5 : 0.42); else U[5].set(0, -50, 0, 0);
    GEM.uDim.value = 0.36 + 0.76 * Math.min(1, e * 1.15); const t = f / 30; this.wall.uniforms.uT.value = t; this.lake.uniforms.uT.value = t;
  }
}
