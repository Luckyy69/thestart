// OWNER: lead. Unseen solid stand-ins that throw the long shadows of BEAN and the cat.
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, SIZE, growOf, standAt, shotAt } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private g: THREE.Group[] = []; private f: THREE.Mesh[] = [];
  constructor() { const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (p: THREE.Object3D, g: THREE.BufferGeometry, x: number, y: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; p.add(o); return o; }; for (const w of FOLKS) { const q = new THREE.Group(), L = !w; add(q, new THREE.BoxGeometry(L ? 0.62 : 0.44, 0.5, 0.22), 0, 0.25); add(q, new THREE.BoxGeometry(L ? 0.7 : 0.54, 0.5, 0.3), 0, 0.74); add(q, new THREE.BoxGeometry(L ? 0.56 : 0.46, 0.56, 0.28), 0, 1.3); this.root.add(q); this.g.push(q); } for (let i = 0; i < 4; i++) this.f.push(add(this.root, new THREE.BoxGeometry(1, 1, 0.24), 0, 0)); }
  update(_id: number, _t: number, f: number) { FOLKS.forEach((w, i) => { const p = placeOf(w, f), q = this.g[i]; q.visible = !!p && ![4, 11, 12, 13, 14].includes(shotAt(f).id); if (p) { const o = poseAt(w, f / FPS), k = SIZE[w] * growOf(w, f); q.position.set(p[0], p[1] + o.hop, p[2]); q.scale.set(k, k * (1 + o.sq), k); q.rotation.z = -o.lean; } }); const L = [4, 11, 12, 13, 14].includes(shotAt(f).id) ? [] : standAt(f); this.f.forEach((o, i) => { const q = L[i]; o.visible = !!q; if (q) { o.position.set(q.p[0], q.p[1] + q.h / 2, q.p[2]); o.scale.set(q.w * 2, q.h, 1); } }); }
}
