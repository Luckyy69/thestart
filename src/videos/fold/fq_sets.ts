// OWNER: lead (sets). The places of "42 FOLDS to the MOON" in the true world (y = 0 is the top of the block, everything else sinks: story sinkAt): HALL (from the side and from above), TOWN (from above), TOWER, CLOUDS, SPACE, DESK, and THE PAPER BLOCK itself.
import * as THREE from "three";
import { shotAt, sinkAt, blockAt, wingsAt, sheetAt, riseAt, hash2, Place, V3 } from "./story";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./fq_bat";
import { freshMat, texMat } from "./fq_mat";
import { blk, Rmp } from "./fq_blk";
import { outline, HULL } from "./fq_line";
import { pic, skyTex, earthTex, cloudTex, wallTex, standTex, floorTex, frontTex, FrontK, FRONT_H, deskTex, paperFront, paperTop, PAPER_H, roofsTex, landTex, SkyK } from "./fq_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const done = (B: Bat, g: THREE.Object3D, cast = true) => { const ms = B.build(g, cast); outline(ms, 0.004, 1, true); return ms; };
const sky = (p: THREE.Object3D, k: SkyK, z = -9, s = 1) => { const m = pic(p, skyTex(k), 12, 13, -6, -4, z, { gain: 1.06 }); m.scale.setScalar(s); m.position.y *= s; return m; };
/** a box with a painted face on every side and one closed contour */
class PBox {
  g: THREE.Group; private front: THREE.Mesh; private top: THREE.Mesh; private L: THREE.Mesh; private R: THREE.Mesh; private hull: THREE.Mesh; private tf: THREE.Texture;
  constructor(p: THREE.Object3D, blue = true) {
    this.g = grp(p); this.tf = paperFront().clone(); this.tf.needsUpdate = true; const f = texMat(this.tf, 0.42), sd = new THREE.MeshBasicMaterial({ map: this.tf, color: "#9a94d8", fog: false }), t = texMat(paperTop(blue), 0.3), P = new THREE.PlaneGeometry(1, 1);
    const mk = (m: THREE.Material) => { const q = new THREE.Mesh(P, m); q.layers.set(NOINK); q.frustumCulled = false; q.receiveShadow = m !== sd; this.g.add(q); return q; }; this.front = mk(f); this.top = mk(t); this.top.rotation.x = -Math.PI / 2; this.L = mk(sd); this.L.rotation.y = -Math.PI / 2; this.R = mk(sd); this.R.rotation.y = Math.PI / 2;
    this.hull = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), HULL); this.hull.layers.set(NOINK); this.hull.frustumCulled = false; this.g.add(this.hull); }
  /** x0 .. x1, top y, height h, z0 .. z1 */
  set(x0: number, x1: number, y: number, h0: number, z0: number, z1: number) { const h = Math.min(h0, PAPER_H), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, k = 0.011; this.tf.repeat.set(1, h / PAPER_H); this.tf.offset.set(0, 1 - h / PAPER_H);
    this.front.scale.set(w, h, 1); this.front.position.set(cx, y - h / 2, z1); this.top.scale.set(w, d, 1); this.top.position.set(cx, y, cz); for (const [q, x] of [[this.L, x0], [this.R, x1]] as [THREE.Mesh, number][]) { q.scale.set(d, h, 1); q.position.set(x, y - h / 2, cz); } this.hull.scale.set(w + 2 * k, h + 2 * k, d + 2 * k); this.hull.position.set(cx, y - h / 2, cz); }
}
class Paper {
  root = new THREE.Group(); private b: PBox; private w: { h: THREE.Group; b: PBox }[]; private s: THREE.Group; private sb: PBox;
  constructor() { this.b = new PBox(this.root); this.w = [-1, 1].map(() => { const h = grp(this.root); return { h, b: new PBox(h) }; }); this.s = grp(this.root); this.sb = new PBox(this.s); }
  update(f: number) {
    const slide = shotAt(f).id === 21, o = slide ? (f >= 617.5 ? { w: 0.86, zf: 0.62, zb: -0.66, y: 0, h: 0.02 } : null) : blockAt(f), W = wingsAt(f); this.b.g.visible = !!o && !slide; if (o) this.b.set(-o.w, o.w, o.y, o.h, o.zb, o.zf);
    this.w.forEach((q, i) => { const sd = i ? 1 : -1, k = W[i]; q.h.visible = !!o && k < 0.97; if (!o || k >= 0.97) return; const t = 0.022, yb = o.y - Math.max(t, o.h); q.h.position.set(sd * o.w, yb + t, 0); q.h.rotation.z = slide ? 0 : -sd * k * 2.6; if (slide) q.h.position.set(sd * (o.w - 1.35 * k), yb + t - 0.003 * k, 0); const L = 1.35; q.b.set(sd > 0 ? 0.012 : -L, sd > 0 ? L : -0.012, 0, t, o.zb, o.zf); });
    const s = sheetAt(f); this.s.visible = !!s; if (s) { this.s.position.set(...s.p); this.s.rotation.set(s.rx, 0, s.rz); this.sb.set(-s.w, s.w, 0, 0.026, -0.66 * (s.w / 0.86), 0.62 * (s.w / 0.86)); }
  }
}
type Sub = { root: THREE.Group; update: (f: number, id: number) => void };
class Hall implements Sub {
  root = new THREE.Group(); private day: THREE.Group; private eve: THREE.Group; private mv: THREE.Group; private sk: THREE.Mesh;
  constructor() { this.sk = sky(this.root, "gold", -9); this.mv = grp(this.root); const mk = (e: boolean) => { const g = grp(this.mv); pic(g, wallTex(e), 14, 10.2, -7, 0, -4.5, { gain: 1.0, clear: true, order: -1 }); const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), texMat(floorTex(e), 0.4)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0.5); fl.layers.set(NOINK); fl.receiveShadow = true; g.add(fl); [-3.3, -1.62, 1.66, 3.35].forEach((x, i) => pic(g, standTex(i, e), 1.5, 1.9, x - 0.75, 0, -3.3 - 0.1 * (i % 2), { clear: true, gain: e ? 0.8 : 1.0 })); return g; }; this.day = mk(false); this.eve = mk(true); }
  update(f: number, id: number) { const e = id >= 18 && id <= 20, s = sinkAt(f) + (id === 5 ? 0.75 : 0); this.day.visible = !e; this.eve.visible = e; this.mv.position.y = -s; this.sk.position.y = 2.5 - 0.25 * s; }
}
const ROOF: Rmp[] = [["#d8483e", "#d8483e"], ["#1fa89a", "#1fa89a"], ["#ffb83a", "#ffb83a"], ["#a45ac0", "#a45ac0"], ["#4a86ea", "#4a86ea"], ["#ff8a5a", "#ff8a5a"]];
/** the town from above: hundreds of flat square roofs, streets, squares; the school right under the block */
class Town implements Sub {
  root = new THREE.Group(); private mv: THREE.Group; private cl: { m: THREE.Mesh; y: number }[] = [];
  constructor() { this.mv = grp(this.root); const B = new Bat(), m = freshMat(0.1), P = 4.4; for (let j = -8; j <= 5; j++) for (let i = -8; i <= 8; i++) { if (Math.abs(i) <= 1 && Math.abs(j) <= 0) continue; if ((i * 7 + j * 13 + 200) % 11 === 0) continue; const x = i * P + 0.2 * Math.sin(j * 3), z = j * P, w = 1.35 + 0.4 * hash2(i, j), d = 1.3 + 0.4 * hash2(j, i + 9), h = 1.8 + 2.4 * hash2(i + 3, j + 5), c = ROOF[Math.floor(hash2(i * 3 + 1, j) * 6) % 6], y = -5; B.box(m, x - w, y, z - d, x + w, y + h, z + d, "#ffd8a8"); B.box(m, x - w - 0.14, y + h, z - d - 0.14, x + w + 0.14, y + h + 0.22, z + d + 0.14, c[0]); B.box(m, x - w + 0.35, y + h + 0.22, z - d + 0.35, x + w - 0.35, y + h + 0.3, z + d - 0.35, new THREE.Color(c[0]).lerp(new THREE.Color("#ffe8b0"), 0.4).getStyle()); B.box(m, x - 0.6, y + h + 0.3, z - 0.5, x + 0.2, y + h + 0.75, z + 0.2, ROOF[(i + j + 24) % 6][0]); }
    // the school: one very broad red roof with square skylights
    B.box(m, -6, -5, -3, 6, -0.4, 3.4, "#ffd8a8"); B.box(m, -6.3, -0.4, -3.3, 6.3, -0.02, 3.7, "#e0503e"); for (const x of [-4.6, -2.6, 2.6, 4.6]) for (const z of [-1.7, 0.5, 2.4]) { B.box(m, x - 0.75, -0.02, z - 0.6, x + 0.75, 0.12, z + 0.6, "#ffe0a0"); B.box(m, x - 0.6, 0.1, z - 0.45, x + 0.6, 0.16, z + 0.45, "#6ac0f0"); } done(B, this.mv);
    const st = new Bat(), n = freshMat(0.16); st.box(n, -40, -5.2, -40, 40, -5.02, 27, "#c890b0"); for (let i = -8; i <= 8; i++) { st.box(n, (i + 0.5) * P - 0.16, -5.02, -40, (i + 0.5) * P + 0.16, -5.0, 27, "#ffe0b8"); } for (let j = -8; j <= 5; j++) st.box(n, -40, -5.02, (j + 0.5) * P - 0.16, 40, -4.99, (j + 0.5) * P + 0.16, "#ffe0b8"); for (let j = -8; j <= 5; j++) for (let i = -8; i <= 8; i++) if ((i * 7 + j * 13 + 200) % 11 === 0) st.box(n, i * P - 1.6, -5, j * P - 1.6, i * P + 1.6, -4.7, j * P + 1.6, "#5abf80"); st.build(this.mv);
    const L = pic(this.mv, landTex(), 260, 260, 0, 0, 0, { gain: 1 }); L.rotation.x = -Math.PI / 2; L.position.set(0, -5.6, -30);
    for (let i = 0; i < 26; i++) { const sd = i % 2 ? 1 : -1, y = 9 + i * 3.4, w = 7 + 4 * hash2(i, 1), m2 = pic(this.mv, cloudTex((i % 3 ? 0 : 1) as 0 | 1), w, w * 0.34, 0, 0, 0, { clear: true, order: 2 + i * 0 }); m2.rotation.x = -Math.PI / 2; m2.position.set(sd * (w / 2 + 1.5 + 5 * hash2(i, 2)), y, -9 + 9 * hash2(i, 3)); m2.renderOrder = 3 + i; this.cl.push({ m: m2, y }); } }
  update(f: number, id: number) { const s = sinkAt(f); this.mv.position.y = -s; for (const c of this.cl) { const y = c.y - s; c.m.visible = id === 3 && y < 1.2; (c.m.material as THREE.MeshBasicMaterial).opacity = 0.92 * Math.min(1, Math.max(0, (1.2 - y) / 1.4)); } }
}
class Tower implements Sub {
  root = new THREE.Group(); private r: THREE.Mesh; private r2: THREE.Mesh;
  constructor() { sky(this.root, "town", -9); this.r2 = pic(this.root, roofsTex(), 9, 3.4, -4.1, 0, -5.2, { clear: true, gain: 0.94 }); this.r = pic(this.root, roofsTex(), 9, 3.4, -4.9, 0, -2.6, { clear: true, order: 1 }); }
  update(f: number) { const s = sinkAt(f); this.r.position.y = -0.95 - s; this.r2.position.y = -0.1 - s * 0.5; }
}
class Clouds implements Sub {
  root = new THREE.Group(); private b: THREE.Mesh; private c: { m: THREE.Mesh; y: number; k: number }[] = [];
  constructor() { sky(this.root, "high", -9); this.b = pic(this.root, skyTex("space"), 12, 13, -6, -4, -8.9, { clear: true, order: 1 }); for (let i = 0; i < 16; i++) { const z = -1.1 - 3.6 * ((i * 5) % 8) / 8, s = 0.8 + 0.5 * hash2(i, 4), m = pic(this.root, cloudTex((i % 3) as 0 | 1 | 2), 6, 1.2, 0, 0, z, { clear: true, order: 3 + Math.round(20 + z * 4) }); m.scale.setScalar(s); m.position.x = (i % 2 ? 1 : -1) * (0.9 + 1.7 * hash2(i, 5)); this.c.push({ m, y: -0.6 + i * 0.62, k: 1 / (1 - z * 0.16) }); } }
  update(f: number) { const s = sinkAt(f), t = Math.max(0, Math.min(1, (f - 322) / 20)); (this.b.material as THREE.MeshBasicMaterial).opacity = t; for (const c of this.c) { const y = c.y - s * 1.05 * c.k + 0.4; c.m.position.y = y; c.m.visible = y > -2.5 && y < 7; } }
}
class Space implements Sub {
  root = new THREE.Group(); private s: THREE.Mesh; private e: THREE.Mesh;
  constructor() { this.s = sky(this.root, "space", -9, 1.05); this.e = pic(this.root, earthTex(), 14, 4, -7, -3.2, -7, { clear: true, order: 1 }); }
  update(f: number, id: number) { const u = f - shotAt(f).a; this.s.position.x = id === 14 ? 0.7 : id === 13 ? -0.5 : 0; const R = id === 13 ? riseAt(f) : 0; this.s.position.y = 2.4 - 0.006 * u - 0.45 * R; this.e.position.y = (id === 12 ? -0.75 : id === 4 ? -1.2 : -1.5) - 0.007 * u + 0.5 * (id === 13 ? 1 - R : 0); this.e.position.x = id === 14 ? -1.2 : id === 13 ? 1.2 : 0; }
}
class Desk implements Sub { root = new THREE.Group(); private d: THREE.Mesh; constructor() { this.d = pic(this.root, deskTex(), 8, 6.4, -4, 0, -3.1, { gain: 1.0 }); } update(_f: number, id: number) { this.d.position.x = id === 7 ? 0.25 : id === 16 ? -0.3 : 0; this.d.position.y = 3.2; } }
/** the tables: a flat top with one closed contour, a painted front that carries the words: [top y, front z, back z, kind] */
const TB: Record<number, [number, number, number, FrontK]> = { 5: [0, 0.4, -0.7, "expo"], 7: [0, 0.4, -3.1, "desk"], 8: [0.62, 0.36, -0.28, "blue"], 15: [0, 0.42, -3.1, "desk"], 16: [0, 0.42, -3.1, "desk"], 17: [0, 0.42, -3.1, "desk"], 18: [0.6, 0.4, 0.0, "eve"], 19: [-0.105, 0.75, -1.0, "eve"], 20: [-0.105, 0.56, -1.0, "eve"] };
const TC: Record<FrontK, Rmp> = { expo: ["#e8503c", "#ff8a5a"], desk: ["#c86e4c", "#f0a868"], eve: ["#8a4a90", "#c070a0"], blue: ["#2a8a9c", "#5accc0"] };
class Tables { root = new THREE.Group(); private t = new Map<number, THREE.Group>(); constructor() { for (const [id, [, zf, zb, k]] of Object.entries(TB)) { const g = grp(this.root), B = new Bat(), W = id === "19" || id === "20" ? 1.6 : 4.4; blk(B, -W, W, -0.05, 0, zb, zf, TC[k], 0.012, freshMat(0.12)); done(B, g, false).forEach((q) => (q.receiveShadow = false)); pic(g, frontTex(k), 4.4, FRONT_H, -2.2, -FRONT_H - 0.045, zf - 0.03, { gain: 1.0 }); this.t.set(+id, g); } } update(id: number) { for (const [k, g] of this.t) { g.visible = k === id; if (k === id) g.position.y = TB[id][0]; } } }
export class Sets {
  root = new THREE.Group(); private paper = new Paper(); private tables = new Tables();
  private on: Record<Place, Sub> = { hall: new Hall(), town: new Town(), tower: new Tower(), clouds: new Clouds(), space: new Space(), desk: new Desk() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); this.root.add(this.paper.root, this.tables.root); }
  update(id: number, f: number, _cam: THREE.PerspectiveCamera) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f, id); this.paper.update(f); this.tables.update(id); void TRS; }
}
