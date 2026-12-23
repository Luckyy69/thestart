// OWNER: agent a (sets). Small shared kit of the sets: vertical colour GRADIENTS baked into vertex colours, round blossoms, grass tufts, clover, bushes, and the
// soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";
import { Bat, TRS, pair } from "./pv_bat";
import { sph } from "./pv_pkit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hash2 } from "./story";

export type M4 = THREE.Matrix4;
/** place geo with mx, then bake a bottom -> top ramp c0 -> c1 (world y of the placed geo) */
export const ramp = (geo: THREE.BufferGeometry, mx: M4, c0: string, c1: string, pow = 1) => {
  const g = geo.applyMatrix4(mx); g.computeBoundingBox();
  const b = g.boundingBox as THREE.Box3, p = g.getAttribute("position"), h = Math.max(1e-4, b.max.y - b.min.y), P0 = pair(c0), P1 = pair(c1);
  ["color", "aCol2"].forEach((k, q) => { const a = new Float32Array(p.count * 3), A = new THREE.Color(P0[q]), Z = new THREE.Color(P1[q]), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { c.copy(A).lerp(Z, Math.pow(Math.min(1, Math.max(0, (p.getY(i) - b.min.y) / h)), pow)); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute(k, new THREE.BufferAttribute(a, 3)); });
  return g;
};
export const mul = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export const mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
/** a five-petal round blossom on a surface point p with outward dir n (batch fb = NOINK, so the tiny petals stay clean and bright) */
export const blossom = (fb: Bat, m: THREE.Material, p: [number, number, number], s: number, c: string) => {
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + p[0]; fb.add(sph(s * 0.62, 0, 0, 0, 1, 1, 0.4, 8), m, TRS(p[0] + Math.cos(a) * s * 0.72, p[1] + Math.sin(a) * s * 0.72, p[2]), c); }
  fb.add(sph(s * 0.48, 0, 0, 0, 1, 1, 0.6, 8), m, TRS(p[0], p[1], p[2] + s * 0.2), c === "#ffd23a" ? "#ff8a3a" : "#ffc23a");
};
/** far painted CUMULUS cards: [az, el, width] in degrees seen from the ledge (NOINK). Many round puffs, back to front, each modelled by its own light (cream rim, peach, rose, violet foot); slow drift */
export class CloudCards {
  g = new THREE.Group(); cx = 0; private m: THREE.MeshBasicMaterial[] = []; private it: { m: THREE.Mesh; x: number; k: number }[] = [];
  constructor(parent: THREE.Object3D, key: string, list: [number, number, number][], D: number, y0: number, top: string, mid: string, lo: string, deep: string, order = 0) {
    parent.add(this.g);
    list.forEach(([az, el, w], i) => {
      const v = i % 4, map = ctex(`${key}Cu${v}`, 1024, 640, (g) => {
        const H = (a: number, b: number) => hash2(a + v * 13.7, b + v * 3.1), P: [number, number, number, number][] = [], N = 34, A = new THREE.Color(top), B = new THREE.Color(mid), C = new THREE.Color(lo), E = new THREE.Color(deep), c = new THREE.Color(), hx = (o: THREE.Color) => "#" + o.getHexString();
        // the heap: towers over a broad foot; the far + high puffs first
        const tower = (u: number) => [0.42 * Math.exp(-(((u - 0.4) / 0.17) ** 2)) + 0.24 * Math.exp(-(((u - 0.72) / 0.13) ** 2)), 0.3 * Math.exp(-(((u - 0.3) / 0.13) ** 2)) + 0.44 * Math.exp(-(((u - 0.62) / 0.16) ** 2)), 0.36 * Math.exp(-(((u - 0.5) / 0.2) ** 2)) + 0.1, 0.4 * Math.exp(-(((u - 0.66) / 0.18) ** 2)) + 0.18 * Math.exp(-(((u - 0.26) / 0.12) ** 2))][v] * Math.sin(Math.PI * u) ** 0.5;
        for (let q = 0; q < N; q++) { const u = 0.1 + 0.8 * H(q, 1), lay = q / N, h = tower(u); P.push([u * 1024, 500 - h * 1024 * (1 - lay) * (0.55 + 0.5 * H(q, 2)), (52 + 62 * H(q, 3)) * (0.62 + 0.9 * h) * (1 - 0.18 * lay), lay]); }
        for (let q = 0; q < 6; q++) { const u = 0.17 + 0.66 * (q / 5); P.push([u * 1024, 506 - 16 * H(q, 7), 54 + 50 * Math.sin(Math.PI * u) * (0.6 + 0.5 * H(q, 8)), 0.95]); }
        // one silhouette, one long gradient; then every puff only lends its soft light (no balls, no beads)
        const gr0 = g.createLinearGradient(0, 120, 0, 560); gr0.addColorStop(0, hx(c.copy(A).lerp(B, 0.55))); gr0.addColorStop(0.45, hx(c.copy(B).lerp(C, 0.45))); gr0.addColorStop(0.75, hx(c.copy(C).lerp(E, 0.25))); gr0.addColorStop(1, hx(c.copy(C).lerp(E, 0.8))); g.fillStyle = gr0; g.beginPath(); for (const [x, y, r] of P) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); g.moveTo(x + r * 0.8, y); g.rect(x - r * 0.8, y, r * 1.6, Math.max(0, 520 - y)); } g.fill(); g.globalCompositeOperation = "source-atop";
        const rgba = (o: THREE.Color, al: number) => `rgba(${[o.r, o.g, o.b].map((q) => Math.round(255 * (q <= 0.0031308 ? q * 12.92 : 1.055 * Math.pow(q, 1 / 2.4) - 0.055))).join(",")},${al})`;
        for (const [x, y, r] of P) { const f = Math.max(0, Math.min(1, (y - 160) / 380)), X = x + r * 0.2, Y = y - r * 0.3; c.copy(C).lerp(E, 0.35 + 0.4 * f); const sh = g.createRadialGradient(x, y, r * 0.86, x, y, r * 1.22); sh.addColorStop(0, rgba(c, 0)); sh.addColorStop(0.2, rgba(c, 0.17)); sh.addColorStop(1, rgba(c, 0)); g.fillStyle = sh; g.beginPath(); g.arc(x, y, r * 1.22, 0, 7); g.fill(); c.copy(A).lerp(B, 0.8 * f); const li = g.createRadialGradient(X, Y, 0, X, Y, r * 1.02); li.addColorStop(0, rgba(c, 0.95 - 0.35 * f)); li.addColorStop(0.5, rgba(c, 0.55 - 0.25 * f)); li.addColorStop(1, rgba(c, 0)); g.fillStyle = li; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
        // the foot dissolves
        g.globalCompositeOperation = "destination-out"; const q = g.createLinearGradient(0, 440, 0, 570); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = q; g.fillRect(0, 440, 1024, 200);
      });
      const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), me = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.625), mat), a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, W = 2 * D * Math.tan((w * Math.PI) / 360);
      me.position.set(Math.sin(a) * D, y0 + Math.tan(e) * D, -Math.cos(a) * D); me.rotation.set(0, -a, 0); me.scale.set(W, W, 1); mat.side = THREE.DoubleSide; me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = order;
      this.g.add(me); this.m.push(mat); this.it.push({ m: me, x: me.position.x, k: 0.6 + 0.8 * hash2(i, 5) });
    });
  }
  /** sideways shift of every cloud away from the middle (m): the storm parts */
  part = 0;
  /** T = seconds (the seam-safe clock) */
  update(T: number, col: THREE.Color, op: number) { this.g.visible = op > 0.01; for (const m of this.m) { m.color.copy(col); m.opacity = op; } for (const q of this.it) q.m.position.x = q.x + 0.9 * q.k * T + this.part * (q.x - this.cx < 0 ? -1 : 1) * (0.8 + 0.5 * q.k); }
}

