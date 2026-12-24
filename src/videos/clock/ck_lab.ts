// OWNER: lead (sets). THE STUDY: white, sky blue, lemon in large calm fields; one big flat screen with four square plates (three digits, one letter); a long broad counter in front. K comes out of the screen; four letters whirl over an empty face.
import * as THREE from "three";
import { Bat, TRS } from "./ck_bat";
import { cleanMat, tintMat } from "./ck_mat";
import { canvasTex, rbox } from "./ck_pkit";
import { outline } from "./ck_line";
import { blk } from "./ck_blk";
import { FONT } from "./ck_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ck_glow";
import { LookDef } from "./ck_looks";
import { BEAT, LAB, SCR, CHARS, KI, LETT, platesAt, kAt, whirlAt, numsAt } from "./story";
const INK = "#1c1433";
/** a flat square plate with one big character (720 px) */
export const plateTex = (s: string, bg: string, col: string) => canvasTex(`ckPl${s}${bg}`, 512, 512, (g) => { g.beginPath(); g.roundRect(14, 14, 484, 484, 92); g.fillStyle = bg; g.fill(); g.lineWidth = 24; g.strokeStyle = INK; g.stroke(); g.font = `900 370px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, 256, s === ":" ? 238 : 272); });
type Tile = { g: THREE.Group; m: THREE.MeshLambertMaterial; f: THREE.MeshBasicMaterial };
/** a pool of thick flat plates (size 1) */
export class Tiles {
  private it: Tile[] = [];
  constructor(private parent: THREE.Object3D) {}
  set(i: number, on: boolean, p: [number, number, number], s: number, r: number, ry: number, side: string, tex: THREE.Texture, k = 1) {
    while (this.it.length <= i) { const g = new THREE.Group(), m = tintMat(), b = new Bat(); b.add(rbox(1, 1, 0.18, 0.08, 5), m, TRS(0, 0, 0)); outline(b.build(g, true), 0.004); const f = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), f); q.position.z = 0.094; q.layers.set(NOINK); q.renderOrder = 2; g.add(q); this.parent.add(g); this.it.push({ g, m, f }); }
    const o = this.it[i]; o.g.visible = on && s > 0.02; if (!o.g.visible) return; o.g.position.set(...p); o.g.scale.setScalar(s); o.g.rotation.set(0, ry, r); o.m.color.set(side); o.f.map = tex; o.f.color.setRGB(k, k, k);
  }
}
export class Lab {
  root = new THREE.Group(); private t: Tiles; private gl: Glows; private w = new THREE.Vector3();
  constructor() {
    const R = this.root, C = cleanMat(), Z = SCR.z - 0.12; R.position.set(...LAB);
    { const b = new Bat(); blk(b, -7, 7, 0, 1.36, Z - 0.3, Z - 0.02, ["#5ab8f0", "#8ad4ff"], 0.004, C, 1); blk(b, -7, 7, 1.36, 8, Z - 0.3, Z - 0.05, ["#f4fbff", "#ffffff"], 0.004, C, 1); blk(b, -7, 7, 1.3, 1.42, Z - 0.05, Z + 0.05, ["#ffcf2e", "#ffe25a"], 0.02, C, 3); blk(b, -7, 7, -0.2, 0, Z, 6, ["#ffe88a", "#fff0a8"], 0.004, C, 1); outline(b.build(R), 0.004); }
    { const b = new Bat(), w = 2.06; blk(b, -w / 2, w / 2, SCR.y - 0.33, SCR.y + 0.33, Z - 0.05, SCR.z - 0.04, ["#ffffff", "#ffffff"], 0.09, C, 5); outline(b.build(R, true), 0.004); const q = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.12, 0.54), new THREE.MeshBasicMaterial({ transparent: true, fog: false, map: canvasTex("ckScr", 1940, 540, (g) => { g.beginPath(); g.roundRect(10, 10, 1920, 520, 70); g.fillStyle = "#16326e"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); }) })); q.position.set(0, SCR.y, SCR.z - 0.036); q.layers.set(NOINK); q.renderOrder = 1; R.add(q); }
    // the counter: one clean broad front
    { const b = new Bat(); blk(b, -5, 5, 0, 0.69, 0.34, 0.8, ["#2f86d8", "#4aa8f0"], 0.02, C, 3); blk(b, -5, 5, 0.69, 0.735, 0.31, 0.83, ["#ffcf2e", "#ffe66a"], 0.03, C, 4); outline(b.build(R, true), 0.004); }
    this.t = new Tiles(R); this.gl = new Glows(R, [{ p: this.w, s: 1.2 }, { p: this.w, s: 1.4 }], 0.2, true);
  }
  update(id: number, f: number, _L: LookDef) {
    for (let i = 0; i < 4; i++) { const q = platesAt(f, i), K = i === KI; this.t.set(i, q.on > 0.02, [(i - 1.5) * SCR.gap, SCR.y, SCR.z], SCR.s * Math.max(0.02, q.s), 0, 0, K && (id > 15 || f >= BEAT.found) ? "#ff8a1e" : "#8ab4e8", plateTex(CHARS[i], K && (id > 15 || f >= BEAT.found) ? "#ffd23a" : "#ffffff", K && (id > 15 || f >= BEAT.found) ? "#a8143e" : "#24408a"), 1); }
    const k = kAt(f); this.t.set(4, k.on, [k.p[0] - LAB[0], k.p[1], k.p[2]], k.s, k.r, 0, "#ff8a1e", plateTex("K", "#ffd23a", "#a8143e"), 1); const lit = platesAt(f, KI).lit; this.gl.pos(0, new THREE.Vector3(LAB[0] + (KI - 1.5) * SCR.gap, SCR.y, SCR.z + 0.1)); this.gl.col(0, new THREE.Color("#ffb020"), 0.6 * lit); this.gl.pos(1, new THREE.Vector3(k.p[0], k.p[1], k.p[2] - 0.2)); this.gl.col(1, new THREE.Color("#ffc040"), k.on ? 0.24 : 0); this.gl.commit(true);
    const col = [["#ff6a7a", "#c82e4e"], ["#ffd23a", "#e08a1e"], ["#5ad0b0", "#1e9a80"], ["#a88aff", "#6a48d8"]]; for (let i = 0; i < 4; i++) { const w = whirlAt(f, i); this.t.set(5 + i, w.on, [w.p[0] - LAB[0], w.p[1], w.p[2]], w.s, w.r, 0, col[i][1], plateTex(LETT[i], col[i][0], i === 1 ? "#3a1440" : "#ffffff")); }
  }
}
/** the time over his head in the terminal: 8 : 4 3 as plates that let go */
export class Nums { root = new THREE.Group(); private t = new Tiles(this.root); private ch = ["8", ":", "4", "3"]; update(f: number, cam: THREE.Camera) { const L = numsAt(f); this.root.visible = L.length > 0; for (let i = 0; i < 4; i++) { const n = L.find((q) => q.ch === i); this.t.set(i, !!n, n ? n.p : [0, 0, 0], 0.25 * (n?.s ?? 1), n?.r ?? 0, n ? Math.atan2(cam.position.x - n.p[0], cam.position.z - n.p[2]) : 0, "#1a34b8", plateTex(this.ch[i], "#3f6cff", "#ffffff")); } } }
