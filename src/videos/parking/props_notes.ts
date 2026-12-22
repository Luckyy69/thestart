// OWNER: agent b (props). THE MUSIC NOTES + the square confetti puffs = VISIBLE VOLUME (story NOTES / noteAt: every position comes from the table). Chunky, soft, round-cornered; the head is a broad oval with a
// SHORT wide flag block (never a ball on a thin stick); they never cross a face (story: they spray to both sides behind the heads).
import * as THREE from "three";
import { rbox, sph, T, merge, tint, pmat, mesh } from "./props_kit";
import { NOTES, noteAt, Note } from "./story";
const geo = (k: Note["kind"], c: string) => {
  const g = k === "sq" ? [rbox(1, 1, 0.42, 0.24)] : k === "note" ? [T(sph(0.34, 0, 0, 0, 1.18, 0.92, 0.6, 22), -0.16, -0.32, 0, 0, 0, 0.25), T(rbox(0.2, 0.86, 0.24, 0.09), 0.15, 0.08, 0), T(rbox(0.5, 0.3, 0.24, 0.12), 0.32, 0.4, 0, 0, 0, -0.3)] : [T(sph(0.27, 0, 0, 0, 1.18, 0.92, 0.65, 22), -0.42, -0.32, 0, 0, 0, 0.25), T(sph(0.27, 0, 0, 0, 1.18, 0.92, 0.65, 22), 0.3, -0.24, 0, 0, 0, 0.25), T(rbox(0.17, 0.74, 0.22, 0.08), -0.2, 0.02, 0), T(rbox(0.17, 0.74, 0.22, 0.08), 0.52, 0.1, 0), T(rbox(0.9, 0.28, 0.22, 0.1), 0.16, 0.42, 0, 0, 0, 0.11)];
  return merge(g.map((q) => { const u = q.index ? q : q; if (u.getAttribute("uv")) u.deleteAttribute("uv"); return tint(u, c); }), true);
};
const GC = new Map<string, THREE.BufferGeometry>();
export class Notes {
  private m: THREE.Mesh[];
  constructor(parent: THREE.Object3D) { this.m = NOTES.map((n) => { const k = n.kind + n.col; let g = GC.get(k); if (!g) { g = geo(n.kind, n.col); GC.set(k, g); } const o = mesh(g, pmat("gloss", 0.62), false); parent.add(o); return o; }); }
  update(f: number, cam: THREE.PerspectiveCamera) { NOTES.forEach((n, i) => { const s = noteAt(n, f), m = this.m[i]; m.visible = s.on; if (!s.on) return; m.position.set(...s.p); m.quaternion.copy(cam.quaternion); m.rotateZ(s.rz); m.rotateY(0.35 * Math.sin(f * 0.2 + n.i)); m.scale.setScalar(s.s); }); }
}
