// OWNER: lead (sets). THE ROOF AT SUNSET: one broad ledge with the bird on it, a far town of calm big blocks before the huge sun; the house opposite with its broad windows (their single flaps fly up one after the other).
import * as THREE from "three";
import { Bat } from "./so_bat";
import { cleanMat, glowMat } from "./so_mat";
import { blk, Rmp } from "./so_blk";
import { outline } from "./so_line";
import { Glows } from "./so_glow";
import { NOINK } from "../bridge/ink";
import { CITY, FAC, WY, WINS, winAt, cityAt, BEAT } from "./story";
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export class City {
  root = new THREE.Group(); private town: THREE.Group; private house: THREE.Group; private flap: THREE.Group[] = []; private inn: THREE.MeshBasicMaterial[] = []; private glow: Glows;
  constructor() {
    const R = grp(this.root, ...CITY), B = new Bat();
    // the ledge: a wide flat cap, two rows of big smooth blocks under it
    blk(B, -5, 5, -0.17, 0, -0.42, 0.5, ["#e87a6a", "#ffd0a0"], 0.04); for (let i = -4; i <= 4; i++) { blk(B, i * 1.24 - 0.614, i * 1.24 + 0.614, -0.78, -0.17, -0.3, 0.36, i % 2 ? ["#7a3a8a", "#c85a90"] : ["#843e8c", "#d4648e"], 0.045); blk(B, i * 1.24 - 0.614 + 0.62, i * 1.24 + 0.614 + 0.62, -1.42, -0.79, -0.3, 0.36, i % 2 ? ["#4a2a7a", "#8a4490"] : ["#523084", "#944a92"], 0.045); } blk(B, -5, 5, -3, -1.43, -0.3, 0.3, ["#2a1a5a", "#5a2f80"], 0.02); outline(B.build(R, true), 0.004);
    // the town
    const T = (this.town = grp(R)), Q = new Bat(), W = new Bat(), C: Rmp[] = [["#c84a78", "#8a3a88"], ["#e0607a", "#a04488"], ["#a83e80", "#6a3288"]]; for (const [x, w, h, z, c] of [[-6.4, 2.3, 1.9, -13, 0], [-2.6, 1.5, 0.5, -14, 1], [0.2, 1.8, -0.4, -13, 2], [4.4, 2.2, 1.2, -14, 0], [8, 1.8, 2.6, -13, 1], [-9.4, 3, 3.1, -19, 1], [-3.8, 2.6, 1.7, -20, 2], [2.0, 2.4, 0.5, -21, 1], [7.6, 3, 2.3, -20, 2]] as [number, number, number, number, number][]) { blk(Q, x - w, x + w, -7, h, z - 1.5, z + 1.5, C[c], 0.08); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if ((i + j + c) % 2) blk(W, x + (i - 0.5) * w - 0.42, x + (i - 0.5) * w + 0.42, h - 1.15 - j * 1.25, h - 0.5 - j * 1.25, z + 1.48, z + 1.56, "#ffd880", 0.03, glowMat(0.4)); } outline(Q.build(T, false), 0); outline(W.build(T, false), 0); void cleanMat;
    // ---- the house opposite
    const H = (this.house = grp(R, 0, 0, -FAC)), P = new Bat(), w = 0.52, hh = 1.16, cols = [-1, 0, 1], X = (c: number) => c * 1.52; const wall: Rmp = ["#c8486a", "#ff8a78"]; for (let r = -1; r <= 2; r++) { const y0 = WY(r), y1 = y0 + hh; blk(P, -5, 5, y1, WY(r + 1), -0.25, 0, wall, 0.004); for (const [a, b] of [[-5, X(-1) - w], [X(-1) + w, X(0) - w], [X(0) + w, X(1) - w], [X(1) + w, 5]]) blk(P, a, b, y0, y1, -0.25, 0, wall, 0.004); } P.build(H, true, NOINK);
    const S = new Bat(); for (let r = -1; r <= 2; r++) for (const c of cols) { const y0 = WY(r), y1 = y0 + hh, x = X(c), k = 0.085; blk(S, x - w - k - 0.06, x + w + k + 0.06, y0 - k - 0.04, y0 + 0.005, -0.2, 0.17, ["#ffc890", "#fff0c8"], 0.03); blk(S, x - w - k, x + w + k, y1 - 0.005, y1 + k, -0.2, 0.07, ["#ffc890", "#fff0c8"], 0.02); for (const s of [-1, 1]) blk(S, x + s * (w + k / 2) - k / 2 - 0.004, x + s * (w + k / 2) + k / 2 + 0.004, y0, y1, -0.2, 0.06, ["#ffc890", "#fff0c8"], 0.02); } outline(S.build(H, true), 0.004);
    const it: { p: THREE.Vector3; s: number; bias: number }[] = []; for (let r = -1; r <= 2; r++) for (const c of cols) { const i = WINS.findIndex(([a, b]) => a === c && b === r), m = new THREE.MeshBasicMaterial({ color: "#ffd070" }), bk = new Bat(); if (i >= 0) { this.inn[i] = m; bk.box(m, X(c) - w - 0.05, WY(r) - 0.05, -1.0, X(c) + w + 0.05, WY(r) + hh + 0.05, -0.96); bk.build(H, false, NOINK); }
      const g = grp(H, X(c), WY(r) + hh, 0.02), F = new Bat(); blk(F, -w, w, -hh, 0, -0.05, 0.03, ["#0e6a8a", "#2ab0b8"], 0.03); blk(F, -w + 0.12, w - 0.12, -hh + 0.12, -0.12, 0.02, 0.055, ["#1c86a0", "#4ad0cc"], 0.03); outline(F.build(g, true), 0.004); if (i >= 0) { this.flap[i] = g; it[i] = { p: new THREE.Vector3(CITY[0] + X(c), WY(r) + hh / 2, -FAC + 0.1), s: 2.6, bias: 0.1 }; } }
    this.glow = new Glows(this.root, it, 0.3, true);
  }
  update(id: number, f: number) { this.house.visible = id === 13; this.town.visible = id !== 13; this.flap.forEach((g, i) => { const k = winAt(f, i); g.rotation.x = -1.95 * k; this.glow.col(i, new THREE.Color("#ffb040"), (i === 5 ? 0.12 : 0.42) * k); }); this.glow.commit(id === 13); const g = f - BEAT.sing; this.town.position.y = id === 12 && g > 0 && g < 14 ? 0.5 * Math.abs(Math.sin((g / 14) * Math.PI * 2)) * (1 - g / 14) : 0; void cityAt; }
}
