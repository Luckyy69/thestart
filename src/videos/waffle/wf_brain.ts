// OWNER: lead (sets). THE BRAIN: a high bright hall of big square panels. WAFFLE-CELL's own square stage, the balcony of the four others, the word on the wall, the counter, the sign CLOSED; the control room with its one flat picture. The light of every jump runs over the panels, square ring after square ring.
import * as THREE from "three";
import { Bat, TRS } from "./wf_bat";
import { cleanMat, dynMat } from "./wf_mat";
import { blk } from "./wf_blk";
import { ramp } from "./wf_skit";
import { outline, card } from "./wf_line";
import { NOINK } from "../bridge/ink";
import { rbox, canvasTex, Dyn } from "./wf_pkit";
import { sign } from "./wf_geo";
import { Glows } from "./wf_glow";
import { untone } from "../bridge/shade";
import { WF_PAL as P, HALL, CTRL, HB, WALLZ, HSIGN, COUNT, CONS, SIGN, WORD, HYAW, RINGS, RING_V, BEAT, shotAt, fireAt, signAt, countAt, closedAt, crackAt, placeOf, poseAt, FPS, smooth, cycSin } from "./story";
const INK = "#160c2c";
const flat = (w: number, h: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.layers.set(NOINK); return o; };
/** a wall of big soft squares; the rings of light start at c (panel units) */
const panels = (w: number, h: number, t: number, lo: string, hi: string, lit: string) => { const c = (s: string) => { const q = new THREE.Color(); untone(s, q); return { value: q }; };
  return new THREE.ShaderMaterial({ uniforms: { n: { value: new THREE.Vector2(w / t, h / t) }, c: { value: new THREE.Vector2(w / t / 2, 0) }, r: { value: RINGS.map(() => -9) }, a: c(lo), b: c(hi), l: c(lit), base: { value: 0 }, amp: { value: 1 }, dim: { value: 1 } },
    vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `uniform vec2 n, c; uniform float r[${RINGS.length}]; uniform vec3 a, b, l; uniform float base, amp, dim; varying vec2 q; float sq( vec2 p, float s, float k ){ vec2 d = abs( p ) - s + k; return length( max( d, 0.0 ) ) + min( max( d.x, d.y ), 0.0 ) - k; }
      void main(){ vec2 u = q * n, i = floor( u ), p = fract( u ) - 0.5; vec2 d2 = abs( i + 0.5 - c ); float d = max( d2.x, d2.y ), g = 0.0; for ( int k = 0; k < ${RINGS.length}; k++ ) { float x = r[k] - d; g = max( g, step( -8.0, r[k] ) * smoothstep( -0.8, 0.1, x ) * exp( -max( 0.0, x ) * 0.8 ) ); }
        g *= amp; float s = sq( p, 0.42, 0.1 ), w = fwidth( u.x ) * 1.2; vec3 wall = mix( a * 0.55, a * 0.8, q.y ), pan = mix( a, b, 0.25 + 0.75 * q.y ) * ( 0.94 + 0.12 * mod( i.x + i.y, 2.0 ) ); pan = mix( pan, l, clamp( base + g, 0.0, 1.0 ) * 0.9 ); vec3 col = mix( pan, wall + l * 0.12 * g, smoothstep( -w, w, s ) ); col = mix( col, a * 0.18, ( 1.0 - smoothstep( 0.012, 0.012 + w, abs( s ) ) ) * 0.9 ); gl_FragColor = vec4( col * dim, 1.0 ); }` }); };
