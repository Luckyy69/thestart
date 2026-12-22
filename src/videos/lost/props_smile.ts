// OWNER: agent b (props). THE SMILEY'S LIGHT-UP (story smileAt), on top of the real ponds + flower bed (agent a):
//   EYES 701-706: a deep, sparkling blue eye painted over each pond (big soft highlights, twinkling round glints) + a cyan rim and halo on its stones.
//   THE WINK 710-718: the right eye closes like a cartoon eye: a golden lid, and the water narrows to one fat happy bow; it springs open again with one small settle.
//   MOUTH 701-708: extra blossoms open from the middle outwards: a thick smile with a petal edge and round ends, light pink on top, deep red below, in a soft rosy glow. Two rosy cheeks.
//   703: one soft warm flare over the whole circle.
import * as THREE from "three";
import { canvasTex, Dyn, hsh as h2 } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { PONDS, MOUTH, RING_C, terrAt, smooth, smileAt, BEAT, k1 } from "./story";

const UP = new THREE.Vector3(0, 1, 0), S = 640, E0 = 262;
type G2 = CanvasRenderingContext2D;
/** one eye: w = 0 open .. 1 shut (the wink). Canvas up = north. E0 = the eye's radius in px, centre S / 2 */
const drawEye = (g: G2, w: number, f: number) => {
  const c = S / 2, n = 48, arch = (x: number) => -0.42 * (1 - x * x) + 0.16, up: [number, number][] = [], lo: [number, number][] = [], k = smooth(w), W = 0.84 + 0.16 * (1 - k);
  for (let i = 0; i <= n; i++) { const x = -1 + (2 * i) / n, r = Math.sqrt(Math.max(0, 1 - x * x)), t = 0.2 * Math.pow(r, 0.6); up.push([c + x * W * E0, c + E0 * (-r * (1 - k) + (arch(x) - t) * k)]); lo.push([c + x * W * E0, c + E0 * (r * (1 - k) + (arch(x) + t) * k)]); }
  const path = () => { g.beginPath(); up.forEach((p) => g.lineTo(...p)); lo.slice().reverse().forEach((p) => g.lineTo(...p)); g.closePath(); };
  if (w > 0.01) { g.save(); g.globalAlpha = smooth(w / 0.25); g.beginPath(); g.arc(c, c, E0 * 1.0, 0, 7); g.clip(); const q = g.createRadialGradient(c - 60, c - 90, 20, c, c, E0); q.addColorStop(0, "#ffd45a"); q.addColorStop(0.7, "#f9a828"); q.addColorStop(1, "#d8741c"); g.fillStyle = q; g.fillRect(0, 0, S, S); g.restore(); }
  g.save(); path(); g.clip(); const q = g.createRadialGradient(c, c - 0.12 * E0, 0.1 * E0, c, c, E0 * 1.02); q.addColorStop(0, "#0a2a8a"); q.addColorStop(0.42, "#0f4fd0"); q.addColorStop(0.72, "#1f93ff"); q.addColorStop(0.92, "#4fe0ff"); q.addColorStop(1, "#a8f8ff"); g.fillStyle = q; g.fillRect(0, 0, S, S);
  if (k > 0) { g.globalAlpha = k; g.fillStyle = "#1238a8"; g.fillRect(0, 0, S, S); g.globalAlpha = 1; }
  const o = 1 - smooth(k * 1.8); g.globalAlpha = o; const b = g.createRadialGradient(c, c + 0.72 * E0, 0, c, c + 0.72 * E0, 0.62 * E0); b.addColorStop(0, "rgba(150,255,255,0.95)"); b.addColorStop(1, "rgba(80,220,255,0)"); g.fillStyle = b; g.fillRect(0, 0, S, S);
  const dot = (x: number, y: number, r: number, a: number) => { g.globalAlpha = o * a; g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(c + x * E0, c + y * E0, r * E0 * 1.08, r * E0, -0.5, 0, 7); g.fill(); };
  dot(-0.3, -0.36, 0.27, 1); dot(0.34, 0.3, 0.13, 0.95); [[0.42, -0.42, 0.055], [-0.55, 0.22, 0.05], [0.02, 0.62, 0.06], [0.66, -0.04, 0.045], [-0.2, 0.42, 0.04]].forEach(([x, y, r], i) => { const s = 0.5 + 0.5 * Math.sin(f * 0.62 + i * 2.1); dot(x, y, r * (0.45 + 0.75 * s), 0.55 + 0.45 * s); }); g.restore();
  path(); g.lineJoin = "round"; g.strokeStyle = "#0c1f6e"; g.lineWidth = 0.1 * E0; g.stroke(); g.strokeStyle = "#c8fbff"; g.lineWidth = 0.045 * E0 * (1 - k); if (k < 0.99) g.stroke();
};
export class Smile {
  g = new THREE.Group(); private eyes: { g: THREE.Group; tex: Dyn; mat: THREE.MeshBasicMaterial; halo: THREE.MeshBasicMaterial }[] = []; private fl: THREE.InstancedMesh; private dk: THREE.InstancedMesh; private F: { x: number; z: number; y: number; s: number; r: number; t: number }[] = [];
  private band: THREE.MeshBasicMaterial; private cheeks: THREE.MeshBasicMaterial; private flare: THREE.MeshBasicMaterial; private o = new THREE.Object3D();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); const plane = (w: number) => new THREE.PlaneGeometry(w, w).rotateX(-Math.PI / 2), basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, ...o });
    const add = (geo: THREE.BufferGeometry, m: THREE.Material, order: number, p: THREE.Object3D = this.g) => { const q = new THREE.Mesh(geo, m); q.layers.set(NOINK); q.frustumCulled = false; q.renderOrder = order; p.add(q); return q; };
    const lay = (o: THREE.Object3D, x: number, z: number, dy: number) => { o.position.set(x, terrAt(x, z) + dy, z); o.quaternion.setFromUnitVectors(UP, new THREE.Vector3((terrAt(x - 1, z) - terrAt(x + 1, z)) / 2, 1, (terrAt(x, z - 1) - terrAt(x, z + 1)) / 2).normalize()); };
    const ring = canvasTex("loEyeHalo", 256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 127); for (const [s, a] of [[0, 0], [0.42, 0], [0.5, 0.85], [0.56, 0.8], [0.68, 0.32], [0.84, 0.08], [1, 0]]) r.addColorStop(s, `rgba(255,255,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
    const soft = canvasTex("loSoftDisc", 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 63); for (const [s, a] of [[0, 1], [0.4, 0.72], [0.75, 0.2], [1, 0]]) r.addColorStop(s, `rgba(255,255,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    for (const [x, z, r] of PONDS) { const e = new THREE.Group(); lay(e, x, z, 0.5); this.g.add(e); const halo = basic({ map: ring, color: new THREE.Color("#4ae4ff"), blending: THREE.AdditiveBlending }), tex = new Dyn(S, S), mat = basic({ map: tex.tex }); add(plane((2 * r) / 0.5), halo, 8, e); add(plane((r * 1.04 * S) / E0), mat, 9, e).position.y = 0.05; this.eyes.push({ g: e, tex, mat, halo }); }
    // THE MOUTH: rows of blossoms on the bed's arc, thicker in the middle, a round cap at each end
    const A = (MOUTH.a * Math.PI) / 180, L = A * MOUTH.r, hw = (s: number) => { const d = Math.abs(s) - L; return d > 0 ? Math.sqrt(Math.max(0, 1.02 - d * d)) : 1.0 + 0.28 * Math.pow(1 - (s / L) ** 2, 0.8); };
    let i = 0; for (let s = -L - 0.8; s <= L + 0.8; s += 0.43) for (let v = -2.1; v <= 1.7; v += 0.43) { i++; const S1 = s + 0.34 * (h2(i, 1) - 0.5), V1 = v + 0.34 * (h2(i, 2) - 0.5); const mid = Math.pow(Math.max(0, 1 - (S1 / L) ** 2), 0.8); if (V1 > hw(S1) || V1 < -hw(S1) - 0.55 * mid) continue; const a = S1 / MOUTH.r, R = MOUTH.r + V1, x = MOUTH.x + R * Math.sin(a), z = MOUTH.z + R * Math.cos(a); this.F.push({ x, z, y: 0.55 + 0.25 * h2(i, 3), s: 0.4 + 0.13 * h2(i, 4), r: 6.28 * h2(i, 5), t: 700.4 + 2.5 * Math.min(1, Math.abs(S1) / L) + 0.8 * h2(i, 6) }); }
    // one blossom: a five-petalled rosette (vertex colours: dark heart, light tips) + a small gold middle; vertex colour x instance colour
    const P: number[] = [0, 0.1, 0], C: number[] = [0.55, 0.4, 0.45], I: number[] = [], n = 40; for (let k = 0; k <= n; k++) { const a = (k / n) * 6.28318, r = 0.7 + 0.3 * Math.pow(Math.abs(Math.cos(a * 2.5)), 0.7); P.push(0.55 * r * Math.cos(a), 0.07, 0.55 * r * Math.sin(a), r * Math.cos(a), 0, r * Math.sin(a)); const t = Math.pow(Math.abs(Math.cos(a * 2.5)), 1.4); C.push(0.72 + 0.2 * t, 0.62 + 0.3 * t, 0.68 + 0.26 * t, 0.86 + 0.2 * t, 0.78 + 0.4 * t, 0.82 + 0.34 * t); if (k < n) { const b = 1 + 2 * k; I.push(0, b + 2, b, b, b + 2, b + 1, b + 1, b + 2, b + 3); } }
    { const b = P.length / 3; P.push(0, 0.16, 0); C.push(3, 6, 1.4); for (let k = 0; k <= 12; k++) { const a = (k / 12) * 6.28318; P.push(0.24 * Math.cos(a), 0.15, 0.24 * Math.sin(a)); C.push(2.4, 3.6, 0.8); if (k < 12) I.push(b, b + 2 + k, b + 1 + k); } }
    const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); fg.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); fg.setIndex(I);
    const mk = (m: THREE.Material, order: number) => { const q = new THREE.InstancedMesh(fg, m, this.F.length); q.layers.set(NOINK); q.frustumCulled = false; q.renderOrder = order; this.g.add(q); return q; };
    this.dk = mk(new THREE.MeshBasicMaterial({ color: "#6a0a34", fog: false, toneMapped: false, side: THREE.DoubleSide }), 0); this.fl = mk(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false, side: THREE.DoubleSide }), 0);
    const c = new THREE.Color(), hi = new THREE.Color("#ff6f92"), mid = new THREE.Color("#ff2450"), low = new THREE.Color("#cf0f42"); this.F.forEach((q, k) => { const v = (Math.hypot(q.x - MOUTH.x, q.z - MOUTH.z) - MOUTH.r) / 2.6 + 1.5 * (h2(k, 9) - 0.5); c.copy(mid).lerp(v < 0 ? hi : low, Math.min(1, Math.abs(v) * 1.25)); this.fl.setColorAt(k, c); });
    // the soft rosy glow round the mouth
    const pos: number[] = [], uv: number[] = [], ix: number[] = [], m = 80, A2 = A * 1.3; for (let k = 0; k <= m; k++) for (const s of [-1, 1]) { const a = -A2 + (2 * A2 * k) / m, r = MOUTH.r + s * 3, x = MOUTH.x + r * Math.sin(a), z = MOUTH.z + r * Math.cos(a); pos.push(x, terrAt(x, z) + 0.4, z); uv.push(k / m, s * 0.5 + 0.5); if (k < m && s < 0) { const b = k * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); bg.setIndex(ix);
    const bt = canvasTex("loMouthGlow", 256, 64, (q) => { const im = q.createImageData(256, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 256; x++) { const v = Math.abs((y / 63) * 2 - 1), e = Math.max(0, (Math.abs((x / 255) * 2 - 1) - 0.72) / 0.28), d = Math.hypot(v, e); im.data.set([255, 255, 255, 255 * smooth(1 - d)], (y * 256 + x) * 4); } q.putImageData(im, 0, 0); });
    this.band = basic({ map: bt, color: new THREE.Color("#ff3a5e"), blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); add(bg, this.band, 3);
    this.cheeks = basic({ map: soft, color: new THREE.Color("#ff5a78") }); for (const s of [-1, 1]) { const o = add(plane(4), this.cheeks, 3); lay(o, s * 8.6, -12.9, 0.7); }
    this.flare = basic({ map: soft, color: new THREE.Color("#ffc05a"), blending: THREE.AdditiveBlending }); { const o = add(plane(40), this.flare, 3); lay(o, RING_C[0], RING_C[1], 0.9); }
  }
  update(f: number) {
    this.g.visible = f >= 696 && f < BEAT.cutEnd; if (!this.g.visible) return; const q = smileAt(f), w = q.wink;
    // the wink's spring: a small squash as the lid shuts, one small pop as it opens (still again by 721)
    const pop = f > 716.5 ? 0.09 * Math.sin(Math.min(1, (f - 716.5) / 4.5) * Math.PI) : 0;
    this.eyes.forEach((e, i) => { const k = Math.min(1, q.eyes), ww = i ? w : 0; e.g.visible = k > 0.01; if (!e.g.visible) return; e.tex.set(`${ww.toFixed(3)}|${f}`, (g) => drawEye(g, ww, f)); e.mat.opacity = smooth(k * 1.3); e.halo.opacity = 0.62 * q.eyes * (1 - 0.65 * ww); const s = 0.86 + 0.14 * q.eyes; e.g.scale.set(s * (1 + (i ? 0.06 * w + pop : 0)), 1, s * (1 + (i ? pop - 0.05 * w : 0))); });
    const o = this.o; this.F.forEach((b, k) => { const u = f - b.t, s = u <= 0 ? 0 : u >= 4.4 ? 1 : k1(u, [[0, 0], [2.3, 1.16], [4.4, 1]]); o.position.set(b.x, terrAt(b.x, b.z) + b.y, b.z); o.rotation.set(0, b.r + 0.5 * (1 - Math.min(1, u / 5)), 0); o.scale.setScalar(Math.max(1e-4, b.s * s)); o.updateMatrix(); this.fl.setMatrixAt(k, o.matrix); o.position.y -= 0.32; o.scale.multiplyScalar(1.32); o.updateMatrix(); this.dk.setMatrixAt(k, o.matrix); }); this.fl.instanceMatrix.needsUpdate = this.dk.instanceMatrix.needsUpdate = true;
    this.band.opacity = 0.2 * q.mouth; this.cheeks.opacity = 0.85 * Math.min(1, q.mouth); this.flare.opacity = k1(f, [[698, 0], [703, 0.27], [711, 0.06]]);
  }
}
