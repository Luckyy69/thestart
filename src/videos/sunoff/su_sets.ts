// OWNER: lead (sets). The places: THE LUNCH TERRACE over the patchwork valley (eight arrangements: another direction, another river, another light), THE NIGHT, SPACE (the post road, the track round the empty place), THE POST OFFICE OF LIGHT.
// Every layer is laid out in parts of the frame (story layAt). Plus the strip fixed to the lens under the caption in space.
import * as THREE from "three";
import { shotAt, PL, Place, V3, moodAt, loopG, layAt, ORB } from "./story";
import { pic, skyTex, SkyK, rockTex, RockK, TPER, valleyTex, treeTex, roadTex, trackTex, iceTex, hallTex, frontTex, FRW } from "./su_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const mat = (m: THREE.Mesh) => m.material as THREE.MeshBasicMaterial;
const cut = (q: THREE.Mesh) => { mat(q).alphaTest = 0.5; return q; };
/** a picture tw x th (its own units) at depth z: xf = its middle, yf = its top edge, wf = its width (parts of the frame) */
const lay = (R: THREE.Object3D, p: Place, z: number, map: THREE.Texture, tw: number, th: number, xf: number, yf: number, wf: number, clear = false) => { const L = layAt(p, z, xf, yf), s = (wf * L.w) / tw, m = pic(R, map, tw * s, th * s, L.x - (tw * s) / 2, L.y - th * s, z, { clear }); if (clear) m.renderOrder = 1; return m; };
type LO = { sky: SkyK; sky2?: SkyK; val: [number, ("spring" | "gold")?]; vx?: number; rocks: [RockK, RockK]; ph: [number, number]; tree?: [number, number, number][]; flip?: boolean };
class Land implements Set1 {
  root: THREE.Group; private s2?: THREE.Mesh; private l: THREE.Mesh[] = []; private s1: THREE.Mesh;
  constructor(p: Place, o: LO) { const R = (this.root = grp(PL[p])); this.s1 = lay(R, p, -12, skyTex(o.sky), 10, 10, 0.5, -0.05, 1.72); if (o.sky2) this.s2 = lay(R, p, -11.9, skyTex(o.sky2), 10, 10, 0.5, -0.05, 1.72, true);
    [0, 1].forEach((i) => { const t = rockTex(o.rocks[i], i, 1.5).clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(0.62, 1); t.offset.x = o.ph[i]; this.l.push(cut(lay(R, p, [-10, -8][i], t, TPER * 0.62, 1.5, 0.5, [0.405, 0.43][i], 2.0))); });
    const v = lay(R, p, -5, valleyTex(o.val[0], o.val[1]), 8, 3, 0.5 + (o.vx ?? 0), 0.468, 1.75); if (o.flip) v.scale.x = -1; this.l.push(v); for (const [x, y, w] of o.tree ?? []) this.l.push(cut(lay(R, p, -3, treeTex(o.val[1] === "gold"), 3, 1.5, x, y, w))); }
  update(f: number) { const [k, r, g, b] = moodAt(f); this.l.forEach((m) => mat(m).color.setRGB(r, g, b)); if (this.s2) { mat(this.s2).opacity = k; this.s2.visible = k > 0.003; } this.s1.position.x = 0.1 * Math.sin(loopG(f) * 0.03); }
}
class Space implements Set1 { root: THREE.Group; private ice?: THREE.Mesh; private s: THREE.Mesh;
  constructor(p: Place, k: SkyK) { const R = (this.root = grp(PL[p])); this.s = lay(R, p, -12, skyTex(k), 10, 10, 0.5, -0.06, p === "route" ? 2.9 : 1.9);
    if (p === "route") { this.s.position.x += 6; cut(pic(R, roadTex(), 9, 1, -2.2, 0.62, -0.4)); } if (p === "orbit") cut(pic(R, trackTex(), 3, 2.2, ORB.x - 1.5, ORB.y - 1.1, -0.35)); if (p === "earth") { const t = iceTex().clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; this.ice = cut(pic(R, t, 6, 0.56, -3, 0.42, -0.5)); } }
  update(f: number) { if (this.ice) { mat(this.ice).map!.offset.x = (((f - 214) * 0.012) % 1 + 1) % 1; this.s.position.x = -0.03 * (f - 228); } } }
class Hall implements Set1 { root: THREE.Group; constructor(p: Place, v: number) { const R = (this.root = grp(PL[p])); lay(R, p, -3, hallTex(v), 8, 8, 0.5, -0.06, 1.72); } update() { /* still */ } }
const MAKE: Record<Place, () => Set1> = {
  terrace: () => new Land("terrace", { sky: "day", val: [0], rocks: ["teal", "green"], ph: [0.06, 0.3] }),
  rev: () => new Land("rev", { sky: "day2", val: [1], rocks: ["teal", "sage"], ph: [0.5, 0.1], flip: true, tree: [[0.7, 0.44, 0.34]] }),
  tan: () => new Land("tan", { sky: "gold", val: [2, "gold"], rocks: ["gold", "sage"], ph: [0.3, 0.6], tree: [[0.96, 0.4, 0.5], [0.5, 0.445, 0.3]] }),
  click: () => new Land("click", { sky: "day", sky2: "night", val: [3], rocks: ["teal", "green"], ph: [0.7, 0.45] }),
  night: () => new Land("night", { sky: "night", sky2: "night", val: [1], rocks: ["teal", "green"], ph: [0.2, 0.75], tree: [[0.28, 0.44, 0.3]] }),
  there: () => new Land("there", { sky: "day2", val: [2], rocks: ["teal", "green"], ph: [0.9, 0.2] }),
  tell: () => new Land("tell", { sky: "gold", val: [3, "gold"], rocks: ["gold", "sage"], ph: [0.1, 0.05], tree: [[0.1, 0.42, 0.5]], flip: true }),
  eight: () => new Land("eight", { sky: "day", val: [1], rocks: ["teal", "sage"], ph: [0.4, 0.55] }),
  route: () => new Space("route", "space"), earth: () => new Space("earth", "space2"), orbit: () => new Space("orbit", "space"), post: () => new Hall("post", 0), stamp: () => new Hall("stamp", 1),
};
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor() { this.t = frontTex().clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.14, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr?: Front;
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const s = shotAt(f), k = s.place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    if (this.fr) this.fr.m.visible = false; if (s.look !== "space") return; if (!this.fr) { this.fr = new Front(); this.root.add(this.fr.m); } this.fr.m.visible = true; this.fr.put(cam, 1.1, 0.735, f * 0.0012 + (k === "route" ? cam.position.x * 0.2 : 0)); }
}
