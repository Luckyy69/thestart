// OWNER: agent a (sets). THE NIGHT SKY: soft round stars, the big round cream MOON (it comes out from behind the clouds 217-236), soft far cloud cards that part. NOINK, behind everything.
import * as THREE from "three";
import { hash2, cityAt, cycSin, shotAt, BEAT } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
const V = new THREE.Vector3();
const card = (map: THREE.Texture, parent: THREE.Object3D, order: number) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; parent.add(m); return { m, mat }; };
const dir = (az: number, el: number) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return V.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };
/** the moon: [az, el, radius] in degrees seen from the lens (street: right over the roofs, between the two signs) */
export const MOON: [number, number, number] = [0, 27, 5.2];
/** 409-440 (across hard cuts): over the sleeping ear, clear of the watermark corner */
export const moonAt = (f: number): [number, number, number] => (f >= 409 && f < 440 ? [9, 18, 4.6] : MOON);
const STARS = Array.from({ length: 120 }, (_, i): [number, number, number] => [-60 + 120 * hash2(i, 1), 12 + 58 * hash2(i, 2), i % 8 === 0 ? 0.42 : 0.16 + 0.12 * hash2(i, 3)]);
const cloudTex = (v: number) => ctex("pkCloud" + v, 512, 256, (g) => { const L = Array.from({ length: 9 }, (_, i): [number, number, number] => [70 + i * 46, 150 - 40 * Math.sin((i / 8) * Math.PI) - 20 * hash2(i, v), 48 + 26 * hash2(i, v + 4) * Math.sin(((i + 0.6) / 9) * Math.PI)]); for (const [c, dy, k] of [["#5a4ac8", 14, 1], ["#8a6ae8", 0, 0.94], ["#b9a0ff", -12, 0.72]] as [string, number, number][]) { g.fillStyle = c; for (const [x, y, r] of L) { g.beginPath(); g.arc(x, y + dy, r * k, 0, 7); g.fill(); } } });
export class Sky {
  private st: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[]; private mo; private halo; private cl: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[]; g = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); const dot = ctex("pkStar", 64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 30); q.addColorStop(0, "#ffffff"); q.addColorStop(0.45, "#fff3c8"); q.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
    this.st = STARS.map(() => card(dot, this.g, -0.6)); this.halo = card(ctex("pkHalo", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 30, 128, 128, 126); q.addColorStop(0, "rgba(200,220,255,0.75)"); q.addColorStop(1, "rgba(160,190,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }), this.g, -0.5);
    this.mo = card(ctex("pkMoon", 512, 512, (g) => { g.fillStyle = "#fff1cc"; g.beginPath(); g.arc(256, 256, 244, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = "#ffdf9c"; g.beginPath(); g.arc(300, 300, 244, 0, 7); g.fill(); g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(226, 222, 226, 0, 7); g.fill(); g.fillStyle = "#ffe2a6"; for (const [x, y, r] of [[170, 190, 34], [300, 150, 22], [330, 290, 44], [210, 330, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); }), this.g, -0.4);
    this.cl = Array.from({ length: 10 }, (_, i) => card(cloudTex(i), this.g, -0.3));
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const D = 700, put = (m: THREE.Mesh, az: number, el: number, r: number, ky = 1) => { m.position.copy(cam.position).addScaledVector(dir(az, el), D); m.lookAt(cam.position); const s = D * Math.tan((r * Math.PI) / 180); m.scale.set(s, s * ky, 1); }, c = cityAt(f), cine = shotAt(f).place === "cinema";
    this.st.forEach((s, i) => { const q = STARS[i]; put(s.m, q[0], q[1], q[2] * 1.6); s.mat.opacity = 0.75 + 0.25 * cycSin(f, 0.5, hash2(i, 5)); });
    const mo = cine ? 0 : c.moon; const M = moonAt(f); put(this.mo.m, M[0], M[1], M[2]); put(this.halo.m, M[0], M[1], M[2] * 2.4); this.mo.mat.opacity = mo; this.halo.mat.opacity = 0.8 * mo; this.mo.m.visible = this.halo.m.visible = mo > 0.01;
    // the clouds slide apart (they close again far from any moment we see: a hard cut)
    this.cl.forEach((k, i) => { if (i > 5) { const j = i - 6, s2 = j % 2 ? 1 : -1; put(k.m, s2 * (20 + 6 * (j >> 1)) + 0.8 * cycSin(f, 0.25, i / 6), 47 + 13 * (j >> 1) + 4 * (j % 2), 11, 0.5); k.mat.opacity = 0.8; return; } const sd = i % 2 ? 1 : -1; put(k.m, sd * (7 + 5 * (i >> 1) + 24 * c.clouds) + 0.8 * cycSin(f, 0.25, i / 6), 22 + 6 * (i >> 1) + (i % 2) * 3, 13, 0.5); k.mat.opacity = f < BEAT.laugh ? 0.96 : 0.9; });
  }
}
