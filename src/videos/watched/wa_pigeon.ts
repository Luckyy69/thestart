// OWNER: lead (sets). THE SPECTATOR: a small square expressionless pigeon that sits like a cube on its bench and only stares. The same bird is the hero, the thousand at the end and the balloon of the parade.
import * as THREE from "three";
import { Bat, TRS } from "./wa_bat";
import { cleanMat, texMat } from "./wa_mat";
import { canvasTex, Dyn } from "./wa_pkit";
import { Pigeon, crowdAt, headsAt, hash2, RING, pigeonAt } from "./story";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
/** [body, wings, neck band, second neck band, belly] */
export const COLS: [string, string, string, string][] = [["#a9bef2", "#7389d2", "#22b07e", "#9a4ae0"], ["#c0b4e0", "#8c7cc4", "#3ab0c8", "#e0569a"], ["#e6dcea", "#b4a4d0", "#ff9a5a", "#c85ae0"]];
const HEAD: [number, number, number] = [0, 0.42, 0.05];
const bodyOf = (b: Bat, m: THREE.Material, c: [string, string, string, string]) => {
  for (const s of [-1, 1]) b.rbox(m, 0.17, 0.05, 0.16, 0.02, TRS(s * 0.13, 0.025, 0.24), "#ff6a5a", 2);
  b.rbox(m, 0.52, 0.4, 0.5, 0.075, TRS(0, 0.24, 0), c[0], 4); for (const s of [-1, 1]) b.rbox(m, 0.09, 0.26, 0.42, 0.04, TRS(s * 0.26, 0.25, -0.04), c[1], 3); b.rbox(m, 0.532, 0.075, 0.512, 0.035, TRS(0, 0.335, 0), c[3], 3); b.rbox(m, 0.3, 0.1, 0.24, 0.03, TRS(0, 0.16, -0.32), c[1], 3);
};
const headOf = (b: Bat, m: THREE.Material, c: [string, string, string, string]) => { b.rbox(m, 0.36, 0.12, 0.33, 0.03, TRS(0, 0.035, 0.0), c[2], 3); b.rbox(m, 0.42, 0.33, 0.37, 0.07, TRS(0, 0.21, 0.02), c[0], 4); { const g = new THREE.CylinderGeometry(0.088, 0.012, 0.12, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, 1.25); b.add(g.toNonIndexed(), m, TRS(0, 0.115, 0.215), "#ffb02e"); } };
/** the face: two big calm eyes, half shut (512 x 400 = 0.4 x 0.3125 m) */
const face = (g: CanvasRenderingContext2D, w: number, lid: number, look: [number, number], pupil: number, c: string) => {
  const k = w / 512; g.save(); g.scale(k, k); g.lineJoin = g.lineCap = "round";
  for (const s of [-1, 1]) {
    const x = 256 + s * 118, y = 176, r = 92, disc = (x0: number, y0: number, q: number, f: string) => { g.fillStyle = f; g.beginPath(); g.arc(x0, y0, q, 0, 7); g.fill(); }; disc(x, y, r + 9, "#241736"); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); disc(x, y, r, "#ffffff"); disc(x + look[0] * 20, y + look[1] * 20, r * 0.74, "#ff9a2a"); disc(x + look[0] * 24, y + look[1] * 24, r * 0.5 * pupil, "#241736"); disc(x + look[0] * 24 - 15, y + look[1] * 24 - 17, 13, "#ffffff");
    const yl = y - r + 2 * r * lid; g.fillStyle = c; g.fillRect(x - r - 5, y - r - 6, 2 * r + 10, yl - y + r + 6); g.strokeStyle = "#241736"; g.lineWidth = 11; g.beginPath(); g.moveTo(x - r - 5, yl); g.lineTo(x + r + 5, yl); g.stroke(); g.restore(); g.strokeStyle = "#241736"; g.lineWidth = 11; g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.stroke();
  } g.restore();
};
const FW = 0.4, FH = 0.3125, FZ = 0.2072, FY = 0.232;
const faceMat = (map: THREE.Texture) => { const m = twoTone(new THREE.MeshLambertMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })); return m; };
export class Bird {
  root = new THREE.Group(); private head = new THREE.Group(); private dyn = new Dyn(1280, 1000);
  constructor(parent: THREE.Object3D, private col = 0) { const C = cleanMat(), b = new Bat(), h = new Bat(); bodyOf(b, C, COLS[col]); b.build(this.root, true); headOf(h, C, COLS[col]); h.build(this.head, true); this.head.position.set(...HEAD); this.head.rotation.order = "YXZ"; this.root.add(this.head); const f = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), faceMat(this.dyn.tex)); f.position.set(0, FY, FZ); f.layers.set(NOINK); f.renderOrder = 2; f.frustumCulled = false; this.head.add(f); parent.add(this.root); }
  update(o: Pigeon) { this.root.visible = o.on; if (!o.on) return; this.root.position.set(...o.p); this.root.rotation.y = o.yaw; this.root.scale.set(1 - 0.6 * o.sq, 1 + o.sq, 1 - 0.6 * o.sq); this.head.rotation.set(o.hp, o.hy, o.hr); const l = Math.round(o.lid * 50) / 50, p = Math.round(o.pupil * 50) / 50; this.dyn.set(`${l}|${p}`, (g) => face(g, 1280, l, [0, 0.05], p, COLS[this.col][1])); }
}
/** THE FULL CIRCUS: every bench, shoulder to shoulder; heads turn in one movement */
type Seat = { p: THREE.Vector3; a: number; row: number; k: number; h: number; t: number; pitch: number };
export class Crowd {
  root = new THREE.Group(); private seats: Seat[] = []; private B: THREE.InstancedMesh[] = []; private H: THREE.InstancedMesh[] = []; private F: THREE.InstancedMesh[] = []; private idx: Seat[][] = [[], [], []];
  constructor(parent: THREE.Object3D) {
    parent.add(this.root); const t = Math.tan(Math.PI / 8);
    for (let i = 0; i < RING.rows; i++) for (const k of [-2, -1, 0, 1, 2]) { const r = RING.b0 + i * RING.bd + 0.4, L = 2 * r * t - 0.12, n = Math.floor(L / 0.62), a = (k * Math.PI) / 4; for (let j = 0; j < n; j++) { const u = ((j + 0.5) / n - 0.5) * L, h = hash2(i * 31 + j, k + 7); this.seats.push({ p: new THREE.Vector3(Math.sin(a) * r + Math.cos(a) * u, RING.y0 + i * RING.bh, -Math.cos(a) * r + Math.sin(a) * u), a: -a, row: i, k: h < 0.62 ? 0 : h < 0.85 ? 1 : 2, h, t: 1.1 * (hash2(j, i * 7 + k) - 0.5) * 2, pitch: 0.12 * (hash2(j + 3, i) - 0.5) }); } }
    const hero = pigeonAt(790).p; this.seats = this.seats.filter((s) => Math.hypot(s.p.x - hero[0], s.p.y - hero[1], s.p.z - hero[2]) > 0.58); for (const s of this.seats) this.idx[s.k].push(s);
    const C = cleanMat(), geo = (fn: (b: Bat) => void) => { const b = new Bat(), g = new THREE.Group(); fn(b); return (b.build(g)[0]).geometry; };
    this.idx.forEach((l, c) => { const n = Math.max(1, l.length), mk = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.receiveShadow = false; o.castShadow = false; this.root.add(o); return o; }, tex = canvasTex("waFace" + c, 256, 200, (g) => face(g, 256, 0.26, [0, 0.05], 1, COLS[c][1]));
      this.B.push(mk(geo((b) => bodyOf(b, C, COLS[c])), C)); this.H.push(mk(geo((b) => headOf(b, C, COLS[c])), C)); const p = new THREE.PlaneGeometry(FW, FH); p.translate(0, FY, FZ + 0.004); const fm = mk(p, faceMat(tex)); fm.layers.set(NOINK); fm.renderOrder = 2; this.F.push(fm); });
  }
  update(f: number) {
    const q = crowdAt(f); this.root.visible = q.on; if (!q.on) return; const M = new THREE.Matrix4(), N = new THREE.Matrix4(), E = new THREE.Euler(0, 0, 0, "YXZ"), c = new THREE.Color();
    this.idx.forEach((l, k) => { l.forEach((s, i) => { M.makeRotationFromEuler(E.set(0, s.a, 0)).setPosition(s.p); this.B[k].setMatrixAt(i, M); const hd = headsAt(f, s.h), aim = Math.atan2(-s.p.x, 1.5 - s.p.z) - s.a, y = s.t * 1.15 + (aim - s.t * 1.15) * hd; N.makeRotationFromEuler(E.set(s.pitch * (1 - hd) + (0.05 + 0.03 * s.row) * hd, y, 0)).setPosition(...HEAD); N.premultiply(M); this.H[k].setMatrixAt(i, N); this.F[k].setMatrixAt(i, N); const v = 0.03 + 0.97 * q.row(s.row); c.setRGB(v, v, Math.min(1, v * 1.02 + 0.03)); this.B[k].setColorAt(i, c); this.H[k].setColorAt(i, c); this.F[k].setColorAt(i, c); });
      for (const o of [this.B[k], this.H[k], this.F[k]]) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; } });
  }
}
void texMat;
