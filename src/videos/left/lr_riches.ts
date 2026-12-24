// OWNER: lead (sets). What is behind the gates: THE TREASURE (chunky gold bars like stairs, big square coins, a few jewel cubes) and THE PUDDING (one big square-ish green pudding that wobbles as a whole).
import * as THREE from "three";
import { Bat, TRS } from "./lr_bat";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { rbox, canvasTex } from "./lr_pkit";
import { ramp } from "./lr_skit";
import { hash2 } from "./story";
let GM: THREE.MeshPhongMaterial | null = null;
/** gold: warm, glossy, with its own glow (it never sparkles: one broad highlight per face) */
export const goldMat = () => { if (!GM) { const m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, specular: new THREE.Color("#6a5020"), shininess: 18 })), b = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { b.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3( 0.34, 0.26, 0.1 );"); }; m.customProgramCacheKey = () => "lrGold"; GM = m; } return GM; };
const GOLDS: [string, string][] = [["#e8901a", "#ffd23a"], ["#f0a020", "#ffe05a"], ["#d87a14", "#ffc42a"], ["#f0a828", "#fff08a"]], JEW: [string, string][] = [["#c81a5a", "#ff5a8a"], ["#1690b0", "#5ae8e0"], ["#6a3ad0", "#b08aff"], ["#1a9a4a", "#7ae86a"]];
/** a heap w metres wide in a room hh high: stairs of bars, rising to the back; the front edge at z = 0, its back at z = -2.6 (scaled by k) */
export const gold = (g: THREE.Group, w: number, hh: number, k = 1, front = 1) => {
  const B = new Bat(), M = goldMat(), put = (x: number, y: number, z: number, sx: number, sy: number, sz: number, c: [string, string], ry = 0, rz = 0, rx = 0) => B.add(ramp(rbox(sx, sy, sz, 0.12 * Math.min(sx, sy, sz) + 0.02 * k, 3), TRS(x, y, z, ry, rx, rz), c[0], c[1]), M), n = 4, bw = w / n, H = 0.44 * k;
  for (let r = 0; r < 5; r++) { const z = -0.35 * k - r * 0.5 * k, hts = [1, 2, 3, 5, 6][r]; for (let j = 0; j < hts; j++) for (let i = 0; i < n + (j % 2); i++) { const x = -w / 2 + (i + 0.5 - (j % 2) * 0.5) * bw, a = Math.max(-w / 2, x - bw / 2), b = Math.min(w / 2, x + bw / 2); if (b - a < 0.15 || (j + 1) * H > hh - 0.2) continue; put((a + b) / 2, (j + 0.5) * H, z, b - a - 0.03 * k, H - 0.03 * k, 0.48 * k, GOLDS[Math.floor(hash2(i + r * 3, j * 1.7) * 4)], 0, 0); } }
  // square coins leaning on the stairs, jewel cubes on the steps
  const C: [number, number, number, number, number][] = [[-0.36, 0.44, -0.62, 0.95, 0.16], [0.3, 0.88, -1.12, 1.0, -0.14], [-0.12, 1.36, -1.62, 1.05, 0.1], [0.38, 2.28, -2.1, 0.9, 0.12], [-0.34, 2.28, -2.1, 0.95, -0.1]];
  for (const [x, y, z, s, rz] of C) { if ((y + s) * k > hh) continue; put(x * w, (y + s / 2) * k, z * k + 0.12 * k, s * k, s * k, 0.14 * k, GOLDS[3], 0, rz, -0.18); put(x * w, (y + s / 2) * k + 0.02 * k, z * k + 0.2 * k, s * 0.5 * k, s * 0.5 * k, 0.12 * k, GOLDS[2], 0, rz, -0.18); }
  const J: [number, number, number, number, number][] = [[0.1, 0.44, -0.5, 0.42, 0], [0.42, 0.44, -0.45, 0.34, 1], [-0.42, 0.88, -1.05, 0.4, 2], [0.02, 0.88, -1.0, 0.36, 3], [-0.42, 1.32, -1.6, 0.38, 0], [0.3, 1.32, -1.55, 0.42, 1]];
  for (const [x, y, z, s, c] of J) put(x * w, (y + s / 2) * k, z * k, s * k, s * k, s * k, JEW[c], 0.5 + x, 0); void front; B.build(g, true);
};
/** the warm light behind the treasure (a painted wall, NOINK) */
export const goldBack = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("lrGoldBack", 256, 256, (g) => { const q = g.createRadialGradient(128, 150, 0, 128, 150, 180); q.addColorStop(0, "#fff8c8"); q.addColorStop(0.45, "#ffdc5a"); q.addColorStop(1, "#ff9a22"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }) })); m.position.set(x, y, z); m.layers.set(NOINK); m.frustumCulled = false; p.add(m); return m; };

