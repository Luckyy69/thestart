// OWNER: lead (sets). The places: every one is a stack of painted layers. A layer is written in SUBJECT-PLANE metres and drawn at its own depth along the lens ray (so what the table says is what the picture shows), plus a parallax: it follows the lens by `par`.
// THE RAIL = the front of the card table / the museum step / the cart, always at the same height of the picture: it carries the words.
import * as THREE from "three";
import { SHOTS, PL, Place, camPlain, picW, shotAt, rowAt, rowHop, BEAT, smooth, whip } from "./story";
import { NOINK } from "../bridge/ink";
import { skyTex, layTex, LayK, SKW, SKH, LAYH, awnTex, AW_W, AW_H, deckTex, FRW, FRH, cabinTex, boardTex, BRW, BRH, foldTex, marchTex, shelfTex, searchTex, closeTex, stepsTex, HW, HH, hillTex, HILL_W, HILL_H, rowTex, leapTex, ROW_W, ROW_H, railTex, RAIL_W, RAIL_H, RAIL_UP } from "./cg_paint";
type Fn = (f: number) => number;
/** sc = scrolls (m); k = its scale about its own origin (0, 0); rep = how many times it repeats side by side */
type LayO = { t: () => THREE.Texture; w: number; h: number; x: number; y: number; z: number; par?: number; sc?: Fn; clear?: boolean; op?: Fn; dx?: Fn; dy?: Fn; k?: Fn; rep?: number; order?: number };
const sky = (k: string, z = -9, o: Partial<LayO> = {}): LayO => ({ t: () => skyTex(k), w: SKW, h: SKH, x: -SKW / 2, y: -0.1, z, par: 0.9, clear: !!o.op, order: o.op ? 1 : 0, ...o });
const lay = (k: LayK, z: number, o: Partial<LayO> = {}): LayO => ({ t: () => layTex(k), w: SKW, h: LAYH, x: -SKW / 2, y: -0.1, z, par: Math.min(0.85, -z / 9), clear: !!o.op, order: o.op ? 1 : 0, ...o });
const hall = (t: () => THREE.Texture, z = -1.6): LayO => ({ t, w: HW, h: HH, x: -HW / 2, y: -0.1, z, par: 0.25 });
const river = (y = 0): LayO[] => [lay("bankA", -7, { dy: () => y }), lay("bankB", -6, { dy: () => y }), lay("rivA", -5, { dy: () => y, sc: (f) => 0.0016 * f }), lay("rivB", -4, { dy: () => y, sc: (f) => -0.0028 * f })];
const awning = (o: Partial<LayO> = {}): LayO => ({ t: awnTex, w: AW_W, h: AW_H, x: -AW_W / 2, y: 1.60, z: -1.4, par: 0.1, dy: (f) => 0.006 * Math.sin(f * 0.19), ...o });
const deckLoop = (f: number) => (f >= 625 ? f - 660 : f);
const rows: LayO[] = []; for (let r = 6; r >= 1; r--) { const y = (f: number) => rowAt(f, r)[0], k = (f: number) => rowAt(f, r)[1], sh = (r % 2 ? 0.3 : 0) + 0.12 * r; rows.push({ t: leapTex, w: ROW_W * 3, h: 0.32, x: -ROW_W * 1.5 + sh, y: 0, z: -1.2 - 0.25 * r - 0.1, rep: 3, k, dy: (f) => y(f) + (0.2 + 0.9 * rowHop(f, r)) * k(f) }, { t: () => rowTex(r === 1 ? 0 : r === 2 ? 1 : 2 + (r % 3)), w: ROW_W * 3, h: ROW_H, x: -ROW_W * 1.5 + sh, y: -0.3, z: -1.2 - 0.25 * r, rep: 3, k, dy: (f) => y(f) + 0.035 * rowHop(f, r) * k(f) }); }
const PLACES: Record<Place, LayO[]> = {
  deck: [{ ...sky("deck") }, ...river().map((l) => ({ ...l, sc: l.sc ? (f: number) => l.sc!(deckLoop(f)) : undefined })), { t: deckTex, w: FRW, h: FRH, x: -FRW / 2, y: -0.1, z: -1.6, par: 0.1 }, awning({ y: 1.64, k: (f) => picW(shotAt(f).id, f) / 1.46, dy: (f) => 0.006 * Math.sin(deckLoop(f) * 0.19) })],
  fold: [hall(foldTex), ...[0, 1, 2, 3, 4].map((i): LayO => ({ t: () => boardTex(i % 2), w: BRW, h: BRH, x: -BRW / 2, y: 0.415 * i - 0.01, z: -1.2 + 0.02 * i, par: 0, dx: (f) => (i % 2 ? 1 : -1) * 2.6 * smooth((f - BEAT.boards[4 - i]) / 9) }))],
  march: [hall(marchTex), { t: shelfTex, w: HW, h: 0.2, x: -HW / 2, y: 0.805, z: -0.45, par: 0 }],
  ride: [sky("after")],
  board: [hall(searchTex)], close: [hall(closeTex)], steps: [hall(stepsTex)],
  scale: [sky("scale"), lay("duneA", -7), lay("duneB", -5), { t: hillTex, w: HILL_W, h: HILL_H, x: -0.72 - HILL_W / 2, y: -0.1, z: -0.42, par: 0 }],
  moon: [sky("moon", -9, { dy: (f) => 0.3 * (1 - smooth((f - 323) / 10)) }), lay("clA", -5, { sc: (f) => 0.004 * f, dy: (f) => 0.5 * (1 - whip(f, 322, 12, 0, 0)) }), lay("clB", -3, { sc: (f) => -0.005 * f, dy: (f) => 0.8 * (1 - whip(f, 322, 12, 0, 0)) })],
  rows: [sky("rows", -9), ...rows],
  bang: [sky("bang"), { ...sky("after", -8.9), dy: (f) => (f > BEAT.bang + 13 ? 0 : -50) }],
  bar: [{ ...sky("rush"), sc: (f) => 0.05 * (f - 447) }, lay("clA", -5, { sc: (f) => 0.09 * (f - 447), dy: () => -0.1 }), lay("clB", -3, { sc: (f) => 0.13 * (f - 447), dy: () => -0.12 })],
  cabin: [{ t: cabinTex, w: FRW, h: FRH, x: -FRW / 2, y: -0.1, z: -1.6, par: 0.2 }],
  sky: [sky("universe"), ...river(-0.12), awning({ y: 1.0, z: -0.95, dx: (f) => 2.9 * smooth((f - BEAT.awning[0]) / 12) }), awning({ y: 1.62, z: -0.94, dx: (f) => 2.9 * smooth((f - BEAT.awning[0] - 1) / 12) })],
  macro: [sky("universe"), ...river(-0.02)],
};
class Layer {
  m: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, public o: LayO) { const map = o.t().clone(); map.needsUpdate = true; map.wrapS = o.sc || o.rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; map.wrapT = THREE.ClampToEdgeWrapping; if (o.rep) map.repeat.x = o.rep; this.mat = new THREE.MeshBasicMaterial({ map, fog: false, transparent: !!o.clear, depthWrite: !o.clear, alphaTest: o.clear ? 0.02 : 0.5, color: new THREE.Color().setScalar(1.05) }); this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = o.order ?? 0; parent.add(this.m); }
  update(f: number, O: [number, number, number], C: [number, number, number]) { const o = this.o, r = (C[2] - o.z) / C[2], k = o.k?.(f) ?? 1, w = o.w * k, h = o.h * k, x = O[0] + o.x * k + w / 2 + (o.dx?.(f) ?? 0) + (C[0] - O[0]) * (o.par ?? 0), y = O[1] + o.y * k + (o.dy?.(f) ?? 0) + h / 2; this.m.position.set(C[0] + (x - C[0]) * r, C[1] + (y - C[1]) * r, o.z); this.m.scale.set(w * r, h * r, 1); if (o.sc) this.mat.map!.offset.x = (((o.sc(f) / o.w) % 1) + 1) % 1; if (o.op) { const q = o.op(f); this.mat.opacity = q; this.m.visible = q > 0.01; } }
}
const RAIL_OF: Record<Place, string> = { deck: "deck", fold: "deck", march: "hall", ride: "ride", board: "hall", close: "hall", steps: "hall", scale: "scale", moon: "moon", rows: "rows", bang: "bang", bar: "bang", cabin: "cabin", sky: "sky", macro: "sky" };
/** THE RAIL: always at the same height of the picture; it slides past with the lens */
class Rail {
  root = new THREE.Group(); private p = new Map<string, THREE.Mesh>();
  private get(k: string) { let q = this.p.get(k); if (!q) { const t = railTex(k).clone(); t.needsUpdate = true; q = new THREE.Mesh(new THREE.PlaneGeometry(RAIL_W, RAIL_H), new THREE.MeshBasicMaterial({ map: t, fog: false, alphaTest: 0.5, color: new THREE.Color().setScalar(1.03) })); q.position.set(0, RAIL_UP - RAIL_H / 2, 0); q.layers.set(NOINK); q.frustumCulled = false; this.root.add(q); this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place, c = camPlain(id, f); for (const q of this.p.values()) q.visible = false; const q = this.get(RAIL_OF[pl]); q.visible = true;
    const d = c.pos[2] - c.look[2], w = 2 * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d * 0.5625, x = c.pos[0] - PL[pl][0]; (q.material as THREE.MeshBasicMaterial).map!.offset.x = (x / w / RAIL_W) % 1;
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), Fw = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = 1.2, H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(Fw, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
export class Sets {
  root = new THREE.Group(); private rail = new Rail(); private on = new Map<Place, { g: THREE.Group; l: Layer[] }>();
  constructor() { this.root.add(this.rail.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place; let o = this.on.get(pl); if (!o) { const g = new THREE.Group(); this.root.add(g); o = { g, l: PLACES[pl].map((q) => new Layer(g, q)) }; this.on.set(pl, o); } for (const [q, v] of this.on) v.g.visible = q === pl;
    const C: [number, number, number] = [cam.position.x, cam.position.y, cam.position.z]; o.l.forEach((l) => l.update(f, PL[pl], C)); this.rail.update(id, f, cam);
  }
}
