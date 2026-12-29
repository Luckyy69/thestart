// OWNER: lead (sets). The places of "That cloud weighs as much as 300 cars"; only the place of the shot is drawn. TER the quay behind its wall, TER2 the whole quay, DECK inside the cloud, the air of the drop world (SEA .. FALL), PUDDLE.
import * as THREE from "three";
import { shotAt, PL, Place, PARA, V3, hash2, shadeK } from "./story";
import { Bat } from "./cq_bat";
import { freshMat } from "./cq_mat";
import { blk, Rmp } from "./cq_blk";
import { ramp } from "./cq_skit";
import { outline } from "./cq_line";
import { NOINK } from "../bridge/ink";
import { pic, patchTex, lightQuad, harbourTex, airTex, insideTex, bayTex, puddleTex } from "./cq_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06);
const CREAM: Rmp = ["#f0c090", "#fff0cc"], CORAL: Rmp = ["#c8403c", "#f87a56"], MUST: Rmp = ["#e08a24", "#ffc84e"], TEAL: Rmp = ["#0a5470", "#128490"], DTEAL: Rmp = ["#0c3c60", "#0f5a78"], AQUA: Rmp = ["#129aa4", "#48d0c0"], LILA: Rmp = ["#8a5ab8", "#c890e0"];
const glowQ = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, rot = 0, k = 0.3, col = "#ff9a3a", floor = false) => { const q = lightQuad(p, patchTex(), col); q.scale.set(w, h, 1); q.position.set(x, y, z); if (floor) q.rotation.set(-Math.PI / 2, 0, rot); else q.rotation.z = rot; (q.material as THREE.MeshBasicMaterial).opacity = k; return q; };
/** a broad flat layer of cloud, its top gently wavy, from z0 to z1 */
const wavy = (X: number, y0: number, y1: number, a0: number, a1: number, p0: number, p1: number, z0: number, z1: number) => { const g = new THREE.BoxGeometry(2 * X, 1, z1 - z0, 96, 1, 1), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) > 0 ? y1 + a1 * Math.sin(x * 2.1 + p1) : y0 + a0 * Math.sin(x * 2.4 + p0)); p.setZ(i, p.getZ(i) + (z0 + z1) / 2); } return g; };
const bank = (B: Bat, m: THREE.Material, y: number, z0: number, z1: number, c: Rmp, ph: number, a = 0.022, yb = -2.4, X = 4) => B.add(ramp(wavy(X, yb, y, 0, a, 0, ph, z0, z1), new THREE.Matrix4(), c[0], c[1]), m);
/** a layer that hangs in the air: its upper and lower edges are both wavy */
const layer = (B: Bat, m: THREE.Material, y0: number, y1: number, z0: number, z1: number, c: Rmp, ph: number, X = 4, a = 0.03) => B.add(ramp(wavy(X, y0, y1, a, 0, ph + 1, 0, z0, z1), new THREE.Matrix4(), c[0], c[1]), m);


