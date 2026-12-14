// OWNER: agent b (interior / props). The DRESSING of "Body Alarm" (props.ts holds the Props class). Static, generic, no words, built from
// tinted primitives (Batch per material kind). Every piece is placed clear of the beds / faces / labels / the worker's path, and dropped
// when it would show in the watermark corner of any story camera (sets_layout inWatermarkOf, still frames).
//   bedroom()  a pair of fuzzy slippers on the rug, a low dresser (right, front) with a bedside lamp (OFF), a stack of books, a mug, a potted
//              plant and a soft toy bear; a woven laundry basket (left, front)
//   brain()    a crate with a mug (round lid, no steam), a little stool, a toolbox, a coil of rope, a coat hook on the right wall with a spare
//              striped nightcap, a shelf of round glass jars of glowing orange hormone (no labels) on the left wall
import * as THREE from "three";
import { AL_PAL, V3 } from "./story";
import { Batch, cylY, cylX, sph, boxG, rod3, glassMesh, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { colMat, mk } from "./body_alkit";
import { inWatermarkOf } from "./sets_layout";
import { DRESSER_TOP } from "./sets_bedroom";

const P = AL_PAL;
type Piece = { c: V3; r: number; build: (B: Batch, G: THREE.Group) => void };
const place = (root: THREE.Group, ids: number[], o: V3, pieces: Piece[]) => {
  const B = new Batch(0.22);
  for (const p of pieces) {
    if (inWatermarkOf(ids, new THREE.Vector3(o[0] + p.c[0], o[1] + p.c[1], o[2] + p.c[2]), p.r, true)) continue;
    p.build(B, root);
  }
  B.build(root);
};
const T = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0) => { if (ry) g.rotateY(ry); g.translate(x, y, z); return g; };

export const bedroom = (root: THREE.Group, o: V3) => place(root, [1, 3, 5], o, [
  { c: [0.15, 0.05, 0.45], r: 0.25, build: (B) => {             // the slippers (fuzzy, pale blue, a pompom each)
    for (const [x, z, a] of [[0.05, 0.42, 0.25], [0.25, 0.48, -0.1]]) {
      B.add(T(sph(0.07, 0, 0.035, 0, 0.75, 0.42, 1.6, 18), x, 0, z, a), "#a8c8f0", "matte");
      B.add(T(sph(0.03, 0, 0.065, 0.06, 1, 1, 1, 12), x, 0, z, a), "#ffffff", "matte");
    }
  } },
  { c: [2.36, 0.95, 0.75], r: 0.5, build: (B, G) => {            // the lamp (off) + books + mug + plant + bear
    // (cam pass) the dresser itself is the SET's (sets_bedroom DRESSER_TOP): its things stand on that top (0.12 m higher than the old box)
    const [x, , z] = DRESSER_TOP, add = (g: THREE.BufferGeometry, c: string, m: Parameters<Batch["add"]>[2]) => B.add(g.translate(0, DRESSER_TOP[1] - 0.74, 0), c, m);
    // the lamp (OFF): a round base, a stem, a cream drum shade
    add(cylY(0.07, 0.03, x, 0.755, z + 0.2, 20), P.clockDk, "gloss"); add(cylY(0.012, 0.25, x, 0.88, z + 0.2, 8), P.bell, "brass");
    add(cylY(0.09, 0.14, x, 1.02, z + 0.2, 24, 0.13), "#f4e8d0", "matte");
    // books (a little stack) + a mug
    [["#e0603a", 0.05], ["#3a8ad8", 0.045], ["#f0b83a", 0.05]].forEach(([c, h], i) => add(rbox(0.2, h as number, 0.15, 0.008).translate(x - 0.02, 0.765 + i * 0.05, z - 0.1), c as string, "paint"));
    add(cylY(0.04, 0.08, x + 0.02, 0.96, z - 0.12, 16), "#ffffff", "gloss"); add(torusZ(0.025, 0.008, 0, 0, 0, 16, 6).rotateY(Math.PI / 2).translate(x + 0.02, 0.96, z - 0.165), "#ffffff", "gloss");
    // the plant: a terracotta pot + round leaves
    add(cylY(0.07, 0.11, x - 0.05, 0.795, z - 0.29, 18, 0.055), "#d8704a", "paint");
    for (let i = 0; i < 7; i++) { const a = i * 2.4; add(sph(0.05, x - 0.05 + Math.cos(a) * 0.05, 0.9 + (i % 3) * 0.04, z - 0.29 + Math.sin(a) * 0.05, 1, 0.7, 1), i % 2 ? "#4aa85a" : "#3a8a4a", "paint"); }
    // the soft toy bear (round, sitting)
    const bx = x + 0.05, bz = z + 0.02;
    add(sph(0.06, bx, 0.8, bz, 1, 0.95, 0.9), "#c8945a", "matte"); add(sph(0.045, bx, 0.89, bz, 1, 1, 0.95), "#c8945a", "matte");
    for (const s of [-1, 1]) { add(sph(0.018, bx + s * 0.032, 0.93, bz), "#a87a4a", "matte"); add(sph(0.02, bx + s * 0.05, 0.77, bz + 0.04), "#a87a4a", "matte"); }
    add(sph(0.016, bx - 0.04, 0.89, bz + 0.0, 1, 1, 1), "#e8c8a0", "matte");
    void G;
  } },
  { c: [-2.15, 0.2, 0.7], r: 0.3, build: (B) => {               // the laundry basket (woven, a towel spilling over)
    B.add(cylY(0.2, 0.36, -2.15, 0.18, 0.7, 24, 0.17), "#d8b878", "matte");
    for (const y of [0.08, 0.18, 0.28]) B.add(torusZ(0.18 + y * 0.08, 0.012, 0, 0, 0, 28, 6).rotateX(Math.PI / 2).translate(-2.15, y, 0.7), "#b8945a", "matte");
    B.add(sph(0.16, -2.15, 0.36, 0.7, 1.1, 0.35, 1.1), P.quiltB, "matte");
  } },
]);

