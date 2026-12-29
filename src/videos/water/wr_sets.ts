// OWNER: lead (sets). The places: every one is a stack of painted layers. A layer is written in SUBJECT-PLANE metres and drawn at its own depth along the lens ray (so what the table says is what the picture shows), plus a parallax: it follows the lens by `par`.
// THE RAIL = the front of the table / the nearest sheet / the bank, always at the same height of the picture: it carries the words.
import * as THREE from "three";
import { SHOTS, PL, Place, camPlain, litAt, lakeAt, snowAt, HEDGE_X, RIDE_V, sunAt, BEAT, smooth } from "./story";
import { NOINK } from "../bridge/ink";
import { skyTex, layTex, LayK, SKW, SKH, LAYH, roomTex, winTex, tabTex, RW0, RH0, lineTex, LINE_W, LINE_H, snowBlk, lumpTex, lakeTex, bankTex, hedgeTex, HEDGE_W, railTex, RAIL_W, RAIL_H, RAIL_UP, glowTex } from "./wr_paint";
type Fn = (f: number) => number;
type LayO = { t: () => THREE.Texture; w: number; h: number; x: number; y: number; z: number; par?: number; sc?: Fn; clear?: boolean; op?: Fn; dx?: Fn; dy?: Fn; sy?: Fn; add?: string; order?: number };
const sky = (k: string, z = -9, op?: Fn): LayO => ({ t: () => skyTex(k), w: SKW, h: SKH, x: -SKW / 2, y: -0.1, z, par: 0.9, op, clear: !!op, order: op ? 1 : 0 });
const lay = (k: LayK, z: number, o: Partial<LayO> = {}): LayO => ({ t: () => layTex(k), w: SKW, h: LAYH, x: -SKW / 2, y: -0.1, z, par: Math.min(0.85, -z / 9), clear: !!o.op, order: o.op ? 1 : 0, ...o });
const sin = (a: number, w: number, ph = 0): Fn => (f) => a * Math.sin(f * w + ph);
const lit: Fn = (f) => litAt(f);
const PLACES: Record<Place, LayO[]> = {
  room: [sky("room"), lay("mtnA", -7), lay("mtnB", -5, { dy: () => -0.02 }), { t: roomTex, w: RW0, h: RH0, x: -RW0 / 2, y: -0.1, z: -1.6, par: 0.25 }],
  win: [sky("room"), lay("mtnA", -7, { dx: () => 0.7, dy: () => -0.2 }), lay("mtnB", -5, { dx: () => 0.5, dy: () => -0.1 }), { t: winTex, w: RW0, h: RH0, x: -RW0 / 2, y: -0.1, z: -1.6, par: 0.25 }],
  space: [sky("space"), lay("dustA", -6, { sc: (f) => -0.0016 * f }), lay("dustB", -3, { sc: (f) => 0.0024 * f })],
  born: [sky("dark"), lay("dustAd", -6, { sc: (f) => -0.0016 * f }), lay("dustBd", -3, { sc: (f) => 0.0024 * f }), sky("born", -8.9, lit), lay("dustAb", -5.9, { sc: (f) => -0.0016 * f, op: lit, order: 2 }), lay("dustBb", -2.9, { sc: (f) => 0.0024 * f, op: lit, order: 3 })],
  ride: [{ ...sky("ride"), sc: (f) => RIDE_V * 0.35 * (f - 193) }, lay("rideA", -6, { sc: (f) => RIDE_V * 0.7 * (f - 193) }), lay("rideB", -3, { sc: (f) => RIDE_V * (f - 193) })],
  earth: [sky("earth"), lay("dustA", -6, { dy: () => -0.14 }), lay("dustB", -3, { dy: () => -0.04 })],
  cloud: [sky("cloud"), lay("cloudA", -6, { sc: (f) => 0.004 * f }), lay("cloudB", -3, { sc: (f) => -0.003 * f }), lay("cloudC", 0.02, { sc: (f) => 0.006 * f, dy: sin(0.012, 0.2) })],
  sea: [sky("sea"), lay("seaA", -4, { sc: (f) => 0.006 * f, dy: sin(0.02, 0.3) }), lay("seaB", -0.6, { sc: (f) => -0.012 * f, dy: sin(0.03, 0.34, 1) }), lay("seaC", 0.0, { sc: (f) => 0.018 * f, dy: sin(0.035, 0.34, 2.4) })],
  snow: [sky("snow"), lay("snowA", -6), lay("snowB", -2)],
  lake: [sky("lake"), lay("fernA", -6), lay("fernB", -3, { dx: () => 0.4 }), { t: lakeTex, w: SKW, h: 0.8, x: -SKW / 2, y: -0.75, z: -0.08, par: 0.05, dy: (f) => lakeAt(f), sc: (f) => 0.004 * f }, { t: bankTex, w: SKW, h: 0.6, x: -SKW / 2, y: -0.1, z: 0.0, par: 0 }],
  hedge: [sky("hedge"), lay("duskA", -6), lay("duskB", -3), { t: hedgeTex, w: HEDGE_W + 0.04, h: 0.7, x: HEDGE_X - HEDGE_W - 0.02, y: -0.1, z: -0.1, par: 0 }],
  tab: [{ t: tabTex, w: RW0, h: RH0, x: -RW0 / 2, y: -0.1, z: -1.6, par: 0.25 }],
  line: [{ ...sky("line"), par: 0.3 }, lay("mtnA", -7, { dy: () => 1.13, par: 0.25 }), { t: lineTex, w: LINE_W, h: LINE_H, x: -LINE_W / 2, y: -0.1, z: -0.4, par: 0 }],
};
class Layer {
  m: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, public o: LayO) { const map = o.t().clone(); map.needsUpdate = true; if (o.sc) map.wrapS = THREE.RepeatWrapping; else map.wrapS = THREE.ClampToEdgeWrapping; map.wrapT = THREE.ClampToEdgeWrapping; this.mat = new THREE.MeshBasicMaterial({ map, fog: false, transparent: !!o.clear, depthWrite: !o.clear, alphaTest: o.clear ? 0.02 : 0.5, color: new THREE.Color().setScalar(1.05) }); this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = o.order ?? 0; parent.add(this.m); }
  update(f: number, O: [number, number, number], C: [number, number, number]) { const o = this.o, r = (C[2] - o.z) / C[2], x = O[0] + o.x + o.w / 2 + (o.dx?.(f) ?? 0) + (C[0] - O[0]) * (o.par ?? 0), y = O[1] + o.y + (o.dy?.(f) ?? 0) + (o.h * (o.sy?.(f) ?? 1)) / 2; this.m.position.set(C[0] + (x - C[0]) * r, C[1] + (y - C[1]) * r, o.z); this.m.scale.set(o.w * r, o.h * (o.sy?.(f) ?? 1) * r, 1); if (o.sc) this.mat.map!.offset.x = (((o.sc(f) / o.w) % 1) + 1) % 1; if (o.op) { const k = o.op(f); this.mat.opacity = k; this.m.visible = k > 0.01; } }
}
/** the snowman's two lower blocks and the lump of snow that lands on his hat */
class Snow { root = new THREE.Group(); private q: THREE.Mesh[] = [];
  constructor() { for (const [t, w, h] of [[snowBlk(1.06, 0.44), 1.1, 0.48], [snowBlk(0.86, 0.38), 0.9, 0.42], [lumpTex(), 0.8, 0.2]] as [THREE.Texture, number, number][]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, fog: false, color: new THREE.Color().setScalar(1.05) })); m.geometry.translate(0, h / 2 - (h < 0.3 ? 0 : 0.02), 0); m.layers.set(NOINK); m.frustumCulled = false; this.root.add(m); this.q.push(m); } }
  update(f: number) { const s = snowAt(f), P = PL.snow, put = (m: THREE.Mesh, y: number, z: number, sq: number) => { m.position.set(P[0] + 0.02, y, z); m.scale.set(1 - 0.7 * sq, 1 + sq, 1); }; put(this.q[0], 0, -0.03, s.sqB); put(this.q[1], s.mid + 0.42 * s.sqB, -0.02, s.sqM); this.q[2].visible = s.lump >= 0; if (s.lump >= 0) put(this.q[2], 1.475 + s.lump, 0.03, f > BEAT.snowHat ? -0.2 * Math.exp(-(f - BEAT.snowHat) / 3) : 0); }
}
/** THE RAIL: always at the same height of the picture; it slides past with the lens */
class Rail {
  root = new THREE.Group(); private p = new Map<string, THREE.Mesh>();
  private get(k: string, top = false) { let q = this.p.get(k); if (!q) { const t = railTex(k).clone(); t.needsUpdate = true; q = new THREE.Mesh(new THREE.PlaneGeometry(RAIL_W, RAIL_H), new THREE.MeshBasicMaterial({ map: t, fog: false, alphaTest: top ? 0.02 : 0.5, transparent: top, color: new THREE.Color().setScalar(1.03) })); q.position.set(0, RAIL_UP - RAIL_H / 2, top ? 0.002 : 0); q.layers.set(NOINK); q.frustumCulled = false; q.renderOrder = top ? 9 : 0; this.root.add(q); this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place, k = pl === "win" ? "room" : pl === "born" ? "dark" : pl; for (const q of this.p.values()) q.visible = false; const L = [this.get(k)]; if (pl === "born" && litAt(f) > 0.01) { const q = this.get("born", true); (q.material as THREE.MeshBasicMaterial).opacity = litAt(f); L.push(q); }
    const c = camPlain(id, f), d = c.pos[2] - c.look[2], w = 2 * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d * 0.5625, x = c.pos[0] - PL[pl][0] + (pl === "ride" ? RIDE_V * 1.15 * (f - 193) : pl === "sea" ? 0.02 * f : pl === "cloud" ? 0.007 * f : 0); for (const q of L) { q.visible = true; (q.material as THREE.MeshBasicMaterial).map!.offset.x = (x / w / RAIL_W) % 1; }
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), F = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = 1.2, H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(F, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
export class Sets {
  root = new THREE.Group(); private rail = new Rail(); private on = new Map<Place, { g: THREE.Group; l: Layer[]; snow?: Snow }>(); private glow: THREE.Mesh;
  constructor() { this.root.add(this.rail.root); this.glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color("#ffb040") })); this.glow.layers.set(NOINK); this.glow.frustumCulled = false; this.glow.renderOrder = 4; this.root.add(this.glow); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place; let o = this.on.get(pl); if (!o) { const g = new THREE.Group(); this.root.add(g); o = { g, l: PLACES[pl].map((q) => new Layer(g, q)) }; if (pl === "snow") { o.snow = new Snow(); g.add(o.snow.root); } this.on.set(pl, o); } for (const [q, v] of this.on) v.g.visible = q === pl;
    const C: [number, number, number] = [cam.position.x, cam.position.y, cam.position.z]; o.l.forEach((l) => l.update(f, PL[pl], C)); o.snow?.update(f); this.rail.update(id, f, cam);
    const s = sunAt(f); this.glow.visible = !!s && s.lit > 0.03; if (s) { const z = s.z - 0.1, r = (C[2] - z) / C[2]; this.glow.position.set(C[0] + (s.p[0] - C[0]) * r, C[1] + (s.p[1] - C[1]) * r, z); this.glow.scale.setScalar(s.s * 2.1 * r * (0.9 + 0.1 * smooth(s.lit))); (this.glow.material as THREE.MeshBasicMaterial).opacity = 0.75 * s.lit * (id === 1 || id === 15 ? 0.7 : 1); }
  }
}
