// OWNER: lead (sets). THE SAND (one height field, story terrAt; painted per PIXEL in the material, crisp at every distance): wind ripples, broad warm / cool islands, fine grains, a soft swept path to the town;
// landMat = the two-tone vertex-colour material of everything built outdoors, with a soft light rim; waterMat = the oasis pond.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { TOWN_Y } from "./story";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
const N = `varying vec3 vWp;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
let LM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => {
  if (LM) return LM; const m = (LM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${N}`).replace("#include <aomap_fragment>", RIM(0.7)).replace("#include <color_fragment>", `#include <color_fragment>\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 2.2 + 11.0, w.y * 15.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 );
      diffuseColor.rgb *= 1.0 + mi * ( 0.2 * ( a - 0.5 ) ) + fi * ( 0.16 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.1 * ( c - 0.5 ) ); vec2 k = floor( vec2( q.x * 21.0, ( w.y + w.z * 0.6 ) * 21.0 ) ); float sp = gh( k ); vec2 f = fract( vec2( q.x * 21.0, ( w.y + w.z * 0.6 ) * 21.0 ) ) - 0.5; diffuseColor.rgb *= 1.0 + fi * ( 1.0 - smoothstep( 0.14, 0.34, length( f ) ) ) * ( step( 0.94, sp ) * 0.28 - step( sp, 0.07 ) * 0.25 ); }`); }; m.customProgramCacheKey = () => "moLandRim2"; return m;
};

export const sandMat = () => {
  const m = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${N}`).replace("#include <color_fragment>", `#include <color_fragment>\n{
  vec2 p = vWp.xz; vec3 g = diffuseColor.rgb; float px = length( fwidth( p ) ) * 0.7;
  float pathX = 1.0 - smoothstep( 0.9, 1.35, abs( p.x - 0.9 * sin( p.y * 0.12 ) ) + 0.25 * gn( p * 1.7 ) ); pathX *= smoothstep( -3.0, -7.0, p.y ) * ( 1.0 - smoothstep( -60.0, -66.0, -p.y * -1.0 ) );
  float n1 = gn( p * 0.33 + 3.0 ), n2 = gn( p * 0.9 + 17.0 );
  g = mix( g * vec3( 0.84, 0.74, 0.86 ), g * vec3( 1.1, 1.06, 0.94 ), smoothstep( 0.3, 0.7, n1 * 0.7 + n2 * 0.3 ) );
  // ripples: soft curved bands, a lit crest + a cool trough; they fade out where they would alias
  float warp = 1.6 * gn( p * 0.55 ) + 0.5 * gn( p * 1.7 + 9.0 ); float q1 = ( p.y * 1.0 + p.x * 0.34 + warp ) * 13.0, q2 = ( p.y * 0.8 - p.x * 0.22 + warp * 1.4 ) * 3.2;
  float f1 = 1.0 - smoothstep( 0.05, 0.16, px ), f2 = 1.0 - smoothstep( 0.25, 0.8, px ), a1 = smoothstep( 0.35, 0.72, gn( p * 0.42 + 40.0 ) ) * ( 1.0 - pathX );
  float r1 = smoothstep( 0.15, 0.95, sin( q1 ) ), r2 = smoothstep( -0.2, 1.0, sin( q2 ) );
  g *= 1.0 + f1 * a1 * ( 0.16 * r1 - 0.1 * ( 1.0 - r1 ) ); g = mix( g, g * vec3( 0.86, 0.76, 0.88 ), f2 * 0.42 * ( 1.0 - r2 ) * ( 1.0 - 0.6 * pathX ) ); g = mix( g, g * vec3( 1.1, 1.08, 1.0 ), f2 * 0.6 * r2 * smoothstep( 0.4, 0.8, n2 ) );
  g = mix( g, g * vec3( 1.13, 1.1, 1.04 ) + 0.015, pathX * 0.75 );
  float fine = 1.0 - smoothstep( 0.012, 0.035, px ); vec2 c = floor( p * 26.0 ); float s = gh( c ); vec2 q = fract( p * 26.0 ) - 0.5; float dt = 1.0 - smoothstep( 0.12, 0.3, length( q ) ); g *= 1.0 + fine * dt * ( step( 0.93, s ) * 0.35 - step( s, 0.05 ) * 0.28 );
  diffuseColor.rgb = g; }`); };
  m.customProgramCacheKey = () => "moSand3"; return m;
};
/** the pond: deep teal, the sky's colours in it, a broken path of moonlight (uK 0..1), a pale soft shore line */
export const POND_U = { uT: { value: 0 }, uN: { value: 0 } };
export const waterMat = () => new THREE.ShaderMaterial({ uniforms: POND_U, transparent: true, fog: false, vertexShader: "varying vec2 vQ; varying vec3 vW; void main(){ vQ = position.xy; vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  fragmentShader: `uniform float uT, uN; varying vec2 vQ; varying vec3 vW; ${N.replace("varying vec3 vWp;", "")}
  void main(){ float d = length( vQ ); vec2 p = vW.xz; float n = gn( vec2( p.x * 1.2, p.y * 3.6 + uT * 0.6 ) ), k = clamp( ( vW.z + 24.0 ) / 10.0, 0.0, 1.0 );
    vec3 du = mix( vec3( 0.95, 0.42, 0.36 ), vec3( 0.13, 0.4, 0.55 ), k ), ni = mix( vec3( 0.42, 0.26, 0.7 ), vec3( 0.05, 0.16, 0.42 ), k ), c = mix( du, ni, uN ); c += ( n - 0.5 ) * 0.1;
    float gl = smoothstep( 0.62, 0.78, gn( vec2( p.x * 1.6 + 3.0, p.y * 6.0 - uT * 0.9 ) ) ) * exp( - pow( ( p.x - 8.2 ) / 1.6, 2.0 ) ); c += vec3( 1.0, 0.8, 0.45 ) * gl * ( 0.55 + 0.5 * uN );
    c = mix( c, vec3( 0.95, 0.85, 0.75 ) * mix( 1.0, 0.6, uN ), smoothstep( 0.9, 0.965, d + 0.03 * n ) * 0.7 ); gl_FragColor = vec4( c, 1.0 - smoothstep( 0.985, 1.0, d ) ); }` });
void TOWN_Y;
