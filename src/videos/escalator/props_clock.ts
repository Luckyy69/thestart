// OWNER: agent b (props). THE BIG ROUND CLOCK of the metro hall (on the end wall, sets_hall's frame): a fat brass ring, a cream face, twelve round dots, two short fat hands. No digits, no text.
import * as THREE from "three";
import { Batch, T, cylZ, ringZ, rbox, sph } from "./props_kit";
import { ES_PAL as P, M, ESC_DEG, cycSin } from "./story";
/** centre (s, q, y) + radius */
export const CLOCK: [number, number, number, number] = [11.7, 0.55, 6.9, 0.95];
export class Clock {
  root = new THREE.Group(); private hand = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const [s, q, y, r] = CLOCK, b = new Batch(0.3); b.add(cylZ(r, 0.16, 0, 0, 0, 56), P.tealDk); b.add(cylZ(r * 0.92, 0.2, 0, 0, 0, 56), "#fff4d8"); b.add(ringZ(r, 0.11, 0, 0, 0.06, 64, 16), P.brass, "gloss"); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; b.add(sph(i % 3 ? 0.045 : 0.075, r * 0.74 * Math.cos(a), r * 0.74 * Math.sin(a), 0.1, 1, 1, 0.4), i % 3 ? P.teal : P.terra); } b.add(T(rbox(0.12, 0.46, 0.05, 0.05), -0.13, 0.16, 0.13, 0, 0, 0.75), P.plum); b.add(sph(0.12, 0, 0, 0.16, 1, 1, 0.5), P.terra); b.build(this.root);
    const h = new Batch(0.3); h.add(T(rbox(0.1, 0.66, 0.05, 0.045), 0, 0.26, 0.15), P.plum); h.build(this.hand); this.root.add(this.hand); this.root.position.set(...M(s, q, y)); this.root.rotation.y = -(ESC_DEG * Math.PI) / 180; parent.add(this.root);
  }
  update(on: boolean, f: number) { this.root.visible = on; this.hand.rotation.z = -0.9 + 0.035 * cycSin(f, 1); }
}
