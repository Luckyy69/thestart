// OWNER: agent b (interior / props). The DRESSING of "Name Gone" (props.ts holds the Props class). Generic, no words, no brands:
//   PARTY   cooler (a blue box, white lid + handles), two folding lawn chairs (striped slings), BALLOON bunches tied to two string-light poles
//           (round, short strings, bobbing on cyc: loop-safe), a low flower bed along the hedge (round blooms), terracotta pots with round
//           shrubs on the patio.
//   ROOM    a costume rail with 3 tiny costumes, a round red stool, a stack of blank cue cards + a water glass + a powder compact on the
//           dressing shelf, a round-leaf pot plant, a brass coat rail with a bowler hat + a round handbag, a gold star on the back wall, a
//           flat cable coil, a little desk fan on the filing cabinet (blades turning).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { NM_PAL, V3 } from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3, boxG, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, lathe, put, fxCard } from "./body_nmkit";
import { stripeTex, starTex, blankTex } from "./body_nmart";

const P = NM_PAL, TAU = Math.PI * 2;
const yawed = (g: THREE.Object3D, x: number, z: number, yaw: number) => { g.position.set(x, 0, z); g.rotation.y = yaw; return g; };

// ============================================================ PARTY (local to YARD)
export const cooler = (x: number, z: number, yaw: number) => {
  const g = new THREE.Group(), B = new Batch(0.18);
  B.add(rbox(0.56, 0.34, 0.38, 0.04).translate(0, 0.19, 0), "#3a7ad8", "gloss");
  B.add(rbox(0.6, 0.07, 0.42, 0.03).translate(0, 0.39, 0), "#f4f0e8", "gloss");
  for (const s of [-1, 1]) B.add(rbox(0.04, 0.05, 0.16, 0.015).translate(s * 0.29, 0.3, 0), "#f4f0e8", "gloss");
  B.add(rod3([-0.18, 0.43, 0], [0.18, 0.43, 0], 0.014), "#f4f0e8", "gloss");
  B.build(g); return yawed(g, x, z, yaw);
};
export const lawnChair = (x: number, z: number, yaw: number) => {
  const g = new THREE.Group(), B = new Batch(0.15), al = "#c8ccd4", w = 0.27;
  for (const s of [-1, 1]) {
    B.add(rod3([s * w, 0.0, 0.25], [s * w, 0.42, -0.02], 0.014), al, "chrome"); B.add(rod3([s * w, 0.0, -0.22], [s * w, 0.9, -0.3], 0.014), al, "chrome");
    B.add(rod3([s * w, 0.42, 0.27], [s * w, 0.42, -0.24], 0.014), al, "chrome"); B.add(rbox(0.05, 0.03, 0.3, 0.01).translate(s * w, 0.6, 0.06), "#e8e0d0", "paint");
    B.add(rod3([s * w, 0.42, 0.24], [s * w, 0.6, 0.18], 0.012), al, "chrome");
  }
  B.build(g);
  const sling = texMat(stripeTex("chair", "#2ab0a8", "#fff4e4", 6), 0.18, { side: THREE.DoubleSide });
  const seat = mk(new THREE.PlaneGeometry(2 * w, 0.48), sling); seat.rotation.x = -Math.PI / 2 + 0.12; seat.position.set(0, 0.42, 0.02); g.add(seat);
  const back = mk(new THREE.PlaneGeometry(2 * w, 0.5), sling); back.rotation.x = -0.15; back.position.set(0, 0.68, -0.26); g.add(back);
  return yawed(g, x, z, yaw);
};
export const flowerBed = (x0: number, x1: number, z: number) => {
  const g = new THREE.Group(), B = new Batch(0.2), cols = ["#ff5a6a", "#ffd23a", "#ffffff", "#ff8ac8", "#b88aff", "#ff8a3a"];
  B.add(rbox(x1 - x0, 0.12, 0.5, 0.03).translate((x0 + x1) / 2, 0.05, z), "#6a4a3a", "matte");
  const n = Math.floor((x1 - x0) / 0.16);
  for (let i = 0; i < n; i++) {
    const h = Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1, x = x0 + 0.08 + i * 0.16 + (h - 0.5) * 0.06, zz = z + (((h * 7) % 1) - 0.5) * 0.3, y = 0.16 + h * 0.16;
    B.add(sph(0.09, x, 0.13, zz, 1.1, 0.7, 1.1, 10), h > 0.5 ? "#3e8a3a" : "#4aa04a", "matte");
    B.add(sph(0.045, x, y + 0.05, zz, 1, 0.8, 1, 10), cols[i % cols.length], "paint"); B.add(sph(0.016, x, y + 0.085, zz + 0.01, 1, 0.6, 1, 8), "#ffd23a", "paint");
  }
  B.build(g); return g;
};
export const potShrub = (x: number, z: number, s = 1) => {
  const g = new THREE.Group(), B = new Batch(0.18);
  B.add(lathe([[0.001, 0], [0.13, 0], [0.17, 0.3], [0.19, 0.3], [0.19, 0.35], [0.001, 0.35]], 24), "#c86a4a", "matte", THREE.DoubleSide);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; B.add(sph(0.14, Math.cos(a) * 0.1, 0.5 + (i % 2) * 0.06, Math.sin(a) * 0.1, 1, 0.9, 1, 12), i % 2 ? "#3e8a3a" : "#4aa04a", "matte"); }
  B.add(sph(0.16, 0, 0.62, 0, 1, 0.9, 1, 12), "#4aa04a", "matte");
  B.build(g); g.position.set(x, 0, z); g.scale.setScalar(s); return g;
};
/** a bunch of 3 balloons tied at (x, tieY, z): round, short strings (NOINK lines), bobbing loop-safe (update with cyc phases) */
export class Balloons {
  root = new THREE.Group(); private balls: { m: THREE.Group; base: V3; ph: number; line: THREE.Line }[] = [];
  constructor(x: number, tieY: number, z: number, cols: string[], seed: number) {
    this.root.position.set(x, tieY, z);
    const B = new Batch(0.12); B.add(cylY(0.03, 0.05, 0, 0, 0, 10), "#f4f0e8", "paint"); B.build(this.root);
    cols.forEach((c, i) => {
      const a = seed + (i / cols.length) * TAU, base: V3 = [Math.cos(a) * 0.13, 0.46 + i * 0.09, Math.sin(a) * 0.1];
      const m = new THREE.Group(), BB = new Batch(0.25);
      BB.add(sph(0.13, 0, 0.15, 0, 1, 1.15, 1, 20), c, "gloss"); BB.add(lathe([[0.001, 0], [0.018, 0.0], [0.006, 0.03], [0.001, 0.03]], 10), c, "gloss", THREE.DoubleSide);
      BB.build(m); this.root.add(m);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(...base)]), new THREE.LineBasicMaterial({ color: "#f4f0e8" }));
      line.layers.set(NOINK); line.frustumCulled = false; this.root.add(line);
      this.balls.push({ m, base, ph: i * 0.31 + seed, line });
    });
  }
  /** c1, c2: loop-safe phases (story cycSin) */
  update(c1: (ph: number) => number, c2: (ph: number) => number) {
    for (const b of this.balls) {
      const dx = 0.035 * c1(b.ph), dz = 0.02 * c2(b.ph + 0.2), dy = 0.012 * c2(b.ph);
      b.m.position.set(b.base[0] + dx, b.base[1] + dy, b.base[2] + dz); b.m.rotation.z = -dx * 1.5;
      const p = b.line.geometry.getAttribute("position") as THREE.BufferAttribute; p.setXYZ(1, b.base[0] + dx, b.base[1] + dy, b.base[2] + dz); p.needsUpdate = true;
    }
  }
}

