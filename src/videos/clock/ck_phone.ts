// OWNER: cast. PHONE: a flat, broad, square buddy: cobalt body with soft corners, two flat square feet, a screen that is his whole face: two big eyes on top, 8:43 HUGE below. He lives in a raspberry box with a lid (hinged at the back). Nobody ever holds him.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat } from "./ck_mat";
import { rbox, Dyn } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { ramp, mixH } from "./ck_skit";
import { FONT } from "./ck_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ck_glow";
import { LookDef } from "./ck_looks";
import { fkey } from "./ck_kit";
import { BOX, BX, PH, phoneAt, PhoneS, CK_PAL } from "./story";
const INK = "#1c1433";
/** his face: 900 x 840 for a screen of PH.w x PH.h minus the frame */
const face = (g: CanvasRenderingContext2D, s: PhoneS) => {
  const W = 900, H = 840, bg0 = mixH("#1d2a86", "#e8205a", s.mad), bg1 = mixH("#101650", "#8a0f3e", s.mad); g.lineJoin = "round"; g.lineCap = "round";
  g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 96); const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, bg0); l.addColorStop(1, bg1); g.fillStyle = l; g.fill(); g.save(); g.clip();
  const ey = 218, R = 150;
  for (const sd of [-1, 1]) { const x = W / 2 + sd * 208, a = R * 1.06, b = R;
    g.save(); g.beginPath(); g.roundRect(x - a, ey - b, 2 * a, 2 * b, 92); g.fillStyle = "#ffffff"; g.fill(); g.clip(); const px = x + s.look[0] * 74, py = ey + s.look[1] * 66 + 6; g.fillStyle = "#1a1240"; g.beginPath(); g.roundRect(px - 56, py - 60, 112, 120, 46); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(px - 20, py - 24, 21, 0, 7); g.fill();
    if (s.eye > 0.02) { const y = ey - b + 2 * b * Math.min(1, s.eye); g.fillStyle = mixH("#5a7cff", "#ff6a8a", s.mad); g.fillRect(x - a, ey - b, 2 * a, y - ey + b); g.strokeStyle = INK; g.lineWidth = 17; g.beginPath(); g.moveTo(x - a, y); g.lineTo(x + a, y); g.stroke(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 15; g.beginPath(); g.roundRect(x - a, ey - b, 2 * a, 2 * b, 92); g.stroke();
    const t = s.brow < 0 ? -s.brow * 5.2 : 0, up = Math.max(0, s.brow) * 3; if (Math.abs(s.brow) > 0.5) { g.strokeStyle = "#ffffff"; g.lineWidth = 34; g.beginPath(); g.moveTo(x - sd * 118, ey - b + 6 - up + t); g.lineTo(x + sd * 104, ey - b + 6 - up - t * 0.35); if (s.brow < 0) { g.strokeStyle = INK; g.lineWidth = 46; g.stroke(); } } }
  // the numbers, or a small flat mouth while the screen has none
  if (s.num > 0.02) { g.save(); g.translate(W / 2, 604); const k = s.num * (1 + 0.09 * s.big); g.scale(k, k); g.font = `900 400px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("8:43", 0, 20, 800); g.restore(); } else { g.strokeStyle = "#ffffff"; g.lineWidth = 30; g.beginPath(); g.moveTo(W / 2 - 80, 560); g.lineTo(W / 2 + 80, 560); g.stroke(); }
  g.restore();
};
export class Phone {
  root = new THREE.Group(); private body = new THREE.Group(); private lid = new THREE.Group(); private foot = new THREE.Group(); private dyn = new Dyn(900, 840); private scr: THREE.MeshBasicMaterial; private gl: Glows; private box = new THREE.Group();
  constructor() {
    const R = this.root, C = cleanMat(), { w, h, d } = BX, t = 0.045; R.position.set(...BOX); R.add(this.box, this.body);
    // the box: four broad walls and a floor, a cream lid hinged at the back, a lemon band
    { const b = new Bat(), c: [string, string] = ["#c8285e", "#f0487a"]; blk(b, -w / 2, w / 2, 0, h, d / 2 - t, d / 2, c, 0.02, C, 3); blk(b, -w / 2, w / 2, 0, h, -d / 2, -d / 2 + t, c, 0.02, C, 3); for (const s of [-1, 1]) blk(b, s * (w / 2) - (s > 0 ? t : 0), s * (w / 2) + (s > 0 ? 0 : t), 0, h, -d / 2 + 0.01, d / 2 - 0.01, c, 0.02, C, 3); blk(b, -w / 2 + 0.02, w / 2 - 0.02, 0.02, 0.1, -d / 2 + 0.02, d / 2 - 0.02, "#8a1a52", 0.01, C, 1); outline(b.build(this.box, true), 0.004); const e = new Bat(); blk(e, -w / 2 - 0.012, w / 2 + 0.012, h - 0.1, h - 0.035, d / 2 - 0.02, d / 2 + 0.014, "#ffd23a", 0.012, C, 3); outline(e.build(this.box, false), 0.004); }
    { const b = new Bat(); b.add(ramp(rbox(w + 0.05, 0.055, d + 0.05, 0.024, 4), TRS(0, 0.0275, d / 2), "#f0c890", "#fff3d6"), C); outline(b.build(this.lid, true), 0.004); this.lid.position.set(0, h, -d / 2); this.box.add(this.lid); }
    // PHONE
    { const b = new Bat(); b.add(ramp(rbox(PH.w, PH.h, PH.d, 0.05, 6), TRS(0, PH.ft + PH.h / 2, 0), CK_PAL.phoneDk, "#5a86ff"), C); outline(b.build(this.body, true), 0.004); const L = new Bat(), Q = new Bat(); blk(L, -0.17, -0.035, 0, 0.06, -0.04, 0.085, ["#ff9a2a", "#ffc83a"], 0.024, C, 4); outline(L.build(this.body, true), 0.004); blk(Q, 0.035, 0.17, 0, 0.06, -0.04, 0.085, ["#ff9a2a", "#ffc83a"], 0.024, C, 4); outline(Q.build(this.foot, true), 0.004); this.body.add(this.foot); }
    this.scr = new THREE.MeshBasicMaterial({ map: this.dyn.tex, transparent: true, depthWrite: false, fog: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(PH.w - 0.032, PH.h - 0.032), this.scr); m.position.set(0, PH.ft + PH.h / 2, PH.d / 2 + 0.002); m.layers.set(NOINK); m.renderOrder = 2; this.body.add(m);
    this.gl = new Glows(R, [{ p: new THREE.Vector3(), s: 1.2 }], 0.2, true);
  }
  update(_id: number, f: number, _L: LookDef, cam: THREE.Camera) {
    const s = phoneAt(f), y = BX.h + 0.055 + s.y; this.lid.rotation.x = -1.75 * Math.max(0, Math.min(1.1, s.lid)); this.body.visible = !s.in; if (s.in) { this.gl.commit(false); return; }
    const yw = Math.atan2(cam.position.x - BOX[0], cam.position.z - BOX[2]); this.body.position.set(0, y, 0); this.body.rotation.set(0, Math.max(-0.5, Math.min(0.5, yw * 0.8)) * Math.max(0, Math.min(1, (s.y + 0.25) / 0.2)), -s.r); this.body.scale.set(1 - 0.5 * s.sq, 1 + s.sq, 1); this.foot.position.y = s.foot; this.foot.rotation.x = -s.foot * 5;
    this.dyn.set(fkey(s), (g) => face(g, s)); const q = 1 + 0.12 * Math.max(0, s.big); this.scr.color.setRGB(q, q, q); this.gl.pos(0, new THREE.Vector3(BOX[0], y + 0.26, BOX[2] - 0.1)); this.gl.col(0, new THREE.Color(s.mad > 0.5 ? "#ff3a6a" : "#5a8aff"), s.y > -0.1 ? 0.1 * s.num + 0.15 * Math.max(0, s.big) : 0); this.gl.commit(true);
  }
}
