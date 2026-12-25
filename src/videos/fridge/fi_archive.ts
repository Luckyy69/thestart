// OWNER: lead (sets). THE ARCHIVE in his brain: a wall of big square drawers, a broad desk, THE SHEET (47 x NOTHING), THE GOLDEN SHEET (CAKE).
import * as THREE from "three";
import { Bat } from "./fi_bat";
import { freshMat, glowMat, texMat } from "./fi_mat";
import { blk, Rmp } from "./fi_blk";
import { canvasTex, Dyn } from "./fi_pkit";
import { outline } from "./fi_line";
import { sign } from "./fi_geo";
import { Glows } from "./fi_glow";
import { grp, flat } from "./fi_fridge";
import { ARCH, DESK_Y, BEAT, drawerAt, goldSheetAt, sheetAt, shotAt, smooth } from "./story";
const TQ: Rmp = ["#1a7a94", "#38bcb8"], PL: Rmp = ["#5a2a8a", "#8448b8"], C = new THREE.Color();
export class Archive {
  root = grp(new THREE.Group(), ...ARCH); private dr: { g: THREE.Group; i: number; r: number }[] = []; private sh: THREE.Group; private dyn = new Dyn(1216, 832); private gold: THREE.Group; private glow: Glows; private front: THREE.Mesh;
  constructor() {
    const R = this.root, B = new Bat(); blk(B, -5, 5, -1, 8, -2.4, -2.1, ["#2a1458", "#38206e"], 0.02); blk(B, -5, 5, 0, DESK_Y - 0.06, -1.0, 0.62, ["#46207a", "#6a349a"], 0.03); blk(B, -5, 5, DESK_Y - 0.09, DESK_Y, -1.04, 0.68, ["#c8761a", "#ffc83a"], 0.025); blk(B, -5, 5, 0.12, 0.24, 0.6, 0.65, ["#1a8a9a", "#3ad0c4"], 0.01); blk(B, -5, 5, -0.4, 0, -1, 1.2, ["#1c4a84", "#2a68a4"], 0.02); outline(B.build(R, true), 0.004);
    for (let i = -3; i <= 3; i++) for (let r = 0; r < 6; r++) { const g = grp(R, i * 0.94, 0.72 + r * 0.72, -1.72), Q = new Bat(); blk(Q, -0.455, 0.455, 0, 0.7, -0.35, 0, (i + r) % 2 ? TQ : PL, 0.035); blk(Q, -0.2, 0.2, 0.26, 0.44, -0.01, 0.02, ["#e8b878", "#fff0cc"], 0.015); outline(Q.build(g, true), 0.004); this.dr.push({ g, i, r }); }
    this.sh = grp(R); { const Q = new Bat(); blk(Q, -0.98, 0.98, -0.67, 0.67, -0.02, 0.02, ["#f4d0a0", "#fff6e0"], 0.03); blk(Q, -1.02, 1.02, 0.6, 0.72, -0.05, 0.05, ["#a81c50", "#e83a6e"], 0.02); outline(Q.build(this.sh, true), 0.004); this.front = flat(this.sh, 1.9, 1.3, new THREE.MeshBasicMaterial({ map: this.dyn.tex, transparent: true }), 0, -0.04, 0.024, 4); }
    this.gold = grp(R); { const m = glowMat(0.45), Q = new Bat(); blk(Q, -0.76, 0.76, -0.66, 0.66, -0.02, 0.02, ["#f0a01c", "#ffe25a"], 0.04, m); outline(Q.build(this.gold, true), 0.004); const t = canvasTex("fiCake", 1024, 880, (g) => { const I = "#4a1a2a", bx = (x: number, y: number, w: number, h: number, c: string, r = 14) => { g.fillStyle = c; g.strokeStyle = I; g.lineWidth = 14; g.lineJoin = "round"; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.stroke(); }; bx(282, 200, 460, 250, "#ffd88a"); bx(282, 290, 460, 40, "#fff8ea", 4); bx(282, 396, 460, 54, "#e8305e", 8); bx(262, 150, 500, 92, "#ff7aa8", 22); bx(444, 62, 136, 96, "#e8244e", 20); sign(g, "CAKE", 512, 660, 330, "#a81448", "#fff6d0", 0.06, 940); }); flat(this.gold, 1.5, 1.289, new THREE.MeshBasicMaterial({ map: t, transparent: true }), 0, 0.0, 0.024, 4); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.05, true); void freshMat; void texMat;
  }
  update(f: number) {
    const id = shotAt(f).id, s = sheetAt(f); for (const d of this.dr) d.g.position.z = -1.72 + drawerAt(f, d.i, d.r); const up = id === 9 ? 0 : id === 10 ? 3.2 * smooth((f - 331) / 7) : 9; this.sh.visible = up < 3.1; this.sh.position.set(0, 2.58 + up, -1.1); this.sh.rotation.x = 0.05 * s.hit; this.sh.rotation.z = 0.02 * s.hit;
    this.dyn.set(`${s.n}|${Math.round(s.k * 60)}`, (g) => { const I = "#3a1a5a"; if (s.n) { g.save(); g.translate(608, 262); g.scale(s.k, s.k); sign(g, `${s.n} ×`, 0, 0, 360, "#d8285a", "#d8285a", 0.02, 900); g.restore(); } sign(g, "NOTHING", 608, 604, 268, I, I, 0.02, 1130); });
    const q = goldSheetAt(f); this.gold.visible = q.on; this.gold.position.set(q.x, q.y, -0.75); this.gold.rotation.set(0, q.ry, q.rz); this.glow.pos(0, new THREE.Vector3(ARCH[0] + q.x, q.y, -1.2), 3.6 + 1.6 * smooth((f - BEAT.cake + 1) / 3)); this.glow.col(0, C.set("#ffb82a"), q.on ? 0.75 * q.k : 0); this.glow.commit(q.on); void this.front;
  }
}
