// OWNER: lead (sets). THE CAR: a big boxy toy van like a doll's house, cherry red with a cream roof and square lamps; its whole side towards us is one open window line, the door hides everything below the chest. A broad flat dashboard, the square panel that counts BEANs.
// THE DRIVER: a dead serious sheep of square wool; it is always wide awake, eyes on the road. No wheel, no lever, no knob anywhere.
import * as THREE from "three";
import { Bat, TRS } from "./cd_bat";
import { cleanMat, glowMat } from "./cd_mat";
import { Dyn, rbox } from "./cd_pkit";
import { blk } from "./cd_blk";
import { NOINK } from "../bridge/ink";
import { outline, card } from "./cd_line";
import { ramp } from "./cd_skit";
import { twoTone } from "../bridge/shade";
import { CAR, CD_PAL as P, carAt, sheepAt, countAt, flapAt, nightAt, shotAt, tunLamp, hookSide } from "./story";
const RED: [string, string] = ["#b80f36", "#f02a42"], CR: [string, string] = ["#f2c98e", "#fff3d6"], IN: [string, string] = ["#2c2380", "#4a3cb0"];
const faceMat = (map: THREE.Texture) => twoTone(new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color("#ffffff"), emissiveMap: map, emissiveIntensity: 0.22, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
/** the sheep's face: two big calm round eyes, always open; a short straight mouth */
const face = (g: CanvasRenderingContext2D, w: number, lk: [number, number], lid: number) => {
  const k = w / 512; g.save(); g.scale(k, k); g.lineCap = g.lineJoin = "round"; const disc = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for (const s of [-1, 1]) { const x = 256 + s * 118, y = 214, r = 104; disc(x, y, r + 10, "#140c22"); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); disc(x, y, r, "#ffffff"); const px = x + lk[0] * 46, py = y + 6 + lk[1] * 40; disc(px, py, 54, "#ffb02e"); disc(px, py, 40, "#1c1433"); disc(px - 12, py - 13, 11, "#ffffff"); const yl = y - r + 2 * r * lid; g.fillStyle = "#a08a94"; g.fillRect(x - r - 6, y - r - 8, 2 * r + 12, yl - y + r + 8); g.strokeStyle = "#140c22"; g.lineWidth = 13; g.beginPath(); g.moveTo(x - r - 6, yl); g.lineTo(x + r + 6, yl); g.stroke(); g.restore(); }
  g.fillStyle = "#c8a8a4"; g.beginPath(); g.roundRect(198, 356, 116, 50, 22); g.fill(); g.fillStyle = "#2a1c3c"; g.beginPath(); g.roundRect(214, 360, 84, 26, 13); g.fill(); g.strokeStyle = "#140c22"; g.lineWidth = 13; g.beginPath(); g.moveTo(188, 452); g.lineTo(324, 452); g.stroke(); g.restore();
};
class Sheep {
  root = new THREE.Group(); private head = new THREE.Group(); private dyn = new Dyn(1024, 1088);
  constructor(parent: THREE.Object3D) {
    const C = glowMat(0.3), b = new Bat(), W: [string, string] = ["#f0e0d8", "#fffaf0"], D: [string, string] = ["#54424c", "#75606a"];
    // the body: a block of square wool
    blk(b, -0.23, 0.23, 0.3, 1.0, -0.2, 0.2, W, 0.09, C, 4); for (const [x, y, s] of [[-0.17, 0.98, 0.2], [0.17, 0.98, 0.2], [0, 1.0, 0.2]]) blk(b, x - s / 2, x + s / 2, y - s / 2, y + s / 2, -0.17, 0.21, W, 0.06, C, 4); outline(b.build(this.root, true), 0.005);
    // the head: a dark flat face in a square frame of wool, flat ears
    const h = new Bat(); blk(h, -0.17, 0.17, -0.14, 0.19, -0.14, 0.14, D, 0.06, C, 4); blk(h, -0.215, 0.215, -0.1, 0.235, -0.2, 0.08, W, 0.07, C, 4);
    for (const [x, y, w, t] of [[-0.145, 0.235, 0.15, 0.13], [0, 0.25, 0.16, 0.15], [0.145, 0.235, 0.15, 0.13]]) blk(h, x - w / 2, x + w / 2, y - t / 2, y + t / 2, -0.17, 0.17, W, 0.055, C, 4);
    for (const s of [-1, 1]) h.add(rbox(0.15, 0.075, 0.1, 0.03, 4), C, TRS(s * 0.262, 0.1, 0.0, 0, 0, -s * 0.22), "#6e5a64"); outline(h.build(this.head, true), 0.005);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.34), faceMat(this.dyn.tex)); f.position.set(0, 0.02, 0.1412); f.layers.set(NOINK); f.renderOrder = 2; f.frustumCulled = false; this.head.add(f); this.head.position.set(0, 1.25, 0.03); this.head.rotation.order = "YXZ"; this.root.add(this.head); this.root.position.set(CAR.sheep, 0, -0.02); parent.add(this.root);
  }
  update(f: number) { const o = sheepAt(f), r = (v: number) => Math.round(v * 40) / 40; this.root.scale.set(1 - 0.6 * o.sq, 1 + o.sq, 1); this.root.rotation.z = -0.4 * o.roll * -1; this.head.rotation.set(o.pitch, o.yaw, -o.roll); const lk: [number, number] = [r(Math.max(-1, Math.min(1, o.look[0]))), r(o.look[1])], l = r(o.lid); this.dyn.set(`${lk}|${l}`, (g) => face(g, 1024, lk, l)); }
}
/** the painted panel: a small bean head and the number */
const panel = (g: CanvasRenderingContext2D, n: number, flap: number) => {
  g.fillStyle = "#1a1040"; g.fillRect(0, 0, 640, 600); g.fillStyle = "#fff3d0"; g.beginPath(); g.roundRect(26, 26, 588, 548, 54); g.fill();
  g.save(); g.beginPath(); g.roundRect(26, 26, 588, 548, 54); g.clip(); g.lineWidth = 15; g.strokeStyle = "#1a1040"; g.lineJoin = g.lineCap = "round";
  // the sleeping bean head
  g.fillStyle = "#ffcfae"; g.beginPath(); g.ellipse(178, 318, 116, 122, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#7a4527"; g.beginPath(); g.moveTo(66, 300); g.quadraticCurveTo(66, 176, 190, 176); g.quadraticCurveTo(292, 180, 292, 296); g.quadraticCurveTo(250, 226, 160, 236); g.quadraticCurveTo(100, 246, 66, 300); g.fill(); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(178 + s * 46 - 26, 322); g.quadraticCurveTo(178 + s * 46, 348, 178 + s * 46 + 26, 322); g.stroke(); } g.fillStyle = "#ff5a4a"; g.beginPath(); g.arc(178, 366, 17, 0, 7); g.fill();
  g.translate(458, 306); g.scale(1, Math.max(0.04, 1 - flap)); g.fillStyle = "#e8203a"; g.font = "900 400px 'Inter Display', 'Inter', 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 34; g.strokeText(String(n), 0, 14); g.fillText(String(n), 0, 14); g.restore();
};
/** in his close-ups sheep and panel wait beside the picture: nobody is ever cut by the edge */
const nearShot = (f: number) => hookSide(f) || shotAt(f).id === 3 || shotAt(f).id === 6;
export class Car {
  root = new THREE.Group(); private body = new THREE.Group(); private wheels: THREE.Group[] = []; private sheep: Sheep; private dyn = new Dyn(640, 600); private pm: THREE.MeshLambertMaterial; private lamp: THREE.MeshBasicMaterial; private tail: THREE.MeshBasicMaterial; private flap = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const C = cleanMat(), b = new Bat(), z = CAR.side, { x0, x1, wl, wr, sill, top } = CAR;
    // the two long sides below the window line; the far one is violet inside
    blk(b, x0, x1, 0.17, sill, z - 0.12, z, RED, 0.05, C, 4); blk(b, x0, x1, 0.17, sill, -z, -z + 0.1, IN, 0.04); blk(b, x0, x0 + 0.1, 0.17, sill, -z, z, RED, 0.04); blk(b, x1 - 0.1, x1, 0.17, sill, -z, z, RED, 0.04); blk(b, x0 + 0.03, x1 - 0.03, 0.14, 0.24, -z + 0.03, z - 0.03, "#2a1a5a", 0.03);
    // two calm door fields + one broad cream band
    for (const [a, c] of [[x0 + 0.09, -0.005], [0.045, x1 - 0.09]]) { { const q = new Bat(); { const w = c - a, h = 0.64, mx = (dz: number) => TRS((a + c) / 2, 0.58, z + dz); q.add(card(w, h, 0.035), C, mx(0.012), "#140a24"); q.add(ramp(card(w - 0.014, h - 0.014, 0.029), mx(0.016), "#c4143a", "#f8364a"), C); } for (const [y0, y1, dz, col] of [[0.477, 0.583, 0.0205, "#140a24"], [0.486, 0.574, 0.0225, "#ffe9c0"]] as [number, number, number, string][]) { const e = col === "#140a24" ? 0 : 0.009, g = new THREE.PlaneGeometry(c - a - 2 * e, y1 - y0); g.translate((a + c) / 2, (y0 + y1) / 2, z + dz); q.add(g, C, undefined, col); } q.build(this.body, false, NOINK); } }
    // the frame of the big open window: four square pillars, the header; the sill = one broad cream ledge
    { const q = new Bat();
    for (const s of [-1, 1]) for (const [a, c] of [[x0, wl], [wr, x1]]) blk(q, a, c, sill - 0.05, top + 0.05, s > 0 ? z - 0.12 : -z, s > 0 ? z : -z + 0.1, ["#d01c3c", "#f02a42"], 0.035, C, 4);
    blk(q, x0 - 0.02, x1 + 0.02, sill - 0.045, sill + 0.03, z - 0.16, z + 0.045, CR, 0.03, C, 4); blk(q, x0, x1, sill - 0.04, sill + 0.02, -z - 0.03, -z + 0.12, IN, 0.02);
    for (const s of [-1, 1]) blk(q, x0, x1, top - 0.02, top + 0.1, s > 0 ? z - 0.1 : -z, s > 0 ? z : -z + 0.1, ["#c4143a", "#f02a42"], 0.03);
    outline(q.build(this.body, true), 0.01); }
    // the roof: one thick cream slab
    blk(b, x0 - 0.09, x1 + 0.09, top + 0.06, top + 0.27, -z - 0.09, z + 0.09, CR, 0.09, C, 5);
    // the dashboard: one broad block, flat on top
    blk(b, 0.47, wr + 0.02, 0.6, 1.005, -z + 0.12, z - 0.12, ["#33248c", "#5a45c8"], 0.04, C, 4);
    // bumpers + the frames of the square lamps
    blk(b, x1 - 0.02, x1 + 0.12, 0.17, 0.31, -z + 0.02, z + 0.02, CR, 0.045, C, 4); blk(b, x0 - 0.12, x0 + 0.02, 0.17, 0.31, -z + 0.02, z + 0.02, CR, 0.045, C, 4); blk(b, x1 - 0.02, x1 + 0.08, 0.5, 0.82, z - 0.36, z - 0.02, CR, 0.04, C, 4); blk(b, x0 - 0.07, x0 + 0.02, 0.54, 0.78, z - 0.3, z - 0.02, CR, 0.035, C, 4);
    // the wheel boxes
    for (const x of [-0.46, 0.62]) blk(b, x - 0.245, x + 0.245, 0.12, 0.43, z - 0.1, z + 0.026, "#3a1238", 0.06, C, 4);
    outline(b.build(this.body, true), 0.008);
    this.lamp = new THREE.MeshBasicMaterial({ color: "#ffe9a0", fog: false }); this.tail = new THREE.MeshBasicMaterial({ color: "#ff8a3a", fog: false }); const l = new THREE.Mesh(rbox(0.08, 0.24, 0.27, 0.03, 4), this.lamp); l.position.set(x1 + 0.075, 0.66, z - 0.19); const t = new THREE.Mesh(rbox(0.06, 0.16, 0.2, 0.025, 4), this.tail); t.position.set(x0 - 0.065, 0.66, z - 0.16); outline([l, t], 0.004); this.body.add(l, t);
    for (const x of [-0.46, 0.62]) for (const s of [1, -1]) { const g = new THREE.Group(), q = new Bat(); const tyre = new THREE.CylinderGeometry(0.2, 0.2, 0.13, 72); tyre.rotateX(Math.PI / 2); q.add(tyre, C, undefined, "#251a48"); outline(q.build(g, true), 0.004);
      { const r = new Bat(), put = (k: THREE.BufferGeometry, dz: number, c: string) => { if (s < 0) k.rotateY(Math.PI); k.translate(0, 0, s * (0.065 + dz)); r.add(k, C, undefined, c); }; put(new THREE.CircleGeometry(0.133, 72), 0.002, "#140a24"); put(new THREE.CircleGeometry(0.1245, 72), 0.004, "#ffd23c"); put(card(0.132, 0.132, 0.026), 0.006, "#140a24"); put(card(0.116, 0.116, 0.02), 0.008, "#e8203a"); r.build(g, false, NOINK); }
      g.position.set(x, CAR.wheel + 0.028, s * (z - 0.02)); this.root.add(g); this.wheels.push(g); }
    // THE PANEL on the dashboard
    { const q = new Bat(); blk(q, -0.135, 0.135, -0.13, 0.13, -0.04, 0.035, ["#e8902a", "#ffd23c"], 0.035, C, 4); outline(q.build(this.flap, true), 0.004); this.pm = twoTone(new THREE.MeshLambertMaterial({ map: this.dyn.tex, emissive: new THREE.Color("#ffffff"), emissiveMap: this.dyn.tex, emissiveIntensity: 0.25 })); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.235, 0.22), this.pm); m.position.z = 0.0365; m.layers.set(NOINK); this.flap.add(m); this.flap.position.set(CAR.panel, 1.13, 0.27); this.body.add(this.flap); }
    this.sheep = new Sheep(this.body); this.root.add(this.body); parent.add(this.root);
  }
  update(f: number) {
    const c = carAt(f), a = c.rot, px = 0.08, py = 0.2; this.root.position.set(c.x + px - px * Math.cos(a) - py * Math.sin(a), c.y + py + px * Math.sin(a) - py * Math.cos(a), 0); this.root.rotation.z = -a; this.body.scale.set(1, 1 + 0.35 * c.sq, 1); const by = nearShot(f) ? 0.5 : 0; this.sheep.root.position.x = CAR.sheep + by; this.flap.position.x = CAR.panel + by; this.wheels.forEach((w) => { w.rotation.z = -c.wheel; w.scale.y = 1; });
    const n = nightAt(f), tl = shotAt(f).id === 5 ? tunLamp(f) : 0; this.lamp.color.set("#fff0b8").multiplyScalar(0.95 + 0.35 * n); this.tail.color.set("#ff8a3a").lerp(new THREE.Color("#ff4a3a"), n * 0.5); const k = countAt(f), fl = flapAt(f); this.dyn.set(`${k}|${fl.toFixed(2)}`, (g) => panel(g, k, fl)); this.pm.emissiveIntensity = 0.22 + 0.4 * n + 0.1 * tl; this.flap.scale.setScalar(1 + 0.16 * fl); this.sheep.update(f);
  }
}
void P;
