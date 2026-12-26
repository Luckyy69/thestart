// OWNER: lead. Unseen solid stand-ins that throw the long shadows of BEAN, the lion, the robot and the staff.
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, SIZE, robotAt, staffAt } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private g: THREE.Group[] = []; private f: THREE.Mesh[] = [];
  constructor() { const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (p: THREE.Object3D, g: THREE.BufferGeometry, x: number, y: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; p.add(o); return o; }; for (const w of FOLKS) { const q = new THREE.Group(), L = w === "lion"; add(q, new THREE.BoxGeometry(L ? 0.54 : 0.42, 0.5, 0.22), 0, 0.25); add(q, new THREE.BoxGeometry(L ? 0.64 : 0.52, 0.5, 0.3), 0, 0.74); add(q, new THREE.BoxGeometry(L ? 0.62 : 0.44, L ? 0.56 : 0.5, 0.28), 0, 1.3); this.root.add(q); this.g.push(q); } for (let i = 0; i < 4; i++) this.f.push(add(this.root, new THREE.BoxGeometry(0.9, 0.86, 0.24), 0, 0)); }
  update(_id: number, _t: number, f: number) { FOLKS.forEach((w, i) => { const p = placeOf(w, f), q = this.g[i]; q.visible = !!p; if (p) { const o = poseAt(w, f / FPS); q.position.set(p[0], p[1] + o.hop, p[2]); q.scale.set(SIZE[w], SIZE[w] * (1 + o.sq), SIZE[w]); } }); const r = robotAt(f), L = [...(r ? [{ ...r, s: r.s * 1.12 }] : []), ...staffAt(f)]; this.f.forEach((o, i) => { const q = L[i]; o.visible = !!q; if (q) { o.position.set(q.p[0], q.p[1] + 0.46 * q.s + q.hop, q.p[2] - 0.05 * q.s); o.scale.setScalar(q.s); } }); }
}
