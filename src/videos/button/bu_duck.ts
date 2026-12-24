// OWNER: lead (sets). THE DUCK: as tall as BEAN, low, broad and square, lemon yellow, darker wings, a small tail, a broad flat beak that is always shut, calm half-shut eyes. It waits. It never presses. It always knows.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { glowMat } from "./bu_mat";
import { Dyn, rbox } from "./bu_pkit";
import { blk } from "./bu_blk";
import { outline, card } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { DuckS, DUCK0 } from "./story";
const faceMat = (map: THREE.Texture) => twoTone(new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color("#ffffff"), emissiveMap: map, emissiveIntensity: 0.24, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
const face = (g: CanvasRenderingContext2D, w: number, lk: [number, number], lid: number) => {
  const k = w / 512; g.save(); g.scale(k, k); const disc = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for (const s of [-1, 1]) { const x = 256 + s * 136, y = 128, r = 98; disc(x, y, r + 10, "#140c22"); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); disc(x, y, r, "#ffffff"); const px = x + lk[0] * 46, py = y + 4 + lk[1] * 42; disc(px, py, 50, "#2a63d8"); disc(px, py, 38, "#1c1433"); disc(px - 12, py - 13, 12, "#ffffff"); const yl = y - r + 2 * r * lid; g.fillStyle = "#f2c85a"; g.fillRect(x - r - 6, y - r - 8, 2 * r + 12, yl - y + r + 8); g.strokeStyle = "#140c22"; g.lineWidth = 14; g.beginPath(); g.moveTo(x - r - 6, yl); g.lineTo(x + r + 6, yl); g.stroke(); g.restore(); }
  g.restore();
};
/** the low stone step it stands on behind the cabinet */
export const duckStep = (parent: THREE.Object3D, c: [string, string] = ["#8a6aa8", "#c8a8d0"]) => { const b = new Bat(), g = new THREE.Group(); parent.add(g); blk(b, DUCK0[0] - 0.55, DUCK0[0] + 0.55, -0.02, DUCK0[1], DUCK0[2] - 0.42, DUCK0[2] + 0.4, c, 0.03, glowMat(0.2), 3); outline(b.build(g, true), 0.004); return g; };
export class Duck {
  root = new THREE.Group(); private body = new THREE.Group(); private head = new THREE.Group(); private feet: THREE.Group[] = []; private dyn = new Dyn(1024, 512); snow = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const C = glowMat(0.3), b = new Bat(), W: [string, string] = ["#f0d684", "#fffcd4"], O: [string, string] = ["#e85a1c", "#ff8a2c"], D: [string, string] = ["#b8742a", "#dc9a3a"];
    for (const s of [-1, 1]) { const g = new THREE.Group(), q = new Bat(); blk(q, -0.095, 0.095, 0, 0.05, -0.08, 0.17, O, 0.022, C, 4); blk(q, -0.05, 0.05, 0.03, 0.12, -0.05, 0.05, O, 0.02, C, 3); outline(q.build(g, true), 0.004); g.position.set(s * 0.16, 0, 0); this.root.add(g); this.feet.push(g); }
    // the body: a broad low box; wing panels with two feather lines; a small square tail
    blk(b, -0.31, 0.31, 0.08, 0.47, -0.27, 0.25, W, 0.07, C, 6); blk(b, -0.1, 0.1, 0.36, 0.52, -0.4, -0.24, D, 0.03, C, 3); for (const s of [-1, 1]) blk(b, s * 0.33 - 0.035, s * 0.33 + 0.035, 0.15, 0.42, -0.24, 0.18, D, 0.022, C, 4); outline(b.build(this.body, true), 0.005);
    { const q = new Bat(); for (const s of [-1, 1]) for (const y of [0.24, 0.32]) { const g = card(0.3, 0.012, 0.004); g.rotateY((s * Math.PI) / 2); g.translate(s * 0.3665, y, -0.04); q.add(g, C, undefined, "#3a1c30"); const h = card(0.05, 0.011, 0.004); h.translate(s * 0.33, y, 0.1815); q.add(h, C, undefined, "#3a1c30"); } q.build(this.body, false, NOINK); }
    // the neck is one flat teal band
    { const n = new Bat(); blk(n, -0.2, 0.2, 0.45, 0.525, -0.17, 0.17, "#1fa59c", 0.02, C, 3); outline(n.build(this.body, true), 0.005); }
    const h = new Bat(); blk(h, -0.24, 0.24, -0.17, 0.17, -0.19, 0.19, W, 0.05, C, 5); outline(h.build(this.head, true), 0.004);
    { const q = new Bat(); q.add(rbox(0.34, 0.075, 0.22, 0.03, 5), C, TRS(0, -0.075, 0.27), "#ff8a2c"); q.add(rbox(0.3, 0.045, 0.18, 0.02, 4), C, TRS(0, -0.122, 0.255), "#d8581c"); outline(q.build(this.head, true), 0.004); }
    { const q = new Bat(); blk(q, -0.25, 0.25, 0.13, 0.23, -0.2, 0.2, "#ffffff", 0.045, glowMat(0.4), 5); outline(q.build(this.snow, true), 0.004); this.snow.visible = false; this.head.add(this.snow); }
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), faceMat(this.dyn.tex)); f.position.set(0, 0.062, 0.1915); f.layers.set(NOINK); f.renderOrder = 2; f.frustumCulled = false; this.head.add(f); this.head.position.set(0, 0.69, 0.02); this.head.rotation.order = "YXZ"; this.body.add(this.head); this.root.add(this.body); parent.add(this.root);
  }
  update(o: DuckS, origin: [number, number, number] = [0, 0, 0]) {
    this.root.visible = o.on; if (!o.on) return; const r = (v: number) => Math.round(v * 40) / 40; this.root.position.set(o.p[0] - origin[0], o.p[1] - origin[1], o.p[2] - origin[2]); this.root.rotation.y = o.yaw; this.root.scale.set(o.s * (1 - 0.5 * o.sq), o.s * (1 + o.sq), o.s); this.body.rotation.z = o.hr; this.head.rotation.set(o.hp, o.hy, -0.6 * o.hr); this.feet.forEach((g, i) => { const s = i ? 1 : -1; g.position.z = 0.02 + s * 0.13 * o.step; g.position.y = 0.04 * Math.max(0, s * Math.cos(Math.asin(Math.max(-1, Math.min(1, o.step))))) * Math.min(1, Math.abs(o.step) * 2); });
    const lk: [number, number] = [r(Math.max(-1, Math.min(1, o.look[0]))), r(Math.max(-1, Math.min(1, o.look[1])))], l = r(o.lid); this.dyn.set(`${lk}|${l}`, (g) => face(g, 1024, lk, l));
  }
}
