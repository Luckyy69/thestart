// OWNER: lead (sets). THE DORMITORY OF THE COLD SENSORS (ROOM): a cosy night room, wide wooden shelves where the square alarm boxes sleep (they are cards: my_things.ts), quilted niches, a carpeted walkway in front, two square
// night lamps, the big flat square display (a sun, or a snowflake). When they switch ON the room freezes (my_mat.ts wave), snow grows on the shelves.
import * as THREE from "three";
import { Bat, TRS } from "./my_bat";
import { cleanMat, texMat } from "./my_mat";
import { ramp, mixH } from "./my_skit";
import { canvasTex, rbox, Dyn } from "./my_pkit";
import { NOINK } from "../bridge/ink";
import { Pen } from "../bridge/toon";
import { ROOM, COLS, ROWS, DISP, WALK, BOX_S, displayAt, freezeAt, hash2, BOXES, boxAt, BEAT } from "./story";
import { Glows } from "./my_glow";
import { pillow, Snow, snowK } from "./my_isle";
import { sunny, flake } from "./my_things";
import { local } from "./my_kit";
/** the square display (shared with the brain): a sun on gold / a snowflake on blue; flip 0..1 = it turns over */
export class Display {
  g = new THREE.Group(); private d = new Dyn(384, 384); private p: THREE.Mesh;
  constructor(parent: THREE.Object3D, s: number, frame: string) { const b = new Bat(), L = cleanMat(); b.rbox(L, s, s, 0.09, 0.035, TRS(0, 0, 0), frame, 4); b.rbox(L, s * 0.9, s * 0.9, 0.03, 0.02, TRS(0, 0, 0.04), "#fff1dc", 3); for (const x of [-1, 1]) for (const y of [-1, 1]) b.rbox(L, s * 0.1, s * 0.1, 0.03, 0.01, TRS(x * s * 0.43, y * s * 0.43, 0.05), "#ffd23a"); b.build(this.g, true); this.p = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.8, s * 0.8), new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false })); this.p.position.z = 0.062; this.p.layers.set(NOINK); this.g.add(this.p); parent.add(this.g); }
  set(o: { snow: number; flip: number; joy: number }, f: number) { this.p.scale.x = Math.max(0.06, 1 - 0.94 * o.flip); this.d.set([o.snow, o.joy, o.joy > 0.5 ? f : 0].join("|"), (g) => { const q = g.createRadialGradient(192, 180, 10, 192, 192, 270); q.addColorStop(0, o.snow ? "#dff6ff" : "#fff3b0"); q.addColorStop(0.55, o.snow ? "#5fc4ff" : "#ffc94a"); q.addColorStop(1, o.snow ? "#2878e0" : "#ff8a3a"); g.fillStyle = q; g.fillRect(0, 0, 384, 384); const p = new Pen(g); p.ol = 6; local(p, 192, 196, o.joy > 0.5 ? 0.05 * Math.sin(f * 0.3) : 0, () => { if (o.snow) flake(p, 122, "#ffffff", 22, "#1a4fa8"); else sunny(p, 84, Math.max(0.3, o.joy), o.joy > 0.5 ? f * 0.02 : 0); }); }); }
}
const quilt = (c: string, d: string) => canvasTex("myQuilt" + c, 256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.save(); g.translate(64 + i * 128, 64 + j * 128); g.strokeStyle = d; g.lineWidth = 5; g.strokeRect(-54, -54, 108, 108); g.fillStyle = d; g.rotate(Math.PI / 4); g.fillRect(-15, -15, 30, 30); g.restore(); } }, true);
export class Room {
  root = new THREE.Group(); private snow: Snow[] = []; private disp: Display; private g: Glows; private bg: Glows; private lm = new THREE.MeshBasicMaterial({ color: "#ffcf7a", fog: false });
  constructor() {
    this.root.position.set(...ROOM); const b = new Bat(), t = new Bat(), n = new Bat(), L = cleanMat(), R = this.root, Z0 = -0.42, Z1 = 0.06, X = 1.02;
    // the wall behind + the side walls: midnight blue with a quiet grid of small squares
    b.add(ramp(new THREE.PlaneGeometry(9, 5.6, 1, 8), TRS(0, 2.2, Z0 - 0.08), "#26357e", "#1a2260"), L); for (let i = 0; i < 30; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) b.box(L, -3.6 + i * 0.24, 2.2 + j * 0.2, Z0 - 0.079, -3.54 + i * 0.24, 2.26 + j * 0.2, Z0 - 0.074, "#3a4ca4");
    // the shelves: warm wood, one niche per box with its own quilted back
    const w0 = "#c9824e", w1 = "#e3a164"; [ROWS[0], ROWS[1], ROWS[2], ROWS[2] + 0.52].forEach((y, i) => { b.rbox(L, 2 * X + 0.06, 0.055, Z1 - Z0 + 0.04, 0.02, TRS(0, y - 0.0275, (Z0 + Z1) / 2 + 0.01), mixH(w0, w1, 0.3 * i), 3); b.box(L, -X, y - 0.045, Z1 + 0.012, X, y - 0.02, Z1 + 0.034, "#ffd9a0"); }); for (const x of [-0.93, -0.45, 0, 0.45, 0.93]) b.rbox(L, 0.045, 1.56, Z1 - Z0, 0.015, TRS(x, 1.42, (Z0 + Z1) / 2 - 0.02), "#b8703f", 2);
    ROWS.forEach((y, r) => COLS.forEach((x, c) => { const q = quilt(["#4a3a9a", "#31529e", "#5a3a8c"][(r + c) % 3], ["#7a62d0", "#5a86d8", "#9a62c0"][(r + c) % 3]), g = new THREE.PlaneGeometry(0.42, 0.47), uv = g.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.7, uv.getY(i) * 1.9); t.add(g, texMat(q), TRS(x, y + 0.235, Z0 + 0.02)); b.rbox(L, 0.41, 0.045, 0.3, 0.02, TRS(x, y + 0.02, -0.14), ["#ffcf8a", "#ff9f8a", "#ffe0b0"][(r + 2 * c) % 3], 3); }));
    // the other shelves run on to both sides (square blankets, square books)
    for (const s of [-1, 1]) for (let r = 0; r < 4; r++) { const y = [0.62, 1.14, 1.66, 2.18][r]; b.rbox(L, 1.9, 0.05, 0.4, 0.02, TRS(s * 2.05, y, -0.2), mixH(w0, w1, 0.5)); let x = 1.14, k = 0; while (x < 2.8 && r < 3) { const w = 0.1 + 0.14 * hash2(k, r + 5), h = 0.16 + 0.2 * hash2(k, r + 9); b.rbox(L, w - 0.01, h, 0.26, 0.02, TRS(s * (x + w / 2), y + 0.025 + h / 2, -0.2), ["#5a6ad0", "#c05a86", "#e8a04a", "#2f98a4", "#8a62c8"][Math.floor(5 * hash2(k, r + 2))]); x += w; k++; } }
    // the walkway: a stage with a carpet, one clean front edge; below it a calm panel
    b.rbox(L, 6, 0.1, 0.62, 0.03, TRS(0, WALK.y - 0.05, 0.36), "#d8965a", 3); b.rbox(L, 6, 0.02, 0.44, 0.008, TRS(0, WALK.y + 0.004, 0.36), "#d0486a"); b.box(L, -3, WALK.y + 0.013, 0.17, 3, WALK.y + 0.016, 0.19, "#ffcf6a"); b.box(L, -3, WALK.y + 0.013, 0.53, 3, WALK.y + 0.016, 0.55, "#ffcf6a"); b.add(ramp(rbox(6, 1.2, 0.5, 0.02, 2), TRS(0, WALK.y - 0.7, 0.4), "#27357c", "#3a4ea8"), L); b.box(L, -3, 0.5, Z0, 3, 0.66 - 0.055, Z1 - 0.06, "#7a4a6a"); b.box(L, -3, 0.0, Z0, 3, 0.5, Z1 - 0.04, "#5a3a68"); for (let i = 0; i < 9; i++) b.rbox(L, 0.42, 0.3, 0.03, 0.02, TRS(-2 + i * 0.5, 0.34, Z1 - 0.03), i % 2 ? "#7a4a80" : "#6a4278", 2);
    // two flat square night lamps on the top shelf
    for (const x of [-0.72, 0.74]) { const y = ROWS[2] + 0.52; b.rbox(L, 0.26, 0.04, 0.2, 0.012, TRS(x, y + 0.02, -0.18), "#ffcf5a"); n.add(rbox(0.2, 0.17, 0.15, 0.015), this.lm, TRS(x, y + 0.125, -0.18)); b.rbox(L, 0.26, 0.035, 0.2, 0.012, TRS(x, y + 0.225, -0.18), "#ffcf5a"); }
    b.build(R, true); t.build(R, true); n.build(R, false, NOINK); this.disp = new Display(R, 0.6, "#ff9a5a"); this.disp.g.position.set(DISP[0] - ROOM[0], DISP[1], DISP[2]);
    ROWS.forEach((y, r) => COLS.forEach((x, c) => { if ((r + c) % 2 === 0) pillow(R, this.snow, 0.16, 0.06, 0.12, [x + 0.14, y + 0.03, -0.0], r * 5 + c); })); for (const [x, w] of [[-0.3, 0.42], [1.02, 0.3], [-1.12, 0.3]]) pillow(R, this.snow, w, 0.11, 0.34, [x, ROWS[2] + 0.52, -0.16], w * 9); for (const [x, w] of [[-1.7, 0.9], [1.55, 0.8]]) pillow(R, this.snow, w, 0.13, 0.4, [x, WALK.y + 0.01, 0.32], w * 5); pillow(R, this.snow, 0.62, 0.1, 0.12, [0, DISP[1] + 0.3, DISP[2]], 3);
    this.g = new Glows(R, [-0.72, 0.74].map((x) => ({ p: new THREE.Vector3(ROOM[0] * 0 + x, 2.35, 0.05), s: 1.7 })), 0.3, true); (this.g.mat.uniforms.uOff.value as THREE.Vector3).set(...ROOM); this.bg = new Glows(R, BOXES.map((q) => ({ p: new THREE.Vector3(ROOM[0] + q.x, q.y + 0.42, 0.02), s: 0.62 })), 0.2, true); this.g.mesh.position.set(0, 0, 0);
  }
  update(f: number) {
    this.disp.set(displayAt(4, f), f); const z = freezeAt(4, f).r > 1 ? 1 : 0, w = new THREE.Color("#ffb45a"); for (const s of this.snow) { const k = snowK(4, f, [s.p[0] + ROOM[0], s.p[1], s.p[2]]); s.m.visible = k > 0.03; s.m.scale.set(1, Math.max(0.02, k), 1); }
    for (const i of [0, 1]) this.g.col(i, w, 0.42 * (1 - 0.6 * z)); this.g.commit(true); const B = new THREE.Color("#6fe0ff"); BOXES.forEach((_, i) => { const o = boxAt(i, f); this.bg.col(i, B, 0.62 * o.on); }); this.bg.commit(f >= BEAT.slide); void BOX_S;
  }
}
