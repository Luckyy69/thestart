// OWNER: lead (sets). THE LANDSCAPE that rushes past: a big disc (moon / the giant low sun), far and middle peaks with snow, round near hills, one calm front band. Flat, quiet shapes, no ink; each layer runs a whole number of its own periods over the film (no seam).
// It hangs behind the windows in a group that turns back the tilt of the carriage: outside, the horizon stays level.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { untone } from "../bridge/shade";
import { wayOf, thruPts } from "./ds_way";
type L = { m: THREE.Mesh; mat: THREE.MeshBasicMaterial; P: number; n: number; c: number };
const flat = () => new THREE.MeshBasicMaterial({ color: "#fff", fog: false });
const poly = (q: [number, number][]) => { const s = new THREE.Shape(); q.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return new THREE.ShapeGeometry(s); };
const join = (gs: THREE.BufferGeometry[]) => { const p: number[] = []; for (const g0 of gs) { const g = g0.index ? g0.toNonIndexed() : g0, a = g.getAttribute("position"); for (let i = 0; i < a.count; i++) p.push(a.getX(i), a.getY(i), a.getZ(i)); } const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); o.computeVertexNormals(); return o; };
export class Pano {
  root = new THREE.Group(); private pivot = new THREE.Group(); private inn = new THREE.Group(); private ls: L[] = []; private disc: THREE.Mesh; private halo: THREE.Mesh; private hm: THREE.MeshBasicMaterial; private stars: THREE.Mesh[] = []; private sm = flat();
  constructor(parent: THREE.Object3D, private z: number, y0 = 0, K = 1) {
    this.pivot.add(this.inn); this.root.add(this.pivot); parent.add(this.root); const add = (g: THREE.BufferGeometry, dz: number, P: number, n: number, c: number) => { const mat = flat(), m = new THREE.Mesh(g, mat); m.position.z = z + dz; m.layers.set(NOINK); m.frustumCulled = false; this.inn.add(m); this.ls.push({ m, mat, P: P * K, n, c }); };
    const range = (pk: [number, number][], P: number, base: number): [number, number][] => { const q: [number, number][] = [[-3 * P * K, -12]]; for (let k = -3; k <= 3; k++) for (const [x, h] of pk) q.push([(x + k * P) * K, y0 + (base + h) * K]); q.push([4 * P * K, -12]); return q; };
    const caps = (pk: [number, number][], P: number, base: number, u: number) => { const gs: THREE.BufferGeometry[] = []; for (let k = -3; k <= 3; k++) pk.forEach(([x, h], i) => { const A = pk[(i + pk.length - 1) % pk.length], B = pk[(i + 1) % pk.length], ax = A[0] - (i === 0 ? P : 0), bx = B[0] + (i === pk.length - 1 ? P : 0); if (h <= A[1] || h <= B[1]) return; const t = (v: number, ox: number, oh: number): [number, number] => [(x + (ox - x) * v + k * P) * K, y0 + (base + h + (oh - h) * v) * K], a = t(u, ax, A[1]), b = t(u, bx, B[1]), w = b[0] - a[0], ym = (a[1] + b[1]) / 2, z0 = 0.2 * u * h * K; gs.push(poly([a, t(0, ax, A[1]), b, [b[0] - w * 0.2, ym + z0], [b[0] - w * 0.4, ym - z0 * 0.7], [a[0] + w * 0.36, ym + z0 * 0.9], [a[0] + w * 0.18, ym - z0 * 0.4]])); }); return join(gs); };
    const far: [number, number][] = [[0, 0.5], [2.4, 2.5], [4.6, 1.1], [7.4, 3.0], [10.4, 0.9], [12.6, 2.1]], mid: [number, number][] = [[0, 0.1], [2.2, 1.5], [4.0, 0.5], [6.4, 1.9], [9.0, 0.2]];
    add(poly(range(far, 15, 0.2)), 0, 15, 1, 1); add(caps(far, 15, 0.2, 0.34), 0.02, 15, 1, 2); add(poly(range(mid, 11, -0.1)), 0.6, 11, 4, 3); add(caps(mid, 11, -0.1, 0.3), 0.62, 11, 4, 4);
    const hill: [number, number][] = thruPts(9, 0.62, 0.34), front: [number, number][] = thruPts(7, -0.1, 0.12); add(poly(range(hill, 9, -0.55)), 1.2, 9, 14, 5); add(poly(range(front, 7, -0.85)), 1.8, 7, 40, 6);
    this.disc = new THREE.Mesh(new THREE.CircleGeometry(1, 64), flat()); this.hm = new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: haloTex() }); this.halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.hm); for (const m of [this.disc, this.halo]) { m.layers.set(NOINK); m.frustumCulled = false; this.inn.add(m); } this.halo.renderOrder = -0.5;
    for (const [x, y, r] of [[-3.4, 3.1, 1], [2.9, 3.0, 1.2], [3.8, 4.2, 0.8], [-3.0, 4.6, 0.9], [-5.0, 6.4, 1], [-5.4, 4.0, 1.1], [5.6, 3.5, 1], [-1.0, 5.6, 0.9], [6.6, 5.2, 1.2], [-6.8, 5.4, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.075 * r * K, 0.075 * r * K), this.sm); m.rotation.z = Math.PI / 4; m.position.set(x * K, y0 + y * K, z - 0.4); m.layers.set(NOINK); m.frustumCulled = false; this.inn.add(m); this.stars.push(m); }
  }
  /** o: the disc (x, y, r in metres), stars 0..1 */
  update(f: number, cam: THREE.PerspectiveCamera, c: string[], o: { x: number; y: number; r: number; stars: number; dx?: number }) {
    const roll = (cam.userData.roll as number) ?? 0, dx = o.dx ?? 0; this.pivot.position.set(cam.position.x - dx, cam.position.y, 0); this.pivot.rotation.z = roll; this.inn.position.set(dx - cam.position.x + dx * 0, -cam.position.y, 0);
    for (const l of this.ls) { l.m.position.x = -((wayOf(l.n, f) * l.P) % l.P); untone(c[l.c], l.mat.color); }
    untone(c[0], (this.disc.material as THREE.MeshBasicMaterial).color); this.disc.position.set(o.x, o.y, this.z - 0.3); this.disc.scale.setScalar(o.r); this.halo.position.set(o.x, o.y, this.z - 0.36); this.halo.scale.setScalar(o.r * 3.4); this.hm.color.set(c[7]).multiplyScalar(0.55); untone("#d8d8ff", this.sm.color); for (const s of this.stars) s.visible = o.stars > 0.5;
  }
}
let HT: THREE.CanvasTexture | null = null;
const haloTex = () => { if (HT) return HT; const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!, r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, "rgba(255,255,255,0.9)"); r.addColorStop(0.35, "rgba(255,255,255,0.5)"); r.addColorStop(0.7, "rgba(255,255,255,0.13)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); HT = new THREE.CanvasTexture(cv); return HT; };
