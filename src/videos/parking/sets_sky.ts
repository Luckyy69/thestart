// OWNER: agent a (sets). THE NIGHT SKY: soft round stars, the big round cream MOON (it comes out from behind the clouds 217-236), soft far cloud cards that part. NOINK, behind everything.
import * as THREE from "three";
import { hash2, cityAt, cycSin, shotAt, smooth, glide, BEAT, LIFT } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
const V = new THREE.Vector3();
const card = (map: THREE.Texture, parent: THREE.Object3D, order: number) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; parent.add(m); return { m, mat }; };
const dir = (az: number, el: number) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return V.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };
/** the moon: [az, el, radius] in degrees seen from the lens (street: right over the roofs, between the two signs) */
export const MOON: [number, number, number] = [0, 21, 4.9];
/** 409-440 (across hard cuts): over the sleeping ear, clear of the watermark corner */
export const moonAt = (f: number): [number, number, number] => (f >= 409 && f < 440 ? [9, 18, 4.6] : MOON);
const STARS = Array.from({ length: 190 }, (_, i): [number, number, number] => [-60 + 120 * hash2(i, 1), 10 + 60 * hash2(i, 2), i % 9 === 0 ? 0.4 : 0.1 + 0.14 * hash2(i, 3)]);
/** a broad cloud: soft round domes over one flat base; three painted tones, moon-white on top, warm city glow underneath */
const cloudTex = (v: number) => ctex("pkCloudC" + v, 1024, 512, (g) => {
  const n = 8, D = Array.from({ length: n }, (_, i): [number, number, number] => { const u = i / (n - 1), a = Math.sin(Math.PI * (0.1 + 0.8 * u)), r = 52 + 92 * a * (0.7 + 0.5 * hash2(i, v)); return [130 + u * 764, 400 - r * 0.8 - 60 * a * hash2(i, v + 9), r]; });
  const all = (dx: number, dy: number, k: number) => { g.beginPath(); for (const [x, y, r] of D) { g.moveTo(x + dx + r * k, y + dy); g.arc(x + dx, y + dy, r * k, 0, 7); } g.fill(); };
  g.fillStyle = "#5a46c0"; all(0, 0, 1); g.beginPath(); g.roundRect(70, 322, 884, 92, 46); g.fill(); g.globalCompositeOperation = "source-atop"; g.filter = "blur(5px)";
  g.fillStyle = "#7f66e0"; all(-10, -26, 0.98); g.fillStyle = "#a78cf6"; all(-22, -58, 0.86); g.fillStyle = "#d2bfff"; all(-34, -88, 0.68); const q = g.createLinearGradient(0, 330, 0, 414); q.addColorStop(0, "rgba(232,80,170,0)"); q.addColorStop(1, "rgba(232,80,170,0.55)"); g.filter = "none"; g.fillStyle = q; g.fillRect(0, 300, 1024, 212); g.globalCompositeOperation = "source-over";
});
export class Sky {
  private st: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[]; private mo; private halo; private cl: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[]; g = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); const dot = ctex("pkStar", 64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 30); q.addColorStop(0, "#ffffff"); q.addColorStop(0.45, "#fff3c8"); q.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
    this.st = STARS.map(() => card(dot, this.g, -0.6)); this.halo = card(ctex("pkHalo", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 30, 128, 128, 126); q.addColorStop(0, "rgba(200,220,255,0.75)"); q.addColorStop(1, "rgba(160,190,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }), this.g, -0.5);
    this.mo = card(ctex("pkMoon", 512, 512, (g) => { g.fillStyle = "#fff1cc"; g.beginPath(); g.arc(256, 256, 244, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = "#ffdf9c"; g.beginPath(); g.arc(300, 300, 244, 0, 7); g.fill(); g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(226, 222, 226, 0, 7); g.fill(); g.fillStyle = "#ffe2a6"; for (const [x, y, r] of [[170, 190, 34], [300, 150, 22], [330, 290, 44], [210, 330, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); }), this.g, -0.4);
    this.cl = Array.from({ length: 10 }, (_, i) => card(cloudTex(i), this.g, -0.3));
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const D = 700, put = (m: THREE.Mesh, az: number, el: number, r: number, ky = 1) => { m.position.copy(cam.position).addScaledVector(dir(az, el), D); m.quaternion.copy(cam.quaternion); const s = D * Math.tan((r * Math.PI) / 180); m.scale.set(s, s * ky, 1); }, c = cityAt(f), cine = shotAt(f).place === "cinema";
    this.st.forEach((s, i) => { const q = STARS[i]; put(s.m, q[0], q[1], q[2] * 1.6); s.mat.opacity = 0.75 + 0.25 * cycSin(f, 0.5, hash2(i, 5)); });
    const mo = cine ? 0 : c.moon; const M = moonAt(f); put(this.mo.m, M[0], M[1], M[2]); put(this.halo.m, M[0], M[1], M[2] * 2.4);
    // 215-256, one shot: the moon comes out over the ear sign (where all of them look) and stays in the picture while the lens rises: it is led in SCREEN space and lands on its true place at 254
    const lift = f >= 215 && f < 256, scr = (m: THREE.Mesh, x: number, y: number, r: number, ky: number) => { V.set(2 * x - 1, 1 - 2 * y, 0.5).unproject(cam).sub(cam.position).normalize(); m.position.copy(cam.position).addScaledVector(V, D); m.quaternion.copy(cam.quaternion); const s = D * Math.tan((r * Math.PI) / 180); m.scale.set(s, s * ky, 1); };
    if (lift) { V.copy(this.mo.m.position).project(cam); const u = glide((f - LIFT[0]) / (LIFT[1] - LIFT[0])), x = 0.79 + (V.x * 0.5 + 0.5 - 0.79) * u, y = 0.075 + (0.5 - 0.5 * V.y - 0.075) * u, r2 = 4.2 + (M[2] - 4.2) * u; scr(this.mo.m, x, y, r2, 1); scr(this.halo.m, x, y, r2 * 2.4, 1); } this.mo.mat.opacity = mo; this.halo.mat.opacity = 0.8 * mo; this.mo.m.visible = this.halo.m.visible = mo > 0.01;
    // the clouds slide apart (they close again far from any moment we see: a hard cut)
    this.cl.forEach((k, i) => { if (cine && i < 3) { put(k.m, [13, -17, -2][i] + 0.6 * cycSin(f, 0.25, i / 3), [22.5, 17, 30][i], [8.5, 9, 10][i], 0.5); k.mat.opacity = 0.92; return; } if (lift && i > 7) { const e = smooth((f - 216) / 18), s2 = i === 8 ? -1 : 1; scr(k.m, 0.79 + s2 * (0.05 + 0.62 * e), 0.06 + (i === 8 ? 0.02 : 0) - 0.5 * smooth((f - 226) / 24), 14, 0.5); k.mat.opacity = 1; return; } if (i > 5) { const j = i - 6, s2 = j % 2 ? 1 : -1; put(k.m, s2 * (20 + 6 * (j >> 1)) + 0.8 * cycSin(f, 0.25, i / 6), 47 + 13 * (j >> 1) + 4 * (j % 2), 11, 0.5); k.mat.opacity = 0.8; return; } const sd = i % 2 ? 1 : -1; put(k.m, sd * (7 + 5 * (i >> 1) + 24 * c.clouds) + 0.8 * cycSin(f, 0.25, i / 6), 22 + 6 * (i >> 1) + (i % 2) * 3, 13, 0.5); k.mat.opacity = f < BEAT.laugh ? 0.96 : 0.9; });
  }
}