export const brain = (root: THREE.Group, o: V3) => place(root, [2, 4], o, [
  { c: [1.95, 0.35, 0.7], r: 0.45, build: (B) => {              // the crate + mug + rope coil
    B.add(rbox(0.5, 0.42, 0.42, 0.02).translate(1.95, 0.21, 0.7), "#c8945a", "paint");
    for (const y of [0.08, 0.21, 0.34]) B.add(boxG(0.51, 0.03, 0.43, 1.95, y, 0.7), "#a8743a", "paint");
    B.add(cylY(0.05, 0.1, 1.9, 0.47, 0.72, 18), P.clock, "gloss"); B.add(torusZ(0.03, 0.01, 0, 0, 0, 16, 6).rotateY(Math.PI / 2).translate(1.9, 0.47, 0.665), P.clock, "gloss");
    for (let i = 0; i < 4; i++) B.add(torusZ(0.13 - i * 0.004, 0.025, 0, 0, 0, 32, 8).rotateX(Math.PI / 2).translate(1.98, 0.03 + i * 0.045, 1.2), "#d8b878", "matte");
  } },
  { c: [1.35, 0.25, 0.55], r: 0.25, build: (B) => {             // the little stool
    B.add(cylY(0.17, 0.05, 1.35, 0.42, 0.55, 24), P.brRug, "paint");
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; B.add(rod3([1.35 + Math.cos(a) * 0.1, 0.4, 0.55 + Math.sin(a) * 0.1], [1.35 + Math.cos(a) * 0.15, 0, 0.55 + Math.sin(a) * 0.15], 0.018), P.bedDk, "paint"); }
  } },
  { c: [-2.0, 0.15, 0.4], r: 0.3, build: (B) => {               // the toolbox (red, a brass handle)
    B.add(rbox(0.42, 0.2, 0.22, 0.02).translate(-2.0, 0.1, 0.4, ), P.clock, "gloss");
    B.add(boxG(0.43, 0.02, 0.23, -2.0, 0.17, 0.4), P.clockDk, "gloss");
    B.add(rod3([-2.1, 0.2, 0.4], [-2.1, 0.27, 0.4], 0.012), P.bell, "brass"); B.add(rod3([-1.9, 0.2, 0.4], [-1.9, 0.27, 0.4], 0.012), P.bell, "brass"); B.add(rod3([-2.1, 0.27, 0.4], [-1.9, 0.27, 0.4], 0.014), P.bell, "brass");
  } },
  { c: [2.32, 1.55, 0.3], r: 0.3, build: (B) => {               // the coat hook + the spare striped nightcap
    B.add(rbox(0.04, 0.08, 0.36, 0.01).translate(2.38, 1.7, 0.3), P.bedDk, "paint");
    B.add(rod3([2.36, 1.7, 0.3], [2.28, 1.72, 0.3], 0.012), P.bell, "brass");
    for (let i = 0; i < 6; i++) B.add(cylY(0.07 - i * 0.011, 0.07, 2.3, 1.64 - i * 0.07, 0.3, 14, 0.07 - (i + 1) * 0.011), i % 2 ? P.capB : P.cap, "matte");
    B.add(sph(0.035, 2.3, 1.2, 0.3), P.pompom, "matte");
  } },
  { c: [-2.3, 1.35, 0.1], r: 0.35, build: (B, G) => {            // the jar shelf (round glass jars of glowing orange hormone, no labels)
    B.add(rbox(0.2, 0.035, 0.7, 0.01).translate(-2.3, 1.2, 0.1), P.bed, "paint");
    for (const z of [-0.18, 0.38]) B.add(rod3([-2.38, 1.2, z], [-2.38, 1.08, z], 0.015), P.bell, "brass");
    [-0.15, 0.08, 0.3].forEach((z, i) => {
      const h = 0.14 + 0.03 * (i % 2), r = 0.06;
      B.add(cylY(r * 0.9, h * 0.7, -2.3, 1.22 + h * 0.35, z, 16), P.hormone, "gloss");
      B.add(cylY(r * 0.75, 0.03, -2.3, 1.22 + h + 0.015, z, 16), P.dial, "brass");
      const gl = glassMesh(new THREE.CylinderGeometry(r, r, h, 20, 1, true).translate(-2.3, 1.22 + h / 2, z), "#e8f6ff", 0.2, 0.6); G.add(gl);
    });
    void cylX; void mk; void colMat;
  } },
]);
