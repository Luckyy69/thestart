// OWNER: agent a (sets). Small shared kit of the Cheese sets: vertical colour GRADIENTS baked into vertex colours, round blossoms, grass tufts, clover, bushes, and the
// soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph } from "./props_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hash2, CE_PAL as P } from "./story";

export type M4 = THREE.Matrix4;
/** place geo with mx, then bake a bottom -> top ramp c0 -> c1 (world y of the placed geo) */
export const ramp = (geo: THREE.BufferGeometry, mx: M4, c0: string, c1: string, pow = 1) => {
  const g = geo.applyMatrix4(mx); g.computeBoundingBox();
  const b = g.boundingBox as THREE.Box3, p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), h = Math.max(1e-4, b.max.y - b.min.y);
  for (let i = 0; i < p.count; i++) { c.copy(A).lerp(Z, Math.pow(Math.min(1, Math.max(0, (p.getY(i) - b.min.y) / h)), pow)); a.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
export const mul = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export const mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
/** a five-petal round blossom on a surface point p with outward dir n (batch fb = NOINK, so the tiny petals stay clean and bright) */
export const blossom = (fb: Bat, m: THREE.Material, p: [number, number, number], s: number, c: string) => {
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + p[0]; fb.add(sph(s * 0.62, 0, 0, 0, 1, 1, 0.4, 8), m, TRS(p[0] + Math.cos(a) * s * 0.72, p[1] + Math.sin(a) * s * 0.72, p[2]), c); }
  fb.add(sph(s * 0.48, 0, 0, 0, 1, 1, 0.6, 8), m, TRS(p[0], p[1], p[2] + s * 0.2), c === "#ffd23a" ? "#ff8a3a" : "#ffc23a");
};
/** a far tiny HUT: stone foot, log box, a warm window, a wide roof (unlit colours, seen as a few pixels) */
export const tinyHut = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, k: number) => {
  const r = k % 2 ? 0.35 : -0.3, M = TRS(x, y, z, r, 0, 0, s), at = (c: number, d: number, e: number, rx = 0) => new THREE.Matrix4().multiplyMatrices(M, TRS(c, d, e, 0, rx));
  b.box(m, -0.95, -0.3, -0.6, 0.95, 0.25, 0.6, "#b7a9c4", M); b.box(m, -0.9, 0.25, -0.55, 0.9, 1.0, 0.55, ["#b0603a", "#c9774a", "#9c5038"][k % 3], M); b.box(m, 0.12, 0.45, 0.5, 0.55, 0.82, 0.6, "#ffd873", M); b.box(m, -0.55, 0.25, 0.5, -0.2, 0.85, 0.6, "#5d3326", M);
  for (const q of [-1, 1]) b.rbox(m, 2.3, 0.14, 1.0, 0.05, at(0, 1.22, q * 0.38, q * 0.55), q > 0 ? "#8a7bb0" : "#6d5f96");
};
/** far painted CUMULUS cards: [az, el, width] in degrees seen from the ledge (NOINK). Many round puffs, back to front, each modelled by its own light (cream rim, peach, rose, violet foot); slow drift */
export class CloudCards {
  g = new THREE.Group(); private m: THREE.MeshBasicMaterial[] = []; private it: { m: THREE.Mesh; x: number; k: number }[] = [];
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
  /** T = seconds (the seam-safe clock) */
  update(T: number, col: THREE.Color, op: number) { this.g.visible = op > 0.01; for (const m of this.m) { m.color.copy(col); m.opacity = op; } for (const q of this.it) q.m.position.x = q.x + 0.9 * q.k * T; }
}

