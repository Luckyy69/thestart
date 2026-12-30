// OWNER: lead (sets). The places: THE RESORT (eight arrangements: terraces, hotel, loungers, three lights), SPACE, THE SUNSET ROAD with the creeping night, THE SKY AT THE BUS WINDOW. Plus the strip fixed to the lens under the caption.
import * as THREE from "three";
import { shotAt, PL, Place, V3, runAt, nightAt, moodAt, loopG } from "./story";
import { pic, skyTex, SkyK, SKW, SKH, SKY0, bankTex, rockTex, RockK, TPER, hotelTex, roundTex, nightTex, frontTex, FrontK, FRW } from "./vn_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
const cut = (q: THREE.Mesh) => { mat(q).alphaTest = 0.5; return q; };
/** a strip that repeats sideways */
const strip = (R: THREE.Object3D, map: THREE.Texture, per: number, w: number, h: number, y: number, z: number, o = 0) => { const t = map.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / per, 1); const m = cut(pic(R, t, w, h, -w / 2, y, z)); m.userData.per = per; m.userData.o = o; off(m, o); return m; };
const off = (m: THREE.Mesh, v: number) => { mat(m).map!.offset.x = ((v % 1) + 1) % 1; };
const sky = (R: THREE.Object3D, k: SkyK, z = -12, s = 1, dy = 0, clear = false) => { const m = pic(R, skyTex(k), SKW * s, SKH * s, (-SKW / 2) * s, SKY0 * s + dy, z, { clear }); if (clear) m.renderOrder = 1; return m; };
/** tops = the heights of the far / middle / near terraces; rocks = their colours; ph = where the pattern starts; hotel = [x, y, scale]; banks = free clouds [x, y, z, scale] */
type RO = { skies: [SkyK, SkyK?]; rocks: [RockK, RockK, RockK]; tops: [number, number, number]; ph: [number, number, number]; hotel?: [number, number, number, number?]; banks?: [number, number, number, number][]; nearZ?: number; dy?: number; flip?: boolean };
class Resort implements Set1 {
  root: THREE.Group; private l: THREE.Mesh[] = []; private s1: THREE.Mesh; private s2?: THREE.Mesh; private b: THREE.Mesh[] = []; private still: THREE.Mesh[] = [];
  constructor(place: Place, o: RO) {
    const R = (this.root = grp(PL[place])); this.s1 = sky(R, o.skies[0], -12, 1.25, o.dy ?? 0); if (o.flip) this.s1.scale.x = -1; if (o.skies[1]) this.s2 = sky(R, o.skies[1], -11.9, 1.25, o.dy ?? 0, true);
    for (const [x, y, z, s] of o.banks ?? []) { const m = cut(pic(R, bankTex(this.b.length), 4.4 * s, 1.3 * s, x - 2.2 * s, y - 0.65 * s, z)); m.userData.x = m.position.x; this.b.push(m); }
    const H = [2.4, 1.9, 1.5], Z = [-8, -4.4, o.nearZ ?? -1.6], W = [18, 13, 8]; o.tops.forEach((t, i) => this.l.push(strip(R, rockTex(o.rocks[i], i, H[i]), TPER * [1, 0.8, 0.6][i], W[i], H[i], t - H[i] + 0.12, Z[i], o.ph[i])));
    if (o.hotel) { const [x, y, s, v] = o.hotel, m = cut(pic(R, hotelTex(v ?? 0), 5.6 * s, 1.9 * s, x - 2.8 * s, y, -6)); m.userData.x = m.position.x; this.still.push(m); }
  }
  update(f: number) {
    const [k, r, g, b] = moodAt(f), run = runAt(f), G = loopG(f); for (const m of [...this.l, ...this.still, ...this.b]) mat(m).color.setRGB(r, g, b); mat(this.s1).color.setRGB(1, 1, 1); if (this.s2) { mat(this.s2).opacity = k; this.s2.visible = k > 0.003; }
    this.l.forEach((m) => off(m, (m.userData.o as number) + run / (m.userData.per as number))); for (const m of this.still) m.position.x = (m.userData.x as number) - run; this.b.forEach((m, i) => (m.position.x = (m.userData.x as number) + 0.05 * Math.sin(G * 0.05 + i * 2) - run * 1.6));
  }
}
/** SPACE: deep blue-violet sheets, a few square stars */
class Space implements Set1 { root: THREE.Group; private s: THREE.Mesh; constructor(p: Place, k = 1, x = 0) { const R = (this.root = grp(PL[p])); this.s = sky(R, "space", -12, 1.2 * k, 0); this.s.userData.x = this.s.position.x + x; this.s.position.x += x; } update(f: number) { this.s.position.x = (this.s.userData.x as number) + 0.1 * Math.sin(f * 0.03); } }
/** THE SUNSET ROAD on the rounded edge of the planet; the night creeps up from the left */
class Race implements Set1 { root: THREE.Group; private l: THREE.Mesh[]; private n: THREE.Mesh; 
  constructor(p: Place, wide: boolean) { const R = (this.root = grp(PL[p])); sky(R, "gold", -12, 1.3, wide ? 0.2 : 0.4); this.l = [strip(R, rockTex("amber", 0, 2.4), TPER, 18, 2.4, wide ? 0.95 : -0.6, -8, 0.1), strip(R, rockTex("apricot", 1, 1.9), TPER * 0.8, 13, 1.9, wide ? 0.05 : -0.7, -4.4, 0.55)]; if (wide) cut(pic(R, roundTex(), 8, 1.6, -4, 0.4 - 1.27, -0.6)); this.n = pic(R, nightTex(), 9, 11, 0, -2, -0.45, { clear: true }); this.n.renderOrder = 2; }
  update(f: number) { const run = runAt(f); this.l.forEach((m) => off(m, (m.userData.o as number) + run / (m.userData.per as number))); this.n.position.x = nightAt(f) - 4.5; }
}
const MAKE: Record<Place, () => Set1> = {
  station: () => new Resort("station", { skies: ["gold"], rocks: ["amber", "apricot", "rose"], tops: [2.0, 1.52, 1.0], ph: [0.02, 0.3, 0.1], hotel: [1.95, 1.3, 0.62], flip: true, banks: [[2.0, 3.5, -9, 0.8], [-2.4, 4.6, -9.5, 0.9]] }),
  land: () => new Resort("land", { skies: ["gold"], rocks: ["amber", "rose", "apricot"], tops: [2.1, 1.5, 0.95], ph: [0.4, 0.1, 0.5], hotel: [2.1, 1.5, 0.7], banks: [[2.2, 4.3, -9, 0.9], [-2.2, 3.6, -9, 0.8]] }),
  count: () => new Resort("count", { skies: ["gold", "rose"], rocks: ["amber", "apricot", "rose"], tops: [2.2, 1.7, 1.2], ph: [0.7, 0.6, 0.3], hotel: [-2.4, 1.7, 0.7] }),
  back: () => new Resort("back", { skies: ["gold"], rocks: ["amber", "apricot", "rose"], tops: [1.75, 1.2, 0.62], ph: [0.1, 0.05, 0.4], hotel: [0.8, 0.85, 0.62], banks: [[-1.6, 3.6, -9, 0.9], [2.6, 4.5, -9, 1.0], [-6.5, 4.2, -9, 1.0], [7.5, 3.4, -9, 0.9]] }),
  dawn: () => new Resort("dawn", { skies: ["dawn", "gold"], rocks: ["amber", "apricot", "rose"], tops: [1.9, 1.35, 0.42], ph: [0.5, 0.35, 0.62], hotel: [-1.6, 1.0, 0.62], nearZ: -0.6 }),
  days: () => new Resort("days", { skies: ["rose"], rocks: ["apricot", "rose", "plum"], tops: [1.7, 1.25, 0.9], ph: [0.8, 0.5, 0.0], hotel: [1.7, 1.2, 0.7] }),
  first: () => new Resort("first", { skies: ["gold"], rocks: ["amber", "apricot", "rose"], tops: [2.2, 1.45, 1.0], ph: [0.3, 0.7, 0.65], hotel: [2.6, 1.5, 0.7], banks: [[-2.0, 4.2, -9, 0.9]] }),
  second: () => new Resort("second", { skies: ["gold", "dusk"], rocks: ["amber", "rose", "plum"], tops: [2.0, 1.4, 0.95], ph: [0.15, 0.85, 0.25], hotel: [2.3, 1.4, 0.62] }),
  twice: () => new Resort("twice", { skies: ["rose"], rocks: ["apricot", "rose", "plum"], tops: [2.3, 1.75, 1.2], ph: [0.6, 0.2, 0.8], hotel: [2.9, 1.7, 0.8], banks: [[-2.4, 4.6, -9, 0.9], [2.6, 5.2, -9, 0.9]] }),
  space: () => new Space("space"), space2: () => new Space("space2", 1.05, 1.0), year: () => new Space("year", 1.1, -0.8), race: () => new Race("race", true), bus: () => new Race("bus", false),
};
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor(k: FrontK) { this.t = frontTex(k).clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height; run = metres over w = the visible width */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.14, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
/** [strip, its upper edge, does it run with the world] */
const FRONT: Partial<Record<number, [FrontK, number, number]>> = { 4: ["space", 0.735, 0], 5: ["space", 0.735, 0], 6: ["road", 0.733, 0.43], 8: ["terr", 0.731, 0.55], 9: ["blue", 0.731, 0], 10: ["space", 0.735, 0] };
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr = new Map<FrontK, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    const F0 = FRONT[shotAt(f).id]; for (const v of this.fr.values()) v.m.visible = false; if (!F0) return; const put = (kk: FrontK, d: number) => { let q = this.fr.get(kk); if (!q) { q = new Front(kk); this.fr.set(kk, q); this.root.add(q.m); } q.m.visible = true; q.put(cam, d, F0[1], runAt(f) * F0[2] + (kk === "space" ? f * 0.0012 : 0)); return q; };
    const q = put(F0[0], 1.1); if (shotAt(f).id === 9) { const m = moodAt(f)[0], z = put("terr", 1.09); (z.m.material as THREE.MeshBasicMaterial).transparent = true; (z.m.material as THREE.MeshBasicMaterial).alphaTest = 0; (z.m.material as THREE.MeshBasicMaterial).opacity = m; z.m.renderOrder = 5; z.m.visible = m > 0.01; void q; } else { const M = q.m.material as THREE.MeshBasicMaterial; M.opacity = 1; } }
}
