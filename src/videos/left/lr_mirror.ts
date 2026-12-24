// OWNER: lead (sets). THE MIRROR ROOM: a calm lilac room with one square window, one sun, the sloth on its block. Only the viewer's LEFT half of it is ever seen: lr_fold.ts mirrors it over the middle, exactly.
import * as THREE from "three";
import { Bat } from "./lr_bat";
import { cleanMat } from "./lr_mat";
import { canvasTex } from "./lr_pkit";
import { NOINK } from "../bridge/ink";
import { blk } from "./lr_blk";
import { MIRROR, DESK } from "./story";
export class Mirror {
  root = new THREE.Group();
  constructor() {
    const C = cleanMat(), R = this.root, B = new Bat(); R.position.set(...MIRROR);
    B.box(C, -6, -0.1, -4, 6, 0, 3, "#b890f0"); const wall: [string, string] = ["#a480ee", "#dcc4ff"];
    // the wall with one big square window (both halves), a warm band on the floor, the seam of light in the middle
    for (const s of [-1, 1]) { const X = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a]); blk(B, ...X(0.0, 0.36), 0, 5, -2.4, -2.1, wall, 0.02, C); blk(B, ...X(1.62, 4), 0, 5, -2.4, -2.1, wall, 0.02, C); blk(B, ...X(0.36, 1.62), 0, 1.55, -2.4, -2.1, [wall[0], "#bfa0f6"], 0.02, C); blk(B, ...X(0.36, 1.62), 2.8, 5, -2.4, -2.1, ["#c8acfa", wall[1]], 0.02, C);
      for (const [a, b, y0, y1] of [[0.3, 0.42, 1.48, 2.88], [1.56, 1.68, 1.48, 2.88], [0.3, 1.68, 1.46, 1.6], [0.3, 1.68, 2.76, 2.9]] as number[][]) blk(B, ...X(a, b), y0, y1, -2.2, -1.98, ["#ffb83a", "#ffe07a"], 0.03, C);
      blk(B, ...X(0.26, 0.98), 0, 0.62, -1.4, -0.7, ["#1ea8a0", "#6ae8d0"], 0.05, C); blk(B, ...X(0.4, 0.84), 0.12, 0.5, -0.8, -0.67, ["#ff8a4a", "#ffc070"], 0.03, C); }
    blk(B, -0.05, 0.05, 0, 5, -2.14, -2.06, ["#ffd04a", "#fff0a0"], 0.02, C);
    blk(B, -3, 3, 0, DESK.top, DESK.z0, DESK.z1, ["#d8487a", "#ff96ac"], 0.05, C); for (let i = -2; i <= 2; i++) blk(B, i * 0.7 - 0.29, i * 0.7 + 0.29, 0.06, 0.56, DESK.z1 - 0.1, DESK.z1 + 0.012, i & 1 ? ["#ffb03a", "#ffdc7a"] : ["#b83070", "#f0709a"], 0.04, C); B.build(R, true);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(5, 2), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("lrMirV", 1000, 400, (g) => { const q = g.createLinearGradient(0, 0, 0, 400); q.addColorStop(0, "#58c8f4"); q.addColorStop(0.6, "#b8f0f0"); q.addColorStop(1, "#fff0b8"); g.fillStyle = q; g.fillRect(0, 0, 1000, 400); g.fillStyle = "#fff6c0"; g.beginPath(); g.arc(322, 205, 62, 0, 7); g.fill(); g.fillStyle = "#ffd84a"; g.beginPath(); g.arc(322, 205, 48, 0, 7); g.fill(); g.fillStyle = "#58c878"; g.fillRect(130, 316, 130, 90); g.fillStyle = "#3aa868"; g.fillRect(240, 340, 190, 60); }) })); v.position.set(0, 2.17, -2.3); v.layers.set(NOINK); R.add(v);
  }
  update() {}
}
