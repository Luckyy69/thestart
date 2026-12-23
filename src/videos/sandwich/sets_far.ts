// OWNER: lead (sets). THE FAR VIEW of the terrace (NOINK, self-lit): THE LAKE (turquoise, warm, a broken path of light), four layers of wide forest mountains with sunlit gullies and mist at the foot, the SUN (a soft round
// disc that slides behind the shoulder of the big mountain), soft cumulus, a few early stars at dusk.
import * as THREE from "three";
import { hash2, duskAt, sunEl, cycSin, petalT } from "./story";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_sakit";
import { Glows } from "./lightfx_kit";
import { vn } from "./sets_mat";
const col = (h: string) => new THREE.Color(h), DEG = Math.PI / 180;
const NOISE = `float h2( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h2( i ), h2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( h2( i + vec2( 0.0, 1.0 ) ), h2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** wide peaks [centre az, half width, height] (deg): long lopsided slopes, no needles */
type Peak = [number, number, number];
const ridge = (az: number, base: number, L: Peak[], sd: number) => { let e = base; for (const [c, w, h] of L) { const u = (az - c) / w, k = Math.max(0, 1 - Math.abs(u) * (u > 0 ? 0.82 : 1)); e = Math.max(e, base + (h - base) * (0.35 * k + 0.65 * k * k * (3 - 2 * k))); } return e + 0.55 * (vn(az * 0.42 + sd, sd) - 0.5) + 0.22 * (vn(az * 1.7 + sd, 3 + sd) - 0.5); };
const U = { uD: { value: 0 } };
type Q = { a: string; b: string; haze: string; na: string; nb: string; nhaze: string; snow: number };
const layer = (D: number, base: number, list: Peak[], c: Q, seed: number) => {
  const pos: number[] = [], uv: number[] = [], tp: number[] = [], idx: number[] = [], el0 = -4, NX = 560, A0 = -70, A1 = 70;
  for (let i = 0; i <= NX; i++) { const az = A0 + ((A1 - A0) * i) / NX, e = ridge(az, base, list, seed); for (const q of [0, 1]) { const el = q ? e : el0; pos.push(Math.sin(az * DEG) * D, Math.tan(el * DEG) * D, -Math.cos(az * DEG) * D); uv.push(az, el); tp.push(e); } if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("tp", new THREE.Float32BufferAttribute(tp, 1)); g.setIndex(idx);
  const u = (h: string) => ({ value: col(h) }), m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { ...U, a: u(c.a), b: u(c.b), haze: u(c.haze), na: u(c.na), nb: u(c.nb), nhaze: u(c.nhaze), sd: { value: seed }, sn: { value: c.snow } },
    vertexShader: "attribute float tp; varying vec2 vU; varying float vT; void main(){ vU = uv; vT = tp; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform float uD, sd, sn; uniform vec3 a, b, haze, na, nb, nhaze; varying vec2 vU; varying float vT; ${NOISE}
    void main(){ float az = vU.x, e = vU.y, dp = vT - e;
      // spurs run down from the crest, leaning to one side: a lit flank, a shaded flank; tufts of forest in both
      float sp = n2( vec2( az * 0.85 + dp * 0.42 + sd * 3.0, dp * 0.16 + sd ) ) * 0.68 + n2( vec2( az * 2.3 + dp * 0.8 + sd, dp * 0.5 ) ) * 0.32, f = smoothstep( 0.42, 0.58, sp );
      float tr = n2( vec2( az * 9.0 + sd, e * 11.0 ) ) * 0.6 + n2( vec2( az * 21.0, e * 24.0 + sd ) ) * 0.4; vec3 L = mix( a, na, uD ), S = mix( b, nb, uD ), H = mix( haze, nhaze, uD ), c = mix( S, L, f );
      c *= 0.88 + 0.26 * smoothstep( 0.35, 0.7, tr ); float ln = sn * smoothstep( 0.0, 1.0, vT - 8.2 + 1.8 * ( n2( vec2( az * 3.0, 1.0 ) ) - 0.5 ) ) * smoothstep( 2.6 + 1.6 * n2( vec2( az * 2.6, 7.0 ) ), 0.6, dp ); c = mix( c, mix( mix( vec3( 0.5, 0.56, 0.95 ), vec3( 1.0, 0.93, 0.85 ), f ), mix( vec3( 0.25, 0.3, 0.7 ), vec3( 0.62, 0.58, 0.95 ), f ), uD ), ln );
      c = mix( c, mix( vec3( 1.0, 0.88, 0.6 ), vec3( 1.0, 0.66, 0.6 ), uD ), ( 1.0 - smoothstep( 0.02, 0.16, dp ) ) * mix( 0.6, 0.35, uD ) ); c = mix( c, H, 0.9 * ( 1.0 - smoothstep( -0.3, 3.4, e + 0.7 * ( n2( vec2( az * 0.35 + sd, 2.0 ) ) - 0.5 ) ) ) ); gl_FragColor = vec4( c, 1.0 ); }` });
  const me = new THREE.Mesh(g, m); me.layers.set(NOINK); me.frustumCulled = false; return me;
};
const LK = { uT: { value: 0 }, uD: U.uD, uS: { value: 1 } };
const lakeMat = () => new THREE.ShaderMaterial({ uniforms: LK, fog: false, vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  fragmentShader: `uniform float uT, uD, uS; varying vec3 vW; ${NOISE}
  void main(){ vec2 p = vW.xz; float d = clamp( ( -p.y - 5.0 ) / 60.0, 0.0, 1.0 ), k = pow( d, 0.5 ), px = length( fwidth( p ) );
    vec3 day = mix( vec3( 0.03, 0.56, 0.6 ), vec3( 0.22, 0.72, 0.78 ), smoothstep( 0.0, 0.45, k ) ), far = vec3( 1.0, 0.72, 0.5 ); day = mix( day, far, smoothstep( 0.45, 1.0, k ) * 0.75 ); vec3 ni = mix( vec3( 0.0, 0.22, 0.42 ), vec3( 0.06, 0.36, 0.56 ), smoothstep( 0.0, 0.45, k ) ); ni = mix( ni, vec3( 0.62, 0.34, 0.58 ), smoothstep( 0.5, 1.0, k ) * 0.7 ); vec3 c = mix( day, ni, uD );
    float w1 = n2( vec2( p.x * 0.9 + 0.5 * uT, p.y * 2.6 + uT ) ), w2 = n2( vec2( p.x * 2.2 - 0.7 * uT, p.y * 6.0 - uT ) ), fi = 1.0 - smoothstep( 0.1, 0.5, px ), wv = mix( w1, w1 * 0.6 + w2 * 0.4, fi ); c *= 0.9 + 0.22 * wv; c = mix( c, mix( vec3( 0.85, 1.0, 0.96 ), vec3( 0.45, 0.7, 0.95 ), uD ), 0.5 * smoothstep( 0.66, 0.74, wv ) * ( 1.0 - 0.7 * k ) );
    // the sun's broken path
    float gl = smoothstep( 0.5, 0.62, n2( vec2( p.x * 1.1 + 3.0, p.y * 3.0 - uT ) ) ) * exp( - pow( ( p.x - 0.4 + 0.02 * p.y ) / ( 0.9 - 0.045 * p.y ), 2.0 ) ); c += vec3( 1.0, 0.76, 0.4 ) * gl * 0.75 * uS; gl_FragColor = vec4( c, 1.0 ); }` });
