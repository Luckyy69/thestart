// OWNER: lead (sets). BEHIND HIS EYES: a deep emerald hall with two huge square windows (his eyes: outside stands the plane in the morning), a long low stage with a red carpet, a row of broad square golden horns, a few broad squares of paper.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat, glowMat } from "./ck_mat";
import { canvasTex, rbox } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ck_glow";
import { LookDef } from "./ck_looks";
import { Parcels } from "./ck_parcel";
import { HALL, STG, parcelsAt, hornAt, confAt } from "./story";
/** a short broad square horn: a square funnel that opens towards us */
const funnel = (a: number, b: number, d: number) => { const g = new THREE.CylinderGeometry(a * Math.SQRT1_2, b * Math.SQRT1_2, d, 4, 1, true); g.rotateY(Math.PI / 4); g.rotateX(Math.PI / 2); return g.toNonIndexed(); };
export class Hall {
  root = new THREE.Group(); private par: Parcels; private horns: THREE.Group[] = []; private conf: THREE.Mesh[] = []; private gl: Glows;
  constructor() {
    const R = this.root, C = cleanMat(), Z = -2.0; R.position.set(...HALL);
    // the wall with the two windows left open
    { const b = new Bat(), c: [string, string] = ["#0a6a58", "#149a7a"], xs = [-6, -1.68, -0.32, 0.32, 1.68, 6], y0 = 1.84, y1 = 3.2; blk(b, -6, 6, -0.2, y0, Z - 0.3, Z, ["#0a5a50", "#0f7a64"], 0.004, C, 1); blk(b, -6, 6, y1, 7, Z - 0.3, Z, ["#149a7a", "#1fb48a"], 0.004, C, 1); blk(b, xs[0], xs[1], y0, y1, Z - 0.3, Z, ["#0f7a64", "#149a7a"], 0.004, C, 1); blk(b, xs[2], xs[3], y0, y1, Z - 0.3, Z, ["#0f7a64", "#149a7a"], 0.004, C, 1); blk(b, xs[4], xs[5], y0, y1, Z - 0.3, Z, ["#0f7a64", "#149a7a"], 0.004, C, 1); void c; b.build(R);
      const q = new Bat(); for (const s of [-1, 1]) { const x = s; blk(q, x - 0.8, x + 0.8, y0 - 0.12, y0 + 0.02, Z - 0.1, Z + 0.09, ["#e89a1e", "#ffc83a"], 0.03, C, 4); blk(q, x - 0.8, x + 0.8, y1 - 0.02, y1 + 0.12, Z - 0.1, Z + 0.09, ["#ffb82e", "#ffdc6a"], 0.03, C, 4); for (const e of [-1, 1]) blk(q, x + e * 0.74 - 0.06, x + e * 0.74 + 0.06, y0, y1, Z - 0.1, Z + 0.085, ["#e89a1e", "#ffd24a"], 0.03, C, 4); } outline(q.build(R, true), 0.004); }
    // outside: what his eyes see
    { const m = canvasTex("ckEyeView", 1024, 512, (g) => { const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, "#ffb0a0"); l.addColorStop(1, "#ffe6a0"); g.fillStyle = l; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#fff4d8"; g.beginPath(); g.roundRect(-60, 210, 1160, 400, 90); g.fill(); g.fillStyle = "#12b4c0"; g.fillRect(-60, 390, 1160, 200); g.fillStyle = "#ff8a3a"; g.fillRect(-60, 372, 1160, 26); }); const o = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: m, fog: false })); o.position.set(0, 2.55, Z - 1.1); o.layers.set(NOINK); R.add(o); }
    // the stage: long, low, broad; the red carpet with a golden edge
    { const b = new Bat(), z = STG.z; blk(b, -4, 4, -0.2, STG.y - 0.03, -0.75, z, ["#0f8a78", "#22c0a0"], 0.05, C, 4); blk(b, -4, 4, STG.y - 0.05, STG.y - 0.002, -0.5, z + 0.03, ["#c01238", "#e8284e"], 0.02, C, 4); blk(b, -4, 4, STG.y - 0.14, STG.y - 0.05, z - 0.02, z + 0.035, ["#e89a1e", "#ffc83a"], 0.02, C, 4); for (let i = -4; i <= 4; i++) blk(b, i * 0.92 - 0.38, i * 0.92 + 0.38, -0.02, STG.y - 0.24, z - 0.05, z + 0.03, ["#13a08a", "#36d6b2"], 0.05, C, 4); blk(b, -6, 6, -0.4, -0.2, -2, 5, "#0a4a48", 0.01, C, 1); outline(b.build(R, true), 0.004); }
    // the horns: broad square golden funnels on one low beam
    { const b = new Bat(); blk(b, -1.12, 1.12, 1.3, 1.42, -1.62, -1.44, ["#c8163e", "#e8304e"], 0.03, C, 4); outline(b.build(R, true), 0.004); for (let i = 0; i < 4; i++) { const g = new THREE.Group(), q = new Bat(), D = 0.3; q.add(rbox(0.24, 0.24, 0.16, 0.05, 4), glowMat(0.12), TRS(0, 0, -0.12), "#e8961a"); q.add(funnel(0.42, 0.18, D), glowMat(0.12), TRS(0, 0, 0.08), "#ffc22e"); const w = 0.4; for (const s of [-1, 1]) { q.add(rbox(w + 0.06, 0.06, 0.07, 0.024, 4), glowMat(0.12), TRS(0, (s * w) / 2, 0.08 + D / 2), "#ffe070"); q.add(rbox(0.06, w + 0.06, 0.07, 0.024, 4), glowMat(0.12), TRS((s * w) / 2, 0, 0.08 + D / 2), "#ffe070"); } outline(q.build(g, true), 0.004); const inn = new Bat(); { const c = funnel(0.385, 0.13, D), p = c.getAttribute("position") as THREE.BufferAttribute, n = c.getAttribute("normal") as THREE.BufferAttribute; for (let v = 0; v < p.count; v += 3) { const x = p.getX(v), y = p.getY(v), z = p.getZ(v); p.setXYZ(v, p.getX(v + 1), p.getY(v + 1), p.getZ(v + 1)); p.setXYZ(v + 1, x, y, z); } for (let v = 0; v < n.count; v++) n.setXYZ(v, -n.getX(v), -n.getY(v), -n.getZ(v)); inn.add(c, glowMat(0.12), TRS(0, 0, 0.09), "#e08a14"); inn.add(new THREE.PlaneGeometry(0.14, 0.14), glowMat(0.12), TRS(0, 0, -0.05), "#7a2a1a"); } inn.build(g).forEach((m) => m.layers.set(NOINK)); g.rotation.y = (i - 1.5) * 0.2; g.position.set((i - 1.5) * 0.58, 1.62, -1.35); R.add(g); this.horns.push(g); } }
    { const col = ["#ffd23a", "#ff5a7a", "#ffffff", "#5ad8ff"]; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.11), new THREE.MeshBasicMaterial({ color: col[i % 4], side: THREE.DoubleSide, fog: false })); m.frustumCulled = false; R.add(m); this.conf.push(m); } }
    this.par = new Parcels(R, R); this.gl = new Glows(R, [{ p: new THREE.Vector3(HALL[0] - 1, 2.5, -1.9), s: 3 }, { p: new THREE.Vector3(HALL[0] + 1, 2.5, -1.9), s: 3 }], 0.2, true);
  }
  update(_id: number, f: number, L: LookDef) {
    this.par.update(parcelsAt(f), HALL, L.tint); this.horns.forEach((g, i) => { const k = hornAt(f, i); g.scale.set(1 + 0.14 * k, 1 + 0.14 * k, 1 + 0.35 * k); g.rotation.x = -0.12 - 0.08 * k; });
    this.conf.forEach((m, i) => { const c = confAt(f, i); m.visible = !!c; if (c) { m.position.set(c.p[0] - HALL[0], c.p[1], c.p[2]); m.rotation.set(...c.r); } }); for (const i of [0, 1]) this.gl.col(i, new THREE.Color("#ffd080"), 0.2); this.gl.commit(true);
  }
}
