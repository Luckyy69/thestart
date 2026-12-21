// OWNER: agent a (sets). Small shared kit of the Blocks sets: vertical colour GRADIENTS baked into vertex colours (every wall, tree and pot gets a
// painted light-to-deep ramp), round trees, flowering hedges, fruit heaps, jars, and the soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, cylY } from "./props_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { hash2 } from "./story";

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
/** a clipped BLOCK hedge (it rhymes with the crates): one fat round-cornered leaf block w wide, sunny leaf dabs, blossoms */
export const hedge = (b: Bat, m: THREE.Material, x: number, z: number, w: number, h: number, lo: string, hi: string, fl: string[], fb: Bat, fm: THREE.Material, seed = 1) => {
  const d = 0.62; b.add(ramp(rbox(w, h, d, 0.2, 6), TRS(x, h / 2 + 0.02, z), lo, hi), m); b.add(ramp(rbox(w + 0.08, 0.13, d + 0.08, 0.055, 4), TRS(x, 0.07, z), "#b06a58", "#ffcf94"), m);
  for (let i = 0; i < 16; i++) { const u = hash2(i, seed) - 0.5, v = hash2(i, seed + 3), up = i % 4 === 0; fb.add(sph(0.05 + 0.035 * hash2(i, seed + 5), 0, 0, 0, 1.5, 0.8, 0.22, 12), m, up ? TRS(x + u * w * 0.8, h + 0.02, z + 0.1 * (v - 0.5), 0, -Math.PI / 2) : TRS(x + u * w * 0.82, 0.17 + v * (h - 0.3), z + d / 2, 0, 0, 0.5 * (v - 0.5)), i % 3 ? mixH(lo, hi, 0.95) : mul(lo, 0.95)); }
  for (let i = 0; i < 7; i++) blossom(fb, fm, [x + ((i + 0.5) / 7 - 0.5) * w * 0.8, h * (0.42 + 0.4 * hash2(i, seed + 8)) + (i % 2) * 0.05, z + d / 2 + 0.01], 0.04, fl[(i + seed) % fl.length]);
};
/** a low rounded flower tub: stone bowl + a dome of round blossoms */
export const tub = (b: Bat, m: THREE.Material, x: number, z: number, s: number, c: string, fl: string[], leaf: [string, string]) => {
  b.add(ramp(rbox(1.0 * s, 0.42 * s, 0.74 * s, 0.17 * s, 5), TRS(x, 0.21 * s, z), mul(c, 0.55), c), m); b.add(rbox(1.08 * s, 0.11 * s, 0.82 * s, 0.05 * s, 4), m, TRS(x, 0.42 * s, z), mixH(c, "#ffffff", 0.35));
  for (let i = 0; i < 4; i++) b.add(ramp(sph(0.22 * s, 0, 0, 0, 1, 0.85, 1, 18), TRS(x + (i - 1.5) * 0.24 * s, 0.52 * s, z), leaf[0], leaf[1]), m);
  for (let i = 0; i < 9; i++) { const u = (i % 5) / 4 - 0.5, up = i > 4 ? 1 : 0; b.add(sph(0.088 * s, 0, 0, 0, 1, 0.9, 0.9, 16), m, TRS(x + (u + (up ? 0.12 : 0)) * 0.84 * s, (0.6 + 0.13 * up + 0.05 * Math.cos(u * 3)) * s, z + (up ? 0.06 : 0.2) * s), fl[i % fl.length]); }
};
/** a pyramid heap of round fruit on a slab: rows of n, n - 1 .. deep `d` balls; r = fruit radius */
export const heap = (b: Bat, m: THREE.Material, x: number, y: number, z: number, n: number, r: number, c: string, d = 2, leaf = "#3fae5a", tilt = 0) => {
  for (let j = 0; j < n; j++) for (let k = 0; k < Math.max(1, d - j); k++) for (let i = 0; i < n - j; i++) {
    const px = x + (i - (n - j - 1) / 2) * r * 1.96, py = y + r + j * r * 1.62 - k * tilt, pz = z + (k - (d - j - 1) / 2) * r * 1.8, q = 0.9 + 0.2 * hash2(i + j * 7, k + n);
    b.add(ramp(sph(r, 0, 0, 0, 1, 0.95, 1, 20), TRS(px, py, pz), mul(c, 0.66 * q), mixH(c, "#ffffff", 0.1 * q)), m);
    if ((i + j + k) % 2 === 0) b.add(sph(r * 0.26, 0, 0, 0, 1.5, 0.6, 1, 10), m, TRS(px + r * 0.12, py + r * 0.93, pz + r * 0.2, 0, 0, 0.3), leaf);
  }
};
/** a chunky preserve jar: glassy coloured body, cream band, round lid */
export const jar = (b: Bat, m: THREE.Material, x: number, y: number, z: number, r: number, h: number, c: string, lid: string) => {
  b.add(ramp(rbox(2 * r, h, 2 * r, r * 0.55, 5), TRS(x, y + h / 2, z), mul(c, 0.7), mixH(c, "#ffffff", 0.18)), m);
  b.add(rbox(1.7 * r, h * 0.36, 0.05, 0.02, 2), m, TRS(x, y + h * 0.46, z + r * 0.99), "#fff3d8"); b.add(sph(r * 0.3, 0, 0, 0, 1, 1, 0.3, 14), m, TRS(x, y + h * 0.46, z + r * 0.99 + 0.028), mul(c, 0.85));
  b.add(cylY(r * 0.86, r * 0.5, 0, 0, 0, 24), m, TRS(x, y + h + r * 0.2, z), lid);
};

/** far soft cloud cards: [az, el, width] in degrees seen from the plaza (NOINK, flat two-tone puffs, slow drift) */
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