export class Far {
  root = new THREE.Group(); private sky = new THREE.Group(); private c1: CloudCards; private c2: CloudCards; private sun: THREE.Mesh; private g: Glows; private st: Glows; private S: number[][];
  constructor() {
    this.root.add(this.sky);
    const day = (a: string, b: string, haze: string, na: string, nb: string, nhaze: string, snow = 0): Q => ({ a, b, haze, na, nb, nhaze, snow });
    const Ls: [number, number, Peak[], Q][] = [
      [640, 2.6, [[-27, 24, 10.5], [-8, 15, 6.4], [12.5, 17, 14.2], [37, 24, 11.5]], day("#8fb8ee", "#6a86d6", "#ffd6b0", "#4a70b8", "#2f4a94", "#c07ab0", 1)],
      [470, 1.9, [[-22, 15, 7.4], [-4.5, 9, 3.6], [24, 17, 7.2], [44, 16, 9]], day("#6fb0c4", "#4a78b8", "#ffcfa8", "#2f6898", "#1f427c", "#9a72b8")],
      [330, 1.1, [[-30, 14, 6.6], [-13, 8.5, 3.9], [17, 9, 3.8], [32, 13, 6]], day("#5fae8e", "#347a8c", "#ffc9a0", "#1f6078", "#163a66", "#6f74bc")],
      [215, 0.5, [[-19, 7.5, 2.6], [13, 6, 1.7], [24, 8, 3.2], [-34, 9, 4]], day("#5fb070", "#22706a", "#a8d8b0", "#1a5a64", "#0f3454", "#3a78a8")]];
    Ls.forEach(([D, b, l, q], i) => this.sky.add(layer(D, b, l, q, i * 7.7 + 2)));
    this.c1 = new CloudCards(this.sky, "saDay", [[-15, 15.5, 13], [21, 19, 15], [-32, 17, 20], [38, 17, 20], [6, 24.5, 9], [-6, 30, 12]], 900, 0, "#fffdf0", "#ffe6c8", "#f3b0b8", "#b48ad8", -0.75);
    this.c2 = new CloudCards(this.sky, "saDusk", [[-15, 15, 14], [20, 18.5, 15], [-32, 16, 20], [38, 17, 20], [7, 25, 9]], 902, 0, "#ffc0a0", "#c98ac8", "#5a6ac8", "#23408e", -0.74);
    const disc = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { uK: { value: 1 } }, vertexShader: "varying vec2 q; void main(){ q = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }", fragmentShader: "uniform float uK; varying vec2 q; void main(){ float r = length( q ); vec3 c = mix( vec3( 1.5, 1.32, 0.86 ), vec3( 1.35, 0.92, 0.42 ), smoothstep( 0.4, 1.0, r ) ); gl_FragColor = vec4( c, uK * ( 1.0 - smoothstep( 0.9, 0.98, r ) ) ); }" });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), disc); this.sun.scale.setScalar(2 * 700 * Math.tan(2.1 * DEG)); this.sun.layers.set(NOINK); this.sun.frustumCulled = false; this.sun.renderOrder = -0.7; this.sky.add(this.sun);
    this.g = new Glows(this.root, [{ p: new THREE.Vector3(), s: 330 }, { p: new THREE.Vector3(), s: 130 }], 0.5, true); this.g.mesh.renderOrder = -0.71;
    this.S = Array.from({ length: 170 }, (_, i) => [-50 + 100 * hash2(i, 1), 13 + 42 * hash2(i, 2), 4 + 9 * Math.pow(hash2(i, 3), 4), hash2(i, 4)]); this.st = new Glows(this.root, this.S.map(([az, el, s]) => ({ p: this.dir(az, el, 850), s })), 0.5, true); this.st.mesh.renderOrder = -0.8;
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(700, 420, 1, 1), lakeMat()); lake.rotation.x = -Math.PI / 2; lake.position.set(0, -0.42, -214.4); lake.layers.set(NOINK); lake.frustumCulled = false; this.root.add(lake);
  }
  private dir(az: number, el: number, D: number) { return new THREE.Vector3(Math.sin(az * DEG) * Math.cos(el * DEG) * D, Math.sin(el * DEG) * D, -Math.cos(az * DEG) * Math.cos(el * DEG) * D); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const d = duskAt(id, f), T = petalT(f) * 27.6, e = sunEl(id, f), W = col("#ffffff"); this.sky.position.set(cam.position.x, cam.position.y - 1.2, cam.position.z); for (const q of [this.g, this.st]) (q.mat.uniforms.uOff.value as THREE.Vector3).copy(this.sky.position); U.uD.value = d;
    LK.uT.value = 1.2 * cycSin(f, 1 / 16) + 0.5 * cycSin(f, 1 / 32, 0.2); const s = Math.max(0, Math.min(1, (e - 5) / 5)); LK.uS.value = s;
    const p = this.dir(1.2, e, 700); this.sun.position.copy(p); this.sun.lookAt(this.sky.position.clone()); this.sun.visible = e > 2.2; this.g.pos(0, p); this.g.pos(1, p); this.g.col(0, col("#ffb25a"), 0.55 * s + 0.12 * (1 - s)); this.g.col(1, col("#ffe2a0"), 0.7 * s); this.g.commit(true);
    this.c1.update(0.25 * T, W, 1 - d); this.c2.update(0.25 * T, W, 0.95 * d); this.S.forEach((q, i) => this.st.col(i, W, 0.9 * d * (0.6 + 0.4 * cycSin(f, 0.25 * (1 + (i % 4)), q[3])))); this.st.commit(d > 0.02);
  }
}
