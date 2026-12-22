// OWNER: agent a (sets). THE MIRROR WALK (hook, shot 4, the loop run-up): a painted pavilion wall (sets_paint walkWall: round-topped gold panels, a draped valance; a scalloped lamp-lit pelmet) that ends at WALL_X1
// (right of it the fair is open), a chunky plinth step under the mirrors, THE POUF the raccoon stands on. The mirrors themselves: agent b (props_mirror).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, cylY, ringY } from "./props_kit";
import { hm } from "./sets_mat";
import { ramp, mul } from "./sets_phkit";
import { walkWall } from "./sets_paint";
import { Bulbs, BulbItem } from "./lightfx_kit";
import { WALK, WALL_X1, POUF, EG_PAL as P, cycSin } from "./story";
export class WalkShell {
  root = new THREE.Group(); private lamps: Bulbs;
  constructor(parent: THREE.Object3D) {
    parent.add(this.root); this.root.position.set(...WALK); const m = hm("phWalk", { vertexColors: true }), b = new Bat(), X0 = -3.4, Z = -1.72, W = WALL_X1 - X0, it: BulbItem[] = [];
    b.add(ramp(rbox(W, 3.7, 0.24, 0.1, 4), TRS((X0 + WALL_X1) / 2, 1.85, Z - 0.14), "#6a2468", "#c8447a"), m);
    // the painted panels (sets_paint), a gold end post board, a dado of round-topped tiles with a gold rail, the solid step
    const PW = W - 0.16, wall = new THREE.Mesh(new THREE.PlaneGeometry(PW, 3.56), hm("phWalkPaint", { map: walkWall(PW, 3.56) })); wall.position.set((X0 + WALL_X1) / 2, 1.86, Z - 0.012); wall.receiveShadow = true; wall.frustumCulled = false; this.root.add(wall);
    b.add(ramp(rbox(0.16, 3.5, 0.34, 0.07, 5), TRS(WALL_X1 - 0.05, 1.75, Z - 0.1), P.goldDk, P.gold), m);
    for (let i = 0; i < 9; i++) { const x = X0 + 0.26 + i * 0.5; b.add(ramp(rbox(0.46, 0.66, 0.12, 0.1, 5), TRS(x, 0.32, Z + 0.06), mul(i % 2 ? P.violet : P.teal, 0.42), i % 2 ? P.violet : P.teal), m); b.add(ramp(rbox(0.3, 0.42, 0.05, 0.07, 5), TRS(x, 0.35, Z + 0.125), mul(i % 2 ? "#a88cf0" : "#7ae0d0", 0.55), i % 2 ? "#a88cf0" : "#7ae0d0"), m); }
    b.add(ramp(rbox(W, 0.1, 0.2, 0.045, 4), TRS((X0 + WALL_X1) / 2, 0.7, Z + 0.06), P.goldDk, P.gold), m); b.add(ramp(rbox(W, 0.16, 0.5, 0.07, 4), TRS((X0 + WALL_X1) / 2, 0.08, Z + 0.22), P.goldDk, P.gold), m);
    // the pelmet: two rows of big round scallops, a lamp in each front one
    for (let i = 0; i < 9; i++) { const x = X0 + 0.5 + i * 0.5; if (x < WALL_X1 - 0.2) b.add(ramp(sph(0.29, 0, 0, 0, 1, 1, 0.3, 24), TRS(x, 3.36, Z + 0.08), mul(P.violet, 0.5), P.violet), m); }
    for (let i = 0; i < 9; i++) { const x = X0 + 0.25 + i * 0.5; b.add(ramp(sph(0.29, 0, 0, 0, 1, 1, 0.4, 28), TRS(x, 3.42, Z + 0.18), mul(i % 2 ? P.cream : P.coral, 0.72), i % 2 ? P.cream : P.coral), m); it.push({ p: [x, 3.33, Z + 0.34], r: 0.06, u: i / 9 }); } b.add(ramp(rbox(W + 0.2, 0.34, 0.5, 0.14, 5), TRS((X0 + WALL_X1) / 2, 3.68, Z + 0.1), P.goldDk, P.gold), m);
    // the pouf: a chunky round drum, soft round-topped tiles, a gold lip
    const [px, , pz] = POUF.c; b.add(ramp(cylY(POUF.r - 0.02, POUF.h - 0.1, 0, 0, 0, 48), TRS(px, (POUF.h - 0.1) / 2, pz), mul(P.teal, 0.45), P.teal), m); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; b.add(ramp(rbox(0.19, 0.27, 0.05, 0.07, 5), TRS(px + Math.sin(a) * (POUF.r - 0.02), 0.2, pz + Math.cos(a) * (POUF.r - 0.02), a), mul(i % 2 ? P.cream : P.coral, 0.6), i % 2 ? P.cream : P.coral), m); } b.add(ringY(POUF.r - 0.02, 0.07, px, POUF.h - 0.08, pz, 56, 14), m, undefined, P.gold); b.add(cylY(POUF.r - 0.03, 0.1, px, POUF.h - 0.05, pz, 48), m, undefined, P.cream);
    b.build(this.root, true); this.lamps = new Bulbs(this.root, it, 6, 0.4);
  }
  update(f: number, on: boolean) { this.lamps.update((u) => 0.96 + 0.06 * cycSin(f, 1, u), on); }
}
