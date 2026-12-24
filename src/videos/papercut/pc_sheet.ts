// OWNER: lead (sets). THE SHEET OF PAPER: one piece with a folded corner, five pale lines, no face at all. Its angle along the height is a function theta(v) (rad): it can lean, bend, flutter and fold up limply.
import * as THREE from "three";
import { sheetMat } from "./pc_mat";
import { NOINK } from "../bridge/ink";
import { canvasTex } from "./pc_pkit";
/** (w : h : corner as in story SHEET) */
export const sheetTex = () => canvasTex("pcSheet", 512, 716, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 716); g.fillStyle = "#a8d4f4"; for (let i = 0; i < 5; i++) g.fillRect(66, 236 + i * 88, 380, 14); g.fillStyle = "#58a8e0"; g.beginPath(); g.moveTo(371, -6); g.lineTo(371, 141); g.lineTo(518, 141); g.closePath(); g.fill(); g.strokeStyle = "#160c28"; g.lineJoin = "round"; g.lineWidth = 11; g.beginPath(); g.moveTo(371, -10); g.lineTo(371, 141); g.lineTo(522, 141); g.stroke(); g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(371, 0); g.lineTo(512, 141); g.lineTo(512, 716); g.lineTo(0, 716); g.closePath(); g.stroke(); }, false);   // (its ink edge is part of the paper: one unbroken line at every size)
const NX = 6, NY = 18;
export class SheetGeo {
  geo = new THREE.BufferGeometry(); private vs: number[] = [];
  constructor(public w: number, public h: number, public c: number) {
    const vs = this.vs, uv: number[] = [], ix: number[] = [], P = new Float32Array((NX + 1) * (NY + 1) * 3); for (let j = 0; j <= NY; j++) vs.push(j <= NY - 3 ? ((h - c) * j) / (NY - 3) : h - c + (c * (j - NY + 3)) / 3);
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) uv.push((i / NX) * (1 - Math.max(0, vs[j] - h + c) / w), vs[j] / h);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, d = a + NX + 1, e = d + 1; ix.push(a, b, e, a, e, d); }
    this.geo.setAttribute("position", new THREE.BufferAttribute(P, 3)); this.geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); this.geo.setIndex(ix); this.pose(() => 0);
  }
  /** theta(v), v = 0 (foot) .. 1 (top): the angle from upright, + = over towards - z; down = the sheet hangs from its origin (v = 0 at the top) instead of standing on it */
  pose(theta: (v: number) => number, down = false) {
    const p = this.geo.getAttribute("position") as THREE.BufferAttribute, { w, h, c, vs } = this, sg = down ? -1 : 1; let y = 0, z = 0, a0 = 0;
    for (let j = 0; j <= NY; j++) { const a = theta(vs[j] / h); if (j) { const dv = vs[j] - vs[j - 1], m = (a + a0) / 2; y += Math.cos(m) * dv; z -= Math.sin(m) * dv; } a0 = a; const wr = w / 2 - Math.max(0, vs[j] - (h - c)); for (let i = 0; i <= NX; i++) p.setXYZ(j * (NX + 1) + i, -w / 2 + ((wr + w / 2) * i) / NX, sg * y, z); }
    p.needsUpdate = true; this.geo.computeVertexNormals(); { const n = this.geo.getAttribute("normal"); for (let i = 0; i < n.count; i++) { const y = n.getY(i) * 0.12, z = n.getZ(i), l = Math.hypot(n.getX(i), y, z) || 1; n.setXYZ(i, n.getX(i) / l, y / l, z / l); } n.needsUpdate = true; }   // (its light does not flip when it only leans)
    this.geo.computeBoundingSphere();
  }
}
/** one sheet in the world */
export class Sheet3 {
  g = new THREE.Group(); s: SheetGeo; m: THREE.Mesh;
  constructor(parent: THREE.Object3D, w: number, h: number, c: number) { this.s = new SheetGeo(w, h, c); this.m = new THREE.Mesh(this.s.geo, sheetMat(sheetTex())); this.m.castShadow = true; this.m.receiveShadow = false; this.m.frustumCulled = false; this.m.layers.set(NOINK); this.g.add(this.m); parent.add(this.g); }
}
