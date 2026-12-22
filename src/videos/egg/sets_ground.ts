// OWNER: agent a (sets). THE PAINTED GROUND: one height field (sets_layout groundAt) whose colour is painted per PIXEL in the material (crisp at every distance, nothing smears under the
// flight): two-tone grass islands, short grass dabs, flower carpets in the meadow, the worn sandy yard + path with a darker lip, soft light patches, contact shadows of everything that stands.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { HILL, EG_PAL as P } from "./story";
import { PATH } from "./sets_layout";
const RIM = (k: number) => `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${k.toFixed(2)}; }
#endif
#include <aomap_fragment>`;
let LM: THREE.MeshLambertMaterial | null = null;
/** the outdoor things' material: two-tone vertex colours + a soft light rim along the upper edges */
export const landMat = () => {
  if (LM) return LM; const m = (LM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <aomap_fragment>", RIM(0.62)); }; m.customProgramCacheKey = () => "egLandRim1"; return m;
};
export type Blob = [number, number, number, number];   // x, z, rx, rz (metres, relative to the place)
export const SHX = 13, SHZ0 = -16, SHZ1 = 4;
/** the contact shadows of one place, painted once: soft dark ovals */
const shadowTex = (key: string, L: Blob[]) => { const t = ctex(key, 1024, 1024, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = "lighten"; for (const [x, z, rx, rz] of L) { g.save(); g.translate(((x + SHX) / (2 * SHX)) * 1024, ((z - SHZ0) / (SHZ1 - SHZ0)) * 1024); g.scale((rx / (2 * SHX)) * 1024, (rz / (SHZ1 - SHZ0)) * 1024); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, "#fff"); q.addColorStop(0.5, "#ccc"); q.addColorStop(1, "#000"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); } }); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return t; };
/** live uniform: the farm path (sets.ts bends it clear of the heads per shot) */
export const PATH_F = { value: new THREE.Vector4(...PATH.farm) };
export const groundMat = (farm: Blob[], hill: Blob[]) => {
  const m = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), base = m.onBeforeCompile, c = (h: string) => ({ value: new THREE.Color(h) });
  const U = { uHill: { value: new THREE.Vector2(HILL[0], HILL[2]) }, uShF: { value: shadowTex("egShF", farm) }, uShH: { value: shadowTex("egShH", hill) }, uSand: c("#f6bd72"), uSandDk: c("#d88c4c"), uSandHi: c("#ffdca4"), uHi: c("#cdea62"), uPF: PATH_F, uPH: { value: new THREE.Vector4(...PATH.hill) }, uF0: c("#fff8f0"), uF1: c("#ff7ab0"), uF2: c("#ffd23a"), uF3: c("#a98cff") };
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWp; uniform vec2 uHill; uniform sampler2D uShF; uniform sampler2D uShH; uniform vec3 uSand, uSandDk, uSandHi, uHi, uF0, uF1, uF2, uF3; uniform vec4 uPF, uPH;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
// one soft-edged oval per cell (r = its size in cell units); .x = coverage, .y = a random value
vec2 gdab( vec2 p, vec2 s, float r, float keep, float aa ){ vec2 q = p / s, i = floor( q ), f = fract( q ) - 0.5; float a = gh( i + 3.7 ), b = gh( i + 91.3 ); f -= ( vec2( a, b ) - 0.5 ) * ( 0.9 - 2.0 * r ); float k = step( gh( i + 47.1 ), keep ); return vec2( k * ( 1.0 - smoothstep( r - 0.04 - aa, r + aa, length( f ) ) ), gh( i + 17.9 ) ); }
float gpath( vec2 p, vec4 q, float w ){ float u = p.y; float cx = q.x + q.y * sin( ( u + 1.4 ) * q.z ); return max( abs( p.x - cx ) - w - q.w, max( - u - 6.75, u + 1.0 ) ); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
{
  vec2 p = vWp.xz, hp = p - uHill; float px = length( fwidth( p ) ) * 0.7, fine = 1.0 - smoothstep( 0.016, 0.05, px ), mid = 1.0 - smoothstep( 0.18, 0.6, px ), hillK = 1.0 - smoothstep( 13.0, 17.0, length( hp ) );
  vec3 g = diffuseColor.rgb; float n1 = 0.62 * gn( p * 0.62 ) + 0.38 * gn( p * 1.7 + 9.0 ), n2 = 0.6 * gn( p * 0.41 + 31.0 ) + 0.4 * gn( p * 2.3 + 4.0 ), e = 0.012 + 0.45 * px;
  g *= mix( 0.74, 1.0, smoothstep( 0.42 - e, 0.42 + e, n1 ) ); g = mix( g, g * 1.12 + uHi * 0.1, smoothstep( 0.6 - e, 0.6 + e, n1 ) );                 // three tones of grass in round islands
  vec2 pw = p + 0.9 * vec2( gn( p * 0.9 + 5.0 ), gn( p * 0.8 + 40.0 ) ); vec2 d1 = gdab( pw, vec2( 0.17, 0.34 ), 0.19, 0.5, px / 0.2 ), d2 = gdab( pw.xy + 0.35 * vec2( gn( p * 2.1 ), gn( p * 1.9 + 8.0 ) ) + 5.3, vec2( 0.23, 0.42 ), 0.17, 0.4, px / 0.25 ); g = mix( g, g * 1.2 + uHi * 0.12, d1.x * 0.7 * fine ); g = mix( g, g * 0.72, d2.x * 0.7 * fine );
  // flower carpets: round dots in round islands (the meadow under the flight; thin on the stages)
  float away = smoothstep( 8.0, 12.0, length( p ) ) * smoothstep( 9.0, 13.0, length( hp ) ), fl = smoothstep( 0.6, 0.64, gn( p * 0.23 + 57.0 ) * 0.75 + gn( p * 0.9 ) * 0.25 ) * away; vec2 fd = gdab( pw + 2.1, vec2( 0.36 ), 0.24, 0.72, px / 0.36 ); float fc = gn( p * 0.12 + 11.0 ); vec3 fC = fc < 0.4 ? uF0 : fc < 0.52 ? uF1 : fc < 0.64 ? uF2 : uF3; g = mix( g, fC, fl * mix( 0.22, fd.x * ( 0.75 + 0.25 * fd.y ), mid ) );
  // the worn yard + the path up the knoll, the long path over the meadow, the hill's path
  float wob = 0.42 * ( gn( p * 1.5 + 3.0 ) - 0.5 ) + 0.12 * ( gn( p * 5.0 ) - 0.5 );
  float yard = max( abs( p.x + 0.3 * sin( p.y * 1.4 ) ) - 3.3, - ( p.y + 1.62 + 0.3 * sin( p.x * 1.7 ) ) );
  float pf = gpath( p, uPF, 0.42 + 0.02 * p.y ), ph = gpath( hp, uPH, 0.42 + 0.02 * hp.y );
  vec2 q0 = p - vec2( 3.0, -11.0 ), ax = normalize( vec2( 24.0, -28.0 ) ); float al = dot( q0, ax ), la = dot( q0, vec2( -ax.y, ax.x ) ), pm = max( abs( la - 2.6 * sin( al * 0.21 ) ) - 0.75, max( -al, al - 26.0 ) );
  float hy = length( ( hp - vec2( 0.2, 0.6 ) ) / vec2( 2.3, 1.35 ) ) * 1.35 - 1.35, sd = min( min( yard, pf ), min( min( ph, hy ), pm ) ) + wob, ed = 0.012 + px;
  float in_ = 1.0 - smoothstep( - ed, ed, sd ); g *= 1.0 - 0.3 * ( 1.0 - smoothstep( 0.0, 0.16 + ed, sd ) ) * ( 1.0 - in_ );
  vec3 s = mix( uSandDk, uSand, smoothstep( 0.3, 0.3 + e * 2.0, n2 ) ); s = mix( s, uSandHi, 0.75 * smoothstep( 0.62 - e, 0.62 + e, n2 ) ); s = mix( s, uSandDk, 0.75 * ( 1.0 - smoothstep( 0.06, 0.11 + ed, - sd ) ) );
  vec2 s1 = gdab( p + 1.3, vec2( 0.2, 0.17 ), 0.13, 0.32, px / 0.18 ); s = mix( s, s1.y > 0.5 ? uSandHi : uSandDk, s1.x * 0.8 * fine ); g = mix( g, s, in_ );
  // big soft light patches + shadow shapes
  float lp = gn( p * 0.3 + 71.0 ) * 0.7 + gn( p * 0.8 + 13.0 ) * 0.3; g *= mix( 0.84, 1.13, smoothstep( 0.32, 0.68, lp ) );
  // contact shadows
  vec2 su = vec2( ( p.x + ${SHX.toFixed(1)} ) / ${(2 * SHX).toFixed(1)}, ( p.y - ( ${SHZ0.toFixed(1)} ) ) / ${(SHZ1 - SHZ0).toFixed(1)} ), sv = vec2( ( hp.x + ${SHX.toFixed(1)} ) / ${(2 * SHX).toFixed(1)}, ( hp.y - ( ${SHZ0.toFixed(1)} ) ) / ${(SHZ1 - SHZ0).toFixed(1)} );
  float k = 0.0; if ( all( greaterThan( su, vec2( 0.0 ) ) ) && all( lessThan( su, vec2( 1.0 ) ) ) ) k = texture2D( uShF, su ).r; if ( all( greaterThan( sv, vec2( 0.0 ) ) ) && all( lessThan( sv, vec2( 1.0 ) ) ) ) k = max( k, texture2D( uShH, sv ).r );
  g = mix( g, g * vec3( 0.42, 0.4, 0.62 ), k * 0.8 ); diffuseColor.rgb = g;
}`);
  };
  m.customProgramCacheKey = () => "egGround4"; void P; return m;
};