/** a TUFT of tapered grass blades: n thin blades fanning out of one root (normals up: they take the meadow's light), dark at the root, bright at the tip; uv.y = the height (the wind) */
export const blades = (pos: number[], col: number[], uv: number[], x: number, y: number, z: number, s: number, seed: number, n: number, lo: THREE.Color, hi: THREE.Color) => {
  const c = new THREE.Color(); for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) - 0.5 : 0, h = s * (0.7 + 0.6 * hash2(seed, i) - 0.35 * Math.abs(u)), w = 0.085 * s * (1 + 0.5 * hash2(seed, i + 4)) + 0.004, lean = (u * 0.95 + 0.35 * (hash2(seed, i + 9) - 0.5)) * h, X = x + u * 0.34 * s, Z = z + (hash2(seed, i + 13) - 0.5) * 0.3 * s, k = 0.65 + 0.35 * hash2(seed, i + 17);
    const at = (v: number, q: number): [number, number, number] => [X + lean * v * v + q * w * (1 - v * v * 0.55), y - 0.02 + h * (v - 0.12 * v * v * Math.abs(u) * 2), Z + 0.1 * h * v * v];
    const A = at(0, -1), B = at(0, 1), C = at(0.55, -0.8), D = at(0.55, 0.8), E = at(1, 0), put = (p: number[], v: number) => { pos.push(p[0], p[1], p[2]); uv.push(0.5, v); c.copy(lo).lerp(hi, Math.pow(v, 0.8) * k); col.push(c.r, c.g, c.b); };
    put(A, 0); put(B, 0); put(D, 0.55); put(A, 0); put(D, 0.55); put(C, 0.55); put(C, 0.55); put(D, 0.55); put(E, 1);
  }
};
/** a TUFT of soft round-tipped grass blades (leaf ovals leaning outward), dark at the root */
export const tuft = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, seed: number, n = 5, lo = P.grassLo, hi = P.grassHi) => {
  for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - 0.5 : 0, h = s * (0.75 + 0.45 * hash2(seed, i) - 0.5 * Math.abs(u)), g = sph(0.5, 0, 0.5, 0, 0.42, 1, 0.2, 12); b.add(ramp(g, TRS(x + u * 0.42 * s, y - 0.06 * s, z + 0.05 * s * (i % 2), 0, 0, -u * 1.1 + 0.16 * (hash2(seed, i + 9) - 0.5), [s * 0.62, h, s * 0.6]), lo, i % 2 ? hi : mixH(lo, hi, 0.65)), m); }
};
/** a three-leaf clover patch, flat on the ground */
export const clover = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, seed: number) => { for (let k = 0; k < 3; k++) { const a = seed + (k / 3) * 6.283; b.add(sph(0.075 * s, 0, 0, 0, 1, 0.4, 1, 10), m, TRS(x + Math.cos(a) * 0.085 * s, y + 0.03, z + Math.sin(a) * 0.085 * s), k ? "#3fae58" : "#57c45c"); } };
/** a low round bush of five balls, sunny on top, with a few blossoms */
export const bush = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, lo: string, hi: string, bl?: string, fb?: Bat, fm?: THREE.Material) => {
  for (const [dx, dy, dz, r] of [[-0.62, 0.2, 0, 0.36], [0.62, 0.22, 0.02, 0.38], [-0.24, 0.42, -0.05, 0.44], [0.3, 0.46, -0.04, 0.42], [0.02, 0.2, 0.2, 0.42]]) { b.add(ramp(sph(r * s, 0, 0, 0, 1.05, 0.92, 0.9, 22), TRS(x + dx * s, y + dy * s, z + dz * s), lo, hi), m); if (bl && fb && fm) for (let k = 0; k < 2; k++) { const a = -0.8 + 1.5 * hash2(k + dx * 5, x + z), e = 0.1 + 0.7 * hash2(k + dy * 7, z - x), R = r * s; blossom(fb, fm, [x + dx * s + Math.sin(a) * Math.cos(e) * R * 1.05, y + dy * s + Math.sin(e) * R * 0.92, z + dz * s + Math.cos(a) * Math.cos(e) * R * 0.92], 0.05 * s, bl); } }
};
/** a CLUMP of wild flowers: n blossoms of one colour family at different heights over a cushion of grass */
export const clump = (b: Bat, m: THREE.Material, fb: Bat, fm: THREE.Material, G: (x: number, z: number) => number, x: number, z: number, c: string, n: number, seed: number, s = 1, lo = P.grassLo, hi = P.grassHi) => {
  for (let k = 0; k < 3; k++) { const dx = (k - 1) * 0.24 * s, zz = z + 0.06 * (k % 2); tuft(fb, fm, x + dx, G(x + dx, zz), zz, (0.24 + 0.1 * hash2(seed, k)) * s, seed + k, 4, lo, hi); }
  for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, r = 0.33 * s * Math.sqrt((i + 0.4) / n), px = x + Math.cos(a) * r, pz = z + 0.12 + Math.sin(a) * r * 0.4, h = (0.17 + 0.2 * hash2(seed, i + 20) + 0.1 * (1 - r / (0.33 * s))) * s, q = (0.045 + 0.022 * hash2(seed, i + 40)) * s; blossom(fb, fm, [px, G(px, pz) + h, pz], q, i % 4 === 3 ? mixH(c, "#ffffff", 0.55) : c); }
};
