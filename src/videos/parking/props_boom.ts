// OWNER: agent b (props). THE BOOMBOX: a big flat box, two speakers = rounded SQUARES (never discs), a little window of square lights that follows THE VOLUME (story volAt, pulseAt). It pumps with the beat.
import * as THREE from "three";
import { Batch, rbox, T, hotMat, mesh } from "./props_kit";
import { BOOM_SIZE, PK_PAL as P, pulseAt, volAt } from "./story";
const [W, H, D] = BOOM_SIZE;
export class Boombox {
  g = new THREE.Group(); private body = new THREE.Group(); private sp: THREE.Group[] = []; private eq: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.add(this.body); const b = new Batch(0.32); b.add(T(rbox(W, H, D, 0.09), 0, H / 2, 0), P.boom, "gloss"); b.add(T(rbox(W * 0.95, H * 0.86, 0.05, 0.07), 0, H / 2, D / 2), P.boomDk, "gloss"); b.add(T(rbox(W * 0.8, 0.05, D * 0.7, 0.02), 0, H - 0.005, 0), P.boomDk, "soft"); b.add(T(rbox(0.3, 0.13, 0.04, 0.03), 0, H * 0.68, D / 2 + 0.02), P.boomPanel, "gloss"); for (let i = 0; i < 3; i++) b.add(T(rbox(0.075, 0.075, 0.05, 0.02), -0.1 + i * 0.1, H * 0.34, D / 2 + 0.025), P.speaker, "gloss"); b.build(this.body);
    for (const x of [-1, 1]) { const s = new THREE.Group(), q = new Batch(0.32); q.add(rbox(0.31, 0.36, 0.06, 0.08), P.speaker, "gloss"); q.add(T(rbox(0.22, 0.26, 0.05, 0.06), 0, 0, 0.02), P.boomPanel, "soft"); q.add(T(rbox(0.11, 0.13, 0.05, 0.04), 0, 0, 0.035), P.speakerDk, "gloss"); q.build(s); s.position.set(x * 0.325, H / 2, D / 2 + 0.03); this.body.add(s); this.sp.push(s); }
    for (let i = 0; i < 5; i++) { const m = mesh(rbox(0.04, 0.09, 0.02, 0.008), hotMat("#ffffff"), false); m.position.set(-0.1 + i * 0.05, H * 0.68, D / 2 + 0.045); this.body.add(m); this.eq.push(m); }
  }
  set(on: boolean, p: [number, number, number], f: number, rx = 0, rz = 0) {
    this.g.visible = on; if (!on) return; this.g.position.set(...p); this.g.rotation.set(rx, 0, rz); const v = Math.min(1.3, volAt(f)), k = v * pulseAt(f); this.body.scale.set(1 + 0.05 * k, 1 - 0.05 * k, 1 + 0.05 * k); this.sp.forEach((s) => s.scale.setScalar(1 + 0.13 * k));
    this.eq.forEach((m, i) => { const l = v * (0.45 + 0.55 * Math.abs(Math.sin(f * 0.5 + i * 1.7))); m.scale.y = 0.3 + 0.7 * Math.min(1, l); (m.material as THREE.MeshBasicMaterial).color.set(["#8dff5a", "#ffd23a", "#ffd23a", "#ff8a3a", "#ff4fa0"][i]).multiplyScalar(0.35 + 0.9 * Math.min(1, l)); });
  }
}
