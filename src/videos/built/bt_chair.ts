// OWNER: lead. THE CHAIR: eight chunky blocks (story BLOCKS), every one its own mesh, placed by story chairAt; the small flat square LEAF. Nobody ever sits on it. No knobs, no poles, no nails.
import * as THREE from "three";
import { Bat, TRS } from "./bt_bat";
import { cleanMat } from "./bt_mat";
import { NOINK } from "../bridge/ink";
import { BLOCKS, CH, chairAt, leafAt, V3 } from "./story";
export class Chair {
  root = new THREE.Group(); private g: THREE.Group[] = [];
  constructor(parent: THREE.Object3D) {
    const G = cleanMat();
    BLOCKS.forEach(({ s: [w, h, d], c, c2 }, i) => {
      const o = new THREE.Group(), b = new Bat(), q0 = new Bat(), e = 0.022; b.rbox(G, w, h, d, 0.026, TRS(0, 0, 0), c, 3);
      // one flat painted panel on every broad face
      const px = w - 2 * e - 0.02, py = h - 2 * e - 0.02, pz = d - 2 * e - 0.02; if (px > 0.05 && py > 0.05) for (const q of [-1, 1]) q0.rbox(G, px, py, 0.012, 0.005, TRS(0, 0, q * (d / 2 + 0.001)), c2, 2); if (py > 0.05) for (const q of [-1, 1]) q0.rbox(G, 0.012, py, pz, 0.005, TRS(q * (w / 2 + 0.001), 0, 0), c2, 2); q0.rbox(G, px, 0.012, pz, 0.005, TRS(0, h / 2 + 0.001, 0), c2, 2);
      if (i === 5) q0.rbox(G, 0.15, 0.15, 0.02, 0.006, TRS(-0.13, 0.04, d / 2 + 0.006, 0, 0, 0.2), "#ffd23c", 2); if (i === 4) q0.rbox(G, 0.17, 0.02, 0.17, 0.006, TRS(-0.16, h / 2 + 0.006, 0.06, 0.25), "#ff5a7a", 2);
      b.build(o, true); q0.build(o, false, NOINK); this.root.add(o); this.g.push(o);
    }); parent.add(this.root);
  }
  update(f: number, p: V3 = CH.p, yaw = CH.yaw, s = CH.s) { this.root.position.set(...p); this.root.rotation.y = yaw; this.root.scale.setScalar(s); chairAt(f).forEach((b, i) => { const g = this.g[i]; g.position.set(...b.p); g.rotation.set(b.r[0], b.r[1], b.r[2], "YXZ"); g.scale.set(1 - 0.5 * b.k, 1 + b.k, 1 - 0.5 * b.k); }); }
}
export class Leaf {
  private g = new THREE.Group();
  constructor(parent: THREE.Object3D) { const b = new Bat(), G = cleanMat(); b.rbox(G, 0.21, 0.21, 0.014, 0.005, TRS(0, 0, 0, 0, 0, Math.PI / 4), "#6af04a", 2); b.rbox(G, 0.02, 0.24, 0.02, 0.004, TRS(0, 0, 0), "#e8ffb0", 2); b.build(this.g, true); parent.add(this.g); }
  update(f: number) { const L = leafAt(f); this.g.visible = !!L; if (L) { this.g.position.set(...L.p); this.g.rotation.set(...L.r); } }
}
