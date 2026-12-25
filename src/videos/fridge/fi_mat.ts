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
const patch = (m: THREE.MeshLambertMaterial, key: string, rim: number, grain: boolean, glow = 0, keep = 0) => {
  const base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, SP);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\n{ vec4 q0 = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\nq0 = instanceMatrix * q0;\n#endif\nvWp = ( modelMatrix * q0 ).xyz; }");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp;\n${NOISE}\n${POOL}`).replace("#include <aomap_fragment>", RIM(rim)).replace("#include <color_fragment>", `#include <color_fragment>\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      ${grain ? `float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 5.2 + 11.0, w.y * 7.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 ); diffuseColor.rgb *= 1.0 + mi * ( 0.16 * ( a - 0.5 ) ) + fi * ( 0.1 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.08 * ( c - 0.5 ) );` : ""}
      ${glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};` : ""} }`); }; m.customProgramCacheKey = () => "fiLand" + key + rim + grain + glow + "|" + keep; return m;
};
let LM: THREE.MeshLambertMaterial | null = null, CM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => (LM = LM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "L", 0.7, true));
export const cleanMat = () => (CM = CM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.5, false));
let HM: THREE.MeshLambertMaterial | null = null;
/** matte: no light rim at all (the clipped hedges, the wall under them) */
export const hedgeMat = () => (HM = HM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "H", 0, false));
const TM = new Map<string, THREE.MeshLambertMaterial>();
/** a painted map (repeating) */
export const texMat = (map: THREE.Texture, glow = 0) => { const k = map.uuid + glow; let m = TM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ map })), "T", 0.4, false, glow); TM.set(k, m); } return m; };
const GM = new Map<number, THREE.MeshLambertMaterial>();
/** vertex colours with a light of their own (the dessert, lamps, screens) */
export const glowMat = (k: number) => { let m = GM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "G", 0.5, false, k); GM.set(k, m); } return m; };
/** a clean material of its own (its colour x glow can be driven per frame: the rows of the box wall) */
export const freshMat = (glow = 0) => patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.35, false, glow);
