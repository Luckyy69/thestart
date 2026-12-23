// OWNER: lead (sets). The materials of everything built. landMat = two-tone vertex colours + a soft light rim + a hair of stone grain. cleanMat = the same without grain. texMat = the same with a painted map (no candy side).
// THE COLOURS TURN OVER (story flipAt): every vertex carries two colours (storm, candy); inside the radius of one shared sphere (uFl) the castle is candy, its edge a soft bright band.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
export const NOISE = `float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** uFl = the centre + radius of the wave; uIn = extra light inside it (while the look round it is still dark) */
export const FL = { uFl: { value: new THREE.Vector4(0, 0, 0, 0) }, uIn: { value: 0 } };
const FLIP = `uniform vec4 uFl; uniform float uIn; varying vec3 vWp; varying vec3 vC2;
float flD(){ return uFl.w - length( ( vWp - uFl.xyz ) * vec3( 1.0, 0.9, 0.8 ) ); }`;
const patch = (m: THREE.MeshLambertMaterial, key: string, rim: number, grain: boolean, flip: boolean, glow = 0) => {
  const base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, FL);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp; varying vec3 vC2;${flip ? " attribute vec3 aCol2;" : ""}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n{ vec4 q0 = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\nq0 = instanceMatrix * q0;\n#endif\nvWp = ( modelMatrix * q0 ).xyz; vC2 = ${flip ? "aCol2" : "vec3( 1.0 )"}; }`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${NOISE}\n${FLIP}`).replace("#include <aomap_fragment>", (flip ? `{ float d = flD(), k = smoothstep( -0.25, 0.25, d ); if ( uFl.w > 0.01 ) { reflectedLight.directDiffuse *= 1.0 + uIn * k; float e = 1.0 - smoothstep( 0.0, 0.34, abs( d ) ); totalEmissiveRadiance += ( vC2 * 0.5 + vec3( 0.5, 0.42, 0.3 ) ) * e * e * 0.55 * step( uFl.w, 20.0 ); } }\n` : "") + RIM(rim)).replace("#include <color_fragment>", (flip ? "diffuseColor.rgb *= mix( vColor.rgb, vC2, uFl.w > 0.01 ? smoothstep( -0.25, 0.25, flD() ) : 0.0 );" : "#include <color_fragment>") + `\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      ${grain ? `float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 5.2 + 11.0, w.y * 7.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 ); diffuseColor.rgb *= 1.0 + mi * ( 0.2 * ( a - 0.5 ) ) + fi * ( 0.12 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.08 * ( c - 0.5 ) );` : ""}
      ${glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};` : ""} }`); }; m.customProgramCacheKey = () => "pvLand" + key + rim + grain + glow + flip; return m;
};
let LM: THREE.MeshLambertMaterial | null = null, CM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => (LM = LM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "L", 0.7, true, true));
export const cleanMat = () => (CM = CM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.5, false, true));
const TM = new Map<string, THREE.MeshLambertMaterial>();
/** a painted map (repeating) */
export const texMat = (map: THREE.Texture, glow = 0) => { const k = map.uuid + glow; let m = TM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ map })), "T", 0.4, false, false, glow); TM.set(k, m); } return m; };
let IM: THREE.MeshLambertMaterial | null = null;
/** instanced toy blocks (instance colour), a little light of their own */
export const blockMat = () => (IM = IM ?? patch(twoTone(new THREE.MeshLambertMaterial({ color: "#ffffff" })), "I", 0.5, false, false, 0.34));
