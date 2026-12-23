// OWNER: lead (sets). THE TINY DINER IN HIS HEAD (story DIN): coral + teal walls that curve like the inside of a head, a checkered floor, booths, a neon SANDWICH sign, square lamps (half of them go out when he is BORED),
// a little square stage with double doors: they fly open on "but", honey light + confetti, and a carpet to his table. Messy heaps of square plates grow while he is bored.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { cleanMat } from "./sets_ground";
import { ramp, mixH } from "./sets_sakit";
import { rbox, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { DIN, DTABLE, DOOR, hash2, doorsAt, lampsAt, cycSin } from "./story";
import { Glows, Pool } from "./lightfx_kit";
import { table, clothTex, Plates } from "./sets_terrace";
const LAMPS: [number, number, number][] = [[-1.45, 2.5, -1.5], [1.5, 2.5, -1.5], [-0.55, 2.72, -2.6], [2.2, 2.62, -2.9], [-2.1, 2.62, -3.1]];
/** square plates heaped crookedly: n thick plates, the lowest at (x, y, z) */
const heap = (b: Bat, x: number, y: number, z: number, n: number, sd: number, s = 1) => { const L = cleanMat(); for (let i = 0; i < n; i++) { const M = TRS(x + 0.07 * s * (hash2(i, sd) - 0.5) + 0.03 * Math.sin(i * 0.9 + sd), y + i * 0.062 * s, z + 0.05 * (hash2(i, sd + 1) - 0.5), 0.6 * (hash2(i, sd + 2) - 0.5), 0.03 * (hash2(i, sd + 3) - 0.5), 0.07 * (hash2(i, sd + 4) - 0.5), s), c = ["#5a94f0", "#ff8a78", "#3cc4b8", "#ffc93c"][(i + sd) % 4]; b.rbox(L, 0.36, 0.03, 0.28, 0.012, MM(M, TRS(0, 0.015, 0)), mixH(c, "#ffffff", 0.35), 2); b.rbox(L, 0.42, 0.034, 0.34, 0.015, MM(M, TRS(0, 0.044, 0)), "#ffffff", 3); b.rbox(L, 0.428, 0.012, 0.348, 0.005, MM(M, TRS(0, 0.046, 0)), c, 2); } };
export class Diner {
  root = new THREE.Group(); private pl: Plates; private hot = new THREE.Group(); private mess = new THREE.Group(); private dl = new THREE.Group(); private dr = new THREE.Group(); private lm: THREE.MeshBasicMaterial[]; private g: Glows; private pool: Pool[]; private beyond = new THREE.MeshBasicMaterial({ color: "#ffd98a", fog: false }); private neon: THREE.MeshBasicMaterial; private dg: Glows;
  constructor() {
    this.root.position.set(...DIN); const b = new Bat(), n = new Bat(), L = cleanMat(), Z = DOOR.z, X = DOOR.x, S = DOOR.stage;
    // floor: cream + coral squares
    for (let i = 0; i < 18; i++) for (let j = 0; j < 14; j++) b.box(L, -5.4 + i * 0.6, -0.06, Z - 0.2 + j * 0.6, -5.4 + i * 0.6 + 0.594, 0, Z - 0.2 + j * 0.6 + 0.594, (i + j) % 2 ? "#fff0d8" : "#ff7f6e");
    // walls: a teal foot, a cream rail, coral above; the corners are round
    const wall = (W: number, M: THREE.Matrix4) => { b.add(ramp(new THREE.PlaneGeometry(W, 4.6, 1, 8), MM(M, TRS(0, 2.3, 0)), "#ff7f86", "#ffc4a2", 0.8), L); b.box(L, -W / 2, 0, 0, W / 2, 0.98, 0.05, "#2aa8a8", M); b.box(L, -W / 2, 0.98, 0, W / 2, 1.06, 0.08, "#fff0d8", M); for (let i = 0; i < W / 0.3; i++) b.rbox(L, 0.24, 0.72, 0.05, 0.02, MM(M, TRS(-W / 2 + 0.15 + i * 0.3, 0.52, 0.045)), i % 2 ? "#4cd0c8" : "#34bcb8"); };
    const DW = DOOR.w / 2 + 0.1; { const wl = X - DW + 3.1, wr = 3.1 - X - DW; wall(wl, TRS(-3.1 + wl / 2, 0, Z)); wall(wr, TRS(3.1 - wr / 2, 0, Z)); b.box(L, X - DW, S + DOOR.h + 0.06, Z - 0.02, X + DW, 4.6, Z, "#ffb090"); } wall(5, TRS(-3.7, 0, Z + 3.1, Math.PI / 2)); wall(5, TRS(3.7, 0, Z + 3.1, -Math.PI / 2)); wall(0.9, TRS(-3.42, 0, Z + 0.3, Math.PI / 4)); wall(0.9, TRS(3.42, 0, Z + 0.3, -Math.PI / 4)); b.box(L, -5, 3.9, Z - 0.5, 5, 4.0, 4, "#c8486c"); b.box(L, -3.5, 3.3, Z, 3.5, 3.42, Z + 0.09, "#fff0d8");
    // framed square pictures of sandwiches
    for (const [x, y, k] of [[-1.55, 2.35, 0], [-2.55, 2.5, 1], [2.45, 2.4, 2]] as number[][]) { b.rbox(L, 0.86, 0.72, 0.06, 0.03, TRS(x, y, Z + 0.05, 0, 0, 0.02 * (k - 1)), "#fff0d8"); b.box(L, x - 0.35, y - 0.28, Z + 0.07, x + 0.35, y + 0.28, Z + 0.09, ["#ffd04a", "#7fd8d0", "#b89af0"][k]); [["#f3bb68", -0.13, 0.09], ["#6cc644", -0.05, 0.04], ["#ffc72e", 0.0, 0.04], ["#f3bb68", 0.09, 0.12]].forEach(([c, q, h]) => b.rbox(L, 0.42, h as number, 0.03, 0.012, TRS(x, y + (q as number), Z + 0.1), c as string)); }
    // BOOTHS left + right: quilted red benches, square tables
    for (const s of [-1, 1]) { b.rbox(L, 1.5, 1.05, 0.26, 0.1, TRS(s * 2.55, 0.82, Z + 0.62), "#e8404e", 4); b.rbox(L, 1.5, 0.3, 0.6, 0.1, TRS(s * 2.55, 0.42, Z + 0.95), "#ff6a62", 4); for (let i = 0; i < 4; i++) b.box(L, s * 2.55 - 0.62 + i * 0.36, 0.52, Z + 0.745, s * 2.55 - 0.6 + i * 0.36, 1.25, Z + 0.765, "#b82a48"); b.rbox(L, 1.4, 0.08, 0.9, 0.03, TRS(s * 2.6, 0.72, Z + 1.85), "#fff0d8"); b.box(L, s * 2.6 - 0.5, 0, Z + 1.6, s * 2.6 + 0.5, 0.68, Z + 2.1, "#1c98a0"); }
    // THE STAGE, its steps + the carpet
    b.rbox(L, 2.5, S, 1.3, 0.04, TRS(X, S / 2, Z + 0.65), "#9a6ae0"); b.box(L, X - 1.25, S - 0.05, DOOR.front + 0.0, X + 1.25, S - 0.01, DOOR.front + 0.02, "#ffd04a"); b.box(L, X - 0.42, S, Z - 0.3, X + 0.42, S + 0.014, DOOR.front + 0.02, "#e8324a"); b.box(L, X - 0.42, 0, DOOR.front, X + 0.42, 0.016, 0.2, "#e8324a"); for (const s of [-1, 1]) { b.box(L, X + s * 0.4 - 0.025, S, Z - 0.3, X + s * 0.4 + 0.025, S + 0.018, DOOR.front + 0.02, "#ffd04a"); b.box(L, X + s * 0.4 - 0.025, 0, DOOR.front, X + s * 0.4 + 0.025, 0.02, 0.2, "#ffd04a"); } b.box(L, X - 0.42, 0, DOOR.front - 0.005, X + 0.42, S, DOOR.front + 0.03, "#c82440");
    // THE DOOR FRAME: thick, yellow, with square bulbs
    for (const s of [-1, 1]) b.rbox(L, 0.2, DOOR.h + 0.2, 0.2, 0.04, TRS(X + s * (DOOR.w / 2 + 0.08), S + DOOR.h / 2, Z + 0.05), "#ffc02e"); b.rbox(L, DOOR.w + 0.5, 0.26, 0.24, 0.05, TRS(X, S + DOOR.h + 0.12, Z + 0.06), "#ffc02e");
    const leaf = (g: THREE.Group, s: number) => { const q = new Bat(), w = DOOR.w / 2; q.rbox(L, w - 0.01, DOOR.h, 0.08, 0.02, TRS(-s * w / 2, DOOR.h / 2, 0), "#18a0a8", 3); for (const y of [0.55, 1.5]) q.rbox(L, w * 0.66, 0.72, 0.1, 0.03, TRS(-s * w / 2, y, 0), "#fff0d8"); q.rbox(L, 0.09, 0.26, 0.14, 0.02, TRS(-s * (w - 0.11), 1.02, 0.02), "#ffd04a"); q.build(g, true); g.position.set(X + s * w, S, Z + 0.02); this.root.add(g); }; leaf(this.dl, -1); leaf(this.dr, 1);
    // what lies beyond: honey light, soft clouds
    n.box(this.beyond, X - 1.4, S, Z - 1.6, X + 1.4, S + 3, Z - 1.58); b.box(L, X - DW, S - 0.02, Z - 1.6, X + DW, S, Z, "#ffd9a0");
    // THE NEON SIGN over the door: a sandwich, drawn once
    const sg = canvasTex("saNeon", 512, 256, (g) => { g.lineCap = "round"; g.lineJoin = "round"; const R = (x: number, y: number, w: number, h: number, c: string) => { for (const [lw, a] of [[22, 0.25], [10, 1]]) { g.globalAlpha = a; g.lineWidth = lw; g.strokeStyle = c; g.beginPath(); g.roundRect(x, y, w, h, 14); g.stroke(); } g.globalAlpha = 1; }; R(110, 38, 292, 62, "#ffd873"); R(92, 116, 328, 18, "#8dff9a"); R(100, 152, 312, 18, "#ff8a7a"); R(110, 188, 292, 36, "#ffd873"); }); this.neon = new THREE.MeshBasicMaterial({ map: sg, transparent: true, depthWrite: false, fog: false }); const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), this.neon); nm.position.set(X, S + DOOR.h + 0.6, Z + 0.12); nm.layers.set(NOINK); nm.renderOrder = 3; this.root.add(nm); b.rbox(L, 1.24, 0.62, 0.05, 0.05, TRS(X, S + DOOR.h + 0.6, Z + 0.05), "#4a1f5a");
    // THE LAMPS
    this.lm = LAMPS.map(() => new THREE.MeshBasicMaterial({ color: "#ffe09a", fog: false })); LAMPS.forEach(([x, y, z], i) => { b.box(L, x - 0.012, y + 0.12, z - 0.012, x + 0.012, 4, z + 0.012, "#5a2a5a"); b.add(ramp(rbox(0.66, 0.2, 0.66, 0.05), TRS(x, y + 0.08, z), "#1fa7a0", "#56d0c4"), L); n.box(this.lm[i], x - 0.25, y - 0.07, z - 0.25, x + 0.25, y - 0.02, z + 0.25); });
    b.build(this.root, true); n.build(this.root, false, NOINK); table(this.root, DTABLE, clothTex("D", "#8a2a5c", "#d8608c", "#b84878"), ["#ffe6c4", "#fff4dc"], "#ffd04a", 2);
    this.g = new Glows(this.root, LAMPS.map(([x, y, z]) => ({ p: new THREE.Vector3(DIN[0] + x, y - 0.1, z), s: 2.2, bias: 0.2 })), 0.4, true); this.pool = LAMPS.map(() => new Pool(this.root)); this.dg = new Glows(this.root, [{ p: new THREE.Vector3(DIN[0] + X, S + 1.1, Z - 0.6), s: 5.2 }, { p: new THREE.Vector3(DIN[0] + X, S + 0.7, Z + 0.6), s: 3.4 }], 0.4, true); this.pool.push(new Pool(this.root));
    // THE PLATES he has emptied already: heaps behind him + at the edges of the table (from 552 on)
    { const q = new Bat(); heap(q, -1.0, 0, -0.95, 16, 1, 1.5); heap(q, -1.75, 0, -1.4, 14, 2, 1.7); heap(q, 1.02, 0, -1.05, 13, 3, 1.5); heap(q, 1.8, 0, -1.5, 15, 4, 1.7); heap(q, -0.5, 0, -1.9, 11, 5, 1.7); heap(q, 0.6, 0, -2.0, 9, 6, 1.7); q.build(this.mess, true, NOINK); const h = new Bat(); heap(h, -0.6, DTABLE.top, 0.52, 5, 7, 0.95); h.build(this.hot, true, NOINK); this.root.add(this.mess, this.hot); }
    this.pl = new Plates(this.root, 2, DIN, "#27b0a4");
  }
  update(id: number, f: number) {
    this.pl.update(id, f); this.mess.visible = id === 7 && f < 608; this.hot.visible = id === 7 && f < 608; const o = doorsAt(f), l = lampsAt(id, f), C = new THREE.Color("#ffc070"), c0 = new THREE.Color("#5a4a78"), c1 = new THREE.Color("#ffe09a"); this.dl.rotation.y = -1.75 * o; this.dr.rotation.y = 1.75 * o;
    LAMPS.forEach(([x, , z], i) => { const k = i % 2 ? Math.min(1, l) : Math.max(0, (l - 0.38) / 0.62), q = Math.max(0, Math.min(1, k)); this.lm[i].color.copy(c0).lerp(c1, q).multiplyScalar(0.9 + 0.5 * q); this.g.col(i, C, 0.42 * q); this.pool[i].set(new THREE.Vector3(x, 0.02, z), 1.3, 1.1, C, 0.22 * q); });
    this.g.commit(true); this.neon.opacity = (0.35 + 0.65 * Math.min(1, l)) * (1 - 0.12 * Math.max(0, cycSin(f, 2))); this.beyond.color.set("#ffd98a").multiplyScalar(1.25); const w = Math.max(0, Math.min(1, o)); this.dg.col(0, new THREE.Color("#ffd28a"), 0.85 * w); this.dg.col(1, new THREE.Color("#ffb45a"), 0.22 * w); this.dg.commit(w > 0.01); this.pool[LAMPS.length].set(new THREE.Vector3(DOOR.x, 0.03, -1.9), 1.7, 2.2, C, 0.5 * w);
  }
}
