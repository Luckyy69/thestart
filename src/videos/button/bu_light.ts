// OWNER: lead. Unseen solid stand-ins that throw the long shadows of the standing people (whole from the feet up, however a card is cropped) + a soft dark pool under every pair of shoes.
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS } from "./story";
import { NOINK } from "../bridge/ink";
import { ShadePool } from "./bu_glow";
export class LightFx {
  root = new THREE.Group(); private solid: THREE.Group[] = []; private sh: ShadePool[]; private C = new THREE.Color("#3a2470"); private v = new THREE.Vector3();
  private stand() { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (w: number, h: number, d: number, x: number, y: number) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); return o; }; add(0.44, 0.46, 0.2, 0, 0.23); add(0.48, 0.6, 0.26, 0, 0.68); for (const s of [-1, 1]) add(0.13, 0.32, 0.16, s * 0.27, 0.92); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m); h.position.y = 1.27; h.castShadow = true; h.layers.set(NOINK); h.frustumCulled = false; g.add(h); add(0.3, 0.2, 0.34, 0, 1.5); this.root.add(g); return g; }
  constructor() { this.solid = FOLKS.map(() => this.stand()); this.sh = FOLKS.map(() => new ShadePool(this.root)); }
  update(_id: number, _t: number, f: number) {
    FOLKS.forEach((w, i) => { const p = placeOf(w, f), g = this.solid[i]; g.visible = !!p; if (!p) { this.sh[i].set(this.v.set(0, -90, 0), 1, 1, this.C, 0); return; } const o = poseAt(w, f / FPS); g.position.set(p[0], p[1] + o.hop, p[2]); g.rotation.set(0, o.spin, -o.lean); g.scale.set(1, 1 + o.sq, 1); const k = Math.exp(-o.hop * 5); this.sh[i].set(this.v.set(p[0], p[1] + 0.034, p[2] + 0.02), 0.36, 0.13, this.C, 0.62 * k); });
  }
}
