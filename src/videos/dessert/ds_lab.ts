// OWNER: lead (sets). THE TEST RESTAURANT: four stations of the same bright room, 6 m apart: the two researchers; the table with the same grey-brown pie four times; the table with four completely different courses; the two bars of stacked plates (ten and sixteen = + 60 %).
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat } from "./ds_mat";
import { rbox } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { dish, plate, Plates, PCOL, DishK } from "./ds_food";
import { LAB, STATION, PIES, DISHES, dropY, ring, BAR, barLand, shotAt } from "./story";
type D = { g: THREE.Group; L: number; y: number };
export class Lab {
  root = new THREE.Group(); private st: THREE.Group[] = []; private d1: D[] = []; private d2: D[] = []; private bars: Plates;
  constructor() {
    const C = cleanMat(); this.root.position.set(...LAB); for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.x = i * STATION; this.root.add(g); this.st.push(g); }
    const room = (g: THREE.Object3D, w0: string, w1: string, band: string, c0: string, c1: string, edge: string, top: string) => { const b = new Bat(); b.add(ramp(rbox(9, 6, 0.2, 0.01), TRS(0, 2, -1.7), w0, w1), C); b.rbox(C, 9, 0.5, 0.16, 0.04, TRS(0, 2.62, -1.58), band, 3); for (const s of [-1, 1]) { b.add(ramp(rbox(0.5, 5.4, 0.3, 0.05, 4), TRS(s * 1.42, 2, -1.5), w1, "#ffffff"), C); }
      b.rbox(C, 5, 0.075, 0.86, 0.03, TRS(0, 0.7625, 0.66), top, 4); b.add(ramp(rbox(4.9, 1.3, 0.7, 0.03, 3), TRS(0, 0.09, 0.66), c0, c1), C); for (let i = -4; i <= 4; i++) { b.rbox(C, 0.42, 0.42, 0.06, 0.04, TRS(i * 0.56, 0.27, 1.005), edge, 4); b.rbox(C, 0.3, 0.3, 0.06, 0.03, TRS(i * 0.56, 0.27, 1.02), c1, 4); } b.build(g, true); };
    room(this.st[0], "#4fd6c0", "#a4f4e0", "#ffd23c", "#d83a6a", "#ff6a8a", "#ffd23c", "#fff4dc"); room(this.st[1], "#7a92c0", "#a8b8dc", "#8a9ac8", "#4a5aa0", "#6a7ac4", "#c0c8e8", "#e8ecf8"); room(this.st[2], "#ff9ac0", "#ffd0dc", "#ffd23c", "#1a9aa8", "#2ac8c8", "#ffd23c", "#fff4dc"); room(this.st[3], "#4fd6c0", "#a4f4e0", "#ffd23c", "#5a2ac0", "#8a50f0", "#ffd23c", "#fff4dc");
    const K: DishK[] = ["jelly", "layer", "wedge", "berry"], PC = ["#ff7a2e", "#ffffff", "#ff9a2e", "#ffd23c"], WC = ["#ffd8b0", "#ffe0ee", "#ffe0b0", "#fff2b8"], put = (g0: THREE.Object3D, k: DishK, x: number, c: string, w: string, s: number) => { const g = new THREE.Group(), b = new Bat(); plate(b, 0, 0, 0, 0.35, c, w); b.build(g, true); const f = dish(k); f.position.y = 0.04; g.add(f); g.scale.setScalar(s); g.position.set(x, 0.8, 0.66); g0.add(g); return g; };
    // station 0: what it is about: one of the grey pies, one of the bright courses
    put(this.st[0], "potato", -0.36, "#e8ecf8", "#c0c8e0", 0.94).rotation.y = 0.12; put(this.st[0], "layer", 0.36, "#8a4af0", "#d8c0ff", 0.94).rotation.y = -0.12;
    for (let i = 0; i < 4; i++) { const x = -0.45 + 0.3 * i; this.d1.push({ g: put(this.st[1], "potato", x, "#e8ecf8", "#c0c8e0", 0.79), L: PIES[i], y: 0.8 }); this.d2.push({ g: put(this.st[2], K[i], x, PC[i], WC[i], 0.79), L: DISHES[i], y: 0.8 }); }
    { const b = new Bat(); b.rbox(C, BAR.w + 0.03, 0.05, 0.4, 0.02, TRS(BAR.xa, 0.82, BAR.z), "#a8b0c8", 3); b.rbox(C, BAR.w + 0.03, 0.05, 0.4, 0.02, TRS(BAR.xb, 0.82, BAR.z), "#ff4f8a", 3); b.build(this.st[3], true); }
    this.bars = new Plates(this.st[3], 40, BAR.w, BAR.h);
  }
  update(id: number, f: number) {
    this.st.forEach((g, i) => (g.visible = id === 11 + i)); for (const D of [this.d1, this.d2]) for (const d of D) { d.g.visible = f >= d.L - 7; d.g.position.y = d.y + dropY(f, d.L, 1.7, 7, 0.04); const s = ring(f, d.L, -0.16, 3, 0.9); d.g.scale.set(0.79 * (1 - 0.7 * s), 0.79 * (1 + s), 0.79); }
    const q = this.bars; q.begin(); const put = (w: 0 | 1, n: number) => { for (let i = 0; i < n; i++) { const L = barLand(w, i); if (f < L - 4) continue; const last = i === n - 1, [a, b] = w ? PCOL[(i + 1) % 3] : ["#c8cce0", "#a0a4c0"], bright = ["#ff4f8a", "#ffd23c", "#2fd45a", "#38c8f0"]; q.put(w ? BAR.xb : BAR.xa, BAR.y + 0.045 + i * BAR.step + Math.max(0, dropY(f, L, 0.8, 4, 0.012)), BAR.z, w ? bright[i % 4] : a, w ? "#ffffff" : b, last ? ring(f, L, 0.03, 3, 0.9) : 0, 0); } }; put(0, BAR.a); put(1, BAR.b); q.end(); void shotAt;
  }
}
