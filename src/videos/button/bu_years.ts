// OWNER: lead (sets). FOR YEARS: the same corner in blossom, in summer, in falling leaves, in snow. Only the season changes; the cabinet stays, and he still waits.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat } from "./bu_mat";
import { rbox } from "./bu_pkit";
import { ramp, mixH } from "./bu_skit";
import { outline } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { blk } from "./bu_blk";
import { Cab } from "./bu_cab";
import { Duck, duckStep } from "./bu_duck";
import { strip, windowAt } from "./bu_city";
import { YEARS, CAB, K0, K1, duckAt, seasonAt, ring, PLATE } from "./story";
const TREE: [string, string][] = [["#f07ab0", "#ffc0dc"], ["#189a4a", "#58d85a"], ["#e0561e", "#ffa62c"], ["#a8c0ee", "#ffffff"]];
const GROUND = [["#c8a8d0", "#5a5cb0", "#ffd0e0"], ["#d8b8a0", "#5a62a8", "#8ae070"], ["#c89a98", "#5c4c8c", "#ffb040"], ["#e8f0ff", "#8aa4dc", "#ffffff"]];
export class Years {
  root = new THREE.Group(); private cab: Cab; private duck: Duck; private S: THREE.Group[] = []; private crown: THREE.Group[] = []; private snow = new THREE.Group();
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...YEARS);
    for (let k = 0; k < 4; k++) { const g = new THREE.Group(), fl = new Bat(), b = new Bat(), t = new Bat(), cr = new THREE.Group(), [gc, rc, ac] = GROUND[k], [d, l] = TREE[k], roof = (c: string) => (k === 3 ? "#ffffff" : c);
      strip(fl, -14, 14, K0, K1 - 0.2, 0, gc); strip(fl, -14, 14, K1 - 0.2, K1, 0.002, "#fff0dc"); strip(fl, -14, 14, K1, 9, -0.03, rc); strip(fl, -14, 14, -14, K0, -0.03, k === 3 ? "#d4e2fc" : mixH(ac, gc, 0.35)); for (const z of [1.3, 2.15]) strip(fl, -1.9, 2.4, z, z + 0.42, -0.024, k === 3 ? "#c8d8f8" : "#f6ead8");
      { const e = new THREE.PlaneGeometry(28, 0.035, 18, 1); e.translate(0, -0.014, K1 + 0.001); fl.add(e, C, undefined, "#140a24"); } fl.build(g, false, NOINK);
      for (const [x0, x1, h, c, rf] of [[-7, -1.75, 4.2, "#ff9a6a", "#d8486a"], [1.75, 7, 5, "#4ab8c0", "#ffc83a"]] as [number, number, number, string, string][]) { b.add(ramp(new THREE.BoxGeometry(x1 - x0, h, 3), TRS((x0 + x1) / 2, h / 2, -8), mixH(c, "#5a2a78", 0.35), c), C); b.add(rbox(x1 - x0 + 0.5, k === 3 ? 0.6 : 0.4, 3.5, 0.14, 3), C, TRS((x0 + x1) / 2, h + 0.2, -8), roof(rf)); } outline(b.build(g, true), 0.02, 1.1); { const w = new Bat(), m = new THREE.MeshBasicMaterial({ color: k === 3 ? "#ffd66a" : "#bfe8f0" }); for (const x of [-2.75, 2.8]) windowAt(w, x, 2.4, -6.5, 0.95, m); w.build(g, false, NOINK); }
      // the tree: a broad square trunk block hidden behind the cabinet, a crown of three big soft boxes
      blk(t, 0.12, 0.62, 0, 1.75, -3.6, -3.1, ["#5a2a4a", "#8a4a5a"], 0.06, C, 3); outline(t.build(g, true), 0.01, 1); { const q = new Bat(); blk(q, -0.5, 1.7, 1.5, 2.25, -3.95, -2.75, [d, l], 0.28, C, 6); blk(q, -0.15, 1.35, 2.05, 2.75, -3.85, -2.85, [d, l], 0.26, C, 6); outline(q.build(cr, true), 0.015, 1); } g.add(cr); this.crown.push(cr); R.add(g); this.S.push(g); }
    { const p = new Bat(); blk(p, PLATE.x - 0.33, PLATE.x + 0.33, -0.03, 0.028, PLATE.z - 0.27, PLATE.z + 0.27, ["#e8901a", "#ffc61e"], 0.018, C, 3); outline(p.build(R, false), 0.003); const q = new Bat(); strip(q, PLATE.x, CAB.x - 0.1, PLATE.z - 0.13, PLATE.z + 0.13, 0.004, "#140a24"); strip(q, PLATE.x, CAB.x - 0.1, PLATE.z - 0.115, PLATE.z + 0.115, 0.006, "#ffc61e"); q.build(R, false, NOINK); }
    this.cab = new Cab(R); this.cab.root.position.set(CAB.x, 0, CAB.z); { const s = new Bat(); blk(s, -0.47, 0.47, 1.02, 1.2, -0.36, 0.36, ["#c4d2f6", "#ffffff"], 0.075, C, 5); const m = s.build(this.snow, true); outline(m, 0.005); this.snow.rotation.y = CAB.yaw; this.snow.position.set(CAB.x, 0, CAB.z); R.add(this.snow); } this.duck = new Duck(R); duckStep(R);
  }
  update(f: number) { const { k, g } = seasonAt(f); this.S.forEach((s, i) => { s.visible = i === k; }); const q = ring(g, 0, 0.09, 3.2, 0.85); this.crown[k].scale.set(1 - 0.4 * q, 1 + q, 1 - 0.4 * q); this.snow.visible = k === 3; this.cab.update({ press: 0, rock: 0, sq: 0, lamp: 0 }, 1, 0); this.duck.update(duckAt(f), YEARS); this.duck.snow.visible = k === 3; }
}
