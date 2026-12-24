// OWNER: lead (sets). THE WORDS: big flat square blocks, one simple picture each (star, house, boat, cake, sun). A pool: every frame places as many as the story asks for. They can go grey, gold, or lose their picture (blank).
import * as THREE from "three";
import { Bat, TRS } from "./um_bat";
import { tintMat } from "./um_mat";
import { canvasTex, rbox } from "./um_pkit";
import { outline } from "./um_line";
import { NOINK } from "../bridge/ink";
import { Blk } from "./story";
const COL = ["#2f62ff", "#ff5440", "#0fae9e", "#ff5fa2", "#7a4af0"], INK = "#1c1433";
const pic = (i: number) => canvasTex("umPic" + i, 512, 512, (g) => {
  g.lineJoin = "round"; g.lineCap = "round"; g.lineWidth = 22; g.strokeStyle = INK; const P = (q: number[][], c: string, ink = true) => { g.beginPath(); q.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); if (ink) g.stroke(); }, R = (x: number, y: number, w: number, h: number, r: number, c: string, ink = true) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = c; g.fill(); if (ink) g.stroke(); };
  if (i === 0) { const q: number[][] = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 106 : 182; q.push([256 + Math.cos(a) * r, 268 + Math.sin(a) * r]); } g.lineWidth = 54; P(q, "#ffd62e"); g.lineWidth = 14; g.strokeStyle = "#ffd62e"; P(q, "#ffd62e"); }
  if (i === 1) { R(120, 236, 272, 188, 10, "#fff3da"); P([[66, 250], [170, 100], [342, 100], [446, 250]], "#ffd62e"); R(214, 306, 84, 118, 8, "#2f62ff"); }
  if (i === 2) { R(150, 92, 226, 190, 14, "#fff8e8"); R(150, 150, 226, 60, 0, "#ff7a4a", false); g.strokeRect(150, 92, 226, 190); P([[58, 306], [454, 306], [390, 424], [122, 424]], "#ffd62e"); }
  if (i === 3) { R(92, 262, 328, 160, 26, "#fff3da"); R(92, 326, 328, 34, 0, "#7a4af0", false); g.beginPath(); g.roundRect(92, 262, 328, 160, 26); g.stroke(); R(136, 128, 240, 138, 26, "#ffd62e"); R(136, 128, 240, 56, 26, "#fff8e8"); }
  if (i === 4) { for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; g.beginPath(); g.moveTo(256 + Math.cos(a - 0.26) * 128, 256 + Math.sin(a - 0.26) * 128); g.lineTo(256 + Math.cos(a - 0.17) * 194, 256 + Math.sin(a - 0.17) * 194); g.lineTo(256 + Math.cos(a + 0.17) * 194, 256 + Math.sin(a + 0.17) * 194); g.lineTo(256 + Math.cos(a + 0.26) * 128, 256 + Math.sin(a + 0.26) * 128); g.closePath(); g.fillStyle = "#ff9a2a"; g.fill(); g.stroke(); } R(150, 150, 212, 212, 60, "#ffd62e"); }
});
const G0 = new THREE.Color("#8f97b4"), GOLD = new THREE.Color("#ffc21e"), WHT = new THREE.Color("#ffffff"), BLK = new THREE.Color("#000000");
type One = { g: THREE.Group; m: THREE.MeshLambertMaterial; f: THREE.Mesh; fm: THREE.MeshBasicMaterial; b: THREE.MeshBasicMaterial };
export class Blocks {
  root = new THREE.Group(); private it: One[] = []; private c = new THREE.Color();
  constructor(parent: THREE.Object3D) { parent.add(this.root); }
  private one(i: number): One { while (this.it.length <= i) { const g = new THREE.Group(), m = tintMat(), q = new Bat(); q.add(rbox(1, 1, 1, 0.13, 5), m, TRS(0, 0, 0)); outline(q.build(g, true), 0.004); const b = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.16, depthWrite: false, fog: false }), hi = new THREE.Mesh(rbox(0.84, 0.84, 0.002, 0.0009, 1), b); hi.position.z = 0.5005; hi.layers.set(NOINK); g.add(hi); const fm = new THREE.MeshBasicMaterial({ map: pic(0), transparent: true, depthWrite: false, fog: false }), f = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), fm); f.position.z = 0.504; f.layers.set(NOINK); f.renderOrder = 2; g.add(f); this.root.add(g); this.it.push({ g, m, f, fm, b }); } return this.it[i]; }
  update(list: Blk[], tint: [number, number, number], cast = true) {
    list.forEach((b, i) => { const o = this.one(i); o.g.visible = true; o.g.position.set(...b.p); o.g.rotation.set(0, b.ry, b.r); o.g.scale.set(...b.s); const k = ((b.icon % 5) + 5) % 5, bl = b.blank ?? 0, gr = b.grey ?? 0, go = b.gold ?? 0; this.c.set(COL[k]).lerp(WHT, 0.9 * bl).lerp(G0, 0.92 * gr).lerp(GOLD, go); o.m.color.copy(this.c); o.m.emissive.copy(BLK).lerp(GOLD, 0.45 * go); o.fm.map = pic(k); o.fm.opacity = 1 - bl; o.f.visible = bl < 0.98; o.fm.color.setRGB(...tint).lerp(G0, 0.55 * gr); o.b.opacity = 0.16 * (1 - bl); (o.g.children[0] as THREE.Mesh).castShadow = cast; });
    for (let i = list.length; i < this.it.length; i++) this.it[i].g.visible = false;
  }
}
