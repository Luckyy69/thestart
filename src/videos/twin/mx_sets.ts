// OWNER: lead (sets). The places of "Mirrors do NOT flip left and right"; only the place of the shot is drawn. HALL: the palace dance hall, warm before the glass (z > 0), the same hall in a cool evening behind it (z < 0), the giant gold frame
// (one per opening: story MIR), the glass from the side (a ribbon: story sheetAt). STAGE: the brain's little theatre. In front of the lens: the pelmet with its gold beam, the ceiling, the rail (the calm ground of the captions).
import * as THREE from "three";
import { shotAt, MIR, Mir, SIDE_IDS, STAGE, TOY, BEAT, sheetAt, yawAt, smooth, k1, V3 } from "./story";
import { scrAt } from "./mx_cam";
import { Bat } from "./mx_bat";
import { freshMat, texMat } from "./mx_mat";
import { blk, Rmp } from "./mx_blk";
import { ramp } from "./mx_skit";
import { outline } from "./mx_line";
import { pic, wallTex, floorTex, pelmetTex, ceilTex, glassTex, patchTex, lightQuad } from "./mx_paint";
import { NOINK } from "../bridge/ink";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = () => freshMat(0.24);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.Material, r = 0.03, hr = 0.02) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 6 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const done = (B: Bat, g: THREE.Object3D, cast = true, ff = false) => outline(B.build(g, cast), 0.004, 1, ff);
const HONEY: Rmp = ["#f0a058", "#ffd48a"], ROSE: Rmp = ["#c8486a", "#ec7c86"], ROSEL: Rmp = ["#e87a78", "#ffaa92"], GOLD: Rmp = ["#e08c22", "#ffd65a"], GOLDL: Rmp = ["#ffc040", "#ffeb9a"], GREEN: Rmp = ["#0e4c40", "#1c7c5c"], CREAM: Rmp = ["#f4c88c", "#fff0c8"], CORAL: Rmp = ["#d8443e", "#ff7e5a"], VIO: Rmp = ["#4a2598", "#8658e0"], RED: Rmp = ["#b81e40", "#f0465e"];
const BW = 0.13;
/** one giant mirror in its wall */
class Mirror {
  root: THREE.Group; wall: THREE.Group; glass: THREE.Mesh;
  constructor(p: THREE.Object3D, id: number) {
    const R = (this.root = grp(p)), m = mt(), side = SIDE_IDS.includes(id), o: Mir = MIR[id] ?? { x0: -0.95, x1: 4.4, y0: 0.42, y1: 2.3 }, h: Hole = [o.x0, o.x1, o.y0, o.y1], W = (this.wall = grp(R));
    { const B = new Bat(); plate(B, -3.6, 3.6, -0.02, 3.8, -0.1, -0.03, [[o.x0 - 0.05, o.x1 + 0.05, o.y0 - 0.05, o.y1 + 0.05]], HONEY, m, 0.01, 0.01); done(B, W, true, true); }
    { const B = new Bat(), a = o.x0 - BW, b = o.x1 + BW; for (const [x0, x1] of [[-3.6, a - 0.02], [b + 0.02, 3.6]]) { if (x1 - x0 < 0.1) continue; blk(B, x0, x1, 0, 0.5, -0.03, 0.02, ROSE, 0.008, m); blk(B, x0, x1, 0.47, 0.54, -0.03, 0.04, GOLD, 0.01, m); }
      for (const [s, e] of [[-1, a], [1, b]]) { // a rose panel in a thin gold frame, then flat green curtains
        const x = (u: number) => e + s * u, bx = (u0: number, u1: number, y0: number, y1: number, z: number, c: Rmp) => blk(B, Math.min(x(u0), x(u1)), Math.max(x(u0), x(u1)), y0, y1, -0.03, z, c, 0.008, m); bx(0.12, 0.96, 0.66, 2.5, -0.008, GOLD); bx(0.17, 0.91, 0.71, 2.45, 0.002, id === 11 || id === 2 ? ["#157a78", "#3cb8a4"] : ROSEL); for (let i = 0; i < 5; i++) bx(1.08 + i * 0.24, 1.08 + i * 0.24 + 0.235, 0.02, 3.0, i % 2 ? 0.07 : 0.035, GREEN); }
      if (o.y1 < 2.2) for (let i = -4; i <= 4; i++) { blk(B, i * 0.74 - 0.31, i * 0.74 + 0.31, o.y1 + 0.42, 2.84, -0.03, 0.0, GOLD, 0.01, m); blk(B, i * 0.74 - 0.26, i * 0.74 + 0.26, o.y1 + 0.47, 2.79, -0.03, 0.012, i % 2 ? ROSEL : ["#ffb866", "#ffe0a0"], 0.01, m); } blk(B, -3.6, 3.6, o.y1 + 0.28, o.y1 + 0.35, -0.03, 0.04, GOLD, 0.01, m);
      blk(B, -3.6, 3.6, 2.92, 3.04, -0.03, 0.1, GOLD, 0.012, m); blk(B, -3.6, 3.6, 3.04, 3.8, -0.03, 0.06, ROSE, 0.012, m); done(B, W); }
    // the frame: broad, square, two steps of gold, red squares in the corners
    { const B = new Bat(); if (side) { blk(B, -0.9, 1.1, 0, 0.1, -0.13, 0.13, GOLD, 0.02, m); done(B, R); }
      else { plate(B, o.x0 - BW, o.x1 + BW, o.y0 - BW, o.y1 + BW, -0.05, 0.05, [h], GOLD, m, 0.03); plate(B, o.x0 - 0.04, o.x1 + 0.04, o.y0 - 0.04, o.y1 + 0.04, 0.03, 0.08, [h], GOLDL, m, 0.02); done(B, R, true, true); const Q = new Bat(), k = 0.085; for (const x of [o.x0 - 0.075, o.x1 + 0.075]) for (const y of [o.y0 - 0.075, o.y1 + 0.075]) { blk(Q, x - k, x + k, y - k, y + k, 0.04, 0.1, GOLDL, 0.016, m); blk(Q, x - k * 0.55, x + k * 0.55, y - k * 0.55, y + k * 0.55, 0.08, 0.118, RED, 0.012, m); }
        blk(Q, o.x0 - 0.3, o.x1 + 0.3, 0, o.y0 - BW, -0.02, 0.26, CREAM, 0.02, m); blk(Q, o.x0 - 0.33, o.x1 + 0.33, o.y0 - BW - 0.07, o.y0 - BW + 0.012, -0.02, 0.3, GOLD, 0.016, m); done(Q, R); } }
    const w = o.x1 - o.x0, gy = Math.min(o.y1, id === 1 || id === 2 ? 1.56 : id === 5 ? 1.8 : 9), q = new THREE.Mesh(new THREE.PlaneGeometry(w, gy - o.y0), new THREE.MeshBasicMaterial({ map: glassTex(), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide })); q.position.set(o.x0 + w / 2, (o.y0 + gy) / 2, 0.0); q.layers.set(NOINK); q.renderOrder = 8; R.add(q); this.glass = q;
  }
}
/** the glass seen exactly from the side: a thin standing sheet that can bulge like jelly (flat strips in the plane x = 0.3, in front of everybody) */
class Sheet {
  g: THREE.Group; private strips: { m: THREE.Mesh; a: number; b: number; al: number }[] = []; private n = 110;
  constructor(p: THREE.Object3D) {
    this.g = grp(p, [0.3, 0, 0]); const add = (a: number, b: number, c: string, al: number, o: number) => { const g = new THREE.BufferGeometry(), v = new Float32Array((this.n + 1) * 6), ix: number[] = []; for (let i = 0; i < this.n; i++) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } g.setAttribute("position", new THREE.BufferAttribute(v, 3)); g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = o; this.g.add(m); this.strips.push({ m, a, b, al }); };
    add(-0.04, -0.03, "#1c1a5a", 0.85, 9); add(0.03, 0.04, "#1c1a5a", 0.85, 9); add(-0.031, 0.031, "#a8e4ff", 0.5, 8.5); add(-0.022, -0.006, "#ffffff", 0.85, 9.5); add(0.012, 0.02, "#ffffff", 0.45, 9.5);
  }
  /** b = the bulge (m, + = toward the twin), shine 0..1, on 0..1 */
  set(b: number, shine: number, on: number, f: number, y0 = 0.1, y1 = 3.6) {
    const ya = Math.max(50, Math.min(130, yawAt(f))) * Math.PI / 180; this.g.position.z = (0.3 * Math.cos(ya)) / Math.sin(ya); this.g.visible = on > 0.01; if (!this.g.visible) return; const wide = 1 + 1.6 * Math.min(1, Math.abs(b) / 0.27);
    this.strips.forEach((s, j) => { const v = (s.m.geometry.getAttribute("position") as THREE.BufferAttribute), al = s.al * on * (j === 2 ? 0.8 + 0.5 * shine : j > 2 ? 0.6 + 0.5 * shine : 1); (s.m.material as THREE.MeshBasicMaterial).opacity = Math.min(1, al); for (let i = 0; i <= this.n; i++) { const y = y0 + ((y1 - y0) * i) / this.n, u = (y - 0.86) / 0.52, e = Math.exp(-(u ** 4) * 0.55), z = -b * e - 0.02 * Math.min(1, Math.abs(b) * 6) * Math.sin(y * 9 + f * 0.9) * e, W = 1 + (wide - 1) * e; v.setXYZ(i * 2, 0, y, z - s.a * W); v.setXYZ(i * 2 + 1, 0, y, z - s.b * W); } v.needsUpdate = true; });
  }
}
/** a painted quad right behind the heads, whatever stands in the room (it never hides a hat) */
const back = (p: THREE.Object3D, map: THREE.Texture, w: number, h: number) => { const m = pic(p, map, w, h, -w / 2, 0, 0, { gain: 1.04 }); const q = m.material as THREE.MeshBasicMaterial; q.depthWrite = false; m.renderOrder = 0.5; return m; };
/** THE RAIL: the calm ground of the captions; two dresses */
const RK: Record<number, number> = { 3: 1, 4: 1, 5: 2, 6: 1, 8: 2, 7: 2, 11: 1, 12: 2, 13: 1 };
const RC: [Rmp, Rmp, Rmp][] = [[["#8e2448", "#c84666"], GREEN, ROSEL], [["#0c5a50", "#178a70"], ROSE, HONEY], [["#3a2490", "#5c40c8"], ["#c8486a", "#ec7c86"], GOLDL], [["#8a2a78", "#c04a8a"], VIO, CORAL]];
const rail = (p: THREE.Object3D, kind: number) => { const g = grp(p), m = mt(), B = new Bat(), S = kind === 3, K = RC[kind], X = 1.1; blk(B, -X, X, -1.6, -0.02, -0.12, -0.02, K[0], 0.01, m); blk(B, -X, X, -0.045, 0.012, -0.2, 0.02, S ? GOLDL : GOLD, 0.014, m); blk(B, -X, X, -0.235, -0.205, -0.1, 0.008, S ? GOLDL : GOLD, 0.008, m); const pn = (x0: number, x1: number, y0: number, y1: number, a: Rmp, b: Rmp) => { blk(B, x0, x1, y0, y1, -0.1, -0.004, a, 0.012, m); blk(B, x0 + 0.04, x1 - 0.04, y0 + 0.04, y1 - 0.04, -0.1, 0.008, b, 0.01, m); };
  if (kind === 1) { for (let i = -3; i <= 3; i++) for (const j of [0, 1]) { const c = i * 0.42 + (j ? 0.21 : 0); pn(c - 0.2, c + 0.2, -0.39 - j * 0.15, -0.255 - j * 0.15, (i + j) % 2 ? K[1] : ["#c8641e", "#f09a3a"], (i + j) % 2 ? K[2] : ["#f0a83a", "#ffdc7a"]); } }
  else if (kind === 2) for (let i = -2; i <= 2; i++) { const c = i * 0.5 + 0.25; pn(c - 0.23, c + 0.23, -0.56, -0.265, K[1], ["#f08a5a", "#ffc07a"]); blk(B, c - 0.1, c + 0.1, -0.47, -0.355, -0.1, 0.02, GREEN, 0.01, m); }
  else if (kind === 3) for (let i = -8; i <= 8; i++) blk(B, i * 0.13 - 0.064, i * 0.13 + 0.064, -0.7, -0.25, -0.1, i % 2 ? 0.0 : 0.012, i % 2 ? VIO : CORAL, 0.012, m);
  else for (let i = -2; i <= 2; i++) { blk(B, i * 0.3 - 0.13, i * 0.3 + 0.13, -0.56, -0.265, -0.1, -0.004, K[1], 0.012, m); blk(B, i * 0.3 - 0.085, i * 0.3 + 0.085, -0.515, -0.31, -0.1, 0.008, K[2], 0.01, m); } done(B, g, false); return g; };

