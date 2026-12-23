// OWNER: lead (sets). THE FAR VIEW of the village (NOINK, self-lit): four layers of wide snowy mountains (rose light on the far tops, blue gullies, dark fir belts, mist at the foot), stars, soft long clouds, and the
// NORTHERN LIGHTS: three soft wide curtains in teal and violet that unfold from left to right (no hard shafts).
import * as THREE from "three";
import { hash2, auroraAt, joyAt, cycSin, BEAT, hookSide, SHOTS } from "./story";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_kekit";
import { Glows } from "./lightfx_kit";
import { vn } from "./sets_mat";
const col = (h: string) => new THREE.Color(h), DEG = Math.PI / 180;
const NOISE = `float h2( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h2( i ), h2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( h2( i + vec2( 0.0, 1.0 ) ), h2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** wide peaks [centre az, half width, height] (deg): long lopsided slopes, no needles */
type Peak = [number, number, number];
const ridge = (az: number, base: number, L: Peak[], sd: number) => { let e = base; for (const [c, w, h] of L) { const u = (az - c) / w, k = Math.max(0, 1 - Math.abs(u) * (u > 0 ? 0.82 : 1)); e = Math.max(e, base + (h - base) * (0.4 * k + 0.6 * k * k * (3 - 2 * k))); } return e + 0.6 * (vn(az * 0.42 + sd, sd) - 0.5) + 0.26 * (vn(az * 1.7 + sd, 3 + sd) - 0.5); };
const U = { uD: { value: 0 } };
type Q = { a: string; b: string; haze: string; na: string; nb: string; nhaze: string; fir: number; top: string };
const layer = (D: number, base: number, list: Peak[], c: Q, seed: number) => {
  const pos: number[] = [], uv: number[] = [], tp: number[] = [], idx: number[] = [], el0 = -4, NX = 720, A0 = -90, A1 = 90;
  for (let i = 0; i <= NX; i++) { const az = A0 + ((A1 - A0) * i) / NX, e = ridge(az, base, list, seed); for (const q of [0, 1]) { const el = q ? e : el0; pos.push(Math.sin(az * DEG) * D, Math.tan(el * DEG) * D, -Math.cos(az * DEG) * D); uv.push(az, el); tp.push(e); } if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("tp", new THREE.Float32BufferAttribute(tp, 1)); g.setIndex(idx);
  const u = (h: string) => ({ value: col(h) }), m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { ...U, a: u(c.a), b: u(c.b), haze: u(c.haze), na: u(c.na), nb: u(c.nb), nhaze: u(c.nhaze), tc: u(c.top), sd: { value: seed }, fir: { value: c.fir } },
    vertexShader: "attribute float tp; varying vec2 vU; varying float vT; void main(){ vU = uv; vT = tp; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform float uD, sd, fir; uniform vec3 a, b, haze, na, nb, nhaze, tc; varying vec2 vU; varying float vT; ${NOISE}
    void main(){ float az = vU.x, e = vU.y, dp = vT - e;
      float sp = n2( vec2( az * 0.8 + dp * 0.46 + sd * 3.0, dp * 0.17 + sd ) ) * 0.66 + n2( vec2( az * 2.2 + dp * 0.85 + sd, dp * 0.5 ) ) * 0.34, f = smoothstep( 0.4, 0.56, sp );
      vec3 L = mix( a, na, uD ), S = mix( b, nb, uD ), H = mix( haze, nhaze, uD ), c = mix( S, L, f );
      c = mix( c, mix( tc, na * 1.15, uD ), f * smoothstep( 3.4, 0.2, dp ) * 0.75 );
      // rock ribs just under the crest, fir belts lower down
      float rk = smoothstep( 0.6, 0.7, n2( vec2( az * 3.1 + dp * 1.3 + sd, dp * 1.1 + 4.0 ) ) ) * smoothstep( 0.1, 0.5, dp ) * smoothstep( 5.0, 1.4, dp ); c = mix( c, S * 0.72, rk * 0.55 );
      float tr = n2( vec2( az * 10.0 + sd, e * 8.0 ) ) * 0.55 + n2( vec2( az * 23.0, e * 17.0 + sd ) ) * 0.45, bl = fir * smoothstep( 1.0, 2.4, dp + 1.5 * ( n2( vec2( az * 0.7, 3.0 + sd ) ) - 0.5 ) ); c = mix( c, mix( vec3( 0.045, 0.15, 0.30 ), vec3( 0.02, 0.10, 0.22 ), uD ) * ( 0.9 + 0.5 * tr ), bl * smoothstep( 0.4, 0.55, tr ) * 0.9 );
      c = mix( c, H, 0.88 * ( 1.0 - smoothstep( -0.4, 3.2, e + 0.7 * ( n2( vec2( az * 0.35 + sd, 2.0 ) ) - 0.5 ) ) ) ); gl_FragColor = vec4( c, 1.0 ); }` });
  const me = new THREE.Mesh(g, m); me.layers.set(NOINK); me.frustumCulled = false; return me;
};
const curtain = (D: number, seed: number, el: number, h: number, ph: number) => {
  const NX = 200, NY = 28, pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const u = i / NX, v = j / NY, az = -80 + 135 * u, e = (el + 2.6 * Math.sin(u * 7 + ph) + 1.5 * Math.sin(u * 15 + ph * 2) + h * v) * DEG; pos.push(Math.sin(az * DEG) * Math.cos(e) * D, Math.sin(e) * D, -Math.cos(az * DEG) * Math.cos(e) * D); uv.push(u, v); if (i < NX && j < NY) { const a = j * (NX + 1) + i; idx.push(a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 }, uR: { value: 0 }, uT: { value: 0 }, sd: { value: seed } }, vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform float uK, uR, uT, sd; varying vec2 q; ${NOISE}
    void main(){ float x = q.x * 9.0 + sd, w = 0.5 * ( n2( vec2( x * 0.7 + uT * 0.35, 1.0 + sd ) ) - 0.5 ), v = q.y; float fold = 0.45 + 0.75 * smoothstep( 0.2, 0.8, n2( vec2( x * 1.7 + 0.7 * w + uT * 0.5, sd ) ) ) , fine = 0.86 + 0.28 * n2( vec2( x * 6.0 + uT * 0.8, v * 0.7 + sd ) );
      float foot = smoothstep( 0.0, 0.16, v ), body = foot * pow( 1.0 - v, 1.5 ); float rev = smoothstep( 0.0, 0.22, uR * 1.3 - q.x + 0.05 * sin( v * 5.0 ) ), ends = smoothstep( 0.0, 0.12, q.x ) * smoothstep( 1.0, 0.8, q.x );
      vec3 c = mix( vec3( 0.10, 0.95, 0.62 ), vec3( 0.12, 0.62, 0.95 ), smoothstep( 0.12, 0.42, v ) ); c = mix( c, vec3( 0.62, 0.24, 0.98 ), smoothstep( 0.34, 0.8, v ) ); gl_FragColor = vec4( c * body * fold * fine * rev * ends * uK, 1.0 ); }` });
  const me = new THREE.Mesh(g, m); me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = -0.78; return me;
};
export class Far {
  root = new THREE.Group(); private sky = new THREE.Group(); private c1: CloudCards; private st: Glows; private S: number[][]; private A: THREE.Mesh[];
  constructor() {
    this.root.add(this.sky);
    const q = (a: string, b: string, haze: string, na: string, nb: string, nhaze: string, top: string, fir = 0): Q => ({ a, b, haze, na, nb, nhaze, top, fir });
    const Ls: [number, number, Peak[], Q][] = [
      [640, 4.0, [[-56, 20, 12], [-31, 17, 15.5], [-9, 13, 10.5], [13, 16, 14.5], [40, 22, 13]], q("#cfd4ff", "#7f8fe2", "#ffc4b8", "#8fb4ea", "#3d5cb4", "#6a80d8", "#ffc6bc")],
      [470, 2.6, [[-62, 16, 9], [-41, 12, 7.6], [-21, 13, 9.6], [2, 10, 5.4], [26, 17, 9]], q("#c4d4ff", "#6b86dc", "#e8b4d0", "#78a8dc", "#33539f", "#5a74cc", "#f0c8e0", 0.6)],
      [330, 1.6, [[-50, 13, 6.6], [-29, 9, 5.6], [-12, 8, 4.4], [17, 9, 4.8], [34, 13, 7]], q("#b4ccff", "#5a7ad4", "#b8a8e4", "#639ccc", "#2a4890", "#4a68bc", "#d4d4ff", 1)],
      [215, 1.0, [[-60, 12, 4], [-38, 9, 3.8], [-18, 7.5, 3.0], [12, 8, 2.8]], q("#a4c4fa", "#4f72cc", "#8f9ce0", "#4f8cbe", "#223f82", "#3a58ac", "#c0d4ff", 1)]];
    Ls.forEach(([D, b, l, c], i) => this.sky.add(layer(D, b, l, c, i * 7.7 + 2)));
    this.c1 = new CloudCards(this.sky, "keBlue", [[-14, 21, 14], [18, 24, 13], [-36, 24, 16], [-52, 20, 14], [38, 22, 17]], 900, 0, "#ffd8d0", "#e8b0d8", "#9a94e8", "#5a74d4", -0.75);
    this.S = Array.from({ length: 220 }, (_, i) => [-75 + 125 * hash2(i, 1), 13 + 42 * hash2(i, 2), 4 + 9 * Math.pow(hash2(i, 3), 4), hash2(i, 4)]); this.st = new Glows(this.root, this.S.map(([az, el, s]) => ({ p: new THREE.Vector3(Math.sin(az * DEG) * Math.cos(el * DEG) * 850, Math.sin(el * DEG) * 850, -Math.cos(az * DEG) * Math.cos(el * DEG) * 850), s })), 0.5, true); this.st.mesh.renderOrder = -0.8;
    this.A = [curtain(830, 3.1, 17, 27, 0.4), curtain(820, 11.7, 23, 26, 2.1), curtain(810, 23.3, 30, 25, 4.0)]; this.A.forEach((m) => this.sky.add(m));
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const d = auroraAt(id, f), W = col("#ffffff"); this.sky.position.set(cam.position.x, cam.position.y - 1.2, cam.position.z); (this.st.mat.uniforms.uOff.value as THREE.Vector3).copy(this.sky.position); U.uD.value = d; void joyAt;
    const c = new THREE.Color("#ffffff").lerp(col("#6f88d8"), d); this.c1.update(7 * cycSin(f, 1 / 32), c, 0.85 * (1 - 0.72 * d)); const hk = hookSide(f), r = SHOTS[id - 1].id === 3 && !hk ? Math.max(0, Math.min(1, (f - BEAT.sky) / 26)) : d; this.A.forEach((m, i) => { const u = (m.material as THREE.ShaderMaterial).uniforms; u.uR.value = Math.max(0, r * 1.15 - 0.07 * i); u.uK.value = d > 0 || r > 0 ? [0.85, 0.72, 0.6][i] : 0; u.uT.value = f / 24; m.visible = u.uK.value > 0; });
    this.S.forEach((q, i) => this.st.col(i, W, (0.28 + 0.6 * d) * (0.65 + 0.35 * cycSin(f, 0.25 * (1 + (i % 4)), q[3])) * Math.min(1, (q[1] - 11) / 12))); this.st.commit(true);
  }
}
