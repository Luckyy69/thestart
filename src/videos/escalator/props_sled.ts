// OWNER: agent b (props). THE SLED of the test hall: one wide flat platform on two flat runners. It NEVER moves (story SLED_MOVE = 0): that is the point.
import * as THREE from "three";
import { Batch, T, rbox, cylY } from "./props_kit";
import { TEST, SLED_H, SLED_X, SLED_Z, SLED_MOVE, ES_PAL as P } from "./story";
export class Sled {
  root = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const b = new Batch(0.24), w = SLED_X[1] - SLED_X[0], d = SLED_Z[1] - SLED_Z[0], cx = (SLED_X[0] + SLED_X[1]) / 2, cz = (SLED_Z[0] + SLED_Z[1]) / 2;
    b.add(T(rbox(w, SLED_H - 0.03, d, 0.05), cx, (SLED_H - 0.03) / 2, cz), P.sledSide); b.add(T(rbox(w + 0.06, 0.05, d + 0.06, 0.024), cx, SLED_H - 0.025, cz), P.sun, "gloss"); b.add(T(rbox(w - 0.14, 0.02, d - 0.14, 0.008), cx, SLED_H - 0.004, cz), P.sledTop);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) b.add(cylY(0.085, 0.006, SLED_X[0] + 0.24 + (i * (w - 0.48)) / 5, SLED_H + 0.007, SLED_Z[0] + 0.2 + (j * (d - 0.4)) / 3, 24), "#8fa4ff");
    b.build(this.root); this.root.position.set(...TEST); parent.add(this.root);
  }
  update(on: boolean, f: number) { this.root.visible = on; this.root.position.x = TEST[0] + SLED_MOVE(f); }
}