const tint = (m: THREE.Mesh, k: number, gain = 1.06) => (m.material as THREE.MeshBasicMaterial).color.setRGB(gain * (1 - 0.46 * k), gain * (1 - 0.48 * k), gain * (1 - 0.2 * k));
const wet = (l: string) => ["rain", "lanes", "last"].includes(l);
/** THE QUAY behind its long flat wall (BEAN is seen above it) */
class Quay {
  root = new THREE.Group(); private g: THREE.Mesh; private r: THREE.Mesh;
  constructor() {
    const R = grp(this.root, PL.ter), m = mt(); this.g = pic(R, harbourTex(false), 8, 8, -4, -1, -2.4); this.r = pic(R, harbourTex(true), 8, 8, -4, -1, -2.4);
    const B = new Bat(), y = PARA.y, z0 = PARA.z0, z1 = PARA.z1; blk(B, -2.4, 2.4, y - 0.032, y, z0, z1 + 0.02, CREAM, 0.016, m); blk(B, -2.4, 2.4, 0.67, y - 0.028, z0 + 0.02, z1 - 0.02, DTEAL, 0.01, m); blk(B, -2.4, 2.4, 0.63, 0.69, z0, z1 + 0.02, MUST, 0.014, m);
    blk(B, -2.4, 2.4, 0.0, 0.64, z1 - 0.12, z1 - 0.05, ["#4a1c4c", "#5c2458"], 0.004, m);
    // broad square stones, a second ledge, the water steps
    for (let i = -4; i <= 4; i++) blk(B, i * 0.44 - 0.21, i * 0.44 + 0.21, 0.33, 0.625, z1 - 0.06, z1 + 0.0, i % 2 ? CORAL : ["#d8703c", "#ffa860"], 0.02, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.44 + 0.01, i * 0.44 + 0.43, 0.07, 0.31, z1 - 0.06, z1 + 0.0, i % 2 ? ["#b83c50", "#e8686c"] : CORAL, 0.02, m); blk(B, -2.4, 2.4, 0.0, 0.08, z0, z1 + 0.1, CREAM, 0.016, m); blk(B, -2.4, 2.4, -0.6, 0.01, z0, z1 + 0.05, AQUA, 0.016, m); outline(B.build(R, true), 0.004);
  }
  update(f: number) { const w = wet(shotAt(f).look); this.g.visible = !w; this.r.visible = w; }
}
/** THE WHOLE QUAY: broad stones, a low wall behind, the dark edge that carries the words */
class Quay2 {
  root = new THREE.Group(); private g: THREE.Mesh; private r: THREE.Mesh;
  constructor() {
    const R = grp(this.root, PL.ter2), m = mt(); this.g = pic(R, harbourTex(false), 8, 8, -4.3, -1, -2.6); this.r = pic(R, harbourTex(true), 8, 8, -4, -1, -2.6);
    const B = new Bat(); blk(B, -3.4, 3.4, -0.3, 0.5, -0.56, -0.4, CORAL, 0.02, m); blk(B, -3.4, 3.4, 0.48, 0.56, -0.6, -0.36, CREAM, 0.016, m); for (let j = 0; j < 2; j++) for (let i = -6; i <= 6; i++) blk(B, i * 0.5 + (j ? 0.25 : 0) - 0.225, i * 0.5 + (j ? 0.25 : 0) + 0.225, 0.03 + j * 0.23, 0.23 + j * 0.23, -0.41, -0.375, (i + j) % 3 ? ["#c85a40", "#f09060"] : ["#b84858", "#e07870"], 0.02, m); outline(B.build(R, true), 0.004);
    const D = new Bat(); for (let i = -7; i <= 7; i++) for (let j = 0; j < 2; j++) blk(D, i * 0.5 + j * 0.25 - 0.13 - 0.243, i * 0.5 + j * 0.25 - 0.13 + 0.243, -0.2, 0, -0.4 + j * 0.36, -0.045 + j * 0.36, (i + j) % 3 ? ["#d8a078", "#ffdca8"] : ["#d09080", "#f8c8a0"], 0.01, m); blk(D, -3.6, 3.6, -0.2, 0.012, 0.32, 0.42, MUST, 0.006, m); blk(D, -3.6, 3.6, -0.2, 0.006, 0.42, 1.06, DTEAL, 0.006, m); blk(D, -3.6, 3.6, -0.2, 0.012, 1.06, 1.15, CREAM, 0.006, m); for (let i = -5; i <= 5; i++) blk(D, i * 0.56 - 0.265, i * 0.56 + 0.265, -0.2, 0.004, 1.16, 1.8, i % 2 ? CORAL : ["#d8703c", "#ffa860"], 0.01, m); for (let i = -5; i <= 5; i++) blk(D, i * 0.56 + 0.015, i * 0.56 + 0.545, -0.2, 0.004, 1.82, 2.6, i % 2 ? ["#b83c50", "#e8686c"] : CORAL, 0.01, m); outline(D.build(R, false), 0.004);
  }
  update(f: number) { const w = wet(shotAt(f).look); this.g.visible = !w; this.r.visible = w; tint(this.g, shadeK(f)); }
}
/** a broad calm front of cloud: a thin lit lip, one dark band that carries the words, then many thin flat layers (y = the lip) */
const front = (R: THREE.Object3D, y: number, z: number, L: [Rmp, Rmp, Rmp, Rmp], k = 1) => { const m = mt(), B = new Bat(); bank(B, m, y, z - 0.12, z, L[0], 0.6, 0.009); bank(B, m, y - 0.042 * k, z + 0.01, z + 0.05, L[1], 2.2, 0.005); [0.235, 0.33, 0.42, 0.53, 0.63, 0.75].forEach((d, i) => bank(B, m, y - d * k, z + 0.06 + i * 0.05, z + 0.1 + i * 0.05, L[[2, 3, 0, 1, 2, 3][i]], 1.1 + i * 1.9, 0.016 + 0.003 * i)); outline(B.build(R, true), 0.004); };
/** INSIDE THE CLOUD: a painted floor of parking bays in perspective, flat ceilings, light from the side */
class Deck {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.deck), m = mt(); pic(R, insideTex(), 13, 9.75, -6.5, -3.2, -6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(7, 6), new THREE.MeshBasicMaterial({ map: bayTex(), fog: false, color: new THREE.Color().setScalar(1.05) })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0.2 - 3); fl.layers.set(NOINK); fl.frustumCulled = false; R.add(fl);
    { const B = new Bat(); layer(B, m, 1.72, 2.3, -4.6, -4.3, ["#b8a4ec", "#ffffff"], 0.6); layer(B, m, 1.94, 2.8, -2.6, -2.3, ["#a898e8", "#f8f4ff"], 2.2); layer(B, m, 2.2, 3.4, -1.0, -0.7, ["#9484dc", "#ece8ff"], 3.7); outline(B.build(R, true), 0.004); }
    { const B = new Bat(); bank(B, m, -0.0, -0.05, 0.2, ["#a898e8", "#ffffff"], 0.4, 0.006); outline(B.build(R, true), 0.004); } front(R, 0.05, 0.62, [["#b8a4ec", "#ffffff"], ["#4a2c94", "#6440b0"], ["#e898c4", "#ffd0e0"], ["#a878e0", "#d4b0f8"]]); glowQ(R, 0.9, 0.012, -1.0, 2.0, 3.2, 0.3, 0.28, "#ffd070", true);
  }
  update(_f: number) { /* still */ }
}
/** the open air of the drops: a painted picture and a front of cloud */
class Air {
  root = new THREE.Group();
  constructor(place: Place, map: THREE.Texture, y: number, L: [Rmp, Rmp, Rmp, Rmp], top = 0, z = 0.3, k = 1) { const R = grp(this.root, PL[place]); pic(R, map, 8, 9, -4, -2.6 + top, -3, { gain: 1.05 }); front(R, y, z, L, k); }
  update(_f: number) { /* still */ }
}
/** THE PUDDLE: wet stones seen from above, the low wall, the town */
class Puddle {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.puddle), m = mt(); pic(R, harbourTex(false), 8, 8, -4.6, -1, -3.2); const B = new Bat(); blk(B, -3.4, 3.4, -0.3, 0.5, -1.5, -1.3, CORAL, 0.02, m); blk(B, -3.4, 3.4, 0.48, 0.56, -1.54, -1.26, CREAM, 0.016, m); for (let i = -6; i <= 6; i++) blk(B, i * 0.5 - 0.225, i * 0.5 + 0.225, 0.1, 0.42, -1.31, -1.28, i % 2 ? ["#c85a40", "#f09060"] : ["#b84858", "#e07870"], 0.02, m); outline(B.build(R, true), 0.004);
    const D = new Bat(); for (let j = 0; j < 4; j++) for (let i = -6; i <= 6; i++) blk(D, i * 0.52 + (j % 2) * 0.26 + 0.13 - 0.253, i * 0.52 + (j % 2) * 0.26 + 0.13 + 0.253, -0.2, 0, -1.28 + j * 0.42, -0.872 + j * 0.42, (i + j) % 3 ? ["#b898a8", "#f0ccac"] : ["#a888b0", "#e0b0a8"], 0.01, m); blk(D, -3.6, 3.6, -0.2, 0.012, 0.41, 0.48, MUST, 0.006, m); blk(D, -3.6, 3.6, -0.2, 0.006, 0.48, 0.84, DTEAL, 0.006, m); blk(D, -3.6, 3.6, -0.2, 0.012, 0.84, 0.9, CREAM, 0.006, m); for (let i = -5; i <= 5; i++) blk(D, i * 0.5 - 0.24, i * 0.5 + 0.24, -0.2, 0.004, 0.91, 1.6, i % 2 ? CORAL : ["#d8703c", "#ffa860"], 0.01, m); outline(D.build(R, false), 0.004);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.08), new THREE.MeshBasicMaterial({ map: puddleTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color().setScalar(1.05) })); q.rotation.x = -Math.PI / 2; q.position.set(0, 0.008, -0.16); q.layers.set(NOINK); q.frustumCulled = false; q.renderOrder = 1; R.add(q); void hash2;
  }
  update(_f: number) { /* still */ }
}
export class Sets {
  root = new THREE.Group(); private on: Record<Place, { root: THREE.Group; update: (f: number) => void }>;
  constructor() {
    const W: [string, string, string] = ["#fffaf4", "#ffe4dc", "#f8bcc4"], V: [string, string, string] = ["#c8a4f8", "#b48cf0", "#a07ce4"], pch: [string, string, string] = ["#ffd8c0", "#ffc0b0", "#ffa8a8"];
    const FV: [Rmp, Rmp, Rmp, Rmp] = [["#b4a8f0", "#ffffff"], ["#3c2c98", "#5444b8"], ["#c088d8", "#f4c8f0"], ["#7c5cd0", "#b490f0"]], FP: [Rmp, Rmp, Rmp, Rmp] = [["#d0a8e8", "#ffffff"], ["#8c2c64", "#b0447c"], ["#f08c78", "#ffc8a0"], ["#d85c80", "#ff98a0"]], FB: [Rmp, Rmp, Rmp, Rmp] = [["#a0c8f0", "#ffffff"], ["#1c4c98", "#2c68b4"], ["#78b8e8", "#c8ecff"], ["#4c88d4", "#88c0f4"]], FG: [Rmp, Rmp, Rmp, Rmp] = [["#f8b868", "#fff4cc"], ["#8c3440", "#b04c48"], ["#f0944c", "#ffcc78"], ["#d8604c", "#ff9464"]];
    this.on = { ter: new Quay(), ter2: new Quay2(), deck: new Deck(),
      sea: new Air("sea", airTex("sea", ["#ffd8a0", "#ffb498", "#f088b0", "#b068dc", "#7a48d8", "#5030b8"], W, V, [0.4, 0.9, "#fff0b0"]), 1.066, FV, 0.4),
      small: new Air("small", airTex("small", ["#fff0b8", "#ffd8a0", "#ffb090", "#f88c9c", "#d86cb4", "#a854c8"], ["#fffaf0", "#ffecd0", "#ffd0b4"], ["#ffc0b8", "#ffa8ac", "#f898a8"], [1.4, 1.5, "#fff8c8"]), 0.94, FP, 0.3),
      air: new Air("air", airTex("air", ["#ffdcb0", "#ffc0b4", "#e0a8dc", "#a890f0", "#7c78ec", "#5c60dc"], W, ["#c4b4fc", "#b0a0f8", "#a094f4"], [-1.2, 0.6, "#fff0b8"]), 0.054, FV, 0, 0.3),
      bump: new Air("bump", airTex("bump", ["#fff0c0", "#ffd0a8", "#ff9c9c", "#e870ac", "#b458c8", "#8448c8"], ["#fff8f0", "#ffe0d4", "#ffb8bc"], pch, [1.0, 0.8, "#fffac8"]), -0.218, FP, -0.2),
      fat: new Air("fat", airTex("fat", ["#fff4b0", "#ffe07c", "#ffbc5c", "#ff9058", "#f06468", "#c84c84"], ["#fffbe8", "#ffecb8", "#ffd080"], ["#ffd070", "#ffc064", "#ffac5c"], [0, 1.0, "#ffffd8"]), -0.27, FG, -0.1),
      heavy: new Air("heavy", airTex("heavy", ["#fff0c0", "#ffd8b0", "#b8dce4", "#70c0ec", "#4898e4", "#3870d0"], ["#ffffff", "#f0f8ff", "#c0dcf4"], ["#a4d8f4", "#8cc8f0", "#7cbcec"], [1.2, 0.8, "#fff8c0"]), -0.41, FB, -0.2),
      fall: new Air("fall", airTex("fall", ["#c8f0f0", "#a4e0ec", "#ffd4a8", "#ffac94", "#e880b0", "#a868d8"], W, ["#ffc4b4", "#ffb0ac", "#f8a0ac"], [-1.4, 1.6, "#fff4b8"]), 0.055, FB, 0),
      puddle: new Puddle() };
    for (const o of Object.values(this.on)) this.root.add(o.root); void LILA; void TEAL; void patchTex;
  }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
