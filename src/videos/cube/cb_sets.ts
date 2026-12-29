// OWNER: lead (sets). The places: THE COUNTRY FAIR in low golden sun (and in the blue evening), THE STORE ROOM of atom boxes and the inside of one box, THE EMPTY STADIUM (real depth: four tiers of empty seats round one pea), THE DESERT, and THE FRONT EDGE of the table, which carries the words.
import * as THREE from "three";
import { shotAt, SHOTS, PL, Place, V3, Look, camPlain, tierAt, lampsAt, TOTAL } from "./story";
import { pic, skyTex, landTex, railTex, storeTex, inboxTex, seatTex, parTex, pitchTex, lampTex, SkyK, PERIOD, LAND_H, RAIL_W, RAIL_H, RAIL_UP, BOXW, BOXH, BOXY } from "./cb_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const cut = (q: THREE.Mesh) => { (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; return q; };
/** the open country: sky + three layers of land; x = which piece of it, y = how the layers are lifted */
class Land implements Set1 {
  root: THREE.Group; private sky: THREE.Mesh;
  constructor(place: Place, k: SkyK, x: number, y: [number, number, number] = [0, 0, 0], big = 1) {
    const R = (this.root = grp(PL[place])); this.sky = pic(R, skyTex(k), 15, 15.75, -7.5, -5.4, -9, { gain: 1.04 });
    ([[-7, 26, -0.55], [-4.6, 20, -0.86], [-2.6, 16, -0.9]] as number[][]).forEach(([z, w, y0], l) => { const t = landTex(k, l).clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / PERIOD / big, 1); t.offset.x = x / PERIOD + l * 0.31; cut(pic(R, t, w, LAND_H[l] * big, -w / 2, y0 + y[l], z, { gain: 1.04 })); });
  }
  update(f: number) { this.sky.position.x = 0.12 * Math.sin((2 * Math.PI * f) / TOTAL); }
}
class Room implements Set1 { root: THREE.Group; constructor(place: Place, inside: boolean) { const R = (this.root = grp(PL[place])); if (inside) { const q = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ color: "#ffb060", fog: false })); pic(R, skyTex("fair"), 13, 13.65, -6.5, -4.6, -5, { gain: 1.04 }); void q; cut(pic(R, inboxTex(), BOXW, BOXH, -BOXW / 2, BOXY, 0.02, { gain: 1.04 })); } else pic(R, storeTex(), 6, 5, -3, -0.5, -1.2, { gain: 1.04 }); } update() { /* still */ } }
/** THE STADIUM: a rectangle of four tiers; the front side has only two (we stand above them) */
const HX = 4.2, HZ = 3.2, RUN = 1.0, RISE = 1.0, PAR = 0.3, OFF = 0.35;
class Stadium implements Set1 {
  root: THREE.Group; private tiers: THREE.Group[] = []; private lamps: THREE.Mesh[] = [];
  constructor() {
    const R = (this.root = grp(PL.stad)); pic(R, skyTex("dusk"), 60, 63, -30, -19, -22, { gain: 1.04 });
    const flat = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2, HZ * 2), new THREE.MeshBasicMaterial({ map: pitchTex(), fog: false })); flat.rotation.x = -Math.PI / 2; flat.layers.set(NOINK); R.add(flat); const ap = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: "#3a1c70", fog: false })); ap.rotation.x = -Math.PI / 2; ap.position.y = -0.03; ap.layers.set(NOINK); R.add(ap);
    const quad = (G: THREE.Object3D, map: THREE.Texture, P: V3[], uv: [number, number][], tint: number) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => P[i]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => uv[i]), 2)); map.anisotropy = 16; const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, fog: false, side: THREE.DoubleSide, color: new THREE.Color().setScalar(tint) })); m.layers.set(NOINK); m.frustumCulled = false; G.add(m); };
    for (let t = 0; t < 4; t++) { const G = new THREE.Group(); R.add(G); this.tiers.push(G); const y0 = 0.05 + t * (RISE + PAR), o0 = OFF + t * RUN, o1 = o0 + RUN, sl = Math.hypot(RUN, RISE);
      for (const [ax, sd, tint] of [["z", -1, 1.05], ["x", -1, 0.92], ["x", 1, 0.8], ["z", 1, 0.9]] as [string, number, number][]) { if (ax === "z" && sd > 0 && t > 0) continue; const P = (u: number, o: number, y: number): V3 => (ax === "z" ? [u * (HX + o), y, sd * (HZ + o)] : [sd * (HX + o), y, u * (HZ + o)]), L = (o: number) => (ax === "z" ? HX : HZ) + o;
        quad(G, parTex(t), [P(-1, o0, y0), P(1, o0, y0), P(1, o0, y0 + PAR), P(-1, o0, y0 + PAR)], [[-L(o0) / 1.2, 0], [L(o0) / 1.2, 0], [L(o0) / 1.2, 0.985], [-L(o0) / 1.2, 0.985]], tint);
        quad(G, seatTex(t), [P(-1, o0, y0 + PAR), P(1, o0, y0 + PAR), P(1, o1, y0 + PAR + RISE), P(-1, o1, y0 + PAR + RISE)], [[-L(o0) / 0.6, 0], [L(o0) / 0.6, 0], [L(o1) / 0.6, sl / 0.6], [-L(o1) / 0.6, sl / 0.6]], tint); } }
    // the roof: one broad flat band, square flags, four boards of lamps
    const Y = 0.05 + 4 * (RISE + PAR), o = OFF + 4 * RUN, G = this.tiers[3]; for (const [ax, sd, tint] of [["z", -1, 1.05], ["x", -1, 0.92], ["x", 1, 0.8]] as [string, number, number][]) { const P = (u: number, y: number): V3 => (ax === "z" ? [u * (HX + o), y, sd * (HZ + o)] : [sd * (HX + o), y, u * (HZ + o)]), L = (ax === "z" ? HX : HZ) + o; quad(G, parTex(2), [P(-1, Y), P(1, Y), P(1, Y + 0.5), P(-1, Y + 0.5)], [[-L / 1.9, 0], [L / 1.9, 0], [L / 1.9, 0.985], [-L / 1.9, 0.985]], tint); }
    for (const [x, z, r] of [[-3.6, -HZ - o, 0], [3.6, -HZ - o, 0], [-HX - o, -1.5, Math.PI / 2], [HX + o, -1.5, -Math.PI / 2]] as number[][]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.17), new THREE.MeshBasicMaterial({ map: lampTex(), fog: false, transparent: false })); m.position.set(x, Y + 1.05, z); m.rotation.y = r; m.layers.set(NOINK); G.add(m); this.lamps.push(m); }
  }
  update(f: number) { this.tiers.forEach((g, t) => { const k = tierAt(f, t); g.visible = k > 0.01; g.position.y = -(2.2 + t * 1.2) * (1 - k); }); const l = 0.55 + 0.5 * lampsAt(f); for (const m of this.lamps) (m.material as THREE.MeshBasicMaterial).color.setScalar(l); }
}
/** THE FRONT EDGE: always at the same height of the picture; it slides past with the lens */
class Rail {
  root = new THREE.Group(); private p = new Map<Look, THREE.Mesh>();
  private get(k: Look) { let q = this.p.get(k); if (!q) { const t = railTex(k).clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; q = cut(pic(this.root, t, RAIL_W, RAIL_H, 0, 0, 0, { gain: 1.0 })); q.position.set(0, RAIL_UP - RAIL_H / 2, 0); this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const k = SHOTS[id - 1].look; for (const q of this.p.values()) q.visible = false; const q = this.get(k); q.visible = true; const c = camPlain(id, f), d = Math.hypot(c.look[0] - c.pos[0], c.look[2] - c.pos[2]), w = 2 * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d * 0.5625, x = c.pos[0] - PL[SHOTS[id - 1].place][0]; (q.material as THREE.MeshBasicMaterial).map!.offset.x = ((x / w / RAIL_W) % 1) + (id === 22 ? 1 : id) * 0.27;
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), F = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = id === 9 || id === 11 || id === 8 ? 0.2 : 1.2, H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(F, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
const MAKE: Record<Place, () => Set1> = {
  hook: () => new Land("hook", "fair", 0.55), swirl: () => new Land("swirl", "fair", 3.1), atoms: () => new Land("atoms", "fair", 1.75), cab: () => new Room("cab", false), inbox: () => new Room("inbox", true), stad: () => new Stadium(), press: () => new Land("press", "mint", 1.2, [0, -0.1, -0.2]), land: () => new Land("land", "fair", 4.3),
  dune: () => new Land("dune", "desert", 0.9), scale: () => new Land("scale", "desert", 2.6, [0.1, 0, -0.05]), blue: () => new Land("blue", "eve", 4.9), blue2: () => new Land("blue2", "eve", 2.3), relax: () => new Land("relax", "fair", 2.3), proud: () => new Land("proud", "fair", 5.4, [0.05, 0.05, 0]), sci: () => new Land("sci", "fair", 0.1),
};
export class Sets {
  root = new THREE.Group(); private rail = new Rail(); private on = new Map<Place, Set1>();
  constructor() { this.root.add(this.rail.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f); this.rail.update(id, f, cam); }
}
