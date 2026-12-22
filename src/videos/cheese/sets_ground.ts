// OWNER: agent a (sets). THE PAINTED MEADOW (one height field, story terrAt; colour painted per PIXEL in the material, crisp at every distance): broad cloud-shadows and sunny islands, brushed grass dabs, far
// flower carpets, slow WIND WAVES; grassMat = the blades (they sway + catch the same waves); landMat = the two-tone vertex-colour material of the outdoor things with a soft light rim.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { CE_PAL as P } from "./story";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
let LM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => {
  if (LM) return LM; const m = (LM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <aomap_fragment>", RIM(0.62)); }; m.customProgramCacheKey = () => "ceLandRim1"; return m;
};
/** the meadow's clock (s, seam-safe) */
export const WIND = { value: 0 };
/** broad light / shade islands (0 shade .. 1 sun), the same function in JS and GLSL so that blades and ground agree */
export const sunPatch = (x: number, z: number) => { const v = Math.sin(x * 0.83 + 0.9 * Math.sin(z * 0.61 + 1.1)) + Math.sin(z * 1.07 - x * 0.42 + 2.3) + 0.6 * Math.sin(x * 1.9 + z * 1.3), u = Math.max(0, Math.min(1, (v + 0.75) / 1.1)); return u * u * (3 - 2 * u); };
const SHARED = `uniform float uW; uniform vec3 uHi, uF0, uF1, uF2, uF3; varying vec3 vWp;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
float sunP( vec2 p ){ return smoothstep( -0.75, 0.35, sin( p.x * 0.83 + 0.9 * sin( p.y * 0.61 + 1.1 ) ) + sin( p.y * 1.07 - p.x * 0.42 + 2.3 ) + 0.6 * sin( p.x * 1.9 + p.y * 1.3 ) ); }
float wave( vec2 p ){ float a = p.x * 1.15 + p.y * 0.55 + 1.1 * gn( p * 0.55 ) - uW * 1.5; return smoothstep( 0.62, 1.0, sin( a ) ) * smoothstep( 0.25, 0.7, gn( p * 0.8 + vec2( - uW * 0.35, 3.0 ) ) ); }
vec2 gdab( vec2 p, vec2 s, float r, float keep, float aa ){ vec2 q = p / s, i = floor( q ), f = fract( q ) - 0.5; float a = gh( i + 3.7 ), b = gh( i + 91.3 ); f -= ( vec2( a, b ) - 0.5 ) * ( 0.9 - 2.0 * r ); float k = step( gh( i + 47.1 ), keep ); return vec2( k * ( 1.0 - smoothstep( r - 0.04 - aa, r + aa, length( f ) ) ), gh( i + 17.9 ) ); }`;
const patch = (m: THREE.MeshLambertMaterial, key: string, vert: string, frag: string) => {
  const base = m.onBeforeCompile, c = (h: string) => ({ value: new THREE.Color(h) }), U = { uW: WIND, uHi: c("#ffe45e"), uF0: c(P.petals[0]), uF1: c(P.petals[1]), uF2: c(P.petals[2]), uF3: c(P.petals[3]) };
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, U); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; uniform float uW;").replace("#include <begin_vertex>", `#include <begin_vertex>\n${vert}\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${SHARED}`).replace("#include <color_fragment>", `#include <color_fragment>\n${frag}`); };
  m.customProgramCacheKey = () => key; return m;
};
export const grassMat = () => patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), "ceGrass2", "{ float wv = sin( position.x * 1.15 + position.z * 0.55 - uW * 1.5 ); transformed.x += uv.y * uv.y * ( 0.018 * wv + 0.007 * sin( uW * 3.1 + position.x * 9.0 + position.z * 7.0 ) ); }",
  "{ vec2 p = vWp.xz; float s = sunP( p ); diffuseColor.rgb *= mix( vec3( 0.55, 0.74, 0.86 ), vec3( 1.2, 1.13, 0.84 ), s ); diffuseColor.rgb = mix( diffuseColor.rgb, uHi, 0.3 * wave( p ) * ( 0.4 + 0.6 * s ) ); }");
export const meadowMat = () => patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "ceMeadow2", "", `{
  vec2 p = vWp.xz; float px = length( fwidth( p ) ) * 0.7, fine = 1.0 - smoothstep( 0.016, 0.05, px ), mid = 1.0 - smoothstep( 0.18, 0.6, px ), e = 0.02 + 0.45 * px;
  vec3 g = diffuseColor.rgb; float n1 = 0.62 * gn( p * 0.9 ) + 0.38 * gn( p * 2.6 + 9.0 );
  g *= mix( vec3( 0.8, 0.86, 0.92 ), vec3( 1.0 ), smoothstep( 0.4 - e, 0.4 + e, n1 ) ); g = mix( g, g * 1.1 + uHi * 0.07, smoothstep( 0.62 - e, 0.62 + e, n1 ) );
  vec2 pw = p + 0.25 * vec2( gn( p * 1.9 + 5.0 ), gn( p * 1.8 + 40.0 ) ), d1 = gdab( pw, vec2( 0.05, 0.19 ), 0.24, 0.6, px / 0.06 ), d2 = gdab( pw + 5.3, vec2( 0.06, 0.23 ), 0.24, 0.5, px / 0.07 ); g = mix( g, g * 1.25 + uHi * 0.06, d1.x * 0.55 * fine ); g = mix( g, g * vec3( 0.66, 0.76, 0.8 ), d2.x * 0.6 * fine );
  float fl = smoothstep( 0.52, 0.58, gn( p * 0.55 + 57.0 ) * 0.75 + gn( p * 1.9 ) * 0.25 ) * smoothstep( 2.6, 3.8, - p.y ); vec2 fd = gdab( pw + 2.1, vec2( 0.16, 0.2 ), 0.2, 0.5, px / 0.18 ); vec3 fC = fd.y < 0.3 ? uF0 : fd.y < 0.55 ? uF1 : fd.y < 0.78 ? uF2 : uF3; g = mix( g, fC, fl * mix( 0.12, fd.x, mid ) );
  float s = sunP( p ); g *= mix( vec3( 0.5, 0.7, 0.84 ), vec3( 1.16, 1.1, 0.84 ), s ); g = mix( g, uHi, 0.26 * wave( p ) * ( 0.35 + 0.65 * s ) ); diffuseColor.rgb = g;
}`);
