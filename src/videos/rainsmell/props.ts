// OWNER: agent b (interior / props + overlays). The THINGS in "Rainsmell"'s garden, pure functions of (id, t). The spec (lead):
//   THE GARDEN (every shot, local to GARDEN; loop-safe):
//     THE CROPS in the raised beds (RAISED_BEDS + BED_CROPS; sit ON the bed soil at BED_H, inside each bed's rounded plank rim):
//       CABBAGE = a fat round ball of round cupped leaves (pale centre, darker outer leaves, soft veins painted, never sticks);
//       PUMPKIN = a round ribbed orange ball (soft lobes), a TINY round stem nub (never a stick), a couple of big round leaves beside it;
//       TOMATO  = a ROUND leafy bush (a cluster of round leaf balls) dotted with round red tomatoes; NO stakes, NO canes, NO ties, NO cages.
//     They sway softly in the breeze (story windAt(t): k + the loop-safe ph; a gust 100-150, gusty at the turn 270-300) and glisten wet in the
//     rain (story rainAt(t).damp: a soft sheen, round droplets on the leaves).
// Rules: nothing pops on one frame; NO words anywhere (no seed packets, no plant labels, no signs); nothing tube-, hose-, stick-, cane-,
// stake- or pipe-shaped (NO TOOLS: no rakes, hoes, spades, watering cans, hoses); nothing on BEAN's spot, PAL's spot + exit lane (PAL_NEAR ->
// PAL_OUT) or the dirt spot (DIRT_SPOT); nothing in anyone's hands. The beds / shed / greenhouse / soil are sets'; the puffs + swirls fx's.
// Build: every crop is its own small group pivoting at its base (a per-crop phase so the bed never sways as one block); geometry merged per
// material kind (props_kit Batch); the rain DROPLETS are a separate glossy batch per crop that swells in with rainAt.damp (never pops).
import * as THREE from "three";
import { GARDEN, RN_PAL, RAISED_BEDS, BED_CROPS, BED_H, windAt, rainAt } from "./story";
import { Batch, sph, hsh, T } from "./props_kit";

const P = RN_PAL;
const TAU = Math.PI * 2;
/** an ellipsoid (radii rx, ry, rz) rotated (rx_, ry_, rz_) then placed at (x, y, z) */
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, ax = 0, ay = 0, az = 0, seg = 18) => {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, seg >> 1)); g.scale(rx, ry, rz); return T(g, x, y, z, ax, ay, az);
};
/** a CUPPED LEAF: a flattened ellipsoid leaning out from the crop's centre (angle a around y, lean = tilt from vertical) */
const leaf = (r: number, a: number, lean: number, x: number, y: number, z: number, w = 0.8) => {
  const g = new THREE.SphereGeometry(1, 16, 10); g.scale(r * w, r, r * 0.26);
  g.applyMatrix4(new THREE.Matrix4().makeRotationX(-lean));
  g.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
  g.translate(x + Math.sin(a) * r * 0.45, y, z + Math.cos(a) * r * 0.45); return g;
};

type Crop = { g: THREE.Group; drops: THREE.Group; amp: number; ph: number; ax: number };

