// OWNER: lead (sets). INSIDE A LISTENER'S HEAD: a sleepy round-cornered theatre. Broad steps full of small square helpers leaning on each other; at the back the listener's own two eyes, two huge soft windows with heavy lids. THE UMM's glow comes in: they wake in ONE wave, jump up straight and look at us.
import * as THREE from "three";
import { Bat, TRS } from "./um_bat";
import { cleanMat, tintMat } from "./um_mat";
import { canvasTex, rbox } from "./um_pkit";
import { outline } from "./um_line";
import { blk } from "./um_blk";
import { pillow } from "./um_geo";
import { NOINK } from "../bridge/ink";
import { Glows } from "./um_glow";
import { LookDef } from "./um_looks";
import { BRAIN, HELP, helperAt, lidsAt, wakeF, hash2, smooth, BEAT } from "./story";
const COL = ["#ff6a5a", "#ffc23a", "#2fd0b0", "#5a8cff", "#ff74b4", "#a478ff"];
/** the faces: 0 fast asleep .. 4 huge */
const faceTex = (k: number) => canvasTex("umHelp" + k, 512, 320, (g) => { g.lineCap = "round"; g.strokeStyle = "#1c1433"; for (const s of [-1, 1]) { const x = 256 + s * 112, y = 130; if (k === 0) { g.lineWidth = 20; g.beginPath(); g.moveTo(x - 62, y + 8); g.quadraticCurveTo(x, y + 46, x + 62, y + 8); g.stroke(); continue; } const r = [0, 78, 84, 92, 102][k], open = [0, 0.36, 0.7, 1, 1][k]; g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = "#2a1a4a"; g.beginPath(); g.arc(x, y + 4, r * 0.52, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - r * 0.18, y - r * 0.18, r * 0.19, 0, 7); g.fill(); if (open < 1) { g.fillStyle = "rgba(40,20,90,0.85)"; g.fillRect(x - r - 5, y - r - 5, 2 * r + 10, 2 * r * (1 - open)); g.lineWidth = 18; g.beginPath(); g.moveTo(x - r, y - r - 5 + 2 * r * (1 - open)); g.lineTo(x + r, y - r - 5 + 2 * r * (1 - open)); g.stroke(); } g.restore(); g.lineWidth = 17; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } g.lineWidth = 17; g.beginPath(); if (k < 2) { g.moveTo(232, 262); g.lineTo(280, 262); } else { g.moveTo(218, 256); g.quadraticCurveTo(256, 290, 294, 256); } g.stroke(); });
type H = { g: THREE.Group; m: THREE.MeshLambertMaterial; f: THREE.MeshBasicMaterial; r: number; x: number; h: number; c: THREE.Color; p: [number, number, number]; w: number };
export class Brain {
  root = new THREE.Group(); private hs: H[] = []; private lids: THREE.Group[] = []; private win: THREE.MeshBasicMaterial; private gl: Glows; private wall = tintMat(); private T = [0, 1, 2, 3, 4].map(faceTex); private lidM = tintMat(); private beam: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...BRAIN); const zB = HELP.z(HELP.rows) - 0.5, b = new Bat(), S = HELP.s;
    // the steps: broad, plum, a soft bright edge
    for (let r = 0; r < HELP.rows; r++) { const z = HELP.z(r), y = HELP.y(r); blk(b, -5, 5, y - 1.2, y, z - 0.35, z + 0.28, r % 2 ? ["#5a2a9a", "#8a4ad0"] : ["#4a228a", "#7a3ec4"], 0.05, C, 4); } blk(b, -5, 5, -1.4, -0.3, 0.2, 6, ["#3a1a78", "#5a2aa0"], 0.05); outline(b.build(R, true), 0.004);
    const w = new Bat(); w.add(rbox(14, 12, 0.4, 0.1, 2), this.wall, TRS(0, 4, zB)); outline(w.build(R), 0.01);
    // the two great windows = the listener's own eyes from inside
    this.win = new THREE.MeshBasicMaterial({ map: canvasTex("umEyeWin", 512, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#fff6d0"); q.addColorStop(0.6, "#ffc46a"); q.addColorStop(1, "#ff8a6a"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); }), fog: false });
    for (const s of [-1, 1]) { const x = s * 1.02, y = 2.98, F = new Bat(); F.add(pillow(1.86, 1.5, 0.3, 4.4, 20), C, TRS(x, y - 0.75, zB + 0.36), "#ffb0c0"); outline(F.build(R), 0.01); const G = new THREE.Mesh(pillow(1.62, 1.26, 0.3, 4.4, 20), this.win); G.position.set(x, y - 0.63, zB + 0.43); G.layers.set(NOINK); R.add(G); const L = new THREE.Group(), q = new Bat(); q.add(pillow(1.7, 1.34, 0.3, 4.4, 20), this.lidM, TRS(0, -1.34, 0)); outline(q.build(L), 0.01); L.position.set(x, y + 0.67, zB + 0.49); R.add(L); this.lids.push(L); }
    // the helpers: every one a soft square of his own height, two flat feet
    for (let r = 0; r < HELP.rows; r++) { const n = HELP.n(r); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * HELP.gap, h = hash2(r * 7 + 3, i * 5 + 1), g = new THREE.Group(), m = tintMat(), q = new Bat(), hh = S * (0.92 + 0.3 * h), ww = S * (1.02 - 0.1 * h); q.add(pillow(ww, hh, S * 0.8, 4.6, 12), m, TRS(0, 0.03, 0)); for (const s of [-1, 1]) q.add(rbox(S * 0.36, 0.055, S * 0.4, 0.02, 2), m, TRS(s * S * 0.24, 0.0275, S * 0.24)); outline(q.build(g, true), 0.004); const f = new THREE.MeshBasicMaterial({ map: this.T[0], transparent: true, depthWrite: false, fog: false }), fp = new THREE.Mesh(new THREE.PlaneGeometry(S * 0.86, S * 0.86 * 0.625), f); fp.position.set(0, hh * 0.56, S * 0.4 + 0.012); fp.layers.set(NOINK); fp.renderOrder = 2; g.add(fp); g.position.set(x, HELP.y(r), HELP.z(r)); R.add(g); this.hs.push({ g, m, f, r, x, h, c: new THREE.Color(COL[(i * 2 + r * 3 + (h > 0.5 ? 1 : 0)) % COL.length]), p: [x, HELP.y(r), HELP.z(r)], w: ww }); } }
    this.gl = new Glows(R, [{ p: new THREE.Vector3(0, 3.2, zB + 0.8), s: 9 }, { p: new THREE.Vector3(0, 1.2, -1), s: 6 }], 0.2, true); this.beam = this.win;
  }
  update(f: number, L: LookDef) {
    const a = smooth((f - BEAT.wave + 3) / 16), op = lidsAt(f), n = new THREE.Color("#3a2a9a"), dk = new THREE.Color(); this.wall.color.set("#3a1a80").lerp(new THREE.Color("#ff8a7a"), a); this.lidM.color.set("#6a3ab8").lerp(new THREE.Color("#ff9ab4"), a); this.lids.forEach((l) => { l.scale.y = Math.max(0.06, 1 - 0.95 * op); }); this.beam.color.set("#ffffff").multiplyScalar(0.7 + 0.75 * a);
    for (const h of this.hs) { const s = helperAt(f, h.r, h.x, h.h), k = Math.min(1, s.k); dk.copy(h.c).lerp(n, 0.62); h.m.color.copy(dk).lerp(h.c, k); h.m.emissive.copy(h.c).multiplyScalar(0.12 * Math.max(0, s.k)); const i = s.o < 0.05 ? 0 : s.o < 0.35 ? 1 : s.o < 0.75 ? 2 : f - wakeF(h.r, h.x) < 7 ? 4 : 4; h.f.map = this.T[i]; const t = 0.55 + 0.45 * k; h.f.color.setRGB(L.tint[0] * t + 0.0, t * L.tint[1], Math.max(t, L.tint[2])); h.g.position.set(h.p[0], h.p[1] + s.hop + 0.012, h.p[2]); h.g.rotation.z = -s.lean; h.g.scale.set(1 - 0.6 * s.sq, 1 + s.sq, 1 - 0.6 * s.sq); }
    this.gl.col(0, new THREE.Color("#ffb060"), 0.12 + 0.5 * a); this.gl.col(1, new THREE.Color("#ff9a70"), 0.12 * a); this.gl.commit(true);
  }
}
