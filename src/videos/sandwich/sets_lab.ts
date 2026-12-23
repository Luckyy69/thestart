// OWNER: lead (sets). THE CANDY STUDY (story LAB): a bright mint + white room full of square candies: a wall of see-through drawers, a conveyor with a square-toothed hopper, a big square window, a wide counter; the real
// BOWL (wide, low, square) hops in at 444.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { cleanMat } from "./sets_ground";
import { ramp, mixH } from "./sets_sakit";
import { rbox, pmat } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { LAB, LTABLE, CANDY_COL, bowlAt, hash2, cycSin } from "./story";
import { Glows } from "./lightfx_kit";
import { table, clothTex } from "./sets_terrace";
const ZB = -2.9;
/** a plain candy cube (no face) */
const cube = (b: Bat, M: THREE.Matrix4, s: number, c: string) => { b.add(ramp(rbox(s, s, s, s * 0.22, 3), M, mixH(c, "#5a2a8a", 0.2), mixH(c, "#ffffff", 0.35)), pmat("gloss", 0.18)); };
export class Lab {
  root = new THREE.Group(); private bowl = new THREE.Group(); private belt: THREE.Group[]; private g: Glows; private bulb = new THREE.MeshBasicMaterial({ color: "#fff6d8", fog: false });
  constructor() {
    this.root.position.set(...LAB); const b = new Bat(), n = new Bat(), L = cleanMat(), wall = (W: number, M: THREE.Matrix4) => { b.add(ramp(new THREE.PlaneGeometry(W, 4.6, 1, 8), MM(M, TRS(0, 2.3, 0)), "#5cc8b4", "#b4f0dc", 0.8), L); b.box(L, -W / 2, 0, 0, W / 2, 0.8, 0.05, "#ff8f7a", M); b.box(L, -W / 2, 0.8, 0, W / 2, 0.88, 0.08, "#ffffff", M); };
    for (let i = 0; i < 20; i++) for (let j = 0; j < 14; j++) b.box(L, -6 + i * 0.6, -0.06, ZB - 0.3 + j * 0.6, -6 + i * 0.6 + 0.594, 0, ZB - 0.3 + j * 0.6 + 0.594, (i + j) % 2 ? "#ffffff" : "#8fe0d0"); wall(9, TRS(0, 0, ZB)); wall(6, TRS(-3.6, 0, 0, Math.PI / 2)); wall(6, TRS(3.6, 0, 0, -Math.PI / 2)); b.box(L, -5, 3.9, ZB - 0.5, 5, 4, 4, "#d8fff2");
    // THE DRAWERS: a white grid, a heap of cubes in every box
    const grid = (x0: number, y0: number, nx: number, ny: number, s: number, sd: number) => { b.rbox(L, nx * s + 0.14, ny * s + 0.14, 0.5, 0.05, TRS(x0 + (nx * s) / 2, y0 + (ny * s) / 2, ZB + 0.2), "#ffffff", 3); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = x0 + (i + 0.5) * s, y = y0 + (j + 0.5) * s, c = CANDY_COL[(i * 3 + j * 2 + sd) % 7]; b.box(L, x - s * 0.42, y - s * 0.42, ZB + 0.44, x + s * 0.42, y + s * 0.42, ZB + 0.455, "#5ab0c4"); for (let k = 0; k < 5; k++) { const q = s * 0.3; cube(b, TRS(x - s * 0.25 + (k % 3) * s * 0.25 + (k > 2 ? s * 0.12 : 0), y - s * 0.25 + (k > 2 ? q * 0.9 : 0), ZB + 0.47, 0.5 * hash2(k, i + j), 0, 0.3 * (hash2(k, j) - 0.5)), q * 0.92, k % 4 === 3 ? CANDY_COL[(i + j + k) % 7] : c); } b.rbox(L, s * 0.4, 0.035, 0.05, 0.012, TRS(x, y - s * 0.44, ZB + 0.49), "#ffc93c"); } };
    grid(-2.62, 0.95, 4, 5, 0.46, 0); grid(0.78, 0.95, 4, 5, 0.46, 3);
    // THE MACHINE in the middle: a white square body, a big square pane with a heap of candies, square buttons, a chute
    b.rbox(L, 1.4, 2.7, 0.7, 0.1, TRS(0, 1.9, ZB + 0.3), "#ffffff", 4); b.rbox(L, 1.52, 0.24, 0.8, 0.05, TRS(0, 3.2, ZB + 0.32), "#ff8f7a"); b.rbox(L, 1.2, 1.22, 0.1, 0.06, TRS(0, 2.4, ZB + 0.64), "#ffc93c", 4); b.box(L, -0.52, 1.88, ZB + 0.68, 0.52, 2.92, ZB + 0.7, "#8fdcf0"); for (let i = 0; i < 26; i++) { const r = Math.floor(i / 5), x = -0.41 + (i % 5) * 0.205 + 0.03 * (hash2(i, 1) - 0.5) + (r % 2 ? 0.02 : -0.02); if (r > 3 && (i % 5 === 0 || i % 5 === 4)) continue; cube(b, TRS(x, 1.99 + r * 0.185, ZB + 0.74, 0.4 * hash2(i, 2), 0, 0.5 * (hash2(i, 3) - 0.5)), 0.185, CANDY_COL[(i * 3 + r) % 7]); } for (let i = 0; i < 4; i++) b.rbox(L, 0.17, 0.13, 0.06, 0.02, TRS(-0.42 + i * 0.28, 1.6, ZB + 0.67), ["#ff6f91", "#4fc3f7", "#7ed957", "#ffc93c"][i]); b.box(L, -0.3, 1.16, ZB + 0.6, 0.3, 1.42, ZB + 0.68, "#3f7f9c");
    // THE CONVEYOR: runs across the room behind him
    b.rbox(L, 7.4, 0.16, 0.5, 0.06, TRS(0, 0.98, ZB + 1.15), "#49a8c0"); b.box(L, -3.7, 0.0, ZB + 0.98, 3.7, 0.92, ZB + 1.3, "#ffffff"); for (let i = 0; i < 12; i++) b.rbox(L, 0.42, 0.5, 0.03, 0.02, TRS(-3.3 + i * 0.6, 0.46, ZB + 1.31), i % 2 ? "#ffd45a" : "#ff9fb4"); b.box(L, -3.7, 1.05, ZB + 1.385, 3.7, 1.075, ZB + 1.41, "#ffc93c");
    this.belt = Array.from({ length: 13 }, (_, i) => { const g = new THREE.Group(), q = new Bat(); cube(q, TRS(0, 0.13, 0, 0.2 * Math.sin(i * 2)), 0.25, CANDY_COL[(i * 3) % 7]); q.build(g, true); this.root.add(g); return g; });
    // square lamps
    for (const x of [-1.6, 1.65]) { b.rbox(L, 0.9, 0.12, 0.7, 0.04, TRS(x, 3.45, -1.2), "#ffffff"); n.box(this.bulb, x - 0.36, 3.36, -1.46, x + 0.36, 3.39, -0.94); b.box(L, x - 0.012, 3.5, -1.212, x + 0.012, 4, -1.188, "#3f5f9c"); }
    b.build(this.root, true); n.build(this.root, false, NOINK); table(this.root, LTABLE, clothTex("L", "#147a86", "#46b4b4", "#2f9aa0"), ["#ffffff", "#e8fff6"], "#ff8f7a", 2);
    const t = new Bat(); for (const [x, c, k] of [[-1.05, 0, 0], [1.08, 3, 1]] as number[][]) { t.rbox(L, 0.44, 0.06, 0.32, 0.015, TRS(x, LTABLE.top + 0.03, 0.62, 0.1 - 0.2 * k), "#ff8f7a"); for (let i = 0; i < 5; i++) cube(t, TRS(x - 0.13 + 0.13 * (i % 3) + (i > 2 ? 0.06 : 0), LTABLE.top + 0.11 + (i > 2 ? 0.1 : 0), 0.62, i), 0.11, CANDY_COL[(i + c) % 7]); } t.build(this.root, true);
    // THE BOWL: a wide low square dish, open on top (its front wall hides the candies' feet)
    { const q = new Bat(), w = 0.66, d = 0.36, h = 0.115, m = pmat("gloss", 0.2); const put = (g: THREE.BufferGeometry, M: THREE.Matrix4, c: string) => q.add(g, m, M, c); put(rbox(w * 0.8, 0.04, d * 0.8, 0.015), TRS(0, 0.02, 0), "#ffffff"); put(rbox(w, h, 0.035, 0.014), TRS(0, h / 2 + 0.02, d / 2, 0, 0.16), "#ffffff"); put(rbox(w, h, 0.035, 0.014), TRS(0, h / 2 + 0.02, -d / 2, 0, -0.16), "#e4f0ff"); for (const s of [-1, 1]) put(rbox(0.035, h, d, 0.014), TRS(s * w * 0.5, h / 2 + 0.02, 0, 0, 0, -s * 0.16), "#f0f6ff"); put(rbox(w * 0.985, 0.03, 0.012, 0.004), TRS(0, 0.075, d / 2 + 0.02, 0, 0.16), "#ff6f91"); q.build(this.bowl, true); this.root.add(this.bowl); }
    this.g = new Glows(this.root, [-1.6, 1.65].map((x) => ({ p: new THREE.Vector3(LAB[0] + x, 3.3, -1.2), s: 2.4 })), 0.4, true);
  }
  update(f: number) {
    const o = bowlAt(f); this.bowl.visible = o.on; this.bowl.position.set(o.p[0] - LAB[0], o.p[1], o.p[2]); this.bowl.scale.set(1 - 0.5 * o.sq, 1 + o.sq, 1); const k = (f - 339) * 0.0085;
    this.belt.forEach((g, i) => { const u = (((i / 13 + k / 2) % 1) + 1) % 1; g.position.set(-3.7 + 7.4 * u, 1.06 + 0.02 * Math.abs(Math.sin(f * 0.24 + i)), ZB + 1.15); }); const w = new THREE.Color("#fff0c0"); for (const i of [0, 1]) this.g.col(i, w, 0.3 * (1 + 0.03 * cycSin(f, 1, i))); this.g.commit(true);
  }
}