export class Hall {
  root = new THREE.Group(); private wall: THREE.ShaderMaterial; private lamp: THREE.MeshLambertMaterial; private tiles: THREE.MeshBasicMaterial[] = []; private cnt = new Dyn(420, 420); private closed = new THREE.Group(); private halo: Glows; private flo: THREE.ShaderMaterial;
  constructor() {
    const R = this.root, M = cleanMat(); R.position.set(...HALL);
    this.wall = panels(9.6, 7.2, 0.8, "#1a7a8c", "#2fb8b4", "#ffd35a"); const W = flat(9.6, 7.2, this.wall); W.position.set(0, 3.6, WALLZ); R.add(W); for (const s of [-1, 1]) { const m = flat(9.6, 7.2, this.wall); m.position.set(s * 3.4, 3.6, WALLZ + 4.8); m.rotation.y = (-s * Math.PI) / 2; R.add(m); }
    this.flo = panels(14, 14, 1.4, "#0f5a70", "#17798a", "#45d2c6"); const F = flat(14, 14, this.flo); F.rotation.x = -Math.PI / 2; F.position.set(0, -0.16, 1.2); R.add(F); const sh = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.42, color: "#04202c" })); sh.rotation.x = -Math.PI / 2; sh.position.set(0, -0.155, 1.2); sh.receiveShadow = true; sh.layers.set(NOINK); R.add(sh);
    // the balcony
    { const b = new Bat(), w = HB.w / 2; blk(b, -w, w, -0.2, HB.y - 0.1, WALLZ - 0.1, HB.z, ["#e85a4c", "#ff8a74"], 0.04, M, 4); blk(b, -w - 0.08, w + 0.08, HB.y - 0.16, HB.y, WALLZ - 0.1, HB.z + 0.08, "#fff0c8", 0.04, M, 4); blk(b, -w - 0.08, w + 0.08, -0.2, 0.16, WALLZ, HB.z + 0.12, "#fff0c8", 0.04, M, 4); outline(b.build(R, true), 0.004); }
    // the stage
    { const b = new Bat(); blk(b, -0.78, 0.78, -0.18, -0.03, -0.62, 0.66, ["#5a2378", "#7a34a0"], 0.04, M, 4); outline(b.build(R, true), 0.004); this.lamp = dynMat("#ffcf5a"); const q = new THREE.Mesh(rbox(1.34, 0.06, 1.06, 0.025, 4), this.lamp); q.position.set(0, -0.031, 0.02); q.receiveShadow = true; R.add(q); outline([q], 0.003); }
    // the word on the wall and the counter
    { const g = new THREE.Group(), b = new Bat(), s = HSIGN.s; blk(b, -SIGN.w / 2, SIGN.w / 2, -SIGN.h / 2, SIGN.h / 2, -0.2, 0.06, [P.plumDk, P.plum], 0.1, M, 4); outline(b.build(g, false), 0.004); [...WORD].forEach((ch, i) => { const T = canvasTex("wfHT" + ch, 300, 300, (c) => { c.beginPath(); c.roundRect(6, 6, 288, 288, 30); c.fillStyle = "#ffc62a"; c.fill(); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); sign(c, ch, 150, 164, 250, "#3a1052", INK, 0, 236); }), m = new THREE.MeshBasicMaterial({ map: T, transparent: true, fog: false }), o = flat(SIGN.tile, SIGN.tile, m); o.position.set((i - 2.5) * SIGN.pitch, 0, 0.075); g.add(o); this.tiles.push(m); }); g.scale.setScalar(s); g.position.set(HSIGN.x, HSIGN.y, WALLZ + 0.14); R.add(g);
      const c = new THREE.Group(), d = new Bat(), z = COUNT.s; blk(d, -z / 2, z / 2, -z / 2, z / 2, -0.1, 0.05, ["#e85a4c", "#ff8a74"], 0.05, M, 4); outline(d.build(c, false), 0.004); const m = flat(z * 0.86, z * 0.86, new THREE.MeshBasicMaterial({ map: this.cnt.tex, transparent: true, fog: false })); m.position.z = 0.058; c.add(m); c.position.set(COUNT.x, COUNT.y, WALLZ + 0.14); R.add(c); }
    // CLOSED
    { const b = new Bat(), g = this.closed; blk(b, -0.72, 0.72, 0, 1.12, -0.09, 0, ["#d8483c", "#ff7a66"], 0.05, M, 4); outline(b.build(g, true), 0.003); const m = new THREE.Mesh(card(1.32, 0.5, 0.06), new THREE.MeshBasicMaterial({ map: canvasTex("wfClosed", 1320, 500, (c) => { c.fillStyle = "#fff6e0"; c.fillRect(0, 0, 1320, 500); c.lineWidth = 22; c.strokeStyle = INK; c.beginPath(); c.roundRect(11, 11, 1298, 478, 50); c.stroke(); sign(c, "CLOSED", 660, 268, 292, "#c42a3a", INK, 0, 1180); }), fog: false })); { const p = m.geometry.getAttribute("position"), uv = m.geometry.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 1.32 + 0.5, p.getY(i) / 0.5 + 0.5); } m.position.set(0, 0.8, 0.006); m.layers.set(NOINK); g.add(m); g.rotation.order = "YXZ"; g.rotation.y = (HYAW * Math.PI) / 180; g.position.set(-0.52 * Math.sin(g.rotation.y), -0.02, -0.52 * Math.cos(g.rotation.y)); R.add(g); }
    this.halo = new Glows(R, [{ p: new THREE.Vector3(), s: 3.2, bias: -0.45 }], 0.2, true); void ramp; void TRS;
  }
  update(f: number) {
    const id = shotAt(f).id, k = fireAt(f), s = signAt(f), rd = 1 - 0.0 * k; this.wall.uniforms.r.value = this.flo.uniforms.r.value = RINGS.map((F) => (f < F || f > F + 40 || (F < 600) !== (f < 600) ? -9 : (f - F) * RING_V)); (this.wall.uniforms.c.value as THREE.Vector2).set(6, 0.5); (this.flo.uniforms.c.value as THREE.Vector2).set(5, 5.86);
    // (the fast jumps: a steady warm room with soft ripples, never a flashing wall)
    this.wall.uniforms.base.value = id === 12 ? 0.34 * smooth((f - 388) / 8) : 0; this.wall.uniforms.amp.value = this.flo.uniforms.amp.value = id === 12 ? 0.4 : 1;
    const tired = id === 14 ? 1 : id === 13 ? smooth((f - BEAT.tired) / 14) : id === 18 ? 1 - smooth((f - BEAT.awake + 3) / 5) : 0; this.wall.uniforms.dim.value = this.flo.uniforms.dim.value = (1 - 0.42 * tired) * rd;
    this.lamp.color.set("#c9a45a").lerp(new THREE.Color("#ffd35a"), Math.min(1, k)); this.lamp.emissive.set("#ffb030").multiplyScalar(0.55 * k); for (const m of this.tiles) m.color.setScalar(0.62 + 0.55 * s); const n = countAt(f);
    this.cnt.set(String(n), (g) => { g.beginPath(); g.roundRect(8, 8, 404, 404, 44); g.fillStyle = "#fff6e0"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); sign(g, String(n), 210, 224, 280, "#5a2378", INK, 0, 350); });
    const c = closedAt(f); this.closed.visible = c > 0.02; this.closed.rotation.x = (-Math.PI / 2) * (1 - c);
    const p = placeOf("wc", f); if (p) { const o = poseAt("wc", f / FPS); this.halo.pos(0, new THREE.Vector3(p[0], p[1] + 0.32 + o.hop, p[2]), 2.6 + 0.6 * k); this.halo.col(0, new THREE.Color("#ffb23a"), 0.55 * k); } this.halo.commit(!!p && k > 0.04);
  }
}
/** the picture on the wall of the control room: a square happy face; then: tick, one neat little crack */
const facePic = (g: CanvasRenderingContext2D, k: number) => { const S = 800; g.fillStyle = "#fff6e0"; g.fillRect(0, 0, S, S); g.fillStyle = "#ffd23c"; g.beginPath(); g.roundRect(90, 90, 620, 620, 110); g.fill(); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineCap = "round"; g.lineJoin = "round"; for (const s of [-1, 1]) { g.fillStyle = INK; g.beginPath(); g.ellipse(400 + s * 125, 350, 34, 48, 0, 0, 7); g.fill(); g.fillStyle = "#ff9a5a"; g.beginPath(); g.ellipse(400 + s * 205, 460, 52, 34, 0, 0, 7); g.fill(); } g.lineWidth = 26; g.beginPath(); if (k < 0.5) g.arc(400, 420, 130, 0.16 * Math.PI, 0.84 * Math.PI); else { g.moveTo(300, 540); g.lineTo(500, 540); } g.stroke();
  if (k > 0.01) { const Z: [number, number][] = [[700, 120], [630, 190], [668, 236], [596, 286], [628, 332], [570, 372]], n = 1 + (Z.length - 1) * Math.min(1, k); g.lineWidth = 15; g.beginPath(); g.moveTo(...Z[0]); for (let i = 1; i < Z.length; i++) { const u = Math.min(1, n - i); if (u <= 0) break; g.lineTo(Z[i - 1][0] + (Z[i][0] - Z[i - 1][0]) * u, Z[i - 1][1] + (Z[i][1] - Z[i - 1][1]) * u); } g.stroke(); } };
