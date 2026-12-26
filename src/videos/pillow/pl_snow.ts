// OWNER: lead (sets). THE WORLD BENEATH THE PILLOW: an ice-blue lagoon of flat snow terraces, broad flat bands of aurora, square ice blocks; the board (BREAK 5 SEC / CLOSED), HOT SIDE's towel, the hatch in the bed boards above; RAFT = the same land rushing past.
import * as THREE from "three";
import { Bat } from "./pl_bat";
import { freshMat, hedgeMat } from "./pl_mat";
import { blk, Rmp } from "./pl_blk";
import { canvasTex } from "./pl_pkit";
import { outline } from "./pl_line";
import { sign } from "./pl_geo";
import { SNOW, RAFT, signAt, shotAt, raftAt, flagAt, BEAT, ring, smooth } from "./story";
import { grp, flat, sheet, Aurora } from "./pl_bed";
const ICE: Rmp = ["#6ab8f6", "#d8faff"], SN = (i: number): Rmp => ([["#8cc4ff", "#ffffff"], ["#7ab4fa", "#eef9ff"], ["#6aa4f4", "#d8f0ff"], ["#5a92ee", "#bfe2ff"], ["#5486e6", "#a8d2ff"]] as Rmp[])[i];
/** a square block of clear ice with one light corner */
const ice = (B: Bat, x: number, y: number, z: number, s: number, m: THREE.Material, h = s) => { blk(B, x - s / 2, x + s / 2, y, y + h, z - s / 2, z + s / 2, ICE, 0.035, m); blk(B, x - s * 0.36, x - s * 0.06, y + h * 0.62, y + h * 0.86, z + s / 2 - 0.02, z + s / 2 + 0.008, "#ffffff", 0.02, m); };
/** a flat low step of snow (top view: a gently wavy front edge) */
const step = (B: Bat, x: number, w: number, y0: number, y1: number, z0: number, z1: number, ph: number, c: Rmp, m: THREE.Material, per = 0) => { const S = new THREE.Shape(), k = per ? (2 * Math.PI) / per : 1.3, n = Math.round(w * 8); S.moveTo(-w / 2, -z0); S.lineTo(w / 2, -z0); for (let i = 0; i <= n; i++) { const u = w / 2 - (w * i) / n; S.lineTo(u, -(z1 + 0.07 * Math.sin(u * k + ph) + 0.03 * Math.sin(u * 2 * k + ph))); } S.closePath(); const g = new THREE.ExtrudeGeometry(S, { depth: y1 - y0, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }); g.rotateX(-Math.PI / 2); g.translate(x, y0, 0); const p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c[0]), Z = new THREE.Color(c[1]), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { q.copy(A).lerp(Z, Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0)))); a.set([q.r, q.g, q.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); B.add(g, m); };
const label = (key: string, L: [string, number, number, string][], ink: string) => canvasTex(key, 1024, 560, (g) => { for (const [s, y, px, c] of L) sign(g, s, 512, y, px, c, ink, 0.1, 930); });
export class SnowSet {
  root = grp(new THREE.Group(), ...SNOW); private aur: Aurora; private board: THREE.Group; private lab: THREE.Mesh[] = []; private towel: THREE.Group; private hatch: THREE.Group;
  constructor() {
    const R = this.root, B = new Bat(), m = hedgeMat(), I = freshMat(0.1); step(B, 0, 9, -0.55, 0, -1.7, 0.95, 0.4, SN(0), m); step(B, 0, 9, -1.1, -0.42, -1, 1.7, 2.2, SN(1), m); step(B, 0, 9, -1.7, -0.9, -1, 2.5, 4.0, SN(2), m);
    sheet(B, 0, 12, -0.5, 0.62, -2.3, 0.6, SN(1), m); sheet(B, 0, 13, -0.5, 1.2, -3.4, 2.4, SN(2), m); sheet(B, 0, 14, -0.5, 1.75, -4.6, 4.4, SN(3), m); outline(B.build(R, true), 0.004); const Q = new Bat(); for (const [x, y, z, s] of [[1.95, 0.0, -1.95, 0.62], [-2.1, 0.0, -1.95, 0.7], [-2.5, 1.0, -3.9, 0.8], [2.4, 1.0, -3.9, 0.95], [1.5, 1.05, -3.9, 0.6]]) ice(Q, x, y, z, s, I); outline(Q.build(R, true), 0.004);
    this.aur = new Aurora(R, [[0, 3.5, -7.5, 24, 1.0], [0.4, 2.75, -7.2, 24, 0.6], [-0.3, 4.6, -7.8, 24, 0.8]]);
    // the board on a broad square block of ice
    const S = grp(R, -0.62, 1.7, -1.35), q = new Bat(); blk(q, -0.42, 0.42, -1.7, -0.36, -0.2, 0.2, ICE, 0.04, I); outline(q.build(S, true), 0.004); const T = (this.board = grp(S, 0, 0.02, 0.06)), w = freshMat(0.12), b = new Bat(); blk(b, -0.6, 0.6, -0.34, 0.34, 0, 0.04, ["#ffd23a", "#fff0a8"], 0.04, w); blk(b, -0.6, 0.6, -0.34, 0.34, -0.04, 0, ["#d8304e", "#ff6a6a"], 0.04, w); outline(b.build(T, true), 0.004);
    for (const [t, s] of [[label("plBreak", [["BREAK", 178, 262, "#ffffff"], ["5 SEC", 408, 214, "#ffffff"]], "#8e2a4a"), 1], [label("plClosed", [["CLOSED", 292, 262, "#ffffff"]], "#6a0e34"), -1]] as [THREE.Texture, number][]) { const o = flat(T, 1.12, 0.6125, new THREE.MeshBasicMaterial({ map: t, transparent: true }), 0, 0, s * 0.046, 5); if (s < 0) o.rotation.x = Math.PI; this.lab.push(o); }
    // the towel he sits on
    { const g = (this.towel = grp(R, -0.5, 0, 0.36)), t = new Bat(), l = freshMat(0.08); for (let i = 0; i < 7; i++) blk(t, -0.72 + i * 0.206, -0.72 + i * 0.206 + 0.205, 0.01, 0.045, -0.5, 0.42, i % 2 ? "#ffffff" : "#ff7a5e", 0.004, l); outline(t.build(g, true), 0.004); }
    // the bed boards above with one square hatch
    { const H = (this.hatch = grp(R, 0, 0, 0)), h = new Bat(), l = freshMat(0.08); for (let i = -3; i <= 3; i++) blk(h, i * 0.9 - 0.445, i * 0.9 + 0.445, 3.16, 4.2, -0.9, -0.6, i % 2 ? ["#a8705e", "#c88c74"] : ["#b27a66", "#d2987e"], 0.02, l); blk(h, -3, 3, 3.02, 3.18, -0.95, -0.5, ["#c48a70", "#f0c0a0"], 0.03, l); outline(h.build(H, false), 0.004); }
  }
  update(f: number) { const id = shotAt(f).id, a = signAt(f); this.aur.update(f, 1); this.board.rotation.x = a * Math.PI + (id === 3 ? 0.06 * Math.sin((f - 89) * 0.9) * Math.exp(-Math.max(0, f - 89) / 4) * (f > 89 ? 1 : 0) : 0) + ring(f, BEAT.closedOn, 0.12, 3, 1) * (id === 21 ? 1 : 0); this.lab[0].visible = a < 0.5; this.lab[1].visible = a > 0.5; this.towel.visible = id !== 3; this.towel.position.x = id === 17 ? 0.02 : -0.5; this.hatch.visible = id === 21; void smooth; }
}
/** the land rushing past the raft */
export class RaftSet {
  root = grp(new THREE.Group(), ...RAFT); private side: { g: THREE.Group; k: number; per: number }[] = []; private front: { g: THREE.Group; z0: number }[] = []; private A: THREE.Group; private B: THREE.Group; private aur: Aurora; private aur2: Aurora; private flag: THREE.Group; private fg: THREE.BufferGeometry; private fp: Float32Array;
  constructor() {
    const R = this.root, m = hedgeMat(), I = freshMat(0.1), A = (this.A = grp(R)), F = (this.B = grp(R)), per = 4.8;
    const lay = (k: number, fn: (b: Bat) => void) => { const g = grp(A), b = new Bat(); fn(b); outline(b.build(g, true), 0.004); this.side.push({ g, k, per }); };
    lay(0.08, (b) => sheet(b, 0, 24, -1, 2.2, -5.6, 4.4, SN(3), m, 0.14, 1.3, per)); lay(0.16, (b) => { sheet(b, 0, 24, -1, 1.35, -4.4, 2.4, SN(2), m, 0.14, 1.1, per); for (let i = -2; i <= 2; i++) ice(b, i * per + 1.9, 1.2, -4.7, 0.7, I); }); lay(0.075, (b) => { step(b, 0, 24, -1, 0.42, -3.4, -1.75, 0.8, SN(1), m, per); });
    lay(0.8, (b) => { step(b, 0, 24, -0.8, 0, -1.6, 0.75, 0.4, SN(0), m, per); for (let i = -2; i <= 2; i++) { ice(b, i * per + 0.6, 0, -1.35, 0.34, I, 0.26); ice(b, i * per + 3.1, 0, -1.35, 0.42, I, 0.3); } }); lay(1.25, (b) => { step(b, 0, 24, -1.6, -0.4, -1, 1.45, 2.2, SN(1), m, per); for (let i = -4; i <= 4; i++) ice(b, (i * per) / 2 + 0.4, -0.42, 1.1, 0.24, I, 0.16); step(b, 0, 24, -2.4, -0.85, -1, 2.3, 4.4, SN(2), m, per); });
    this.aur = new Aurora(A, [[0, 3.6, -8, 14, 1.1], [0.4, 2.9, -7.7, 14, 0.6], [-0.3, 4.8, -8.2, 14, 0.9]]);
    // the flag on its own broad block
    { const g = (this.flag = grp(A)), q = new Bat(); blk(q, -0.62, 0.62, -1.2, -0.02, -0.2, 0.2, ICE, 0.04, I); blk(q, -0.56, 0.56, -0.04, 0.06, -0.08, 0.08, ["#7a3a9e", "#a864cc"], 0.02, I); outline(q.build(g, true), 0.004); const P = new THREE.PlaneGeometry(1.0, 0.62, 24, 6); P.translate(0, 0.36, 0); this.fg = P; this.fp = new Float32Array(P.getAttribute("position").array); const t = canvasTex("plFlag", 640, 400, (c) => { c.fillStyle = "#241736"; c.fillRect(0, 0, 640, 400); const W = ["#ff6f52", "#fff2d8", "#1fb5b2"]; W.forEach((k, i) => { c.fillStyle = k; c.fillRect(10, 10 + i * 128, 620, 126); }); c.fillStyle = "#ffd23a"; c.beginPath(); c.roundRect(245, 125, 150, 150, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = "#241736"; c.stroke(); }); const o = new THREE.Mesh(P, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })); o.layers.set(2); o.layers.enable(0); o.frustumCulled = false; g.add(o); }
    // from the front: broad steps of snow that sink away behind him
    const b0 = new Bat(); sheet(b0, 0, 26, -3, 2.0, -11.5, 4.4, SN(3), m, 0.14, 1.6); sheet(b0, 0, 26, -3, 1.3, -10.4, 1.4, SN(2), m, 0.14, 1.3); step(b0, 0, 12, -2, -0.52, -1, 1.75, 0.9, SN(1), m); step(b0, 0, 12, -3, -0.95, -1, 2.3, 3.1, SN(2), m); outline(b0.build(F, false), 0.004); this.aur2 = new Aurora(F, [[0, 4.6, -13, 20, 1.5], [0.4, 3.5, -12.7, 20, 0.9], [-0.3, 6.2, -13.2, 20, 1.2]]);
    for (let i = 0; i < 9; i++) { const g = grp(F), b = new Bat(); step(b, 0, 16, -0.9, -0.012 * (i % 2), -0.8, 0.86, i * 1.7, i % 2 ? SN(0) : SN(1), m); for (const s of [-1, 1]) ice(b, s * (1.42 + 0.5 * ((i * 3 + (s > 0 ? 1 : 0)) % 3)), 0, 0.1, 0.42 + 0.14 * ((i + (s > 0 ? 1 : 0)) % 3), I); outline(b.build(g, true), 0.004); this.front.push({ g, z0: i }); }
  }
  update(f: number) {
    const id = shotAt(f).id, r = raftAt(f); this.A.visible = id === 15; this.B.visible = id !== 15;
    if (id === 15) { this.aur.update(f, 1); this.side.forEach((s) => { const x = r.run * s.k * (s.k > 0.5 ? 1 : 1); s.g.position.x = -(x % s.per); }); const q = flagAt(f); this.flag.position.set(...q.p); this.flag.rotation.z = 0.09 * q.sway; const P = this.fg.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = this.fp[i * 3], y = this.fp[i * 3 + 1], k = (y - 0.05) / 0.62; P.setXYZ(i, x + 0.1 * k * q.sway, y + 0.03 * k * Math.sin(x * 6 + f * 0.5), 0.05 * k * Math.sin(x * 5 - f * 0.5)); } P.needsUpdate = true; }
    else { this.aur2.update(f, 1); const per = 1.6, n = this.front.length; this.front.forEach((s) => { let z = 1.6 - ((s.z0 * per + r.run) % (n * per)); s.g.position.set(0, -0.045 * Math.max(0, -z), z); }); }
  }
}
