// OWNER: agent a (sets). THE PAINTED MEADOW (one height field, story terrAt; colour painted per PIXEL in the material, crisp at every distance): two-tone grass islands, short grass dabs, flower carpets,
// soft light patches; + landMat, the two-tone vertex-colour material of the outdoor things with a soft light rim.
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
export const meadowMat = () => {
  const m = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), base = m.onBeforeCompile, c = (h: string) => ({ value: new THREE.Color(h) }), U = { uHi: c("#d2ee62"), uF0: c(P.petals[0]), uF1: c(P.petals[1]), uF2: c(P.petals[2]), uF3: c(P.petals[3]) };
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWp; uniform vec3 uHi, uF0, uF1, uF2, uF3;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
vec2 gdab( vec2 p, vec2 s, float r, float keep, float aa ){ vec2 q = p / s, i = floor( q ), f = fract( q ) - 0.5; float a = gh( i + 3.7 ), b = gh( i + 91.3 ); f -= ( vec2( a, b ) - 0.5 ) * ( 0.9 - 2.0 * r ); float k = step( gh( i + 47.1 ), keep ); return vec2( k * ( 1.0 - smoothstep( r - 0.04 - aa, r + aa, length( f ) ) ), gh( i + 17.9 ) ); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
{
  vec2 p = vWp.xz; float px = length( fwidth( p ) ) * 0.7, fine = 1.0 - smoothstep( 0.016, 0.05, px ), mid = 1.0 - smoothstep( 0.18, 0.6, px ), e = 0.012 + 0.45 * px;
  vec3 g = diffuseColor.rgb; float n1 = 0.62 * gn( p * 0.62 ) + 0.38 * gn( p * 1.7 + 9.0 );
  g *= mix( 0.72, 1.0, smoothstep( 0.42 - e, 0.42 + e, n1 ) ); g = mix( g, g * 1.14 + uHi * 0.12, smoothstep( 0.6 - e, 0.6 + e, n1 ) );
  vec2 pw = p + 0.9 * vec2( gn( p * 0.9 + 5.0 ), gn( p * 0.8 + 40.0 ) ), d1 = gdab( pw, vec2( 0.17, 0.34 ), 0.19, 0.5, px / 0.2 ), d2 = gdab( pw + 5.3, vec2( 0.23, 0.42 ), 0.17, 0.4, px / 0.25 ); g = mix( g, g * 1.2 + uHi * 0.12, d1.x * 0.7 * fine ); g = mix( g, g * 0.7, d2.x * 0.7 * fine );
  float fl = smoothstep( 0.5, 0.55, gn( p * 0.55 + 57.0 ) * 0.75 + gn( p * 1.9 ) * 0.25 ) * smoothstep( 0.6, 1.4, length( p ) ); vec2 fd = gdab( pw + 2.1, vec2( 0.3 ), 0.2, 0.62, px / 0.3 ); vec3 fC = fd.y < 0.3 ? uF0 : fd.y < 0.55 ? uF1 : fd.y < 0.78 ? uF2 : uF3; g = mix( g, fC, fl * mix( 0.2, fd.x, mid ) );
  float lp = gn( p * 0.3 + 71.0 ) * 0.7 + gn( p * 0.8 + 13.0 ) * 0.3; g *= mix( 0.8, 1.15, smoothstep( 0.32, 0.68, lp ) ); diffuseColor.rgb = g;
}`);
  };
  m.customProgramCacheKey = () => "ceMeadow1"; return m;
};
