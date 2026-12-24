// OWNER: lead. Unseen solid stand-ins that throw the long shadows of the standing people (legs, clothes, head, hat).
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, shotAt, pandaAt, quokkaAt, racerAt, KIT, TRK } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private solid: THREE.Group[] = []; private pan: THREE.Group; private quo: THREE.Group; private rac: THREE.Group[];
  private grp(L: [number, number, number, number, number][]) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); for (const [w, h, d, x, y] of L) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); } this.root.add(g); return g; }
  constructor() { this.solid = FOLKS.map(() => { const g = this.grp([[0.4, 0.5, 0.24, 0, 0.25], [0.52, 0.5, 0.36, 0, 0.74]]); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); h.position.y = 1.27; h.castShadow = true; h.layers.set(NOINK); h.frustumCulled = false; g.add(h); return g; }); this.pan = this.grp([[0.8, 1.1, 0.4, 0, 0.56], [0.6, 0.5, 0.4, 0, 1.45]]); this.quo = this.grp([[0.6, 0.74, 0.4, 0, 0.4]]); this.rac = [this.grp([[0.7, 0.55, 0.5, 0, 0.3]]), this.grp([[0.9, 0.55, 0.5, 0, 0.3]])]; }
  update(_id: number, _t: number, f: number) { const pl = shotAt(f).place; FOLKS.forEach((w, i) => { const p = placeOf(w, f), g = this.solid[i]; g.visible = !!p; if (p) { const o = poseAt(w, f / FPS); g.position.set(p[0], p[1] + o.hop, p[2]); g.scale.set(1, 1 + o.sq, 1); } });
    const P = pandaAt(f); this.pan.visible = P.on; this.pan.position.set(...P.p); const Q = quokkaAt(f); this.quo.visible = Q.on; this.quo.position.set(KIT[0] + Q.p[0], Q.p[1] + Q.hop, KIT[2] + Q.p[2]); (["mouth", "brain"] as const).forEach((w, i) => { const r = racerAt(w, f); this.rac[i].visible = pl === "track"; this.rac[i].position.set(TRK[0] + r.p[0], r.p[1] + r.hop, TRK[2] + r.p[2]); }); }
}