// ============================================================ ROOM (local to HEAD)
export const costumeRail = (x: number, z0: number, z1: number) => {
  const g = new THREE.Group(), B = new Batch(0.2), ch = "#c8ccd4", top = 1.45;
  for (const z of [z0, z1]) { B.add(cylY(0.016, top, x, top / 2, z, 10), ch, "chrome"); B.add(rod3([x - 0.2, 0.02, z], [x + 0.2, 0.02, z], 0.016), ch, "chrome"); for (const s of [-1, 1]) B.add(sph(0.025, x + s * 0.2, 0.025, z), "#2a2230", "rubber"); }
  B.add(rod3([x, top, z0], [x, top, z1], 0.016), ch, "chrome");
  const cols: [string, string][] = [["#e0403a", "#ffd23a"], ["#2a2a40", "#ffffff"], ["#7a4ad8", "#5ae0ff"]];
  cols.forEach(([a, b], i) => {
    const z = z0 + ((i + 1) / 4) * (z1 - z0);
    B.add(put(new THREE.TorusGeometry(0.03, 0.005, 6, 14, Math.PI * 1.3), x, top + 0.005, z, 0, Math.PI / 2, -0.3), ch, "chrome");
    B.add(rod3([x, top - 0.04, z - 0.16], [x, top - 0.04, z + 0.16], 0.008), "#c8945a", "paint");
    B.add(rbox(0.07, 0.48, 0.32, 0.03).translate(x, top - 0.3, z), a, "paint");
    if (i === 1) { B.add(boxG(0.075, 0.2, 0.08, x, top - 0.16, z), b, "paint"); B.add(sph(0.025, x - 0.03, top - 0.12, z, 0.6, 0.8, 1.6, 8), "#e0403a", "gloss"); }
    else for (let k = 0; k < 5; k++) B.add(sph(0.022, x - 0.036, top - 0.14 - k * 0.07, z + ((k % 2) - 0.5) * 0.12, 0.4, 1, 1, 8), b, "gloss");
  });
  B.build(g); return g;
};
export const stool = (x: number, z: number) => {
  const g = new THREE.Group(), B = new Batch(0.2);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; B.add(rod3([Math.cos(a) * 0.1, 0.5, Math.sin(a) * 0.1], [Math.cos(a) * 0.17, 0.0, Math.sin(a) * 0.17], 0.013), "#c8ccd4", "chrome"); }
  B.add(put(new THREE.TorusGeometry(0.14, 0.01, 6, 28), 0, 0.2, 0, Math.PI / 2), "#c8ccd4", "chrome");
  B.add(cylY(0.17, 0.06, 0, 0.53, 0, 28), "#e05a6a", "gloss"); B.add(put(new THREE.TorusGeometry(0.17, 0.018, 8, 32), 0, 0.53, 0, Math.PI / 2), "#c04050", "gloss");
  B.build(g); g.position.set(x, 0, z); return g;
};
export const plant = (x: number, z: number) => {
  const g = new THREE.Group(), B = new Batch(0.2);
  B.add(lathe([[0.001, 0], [0.15, 0], [0.19, 0.36], [0.21, 0.36], [0.21, 0.42], [0.001, 0.42]], 24), "#e0803a", "matte", THREE.DoubleSide);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.12 + (i % 3) * 0.05, y = 0.55 + (i % 4) * 0.12, L = new THREE.CircleGeometry(0.11, 18);
    L.scale(1, 1.25, 1); L.rotateX(-0.9); L.rotateY(-a + Math.PI / 2); L.translate(Math.cos(a) * r, y, Math.sin(a) * r);
    B.add(L, i % 2 ? "#3e8a3a" : "#5ab04a", "paint", THREE.DoubleSide);
  }
  B.add(sph(0.08, 0, 0.45, 0, 1, 0.5, 1, 10), "#5a3a2a", "matte");
  B.build(g); g.position.set(x, 0, z); return g;
};
/** the brass coat rail on the back wall (z = wallZ) with a bowler hat + a round handbag */
export const coatRail = (x: number, y: number, wallZ: number) => {
  const g = new THREE.Group(), B = new Batch(0.2), z = wallZ + 0.03;
  B.add(rbox(0.6, 0.08, 0.025, 0.01).translate(x, y, z), "#8a5a32", "paint");
  for (const dx of [-0.2, 0, 0.2]) { B.add(rod3([x + dx, y, z], [x + dx, y + 0.03, z + 0.09], 0.01), P.brass, "brass"); B.add(sph(0.016, x + dx, y + 0.035, z + 0.095), P.brass, "brass"); }
  // the bowler hat on the left hook
  B.add(sph(0.085, x - 0.2, y + 0.06, z + 0.12, 1, 0.8, 1, 18), "#2a2230", "gloss"); B.add(cylY(0.13, 0.012, x - 0.2, y + 0.0, z + 0.12, 28), "#2a2230", "gloss");
  B.add(cylY(0.088, 0.02, x - 0.2, y + 0.018, z + 0.12, 24), "#e0403a", "paint");
  // the round handbag on the right hook (a round purse + a short loop handle)
  B.add(cylZ(0.09, 0.05, x + 0.2, y - 0.1, z + 0.07, 24), "#3ab0a0", "gloss"); B.add(put(new THREE.TorusGeometry(0.06, 0.008, 6, 20, Math.PI), x + 0.2, y - 0.03, z + 0.07), "#c8945a", "paint");
  B.build(g); return g;
};
export const wallStar = (x: number, y: number, wallZ: number, s: number) => { const m = mk(new THREE.PlaneGeometry(s, s), texMat(starTex(), 0.3, { transparent: true, alphaTest: 0.5 }), false); m.position.set(x, y, wallZ + 0.02); return m; };
export const cableCoil = (x: number, z: number) => {
  const g = new THREE.Group(), B = new Batch(0.12);
  for (let i = 0; i < 4; i++) B.add(put(new THREE.TorusGeometry(0.17 + i * 0.012, 0.012, 6, 32), (i % 2) * 0.01, 0.012 + i * 0.022, 0, Math.PI / 2 + (i - 1.5) * 0.06), "#2a2230", "rubber");
  B.add(rbox(0.06, 0.035, 0.04, 0.008).translate(0.26, 0.018, 0.06), "#2a2230", "rubber");
  B.build(g); g.position.set(x, 0, z); return g;
};
/** the shelf things: a stack of blank cue cards, a water glass, a round powder compact (y = the shelf top) */
export const shelfThings = (y: number, z: number, xs: [number, number, number]) => {
  const g = new THREE.Group(), B = new Batch(0.25);
  for (let i = 0; i < 6; i++) B.add(rbox(0.2, 0.008, 0.13, 0.004).translate(xs[0] + (i % 2) * 0.008, y + 0.004 + i * 0.009, z + ((i % 3) - 1) * 0.006), P.card, "paint");
  B.add(cylY(0.05, 0.016, xs[2], y + 0.008, z, 24), "#ff9ac8", "gloss"); B.add(cylY(0.046, 0.008, xs[2], y + 0.02, z, 24), P.brass, "brass");
  B.build(g);
  const top = mk(new THREE.PlaneGeometry(0.19, 0.12), texMat(blankTex(), 0.2), false); top.rotation.x = -Math.PI / 2; top.position.set(xs[0] + 0.008, y + 0.06, z); g.add(top);
  const gl = glassMesh(lathe([[0.001, 0], [0.04, 0], [0.046, 0.13], [0.044, 0.13], [0.038, 0.004], [0.001, 0.004]], 24), "#e8f6ff", 0.28, 0.7); gl.position.set(xs[1], y, z); g.add(gl);
  const water = mk(cylY(0.039, 0.08, xs[1], y + 0.045, z, 24), new THREE.MeshPhongMaterial({ color: "#9ad8ff", transparent: true, opacity: 0.45, depthWrite: false }), false); water.layers.set(NOINK); g.add(water);
  return g;
};
/** the little desk fan (blades turn): group origin = its foot centre */
export class DeskFan {
  root = new THREE.Group(); private blades = new THREE.Group();
  constructor(x: number, y: number, z: number, yaw: number) {
    const g = this.root; g.position.set(x, y, z); g.rotation.y = yaw;
    const B = new Batch(0.2);
    B.add(cylY(0.08, 0.025, 0, 0.0125, 0, 24), "#5ab8a8", "gloss"); B.add(cylY(0.014, 0.16, 0, 0.1, 0, 10), "#c8ccd4", "chrome");
    B.add(sph(0.045, 0, 0.2, -0.04, 1, 1, 1.3, 14), "#5ab8a8", "gloss");
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; B.add(rod3([0, 0.2, 0.03], [Math.cos(a) * 0.12, 0.2 + Math.sin(a) * 0.12, 0.0], 0.0035, 4), "#c8ccd4", "chrome"); }
    B.add(put(new THREE.TorusGeometry(0.12, 0.006, 6, 32), 0, 0.2, 0.0), "#c8ccd4", "chrome");
    B.build(g);
    this.blades.position.set(0, 0.2, 0.012); g.add(this.blades);
    const BB = new Batch(0.25); for (let i = 0; i < 3; i++) { const b = new THREE.CircleGeometry(0.05, 14); b.scale(1, 0.55, 1); b.translate(0.055, 0, 0); b.rotateZ((i / 3) * TAU); BB.add(b, "#ffd23a", "paint", THREE.DoubleSide); }
    BB.add(sph(0.018, 0, 0, 0.005), "#5ab8a8", "gloss"); BB.build(this.blades);
  }
  set spin(a: number) { this.blades.rotation.z = a; }
}
export { fxCard, cylX };