const cabbage = (B: Batch, D: Batch, s: number, seed: number) => {
  // the pale heart, then two rings of cupped leaves (inner light, outer darker + wider), soft round veins as lighter ribs
  B.add(sph(0.12 * s, 0, 0.14 * s, 0, 1, 0.9, 1), P.cabbageHi, "soft");
  for (let i = 0; i < 5; i++) B.add(leaf(0.13 * s, (i / 5) * TAU + seed, 0.35, 0, 0.15 * s, 0, 0.9), P.cabbage, "soft");
  for (let i = 0; i < 7; i++) B.add(leaf(0.17 * s, (i / 7) * TAU + seed + 0.4, 1.0, 0, 0.1 * s, 0, 1.0), i % 2 ? P.cabbageDk : P.cabbage, "soft");
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + seed + 0.4; B.add(ell(0.012 * s, 0.07 * s, 0.012 * s, Math.sin(a) * 0.15 * s, 0.13 * s, Math.cos(a) * 0.15 * s, 0, a, 0), P.cabbageHi, "matte"); }
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + seed * 2; D.add(sph(0.018 * s, Math.sin(a) * 0.13 * s, 0.2 * s + 0.03 * s * (i % 2), Math.cos(a) * 0.13 * s, 1, 0.85, 1, 10), P.dropRing, "gloss"); }
};
const pumpkin = (B: Batch, D: Batch, s: number, seed: number) => {
  // two big round leaves lying on the soil beside it, the ribbed ball (8 soft lobes around a core), a TINY round stem nub
  B.add(ell(0.17 * s, 0.03 * s, 0.13 * s, -0.2 * s, 0.03 * s, 0.1 * s, 0, seed, 0.1), P.cabbageDk, "soft");
  B.add(ell(0.15 * s, 0.03 * s, 0.12 * s, 0.17 * s, 0.03 * s, -0.12 * s, 0, seed + 1.2, -0.1), P.tomatoLeaf, "soft");
  B.add(sph(0.17 * s, 0, 0.15 * s, 0, 1.15, 0.82, 1.15), P.pumpkinDk, "paint");
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + seed; B.add(ell(0.085 * s, 0.13 * s, 0.1 * s, Math.sin(a) * 0.12 * s, 0.15 * s, Math.cos(a) * 0.12 * s, 0, a, 0), i % 2 ? P.pumpkin : P.pumpkinHi, "paint"); }
  B.add(sph(0.035 * s, 0, 0.27 * s, 0, 1, 0.8, 1), P.tomatoLeafDk, "matte");
  B.add(sph(0.025 * s, 0.01 * s, 0.3 * s, 0, 1, 0.7, 1), P.tomatoLeaf, "matte");
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + seed; D.add(sph(0.016 * s, Math.sin(a) * 0.15 * s, 0.24 * s, Math.cos(a) * 0.15 * s, 1, 0.85, 1, 10), P.dropRing, "gloss"); }
};
const tomato = (B: Batch, D: Batch, s: number, seed: number) => {
  // a ROUND leafy bush (a cluster of round leaf balls, two greens) dotted with round red tomatoes (a shine, a tiny round green cap)
  const balls: [number, number, number, number][] = [[0, 0.2, 0, 0.17], [0.13, 0.17, 0.05, 0.13], [-0.13, 0.16, 0.04, 0.13], [0.05, 0.33, -0.02, 0.13], [-0.07, 0.3, 0.06, 0.12], [0.02, 0.12, -0.12, 0.13], [0.0, 0.42, 0.02, 0.09]];
  balls.forEach(([x, y, z, r], i) => B.add(sph(r * s, x * s, y * s, z * s, 1, 0.92, 1, 16), i % 3 === 1 ? P.tomatoLeafDk : P.tomatoLeaf, "soft"));
  const fr: [number, number, number][] = [[0.15, 0.24, 0.12], [-0.14, 0.2, 0.13], [0.04, 0.36, 0.12], [0.19, 0.1, 0.02], [-0.06, 0.12, 0.17], [-0.17, 0.32, 0.0]];
  fr.forEach(([x, y, z], i) => {
    const r = (0.055 + 0.012 * hsh(i, seed)) * s;
    B.add(sph(r, x * s, y * s, z * s, 1, 0.9, 1, 14), P.tomato, "gloss");
    B.add(sph(r * 0.35, x * s, y * s + r * 0.85, z * s, 1, 0.45, 1, 10), P.tomatoLeafDk, "matte");
    D.add(sph(r * 0.28, x * s - r * 0.35, y * s + r * 0.35, z * s + r * 0.6, 1, 1, 1, 8), P.tomatoHi, "gloss");
  });
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + seed; D.add(sph(0.016 * s, Math.sin(a) * 0.16 * s, 0.3 * s + 0.06 * s * (i % 2), Math.cos(a) * 0.16 * s, 1, 0.85, 1, 10), P.dropRing, "gloss"); }
};

export class Props {
  root = new THREE.Group();
  private garden = new THREE.Group();
  private crops: Crop[] = [];
  constructor() {
    this.root.add(this.garden); this.garden.position.set(GARDEN[0], GARDEN[1], GARDEN[2]);
    RAISED_BEDS.forEach(([x, z, w, d], i) => {
      const crop = BED_CROPS[i], n = crop === "pumpkin" ? 2 : 3, y = BED_H + 0.01;
      for (let j = 0; j < n; j++) {
        const cx = x - w / 2 + (w * (j + 0.5)) / n + 0.08 * (hsh(i, j) - 0.5), cz = z + 0.12 * (hsh(j, i) - 0.5) * Math.min(1, d);
        const s = (crop === "pumpkin" ? 1.25 : crop === "tomato" ? 1.05 : 1.15) * (0.9 + 0.2 * hsh(i + 3, j)), seed = hsh(i, j + 7) * TAU;
        const g = new THREE.Group(), drops = new THREE.Group();
        g.position.set(cx, y, cz); g.rotation.y = seed; this.garden.add(g); g.add(drops);
        const B = new Batch(0.25), D = new Batch(0.45);
        if (crop === "cabbage") cabbage(B, D, s, seed); else if (crop === "pumpkin") pumpkin(B, D, s, seed); else tomato(B, D, s, seed);
        B.build(g); D.build(drops, false);
        drops.visible = false;
        this.crops.push({ g, drops, amp: crop === "pumpkin" ? 0.012 : crop === "cabbage" ? 0.035 : 0.06, ph: hsh(i, j + 2), ax: hsh(j, i + 5) * TAU });
      }
    });
  }
  update(_id: number, t: number, _f: number, _cam?: THREE.Camera) {
    this.garden.visible = true;
    const W = windAt(t), R = rainAt(t);
    for (const c of this.crops) {
      // a soft sway about the base (loop-safe: windAt.ph), stronger in the gusts; the wet droplets swell in with the damp
      const sw = c.amp * (0.4 + 0.9 * W.k) * Math.sin(TAU * (W.ph + c.ph));
      c.g.rotation.x = sw * Math.cos(c.ax); c.g.rotation.z = sw * Math.sin(c.ax);
      const dk = Math.min(1, R.damp * 1.5);
      c.drops.visible = dk > 0.02; c.drops.scale.setScalar(Math.max(0.001, dk));
    }
  }
}
