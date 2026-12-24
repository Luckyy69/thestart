// OWNER: lead (sets). EVERYTHING THAT IS EATEN: all of it boxy. THE DESSERT (six glowing square tiers with small square sprinkles on its own golden trolley), the plates, the same grey-brown potato pie, four bright courses, the crumb, the tiny cheese.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat, glowMat, texMat } from "./ds_mat";
import { rbox, canvasTex } from "./ds_pkit";
import { ramp, mixH } from "./ds_skit";
import { Glows } from "./ds_glow";
import { NOINK } from "../bridge/ink";
import { LINE, HULL } from "./ds_line";
import { DS_PAL as P, hash2, PLATE } from "./story";
const G0 = "#ffdc4a", G1 = "#f2a42c";
export const TIER = { w: [1.9, 1.6, 1.31, 1.03, 0.77, 0.53], h: 0.36, y0: 0.32 };
/** a trolley that drives by itself: a flat golden tray with a plain skirt and four small wheels */
const trolley = (b: Bat, w: number, d: number, k = 1) => {
  const C = cleanMat(); b.rbox(C, w, 0.08 * k, d, 0.03 * k, TRS(0, 0.27 * k, 0), G0, 4); b.add(ramp(rbox(w - 0.1 * k, 0.12 * k, d - 0.1 * k, 0.03 * k, 3), TRS(0, 0.18 * k, 0), "#8a2ad0", "#b05cf4"), C);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const m = new THREE.CylinderGeometry(0.09 * k, 0.09 * k, 0.08 * k, 28); m.rotateX(Math.PI / 2); b.add(m, C, TRS(x * (w / 2 - 0.22 * k), 0.09 * k, z * (d / 2 - 0.09 * k)), "#2c2350"); const h = new THREE.CylinderGeometry(0.045 * k, 0.045 * k, 0.09 * k, 20); h.rotateX(Math.PI / 2); b.add(h, C, TRS(x * (w / 2 - 0.22 * k), 0.09 * k, z * (d / 2 - 0.085 * k)), G0); }
};
/** the icing: one soft slab whose front hem runs down in broad uneven steps (one piece, no seams) */
const icing = (w: number, d: number, seed: number) => {
  const n = Math.max(4, Math.round(w / 0.17)), sw = w / n, s = new THREE.Shape(), r = Math.min(0.035, sw * 0.3); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); let y = -0.09 - 0.1 * hash2(n, seed); s.lineTo(w / 2, y + r);
  for (let k = n - 1; k >= 0; k--) { const x1 = -w / 2 + (k + 1) * sw, x0 = -w / 2 + k * sw, yn = k ? -0.075 - 0.125 * ((k + seed) % 2 ? 0.25 * hash2(k, seed) : 0.6 + 0.4 * hash2(k, seed + 3)) : -0.09; if (k === n - 1) s.quadraticCurveTo(x1, y, x1 - r, y); if (k === 0) { s.lineTo(x0 + r, y); s.quadraticCurveTo(x0, y, x0, y + r); } else { const up = yn > y; s.lineTo(x0 + (up ? r : r), y); s.quadraticCurveTo(x0, y, x0, y + (up ? r : -r)); s.lineTo(x0, yn + (up ? -r : r)); s.quadraticCurveTo(x0, yn, x0 - r, yn); y = yn; } }
  s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, d / 2 - 0.03); return g;
};
export class Cake {
  g = new THREE.Group(); private body = new THREE.Group(); private tiers: THREE.Group[] = []; private gl: Glows; private col = new THREE.Color("#ffb040");
  constructor(private parent: THREE.Object3D, sprinkles = true) {
    parent.add(this.g); this.g.add(this.body); const G = glowMat(0.34), b = new Bat(); trolley(b, TIER.w[0] + 0.2, TIER.w[0] * 0.78 + 0.16); b.build(this.body, true); let y = TIER.y0;
    TIER.w.forEach((w, i) => { const t = new THREE.Group(), n2 = new Bat(), d = w * 0.78, h = TIER.h, c = P.tiers[i], ic = P.iced[i];
      /* the tiers are outside the ink pass and carry their own contour (hulls + real lines): one line everywhere, never two */ const o = 0.011; n2.add(rbox(w + 2 * o, h - 0.02 + 2 * o, d + 2 * o, 0.05 + o * 0.6, 5), HULL, TRS(0, (h - 0.02) / 2, 0)); n2.add(rbox(w + 0.05 + 2 * o, 0.075 + 2 * o, d + 0.05 + 2 * o, 0.03 + o * 0.6, 4), HULL, TRS(0, h - 0.0325, 0)); n2.add(rbox(w - 0.03, 0.018, d + 0.008, 0.002, 1), LINE, TRS(0, 0.012, 0));
      n2.add(ramp(rbox(w, h - 0.02, d, 0.05, 5), TRS(0, (h - 0.02) / 2, 0), mixH(c, "#c02a6a", 0.18), c), G); for (const [bw, bd] of [[w - 0.03, d + 0.012], [w + 0.006, d - 0.03]]) { n2.add(rbox(bw, h * 0.13, bd, 0.003, 2), G, TRS(0, h * 0.2, 0), "#fff4d8"); n2.add(rbox(bw - 0.005, h * 0.13 + 0.022, bd - 0.005, 0.002, 1), LINE, TRS(0, h * 0.2, 0)); }
      n2.add(rbox(w + 0.05, 0.075, d + 0.05, 0.03, 4), G, TRS(0, h - 0.0325, 0), ic); n2.add(icing(w + 0.036, d + 0.05, i), G, TRS(0, h, 0), ic); for (const [ox, oy] of [[-0.011, -0.009], [0.011, -0.009], [0, -0.012], [0, 0.009]]) n2.add(icing(w + 0.036, d + 0.05, i), LINE, TRS(ox, h + oy, -0.012));
      n2.build(t, false, NOINK);
      if (sprinkles) { const s = new Bat(), m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); const cols = ["#ffffff", "#ffe23a", "#ff3b7a", "#2fd8f0", "#7a3af0"]; const N = Math.round(w * 7); for (let k = 0; k < N; k++) { const x = (-0.5 + (k + 0.25 + 0.5 * hash2(k, i)) / N) * (w - 0.08), yy = h * (k % 2 ? 0.36 : 0.09) + 0.03 * (hash2(k, i + 9) - 0.5); s.add(rbox(0.042, 0.042, 0.012, 0.006, 1), m, TRS(x, yy, d / 2 + 0.006, 0, 0, 0.785 * hash2(k, i + 5)), cols[(k * 2 + i) % 5]); } s.build(t, false, NOINK); }
      t.position.y = y; y += h; this.body.add(t); this.tiers.push(t); });
    this.gl = new Glows(parent, [{ p: new THREE.Vector3(), s: 1 }, { p: new THREE.Vector3(), s: 1 }], 0.2, true);
  }
  /** the top of the n-th tier (m, unscaled) */
  static top(n: number) { return TIER.y0 + n * TIER.h; }
  update(o: { on: boolean; p: [number, number, number]; s: number; sq: number; rot: number; glow: number; n: number }, off: [number, number, number] = [0, 0, 0], halo = 1) {
    this.g.visible = o.on; if (!o.on) { this.gl.commit(false); return; } this.g.position.set(o.p[0] - off[0], o.p[1] - off[1], o.p[2] - off[2]); this.g.rotation.z = o.rot; this.g.scale.setScalar(o.s); this.body.scale.set(1 - 0.7 * o.sq, 1 + o.sq, 1); this.tiers.forEach((t, i) => (t.visible = i < o.n));
    this.gl.mat.uniforms.uOff.value.set(...off); const V = (y: number, z: number) => new THREE.Vector3(this.g.position.x, this.g.position.y + y * o.s, this.g.position.z + z * o.s); this.gl.pos(0, V(1.3, -1.0), 4.6 * o.s); this.gl.pos(1, V(1.3, 0.9), 2.6 * o.s); this.gl.col(0, this.col, 0.55 * o.glow * halo * (o.n / 6)); this.gl.col(1, this.col, 0.1 * o.glow * halo * (o.n / 6)); this.gl.commit(true); void this.parent;
  }
}
/** one square plate, its light well */
export const plate = (b: Bat, x: number, y: number, z: number, w = PLATE.w, c = "#ffffff", well = "#d8e4ff") => { const C = cleanMat(); b.rbox(C, w, PLATE.h, w * 0.92, 0.016, TRS(x, y + PLATE.h / 2, z), c, 4); b.rbox(C, w * 0.72, 0.012, w * 0.66, 0.004, TRS(x, y + PLATE.h, z), well, 2); };
/** all plates of a table as instances: slab + well */
export class Plates {
  private a: THREE.InstancedMesh; private b: THREE.InstancedMesh; private o: THREE.InstancedMesh; private n = 0; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private c = new THREE.Color();
  constructor(parent: THREE.Object3D, private N: number, w = PLATE.w, h = PLATE.h) {
    const white = (g: THREE.BufferGeometry) => { g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(g.getAttribute("position").count * 3).fill(1), 3)); return g; }, g0 = rbox(w, h, w * 0.92, h * 0.42, 3); g0.translate(0, h / 2, 0); const g1 = rbox(w * 0.74, h * 0.4, w * 0.68, 0.004, 1); g1.translate(0, h, 0);
    this.a = new THREE.InstancedMesh(white(g0), cleanMat(), N); this.b = new THREE.InstancedMesh(white(g1), cleanMat(), N); { const t = 0.0065, gh = rbox(w + 2 * t, h + 2 * t, w * 0.92 + 2 * t, h * 0.42 + t * 0.6, 3); gh.translate(0, h / 2, 0); this.o = new THREE.InstancedMesh(gh, HULL, N); this.o.frustumCulled = false; this.o.layers.set(NOINK); parent.add(this.o); } for (const m of [this.a, this.b]) { m.setColorAt(0, new THREE.Color("#fff")); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.layers.set(NOINK); parent.add(m); }
  }
  begin() { this.n = 0; }
  put(x: number, y: number, z: number, col: string, well: string, rz = 0, ry = 0, s = 1) { if (this.n >= this.N) return; this.E.set(0, ry, rz); this.Q.setFromEuler(this.E); this.M.compose(new THREE.Vector3(x, y, z), this.Q, new THREE.Vector3(s, s, s)); this.a.setMatrixAt(this.n, this.M); this.b.setMatrixAt(this.n, this.M); this.o.setMatrixAt(this.n, this.M); this.a.setColorAt(this.n, this.c.set(col)); this.b.setColorAt(this.n, this.c.set(well)); this.n++; }
  end() { this.o.count = this.n; this.o.visible = this.n > 0; this.o.instanceMatrix.needsUpdate = true; for (const m of [this.a, this.b]) { m.count = this.n; m.visible = this.n > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } }
}
export const PCOL: [string, string][] = [["#ffffff", "#cfe0ff"], ["#ffd23c", "#fff2b8"], ["#38c8e8", "#c4f4ff"]];
export type DishK = "potato" | "jelly" | "layer" | "wedge" | "berry" | "crumb" | "cheese";
const potatoTop = () => canvasTex("dsPotato", 256, 256, (g) => { g.fillStyle = "#b09a86"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#a08a78"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64); }, true);
/** a boxy dish standing on y = 0 (about .3 m wide at k = 1) */
export const dish = (k: DishK, glow = 0.12): THREE.Group => {
  const o = new THREE.Group(), b = new Bat(), G = glowMat(glow), C = cleanMat();
  if (k === "potato") { b.add(ramp(rbox(0.29, 0.13, 0.25, 0.022, 4), TRS(0, 0.065, 0), "#7c6a62", "#a08c7c"), C); b.rbox(C, 0.31, 0.035, 0.27, 0.014, TRS(0, 0.135, 0), "#b8a490", 3); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.21), texMat(potatoTop())); m.rotation.x = -Math.PI / 2; m.position.y = 0.1535; m.receiveShadow = true; o.add(m); }
  if (k === "jelly") { b.add(ramp(rbox(0.25, 0.22, 0.22, 0.045, 6), TRS(0, 0.11, 0), "#12a05a", "#5cf08a"), G); b.rbox(G, 0.27, 0.04, 0.24, 0.018, TRS(0, 0.02, 0), "#ffe27a", 3); }
  if (k === "layer") { const c = ["#ff4f9a", "#fff0c0", "#ff4f9a", "#fff0c0"]; c.forEach((q, i) => b.rbox(G, 0.27, 0.05, 0.23, 0.012, TRS(0, 0.026 + i * 0.05, 0), q, 3)); b.rbox(G, 0.29, 0.045, 0.25, 0.018, TRS(0, 0.22, 0), "#ffb0d4", 4); }
  if (k === "wedge") { const s = new THREE.Shape(); s.moveTo(-0.16, 0); s.lineTo(0.16, 0); s.lineTo(0.16, 0.216); s.lineTo(-0.16, 0.112); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false }); g.translate(0, 0, -0.11);   /* sharp corners: a full line, not dashes */  b.add(ramp(g, TRS(0, 0, 0), "#9a2ae0", "#d86aff"), G); for (const [x, y, s2] of [[0.07, 0.11, 0.05], [-0.05, 0.06, 0.04]]) b.rbox(G, s2 * 0.8, s2 * 0.8, 0.012, 0.004, TRS(x, y, 0.112, 0, 0, 0.785), "#fff0a0", 1); b.rbox(G, 0.31, 0.03, 0.235, 0.012, TRS(0, 0.03, 0), "#ffe9c0", 3); }
  if (k === "berry") { b.add(ramp(rbox(0.29, 0.13, 0.25, 0.022, 4), TRS(0, 0.065, 0), "#3a34d0", "#5a7aff"), G); b.rbox(G, 0.31, 0.03, 0.27, 0.012, TRS(0, 0.135, 0), "#ffd890", 3); for (const x of [-1, 1]) for (const z of [-1, 1]) b.rbox(G, 0.105, 0.03, 0.09, 0.01, TRS(x * 0.068, 0.148, z * 0.058), "#7a3af0", 2); }
  if (k === "crumb") { b.add(ramp(rbox(0.115, 0.115, 0.11, 0.014, 3), TRS(0, 0.0575, 0), "#e0862a", "#ffc65a"), G); b.rbox(G, 0.123, 0.026, 0.118, 0.01, TRS(0, 0.105, 0), "#ffe28a", 3); }
  if (k === "cheese") { b.add(ramp(rbox(0.15, 0.13, 0.13, 0.014, 3), TRS(0, 0.065, 0), "#ffc42a", "#fff06a"), G); for (const [x, y, s] of [[-0.035, 0.09, 0.036], [0.038, 0.05, 0.03], [-0.03, 0.035, 0.022]]) b.rbox(C, s, s, 0.006, 0.005, TRS(x, y, 0.0655), "#e08a10", 1); }
  b.build(o, true); return o;
};
/** the tiny trolley of the cheese */
export const tinyTrolley = () => { const o = new THREE.Group(), b = new Bat(); trolley(b, 0.62, 0.5, 1); b.build(o, true); o.scale.setScalar(0.36); return o; };
export { G0, G1 };
