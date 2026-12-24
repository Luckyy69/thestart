// OWNER: lead (sets). THE SPEECH BOARDS of the real-life gags: the same three ready-made boxes as flat square signs with a short tail towards the one who says it. Painted once, always whole, always in front (no depth test); they grow out of their tail.
import * as THREE from "three";
import { canvasTex } from "./yo_pkit";
import { sign } from "./yo_geo";
import { NOINK } from "../bridge/ink";
import { SAYC, Say, SayS, saysAt } from "./story";
import { camB, fromNdc, visH, ASPECT } from "./yo_cam";
const W = 1024, BH = 330, H = 560;
/** the board fills x 24 .. 1000, y 24 .. 24 + BH; the tail runs to (tx, H - 24) */
const tex = (t: Say, tx: number) => canvasTex(`yoSay${t}${tx}`, W, H, (g) => {
  const [a, b, c] = SAYC[t], y1 = 24 + BH, I = "#1c1030", x0 = Math.max(150, Math.min(874, 512 + (tx - 512) * 0.62)); g.lineJoin = "round"; const tail = () => { g.beginPath(); g.moveTo(x0 - 70, y1 - 30); g.lineTo(tx, H - 40); g.lineTo(x0 + 70, y1 - 30); g.closePath(); }, bd = (dy: number) => { g.beginPath(); g.roundRect(24, 24 + dy, W - 48, BH, 44); };
  g.lineWidth = 26; g.strokeStyle = I; g.fillStyle = a; tail(); g.stroke(); bd(26); g.stroke(); bd(0); g.stroke(); bd(26); g.fill(); tail(); g.fill(); const q = g.createLinearGradient(0, 24, 0, y1); q.addColorStop(0, b); q.addColorStop(1, a); bd(0); g.fillStyle = b; g.fill(); g.save(); bd(0); g.clip(); g.fillStyle = "rgba(255,252,236,0.4)"; g.fillRect(0, 24, W, 40); g.restore(); void q; g.lineWidth = 9; bd(0); g.stroke();
  sign(g, t, 512, 24 + BH / 2 + 14, t === "BYE!" ? 268 : 214, c, c, 0.03, 880);
});
export class Says {
  root = new THREE.Group(); private ms: THREE.Mesh[] = [];
  private mesh(i: number) { while (this.ms.length <= i) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, H / W).translate(0, 0, 0), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 60; this.root.add(m); this.ms.push(m); } return this.ms[i]; }
  update(id: number, f: number, cam: THREE.Camera) {
    const L: SayS[] = saysAt(f), B = camB(id, f), d = 1.4, vh = visH(B, d), vw = vh * ASPECT; this.ms.forEach((m) => (m.visible = false));
    L.forEach((s, i) => { if (s.k < 0.02) return; const m = this.mesh(i), w = s.w * vw, u = w / (W - 48), tx = Math.round(Math.max(110, Math.min(914, 512 + ((s.tx - s.x) * vw) / u)) / 8) * 8, mt = m.material as THREE.MeshBasicMaterial; mt.map = tex(s.t, tx);
      // the board's middle on (x, y); it grows out of the tip of its tail
      const cy = (H / 2 - (24 + BH / 2)) * u, px = (tx - 512) * u, py = -(H / 2 - 40) * u, ox = (s.x - 0.5) * vw + px * (1 - s.k), oy = (0.5 - s.y) * vh - cy + py * (1 - s.k); m.position.set(...fromNdc(B, (2 * ox) / vw, (2 * oy) / vh, d)); m.quaternion.copy(cam.quaternion); m.scale.setScalar(W * u * s.k); m.visible = true; });
  }
}
