// OWNER: lead (sets). HIS PLANE: a broad, friendly, boxy loaf seen from the side, always behind the glass: turquoise below, cream above, one orange stripe, big square windows, a square fin, covered square feet. In the last picture THE WOMBAT sits at the last window and does not look up.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat } from "./ck_mat";
import { canvasTex, rbox, Dyn } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { ramp } from "./ck_skit";
import { NOINK } from "../bridge/ink";
import { Pen } from "../bridge/toon";
import { LookDef } from "./ck_looks";
import { PLANE, PL, wombAt } from "./story";
import { drawWombat } from "./ck_wombat";
import { UM, fkey } from "./ck_kit";
const W = [-2.15, -0.92, 0.31, 1.54, 2.77, 4.0], S = 0.84;
export class Plane {
  root = new THREE.Group(); private dyn = new Dyn(640, 640); private pane: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root, C = cleanMat(), zf = PL.hd, top = 0.42 + PL.h * 0.79, b = new Bat();
    // the body: one soft square loaf in two colours
    const body = ramp(rbox(PL.hl * 2, top - 0.42, PL.hd * 2, 0.62, 10), TRS(0, (top + 0.42) / 2, 0), "#0fa8b8", "#fff4d8"), p = body.getAttribute("position"), c = body.getAttribute("color") as THREE.BufferAttribute, lo = new THREE.Color("#12b4c0"), ld = new THREE.Color("#0c8aa4"), hi = new THREE.Color("#fff6e0"), q = new THREE.Color();
    for (let i = 0; i < p.count; i++) { q.copy(ld).lerp(hi, Math.min(1, Math.max(0, (p.getY(i) - 0.42) / 1.2))); void lo; c.setXYZ(i, q.r, q.g, q.b); }
    b.add(body, C); const body0 = b.build(R, true); outline(body0, 0.004);
    // the fin and the small rear wing: square plates; the main wing: a broad flat slab; the covered feet
    const t = new Bat(); blk(t, 3.5, 5.0, top - 0.5, top + 1.45, -0.16, 0.16, ["#12b4c0", "#2ad0d0"], 0.14, C, 5); blk(t, -1.7, 0.95, 0.78, 0.98, zf - 0.3, zf + 1.05, ["#ff7a3a", "#ffa04a"], 0.09, C, 5); for (const x of [-3.1, 1.5]) { blk(t, x - 0.5, x + 0.5, -0.42, 0.62, zf - 0.75, zf - 0.02, ["#0a7a94", "#12a8b8"], 0.14, C, 5); } outline(t.build(R, true), 0.004);
    // painted on its flat side: the lower half, one stripe (a flat sheet, no line of its own), the windows
    const art = canvasTex("ckPlane", 2048, 512, (g) => { g.clearRect(0, 0, 2048, 512); g.fillStyle = "#12b0be"; g.fillRect(0, 300, 2048, 212); g.fillStyle = "#ff8a3a"; g.fillRect(0, 262, 2048, 44); }); const w0 = 9.16, a = new THREE.Mesh(new THREE.PlaneGeometry(w0, w0 / 4), new THREE.MeshBasicMaterial({ map: art, transparent: true, depthWrite: false, fog: false })); a.position.set(0, 1.62, zf + 0.004); a.renderOrder = 1; a.layers.set(NOINK); void a;
    const win = (x: number, y: number, w: number, h: number, map: THREE.Texture) => { const f = new Bat(); blk(f, x - w / 2 - 0.08, x + w / 2 + 0.08, y - h / 2 - 0.08, y + h / 2 + 0.08, zf - 0.06, zf + 0.03, ["#0c8aa4", "#14b4c4"], 0.2, C, 6); outline(f.build(R, false), 0.003); const mt = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mt); m.position.set(x, y, zf + 0.034); m.layers.set(NOINK); m.renderOrder = 2; R.add(m); this.pane.push(mt); };
    const glass = canvasTex("ckGlass", 256, 256, (g) => { g.beginPath(); g.roundRect(6, 6, 244, 244, 52); g.clip(); const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, "#ffd68a"); l.addColorStop(1, "#ffb070"); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(0, 150); g.lineTo(150, 0); g.lineTo(200, 0); g.lineTo(0, 200); g.fill(); g.lineWidth = 10; g.strokeStyle = "#1c1433"; g.beginPath(); g.roundRect(6, 6, 244, 244, 52); g.stroke(); });
    W.forEach((x, i) => win(x, PL.wy + 0.34, S, S, i === W.length - 1 ? this.dyn.tex : glass)); win(-4.02, PL.wy + 0.42, 1.0, 0.72, glass);
  }
  update(_id: number, f: number, o: { x: number; y: number; womb: boolean } | undefined, L: LookDef) {
    this.root.visible = !!o; if (!o) return; this.root.position.set(PLANE[0] + o.x, PLANE[1] - 0.1 + o.y, PLANE[2]); const w = wombAt(f), dim = Math.min(1, L.tint[0]); this.pane.forEach((m) => m.color.setRGB(0.6 + 0.4 * dim, 0.6 + 0.4 * dim, 0.6 + 0.4 * dim));
    this.dyn.set(o.womb ? fkey(w) : "no", (g) => { g.beginPath(); g.roundRect(15, 15, 610, 610, 130); g.save(); g.clip(); const l = g.createLinearGradient(0, 0, 0, 640); l.addColorStop(0, "#ffe09a"); l.addColorStop(1, "#ffb878"); g.fillStyle = l; g.fillRect(0, 0, 640, 640); if (o.womb) { const p = new Pen(g), k = 860 / UM; g.save(); g.translate(320 - 300 * k, 372 - (975 - 0.56 * UM) * k); g.scale(k, k); drawWombat(p, { ...w }, -2.3, true); g.restore(); } g.restore(); g.lineWidth = 25; g.strokeStyle = "#1c1433"; g.beginPath(); g.roundRect(15, 15, 610, 610, 130); g.stroke(); });
  }
}
