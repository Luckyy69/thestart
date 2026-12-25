// OWNER: lead (sets). THE GAME SHOW: one long stage, a row of gigantic square doors (berry, turquoise, gold), each a single broad leaf that shoots up into the wall. Behind almost all of them: a dry NOTHING.
import * as THREE from "three";
import { Bat } from "./fi_bat";
import { freshMat } from "./fi_mat";
import { blk, Rmp } from "./fi_blk";
import { canvasTex, hotMat } from "./fi_pkit";
import { outline } from "./fi_line";
import { sign } from "./fi_geo";
import { Glows } from "./fi_glow";
import { grp, flat, plate } from "./fi_fridge";
import { SHOW, DR, doorX, showDoorAt, nothingAt, showGoldAt, runX } from "./story";
const COL: Rmp[] = [["#a81c50", "#ff4a7e"], ["#0c8094", "#2adccc"], ["#d8861a", "#ffdc48"]], C = new THREE.Color();
export class Show {
  root = grp(new THREE.Group(), ...SHOW); private d: { leaf: THREE.Group; lab: THREE.Group; room: THREE.MeshLambertMaterial; i: number; lamp: THREE.MeshBasicMaterial; gold?: THREE.Group }[] = []; private glow: Glows;
  constructor() {
    const R = this.root, X0 = doorX(DR.n0) - 3, X1 = doorX(DR.n1) + 3, z = DR.z, h = DR.h, w = DR.w / 2;
    for (let a = X0; a < X1; a += 2.8) { const B = new Bat(); blk(B, a, a + 2.802, -0.3, 0, z - 1.2, 0.75, ["#4a2a9a", "#6a3cc4"], 0.004); blk(B, a, a + 2.802, 0.0, 0.012, z + 0.35, 0.2, "#8a5ae0", 0.003); blk(B, a, a + 2.802, -0.12, 0.012, 0.72, 0.84, ["#d8861a", "#ffd23a"], 0.01); blk(B, a, a + 2.802, -1.4, -0.12, 0.6, 0.78, ["#2a1668", "#40228c"], 0.004); blk(B, a, a + 2.802, -2.4, -0.62, 0.7, 0.95, ["#0e7a94", "#1ea8b0"], 0.004); outline(B.build(R, true), 0.004, 0.001); }
    const P = new THREE.PlaneGeometry(1, 1); void P; const t = canvasTex("fiNoth", 1024, 340, (g) => sign(g, "NOTHING", 512, 178, 214, "#fff2d8", "#141a4a", 0.04, 930));
    for (let i = DR.n0; i <= DR.n1; i++) { const x = doorX(i), c = COL[((i % 3) + 3) % 3], g = grp(R, x, 0, 0), B = new Bat(); plate(B, -DR.p / 2, DR.p / 2, -0.2, 5.6, z - 0.14, z + 0.1, 0.02, [-w, w, 0.02, h, 0.04], ["#3a1a7e", "#5a2aa8"], freshMat(0.05)); plate(B, -w - 0.045, w + 0.045, -0.12, h + 0.05, z + 0.06, z + 0.15, 0.05, [-w, w, 0.02, h, 0.04], ["#e8a87a", "#fff2d0"], freshMat(0.05)); outline(B.build(g, true), 0.004, 1, true);
      const room = freshMat(0.2), Q = new Bat(); blk(Q, -w - 0.1, w + 0.1, -0.1, h + 0.2, z - 0.75, z - 0.6, ["#3a4a94", "#5a70c0"], 0.01, room); blk(Q, -w - 0.12, -w - 0.0, -0.1, h + 0.2, z - 0.7, z - 0.12, "#3a4a94", 0.01, room); blk(Q, w, w + 0.12, -0.1, h + 0.2, z - 0.7, z - 0.12, "#3a4a94", 0.01, room); blk(Q, -w, w, -0.1, 0.03, z - 0.7, z + 0.1, ["#4a5aa8", "#6a80d0"], 0.01, room); outline(Q.build(g, false), 0.004);
      const leaf = grp(g, 0, 0, z - 0.09), L = new Bat(); blk(L, -w - 0.02, w + 0.02, 0.02, h + 0.02, -0.04, 0.04, c, 0.03); blk(L, -w + 0.12, w - 0.12, 0.22, h - 0.2, 0.03, 0.065, [c[0], c[1]], 0.04); blk(L, -0.17, 0.17, 1.0, 1.34, 0.05, 0.09, ["#e8b070", "#fff2d0"], 0.03); outline(L.build(leaf, false), 0.004);
      const lab = grp(g, 0, 2.12, z + 0.19), N = new Bat(); blk(N, -w + 0.035, w - 0.035, -0.165, 0.165, -0.02, 0.02, ["#26307e", "#3c4aa8"], 0.03); outline(N.build(lab, false), 0.004); flat(lab, 0.88, 0.292, new THREE.MeshBasicMaterial({ map: t, transparent: true }), 0, 0, 0.024, 4);
      const lamp = hotMat("#ffd24a", 1), M = new Bat(); blk(M, -0.2, 0.2, 2.72, 3.0, z + 0.09, z + 0.14, "#ffffff", 0.03, lamp); outline(M.build(g, false), 0.004); let gold: THREE.Group | undefined; if (i === 3) { gold = grp(g); const m2 = freshMat(0.75), W2 = new Bat(); blk(W2, -w - 0.08, w + 0.08, -0.05, h + 0.2, z - 0.62, z - 0.56, ["#f08a2a", "#ffe06a"], 0.01, m2); for (const s of [-1, 1]) blk(W2, s > 0 ? w - 0.02 : -w - 0.1, s > 0 ? w + 0.1 : -w + 0.02, -0.05, h + 0.2, z - 0.6, z - 0.12, ["#e07a24", "#ffc84a"], 0.01, m2); blk(W2, -w + 0.02, w - 0.02, 0, 0.8, z - 0.58, z - 0.13, ["#a81c50", "#e83a6e"], 0.02, freshMat(0.2)); blk(W2, -w + 0.01, w - 0.01, 0.78, 0.86, z - 0.6, z - 0.1, ["#ffd23a", "#fff0a8"], 0.02, freshMat(0.3)); outline(W2.build(gold, false), 0.004); } this.d.push({ leaf, lab, room, i, lamp, gold }); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.05, true);
  }
  update(f: number) {
    const x = runX(f); for (const q of this.d) { const u = showDoorAt(f, q.i), n = nothingAt(f, q.i), g = showGoldAt(f, q.i); q.leaf.parent!.visible = Math.abs(doorX(q.i) - x) < 4.5; if (q.gold) q.gold.visible = g > 0.001 || f >= 469 && f < 498; q.leaf.position.y = (DR.h + 0.04) * u; q.lab.visible = n > 0.02; q.lab.scale.setScalar(Math.max(0.01, n)); q.room.color.setRGB(1, 1, 1).lerp(C.set("#ffd45a").multiplyScalar(2.6), g); q.lamp.color.set("#ffc23a").multiplyScalar(u > 0.5 ? 1.25 : 0.62); }
    const g = showGoldAt(f, 3); this.glow.pos(0, new THREE.Vector3(SHOW[0] + doorX(3), 1.25, DR.z - 0.52), 3.4); this.glow.col(0, C.set("#ffb42a"), 0.4 * g); this.glow.commit(g > 0.01);
  }
}
