// OWNER: lead. Unseen solid stand-ins that throw the long shadows of the people and the pigeons.
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, shotAt, pigsAt, songsAt } from "./story";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private solid: THREE.Group[] = []; private pigs: THREE.Group[] = []; private m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  private box(g: THREE.Group, w: number, h: number, d: number, x: number, y: number) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); }
  constructor() { for (const w of FOLKS) { const g = new THREE.Group(); this.box(g, 0.46, 0.44, 0.26, 0, 0.22); this.box(g, 0.5, 0.56, 0.36, 0, 0.72); this.box(g, 0.44, 0.4, 0.36, 0, 1.27); if (w === "bean") { this.box(g, 0.5, 0.05, 0.4, 0, 1.5); this.box(g, 0.32, 0.12, 0.3, 0, 1.56); } this.root.add(g); this.solid.push(g); } }
  update(_id: number, _t: number, f: number) {
    FOLKS.forEach((w, i) => { const p = placeOf(w, f), g = this.solid[i]; g.visible = !!p; if (p) { const o = poseAt(w, f / FPS); g.position.set(p[0], p[1] + o.hop, p[2]); g.scale.set(1, 1 + o.sq, 1); } });
    const L = [...pigsAt(f).map((s) => ({ p: s.p, h: s.hop, S: s.S, sq: s.sq })), ...songsAt(f).map((s) => ({ p: s.p, h: s.hop, S: s.S * 0.42, sq: s.sq }))]; void shotAt;
    while (this.pigs.length < L.length) { const g = new THREE.Group(); this.box(g, 0.56, 0.42, 0.34, 0, 0.21); this.box(g, 0.42, 0.26, 0.34, 0, 0.5); this.root.add(g); this.pigs.push(g); }
    this.pigs.forEach((g, i) => { const s = L[i]; g.visible = !!s; if (s) { g.position.set(s.p[0], s.p[1] + s.h, s.p[2]); g.scale.set(s.S, s.S * (1 + s.sq), s.S); } });
  }
}
