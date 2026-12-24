// OWNER: lead (sets). THE BUTTON CABINET: a broad, low, boxy yellow cabinet with one very large flat square red plate; a flat square lamp on its lid. Its back is open: THE LIVING ROOM of the hamster.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat, glowMat, texMat } from "./bu_mat";
import { canvasTex, Dyn, rbox } from "./bu_pkit";
import { blk } from "./bu_blk";
import { ramp, mixH } from "./bu_skit";
import { outline, card } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { CAB, HamS } from "./story";
export const YEL: [string, string] = ["#ffae12", "#ffd91e"], CAPC: [string, string] = ["#f08a1c", "#ffa92e"];
/** a flat sheet with its own dark contour (NOINK) */
export const sheet = (B: Bat, w: number, h: number, r: number, x: number, y: number, z: number, c: string, t = 0.007, m: THREE.Material = cleanMat()) => { if (t > 0) B.add(card(w + 2 * t, h + 2 * t, r + t), m, TRS(x, y, z), "#140a24"); B.add(card(w, h, r), m, TRS(x, y, z + 0.002), c); };
/** the colour of the plate / the lamp: they carry their own light */
export const lampMat = (c: string, k = 0.25) => { const m = twoTone(new THREE.MeshLambertMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: k })); return m; };
const faceMat = (map: THREE.Texture, k = 0.22) => twoTone(new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color("#ffffff"), emissiveMap: map, emissiveIntensity: k, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
/** the hamster's face: a cream blaze and two huge cream cheek pouches, big calm eyes, a short straight mouth, two square front teeth */
const hamFace = (g: CanvasRenderingContext2D, w: number, lk: [number, number], lid: number) => {
  const k = w / 512; g.save(); g.scale(k, k); g.lineCap = g.lineJoin = "round"; const disc = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.fillStyle = "#fff2d8"; g.beginPath(); g.roundRect(196, -40, 120, 330, 56); g.fill(); g.beginPath(); g.roundRect(6, 254, 500, 186, 88); g.fill(); for (const s of [-1, 1]) { g.fillStyle = "rgba(255,120,120,0.5)"; g.beginPath(); g.ellipse(256 + s * 178, 336, 46, 32, 0, 0, 7); g.fill(); }
  for (const s of [-1, 1]) { const x = 256 + s * 124, y = 170, r = 92; disc(x, y, r + 10, "#140c22"); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); disc(x, y, r, "#ffffff"); const px = x + lk[0] * 42, py = y + 4 + lk[1] * 40; disc(px, py, 48, "#2a1622"); disc(px - 13, py - 15, 13, "#ffffff"); const yl = y - r + 2 * r * lid; g.fillStyle = "#f0a048"; g.fillRect(x - r - 6, y - r - 8, 2 * r + 12, yl - y + r + 8); g.strokeStyle = "#140c22"; g.lineWidth = 13; g.beginPath(); g.moveTo(x - r - 6, yl); g.lineTo(x + r + 6, yl); g.stroke(); g.restore(); }
  g.strokeStyle = "#140c22"; g.fillStyle = "#ffffff"; g.lineWidth = 9; for (const s of [-1, 1]) { g.beginPath(); g.roundRect(256 + (s < 0 ? -40 : 0), 350, 40, 48, 9); g.fill(); g.stroke(); } g.lineWidth = 13; g.beginPath(); g.moveTo(186, 350); g.lineTo(326, 350); g.stroke(); g.fillStyle = "#ff5a7a"; g.beginPath(); g.roundRect(222, 268, 68, 42, 20); g.fill(); g.lineWidth = 11; g.stroke(); g.restore();
};
export class Hamster {
  root = new THREE.Group(); private head = new THREE.Group(); private dyn = new Dyn(1024, 900);
  constructor(parent: THREE.Object3D) {
    const C = glowMat(0.34), b = new Bat(), F: [string, string] = ["#f0982e", "#ffbe5a"], G: [string, string] = ["#8a1a5c", "#c92f80"];
    for (const s of [-1, 1]) blk(b, s * 0.09 - 0.065, s * 0.09 + 0.065, 0, 0.055, -0.06, 0.15, "#5a34c8", 0.025, C, 4);
    blk(b, -0.18, 0.18, 0.04, 0.42, -0.12, 0.125, G, 0.05, C, 5); for (const s of [-1, 1]) { blk(b, s * 0.205 - 0.045, s * 0.205 + 0.045, 0.16, 0.38, -0.07, 0.08, G, 0.035, C, 4); blk(b, s * 0.205 - 0.05, s * 0.205 + 0.05, 0.135, 0.19, -0.075, 0.085, "#ff9cc4", 0.02, C, 4); }
    outline(b.build(this.root, true), 0.003);
    // the broad shawl collar of the dressing gown
    { const q = new Bat(); for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(s * 0.03, 0.42); sh.lineTo(s * 0.15, 0.42); sh.lineTo(s * 0.075, 0.2); sh.lineTo(0, 0.13); sh.lineTo(0, 0.27); sh.closePath(); const o = new THREE.ShapeGeometry(sh); o.translate(0, 0, 0.128); q.add(o, C, undefined, "#ff9cc4"); } q.build(this.root, false, NOINK); }
    const h = new Bat(); blk(h, -0.185, 0.185, -0.15, 0.17, -0.14, 0.14, F, 0.08, C, 6); for (const s of [-1, 1]) { blk(h, s * 0.135 - 0.036, s * 0.135 + 0.036, 0.125, 0.198, -0.03, 0.03, F, 0.028, C, 4); blk(h, s * 0.17 - 0.06, s * 0.17 + 0.06, -0.145, 0.0, -0.1, 0.12, ["#f0d8b0", "#fff2d8"], 0.05, C, 5); }
    outline(h.build(this.head, true), 0.003); { const q = new Bat(); for (const s of [-1, 1]) q.add(card(0.04, 0.034, 0.014), C, TRS(s * 0.135, 0.17, 0.0315), "#ff9c9c"); q.build(this.head, false, NOINK); }
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.3), faceMat(this.dyn.tex)); f.position.set(0, 0.0, 0.1415); f.layers.set(NOINK); f.renderOrder = 2; f.frustumCulled = false; this.head.add(f); this.head.position.set(0, 0.585, 0.05); this.head.rotation.order = "YXZ"; this.root.add(this.head); parent.add(this.root);
  }
  update(o: HamS) { const r = (v: number) => Math.round(v * 40) / 40, lk: [number, number] = [r(Math.max(-1, Math.min(1, o.look[0]))), r(Math.max(-1, Math.min(1, o.look[1])))], l = r(o.lid); this.head.rotation.set(0.6 * o.hp, o.hy, 0); this.root.position.y = o.hop; this.dyn.set(`${lk}|${l}`, (g) => hamFace(g, 1024, lk, l)); }
}
const paper = () => canvasTex("buPaper", 640, 460, (g) => { g.fillStyle = "#fff8e6"; g.fillRect(0, 0, 640, 460); g.fillStyle = "#5a5478"; g.beginPath(); g.roundRect(44, 40, 552, 62, 14); g.fill(); g.fillStyle = "#ffb43c"; g.beginPath(); g.roundRect(44, 136, 250, 270, 18); g.fill(); g.fillStyle = "#e0506a"; g.beginPath(); g.roundRect(110, 206, 118, 130, 26); g.fill(); g.fillStyle = "#b8b0c8"; for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(334, 140 + i * 72, 262, 34, 12); g.fill(); } });
const wallp = () => canvasTex("buWallp", 512, 512, (g) => { g.fillStyle = "#1fa59c"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#27b6aa"; for (const [x, y] of [[128, 128], [384, 384]]) { g.beginPath(); g.roundRect(x - 82, y - 82, 164, 164, 34); g.fill(); } }, true);
/** THE LIVING ROOM (its own +z looks out of the open back) */
export class Room {
  root = new THREE.Group(); ham: Hamster; private pic = new THREE.Group(); private lamp = new THREE.Group(); private knob: THREE.Mesh; private all = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const G = glowMat(0.42), H = CAB.w / 2 - 0.058, y0 = 0.1, y1 = CAB.h - 0.08, zb = -0.245, zf = 0.3, b = new Bat(), n = new Bat(); this.root.rotation.y = Math.PI; parent.add(this.root); this.root.add(this.all);
    { const w = new THREE.PlaneGeometry(2 * H, y1 - y0), uv = w.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.5, uv.getY(i) * 1.75); w.translate(0, (y0 + y1) / 2, zb); n.add(w, texMat(wallp(), 0.42)); }
    for (const s of [-1, 1]) { const w = new THREE.PlaneGeometry(zf - zb, y1 - y0); w.rotateY(-s * Math.PI / 2); w.translate(s * H, (y0 + y1) / 2, (zb + zf) / 2); n.add(ramp(w, TRS(0, 0, 0), "#157f7c", "#1c958e"), G); }
    { const w = new THREE.PlaneGeometry(2 * H, zf - zb); w.rotateX(Math.PI / 2); w.translate(0, y1, (zb + zf) / 2); n.add(w, G, undefined, "#ffe2b0"); const f = new THREE.PlaneGeometry(2 * H, zf - zb); f.rotateX(-Math.PI / 2); f.translate(0, y0, (zb + zf) / 2); n.add(f, G, undefined, "#c8743c"); const r = card(0.56, 0.36, 0.05); r.rotateX(-Math.PI / 2); r.translate(-0.06, y0 + 0.004, 0.06); n.add(r, G, undefined, "#ffd04a"); }
    // a broad skirting board
    { const w = new THREE.PlaneGeometry(2 * H, 0.07); w.translate(0, y0 + 0.035, zb + 0.004); n.add(w, G, undefined, "#fff0d0"); }
    n.build(this.root, false, NOINK);
    // the table with the newspaper
    const tx = 0.245; blk(b, tx - 0.115, tx + 0.115, y0, y0 + 0.23, -0.1, 0.13, ["#7a3a2a", "#a8562e"], 0.02, G, 3); blk(b, tx - 0.13, tx + 0.13, y0 + 0.215, y0 + 0.265, -0.125, 0.16, "#ffb45a", 0.018, G, 4); outline(b.build(this.all, true), 0.003);
    { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.235, 0.17), texMat(paper(), 0.5)), k = new THREE.Mesh(card(0.249, 0.184, 0.004), new THREE.MeshBasicMaterial({ color: "#140a24" })); for (const [m, dz] of [[k, 0], [t, 0.002]] as [THREE.Mesh, number][]) { m.rotation.x = -0.62; m.position.set(tx, y0 + 0.325 + dz, 0.05 + dz); m.layers.set(NOINK); m.renderOrder = 1; this.all.add(m); } const q = new Bat(); { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.12, 0); s.lineTo(0, 0.1); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: false }); e.rotateY(-Math.PI / 2); e.translate(tx + 0.09, y0 + 0.265, -0.03); q.add(e, G, undefined, "#8a4a6a"); } q.build(this.all, false, NOINK); }
    // the picture on the wall: it hangs right on the back of the button
    this.knob = new THREE.Mesh(rbox(0.24, 0.24, 0.12, 0.02, 3), lampMat("#e8283c", 0.35)); outline([this.knob], 0.002); this.knob.position.set(-CAB.px + 0.03, CAB.py + 0.02, zb - 0.05); this.root.add(this.knob);
    { const q = new Bat(), f = new Bat(); blk(q, -0.13, 0.13, -0.115, 0.115, -0.012, 0.012, "#ffd23c", 0.011, G, 3); outline(q.build(this.pic, true), 0.002); sheet(f, 0.2, 0.17, 0.012, 0, 0, 0.013, "#8ad0ff", 0.005, G); f.add(card(0.085, 0.075, 0.018), G, TRS(-0.03, -0.028, 0.0165), "#ffc83a"); f.add(card(0.06, 0.05, 0.012), G, TRS(0.05, -0.042, 0.0166), "#ff7a4a"); f.build(this.pic, false, NOINK); this.pic.position.set(-CAB.px + 0.03, CAB.py + 0.02, zb + 0.03); this.root.add(this.pic); }
    // a flat square ceiling lamp
    { const q = new Bat(); blk(q, -0.12, 0.12, -0.05, 0, -0.1, 0.1, "#fff4c0", 0.015, glowMat(0.9), 3); outline(q.build(this.lamp, false), 0.002); this.lamp.position.set(-0.1, y1, 0.06); this.root.add(this.lamp); }
    this.ham = new Hamster(this.all); this.ham.root.position.set(-0.13, y0, 0.0); const hr = this.ham.root; hr.userData.y = y0;
  }
  update(o: HamS, press: number) { this.ham.update(o); this.ham.root.position.y = 0.105 + o.hop; this.all.position.y = 0; this.knob.position.z = -0.245 - 0.05 + 0.075 * press; this.pic.position.z = -0.245 + 0.03 + 0.075 * press + 0.05 * Math.abs(o.pic); this.pic.rotation.z = o.pic; this.lamp.rotation.z = o.lampSw * 0.4; }
}
export class Cab {
  /** root = where it stands; tilt = the wobble (about its foot) */
  root = new THREE.Group(); private tilt = new THREE.Group(); private plate = new THREE.Group(); private pm: THREE.MeshLambertMaterial; private lm: THREE.MeshLambertMaterial; private closed = new THREE.Group(); private opened = new THREE.Group(); room: Room | null = null; private RED = new THREE.Color("#f0283c"); private OFFC = new THREE.Color("#5a2a4a"); private HOT = new THREE.Color("#ff7a5a");
  constructor(parent: THREE.Object3D, room = false) {
    const C = glowMat(0.26), b = new Bat(), { w, h, d } = CAB, X = w / 2, Z = d / 2, t = 0.05, inner = new THREE.Group(); inner.rotation.y = CAB.yaw; this.tilt.add(inner); this.root.add(this.tilt); parent.add(this.root);
    // the shell: one closed yellow box, open at the back
    // (seen from the front it is ONE solid box: no seam anywhere; the open shell takes over behind it)
    blk(b, -X - 0.03, X + 0.03, -0.01, 0.1, -Z - 0.03, Z + 0.03, ["#c4561a", "#f08a28"], 0.03, C, 4); blk(b, -X - 0.035, X + 0.035, h - 0.08, h, -Z - 0.035, Z + 0.035, CAPC, 0.035, C, 5);
    const solid = (g: THREE.Group) => { const q = new Bat(); blk(q, -X, X, 0.05, h - 0.04, -Z, Z, YEL, 0.035, C, 4); outline(q.build(g, true), 0.004); }, open = (g: THREE.Group) => { const q = new Bat(); { const p = rbox(w, h - 0.09, 0.07, 0.03, 4); p.translate(0, 0.05 + (h - 0.09) / 2, Z - 0.035); q.add(ramp(p, TRS(0, 0, 0), YEL[0], YEL[1]), C); } for (const s of [-1, 1]) blk(q, s * (X - 0.004) - (s > 0 ? t : 0), s * (X - 0.004) + (s < 0 ? t : 0), 0.05, h - 0.04, -Z, Z - 0.03, YEL, 0.02, C, 3); outline(q.build(g, true), 0.004); };
    outline(b.build(inner, true), 0.004); solid(this.closed); inner.add(this.closed); if (room) { open(this.opened); this.opened.visible = false; inner.add(this.opened); }
    // the dark field round the plate, then the plate itself
    { const q = new Bat(); q.add(card(CAB.plate + 0.1, CAB.plate + 0.1, 0.06), C, TRS(CAB.px, CAB.py, Z + 0.003), "#140a24"); q.add(card(CAB.plate + 0.08, CAB.plate + 0.08, 0.052), C, TRS(CAB.px, CAB.py, Z + 0.005), "#fff0cc"); q.add(card(CAB.plate + 0.02, CAB.plate + 0.02, 0.05), C, TRS(CAB.px, CAB.py, Z + 0.007), "#3a1230"); q.build(inner, false, NOINK); }
    this.pm = lampMat("#f0283c", 0.18); { const g = rbox(CAB.plate, CAB.plate, 0.12, 0.045, 5), m = new THREE.Mesh(g, this.pm); m.castShadow = true; m.receiveShadow = true; outline([m], 0.004); this.plate.add(m); const s = new THREE.Mesh(card(CAB.plate * 0.6, 0.045, 0.02), new THREE.MeshBasicMaterial({ color: "#ff9a94", fog: false })); s.position.set(-0.05, CAB.plate * 0.36, 0.0615); s.layers.set(NOINK); this.plate.add(s); } inner.add(this.plate);
    this.lm = lampMat("#fff0b0", 0.4); { const m = new THREE.Mesh(rbox(0.36, 0.06, 0.26, 0.02, 4), this.lm); m.position.set(0, h + 0.025, 0); m.castShadow = true; outline([m], 0.003); inner.add(m); }
    if (room) this.room = new Room(inner); void mixH;
  }
  /** the back is seen: the open shell + the living room */
  behind(on: boolean) { this.closed.visible = !on; this.opened.visible = on; if (this.room) this.room.root.visible = on; }
  /** press 0..1, rock (rad), hop, sq; lamp 0..1 = the light in the plate; on = 0 .. 1: is it alive at all */
  update(o: { press: number; rock: number; hop?: number; sq: number; lamp: number }, on = 1, top = 0) {
    this.tilt.rotation.z = -o.rock; this.tilt.position.y = o.hop ?? 0; this.tilt.scale.set(1 - 0.5 * o.sq, 1 + o.sq, 1); this.plate.position.set(CAB.px, CAB.py, CAB.d / 2 + 0.035 - 0.055 * o.press);
    this.pm.color.copy(this.OFFC).lerp(this.RED, on).lerp(this.HOT, 0.35 * o.lamp); this.pm.emissive.copy(this.pm.color); this.pm.emissiveIntensity = 0.06 + 0.14 * on + 0.5 * o.lamp; const L = Math.min(1, Math.max(o.lamp, top)); this.lm.color.set("#a88a7a").lerp(new THREE.Color("#fff2a8"), L); this.lm.emissive.copy(this.lm.color); this.lm.emissiveIntensity = 0.12 + 0.7 * L;
  }
}
