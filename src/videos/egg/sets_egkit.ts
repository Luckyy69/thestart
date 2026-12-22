// OWNER: agent a (sets). Small shared kit of the Egg sets: vertical colour GRADIENTS baked into vertex colours, round trees, round blossoms, SUNFLOWERS, a round background hen, and the
// soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph, cylY } from "./props_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hash2, EG_PAL as P } from "./story";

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
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + p[0]; fb.add(sph(s * 0.62, 0, 0, 0, 1, 1, 0.4, 12), m, TRS(p[0] + Math.cos(a) * s * 0.72, p[1] + Math.sin(a) * s * 0.72, p[2]), c); }
  fb.add(sph(s * 0.48, 0, 0, 0, 1, 1, 0.6, 12), m, TRS(p[0], p[1], p[2] + s * 0.2), c === "#ffd23a" ? "#ff8a3a" : "#ffc23a");
};
/** a round tree: fat short trunk, a crown of six balls (deep below, sunny on top), a few round blossoms */
export const tree = (b: Bat, m: THREE.Material, x: number, z: number, s: number, lo: string, hi: string, bl?: string, fb?: Bat, fm?: THREE.Material, trunk = "#8a4c34", y0 = 0) => {
  b.add(ramp(cylY(0.24 * s, 1.2 * s, 0, 0.6 * s, 0, 20, 0.18 * s), TRS(x, y0, z), mul(trunk, 0.6), trunk), m);
  const C: [number, number, number, number][] = [[-0.62, 1.35, 0.1, 0.58], [0.62, 1.38, 0.05, 0.6], [0, 1.3, 0.34, 0.6], [-0.34, 1.95, 0.05, 0.62], [0.4, 1.98, 0, 0.6], [0.02, 2.4, 0.02, 0.56]];
  for (const [dx, dy, dz, r] of C) b.add(ramp(sph(r * s, 0, 0, 0, 1, 0.94, 0.9, 26), TRS(x + dx * s, y0 + dy * s, z + dz * s), mixH(lo, hi, (dy - 1.3) * 0.35), mixH(lo, hi, 0.45 + (dy - 1.3) * 0.5)), m);
  if (bl && fb && fm) for (const [dx, dy, dz, r] of C) for (let k = 0; k < 3; k++) { const a = -0.9 + 1.8 * hash2(k + dx * 9, dy + z), e = -0.2 + 1.0 * hash2(k * 3 + dy, dx + x), R = r * s * 0.98; blossom(fb, fm, [x + dx * s + Math.sin(a) * Math.cos(e) * R, y0 + dy * s + Math.sin(e) * R * 0.94, z + dz * s + Math.cos(a) * Math.cos(e) * R * 0.92], 0.075 * s, bl); }
};
/** a fat friendly sunflower: a leafy green stalk hidden in leaves, a round seed face, two rows of ROUND petals */
export const sunflower = (b: Bat, m: THREE.Material, x: number, y: number, z: number, h: number, s: number, ry = 0) => {
  const M = TRS(x, y, z, ry), at = (dx: number, dy: number, dz: number, rz = 0, rx = 0) => new THREE.Matrix4().multiplyMatrices(M, TRS(dx, dy, dz, 0, rx, rz));
  b.add(ramp(cylY(0.05 * s, h, 0, h / 2, 0, 12), at(0, 0, 0), P.grassLo, P.leaf), m);
  for (const [dy, sd] of [[0.22, 1], [0.4, -1], [0.58, 1]] as [number, number][]) b.add(sph(0.2 * s, 0, 0, 0, 1.25, 0.5, 0.3, 16), m, at(sd * 0.2 * s, h * dy, 0.03, sd * 0.45), sd > 0 ? P.grass : P.leaf);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; b.add(sph(0.12 * s, 0, 0, 0, 1.25, 0.8, 0.35, 12), m, at(Math.cos(a) * 0.3 * s, h + Math.sin(a) * 0.3 * s, i % 2 ? 0 : 0.03, a), i % 2 ? P.petal : P.petalDk); }
  b.add(sph(0.23 * s, 0, 0, 0, 1, 1, 0.42, 22), m, at(0, h, 0.04), P.seed); for (let i = 0; i < 7; i++) { const a = (i / 6) * 6.283, r = i === 6 ? 0 : 0.11 * s; b.add(sph(0.032 * s, 0, 0, 0, 1, 1, 0.5, 8), m, at(Math.cos(a) * r, h + Math.sin(a) * r, 0.135 * s), "#c8783a"); }
};
/** a round little hen of the background flock (3D) */
export const farHen = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, c: string, ry = 0) => {
  const M = TRS(x, y, z, ry, 0, 0, s), A = (dx: number, dy: number, dz: number) => new THREE.Matrix4().multiplyMatrices(M, TRS(dx, dy, dz));
  b.add(ramp(sph(0.24, 0, 0, 0, 1.08, 1, 0.95, 22), A(0, 0.25, 0), mul(c, 0.72), c), m); b.add(ramp(sph(0.15, 0, 0, 0, 1, 1.05, 1, 20), A(0.13, 0.48, 0.02), c, c), m);
  for (const [dx, r] of [[0.07, 0.045], [0.13, 0.055], [0.19, 0.042]]) b.add(sph(r, 0, 0, 0, 1, 1, 0.8, 12), m, A(dx, 0.64, 0.02), P.comb);
  b.add(sph(0.045, 0, 0, 0, 1.3, 0.75, 1, 12), m, A(0.2, 0.47, 0.13), P.beak); for (const dx of [0.1, 0.23]) b.add(sph(0.022, 0, 0, 0, 1, 1, 0.6, 10), m, A(dx, 0.52, 0.15 - (dx - 0.1) * 0.35), P.pupil);
  for (const [dx, dy, rz] of [[-0.27, 0.42, -0.85], [-0.31, 0.33, -1.2], [-0.29, 0.24, -1.6]]) b.add(sph(0.12, 0, 0, 0, 0.5, 1.15, 0.5, 12), m, new THREE.Matrix4().multiplyMatrices(M, TRS(dx, dy, 0, 0, 0, -rz)), mixH(c, P.henWing, 0.6)); b.add(sph(0.13, 0, 0, 0, 1.15, 0.8, 0.45, 14), m, A(-0.03, 0.27, 0.2), mixH(c, "#ffffff", 0.35));
};

