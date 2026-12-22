// OWNER: agent b (props). THE GLASS in the round windows of the brain room (story WINS): a soft curved gleam top left, a thin one bottom right, a little frost low on the rim. The middle stays perfectly clear:
// the giant chick's eyes are never covered.
import * as THREE from "three";
import { canvasTex, TAU } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { ROOM, WALL_Z, WINS, hash2 } from "./story";
export class WindowGlass {
  constructor(root: THREE.Object3D) {
    const tex = (v: number) => canvasTex("cuGlass" + v, 512, 512, (g) => {
      const c = 256; g.beginPath(); g.arc(c, c, 254, 0, TAU); g.clip();
      const e = g.createRadialGradient(c, c, 196, c, c, 256); e.addColorStop(0, "rgba(120,60,160,0)"); e.addColorStop(1, "rgba(80,20,110,0.42)"); g.fillStyle = e; g.fillRect(0, 0, 512, 512);
      // frost: soft round dabs along the lower rim
      for (let i = 0; i < 26; i++) { const a = Math.PI * (0.16 + 0.68 * (i / 25)) + 0.1 * (hash2(i, v) - 0.5), r = 14 + 24 * hash2(i, v + 3) * Math.sin(Math.PI * (i / 25)), x = c + Math.cos(a) * 250, y = c + Math.sin(a) * 250, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,0.85)"); q.addColorStop(0.7, "rgba(240,246,255,0.6)"); q.addColorStop(1, "rgba(230,240,255,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
      g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 17; g.beginPath(); g.arc(c, c, 222, Math.PI * (1.12 + 0.03 * v), Math.PI * (1.34 + 0.03 * v)); g.stroke(); g.beginPath(); g.arc(c, c, 222, Math.PI * (1.41 + 0.03 * v), Math.PI * (1.412 + 0.03 * v)); g.stroke(); g.strokeStyle = "rgba(255,255,255,0.3)"; g.lineWidth = 9; g.beginPath(); g.arc(c, c, 228, -0.28 * Math.PI, -0.08 * Math.PI); g.stroke();
    });
    WINS.forEach(([x, y, r], i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshBasicMaterial({ map: tex(i % 3), transparent: true, depthWrite: false, fog: false })); m.position.set(ROOM[0] + x, y, ROOM[2] + WALL_Z - 0.05); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 5; root.add(m); });
  }
}
