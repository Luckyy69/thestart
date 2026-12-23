// OWNER: lead (sets). THE FAR DESERT (all NOINK, self-lit): layered strata MESAS (flat stepped tops, banded rock, gullies with a lit and a shaded side, haze at the foot), low in the middle so that the moon stands free;
// low CLOUD banks behind the moon; STARS that come out with the night; the last STRIP OF SUN.
import * as THREE from "three";
import { hash2, nightAt, sunAt, cycSin, hillsAt, shotAt } from "./story";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_mokit";
import { Glows } from "./lightfx_kit";
const col = (h: string) => new THREE.Color(h), DEG = Math.PI / 180;
const NOISE = `float h2( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h2( i ), h2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( h2( i + vec2( 0.0, 1.0 ) ), h2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** [centre az, half width (deg), height (deg), edge steepness] */
type Mesa = [number, number, number, number];
const top = (az: number, base: number, L: Mesa[]) => { let e = base + 0.14 * Math.sin(az * 0.9 + base * 9) + 0.07 * Math.sin(az * 2.7 + 1); for (const [c, w, h, s] of L) { const d = Math.abs(az - c) / w, k = Math.max(0, Math.min(1, (1 - d) * s)), st = k <= 0 ? 0 : 0.42 * Math.min(1, k * 3) * 1 + 0.36 * Math.max(0, Math.min(1, (k - 0.45) * 5)) + 0.22 * Math.max(0, Math.min(1, (k - 0.8) * 9)); e = Math.max(e, base + (h - base) * st + 0.09 * Math.sin(az * 5.1 + c)); } return e; };
const U = { uN: { value: 0 }, uHi: { value: 0 } };
const layer = (D: number, base: number, list: Mesa[], c: { a: string; b: string; band: string; haze: string; na: string; nb: string; nband: string; nhaze: string }, seed: number) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], el0 = -3, NX = 640, A0 = -80, A1 = 80; for (let i = 0; i <= NX; i++) { const az = A0 + ((A1 - A0) * i) / NX, e = top(az, base, list); for (const q of [0, 1]) { const el = q ? e : el0; pos.push(Math.sin(az * DEG) * D, Math.tan(el * DEG) * D, -Math.cos(az * DEG) * D); uv.push(az, el); } if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  // (the top edge per column, for the rim of light)
  const tp: number[] = []; for (let i = 0; i <= NX; i++) { const e = uv[i * 4 + 3]; tp.push(e, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("tp", new THREE.Float32BufferAttribute(tp, 1)); g.setIndex(idx);
  const u = (h: string) => ({ value: col(h) }), m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { ...U, a: u(c.a), b: u(c.b), band: u(c.band), haze: u(c.haze), na: u(c.na), nb: u(c.nb), nband: u(c.nband), nhaze: u(c.nhaze), sd: { value: seed } },
    vertexShader: "attribute float tp; varying vec2 vU; varying float vT; void main(){ vU = uv; vT = tp; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform float uN, uHi, sd; uniform vec3 a, b, band, haze, na, nb, nband, nhaze; varying vec2 vU; varying float vT; ${NOISE}
    void main(){ float az = vU.x, e = vU.y, dp = vT - e; vec2 q = vec2( az * 1.7 + sd, e * 0.5 ); float bend = 0.22 * n2( vec2( az * 0.5 + sd, 3.0 ) );
      float gul = n2( vec2( az * 2.6 + sd * 7.0 + 0.8 * n2( q * 2.0 ), e * 0.35 ) ), gu2 = n2( vec2( az * 7.0 + sd, e * 0.8 ) ), f = smoothstep( 0.44, 0.56, gul * 0.72 + gu2 * 0.28 );
      float s1 = smoothstep( 0.4, 0.6, n2( vec2( 2.0 + sd, ( e + bend ) * 2.7 ) ) ), s2 = smoothstep( 0.35, 0.65, n2( vec2( 9.0 + sd, ( e + bend ) * 6.5 ) ) );
      vec3 L = mix( a, na, uN ), S = mix( b, nb, uN ), B = mix( band, nband, uN ), H = mix( haze, nhaze, uN ); vec3 c = mix( S, L, f ); c = mix( c, mix( c, B, 0.55 ), s1 ); c *= 0.9 + 0.2 * s2; c = mix( c, c * 0.8, smoothstep( 0.25, 0.0, dp ) * ( 1.0 - f ) );
      c = mix( c, mix( vec3( 1.0, 0.8, 0.5 ), vec3( 1.0, 0.82, 0.55 ), uN ), ( 1.0 - smoothstep( 0.03, 0.12, dp ) ) * ( 0.55 + 0.45 * uHi ) ); c = mix( c, H, 0.85 * ( 1.0 - smoothstep( -0.2, 2.6, e ) ) ); gl_FragColor = vec4( c, 1.0 ); }` });
  const me = new THREE.Mesh(g, m); me.layers.set(NOINK); me.frustumCulled = false; return me;
};
const FARS: [number, number, Mesa[]][] = [
  [500, 1.7, [[-46, 16, 7.5, 2.2], [-24, 9, 5.6, 2.4], [-13.5, 4.2, 3.4, 2.2], [15, 5, 3.9, 2.2], [27, 8, 6.4, 2.6], [46, 13, 8, 2], [2.4, 3.2, 2.3, 1.8]]],
  [380, 1.2, [[-34, 9, 6.2, 2.4], [-17.5, 5.5, 3.6, 2.8], [20.5, 7, 5.0, 2.8], [38, 9, 6, 2.2], [9.5, 3.4, 2.1, 2.2]]],
  [270, 0.7, [[-26, 7, 4.2, 2.8], [-10.5, 3.6, 1.6, 2.4], [14, 4, 2.2, 2.6], [30, 8, 4.6, 2.6]]],
];
export class Far {
  root = new THREE.Group(); private cl: CloudCards; private cl2: CloudCards; private cl3: CloudCards; private st: Glows; private S: number[][]; private z = 0; private sun: Glows; private neb: Glows; private NB: [number, number, number, string, number][]; private stars: THREE.Group; private c = new THREE.Color();
  constructor() {
    const Q = [{ a: "#f59a72", b: "#b45a86", band: "#ffc690", haze: "#ffb489", na: "#6a5fd0", nb: "#3a3a9c", nband: "#8a78dc", nhaze: "#a465c4" }, { a: "#ee7f58", b: "#96467a", band: "#ffb47a", haze: "#fba182", na: "#5450bc", nb: "#2c2f88", nband: "#7468cc", nhaze: "#7f55b8" }, { a: "#dd6a4a", b: "#793a6c", band: "#f9a060", haze: "#ef8c78", na: "#443fa4", nb: "#232672", nband: "#6156b4", nhaze: "#6448a8" }];
    FARS.forEach(([D, b, l], i) => this.root.add(layer(D, b, l, Q[i], i * 11.3 + 2)));
    this.cl = new CloudCards(this.root, "moDusk", [[-17, 7.5, 17], [15, 6.6, 15], [-5, 12.5, 9], [30, 10, 20], [-34, 11, 20], [9, 17, 8]], 900, 0, "#ffe9b4", "#ffad8a", "#d9689c", "#7f4fbc", -0.75);
    this.cl2 = new CloudCards(this.root, "moNight", [[-16, 6.6, 16], [17, 7.6, 17], [2, 5.4, 10], [32, 11, 20], [-33, 10, 20], [-8, 27, 10], [13, 33, 9]], 905, 0, "#ffe0b8", "#a79af4", "#5a54cc", "#2e2c8e", -0.74);
    this.cl3 = new CloudCards(this.root, "moNight", [[-2.6, 8.6, 3.4], [3.6, 12.2, 3], [1.2, 17.2, 3.2], [8.6, 16.0, 3], [3.4, 24.6, 3.4], [8.6, 22.3, 2.8], [4.6, 19.0, 2.4], [-2.2, 4.4, 3]], 903, 0, "#ffe0b8", "#a79af4", "#5a54cc", "#2e2c8e", -0.73);
    // STARS: many tiny, a few big ones; a loose milky band
    this.S = Array.from({ length: 900 }, (_, i) => { if (i >= 640) return [-6 + 20 * hash2(i, 1), 6 + 24 * hash2(i, 2), 2.6 + 7 * Math.pow(hash2(i, 3), 4), hash2(i, 4)]; const mw = i % 3 === 0, az = mw ? -50 + 100 * hash2(i, 1) : -65 + 130 * hash2(i, 1), el = mw ? 26 + az * 0.45 + 9 * (hash2(i, 2) + hash2(i, 5) - 1) : 5 + 55 * hash2(i, 2); return [az, el, 3.4 + 9 * Math.pow(hash2(i, 3), 5) + (i % 41 === 0 ? 9 : 0), hash2(i, 4)]; });
    this.stars = new THREE.Group(); this.root.add(this.stars); this.st = new Glows(this.stars, this.S.map(([az, el, s]) => ({ p: this.dir(az, el, 850), s })), 0.5, true); this.st.mesh.renderOrder = -0.8;
    this.NB = Array.from({ length: 30 }, (_, i) => { const az = -42 + 84 * hash2(i, 61); return [az, 27 + az * 0.45 + 11 * (hash2(i, 62) - 0.5), 130 + 170 * hash2(i, 63), ["#c04ae0", "#3a7af0", "#ff6ab0", "#28b0d8"][i % 4], 0.05 + 0.08 * hash2(i, 64)]; }); this.neb = new Glows(this.stars, this.NB.map(([az, el, s]) => ({ p: this.dir(az, el, 880), s })), 0.5, true); this.neb.mesh.renderOrder = -0.9;
    this.sun = new Glows(this.root, [{ p: this.dir(-13.4, 2.6, 560), s: 260 }, { p: this.dir(-13.4, 2.4, 560), s: 70 }, { p: this.dir(-9, 1.8, 560), s: 120 }], 0.5, true); this.sun.mesh.renderOrder = -0.6;
  }
  private dir(az: number, el: number, D: number) { return new THREE.Vector3(Math.sin(az * DEG) * Math.cos(el * DEG) * D, Math.sin(el * DEG) * D, -Math.cos(az * DEG) * Math.cos(el * DEG) * D); }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const on = shotAt(f).place === "desert"; this.root.visible = on; if (!on) return; const n = nightAt(f), T = (((f % 816) + 816) % 816) / 30; this.root.position.set(cam.position.x, 0, cam.position.z); for (const q of [this.st, this.sun, this.neb]) (q.mat.uniforms.uOff.value as THREE.Vector3).copy(this.root.position); U.uN.value = n; U.uHi.value = hillsAt(f) + 0.4 * n;
    this.cl.update(0.35 * T, this.c.set("#ffffff"), 1 - n); const zm = cam.fov < 15; this.cl2.update(0.35 * T, this.c.set("#ffffff"), zm ? 0 : 0.9 * n); this.cl3.update(0.1 * T, this.c.set("#ffffff"), zm ? 0.92 : 0);
    const zf = Math.pow(cam.fov / 42, 0.75); if (Math.abs(zf - this.z) > 0.01) { this.z = zf; this.S.forEach((q, i) => this.st.pos(i, this.dir(q[0], q[1], 850), q[2] * zf)); }
    this.S.forEach((q, i) => { const tw = 0.62 + 0.38 * cycSin(f, 0.25 * (1 + (i % 5)), q[3]), k = (0.16 + 1.25 * n) * tw * Math.min(1, (q[1] - 3) / 7); this.c.set(i % 5 === 0 ? "#ffdca0" : i % 5 === 1 ? "#a9c8ff" : "#fff4e4"); this.st.col(i, this.c, k); }); this.st.commit(true); this.NB.forEach((q, i) => this.neb.col(i, this.c.set(q[3]), q[4] * (0.25 + 1.5 * n))); this.neb.commit(true);
    const s = sunAt(f); this.sun.col(0, col("#ff9a4a"), 0.8 * s); this.sun.col(1, col("#ffe6a0"), 1.5 * s); this.sun.col(2, col("#ff7a5a"), 0.4 * s); this.sun.commit(s > 0.01);
  }
}
