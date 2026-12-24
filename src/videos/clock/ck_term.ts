// OWNER: lead (sets). THE TERMINAL at sunrise: a teal floor, enormous square windows with the low sun behind them, square lamps on the posts, PHONE's raspberry box, one giant wall board (8:43), a rose hall behind us with one long low bench and boxy suitcases that stand alone.
// The window wall throws its long shadows towards us (the roof throws none). Outside: a calm airfield in three colours and HIS PLANE (ck_plane.ts).
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat, texMat, tintMat } from "./ck_mat";
import { canvasTex, rbox } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { ramp } from "./ck_skit";
import { FONT } from "./ck_geo";
import { Glows } from "./ck_glow";
import { NOINK } from "../bridge/ink";
import { LookDef } from "./ck_looks";
import { Plane } from "./ck_plane";
import { Phone } from "./ck_phone";
import { WIN_Z, BOARD, STEP, boardAt, boardY, lampAt, shotAt, planeAt } from "./story";
const PX = (k: number) => -1.12 + 3 * k, POSTS = [-3, -2, -1, 0, 1], TOP = 3.62, SILL = 0.34;
export class Term {
  root = new THREE.Group(); private back = new THREE.Group(); private front = new THREE.Group(); private bd = new THREE.Group(); private board: THREE.MeshBasicMaterial; private lamp = tintMat(); private gl: Glows; private bg: Glows; private plane = new Plane(); private phone = new Phone();
  constructor() {
    const R = this.root, C = cleanMat(); R.add(this.back, this.front, this.plane.root, this.phone.root);
    // the floor: one calm teal field with very broad square slabs
    { const m = texMat(canvasTex("ckFloor", 512, 512, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#1fb3a8" : "#2bc0b4"; g.fillRect(i * 256, j * 256, 256, 256); } }, true)), g = new THREE.PlaneGeometry(15, 12.6 + 0.2), uv = g.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * 15) / 4.8 + 0.07, (uv.getY(i) * 12.8) / 4.8 + 0.2); const o = new THREE.Mesh(g, m); o.rotation.x = -Math.PI / 2; o.position.set(-2.9, 0, WIN_Z + 6.4); o.receiveShadow = true; o.frustumCulled = false; R.add(o); }
    // the window wall: sill, posts, beam (these throw the long shadows), the calm wall over it (throws none)
    { const b = new Bat(), z0 = WIN_Z - 0.16, z1 = WIN_Z + 0.16; blk(b, -10.4, 4.6, 0, SILL, z0, z1 + 0.06, ["#e8788a", "#ff9a94"], 0.05, C, 4); for (const k of POSTS) blk(b, PX(k) - 0.13, PX(k) + 0.13, SILL - 0.02, TOP, z0, z1, ["#f08a8c", "#ffb8a0"], 0.03, C, 3); blk(b, -10.4, 4.6, TOP, TOP + 0.34, z0, z1 + 0.04, ["#ffb096", "#ffc8a8"], 0.04, C, 3); outline(b.build(R, true), 0.004); const t = new Bat(); blk(t, -10.4, 4.6, TOP + 0.34, 8, z0, z1, ["#ffcaa8", "#ffe0bc"], 0.01, C, 1); t.build(R); }
    // the lamps: a flat square on every post
    { const b = new Bat(); for (const k of POSTS) b.add(rbox(0.36, 0.36, 0.1, 0.07, 5), this.lamp, TRS(PX(k), 2.42, WIN_Z + 0.2)); outline(b.build(this.front, false), 0.004); this.gl = new Glows(R, POSTS.map((k) => ({ p: new THREE.Vector3(PX(k), 2.42, WIN_Z + 0.34), s: 2.3 })), 0.3, true); }
    // the right wall with the giant board
    { const b = new Bat(); blk(b, 4.5, 4.9, 0, 8, WIN_Z - 0.2, 12, ["#f58a8a", "#ffc8a4"], 0.01, C, 1); blk(b, 4.42, 4.52, 0, 0.3, WIN_Z, 12, ["#c84a78", "#e0608a"], 0.03, C, 2); outline(b.build(R), 0.004); const q = new Bat(); R.add(this.bd); blk(q, 4.3, 4.5, BOARD[1] - 0.54, BOARD[1] + 0.54, BOARD[2] - 1.3, BOARD[2] + 1.3, ["#231a5a", "#3a2f86"], 0.09, C, 5); outline(q.build(this.bd, false), 0.004);
      const map = canvasTex("ckBoard", 1500, 620, (g) => { g.beginPath(); g.roundRect(34, 34, 1432, 552, 46); g.fillStyle = "#141040"; g.fill(); g.font = `900 470px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd23a"; g.fillText("8:43", 750, 334, 1300); }); this.board = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.075), this.board); m.rotation.y = -Math.PI / 2; m.position.set(4.29, BOARD[1], BOARD[2]); m.layers.set(NOINK); m.renderOrder = 2; this.bd.add(m); this.bg = new Glows(R, [{ p: new THREE.Vector3(4.1, BOARD[1], BOARD[2]), s: 4.6 }], 0.3, true); }
    // the left end, far away
    { const b = new Bat(); blk(b, -10.6, -10.2, 0, 8, WIN_Z - 0.2, 12, ["#e87a9a", "#ffbfa8"], 0.01, C, 1); b.build(R); }
    // outside: three calm fields
    { const b = new Bat(); b.add(ramp(new THREE.BoxGeometry(600, 0.2, 60), TRS(0, -0.5, -33.8), "#f0a07a", "#ffb48a"), C); b.build(R); const q = new Bat(); q.add(ramp(new THREE.BoxGeometry(900, 0.2, 260), TRS(0, -0.72, -190), "#e8889a", "#f59aa0"), C); q.add(ramp(rbox(300, 15, 20, 5, 4), TRS(-130, 1, -330), "#c86a9a", "#e88aa4"), C); q.add(ramp(rbox(260, 24, 20, 9, 4), TRS(170, 1, -340), "#b45a9c", "#d87aa2"), C); q.build(R).forEach((m) => m.layers.set(NOINK)); }
    // BEHIND US (only the reverse picture sees it): a rose wall, one broad apricot band, a long low bench, suitcases that stand alone, the step
    { const b = new Bat(), B = this.back; blk(b, -10.4, 4.6, 0, 8, 9, 9.4, ["#c85a90", "#f0909a"], 0.01, C, 1); blk(b, -10.4, 4.6, 0, 0.3, 8.94, 9.02, "#8a3478", 0.02, C, 2); outline(b.build(B), 0.004);
      const w = new Bat(); for (const x of [-3.4, 0.05, 3.5]) { blk(w, x - 1.25, x + 1.25, 1.5, 4.0, 8.86, 9.02, ["#ff9e86", "#ffd09a"], 0.1, C, 4); } outline(w.build(B), 0.004);
      const s = new Bat(); blk(s, -3.2, 3.2, 0, STEP[1], STEP[2] - 0.55, STEP[2] + 2.6, ["#6a3fc0", "#8a5ae0"], 0.05, C, 4); outline(s.build(B, true), 0.004); }
    { const b = new Bat(), F = this.front; const cas = (x: number, z: number, w: number, h: number, d: number, c: [string, string], q: string) => { blk(b, x - w / 2, x + w / 2, 0.03, h, z - d / 2, z + d / 2, c, 0.08, C, 5); blk(b, x - w / 2 - 0.006, x + w / 2 + 0.006, h * 0.3, h * 0.42, z - d / 2 - 0.006, z + d / 2 + 0.006, q, 0.02, C, 2); blk(b, x - w / 2 - 0.006, x + w / 2 + 0.006, h * 0.62, h * 0.74, z - d / 2 - 0.006, z + d / 2 + 0.006, q, 0.02, C, 2); };
      // the low bench under the far windows, two big cases beside it
      blk(b, -7.4, -4.9, 0.14, 0.44, -2.5, -1.8, ["#7a3fc8", "#a068f0"], 0.08, C, 5); blk(b, -7.1, -5.2, 0, 0.15, -2.35, -1.95, "#3a2478", 0.02, C, 2); cas(-4.0, -2.3, 0.95, 0.78, 0.5, ["#2f5cff", "#5a8aff"], "#ffd23a"); cas(3.55, -2.55, 0.9, 0.72, 0.55, ["#f04a6a", "#ff7a80"], "#ffe6b0"); outline(b.build(F, true), 0.004); }
  }
  update(id: number, f: number, L: LookDef, cam: THREE.Camera) {
    this.back.visible = id === 23; const k = lampAt(f), on = Math.min(1, k); this.lamp.color.set("#e88a86").lerp(new THREE.Color("#ffd27a"), on); this.lamp.emissive.set("#ffb84a").multiplyScalar(0.75 * k); POSTS.forEach((_, i) => this.gl.col(i, new THREE.Color("#ffa040"), 0.42 * k)); this.gl.commit(k > 0.01);
    this.bd.position.y = boardY(f); const b = shotAt(f).id === 3 ? boardAt(f) : 0.95; this.board.color.setRGB(b, b, b); this.bg.col(0, new THREE.Color("#ffb43a"), id === 3 ? 0.12 + 0.3 * (b - 1) : 0); this.bg.commit(id === 3);
    this.plane.update(id, f, planeAt(f), L); this.phone.update(id, f, L, cam);
  }
}