class Hall {
  root = new THREE.Group(); private mir = new Map<number, Mirror>(); private sheet: Sheet; private right: THREE.Group; private left: THREE.Group; private pel: THREE.Group; private ceil: THREE.Group; private rails: THREE.Group[]; private patch: THREE.Mesh[] = [];
  constructor() {
    const R = this.root;
    // the long walls: warm before the glass, cool behind it
    const wall = (x: number, ry: number) => { const g = grp(R, [x, 0, 0]); g.rotation.y = ry; for (const cool of [false, true]) { const t = wallTex(cool).clone(); t.needsUpdate = true; const lo = cool !== ry < 0; /* (which way u runs) */ if (!lo) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; } pic(g, t, 3.8, 3.8, lo ? 0 : -3.8, 0, 0, { gain: cool ? 1.08 : 1.2 }); } return g; };
    this.left = wall(-3.2, Math.PI / 2); this.right = wall(3.2, -Math.PI / 2);
    // the end of the hall behind the glass
    for (const x of [-3.8, 0]) { const t = wallTex(true).clone(); t.needsUpdate = true; if (x < 0) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; } pic(R, t, 3.8, 3.8, x, 0, -3.75, { gain: 1.08 }); }
    for (const cool of [false, true]) { const g = new THREE.PlaneGeometry(9.6, 4.8), q = new THREE.Mesh(g, texMat(floorTex(cool), 0.16)); q.rotation.x = -Math.PI / 2; q.scale.y = cool ? -1 : 1; q.position.set(1.4, 0, cool ? -2.4 : 2.4); (q.material as THREE.MeshLambertMaterial).side = THREE.DoubleSide; q.receiveShadow = true; q.frustumCulled = false; q.layers.set(NOINK); R.add(q); }
    for (const id of [1, 2, 3, 4, 5, 6, 7, 11, 13]) this.mir.set(id, new Mirror(R, id)); this.mir.set(14, this.mir.get(1)!); this.mir.set(8, this.mir.get(7)!); this.mir.set(12, this.mir.get(7)!);
    this.sheet = new Sheet(R);
    this.pel = grp(R); back(this.pel, pelmetTex(), 1.24, 0.76); this.ceil = grp(R); back(this.ceil, ceilTex(), 1.24, 0.92);
    this.rails = [0, 1, 2].map((k) => rail(R, k));
    for (let i = 0; i < 2; i++) { const q = lightQuad(R, patchTex(), i ? "#a8c0ff" : "#ffb050"); q.rotation.x = -Math.PI / 2; q.scale.set(1.5, 0.9, 1); q.position.set(-0.3, 0.006, i ? -0.75 : 0.75); (q.material as THREE.MeshBasicMaterial).opacity = 0.26; this.patch.push(q); }
  }
  update(f: number) {
    const id = shotAt(f).id, M = this.mir.get(id)!; for (const q of this.mir.values()) q.root.visible = q === M; const yaw = yawAt(f), side = SIDE_IDS.includes(id);
    // the wall flies up like a piece of scenery when the lens swings round
    M.wall.visible = !side; M.glass.visible = !side || yaw < 80; (M.glass.material as THREE.MeshBasicMaterial).opacity = side ? 1 - smooth((yaw - 28) / 12) : 1;
    this.right.visible = yaw < 0; this.left.visible = yaw >= 0; const s = sheetAt(f); this.sheet.set(s.b, s.shine, s.on, f);
    const put = (g: THREE.Group, a: { p: V3; k: number; yaw: number }) => { g.position.set(...a.p); g.scale.setScalar(a.k); g.rotation.y = a.yaw; };
    const pel = [1, 2, 7, 14].includes(id); this.pel.visible = pel; if (pel) { const dy = id === 7 ? 0.36 * (1 - k1(f, [[BEAT.swing - 2, 0], [BEAT.swing + 7, 1]])) : 0; put(this.pel, scrAt(id, f, 0.5, 0.35 - dy, -1.55)); }
    this.ceil.visible = id === 5; if (id === 5) { const a = scrAt(id, f, 0.5, 0.42, -1.55); a.k *= 1.09; put(this.ceil, a); };
    this.rails.forEach((r, i) => { r.visible = i === (RK[id] ?? 0); if (r.visible) put(r, scrAt(id, f, 0.5, id === 6 || id === 12 ? 0.764 : 0.742, id === 4 ? -2.9 : id === 12 ? -3.7 : id === 6 ? -2.6 : id === 13 ? -1.6 : -1.3)); }); this.patch.forEach((q) => (q.visible = id !== 4));
  }
}
class Theatre {
  root = new THREE.Group(); private rail: THREE.Group;
  constructor() {
    const R = grp(this.root, STAGE), m = mt(), B = new Bat(), T = TOY;
    // broad flat folds of coral cloth, square violet swags, a big square moon of light
    for (let i = -5; i <= 5; i++) blk(B, i * 0.5 - 0.25, i * 0.5 + 0.25, 0, 3.9, -1.7, -1.5 + (i % 2 ? 0 : 0.07), i % 2 ? ["#c83450", "#ec5a5a"] : ["#f46a50", "#ffa07a"], 0.02, m); for (let i = -2; i <= 2; i++) blk(B, i * 0.74 - 0.36, i * 0.74 + 0.36, 2.0, 2.52, -1.3, -1.16, i % 2 ? VIO : ["#5e34b8", "#a880f4"], 0.04, m); blk(B, -2.6, 2.6, 1.93, 2.03, -1.3, -1.12, GOLDL, 0.012, m); blk(B, -2.6, 2.6, 2.46, 3.9, -1.3, -1.1, VIO, 0.02, m);
    for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) blk(B, sd * (1.18 + i * 0.3) - 0.15, sd * (1.18 + i * 0.3) + 0.15, 0, 2.1, -1.2 + 0.1 * i, -1.06 + 0.1 * i, VIO, 0.02, m);
    // the boards of the stage: broad violet and rose planks
    for (let i = 0; i < 6; i++) blk(B, -2.6, 2.6, -0.1, 0, -1.5 + i * 0.48, -1.03 + i * 0.48, i % 2 ? ["#7a46c0", "#9a68dc"] : ["#8e58d0", "#b084ec"], 0.006, m);
    // the brain's box
    blk(B, -1.0, -0.2, 0, 0.3, 0.28, 0.72, ["#e8a02a", "#ffd860"], 0.015, m); done(B, R);
    { const F0 = new Bat(), a = T.x - T.w, b = T.x + T.w; plate(F0, a - 0.1, b + 0.1, T.y0 - 0.1, T.y1 + 0.1, T.z - 0.05, T.z + 0.05, [[a, b, T.y0, T.y1]], GOLD, m, 0.02); plate(F0, a - 0.035, b + 0.035, T.y0 - 0.035, T.y1 + 0.035, T.z + 0.03, T.z + 0.075, [[a, b, T.y0, T.y1]], GOLDL, m, 0.015); done(F0, R, true, true); const Q = new Bat(); blk(Q, a - 0.16, b + 0.16, 0, T.y0 - 0.1, T.z - 0.1, T.z + 0.12, ["#4a2598", "#7a4cd0"], 0.015, m); done(Q, R); }
    const q = lightQuad(R, patchTex(), "#ffd0a0"); q.scale.set(2.6, 2.4, 1); q.position.set(0.2, 1.1, -1.41); (q.material as THREE.MeshBasicMaterial).opacity = 0.3; this.rail = rail(this.root, 3);
  }
  update(f: number) { const id = shotAt(f).id, a = scrAt(id, f, 0.5, 0.742, -1.9); this.rail.position.set(...a.p); this.rail.scale.setScalar(a.k); this.rail.rotation.y = a.yaw; }
}
export class Sets {
  root = new THREE.Group(); private on = { hall: new Hall(), stage: new Theatre() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root); void lit; }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
