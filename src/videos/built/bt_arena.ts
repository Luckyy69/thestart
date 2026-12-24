// OWNER: lead (sets). THE WORLD CHAIR CHAMPIONSHIP: a gigantic sunny stone amphitheatre. The stage wall in front of BEAN (the calm strip under the words), the wide stone stage with the chair, three golden thrones as big as houses, five curved terraces with ten rows of
// blocky spectators, broad square banners, the rivals' box and the judge's box with THE SCORE BOARD. The low sun drops under the rim: long shadows. No poles, no round columns.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Bat, TRS } from "./bt_bat";
import { landMat, cleanMat, blockMat } from "./bt_mat";
import { ramp, CloudCards } from "./bt_skit";
import { rbox } from "./bt_pkit";
import { Glows } from "./bt_glow";
import { NOINK } from "../bridge/ink";
import { Chair, Leaf } from "./bt_chair";
import { Board } from "./bt_board";
import { RAIL, STAGE, JUDGE, RIVAL, BOXW, BEAN_P, BEAT, Box, SHOTS, hash2, scoreAt, sunAt, smooth, cycSin, FPS } from "./story";
const D = Math.PI / 180, ARC = { x: 0.6, z: 0 };
const arcBox = (r0: number, r1: number, y0: number, y1: number, a0: number, a1: number, n = 40) => { const g = new THREE.BoxGeometry(1, 1, 1, n, 1, 1), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const a = (a0 + (a1 - a0) * (p.getX(i) + 0.5)) * D, r = p.getZ(i) > 0 ? r0 : r1, y = p.getY(i) > 0 ? y1 : y0; p.setXYZ(i, ARC.x + Math.sin(a) * r, y, ARC.z - Math.cos(a) * r); } g.computeVertexNormals(); return g; };
const onArc = (a: number, r: number, y: number) => TRS(ARC.x + Math.sin(a * D) * r, y, ARC.z - Math.cos(a * D) * r, -a * D);
const TIERS = [0, 1, 2, 3].map((i) => ({ r: 10 + 1.25 * i, y: 2.0 + 0.78 * i })), RIM_Y = 5.45;
type Seat = { a: number; r: number; y: number; c: number; h: number };
export class Arena {
  root = new THREE.Group(); private chair: Chair; private leaf: Leaf; private board: Board; private judge = new THREE.Group(); private rival = new THREE.Group(); private seats: Seat[] = []; private bod: THREE.InstancedMesh; private hd: THREE.InstancedMesh; private ey: THREE.InstancedMesh; private hr: THREE.InstancedMesh; private clouds: CloudCards; private gold: CloudCards; private sun: Glows; private disc = new THREE.Mesh(new THREE.CircleGeometry(12, 48), new THREE.MeshBasicMaterial({ color: "#ffd24a", fog: false })); private ghost = new THREE.Group();
  constructor() {
    const R = this.root, L = landMat(), G = cleanMat(), b = new Bat();
    // ---- THE STAGE WALL (raspberry, one gold line): the strip under the words
    b.box(L, -6, -0.6, RAIL.z0 + 0.02, 7, RAIL.top - 0.1, RAIL.z1 - 0.05, "#a81a4c"); b.rbox(G, 13, 0.11, RAIL.z1 - RAIL.z0, 0.03, TRS(0.5, RAIL.top - 0.055, (RAIL.z0 + RAIL.z1) / 2), "#d83a62", 3); b.rbox(G, 13, 0.055, 0.05, 0.02, TRS(0.5, RAIL.top - 0.15, RAIL.z1 - 0.02), "#ffc23a", 3); b.add(ramp(rbox(13, 0.66, 0.05, 0.01, 1), TRS(0.5, RAIL.top - 0.53, RAIL.z1 - 0.04), "#a01a50", "#c82a5a"), L);
    for (let i = -5; i < 8; i++) { const x = i * 0.86 + 0.3; b.rbox(G, 0.56, 0.3, 0.05, 0.03, TRS(x, 0.46, RAIL.z1), i % 2 ? "#ffc23a" : "#ff8a4a", 3); b.rbox(G, 0.44, 0.19, 0.05, 0.02, TRS(x, 0.46, RAIL.z1 + 0.015), i % 2 ? "#e8573a" : "#8e1a52", 3); }
    // ---- THE STAGE: broad flat slabs in two quiet tones
    const st = STAGE.top; b.box(L, -7, -0.1, -7.6, 8, st - 0.12, STAGE.z0 - 0.04, "#d8784e"); b.box(G, -7, st - 0.12, STAGE.z0 - 7.4, 8, st, STAGE.z0, "#ffe6c0");   // (one broad pale slab: the long shadows are the pattern)
    b.rbox(G, 15, 0.13, 0.07, 0.02, TRS(0.5, st - 0.055, STAGE.z0 + 0.01), "#fff0cc", 3);
    // ---- the floor of the arena
    b.box(L, -12, -0.2, -11, 13, 0.0, 6, "#f0a468");
    // ---- THE THRONES of the rivals
    const throne = (x: number, v: string, v2: string, gem: string, s: number, z: number) => {
      const M = (dx: number, y: number, dz: number, rz = 0) => TRS(x + dx * s, st + y * s, z + dz * s, 0, 0, rz), g0 = "#c8741a", g1 = "#ffd04a", gb = (w: number, h: number, d: number, dx: number, y: number, dz: number, r = 0.05) => b.add(ramp(rbox(w * s, h * s, d * s, r, 3), M(dx, y, dz), g0, g1, 0.8), G);
      gb(2.5, 0.34, 2.0, 0, 0.17, 0.1); gb(2.24, 0.3, 1.8, 0, 0.49, 0.1); gb(1.9, 0.75, 1.5, 0, 1.0, 0.05); b.rbox(G, 1.5 * s, 0.3 * s, 1.42 * s, 0.1, M(0, 1.5, 0.12), v, 4); b.rbox(G, 1.2 * s, 0.5 * s, 0.05, 0.03, M(0, 1.0, 0.81), v, 3);
      for (const q of [-1, 1]) { gb(0.36, 1.35, 1.6, q * 0.98, 1.3, 0.08, 0.06); b.rbox(G, 0.42 * s, 0.16 * s, 1.7 * s, 0.05, M(q * 0.98, 2.03, 0.08), "#ffe07a", 3); b.rbox(G, 0.22 * s, 0.7 * s, 0.05, 0.03, M(q * 0.98, 1.35, 0.89), v2, 3); }
      gb(2.3, 4.3, 0.42, 0, 3.3, -0.7, 0.08); b.rbox(G, 1.72 * s, 3.3 * s, 0.08, 0.05, M(0, 3.35, -0.47), v2, 3); b.rbox(G, 1.56 * s, 3.14 * s, 0.1, 0.06, M(0, 3.35, -0.45), v, 4); b.rbox(G, 0.9 * s, 0.9 * s, 0.05, 0.05, M(0, 2.9, -0.4, Math.PI / 4), v2, 4); b.rbox(G, 0.62 * s, 0.62 * s, 0.05, 0.05, M(0, 2.9, -0.385, Math.PI / 4), v, 4);
      for (const [dx, w, h] of [[-0.85, 0.5, 0.42], [0, 0.7, 0.72], [0.85, 0.5, 0.42]]) gb(w, h, 0.5, dx, 5.42 + h / 2, -0.7, 0.05); b.rbox(G, 0.36 * s, 0.36 * s, 0.12, 0.04, M(0, 5.78, -0.42, Math.PI / 4), gem, 3); for (const q of [-1, 1]) for (const y of [1.9, 3.3, 4.7]) b.rbox(G, 0.18 * s, 0.18 * s, 0.08, 0.03, M(q * 1.0, y, -0.46, Math.PI / 4), gem, 3);
    };
    throne(1.02, "#3440c8", "#1e2486", "#ff4f6a", 0.98, -5.0); throne(-1.98, "#d02244", "#8a0f3a", "#35e0d8", 1.06, -5.3); throne(4.0, "#8a30c8", "#50148a", "#ffe04a", 1.02, -5.3);
    b.build(R, true); const t = new Bat();   // ---- THE TERRACES: big calm bands (they cast no shadow: the low sun reaches the stage)
    t.add(arcBox(9.6, 10, 0, 1.55, -120, 120, 60), L, undefined, "#f0906a"); t.add(arcBox(9.5, 10.1, 1.55, 1.75, -120, 120, 60), G, undefined, "#fff0cc");
    const FR = ["#ffdca6", "#ffcb92", "#ffba82", "#ffaa78", "#f89a78"]; TIERS.forEach((T, i) => { t.add(arcBox(T.r - 0.3, T.r, T.y - 0.75, T.y - 0.02, -120, 120, 60), L, undefined, FR[i]); t.add(arcBox(T.r - 0.36, T.r + 0.04, T.y - 0.05, T.y + 0.06, -120, 120, 60), G, undefined, "#fff2d2"); t.add(arcBox(T.r, T.r + 1.3, T.y - 0.6, T.y - 0.42, -120, 120, 60), L, undefined, "#c8685a"); });
    t.add(arcBox(15.05, 15.65, 3.4, RIM_Y, -120, 120, 60), L, undefined, "#ffcf9a"); t.add(arcBox(14.85, 15.85, RIM_Y, RIM_Y + 0.28, -120, 120, 60), G, undefined, "#fff2d2"); for (let i = -9; i <= 9; i++) { const a = i * 12.5 + 0.35, m = onArc(a, 15.45, RIM_Y + 0.8); t.rbox(L, 1.5, 1.1, 0.7, 0.06, m, i % 2 ? "#ffd8a8" : "#ffc896", 3); }
    for (let i = -6; i <= 6; i++) { const a = i * 17 + 7, c = ["#12b4c4", "#e8305a", "#7a3ce0"][(i + 9) % 3], m = onArc(a, 9.42, 2.0); t.rbox(G, 1.15, 1.35, 0.05, 0.02, m.clone(), c, 2); t.rbox(G, 0.5, 0.5, 0.05, 0.03, m.clone().multiply(TRS(0, 0.05, 0.04, 0, 0, Math.PI / 4)), "#ffd23c", 3); t.rbox(G, 1.25, 0.12, 0.09, 0.03, m.clone().multiply(TRS(0, 0.7, 0.02)), "#fff0c8", 3); }
    t.build(R, false);
    // ---- TEN THOUSAND SPECTATORS (soft blocks in broad fields of one colour each)
    TIERS.forEach((T, i) => { const n = Math.floor((210 * D * (T.r + 0.6)) / 0.62); for (let q = 0; q < n; q++) { const a = -105 + ((q + 0.5) * 210) / n, fld = Math.floor((a + 200 + i * 9) / 26); this.seats.push({ a, r: T.r + 0.45, y: T.y - 0.2, c: fld, h: hash2(q + i * 40, 3) }); } });
    const im = (g: THREE.BufferGeometry) => { const m = new THREE.InstancedMesh(g, blockMat(), this.seats.length); m.frustumCulled = false; m.layers.set(NOINK); m.castShadow = false; m.receiveShadow = true; R.add(m); return m; }; this.bod = im(rbox(0.46, 0.5, 0.3, 0.09, 2)); this.hd = im(rbox(0.33, 0.33, 0.3, 0.11, 3)); const e2 = [-0.07, 0.07].map((x) => new THREE.BoxGeometry(0.045, 0.075, 0.02).translate(x, 0.0, 0.155)); this.ey = im(mergeGeometries(e2)!); this.hr = im(rbox(0.36, 0.13, 0.33, 0.05, 2).translate(0, 0.13, -0.01));
    const FC = ["#ff6a6a", "#2fb4d0", "#ffc23a", "#9a6af0", "#4cc47a", "#ff8f4a", "#f05a9a"], SK = ["#ffd6b4", "#c98a60", "#f0b88e", "#8c5838", "#ffe0c8"], c = new THREE.Color(); this.seats.forEach((s, i) => { c.set(FC[(s.c * 3 + 70) % 7]).multiplyScalar(0.9 + 0.2 * s.h); this.bod.setColorAt(i, c); c.set(SK[Math.floor(s.h * 5)]); this.hd.setColorAt(i, c); this.ey.setColorAt(i, c.set("#2a1a30")); this.hr.setColorAt(i, c.set(["#4a2a24", "#8a4a28", "#2c2440", "#d89a3a", "#6a3a5c", "#e8e0f0"][Math.floor(hash2(i, 9) * 6)])); });
    // ---- THE TWO BOXES
    const box = (B: Box, grp: THREE.Group, w: number, c0: string, c1: string, c2: string, row2: boolean) => {
      const q = new Bat(), T = BOXW.top; q.box(L, -w, -0.3, -0.5, w, T - 0.1, BOXW.z, c1); q.rbox(G, 2 * w + 0.16, 0.12, 0.42, 0.03, TRS(0, T - 0.06, BOXW.z - 0.12), "#fff0cc", 3); q.rbox(G, 2 * w - 0.3, 0.52, 0.05, 0.03, TRS(0, T - 0.46, BOXW.z + 0.01), c0, 3); for (let i = -2; i <= 2; i++) q.rbox(G, 0.27, 0.27, 0.05, 0.03, TRS((i * (2 * w - 0.8)) / 5, T - 0.46, BOXW.z + 0.035, 0, 0, Math.PI / 4), c2, 3);
      if (row2) { q.box(L, -w, 0, -1.0, w, T + BOXW.row2 - 0.1, -0.44, c1); q.rbox(G, 2 * w + 0.1, 0.1, 0.3, 0.03, TRS(0, T + BOXW.row2 - 0.05, -0.5), "#ffe0a8", 3); }
      q.build(grp, true); grp.position.set(...B.o); grp.rotation.y = B.a * D; R.add(grp);
    };
    box(RIVAL, this.rival, 1.5, "#8a30c8", "#5a2aa8", "#ffc83a", false); box(JUDGE, this.judge, 2.1, "#1a9cb0", "#17708e", "#ffc83a", false);
    const k = new Bat(); k.rbox(G, 1.5, 0.2, 0.62, 0.04, TRS(0, BOXW.top + 0.02, BOXW.z - 0.18), "#ffc83a", 4); k.rbox(G, 1.34, 0.12, 0.05, 0.02, TRS(0, BOXW.top + 0.0, BOXW.z + 0.14), "#e8573a", 3); k.rbox(G, 1.75, 2.1, 0.12, 0.05, TRS(0, BOXW.top + 1.0, -0.62), "#17607e", 4); k.build(this.judge, true); this.board = new Board(this.judge, { w: 1.44, h: 0.86, rim: "#ffc23a", rim2: "#e8305a", bg: "#1d1a44", fg: "#ffe14a", ink: "#0c0a24" }); this.board.g.position.set(0, BOXW.top + 1.78, -0.42);
    // ---- the chair, the leaf, BEAN's own shadow
    this.chair = new Chair(R); this.leaf = new Leaf(R);
    const gm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); for (const [w, h, y] of [[0.52, 0.66, 0.95], [0.5, 0.46, 1.48], [0.6, 0.16, 1.75]]) { const m = new THREE.Mesh(rbox(w, h, 0.3, 0.12, 3), gm); m.position.set(0, y, 0); m.castShadow = true; m.layers.set(NOINK); m.frustumCulled = false; this.ghost.add(m); } this.ghost.position.set(...BEAN_P); R.add(this.ghost);
    // ---- the skies
    const A: [number, number, number][] = [[-52, 15, 34], [-34, 21, 30], [-17, 15, 22], [-6, 24, 24], [12, 17, 24], [24, 25, 28], [40, 16, 32], [58, 20, 34], [80, 16, 36], [-78, 17, 36]]; this.clouds = new CloudCards(R, "btDay", A, 430, 0, "#ffffff", "#f0faff", "#b8e4ff", "#86bdf4", 1); this.gold = new CloudCards(R, "btLow", A, 420, 0, "#fff0b0", "#ffb070", "#e8708a", "#8a58b0", 1);
    this.sun = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }, { p: new THREE.Vector3(), s: 1 }], 0.3, true); this.disc.layers.set(NOINK); this.disc.frustumCulled = false; R.add(this.disc);
  }
  update(id: number, f: number) {
    const s = sunAt(f), pl = SHOTS[id - 1]; this.chair.update(f); this.leaf.update(f); this.board.set(scoreAt(f)); this.ghost.visible = ![3, 4, 19].includes(id); void pl;
    const W = new THREE.Color("#ffffff"), T = f / FPS; this.clouds.update(T * 2, W, 1 - smooth(s * 1.4)); this.gold.update(T * 2, W, smooth(s * 1.4 - 0.4));
    const y = 152 - 90 * s, on = s > 0.01 ? 1 : 0; this.sun.pos(0, new THREE.Vector3(-16.5, y, -300), 120); this.disc.position.set(-16.5, y, -298); this.disc.visible = on > 0; this.sun.pos(1, new THREE.Vector3(-16.5, y, -299), 27); this.sun.col(0, new THREE.Color("#ff9a3a"), 0.5 * Math.min(1, s * 3) * on); this.sun.col(1, new THREE.Color("#fff0b0"), 0.5 * Math.min(1, s * 4) * on); this.sun.commit(on > 0);
    // the crowd: a slow happy sway; it jumps when the chair stands, it ducks at TERRIBLE, it dances at the end
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), joy = id === 1 ? 0.6 : id === 2 ? 0.15 : id >= 18 && id <= 21 ? 0.8 : id === 24 ? 0.6 : id === 22 ? (f < BEAT.leafLand ? 0.4 : f < BEAT.proud ? 0 : 1) : 0.3;
    this.seats.forEach((k, i) => { const w = joy * 0.1 * Math.max(0, cycSin(f, 1, k.h * 0.5 + k.a * 0.012)), a = k.a * D, r = k.r, x = ARC.x + Math.sin(a) * r, z = ARC.z - Math.cos(a) * r; q.setFromEuler(e.set(0, -a, 0.05 * cycSin(f, 0.5, k.h))); this.bod.setMatrixAt(i, M.compose(v.set(x, k.y + 0.25 + w, z), q, one)); this.hd.setMatrixAt(i, M.compose(v.set(x, k.y + 0.64 + w * 1.15, z), q, one)); this.ey.setMatrixAt(i, M); this.hr.setMatrixAt(i, M); }); this.ey.instanceMatrix.needsUpdate = this.hr.instanceMatrix.needsUpdate = true; this.bod.instanceMatrix.needsUpdate = this.hd.instanceMatrix.needsUpdate = true;
  }
}
