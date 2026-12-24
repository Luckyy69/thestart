// OWNER: lead (sets). THE LONG ROW: the same yellow cabinet again and again beside a broad pavement. From behind: every one of them has its own little hamster home. From the front: everybody presses, in step.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat } from "./bu_mat";
import { rbox } from "./bu_pkit";
import { ramp, mixH } from "./bu_skit";
import { outline } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { Cab } from "./bu_cab";
import { strip, windowAt } from "./bu_city";
import { Pool } from "./bu_glow";
import { ROW, ROWN, rowP, rowPress, hamAt, shotAt } from "./story";
export class Row {
  root = new THREE.Group(); private cabs: Cab[] = []; private A = new THREE.Group(); private B = new THREE.Group(); private pools: Pool[] = [];
  constructor() {
    const R = this.root, C = cleanMat(), fl = new Bat(); R.position.set(...ROW); strip(fl, -16, 20, -16, 3.2, 0, "#c79cc4"); strip(fl, -16, 20, 3.2, 3.4, 0.002, "#ffe6cc"); strip(fl, -16, 20, 3.4, 14, -0.02, "#5a58ac"); strip(fl, -16, 20, -40, -16, -0.02, "#8a6ab4"); fl.build(R, false, NOINK);
    const hs = (P: THREE.Group, z: number, back: boolean, L: [number, number, number, string, string][]) => { const b = new Bat(), w = new Bat(), m = new THREE.MeshBasicMaterial({ color: "#ffe08a" }); for (const [x0, x1, h, c, rf] of L) { b.add(ramp(new THREE.BoxGeometry(x1 - x0, h, 4), TRS((x0 + x1) / 2, h / 2, z + (back ? 2 : -2)), mixH(c, "#5a2a78", 0.4), c), C); b.add(rbox(x1 - x0 + 0.5, 0.5, 4.5, 0.1, 2), C, TRS((x0 + x1) / 2, h + 0.25, z + (back ? 2 : -2)), rf); if (!back) windowAt(w, (x0 + x1) / 2, h * 0.62, z, 1.5, m); } outline(b.build(P, true), 0.03, 1.1); if (back) { const q = new THREE.Group(); const w2 = new Bat(); for (const [x0, x1, h] of L) windowAt(w2, -(x0 + x1) / 2, h * 0.6, 0, 1.4, m); w2.build(q, false, NOINK); q.rotation.y = Math.PI; q.position.z = z; P.add(q); } else w.build(P, false, NOINK); R.add(P); };
    hs(this.A, -17, false, [[-9, -4.2, 6, "#ff9a5c", "#e8483c"], [-3.9, 0.6, 8, "#38b8b0", "#ffd23c"], [0.9, 5.4, 6.6, "#ff7a98", "#2f6ad0"], [5.7, 11, 9, "#ffb84e", "#c83a6a"]]); hs(this.B, 10, true, [[-13, -7.5, 7.5, "#38b8b0", "#ffd23c"], [-7.2, -2.4, 6, "#ff9a5c", "#e8483c"], [-2.1, 2.7, 8, "#6a7ae0", "#ffb84e"], [3, 8, 6.4, "#ff7a98", "#2f6ad0"], [8.3, 14, 8, "#ffb84e", "#c83a6a"]]);
    for (let i = 0; i < ROWN; i++) { const c = new Cab(R, true), p = rowP(i); c.root.position.set(...p); this.cabs.push(c); this.pools.push(new Pool(R)); }
  }
  update(f: number) { const back = shotAt(f).id === 10, o = rowPress(f); this.A.visible = !back; this.B.visible = back; this.cabs.forEach((c, i) => { c.update({ ...o }, 1, 0); if (c.room) { c.room.root.visible = back; if (back) c.room.update(hamAt(f, ROWN - 1 - i), 0); } const p = rowP(i); this.pools[i].set(new THREE.Vector3(p[0], 0.02, p[2] - 0.7), 0.6, 0.4, new THREE.Color("#ffb860"), back ? 0.5 : 0); }); }
}
