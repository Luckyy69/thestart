// OWNER: lead (sets). THE WHITE EMPTINESS: nothing but light, his soft shadow and the word blocks that have forgotten what they were.
import * as THREE from "three";
import { Blocks } from "./um_blocks";
import { ShadePool } from "./um_glow";
import { blankAt, BLANKS, placeOf, poseAt, FPS } from "./story";
import { LookDef } from "./um_looks";
export class Empty {
  root = new THREE.Group(); private b = new Blocks(this.root); private s = new ShadePool(this.root); private bs = BLANKS.map(() => new ShadePool(this.root));
  update(_id: number, f: number, L: LookDef) { this.b.update(blankAt(f), L.tint, false); const p = placeOf("bean", f) ?? [0, 0, 0], h = poseAt("bean", f / FPS).hop, c = new THREE.Color("#aab6ea"); this.s.set(new THREE.Vector3(p[0] + 0.12, 0.002, p[2] + 0.02), 0.62, 0.24, c, 0.9 * Math.exp(-h * 3)); BLANKS.forEach(([x, y, z, q], i) => this.bs[i].set(new THREE.Vector3(x + 0.1, 0.001, z), q * 0.9, q * 0.36, c, 0.55 * Math.exp(-Math.max(0, y) * 0.9))); }
}
