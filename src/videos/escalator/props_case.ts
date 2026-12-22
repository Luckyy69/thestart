// OWNER: agent b (props). THE HEDGEHOG'S SUITCASE: a square little rounded box that hops along beside it, two frames late (story caseAt). A flat round tab on top, no stick handle.
import * as THREE from "three";
import { Batch, T, rbox, tmat, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { caseAt, casePos, camAt, shotAt, ES_PAL as P } from "./story";
export class Suitcase {
  root = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    // a soft square body with a paler front inset, two flat straps, brass corners + clasp, one round sticker without text (a tiny sun over a step)
    const b = new Batch(0.28); b.add(T(rbox(0.21, 0.17, 0.11, 0.034, 5), 0, 0.087, 0), P.caseC, "gloss"); b.add(T(rbox(0.212, 0.012, 0.113, 0.005), 0, 0.112, 0), P.caseDk); for (const x of [-0.062, 0.062]) { b.add(T(rbox(0.024, 0.175, 0.116, 0.009, 3), x, 0.087, 0), P.caseBand); b.add(T(rbox(0.032, 0.026, 0.01, 0.004), x, 0.112, 0.059), P.brassDk, "gloss"); }
    for (const x of [-1, 1]) for (const y of [0.021, 0.153]) b.add(T(rbox(0.036, 0.036, 0.118, 0.014, 4), x * 0.09, y, 0), P.brass, "gloss"); b.add(T(rbox(0.066, 0.02, 0.05, 0.009), 0, 0.179, 0), P.caseDk); b.add(T(rbox(0.034, 0.032, 0.016, 0.007), 0, 0.112, 0.057), P.brass, "gloss"); b.build(this.root);
    const tx = canvasTex("esStick", 128, 128, (g) => { g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fillStyle = "#fff4d8"; g.fill(); g.save(); g.beginPath(); g.arc(64, 64, 49, 0, 7); g.clip(); g.fillStyle = "#6ed0e8"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(82, 48, 17, 0, 7); g.fill(); g.fillStyle = "#17a088"; g.fillRect(0, 86, 128, 50); g.fillRect(0, 68, 52, 60); g.restore(); });
    const st = new THREE.Mesh(new THREE.CircleGeometry(0.029, 28), tmat(tx, 0.4)); st.layers.set(NOINK); st.position.set(0.008, 0.052, 0.0565); st.rotation.z = 0.2; this.root.add(st); parent.add(this.root);
  }
  update(on: boolean, f: number) {
    this.root.visible = on; if (!on) return; const S = caseAt(f), [x, , z] = casePos(f), c = camAt(shotAt(f).id, f);
    this.root.position.set(x, S.p[1] + S.hop, z); this.root.rotation.set(0, Math.atan2(c.pos[0] - x, c.pos[2] - z) + 0.25, 0.13 * S.air); this.root.scale.set(1 - 0.6 * S.sq, 1 + S.sq, 1 - 0.6 * S.sq);
  }
}
