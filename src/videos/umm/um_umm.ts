// OWNER: lead (sets). THE UMM: a gigantic soft square lilac block with sleepy eyes, two short flat feet and no arms, forever deadpan; its little cousin UH and the crew of its control room are the same animal in small.
// The face is painted (Dyn) on a sheet that follows the front. SAFETY: always wider than tall, never a round blob, never a column.
import * as THREE from "three";
import { Bat, TRS } from "./um_bat";
import { cleanMat, glowMat, texMat } from "./um_mat";
import { Dyn, canvasTex, rbox } from "./um_pkit";
import { outline } from "./um_line";
import { ramp } from "./um_skit";
import { blk } from "./um_blk";
import { pillow, sign } from "./um_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./um_glow";
import { UMM, UmmS, UM_PAL, smooth, clamp01 } from "./story";
type C3 = [number, number, number];
const P = UM_PAL, W = UMM.w, H = UMM.h, D = UMM.d, FT = 0.16;
/** the front of the body at (x, y) */
const frontZ = (x: number, y: number) => { const u = Math.abs((2 * x) / W), v = Math.abs((2 * (y - FT)) / (H - FT) - 1); return (D / 2) * Math.pow(Math.max(0.02, 1 - Math.pow(u, 5) - Math.pow(v, 5)), 0.2); };
export type Kind = "umm" | "uh" | "crew";
const KC: Record<Kind, [string, string, string, string]> = { umm: [P.ummDk, P.umm, "#a58af0", "#7a62d4"], uh: ["#e07a4a", "#ffb36a", "#ff9a5a", "#d8703e"], crew: ["#8a6ae8", "#cdb8ff", "#b49cf6", "#7a62d4"] };
/** the face (1024 x 512 for 2.05 x 1.025 m): two wide sleepy eyes far apart, a short flat mouth */
export const drawFace = (g: CanvasRenderingContext2D, k: Kind, lid: number, lx: number, ly: number, mouth: number) => {
  const [, , lidC, lidD] = KC[k], big = k !== "umm", EX = big ? 236 : 262, RX = big ? 118 : 104, RY = big ? 116 : 98, y = 186, ink = "#1c1433";
  g.lineJoin = "round"; g.lineCap = "round";
  for (const s of [-1, 1]) { const x = 512 + s * EX; const E = () => { g.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), n = 2.6; g.lineTo(x + RX * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y + RY * Math.sign(q) * Math.pow(Math.abs(q), 2 / n)); } g.closePath(); };
    E(); g.fillStyle = "#ffffff"; g.fill(); g.save(); E(); g.clip(); const pr = big ? 56 : 48, px = x + lx * (RX - pr) * 0.9, py = y + ly * (RY - pr) * 0.9; g.fillStyle = "#2a1a4a"; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(px - pr * 0.34, py - pr * 0.38, pr * 0.32, 0, 7); g.fill();
    const yl = y - RY + 2 * RY * Math.min(0.9, clamp01(lid)); g.fillStyle = lidC; g.fillRect(x - RX - 20, y - RY - 20, 2 * RX + 40, yl - y + RY + 20); g.fillStyle = lidD; g.fillRect(x - RX - 20, yl - 26, 2 * RX + 40, 26); g.fillStyle = ink; g.fillRect(x - RX - 20, yl - 7, 2 * RX + 40, 15); g.restore(); E(); g.lineWidth = big ? 20 : 15; g.strokeStyle = ink; g.stroke(); }
  g.lineWidth = big ? 26 : 19; g.strokeStyle = ink; if (mouth > 0.05) { g.beginPath(); g.ellipse(512, 372, 30 + 14 * mouth, 20 + 18 * mouth, 0, 0, 7); g.fillStyle = "#4a1a4a"; g.fill(); g.stroke(); } else { g.beginPath(); g.moveTo(438, 372); g.quadraticCurveTo(512, 380, 586, 372); g.stroke(); }
};
const PATCH = (w: number, h: number, y0: number, off: number) => { const g = new THREE.PlaneGeometry(w, h, 24, 14), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), p.getY(i) + y0, frontZ(p.getX(i), p.getY(i) + y0) + off); return g; };
/** the hole of its control room: half width, bottom, top (m) */
export const HOLE = { x: 0.98, y0: 0.36, y1: 1.42 };
export class Umm {
  g = new THREE.Group(); private face = new Dyn(1024, 512); private fm: THREE.MeshBasicMaterial; private body = new THREE.Group();
  constructor(parent: THREE.Object3D, private kind: Kind = "umm", hole = false) {
    const [dk, md] = KC[kind], C = cleanMat(), q = new Bat(), geo = pillow(W, H - FT, D, 5, hole ? 54 : kind === "umm" ? 44 : 22, hole ? (x, y, f) => f === 4 && Math.abs(x) < HOLE.x + 0.02 && y + FT > HOLE.y0 - 0.02 && y + FT < HOLE.y1 + 0.02 : undefined); geo.translate(0, FT, 0);
    q.add(ramp(geo, new THREE.Matrix4(), dk, md, 0.7), C); for (const s of [-1, 1]) q.add(ramp(rbox(0.86, 0.24, 1.0, 0.1, 5), TRS(s * 0.62, 0.12, 0.34), "#5a44b0", kind === "uh" ? "#e8884e" : "#8a70e0"), C); outline(q.build(this.body, true), 0.004);
    // a soft light patch along the top: the same calm shape, no stripe
    const hi = new THREE.Mesh(PATCH(W * 0.8, 0.36, H - 0.36, 0.002), new THREE.MeshBasicMaterial({ map: canvasTex("umTopHi", 256, 64, (g) => { const r = g.createLinearGradient(0, 0, 0, 64); r.addColorStop(0, "rgba(255,255,255,0)"); r.addColorStop(0.4, "rgba(255,255,255,0.45)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 64); const s = g.createLinearGradient(0, 0, 256, 0); s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(0.2, "rgba(0,0,0,0)"); s.addColorStop(0.8, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,1)"); g.globalCompositeOperation = "destination-out"; g.fillStyle = s; g.fillRect(0, 0, 256, 64); }), transparent: true, depthWrite: false, opacity: 0.55, fog: false })); hi.layers.set(NOINK); this.body.add(hi);
    this.fm = new THREE.MeshBasicMaterial({ map: this.face.tex, transparent: true, depthWrite: false, fog: false }); const fp = new THREE.Mesh(PATCH(2.05, 1.025, 1.58, 0.006), this.fm); fp.layers.set(NOINK); fp.renderOrder = 2; fp.frustumCulled = false; this.body.add(fp); this.g.add(this.body); this.g.matrixAutoUpdate = false; parent.add(this.g);
  }
  set(o: UmmS, tint: C3) {
    this.g.visible = o.on; if (!o.on) return; const sy = o.s * (1 + o.sq), sx = o.s * (1 - 0.62 * o.sq), a = o.yaw + o.tw, c = Math.cos(a), n = Math.sin(a), k = (o.sh * o.s) / H;
    this.g.matrix.set(c * sx, k, n * sx, o.p[0], 0, sy, 0, o.p[1], -n * sx, 0, c * sx, o.p[2], 0, 0, 0, 1); this.g.matrixWorldNeedsUpdate = true;
    const L = Math.round(o.lid * 50) / 50, x = Math.round(o.look[0] * 50) / 50, y = Math.round(o.look[1] * 50) / 50, m = Math.round(o.mouth * 10) / 10; this.face.set(`${L}|${x}|${y}|${m}`, (g) => drawFace(g, this.kind, L, x, y, m)); this.fm.color.setRGB(...tint);
  }
}
/** THE UMM WITH THE DOOR: one broad front plate on a hinge at its (screen-left) side; behind it the bright control room with its word and three little UMMs */
export class UmmRoom {
  u: Umm; private door = new THREE.Group(); private room = new THREE.Group(); private crew: Umm[] = []; private sign: THREE.MeshBasicMaterial; private cap: THREE.Group; private btn: THREE.MeshBasicMaterial[] = []; private glow: Glows;
  constructor(parent: THREE.Object3D) {
    this.u = new Umm(parent, "umm", true); const R = this.u.g, C = cleanMat(), { x: X, y0, y1 } = HOLE, zF = D / 2 - 0.03, zB = -0.3, t = 0.07;
    { const q = new Bat(), G = glowMat(0.5); blk(q, -X, X, y0, y1, zB - 0.05, zB, ["#ff9a3a", "#ffd66a"], 0.004, G); blk(q, -X, X, y0 - 0.06, y0, zB, zF, ["#c84a8a", "#e85a9a"], 0.004, G); blk(q, -X, X, y1, y1 + 0.06, zB, zF, "#ffb04a", 0.004, G); for (const s of [-1, 1]) blk(q, s * X, s * (X + 0.06), y0, y1, zB, zF, ["#f07a4a", "#ffc05a"], 0.004, G);
      // the long desk of the control room: broad, square, big square keys
      blk(q, -X, X, y0, y0 + 0.2, zB, zB + 0.42, ["#3a2a9a", "#5a44d0"], 0.02, G); outline(q.build(this.room), 0.003);
      const f = new Bat(); for (const [a, b, c, d] of [[-X - t, X + t, y0 - t, y0 + 0.01], [-X - t, X + t, y1 - 0.01, y1 + t], [-X - t, -X + 0.01, y0 - t, y1 + t], [X - 0.01, X + t, y0 - t, y1 + t]]) blk(f, a, b, c, d, zF - 0.06, D / 2 + 0.03, ["#6a50c8", "#8a70e0"], 0.012, C); outline(f.build(this.room, true), 0.004);
      ["#ff4a5a", "#3adcc0", "#ffe04a", "#4a9aff", "#ff7ad0"].forEach((c, i) => { const m = new THREE.MeshBasicMaterial({ color: c, fog: false }), k = new THREE.Mesh(rbox(0.2, 0.1, 0.02, 0.008, 2), m); k.position.set((i - 2) * 0.34, y0 + 0.1, zB + 0.43); this.room.add(k); this.btn.push(m); }); }
    this.sign = new THREE.MeshBasicMaterial({ map: this.word(true), transparent: true, depthWrite: false, fog: false }); const s = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 0.45), this.sign); s.position.set(0, 1.12, zF - 0.16); s.layers.set(NOINK); s.renderOrder = 3; this.room.add(s);
    for (let i = 0; i < 3; i++) this.crew.push(new Umm(this.room, "crew"));
    { const q = new Bat(), w = 2 * X + 0.1, h = y1 - y0 + 0.1; q.add(ramp(rbox(w, h, 0.11, 0.05, 4), TRS(w / 2, h / 2, 0), "#8468dc", "#b49cf4"), C); outline(q.build(this.door, true), 0.004); const i = new Bat(); blk(i, 0.12, w - 0.12, 0.12, h - 0.12, -0.075, -0.05, ["#ff9a4a", "#ffc86a"], 0.02, C); outline(i.build(this.door), 0.003); this.door.position.set(-X - 0.05, y0 - 0.05, D / 2 + 0.05); }
    this.cap = makeCap(); R.add(this.room, this.door, this.cap); this.glow = new Glows(R, [{ p: new THREE.Vector3(0, 0.95, D / 2 + 0.3), s: 4.6 }], 0.2, true);
  }
  private word(on: boolean) { return canvasTex("umSignal" + on, 1376, 360, (g) => { g.fillStyle = "#1c1433"; g.beginPath(); g.roundRect(8, 8, 1360, 344, 60); g.fill(); g.fillStyle = "#3a1a7a"; g.beginPath(); g.roundRect(30, 30, 1316, 300, 44); g.fill(); sign(g, "SIGNAL", 688, 190, 292, "#ffffff", "#1c1433", 0.1, 1220); }); }
  update(o: UmmS, f: number, tint: C3, room: { k: number; crew: number; hop: (i: number) => number }) {
    this.u.set(o, tint); if (!o.on) return; const open = o.door > 0.004 || o.glow > 0; this.room.visible = open; this.door.rotation.y = -2.25 * o.door; this.sign.color.set("#8a7ad0").lerp(new THREE.Color("#fff2a0"), Math.min(1, room.k)).multiplyScalar(0.55 + 0.75 * room.k);
    this.btn.forEach((m, i) => { const c = ["#ff4a5a", "#3adcc0", "#ffe04a", "#4a9aff", "#ff7ad0"][i], up = Math.floor(f / 9) % 5 === i ? 1.35 : 0.85; m.color.set(c).multiplyScalar(up); });
    this.crew.forEach((u, i) => u.set({ ...o, open: false, on: true, p: [(i - 1) * 0.6, HOLE.y0 + 0.2 + room.hop(i), 0.02], s: 0.145, sq: 0.02 * Math.sin(f * 0.3 + i * 2), sh: 0, tw: 0, yaw: (1 - room.crew) * [0.9, -0.7, -1.1][i], lid: Math.max(0.36, i === 1 ? 0 : 0.44), look: [0, 0.05], mouth: 0, cap: undefined }, [1, 0.98, 0.95]));
    this.cap.visible = o.cap !== undefined; if (o.cap !== undefined) { this.cap.position.set(0.42 * Math.min(1, o.cap), H - 0.03 + o.cap / Math.max(0.5, 1 + o.sq), 0.05); this.cap.rotation.z = o.capR ?? 0; } this.glow.col(0, new THREE.Color("#ffb45a"), 0.13 * o.glow); this.glow.commit(open);
  }
}
/** the stage manager's cap: a broad low square box, a flat short peak in front */
export const makeCap = () => { const g = new THREE.Group(), q = new Bat(), C = cleanMat(); q.add(ramp(rbox(1.02, 0.3, 0.8, 0.09, 5), TRS(0, 0.2, 0), "#b01450", "#ff4a78"), C); blk(q, -0.52, 0.52, 0.02, 0.14, -0.41, 0.41, "#ffcf3a", 0.03, C, 4); blk(q, -0.5, 0.5, 0.0, 0.055, 0.3, 0.72, ["#5a1a7a", "#7a2a9a"], 0.02, C, 4); outline(q.build(g, true), 0.004); return g; };
/** THE CLOTH: a big square piece laid over it, its hem in calm broad folds; on the floor it is one flat heap */
export class Cloth {
  g = new THREE.Group();
  constructor(parent: THREE.Object3D, w = W * 1.13, h = H * 1.06, d = D * 1.3, c: [string, string, string] = ["#0f8f8a", "#34d0b4", "#fff0c0"], seg = 40, n = 5, big = false) {
    const geo = pillow(w, h * 1.12, d, n, seg, big ? (_x, y) => y < h * 0.12 : undefined), p = geo.getAttribute("position"), uv = geo.getAttribute("uv") as THREE.BufferAttribute, col = new Float32Array(p.count * 3), A = new THREE.Color(c[0]), B = new THREE.Color(c[1]), S = new THREE.Color(c[2]), k = new THREE.Color();
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i) - h * 0.12, z = p.getZ(i); const an = Math.atan2(z / d, x / w), u = clamp01(1 - y / (h * 0.8)), fold = 0.055 * Math.pow(u, 1.4) * Math.sin(an * 8 + 0.6), fl = 1 + 0.1 * u * u + fold; x *= fl; z *= fl; y = Math.max(0, y) + (u > 0.97 ? 0.02 * Math.sin(an * 8 + 0.6) : 0); p.setXYZ(i, x, y, z); k.copy(A).lerp(B, clamp01(y / h)); void S; col.set([k.r, k.g, k.b], i * 3); uv.setXY(i, 0.5, y / h); }
    geo.deleteAttribute("normal"); const key = (i: number) => `${Math.round(p.getX(i) * 1e3)},${Math.round(p.getY(i) * 1e3)},${Math.round(p.getZ(i) * 1e3)}`, M = new Map<string, THREE.Vector3>(); geo.computeVertexNormals(); const nn = geo.getAttribute("normal"); for (let i = 0; i < p.count; i++) { const q = key(i), v = M.get(q) ?? new THREE.Vector3(); v.add(new THREE.Vector3(nn.getX(i), nn.getY(i), nn.getZ(i))); M.set(q, v); } for (let i = 0; i < p.count; i++) { const v = M.get(key(i))!.clone().normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); const map = canvasTex("umCloth" + big + c.join(""), 64, 1024, (g) => { const r = g.createLinearGradient(0, 1024, 0, 0); r.addColorStop(0, c[0]); r.addColorStop(0.75, c[1]); r.addColorStop(1, c[1]); g.fillStyle = r; g.fillRect(0, 0, 64, 1024); g.fillStyle = c[2]; g.fillRect(0, 836, 64, 88); g.fillRect(0, 800, 64, 14); if (big) { g.fillRect(0, 170, 64, 74); g.fillRect(0, 262, 64, 14); } }), m = new THREE.Mesh(geo, texMat(map, big ? 0.22 : 0)); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; outline([m], 0.004); this.g.add(m); parent.add(this.g); this.h = h; void smooth; this.full = m; const lh = h * 0.2, lb = new Bat(); lb.add(ramp(pillow(w * 1.22, lh * 2, d * 1.42, 3.4, 26, (_x, y) => y < lh), TRS(0, -lh, 0), c[0], c[1]), cleanMat()); const lm = lb.build(this.g, true); outline(lm, 0.004); this.low = lm[0]; this.low.visible = false;
  }
  private h: number; private full!: THREE.Mesh; private low!: THREE.Mesh;
  /** y > 0: still in the air; y < 0: slid down so far */
  set(p: C3, yaw: number, y: number, sq: number) { const dn = clamp01(-y / this.h); this.g.position.set(p[0], p[1] + Math.max(0, y), p[2]); this.g.rotation.y = yaw; const s = Math.max(0.15, 1 - dn), fl = dn > 0.84; this.full.visible = !fl; this.low.visible = fl; if (fl) { const q = 1 + sq * 0.6; this.g.scale.set(2 - q, q, 2 - q); return; } this.g.scale.set(1 + 0.12 * dn - 0.4 * sq, s * (1 + sq), 1 + 0.12 * dn - 0.4 * sq); }
}
