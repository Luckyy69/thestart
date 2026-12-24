// OWNER: lead (sets). THE LABORATORY of the little tasks (lemon + sky blue, bright and airy): one long broad desk, on its front three little pictures of 3 x 3 tiles that slide home by themselves; the BLIND with the STOP sign; three square lamps;
//   the scientist's own wall with ONE crooked tile; the dark waiting room with the low wall.
import * as THREE from "three";
import { Bat, TRS } from "./cl_bat";
import { blk } from "./cl_blk";
import { cleanMat, texMat } from "./cl_mat";
import { outline } from "./cl_line";
import { NOINK } from "../bridge/ink";
import { picTex, wordTex, cell } from "./cl_art";
import { canvasTex } from "./cl_pkit";
import { Glows } from "./cl_glow";
import { LAB, DESK, PIC, LWALL, TASKS, WAIT, CROOK, BEAT, taskAt, blindAt, lampsAt, crookAt, labDim, shotAt, smooth, clamp01 } from "./story";
const INK = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false });
const flat = (w: number, h: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.layers.set(NOINK); return o; };
const TOPY = DESK.y - 0.075;
/** a painted cell that is cut off above the desk's lip (it comes out from under it) */
const cutMat = (map: THREE.Texture) => new THREE.ShaderMaterial({ uniforms: { m: { value: map }, yT: { value: TOPY }, k: { value: 1 } }, vertexShader: "varying vec2 q; varying float y; void main(){ q = uv; vec4 w = modelMatrix * vec4( position, 1.0 ); y = w.y; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: "uniform sampler2D m; uniform float yT, k; varying vec2 q; varying float y; void main(){ if ( y > yT ) discard; gl_FragColor = vec4( texture2D( m, q ).rgb * k, 1.0 ); }" });
const cutInk = () => new THREE.ShaderMaterial({ uniforms: { yT: { value: TOPY } }, vertexShader: "varying float y; void main(){ vec4 w = modelMatrix * vec4( position, 1.0 ); y = w.y; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: "uniform float yT; varying float y; void main(){ if ( y > yT ) discard; gl_FragColor = vec4( 0.0016, 0.0012, 0.0026, 1.0 ); }" });
/** the big calm squares of the back wall */
const tiles = (key: string, a: string, b: string, line: string) => canvasTex("clLab" + key, 1024, 512, (g) => { g.fillStyle = a; g.fillRect(0, 0, 1024, 512); g.fillStyle = b; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 128, j * 128, 128, 128); g.fillStyle = line; for (let i = 0; i < 8; i++) g.fillRect(i * 128 - 3, 0, 6, 512); for (let j = 0; j < 4; j++) g.fillRect(0, j * 128 - 3, 1024, 6); });
/** outside: the same sky, the same calm clouds */
const winTex = () => canvasTex("clWin", 690, 580, (g) => { const q = g.createLinearGradient(0, 0, 0, 580); q.addColorStop(0, "#7a8af0"); q.addColorStop(0.55, "#ffb0b8"); q.addColorStop(1, "#ffe0a8"); g.fillStyle = q; g.fillRect(0, 0, 690, 580); g.fillStyle = "#fff0e0"; for (const [x, y, r] of [[60, 540, 110], [210, 500, 130], [380, 540, 120], [540, 480, 130], [680, 540, 110]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
const nightTex = () => canvasTex("clNight", 504, 432, (g) => { const q = g.createLinearGradient(0, 0, 0, 432); q.addColorStop(0, "#3a3ac0"); q.addColorStop(1, "#8a7af0"); g.fillStyle = q; g.fillRect(0, 0, 504, 432); g.fillStyle = "#fff2c8"; g.beginPath(); g.arc(330, 150, 78, 0, 7); g.fill(); g.fillStyle = "#b8b4ff"; for (const [x, y, r] of [[40, 420, 90], [170, 400, 100], [320, 430, 100], [470, 410, 90]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
export class Lab {
  root = new THREE.Group(); private main = new THREE.Group(); private wait = new THREE.Group(); private slide: THREE.Group[][] = []; private pm: THREE.ShaderMaterial[] = []; private blind = new THREE.Group(); private lampM: THREE.MeshBasicMaterial[] = []; private lampG: Glows; private crook = new THREE.Group(); private door = new THREE.Group(); private stop!: THREE.Mesh; private stopM!: THREE.ShaderMaterial; private stopY = 0; private stopH = 1; private win: THREE.MeshBasicMaterial; private gap = new THREE.MeshBasicMaterial({ color: "#ffd23c", fog: false });
  constructor() {
    const R = this.root, A = this.main; R.position.set(...LAB); R.add(A, this.wait);
    // ---- the room
    const wt = tiles("wall", "#6accf6", "#7cd6fa", "#4ab4e8"); { const m = flat(15, 7.5, texMat(wt)); m.position.set(1.0, 1.35 + 2.4, LWALL); m.receiveShadow = true; A.add(m); }
    const b = new Bat(); blk(b, -6.5, 8.5, 0, 0.42, LWALL - 0.05, LWALL + 0.07, "#ffd23c", 0.02); { const ft = tiles("floor", "#ffdf72", "#ffe88e", "#f2c44a"), g = new THREE.PlaneGeometry(16, 8), m = new THREE.Mesh(g, texMat(ft)); m.rotation.x = -Math.PI / 2; m.position.set(1.0, 0, LWALL + 4); m.receiveShadow = true; m.layers.set(NOINK); A.add(m); } outline(b.build(A, true), 0.004);
    // ---- the desk
    const d = new Bat(), z1 = DESK.z, z0 = DESK.z - DESK.d; blk(d, -1.36, 1.36, 0, DESK.y - 0.05, z0, z1, ["#ffb62e", "#ffd84a"], 0.03); blk(d, -1.42, 1.42, DESK.y - 0.085, DESK.y, z0 - 0.03, z1 + 0.075, "#ffffff", 0.035, cleanMat(), 4); blk(d, -1.39, 1.39, 0, 0.09, z0, z1 + 0.03, "#2f6af0", 0.02); outline(d.build(A, true), 0.004);
    const P = PIC.t; PIC.x.forEach((x, i) => { const g = new THREE.Group(); g.position.set(x * PIC.k, 0, z1 + 0.004); A.add(g); const w3 = 3 * P, top = TOPY, B1 = flat(w3 + 0.05, top - PIC.y + 0.03, INK), B2 = flat(w3 + 0.02, top - PIC.y + 0.005, new THREE.MeshBasicMaterial({ color: "#1f3aa0", fog: false })); B1.position.y = (PIC.y + top) / 2 - 0.01; B2.position.set(0, (PIC.y + top) / 2, 0.002); g.add(B1, B2);
      const pm = cutMat(picTex(i)); this.pm.push(pm); const miss = TASKS[i].map(([c, r]) => c + r * 3); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) if (!miss.includes(c + r * 3)) { const o = new THREE.Mesh(cell(P, P, c, r, 3, 3), pm); o.layers.set(NOINK); o.position.set((c - 1) * P, PIC.y + (r + 0.5) * P, 0.006); g.add(o); }
      this.slide.push(TASKS[i].map(([c, r]) => { const q = new THREE.Group(), k = new THREE.Mesh(new THREE.PlaneGeometry(P + 0.02, P + 0.02), cutInk()), o = new THREE.Mesh(cell(P, P, c, r, 3, 3), pm); k.layers.set(NOINK); o.layers.set(NOINK); k.position.z = 0.012; o.position.z = 0.016; q.add(k, o); q.position.set((c - 1) * P, PIC.y + (r + 0.5) * P, 0); g.add(q); return q; })); });
    // ---- the blind with the STOP sign (its upper edge = the desk's lip)
    { const h = TOPY - 0.1, B = this.blind, q = new Bat(); blk(q, -1.3, 1.3, -h, 0, 0.03, 0.055, ["#e4ecff", "#ffffff"], 0.01); blk(q, -1.32, 1.32, -h - 0.01, -h + 0.05, 0.02, 0.075, "#e8246c", 0.02); outline(q.build(B, false), 0.002); this.stopM = cutMat(wordTex("stop", "STOP", 1360, 560, 440, "#f02a44")); const s = (this.stop = flat(1.36, 0.56, this.stopM)); this.stopY = TOPY - h / 2 + 0.02; this.stopH = h; s.position.set(0, this.stopY, z1 + 0.0585); A.add(s); B.position.set(0, TOPY, z1); A.add(B); }
    // ---- three broad square lamps on the wall
    PIC.x.forEach((x) => { const q = new Bat(), X = x * 1.5; blk(q, X - 0.36, X + 0.36, 1.98, 2.4, LWALL + 0.02, LWALL + 0.14, "#ffffff", 0.05); outline(q.build(A, false), 0.004); const m = new THREE.MeshBasicMaterial({ color: "#fff", fog: false }), o = flat(0.6, 0.3, m); o.position.set(X, 2.19, LWALL + 0.146); A.add(o); this.lampM.push(m); }); this.lampG = new Glows(R, PIC.x.map(() => ({ p: new THREE.Vector3(), s: 2.6 })), 0.2, true);
    // ---- the broad lemon panel he walks behind
    { const q = new Bat(); blk(q, -4.4, -3.06, 0, 3.6, 0.98, 1.1, ["#ffc42e", "#ffe05a"], 0.05); blk(q, -4.42, -3.04, 0, 0.3, 0.96, 1.13, "#2f6af0", 0.03); outline(q.build(this.door, true), 0.004); A.add(this.door); }
    // ---- the big square window beside the desks, a long low cabinet under it
    { const q = new Bat(), z = LWALL + 0.06; blk(q, -3.35, -1.75, 1.12, 2.5, LWALL, z + 0.06, "#ffffff", 0.05, cleanMat(), 4); blk(q, -3.6, -1.6, 0, 0.62, LWALL, LWALL + 0.42, ["#ff7a6a", "#ff9a7a"], 0.04); blk(q, -3.65, -1.55, 0.6, 0.7, LWALL, LWALL + 0.47, "#ffffff", 0.03); outline(q.build(A, true), 0.004); this.win = new THREE.MeshBasicMaterial({ map: winTex(), fog: false }); const m = flat(1.38, 1.16, this.win); m.position.set(-2.55, 1.81, z + 0.064); A.add(m); }
    // ---- his own wall: broad squares, one of them hangs crooked
    { const q = new Bat(), z = CROOK[2] - 0.05, s = 0.5; blk(q, 2.1, 4.7, 0, 3.8, z - 0.3, z - 0.02, "#3a78f0", 0.02); outline(q.build(A, true), 0.004); const C = ["#ffd84a", "#ffe99a"]; const w = new Bat(); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 3; j++) { if (!i && !j) continue; blk(w, CROOK[0] + i * s - 0.232, CROOK[0] + i * s + 0.232, CROOK[1] + j * s - 0.232, CROOK[1] + j * s + 0.232, z - 0.03, z + 0.025, C[(((i + j) % 2) + 2) % 2], 0.03, cleanMat(), 4); } outline(w.build(A, true), 0.004); const c = new Bat(); blk(c, -0.232, 0.232, -0.232, 0.232, -0.03, 0.03, "#ff5a6a", 0.03, cleanMat(), 4); outline(c.build(this.crook, true), 0.004); this.crook.position.set(CROOK[0], CROOK[1], z + 0.012); A.add(this.crook); }
    { const q = new Bat(); blk(q, WAIT[0] + 0.0, WAIT[0] + 1.02, 1.85, 2.75, -1.55, -1.38, "#8a9af8", 0.05, cleanMat(), 4); outline(q.build(this.wait, true), 0.004); const m = flat(0.84, 0.72, new THREE.MeshBasicMaterial({ map: nightTex(), fog: false })); m.position.set(WAIT[0] + 0.51, 2.3, -1.374); this.wait.add(m); }
    // ---- the waiting room: a dark blue wall of big squares, a low broad wall in front
    { const W = this.wait, m = flat(8, 4, texMat(tiles("dark", "#4a5cd0", "#5468dc", "#3a48b4"))); m.position.set(WAIT[0], 1.75, -1.5); W.add(m); const q = new Bat(); blk(q, WAIT[0] - 3, WAIT[0] + 3, 0, 0.98, 0.12, 0.5, ["#3a4ad0", "#5a78f0"], 0.04); blk(q, WAIT[0] - 3, WAIT[0] + 3, 0.92, 1.02, 0.08, 0.56, "#ffe07a", 0.04, cleanMat(), 4); blk(q, WAIT[0] - 4, WAIT[0] + 4, -0.3, 0, -1.6, 4, "#2a3490", 0.01); outline(q.build(W, true), 0.004); }
    // (what they cannot forget: their three pictures, each with its one hole)
    { const W = this.wait, q = new Bat(), t = 0.15; PIC.x.forEach((x, i) => { const X = WAIT[0] + x * 0.9; blk(q, X - 0.265, X + 0.265, 0.33, 0.86, 0.46, 0.53, "#1c2478", 0.03, cleanMat(), 4); const m = new THREE.MeshBasicMaterial({ map: picTex(i), fog: false }); m.color.set("#7a88e8"); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) { const l = TASKS[i][2]; if (c === l[0] && r === l[1]) { const o = flat(t * 0.9, t * 0.9, this.gap); o.position.set(X + (c - 1) * t, 0.595 + (r - 1) * t, 0.536); W.add(o); continue; } const o = new THREE.Mesh(cell(t, t, c, r, 3, 3), m); o.layers.set(NOINK); o.position.set(X + (c - 1) * t, 0.595 + (r - 1) * t, 0.536); W.add(o); } }); outline(q.build(W, true), 0.004); }
    void TRS;
  }
  update(id: number, f: number) {
    this.main.visible = id !== 11; this.wait.visible = id === 11; const dm = labDim(f), k0 = 0.32 + 0.68 * dm;
    TASKS.forEach((q, i) => q.forEach(([, r, F], k) => { this.slide[i][k].children[0].visible = f < F + 4; this.slide[i][k].position.y = PIC.y + (r + 0.5) * PIC.t + taskAt(f, i, k); }));
    this.pm.forEach((m, i) => { const F = TASKS[i][2][2]; m.uniforms.k.value = k0 * (f >= F && f < 500 ? 1 + 0.6 * Math.exp(-(f - F) / 4) : 1); });
    const b = blindAt(f); this.blind.visible = b > 0.01; this.blind.scale.y = Math.max(0.01, b); this.door.visible = id === 10; this.stop.visible = b > 0.01; this.stop.position.y = this.stopY + this.stopH * (1 - b); this.stopM.uniforms.k.value = k0;
    this.lampM.forEach((m, i) => { const l = lampsAt(f, i), on = Math.max(l, 0); m.color.set("#dfeaff").lerp(new THREE.Color("#ffe45a"), clamp01(on)).multiplyScalar(k0 * (0.95 + 0.35 * Math.max(0, on - 0.5))); this.lampG.pos(i, new THREE.Vector3(LAB[0] + PIC.x[i] * 1.5, 2.19, LWALL + 0.3)); this.lampG.col(i, new THREE.Color("#ffc83a"), 0.42 * on * (on > 0.2 ? 1 : 0)); }); this.lampG.commit(shotAt(f).id === 12);
    this.crook.rotation.z = crookAt(f); this.gap.color.set("#141a60").lerp(new THREE.Color("#ffd84a"), id === 11 ? 0.12 + 0.8 * smooth((f - BEAT.look) / 6) * (0.75 + 0.25 * Math.cos((f - BEAT.look) * 0.5)) : 0); this.win.color.set("#5a5ac8").lerp(new THREE.Color("#ffffff"), dm); void BEAT; void smooth;
  }
}
