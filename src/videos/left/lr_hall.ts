// OWNER: lead (sets). THE HALL OF THE BIG SLABS: a cool dark stone hall; two gigantic slabs grind apart and the huge low sun shines right in: long shadows run over the floor toward us.
import * as THREE from "three";
import { Bat } from "./lr_bat";
import { landMat } from "./lr_mat";
import { canvasTex } from "./lr_pkit";
import { mixH } from "./lr_skit";
import { NOINK } from "../bridge/ink";
import { blk, courses } from "./lr_blk";
import { HALL, SLAB_Z, slabAt } from "./story";
export class Hall {
  root = new THREE.Group(); private slab: THREE.Group[] = []; private sun: THREE.Mesh; private rays: THREE.Mesh;
  constructor() {
    const L = landMat(), R = this.root, B = new Bat(); R.position.set(...HALL); const W: [string, string] = ["#2a7a8c", "#4ab0b4"], F1 = "#58a4ac", F2 = "#4a94a2";
    // the floor: big square slabs
    for (let i = -3; i <= 3; i++) for (let j = 0; j < 8; j++) blk(B, i * 1.5 - 0.735, i * 1.5 + 0.735, -0.3, 0, 2.6 - j * 1.5 - 1.485, 2.6 - j * 1.5 - 0.015, [F2, (i + j) & 1 ? F1 : F2], 0.02);
    B.box(L, -9, -0.4, -10, 9, -0.05, 3, "#2a5a74");
    // the side walls: a few huge blocks, a turquoise band; the frame round the gap
    for (const s of [-1, 1]) { const x0 = s > 0 ? 2.7 : -5.2, x1 = s > 0 ? 5.2 : -2.7; courses(B, x0, x1, 0, 8, -9, -4.4, 4, 1, W, { gap: 0.05, r: 0.08, seed: 30 + s, joint: "#1c4a68" }); courses(B, s > 0 ? 3.4 : -6, s > 0 ? 6 : -3.4, 0, 8, -4.3, 1.4, 4, 1, W, { gap: 0.05, r: 0.08, seed: 33 + s, joint: "#1c4a68" }); }
    blk(B, -6, 6, 5.3, 8.4, -8, -4.3, [W[0], W[1]], 0.1); blk(B, -2.9, 2.9, 5.1, 5.45, -8, -4.1, ["#1c9aa0", "#5ae0d0"], 0.06);
    // the sloth's block
    blk(B, -1.24, -0.48, 0, 0.72, -2.3, -1.5, ["#c06a5a", "#ffb87a"], 0.05); blk(B, -1.12, -0.6, 0.16, 0.56, -1.6, -1.47, ["#1c9aa0", "#5ae0d0"], 0.03); B.build(R, true);
    for (const s of [-1, 1]) { const g = new THREE.Group(), b = new Bat(), X = (a: number, c: number): [number, number] => (s > 0 ? [a, c] : [-c, -a]); blk(b, ...X(0.0, 2.75), 0, 5.3, SLAB_Z - 0.5, SLAB_Z, ["#24647c", "#3e9ca8"], 0.05); blk(b, ...X(0.3, 2.45), 0.7, 2.6, SLAB_Z - 0.1, SLAB_Z + 0.16, ["#2f8494", "#58c0bc"], 0.07); blk(b, ...X(0.3, 2.45), 2.95, 4.85, SLAB_Z - 0.1, SLAB_Z + 0.16, ["#2f8494", "#58c0bc"], 0.07); blk(b, ...X(0.0, 0.16), 0, 5.3, SLAB_Z - 0.1, SLAB_Z + 0.24, [mixH("#c06a5a", "#24647c", 0.3), "#ffb87a"], 0.04); b.build(g, true); R.add(g); this.slab.push(g); }
    // the low sun: one giant pale disc over a hazy orange land, unlit
    const o = new THREE.Mesh(new THREE.PlaneGeometry(34, 26), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("lrLowSun", 1024, 784, (g) => { const q = g.createLinearGradient(0, 0, 0, 784); q.addColorStop(0, "#ff7a5a"); q.addColorStop(0.5, "#ffa23a"); q.addColorStop(0.78, "#ffd25a"); q.addColorStop(1, "#ffe88a"); g.fillStyle = q; g.fillRect(0, 0, 1024, 784); const r = g.createRadialGradient(512, 470, 60, 512, 470, 420); r.addColorStop(0, "rgba(255,250,210,.95)"); r.addColorStop(0.3, "rgba(255,226,120,.6)"); r.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = r; g.fillRect(0, 0, 1024, 784); g.fillStyle = "#fffbe0"; g.beginPath(); g.arc(512, 470, 118, 0, 7); g.fill(); g.fillStyle = "#e8704a"; for (const [x, y, w] of [[0, 640, 250], [250, 690, 170], [600, 690, 190], [790, 640, 234]]) g.fillRect(x, y, w, 200); g.fillStyle = "#f08a4a"; g.fillRect(0, 716, 1024, 80); }) })); o.position.set(0, 5.6, -26); o.layers.set(NOINK); o.frustumCulled = false; R.add(o); this.sun = o;
    // the wedge of light on the floor grows with the gap (painted, additive, soft edges)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, map: canvasTex("lrWedge", 256, 256, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); q.addColorStop(0, "#000"); q.addColorStop(0.12, "#b0641e"); q.addColorStop(0.88, "#b0641e"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.75)"); g.fillStyle = v; g.fillRect(0, 0, 256, 256); }) })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.006, -2.2); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 2; R.add(m); this.rays = m;
  }
  update(_id: number, f: number) { const k = slabAt(f); this.slab.forEach((g, i) => { g.position.x = (i ? 1 : -1) * 2.45 * k; g.position.y = 0; }); this.rays.scale.set(Math.max(0.001, 5.6 * k), 9.6, 1); this.rays.visible = k > 0.005; this.sun.visible = true; }
}
