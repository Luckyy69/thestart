// OWNER: lead (sets). INSIDE, a house with two floors: below, THE STOMACH, a tidy warehouse whose square crates reach the ceiling; above, THE BRAIN, a cinema for one: a giant screen, empty square seats, the same square potato pie again and again.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat } from "./ds_mat";
import { rbox, canvasTex } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ds_glow";
import { crateParts } from "./ds_crate";
import { Gauge } from "./ds_gauge";
import { INNER, HOUSE, CRATES, CRATE, dropY, ring, slideAt, BEAT, win } from "./story";
const pieTex = () => canvasTex("dsPieCard", 900, 700, (g) => {
  g.clearRect(0, 0, 900, 700); const ink = "#2a1c30", R = (x: number, y: number, w: number, h: number, r: number, c: string, lw = 16) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = c; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.lineJoin = "round"; g.stroke(); } };
  R(60, 540, 780, 84, 26, "#e8e0f4"); R(150, 575, 600, 20, 10, "#c8bce0", 0); R(150, 270, 600, 276, 30, "#8a786c"); R(166, 430, 568, 104, 18, "#75645c", 0); R(118, 190, 664, 110, 34, "#b8a48e"); for (let i = 0; i < 4; i++) R(170 + i * 146, 214, 120, 58, 10, "#a08a78", 0); R(180, 330, 90, 26, 13, "#a8958a", 0);
});
export class Inner {
  root = new THREE.Group(); private crates: { g: THREE.Group; L: number; y: number }[] = []; private pies: THREE.Mesh[] = []; private gauge: Gauge; private gl: Glows;
  constructor() {
    const R = this.root, C = cleanMat(), b = new Bat(); R.position.set(...INNER); const H = HOUSE;
    // the house: broad plum walls, a cream floor slab, the calm base
    b.add(ramp(rbox(2.5, 1.2, 0.1, 0.01), TRS(0, 0.5, -0.95), "#ff8a5a", "#ffb070"), C); for (const s of [-1, 1]) { b.add(ramp(rbox(0.1, 1.2, 1.4, 0.01), TRS(s * 1.02, 0.5, -0.3), "#e8663e", "#ff9a5e"), C); b.add(ramp(rbox(2, 9, 1.2, 0.03, 3), TRS(s * 2.1, 1, -0.14), "#4a1f8a", "#7038c0"), C); }
    b.box(C, -1.1, -0.06, -1, 1.1, 0, 0.42, "#ffcf8a"); b.add(ramp(rbox(7, 1.8, 0.7, 0.03, 3), TRS(0, -0.93, 0.14), "#3a1478", "#6a30b8"), C); for (let i = -4; i <= 4; i++) { b.rbox(C, 0.36, 0.3, 0.06, 0.04, TRS(i * 0.46, -0.56, 0.49), "#ffc23a", 4); b.rbox(C, 0.26, 0.2, 0.06, 0.03, TRS(i * 0.46, -0.56, 0.505), "#7a3ad0", 4); } b.rbox(C, 7, 0.07, 0.76, 0.025, TRS(0, -0.03, 0.14), "#ffc23a", 3);
    b.rbox(C, 2.14, 0.1, 1.5, 0.02, TRS(0, H.ceil + 0.05, -0.3), "#ffe9c8", 3);
    // the rail of the cinema: red plush, a gold hand-rail board
    b.add(ramp(rbox(2.14, H.rail1 - H.rail0, 0.16, 0.03, 4), TRS(0, (H.rail0 + H.rail1) / 2, 0.36), "#b01848", "#e8305e"), C); b.rbox(C, 2.2, 0.075, 0.26, 0.03, TRS(0, H.rail1, 0.36), "#ffc23a", 4); for (const s of [-1, 1]) b.rbox(C, 0.36, 0.3, 0.04, 0.03, TRS(s * 0.82, (H.rail0 + H.rail1) / 2, 0.44), "#8e1038", 4);
    // the empty seats behind him: broad square backs
    for (const s of [-1, 1]) for (const [z, y, x] of [[-0.75, 1.78, 0.86], [-1.45, 1.92, 1.22]] as const) { b.add(ramp(rbox(0.66, 0.86, 0.2, 0.09, 5), TRS(s * x, y - 0.33, z), "#8e1442", "#d82a5a"), C); }
    // the screen's stage: dark violet hall, a gold frame
    b.box(C, -4.2, 0, H.zs - 0.3, 4.2, 6, H.zs - 0.2, "#2a1460"); const sw = 3.0, sy0 = 2.15, sy1 = 4.75; for (const s of [-1, 1]) b.rbox(C, 0.12, sy1 - sy0 + 0.2, 0.16, 0.04, TRS(s * (sw / 2 + 0.06), (sy0 + sy1) / 2, H.zs), "#ffc23a", 4); b.rbox(C, sw + 0.24, 0.12, 0.16, 0.04, TRS(0, sy1 + 0.06, H.zs), "#ffc23a", 4); b.rbox(C, sw + 0.24, 0.12, 0.16, 0.04, TRS(0, sy0 - 0.06, H.zs), "#d8862a", 4); b.build(R, true);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(sw, sy1 - sy0), new THREE.MeshBasicMaterial({ color: "#d8cdee", fog: false })); sm.position.set(0, (sy0 + sy1) / 2, H.zs + 0.01); sm.layers.set(NOINK); R.add(sm);
    const clip = [new THREE.Plane(new THREE.Vector3(1, 0, 0), sw / 2 - INNER[0]), new THREE.Plane(new THREE.Vector3(-1, 0, 0), sw / 2 + INNER[0])]; void clip;
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.52), new THREE.MeshBasicMaterial({ map: pieTex(), transparent: true, fog: false, depthWrite: false })); m.layers.set(NOINK); m.scale.setScalar(0.8); m.position.set(0, 3.4, H.zs + 0.02 + i * 0.002); m.renderOrder = 1; R.add(m); this.pies.push(m); }
    // side drapes hide what slides out of the picture
    const d = new Bat(); for (const s of [-1, 1]) d.add(ramp(rbox(2.4, 5, 0.3, 0.06, 4), TRS(s * (sw / 2 + 1.28), 3.3, H.zs + 0.2), "#6a1048", "#a81c5e"), C); d.build(R, true);
    CRATES.forEach(([c, r, L], i) => { const g = new THREE.Group(), q = new Bat(); crateParts(q, CRATE.s, TRS(0, CRATE.s / 2, 0), ["#ff9a3a", "#38b8d8", "#ff6f8a", "#8ac84a", "#b07af0"][(c * 2 + r) % 5]); q.build(g, true); g.position.set((c - 2) * (CRATE.p + 0.075), r * CRATE.p, -0.12); R.add(g); this.crates.push({ g, L, y: r * CRATE.p }); void i; });
    this.gauge = new Gauge(R, [0, (H.rail0 + H.rail1) / 2 - 0.075, 0.5], 0.8); this.gl = new Glows(R, [{ p: new THREE.Vector3(0, 3.4, H.zs + 0.3), s: 5 }], 0.2, true); this.gl.mat.uniforms.uOff.value.set(...INNER);
  }
  update(_id: number, f: number) {
    for (const c of this.crates) { const y = c.L ? dropY(f, c.L, 1.3, 7, 0.02) : 0; c.g.visible = !(c.L && f < c.L - 7); c.g.position.y = c.y + y; const s = c.L ? ring(f, c.L, -0.12, 3, 0.9) : 0; c.g.scale.set(1 - 0.6 * s, 1 + s, 1); }
    const s = slideAt(f), P = 2.75; this.pies.forEach((m, i) => { const x = ((((i - s) % 3) + 3 + 1.5) % 3) - 1.5; m.position.x = x * P; m.visible = Math.abs(x) < 1.05; }); this.gauge.update(f); this.gl.col(0, new THREE.Color("#a890ff"), 0.16 + 0.1 * win(f, BEAT.bored - 1, BEAT.bored + 14, 1, 10)); this.gl.commit(true);
  }
}
