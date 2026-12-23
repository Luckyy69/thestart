// OWNER: lead (sets). THE SUNNY COURTYARD of the same castle: apricot blocks, wide square arches, blue sky, cube trees; the court scientists' long turquoise desk, THE GIANT SQUARE SPEAKERS (square portrait + a square grille of tiles that pushes out), the long stepped bench with cushions.
import * as THREE from "three";
import { Bat, TRS } from "./pv_bat";
import { landMat, cleanMat, texMat } from "./pv_mat";
import { ramp, CloudCards } from "./pv_skit";
import { rbox, Dyn, canvasTex } from "./pv_pkit";
import { wuv, card, sign } from "./pv_geo";
import { NOINK } from "../bridge/ink";
import { Pen } from "../bridge/toon";
import { YARD, BENCH, DESK, STEP, SHOTS, speakersAt, spkDrop, hash2, FPS } from "./story";
import { drawHead, HeadS } from "./pv_head";
import { drawCrown } from "./pv_things";
import { HEAD_K, B_A, local } from "./pv_kit";
import { Glows } from "./pv_glow";
const face = (silly: boolean, k: number, f: number): HeadS => { const w = Math.sin(f * 0.7) * k; return { who: "bean", lt: -2.3, yaw: 0, pitch: 0, tilt: (silly ? 0.1 : 0.02) * w, lidL: silly ? 0 : 0.12, lidR: silly ? 0 : 0.12, look: [0, silly ? 0.2 : 0.05], wide: 0.95, happy: 0, brow: silly ? 15 : -10, mouth: silly ? (k > 0.3 && Math.floor(f / 4) % 2 ? "o" : "goo") : k > 0.3 && Math.floor(f / 4) % 2 ? "o" : "flat", mk: silly ? 0.9 : 0.6, blush: silly ? 1.5 : 0.3, hl: 0, hy: 0, bL: 0, bR: 0, worry: silly ? 12 : 0, cheek: silly ? 0.6 : 0, rim: "#ffe0a0", ear: 0, eyeK: silly ? 1 : 0, pupil: 1, mad: silly ? 0 : 0.55, goo: silly ? 1 : 0, visor: 0, hatY: 0, k: 0, tuft: false }; };
class Speaker {
  g = new THREE.Group(); private plinth = new THREE.Group(); private dyn = new Dyn(640, 512); private tiles: { m: THREE.Group; r: number }[] = []; private pic: THREE.Mesh; private hot: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D, silly: boolean) {
    const G = cleanMat(), b = new Bat(), W = 1.3, H = 1.5, c = silly ? ["#ff5a5f", "#c22a4a", "#ffd23c"] : ["#5a72b8", "#344a86", "#c8d4f0"]; b.add(ramp(rbox(W, H, 0.5, 0.07, 5), TRS(0, 0, -0.1), c[1], c[0]), G); b.rbox(G, W * 0.88, 0.78, 0.06, 0.05, TRS(0, 0.3, 0.155), c[2], 4); b.rbox(G, W * 0.88, 0.5, 0.05, 0.04, TRS(0, -0.4, 0.15), "#2a1f4a", 4); for (const x of [-1, 1]) for (const y of [-1, 1]) b.rbox(G, 0.09, 0.09, 0.04, 0.02, TRS(x * (W / 2 - 0.045), y * (H / 2 - 0.045), 0.15), c[2], 3); b.build(this.g, true);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const q = new Bat(), m = new THREE.Group(); q.rbox(G, 0.145, 0.125, 0.07, 0.022, TRS(0, 0, 0), silly ? ["#ff8a3a", "#ffd23c", "#ff6fa8"][(i + j) % 3] : ["#8fa0d0", "#7486bc"][(i + j) % 2], 3); q.build(m, false); m.position.set(-0.44 + i * 0.176, -0.25 - j * 0.15, 0.18); this.g.add(m); this.tiles.push({ m, r: Math.hypot(i - 2.5, (j - 1) * 1.2) }); }
    this.dyn.tex.needsUpdate = true; this.pic = card(1.05, 0.69, this.dyn.tex); this.pic.position.set(0, 0.3, 0.187); this.g.add(this.pic); this.hot.push(this.pic.material as THREE.MeshBasicMaterial); this.silly = silly; parent.add(this.g);
    const p = new Bat(); p.add(ramp(rbox(W * 1.12, 2.4, 0.9, 0.04, 3), TRS(0, -H / 2 - 1.2, -0.12), "#e08a5a", "#ffc890"), landMat()); p.rbox(G, W * 1.2, 0.1, 0.98, 0.03, TRS(0, -H / 2 - 0.05, -0.12), "#fff0d0", 3); for (let i = 0; i < 4; i++) p.rbox(G, 0.27, 0.27, 0.04, 0.03, TRS(-0.5 + i * 0.333, -H / 2 - 0.86, 0.335), i % 2 ? "#2fc4c0" : "#ff8a6a", 3); p.build(this.plinth, true); parent.add(this.plinth);
  }
  silly: boolean;
  show(v: boolean) { this.g.visible = this.plinth.visible = v; }
  set(p: [number, number, number], s: number, k: number, on: number, f: number, base = p[1]) {
    this.show(true); this.plinth.position.set(p[0], base, p[2]); this.plinth.scale.setScalar(s); const j = k * Math.sin(f * 1.3); this.g.position.set(...p); this.g.scale.set(s * (1 + 0.026 * j), s * (1 - 0.026 * j), s);
    for (const q of this.tiles) { const w = k * (0.5 + 0.5 * Math.sin(f * 1.1 - q.r * 1.1)); q.m.position.z = 0.18 + 0.1 * w; q.m.scale.setScalar(1 + 0.12 * w); }
    const ff = k > 0.02 ? Math.round(f) : 0, off = on < 0.5; this.dyn.set(`${this.silly}|${ff}|${Math.round(k * 10)}|${off}`, (g) => {
      const P = new Pen(g), q = g.createLinearGradient(0, 0, 0, 512); const C = off ? ["#3a3f74", "#262a54"] : this.silly ? ["#7ff0e0", "#2fb8d0"] : ["#aab8e0", "#6a7cb4"]; q.addColorStop(0, C[0]); q.addColorStop(1, C[1]); g.fillStyle = q; g.fillRect(0, 0, 640, 512); g.globalAlpha = 0.3; for (let i = 0; i < 7; i++) for (let jj = 0; jj < 5; jj++) { if ((i + jj) % 2) continue; g.fillStyle = "#ffffff"; g.fillRect(i * 100 - 20 + 22, jj * 104 + 12, 40, 40); } g.globalAlpha = 1; if (off) return;
      const h = face(this.silly, k, ff), S = 1.7; g.save(); g.translate(332, 352); g.scale(S * (1 + 0.03 * j), S * (1 - 0.03 * j)); drawHead(P, h, [0, 0], 1 / HEAD_K); local(P, -0.06 * B_A, -0.76 * B_A, h.tilt, () => { g.scale(2.35, 2.35); P.ol = 3; drawCrown(P); }); g.restore();
    });
  }
}
export class Yard {
  root = new THREE.Group(); private a: Speaker; private s: Speaker; private bench = new THREE.Group(); private desk = new THREE.Group(); private cl: CloudCards; private pups = new THREE.Group(); private dogs = new THREE.Group(); private sun: Glows;
  constructor() {
    const R = this.root, L = landMat(), G = cleanMat(); this.a = new Speaker(R, true); this.s = new Speaker(R, false);
    for (const [O, grp] of [[YARD, this.desk], [BENCH, this.bench]] as [[number, number, number], THREE.Group][]) {
      const b = new Bat(); b.box(L, -7, -0.1, -7, 7, 0, 4, "#f0b070"); const C = ["#ffb478", "#ffc088", "#f9a86a"];
      const wall = (x0: number, x1: number, y0: number, y1: number, z: number, sd: number) => { b.box(L, x0, y0, z - 0.4, x1, y1, z - 0.03, "#c8744e"); const n = Math.max(1, Math.round((y1 - y0) / 0.34)), h = (y1 - y0) / n; for (let r = 0; r < n; r++) { let x = x0 - (r % 2) * 0.32, i = 0; while (x < x1 - 0.02) { const w = 0.66 * (0.85 + 0.3 * hash2(r + sd, i)), p = Math.max(x0, x), e = Math.min(x1, x + w); if (e - p > 0.08) b.rbox(L, e - p - 0.02, h - 0.02, 0.1, 0.03, TRS((p + e) / 2, y0 + (r + 0.5) * h, z - 0.05), C[Math.floor(3 * hash2(i + sd, r))], 2); x += w; i++; } } };
      const z = -4.4; wall(-7, -2.75, 0, 3.7, z, 1); wall(-1.55, 1.55, 0, 3.7, z, 2); wall(2.75, 7, 0, 3.7, z, 3); wall(-2.75, -1.55, 2.9, 3.7, z, 4); wall(1.55, 2.75, 2.9, 3.7, z, 5); for (const x of [-2.15, 2.15]) { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) b.rbox(L, 0.2 + (i % 2) * 0.07, 0.47, 0.3, 0.03, TRS(x + s * 0.68, 0.24 + i * 0.485, z + 0.03), i % 2 ? "#ffe0b0" : "#fff2d4", 2); for (let i = 0; i < 5; i++) b.rbox(L, 0.33, 0.32, 0.32, 0.03, TRS(x - 0.7 + i * 0.35, 3.05, z + 0.03), i % 2 ? "#ffe0b0" : "#fff2d4", 2); b.box(L, x - 0.6, 0, z - 2.5, x + 0.6, 2.9, z - 2.4, "#ff8f6a"); }
      for (let i = 0; i < 16; i++) if (i % 2) b.rbox(L, 0.5, 0.42, 0.44, 0.035, TRS(-4.2 + i * 0.55, 3.9, z - 0.14), C[i % 3], 2); b.rbox(G, 14, 0.1, 0.5, 0.03, TRS(0, 3.7, z - 0.1), "#fff2d4", 3);
      // broad candy cloths on the wall + cube trees in square tubs
      for (const [x, c1, c2] of [[-0.98, "#e8446a", "#ffd23c"], [0.98, "#2f8fe0", "#ffd23c"]] as [number, string, string][]) { b.rbox(G, 0.62, 1.7, 0.03, 0.012, TRS(x, 2.72, z + 0.03), c1, 2); b.rbox(G, 0.62, 0.09, 0.045, 0.015, TRS(x, 2.0, z + 0.03), c2, 2); b.rbox(G, 0.3, 0.3, 0.05, 0.03, TRS(x, 2.85, z + 0.05, 0, 0, Math.PI / 4), c2, 3); b.rbox(G, 0.74, 0.1, 0.12, 0.03, TRS(x, 3.55, z + 0.05), "#ffe9b0", 3); }
      for (const [x, zz, s] of [[-1.55, -3.0, 1], [1.55, -3.0, 1], [-2.9, -2.4, 1.2], [2.9, -2.4, 1.2]]) { b.rbox(L, 0.5 * s, 0.42 * s, 0.5 * s, 0.03, TRS(x, 0.21 * s, zz), "#2f9ab8", 3); b.rbox(G, 0.56 * s, 0.07, 0.56 * s, 0.02, TRS(x, 0.44 * s, zz), "#ffd98a", 3); b.add(ramp(rbox(0.8 * s, 0.78 * s, 0.8 * s, 0.12, 4), TRS(x, 1.05 * s, zz, 0.25), "#1f8a5a", "#5ccf62"), L); b.add(ramp(rbox(0.56 * s, 0.54 * s, 0.56 * s, 0.1, 4), TRS(x, 1.68 * s, zz, -0.2), "#2f9c56", "#8fe070"), L); }
      if (grp === this.desk) { const D = DESK, zc = (D.z0 + D.z1) / 2, d = D.z1 - D.z0; b.rbox(G, D.x1 - D.x0 + 0.1, 0.09, d + 0.06, 0.03, TRS(0, D.top - 0.045, zc), "#1f9ab0", 4); b.add(ramp(rbox(D.x1 - D.x0, D.top - 0.09, d - 0.04, 0.03, 3), TRS(0, (D.top - 0.09) / 2, zc), "#0f6f8c", "#1a93ac"), G); for (let i = 0; i < 6; i++) { b.rbox(G, 0.5, 0.42, 0.05, 0.03, TRS(-1.4 + i * 0.56, 0.3, D.z1 - 0.01), i % 2 ? "#ffd23c" : "#ff8a6a", 3); b.rbox(G, 0.38, 0.3, 0.05, 0.025, TRS(-1.4 + i * 0.56, 0.3, D.z1 + 0.01), i % 2 ? "#ff9e3a" : "#f0567a", 3); } }
      else { STEP.forEach((s, i) => { const w = 2.6 + 0.3 * i; b.add(ramp(rbox(w, s.y - 0.06, 0.44, 0.03, 3), TRS(0, (s.y - 0.06) / 2, s.z), "#0f7a96", "#1fa0b4"), G); b.rbox(G, w + 0.08, 0.08, 0.5, 0.028, TRS(0, s.y - 0.04, s.z + 0.01), i ? "#ffd98a" : "#ffe9b8", 4); }); for (let i = 0; i < 6; i++) b.rbox(G, 0.36, 0.36, 0.04, 0.03, TRS(-1.1 + i * 0.44, 0.24, 0.225), i % 2 ? "#ffd23c" : "#ff8a6a", 3); }
      grp.position.set(...O); b.build(grp, true); R.add(grp);
    }
    const cu = (g: THREE.Group, x: number, y: number, z: number, w: number, c: string) => { const q = new Bat(); q.rbox(G, w, 0.06, 0.34, 0.028, TRS(BENCH[0] + x, y + 0.018, z), c, 4); q.build(g, true); };
    ([[0, 0, "#ff5f8f"], [-0.44, 0, "#8f6cf4"], [0.44, 0, "#ffb52e"], [-0.23, 1, "#38c8a0"], [0.24, 1, "#ff8a4a"]] as [number, 0 | 1, string][]).forEach(([x, r, c]) => cu(this.pups, x, STEP[r].y, STEP[r].z, 0.38, c)); ([[-0.6, "#8f6cf4"], [0.02, "#ff5f8f"], [0.6, "#ffb52e"]] as [number, string][]).forEach(([x, c]) => cu(this.dogs, x, STEP[0].y, STEP[0].z, 0.46, c)); R.add(this.pups, this.dogs);
    this.cl = new CloudCards(R, "pvYar", [[-26, 9, 20], [-12, 17, 22], [6, 10, 18], [18, 19, 24], [30, 9, 20], [-2, 28, 24]], 400, 0, "#ffffff", "#f2f8ff", "#c8dcf8", "#a0bcec", 0); this.cl.g.position.set(603, 0, 0);
    this.sun = new Glows(R, [{ p: new THREE.Vector3(603 + 90, 160, -330), s: 220 }], 0.3, true); void wuv; void texMat; void sign; void canvasTex; void NOINK;
  }
  update(id: number, f: number) {
    const S = speakersAt(id, f); this.a.show(false); this.s.show(false); for (const s of S) (s.silly ? this.a : this.s).set(s.p, s.s, s.k, s.on, f, s.p[1] - (id === 6 ? spkDrop(f) : 0)); this.pups.visible = id === 8; this.dogs.visible = id >= 9; this.desk.visible = SHOTS[id - 1].place === "yard"; this.bench.visible = !this.desk.visible; this.cl.update((f / FPS) * 2, new THREE.Color("#ffffff"), 1); this.sun.col(0, new THREE.Color("#fff0b0"), 0.5); this.sun.commit(true);
  }
}
