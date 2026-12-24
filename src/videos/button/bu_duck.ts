// OWNER: lead (sets). THE DUCK: as tall as BEAN, square, white, a broad flat beak that is always shut, calm half-shut eyes. It waits. It never presses. It always knows.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { glowMat } from "./bu_mat";
import { Dyn, rbox } from "./bu_pkit";
import { blk } from "./bu_blk";
import { outline } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { DuckS } from "./story";
const faceMat = (map: THREE.Texture) => twoTone(new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color("#ffffff"), emissiveMap: map, emissiveIntensity: 0.24, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
const face = (g: CanvasRenderingContext2D, w: number, lk: [number, number], lid: number) => {
  const k = w / 512; g.save(); g.scale(k, k); const disc = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for (const s of [-1, 1]) { const x = 256 + s * 136, y = 128, r = 98; disc(x, y, r + 10, "#140c22"); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); disc(x, y, r, "#ffffff"); const px = x + lk[0] * 46, py = y + 4 + lk[1] * 42; disc(px, py, 50, "#2a63d8"); disc(px, py, 38, "#1c1433"); disc(px - 12, py - 13, 12, "#ffffff"); const yl = y - r + 2 * r * lid; g.fillStyle = "#dfe8fa"; g.fillRect(x - r - 6, y - r - 8, 2 * r + 12, yl - y + r + 8); g.strokeStyle = "#140c22"; g.lineWidth = 14; g.beginPath(); g.moveTo(x - r - 6, yl); g.lineTo(x + r + 6, yl); g.stroke(); g.restore(); }
  g.restore();
};
export class Duck {
  root = new THREE.Group(); private body = new THREE.Group(); private head = new THREE.Group(); private feet: THREE.Group[] = []; private dyn = new Dyn(1024, 512); snow = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const C = glowMat(0.42), b = new Bat(), W: [string, string] = ["#ccd4ec", "#ffffff"], O: [string, string] = ["#f2781c", "#ffa02c"];
    for (const s of [-1, 1]) { const g = new THREE.Group(), q = new Bat(); blk(q, -0.095, 0.095, 0, 0.06, -0.08, 0.17, O, 0.025, C, 4); blk(q, -0.05, 0.05, 0.03, 0.16, -0.05, 0.05, O, 0.02, C, 3); outline(q.build(g, true), 0.004); g.position.set(s * 0.13, 0, 0); this.root.add(g); this.feet.push(g); }
    blk(b, -0.3, 0.3, 0.12, 0.86, -0.26, 0.26, W, 0.14, C, 7); for (const s of [-1, 1]) blk(b, s * 0.315 - 0.05, s * 0.315 + 0.05, 0.34, 0.76, -0.22, 0.16, ["#a8b8e8", "#dce6ff"], 0.045, C, 4); blk(b, -0.13, 0.13, 0.56, 0.76, -0.38, -0.2, W, 0.05, C, 4); blk(b, -0.165, 0.165, 0.8, 1.14, -0.14, 0.14, W, 0.06, C, 4); outline(b.build(this.body, true), 0.005);
    { const n = new Bat(); blk(n, -0.185, 0.185, 0.94, 1.03, -0.16, 0.16, "#1fa59c", 0.035, C, 4); outline(n.build(this.body, true), 0.005); }
    const h = new Bat(); blk(h, -0.22, 0.22, -0.17, 0.22, -0.19, 0.19, W, 0.085, C, 6); blk(h, -0.09, 0.09, 0.19, 0.265, -0.1, 0.06, W, 0.03, C, 4); outline(h.build(this.head, true), 0.004);
    { const q = new Bat(); q.add(rbox(0.3, 0.085, 0.22, 0.035, 5), C, TRS(0, -0.055, 0.27), "#ffa02c"); q.add(rbox(0.26, 0.05, 0.18, 0.022, 4), C, TRS(0, -0.108, 0.255), "#ea7418"); outline(q.build(this.head, true), 0.004); }
    { const q = new Bat(); blk(q, -0.235, 0.235, 0.17, 0.29, -0.2, 0.2, "#ffffff", 0.055, glowMat(0.4), 5); outline(q.build(this.snow, true), 0.004); this.snow.visible = false; this.head.add(this.snow); }
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), faceMat(this.dyn.tex)); f.position.set(0, 0.085, 0.1915); f.layers.set(NOINK); f.renderOrder = 2; f.frustumCulled = false; this.head.add(f); this.head.position.set(0, 1.27, 0.02); this.head.rotation.order = "YXZ"; this.body.add(this.head); this.root.add(this.body); parent.add(this.root);
  }
  update(o: DuckS, origin: [number, number, number] = [0, 0, 0]) {
    this.root.visible = o.on; if (!o.on) return; const r = (v: number) => Math.round(v * 40) / 40; this.root.position.set(o.p[0] - origin[0], o.p[1] - origin[1], o.p[2] - origin[2]); this.root.rotation.y = o.yaw; this.root.scale.set(1 - 0.5 * o.sq, 1 + o.sq, 1); this.body.rotation.z = o.hr; this.head.rotation.set(o.hp, o.hy, -0.6 * o.hr); this.feet.forEach((g, i) => { const s = i ? 1 : -1; g.position.z = 0.02 + s * 0.13 * o.step; g.position.y = 0.05 * Math.max(0, s * Math.cos(Math.asin(Math.max(-1, Math.min(1, o.step))))) * Math.min(1, Math.abs(o.step) * 2); });
    const lk: [number, number] = [r(Math.max(-1, Math.min(1, o.look[0]))), r(Math.max(-1, Math.min(1, o.look[1])))], l = r(o.lid); this.dyn.set(`${lk}|${l}`, (g) => face(g, 1024, lk, l));
  }
}
