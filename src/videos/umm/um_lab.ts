// OWNER: lead (sets). THE STUDY: white, mint and coral in large calm fields. Two people behind a broad belt of words, over each of them a flat square sign with a pair of square ear boxes. Close: the picture in his head: a shelf; the grey words slide off onto cushions, the gold one lands with a clonk. The replay: the little UH, and the word right after it.
import * as THREE from "three";
import { Bat, TRS } from "./um_bat";
import { cleanMat, glowMat } from "./um_mat";
import { canvasTex } from "./um_pkit";
import { outline } from "./um_line";
import { blk } from "./um_blk";
import { ramp } from "./um_skit";
import { pillow, sign } from "./um_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./um_glow";
import { Blocks } from "./um_blocks";
import { Umm } from "./um_umm";
import { LookDef } from "./um_looks";
import { LAB, BELT, SUBJ_Z, beltAt, beltBlocks, uhAt, SHELF, UH0, shelfGlow, BEAT, ring, clamp01, smooth, pop, Blk } from "./story";
const MINT = "#5fe0c0", MINTD = "#1fae92", COR = "#ff6f61", CORD = "#d83e4e", WHT = "#ffffff", GRY = "#d8ece8";
/** the head picture: its middle (behind + above him), the shelf's height, the cushions */
export const PIC = { x: 0, y: 2.04, z: SUBJ_Z - 0.62, w: 1.0, h: 0.7, shelf: -0.22 };
export class Lab {
  root = new THREE.Group(); private front = new THREE.Group(); private pic = new THREE.Group(); private belt = new THREE.Group(); private ribs: THREE.Group[] = []; private b: Blocks; private sh: Blocks; private uh: Umm; private lab = new THREE.Group(); private gl: Glows; private cush: THREE.Group[] = [];
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...LAB); R.add(this.front, this.pic, this.belt, this.lab); const zW = SUBJ_Z - 1.0;
    { const b = new Bat(); blk(b, -5, 5, 0, 1.24, zW - 0.2, zW, [MINTD, MINT], 0.01); blk(b, -5, 5, 1.24, 6, zW - 0.2, zW - 0.02, ["#e4f6f2", WHT], 0.01); blk(b, -5, 5, 1.19, 1.29, zW - 0.02, zW + 0.05, COR, 0.02); blk(b, -5, 5, -0.2, 0, zW, 4, [GRY, "#f0fffa"], 0.01); outline(b.build(R, true), 0.004); }
    // the two signs over their heads: a mint square, two broad square ear boxes and their flat band
    { const b = new Bat(); for (const s of [-1, 1]) blk(b, s * 0.4 - 0.31, s * 0.4 + 0.31, 1.78, 2.2, zW, zW + 0.07, [MINTD, MINT], 0.05, C, 4); outline(b.build(this.front, true), 0.004); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.36), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: canvasTex("umEars", 600, 504, (g) => { g.lineJoin = "round"; g.strokeStyle = "#1c1433"; g.lineWidth = 16; const r = (x: number, y: number, w: number, h: number, q: number, c: string) => { g.beginPath(); g.roundRect(x, y, w, h, q); g.fillStyle = c; g.fill(); g.stroke(); }; g.beginPath(); g.moveTo(92, 250); g.lineTo(92, 130); g.quadraticCurveTo(92, 60, 170, 60); g.lineTo(430, 60); g.quadraticCurveTo(508, 60, 508, 130); g.lineTo(508, 250); g.lineTo(440, 250); g.lineTo(440, 160); g.quadraticCurveTo(440, 126, 406, 126); g.lineTo(194, 126); g.quadraticCurveTo(160, 126, 160, 160); g.lineTo(160, 250); g.closePath(); g.fillStyle = "#ffffff"; g.fill(); g.stroke(); r(40, 220, 172, 224, 40, "#ff6f61"); r(388, 220, 172, 224, 40, "#ff6f61"); r(84, 270, 84, 124, 20, "#ffd23a"); r(432, 270, 84, 124, 20, "#ffd23a"); }) })); m.position.set(s * 0.4, 1.99, zW + 0.075); m.layers.set(NOINK); m.renderOrder = 2; this.front.add(m); } }
    // the belt: a broad white bench, a coral band that runs
    { const z = BELT.z, y = BELT.y - BELT.s / 2, b = new Bat(); blk(b, -3, 3, 0, y - 0.1, z - 0.3, z + 0.32, ["#d4ece6", WHT], 0.02); blk(b, -3, 3, y - 0.12, y - 0.005, z - 0.36, z + 0.38, [CORD, COR], 0.045, C, 5); blk(b, -3, 3, 0.16, 0.3, z + 0.31, z + 0.335, MINT, 0.01); outline(b.build(this.belt, true), 0.004); for (let i = 0; i < 18; i++) { const g = new THREE.Group(), q = new Bat(); blk(q, -0.05, 0.05, y - 0.012, y + 0.002, z - 0.3, z + 0.32, "#ff9a88", 0.004); q.build(g).forEach((m) => { m.layers.set(NOINK); }); this.belt.add(g); this.ribs.push(g); } }
    // the picture in his head: one big soft square with a coral frame, a broad shelf
    { const P = this.pic, p = PIC, b = new Bat(); blk(b, -p.w / 2 - 0.07, p.w / 2 + 0.07, -p.h / 2 - 0.07, p.h / 2 + 0.07, -0.08, 0, [CORD, COR], 0.09, C, 6); blk(b, -p.w / 2, p.w / 2, -p.h / 2, p.h / 2, -0.03, 0.015, ["#c8f4e4", "#fffef0"], 0.06, glowMat(0.12), 6); blk(b, -p.w / 2 + 0.05, p.w / 2 - 0.05, p.shelf - 0.06, p.shelf, 0, 0.26, ["#e89a1e", "#ffd24a"], 0.02, C, 4); outline(b.build(P, true), 0.004); P.position.set(p.x, p.y, p.z); }
    for (const s of [-1, 1]) { const g = new THREE.Group(), q = new Bat(); q.add(ramp(pillow(0.42, 0.16, 0.36, 3.4, 14), TRS(0, 0, 0), "#4a9ae8", "#a8dcff"), C); outline(q.build(g, true), 0.004); this.pic.add(g); this.cush.push(g); g.position.set(s * 0.56, -1.0, 0.3); { const c = new Bat(); blk(c, s * 0.56 - 0.24, s * 0.56 + 0.24, -2.04, -1.0, 0.1, 0.5, [MINTD, "#8af0d4"], 0.03, C, 4); outline(c.build(this.pic, true), 0.004); }; }
    this.b = new Blocks(R); this.sh = new Blocks(this.pic); this.uh = new Umm(this.lab, "uh"); this.gl = new Glows(R, [{ p: new THREE.Vector3(PIC.x, PIC.y, PIC.z + 0.3), s: 1.7 }, { p: new THREE.Vector3(), s: 0.95 }], 0.1, true);
    // the label UH: a flat plate that stands up on the belt beside the small one
    const L = new THREE.Mesh(new THREE.PlaneGeometry(0.375, 0.26), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: canvasTex("umUH", 720, 480, (g) => { g.beginPath(); g.roundRect(16, 16, 688, 448, 90); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 24; g.strokeStyle = "#1c1433"; g.stroke(); sign(g, "UH", 360, 254, 380, "#ff7a2a", "#1c1433", 0.1, 600); }) })); L.layers.set(NOINK); L.renderOrder = 6; L.name = "uh"; this.label = L; R.add(L);
  }
  private label: THREE.Mesh;
  /** the blocks of the shelf: up from below in an arc, onto the shelf; the grey ones slide off and fall onto the cushions */
  private shelfBlocks(f: number): Blk[] { const s = 0.26, y0 = PIC.shelf + s / 2, out: Blk[] = []; SHELF.forEach((q, i) => { const N = 9, u = (f - q.L + N) / N; if (u < 0) return; const S = q.gold ? s * 1.16 : s, yS = PIC.shelf + S / 2 + 0.012; let x = q.x, y = yS, z = 0.14, r = 0; const a = f < q.L ? 0.1 : ring(f, q.L, q.gold ? -0.26 : -0.14, 3.4, 0.9); if (u < 1) { const w = 1 - (1 - u) * (1 - u), sd = q.gold ? -1 : i ? 1 : -1; x = q.x + sd * 0.55 * (1 - w); y = yS + (-0.95 + 0.95 * w) + 0.34 * Math.sin(u * Math.PI); r = sd * 1.2 * (1 - w); z = 0.14 + 0.35 * (1 - w); }
      if (!q.gold && f >= BEAT.better) x += Math.sign(q.x) * 0.07 * smooth((f - BEAT.better) / 3); if (f >= q.off) { const v = clamp01((f - q.off) / 11), sd = Math.sign(q.x); x = q.x + sd * (0.07 + 0.25 * v); y = y0 + 0.14 * Math.sin(v * Math.PI) - 0.75 * v * v; z = 0.14 + 0.16 * v; r = -sd * 1.57 * smooth(v) ; if (f >= q.off + 11) y += Math.abs(ring(f, q.off + 11, 0.05, 3, 0.7)); }
      out.push({ p: [x, y + (a < 0 ? (S * a) / 2 : 0), z], s: [S * (1 - 0.45 * a), S * (1 + a), S * 0.9], r, ry: 0, icon: q.icon, grey: q.gold ? 0 : 1 * smooth((f - 482) / 10), gold: q.gold ? smooth((f - BEAT.better + 9) / 6) : 0 }); }); return out; }
  update(id: number, f: number, L: LookDef) {
    const two = id !== 11; this.front.visible = id === 10; this.pic.visible = !two; this.belt.visible = true; const d = beltAt(f); this.ribs.forEach((g, i) => { g.visible = two; const x = ((((i - 9) * 0.3 + (id === 12 ? -d : d)) % 5.4) + 8.1) % 5.4 - 2.7; g.position.x = x; }); this.b.update(two ? beltBlocks(f) : [], L.tint);
    if (!two) { this.sh.update(this.shelfBlocks(f), L.tint); this.cush.forEach((c, i) => { const h = SHELF[i].off + 11, a = ring(f, h, -0.3, 4, 0.8); c.scale.set(1 - 0.4 * a, 1 + a, 1 - 0.4 * a); }); this.gl.col(0, new THREE.Color("#ffc23a"), 0.3 * shelfGlow(f)); } else { this.sh.update([], L.tint); this.gl.col(0, new THREE.Color("#000"), 0); }
    const o = uhAt(f); this.uh.set({ ...o, p: [o.p[0] - LAB[0], o.p[1] - BELT.s / 2 + 0.018, o.p[2] + 0.02] }, L.tint); const lk = id === 12 ? pop(f, BEAT.uh - 2, 5) * (1 - 0) : 0; this.label.visible = lk > 0.02; this.label.position.set(o.p[0] - LAB[0] - 0.37, BELT.y - BELT.s / 2 + 0.135 * lk, BELT.z + 0.12); this.label.scale.set(1, Math.max(0.01, lk), 1);
    const gk = id === 12 ? smooth((f - BEAT.gold) / 3) * (1 + 0.6 * Math.exp(-Math.max(0, f - BEAT.gold) / 4)) : 0; this.gl.pos(1, new THREE.Vector3(UH0 + 0.4 - d, BELT.y, BELT.z + 0.2).add(this.root.position)); this.gl.col(1, new THREE.Color("#ffc23a"), 0.24 * gk); this.gl.commit(true);
  }
}
