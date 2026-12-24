// OWNER: lead (sets). THE ALARM CITY under its flat turquoise roof: more than a thousand square alarm boxes in steep terraces, each with one square lamp and two eyes; the gate with its flat sign; its one big hatch slides away sideways. LAYERS = the same place cut open from the side.
// The boxes are drawn by their own shader: ink edges, eyes, lids and lamps are functions, so every line stays clean at every size (no ink pass, no textures).
import * as THREE from "three";
import { Bat } from "./pc_bat";
import { cleanMat } from "./pc_mat";
import { canvasTex } from "./pc_pkit";
import { blk } from "./pc_blk";
import { sign } from "./pc_geo";
import { mixH } from "./pc_skit";
import { outline } from "./pc_line";
import { NOINK } from "../bridge/ink";
import { Sheet3 } from "./pc_sheet";
import { CITY, LAYERS, BEAT, hash2, HAT, clamp01, wakeAt, lampAt, hatchAt, layerAt, smooth, k1, win } from "./story";
const BOX_VS = `attribute vec3 iCol; attribute vec3 iK; varying vec3 vCol; varying vec3 vK; varying vec2 vU; varying vec3 vN; varying float vD; varying float vX; uniform float uT; uniform float uS; uniform float uUp; void main(){ vCol = iCol; vK = iK; vU = uv; vN = normal; vec3 P = position; float br = 0.03 * sin( uT * 0.115 + instanceMatrix[3].x * 1.9 + instanceMatrix[3].z * 1.3 ); P.y += uS * br * ( uUp > 0.5 ? 1.0 : ( position.y / uS + 0.5 ) ); vec4 mv = modelViewMatrix * instanceMatrix * vec4( P, 1.0 );    vD = -mv.z; vX = instanceMatrix[3].x + position.x; gl_Position = projectionMatrix * mv; }`;
const BOX_FS = `uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uFace; uniform float uHot; varying vec3 vCol; varying vec3 vK; varying vec2 vU; varying vec3 vN; varying float vD; varying float vX; uniform vec2 uSw;
float aa( float d, float w ){ return smoothstep( -w, w, d ); }
void main(){ vec3 ink = vec3( 0.004, 0.002, 0.012 ); float px = max( fwidth( vU.x ), fwidth( vU.y ) ) * 0.75 + 1e-5; float sh = vN.y > 0.5 ? 1.22 : vN.z > 0.5 ? mix( 0.72, 1.06, vU.y ) : 0.5; vec3 c = vCol * sh * uTint;
  if ( uFace > 0.5 && vN.z > 0.5 ) { float o = vK.x; vec2 L = vec2( vK.y, vK.z ); vec3 lid = c * 0.62;
    float big = 1.0 + 0.16 * smoothstep( 0.6, 1.0, o );
    for ( int s = 0; s < 2; s++ ) { vec2 q = vU - vec2( s == 0 ? 0.3 : 0.7, 0.56 ); float r = 0.158 * big, d = length( q ), w = 0.024;
      if ( o < 0.05 ) { float y = q.y + 0.02 + 0.055 * ( 1.0 - q.x * q.x / ( r * r ) ); float k = 1.0 - aa( abs( y ) - w * 0.9, px ); k *= 1.0 - aa( abs( q.x ) - r, px ); c = mix( c, ink, k ); }
      else { float ly = r * ( 2.0 * o - 1.0 ); vec3 e = vec3( 1.0, 0.98, 0.92 ); float pr = mix( 0.085, 0.066, smoothstep( 0.6, 1.0, o ) ); vec2 pq = q - L * ( r - pr ) * 0.8; e = mix( e, ink * 2.0, 1.0 - aa( length( pq ) - pr, px ) ); e = mix( e, vec3( 1.0 ), 1.0 - aa( length( pq + vec2( 0.026, -0.03 ) ) - 0.024, px ) );
        e = mix( e, lid, aa( q.y - ly, px ) ); e = mix( e, ink, ( 1.0 - aa( abs( q.y - ly ) - w * 0.7, px ) ) * step( o, 0.97 ) ); c = mix( c, e, 1.0 - aa( d - r, px ) ); c = mix( c, ink, 1.0 - aa( abs( d - r ) - w * 0.72, px ) ); } }
    vec2 m = vU - vec2( 0.5, 0.25 ); float mo = smoothstep( 0.6, 1.0, o ); float md = mix( max( abs( m.x ) - 0.075, abs( m.y ) - 0.016 ), max( abs( m.x ), abs( m.y ) ) - 0.05, mo ); c = mix( c, ink, 1.0 - aa( md, px ) ); }
  if ( uFace < 0.5 ) c = vCol * ( 0.55 + 0.45 * sh ) * mix( uTint, vec3( 1.0 ), min( 1.0, vK.x ) ) * ( 1.0 + uHot * vK.x );
  float ed = min( min( vU.x, 1.0 - vU.x ), min( vU.y, 1.0 - vU.y ) ), ew = uFace > 0.5 ? 0.03 : 0.07; c = mix( ink, c, aa( ed - max( ew, 0.0 ), px ) );
  float fg = smoothstep( uFr.x, uFr.y, vD ); c = mix( c, uFog, fg ); if ( uSw.y > 0.5 ) c *= mix( vec3( 0.22, 0.2, 0.42 ), vec3( 1.0 ), smoothstep( 0.15, -0.5, vX - uSw.x ) );     gl_FragColor = vec4( c, 1.0 ); }`;