/** far soft cloud cards: [az, el, width] in degrees seen from the yard (NOINK, flat two-tone puffs, slow drift) */
export class CloudCards {
  g = new THREE.Group(); private m: THREE.MeshBasicMaterial[] = []; private it: { m: THREE.Mesh; x: number; k: number }[] = [];
  constructor(parent: THREE.Object3D, key: string, list: [number, number, number][], D: number, y0: number, top: string, mid: string, lo: string) {
    parent.add(this.g);
    list.forEach(([az, el, w], i) => {
      const v = i % 3, map = ctex(`${key}Cl${v}`, 512, 256, (g) => {
        const L = [[[110, 170, 58], [190, 128, 80], [292, 112, 92], [388, 150, 66], [444, 184, 42]], [[90, 182, 44], [160, 150, 66], [252, 122, 84], [348, 132, 76], [428, 174, 50]], [[120, 176, 52], [214, 140, 76], [314, 150, 68], [404, 180, 44]]][v];
        const puff = (dy: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r * k, y + dy); g.arc(x, y + dy, r * k, 0, 7); } g.fill(); };
        g.save(); g.beginPath(); g.rect(0, 0, 512, 214); g.clip();
        puff(0, 1, lo); g.globalCompositeOperation = "source-atop"; puff(-20, 0.98, mid); puff(-44, 0.86, top); g.restore();
        // a soft round foot instead of a cut line
        g.globalCompositeOperation = "destination-out"; const gr = g.createLinearGradient(0, 176, 0, 216); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = gr; g.fillRect(0, 176, 512, 60);
      });
      const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), me = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat), a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, W = 2 * D * Math.tan((w * Math.PI) / 360);
      me.position.set(Math.sin(a) * D, y0 + Math.tan(e) * D, -Math.cos(a) * D); me.rotation.set(0, -a, 0); me.scale.set(W * (i % 2 ? -1 : 1), W, 1); mat.side = THREE.DoubleSide; me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = 0;
      this.g.add(me); this.m.push(mat); this.it.push({ m: me, x: me.position.x, k: 0.6 + 0.8 * hash2(i, 5) });
    });
  }
  /** hide one card (e.g. behind the watermark) */
  show(i: number, on: boolean) { this.it[i].m.visible = on; }
  update(f: number, col: THREE.Color, op: number) { this.g.visible = op > 0.01; for (const m of this.m) { m.color.copy(col); m.opacity = op; } for (const q of this.it) q.m.position.x = q.x + 0.022 * q.k * f; }
}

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
