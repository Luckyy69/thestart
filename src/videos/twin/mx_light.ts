// OWNER: lead. Unseen solid stand-ins that throw the long shadows of everybody in the hall and of the cardboard on the little stage.
import * as THREE from "three";
import { poseAt, FPS, ALL, SIZE, baseOf, brainAt, walkAt, wrongAt, cardHome, V3 } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private g: THREE.Group[] = []; private f: THREE.Mesh[] = [];
  constructor() { const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (p: THREE.Object3D, g: THREE.BufferGeometry, x: number, y: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; p.add(o); return o; }; for (const w of ALL) { const q = new THREE.Group(), L = baseOf(w) === "moose"; add(q, new THREE.BoxGeometry(L ? 0.62 : 0.44, 0.5, 0.24), 0, 0.25); add(q, new THREE.BoxGeometry(L ? 0.7 : 0.54, 0.5, 0.32), 0, 0.74); add(q, new THREE.BoxGeometry(L ? 0.56 : 0.46, 0.56, 0.3), 0, 1.3); if (L) add(q, new THREE.BoxGeometry(1.0, 0.14, 0.1), 0, 1.62); this.root.add(q); this.g.push(q); } for (let i = 0; i < 4; i++) this.f.push(add(this.root, new THREE.BoxGeometry(1, 1, 0.12), 0, 0)); }
  update(_id: number, _t: number, f: number) {
    ALL.forEach((w, i) => { const o = poseAt(w, f / FPS), q = this.g[i]; q.visible = o.on && w !== "copy"; if (q.visible) { const k = SIZE[baseOf(w)]; q.position.set(o.p[0], o.p[1] + o.hop, o.p[2]); q.scale.set(k, k * (1 + o.sq), k); q.rotation.set(0, (o.face * Math.PI) / 180, 0); } });
    const L: { p: V3; w: number; h: number }[] = [], b = brainAt(f), c = walkAt(f), x = wrongAt(f); if (b) { L.push({ p: [b.p[0], b.hop, b.p[2] - 0.05], w: 0.5 * b.s, h: 1.1 * b.s }); L.push({ p: cardHome, w: 0.25, h: 1.3 }); } if (c) L.push({ p: [c.p[0], c.hop, c.p[2]], w: 0.25, h: 1.3 }); if (x) L.push({ p: x.p, w: 0.25, h: 1.5 });
    this.f.forEach((o, i) => { const q = L[i]; o.visible = !!q; if (q) { o.position.set(q.p[0], q.p[1] + q.h / 2, q.p[2]); o.scale.set(q.w * 2, q.h, 1); } });
  }
}
