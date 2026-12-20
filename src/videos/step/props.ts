// OWNER: agent b (interior / props + overlays). The THINGS on "Step"'s stairway, pure functions of (id, t). The spec (lead):
//   THE STAIRWAY (every shot, local to STAIRS; loop-safe):
//     FLOWER POTS: fat round terracotta pots (potRim lip) with ROUND bloom heaps (geranium-like balls of bloomA / bloomB / bloomC over round
//       foliage clumps) along the PARAPET's top (WALL_X0 .. WALL_X1, at WALL_H above the floor: a few on the landing part beside PAL (never in
//       front of his face or BEAN's forearms at the wall-hug spot), a few stepping down the stairs with the wall) and on the outer ends of a
//       few steps by the house wall (x near SP_X0 + 0.25: never on BEAN's path at x -0.6 .. 0.6, never on THE GHOST STEP's paving
//       GHOST_C +- GHOST_W / 2 x TREAD).
//     TWO ROUND TOPIARY PLANTERS on the top landing against the house wall (a fat round pot + a ROUND clipped bush ball: never a trunk / stick
//       showing at belly height).
//     a small round potted bush by the nearest doorway (round leaf balls only).
// Rules: nothing pops on one frame; NO words anywhere; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-shaped
// anywhere; nothing at belly height that reads as a stick or knob; no brands; nothing on BEAN's walk route (BEAN_TOP -> BEAN_WALL), his
// MEME spot + THE GHOST STEP, or PAL's seat.
// LEAD PLACEHOLDER (a few pots in place): agent b BUILDS + dresses.
import * as THREE from "three";
import { SHOTS, STAIRS, SP_PAL, WALL_X0, WALL_X1, WALL_H, SP_X0, HOUSE_X, floorY, floorAt, hash2 } from "./story";
import { Batch, T, lathe, sph } from "./props_kit";

const P = SP_PAL;
/** a fat round terracotta pot (bottom centre x, y, z; radius r) + a round bloom heap */
const pot = (B: Batch, x: number, y: number, z: number, r: number, seed: number) => {
  B.add(T(lathe([[0, 0], [r * 0.8, 0], [r, r * 1.1], [r * 1.12, r * 1.2], [r * 1.12, r * 1.32], [0, r * 1.32]], 32), x, y, z), P.pot, "paint");
  B.add(sph(r * 1.05, x, y + r * 1.45, z, 1, 0.8, 1, 18), P.foliage, "soft");
  const cs = [P.bloomA, P.bloomB, P.bloomC];
  for (let i = 0; i < 5; i++) { const a = i * 1.3 + seed, h = hash2(seed, i); B.add(sph(r * 0.36, x + Math.cos(a) * r * 0.55, y + r * (1.75 + 0.15 * h), z + Math.sin(a) * r * 0.4, 1, 1, 1, 12), cs[i % 3], "soft"); }
};

export class Props {
  root = new THREE.Group();
  private stairs = new THREE.Group();
  constructor() {
    this.root.add(this.stairs); this.stairs.position.set(...STAIRS);
    const B = new Batch(0.25), wx = (WALL_X0 + WALL_X1) / 2;
    // pots on the parapet top (stepping down with it) + by the house wall on the steps
    for (const [z, s, r] of [[6.0, 1, 0.11], [-0.9, 2, 0.12], [-2.6, 3, 0.1], [-4.3, 4, 0.12], [-6.4, 10, 0.11], [-8.7, 11, 0.12], [-11.2, 12, 0.11]] as [number, number, number][]) pot(B, wx, floorY(z) + WALL_H, z, r, s);
    for (const [z, s, r] of [[-1.4, 5, 0.14], [-3.1, 6, 0.12], [-5.3, 7, 0.14], [-7.6, 13, 0.13], [-10.1, 14, 0.14]] as [number, number, number][]) pot(B, SP_X0 + 0.25, floorY(z), z, r, s);
    // two round topiary planters on the landing against the house wall
    // (QA A6) the second planter sits on a front-flight tread (floorAt) now that the landing ends at FRONT_Z on this side
    for (const [z, s] of [[1.2, 8]] as [number, number][]) { const y = floorAt(HOUSE_X + 0.3, z); pot(B, HOUSE_X + 0.3, y, z, 0.2, s); B.add(sph(0.3, HOUSE_X + 0.3, y + 0.62, z, 1, 1, 1, 20), P.foliage, "soft"); }
    B.build(this.stairs);
  }
  update(id: number, _t: number, _f: number, _cam?: THREE.Camera) {
    this.stairs.visible = SHOTS[id - 1].place === "stairs";
  }
}
