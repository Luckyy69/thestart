// OWNER: lead (sets). The places: THE PHARAOH'S PANTRY (four walls of it, the door where the days fly past), THE HONEY DESERT (two lights), THE FLOWER COMPANY, THE WAX HALL, HER LIFE (one long wall), THE KITCHEN (four views), THE PHOTO WALL.
// Every layer is laid out in parts of the frame (story layAt).
import * as THREE from "three";
import { shotAt, PL, Place, V3, layAt, dayAt, yearK, loopG, BEAT, FALL, k1, l1, smooth } from "./story";
import { pic, SW, SH, SX, SY, RUNW, DOOR, pantryTex, doorTex, dunesTex, eatTex, badTex, desertSky, desertMid, meadowTex, meadowMid, waxTex, runTex, kitchenTex, photoTex } from "./hb_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
/** a picture of the frame (+ its margin) at depth z */
const lay = (R: THREE.Object3D, p: Place, z: number, map: THREE.Texture, cut = false, w = SW, x0 = SX) => { const L = layAt(p, z, 0, 1), m = pic(R, map, w * L.w, SH * L.w, L.x + x0 * L.w, L.y + SY * L.w, z); if (cut) mat(m).alphaTest = 0.5; return m; };
const tone = (m: THREE.Mesh, r: number, g: number, b: number) => mat(m).color.setRGB(r, g, b);
/** one soft square-ish patch of light that wanders over the wall */
const beam = (R: THREE.Object3D, p: Place, z: number, xf: number, yf: number, wf: number, hf: number, a: number) => { const L = layAt(p, z, xf, yf), s = new THREE.Shape([[-0.5, -0.5], [0.3, -0.5], [0.5, 0.5], [-0.3, 0.5]].map(([x, y]) => new THREE.Vector2(x * wf * L.w, y * hf * L.w))), m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: "#fff0b0", transparent: true, opacity: a, depthWrite: false, fog: false })); m.position.set(L.x, L.y, z); m.layers.set(NOINK); m.renderOrder = 1; R.add(m); return m; };
class Plain implements Set1 { root: THREE.Group; private m: THREE.Mesh[] = []; private b?: THREE.Mesh; private x = 0; constructor(private p: Place, back: THREE.Texture, mid?: THREE.Texture, bm?: [number, number, number, number, number]) { const R = (this.root = grp(PL[p])); this.m.push(lay(R, p, -2.4, back)); if (mid) this.m.push(lay(R, p, -0.62, mid, true)); if (bm) { this.b = beam(R, p, -2.3, ...bm); this.x = this.b.position.x; } }
  update(f: number) { if (this.b) { const g = loopG(f); this.b.position.x = this.p === "toast" ? this.x + 0.75 * smooth((f - BEAT.sun11 + 8) / 14) : this.x + 0.12 * Math.sin((2 * Math.PI * g) / 104); } if (this.p === "sweet") { let k = 0; FALL.forEach((q) => (k += smooth((f - q) / 3) / 12)); this.m.forEach((m) => tone(m, 1 - 0.16 * k, 1 - 0.14 * k, 1 - 0.02 * k)); } } }
/** the days outside: morning pink, noon blue, evening gold, night violet, one soft wave per day; the sun = one flat square-rayed disc on a low wide arc */
class Door implements Set1 { root: THREE.Group; private w: THREE.Mesh; private d: THREE.Mesh; private n: THREE.Mesh; private s: THREE.Mesh; private A = [new THREE.Color("#ffc0b0"), new THREE.Color("#8ae0f0"), new THREE.Color("#ffc060"), new THREE.Color("#7a7ae0")]; private c = new THREE.Color();
  constructor() { const p: Place = "door", R = (this.root = grp(PL[p])); this.d = lay(R, p, -3.2, dunesTex(true)); this.n = lay(R, p, -2.6, dunesTex(false), true); this.w = lay(R, p, -1.2, doorTex(), true); const L = layAt(p, -3, 0.5, 0.5); this.s = new THREE.Mesh(new THREE.CircleGeometry(0.068 * L.w, 40), new THREE.MeshBasicMaterial({ color: "#fff6a0", fog: false })); this.s.layers.set(NOINK); R.add(this.s); }
  update(f: number) { const d = dayAt(f), u = ((d % 1) + 1) % 1, i = Math.floor(u * 4), k = smooth(u * 4 - i); this.c.copy(this.A[i]).lerp(this.A[(i + 1) % 4], k); mat(this.d).color.copy(this.c); mat(this.n).color.set("#ffffff").lerp(this.c, 0.32); const nt = this.c.g, y = yearK(f); tone(this.w, (0.8 + 0.2 * nt) * (1 + 0.02 * y), (0.78 + 0.22 * nt) * (1 - 0.05 * y), (0.84 + 0.16 * nt) * (1 - 0.1 * y)); const v = u / 0.72, [x0, x1] = DOOR, L = layAt("door", -3, x0 - 0.1 + (x1 - x0 + 0.2) * v, 0.56 - 0.125 * Math.sin(Math.PI * Math.min(1, v))); this.s.visible = v < 1; this.s.position.set(L.x, L.y, -3); } }
class Run implements Set1 { root: THREE.Group; private m: THREE.Mesh; private x: number; private w: number; constructor() { const R = (this.root = grp(PL.run)); this.m = lay(R, "run", -2.4, runTex(), false, RUNW, 0); this.x = this.m.position.x; this.w = layAt("run", -2.4, 0, 0).w; } update(f: number) { const u = l1(f, [[325, 0], [BEAT.stop, 1]]); this.m.position.x = this.x - this.w * (0.12 + 2.83 * (0.82 * u + 0.18 * smooth(u)) - 0.02 * k1(f, [[BEAT.stop, 0], [BEAT.stop + 2, 1], [BEAT.stop + 6, 0]])); } }
const MAKE: Record<Place, () => Set1> = {
  pantry: () => new Plain("pantry", pantryTex(), undefined, [0.55, 0.55, 0.3, 0.62, 0.2]), door: () => new Door(), eat: () => new Plain("eat", eatTex()), bad: () => new Plain("bad", badTex(), undefined, [0.3, 0.6, 0.26, 0.5, 0.16]),
  desert: () => new Plain("desert", desertSky(0), desertMid(0)), gym: () => new Plain("gym", desertSky(1), desertMid(1)), day1: () => new Plain("day1", meadowTex(), meadowMid()), tank: () => new Plain("tank", waxTex()), run: () => new Run(),
  spoon: () => new Plain("spoon", kitchenTex(2)), toast: () => new Plain("toast", kitchenTex(0), undefined, [0.12, 0.6, 0.34, 0.34, 0.42]), tiles: () => new Plain("tiles", kitchenTex(1)), twelve: () => new Plain("twelve", photoTex(0)), said: () => new Plain("said", kitchenTex(4)), sweet: () => new Plain("sweet", photoTex(1)), review: () => new Plain("review", kitchenTex(3)),
};
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>();
  update(_id: number, f: number, _cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f); }
}
