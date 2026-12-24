// OWNER: lead (sets). THE RACE TRACK in his head: two broad flat lanes that run straight at the lens, calm steps of seats at both sides, a broad start block with three square lamps, a broad finish band. Reads story.ts.
import * as THREE from "three";
import { Bat } from "./yo_bat";
import { cleanMat } from "./yo_mat";
import { blk, Rmp } from "./yo_blk";
import { outline } from "./yo_line";
import { NOINK } from "../bridge/ink";
import { Glows } from "./yo_glow";
import { TRK, RACE, lampRace } from "./story";
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export class Track {
  root = new THREE.Group(); private lamp: THREE.MeshBasicMaterial[] = []; private g: Glows;
  constructor() {
    const R = grp(this.root, ...TRK), B = new Bat(), z0 = -13, z1 = 4, lane = (x0: number, x1: number, c: Rmp, d: Rmp) => { for (let i = 0; i < 9; i++) { const a = z0 + ((z1 - z0) * i) / 9; blk(B, x0, x1, -0.2, 0, a + 0.004, a + (z1 - z0) / 9 - 0.004, i % 2 ? c : d, 0.01); } };
    lane(-1.12, 0.07, ["#c8402c", "#ff8a4c"], ["#d04a30", "#ff9a58"]); lane(0.07, 1.26, ["#0e7a80", "#38c8b8"], ["#128a8c", "#4cd8c4"]);
    for (const x of [-1.24, 1.38]) blk(B, x - 0.1, x + 0.1, -0.2, 0.1, z0, z1, ["#d8a878", "#fff2d4"], 0.01);
    // the seats: broad calm steps
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const x = 0.07 + sd * (1.75 + i * 1.0); blk(B, x - 0.5, x + 0.5, -0.3, 0.42 + i * 0.62, z0, z1 - 0.6, i % 2 ? ["#4a2c9a", "#7a54d8"] : ["#40248c", "#6a48c8"], 0.03); }
    // the start block at the far end with its lamps; the wall
    for (let i = -3; i <= 3; i++) blk(B, i * 2.4 - 1.15, i * 2.4 + 1.25, -0.3, 7, z0 - 0.6, z0, i % 2 ? ["#4a3cb8", "#32249a"] : ["#5644c4", "#3c2ca8"], 0.03); blk(B, -8, 8, 3.3, 3.95, z0 - 0.02, z0 + 0.08, ["#0e7a80", "#38c8b8"], 0.03); blk(B, -1.6, 1.74, 0, 2.3, RACE.start - 2.5, RACE.start - 1.9, ["#2a1a6a", "#4a30a0"], 0.05); blk(B, -1.75, 1.89, 2.2, 2.4, RACE.start - 2.6, RACE.start - 1.8, ["#d88a1c", "#ffd45a"], 0.04); outline(B.build(R, true), 0.004);
    // start + finish: broad flat checks
    const C = new Bat(); for (const [z, n] of [[RACE.start + 0.62, 2], [RACE.finish, 2]] as [number, number][]) for (let j = 0; j < n; j++) for (let i = 0; i < 8; i++) { const x = -1.12 + i * 0.2975, w = 0.2975; blk(C, x, x + w, 0.0, 0.008, z + j * 0.26, z + (j + 1) * 0.26, (i + j) % 2 ? "#fff6e0" : "#2a1a5a", 0.002); } for (const [a, b] of [[RACE.start + 1.45, RACE.start + 2.5], [RACE.finish + 1.0, RACE.finish + 2.2]]) blk(C, -1.12, 1.26, 0, 0.02, a, b, "#4a2c9a", 0.002); // the line between the lanes: flat, in short pieces (a long edge-on side gives wrong depth)
    for (let i = 0; i < 17; i++) for (const [w, y, c] of [[0.082, 0.01, "#1a0a2e"], [0.06, 0.0125, "#fbe6bf"]] as [number, number, string][]) C.plane(cleanMat(), w, 1, new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(0.07, y, z0 + 0.5 + i), c);
    C.build(R, false, NOINK);
    const it: { p: THREE.Vector3; s: number; bias: number }[] = []; for (let i = 0; i < 3; i++) { const m = new THREE.MeshBasicMaterial({ color: "#5a4ab0" }), Q = new Bat(), x = 0.07 + (i - 1) * 0.8; this.lamp.push(m); blk(Q, x - 0.3, x + 0.3, 1.3, 1.9, RACE.start - 1.92, RACE.start - 1.84, "#ffffff", 0.05, m); outline(Q.build(R, false), 0.004); it.push({ p: new THREE.Vector3(TRK[0] + x, 1.58, RACE.start - 1.7), s: 1.9, bias: 0.1 }); } this.g = new Glows(this.root, it, 0.3, true); void cleanMat;
  }
  update(f: number) { this.lamp.forEach((m, i) => { const k = lampRace(f, i), c = ["#ff5a4a", "#ffc83c", "#4ae08a"][i]; m.color.set("#4a3a9a").lerp(new THREE.Color(c), Math.min(1, k)).multiplyScalar(1 + 0.25 * k); this.g.col(i, new THREE.Color(c), 0.22 * k); }); this.g.commit(true); }
}
