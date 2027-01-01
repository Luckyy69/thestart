// OWNER: lead (sets). The places: THE RIVER ARENA (several corners of it, each with its own light), THE RAFT in the evening, THE HEART ROOM, WATER and LAND (the very same camera), THE CAFETERIA, THE PRIZE GIVING (from the air down to the river bed).
// Everything is written in metres of the SUBJECT PLANE (z = 0) and pushed back along the lens ray (put()), so a slow push of the lens gives real depth.
import * as THREE from "three";
import { shotAt, PL, Place, V3, runAt, dayAt, cycSin, CAMS, SHOTS, TOTAL, BEAT, DECK, SURF, TY } from "./story";
import { pic, waterTex, WaterK, WTW, WTH, WT0, tribTex, TBW, TBH, bedTex, LPER, frondTex, stageTex, eveTex, EVW, EVH, treesTex, riverTex, raftTex, depthTex, roomTex, hedgeTex, bankTex, cafTex, outTex, beltTex, frontTex, FrontK, FRW } from "./sd_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
const cut = (q: THREE.Mesh) => { mat(q).alphaTest = 0.5; return q; };
const off = (m: THREE.Mesh, v: number) => { mat(m).map!.offset.x = ((v % 1) + 1) % 1; };
/** the lens of a place (its first shot), relative to the place */
const lens = (p: Place): V3 => { const c = CAMS[SHOTS.find((s) => s.place === p)!.id][0].pos, o = PL[p]; return [c[0] - o[0], c[1] - o[1], c[2] - o[2]]; };
class Base {
  root: THREE.Group; protected C: V3; constructor(place: Place) { this.root = grp(PL[place]); this.C = lens(place); }
  /** a flat picture w x h, its lower left corner at (x, y) of the subject plane, drawn at depth z */
  put(map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { clear?: boolean } = {}) { const r = (this.C[2] - z) / this.C[2], m = pic(this.root, map, w * r, h * r, 0, 0, z, o); this.to(m, w, h, x, y); return m; }
  /** move it (subject-plane metres) */
  to(m: THREE.Mesh, w: number, h: number, x: number, y: number) { const r = (this.C[2] - m.position.z) / this.C[2]; m.position.x = this.C[0] + (x + w / 2 - this.C[0]) * r; m.position.y = this.C[1] + (y + h / 2 - this.C[1]) * r; }
  strip(map: THREE.Texture, w: number, h: number, y: number, z: number, x = -w / 2, ph = 0) { const t = map.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / LPER, 1); const m = cut(this.put(t, w, h, x, y, z)); off(m, ph); return m; }
  /** a bunch of broad leaves from the left (sd -1) or the right (1): reach = how far it comes in (m), y = its foot */
  frond(tex: THREE.Texture, sd: number, edge: number, y: number, z: number, k = 1) { const m = cut(this.put(tex, 1.5 * k, 3.6 * k, sd < 0 ? -edge : edge - 1.5 * k, y, z)); if (sd > 0) { m.scale.x = -1; mat(m).side = THREE.DoubleSide; } return m; }
  protected sway: [THREE.Mesh, number, number][] = [];
  swing(m: THREE.Mesh, a: number, ph: number) { this.sway.push([m, a, ph]); return m; }
  waft(f: number) { for (const [m, a, ph] of this.sway) m.rotation.z = a * Math.sin(2 * Math.PI * ((f * 8) / TOTAL + ph)); }
}
type AO = { water: WaterK; trib?: [number, number, number, number]; mood?: number; fr: [string, number, number, number, number, number][]; stage?: "ruby" | "jade" | null; bed?: number };
/** ONE CORNER OF THE ARENA. fr = leaves [colour, side, edge, foot, depth, size] */
class Arena extends Base implements Set1 {
  private tb: THREE.Mesh[] = []; private t0: [number, number] = [0, 0]; private ts = 1;
  constructor(place: Place, o: AO) { super(place); this.put(waterTex(o.water), WTW, WTH, -WTW / 2, WT0, -12); if (o.trib) { const [x, y, s] = o.trib; this.ts = s; this.t0 = [x, y]; this.tb = [cut(this.put(tribTex(o.water, o.mood ?? 0), TBW * s, TBH * s, x - (TBW * s) / 2, y, -8))]; }
    this.strip(bedTex(o.water, 0), 3.6, 1.5, -0.3 + (o.bed ?? 0), -5, -1.8, (o.trib?.[3] ?? 0.2)); o.fr.forEach(([c, sd, e, y, z, k], i) => this.swing(this.frond(frondTex(c, c, 6, i + 1), sd, e, y, z, k), 0.012, i * 0.3)); this.strip(bedTex(o.water, 1), 3.6, 1.5, -0.36 + (o.bed ?? 0), -1.5, -1.8, (o.trib?.[3] ?? 0.2) + 0.3); if (o.stage !== null) cut(this.put(stageTex(o.stage ?? "ruby"), 3.6, 0.5, -1.8, -0.43, -0.12)); }
  update(f: number) { this.waft(f); this.tb.forEach((m) => this.to(m, TBW * this.ts, TBH * this.ts, this.t0[0] - (TBW * this.ts) / 2, this.t0[1] + 0.006 * cycSin(f, 1))); }
}
/** he glides: everything rushes */
class Swim extends Base implements Set1 { private l: THREE.Mesh[]; private h: THREE.Mesh[] = []; private far: THREE.Mesh; private tb: THREE.Mesh[]; constructor() { super("swim"); this.put(waterTex("swim"), WTW, WTH, -WTW / 2, WT0, -12); this.far = this.strip(bedTex("swim", 0), 3.6, 1.5, 0.52, -9.5); this.tb = [0, 1].map(() => cut(this.put(tribTex("swim", 1), TBW * 0.8, TBH * 0.8, 0, 0.35, -8))); this.l = [this.strip(bedTex("swim", 0), 3.6, 1.5, -0.28, -5), this.strip(bedTex("swim", 1), 3.6, 1.5, -0.3, -1.5)]; this.h = [0, 1, 2].map((i) => { const m = cut(this.put(frondTex("#1c9a98", "#1c9a98", 6, 11 + i), 0.9, 2.16, 0, 1.7, -2 - 0.1 * i)); m.rotation.z = -Math.PI / 2; return m; }); } update(f: number) { const x = runAt(f); off(this.far, (x * 0.3) / LPER + 0.4); this.tb.forEach((m, i) => this.to(m, TBW * 0.8, TBH * 0.8, 1.9 - ((x * 0.42 + i * 3.4) % 6.8), 0.35)); this.l.forEach((m, i) => off(m, (x * [0.6, 1.15][i]) / LPER)); this.h.forEach((m, i) => this.to(m, 0.9, 2.16, 1.7 - ((x * 0.8 + i * 1.6) % 4.8), 1.5 + 0.06 * (i % 2))); } }
/** the very same picture on LAND: it stops dead */
class Land extends Base implements Set1 { private l: THREE.Mesh[]; constructor() { super("land"); this.put(eveTex("land"), EVW, EVH, -EVW / 2, -0.35, -12); this.l = [this.strip(treesTex(0), 3.6, 2.5, 0.55, -8), this.strip(treesTex(2), 3.6, 2.5 * 0.72, 0.5, -6), this.strip(hedgeTex(), 3.6, 0.9 * 0.75, 0.55, -3), this.strip(bankTex(), 3.6, 1.0, -0.35, -0.1)]; } update(f: number) { const x = runAt(f); this.l.forEach((m, i) => off(m, (x * [0.3, 0.5, 0.8, 1.15][i]) / LPER + 0.1 * i)); } }
/** the commentator's raft */
class Raft extends Base implements Set1 { private r: THREE.Mesh; private s: THREE.Mesh[]; constructor() { super("raft"); this.put(eveTex("raft"), EVW, EVH, -EVW / 2, 0.15, -12); this.strip(treesTex(0), 3.2, 2.5 * 0.7, 0.92, -9, -1.6, 0.1); this.s = [this.strip(treesTex(1), 3.2, 2.5 * 0.66, 0.9, -7, -1.6, 0.35)]; cut(this.put(riverTex(), EVW, 1.0, -EVW / 2, 0.02, -4)); this.swing(this.frond(frondTex("#2ca878", "#2ca878", 4, 7), -1, 1.0, 1.35, -0.8, 0.5), 0.02, 0.1); this.swing(this.frond(frondTex("#2ca878", "#2ca878", 4, 8), 1, 1.0, 1.35, -0.8, 0.5), 0.02, 0.5); this.r = cut(this.put(raftTex(), 3.6, 0.6, -1.8, TY - 0.42, -0.3)); void this.s; } update(f: number) { this.waft(f); this.r.rotation.z = 0.006 * cycSin(f, 1); } }
class Room extends Base implements Set1 { private m: THREE.Mesh; constructor(place: "heart" | "heartb") { super(place); this.m = this.put(roomTex(place === "heart" ? "day" : "night"), 3.4, 4.8, -1.7, -0.6, -1.5); } update(f: number) { void f; this.m.visible = true; } }
/** the tunnel with the slow belt */
class Lunch0 extends Base implements Set1 { private d: THREE.Mesh; private n: THREE.Mesh; private w: THREE.Mesh; private b: THREE.Mesh; constructor() { super("lunch"); this.d = this.put(outTex("day"), 4.4, 1.4, -2.2, 0.2, -4); this.n = this.put(outTex("night"), 4.4, 1.4, -2.2, 0.2, -3.9, { clear: true }); this.n.renderOrder = 1; this.w = this.strip(cafTex(), 3.4, 4.2, -0.6, -1.2); this.w.renderOrder = 2; this.b = this.strip(beltTex(), 3.4, 0.5, -0.46, -0.06); void this.d; } update(f: number) { const x = runAt(f), id = shotAt(f).id; mat(this.n).opacity = 1 - dayAt(f); off(this.w, (0.8 + x * 2 + (id === 11 ? -0.9 : id === 12 ? 0.1 : 0.5) * 1.6) / LPER); off(this.b, x / LPER); } }
/** THE PRIZE GIVING: the air, the surface, the whole depth of the river, the bed */
class Prize extends Base implements Set1 { constructor() { super("prize"); const L = CAMS[14][2].pos; const C0 = this.C; this.put(eveTex("prize"), EVW, EVH, -EVW / 2, SURF - 0.1, -6); this.strip(treesTex(0), 3.6, 2.5 * 0.62, SURF + 0.35, -5, -1.8, 0.2); this.strip(treesTex(1), 3.6, 2.5 * 0.6, SURF + 0.18, -4, -1.8, 0.5); this.C = [L[0] - PL.prize[0], L[1] - PL.prize[1], L[2] - PL.prize[2]]; this.put(depthTex(), EVW, 4.6, -EVW / 2, -0.8, -2.0); [[-0.62, 1.75, 21], [0.62, 1.25, 22], [0.62, 2.45, 23]].forEach(([x, y, s]) => { const m = cut(this.put(frondTex("#2c9a78", "#2c9a78", 4, s), 1.0, 1.3, x - 0.5, y, -1.9)); if (x > 0) m.scale.x *= -1; mat(m).side = THREE.DoubleSide; }); cut(this.put(tribTex("deep", 1), TBW * 0.9, TBH * 0.9, -TBW * 0.45, 0.35, -1.6)); this.strip(bedTex("deep", 0), 3.6, 1.5, -0.3, -1.2); this.strip(bedTex("deep", 1), 3.6, 1.5, -0.36, -0.7); cut(this.put(stageTex("ruby"), 3.6, 0.5, -1.8, -0.43, -0.1)); this.C = C0; cut(this.put(raftTex(), 3.6, 0.6, -1.8, DECK - 0.49, -0.12)); } update(_f: number) { void BEAT; } }
const MAKE: Record<Place, () => Set1> = {
  arena: () => new Arena("arena", { water: "arena", trib: [0.35, 0.28, 0.66, 0.1], fr: [["#2c9a78", -1, 1.12, 0.9, -3, 0.62], ["#2c9a78", 1, 1.12, -0.1, -2.6, 0.5]] }),
  close: () => new Arena("close", { water: "close", fr: [["#2c9a78", -1, 0.86, -0.1, -2, 0.5], ["#3cb060", 1, 0.86, -0.1, -2, 0.5]] }),
  clock: () => new Arena("clock", { water: "clock", trib: [0.0, 0.3, 0.84, 0.5], mood: 1, fr: [["#1c8c88", -1, 1.36, 1.3, -3, 0.6], ["#1c8c88", 1, 1.36, 2.0, -3, 0.5]] }),
  forty: () => new Arena("forty", { water: "forty", trib: [0, 0.34, 0.74, 0.3], fr: [["#3c9a50", -1, 1.0, 1.1, -2.6, 0.42], ["#3c9a50", 1, 1.0, 1.1, -2.6, 0.42]] }),
  todo: () => new Arena("todo", { water: "todo", stage: "jade", fr: [["#1c8ca0", -1, 1.1, 1.1, -3, 0.55], ["#2c9a90", 1, 1.1, 0.9, -2.4, 0.6]] }),
  raft: () => new Raft(), heart: () => new Room("heart"), heartb: () => new Room("heartb"), swim: () => new Swim(), land: () => new Land(), lunch: () => new Lunch0(), prize: () => new Prize(),
};
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor(k: FrontK) { this.t = frontTex(k).clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.14, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
const FRONT: Partial<Record<Place, FrontK>> = { arena: "ruby", close: "ruby", clock: "ruby", forty: "ruby", heart: "plum", heartb: "plum", swim: "reef", land: "soil", lunch: "belt", prize: "ruby", todo: "jade" };
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr = new Map<FrontK, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    const F0 = FRONT[k]; for (const v of this.fr.values()) v.m.visible = false; if (!F0) return; let q = this.fr.get(F0); if (!q) { q = new Front(F0); this.fr.set(F0, q); this.root.add(q.m); } q.m.visible = true; q.put(cam, 1.1, 0.735, k === "swim" || k === "land" ? runAt(f) * 0.45 : k === "lunch" ? runAt(f) * 0.5 : 0); }
}
