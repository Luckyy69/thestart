// OWNER: lead (sets). INSIDE THE HEAD: a sea of broad paper waves with square-cut flat tops (story waveY): they run wild, then wave after wave falls in step until all of them rise and sink as one. Each wave = one sheet of paper: its own ink line, one pale cut edge, one long gradient.
import * as THREE from "three";
import { Bat, TRS } from "./cd_bat";
import { cleanMat } from "./cd_mat";
import { canvasTex, rbox } from "./cd_pkit";
import { blk } from "./cd_blk";
import { NOINK } from "../bridge/ink";
import { SEA, WAVES, WZ, waveY, raftAt, RAFT_I, LOCK, lockK, seaTip } from "./story";
const N = 132, HW = 3.3;
/** the colours of the sheets, back .. front: wild (every sheet its own) / in step (one long ramp) */
const WILD = ["#ff7ab8", "#8a5af0", "#ffb03a", "#3ab4e8", "#f0588a", "#5ad0a0", "#7a68f4", "#ff9a5a", "#2a8ad8"], ONE = ["#c8a8ff", "#a898ff", "#8a90fc", "#6c90f8", "#4c94f0", "#34a0e8", "#22a8d8", "#1698c4", "#0f7fae"];
class Sheet {
  g = new THREE.BufferGeometry(); private P: Float32Array; private C: Float32Array; private a: THREE.Color; private b: THREE.Color;
  constructor(parent: THREE.Object3D, private i: number) {
    // rows: ink top, ink bottom = edge top, edge bottom = body top, body bottom (doubled for hard colour steps)
    const R = 6, I: number[] = []; this.P = new Float32Array((N + 1) * R * 3); this.C = new Float32Array((N + 1) * R * 3); for (let r = 0; r < R; r += 2) for (let k = 0; k < N; k++) { const A = r * (N + 1) + k, B = (r + 1) * (N + 1) + k; I.push(A, B, A + 1, A + 1, B, B + 1); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("color", new THREE.BufferAttribute(this.C, 3)); this.g.setIndex(I); const m = new THREE.Mesh(this.g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.layers.set(NOINK); m.position.z = WZ(i); parent.add(m); this.a = new THREE.Color(WILD[i]); this.b = new THREE.Color(ONE[i]);
  }
  update(f: number) {
    const k = Math.max(0, Math.min(1, lockK(f, this.i))), fl = f >= LOCK[this.i] ? Math.exp(-(f - LOCK[this.i]) / 5) : 0, c = this.a.clone().lerp(this.b, k).lerp(new THREE.Color("#ffffff"), 0.4 * fl), dk = c.clone().lerp(new THREE.Color("#2a1470"), 0.72), ed = c.clone().lerp(new THREE.Color("#ffffff"), 0.72), ink = new THREE.Color("#150c28"), t = 0.013 + 0.0006 * this.i, e = 0.05 + 0.003 * this.i;
    const H: number[] = []; for (let j = 0; j <= N; j++) H.push(waveY(f, this.i, -HW + (2 * HW * j) / N));
    for (let j = 0; j <= N; j++) { const x = -HW + (2 * HW * j) / N, dx = (2 * HW) / N, s = (H[Math.min(N, j + 1)] - H[Math.max(0, j - 1)]) / (2 * dx), n = Math.min(3.2, Math.hypot(1, s)), y = H[j], ys = [y + t * n, y, y, y - e * n, y - e * n, y - 1.7]; ys.forEach((v, r) => { const q = (r * (N + 1) + j) * 3; this.P[q] = x; this.P[q + 1] = v; this.P[q + 2] = 0; const o = r < 2 ? ink : r < 4 ? ed : r === 4 ? c : dk; this.C[q] = o.r; this.C[q + 1] = o.g; this.C[q + 2] = o.b; }); }
    this.g.attributes.position.needsUpdate = true; this.g.attributes.color.needsUpdate = true;
  }
}
export class SeaHead {
  root = new THREE.Group(); private sheets: Sheet[] = []; private raft = new THREE.Group(); private room = new THREE.Group();
  constructor() {
    const C = cleanMat(), b = new Bat(); this.root.position.set(...SEA); void seaTip;
    // the room: the inside of a head, its two broad square shutters are closed (he sleeps)
    const wt = canvasTex("cdHead", 512, 1024, (g) => { const q = g.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "#4a1f9c"); q.addColorStop(0.5, "#b040b0"); q.addColorStop(0.8, "#ff8a9a"); q.addColorStop(1, "#ffc08a"); g.fillStyle = q; g.fillRect(0, 0, 512, 1024); }), w = new THREE.Mesh(new THREE.PlaneGeometry(13, 8.4), new THREE.MeshBasicMaterial({ map: wt, fog: false })); w.position.set(0, 2.6, -5.4); w.layers.set(NOINK); this.room.add(w);
    for (const s of [-1, 1]) { const x = s * 1.22, y = 3.14; blk(b, x - 0.78, x + 0.78, y - 0.62, y + 0.62, -5.2, -4.9, ["#7a2a9c", "#a84ac0"], 0.16, C, 5); blk(b, x - 0.64, x + 0.64, y - 0.48, y + 0.48, -5.0, -4.82, ["#3a1a80", "#5a2ca0"], 0.12, C, 5); blk(b, x - 0.64, x + 0.64, y - 0.4, y + 0.48, -4.9, -4.76, ["#ffa890", "#ffd0b4"], 0.12, C, 5); blk(b, x - 0.67, x + 0.67, y - 0.47, y - 0.36, -4.9, -4.7, "#5a2c4a", 0.05, C, 4); }
    b.build(this.room, false); this.root.add(this.room); for (let i = 0; i < WAVES; i++) this.sheets.push(new Sheet(this.root, i));
    { const q = new Bat(); for (let i = 0; i < 3; i++) q.add(rbox(1.16, 0.13, 0.15, 0.03, 3), C, TRS(0, 0, -0.16 + 0.16 * i), i % 2 ? "#ffc65a" : "#ffb03a"); for (const s of [-1, 1]) q.add(rbox(0.15, 0.1, 0.5, 0.03, 3), C, TRS(s * 0.36, -0.03, 0), "#c8643a"); q.build(this.raft, true); this.root.add(this.raft); }
  }
  update(f: number) { for (const s of this.sheets) s.update(f); const r = raftAt(f); this.raft.position.set(0, r.y - 0.02, WZ(RAFT_I) - 0.24); this.raft.rotation.z = -r.a; }
}
