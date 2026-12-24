// OWNER: lead (sets). THE MEANING: the golden picture of a waffle on one thin sheet. It peels off its board from the top right corner (a real roll-up around a cylinder), later it bends and sails like a leaf. Its ink is painted on it: one closed line on both sides.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { canvasTex } from "./wf_pkit";
import { LookDef } from "./wf_looks";
import { Stick } from "./story";
const INK = "#160c2c", N = 72;
export const BLANK_Z = 0.012;
const S = 1200;
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
/** the front: a square waffle with nine broad fields; the back: cream paper with the fields shining through */
export const meaning = (g: CanvasRenderingContext2D, back: boolean) => {
  const e = 13, R = 62; g.clearRect(0, 0, S, S); rr(g, e, e, S - 2 * e, S - 2 * e, R); const q = g.createLinearGradient(0, 0, 0, S); q.addColorStop(0, back ? "#fff6dc" : "#ffdf62"); q.addColorStop(1, back ? "#f6dfb0" : "#ffb92a"); g.fillStyle = q; g.fill();
  const m = 0.1 * S, w = 0.075 * S, a = (S - 2 * m - 2 * w) / 3; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = m + i * (a + w), y = m + j * (a + w); rr(g, x, y, a, a, 34); if (back) { g.fillStyle = "#f0cf92"; g.fill(); continue; } g.save(); g.fillStyle = "#e58a1c"; g.fill(); g.clip(); g.fillStyle = "#b85c10"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + a, y); g.lineTo(x + a - 30, y + 38); g.lineTo(x + 38, y + 38); g.lineTo(x + 38, y + a - 30); g.lineTo(x, y + a); g.fill(); g.fillStyle = "#ffb63a"; g.beginPath(); g.moveTo(x + a, y + a); g.lineTo(x, y + a); g.lineTo(x + 38, y + a - 26); g.lineTo(x + a - 26, y + a - 26); g.lineTo(x + a - 26, y + 38); g.lineTo(x + a, y); g.fill(); g.restore(); rr(g, x, y, a, a, 34); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); }
  rr(g, e, e, S - 2 * e, S - 2 * e, R); g.lineWidth = 24; g.strokeStyle = INK; g.stroke();
};
export class Sticker {
  g = new THREE.Group(); private geo: THREE.PlaneGeometry; private mats: THREE.MeshBasicMaterial[]; private ln: THREE.Mesh; private h: number;
  constructor(parent: THREE.Object3D, public q: number) {
    this.h = q / 2; this.geo = new THREE.PlaneGeometry(q, q, N, N); this.mats = [0, 1].map((b) => new THREE.MeshBasicMaterial({ map: canvasTex("wfMean" + b, S, S, (g) => { if (b) { g.translate(S, 0); g.scale(-1, 1); } meaning(g, !!b); g.setTransform(1, 0, 0, 1, 0, 0); }), side: b ? THREE.BackSide : THREE.FrontSide, fog: false, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    for (const m of this.mats) { const o = new THREE.Mesh(this.geo, m); o.layers.set(NOINK); o.frustumCulled = false; this.g.add(o); }
    const cast = new THREE.Mesh(this.geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })); cast.castShadow = true; cast.layers.set(NOINK); cast.frustumCulled = false; this.g.add(cast);
    // the ink on the bend itself
    this.ln = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false, side: THREE.DoubleSide })); this.ln.layers.set(NOINK); this.g.add(this.ln); parent.add(this.g);
  }
  set(o: Stick | null, LK: LookDef) {
    this.g.visible = !!o; if (!o) return; const h = this.h, p = this.geo.getAttribute("position") as THREE.BufferAttribute, L = o.L, R = 0.3 + 0.06 * L, ux = 0.78, uy = 0.6258; this.mats.forEach((m, i) => m.color.setRGB(...LK.sign).multiplyScalar(i ? 0.94 : 1.06));
    for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) {
      let x = (i / N - 0.5) * 2 * h, y = (0.5 - j / N) * 2 * h, z = 0; const t = L - ((h - x) * ux + (h - y) * uy); // (t = how far this point has come off, along the diagonal)
      if (t > 0) { const a = t / R, d = a < Math.PI ? R * Math.sin(a) : -(t - Math.PI * R); z = a < Math.PI ? R * (1 - Math.cos(a)) : 2 * R; x += ux * (d - t); y += uy * (d - t); }
      if (o.bend) z += o.bend * ((x * 0.9 + y * 0.35) ** 2 - 0.35 * h * h); p.setXYZ(k, x, y, z);
    }
    p.needsUpdate = true; this.g.scale.setScalar(o.s); this.g.rotation.set(o.rot[0], o.rot[1], o.rot[2], "YXZ"); this.g.position.set(o.at[0], o.at[1], o.at[2]); if (o.space === "board") { this.g.position.y += h; this.g.position.z += 0.03; }
    // the line of the fold: across the sheet where it turns over
    this.ln.visible = L > 0.5; if (this.ln.visible) { const c = (s: number): [number, number][] => { const P: [number, number][] = []; for (const [a, b] of [[[h, h], [-h, h]], [[-h, h], [-h, -h]], [[-h, -h], [h, -h]], [[h, -h], [h, h]]] as [number, number][][]) { const f = (q: number[]) => (h - q[0]) * ux + (h - q[1]) * uy - s, u = f(a), v = f(b); if (u * v < 0) { const k = u / (u - v); P.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } return P; }, s = L - (R * Math.PI) / 2, q = s > 0.02 ? c(s) : []; if (q.length < 2) { this.ln.visible = false; return; } const m = (d: [number, number]): [number, number] => [d[0] + ux * (R - (R * Math.PI) / 2), d[1] + uy * (R - (R * Math.PI) / 2)], A = m(q[0]), B = m(q[1]); this.ln.position.set((A[0] + B[0]) / 2 + ux * 0.008, (A[1] + B[1]) / 2 + uy * 0.008, R); this.ln.rotation.z = Math.atan2(B[1] - A[1], B[0] - A[0]); this.ln.scale.set(Math.hypot(B[0] - A[0], B[1] - A[1]) + 0.02, 0.034, 1); }
  }
}
