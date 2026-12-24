// OWNER: lead (sets). THE STUDY: seven people behind one long cream counter in a coral room; the board says LEFT; a coloured panel lights up under everyone who has decided.
import * as THREE from "three";
import { Bat } from "./lr_bat";
import { cleanMat } from "./lr_mat";
import { NOINK } from "../bridge/ink";
import { mixH } from "./lr_skit";
import { blk } from "./lr_blk";
import { signTex } from "./lr_cubes";
import { STUDY, DESK, rowX, lampAt, BEAT, ring } from "./story";
const PC = ["#ff4f8a", "#2fb8d8", "#38b86a", "#ff9a1e", "#ffd23c", "#8a5ae0", "#3a58ff"];
export class Study {
  root = new THREE.Group(); private pan: { m: THREE.Mesh; mat: THREE.MeshLambertMaterial; c: THREE.Color; o: THREE.Color }[] = []; private board = new THREE.Group();
  constructor() {
    const C = cleanMat(), R = this.root, B = new Bat(); R.position.set(...STUDY); B.box(C, -8, -0.1, -4, 8, 0, 3, "#e8806a");
    // the wall: calm coral, a cream block pattern low, two tall soft windows of light far out
    blk(B, -8, 8, 0, 8, -2.6, -2.3, ["#f07a6a", "#ffb49a"], 0.02, C); blk(B, -8, 8, 0, 0.98, -2.35, -2.2, ["#c84a5a", "#e8686a"], 0.03, C); blk(B, -8, 8, 0.98, 1.08, -2.36, -2.12, ["#ffe0b8", "#fff4d8"], 0.03, C);
    for (const s of [-1, 1]) blk(B, s > 0 ? 1.34 : -2.95, s > 0 ? 2.95 : -1.34, 1.6, 4.6, -2.36, -2.26, ["#ff9a80", "#ffcab0"], 0.03, C);
    blk(B, -3.1, 3.1, 0, 0.62, DESK.z0 + 0.04, DESK.z1 - 0.05, ["#e8b890", "#ffe8c4"], 0.03, C); blk(B, -3.2, 3.2, 0.6, 0.93, DESK.z0, DESK.z1, ["#14707e", "#28a8a8"], 0.03, C); blk(B, -3.2, 3.2, 0, 0.05, DESK.z0, DESK.z1 + 0.02, ["#c84a5a", "#e8686a"], 0.03, C); B.build(R, true);
    const g = new THREE.PlaneGeometry(1, 1); void g; for (let i = 0; i < 7; i++) { const mat = new THREE.MeshLambertMaterial(), b = new Bat(); blk(b, -0.17, 0.17, -0.17, 0.17, -0.03, 0.03, ["#ffffff", "#ffffff"], 0.03, mat); const p = new THREE.Group(), m = b.build(p, false)[0]; (mat as THREE.MeshLambertMaterial).vertexColors = false; m.matrixAutoUpdate = true; m.position.set(rowX(i), 0.38, DESK.z1 - 0.03); R.add(m); this.pan.push({ m, mat, c: new THREE.Color(PC[i]), o: new THREE.Color(mixH(PC[i], "#8a6a80", 0.55)) }); }
    const b = new Bat(); blk(b, -1.1, 1.1, -0.56, 0.56, -0.12, 0.06, ["#e8901a", "#ffd23a"], 0.07, C); b.build(this.board, true); this.board.traverse((o) => { o.castShadow = false; }); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.06, 1.0), new THREE.MeshBasicMaterial({ fog: false, map: signTex("SLEFT", 1280, 622, "LEFT", "#2a3fb8", "#ffffff", "#ffd23a") })); s.position.z = 0.068; s.layers.set(NOINK); this.board.add(s); R.add(this.board);
  }
  update(id: number, f: number) {
    const k = f < BEAT.board - 4 ? 0 : Math.min(1, (f - BEAT.board + 5) / 5), y = f < BEAT.board ? 2.6 * (1 - k * k) : ring(f, BEAT.board, 0.08, 4, 0.8);
    this.board.visible = id !== 18; if (id === 16) { this.board.position.set(rowX(1), 2.5 + y, -1.5); this.board.scale.setScalar(0.66); } else { this.board.position.set(-0.84, 2.9, -2.0); this.board.scale.setScalar(1.12); }
    this.pan.forEach(({ m, mat, c, o }, i) => { const l = lampAt(i, f), u = Math.min(1, l); mat.color.copy(o).lerp(c, u); mat.emissive.copy(c).multiplyScalar(0.55 * u); m.position.z = DESK.z1 - 0.03 + 0.03 * l; });
  }
}
