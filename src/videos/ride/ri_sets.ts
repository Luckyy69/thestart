// OWNER: lead (sets). The places: THE LIVING ROOM (its back wall is a flat on a hinge), THE COSMIC SPEEDWAY (a real ribbon of track that runs away under us, stands, gates, a low square-rayed sun), the same speedway seen from far off for EARTH, THE HILLTOP GARDEN, THE FOUR LANDSCAPES, THE SEA OF CLOUDS.
import * as THREE from "three";
import { smooth, roadRise, shotAt, PL, Place, V3, Look, wallAt, wallJit, bendAt, runAt, swingAt, hillAt, plankAt, landsX, loopT, BEAT, LAND_W } from "./story";
import { pic, roomTex, lampTex, pictTex, skyTex, sunTex, trackTex, checkTex, standTex, gateTex, finishTex, tierTex, frontTex, hillTex, fenceTex, landTex, cloudTex, ROOM_W, ROOM_H, ROOM_Y, SKW, SKH, LW, LH, LY } from "./ri_paint";
import { NOINK } from "../bridge/ink";
type Set1 = { root: THREE.Object3D; update: (f: number) => void };
const grp = (o: V3) => { const g = new THREE.Group(); g.position.set(...o); return g; };
const cut = (q: THREE.Mesh) => { (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; return q; };
/** a picture that turns about a point (px, py) */
const hung = (parent: THREE.Object3D, map: THREE.Texture, w: number, h: number, px: number, py: number, dx: number, dy: number, z: number) => { const g = new THREE.Group(); g.position.set(px, py, z); parent.add(g); cut(pic(g, map, w, h, dx, dy, 0, { gain: 1.0 })); return g; };
class Room { root = new THREE.Group(); private lamp: THREE.Group; private p: THREE.Group[];
  constructor(parent: THREE.Object3D, k: 0 | 1) { parent.add(this.root); this.root.position.set(0, ROOM_Y, -1.5); const w = pic(this.root, roomTex(k), ROOM_W, ROOM_H, -ROOM_W / 2, 0, 0, { gain: 1.0 }); (w.material as THREE.MeshBasicMaterial).side = THREE.DoubleSide;
    this.lamp = hung(this.root, lampTex(), 0.54, 1.56, 0.8, 3.48, -0.27, -1.56, 0.05); this.lamp.visible = !k; this.p = k ? [hung(this.root, pictTex(1), 0.8, 0.62, -0.42, 1.98, -0.4, -0.56, 0.03)] : [hung(this.root, pictTex(0), 0.8, 0.62, 0.32, 1.99, -0.4, -0.56, 0.03)]; }
  update(f: number) { const a = wallAt(f), b = bendAt(f); this.root.visible = a < 0.995; this.root.rotation.x = -a * Math.PI * 0.5 + wallJit(f); this.lamp.rotation.z = 0.42 * b + 0.03 * Math.sin(2 * Math.PI * loopT(f) * 5) + 0.5 * a; this.p.forEach((q, i) => (q.rotation.z = (0.3 + 0.06 * i) * b + 0.4 * a * (i ? -1 : 1))); } }
/** the ribbon of track: rows of points from the lens to the far end */
type RO = { look: Look; k?: number; w?: number; floor?: number; rise?: number; sun?: [number, number, number] | null; stands?: number; gates?: number; gate?: number; side?: number };
const N = 56, Z0 = 5, Z1 = -44;
class Speedway implements Set1 {
  root: THREE.Group; private geo = new THREE.BufferGeometry(); private map: THREE.Texture; private st: THREE.Mesh[] = []; private gt: THREE.Mesh[] = []; private sun?: THREE.Mesh; private sky: THREE.Mesh; private room?: Room; private zs: number[] = []; private G = new THREE.Group();
  constructor(place: Place, private o: RO, room = false) {
    const R = (this.root = grp(PL[place])), G = this.G; R.add(G); G.scale.setScalar(o.k ?? 1); this.sky = pic(G, skyTex(o.look), SKW * 1.25, SKH * 1.25, (-SKW / 2) * 1.25, -14, -47, { gain: 1.0 });
    if (o.sun) { const s = o.sun[2]; this.sun = cut(pic(G, sunTex(o.look), s, s, o.sun[0] - s / 2, o.sun[1] - s / 2, -45.5, { gain: 1.1 })); }
    for (let i = 0; i <= N; i++) { const u = i / N; this.zs.push(Z0 + (Z1 - Z0) * (0.35 * u + 0.65 * u * u)); } this.geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); this.geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(this.zs.flatMap((z) => [0, -z / 4, 1, -z / 4])), 2)); const ix: number[] = []; for (let i = 0; i < N; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } this.geo.setIndex(ix);
    this.map = trackTex(o.look).clone(); this.map.anisotropy = 16; this.map.needsUpdate = true; const m = new THREE.Mesh(this.geo, new THREE.MeshBasicMaterial({ map: this.map, fog: false, side: THREE.DoubleSide })); m.layers.set(NOINK); m.frustumCulled = false; G.add(m);
    for (let i = 0; i < (o.stands ?? 6); i++) this.st.push(cut(pic(G, standTex(i % 3), 4.6, 2.9, 0, 0, 0, { gain: 1.0 }))); for (let i = 0; i < (o.gates ?? 1); i++) this.gt.push(cut(pic(G, gateTex(i % 2), 7.4, 4.2, 0, 0, 0, { gain: 1.0 }))); if (room) this.room = new Room(R, 0); this.update(0);
  }
  private c(z: number, sw: number): [number, number, number] { const t = Math.max(0, -z / 44), o = this.o; return [sw * 10 * t * t, (o.floor ?? -0.35) + (o.rise ?? 1) * roadRise(z), -0.16 * sw * Math.min(1, Math.max(0, t - (o.k ? 0.08 : 0)) * 3)]; }
  update(f: number) {
    this.room?.update(f); const hid = shotAt(f).id === 1; this.G.visible = !hid; if (hid) return; const sw = swingAt(f), p = this.geo.getAttribute("position") as THREE.BufferAttribute, hw = (this.o.w ?? 5) / 2, run = runAt(f);
    this.zs.forEach((z, i) => { const [x, y, b] = this.c(z, sw); p.setXYZ(i * 2, x - hw, y - hw * b * -1, z); p.setXYZ(i * 2 + 1, x + hw, y + hw * b * -1, z); }); p.needsUpdate = true; this.map.offset.y = ((run / 4) % 1);
    const put = (m: THREE.Mesh, z: number, dx: number, w: number, h: number, dy = 0) => { const [x, y, b] = this.c(z, sw), e = Math.min(1, (z - Z1 + 1) / 8); m.position.set(x + dx * e, y - (b * dx) + dy + (h / 2) * e, z); m.scale.setScalar(Math.max(0.01, e)); void w; };
    const L = 48, n = this.st.length, s0 = this.o.side ?? 0; this.st.forEach((m, i) => { const z = 4 - ((i * (L / n) + run + s0) % L); put(m, z, (i % 2 ? 1 : -1) * (hw + 2.5), 4.6, 2.9); }); this.gt.forEach((m, i) => { const z = 4 - ((i * (L / this.gt.length) + run + (this.o.gate ?? 0)) % L); put(m, z, 0, 7.4, 4.2); m.visible = !this.room || shotAt(f).id === 2; });
    this.sky.position.x = 0.8 * sw; if (this.sun) this.sun.rotation.z = f * 0.012;
  }
}
/** the finish: the same speedway, two flat tiers at each side, the checkered band, the board */
class Finish extends Speedway { constructor() { super("finish", { look: "space", k: 4, w: 2.4, floor: 0, rise: 1, sun: [0, 5.0, 5.4], stands: 0, gates: 0 }); const R = this.root as THREE.Group; for (const s of [-1, 1]) { cut(pic(R, tierTex(0), 2.9, 1.95, s * 2.5 - 1.45, -0.1, -3.2, { gain: 1.0 })); const t = cut(pic(R, tierTex(1), 3.0, 2.2, s * 2.7 - 1.5, 2.28, -4.4, { gain: 1.0 })); void t; } const c = pic(R, checkTex(), 9.6, 1.6, 0, 0, 0, { gain: 1.0 }); c.rotation.x = -Math.PI / 2; c.position.set(0, 0.03, 0.2); c.renderOrder = 1; cut(pic(R, finishTex(), 6.0, 1.18, -3.0, 6.0, -1.0, { gain: 1.0 })); } }
/** strips that repeat sideways: how far each has run (m) */
const strip = (R: THREE.Object3D, map: THREE.Texture, per: number, w: number, h: number, y: number, z: number) => { const t = map.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / per, 1); return cut(pic(R, t, w, h, -w / 2, y, z, { gain: 1.0 })); };
const off = (m: THREE.Mesh, v: number) => { const t = (m.material as THREE.MeshBasicMaterial).map!; t.offset.x = ((v % 1) + 1) % 1; };
class Garden implements Set1 { root: THREE.Group; private l: THREE.Mesh[]; private b: THREE.Group[] = []; private fence = new THREE.Group(); private sky: THREE.Mesh; private sun: THREE.Mesh;
  constructor() { const R = (this.root = grp(PL.garden)); this.sky = pic(R, skyTex("petrol"), SKW * 0.42, SKH * 0.42, -SKW * 0.21, -5.2, -9, { gain: 1.0 }); this.sun = cut(pic(R, sunTex("petrol"), 2.3, 2.3, 0.5, 1.75, -8.6, { gain: 1.05 })); this.l = [strip(R, hillTex(0), 8, 12, 2.6, -0.55, -5), strip(R, hillTex(1), 8, 9, 2.2, -0.45, -2.6), strip(R, hillTex(2), 8, 7, 1.6, -0.62, -1.1)]; R.add(this.fence); for (let i = 0; i < 4; i++) this.b.push(hung(this.fence, fenceTex(i), 0.46, 0.78, 1.07 + i * 0.44, -0.2, -0.23, 0, 0.12 - 0.01 * i)); const lawn = strip(R, hillTex(2), 8, 5, 1.6, -1.16, 0.35); this.l.push(lawn); }
  update(f: number) { const h = hillAt(f); off(this.l[0], -h * 0.04 + 0.2); off(this.l[1], -h * 0.3 / 8 + 0.1); off(this.l[2], -h * 0.6 / 8); off(this.l[3], -h / 8); this.sun.rotation.z = f * 0.01; this.fence.position.x = -h; this.sky.position.x = 0.1 * Math.sin(f * 0.02); const k = f >= BEAT.crash ? 0.1 * Math.exp(-(f - BEAT.crash) / 5) * Math.sin((f - BEAT.crash) * 0.8 + 0.6) : 0; this.b.forEach((g, i) => { const t = plankAt(f, [3, 1, 2, 0][i]); g.rotation.z = -k - 1.45 * t ; g.position.y = -0.2; }); } }
