// OWNER: lead (sets). The materials of everything built. landMat = two-tone vertex colours + a soft light rim + a hair of grain. cleanMat = the same without grain (indoors, icing). texMat = the same with a painted map.
// THE POOLS OF LIGHT (story spotsAt): one shared uniform; outside every pool the world falls back into a cool dusk (uDim), inside it stands in warm light. No shafts, no cones: only where the light lands.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
export const NOISE = `float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
export const NP = 9;
export const SP = { uSp: { value: Array.from({ length: NP }, () => new THREE.Vector4(0, 0, 1, 0)) }, uDim: { value: new THREE.Vector3(1, 1, 1) } };
export const POOL = `uniform vec4 uSp[${NP}]; uniform vec3 uDim;
float poolAt( vec3 w ){ float m = 0.0; for ( int i = 0; i < ${NP}; i++ ) { if ( uSp[ i ].w > 0.0 ) { float d = length( vec2( w.x - uSp[ i ].x, 0.92 * ( w.z - uSp[ i ].y ) ) ) / uSp[ i ].z; m = max( m, uSp[ i ].w * ( 1.0 - smoothstep( 0.8, 1.14, d ) ) ); } } return m; }`;
/** THE GIANT SHADOW OF THE SHEET (story glowAt + paperAt): every point of the set asks whether the sheet stands between it and the light. l + k, the foot of the sheet, its two axes (u across, v up), w / h / folded corner */
export const PAP = { uPl: { value: new THREE.Vector4(0, 5, 5, 0) }, uPb: { value: new THREE.Vector3() }, uPu: { value: new THREE.Vector3(1, 0, 0) }, uPv: { value: new THREE.Vector3(0, 1, 0) }, uPs: { value: new THREE.Vector3(0.2, 0.28, 0.055) } };
const PAPER = `uniform vec4 uPl; uniform vec3 uPb; uniform vec3 uPu; uniform vec3 uPv; uniform vec3 uPs;
float papVis( vec3 w ){ if ( uPl.w < 0.01 ) return 1.0; vec3 n = cross( uPu, uPv ), D = w - uPl.xyz; float q = dot( n, D ), a = dot( n, uPb - uPl.xyz ); if ( abs( q ) < 1e-5 ) return 1.0; float t = a / q; if ( t <= 0.0 || t >= 0.999 ) return 1.0;
  vec3 Q = uPl.xyz + D * t - uPb; float u = dot( Q, uPu ), v = dot( Q, uPv ), hw = 0.5 * uPs.x; float d = min( min( hw - abs( u ), uPs.y - v ), min( v + 0.03, ( hw + uPs.y - uPs.z - u - v ) * 0.7071 ) ); return 1.0 - uPl.w * smoothstep( 0.0, 0.0035, d ); }`;
const patch = (m: THREE.MeshLambertMaterial, key: string, rim: number, grain: boolean, glow = 0, keep = 0) => {
  const base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, SP, PAP);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\n{ vec4 q0 = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\nq0 = instanceMatrix * q0;\n#endif\nvWp = ( modelMatrix * q0 ).xyz; }");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp;\n${NOISE}\n${POOL}\n${PAPER}`).replace("float sunTerm = sunVis *", "float sunTerm = papVis( vWp ) * sunVis *").replace("#include <aomap_fragment>", RIM(rim)).replace("#include <color_fragment>", `#include <color_fragment>\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      ${grain ? `float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 5.2 + 11.0, w.y * 7.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 ); diffuseColor.rgb *= 1.0 + mi * ( 0.16 * ( a - 0.5 ) ) + fi * ( 0.1 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.08 * ( c - 0.5 ) );` : ""}
      ${glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};` : ""} }`); }; m.customProgramCacheKey = () => "pcLand" + key + rim + grain + glow + "|" + keep; return m;
};
let LM: THREE.MeshLambertMaterial | null = null, CM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => (LM = LM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "L", 0.7, true));
export const cleanMat = () => (CM = CM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.5, false));
const TM = new Map<string, THREE.MeshLambertMaterial>();
/** a painted map (repeating) */
export const texMat = (map: THREE.Texture, glow = 0) => { const k = map.uuid + glow; let m = TM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ map })), "T", 0.4, false, glow); TM.set(k, m); } return m; };
const GM = new Map<number, THREE.MeshLambertMaterial>();
/** vertex colours with a light of their own (the dessert, lamps, screens) */
export const glowMat = (k: number) => { let m = GM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "G", 0.5, false, k); GM.set(k, m); } return m; };
let SM: THREE.MeshLambertMaterial | null = null;
/** a sheet of paper: both sides, its own soft glow (the light comes through) */
export const sheetMat = (map: THREE.Texture) => { if (SM) return SM; SM = patch(twoTone(new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide })), "S", 0.0, false, 0.42); const g = SM.onBeforeCompile; SM.onBeforeCompile = (sh, r) => { g.call(SM!, sh, r); sh.fragmentShader = sh.fragmentShader.replace("papVis( vWp ) * sunVis", "sunVis"); }; const k = SM.customProgramCacheKey; SM.customProgramCacheKey = () => k.call(SM!) + "|sheet"; return SM; };   // (it never stands in its own giant shadow)