export class Ctrl {
  root = new THREE.Group(); private wall: THREE.ShaderMaterial; private pic = new Dyn(800, 800); private pg = new THREE.Group(); private btn: THREE.MeshLambertMaterial[] = [];
  constructor() {
    const R = this.root, M = cleanMat(); R.position.set(...CTRL); this.wall = panels(9.6, 7.2, 0.8, "#1a7a8c", "#2fb8b4", "#ffd35a"); const W = flat(9.6, 7.2, this.wall); W.position.set(0, 3.0, -1.5); R.add(W);
    { const b = new Bat(); blk(b, -1.0, 1.0, -1.0, 1.0, -0.14, 0, [P.plumDk, P.plum], 0.08, M, 4); outline(b.build(this.pg, true), 0.004); const m = new THREE.Mesh(card(1.8, 1.8, 0.08), new THREE.MeshBasicMaterial({ map: this.pic.tex, fog: false })), p = m.geometry.getAttribute("position"), uv = m.geometry.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 1.8 + 0.5, p.getY(i) / 1.8 + 0.5); m.position.z = 0.012; m.layers.set(NOINK); this.pg.add(m); this.pg.position.set(0, 2.62, -1.34); R.add(this.pg); }
    // the desk: broad and plain, one row of big square lamps
    { const b = new Bat(), y = CONS.y; blk(b, -2.2, 2.2, -2.2, y - 0.06, -0.8, CONS.z, ["#d8483c", "#ff8a74"], 0.05, M, 4); blk(b, -2.25, 2.25, y - 0.1, y, -0.85, CONS.z + 0.06, "#fff0c8", 0.04, M, 4); outline(b.build(R, true), 0.004); const C = ["#ffd23c", "#5fdcc0", "#ffd23c", "#7ab8ff", "#ffd23c"]; for (let i = 0; i < 5; i++) { const m = dynMat(C[i]), q = new THREE.Mesh(rbox(0.3, 0.2, 0.05, 0.03, 4), m); q.position.set((i - 2) * 0.485, y - 0.26, CONS.z + 0.02); R.add(q); outline([q], 0.003); this.btn.push(m); } }
  }
  update(f: number) { const k = crackAt(f); this.pic.set(k.toFixed(2), (g) => facePic(g, k)); this.wall.uniforms.r.value = RINGS.map(() => -9); const e = f - BEAT.crack; this.pg.rotation.z = e < 0 ? 0 : -0.045 + 0.05 * Math.exp(-e / 5) * Math.cos(e * 0.9); this.btn.forEach((m, i) => m.emissive.copy(m.color).multiplyScalar(e < 0 ? 0.35 : 0.12 + 0.3 * Math.max(0, cycSin(f, 1.5, i * 0.21)))); }
}
