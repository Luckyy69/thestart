// OWNER: lead (sets). POV = out of the fridge at BEAN (the fridge's own mouth as a frame, the leaf, the blue kitchen); DREAM = did you think it would GROW; BED = the phone in the dark.
import * as THREE from "three";
import { Bat } from "./fi_bat";
import { freshMat, hedgeMat, texMat } from "./fi_mat";
import { blk, Rmp } from "./fi_blk";
import { canvasTex, hotMat } from "./fi_pkit";
import { outline } from "./fi_line";
import { sign } from "./fi_geo";
import { ramp } from "./fi_skit";
import { Glows, Pool } from "./fi_glow";
import { NOINK } from "../bridge/ink";
import { grp, flat, plate } from "./fi_fridge";
import { POV, DREAM, BED, doorAt, growAt, phoneAt, smooth, clamp01 } from "./story";
const C = new THREE.Color(), MINT: Rmp = ["#4cc0b4", "#b4f4dc"];
const windowAt = (g: THREE.Object3D, wx: number, wy: number, z: number, s = 1) => { const Q = new Bat(); blk(Q, wx - 0.66 * s, wx + 0.66 * s, wy - 0.66 * s, wy + 0.66 * s, z, z + 0.07, ["#8a9ae8", "#c8d4ff"], 0.03); outline(Q.build(g, false), 0.004); const m = new THREE.MeshBasicMaterial({ color: "#a8ccff" }), P = new Bat(); for (const a of [-1, 1]) for (const b of [-1, 1]) blk(P, wx + (a * 0.3 - 0.27) * s, wx + (a * 0.3 + 0.27) * s, wy + (b * 0.3 - 0.27) * s, wy + (b * 0.3 + 0.27) * s, z + 0.06, z + 0.09, "#ffffff", 0.02, m); outline(P.build(g, false), 0.004); };
export class Pov {
  root = grp(new THREE.Group(), ...POV); private leaf: THREE.Group; private glow: Glows;
  constructor() {
    const R = this.root, B = new Bat(), z = -3.3; for (let i = -3; i <= 3; i++) blk(B, i * 1.1 - 0.542, i * 1.1 + 0.542, 0.95, 5, z - 0.2, z, i % 2 ? ["#2c3c94", "#4458b8"] : ["#33459e", "#4c62c4"], 0.02); blk(B, -4, 4, 0.9, 0.99, z, z + 0.6, ["#8a5ac8", "#b48af0"], 0.02); for (let i = -4; i <= 4; i++) blk(B, i * 0.78 - 0.38, i * 0.78 + 0.38, 0, 0.9, z, z + 0.55, ["#46287e", "#6a3ea4"], 0.03); blk(B, -4, 4, -0.2, 0, z, 0.4, ["#2a3888", "#3a4cae"], 0.01); outline(B.build(R, true), 0.004); windowAt(R, 1.0, 2.05, z, 1.05);
    const F = new Bat(), m = freshMat(0.25); plate(F, -1.2, 1.2, 0.0, 2.6, -0.06, 0.1, 0.05, [-0.3, 0.3, 0.862, 1.66, 0.045], ["#a8ccf4", "#f0faff"], m); blk(F, -1, 1, 0.735, 0.855, 0.05, 0.16, ["#17a8b4", "#5ae4dc"], 0.02, m); blk(F, -1, 1, 0.2, 0.735, 0.05, 0.14, ["#3a7ad0", "#6ab0f0"], 0.02, m); outline(F.build(R, false), 0.004, 1, true);
    const L = (this.leaf = grp(R, -0.43, 0, -0.08)), Q = new Bat(); plate(Q, 0, 0.86, 0.72, 1.8, -0.1, 0, 0.07, null, ["#a8ccf4", "#f0faff"], freshMat(0.12)); blk(Q, 0.02, 0.84, 0.74, 1.78, -0.12, -0.08, MINT, 0.05); for (const y of [0.98, 1.36]) blk(Q, 0.09, 0.77, y, y + 0.1, -0.02, 0.07, ["#7ab8f0", "#d8f0ff"], 0.02, m); outline(Q.build(L, false), 0.004); this.glow = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.05, false);
  }
  update(f: number) { const a = doorAt(f); this.leaf.rotation.y = THREE.MathUtils.degToRad(a); this.glow.pos(0, new THREE.Vector3(POV[0], 1.2, -0.9), 2.6); this.glow.col(0, C.set("#ffb42e"), 0.2 * smooth(a / 60)); this.glow.commit(true); }
}
/** one flat sheet of dream cloud: a gently wavy upper edge, straight below */
const sheet = (B: Bat, x: number, w: number, y0: number, y1: number, z: number, ph: number, c: Rmp, m: THREE.Material) => { const S = new THREE.Shape(), e = (u: number) => y1 + 0.1 * Math.sin(u * 1.5 + ph) + 0.05 * Math.sin(u * 3.1 + ph * 2); S.moveTo(-w / 2, y0); S.lineTo(w / 2, y0); for (let i = 0; i <= 60; i++) { const u = w / 2 - (w * i) / 60; S.lineTo(u, e(u)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: 0.12, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(x, 0, z), c[0], c[1]), m); };
export class Dream {
  root = grp(new THREE.Group(), ...DREAM); private tiers: THREE.Group[] = []; private glow: Glows; private pool: Pool;
  constructor() {
    const R = this.root, B = new Bat(), h = hedgeMat(); sheet(B, 0, 14, -1, 5.2, -7.6, 1.2, ["#e8508e", "#ff8aa0"], h); sheet(B, 0, 14, -1, 3.7, -6.6, 3.1, ["#b83a94", "#e85a9a"], h); sheet(B, 0, 14, -1, 2.3, -5.6, 0.4, ["#8a2f94", "#c0489e"], h); blk(B, -6, 6, -0.3, 0, -5.6, 0.9, ["#54287e", "#7a3a9a"], 0.02);
    blk(B, -0.12, 0.96, 0, 0.2, -2.1, -0.95, ["#1a8a9a", "#3ad0c4"], 0.03); blk(B, -0.02, 0.86, 0.2, 0.36, -2.0, -1.05, ["#d88a1c", "#ffd23a"], 0.03); blk(B, 0.06, 0.78, 0.36, 0.5, -1.9, -1.15, ["#c02a60", "#ff5a8a"], 0.03);
    blk(B, -4, 4, -0.6, 0.7, 1.0, 1.3, ["#3a1a6e", "#5a2a92"], 0.03); blk(B, -4, 4, 0.69, 0.75, 1.0, 1.33, ["#d88a1c", "#ffd23a"], 0.02); for (let i = -4; i <= 4; i++) blk(B, i * 0.8 - 0.36, i * 0.8 + 0.36, -0.5, 0.32, 1.25, 1.325, ["#5a2a92", "#8a44b4"], 0.05); outline(B.build(R, true), 0.004);
    for (const [w, c] of [[2.75, ["#f0a01c", "#ffd83e"]], [3.45, ["#e08a18", "#ffc52e"]]] as [number, Rmp][]) { const g = grp(R, 0.42, 0, -1.62), Q = new Bat(); blk(Q, -w / 2, w / 2, 0, 0.52, -0.4, 0.4, c, 0.06); for (const x of [-0.36, 0.1, 0.4]) blk(Q, x * w - 0.17, x * w + 0.17, 0.12 + 0.1 * Math.abs(x), 0.32 + 0.1 * Math.abs(x), 0.38, 0.405, "#e08216", 0.01); outline(Q.build(g, true), 0.004); this.tiers.push(g); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.05, true); this.pool = new Pool(R);
  }
  update(f: number) { const g = growAt(f), k = Math.max(0, g.k); this.tiers.forEach((t, i) => { t.visible = k > 0.03; t.scale.set(0.35 + 0.65 * k, 1, 1); t.position.y = g.y - 0.52 * (i + 1) - 0.0; }); this.glow.pos(0, new THREE.Vector3(DREAM[0] + 0.42, 1.0 + 1.3 * k, -3.6), 3.2 + 6 * k); this.glow.col(0, C.set("#ffb84a"), 0.4 + 0.25 * k); this.glow.commit(true); this.pool.set(new THREE.Vector3(0.42, 0.01, -1.3), 1.6, 1.2, C.set("#ffc04a"), 0.5); }
}
export class Bed {
  root = grp(new THREE.Group(), ...BED); private ph: THREE.Group; private leaf: THREE.Group; private lab: THREE.Mesh; private scr = hotMat("#ffffff", 1); private glow: Glows; private pool: Pool;
  constructor() {
    const R = this.root, B = new Bat(), z = -1.5; for (let i = -3; i <= 3; i++) blk(B, i * 1.1 - 0.542, i * 1.1 + 0.542, 0, 5, z - 0.2, z, i % 2 ? ["#283a92", "#3c52b4"] : ["#2e429e", "#445cc0"], 0.02); blk(B, -4, 4, -0.2, 0, z, 1.8, ["#3a2a7e", "#54389c"], 0.01);
    blk(B, -1.5, 0.2, 0, 1.04, -0.86, -0.62, ["#1a7a94", "#30b4b8"], 0.06); blk(B, -1.56, 0.26, 0.96, 1.1, -0.9, -0.58, ["#2a9aa8", "#5ae0d4"], 0.03);
    // the bedside block: broad, square; the bed's own broad foot in front
    blk(B, 0.06, 1.2, 0, 0.72, -0.3, 0.42, ["#8a2458", "#d84a80"], 0.03); blk(B, 0.02, 1.24, 0.7, 0.79, -0.34, 0.46, ["#c8761a", "#ffc83a"], 0.025); outline(B.build(R, true), 0.004); windowAt(R, -1.0, 2.35, z, 0.95);
    { const Q = new Bat(); for (let i = -4; i <= 4; i++) for (let j = 0; j < 2; j++) blk(Q, i * 0.62 - 0.31, i * 0.62 + 0.31, 0, 0.74, 0.74 + j * 0.46, 1.2 + j * 0.46, (i + j) % 2 ? ["#7a3aae", "#a45cd8"] : ["#4a3a9e", "#6a58c8"], 0.045); outline(Q.build(R, true), 0.004); }
    const P = (this.ph = grp(R, 0.41, 0.79, 0.06)); P.scale.setScalar(0.88); P.rotation.y = -0.05; const Q = new Bat(); plate(Q, -0.3, 0.3, 0, 0.72, -0.03, 0.03, 0.05, null, ["#141c56", "#2c3a8e"], freshMat(0.1)); outline(Q.build(P, true), 0.004); const S0 = new Bat(); blk(S0, -0.262, 0.262, 0.05, 0.67, 0.02, 0.036, "#ffffff", 0.02, this.scr); outline(S0.build(P, false), 0.003);
    const N = new Bat(); blk(N, -0.235, 0.235, 0.13, 0.56, 0.03, 0.04, ["#1a2870", "#2c409a"], 0.012, freshMat(0.3)); outline(N.build(P, false), 0.003); const t = canvasTex("fiPhN", 1024, 300, (g) => sign(g, "NOTHING", 512, 158, 200, "#ffffff", "#0c1240", 0.05, 960)); this.lab = flat(P, 0.44, 0.129, new THREE.MeshBasicMaterial({ map: t, transparent: true }), 0, 0.345, 0.044, 5);
    const L = (this.leaf = grp(P, 0.24, 0.12, 0.046)), D = new Bat(); plate(D, -0.48, 0, 0, 0.45, 0, 0.03, 0.03, null, MINT, freshMat(0.35)); blk(D, -0.445, -0.37, 0.19, 0.265, 0.025, 0.045, ["#d88a1c", "#ffd84a"], 0.01); outline(D.build(L, false), 0.003); this.glow = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.05, false); this.pool = new Pool(R); void texMat; void NOINK;
  }
  update(f: number) { const q = phoneAt(f); this.ph.position.y = 0.79 + q.hop; this.leaf.rotation.y = THREE.MathUtils.degToRad(100 * clamp01(q.door)); this.lab.visible = q.label > 0.02; this.lab.scale.setScalar(Math.max(0.01, q.label)); this.scr.color.set("#26347e").lerp(C.set("#9ae8ff").multiplyScalar(1.02), q.on); this.leaf.visible = q.on > 0.3 || true; this.glow.pos(0, new THREE.Vector3(BED[0] + 0.41, 1.1, 0.0), 2.2); this.glow.col(0, C.set("#3a9aff"), 0.3 * q.on); this.glow.commit(q.on > 0.01); this.pool.set(new THREE.Vector3(0.5, 0.8, 0.1), 0.6, 0.5, C.set("#5ab8ff"), 0.35 * q.on); }
}
