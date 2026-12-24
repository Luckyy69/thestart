// OWNER: lead (sets). THE OFFICE IN HIS BRAIN: an endless archive of big blue drawers, MINI-BEAN behind a wide orange desk, the sign LEFT over the left end and the sign RIGHT over the right end; the same question block lands again and again.
import * as THREE from "three";
import { Bat } from "./lr_bat";
import { cleanMat } from "./lr_mat";
import { NOINK } from "../bridge/ink";
import { canvasTex } from "./lr_pkit";
import { word } from "./lr_geo";
import { blk } from "./lr_blk";
import { signTex } from "./lr_cubes";
import { camB, fromNdc, ASPECT } from "./lr_cam";
import { SHOTS, OFFICE, DESK, DRAW, QB, drawerAt, pileAt, blockAt, signAt, hash2 } from "./story";
const DRC: [string, string][] = [["#2f62c8", "#4a86e8"], ["#2a58ba", "#4480e0"], ["#336ad0", "#5292ee"]];
/** the piles' places: x, storey, z */
export const PILE: [number, number, number, number][] = [[-0.43, 0, 0.58, 0.12], [0.43, 0, 0.58, -0.1], [-0.42, 1, 0.58, -0.12], [0.42, 1, 0.58, 0.14], [-0.435, 2, 0.58, 0.1], [0.435, 2, 0.58, -0.12], [-0.42, 3, 0.58, -0.08], [0.425, 3, 0.58, 0.1]];
export class Office {
  root = new THREE.Group(); private dr: { g: THREE.Group; i: number; j: number }[] = []; private q: THREE.Group[] = []; private hit: THREE.Group; private signs: THREE.Group[] = []; private lampL: THREE.MeshBasicMaterial; private lampR: THREE.MeshBasicMaterial;
  constructor() {
    const C = cleanMat(), R = this.root, B = new Bat(); R.position.set(...OFFICE); B.box(C, -6, -0.1, -4, 6, 0, 3, "#24468e"); const W = DRAW.nx * DRAW.w; B.box(C, -W / 2 - 0.1, 0, DRAW.z - 1, W / 2 + 0.1, 6, DRAW.z - 0.04, "#1a3a86");
    for (const s of [-1, 1]) blk(B, s > 0 ? W / 2 : -W / 2 - 1.2, s > 0 ? W / 2 + 1.2 : -W / 2, 0, 6, DRAW.z - 0.5, DRAW.z + 0.3, ["#2450a8", "#3a74d0"], 0.05, C);
    blk(B, -1.3, 1.3, 0, DESK.top - 0.1, DESK.z0 + 0.06, DESK.z1 - 0.06, ["#a83a2a", "#e0662e"], 0.03, C); blk(B, -1.9, 1.9, DESK.top - 0.12, DESK.top, DESK.z0, DESK.z1, ["#d8622a", "#ff9a3a"], 0.035, C); for (const x of [-0.84, 0, 0.84]) blk(B, x - 0.37, x + 0.37, 0.08, 0.54, DESK.z1 - 0.12, DESK.z1 - 0.03, ["#c84a2a", "#ff8a3a"], 0.03, C); B.build(R, true);
    for (let i = 0; i < DRAW.nx; i++) for (let j = 0; j < DRAW.ny; j++) { const g = new THREE.Group(), b = new Bat(), w = DRAW.w - 0.04, h = DRAW.h - 0.04, c = DRC[Math.floor(hash2(i + 2, j * 3 + 1) * 3)]; blk(b, -w / 2, w / 2, -h / 2, h / 2, -0.62, 0.05, c, 0.04, C); b.box(C, -w / 2 + 0.05, h / 2 - 0.02, -0.56, w / 2 - 0.05, h / 2 + 0.05, -0.06, "#d8e4f8"); blk(b, -0.13, 0.13, -0.07, 0.06, 0.04, 0.08, ["#1c3f96", "#2850b0"], 0.02, C); b.build(g, true); g.position.set((i - (DRAW.nx - 1) / 2) * DRAW.w, DRAW.y0 + (j + 0.5) * DRAW.h - 0.5, DRAW.z); R.add(g); this.dr.push({ g, i, j }); }
    // the two signs: LEFT on the left, RIGHT on the right (always)
    const mk = (s: number, t: string, bg: string) => { const b = new Bat(), g = new THREE.Group(); blk(b, -0.52, 0.52, -0.3, 0.3, -0.1, 0.06, s < 0 ? ["#e8901a", "#ffd23a"] : ["#1a8a7a", "#4ae0b8"], 0.05, C); b.build(g, true); const m = new THREE.MeshBasicMaterial({ map: signTex(t, 960, 540, t, bg, "#ffffff", "#ffffff"), fog: false }), p = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.54), m); p.position.z = 0.066; p.layers.set(NOINK); g.add(p); R.add(g); this.signs.push(g); return m; };
    this.lampL = mk(-1, "LEFT", "#ff9a1e"); this.lampR = mk(1, "RIGHT", "#14b090");
    const face = new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("lrQ", 256, 256, (g) => { g.fillStyle = "#fff6dc"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#ff4f7a"; g.lineWidth = 20; g.strokeRect(20, 20, 216, 216); word(g, "?", 128, 128, 170, 176, "#ff2f62", "#241736", 0.12); }) }), qb = () => { const g = new THREE.Group(), b = new Bat(), h = QB / 2; blk(b, -h, h, 0, QB, -h, h, ["#e8b88a", "#fff6dc"], 0.022, C); b.build(g, true); const p = new THREE.Mesh(new THREE.PlaneGeometry(QB * 0.86, QB * 0.86), face); p.position.set(0, h, h + 0.003); p.layers.set(NOINK); g.add(p); R.add(g); return g; };
    this.q = PILE.map((p) => { const g = qb(); g.position.set(p[0], DESK.top + p[1] * QB, p[2]); g.rotation.y = p[3]; return g; }); this.hit = qb();
  }
  update(id: number, f: number) {
    // the signs hang where this shot sees them whole: left and right of the middle, over his head
    const cb = camB(id, SHOTS[id - 1].b - 1), d = cb.C[2] + 1.6, hw = d * cb.th * ASPECT; this.signs.forEach((g, i) => { const q = fromNdc(cb, i ? 0.48 : -0.48, 0.575, d); g.position.set(q[0] - OFFICE[0], q[1], -1.6); g.scale.setScalar(0.86 * hw); });
    for (const { g, i, j } of this.dr) g.position.z = DRAW.z + 0.42 * drawerAt(i, j, f); const n = pileAt(f), s = signAt(f), b = blockAt(f); this.q.forEach((g, i) => { g.visible = i < n; });
    this.hit.visible = b.on; this.hit.position.set(f < 518 ? 0 : 0, DESK.top + b.dy, 0.5); const k = 1 + b.sq; this.hit.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); this.lampL.color.setScalar(0.72 + 0.4 * s[0]); this.lampR.color.setScalar(0.72 + 0.4 * s[1]);
  }
}
