// OWNER: agent a (sets). THE TERRACE before the wheel (shot 6): a low round-topped sea wall with lamps, round planters at both sides, THE BLOCK the photo stands on. The wheel: sets_fair.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, cylY } from "./props_kit";
import { hm } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ramp, mul, mixH, bush } from "./sets_phkit";
import { Bulbs, BulbItem } from "./lightfx_kit";
import { PIER, BLOCK, EG_PAL as P, cycSin } from "./story";
export class PierShell {
  root = new THREE.Group(); private lamps: Bulbs;
  constructor(parent: THREE.Object3D) {
    parent.add(this.root); this.root.position.set(...PIER); const m = hm("phPier", { vertexColors: true }), b = new Bat(), fl = new Bat(), it: BulbItem[] = [];
    // the sea wall: a solid round-topped wall, round-topped tiles, a gold rail; its lamps stay clear of the two heroes
    b.add(ramp(rbox(12, 0.86, 0.5, 0.22, 5), TRS(0, 0.4, -2.6), "#4a2a8c", "#a878ec"), m); for (let i = 0; i < 24; i++) { const x = -4.83 + i * 0.42, c = [P.coral, "#8a6ae0", P.teal, "#8a6ae0"][i % 4]; b.add(ramp(rbox(0.36, 0.5, 0.08, 0.12, 6), TRS(x, 0.36, -2.34), mul(c, 0.5), c), m); b.add(ramp(rbox(0.22, 0.3, 0.05, 0.08, 6), TRS(x, 0.38, -2.29), mul(mixH(c, P.cream, 0.4), 0.7), mixH(c, P.cream, 0.4)), m); } b.add(ramp(rbox(12, 0.1, 0.62, 0.045, 4), TRS(0, 0.8, -2.6), P.goldDk, P.gold), m);
    for (let i = 0; i < 17; i++) { const x = -4.8 + i * 0.6; if (Math.abs(x) > 1.3) it.push({ p: [x, 0.93, -2.6], r: 0.075, u: i / 17 }); }
    for (const [x, z, s, c] of [[-1.75, -1.5, 1.0, P.coral], [1.85, -1.6, 1.1, P.teal], [-3.3, -1.9, 1.2, P.gold]] as [number, number, number, string][]) { b.add(ramp(cylY(0.48 * s, 0.5 * s, 0, 0, 0, 34, 0.6 * s), TRS(x, 0.25 * s, z), mul(c, 0.5), c), m); b.add(cylY(0.64 * s, 0.11 * s, x, 0.48 * s, z, 36), m, undefined, P.goldHi); bush(b, m, x, 0.5 * s, z, 0.85 * s, "#155f64", "#6fd09a", P.pink, fl, m); }
    const [x, , z] = BLOCK.c; b.add(ramp(rbox(BLOCK.w, BLOCK.h - 0.1, BLOCK.d, 0.12, 5), TRS(x, (BLOCK.h - 0.1) / 2, z), mul(P.teal, 0.5), P.teal), m); b.add(rbox(BLOCK.w + 0.08, 0.12, BLOCK.d + 0.08, 0.055, 4), m, TRS(x, BLOCK.h - 0.06, z), P.cream);
    for (let i = 0; i < 3; i++) b.add(ramp(rbox(0.27, 0.32, 0.05, 0.08, 6), TRS(x - 0.31 + i * 0.31, 0.25, z + BLOCK.d / 2), mul("#7ae0d0", 0.6), "#7ae0d0"), m);
    b.build(this.root, true); fl.build(this.root, false, NOINK); this.lamps = new Bulbs(this.root, it, 6, 0.42);
  }
  update(f: number, on: boolean) { this.lamps.update((u) => 0.95 + 0.12 * cycSin(f, 0.5, u), on); }
}
