// OWNER: agent b (props). THE BOOMBOX: a big glossy flat box, two speakers = rounded SQUARES (never discs), a window of square lights and ONE BIG VOLUME SLIDER (a square cap in a wide slot): both follow
// THE VOLUME (story volAt, pulseAt), so "turned down" and "ALL the way up" are readable without sound. It pumps with the beat.
import * as THREE from "three";
import { Batch, rbox, puff, T, hotMat, mesh } from "./props_kit";
import { BOOM_SIZE, PK_PAL as P, pulseAt, volAt } from "./story";
const CHR = "#c3bff0";
const [W, H, D] = BOOM_SIZE, NE = 7, NS = 6, SLOT = 0.3;
export class Boombox {
  g = new THREE.Group(); private body = new THREE.Group(); private sp: THREE.Group[] = []; private eq: THREE.Mesh[] = []; private seg: THREE.Mesh[] = []; private cap = new THREE.Group(); private glow: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.add(this.body); const b = new Batch(0.34), Z = D / 2;
    b.add(T(puff(W, H, D, 9, 16), 0, H / 2, 0), P.boom, "car"); b.add(T(rbox(W * 0.94, H * 0.84, 0.05, 0.08), 0, H / 2, Z), P.boomDk, "gloss"); b.add(T(rbox(W * 0.8, 0.05, D * 0.7, 0.02), 0, H - 0.005, 0), P.boomDk, "soft");
    for (const x of [-1, 1]) for (const y of [0, 1]) b.add(T(puff(0.1, 0.1, D + 0.02, 4.5, 8), x * (W / 2 - 0.045), 0.042 + y * (H - 0.084), 0), CHR, "chrome");
    b.add(T(rbox(0.345, 0.17, 0.05, 0.045), 0, H * 0.7, Z + 0.02), CHR, "chrome"); b.add(T(rbox(0.31, 0.135, 0.05, 0.035), 0, H * 0.7, Z + 0.027), "#1c1450", "gloss");
    b.add(T(rbox(0.345, 0.125, 0.05, 0.05), 0, H * 0.3, Z + 0.02), CHR, "chrome"); b.add(T(rbox(0.31, 0.09, 0.05, 0.035), 0, H * 0.3, Z + 0.027), "#1c1450", "gloss"); b.build(this.body);
    for (const x of [-1, 1]) { const s = new THREE.Group(), q = new Batch(0.36); q.add(puff(0.325, 0.38, 0.08, 7, 10), P.speaker, "gloss"); q.add(T(rbox(0.25, 0.3, 0.05, 0.07), 0, 0, 0.022), CHR, "chrome"); q.add(T(rbox(0.225, 0.275, 0.05, 0.065), 0, 0, 0.03), "#2b1f78", "soft"); q.add(T(rbox(0.16, 0.2, 0.05, 0.05), 0, 0, 0.042), "#4a37b8", "soft"); q.build(s); const m = hotMat(P.speakerDk), c = mesh(T(puff(0.105, 0.13, 0.07, 5, 8), 0, 0, 0.062), m, false); this.glow.push(m); s.add(c); s.position.set(x * 0.338, H / 2, Z + 0.03); this.body.add(s); this.sp.push(s); }
    for (let i = 0; i < NE; i++) { const m = mesh(rbox(0.031, 0.1, 0.02, 0.008), hotMat("#ffffff"), false); m.position.set((i - (NE - 1) / 2) * 0.041, H * 0.7, Z + 0.05); this.body.add(m); this.eq.push(m); }
    for (let i = 0; i < NS; i++) { const m = mesh(rbox(0.036, 0.04, 0.02, 0.01), hotMat("#ffffff"), false); m.position.set(-SLOT / 2 + 0.028 + (i * (SLOT - 0.056)) / (NS - 1), H * 0.3, Z + 0.048); this.body.add(m); this.seg.push(m); }
    const c = new Batch(0.4); c.add(puff(0.085, 0.13, 0.07, 5, 8), P.goldHi, "gloss"); c.add(T(rbox(0.05, 0.022, 0.02, 0.008), 0, 0, 0.034), P.speakerDk, "gloss"); c.build(this.cap); this.cap.position.set(0, H * 0.3, Z + 0.07); this.body.add(this.cap);
  }
  set(on: boolean, p: [number, number, number], f: number, rx = 0, rz = 0) {
    this.g.visible = on; if (!on) return; this.g.position.set(...p); this.g.rotation.set(rx, 0, rz); const v = Math.min(1.3, volAt(f)), k = v * pulseAt(f), u = Math.min(1, v / 1.1); this.body.scale.set(1 + 0.05 * k, 1 - 0.05 * k, 1 + 0.05 * k); this.sp.forEach((s) => s.scale.setScalar(1 + 0.13 * k)); this.glow.forEach((m) => m.color.set(P.speakerDk).multiplyScalar(0.62 + 0.75 * k + 0.2 * u));
    this.cap.position.x = (u - 0.5) * (SLOT - 0.05);
    const C = ["#5dff7a", "#8dff5a", "#d8ff4a", "#ffd23a", "#ffb02a", "#ff7a3a", "#ff4fa0"];
    this.eq.forEach((m, i) => { const l = Math.min(1, v * (0.45 + 0.55 * Math.abs(Math.sin(f * 0.5 + i * 1.7)))); m.scale.y = 0.22 + 0.78 * l; (m.material as THREE.MeshBasicMaterial).color.set(C[i]).multiplyScalar(0.3 + 0.9 * l); });
    this.seg.forEach((m, i) => { const l = Math.max(0, Math.min(1, u * NS - i)); (m.material as THREE.MeshBasicMaterial).color.set(C[Math.min(6, i + 1)]).multiplyScalar(0.18 + 0.95 * l); });
  }
}
