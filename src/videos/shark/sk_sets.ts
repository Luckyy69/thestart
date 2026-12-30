// OWNER: lead (sets). The places: THE AQUARIUM, HISTORY ON REWIND, THE COAST in six ages (always the same cut through sea and shore: he swims at the same spot), THE BARE PLANET, FIVE CURTAINS, the uproar above the calm.
// Everything is written in metres of the SUBJECT PLANE (z = 0) and pushed back along the lens ray (put()), so a slow push of the lens gives real depth.
import * as THREE from "three";
import { shotAt, PL, Place, V3, runAt, rewindAt, woodsAt, duskAt, curtainAt, cycSin, CAMS, SHOTS } from "./story";
import { pic, skyTex, SkyK, SKW, SKH, SKY0, landTex, Age, LPER, LH, ledgeTex, woodsTex, chaosTex, seaTex, SeaK, floorTex, ERAS, eraTex, curtTex, tankTex, wallTex, glassTex, museumTex, frontTex, FrontK, FRW } from "./sk_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
const cut = (q: THREE.Mesh) => { mat(q).alphaTest = 0.5; return q; };
const off = (m: THREE.Mesh, v: number) => { mat(m).map!.offset.x = ((v % 1) + 1) % 1; };
/** the lens of a place (its first shot), relative to the place */
const lens = (p: Place): V3 => { const c = CAMS[SHOTS.find((s) => s.place === p)!.id][0].pos, o = PL[p]; return [c[0] - o[0], c[1] - o[1], c[2] - o[2]]; };
class Coast0 {
  root: THREE.Group; protected C: V3; constructor(place: Place) { this.root = grp(PL[place]); this.C = lens(place); }
  /** a flat picture w x h, its lower left corner at (x, y) of the subject plane, drawn at depth z */
  put(map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { clear?: boolean } = {}) { const r = (this.C[2] - z) / this.C[2], m = pic(this.root, map, w * r, h * r, 0, 0, z, o); this.to(m, w, h, x, y); return m; }
  /** move it (subject-plane metres) */
  to(m: THREE.Mesh, w: number, h: number, x: number, y: number) { const r = (this.C[2] - m.position.z) / this.C[2]; m.position.x = this.C[0] + (x + w / 2 - this.C[0]) * r; m.position.y = this.C[1] + (y + h / 2 - this.C[1]) * r; }
  strip(map: THREE.Texture, w: number, h: number, y: number, z: number, x = -w / 2) { const t = map.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / LPER, 1); return cut(this.put(t, w, h, x, y, z)); }
  sky(k: SkyK, z = -12, clear = false) { const m = this.put(skyTex(k), SKW, SKH, -SKW / 2, SKY0, z, { clear }); if (clear) m.renderOrder = 1; return m; }
}
type CO = { sky: SkyK; age: Age; sea: SeaK; ph: number; woods?: boolean; dusk?: boolean; museum?: [number, number]; w?: number };
/** THE COAST */
class Coast extends Coast0 implements Set1 {
  private l: THREE.Mesh[] = []; private s: THREE.Mesh[] = []; private wd: THREE.Mesh[] = []; private dk: THREE.Mesh[] = [];
  constructor(place: Place, private o: CO) {
    super(place); const W = o.w ?? 3.3; this.sky(o.sky); if (o.museum) cut(this.put(museumTex(), 1.4, 0.7, o.museum[0], o.museum[1], -7.5));
    const land = (a: Age, dz: number) => [this.strip(landTex(a, 0), W, LH, -0.6, -8 + dz), this.strip(landTex(a, 1), W, LH, -0.6, -5 + dz), this.strip(landTex(a, 2), W, LH, -0.6, -2.4 + dz)]; this.l = land(o.age, 0);
    if (o.woods) this.wd = [this.strip(woodsTex(0), W, 1.5, 0.52, -5.6), this.strip(woodsTex(1), W, 1.5, 0.16, -3)];
    if (o.dusk) { const s2 = this.sky("dusk", -11.8, true), L2 = land("dusk", 0.05); for (const m of L2) { mat(m).transparent = true; mat(m).alphaTest = 0; m.renderOrder = 2; } this.dk = [s2, ...L2]; }
    this.l.push(this.strip(ledgeTex(o.age), W, 0.4, -0.3, -0.7)); this.s = [this.strip(seaTex(o.sea), W, 2.0, -1.9, -0.5), this.strip(floorTex(o.sea, 0), W, 1.7, -1.9, -0.42), this.strip(floorTex(o.sea, 1), W, 1.7, -1.9, -0.34)];
  }
  update(f: number) {
    const x = runAt(f) + this.o.ph, K = [0.35, 0.6, 0.85, 1]; this.l.forEach((m, i) => off(m, (x * K[i]) / LPER)); this.wd.forEach((m, i) => off(m, (x * [0.55, 0.8][i]) / LPER)); this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i] + (i ? 0 : 0.03 * cycSin(f, 0.5))) / LPER));
    if (this.wd.length) woodsAt(f).forEach((g, i) => { const m = this.wd[i], H = 1.5, y0 = [0.42, 0.03][i]; m.visible = g > 0.01; m.scale.y = Math.max(0.01, g); this.to(m, 3.3, H, -1.65, y0 - (H * (1 - g)) / 2); });
    if (this.dk.length) { const k = duskAt(f); this.dk.forEach((m, i) => { m.visible = k > 0.003; mat(m).opacity = k; if (i) off(m, (x * K[i - 1]) / LPER); }); }
  }
}
/** HISTORY ON REWIND: five boards rush by to the right, then the bare coast stands still */
class Rewind extends Coast0 implements Set1 {
  private e: THREE.Mesh[]; private c: THREE.Mesh[] = []; private s: THREE.Mesh[];
  constructor() { super("rewind"); this.sky("bare"); this.c = [this.strip(landTex("bare", 0), 3.3, LH, -0.6, -8), this.strip(landTex("bare", 1), 3.3, LH, -0.6, -5), this.strip(landTex("bare", 2), 3.3, LH, -0.6, -2.4), this.strip(ledgeTex("bare"), 3.3, 0.4, -0.3, -0.7)]; this.e = ERAS.map((k, i) => cut(this.put(eraTex(k), 3, 2.9, -1.5, -0.2, -0.66 + 0.004 * i))); this.s = [this.strip(seaTex("aqua"), 3.3, 2.0, -1.9, -0.5), this.strip(floorTex("aqua", 0), 3.3, 1.7, -1.9, -0.42), this.strip(floorTex("aqua", 1), 3.3, 1.7, -1.9, -0.34)]; }
  update(f: number) { const r = rewindAt(f), x = runAt(f); this.e.forEach((m, i) => { const X = -1.5 + (r - i) * 2.98; m.visible = Math.abs(X + 1.5) < 3.1; this.to(m, 3, 2.9, X, -0.2); }); this.c.forEach((m, i) => off(m, (x * [0.35, 0.6, 0.85, 1][i]) / LPER)); this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i] - r * [0.3, 0.5, 0.9][i]) / LPER)); }
}
/** FIVE CURTAINS fall behind each other in front of the dusk */
class Five extends Coast0 implements Set1 {
  private c: THREE.Mesh[]; private s: THREE.Mesh[]; private l: THREE.Mesh[];
  constructor() { super("five"); this.sky("dusk"); this.l = [this.strip(landTex("dusk", 0), 3.3, LH, -0.6, -8), this.strip(landTex("dusk", 1), 3.3, LH, -0.6, -5), this.strip(ledgeTex("dusk"), 3.3, 0.4, -0.3, -0.7)]; this.c = [0, 1, 2, 3, 4].map((i) => this.put(curtTex(i), 3, 3, -1.5, 0, -0.69 + 0.02 * i)); this.s = [this.strip(seaTex("deep"), 3.3, 2.0, -1.9, -0.5), this.strip(floorTex("deep", 0), 3.3, 1.7, -1.9, -0.42), this.strip(floorTex("deep", 1), 3.3, 1.7, -1.9, -0.34)]; }
  update(f: number) { const x = runAt(f); this.l.forEach((m, i) => off(m, (x * [0.35, 0.6, 1][i]) / LPER)); this.c.forEach((m, i) => { const y = curtainAt(f, i); m.visible = y !== undefined; if (y !== undefined) this.to(m, 3, 3, -1.5, y - 0.02); }); this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i]) / LPER)); }
}
/** THE BARE PLANET in the violet dark */
class Space extends Coast0 implements Set1 { private s: THREE.Mesh[]; private k: THREE.Mesh; constructor() { super("space"); this.k = this.sky("space"); this.s = [this.strip(seaTex("space"), 3.3, 2.0, -1.9, -0.5), this.strip(floorTex("space", 0), 3.3, 1.7, -1.9, -0.42), this.strip(floorTex("space", 1), 3.3, 1.7, -1.9, -0.34)]; } update(f: number) { const x = runAt(f); void this.k; this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i]) / LPER)); } }
/** UNDER WATER, close to him */
class Under extends Coast0 implements Set1 { private s: THREE.Mesh[]; constructor() { super("under"); this.sky("morning"); this.s = [this.strip(seaTex("deep"), 3.2, 3.2, -1.9, -0.9), this.strip(floorTex("deep", 0), 3.2, 1.7, -1.55, -0.8), this.strip(floorTex("deep", 1), 3.2, 1.7, -1.62, -0.6)]; } update(f: number) { const x = runAt(f); this.s.forEach((m, i) => off(m, (x * [1.6, 2, 4][i] + 0.2) / LPER)); } }
/** THE UPROAR above the calm: everything runs, the water stands still under it */
class Up extends Coast0 implements Set1 {
  private l: THREE.Mesh[]; private s: THREE.Mesh[]; private k: THREE.Mesh;
  constructor() { super("up"); this.k = this.sky("chaos"); this.l = [this.strip(chaosTex(), 3.5, 2.6, -0.2, -8), this.strip(landTex("dusk", 1), 3.5, LH, -0.86, -5), this.strip(landTex("dusk", 2), 3.5, LH, -0.6, -3), this.strip(ledgeTex("dusk"), 3.3, 0.4, -0.3, -0.7)]; this.s = [this.strip(seaTex("aqua"), 3.3, 2.0, -1.9, -0.5), this.strip(floorTex("aqua", 0), 3.3, 1.7, -1.95, -0.42), this.strip(floorTex("aqua", 1), 3.3, 1.7, -1.95, -0.34)]; }
  update(f: number) { const g = f - 480, x = runAt(f); void this.k; this.l.forEach((m, i) => { off(m, (g * [-0.045, -0.06, 0.07, 0.004][i]) / LPER); if (i > 0 && i < 3) m.rotation.z = 0.02 * Math.sin(g * 0.6 + i * 2); }); this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i] + 0.4) / LPER)); }
}
/** THE AQUARIUM */
class Aqua extends Coast0 implements Set1 { private g: THREE.Mesh; private t: THREE.Mesh; constructor() { super("aqua"); this.t = this.put(tankTex(), 2.4, 3.2, -1.2, 0.4, -2); cut(this.put(wallTex(), 2.4, 3.2, -1.2, 0.4, -0.32)); this.g = this.put(glassTex(), 2.4, 1.8, -1.2, 0.6, -0.36, { clear: true }); } update(f: number) { this.g.position.x = 0.02 * cycSin(f, 0.2593); this.t.position.x = 0.03 * cycSin(f, 0.1852, 0.3); } }
/** the beach where BEAN looks for him: the sea lies low at the left */
class Search extends Coast0 implements Set1 {
  private l: THREE.Mesh[]; private s: THREE.Mesh[];
  constructor() { super("search"); const Y = 1.06; this.sky("morning").position.y += 0.6; this.l = [this.strip(landTex("morning", 0), 2.4, LH, Y - 0.8, -8), this.strip(landTex("morning", 1), 2.4, LH, Y - 0.76, -5), this.strip(ledgeTex("morning"), 2.4, 0.4, Y - 0.28, -1.2)]; this.s = [this.strip(seaTex("aqua"), 2.4, 2.0, Y - 1.9, -1), this.strip(floorTex("aqua", 0), 2.4, 1.7, Y - 2.02, -0.9), this.strip(floorTex("aqua", 1), 2.4, 1.7, Y - 1.72, -0.8)]; }
  update(f: number) { const x = runAt(f); this.l.forEach((m, i) => off(m, (x * [0.35, 0.6, 1][i] + 0.3) / LPER)); this.s.forEach((m, i) => off(m, (x * [1.6, 1.8, 3][i]) / LPER)); }
}
const MAKE: Record<Place, () => Set1> = {
  aqua: () => new Aqua(), rewind: () => new Rewind(), space: () => new Space(), under: () => new Under(), five: () => new Five(), up: () => new Up(), search: () => new Search(),
  bare: () => new Coast("bare", { sky: "bare", age: "bare", sea: "aqua", ph: 0 }), woods: () => new Coast("woods", { sky: "woods", age: "woods", sea: "aqua", ph: 1.1, woods: true }), dino: () => new Coast("dino", { sky: "dino", age: "dino", sea: "aqua", ph: 2.3, dusk: true }),
  gone: () => new Coast("gone", { sky: "dusk", age: "dusk", sea: "dusk", ph: 2.3 }), now: () => new Coast("now", { sky: "now", age: "now", sea: "aqua", ph: 0.4, museum: [-1.02, 0.84] }),
};
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor(k: FrontK) { this.t = frontTex(k).clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.14, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
const FRONT: Partial<Record<Place, FrontK>> = { rewind: "reef", bare: "reef", space: "night", woods: "reef", dino: "reef", gone: "plum", search: "sand", under: "reef", five: "plum", up: "reef", now: "reef" };
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr = new Map<FrontK, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    const F0 = FRONT[k]; for (const v of this.fr.values()) v.m.visible = false; if (!F0) return; let q = this.fr.get(F0); if (!q) { q = new Front(F0); this.fr.set(F0, q); this.root.add(q.m); } q.m.visible = true; q.put(cam, 1.1, 0.735, runAt(f) * 1.6 - (k === "rewind" ? rewindAt(f) * 0.4 : 0)); }
}
