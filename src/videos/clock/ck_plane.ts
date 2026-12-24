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
const W = [-1.35, -0.25, 0.85, 1.85, PL.wx], S = 0.78, SW = 0.92;   // the last window (his) is bigger
export class Plane {
  root = new THREE.Group(); private dyn = new Dyn(640, 640); private pane: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root, C = cleanMat(), zf = PL.hd, top = 0.42 + PL.h * 0.79, b = new Bat();
    // the body: one soft square loaf, cream, sitting in a turquoise tub with an orange rim
    { const q = new THREE.Shape(), x0 = -PL.hl, x1 = PL.hl, y0 = 1.3, r = 1.0, e = 0.14, B = 0.1; q.moveTo(x0 + B, y0); q.lineTo(x1 - B, y0); q.lineTo(x1 - B, top - B - e); q.quadraticCurveTo(x1 - B, top - B, x1 - B - e, top - B); q.lineTo(x0 + B + r, top - B); q.absarc(x0 + B + r, top - B - r, r, Math.PI / 2, Math.PI, false); q.closePath(); const G = new THREE.ExtrudeGeometry(q, { depth: PL.hd * 2 - 2 * B, bevelEnabled: true, bevelSize: B, bevelThickness: B, bevelSegments: 4, curveSegments: 20 }); G.translate(0, 0, -PL.hd + B); b.add(ramp(G, new THREE.Matrix4(), "#ffe6b8", "#fff8e6"), C); } outline(b.build(R, true), 0.004); b.add(ramp(rbox(PL.hl * 2 + 0.06, 1.04, PL.hd * 2 + 0.06, 0.3, 8), TRS(0, 0.9, 0), "#0c8aa4", "#14b8c4"), C); b.add(ramp(rbox(PL.hl * 2 + 0.1, 0.3, PL.hd * 2 + 0.1, 0.045, 5), TRS(0, 1.28, 0), "#ff7a3a", "#ff9a4a"), C); outline(b.build(R, true), 0.045);
    // the fin and the small rear wing: square plates; the main wing: a broad flat slab; the covered feet
    const t = new Bat(); blk(t, 2.35, 3.62, top - 0.7, top + 1.0, -0.16, 0.16, ["#12b4c0", "#2ad0d0"], 0.14, C, 5); blk(t, -1.75, 0.75, 0.86, 1.06, zf - 0.3, zf + 1.1, ["#ff7a3a", "#ffa04a"], 0.09, C, 5); blk(t, -1.45, -0.2, 0.32, 0.86, zf + 0.35, zf + 0.95, ["#ffd23a", "#ffe27a"], 0.16, C, 6); for (const x of [-2.6, 1.7]) { blk(t, x - 0.5, x + 0.5, -0.42, 0.62, zf - 0.75, zf - 0.02, ["#0a7a94", "#12a8b8"], 0.14, C, 5); } outline(t.build(R, true), 0.004);
    const win = (x: number, y: number, w: number, h: number, map: THREE.Texture) => { const f = new Bat(); blk(f, x - w / 2 - 0.08, x + w / 2 + 0.08, y - h / 2 - 0.08, y + h / 2 + 0.08, zf - 0.01, zf + 0.03, ["#0c8aa4", "#14b4c4"], 0.02, C, 3); outline(f.build(R, false), 0.024); const mt = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mt); m.position.set(x, y, zf + 0.034); m.layers.set(NOINK); m.renderOrder = 2; R.add(m); this.pane.push(mt); };
    const glass = canvasTex("ckGlass", 256, 256, (g) => { g.beginPath(); g.roundRect(6, 6, 244, 244, 52); g.clip(); const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, "#ffd68a"); l.addColorStop(1, "#ffb070"); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(0, 150); g.lineTo(150, 0); g.lineTo(200, 0); g.lineTo(0, 200); g.fill(); g.lineWidth = 10; g.strokeStyle = "#1c1433"; g.beginPath(); g.roundRect(6, 6, 244, 244, 52); g.stroke(); });
    W.forEach((x, i) => win(x, PL.wy + (i === W.length - 1 ? 0.49 : 0.42), i === W.length - 1 ? SW : S, i === W.length - 1 ? SW : S, i === W.length - 1 ? this.dyn.tex : glass));
    // the pilots' window: broad, dark, slanted to the front
    { const g = (pad: number) => { const q = new THREE.Shape(), P = [[-3.36, 1.78], [-2.18, 1.78], [-2.18, 2.5], [-3.02, 2.5]].map(([x, y]) => [x + (x < -2.9 ? -pad : pad), y + (y > 2 ? pad : -pad)]), R0 = 0.13; P.forEach(([x, y], k) => { const a = P[(k + 3) % 4], c = P[(k + 1) % 4], l1 = Math.hypot(a[0] - x, a[1] - y), l2 = Math.hypot(c[0] - x, c[1] - y), s1 = [x + ((a[0] - x) / l1) * R0, y + ((a[1] - y) / l1) * R0], s2 = [x + ((c[0] - x) / l2) * R0, y + ((c[1] - y) / l2) * R0]; if (k) q.lineTo(s1[0], s1[1]); else q.moveTo(s1[0], s1[1]); q.quadraticCurveTo(x, y, s2[0], s2[1]); }); q.closePath(); return new THREE.ShapeGeometry(q, 6); }; ["#1c1433", "#14b4c4", "#1c1433", "#24408a"].forEach((c, k) => { const m = new THREE.Mesh(g([0.125, 0.1, 0.022, 0][k]), new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.z = zf + 0.012 + 0.006 * k; m.layers.set(NOINK); m.renderOrder = 2 + k; R.add(m); }); const h = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.1), new THREE.MeshBasicMaterial({ color: "#7ab0ff", fog: false })); h.position.set(-2.6, 2.34, zf + 0.04); h.layers.set(NOINK); h.renderOrder = 7; R.add(h); }
  }
  update(_id: number, f: number, o: { x: number; y: number; womb: boolean } | undefined, L: LookDef) {
    this.root.visible = !!o; if (!o) return; this.root.position.set(PLANE[0] + o.x, PLANE[1] - 0.1 + o.y, PLANE[2]); const w = wombAt(f), dim = Math.min(1, L.tint[0]); this.pane.forEach((m) => m.color.setRGB(0.6 + 0.4 * dim, 0.6 + 0.4 * dim, 0.6 + 0.4 * dim));
    this.dyn.set(o.womb ? fkey(w) : "no", (g) => { g.beginPath(); g.roundRect(15, 15, 610, 610, 130); g.save(); g.clip(); const l = g.createLinearGradient(0, 0, 0, 640); l.addColorStop(0, "#ffe09a"); l.addColorStop(1, "#ffb878"); g.fillStyle = l; g.fillRect(0, 0, 640, 640); if (o.womb) { const p = new Pen(g), k = 860 / UM; g.save(); g.translate(320 - 300 * k, 372 - (975 - 0.56 * UM) * k); g.scale(k, k); drawWombat(p, { ...w }, -2.3, true); g.restore(); } g.restore(); g.lineWidth = 25; g.strokeStyle = "#1c1433"; g.beginPath(); g.roundRect(15, 15, 610, 610, 130); g.stroke(); });
  }
}
