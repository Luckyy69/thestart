// OWNER: lead (sets). The places: THE PRAIRIE with its weather counter (four arrangements, three lights), THE STORM (streets of broad cloud sheets that fly past; the choir's hall), THE CLOUD HOUSE with its rolling shutter, THE GIANT ROAD (start, finish, the mile), the road seen from the side.
import * as THREE from "three";
import { shotAt, PL, Place, V3, runAt, moodAt, shutAt, bankAt, loopT } from "./story";
import { pic, skyTex, SkyK, SKW, SKH, SKY0, wheatTex, WheatK, WPER, barnTex, boxTex, cloudTex, bankTex, houseTex, shutTex, insideTex, DOOR, roadTex, groundTex, roadSideTex, frontTex, FrontK, FRW } from "./lb_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
const cut = (q: THREE.Mesh) => { mat(q).alphaTest = 0.5; return q; };
/** a strip that repeats sideways */
const strip = (R: THREE.Object3D, map: THREE.Texture, per: number, w: number, h: number, y: number, z: number, x0 = -w / 2) => { const t = map.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / per, 1); return cut(pic(R, t, w, h, x0, y, z)); };
const off = (m: THREE.Mesh, v: number) => { mat(m).map!.offset.x = ((v % 1) + 1) % 1; };
/** a sky behind everything (k = how much bigger, y = moved), and a second one that fades in over it */
const sky = (R: THREE.Object3D, k: SkyK, z = -12, s = 1, dy = 0, clear = false) => { const m = pic(R, skyTex(k), SKW * s, SKH * s, (-SKW / 2) * s, SKY0 * s + dy, z, { clear }); if (clear) m.renderOrder = 1; return m; };
/** THE PRAIRIE: tops = the heights of the far / middle / near wheat */
type PO = { skies: [SkyK, SkyK?]; wheat: WheatK; tops: [number, number, number]; barn?: [number, number]; box?: [number, number]; bank?: boolean; run?: boolean; ph?: number };
class Prairie implements Set1 {
  root: THREE.Group; private l: THREE.Mesh[]; private s2?: THREE.Mesh; private tint: THREE.Mesh[] = []; private bk: THREE.Mesh[] = []; private road?: THREE.Mesh;
  constructor(place: Place, private o: PO) {
    const R = (this.root = grp(PL[place])); this.tint.push(sky(R, o.skies[0])); if (o.skies[1]) { this.s2 = sky(R, o.skies[1], -11.9, 1, 0, true); }
    const H = 1.6, Y = (t: number) => t - H + 0.3; this.l = [strip(R, wheatTex(o.wheat, 0), WPER, 14, H, Y(o.tops[0]), -8), strip(R, wheatTex(o.wheat, 1), WPER, 11, H, Y(o.tops[1]), -4.4), strip(R, wheatTex(o.wheat, 2), WPER, 7, H, Y(o.tops[2]), -1.6)];
    if (o.barn) this.tint.push(cut(pic(R, barnTex(), 2.6, 1.7, o.barn[0] - 1.3, o.barn[1], -7.6))); if (o.box) this.tint.push(cut(pic(R, boxTex(), 1.0, 0.9, o.box[0] - 0.5, o.box[1], -2.2)));
    if (o.bank) this.bk = [cut(pic(R, bankTex(0), 6.4, 2.6, -3.2, 1.0, -3.7)), cut(pic(R, bankTex(1), 6.4, 2.6, -3.2, 0.1, -2.4))];
    if (o.run) this.road = strip(R, roadSideTex(), 8, 9, 0.6, 0.3, -0.35);
  }
  update(f: number) {
    const [k, r, g, b] = moodAt(f), run = this.o.run ? runAt(f) : 0; for (const m of [...this.l, ...this.tint, ...this.bk]) mat(m).color.setRGB(r, g, b); if (this.s2) { mat(this.s2).opacity = k; this.s2.visible = k > 0.003; } if (this.s2 && this.o.skies[0] === "storm") mat(this.tint[0]).color.setRGB(1, 1, 1);
    // the wheat breathes in the wind (whole waves over the loop)
    const w = 2 * Math.PI * loopT(f), p = this.o.ph ?? 0; off(this.l[0], p + run * 0.03 + 0.0012 * Math.sin(w * 9)); off(this.l[1], p * 2 + run * 0.07 + 0.003 * Math.sin(w * 11 + 1)); off(this.l[2], p * 3 + run * 0.1 + 0.006 * Math.sin(w * 12 + 2)); if (this.road) off(this.road, run / 8);
    if (this.bk.length) { const q = bankAt(f); this.bk.forEach((m, i) => { m.scale.set(1 + q.sh * 0.5, 1 + q.sh * (i ? 1 : 0.7), 1); m.position.x = 0.04 * Math.sin(w * 8 + i * 2); m.position.y = (i ? 1.4 : 2.3) + 1.3 * q.sh * 0.5; }); }
  }
}
/** THE STORM STREETS: broad sheets that fly past on both sides, over and under */
class Street implements Set1 {
  root: THREE.Group; private c: THREE.Mesh[] = []; private sk: THREE.Mesh;
  constructor() { const R = (this.root = grp(PL.street)); this.sk = sky(R, "stormin", -34, 2.9, -1.2); const K = ["mag", "violet", "pink", "deep"]; for (let i = 0; i < 14; i++) this.c.push(cut(pic(R, cloudTex(K[i % 4], i % 2), 4.4, 1.7, 0, 0, 0))); }
  update(f: number) { const L = 33, run = runAt(f); this.c.forEach((m, i) => { const z = 2.6 - ((((i * L) / 14 - run) % L) + L) % L, sd = i % 2 ? 1 : -1, up = [0.15, 2.5, 1.25, 3.1, -0.2, 1.9, 0.75][i % 7], e = Math.min(1, (z + 30.4) / 5); m.position.set(sd * (2.8 + 0.5 * Math.sin(i * 2.7)), up, z); m.scale.setScalar(Math.max(0.01, e)); m.rotation.z = sd * 0.05; }); this.sk.position.x = 0.5 * Math.sin((f - 86) * 0.27); }
}
/** THE CHOIR'S HALL: three slow layers of sheets */
class Choir implements Set1 { root: THREE.Group; private c: THREE.Mesh[] = []; constructor() { const R = (this.root = grp(PL.choir)); sky(R, "stormin", -9, 0.95, 0); [["mag", 0, -1.7, 0.4], ["violet", 1, 1.8, 1.2], ["deep", 0, -1.6, 2.2], ["violet", 1, 1.6, 3.1], ["pink", 1, 0.2, -0.3]].forEach(([k, v, x, y], i) => { const m = cut(pic(R, cloudTex(k as string, v as number), 4.4, 1.7, 0, 0, 0)); m.position.set(x as number, y as number, -3.4 + 0.2 * i); m.userData.x = x; this.c.push(m); }); } update(f: number) { this.c.forEach((m, i) => (m.position.x = (m.userData.x as number) + 0.06 * Math.sin(f * 0.07 + i * 2))); } }
class House implements Set1 { root: THREE.Group; private s: THREE.Mesh; constructor() { const R = (this.root = grp(PL.door)); pic(R, insideTex(), 3.4, 3.2, -1.7, 0, -1.8); this.s = pic(R, shutTex(), 2.6, 2.3, -1.3, DOOR.y0, -1.0); cut(pic(R, houseTex(), 6.4, 6.4, -3.2, -1.2, -0.9)); } update(f: number) { this.s.position.y = DOOR.y0 + 1.15 + 2.1 * shutAt(f); } }
/** THE GIANT ROAD on the ground, wheat standing at both sides in rows */
class Road implements Set1 {
  root: THREE.Group; private w: THREE.Mesh[] = [];
  constructor(place: Place, k: SkyK, wh: WheatK, o: { x?: number; hw?: number; dy?: number; barn?: number; far?: number }) {
    const R = (this.root = grp(PL[place])), hw = o.hw ?? 2.5, cx = o.x ?? 0; sky(R, k, -46, 4.6, o.dy ?? -3); const g = pic(R, groundTex(wh), 60, 60, 0, 0, 0); g.rotation.x = -Math.PI / 2; g.position.set(0, 0, -22); const t = roadTex().clone(); t.needsUpdate = true; t.repeat.set(1, 14); const r = pic(R, t, hw * 2, 56, 0, 0, 0); r.rotation.x = -Math.PI / 2; r.position.set(cx, 0.02, -22); r.renderOrder = 1;
    [[-1.2, 0.5], [-3.6, 0.62], [-6.4, 0.74], [-10, 0.9], [-14.5, 1.1], [-20, 1.3], [-28, 1.7]].forEach(([z, h], i) => { for (const s of [-1, 1]) { const W = 9 + i * 2.4, m = strip(R, wheatTex(wh, i < 2 ? 2 : 1), WPER / 1.6 * (1 + i * 0.3), W, h * 1.35, -0.02, z, s < 0 ? cx - hw - 0.12 - W : cx + hw + 0.12); off(m, i * 0.37 + s * 0.2); m.userData.o = i * 0.37 + s * 0.2; this.w.push(m); } });
    const H = [[-33, 2.2, 0], [-38, 3.4, 1]] as number[][]; for (const [z, h] of H) strip(R, wheatTex(wh, 0), 22, 70, h * 1.5, -0.6, z); if (o.barn !== undefined) { const b = cut(pic(R, barnTex(), 7.8, 5.1, o.barn - 3.9, 0.6, -31)); b.renderOrder = 0; }
  }
  update(f: number) { this.w.forEach((m, i) => off(m, (m.userData.o as number) + 0.006 * Math.sin(f * 0.16 - (i >> 1) * 0.7))); }
}
const MAKE: Record<Place, () => Set1> = {
  station: () => new Prairie("station", { skies: ["peach", "gold"], wheat: "gold", tops: [1.34, 1.14, 0.9], barn: [3.3, 1.2], ph: 0.1 }),
  sunset: () => new Prairie("sunset", { skies: ["gold"], wheat: "rose", tops: [0.5, 0.62, 0.42], ph: 0.3 }),
  yard: () => new Prairie("yard", { skies: ["storm", "peach"], wheat: "violet", tops: [1.4, 1.2, 0.95], bank: true, ph: 0.5 }),
  walk: () => new Prairie("walk", { skies: ["gold"], wheat: "gold", tops: [2.75, 2.1, 1.25], barn: [-1.7, 2.5], run: true, ph: 0.7 }),
  count: () => new Prairie("count", { skies: ["petrol"], wheat: "petrol", tops: [1.05, 1.0, 0.86], barn: [-2.0, 0.95], ph: 0.2 }),
  loom: () => new Prairie("loom", { skies: ["storm", "peach"], wheat: "rose", tops: [1.6, 1.7, 1.7], ph: 0.9 }),
  crash: () => new Prairie("crash", { skies: ["peach"], wheat: "rose", tops: [1.7, 1.44, 0.98], barn: [-2.6, 1.55], box: [-0.2, 0.7], ph: 0.4 }),
  street: () => new Street(), choir: () => new Choir(), door: () => new House(),
  start: () => new Road("start", "peach", "gold", { hw: 2.5, dy: -4, barn: -9 }), finish: () => new Road("finish", "peach", "rose", { x: 1.1, hw: 2.4, dy: -6, barn: -8 }), mile: () => new Road("mile", "peach", "gold", { hw: 2.4, dy: -4, barn: 10 }),
};
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor(k: FrontK) { this.t = frontTex(k).clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.14, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
const FRONT: Partial<Record<number, [FrontK, number, number]>> = { 2: ["wheat", 0.752, 0.0006], 3: ["cloud", 0.735, 0.022], 4: ["cloud", 0.735, 0.002], 5: ["cloud", 0.735, 0.002], 6: ["cloud", 0.735, 0.002], 9: ["petrol", 0.735, 0.002], 10: ["road", 0.738, 0], 11: ["wheat", 0.735, 0.001], 12: ["wheat", 0.742, 0.004], 14: ["wheat", 0.742, 0.001] };
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr = new Map<FrontK, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    const F0 = FRONT[shotAt(f).id]; for (const v of this.fr.values()) v.m.visible = false; if (!F0) return; let q = this.fr.get(F0[0]); if (!q) { q = new Front(F0[0]); this.fr.set(F0[0], q); this.root.add(q.m); } q.m.visible = true; q.put(cam, 1.1, F0[1], f * F0[2]); }
}
