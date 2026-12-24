// OWNER: lead (sets). THE WOMBAT'S OFFICE: calm grey-green, one high broad counter, a slow belt that ends at a tipping plate, a small wide desk with one big flat button; low in the counter's front a broad flat square flap: TRASH. A square sign hangs from the ceiling and flips: LATE?, BROKEN, LAZY.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat, tintMat } from "./ck_mat";
import { canvasTex, rbox } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { ramp } from "./ck_skit";
import { FONT } from "./ck_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ck_glow";
import { LookDef } from "./ck_looks";
import { Parcels } from "./ck_parcel";
import { OFF, CT, SLOT, WOM, DESK_H, HATCH, SIGN, parcelsAt, plateAt, doorAt, quakeAt, trashAt, signAt, wombAt } from "./story";
const INK = "#1c1433", plate = (key: string, w: number, h: number, bg: string, s: string, col: string, px: number) => canvasTex(key, w, h, (g) => { g.beginPath(); g.roundRect(30, 30, w - 60, h - 60, 60); g.fillStyle = bg; g.fill(); if (s) { g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, w / 2, h / 2 + px * 0.04, w - 170); } void INK; });
const ZF = 0;
export class Office {
  root = new THREE.Group(); private desk = new THREE.Group(); private tip = new THREE.Group(); private flap = new THREE.Group(); private sign = new THREE.Group(); private par: Parcels; private face: THREE.MeshBasicMaterial; private rim = tintMat(); private tr: THREE.MeshBasicMaterial; private gl: Glows; private btn = new THREE.Group();
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...OFF); R.add(this.desk, this.sign); const D = this.desk, Z = -2.1;
    // the room: two calm fields, one broad shelf line
    { const b = new Bat(); blk(b, -7, 7, -0.2, 3.35, Z - 0.2, Z, ["#5f8088", "#86a8a6"], 0.004, C, 1); blk(b, -7, 7, 3.35, 9, Z - 0.2, Z - 0.04, ["#b4cfc2", "#d4e6d4"], 0.004, C, 1); blk(b, -7, 7, 3.28, 3.4, Z - 0.05, Z + 0.08, ["#4a6474", "#5f8088"], 0.02, C, 3); blk(b, -7, 7, -0.4, 0, Z, 6, ["#4a5a78", "#5a6c8c"], 0.004, C, 1); outline(b.build(R), 0.004); }
    { const b = new Bat(); for (const x of [-3.05, -1.08, 0.89, 2.86]) blk(b, x - 0.88, x + 0.88, 3.72, 5.3, Z - 0.05, Z + 0.01, ["#9cc0b8", "#bcd8c8"], 0.028, C, 4); outline(b.build(R), 0.03, 0.7); }
    // the counter with an open square for the hatch
    { const b = new Bat(), h = HATCH, c0 = "#2a4a66", c2 = "#4a7c92", X = 7, zb = -1.5; const A = new THREE.Color(c0), Zc = new THREE.Color(c2), K = new THREE.Color(), part = (x0: number, x1: number, y0: number, y1: number) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, ZF - zb).applyMatrix4(TRS((x0 + x1) / 2, (y0 + y1) / 2, (zb + ZF) / 2)), p = g.getAttribute("position"), a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { K.copy(A).lerp(Zc, Math.max(0, p.getY(i) / CT)); a.set([K.r, K.g, K.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); b.add(g, C); }; part(-X, X, 0, h.y0); part(-X, X, h.y1, CT - 0.1); part(-X, h.x0, h.y0, h.y1); part(h.x1, X, h.y0, h.y1); b.build(D, true).forEach((m) => m.layers.set(NOINK)); const q = new Bat(); blk(q, -X, X, CT - 0.18, CT - 0.012, zb, ZF + 0.05, ["#e8a03a", "#ffd07a"], 0.04, C, 4);
      const e = 0.075; const v = new Bat(); blk(v, h.x0 - e, h.x1 + e, h.y1, h.y1 + e, ZF - 0.01, ZF + 0.04, "#ffd23a", 0.02, C, 3); blk(v, h.x0 - e, h.x1 + e, h.y0 - e, h.y0, ZF - 0.01, ZF + 0.04, "#ffd23a", 0.02, C, 3); for (const s of [0, 1]) { const x = s ? h.x1 : h.x0 - e; blk(v, x, x + e, h.y0 - 0.01, h.y1 + 0.01, ZF - 0.01, ZF + 0.038, "#ffd23a", 0.02, C, 3); } outline(v.build(D, true), 0.026); outline(q.build(D, true), 0.004); const k = new THREE.Mesh(new THREE.PlaneGeometry(h.x1 - h.x0, h.y1 - h.y0), new THREE.MeshBasicMaterial({ color: "#0f1430", fog: false })); k.position.set((h.x0 + h.x1) / 2, (h.y0 + h.y1) / 2, ZF - 0.9); D.add(k); const s = new Bat(); blk(s, h.x0, h.x1, h.y0 - 0.02, h.y0, ZF - 0.9, ZF, "#1a2444", 0.004, C, 1); s.build(D); }
    // the belt (its broad teal band) and the tipping plate at its end
    { const b = new Bat(); blk(b, -7, SLOT[0] - 0.385, CT - 0.012, CT, SLOT[2] - 0.3, SLOT[2] + 0.3, ["#1f8a94", "#2aa8ac"], 0.005, C, 2); outline(b.build(D), 0.003); const t = new Bat(); blk(t, -0.37, 0.37, -0.05, 0, -0.6, 0, ["#e84a3a", "#ff7a4a"], 0.022, C, 4); outline(t.build(this.tip, true), 0.004); this.tip.position.set(SLOT[0], CT, SLOT[2] + 0.3); D.add(this.tip); }
    // the flap: hinged at the bottom, opens towards us like a drawer front
    { const w = HATCH.x1 - HATCH.x0 - 0.02, h = HATCH.y1 - HATCH.y0 - 0.02, b = new Bat(); blk(b, -w / 2, w / 2, 0, h, -0.06, 0.01, ["#d8a024", "#ffc83a"], 0.03, C, 4); blk(b, -w / 2 + 0.12, w / 2 - 0.12, h * 0.3, h * 0.7, 0.0, 0.028, ["#e84a3a", "#ff6a4a"], 0.03, C, 4); outline(b.build(this.flap, true), 0.004); this.flap.position.set((HATCH.x0 + HATCH.x1) / 2, HATCH.y0 + 0.01, ZF - 0.02); D.add(this.flap); }
    // TRASH: a flat lit plate to the right of the way down
    { const b = new Bat(), x = 0.62, y = 1.51; blk(b, x - 0.39, x + 0.39, y - 0.18, y + 0.18, ZF - 0.01, ZF + 0.04, ["#1a2444", "#26345e"], 0.024, C, 4); outline(b.build(D, true), 0.026); this.tr = new THREE.MeshBasicMaterial({ map: plate("ckTrash", 1000, 420, "#e8203e", "TRASH", "#ffffff", 262), transparent: true, depthWrite: false, fog: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.328), this.tr); m.position.set(x, y, ZF + 0.043); m.layers.set(NOINK); m.renderOrder = 2; D.add(m); }
    // the small wide desk in front of the wombat; its one big flat button
    { const b = new Bat(), x = WOM[0]; blk(b, x - 0.5, x + 0.5, CT - 0.01, CT + DESK_H - 0.05, WOM[2] + 0.12, WOM[2] + 0.46, ["#8a3a5a", "#b8547a"], 0.03, C, 4); blk(b, x - 0.54, x + 0.54, CT + DESK_H - 0.055, CT + DESK_H, WOM[2] + 0.06, WOM[2] + 0.5, ["#ffd9a0", "#fff0cc"], 0.024, C, 4); outline(b.build(D, true), 0.004); const q = new Bat(); q.add(ramp(rbox(0.17, 0.05, 0.14, 0.022, 4), TRS(0, 0, 0), "#c8163e", "#ff4a5a"), C); outline(q.build(this.btn, true), 0.004); D.add(this.btn); }
    // THE SIGN
    { const b = new Bat(), w = 1.3, h = 0.5; b.add(rbox(w, h, 0.1, 0.07, 5), this.rim, TRS(0, 0, 0)); outline(b.build(this.sign, true), 0.004); this.face = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h - 0.02), this.face); m.position.z = 0.054; m.layers.set(NOINK); m.renderOrder = 2; this.sign.add(m); const k = new Bat(); for (const s of [-1, 1]) blk(k, SIGN[0] + s * 0.42 - 0.035, SIGN[0] + s * 0.42 + 0.035, SIGN[1] + 0.2, 9, SIGN[2] - 0.025, SIGN[2] + 0.025, "#4a6474", 0.01, C, 2); outline(k.build(this.hang), 0.004); R.add(this.hang); }
    this.par = new Parcels(R, R); this.gl = new Glows(R, [{ p: new THREE.Vector3(OFF[0] + SIGN[0], SIGN[1], SIGN[2] - 0.25), s: 2.8 }, { p: new THREE.Vector3(OFF[0] + 0.62, 1.51, 0.1), s: 1.9 }], 0.2, true);
  }
  private hang = new THREE.Group();
  update(id: number, f: number, L: LookDef) {
    const q = quakeAt(f); this.desk.position.y = q; this.par.update(parcelsAt(f).map((p) => ({ ...p, p: [p.p[0], p.p[1] + (p.p[1] > CT - 0.05 ? q : 0), p.p[2]] as [number, number, number] })), OFF, L.tint); this.tip.rotation.x = plateAt(f); this.flap.rotation.x = 1.12 * Math.max(0, doorAt(f)); const T = trashAt(f), tk = Math.min(1.25, T); this.tr.color.setRGB(tk, tk, tk);
    const w = wombAt(f); this.btn.position.set(WOM[0] - 0.37, CT + DESK_H + 0.02 + Math.min(0, w.paw) * 0.9, WOM[2] + 0.32); this.gl.col(1, new THREE.Color("#ff4a4a"), Math.max(0, T - 0.3) * 0.22);
    const s = signAt(f), on = id === 12 || id === 20 || id === 21; this.sign.visible = this.hang.visible = on; this.sign.position.set(SIGN[0], SIGN[1], SIGN[2]); this.sign.rotation.x = s.turn; this.sign.scale.setScalar(1 + 0.6 * s.sq); const i = s.w; this.face.map = [plate("ckS0", 1300, 500, "#33475a", "", "#fff", 10), plate("ckS1", 1300, 500, "#ffcf2e", "LATE?", "#2a1440", 330), plate("ckS2", 1300, 500, "#e8203e", "BROKEN", "#ffffff", 290), plate("ckS3", 1300, 500, "#8a5af0", "LAZY", "#ffffff", 350)][i]; const k = i ? Math.min(1.2, 0.9 + 0.2 * (s.k - 1)) : 1; this.face.color.setRGB(k, k, k); this.rim.color.set(["#4a5c70", "#ff9a2a", "#a8123e", "#5a2fc8"][i]); this.gl.col(0, new THREE.Color(["#000000", "#ffb43a", "#ff4a4a", "#9a6aff"][i]), on ? 0.26 * s.k : 0); this.gl.commit(true);
  }
}
