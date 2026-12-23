// OWNER: lead (sets). The materials of everything built. landMat = two-tone vertex colours + a soft light rim + a hair of grain, and THE FREEZE: one wave (uniform uFz = centre x, centre z, radius, amount left; story freezeAt)
// turns every surface it has passed into ice: glacier blue, white frost veins, snow on everything that faces up, a bright rim at the front. cleanMat = the same without grain (indoors). texMat = the same with a painted map.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
export const NOISE = `float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** distance to the nearest cell edge: straight-sided plates, cracked ice */
const CRACK = `float crackle( vec2 p ){ vec2 n = floor( p ), f = fract( p ), mg = vec2( 0.0 ), mr = vec2( 0.0 ); float md = 8.0; for ( int j = -1; j <= 1; j++ ) for ( int i = -1; i <= 1; i++ ){ vec2 g = vec2( float( i ), float( j ) ), o = vec2( gh( n + g + 3.7 ), gh( n + g + 41.3 ) ), r = g + o - f; float d = dot( r, r ); if ( d < md ){ md = d; mr = r; mg = g; } } md = 8.0; for ( int j = -2; j <= 2; j++ ) for ( int i = -2; i <= 2; i++ ){ vec2 g = mg + vec2( float( i ), float( j ) ), o = vec2( gh( n + g + 3.7 ), gh( n + g + 41.3 ) ), r = g + o - f; if ( dot( mr - r, mr - r ) > 0.00001 ) md = min( md, dot( 0.5 * ( mr + r ), normalize( r - mr ) ) ); } return md; }`;
/** THE WAVE, shared by every material (and the sea) */
export const FZ = { uFz: { value: new THREE.Vector4(0, 0, -1, 0) } };
/** vec2( how frozen 0..1, the bright front 0..1 ) at world point w */
export const FROZEN = `uniform vec4 uFz;
vec2 frozenAt( vec3 w ){ if ( uFz.z < 0.0 || uFz.w <= 0.0 ) return vec2( 0.0 ); float d = length( vec3( w.x - uFz.x, 0.75 * ( w.y - 1.0 ), w.z - uFz.y ) ), n = gn( vec2( w.x * 1.6 + w.z * 0.9, w.z * 1.3 + w.y * 1.8 ) ) * 0.7 + gn( vec2( w.x * 5.0 + w.y * 3.0, w.z * 4.0 - w.y * 4.0 ) ) * 0.3; d *= 1.0 + 0.34 * ( n - 0.5 );
  float k = 1.0 - smoothstep( uFz.z * 0.86, uFz.z, d ), e = smoothstep( uFz.z * 0.72, uFz.z * 0.94, d ) * ( 1.0 - smoothstep( uFz.z * 0.96, uFz.z * 1.05, d ) ); if ( uFz.w < 0.999 ) k *= smoothstep( 1.0 - uFz.w * 1.25, 1.12 - uFz.w * 1.25, n ); return vec2( k, e ); }`;
const patch = (m: THREE.MeshLambertMaterial, key: string, rim: number, grain: boolean, glow = 0) => {
  const base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, FZ);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec3 vNw;").replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nvNw = mat3( modelMatrix ) * objectNormal;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp; varying vec3 vNw;\n${NOISE}\n${CRACK}\n${FROZEN}`).replace("#include <aomap_fragment>", RIM(rim)).replace("#include <color_fragment>", `#include <color_fragment>\n{ vec3 w = vWp; float px = length( fwidth( w ) ) * 0.6, fi = 1.0 - smoothstep( 0.02, 0.07, px ), mi = 1.0 - smoothstep( 0.1, 0.35, px ); vec2 q = vec2( w.x + 0.7 * w.z, w.y );
      ${grain ? `float a = gn( q * vec2( 1.7, 2.6 ) + 5.0 ), b = gn( vec2( q.x * 5.2 + 11.0, w.y * 7.0 + 2.0 * gn( q * 1.3 ) ) ), c = gn( vec2( w.x, w.z ) * 7.0 + w.y * 5.0 ); diffuseColor.rgb *= 1.0 + mi * ( 0.16 * ( a - 0.5 ) ) + fi * ( 0.1 * ( smoothstep( 0.35, 0.65, b ) - 0.5 ) + 0.08 * ( c - 0.5 ) );` : ""}
      vec2 z = frozenAt( w ); if ( z.x > 0.001 || z.y > 0.001 ) { float l = clamp( dot( diffuseColor.rgb, vec3( 0.3, 0.55, 0.15 ) ), 0.0, 1.0 ); vec3 ice = mix( vec3( 0.02, 0.16, 0.55 ), vec3( 0.3, 0.7, 1.0 ), pow( l, 0.8 ) ); vec3 nw = normalize( vNw );
        vec2 cp = vec2( q.x, w.y + 0.6 * w.z ); float v1 = 1.0 - smoothstep( 0.015, 0.05, crackle( cp * 3.1 ) ), v2 = 1.0 - smoothstep( 0.02, 0.09, crackle( cp * 9.0 + 4.0 ) ), pt = smoothstep( 0.42, 0.75, gn( cp * 1.7 + 9.0 ) ), hoar = smoothstep( 0.45, 0.8, gn( cp * 6.0 ) * 0.6 + gn( cp * 19.0 ) * 0.4 ); ice = mix( ice, vec3( 0.86, 0.97, 1.0 ), max( mi * 0.55 * hoar * pt, max( mi * 0.5 * v1 * pt, fi * 0.3 * v2 * ( 1.0 - pt ) ) ) );
        ice = mix( ice, vec3( 0.93, 0.98, 1.0 ), smoothstep( 0.45, 0.75, nw.y + 0.25 * ( gn( w.xz * 3.0 ) - 0.5 ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, ice, z.x ); totalEmissiveRadiance += vec3( 0.5, 0.88, 1.0 ) * 1.1 * z.y + ice * 0.1 * z.x; }
      ${glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};` : ""} }`); }; m.customProgramCacheKey = () => "myLand" + key + rim + grain + glow; return m;
};
let LM: THREE.MeshLambertMaterial | null = null, CM: THREE.MeshLambertMaterial | null = null;
export const landMat = () => (LM = LM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "L", 0.7, true));
export const cleanMat = () => (CM = CM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.5, false));
const TM = new Map<string, THREE.MeshLambertMaterial>();
/** a painted map (repeating) that can freeze too */
export const texMat = (map: THREE.Texture, glow = 0) => { const k = map.uuid + glow; let m = TM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ map })), "T", 0.4, false, glow); TM.set(k, m); } return m; };
