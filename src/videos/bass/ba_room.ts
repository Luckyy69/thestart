// OWNER: lead (sets). THE CONTROL ROOM in his head: tidy walls of square panels, the sign BALANCE, one big square platform that floats on blue water like a spirit level. The bass wave rolls in and tips it. No anatomy.
import * as THREE from "three";
import { Bat } from "./ba_bat";
import { cleanMat } from "./ba_mat";
import { NOINK } from "../bridge/ink";
import { blk } from "./ba_blk";
import { canvasTex, rbox } from "./ba_pkit";
import { wordTex } from "./ba_lagoon";
import { ramp } from "./ba_skit";
import { TRS } from "./ba_bat";
import { camB, fromNdc, ASPECT } from "./ba_cam";
import { SHOTS, ROOM, rollAt, rollK, beatOf, hash2, pulse, BEAT, smooth } from "./story";
export const PLAT = { w: 1.62, d: 1.0, h: 0.5 };
export class Room {
  root = new THREE.Group(); private plat: THREE.Group; private bub: THREE.Mesh; private sea: THREE.Mesh; private lamps: { m: THREE.MeshBasicMaterial; c: THREE.Color; h: number }[] = []; private sign: THREE.MeshBasicMaterial; private board = new THREE.Group();
  constructor() {
    const C = cleanMat(), R = this.root, B = new Bat(), Z = -2.7; R.position.set(...ROOM);
    // the wall: big calm squares; two tidy shelves of square lamps at the sides
    B.box(C, -6, -3, Z - 0.4, 6, 6, Z - 0.1, "#c86a7a"); for (let i = -3; i <= 3; i++) for (let j = -2; j < 4; j++) { const w = 1.24; blk(B, i * w - w / 2 + 0.03, i * w + w / 2 - 0.03, 0.2 + j * w + 0.03, 0.2 + (j + 1) * w - 0.03, Z - 0.3, Z, [["#ff9a7a", "#ffb88a"], ["#ffa880", "#ffc494"]][(i + j + 8) % 2] as [string, string], 0.05, C); }
    for (const s of [-1, 1]) { blk(B, s > 0 ? 2.5 : -4.2, s > 0 ? 4.2 : -2.5, -3, 6, Z, 1.6, ["#a83a78", "#e86a8a"], 0.06, C); }
    const sb = new Bat(); blk(sb, -1.3, 1.3, -0.33, 0.33, -0.12, 0.12, ["#e8901a", "#ffd23a"], 0.06, C); sb.build(this.board, true); R.add(this.board);
    for (const s of [-1, 1]) { blk(B, s * 1.62 - 0.36, s * 1.62 + 0.36, 0.86, 1.58, Z, Z + 0.3, ["#3a2aa8", "#5a48e0"], 0.05, C); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const m = new THREE.MeshBasicMaterial({ fog: false }), o = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), m); o.position.set(s * 1.62 + (i - 0.5) * 0.31, 1.065 + j * 0.31, Z + 0.305); o.layers.set(NOINK); R.add(o); this.lamps.push({ m, c: new THREE.Color(["#ffd23a", "#2ad8d0", "#ff5a8a", "#7ad84a"][(i + j * 2 + (s > 0 ? 1 : 0)) % 4]), h: hash2(i + s, j) }); } }
    B.build(R, true); this.sign = new THREE.MeshBasicMaterial({ fog: false, map: wordTex("baBalance", 1536, 336, "BALANCE", "#2a2590", "#ffffff", "#5af0ff", 0.86, 0.6) }); const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.42, 0.53), this.sign); sg.position.set(0, 0, 0.125); sg.layers.set(NOINK); this.board.add(sg);
    // the platform: a thick square slab, a spirit level set into its front
    const g = new THREE.Group(), b = new Bat(), w = PLAT.w / 2, d = PLAT.d / 2; blk(b, -w, w, -PLAT.h, -0.05, -d, d, ["#5a2ab0", "#8a58e8"], 0.06, C); blk(b, -w - 0.03, w + 0.03, -0.08, 0, -d - 0.03, d + 0.03, ["#ffd48a", "#ffe8b8"], 0.03, C); blk(b, -0.66, 0.66, -0.44, -0.26, d - 0.03, d + 0.03, ["#ffc83a", "#ffe07a"], 0.03, C); b.build(g, true);
    const lv = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.12), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("baLevel", 1200, 120, (q) => { const l = q.createLinearGradient(0, 0, 0, 120); l.addColorStop(0, "#b8ff8a"); l.addColorStop(1, "#4ac84a"); q.fillStyle = l; q.fillRect(0, 0, 1200, 120); q.fillStyle = "#1f7a3a"; q.fillRect(486, 0, 14, 120); q.fillRect(700, 0, 14, 120); }) })); lv.position.set(0, -0.35, d + 0.034); lv.layers.set(NOINK); g.add(lv); this.bub = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.09), new THREE.MeshBasicMaterial({ fog: false, color: "#f4ffe4" })); this.bub.position.set(0, -0.35, d + 0.037); this.bub.layers.set(NOINK); g.add(this.bub); R.add(g); this.plat = g;
    // the water it floats on
    const s = new THREE.PlaneGeometry(9, 6, 90, 30); s.rotateX(-Math.PI / 2); this.sea = new THREE.Mesh(s, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); s.setAttribute("color", new THREE.BufferAttribute(new Float32Array(s.getAttribute("position").count * 3), 3)); this.sea.frustumCulled = false; R.add(this.sea); void rbox; void ramp; void TRS;
  }
  update(id: number, f: number) {
    // the sign hangs where this picture sees it whole: under the watermark, over his hair
    const cb = camB(id, SHOTS[id - 1].b - 1), D = cb.C[2] + 2.4, q = fromNdc(cb, 0, 1 - 2 * 0.182, D), hw = D * cb.th * ASPECT; this.board.position.set(0, q[1], -2.4); this.board.scale.setScalar((0.78 * hw) / 1.3);
    const r = rollAt(f), k = rollK(f), b = beatOf(f), p = pulse(f); this.plat.rotation.z = r; this.bub.position.x = Math.max(-0.5, Math.min(0.5, 2.2 * r)); this.sign.color.setScalar(0.92 + 0.2 * k * p);
    const g = this.sea.geometry, P = g.getAttribute("position") as THREE.BufferAttribute, C = g.getAttribute("color") as THREE.BufferAttribute, A = new THREE.Color("#1a5ae8"), Z = new THREE.Color("#5af0ff"), c = new THREE.Color(), e = smooth((f - BEAT.bassWave + 6) / 10); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), u = 0.5 + 0.5 * Math.cos(Math.PI * b - x * 1.5 - 0.35 * z), h = Math.pow(u, 1.6); P.setY(i, -0.6 + 0.3 * k * (h - 0.5) * (1 - 0.75 * smooth((z - 0.2) / 0.5)) - 0.25 * smooth((z - 0.3) / 0.6)); c.copy(A).lerp(Z, (0.12 + 0.88 * h) * (0.25 + 0.75 * e)); C.setXYZ(i, c.r, c.g, c.b); } P.needsUpdate = C.needsUpdate = true;
    for (const l of this.lamps) l.m.color.copy(l.c).multiplyScalar(0.62 + 0.4 * (l.h > 0.5 ? p : 1 - p));
  }
}
