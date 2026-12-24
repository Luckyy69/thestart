// OWNER: lead. Unseen solid stand-ins that throw the long shadows of the standing people (legs, clothes, head, hat).
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, shotAt } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private solid: THREE.Group[] = [];
  private stand(hat: boolean) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (w: number, h: number, d: number, x: number, y: number) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); }; add(0.3, 0.5, 0.24, 0, 0.25); add(hat ? 0.58 : 0.46, 0.5, 0.4, 0, 0.74); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m); h.position.y = 1.27; h.castShadow = true; h.layers.set(NOINK); h.frustumCulled = false; g.add(h); if (hat) { add(0.7, 0.05, 0.7, 0, 1.43); add(0.36, 0.2, 0.36, 0, 1.53); } this.root.add(g); return g; }
  constructor() { this.solid = FOLKS.map((w) => this.stand(w === "v1" || w === "v3" || w === "v4")); }
  update(_id: number, _t: number, f: number) { const st = shotAt(f).place !== "sea"; FOLKS.forEach((w, i) => { const p = st ? placeOf(w, f) : undefined, g = this.solid[i]; g.visible = !!p; if (p) { const o = poseAt(w, f / FPS); g.position.set(p[0], p[1] + o.hop, p[2]); g.rotation.set(0, 0, 0); g.scale.set(1, 1 + o.sq, 1); } }); }
}
