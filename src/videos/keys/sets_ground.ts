// OWNER: lead (sets). landMat = the two-tone vertex-colour material of everything built (soft light rim, a hair of grain and specks); GN = the shaders' value noise.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
export const GN = `varying vec3 vWp;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
let LM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => {
  if (LM) return LM; const m = (LM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${GN}`).replace("#include <aomap_fragment>", RIM(0.7)).replace("#include <color_fragment>", `#include <color_fragment>\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 2.2 + 11.0, w.y * 15.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 );
      diffuseColor.rgb *= 1.0 + mi * ( 0.2 * ( a - 0.5 ) ) + fi * ( 0.16 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.1 * ( c - 0.5 ) ); vec2 k = floor( vec2( q.x * 21.0, ( w.y + w.z * 0.6 ) * 21.0 ) ); float sp = gh( k ); vec2 f = fract( vec2( q.x * 21.0, ( w.y + w.z * 0.6 ) * 21.0 ) ) - 0.5; diffuseColor.rgb *= 1.0 + fi * ( 1.0 - smoothstep( 0.14, 0.34, length( f ) ) ) * ( step( 0.94, sp ) * 0.28 - step( sp, 0.07 ) * 0.25 ); }`); }; m.customProgramCacheKey = () => "keLandRim"; return m;
};

/** clean painted surfaces indoors (no grain): two-tone + the soft light rim */
let CM: THREE.MeshLambertMaterial | null = null;
export const cleanMat = () => { if (CM) return CM; const m = (CM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <aomap_fragment>", RIM(0.5)); }; m.customProgramCacheKey = () => "keClean"; return m; };
