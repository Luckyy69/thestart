// OWNER: lead (sets). UNDER THE SEA: broad beams of light, big calm slabs of rock, the bright ceiling of the water; THE SHIP over it: one enormous flat bottom.
import * as THREE from "three";
import { Bat } from "./so_bat";
import { blk, Rmp } from "./so_blk";
import { canvasTex, decal } from "./so_pkit";
import { outline } from "./so_line";
import { NOINK } from "../bridge/ink";
import { SEA, boatAt } from "./story";
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export class Sea {
  root = new THREE.Group(); private boat: THREE.Group; private beams: THREE.Mesh[] = []; private top: THREE.Mesh;
  constructor() {
    const R = grp(this.root, ...SEA), B = new Bat(), C: Rmp[] = [["#0a3a7a", "#1c7aa8"], ["#0c4488", "#2a90b4"], ["#083070", "#1668a0"]];
    for (const [x0, x1, y0, y1, z0, z1, c] of [[-7, -2.3, -3, -0.35, -3.2, -1.2, 0], [-2.2, 1.4, -3, -0.72, -2.8, -0.9, 1], [1.5, 6.5, -3, -0.2, -3.4, -1.3, 2], [-9, -4.2, -3, 1.6, -8, -5, 2], [3.6, 9, -3, 2.4, -9, -6, 0], [-3.4, 0.4, -3, -0.62, 0.2, 1.3, 2], [0.5, 4.6, -3, -0.78, 0.1, 1.2, 0], [-1.8, 3.2, -3, 0.2, -9, -6, 1]] as number[][]) blk(B, x0, x1, y0, y1, z0, z1, C[c], 0.28, undefined, 5); outline(B.build(R, true), 0.004);
    // leaves of kelp: low broad square fans in coral + rose
    const K = new Bat(); for (const [x, y, z, s, c] of [[-3.1, -0.35, -1.9, 1, 0], [-2.7, -0.35, -2.1, 0.8, 1], [2.9, -0.2, -2.0, 1, 1], [3.35, -0.2, -2.2, 0.8, 0]] as number[][]) blk(K, x - 0.28 * s, x + 0.28 * s, y - 0.1, y + 0.42 * s, z - 0.1, z + 0.1, c ? ["#c83a7a", "#ff7a9a"] : ["#d8603a", "#ffa05a"], 0.12, undefined, 5); outline(K.build(R, true), 0.004);
    for (const [x, w, a, r] of [[-3.0, 2.2, 0.3, 0.22], [0.4, 3.0, 0.36, 0.2], [3.6, 2.0, 0.26, 0.24]] as number[][]) { const m = decal(w, 12, canvasTex("soBeam", 256, 512, (g) => { const im = g.createImageData(256, 512); for (let y = 0; y < 512; y++) for (let x2 = 0; x2 < 256; x2++) { const u = Math.sin((x2 / 255) * Math.PI), v = 1 - y / 511, k = 4 * (y * 256 + x2); im.data[k] = 190; im.data[k + 1] = 255; im.data[k + 2] = 240; im.data[k + 3] = 255 * u * u * v * Math.min(1, y / 40); } g.putImageData(im, 0, 0); }), 1); (m.material as THREE.MeshBasicMaterial).opacity = a; m.position.set(x, 1.6, -3.6); m.rotation.z = r; R.add(m); this.beams.push(m); }
    this.top = decal(26, 5.4, canvasTex("soTop", 1024, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "rgba(240,255,240,1)"); q.addColorStop(0.45, "rgba(170,250,235,0.85)"); q.addColorStop(1, "rgba(120,230,230,0)"); g.fillStyle = q; g.fillRect(0, 0, 1024, 256); }), 1); this.top.position.set(0, 6.9, -4.2); R.add(this.top);
    // ---- THE SHIP: a broad flat box: red bottom, a white band, a dark side
    const S = (this.boat = grp(R, 0, 3.72, 0)), Q = new Bat(); blk(Q, -1.95, 1.95, 0, 0.62, -0.9, 0.55, ["#a81e3e", "#ff5a4a"], 0.14, undefined, 5); blk(Q, -2.12, 2.12, 0.52, 0.86, -1.0, 0.66, ["#ffe0c0", "#ffffff"], 0.06, undefined, 4); blk(Q, -2.2, 2.2, 0.86, 2.6, -1.05, 0.7, ["#1c3a8a", "#2a5ac8"], 0.08, undefined, 4); for (let i = -1; i <= 1; i++) blk(Q, i * 1.3 - 0.42, i * 1.3 + 0.42, 0.18, 0.4, 0.5, 0.6, ["#c83a4a", "#ff8a6a"], 0.05); outline(Q.build(S, true), 0.004); void NOINK;
  }
  update(_id: number, f: number) { const b = boatAt(f); this.boat.visible = b.on && b.x < 7.5; this.boat.position.x = b.x; this.boat.rotation.z = b.roll; this.beams.forEach((m, i) => (m.position.x = [-3.0, 0.4, 3.6][i] + 0.25 * Math.sin((2 * Math.PI * f) / 90 + i * 2))); }
}