const HUE = ["#3d5cf0", "#6a48e8", "#2a94d8", "#9a40d8"];
type Cell = { p: [number, number, number]; r: number; h: number };
/** a crowd of boxes: s = the edge of a box (m) */
class Boxes {
  b: THREE.InstancedMesh; l: THREE.InstancedMesh; private kb: THREE.InstancedBufferAttribute; private kl: THREE.InstancedBufferAttribute; private cl: THREE.InstancedBufferAttribute; mb: THREE.ShaderMaterial; ml: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, public cells: Cell[], s: number) {
    const n = cells.length, mk = (face: number) => new THREE.ShaderMaterial({ vertexShader: BOX_VS, fragmentShader: BOX_FS, uniforms: { uTint: { value: new THREE.Vector3(1, 1, 1) }, uFog: { value: new THREE.Color("#2a1766") }, uFr: { value: new THREE.Vector2(20, 60) }, uFace: { value: face }, uSw: { value: new THREE.Vector2() }, uHot: { value: 1.2 }, uT: { value: 0 }, uS: { value: s }, uUp: { value: face > 0.5 ? 0 : 1 } } }), M = new THREE.Matrix4(), c = new THREE.Color();
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, dy: number) => { const o = new THREE.InstancedMesh(g, m, n), col = new Float32Array(n * 3); cells.forEach((q, i) => { M.makeTranslation(q.p[0], q.p[1] + dy, q.p[2]); o.setMatrixAt(i, M); c.set(HUE[q.h % 4]); col.set([c.r, c.g, c.b], i * 3); }); const ic = new THREE.InstancedBufferAttribute(col, 3), ik = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute("iCol", ic); g.setAttribute("iK", ik); o.frustumCulled = false; o.layers.set(NOINK); parent.add(o); return { o, ic, ik }; };
    this.mb = mk(1); this.ml = mk(0); const a = mesh(new THREE.BoxGeometry(s, s, s), this.mb, s / 2), d = mesh(new THREE.BoxGeometry(s * 0.46, s * 0.24, s * 0.46), this.ml, s * 1.12); this.b = a.o; this.l = d.o; this.kb = a.ik; this.kl = d.ik; this.cl = d.ic;
  }
  /** wake(cell, i) 0..1, look, lamp 0..1 */
  set(wake: (q: Cell, i: number) => number, look: (q: Cell, i: number) => [number, number], lamp: (q: Cell, i: number) => number, tint: [number, number, number], fog: string, fr: [number, number], f: number, sweep?: number) {
    const off = new THREE.Color("#7a2440"), on = new THREE.Color("#ff4a2a"), hot = new THREE.Color("#ffe25a"), c = new THREE.Color(); this.cells.forEach((q, i) => { const [x, y] = look(q, i), k = lamp(q, i); this.kb.setXYZ(i, wake(q, i), x, y); this.kl.setXYZ(i, k, 0, 0); if (k < 0.5) c.lerpColors(off, on, k * 2); else c.lerpColors(on, hot, (k - 0.5) * 2); this.cl.setXYZ(i, c.r, c.g, c.b); }); this.kb.needsUpdate = this.kl.needsUpdate = this.cl.needsUpdate = true;
    for (const m of [this.mb, this.ml]) { (m.uniforms.uTint.value as THREE.Vector3).set(...tint); (m.uniforms.uFog.value as THREE.Color).set(fog); (m.uniforms.uFr.value as THREE.Vector2).set(...fr); m.uniforms.uT.value = f; (m.uniforms.uSw.value as THREE.Vector2).set(sweep ?? 0, sweep === undefined ? 0 : 1); }
  }
}
export const ROWS = 24, COLS = 33, STEP = { x: 0.43, y: 0.3, z: 0.46 };
export class City {
  root = new THREE.Group(); private bx: Boxes; private gate = new THREE.Group(); private roof = new THREE.Group(); private hatch = new THREE.Group(); private sheet: Sheet3;
  constructor() {
    const R = this.root, b = new Bat(); R.position.set(...CITY); const cells: Cell[] = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cells.push({ p: [(c - (COLS - 1) / 2) * STEP.x, r * STEP.y, -r * STEP.z], r, h: (r * 3 + c * (r % 2 ? 1 : 3)) % 4 }); this.bx = new Boxes(R, cells, 0.36);
    // the steps under them, the square in front, the two walls
    for (let r = 0; r < ROWS; r++) blk(b, -9, 9, -1, r * STEP.y, -r * STEP.z - 0.23, -r * STEP.z + 0.23, r % 2 ? ["#2a1670", "#4a2a9a"] : ["#24125e", "#42248e"], 0.004, cleanMat(), 1); blk(b, -9, 9, -1, -0.001, 0.2, 9, ["#2a1670", "#4a2a9a"], 0.01); blk(b, -1.1, 1.1, -0.9, 0.004, 0.42, 9, ["#4a2aa8", "#6a48c8"], 0.004); blk(b, -9, 9, -1, 9, -ROWS * STEP.z - 1, -ROWS * STEP.z - 0.2, ["#3a1c86", "#8a3ab0"], 0.02); b.build(R, false, NOINK);
    // the gate
    { const g = new Bat(), z = 3.4, W: [string, string] = ["#c23a72", "#ff7a6a"]; for (const s of [-1, 1]) { blk(g, s * 1.42, s * 2.0, 0, 2.62, z - 0.5, z, W, 0.04, cleanMat(), 4); blk(g, s * 2.0, s * 5, 0, 1.9, z - 0.45, z - 0.1, ["#8a2a86", "#c04a8a"], 0.03); blk(g, s * 1.36, s * 2.06, 0, 0.26, z - 0.55, z + 0.08, "#ffd23c", 0.03); } blk(g, -2.1, 2.1, 2.5, 2.7, z - 0.55, z + 0.06, "#ffd23c", 0.03); blk(g, -1.72, 1.72, 2.66, 3.42, z - 0.4, z + 0.02, "#fff6e0", 0.05, cleanMat(), 4); outline(g.build(this.gate, true), 0.006);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.62), new THREE.MeshBasicMaterial({ map: canvasTex("pcFinger", 1650, 310, (c) => { c.fillStyle = "#2f3fd0"; c.beginPath(); c.roundRect(0, 0, 1650, 310, 44); c.fill(); sign(c, "FINGERTIP", 825, 168, 262, "#ffffff", "#140a34", 0.15, 1500); }), transparent: true, fog: false })); m.position.set(0, 3.04, z + 0.028); m.layers.set(NOINK); this.gate.add(m); R.add(this.gate); }
    // THE ROOF lies over the terraces like a big flat lid (its slope = theirs): a calm petrol surround, in it ONE square hatch of turquoise panels in a mustard frame that slides away sideways in one piece
    { const G = this.roof, H = this.hatch, s = new Bat(), X = HAT.x, Z = HAT.z; blk(s, -30, -X, -0.3, 0, -30, 30, ["#1a3a78", "#24508e"], 0.01); blk(s, X, 30, -0.3, 0, -30, 30, ["#1a3a78", "#24508e"], 0.01); blk(s, -X, X, -0.3, 0, -30, -Z, ["#1a3a78", "#24508e"], 0.01); blk(s, -X, X, -0.3, 0, Z, 30, ["#1a3a78", "#24508e"], 0.01); for (const z of [-Z - 0.3, Z + 0.12]) blk(s, -X - 0.3, 30, 0, 0.09, z, z + 0.18, ["#d8901c", "#ffcf3a"], 0.02); outline(s.build(G, true), 0.012);
      const h = new Bat(), N = 4, fr = 0.26; blk(h, -X - 0.1, X + 0.1, 0.1, 0.26, -Z - 0.1, Z + 0.1, ["#d8901c", "#ffcf3a"], 0.03); for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) { const w = (2 * X - fr) / N, d = (2 * Z - fr) / N, x0 = -X + fr / 2 + i * w, z0 = -Z + fr / 2 + k * d; blk(h, x0 + 0.05, x0 + w - 0.05, 0.2, 0.34, z0 + 0.05, z0 + d - 0.05, (i + k) % 2 ? ["#128a98", "#27b4b4"] : ["#1a9ea6", "#48d0c4"], 0.04, cleanMat(), 3); } outline(h.build(H, true), 0.012); G.add(H); G.position.set(0, HAT.r * STEP.y + 0.62 + 0.838 * 0.1, -HAT.r * STEP.z + 0.35); G.rotation.x = 0.578; R.add(G); }
    this.sheet = new Sheet3(this.roof, 1.15, 1.6, 0.32); this.sheet.g.rotation.order = "YXZ";
  }
  update(id: number, f: number) {
    const o = hatchAt(f); this.gate.visible = id === 10; this.roof.visible = id === 13; this.hatch.position.x = o;
    this.sheet.g.visible = id === 13 && f < 387; if (this.sheet.g.visible) { const u = Math.pow(clamp01((f - BEAT.sheetOff) / 9), 1.6); this.sheet.g.position.set(-0.6 + 5.4 * u, 0.345 + 7 * u, 0.5 - 1.5 * u); this.sheet.g.rotation.set(-0.35, 0.5, 0.35 * u); this.sheet.s.pose((v) => 0.35 * u * v); }
    const op = id === 14 ? 1 : id === 13 ? 1 : 0, tint: [number, number, number] = [0.92 + 0.4 * op, 0.8 + 0.48 * op, 1.08 + 0.12 * op], fog = "#" + (id === 14 ? "ffd890" : "2a1766");
    this.bx.set((q, i) => { const w = id === 13 ? smooth((o - HAT.x - 0.35 - q.p[0]) / 1.3) : wakeAt(f, q.r); if (w > 0.02) return w; const h = hash2(i, 3); if (id === 11 && q.r === 0 && Math.abs(q.p[0] - 0.43) < 0.1) return 0.42 * win(f, 283, 298, 2, 4); return h > 0.8 ? 0.0 : h > 0.6 ? 0.22 * win(f, BEAT.peek + 10 * hash2(i, 5), 328, 3, 3) : 0; }, (q, i) => (id === 14 ? [0.0, k1(f, [[400, 0.5], [405, 0.1]])] : [id === 13 ? 0 : 0.6 * (hash2(i, 7) - 0.5) * 2, id === 13 ? 0.6 : 0]), (q) => (id === 13 ? 0.5 * smooth((o - HAT.x - 0.35 - q.p[0]) / 1.3) : lampAt(f, q.r)), tint, fog, id === 14 ? [14, 60] : id === 11 ? [9, 30] : id === 13 ? [60, 200] : [12, 34], f, id === 13 ? o - HAT.x : undefined);
  }
}
/** THE CUT FROM THE SIDE: broad clean layers, the city far below, one thin sheet a hair's breadth deep */
export class Layers {
  root = new THREE.Group(); private bx: Boxes; private sheet: Sheet3;
  constructor() {
    const R = this.root, b = new Bat(), X = 4; R.position.set(...LAYERS); const L: [number, number, string, string][] = [[1.42, 1.76, "#1a9ea6", "#48d0c4"], [1.14, 1.42, "#e0a01c", "#ffd23c"], [0.9, 1.14, "#5a2a86", "#7a42a8"]]; for (const [y0, y1, c0, c1] of L) blk(b, -X, X, y0, y1, -3, 0, [c0, c1], 0.005); blk(b, -X, X, -0.62, 0.0, -3, 0, ["#3a1c86", "#5a34b0"], 0.005); blk(b, -X, X, -1.6, -0.62, -3, 0.0, ["#24125e", "#33187a"], 0.005); outline(b.build(R, false), 0.004); { const w = new Bat(); blk(w, -X, X, 0, 0.9, -3, -1.6, ["#2a1766", "#4a2a9a"], 0.002); for (let r = 0; r < 3; r++) blk(w, -X, X, 0, 0.2 * r, -0.24 - 0.4 * r - 0.2, -0.24 - 0.4 * r + 0.2, "#33187a", 0.002); w.build(R, false, NOINK); }
    const cells: Cell[] = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 21; c++) cells.push({ p: [(c - 10) * 0.35 + (r % 2 ? 0.0 : 0.0), 0.2 * r, -0.24 - 0.4 * r], r, h: (r * 3 + c * (r % 2 ? 1 : 3)) % 4 }); this.bx = new Boxes(R, cells, 0.3);
    this.sheet = new Sheet3(R, 0.72, 0.62, 0.16); void mixH; void ROWS;
  }
  update(f: number) { const l = layerAt(f); this.sheet.g.position.set(0.3, 1.76 + l.y, -0.32); this.sheet.g.rotation.set(0, 0.42, 0); this.sheet.s.pose((v) => l.bend * v * v); this.bx.set((q, i) => (hash2(i, 9) > 0.86 ? 0.2 * win(f, 344 + 6 * hash2(i, 2), 372, 3, 4) : 0), () => [0, 0.6], () => 0, [0.95, 0.85, 1.05], "#2a1766", [20, 60], f); }
}
