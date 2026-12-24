// OWNER: lead. Unseen solid stand-ins that throw the long shadows of the standing people (legs, clothes, head, hat).
import * as THREE from "three";
import { placeOf, poseAt, growOf, FPS, ALL, Who } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private solid: THREE.Group[] = [];
  private stand(hat: boolean) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (w: number, h: number, d: number, x: number, y: number) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); }; add(0.3, 0.5, 0.24, 0, 0.25); add(hat ? 0.58 : 0.46, 0.5, 0.4, 0, 0.74); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m); h.position.y = 1.27; h.castShadow = true; h.layers.set(NOINK); h.frustumCulled = false; g.add(h); if (hat) { add(0.7, 0.05, 0.7, 0, 1.43); add(0.36, 0.2, 0.36, 0, 1.53); } this.root.add(g); return g; }
  constructor() { this.solid = ALL.map((w) => (w === "bean" ? this.stand(false) : this.box(w === "bison" ? [[0.7, 0.72, 0.36, 0, 0.36]] : [[0.48, 0.56, 0.24, 0, 0.3]]))); }
  private box(B: number[][]) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); for (const [w, h, d, x, y] of B) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); } this.root.add(g); return g; }
  update(_id: number, _t: number, f: number) { ALL.forEach((w: Who, i) => { const p = placeOf(w, f), g = this.solid[i]; g.visible = !!p; if (p) { const o = poseAt(w, f / FPS), k = growOf(w, f); g.position.set(p[0], p[1] + o.hop, p[2]); g.rotation.set(0, 0, 0); g.scale.set(k, k * (1 + o.sq), k); } }); }
}
