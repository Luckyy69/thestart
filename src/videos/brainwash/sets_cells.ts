// OWNER: agent a (sets). THE CELLS (local to CELLS; shot 3, look "cells"): the CELL GARDEN's closed soft dome (see sets_layout CELLSD):
//   THE BACKDROP a painted half-cylinder (unlit, sharp): deep navy at the foot -> soft violet -> indigo, a soft aqua night-wash glow low in
//                the middle, big out-of-focus PASTEL BUBBLES (never stars that read as space, never anatomy); a dim indigo DOME cap closes it.
//   THE FLOOR    a soft lit floor (an aqua glow under the garden fading to navy, faint round ripples).
//   THE DRIFT    a mid layer of soft glowing pastel BUBBLES floating between the backdrop and the cell wall (slow bob + rise, t-based: shot 3
//                has hard cuts both sides): depth + parallax in the glide 420-444, seen through the gaps.
// The cell wall + the stream are body's / props'. The watermark corner (inWatermarkCells) gets no drifting bubble.
import * as THREE from "three";
import { CELLS, CELL_Z, GROUND_Y, CELL_D, CELL_Y0, CELL_ROWS, hash2 } from "./story";
import { hm } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { inWatermarkCells } from "./sets_layout";
import { bwCellBackTex, bwCellFloorTex } from "./sets_bwtex";
import { cornerGuard } from "./sets_dmkit";

/** a soft see-through bubble (a pale fill, a brighter rim, a highlight) */
const bubbleTex = () => ctex("bwTCeBub", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 60);
  gr.addColorStop(0, "rgba(255,255,255,0.12)"); gr.addColorStop(0.75, "rgba(255,255,255,0.22)"); gr.addColorStop(0.9, "rgba(255,255,255,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(44, 40, 12, 7, -0.6, 0, Math.PI * 2); g.fill();
});
const BUB_COLS = ["#ffc8dc", "#c8e8ff", "#d8f4c8", "#fff0b8", "#e0d0ff", "#8af0ff"];
const BACK_R = 5.6, BACK_Z = CELL_Z + 1.0;

export class CellsShell {
  root = new THREE.Group();
  private bubs: { m: THREE.Mesh; p: THREE.Vector3; ph: number; s: number }[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...CELLS);
    // the backdrop (unlit painted half-cylinder, the back half) + the dome cap
    const H0 = -0.4, H1 = 6.4;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(BACK_R, BACK_R, H1 - H0, 96, 1, true, Math.PI * 0.5, Math.PI),
      cornerGuard(new THREE.MeshBasicMaterial({ map: bwCellBackTex(), side: THREE.BackSide, fog: false }), 0.35));
    back.position.set(0, (H0 + H1) / 2, BACK_Z); back.layers.set(NOINK); R.add(back);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(BACK_R, 48, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#20265a", side: THREE.BackSide, fog: false }));
    dome.position.set(0, H1 - 0.02, BACK_Z); dome.scale.set(1, 0.4, 1); dome.layers.set(NOINK); R.add(dome);
    // the soft floor (lit: the cells sit on it)
    const floor = new THREE.Mesh(new THREE.CircleGeometry(BACK_R + 0.6, 72), hm("bwCeFloor", { map: bwCellFloorTex() }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, GROUND_Y, BACK_Z); floor.receiveShadow = true; R.add(floor);
    // THE DRIFT: soft glowing bubbles behind the cell wall (z between the wall and the backdrop)
    const tex = bubbleTex(), top = CELL_Y0 + CELL_D * (CELL_ROWS - 0.5);
    for (let i = 0; i < 26; i++) {
      const x = -3.6 + 7.2 * hash2(i, 1), y = 0.3 + (top + 0.6) * hash2(i, 2), z = CELL_Z - 0.6 - 2.6 * hash2(i, 3), s = 0.14 + 0.3 * hash2(i, 4);
      const p = new THREE.Vector3(x, y, z);
      if (inWatermarkCells(p.clone().add(new THREE.Vector3(...CELLS)), s + 0.3)) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, color: BUB_COLS[i % BUB_COLS.length], transparent: true, depthWrite: false, fog: false, opacity: 0.55 + 0.3 * hash2(i, 5) }));
      m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      this.bubs.push({ m, p, ph: hash2(i, 6) * 6.28, s });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    for (const b of this.bubs) {
      b.m.position.set(b.p.x + 0.05 * Math.sin(t * 0.7 + b.ph), b.p.y + 0.08 * Math.sin(t * 0.9 + b.ph * 1.3) + 0.04 * t, b.p.z);
      b.m.scale.setScalar(2 * b.s * (1 + 0.04 * Math.sin(t * 1.3 + b.ph)));
      if (cam) b.m.quaternion.copy(cam.quaternion);
    }
  }
}
