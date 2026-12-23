// OWNER: lead (sets). THE FAR VIEW of the terrace (NOINK, self-lit): THE SEA (turquoise, small waves, the sun's broken path; the freeze stops it in mid-wave), hazy flat islands, tiny sails, THE SUN (it sinks into the haze in shot 3),
// soft cumulus, first stars.
import * as THREE from "three";
import { hash2, duskAt, sunEl, cycSin, loopT, freezeAt, smooth, hookSide } from "./story";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./my_skit";
import { Glows } from "./my_glow";
import { vn } from "./my_noise";
import { NOISE, FROZEN, FZ } from "./my_mat";
const col = (h: string) => new THREE.Color(h), DEG = Math.PI / 180;
type Peak = [number, number, number];
/** wide low islands [centre az, half width, height] (deg): long lopsided slopes, flat tops, no needles */
const ridge = (az: number, L: Peak[], sd: number) => { let e = -1.2; for (const [c, w, h] of L) { const u = Math.abs(az - c) / w, k = Math.max(0, 1 - Math.pow(u, 2.6)); if (k > 0) e = Math.max(e, h * Math.pow(k, 0.7) * (0.82 + 0.36 * vn(az * 0.9 + sd, sd)) - 0.12); } return e; };
const U = { uD: { value: 0 }, uI: { value: 0 } };
const layer = (D: number, list: Peak[], c: string[], seed: number) => {
  const pos: number[] = [], uv: number[] = [], tp: number[] = [], idx: number[] = [], NX = 480, A0 = -50, A1 = 50; for (let i = 0; i <= NX; i++) { const az = A0 + ((A1 - A0) * i) / NX, e = ridge(az, list, seed); for (const q of [0, 1]) { const el = q ? e : -1.4; pos.push(Math.sin(az * DEG) * D, Math.tan(el * DEG) * D, -Math.cos(az * DEG) * D); uv.push(az, el); tp.push(e); } if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("tp", new THREE.Float32BufferAttribute(tp, 1)); g.setIndex(idx); const u = (h: string) => ({ value: col(h) });
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { ...U, a: u(c[0]), b: u(c[1]), haze: u(c[2]), na: u(c[3]), nb: u(c[4]), nh: u(c[5]), sd: { value: seed } }, vertexShader: "attribute float tp; varying vec2 vU; varying float vT; void main(){ vU = uv; vT = tp; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform float uD, uI, sd; uniform vec3 a, b, haze, na, nb, nh; varying vec2 vU; varying float vT; ${NOISE}
    void main(){ float az = vU.x, e = vU.y, dp = vT - e, f = smoothstep( 0.36, 0.64, gn( vec2( az * 1.6 + dp * 1.1 + sd * 3.0, dp * 0.9 + sd ) ) * 0.7 + gn( vec2( az * 5.0, dp * 3.0 ) ) * 0.3 ); vec3 c = mix( mix( b, a, f ), mix( nb, na, f ), uD ); c = mix( c, mix( vec3( 0.42, 0.68, 0.95 ), vec3( 0.93, 0.98, 1.0 ), f ), uI );
      c = mix( c, mix( vec3( 1.0, 0.92, 0.7 ), vec3( 1.0, 0.7, 0.6 ), uD ), ( 1.0 - smoothstep( 0.0, 0.1, dp ) ) * 0.45 * ( 1.0 - uI ) ); vec3 H = mix( mix( haze, nh, uD ), vec3( 0.78, 0.93, 1.0 ), uI ); c = mix( c, H, 0.92 * ( 1.0 - smoothstep( -0.2, 1.5, e ) ) ); gl_FragColor = vec4( c, 1.0 ); }` });
  const me = new THREE.Mesh(g, m); me.layers.set(NOINK); me.frustumCulled = false; return me;
};
const LK = { uT: { value: 0 }, uD: U.uD, uS: { value: 1 }, uX: { value: 0.13 }, ...FZ };
const seaMat = () => new THREE.ShaderMaterial({ uniforms: LK, fog: false, vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  fragmentShader: `uniform float uT, uD, uS, uX; varying vec3 vW; ${NOISE}\n${FROZEN}
  void main(){ vec2 p = vW.xz; float D = -p.y, d = clamp( ( D - 8.0 ) / 260.0, 0.0, 1.0 ), k = pow( d, 0.42 ), px = length( fwidth( p ) );
    vec3 day = mix( vec3( 0.0, 0.62, 0.62 ), vec3( 0.02, 0.36, 0.72 ), smoothstep( 0.1, 0.75, k ) ); day = mix( day, vec3( 1.0, 0.76, 0.5 ), smoothstep( 0.7, 1.0, k ) * 0.7 ); vec3 ni = mix( vec3( 0.03, 0.16, 0.42 ), vec3( 0.24, 0.2, 0.52 ), smoothstep( 0.0, 0.6, k ) ); ni = mix( ni, vec3( 1.0, 0.46, 0.44 ), smoothstep( 0.6, 1.0, k ) * 0.8 ); vec3 c = mix( day, ni, uD );
    float s = 0.5 + 9.0 / ( 9.0 + D ), w1 = gn( vec2( p.x * 0.5 * s + 0.4 * uT, p.y * 1.5 * s + uT ) ), w2 = gn( vec2( p.x * 1.3 * s - 0.5 * uT, p.y * 3.6 * s - uT ) ), fi = 1.0 - smoothstep( 0.25, 1.2, px ), wv = mix( 0.5, mix( w1, 0.6 * w1 + 0.4 * w2, 0.7 ), fi ); vec2 z = frozenAt( vec3( vW.x, 1.0, vW.z ) );
    c *= 0.84 + 0.32 * wv; float cr = smoothstep( 0.6, 0.69, wv ) * ( 1.0 - 0.6 * k ); c = mix( c, mix( vec3( 0.75, 1.0, 0.95 ), vec3( 0.95, 0.62, 0.72 ), uD ), 0.6 * cr );
    vec3 ice = mix( vec3( 0.24, 0.62, 0.92 ), vec3( 0.84, 0.96, 1.0 ), smoothstep( 0.42, 0.62, wv ) ); ice = mix( ice, vec3( 0.05, 0.34, 0.74 ), 0.6 * ( 1.0 - smoothstep( 0.0, 0.045, abs( w1 - 0.47 ) ) ) * fi ); ice = mix( ice, vec3( 0.82, 0.95, 1.0 ), k * 0.6 ); c = mix( c, ice, z.x ); c += vec3( 0.55, 0.85, 1.0 ) * 0.8 * z.y;
    float gl = smoothstep( 0.52, 0.62, gn( vec2( p.x * 0.7 * s + 3.0, p.y * 2.2 * s - uT ) ) ) * exp( - pow( ( p.x - uX * D ) / ( 0.7 + 0.05 * D ), 2.0 ) ); c += vec3( 1.0, 0.72, 0.34 ) * gl * 0.9 * uS * ( 1.0 - 0.75 * z.x ) * fi; gl_FragColor = vec4( c, 1.0 ); }` });
/** the sun stands here (deg to the right; shot 3 looks further round) */
let SUN_AZ = 7.4;
export class Far {
  root = new THREE.Group(); private sky = new THREE.Group(); private c1: CloudCards; private c2: CloudCards; private sun: THREE.Mesh; private g: Glows; private st: Glows; private S: number[][]; private sails: THREE.Group[] = [];
  constructor() {
    this.root.add(this.sky); this.sky.add(layer(760, [[-9, 12, 2.5], [14, 7, 1.9], [27, 9, 2.8], [-30, 10, 3]], ["#b4b8e6", "#8fa0dc", "#ffd2a0", "#a070b8", "#6c58ac", "#f08a90"], 2), layer(560, [[3.4, 3.6, 1.15], [18.5, 5, 2.1], [-20, 9, 2.4], [33, 6, 1.6]], ["#86a6d8", "#5f86c8", "#ffc890", "#7a58a4", "#483f90", "#e07c94"], 9));
    this.c1 = new CloudCards(this.sky, "myDay", [[-3, 19, 9], [13, 14.5, 8], [24, 21, 14], [-20, 20, 15], [7, 27, 11], [-9, 31, 12], [36, 15, 15]], 900, 0, "#fffdf0", "#ffe8c4", "#ffb49a", "#c88ac8", -0.75); this.c2 = new CloudCards(this.sky, "myDusk", [[13, 8.5, 13], [2, 13, 10], [24, 14, 16], [-20, 18, 18], [8, 21, 9], [-6, 26, 12]], 902, 0, "#ffc09a", "#f07a8c", "#8a4ab0", "#3a3a96", -0.74);
    const disc = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { uH: { value: 0 }, uI: U.uI }, vertexShader: "varying vec2 q; varying float y; void main(){ q = position.xy * 2.0; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }", fragmentShader: "uniform float uH, uI; varying vec2 q; varying float y; void main(){ float r = length( q ); vec3 c = mix( vec3( 1.7, 1.5, 0.95 ), vec3( 1.5, 1.0, 0.4 ), smoothstep( 0.35, 1.0, r ) ); c = mix( c, mix( vec3( 1.6, 0.62, 0.3 ), vec3( 1.5, 0.95, 0.4 ), y + 0.5 ), uH ); c = mix( c, vec3( 1.25, 1.35, 1.4 ), uI ); gl_FragColor = vec4( c, 1.0 - smoothstep( 0.9, 0.98, r ) ); }" });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), disc); this.sun.scale.setScalar(2 * 900 * Math.tan(2.2 * DEG)); this.sun.layers.set(NOINK); this.sun.frustumCulled = false; this.sun.renderOrder = -0.9; this.sky.add(this.sun);
    this.g = new Glows(this.root, [{ p: new THREE.Vector3(), s: 520 }, { p: new THREE.Vector3(), s: 190 }], 0.5, true); this.g.mesh.renderOrder = -0.71;
    this.S = Array.from({ length: 90 }, (_, i) => [-50 + 100 * hash2(i, 1), 15 + 34 * hash2(i, 2), 4 + 7 * Math.pow(hash2(i, 3), 4), hash2(i, 4)]); this.st = new Glows(this.root, this.S.map(([az, el, s]) => ({ p: this.dir(az, el, 850), s })), 0.5, true); this.st.mesh.renderOrder = -0.8;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(2600, 1290, 1, 1), seaMat()); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -5.2, -649); sea.layers.set(NOINK); sea.frustumCulled = false; this.root.add(sea);
    // tiny square-rigged sails
    const wm = new THREE.MeshBasicMaterial({ color: "#fff8ea", fog: false, side: THREE.DoubleSide }), hm = new THREE.MeshBasicMaterial({ color: "#2f56c0", fog: false }); for (const [x, z, s, c] of [[10.5, -92, 1, 0], [30, -150, 1.2, 1], [2.5, -210, 1.2, 0]] as number[][]) { const q = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-1.5, 0.7); sh.lineTo(1.6, 0.7); sh.lineTo(1.1, 3.4); sh.lineTo(-0.9, 3.4); const a = new THREE.Mesh(new THREE.ShapeGeometry(sh), c ? new THREE.MeshBasicMaterial({ color: "#ff8a5c", fog: false, side: THREE.DoubleSide }) : wm), b = new THREE.Mesh(new THREE.BoxGeometry(4, 0.8, 0.6), hm); b.position.y = 0.2; q.add(a, b); q.position.set(x, -5.2, z); q.scale.setScalar(s); q.traverse((o) => { o.layers.set(NOINK); o.frustumCulled = false; }); this.root.add(q); this.sails.push(q); }
  }
  private dir(az: number, el: number, D: number) { return new THREE.Vector3(Math.sin(az * DEG) * Math.cos(el * DEG) * D, Math.sin(el * DEG) * D, -Math.cos(az * DEG) * Math.cos(el * DEG) * D); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    SUN_AZ = id === 3 && !hookSide(f) ? 16.2 : 7.4; const d = duskAt(id, f), T = loopT(f) * 28, e = sunEl(id, f), z = freezeAt(id, f), I = z.r < 0 ? 0 : z.k * smooth((Math.log(Math.max(1, z.r)) - 2) / 2.2), W = col("#ffffff"), hk = hookSide(f); this.sky.position.set(cam.position.x, cam.position.y - 0.3, cam.position.z); for (const q of [this.g, this.st]) (q.mat.uniforms.uOff.value as THREE.Vector3).copy(this.sky.position); U.uD.value = d; U.uI.value = I;
    const g = f % 846, fT = hk && g < 400 && g > 88 ? 88 : f; LK.uT.value = 1.1 * cycSin(fT, 1 / 8) + 0.6 * cycSin(fT, 1 / 16, 0.2); LK.uS.value = smooth((e - 0.5) / 3); LK.uX.value = Math.tan(SUN_AZ * DEG);
    const p = this.dir(SUN_AZ, e, 900); this.sun.position.copy(p); this.sun.lookAt(this.sky.position.clone()); ((this.sun.material as THREE.ShaderMaterial).uniforms.uH.value as number) = smooth((5 - e) / 4); this.g.pos(0, p); this.g.pos(1, p); this.g.col(0, col(I > 0.5 ? "#a8e0ff" : "#ffa850"), 0.62 - 0.3 * d); this.g.col(1, col(I > 0.5 ? "#e8f8ff" : "#ffdf98"), 0.6 * smooth((e + 0.6) / 3)); this.g.commit(true);
    this.c1.update(0.25 * T, W.clone().lerp(col("#cfeaff"), I), 1 - d); this.c2.update(0.25 * T, W, 0.97 * d); this.S.forEach((q, i) => this.st.col(i, W, 0.7 * d * (0.7 + 0.3 * cycSin(f, 0.25 * (1 + (i % 4)), q[3])))); this.st.commit(d > 0.02); this.sails.forEach((q, i) => { q.rotation.z = 0.05 * cycSin(fT, 0.25, i * 0.3); });
  }
}
