// OWNER: lead. Unseen solid stand-ins that throw the shadows of BEAN, the fridge folk and the moles.
import * as THREE from "three";
import { placeOf, poseAt, FPS, folkAt, molesAt } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private bean: THREE.Group; private f: THREE.Mesh[] = [];
  constructor() { const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (p: THREE.Object3D, g: THREE.BufferGeometry, x: number, y: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; p.add(o); return o; }; this.bean = new THREE.Group(); add(this.bean, new THREE.BoxGeometry(0.42, 0.5, 0.22), 0, 0.25); add(this.bean, new THREE.BoxGeometry(0.52, 0.5, 0.3), 0, 0.74); add(this.bean, new THREE.SphereGeometry(0.22, 20, 14), 0, 1.27); this.root.add(this.bean); for (let i = 0; i < 8; i++) this.f.push(add(this.root, new THREE.BoxGeometry(0.88, 0.66, 0.24), 0, 0)); }
  update(_id: number, _t: number, f: number) { const p = placeOf("bean", f); this.bean.visible = !!p; if (p) { const o = poseAt("bean", f / FPS); this.bean.position.set(p[0], p[1] + o.hop, p[2]); this.bean.scale.set(1, 1 + o.sq, 1); } const L = [...folkAt(f), ...molesAt(f)]; this.f.forEach((o, i) => { const q = L[i]; o.visible = !!q; if (q) { o.position.set(q.p[0], q.p[1] + (0.38 + q.hop) * q.s, q.p[2] - 0.05 * q.s); o.scale.setScalar(q.s); } }); }
}
