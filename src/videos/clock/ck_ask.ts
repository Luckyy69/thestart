// OWNER: lead (sets). What the passengers want to know: one big soft white bubble with a flat square clock (8:43) and a question mark. It stands over their heads in the reverse picture.
import * as THREE from "three";
import { decal, canvasTex } from "./ck_pkit";
import { FONT } from "./ck_geo";
import { askAt } from "./story";
const INK = "#1c1433";
export class Ask {
  root = new THREE.Group(); private m: THREE.Mesh;
  constructor() {
    const t = canvasTex("ckAsk", 1100, 620, (g) => { g.lineJoin = "round"; const shape = () => { g.beginPath(); g.moveTo(480, 480); g.lineTo(550, 590); g.lineTo(620, 480); g.closePath(); g.roundRect(30, 30, 1040, 460, 170); }; g.strokeStyle = INK; g.lineWidth = 40; shape(); g.stroke(); g.fillStyle = "#ffffff"; shape(); g.fill();
      // the clock: a square face, two short hands: 8:43
      g.fillStyle = "#ffd23a"; g.lineWidth = 24; g.beginPath(); g.roundRect(170, 92, 336, 336, 84); g.fill(); g.stroke(); const cx = 338, cy = 260, H = (a: number, r: number, w: number, c: string) => { g.lineCap = "round"; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * r, cy - Math.cos(a) * r); g.stroke(); }; g.fillStyle = INK; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; g.beginPath(); g.arc(cx + Math.sin(a) * 134, cy - Math.cos(a) * 134, 11, 0, 7); g.fill(); } H((43 / 60) * 2 * Math.PI, 112, 24, INK); H(((8 + 43 / 60) / 12) * 2 * Math.PI, 72, 34, "#e8203e"); g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fillStyle = INK; g.fill();
      g.font = `900 380px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 40; g.strokeStyle = INK; g.strokeText("?", 760, 280); g.fillStyle = "#ff5a4a"; g.fillText("?", 760, 280); });
    this.m = decal(1.1, 0.62, t, 9); this.root.add(this.m);
  }
  update(f: number, cam: THREE.Camera) { const k = askAt(f); this.root.visible = k > 0.02; if (!this.root.visible) return; this.m.position.set(0, 2.3 + 0.012 * Math.sin(f * 0.22), 3.0); this.m.quaternion.copy(cam.quaternion); this.m.scale.setScalar(0.92 * k); }
}
