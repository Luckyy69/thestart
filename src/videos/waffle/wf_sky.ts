// OWNER: lead (sets). THE FALL: a calm open sky seen from the edge downwards, deep blue above, rose below. Five broad flat sheets of cloud with gently wavy edges slide up past the golden MEANING; far below lies a flat sea of cloud into which it sinks.
// Everything is painted by one shader on two picture-filling planes: the back one = sky, sheets and the far sea; the front one = the near sea (the meaning goes down behind its edge).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { untone } from "../bridge/shade";
import { Sticker } from "./wf_stick";
import { LookDef } from "./wf_looks";
import { SKY, SKY_FOV, BOARD, SLABS, BEAT, stickerAt, fallXY, sinkAt, smooth, k1 } from "./story";
const COL = { top: "#1f34a0", mid: "#7a6cd6", low: "#f3a0b6", hazeA: "#a99be6", hazeB: "#8478d2", nearA: "#e3e4ff", nearB: "#a3a5ee", seaA: "#ffc9c8", seaB: "#ffe6da", seaS: "#eda9bd", gold: "#ffc24a" };
const FRAG = `varying vec2 vU; uniform float sink, front, px, gk, gr; uniform vec2 gp; uniform vec3 ${Object.keys(COL).join(", ")};
float wav( float x, float s, float n ){ return 0.6 * sin( x * n + s ) + 0.4 * sin( x * n * 1.73 + 2.3 * s ); }
float aa( float d ){ return smoothstep( -px, px, d ); }
// a place h under the edge, k = how near: its height on the screen
float Y( float h, float k ){ return 0.30 + ( h - sink ) * k; }
void sheet( inout vec3 c, vec2 p, float h, float k, float th, float s, float hz ){
  float n = 9.0 / ( 0.5 + 0.6 * k ), y = Y( h, k ) + 0.05 * k * ( p.x - 0.28 ) * sin( s * 5.0 ), t = y - 0.5 * th + 0.13 * th * wav( p.x, s, n ), b = y + 0.5 * th + 0.11 * th * wav( p.x, s + 2.0, n * 0.8 ), m = y - 0.02 * th + 0.12 * th * wav( p.x, s + 4.0, n * 0.9 );
  vec3 A = mix( nearA, hazeA, hz ), B = mix( nearB, hazeB, hz );
  c = mix( c, c * vec3( 0.80, 0.80, 0.92 ), 0.55 * step( b, p.y ) * ( 1.0 - smoothstep( 0.0, 0.45 * th, p.y - b ) ) );
  vec3 q = mix( mix( A * 1.03, A, smoothstep( t, m, p.y ) ), B, aa( p.y - m ) ); c = mix( c, q, aa( p.y - t ) * aa( b - p.y ) ); }
float sea( inout vec3 c, vec2 p, float k, float s, float u ){
  float n = 10.0 / ( 0.5 + 0.6 * k ), t = Y( 1.05, k ) + 0.011 * ( 0.5 + k ) * wav( p.x, s, n ), a = aa( p.y - t );
  vec3 q = mix( mix( seaA, seaB, u ) * 1.02, mix( seaS, seaA, 0.55 + 0.35 * u ), smoothstep( 0.0, 0.16 + 0.12 * k, p.y - t ) ); c = mix( c, q, a ); return a; }
void main(){ vec2 p = vec2( vU.x * 0.5625, 1.0 - vU.y ); float A = 1.0;
  vec3 c = mix( top, mid, smoothstep( -0.05, 0.42, p.y + 0.25 * sink ) ); c = mix( c, low, smoothstep( 0.36, 0.98, p.y + 0.25 * sink ) );
  if ( front < 0.5 ) {
    sea( c, p, 0.45, 1.0, 0.0 ); sheet( c, p, 0.60, 0.5, 0.05, 0.7, 1.0 ); sea( c, p, 0.7, 2.6, 0.3 ); sheet( c, p, 0.78, 0.8, 0.075, 2.1, 0.7 );
    sheet( c, p, 0.36, 1.1, 0.12, 3.4, 0.45 ); sheet( c, p, 0.64, 1.5, 0.15, 5.2, 0.2 ); sheet( c, p, 0.10, 2.0, 0.22, 1.5, 0.0 );
  } else { A = sea( c, p, 1.1, 4.1, 0.65 ); sea( c, p, 1.7, 0.4, 1.0 ); }
  float r = length( p - gp ) / gr; c = mix( c, gold, gk * exp( -r * r ) * ( front > 0.5 ? 0.7 : 1.0 ) );
  if ( A < 0.002 ) discard; gl_FragColor = vec4( c, A ); }`;
export class Fall {
  root = new THREE.Group(); private m: THREE.ShaderMaterial[] = []; private s: Sticker;
  constructor() {
    const R = this.root; R.position.set(...SKY);
    [600, 5].forEach((d, i) => { const h = 2 * d * Math.tan((SKY_FOV * Math.PI) / 360), un: Record<string, THREE.IUniform> = { sink: { value: 0 }, front: { value: i }, px: { value: 0.0006 }, gk: { value: 0 }, gr: { value: 0.2 }, gp: { value: new THREE.Vector2() } }; for (const [k, c] of Object.entries(COL)) un[k] = { value: untone(c, new THREE.Color()) };
      const m = new THREE.ShaderMaterial({ uniforms: un, transparent: i === 1, depthWrite: false, fog: false, vertexShader: "varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }", fragmentShader: FRAG }), o = new THREE.Mesh(new THREE.PlaneGeometry(h * 0.5625, h), m); o.position.z = -d; o.scale.setScalar(1.002); o.layers.set(NOINK); o.frustumCulled = false; o.renderOrder = i ? 2 : -0.4; this.m.push(m); R.add(o); });
    this.s = new Sticker(R, SLABS[BOARD].q);
  }
  update(f: number, LK: LookDef) {
    const q = stickerAt(f), [x, y] = fallXY(Math.min(f, BEAT.plop)), d = -q.at[2], w = q.on ? 11 / d : 0.1; this.s.set(q.on ? q : null, LK);
    for (const m of this.m) { const u = m.uniforms; u.sink.value = sinkAt(f); u.gp.value.set(x * 0.5625, y); u.gr.value = 0.07 + 0.15 * w; u.gk.value = k1(f, [[546, 0.62], [BEAT.plop - 4, 0.7], [BEAT.plop, 0.85]]) * (1 - smooth((f - BEAT.plop - 1) / 7)); }
  }
}
