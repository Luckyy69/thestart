// OWNER: lead (sets). INSIDE THE HEAD: a tall calm control room in raspberry and plum. THE SLIDER = one broad square block (VOLUME) on a broad flat track; the column of square level lamps, UP on top; the balcony; the wall with the two broad square windows.
import * as THREE from "three";
import { Bat } from "./so_bat";
import { cleanMat, glowMat, texMat } from "./so_mat";
import { blk, Rmp } from "./so_blk";
import { canvasTex } from "./so_pkit";
import { outline } from "./so_line";
import { sign } from "./so_geo";
import { Glows } from "./so_glow";
import { NOINK } from "../bridge/ink";
import { BRAIN, EARS, SL, UPS, GAL, STEPS, stepY, litAt, upAt, slideAt, quakeAt, stormAt } from "./story";
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const WALL: Rmp = ["#8a1e62", "#c8387e"], PLUM: Rmp = ["#3a1a6a", "#5a2c94"], TEAL: Rmp = ["#0e6a7a", "#2ac0b8"], CREAM: Rmp = ["#e8a878", "#ffe8c0"];
const label = (key: string, s: string, w: number, h: number, px: number, col: string, ink: string, bg?: string) => canvasTex("soLab" + key, w, h, (g) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } sign(g, s, w / 2, h * 0.53, px, col, ink, 0.02, w * 0.94); });
const board = (p: THREE.Object3D, w: number, h: number, t: THREE.Texture, x: number, y: number, z: number, glow = 0.1) => { const m = texMat(t, glow); m.transparent = true; const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.layers.set(NOINK); o.frustumCulled = false; o.receiveShadow = true; o.renderOrder = 3; p.add(o); return o; };
export class Brain {
  root = new THREE.Group(); private main: THREE.Group; private ears: THREE.Group; private block: THREE.Group; private sq: THREE.MeshBasicMaterial[] = []; private g: Glows; private upM: THREE.MeshBasicMaterial; private upL: THREE.MeshBasicMaterial; private gUp: Glows; private stormM: THREE.MeshBasicMaterial; private gW: Glows; private gal: THREE.Group; private up: THREE.Group;
  constructor() {
    const R = (this.main = grp(this.root, ...BRAIN)), B = new Bat();
    // ---- the tall wall in calm broad panels, a warm floor
    blk(B, -4, 4, -0.4, 0, -0.9, 3.4, ["#6a1a5e", "#ff9a7a"], 0.02); for (const [x0, x1, c] of [[-3.4, -2.05, PLUM], [-2.02, -0.66, WALL], [0.66, 1.52, WALL], [1.55, 3.2, PLUM]] as [number, number, Rmp][]) for (let j = 0; j < 4; j++) blk(B, x0, x1, 0.02 + j * 1.9, 1.88 + j * 1.9, -0.75, -0.5, c, 0.06);
    blk(B, -0.63, 0.63, 0, 7.6, -0.8, -0.52, ["#1c2a7a", "#2a3a9a"], 0.03); for (const sd of [-1, 1]) blk(B, sd * 0.56 - 0.07, sd * 0.56 + 0.07, 0, 7.6, -0.6, -0.42, TEAL, 0.03);
    // the console along the floor: it carries the words
    blk(B, -2.6, 2.2, 0, 0.17, 0.62, 1.1, ["#a83a5a", "#ffb07a"], 0.04);
    outline(B.build(R, true), 0.004);
    // the broad steps drawn on the track
    const T = new Bat(); for (let i = 0; i < 14; i++) blk(T, -0.36, 0.36, 0.3 + i * 0.5, 0.42 + i * 0.5, -0.53, -0.5, ["#3a50c8", "#4a64e0"], 0.012); outline(T.build(R, false), 0.003);
    // ---- THE BLOCK
    this.block = grp(R); { const Q = new Bat(); blk(Q, -SL.w, SL.w, 0, SL.h, -0.44, SL.z, ["#f09a1c", "#ffe25a"], 0.055, cleanMat(), 5); blk(Q, -SL.w - 0.8, SL.w + 0.14, -0.13, -0.005, -0.42, SL.z + 0.12, ["#c8442c", "#ff8a4a"], 0.04); /* (its front stays plain: the captions of shots 7 and 8 stand on it) */ outline(Q.build(this.block, true), 0.004); const H = new Bat(); blk(H, -SL.w + 0.08, SL.w - 0.08, SL.h - 0.02, SL.h + 0.006, -0.38, SL.z - 0.07, "#8a3a1c", 0.01); H.build(this.block, false, NOINK); { // its front edge as one clean continuous line, also where the shelf and a sleeve meet it
      const w = SL.w - 0.001, h = SL.h - 0.002, t = 0.008, rr = (o: THREE.Path, d: number, r: number) => { const a = -w + d, b = w - d, c = 0.002 + d, e = h - d; o.moveTo(a + r, c); o.lineTo(b - r, c); o.absarc(b - r, c + r, r, -Math.PI / 2, 0, false); o.lineTo(b, e - r); o.absarc(b - r, e - r, r, 0, Math.PI / 2, false); o.lineTo(a + r, e); o.absarc(a + r, e - r, r, Math.PI / 2, Math.PI, false); o.lineTo(a, c + r); o.absarc(a + r, c + r, r, Math.PI, Math.PI * 1.5, false); };
      const S = new THREE.Shape(), I = new THREE.Path(); rr(S, 0, 0.055); rr(I, t, 0.047); S.holes.push(I); const e = new THREE.Mesh(new THREE.ShapeGeometry(S, 10), new THREE.MeshBasicMaterial({ color: "#1c0a24" })); e.position.z = SL.z + 0.003; e.layers.set(NOINK); this.block.add(e); }
    board(this.block, 0.74, 0.194, label("vol", "VOLUME", 1024, 268, 236, "#2a1a5a", "#2a1a5a"), 0, SL.h - 0.18, SL.z + 0.004); }
    // ---- the column of level lamps + UP
    { const Q = new Bat(); blk(Q, 0.58, 1.04, 0.1, 5.2, -0.52, -0.42, PLUM, 0.05); outline(Q.build(R, true), 0.004); const it: { p: THREE.Vector3; s: number; bias: number }[] = []; for (let i = 0; i < STEPS; i++) { const m = new THREE.MeshBasicMaterial({ color: "#5a3a8a" }); this.sq.push(m); const S = new Bat(); blk(S, 0.63, 0.99, stepY(i) - 0.18, stepY(i) + 0.18, -0.44, -0.36, "#ffffff", 0.04, m); outline(S.build(R, false), 0.003); it.push({ p: new THREE.Vector3(BRAIN[0] + 0.81, stepY(i), -0.3), s: 0.95, bias: 0.05 }); } this.g = new Glows(this.root, it, 0.3, true); }
    { const g = (this.up = grp(R, ...UPS)), Q = new Bat(); blk(Q, -0.31, 0.31, -0.27, 0.27, -0.1, 0.0, ["#1c1a5a", "#3a2a8a"], 0.05); outline(Q.build(g, true), 0.004); this.upM = new THREE.MeshBasicMaterial({ color: "#3a2470" }); const S = new Bat(); blk(S, -0.265, 0.265, -0.22, 0.22, -0.03, 0.025, "#ffffff", 0.03, this.upM); outline(S.build(g, false), 0.003); this.upL = new THREE.MeshBasicMaterial({ map: label("up", "UP", 512, 400, 330, "#ffffff", "#ffffff"), transparent: true }); const o = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.36), this.upL); o.position.z = 0.032; o.layers.set(NOINK); o.frustumCulled = false; o.renderOrder = 3; g.add(o); this.gUp = new Glows(this.root, [{ p: new THREE.Vector3(BRAIN[0] + UPS[0], UPS[1], UPS[2]), s: 2.6, bias: 0.1 }], 0.3, true); }
    // ---- the balcony opposite the top
    { const g = (this.gal = grp(R, 0, GAL.y, GAL.z)), Q = new Bat(); for (let i = -2; i <= 2; i++) blk(Q, i * 1.0 - 0.6 - 0.494, i * 1.0 - 0.6 + 0.494, -0.5, 0.56, 0.16, 0.3, i % 2 ? ["#0e6a7a", "#2ac0b8"] : ["#0c5a72", "#22a8a8"], 0.05); blk(Q, -3.4, 2.4, 0.54, 0.65, 0.1, 0.36, ["#ff8a4a", "#ffc070"], 0.04); outline(Q.build(g, true), 0.004); }
    // ================ THE WALL WITH THE TWO WINDOWS
    const E = (this.ears = grp(this.root, ...EARS)), W = new Bat(), z = -1.6, wx = 0.74, h = 0.4, cy = 1.36; for (const [x0, x1, y0, y1, c] of [[-3, -wx - h, -0.4, 4, WALL], [wx + h, 3, -0.4, 4, WALL], [-wx + h, wx - h, -0.4, 4, PLUM], [-wx - h, -wx + h, -0.4, cy - h, WALL], [wx - h, wx + h, -0.4, cy - h, WALL], [-wx - h, -wx + h, cy + h, 4, WALL], [wx - h, wx + h, cy + h, 4, WALL]] as [number, number, number, number, Rmp][]) blk(W, x0, x1, y0, y1, z - 0.2, z, c, 0.004); W.build(E, true, NOINK);
    const Fm = new Bat(); for (const sd of [-1, 1]) { const x = sd * wx, k = 0.075; blk(Fm, x - h - k, x + h + k, cy + h - 0.01, cy + h + k + 0.02, z - 0.24, z + 0.12, CREAM, 0.03); blk(Fm, x - h - k - 0.05, x + h + k + 0.05, cy - h - k - 0.04, cy - h + 0.01, z - 0.24, z + 0.2, CREAM, 0.03); for (const s of [-1, 1]) blk(Fm, x + s * (h + k / 2) - k / 2 - 0.006, x + s * (h + k / 2) + k / 2 + 0.006, cy - h, cy + h, z - 0.24, z + 0.09, CREAM, 0.02); } outline(Fm.build(E, true), 0.004);
    // the desk in front of him: three broad square keys, a wide calm front
    const D = new Bat(); blk(D, -2.6, 2.6, -0.4, 0.6, 0.3, 0.86, TEAL, 0.05); blk(D, -2.7, 2.7, 0.57, 0.67, 0.24, 0.92, ["#ff8a4a", "#ffc070"], 0.04); for (let i = -2; i <= 2; i++) blk(D, i * 0.62 - 0.27, i * 0.62 + 0.27, 0.02, 0.2, 0.84, 0.9, i % 2 ? ["#c8387e", "#ff7aa8"] : ["#f09a1c", "#ffe25a"], 0.03); outline(D.build(E, true), 0.004); const Fl = new Bat(); blk(Fl, -4, 4, -0.5, -0.38, -1.7, 3, PLUM, 0.02); Fl.build(E, false, NOINK);
    this.stormM = new THREE.MeshBasicMaterial({ map: canvasTex("soStorm", 512, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#1c1a5a"); q.addColorStop(0.55, "#5a2a8a"); q.addColorStop(1, "#ff6a6a"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); }), fog: false }); const st = new THREE.Mesh(new THREE.PlaneGeometry(5, 2), this.stormM); st.position.set(0, cy, -3.4); st.layers.set(NOINK); st.frustumCulled = false; E.add(st);
    this.gW = new Glows(this.root, [-1, 1].map((sd) => ({ p: new THREE.Vector3(EARS[0] + sd * wx, cy, z + 0.05), s: 2.4, bias: 0.1 })), 0.3, true); void glowMat;
  }
  update(id: number, f: number) {
    const q = quakeAt(f), ears = id === 6; this.main.visible = !ears; this.ears.visible = ears; this.main.position.set(BRAIN[0] + q, 0, 0); this.ears.position.set(EARS[0] + q, 0, 0); this.block.position.y = slideAt(f); this.gal.visible = id === 9; this.up.visible = id !== 9;
    const hot = ["#4ae0a0", "#4ae0a0", "#8ae05a", "#c8e84a", "#ffe04a", "#ffc83a", "#ffa02a", "#ff7a2a", "#ff5a3a", "#ff3a5a"];
    for (let i = 0; i < STEPS; i++) { const k = litAt(f, i); this.sq[i].color.set("#4a2f86").lerp(new THREE.Color(hot[i]), k).multiplyScalar(1 + 0.25 * k); this.g.col(i, new THREE.Color(hot[i]), 0.2 * k); } this.g.commit(!ears);
    const u = upAt(f); this.upM.color.set("#3a2470").lerp(new THREE.Color("#e0143c"), Math.min(1, u)).multiplyScalar(1 + 0.2 * Math.max(0, u - 0.6)); this.upL.opacity = Math.min(1, u * 1.4); this.gUp.col(0, new THREE.Color("#ff4a3a"), 0.3 * u); this.gUp.commit(!ears && id !== 9 && u > 0.01);
    const s = stormAt(f); for (const i of [0, 1]) this.gW.col(i, new THREE.Color("#ff6a8a"), ears ? 0.12 + 0.34 * s * (0.8 + 0.2 * Math.sin(f * 0.55 + i)) : 0); this.gW.commit(ears);
  }
}
