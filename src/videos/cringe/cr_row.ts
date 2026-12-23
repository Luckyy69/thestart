// OWNER: lead (sets). THE ROW OF THOUGHTS (ROW): three bright little stages side by side, one strong colour each; a wall of square cushions in relief, a flat shelf in front (the calm strip).
import * as THREE from "three";
import { Bat, TRS } from "./cr_bat";
import { cleanMat } from "./cr_mat";
import { ramp, mixH } from "./cr_skit";
import { rbox } from "./cr_pkit";
import { ROW, hash2 } from "./story";
const C = [["#1fb8b4", "#0e8a9c", "#ffd23c", "#e8446a"], ["#f0457e", "#b8205e", "#ffb52e", "#3a48c8"], ["#7a4ae0", "#5428b0", "#2fd0c4", "#ff7a3a"]];
export class Row {
  root = new THREE.Group(); private sq: { m: THREE.Mesh; x: number; y: number; i: number }[] = [];
  constructor() {
    this.root.position.set(...ROW); const L = cleanMat(), b = new Bat(); for (let s = 0; s < 3; s++) {
      const X = 4 * s, [a, d, e, k] = C[s]; b.box(L, X - 2, -0.1, -1.6, X + 2, 5, -1.5, d); for (let i = 0; i < 7; i++) for (let j = 0; j < 8; j++) { const h = 0.1 + 0.07 * ((i * 3 + j * 5) % 3); b.rbox(L, 0.44, 0.44, h, 0.05, TRS(X - 1.41 + i * 0.47, 0.6 + j * 0.47, -1.5 + h / 2), (i + j) % 5 === 2 ? e : mixH(a, d, 0.55 * ((i + j) % 2) + 0.2 * hash2(i, j + s)), 3); }
      for (const q of [-1, 1]) b.add(ramp(rbox(0.12, 6, 2.6, 0.02, 2), TRS(X + q * 1.75, 2.4, -0.2), d, a), L); b.box(L, X - 2, -0.1, -1.6, X + 2, 0, 3, d);
      b.add(ramp(rbox(3.3, 0.62, 0.6, 0.03, 3), TRS(X, 0.31, 0.66), mixH(k, "#1a1048", 0.35), k), L); b.rbox(L, 3.36, 0.06, 0.66, 0.025, TRS(X, 0.63, 0.66), e, 4); for (let i = 0; i < 4; i++) b.rbox(L, 0.62, 0.34, 0.07, 0.014, TRS(X - 1.11 + i * 0.74, 0.3, 0.955), mixH(k, "#ffffff", 0.12), 3);
    } b.build(this.root, true);
  }
  update(_f: number) { void this.sq; }
}
