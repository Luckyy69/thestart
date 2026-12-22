// OWNER: agent a (sets). THE PAINTED GROUND: one height field (story terrAt) whose colour is painted per PIXEL: red-brown leaf litter outside THE RING, a golden leaf carpet inside (the smiley's
// face), the dark mossy lane between them, dark cushions under the flower bed, round leaf dabs everywhere, soft light patches. Never a flat clean area.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { heightGrid } from "./sets_mat";
import { RING_C, RING_R, LANE, PONDS, MOUTH, DEEP, LO_PAL as P, terrAt, airAt, mistAt, bedAt } from "./story";
const AIR = { value: 0 }, MIST = { value: 0 };
/** seen from high above the fine leaf dabs + the painted tree shade melt away (a clean golden face); under the cloud the dappled light goes out */
const BED = { value: 1 };
export const groundAir = (f: number) => { AIR.value = f >= 647 && f < 722 ? airAt(f) : 0.5 * airAt(f); MIST.value = mistAt(f); BED.value = bedAt(f, 0.5); };
const axis = (c: number, fine: number, mid: number, max: number) => { const a = new Set<number>(); for (let x = -fine; x <= fine; x += 0.6) a.add(c + x); for (let x = fine; x <= mid; x += 2.2) { a.add(c + x); a.add(c - x); } for (let x = mid, s = 4; x <= max; x += s, s *= 1.15) { a.add(c + x); a.add(c - x); } return [...a].sort((x, y) => x - y); };
export const groundMesh = () => {
  const g = heightGrid(axis(0, 20, 110, 260), axis(-13, 20, 90, 260).reverse(), terrAt, (_x, _z, _y, c) => { c.setRGB(1, 1, 1); });
  const m = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), base = m.onBeforeCompile, c = (h: string) => ({ value: new THREE.Color(h) });
  const U = { cL: c(P.litter), cLd: c(P.litterDk), cG: c(P.goldLeaf), cGd: c(P.goldLeafDk), cM: c(P.moss), cMh: c(P.mossHi), cMd: c(P.mossDk), c0: c(P.leaves[0]), c1: c(P.leaves[1]), c2: c(P.leaves[2]), c3: c(P.leaves[3]), cP: c("#4a1f52"), cT: c("#14525a"), uAir: AIR, uMist: MIST, uBed: BED };
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWp; uniform vec3 cL, cLd, cG, cGd, cM, cMh, cMd, c0, c1, c2, c3, cP, cT; uniform float uAir, uMist, uBed;
float gh( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float gn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( gh( i ), gh( i + vec2( 1.0, 0.0 ) ), f.x ), mix( gh( i + vec2( 0.0, 1.0 ) ), gh( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
// one turned leaf oval per cell: .x = coverage, .y = a random value
vec2 leaf( vec2 p, float s, float r, float keep, float aa ){ vec2 q = p / s, i = floor( q ), f = fract( q ) - 0.5; float a = gh( i + 3.7 ), b = gh( i + 91.3 ), t = 6.283 * gh( i + 61.0 ); f -= ( vec2( a, b ) - 0.5 ) * ( 0.9 - 2.0 * r ); f = vec2( f.x * cos( t ) + f.y * sin( t ), - f.x * sin( t ) + f.y * cos( t ) ) * vec2( 1.0, 1.7 ); f.y += 0.0 * t; return vec2( step( gh( i + 47.1 ), keep ) * ( 1.0 - smoothstep( r - 0.04 - aa, r + aa, length( f ) ) ), gh( i + 17.9 ) ); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
{
  vec2 p = vWp.xz, cp = p - vec2( ${RING_C[0].toFixed(2)}, ${RING_C[1].toFixed(2)} ); float px = length( fwidth( p ) ) * 0.7, d = length( cp ), e = 0.02 + 0.6 * px, n1 = 0.55 * gn( mat2( 0.8, 0.6, -0.6, 0.8 ) * p * 0.75 + 0.45 * sin( p.yx * 1.7 + 0.8 * sin( p * 0.9 ) ) ) + 0.45 * gn( p * 1.7 + 9.0 ), n2 = 0.6 * gn( mat2( 0.6, 0.8, -0.8, 0.6 ) * p * 0.4 + 0.3 * sin( p.yx * 1.3 ) + 31.0 ) + 0.4 * gn( p * 1.1 + 4.0 ), wob = 0.5 * ( gn( p * 1.3 + 3.0 ) - 0.5 ) + 0.18 * ( gn( p * 4.0 ) - 0.5 );
  float fine = ( 1.0 - smoothstep( 0.03, 0.1, px ) ) * ( 1.0 - smoothstep( 0.2, 0.7, uAir ) ), mid = ( 1.0 - smoothstep( 0.035, 0.1, px ) ) * ( 1.0 - 0.85 * smoothstep( 0.3, 0.9, uAir ) );
  vec3 lit = mix( cLd, cL, smoothstep( 0.36 - e, 0.36 + e, n1 ) ), gold = mix( mix( cGd, cG, 0.55 * uAir ), cG, smoothstep( 0.4 - e, 0.4 + e, n1 ) ), moss = mix( cMd, cM, smoothstep( 0.38 - e, 0.38 + e, n1 ) );
  gold = mix( gold, c3, 0.6 * smoothstep( 0.6 - e, 0.6 + e, n2 ) ); lit = mix( lit, c1, 0.55 * smoothstep( 0.62 - e, 0.62 + e, n2 ) ); moss = mix( moss, cMh, 0.55 * smoothstep( 0.6 - e, 0.6 + e, n2 ) );
  float lane = 1.0 - smoothstep( 0.98 - e, 0.98 + e, abs( d - ${RING_R.toFixed(1)} ) + wob ), edge = 1.0 - smoothstep( 1.1, 1.6, abs( d - ${RING_R.toFixed(1)} ) + wob );
  vec2 dp = p - vec2( ${DEEP[0].toFixed(1)}, ${DEEP[2].toFixed(1)} ); float line = ( 1.0 - smoothstep( 0.95 - e, 0.95 + e, abs( dp.y ) + wob ) ) * smoothstep( -18.0, -14.0, dp.x ) * ( 1.0 - smoothstep( 28.0, 32.0, dp.x ) ); lane = max( lane, line );
  vec3 g = mix( lit, gold, 1.0 - smoothstep( -e, e, d - ${RING_R.toFixed(1)} ) );
  // the forest floor: deep plum + teal hollows under the trees, moss islands in the glade
  { float o = smoothstep( 1.5, 4.0, d - ${RING_R.toFixed(1)} ), h = smoothstep( 0.42 - e, 0.52 + e, gn( vec2( 0.8 * p.x + 0.6 * p.y, 0.8 * p.y - 0.6 * p.x ) * 0.42 + 0.35 * sin( p.yx * 1.1 ) + 17.0 ) * 0.7 + gn( p * 1.3 + 5.0 ) * 0.3 ); g = mix( g, mix( cP, cT, smoothstep( 0.4, 0.6, gn( p * 0.3 + 55.0 ) ) ), o * h * 0.72 ); float gi = smoothstep( 0.6 - e, 0.64 + e, gn( p * 0.55 + 81.0 ) * 0.7 + gn( p * 1.9 + 2.0 ) * 0.3 ) * step( d, ${RING_R.toFixed(1)} ) * ( 1.0 - 0.8 * uAir ); g = mix( g, mix( cM, cMh, smoothstep( 0.45, 0.6, n2 ) ), gi * 0.85 * ( 1.0 - 0.9 * uAir ) ); }
  // fallen leaves: two sizes, four colours; fewer on the moss
  vec2 L1 = leaf( p, 0.34, 0.27, 0.62, px / 0.34 ), L2 = leaf( p + 7.7, 0.23, 0.26, 0.5, px / 0.23 ); vec3 k1 = L1.y < 0.3 ? c0 : L1.y < 0.55 ? c1 : L1.y < 0.75 ? c2 : c3, k2 = L2.y < 0.35 ? c3 : L2.y < 0.65 ? c0 : c1;
  vec2 L0 = leaf( p + vec2( 0.018, - 0.022 ), 0.34, 0.27, 0.62, px / 0.34 ); g *= 1.0 - 0.5 * L0.x * ( 1.0 - L1.x ) * fine; g = mix( g, k1, L1.x * 0.9 * mid ); g = mix( g, k2, L2.x * 0.7 * fine ); g *= 1.0 - 0.38 * edge * ( 1.0 - lane ); moss = mix( moss, L2.y < 0.5 ? mix( cM, cMh, 0.55 ) : cMd, L2.x * 0.55 * fine ); vec3 mo = mix( moss, k1, L1.x * step( 0.8, L1.y ) * 0.85 * mid ); g = mix( g, mo, lane );
  // the cushion under the flower bed + the moss round the ponds
  vec2 mp = p - vec2( ${MOUTH.x.toFixed(2)}, ${MOUTH.z.toFixed(2)} ); float ma = abs( atan( mp.x, mp.y ) ), md = ( ma < ${((MOUTH.a * 0.93 * Math.PI) / 180).toFixed(4)} ? abs( length( mp ) - ${MOUTH.r.toFixed(2)} ) : length( vec2( abs( mp.x ), mp.y ) - ${MOUTH.r.toFixed(2)} * vec2( sin( ${((MOUTH.a * 0.93 * Math.PI) / 180).toFixed(4)} ), cos( ${((MOUTH.a * 0.93 * Math.PI) / 180).toFixed(4)} ) ) ) ) - ${(MOUTH.hw - 0.42).toFixed(2)} + 0.5 * wob + 9.0 * ( 1.0 - uBed ); g = mix( g, mix( cMd, cM, 0.45 ), 1.0 - smoothstep( -e, e, md ) );
  ${PONDS.map(([x, z, r]) => `{ float q = length( p - vec2( ${x.toFixed(2)}, ${z.toFixed(2)} ) ) - ${r.toFixed(2)} + 0.3 * wob; g = mix( g, moss * 0.8, 1.0 - smoothstep( 0.45 - e, 0.45 + e, q ) ); }`).join(" ")}
  g *= mix( 0.8, 1.14, smoothstep( 0.3, 0.7, gn( p * 0.27 + 71.0 ) * 0.7 + gn( p * 0.8 + 13.0 ) * 0.3 ) );
  // dappled light: round pools of sun between soft teal-plum crown shade
  { vec2 w = p + 0.7 * vec2( sin( p.y * 1.3 + 0.6 * sin( p.x * 0.9 ) ), sin( p.x * 1.1 + 2.0 ) ), w2 = vec2( 0.8 * w.x + 0.6 * w.y, 0.8 * w.y - 0.6 * w.x ); float q = gn( w2 * 0.56 + 23.0 ) * 0.6 + gn( w * 0.95 + 41.0 ) * 0.4, a = ( 1.0 - 0.75 * uAir ) * smoothstep( 1.5, 4.5, length( p - vec2( 0.3, 1.0 ) ) ); g = mix( g, g * vec3( 0.46, 0.42, 0.74 ), ( 1.0 - smoothstep( 0.4, 0.5, q ) ) * a * ( 1.0 - 0.3 * uMist ) ); g *= 1.0 + 0.24 * smoothstep( 0.58, 0.66, q ) * a * ( 1.0 - uMist ); }
  g = mix( g, g * 0.35 + 0.65 * mix( c3, cG, 0.35 ) * ( 0.94 + 0.12 * n2 ), 0.8 * smoothstep( 0.4, 1.0, uAir ) * ( 1.0 - smoothstep( -1.6, -1.0, d - ${RING_R.toFixed(1)} ) ) * smoothstep( 0.2, 0.5, md ) );
  diffuseColor.rgb = g;
}`);
  };
  m.customProgramCacheKey = () => "loGround3"; const me = new THREE.Mesh(g, m); me.receiveShadow = true; me.frustumCulled = false; return me;
};
