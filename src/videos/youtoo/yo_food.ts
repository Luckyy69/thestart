// OWNER: lead (sets). WHAT THE PANDA SERVES: the magnificent square lasagne on its square plate, the broad square lid. Built round their own foot (0, 0, 0); posed by yo_tree.ts.
import * as THREE from "three";
import { Bat } from "./yo_bat";
import { cleanMat, glowMat } from "./yo_mat";
import { blk, Rmp } from "./yo_blk";
import { outline } from "./yo_line";
import { rbox } from "./yo_pkit";
import { ramp } from "./yo_skit";
import { NOINK } from "../bridge/ink";
import { LID } from "./story";
const grp = (p: THREE.Object3D) => { const g = new THREE.Group(); p.add(g); return g; };
export class Plate { g: THREE.Group; constructor(p: THREE.Object3D) { this.g = grp(p); const B = new Bat(); blk(B, -0.35, 0.35, 0, 0.034, -0.29, 0.29, ["#b8c0f0", "#ffffff"], 0.014); outline(B.build(this.g, true), 0.003); const Q = new Bat(); blk(Q, -0.29, 0.29, 0.03, 0.0365, -0.235, 0.235, "#dfe4ff", 0.003); Q.build(this.g, false, NOINK); } }
/** eight flat layers, a golden top with broad square patches; every layer is its own group (they shiver) */
const LAY: [number, Rmp, number][] = [[0.036, ["#e08a24", "#ffc85a"], 0], [0.028, ["#b81c24", "#f04a34"], 0.012], [0.02, ["#ffe0a8", "#fff6dc"], 0.004], [0.034, ["#e08a24", "#ffc85a"], -0.004], [0.028, ["#b81c24", "#f04a34"], 0.012], [0.02, ["#ffe0a8", "#fff6dc"], 0.002], [0.034, ["#e08a24", "#ffc85a"], -0.004]];
export class Lasagne {
  g: THREE.Group; private L: THREE.Group[] = []; private w = 0.27; private d = 0.215;
  constructor(p: THREE.Object3D) {
    this.g = grp(p); this.g.position.y = 0.036; let y = 0; const W = this.w, D = this.d, m = glowMat(0.16);
    for (const [h, c, o] of LAY) { const g = grp(this.g), B = new Bat(); blk(B, -W - o, W + o, y, y + h, -D - o, D + o, c, Math.min(0.012, h * 0.4), m); outline(B.build(g, true), 0.003, 0.7); this.L.push(g); y += h; }
    const g = grp(this.g), B = new Bat(); blk(B, -W - 0.012, W + 0.012, y, y + 0.03, -D - 0.012, D + 0.012, ["#f0982c", "#ffd45c"], 0.013, m);
    // ONE flat square sheet of cheese on top: its front edge hangs over a little, gently wavy; one square leaf of basil
    const ch: Rmp = ["#ffc248", "#fff0a0"], X = W + 0.026, S = new THREE.Shape(), e = (x: number) => y - 0.012 + 0.009 * Math.sin(x * 21 + 0.6) + 0.004 * Math.sin(x * 43); blk(B, -X, X, y + 0.026, y + 0.05, -D - 0.026, D + 0.022, ch, 0.008, m);
    S.moveTo(-X, y + 0.044); S.lineTo(X, y + 0.044); for (let i = 0; i <= 40; i++) { const x = X - (2 * X * i) / 40; S.lineTo(x, e(x)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: 0.02, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, D + 0.013), ch[0], ch[1]), m); outline(B.build(g, true), 0.003, 0.8);
    const T = new Bat(), M4 = new THREE.Matrix4().makeRotationX(0.3).setPosition(0.0, y + 0.074, 0.02), leaf = (w: number, h: number, d: number, c: Rmp, dy: number) => T.add(ramp(rbox(w, h, d, 0.006, 3), M4.clone().multiply(new THREE.Matrix4().makeTranslation(0, dy, 0)), c[0], c[1]), m); leaf(0.17, 0.018, 0.15, ["#1c8a4c", "#62d070"], 0); outline(T.build(g, true), 0.003, 0.8);
    const V = new Bat(); V.add(ramp(rbox(0.012, 0.004, 0.13, 0.002, 2), M4.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.0105, 0)), "#17784a", "#17784a"), m); V.build(g, false, NOINK); this.L.push(g);
  }
  pose(h: number, wob: number, f: number) { this.g.scale.set(1 - 0.35 * (h - 1), Math.max(0.05, h), 1 - 0.35 * (h - 1)); this.L.forEach((g, i) => (g.position.x = 0.014 * wob * Math.sin(f * 1.05 - i * 0.7) * (i / this.L.length))); }
}
/** THE LID: a broad square dome of pale steel with a gold rim and a broad flat bar on top */
export class Lid { g: THREE.Group; constructor(p: THREE.Object3D) { this.g = grp(p); const { w, h, d } = LID, B = new Bat(); blk(B, -w, w, 0, 0.05, -d, d, ["#d88a1c", "#ffd45a"], 0.018); blk(B, -w + 0.035, w - 0.035, 0.045, h - 0.045, -d + 0.03, d - 0.03, ["#8a86cc", "#f4f0ff"], 0.05, cleanMat(), 5); blk(B, -0.15, 0.15, h - 0.05, h, -0.07, 0.07, ["#d88a1c", "#ffe07a"], 0.018); outline(B.build(this.g, true), 0.004); const Q = new Bat(); blk(Q, -w + 0.1, -w + 0.24, 0.085, h - 0.09, d - 0.031, d - 0.027, "#ffffff", 0.004); Q.build(this.g, false, NOINK); } }
