// OWNER: lead (sets). THE SAME CAR SEEN ALONG ITS AISLE: emerald walls with gold window frames left and right, warm square lamps, a carpet, the big double doors at the end; behind them only golden light, and out of it glides THE DESSERT, as big as a house. In front: the next table (its cloth = the calm strip).
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat } from "./ds_mat";
import { rbox } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { NOINK } from "../bridge/ink";
import { lined, LINE, longBar } from "./ds_line";
import { Glows } from "./ds_glow";
import { Cake, plate } from "./ds_food";
import { LAMP } from "./ds_car";
import { AISLE, DS_PAL as P, doorsAt, cakeAt, clamp01 } from "./story";
export class Aisle {
  root = new THREE.Group(); private doors: THREE.Group[] = []; private cake: Cake; private gl: Glows; private back: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, C = cleanMat(), b = new Bat(), nb = new Bat(), gl = new Bat(), gl2 = new Bat(); R.position.set(...AISLE); const W = 1.72, H = 3.35, ZB = -5.4, ZF = 3.2, L = ZF - ZB, zc = (ZF + ZB) / 2;
    for (const s of [-1, 1]) { b.add(ramp(rbox(0.16, 1.2, L, 0.01), TRS(s * W, 0.4, zc), "#0f7a62", "#1aa078"), C); b.add(ramp(rbox(0.16, 0.95, L, 0.01), TRS(s * W, 2.9, zc), "#1aa87e", "#128a68"), C); b.rbox(C, 0.12, 0.07, L, 0.02, TRS(s * (W - 0.09), 0.94, zc), P.gold, 3); b.rbox(C, 0.14, 0.08, L, 0.02, TRS(s * (W - 0.09), 2.9, zc), P.gold, 3);
      for (let k = 0; k < 4; k++) { const z = 1.6 - k * 2.1; b.add(ramp(rbox(0.2, 3.4, 0.62, 0.03, 3), TRS(s * (W - 0.01), 1.4, z), "#0f8264", "#20ba86"), C); b.rbox(C, 0.06, 0.4, 0.28, 0.03, TRS(s * (W - 0.13), 2.02, z), P.gold, 4); gl.add(rbox(0.14, 0.3, 0.2, 0.03, 4), LAMP, TRS(s * (W - 0.2), 2.02, z)); const zz = z - 1.05; for (const q of [-1, 1]) { b.rbox(C, 0.2, 1.5, 0.09, 0.025, TRS(s * (W - 0.02), 1.72, zz + q * 0.72), P.gold, 3); b.rbox(C, 0.2, 0.09, 1.5, 0.025, TRS(s * (W - 0.02), 1.72 + q * 0.72, zz), P.gold, 3); } } }
    // night behind the side windows: one quiet violet-blue band
    const nm = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); for (const s of [-1, 1]) nb.add(ramp(rbox(0.02, 1.7, L, 0.005), TRS(s * (W + 0.12), 1.7, zc), "#5a48c8", "#28288a"), nm); nb.build(R, false, NOINK); gl.build(R, false, NOINK);
    // the end wall round the doorway, a broad gold frame
    const dw = 2.5, dh = 2.95; for (const s of [-1, 1]) b.add(ramp(rbox((2 * W - dw) / 2 + 0.2, H + 0.3, 0.2, 0.01), TRS(s * (dw / 2 + (2 * W - dw) / 4 + 0.1), H / 2, ZB), "#0f7a62", "#1aa87e"), C); b.rbox(C, 2 * W, H - dh + 0.3, 0.2, 0.01, TRS(0, (H + dh) / 2 + 0.1, ZB), "#1aa87e", 2);  { const lb = new Bat(); for (const s of [-1, 1]) lined(lb, 0.17, dh, 0.5, 0.03, s * (dw / 2 + 0.04), dh / 2, ZB + 0.12, P.gold, 0.016); lined(lb, dw + 0.4, 0.18, 0.5, 0.04, 0, dh + 0.04, ZB + 0.16, P.gold, 0.016); lb.build(R, false, NOINK); }
    // ceiling with broad ribs, the carpet
    b.add(ramp(rbox(2 * W + 0.2, 0.1, L, 0.01), TRS(0, H, zc), "#148a6c", "#148a6c"), C); for (let k = 0; k < 4; k++) b.rbox(C, 2 * W, 0.1, 0.18, 0.03, TRS(0, H - 0.07, 1.6 - k * 2.1), P.goldDk, 3); for (let k = 0; k < 4; k++) { b.rbox(C, 1.0, 0.09, 1.0, 0.03, TRS(0, H - 0.05, 0.55 - k * 2.1), P.gold, 3); gl2.add(rbox(0.8, 0.1, 0.8, 0.03, 3), LAMP, TRS(0, H - 0.075, 0.55 - k * 2.1)); } gl2.build(R, false, NOINK); b.box(C, -W, -0.2, ZB - 6, W, 0, ZF, "#a81a50"); for (const s of [-1, 1]) b.box(C, s * 1.18, 0, ZB - 6, s * 1.26, 0.012, ZF, P.gold);
    const w = b.build(R, true); w.forEach((m) => (m.castShadow = true));
    // the next table right in front
    const t = new Bat(), tn = new Bat(); tn.add(longBar(5, 0.04, 0.012, 0.003), LINE, TRS(0, 0.7845, 0.317)); tn.add(ramp(longBar(5, 0.055, 0.6, 0.024), TRS(0, 0.7725, 0.62), P.cloth, P.cloth), C); tn.add(ramp(longBar(5, 1.1, 0.05, 0.02), TRS(0, 0.22, 0.9), P.clothDk, P.cloth), C); lined(tn, 5, 0.075, 0.06, 0.02, 0, 0.748, 0.94, "#ff6f9a", 0.006); lined(tn, 5, 0.06, 0.05, 0.02, 0, 0.44, 0.955, P.gold, 0.006); tn.build(R, false, NOINK); for (let i = -6; i <= 6; i++) t.rbox(C, 0.17, 0.17, 0.05, 0.02, TRS(i * 0.385, 0.27, 0.922, 0, 0, Math.PI / 4), P.gold, 3); for (const [x, n] of [[0, 3], [-0.86, 5], [0.86, 4]]) for (let k = 0; k < n; k++) plate(t, x + 0.01 * (k % 2), 0.8 + k * 0.044, 0.6, 0.33, ["#ffffff", "#ffd23c", "#38c8e8"][(k + n) % 3], ["#cfe0ff", "#fff2b8", "#c4f4ff"][(k + n) % 3]); t.build(R, true);
    for (const s of [-1, 1]) { const g = new THREE.Group(), q = new Bat(); q.add(ramp(rbox(dw / 2, dh, 0.12, 0.02, 3), TRS(0, dh / 2, 0), "#7a2ad0", "#a85af0"), C); for (const [y, h] of [[0.72, 0.95], [2.0, 1.25]]) { q.rbox(C, dw / 2 - 0.26, h, 0.05, 0.03, TRS(0, y, 0.06), P.gold, 4); q.rbox(C, dw / 2 - 0.36, h - 0.1, 0.05, 0.025, TRS(0, y, 0.072), "#8a38dc", 4); } q.build(g, true); g.position.z = ZB + 0.02; g.userData.s = s; R.add(g); this.doors.push(g); }
    this.back = new THREE.MeshBasicMaterial({ color: "#ffd870", fog: false }); const bk = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), this.back); bk.position.set(0, 1.5, ZB - 5.5); bk.layers.set(NOINK); R.add(bk);
    this.cake = new Cake(R); this.gl = new Glows(R, [{ p: new THREE.Vector3(0, 1.6, ZB - 0.6), s: 7 }, { p: new THREE.Vector3(0, 1.6, ZB + 0.4), s: 1 }, { p: new THREE.Vector3(-W + 0.3, 2.02, -0.5), s: 1.6 }, { p: new THREE.Vector3(W - 0.3, 2.02, -0.5), s: 1.6 }, { p: new THREE.Vector3(-W + 0.3, 2.02, -2.6), s: 1.6 }, { p: new THREE.Vector3(W - 0.3, 2.02, -2.6), s: 1.6 }], 0.2, true); this.gl.mat.uniforms.uOff.value.set(...AISLE); void clamp01;
  }
  update(f: number) {
    const o = doorsAt(f); for (const d of this.doors) d.position.x = d.userData.s * (0.625 + 1.24 * Math.min(1.02, o)); this.cake.update(cakeAt(f), AISLE, 1.25); this.back.color.set("#ffd860").multiplyScalar(0.7 + 0.6 * Math.min(1, o));
    this.gl.col(0, new THREE.Color("#ffb840"), 0.75 * Math.min(1, o)); this.gl.col(1, new THREE.Color("#ffd870"), 0.2); for (let i = 2; i < 6; i++) this.gl.col(i, new THREE.Color("#ffb050"), 0.3); this.gl.commit(true);
  }
}
