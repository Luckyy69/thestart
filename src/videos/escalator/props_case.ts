// OWNER: agent b (props). THE HEDGEHOG'S SUITCASE: a square little rounded box that hops along beside it, two frames late (story caseAt). A flat round tab on top, no stick handle.
import * as THREE from "three";
import { Batch, T, rbox } from "./props_kit";
import { caseAt, hogAt, camAt, shotAt, N_DIR, CASE_DQ, ES_PAL as P } from "./story";
export class Suitcase {
  root = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const b = new Batch(0.26); b.add(T(rbox(0.21, 0.17, 0.11, 0.032, 4), 0, 0.087, 0), P.caseC); for (const x of [-0.058, 0.058]) b.add(T(rbox(0.026, 0.176, 0.117, 0.01), x, 0.087, 0), P.caseBand); for (const x of [-1, 1]) for (const y of [0.018, 0.156]) b.add(T(rbox(0.04, 0.034, 0.12, 0.012), x * 0.09, y, 0), P.caseDk); b.add(T(rbox(0.07, 0.022, 0.05, 0.01), 0, 0.178, 0), P.caseDk); b.add(T(rbox(0.036, 0.034, 0.02, 0.008), 0, 0.1, 0.055), P.brass, "gloss"); b.build(this.root); parent.add(this.root);
  }
  update(on: boolean, f: number) {
    this.root.visible = on; if (!on) return; const S = caseAt(f), H = hogAt(f), c = camAt(shotAt(f).id, f), x = S.p[0] + N_DIR[0] * CASE_DQ, z = S.p[2] + N_DIR[2] * CASE_DQ; void H;
    this.root.position.set(x, S.p[1] + S.hop, z); this.root.rotation.set(0, Math.atan2(c.pos[0] - x, c.pos[2] - z) + 0.25, 0.1 * S.air); this.root.scale.set(1 - 0.6 * S.sq, 1 + S.sq, 1 - 0.6 * S.sq);
  }
}
