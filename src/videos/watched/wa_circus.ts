// OWNER: lead (sets). THE CIRCUS: an eight-sided ring of padded square blocks (the barrier) with square lamps, broad flat benches in calm violet steps, tall cloth panels in red and cream, one side open to the low sun, a roof with one hole and a lid.
// Nothing hangs, nothing stands in the ring. The evening shuts the lid and lets the curtain down; the lamps of the ring go on one after another.
import * as THREE from "three";
import { Bat, TRS } from "./wa_bat";
import { cleanMat, texMat, glowMat } from "./wa_mat";
import { canvasTex, rbox } from "./wa_pkit";
import { ramp } from "./wa_skit";
import { NOINK } from "../bridge/ink";
import { Bird, Crowd } from "./wa_pigeon";
import { Tower } from "./wa_tower";
import { RING, WA_PAL as P, SEAT, lidOf, lidUp, lampAt, seatK2, pigeonAt, clamp01, hookSide } from "./story";
const T8 = Math.tan(Math.PI / 8);
/** a mitred block along side k (0 = the back, 4 = the front) from r0 to r1, y0 to y1 */
export const sideBlock = (k: number, r0: number, r1: number, y0: number, y1: number, gap = 0) => {
  const s = new THREE.Shape(), a = r0 * T8 - gap, b = r1 * T8 - gap; s.moveTo(-a, r0); s.lineTo(a, r0); s.lineTo(b, r1); s.lineTo(-b, r1); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }), t = (k * Math.PI) / 4;
  g.applyMatrix4(new THREE.Matrix4().set(Math.cos(t), Math.sin(t), 0, 0, 0, 0, 1, y0, Math.sin(t), -Math.cos(t), 0, 0, 0, 0, 0, 1)); g.computeVertexNormals(); return g;
};
/** a point on side k: u along it, r out from the middle */
const onSide = (k: number, u: number, r: number, y: number): [number, number, number] => { const t = (k * Math.PI) / 4; return [Math.cos(t) * u + Math.sin(t) * r, y, Math.sin(t) * u - Math.cos(t) * r]; };
/** the cloth: one strong colour, two broad soft folds, a gold hem */
const cloth = (key: string, c: string, dk: string, hi: string) => canvasTex("waCloth" + key, 512, 512, (g) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); const q = g.createLinearGradient(0, 0, 512, 0); q.addColorStop(0, dk); q.addColorStop(0.16, c); q.addColorStop(0.32, hi); q.addColorStop(0.5, c); q.addColorStop(0.66, dk); q.addColorStop(0.84, hi); q.addColorStop(1, dk); g.globalAlpha = 0.34; g.fillStyle = q; g.fillRect(0, 0, 512, 512); g.globalAlpha = 1; });
const quad = (a: number[], b: number[], c: number[], d: number[], n = 6) => { // a b = the lower edge, d c = the upper edge
  const g = new THREE.PlaneGeometry(1, 1, n, n), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5, q = [0, 1, 2].map((j) => (a[j] * (1 - u) + b[j] * u) * (1 - v) + (d[j] * (1 - u) + c[j] * u) * v); p.setXYZ(i, q[0], q[1], q[2]); } g.computeVertexNormals(); return g; };
