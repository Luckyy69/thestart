// OWNER: lead (sets). THE HIDDEN HOME: a rose house front with broad square ledges and lit square windows; on top of it, behind the edge, the pigeons' alcove (a broad flat nest like a low square basket, an armchair cushion, a tiny window, THE CALENDAR) and next door the songbirds' little alcove.
// THE GRAND DOOR: a verdigris wall, one enormous square shutter that slides up, a broad stone ledge that sags.
import * as THREE from "three";
import { Bat, TRS } from "./pi_bat";
import { cleanMat, tintMat } from "./pi_mat";
import { canvasTex, rbox } from "./pi_pkit";
import { outline } from "./pi_line";
import { blk } from "./pi_blk";
import { ramp } from "./pi_skit";
import { FONT } from "./pi_geo";
import { Glows } from "./pi_glow";
import { NOINK } from "../bridge/ink";
import { HOME, DOOR, LOOK, NEST, SONG, FLOOR, CAL, DW, dayAt, calAt, doorAt, sagAt, shotAt, hash2 } from "./story";
const STRAW: [string, string][] = [["#e6a63c", "#fcce66"], ["#dfa038", "#f8c65c"], ["#ecb044", "#ffd672"]];
/** a low square basket: a flat box, its rim laid of short flat straw plates */
const basket = (R: THREE.Object3D, x0: number, x1: number, z0: number, z1: number, h: number, pl: number, seed: number) => {
  const C = cleanMat(), b = new Bat(); blk(b, x0 + 0.03, x1 - 0.03, 0, h * 0.8, z0, z1 - 0.06, ["#b8742a", "#e0a23c"], 0.03, C, 2); outline(b.build(R, true), 0.004);
  const q = new Bat(), n = Math.round((x1 - x0) / pl), rows = 3; for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const w = (x1 - x0) / n, x = x0 + (i + 0.5 + (r % 2 ? 0.12 : -0.12)) * w, a = (hash2(i * 3 + seed, r) - 0.5) * 0.12, cc = STRAW[(i + r * 2 + seed) % 3]; q.add(ramp(rbox(w * 1.12, (h / rows) * 1.12, 0.07, 0.016, 2), TRS(x, h * ((r + 0.5) / rows), z1 - 0.03 + 0.012 * r, 0, 0, a), cc[0], cc[1]), C); } outline(q.build(R, true), 0.012);
};
/** a flat piece of wall; its colour runs with the HEIGHT, so neighbouring pieces meet without a seam */
const wall = (b: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: [string, string], Y0: number, Y1: number) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0, 1, 4, 1).applyMatrix4(TRS((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)), p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c[0]), Z = new THREE.Color(c[1]), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { q.copy(A).lerp(Z, Math.min(1, Math.max(0, (p.getY(i) - Y0) / (Y1 - Y0)))); a.set([q.r, q.g, q.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); b.add(g, cleanMat()); };
const leaf = (d: number) => canvasTex("piLeaf" + d, 640, 420, (g) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 640, 420); g.fillStyle = "#2a1c4a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${d < 10 ? 330 : 320}px ${FONT}`; g.fillText(String(d), 385, 226, 420); g.font = `900 92px ${FONT}`; g.fillStyle = "#e0344e"; g.save(); g.translate(108, 214); g.rotate(-Math.PI / 2); g.fillText("DAY", 0, 0, 300); g.restore(); });
/** THE CALENDAR: a broad red head "1 MONTH", one big leaf with the day, four squares for the weeks */
class Calendar {
  root = new THREE.Group(); private l0: THREE.Mesh; private l1: THREE.Mesh; private pv = new THREE.Group(); private head: THREE.Mesh; private wk: THREE.MeshLambertMaterial[] = [];
  constructor() {
    const G = this.root, b = new Bat(), C = cleanMat(); blk(b, -CAL.w / 2 - 0.05, CAL.w / 2 + 0.05, -CAL.h / 2 - 0.05, CAL.h / 2 + 0.05, -0.05, 0, "#2f9a8a", 0.03, C, 3); outline(b.build(G), 0.01);
    const P = (w: number, h: number, m: THREE.Material, x: number, y: number, z: number, o: THREE.Object3D = G) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.layers.set(NOINK); o.add(q); return q; };
    const hm = canvasTex("piCalHead", 1200, 270, (g) => { g.fillStyle = "#e0344e"; g.fillRect(0, 0, 1200, 270); g.fillStyle = "#ffffff"; g.font = `900 200px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.wordSpacing = "40px"; g.fillText("1 MONTH", 600, 144, 1080); });
    const lh = 0.5, ly = 0.49 - 0.26 - lh / 2; P(CAL.w + 0.03, CAL.h + 0.03, new THREE.MeshBasicMaterial({ color: "#1c1433" }), 0, 0, 0.006); this.head = P(CAL.w, 0.25, tintMat(hm), 0, 0.49 - 0.125, 0.02);
    this.l0 = P(CAL.w, lh, tintMat(leaf(1)), 0, ly, 0.012); this.pv.position.set(0, ly + lh / 2, 0.016); G.add(this.pv); this.l1 = P(CAL.w, lh, tintMat(leaf(1)), 0, -lh / 2, 0, this.pv);
    for (let i = 0; i < 4; i++) { const m = tintMat(); this.wk.push(m); P(CAL.w / 4 - 0.018, 0.2, m, (i - 1.5) * (CAL.w / 4), -0.49 + 0.1, 0.012); }
  }
  set(f: number, on: boolean, x: number, y: number, z: number, r: number) {
    const G = this.root; G.visible = on; G.position.set(x, y, z); G.rotation.z = r; if (!on) return; const D = dayAt(f), m0 = this.l0.material as THREE.MeshLambertMaterial, m1 = this.l1.material as THREE.MeshLambertMaterial;
    m0.map = leaf(D.d); this.l1.visible = D.flip < 1 && D.d > 1; m1.map = leaf(Math.max(1, D.d - 1)); this.pv.rotation.x = -D.flip * 1.35; this.head.scale.setScalar(1 + 0.09 * D.big); this.head.position.z = 0.02 + 0.04 * D.big; this.wk.forEach((m, i) => m.color.set(D.d >= (i + 1) * 7 ? "#ffc22a" : "#fff4dc"));
  }
}
export class Home {
  root = new THREE.Group(); private back = tintMat(); private back2 = tintMat(); private pane = tintMat(); private pane2 = tintMat(); private gl: Glows; private cal = new Calendar(); private cal2 = new Calendar();
  constructor() {
    const R = this.root, C = cleanMat(), W: [string, string] = ["#c9546a", "#ec8478"], F = -0.3, B = -1.3; R.position.set(...HOME);
    // the house front: a wall with square holes
    { const b = new Bat(), w = (x0: number, x1: number, y0: number, y1: number) => wall(b, x0, x1, y0, y1, B, F, W, -8, 3), T = 3.0;
      w(-7, SONG.x0, 0, T); w(SONG.x1, NEST.x0, 0, T); w(NEST.x1, 7, 0, T); w(SONG.x0, SONG.x1, SONG.h, T); w(NEST.x0, NEST.x1, NEST.h, T);
      for (let k = 1; k <= 4; k++) { const y = -k * FLOOR, y1 = y + FLOOR, s = y + 0.02, h = y + 1.4; w(-7, -1.75, y, y1); w(-0.28, 0.12, y, y1); w(1.88, 7, y, y1); w(-1.75, -0.28, h, y1); w(0.12, 1.88, h, y1); w(-1.75, -0.28, y, s); w(0.12, 1.88, y, s); } b.build(R, true).forEach((m) => m.layers.set(NOINK)); }
    { const b = new Bat(); blk(b, -7.2, 7.2, 2.56, 2.7, -0.5, F + 0.1, ["#ffd8a0", "#ffeabc"], 0.03, C, 3); blk(b, -7.2, 7.2, 3.0, 3.35, -2, 0.1, ["#ffd8a0", "#ffeabc"], 0.04, C, 3); outline(b.build(R, true), 0.01); }
    // window and alcove frames
    { const b = new Bat(), fr = (x0: number, x1: number, y0: number, y1: number, t: number, c: string) => { blk(b, x0 - t, x0 + 0.014, y0, y1 + t, F - 0.1, F + 0.06, c, 0.02, C, 2); blk(b, x1 - 0.014, x1 + t, y0, y1 + t, F - 0.1, F + 0.06, c, 0.02, C, 2); blk(b, x0, x1, y1 - 0.014, y1 + t, F - 0.1, F + 0.06, c, 0.02, C, 2); };
      fr(NEST.x0, NEST.x1, 0, NEST.h, 0.12, "#ffe8b4"); fr(SONG.x0, SONG.x1, 0, SONG.h, 0.1, "#ffe8b4"); for (let k = 1; k <= 4; k++) { const y = -k * FLOOR; fr(-1.75, -0.28, y, y + 1.4, 0.1, "#ffe8b4"); fr(0.12, 1.88, y, y + 1.4, 0.1, "#ffe8b4"); } outline(b.build(R, true), 0.004); }
    // the ledges
    { const b = new Bat(); blk(b, -7.2, 7.2, -0.34, 0, B, 0.62, ["#f0b878", "#fff0c8"], 0.03, C, 3); for (let k = 1; k <= 4; k++) blk(b, -7.2, 7.2, -k * FLOOR - 0.3, -k * FLOOR, B, 0.55, ["#f0b878", "#fff0c8"], 0.03, C, 3); outline(b.build(R, true), 0.004); }
    // inside
    { const b = new Bat(); b.add(new THREE.BoxGeometry(2.1, 2.5, 0.05), this.back, TRS(1.0, 1.2, NEST.zb - 0.05)); b.add(new THREE.BoxGeometry(1.8, 2.2, 0.05), this.back2, TRS(SONG.cx, 0.98, -0.95)); b.build(R);
      const p = new Bat(); for (let k = 1; k <= 4; k++) { p.add(new THREE.BoxGeometry(1.9, 1.6, 0.05), this.pane, TRS(1.0, -k * FLOOR + 0.7, -1.1)); p.add(new THREE.BoxGeometry(1.6, 1.6, 0.05), this.pane2, TRS(-1.0, -k * FLOOR + 0.7, -1.1)); } p.build(R); }
    // the cushion, a tiny window over it
    { const b = new Bat(); blk(b, 0.24, 1.76, 0.1, 0.86, -1.02, -0.78, ["#8a2f8f", "#c85ab8"], 0.09, C, 5); outline(b.build(R, true), 0.004); const q = new Bat(); blk(q, 0.78, 1.42, 1.16, 1.68, -1.08, -0.99, "#ffe8b4", 0.03, C, 2); outline(q.build(R), 0.01); const z = new Bat(); z.add(rbox(0.5, 0.38, 0.04, 0.02, 2), new THREE.MeshBasicMaterial({ color: "#3a4aa8" }), TRS(1.1, 1.42, -0.97)); z.build(R).forEach((m) => m.layers.set(NOINK)); }
    { const b = new Bat(); blk(b, -0.02, 2.02, 0.95, 1.05, -1.1, -1.03, "#ffe0a0", 0.015, C, 2); outline(b.build(R), 0.01); }
    basket(R, 0.16, 1.84, -0.8, 0.02, 0.27, 0.42, 1); basket(R, SONG.cx - 0.68, SONG.cx + 0.68, -0.9, -0.52, 0.13, 0.34, 5);
    R.add(this.cal.root, this.cal2.root); this.cal2.root.scale.setScalar(0.82);
    this.gl = new Glows(R, [{ p: new THREE.Vector3(1, 1.1, -0.6), s: 3.4 }, { p: new THREE.Vector3(-1, 0.6, -0.6), s: 2.2 }], 0.3, true);
  }
  update(f: number) {
    const id = shotAt(f).id, nt = id <= 7; this.back.color.set(nt ? "#f0a060" : "#f8c890"); this.back.emissive.set(nt ? "#c86a30" : "#5a3820").multiplyScalar(nt ? 0.6 : 0.5); this.back2.color.set(nt ? "#e8905a" : "#a8dcd0"); this.back2.emissive.set(nt ? "#a85428" : "#284840").multiplyScalar(0.5); this.pane.color.set("#ffc870"); this.pane.emissive.set("#ff9a30").multiplyScalar(nt ? 0.7 : 0.12); this.pane2.color.set(nt ? "#ffb868" : "#ffd08a"); this.pane2.emissive.set("#e87a28").multiplyScalar(nt ? 0.6 : 0.12);
    this.gl.col(0, new THREE.Color("#ff9440"), nt ? 0.2 : 0); this.gl.col(1, new THREE.Color("#ff9440"), nt ? 0.12 : 0); this.gl.commit(nt);
    const c = calAt(f); this.cal.set(f, c.on, CAL.x, CAL.y + c.y, CAL.z + 0.08, c.r); this.cal2.set(f, c.on, SONG.cx, 1.44, -0.86, 0);
  }
}
export class Door {
  root = new THREE.Group(); private sh = new THREE.Group(); private bd: THREE.Group[] = []; private led = new THREE.Group(); private inn = tintMat(); private room = tintMat(); private gl: Glows;
  constructor() {
    const R = this.root, C = cleanMat(), F = -0.25, { x0, x1, h } = DW; R.position.set(...DOOR); R.add(this.sh, this.led); const W: [string, string] = ["#1f8f88", "#5cc4a8"];
    { const b = new Bat(); wall(b, -7, x0, -5, 4, F - 0.35, F, W, -5, 4); wall(b, x1, 7, -5, 4, F - 0.35, F, W, -5, 4); wall(b, x0, x1, h, LOOK.y, F - 0.12, F, W, -5, 4); wall(b, x0, LOOK.x0, LOOK.y, LOOK.y + LOOK.h, F - 0.35, F, W, -5, 4); wall(b, LOOK.x1, x1, LOOK.y, LOOK.y + LOOK.h, F - 0.35, F, W, -5, 4); wall(b, x0, x1, LOOK.y + LOOK.h, 4, F - 0.35, F, W, -5, 4); wall(b, x0, x1, -5, -0.2, F - 0.35, F, W, -5, 4); b.build(R, true).forEach((m) => m.layers.set(NOINK)); }
    { const b = new Bat(), t = 0.2; blk(b, x0 - t, x0 + 0.014, 0, h + t, F - 0.2, F + 0.1, ["#f0b060", "#ffe0a0"], 0.03, C, 3); blk(b, x1 - 0.014, x1 + t, 0, h + t, F - 0.2, F + 0.1, ["#f0b060", "#ffe0a0"], 0.03, C, 3); blk(b, x0 - t - 0.1, x1 + t + 0.1, h - 0.014, h + t + 0.06, F - 0.1, F + 0.2, ["#ffd890", "#fff0c4"], 0.04, C, 3); outline(b.build(R, true), 0.004); }
    { const b = new Bat(); blk(b, -7.2, 7.2, 3.1, 3.5, -2, 0.1, ["#ffd8a0", "#ffeabc"], 0.04, C, 3); outline(b.build(R, true), 0.01); const w = new Bat(); for (const x of [-3.2, 3.4]) { blk(w, x - 0.55, x + 0.55, 0.9, 2.0, F - 0.05, F + 0.08, "#ffe8b4", 0.03, C, 2); blk(w, x - 0.43, x + 0.43, 1.02, 1.88, F, F + 0.1, ["#2f6a9a", "#5aa0c0"], 0.02, C, 2); } outline(w.build(R, true), 0.01); }
    { const b = new Bat(), t = 0.1, a = LOOK, y1 = a.y + a.h; blk(b, a.x0 - t, a.x0 + 0.014, a.y, y1 + t, F - 0.2, F + 0.06, "#ffe8b4", 0.02, C, 2); blk(b, a.x1 - 0.014, a.x1 + t, a.y, y1 + t, F - 0.2, F + 0.06, "#ffe8b4", 0.02, C, 2); blk(b, a.x0, a.x1, y1 - 0.014, y1 + t, F - 0.2, F + 0.06, "#ffe8b4", 0.02, C, 2); blk(b, a.x0 - t - 0.06, a.x1 + t + 0.06, a.y - 0.13, a.y, F - 0.38, F + 0.16, ["#f0b060", "#fff0c4"], 0.02, C, 2); outline(b.build(R, true), 0.004); const q = new Bat(); q.add(new THREE.BoxGeometry(1.9, 1.5, 0.05), this.room, TRS(0.2, a.y + 0.55, -1.25)); q.build(R); }
    // the shutter: one broad sheet of flat square boards
    for (let i = 0; i < 4; i++) { const b = new Bat(), g = new THREE.Group(), H = (h + 0.06) / 4; this.bd.push(g); this.sh.add(g); blk(b, x0 - 0.06, x1 + 0.06, i * H, (i + 1) * H - 0.006, F - 0.24, F - 0.17, i % 2 ? ["#c8344e", "#e85a5a"] : ["#b82a4a", "#d84a54"], 0.012, C, 2); if (!i) blk(b, (x0 + x1) / 2 - 0.2, (x0 + x1) / 2 + 0.2, 0.1, 0.18, F - 0.2, F - 0.12, "#ffd23a", 0.02, C, 2); outline(b.build(g, true), 0.004); }
    { const b = new Bat(); b.add(new THREE.BoxGeometry(2.4, 1.8, 0.05), this.inn, TRS(0.2, 0.7, -1.35)); b.build(R); }
    { const b = new Bat(); blk(b, -1.95, 1.75, -0.34, 0, -1.4, 0.68, ["#e8a870", "#fff0c8"], 0.04, C, 3); for (const x of [-1.4, 1.2]) blk(b, x - 0.24, x + 0.24, -0.72, -0.32, F - 0.05, 0.3, ["#c8805a", "#f0b880"], 0.04, C, 3); outline(b.build(this.led, true), 0.004); }
    this.gl = new Glows(R, [{ p: new THREE.Vector3(0.2, 0.55, -1.1), s: 3 }], 0.3, true);
  }
  update(f: number) { const k = doorAt(f), s = sagAt(f); this.sh.position.y = k * (DW.h + 0.06); this.bd.forEach((g, i) => { g.visible = k * (DW.h + 0.06) + (i * (DW.h + 0.06)) / 4 < DW.h + 0.02; }); this.led.position.y = -s[0]; this.led.rotation.z = s[1]; this.room.color.set("#8a5ac0"); this.room.emissive.set("#3a2468").multiplyScalar(0.5); this.inn.color.set("#ffd45a"); this.inn.emissive.set("#ffb030").multiplyScalar(0.75); this.gl.col(0, new THREE.Color("#ffa040"), 0.16); this.gl.commit(k > 0.02); }
}
