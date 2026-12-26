// OWNER: lead (sets). THE CONTROL ROOM OF THE BODY: a tidy petrol-green boiler room, broad square gauges set flush into the wall, BODY HEAT = a flat stack of eight broad rows, the monitor with BEAN, the big BEDTIME button, four rows of square lamps.
import * as THREE from "three";
import { Bat } from "./pl_bat";
import { freshMat } from "./pl_mat";
import { blk, Rmp } from "./pl_blk";
import { canvasTex } from "./pl_pkit";
import { outline } from "./pl_line";
import { sign } from "./pl_geo";
import { Glows } from "./pl_glow";
import { CTRL, BTN, BEAT, levelAt, buttonAt, rowsOff, shotAt, smooth } from "./story";
import { grp, flat } from "./pl_bed";
import { MON } from "./pl_beasts";
const C = new THREE.Color(), D = new THREE.Color(), COP: Rmp = ["#b8602c", "#ffb46a"];
const RC = ["#38a8ff", "#46c4f4", "#54dcd8", "#9ae69a", "#ffdc5a", "#ffb03e", "#ff8440", "#ff5040"];
export class Control {
  root = grp(new THREE.Group(), ...CTRL); private rows: { m: THREE.MeshLambertMaterial; g: THREE.Group }[] = []; private lamps: THREE.MeshLambertMaterial[] = []; private btn: THREE.Group; private btnM = freshMat(0.3); private labM: THREE.MeshBasicMaterial; private glow: Glows; private wall = freshMat(0.05); private nd: THREE.Group[] = []; private alarm = freshMat(0.6);
  constructor() {
    const R = this.root, B = new Bat(), z = -1.4, w = this.wall, P: Rmp = ["#0e6a74", "#1f9c9c"], P2: Rmp = ["#0c5e6a", "#1a8e92"]; for (let i = -3; i <= 9; i++) blk(B, i * 1.2 - 0.59, i * 1.2 + 0.59, 0, 5, z - 0.2, z, i % 2 ? P : P2, 0.03, w); blk(B, -5, 12, 0, 0.62, z, z + 0.14, ["#5a2a6e", "#8a4a9e"], 0.03, w); blk(B, -5, 12, 0.6, 0.7, z, z + 0.2, COP, 0.02, w); blk(B, -5, 12, 3.42, 3.62, z, z + 0.2, COP, 0.02, w);
    for (let i = -6; i <= 15; i++) blk(B, i * 0.8 - 0.394, i * 0.8 + 0.394, -0.3, 0, z, 0.72, i % 2 ? ["#3a4a8a", "#5a6cb8"] : ["#40528f", "#6478c4"], 0.01, w);
    // the broad front edge of the floor (the calm ground of the captions)
    for (let i = -6; i <= 15; i++) blk(B, i * 0.8 - 0.385, i * 0.8 + 0.385, -1.0, -0.12, 0.72, 0.8, i % 2 ? ["#4a2466", "#74409a"] : ["#522a70", "#7e48a4"], 0.04, w); blk(B, -5, 12, -0.12, 0.03, 0.66, 0.86, COP, 0.03, w); outline(B.build(R, true), 0.004);
    // the monitor + BODY HEAT
    { const Q = new Bat(), f0 = freshMat(0.1); blk(Q, MON.x - 0.66, MON.x + 0.66, MON.y - 0.57, MON.y + 0.57, z, MON.z - 0.04, COP, 0.05, f0); blk(Q, MON.x - 0.59, MON.x + 0.59, MON.y - 0.5, MON.y + 0.5, z, MON.z - 0.01, "#12244e", 0.03, f0); blk(Q, 0.14, 1.36, 1.5, 2.66, z, MON.z - 0.04, COP, 0.05, f0); blk(Q, 0.2, 1.3, 1.57, 2.59, z, MON.z - 0.01, "#12244e", 0.03, f0); blk(Q, -0.36, 1.36, 2.73, 3.1, z, MON.z - 0.04, ["#fff0d0", "#fffaf0"], 0.04, f0); outline(Q.build(R, false), 0.004); flat(R, 1.6, 0.3125, new THREE.MeshBasicMaterial({ map: canvasTex("plBH", 1536, 300, (g) => sign(g, "BODY HEAT", 768, 158, 226, "#ff6a4a", "#241736", 0.12, 1470)), transparent: true }), 0.5, 2.915, MON.z - 0.03, 5);
      RC.forEach((_, i) => { const m = freshMat(0.5), g = grp(R, 0.75, 1.64 + i * 0.124, 0), q = new Bat(); blk(q, -0.5, 0.5, -0.05, 0.05, MON.z - 0.02, MON.z + 0.03, "#ffffff", 0.014, m); outline(q.build(g, false), 0.003); this.rows.push({ m, g }); }); }
    // square gauges, flush in the wall
    for (const [x, y, s] of [[2.3, 2.2, 0.42], [3.3, 2.2, 0.42], [-2.1, 2.2, 0.42]]) { const Q = new Bat(), f0 = freshMat(0.15); blk(Q, x - s, x + s, y - s, y + s, z, z + 0.08, COP, 0.05, f0); blk(Q, x - s * 0.82, x + s * 0.82, y - s * 0.82, y + s * 0.82, z, z + 0.1, ["#ffeccb", "#fffaf0"], 0.03, f0); for (let i = 0; i < 4; i++) blk(Q, x - s * 0.7 + i * s * 0.36, x - s * 0.7 + i * s * 0.36 + s * 0.3, y - s * 0.62, y - s * 0.4, z, z + 0.112, RC[i * 2], 0.01, f0); outline(Q.build(R, false), 0.004); const n = grp(R, x, y - 0.06, z + 0.12), q = new Bat(); blk(q, -0.026, 0.026, -0.02, s * 0.62, 0, 0.02, "#e2303e", 0.008, f0); blk(q, -0.05, 0.05, -0.05, 0.05, 0, 0.03, "#2a2050", 0.014, f0); outline(q.build(n, false), 0.003); this.nd.push(n); }
    // the lamps: four rows of broad squares; the button hangs over the fox's head
    for (let r = 0; r < 4; r++) { const m = freshMat(0.55), Q = new Bat(); for (let i = 0; i < 6; i++) { if ((r > 0 && r < 3 && i > 0 && i < 5) || (r === 0 && (i < 2 || i > 3)) || (r === 1 && (i === 0 || i === 5))) continue; blk(Q, BTN[0] - 1.52 + i * 0.61 - 0.23, BTN[0] - 1.52 + i * 0.61 + 0.23, 3.1 - r * 0.56 - 0.21, 3.1 - r * 0.56 + 0.21, z, z + 0.1, "#ffffff", 0.05, m); } outline(Q.build(R, false), 0.004); this.lamps.push(m); }
    { const G = (this.btn = grp(R, ...BTN)), Q = new Bat(); blk(Q, -0.78, 0.78, -0.26, 0.28, -0.12, 0.12, "#ffffff", 0.08, this.btnM, 5); outline(Q.build(G, true), 0.004); this.labM = new THREE.MeshBasicMaterial({ map: canvasTex("plBtn", 1536, 440, (g) => sign(g, "BEDTIME", 768, 226, 330, "#ffffff", "#3a1454", 0.1, 1440)), transparent: true }); flat(G, 1.4, 0.401, this.labM, 0, 0.005, 0.126, 5); const q = new Bat(); blk(q, BTN[0] - 0.9, BTN[0] + 0.9, BTN[1] + 0.22, BTN[1] + 0.42, z, BTN[2] + 0.2, COP, 0.04, w); outline(q.build(R, true), 0.004); }
    { const Q = new Bat(); blk(Q, -0.46, 0.46, 2.35, 2.75, z, z + 0.12, "#ffffff", 0.05, this.alarm); void Q; }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(0.75, 2.05, -1), s: 3 }, { p: new THREE.Vector3(BTN[0], BTN[1], -0.3), s: 3.4 }], 0.05, true);
  }
  update(f: number) {
    const id = shotAt(f).id, n = levelAt(f), off = rowsOff(f), b = buttonAt(f); this.rows.forEach((r, i) => { const on = i < n ? 1 : 0, last = BEAT.steps.filter((s) => f >= s).pop() ?? -99, jolt = i >= n && id === 7 ? 0.35 * Math.exp(-(f - last) / 2.2) * (i < n + 2 ? 1 : 0) : 0; r.m.color.set("#24406e").lerp(C.set(RC[i]), Math.max(on, jolt)); r.g.scale.set(1 + (on && i === n - 1 ? 0.05 * Math.exp(-Math.max(0, f - last) / 3) : 0), 1, 1); });
    this.lamps.forEach((m, i) => { const k = id === 13 ? 1 - smooth((f - BEAT.rows[i] + 1) / 2) : 1; m.color.set("#2c5a86").lerp(C.set("#ffdc7a"), k); }); this.btn.position.y = BTN[1] + 0.07 * b.in; this.btnM.color.set("#7a3a9e").lerp(D.set("#ff8a3a"), b.lit); this.labM.color.set("#e8d8ff").lerp(D.set("#ffffff"), b.lit); this.wall.color.set("#ffffff").lerp(D.set("#b8c8ff"), off);
    this.nd.forEach((g, i) => (g.rotation.z = 0.5 + 0.12 * Math.sin(f * 0.3 + i * 2) - (id === 7 ? 0.1 * (8 - n) : 0))); this.glow.col(0, C.set(RC[Math.max(0, n - 1)]), id === 6 || id === 7 ? 0.22 : 0); this.glow.col(1, C.set("#ff9a3a"), 0.55 * b.lit); this.glow.commit(true);
  }
}