class Lands implements Set1 { root: THREE.Group; private r = new THREE.Group(); constructor() { this.root = grp(PL.lands); this.root.add(this.r); for (let i = 0; i < 4; i++) pic(this.r, landTex(i), LW, LH, i * LAND_W - LW / 2, LY, -2.6, { gain: 1.0 }); } update(f: number) { this.r.position.x = -landsX(f); } }
class Clouds implements Set1 { root: THREE.Group; private l: THREE.Mesh[] = []; private sun?: THREE.Mesh;
  constructor(place: Place, k: Look, y: number, sun?: V3) { const R = (this.root = grp(PL[place])); pic(R, skyTex(k), SKW * 0.5, SKH * 0.5, -SKW * 0.25, -6.6, -10, { gain: 1.0 }); if (sun) this.sun = cut(pic(R, sunTex(k), sun[2], sun[2], sun[0] - sun[2] / 2, sun[1] - sun[2] / 2, -9.5, { gain: 1.08 })); this.l = [strip(R, cloudTex(k, 0), 7, 16, 2.3, y - 1.2, -6), strip(R, cloudTex(k, 1), 7, 11, 1.8, y - 1.2, -2.8), strip(R, cloudTex(k, 2), 7, 7, 1.6, y - 1.62, 0.34)]; }
  update(f: number) { this.l.forEach((m, i) => off(m, f * [0.004, 0.012, 0.032][i])); if (this.sun) this.sun.rotation.z = f * 0.012; } }
