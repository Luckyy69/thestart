// OWNER: lead (sets). The places: THE MEADOW just after the rain in four lights (sky, three layers of hills, wet grass, broad flat flowers, blocks of stone wall), THE RAIN WALL inside, THE HIDE-OUT, and THE RAIL = the top of the low stone wall in front, which carries the words.
import * as THREE from "three";
import { shotAt, SHOTS, PL, Place, V3, Look, TOTAL, hash2, runX, camPlain } from "./story";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./rq_bat";
import { freshMat } from "./rq_mat";
import { blk, Rmp } from "./rq_blk";
import { ramp } from "./rq_skit";
import { outline } from "./rq_line";
import { pic, patchTex, lightQuad, skyTex, landTex, railTex, hideTex, dropWallTex, terrTex, TERR_W, PERIOD, LAND_H, HIDE_W, HIDE_H, RAIL_W, RAIL_H, RAIL_UP } from "./rq_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.08);
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = true) => outline(B.build(g, cast), 0.004, 1, ff);
/** a grass bank: everything under a gently wavy line */
const bank = (B: Bat, x0: number, x1: number, y: number, z0: number, z1: number, c: Rmp, m: THREE.Material, ph = 0, a = 0.02) => { const S = new THREE.Shape(), n = 90; S.moveTo(x0, -2); S.lineTo(x1, -2); for (let i = 0; i <= n; i++) { const x = x1 - ((x1 - x0) * i) / n; S.lineTo(x, y + a * Math.sin(x * 1.9 + ph) + a * 0.5 * Math.sin(x * 4.3 + ph * 2)); } S.closePath(); B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z0), c[0], c[1], 5), m); };
const GR: Record<Look, { g: Rmp; hi: string; st: Rmp[]; fl: string[] }> = {
  gold: { g: ["#0c6a50", "#4fc068"], hi: "#ffe050", st: [["#7a70a8", "#c8b0c8"], ["#8a7ab0", "#dcc4c8"], ["#5a8898", "#a0c4c0"]], fl: ["#ffffff", "#b080ff"] }, rose: { g: ["#2a7a60", "#8ac060"], hi: "#ffd070", st: [["#9a589c", "#e8a0b8"], ["#b868a0", "#ffb8b8"], ["#6c589c", "#b898c8"]], fl: ["#fff0f8", "#ff90dc"] },
  teal: { g: ["#0c7a70", "#48cc90"], hi: "#f0ff80", st: [["#2f7898", "#88d0d0"], ["#4a8c98", "#a8dcc8"], ["#3c6c9c", "#80b8d8"]], fl: ["#ffffff", "#c0a0ff"] }, eve: { g: ["#3a7a48", "#c0c048"], hi: "#ffe060", st: [["#985068", "#f0a078"], ["#b86a60", "#ffc080"], ["#784a7c", "#c888a0"]], fl: ["#fff8e0", "#e090ff"] }, rain: { g: ["#34287c", "#6a58c8"], hi: "#a080ff", st: [["#4c349c", "#9070e0"], ["#5c40a8", "#a880e8"], ["#4048a0", "#7880e0"]], fl: ["#e0d0ff", "#80c8ff"] },
};
/** a block of the stone wall: two or three courses of broad square stones under flat cap stones */
const stoneWall = (B: Bat, m: THREE.Material, L: Look, x0: number, x1: number, h: number, z0 = -0.46, z1 = -0.02) => { const st = GR[L].st, n = Math.max(1, Math.round((h - 0.08) / 0.17)), c = (h - 0.08) / n; for (let j = 0; j < n; j++) { let x = x0 - (j % 2) * 0.12, i = 0; while (x < x1 - 0.01) { const w = 0.24 + 0.09 * hash2(j + 3, i + x0 * 7), a = Math.max(x0, x), b = Math.min(x1, x + w); if (b - a > 0.05) blk(B, a, b, j * c, (j + 1) * c, z0, z1 - 0.012, st[Math.floor(hash2(i, j + 9) * 3)], 0.02, m); x += w; i++; } } let x = x0 - 0.02, i = 0; while (x < x1) { const w = 0.34 + 0.1 * hash2(i, 5), b = Math.min(x1 + 0.02, x + w); blk(B, x, b, h - 0.08, h, z0 - 0.02, z1 + 0.012, [st[1][1], "#fff0d8"], 0.018, m); x = b; i++; } };
/** broad flat flowers lying in the grass: four square petals and a gold middle */
const flower = (B: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, c: string) => { for (const [a, b] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) B.rbox(m, s * 1.15, 0.014, s * 1.15, 0.006, TRS(x + a * s * 0.9, y + 0.01, z + b * s * 0.9), c, 2); B.rbox(m, s * 0.95, 0.022, s * 0.95, 0.006, TRS(x, y + 0.016, z), "#ffc42e", 2); };
type LO = { look: Look; y?: [number, number, number]; x?: number; walls?: [number, number, number, number[]?][]; g?: (R: THREE.Group, m: THREE.Material) => void; rain?: number };
const FL = Array.from({ length: 22 }, (_, i) => ({ x: (hash2(i, 1) - 0.5) * 6.4, z: -3.8 - 0.6 * hash2(i, 2), s: 0.07 + 0.04 * hash2(i, 3), p: hash2(i, 4), n: 1 + Math.floor(hash2(i, 5) * 2) }));
/** one light of the meadow: built when it is first seen */
class Meadow {
  root: THREE.Group; private lay: { m: THREE.MeshBasicMaterial; k: number }[] = []; private fl: THREE.Mesh[] = []; private walls: { g: THREE.Group; ids?: number[] }[] = []; private near: THREE.Group;
  constructor(place: Place, o: LO) {
    const R = (this.root = grp(new THREE.Group(), PL[place])), m = mt(), P = GR[o.look], y = o.y ?? [0, 0, 0]; pic(R, skyTex(o.look), 13, 13.65, -6.5, -4.6, -9, { gain: 1.05 });
    ([[-7, 26, -0.35], [-4.6, 20, -0.62], [-2.6, 16, -0.62]] as number[][]).forEach(([z, w, y0], l) => { const t = landTex(o.look, l).clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; t.repeat.set(w / PERIOD, 1); t.offset.x = (o.x ?? 0) / PERIOD + l * 0.31; const q = pic(R, t, w, LAND_H[l], -w / 2, y0 + y[l], z, { gain: 1.04 }); (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; this.lay.push({ m: q.material as THREE.MeshBasicMaterial, k: (l * 0.31 * PERIOD + (o.x ?? 0)) / PERIOD }); });
    const G = new Bat(); bank(G, -7, 7, 0.0, -2.55, 1.2, P.g, m, 0.5, 0.0); done(G, R, false); this.near = grp(R);
    const F = new Bat(); for (let i = 0; i < 30; i++) { const j = i % 10, x = -4.4 + i * 0.3 + 0.12 * hash2(j, 7), z = [-0.55, -1.0, -1.6, -0.3, -2.1][i % 5] - 0.15 * hash2(j, 8); flower(F, m, x, 0, z, 0.036 + 0.014 * hash2(j, 9), P.fl[i % 2]); } done(F, this.near, false);
    for (const [x, z, w, l] of [-3, 0, 3].flatMap((k) => [[-0.8 + k, -0.45, 1.3, 0.3], [0.9 + k, -0.15, 1.3, 0.26], [0.1 + k, -1.2, 2.0, 0.4]])) { const q = lightQuad(this.near, patchTex(), P.hi); q.scale.set(w, l, 1); q.position.set(x, 0.006, z); q.rotation.set(-Math.PI / 2, 0, 0.12); (q.material as THREE.MeshBasicMaterial).opacity = 0.42; }
    for (const [x0, x1, h, ids] of o.walls ?? []) { const g = grp(R), B = new Bat(); stoneWall(B, m, o.look, x0, x1, h); done(B, g); this.walls.push({ g, ids }); }
    if (o.rain !== 0) for (const e of FL) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color("#c8c0ff"), fog: false })); p.layers.set(NOINK); p.scale.set(e.s, e.s, 1); R.add(p); this.fl.push(p); }
    o.g?.(R, m);
  }
  update(f: number) { const id = shotAt(f).id, r = runX(f); for (const w of this.walls) w.g.visible = !w.ids || w.ids.includes(id); if (r) { this.lay.forEach((l, i) => { l.m.map!.offset.x = l.k + (r * [0.55, 0.8, 0.95][i]) / PERIOD; }); this.near.position.x = -(r % 3); } this.fl.forEach((p, i) => { const e = FL[i], u = (((f % TOTAL) / TOTAL) * e.n * 7 + e.p) % 1; p.position.set(e.x, 4.6 - 5.4 * u, e.z); p.rotation.z = 0.12; }); }
}
/** inside the rain wall: violet dusk, tidy rows of drops far behind */
class Rain {
  root: THREE.Group; private w: THREE.MeshBasicMaterial[] = [];
  constructor(place: Place, ground: boolean) { const R = (this.root = grp(new THREE.Group(), PL[place])), m = mt(); pic(R, skyTex("rain"), 13, 13.65, -6.5, -4.6, -9, { gain: 1.05 }); for (const [z, s, a] of [[-7, 1.25, 0.55], [-4.6, 1.0, 0.7]] as number[][]) { const t = dropWallTex().clone(); t.needsUpdate = true; t.repeat.set(14 / s, 9 / s); const q = pic(R, t, 14, 9, -7, -2, z, { gain: 1, clear: true, order: 1 }); const mm = q.material as THREE.MeshBasicMaterial; mm.opacity = a; this.w.push(mm); }
    if (ground) { const G = new Bat(); bank(G, -7, 7, 0, -2.55, 1.2, GR.rain.g, m, 0.5, 0); done(G, R, false); const B = new Bat(); stoneWall(B, m, "rain", -2, 2, 0.44, -0.6, -0.12); done(B, R); const F = new Bat(); for (let i = 0; i < 14; i++) flower(F, m, -1.6 + i * 0.25, 0, i % 2 ? 0.12 : 0.0, 0.034, GR.rain.fl[i % 2]); done(F, R, false); } }
  update(f: number) { this.w.forEach((m, i) => { m.map!.offset.y = (f * 0.0035 * (i + 1)) % 1; }); }
}
/** THE RAIL: always at the same height of the picture; it slides past with the lens (and with the run) */
class Rail {
  root = new THREE.Group(); private p = new Map<Look, THREE.Mesh>();
  private get(k: Look) { let q = this.p.get(k); if (!q) { const t = railTex(k).clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; q = pic(this.root, t, RAIL_W, RAIL_H, 0, 0, 0, { gain: 1.0 }); q.position.set(0, RAIL_UP - RAIL_H / 2, 0); (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const k = SHOTS[id - 1].look; for (const q of this.p.values()) q.visible = false; const q = this.get(k); q.visible = true; const c = camPlain(id, f), d = Math.hypot(c.look[0] - c.pos[0], c.look[2] - c.pos[2]), w = 2 * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d * 0.5625, x = c.pos[0] - PL[SHOTS[id - 1].place][0] + runX(f) * 1.15; (q.material as THREE.MeshBasicMaterial).map!.offset.x = ((x / w / RAIL_W) % 1) + (id > 20 ? 1 : id) * 0.27;
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), F = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = 1.6, H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(F, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
const GOLDSQ = (R: THREE.Group, m: THREE.Material) => { const B = new Bat(); blk(B, 0.0, 0.84, -0.02, 0.012, -0.72, 0.02, ["#e8f070", "#f8ff98"], 0.005, m); for (const [a, b, c, d] of [[-0.05, 0.89, -0.78, -0.7], [-0.05, 0.89, 0.0, 0.08], [-0.05, 0.03, -0.72, 0.02], [0.81, 0.89, -0.72, 0.02]]) blk(B, a, b, 0, 0.045, c, d, ["#c87a70", "#ffd8a0"], 0.012, m); done(B, R, false); };
const HIDE = (R: THREE.Group) => { const q = pic(R, hideTex("eve"), HIDE_W, HIDE_H, -HIDE_W / 2, 0, -0.45, { gain: 1.04 }); (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; };
const MAKE: Record<string, () => { root: THREE.Object3D; update: (f: number) => void }> = {
  sq: () => new Meadow("sq", { look: "gold", x: 0.4 }), pair: () => new Meadow("pair", { look: "gold", x: 2.6, walls: [[0.06, 2, 0.76]] }), mead: () => new Meadow("mead", { look: "gold", x: 4.4, y: [0.2, 0.2, 0.1], walls: [[0.42, 2.4, 0.4]], g: (R) => { [[-0.8, 2], [-1.7, 0], [-2.3, 1]].forEach(([z, l]) => { const r = (6.55 - z) / 6.55, q = pic(R, terrTex("gold", l), TERR_W * r, 2.6 * r, (-TERR_W / 2) * r, 1.25 * (1 - r), z, { gain: 1.04 }); (q.material as THREE.MeshBasicMaterial).alphaTest = 0.5; }); } }),
  thing: () => new Meadow("thing", { look: "gold", x: 1.3, walls: [[0.3, 2.2, 0.22, [6]], [0.58, 2.4, 0.22, [7]]] }), drop: () => new Rain("drop", false), rows: () => new Rain("rows", false), few: () => new Rain("few", true),
  step: () => new Meadow("step", { look: "gold", x: 5.2, walls: [[0.24, 2.4, 0.66]] }), step2: () => new Meadow("step2", { look: "teal", x: 3.1, walls: [[0.34, 2.4, 0.5]] }),
  rungold: () => new Meadow("run", { look: "gold", x: 0.9 }), runrose: () => new Meadow("run", { look: "rose", x: 2.2 }), runteal: () => new Meadow("run", { look: "teal", x: 4.8 }),
  nope: () => new Meadow("nope", { look: "eve", x: 0.2, walls: [[0.0, 2.4, 0.93, [18]]], g: (R, m) => GOLDSQ(R, m) }), hide: () => new Meadow("hide", { look: "eve", x: 2.9, g: (R) => HIDE(R) }), hide2: () => new Meadow("hide2", { look: "eve", x: 4.9, g: (R) => HIDE(R) }),
};
export class Sets {
  root = new THREE.Group(); private rail = new Rail(); private on = new Map<string, { root: THREE.Object3D; update: (f: number) => void }>();
  constructor() { this.root.add(this.rail.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) { const s = SHOTS[id - 1], k = s.place === "run" ? "run" + s.look : s.place; let o = this.on.get(k); if (!o) { o = MAKE[k](); this.on.set(k, o); this.root.add(o.root); } for (const [q, v] of this.on) v.root.visible = q === k; o.update(f); this.rail.update(id, f, cam); }
}