const LAMP_OFF = new THREE.Color("#c86a3a"), LAMP_ON = new THREE.Color("#ffe89a");
export class Circus {
  root = new THREE.Group(); private front = new THREE.Group(); private bird: Bird; private crowd: Crowd; private tower = new Tower(); private lid = new THREE.Group(); private curtain = new THREE.Group(); private seat: THREE.MeshBasicMaterial; private lamps: { m: THREE.MeshBasicMaterial; u: number }[] = []; private sun: THREE.Mesh;
  constructor() {
    const C = cleanMat(), b = new Bat(), R = RING, ringB = new Bat(), ringF = new Bat(), flatB = new Bat(), flatF = new Bat();
    // the floor: deep teal, big calm squares
    const ft = canvasTex("waFloor", 512, 512, (g) => { g.fillStyle = "#12a89c"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#17b3a4"; g.fillRect(0, 0, 256, 256); g.fillRect(256, 256, 256, 256); }, true), fl = new THREE.PlaneGeometry(6.4, 6.4, 8, 8), uv = fl.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.9 + 0.05, uv.getY(i) * 2.9 + 0.3); fl.rotateX(-Math.PI / 2); const fm = new THREE.Mesh(fl, texMat(ft)); fm.receiveShadow = true; this.root.add(fm);
    // the barrier: one padded block per side
    for (let k = 0; k < 8; k++) {
      const F = k >= 3 && k <= 5, to = F ? this.front : this.root, ring = F ? ringF : ringB; ring.add(ramp(sideBlock(k, R.r0 + 0.03, R.r1 - 0.03, 0, R.top - 0.17), new THREE.Matrix4(), "#e8b878", P.cream), C); ring.add(sideBlock(k, R.r0 - 0.03, R.r1 + 0.03, R.top - 0.19, R.top), C, undefined, k % 2 ? "#e8283f" : "#f03248"); const t = (-k * Math.PI) / 4;
      for (const [r, s] of [[R.r0 + 0.02, -1], [R.r1 - 0.02, 1]] as [number, number][]) for (let j = -1; j <= 1; j++) { const flat = F ? flatF : flatB; for (const [w, q, c0] of [[0.384, 0.012, P.ink], [0.36, 0.018, P.gold], [0.274, 0.024, P.ink]] as [number, number, string][]) flat.add(rbox(w, w, 2 * q, 0.03 * (w / 0.36), 4), C, TRS(...onSide(k, j * 0.56, r + 0.0 * s, 0.31), t), c0); /* (painted edges: a flat plate on a plate, no drawn line that could break) */ { const [x1, y1, z1] = onSide(k, j * 0.56, r + s * 0.005, 0.31), m = new THREE.MeshBasicMaterial({ fog: false }), o = new THREE.Mesh(rbox(0.25, 0.25, 0.05, 0.03, 3), m); o.position.set(x1, y1, z1); o.rotation.y = t; o.layers.set(NOINK); to.add(o); this.lamps.push({ m, u: (((k + 4) % 8) + (j + 1) / 3) / 8 }); } }
    }
    ringB.build(this.root, false); ringF.build(this.front, false); flatB.build(this.root, false, NOINK); flatF.build(this.front, false, NOINK); this.root.add(this.front);
    // the benches
    for (let i = 0; i < R.rows; i++) for (let k = -3; k <= 3; k++) { const y = R.y0 + i * R.bh, r = R.b0 + i * R.bd; b.add(ramp(sideBlock(k, r, r + R.bd + 0.02, y - 0.95, y - 0.07), new THREE.Matrix4(), "#2f1a7c", "#5a34b8"), C); b.add(sideBlock(k, r - 0.05, r + R.bd + 0.02, y - 0.09, y), C, undefined, i % 2 ? "#7a48dc" : "#8a56ea"); }
    b.build(this.root, false);
    // the cloth walls + the roof
    const red = texMat(cloth("r", "#d8203c", "#8e0f3a", "#ff4a52"), 0.12), cream = texMat(cloth("c", "#ffe9c0", "#e8b07a", "#fffaea"), 0.12), W = R.wall, y0 = R.y0 + (R.rows - 1) * R.bh - 0.1, add = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D = this.root) => { const o = new THREE.Mesh(g, m); (m as THREE.MeshLambertMaterial).side = THREE.DoubleSide; o.frustumCulled = false; o.receiveShadow = false; to.add(o); };
    for (let j = -4; j < 4; j++) { const open = j === 0, m = j & 1 ? red : cream; for (const [k, a, c] of [[j, 0, 1], [j + 1, -1, 0]] as [number, number, number][]) { const L = W * T8, h = R.hole * T8; add(quad(onSide(k, a * L, W, R.wallY), onSide(k, c * L, W, R.wallY), onSide(k, c * h, R.hole, R.holeY), onSide(k, a * h, R.hole, R.holeY), 8), m); add(quad(onSide(k, a * L, W, y0 - R.wallY), onSide(k, c * L, W, y0 - R.wallY), onSide(k, c * L, W, 0), onSide(k, a * L, W, 0), 4), m, open ? this.curtain : (() => { const g = new THREE.Group(); g.position.y = R.wallY; this.root.add(g); return g; })()); } }
    this.curtain.position.y = R.wallY; this.root.add(this.curtain); const v = new Bat(); for (let k = -3; k <= 3; k++) { v.add(sideBlock(k, W - 0.3, W + 0.1, R.wallY - 0.22, R.wallY + 0.2), C, undefined, P.gold); } for (let k = 0; k < 8; k++) v.add(sideBlock(k, R.hole - 0.24, R.hole + 0.34, R.holeY - 0.4, R.holeY + 0.1), C, undefined, P.gold); v.build(this.root, false);
    { const e = new Bat(); for (let k = 0; k < 8; k++) e.add(sideBlock(k, 0.02, R.hole + 0.35, 0, 0.14), C, undefined, k % 2 ? "#d8203c" : "#ffe0b0"); for (let k = 0; k < 8; k++) e.add(sideBlock(k, R.hole + 0.1, R.hole + 0.45, -0.06, 0.2), C, undefined, P.goldDk); e.build(this.lid, false); this.root.add(this.lid); }
    // the low sun in the open side
    this.sun = new THREE.Mesh(new THREE.CircleGeometry(4.6, 48), new THREE.MeshBasicMaterial({ color: "#fff3b8", fog: false })); this.sun.position.set(13, 14, -56); this.sun.layers.set(NOINK); this.root.add(this.sun);
    this.seat = new THREE.MeshBasicMaterial({ color: "#ffe9a0", transparent: true, fog: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); const sq = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.78), this.seat); sq.rotation.x = -Math.PI / 2; sq.position.set(SEAT[0], SEAT[1] + 0.004, SEAT[2] + 0.02); sq.layers.set(NOINK); sq.renderOrder = 2; this.root.add(sq); const rs = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.086), this.seat); rs.position.set(SEAT[0], SEAT[1] - 0.045, -(R.b0 - 0.055)); rs.layers.set(NOINK); rs.renderOrder = 2; this.root.add(rs);
    this.bird = new Bird(this.root); this.crowd = new Crowd(this.root); this.root.add(this.tower.root);
  }
  update(id: number, f: number) {
    this.front.visible = hookSide(f) || (id !== 2 && id !== 6); /* (there the lens stands inside the ring) */ const k = lidOf(f), up = lidUp(f); this.lid.position.set(-(1 - k) * 8.4, RING.holeY + 0.12 + 1.5 * up, 0); this.lid.rotation.z = 0.32 * up * (up > 0 ? 1 : 0); this.lid.visible = k > 0; this.curtain.scale.y = Math.max(0.001, clamp01(k)); this.curtain.visible = k > 0.001; this.sun.visible = k < 0.999 && f < 290 || hookSide(f);
    for (const q of this.lamps) { const v = lampAt(f, q.u); q.m.color.copy(LAMP_OFF).lerp(LAMP_ON, Math.min(1, v)).multiplyScalar(v > 0 ? 0.9 + 0.4 * v : 0.95); } this.seat.opacity = 0.85 * seatK2(f); this.bird.update(pigeonAt(f)); this.crowd.update(f); this.tower.update(id, f);
  }
}
void glowMat;