let PM: THREE.MeshPhongMaterial | null = null;
const pudMat = () => { if (!PM) { const m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, specular: new THREE.Color("#c8ffb0"), shininess: 42 })), b = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { b.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3( 0.2, 0.3, 0.12 );"); }; m.customProgramCacheKey = () => "lrPud"; PM = m; } return PM; };
/** THE PUDDING: w x h x d (m), standing on y = 0; a soft square block, a little narrower at its top */
export class Pudding {
  mesh: THREE.Mesh; private p0: Float32Array; private pos: THREE.BufferAttribute;
  constructor(public w: number, public h: number, public d: number, taper = 0.14, mound = 0) {
    const g = new THREE.BoxGeometry(2, 2, 2, 30, 20, 20), p = g.getAttribute("position") as THREE.BufferAttribute, c = new Float32Array(p.count * 3), A = new THREE.Color("#1f8a2e"), Z = new THREE.Color("#8ae83c"), T = new THREE.Color("#c8ff6a"), q = new THREE.Color(), e = 5;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.pow(Math.abs(x) ** e + Math.abs(y) ** e + Math.abs(z) ** e, 1 / e), X = x / n, Y = y / n, Zz = z / n, v = (Y + 1) / 2, k = 1 - taper * v; p.setXYZ(i, (X * k * w) / 2, v * h + mound * Math.max(0, v - 0.9) * 10 * Math.max(0, 1 - (X * X + Zz * Zz)), (Zz * k * d) / 2); q.copy(A).lerp(Z, Math.pow(v, 0.9)); if (v > 0.86) q.lerp(T, (v - 0.86) * 5); c.set([q.r, q.g, q.b], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.deleteAttribute("uv"); g.computeVertexNormals(); this.pos = p; this.p0 = Float32Array.from(p.array as Float32Array); this.mesh = new THREE.Mesh(g, pudMat()); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.weld();
  }
  private nrm: number[][] = [];
  /** normals shared across the box's seams */
  private weld() { const m = new Map<string, number[]>(); for (let i = 0; i < this.pos.count; i++) { const k = [0, 1, 2].map((j) => Math.round(this.p0[i * 3 + j] * 2000)).join(","); const l = m.get(k); if (l) l.push(i); else m.set(k, [i]); } this.nrm = [...m.values()].filter((l) => l.length > 1); this.fixN(); }
  private fixN() { const n = this.mesh.geometry.getAttribute("normal") as THREE.BufferAttribute; for (const l of this.nrm) { let x = 0, y = 0, z = 0; for (const i of l) { x += n.getX(i); y += n.getY(i); z += n.getZ(i); } const k = Math.hypot(x, y, z) || 1; for (const i of l) n.setXYZ(i, x / k, y / k, z / k); } n.needsUpdate = true; }
  /** a = the sway at its top (m), ph = its phase, dent = how far the top is pressed down (m); cx = where */
  set(a: number, ph: number, dent = 0) {
    const P = this.p0, h = this.h, s1 = Math.sin(ph), s2 = Math.sin(ph - 0.9), c1 = Math.cos(ph * 1.0 + 0.6);
    for (let i = 0; i < this.pos.count; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], v = Math.min(1.1, y / h), sw = a * (s1 * v * v + 0.35 * s2 * Math.sin(v * Math.PI)), bul = 1 + (0.22 * a * c1 * Math.sin(v * Math.PI)) / h + 0.18 * dent * Math.sin(v * Math.PI); this.pos.setXYZ(i, x * bul + sw, y * (1 - (0.12 * a * c1) / h) - dent * v * v * Math.max(0.2, 1 - (x * x) / (this.w * this.w * 0.2)), z * bul); }
    this.pos.needsUpdate = true; this.mesh.geometry.computeVertexNormals(); this.fixN();
  }
}
