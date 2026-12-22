// OWNER: agent a (sets). THE SUN DISC (story sunDeg: degrees from the lens), the round MOON + soft round stars of the violet hill, the far cloud cards. NOINK, behind everything
// (depth-tested: the hills and the tipped E really cover them).
import * as THREE from "three";
import { BEAT, EG_PAL, HILL, sunDeg, hash2, shotAt, cycSin, smooth } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_egkit";
export const SUN_D = 230;
const V = new THREE.Vector3(), WHITE = new THREE.Color("#ffffff");
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunDeg(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
const card = (map: THREE.Texture, parent: THREE.Object3D) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return { m, mat }; };
/** az, el, radius (deg): many small round stars, every seventh a big soft one; none in the pink band at the horizon */
const STARS: [number, number, number][] = Array.from({ length: 90 }, (_, i) => [-48 + 96 * hash2(i, 1), 15 + 36 * Math.pow(hash2(i, 2), 0.8), i % 7 === 0 ? 0.62 + 0.3 * hash2(i, 3) : 0.16 + 0.26 * hash2(i, 3)]);
/** the round moon of the violet hill: az, el, radius (deg) */
export const moonAt = (_f: number): [number, number, number] => [5, 35, 3.7];   // ONE place in the sky all hill long, high above the stack: the lens finds it when it tilts up at 641
/** FAR HILLS: a ring of soft rolling silhouettes round the lens (NOINK, always behind trees + clouds, in front of the sun): el(az) in degrees; lighter along the top, hazy at the foot */
class Ridge {
  m: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, D: number, el: (az: number) => number, top: string, foot: string, bumps = 0) {
    const pos: number[] = [], col: number[] = [], idx: number[] = [], T = new THREE.Color(top), F = new THREE.Color(foot), c = new THREE.Color(), n = 620;
    for (let i = 0; i <= n; i++) { const az = -75 + (150 * i) / n, a = (az * Math.PI) / 180, e0 = el(az) + bumps * Math.pow(Math.abs(Math.sin(az * 0.9 + 1.7 * Math.sin(az * 0.21))), 0.6) * (0.45 + 0.55 * Math.abs(Math.sin(az * 0.33 + 1))); for (const [k, v] of [[1, 1], [0.985, 0.9], [0.8, 0.45], [0, 0]]) { const e = ((e0 > 0 ? e0 * k + (k === 0 ? -16 : 0) : e0) * Math.PI) / 180; pos.push(Math.sin(a) * D, Math.tan(e) * D, -Math.cos(a) * D); c.copy(F).lerp(T, v); col.push(c.r, c.g, c.b); } if (i < n) for (let j = 0; j < 3; j++) { const p = i * 4 + j, q = p + 4; idx.push(p, p + 1, q, q, p + 1, q + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); this.mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }); this.m = new THREE.Mesh(g, this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = -0.5; parent.add(this.m);
  }
  set(cam: THREE.PerspectiveCamera, col?: THREE.Color) { this.m.position.copy(cam.position); if (col) this.mat.color.copy(col); }
}
export class Sky {
  g = new THREE.Group(); private sun; private moon; private stars: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = []; private day: CloudCards; private eve: CloudCards; private low: CloudCards; private farR: Ridge[]; private hillR: Ridge[];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g);
    this.sun = card(ctex("egSun", 256, 256, (g) => { const r = g.createRadialGradient(118, 116, 0, 128, 128, 127); r.addColorStop(0, "#ffffee"); r.addColorStop(0.5, EG_PAL.sunCore); r.addColorStop(0.84, "#ffdc6a"); r.addColorStop(0.955, "#ffb446"); r.addColorStop(0.985, EG_PAL.sunRim); r.addColorStop(1, "rgba(255,154,58,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), this.g); this.sun.mat.color.setRGB(1.5, 1.35, 1.1);
    this.moon = card(ctex("egMoon", 256, 256, (g) => { const r = g.createRadialGradient(108, 100, 10, 128, 128, 124); r.addColorStop(0, "#fffbe8"); r.addColorStop(0.7, EG_PAL.moon); r.addColorStop(0.97, "#ffc69a"); r.addColorStop(1, "rgba(255,198,154,0)"); g.fillStyle = r; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); for (const [x, y, q] of [[92, 150, 17], [150, 96, 12], [160, 168, 21], [112, 88, 8]]) { g.fillStyle = "rgba(238,176,150,0.55)"; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } }), this.g); this.moon.mat.color.setRGB(1.15, 1.08, 1.0);
    const st = ctex("egStar", 64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, "#ffffff"); r.addColorStop(0.45, EG_PAL.star); r.addColorStop(0.62, "rgba(255,230,190,0.35)"); r.addColorStop(1, "rgba(255,230,190,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); for (let i = 0; i < STARS.length; i++) this.stars.push(card(st, this.g));
    this.day = new CloudCards(this.g, "egDay", [[-34, 15, 24], [5, 23, 18], [43, 14.5, 16], [64, 20, 20], [-62, 17, 24], [14, 9, 14], [24, 8.5, 12], [-20, 9.5, 13]], 200, 0, "#fff6ea", "#ffd8c0", "#f0a8b0");
    this.low = new CloudCards(this.g, "egLow", [[-19, 9.5, 26], [14, 8.2, 26], [-4, 13.5, 17], [34, 13, 24], [-38, 14, 24]], 206, HILL[1], "#ff9aa0", "#e85aa0", "#b83cae");
    this.eve = new CloudCards(this.g, "egEve", [[-15, 22, 15], [2, 31, 10], [25, 16.5, 14], [23, 29, 12], [-31, 17, 22], [31, 31, 20]], 200, HILL[1], "#ffb8a8", "#e078b8", "#9048b8");
    this.farR = [new Ridge(this.g, 222, (a) => 5.6 + 1.5 * Math.sin(a * 0.09 + 1) + 1.0 * Math.sin(a * 0.21), "#c9a6ea", "#ffc2b0"), new Ridge(this.g, 216, (a) => 3.5 + 1.3 * Math.sin(a * 0.13 + 4) + 0.6 * Math.sin(a * 0.31), "#8fa8e6", "#e8b8d8", 0.35)];
    this.hillR = [new Ridge(this.g, 222, (a) => 5.2 + 5.5 * Math.min(1, (a / 26) ** 2) + 1.3 * Math.sin(a * 0.19 + 1), "#c04cb4", "#ff8478"), new Ridge(this.g, 216, (a) => 3.0 + 5.0 * Math.min(1, (a / 24) ** 2) + 1.1 * Math.sin(a * 0.27 + 3), "#8a38ae", "#e85c96", 0.6), new Ridge(this.g, 211, (a) => 0.6 + 4.6 * Math.min(1, (a / 22) ** 2) + 0.9 * Math.sin(a * 0.33), "#54309c", "#a040a8", 1.0)];
  }
  update(f: number, cam: THREE.PerspectiveCamera, col: THREE.Color) {
    const id = shotAt(f).id, farm = id === 1 || id === 2 || id === 5, hill = id === 4, S = sunNow(f, cam.position);
    this.g.visible = farm || hill; this.sun.m.visible = farm; this.moon.m.visible = hill; const MO = moonAt(f); const face = (m: THREE.Mesh, az: number, el: number, r: number, D = SUN_D) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; m.position.set(cam.position.x + Math.sin(a) * Math.cos(e) * D, cam.position.y + Math.sin(e) * D, cam.position.z - Math.cos(a) * Math.cos(e) * D); m.quaternion.copy(cam.quaternion); m.scale.setScalar(D * Math.tan((r * Math.PI) / 180)); };
    this.sun.m.position.copy(S.p); this.sun.m.quaternion.copy(cam.quaternion); this.sun.m.scale.setScalar(S.r); this.sun.mat.opacity = f >= BEAT.drain && f < BEAT.turn ? 0.75 : 1;
    face(this.moon.m, MO[0], MO[1], MO[2]); this.moon.m.visible = hill && f > 606;
    this.stars.forEach((s, i) => { s.m.visible = hill && Math.hypot(STARS[i][0] - MO[0], STARS[i][1] - MO[1]) > 6.5; if (hill) { const q = STARS[i]; face(s.m, q[0], q[1], q[2] * (1 + 0.22 * cycSin(f, 0.5, hash2(i, 7)))); const n = V.copy(s.m.position).project(cam), wx = n.x * 0.5 + 0.5, wy = 0.5 - n.y * 0.5; s.mat.opacity = Math.max(smooth((wx - 0.45) / 0.08), smooth((wy - 0.13) / 0.05)); } });
    this.day.update(f, col, farm ? 1 : 0); this.eve.update(f, WHITE, hill ? 1 : 0); this.low.update(f, WHITE, hill ? 1 : 0);
    for (const r of this.farR) { r.m.visible = farm && !(f >= BEAT.turn && f < BEAT.cutSchool); r.set(cam, col); } for (const r of this.hillR) { r.m.visible = hill; r.set(cam); }   // (THE TURN: the low sun stands on the horizon: no hill may cut it)
  }
}
