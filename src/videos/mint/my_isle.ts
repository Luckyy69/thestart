// OWNER: lead (sets). THE ISLAND TERRACE: a white-and-blue village climbs the hill on the left (flat-roofed cubes, cobalt square doors and shutters, awnings, wide bougainvillea cushions, wide clay bowls, square lanterns), the
// open sea on the right (my_far.ts). In front the long low tiled wall with one broad calm cap (the captions stand there); the penguin's white block with the bowl of mints. Everything freezes with my_mat.ts; the SNOW PILLOWS
// on the roofs, bowls and walls are their own little meshes that grow when the wave has passed them.
import * as THREE from "three";
import { Bat, TRS } from "./my_bat";
import { landMat, texMat } from "./my_mat";
import { ramp, mixH } from "./my_skit";
import { canvasTex, rbox, sph } from "./my_pkit";
import { vn } from "./my_noise";
import { NOINK } from "../bridge/ink";
import { WALL, BLOCK, BOWL, hash2, freezeAt, lampAt, smooth, hookSide, V3 } from "./story";
import { Glows } from "./my_glow";
const BLUE = ["#1f4fd8", "#2a63e8", "#1746b8", "#16a0b4"], WHITE = ["#fffaf0", "#fff4e4", "#ffeedb", "#f4f6ff", "#ffe2cc"], MAG = ["#f0287e", "#ff4f9e", "#d81e86", "#ff7ab8"];
/** THE TILES: hand-painted blue on cream, two motifs, a quiet rhythm */
export const tileTex = () => canvasTex("myTiles", 512, 512, (g) => {
  const s = 256; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.save(); g.translate(i * s + s / 2, j * s + s / 2); const k = (i + j) % 2; g.fillStyle = k ? "#f8f2e2" : "#2a58d8"; g.fillRect(-s / 2, -s / 2, s, s); const A = k ? "#2a58d8" : "#f8f2e2", B = k ? "#36b4c8" : "#ffc94a";
    for (let q = 0; q < 4; q++) { g.save(); g.rotate((q * Math.PI) / 2); g.fillStyle = A; g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(46, -44, 0, -104); g.quadraticCurveTo(-46, -44, 0, -14); g.fill(); g.fillStyle = B; g.beginPath(); g.moveTo(26, -26); g.lineTo(84, -52); g.lineTo(98, -98); g.lineTo(52, -84); g.closePath(); g.fill(); g.restore(); } g.fillStyle = B; g.fillRect(-15, -15, 30, 30); g.strokeStyle = "#b8c4e4"; g.lineWidth = 9; g.strokeRect(-s / 2, -s / 2, s, s); g.restore(); }
}, true);
export type Snow = { m: THREE.Mesh; p: V3 };
/** how much snow lies at p now (0..1), a little behind the front of the wave */
export const snowK = (id: number, f: number, p: V3) => { const z = freezeAt(id, f); if (z.r < 0) return 0; const d = Math.hypot(p[0] - z.x, 0.75 * (p[1] - 1), p[2] - z.z); return smooth((z.r / Math.max(0.4, d) - 1) / 1.6) * smooth(z.k * 1.3); };
/** a soft snow pillow w x d, h high, its foot at p (it grows from there) */
export const pillow = (parent: THREE.Object3D, list: Snow[], w: number, h: number, d: number, p: V3, seed = 1) => {
  const g = rbox(w, h, d, Math.min(h * 0.49, w * 0.3), 5); g.translate(0, h / 2, 0); const q = g.getAttribute("position"); for (let i = 0; i < q.count; i++) { const u = Math.max(0, q.getY(i) / h), n = vn((p[0] + q.getX(i)) * 2.6 + seed, (p[2] + q.getZ(i)) * 2.6 + seed); q.setY(i, q.getY(i) * (0.62 + 0.76 * n)); q.setX(i, q.getX(i) * (1 + 0.05 * (1 - u))); } g.computeVertexNormals(); const c = new Float32Array(q.count * 3).fill(1); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(g, landMat()); m.position.set(...p); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; parent.add(m); list.push({ m, p });
};
/** a wide low cushion of flowers: green leaves under round clouds of blossom */
const bougain = (b: Bat, x: number, y: number, z: number, w: number, h: number, seed: number, hang = 0) => {
  const L = landMat(), n = Math.round(9 + w * 9), H = (i: number, q: number) => hash2(i + seed * 13.7, q); const ball = (r: number, px: number, py: number, pz: number, c0: string, c1: string, sy = 0.8) => { const g = sph(r, 0, 0, 0, 1.15, sy, 0.9, 14), a = g.getAttribute("position"); for (let k = 0; k < a.count; k++) { const s = 1 + 0.2 * (vn(a.getX(k) * 9 / r * 0.1 + seed + px * 3, a.getY(k) * 9 / r * 0.1 + a.getZ(k) * 4 / r * 0.1) - 0.5); a.setXYZ(k, a.getX(k) * s, a.getY(k) * s, a.getZ(k) * s); } g.computeVertexNormals(); b.add(ramp(g, TRS(px, py, pz, H(seed, 3) * 6), c0, c1, 0.8), L); };
  for (let i = 0; i < n * 0.6; i++) { const u = H(i, 1) * 2 - 1; ball(h * (0.3 + 0.14 * H(i, 2)), x + u * w * 0.5, y + h * 0.12 - hang * H(i, 4) * 0.7, z - 0.02 - 0.06 * H(i, 5), "#1a6a4c", "#5cc04c"); }
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, k = Math.sqrt(1 - u * u * 0.9); ball(h * (0.22 + 0.16 * H(i, 6)), x + u * w * 0.52, y + h * (0.25 + 0.42 * k * H(i, 7)) - hang * H(i, 8), z + 0.05 + 0.1 * H(i, 9), i % 3 ? "#b01072" : "#c81e4e", MAG[i % 4]); }
};
type HO = { door?: boolean; awn?: number; flowers?: number; c?: number; nw?: number; lamp?: boolean };
export class Isle {
  root = new THREE.Group(); private snow: Snow[] = []; private lamps: THREE.MeshBasicMaterial[] = []; private lp: V3[] = []; private g: Glows; private bowl = new THREE.Group();
  constructor() {
    const b = new Bat(), L = landMat(), tb = new Bat(), R = this.root;
    // ---- the front wall: a tiled face, one broad plain cap
    { const W = WALL, w = W.x1 - W.x0, cx = (W.x0 + W.x1) / 2, cz = (W.z0 + W.z1) / 2, d = W.z1 - W.z0; b.add(ramp(rbox(w, 0.13, d + 0.03, 0.035, 4), TRS(cx, W.top - 0.065, cz), "#ffe6c8", "#fff6e6"), L); b.box(L, W.x0, 0, W.z0 + 0.04, W.x1, W.top - 0.1, W.z1 - 0.03, "#e8dccb"); const g = new THREE.PlaneGeometry(w, W.top - 0.13), uv = g.getAttribute("uv"), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 0.42, p.getY(i) / 0.42); tb.add(g, texMat(tileTex(), 0.05), TRS(cx, (W.top - 0.13) / 2, W.z1 - 0.022)); b.box(L, W.x0, W.top - 0.17, W.z1 - 0.03, W.x1, W.top - 0.13, W.z1 + 0.004, "#1f4fd8"); }
    // ---- the terrace: warm square slabs; the low parapet at its far edge
    b.box(L, -7, -0.4, -2.75, 6, -0.02, 0.6, "#d89a72"); for (let i = 0; i < 24; i++) for (let j = 0; j < 7; j++) b.rbox(L, 0.52, 0.04, 0.46, 0.012, TRS(-6 + i * 0.54, -0.008, -2.5 + j * 0.48), mixH("#ffd0a0", "#e8a884", hash2(i, j)), 1);
    b.add(ramp(rbox(11, 1.5, 0.3, 0.03, 3), TRS(0.4, -0.24, -2.72), "#c8c8ea", "#fff4e4"), L); b.rbox(L, 11.1, 0.07, 0.4, 0.025, TRS(0.4, 0.53, -2.72), "#fffaf0", 3); b.box(L, -5.1, 0.38, -2.565, 5.9, 0.44, -2.555, "#1f4fd8");
    // ---- the penguin's block and the bowl of mints
    { const B = BLOCK, w = B.x1 - B.x0, d = B.z1 - B.z0; b.add(ramp(rbox(w, B.top, d, 0.045, 4), TRS((B.x0 + B.x1) / 2, B.top / 2, (B.z0 + B.z1) / 2), "#c4c8ee", "#fff8ec", 0.7), L); b.rbox(L, w + 0.05, 0.085, d + 0.05, 0.03, TRS((B.x0 + B.x1) / 2, B.top - 0.0425, (B.z0 + B.z1) / 2), "#fffaf0", 4); b.box(L, B.x0 - 0.004, B.top - 0.2, B.z0, B.x1 + 0.004, B.top - 0.13, B.z1 + 0.006, "#16a0b4"); }
    { const q = new Bat(); q.lathe(L, [[0, 0.012], [0.105, 0.012], [0.115, 0], [0.13, 0.012], [0.172, 0.07], [0.186, 0.118], [0.176, 0.122], [0.16, 0.08], [0, 0.05]], TRS(0, 0, 0), 40, "#1f6fe0"); q.lathe(L, [[0.176, 0.086], [0.189, 0.106], [0.184, 0.112], [0.171, 0.09]], TRS(0, 0.001, 0), 40, "#ffd23a"); for (let i = 0; i < 17; i++) { const a = i * 2.4, r = i < 9 ? 0.115 : i < 15 ? 0.065 : 0.02, y = (i < 9 ? 0.105 : i < 15 ? 0.145 : 0.18) + 0.01 * hash2(i, 2), m = TRS(Math.cos(a) * r, y, Math.sin(a) * r, hash2(i, 3) * 3, 0.5 * (hash2(i, 4) - 0.5), 0.6 * (hash2(i, 5) - 0.5)); q.add(rbox(0.082, 0.034, 0.082, 0.015, 3), L, m, "#fbfffa"); q.add(rbox(0.05, 0.037, 0.05, 0.012, 2), L, m, "#17b26a"); } q.build(this.bowl, true); this.bowl.position.set(...BOWL); R.add(this.bowl); }
    // ---- bowls + cushions + lanterns on the terrace
    const pot = (x: number, y: number, z: number, r: number, c: string) => { b.lathe(L, [[0, 0], [0.62 * r, 0], [0.92 * r, 0.3 * r], [1.0 * r, 0.62 * r], [1.06 * r, 0.66 * r], [1.06 * r, 0.74 * r], [0.9 * r, 0.74 * r], [0.86 * r, 0.6 * r], [0, 0.56 * r]], TRS(x, y, z), 30, c); };
    pot(-1.18, 0.565, -2.72, 0.3, "#d8683c"); bougain(b, -1.18, 0.74, -2.7, 0.62, 0.42, 3); pot(1.05, 0.565, -2.74, 0.26, "#1f8fb0"); bougain(b, 1.05, 0.72, -2.72, 0.5, 0.3, 5); pillow(R, this.snow, 0.7, 0.14, 0.4, [-1.18, 1.02, -2.7], 3); pillow(R, this.snow, 0.56, 0.12, 0.36, [1.05, 0.93, -2.72], 5);
    const lamp = (x: number, y: number, z: number, s: number) => { b.rbox(L, s, s * 0.14, s, 0.012, TRS(x, y + s * 0.07, z), "#1b3f9c"); b.rbox(L, s * 1.08, s * 0.16, s * 1.08, 0.012, TRS(x, y + s * 0.9, z), "#1b3f9c"); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(L, x + sx * s * 0.43 - s * 0.05, y, z + sz * s * 0.43 - s * 0.05, x + sx * s * 0.43 + s * 0.05, y + s * 0.88, z + sz * s * 0.43 + s * 0.05, "#1b3f9c"); const m = new THREE.MeshBasicMaterial({ color: "#ffe6bc", fog: false }); this.lamps.push(m); this.lp.push([x, y + s * 0.5, z]); const q = new THREE.Mesh(rbox(s * 0.74, s * 0.72, s * 0.74, 0.01, 2), m); q.position.set(x, y + s * 0.48, z); q.frustumCulled = false; q.layers.set(NOINK); R.add(q); };
    lamp(-0.62, 0.565, -2.7, 0.24); lamp(0.52, 0.565, -2.7, 0.22); lamp(1.95, 0.565, -2.7, 0.24); lamp(-1.95, 0.565, -2.7, 0.22);
    for (const [x, w] of [[-0.05, 0.9], [1.7, 1.1], [-2.4, 0.9], [2.9, 1.0]]) pillow(R, this.snow, w, 0.1, 0.42, [x, 0.56, -2.72], w * 7); pillow(R, this.snow, 0.4, 0.07, 0.3, [1.56, BLOCK.top, -1.5], 4); pillow(R, this.snow, 0.42, 0.08, 0.5, [-1.7, WALL.top - 0.005, 0.66], 8);
    // ---- THE VILLAGE. A house = a flat-roofed cube: its top edge at (y1), its foot hidden behind the row in front
    const house = (x: number, z: number, w: number, y1: number, d: number, sd: number, o: HO = {}) => {
      const s = Math.max(0.5, Math.min(1.6, w / 1.4)), y0 = -5.4, c = WHITE[(o.c ?? Math.floor(hash2(sd, 1) * 5)) % 5], fz = z + d / 2; b.add(ramp(rbox(w, y1 - y0, d, 0.05 * s, 3), TRS(x, (y0 + y1) / 2, z), mixH(c, "#8fa4e8", 0.5), c, 0.5), L); b.rbox(L, w + 0.09 * s, 0.13 * s, d + 0.09 * s, 0.035 * s, TRS(x, y1 - 0.02, z), "#fffdf6", 3); pillow(R, this.snow, w * 0.98, 0.26 * s, d * 0.96, [x, y1 + 0.03, z], sd);
      const rb = (a: number, h: number, e: number, r: number, m: THREE.Matrix4, q: string) => (z > -7 ? b.rbox(L, a, h, e, r, m, q, 1) : b.add(new THREE.BoxGeometry(a, h, e), L, m, q));
      const shut = (px: number, py: number, k: number, cb: string) => { rb(0.36 * k, 0.4 * k, 0.05, 0.012, TRS(px, py, fz), "#fff1dc"); b.box(L, px - 0.14 * k, py - 0.16 * k, fz + 0.02, px + 0.14 * k, py + 0.16 * k, fz + 0.032, "#2b3f86"); b.box(L, px - 0.145 * k, py - 0.012 * k, fz + 0.03, px + 0.145 * k, py + 0.012 * k, fz + 0.042, "#fff1dc"); for (const q of [-1, 1]) { rb(0.17 * k, 0.4 * k, 0.045, 0.01, TRS(px + q * 0.27 * k, py, fz + 0.03), cb); for (let j = 0; j < 4; j++) b.box(L, px + q * 0.27 * k - 0.06 * k, py - 0.14 * k + j * 0.085 * k, fz + 0.052, px + q * 0.27 * k + 0.06 * k, py - 0.11 * k + j * 0.085 * k, fz + 0.056, mixH(cb, "#ffffff", 0.28)); } };
      const cb = BLUE[Math.floor(hash2(sd, 2) * 4)], n = o.nw ?? Math.max(1, Math.round(w / (0.95 * s))); for (let r = 0; r < (z > -7 ? 3 : 2); r++) for (let i = 0; i < n; i++) { const px = x + ((i + 0.5) / n - 0.5) * w * 0.94, py = y1 - (0.52 + r * 0.82) * s; if (o.door && r === 0 && i === 0) { rb(0.56 * s, 0.66 * s, 0.05, 0.015, TRS(px, py - 0.06 * s, fz + 0.005), "#ffe0b8"); rb(0.44 * s, 0.58 * s, 0.05, 0.012, TRS(px, py - 0.08 * s, fz + 0.02), cb); for (const [ax, ay] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) rb(0.16 * s, 0.2 * s, 0.03, 0.008, TRS(px + ax * 0.1 * s, py - 0.08 * s + ay * 0.13 * s, fz + 0.04), mixH(cb, "#ffffff", 0.18)); } else if (hash2(sd * 3 + i, r + 5) > 0.16) shut(px, py, s * 0.98, cb); }
      if (o.awn) { const aw = w * 0.86, ay = y1 - 0.2 * s, st = 7; for (let i = 0; i < st; i++) b.rbox(L, aw / st + 0.002, 0.035, 0.52 * s, 0.01, TRS(x - aw / 2 + (i + 0.5) * (aw / st), ay, fz + 0.24 * s, 0, 0.42), i % 2 ? "#fff8ea" : o.awn === 1 ? "#ff7a48" : "#ffc23a", 1); }
      if (o.flowers) bougain(b, x + (hash2(sd, 6) - 0.5) * w * 0.4, y1 + 0.02, fz - 0.08, w * o.flowers, 0.42 * s, sd, 0.26 * s); if (o.lamp) lamp(x + w * 0.36, y1 + 0.05, fz - 0.14, 0.24 * s);
    };
    // the crest of the hill: el (deg above the eye) over u (-1 = the left edge of the hook's picture, +1 = the right edge)
    const EY = 1.5, CZ = 2.9, crest = (u: number) => (u < -0.75 ? 17 : u < 0.18 ? 17 - 15.5 * smooth((u + 0.75) / 0.93) : 1.5 - 4 * (u - 0.18)); let sd = 20;
    const rows: [number, number, number][] = [[-4.3, 0.24, 0.52], [-6.4, 0.42, 0.44], [-8.9, 0.6, 0.38], [-12, 0.76, 0.32], [-16, 0.9, 0.27], [-21, 1.02, 0.23], [-27, 1.12, 0.19]];
    rows.forEach(([z, k, du], j) => { const D = CZ - z; for (let u = -2.1 + 0.13 * (j % 3); u < (j < 2 ? -0.18 : 0.02 + 0.05 * j); u += du * (0.9 + 0.35 * hash2(sd, 8))) { const el = crest(u) * k + (hash2(sd, 9) - 0.45) * (j < 2 ? 1.8 : 2.2), w = du * 0.205 * D * (0.86 + 0.24 * hash2(sd, 10)), y1 = EY + Math.tan((el * Math.PI) / 180) * D; house(u * 0.205 * D, z - 0.5 * hash2(sd, 11), w, y1, 1.6 + 0.14 * D, sd, { door: hash2(sd, 12) > 0.72, awn: j > 0 && hash2(sd, 13) > 0.72 ? (sd % 2 ? 1 : 2) : 0, flowers: hash2(sd, 14) > 0.52 ? 0.55 + 0.4 * hash2(sd, 15) : 0, lamp: j < 3 && hash2(sd, 16) > 0.6 }); sd++; } });
    // the slope between the last houses and the sea: wide green + stone terraces
    for (const [x, y, z, w] of [[0.5, -0.6, -13, 3.2], [2.2, -1.6, -16, 4], [3.8, -2.6, -20, 5.5], [0.9, -1.7, -9.5, 3], [2.5, -2.7, -11.5, 3.4]] as number[][]) { b.add(ramp(rbox(w, 3.6, 3, 0.12, 3), TRS(x, y - 1.8, z), "#b0a0d0", "#ffe6c4", 0.6), L); bougain(b, x, y + 0.02, z + 1.25, w * 0.85, 0.7, w * 3.1, 0.2); pillow(R, this.snow, w * 0.9, 0.3, 1.6, [x, y + 0.16, z + 0.9], w); }
    b.build(R, true); tb.build(R, true); this.g = new Glows(R, this.lp.map((p) => ({ p: new THREE.Vector3(...p), s: 1.5, bias: 0.25 })), 0.3, true);
  }
  update(id: number, f: number) {
    for (const s of this.snow) { const k = snowK(id, f, s.p); s.m.visible = k > 0.03; s.m.scale.set(0.86 + 0.14 * k, Math.max(0.02, k), 0.9 + 0.1 * k); }
    const off = new THREE.Color("#e8dcc8"), on = new THREE.Color("#ffd873").multiplyScalar(1.35), A = new THREE.Color("#ffa53a"), ice = !hookSide(f) && id === 3; this.lamps.forEach((m, i) => { const k = ice ? lampAt(i, f) : 0; m.color.copy(off).lerp(on, Math.min(1, k)); this.g.col(i, A, 0.62 * k); }); this.g.commit(ice);
  }
}
