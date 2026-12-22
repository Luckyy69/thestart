// OWNER: agent b (props). THE BIG ROUND CLOCK of the metro hall (on the end wall, sets_hall's frame): a fat brass ring, a cream face, twelve round dots, two short fat hands. No digits, no text.
import * as THREE from "three";
import { Batch, T, cylZ, ringZ, rbox, sph, mesh, tmat, canvasTex } from "./props_kit";
import { ES_PAL as P, M, ESC_DEG, cycSin } from "./story";
/** centre (s, q, y) + radius */
export const CLOCK: [number, number, number, number] = [11.7, 0.55, 6.9, 0.95];
export class Clock {
  root = new THREE.Group(); private hand = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const [s, q, y, r] = CLOCK, b = new Batch(0.3); b.add(cylZ(r + 0.1, 0.14, 0, 0, -0.02, 64), P.tealDk); b.add(ringZ(r, 0.12, 0, 0, 0.05, 72, 20), P.brass, "gloss"); b.add(ringZ(r * 0.87, 0.03, 0, 0, 0.09, 64, 12), P.terra, "gloss"); b.build(this.root);
    // the face: warm cream, a shaded rim, twelve fat dots (painted: no lumps), a soft round shine
    const tx = canvasTex("esClock", 512, 512, (g) => { const C = 256; const q = g.createRadialGradient(C - 40, C - 60, 30, C, C, 256); q.addColorStop(0, "#fffdf2"); q.addColorStop(0.72, "#fff0cc"); q.addColorStop(1, "#d8a868"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, m = i % 3 === 0; g.fillStyle = m ? P.terra : P.teal; g.beginPath(); g.arc(C + 188 * Math.cos(a), C + 188 * Math.sin(a), m ? 28 : 17, 0, 7); g.fill(); } });
    const face = mesh(new THREE.CircleGeometry(r * 0.88, 64), tmat(tx, 0.26), false); face.position.z = 0.08; this.root.add(face);
    // two short fat hands + the hub
    const c = new Batch(0.3); c.add(T(rbox(0.13, 0.44, 0.05, 0.024, 4), -0.12, 0.13, 0.12, 0, 0, 0.75), P.plum); c.add(sph(0.11, 0, 0, 0.17, 1, 1, 0.5), P.brass, "gloss"); c.build(this.root);
    const h = new Batch(0.3); h.add(T(rbox(0.11, 0.66, 0.05, 0.024, 4), 0, 0.25, 0.14), P.plum); h.build(this.hand); this.root.add(this.hand); this.root.position.set(...M(s, q, y)); this.root.rotation.y = -(ESC_DEG * Math.PI) / 180; parent.add(this.root);
  }
  update(on: boolean, f: number) { this.root.visible = on; this.hand.rotation.z = -0.9 + 0.035 * cycSin(f, 1); }
}