class Room2 implements Set1 { root: THREE.Group; private r: Room; constructor() { this.root = grp(PL.room2); this.r = new Room(this.root, 1); } update(f: number) { this.r.update(f); } }
const MAKE: Record<Place, () => Set1> = {
  home: () => new Speedway("home", { look: "space", sun: [4.2, 6.6, 11], side: 3, gate: 28 }, true), drive2: () => new Speedway("drive2", { look: "rose", sun: [-5, 6.6, 9], side: 11, gate: 31 }), drive3: () => new Speedway("drive3", { look: "petrol", sun: [5.4, 8.2, 7.5], stands: 4, gates: 0, side: 5 }), drive4: () => new Speedway("drive4", { look: "petrol", sun: [-5.5, 6.2, 9], side: 14, gate: 20 }), drive5: () => new Speedway("drive5", { look: "rose", sun: [4, 6, 9] }),
  orbit: () => new Speedway("orbit", { look: "space", k: 4, w: 2.6, floor: 0, sun: [1.8, 5.3, 9], stands: 6, gates: 0, side: 2 }), bend: () => new Speedway("bend", { look: "rose", k: 4, w: 2.8, floor: 0, sun: [-1.6, 5.6, 9.5], stands: 4, gates: 0, side: 20 }), finish: () => new Finish(),
  garden: () => new Garden(), lands: () => new Lands(), air: () => new Clouds("air", "room", 0.4, [1.9, 3.4, 3.2]), sea: () => new Clouds("sea", "petrol", 0.4), sofa: () => new Clouds("sofa", "rose", 0.45, [0, 2.9, 3.6]), row: () => new Clouds("row", "room", 0.3, [0, 2.9, 4.6]), room2: () => new Room2(),
};
/** a strip fixed to the lens at the foot of the frame, under the caption: it fills the lower edge and runs by */
class Front { m: THREE.Mesh; private t: THREE.Texture; constructor(k: "bar" | Look) { this.t = frontTex(k).clone(); this.t.wrapT = THREE.ClampToEdgeWrapping; this.t.needsUpdate = true; this.t.repeat.set(1.05, 1); this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.t, fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number, run: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.1, H = (w / 2.1) * 0.5 * 1.0, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.38, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); this.t.offset.x = ((run % 1) + 1) % 1; } }
export class Sets {
  root = new THREE.Group(); private on = new Map<Place, Set1>(); private fr = new Map<string, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f);
    const id = shotAt(f).id, key = id === 4 || id === 5 || id === 15 ? "bar" : id === 11 ? "rose" : id === 12 ? "room" : null; for (const v of this.fr.values()) v.m.visible = false; if (!key) return; let q = this.fr.get(key); if (!q) { q = new Front(key); this.fr.set(key, q); this.root.add(q.m); }
    const up = id === 4 ? 0.24 * (1 - smooth((f - 141) / 5)) : 0; q.m.visible = up < 0.2; q.put(cam, id === 11 || id === 12 ? 1.2 : 4, 0.872 + up, key === "bar" ? f * 0.055 : f * 0.012); }
}
