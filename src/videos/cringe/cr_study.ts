// OWNER: lead (sets). THE LECTURE ROOM (STUDY): a wide amphitheatre: three broad steps with long flat desks, behind every head its own SQUARE LIGHT (story litAt), tall square windows, a big square board, THE NUMBER 1/2 -> 1/4 on a hanging square tile,
// the lectern (one clean front) and PAL's folding screen. In his imagination (362 - 429) the same room lies in a soft plum dream.
import * as THREE from "three";
import { Bat, TRS } from "./cr_bat";
import { cleanMat } from "./cr_mat";
import { ramp } from "./cr_skit";
import { rbox, canvasTex } from "./cr_pkit";
import { wuv, woodMat, squaresMat, card, sign } from "./cr_geo";
import { NOINK } from "../bridge/ink";
import { STUDY, SEATS, ROWS, ROW_H, LECT, TILE, litAt, paraAt, tileAt, hash2, clamp01 } from "./story";
import { Glows } from "./cr_glow";
const TS = 0.86;
export class Study {
  root = new THREE.Group(); private lamps: { m: THREE.MeshBasicMaterial; g: THREE.Mesh }[] = []; private gl: Glows; private tile = new THREE.Group(); private face: THREE.Mesh[] = []; private para = new THREE.Group(); private tg: Glows;
  constructor() {
    const R = this.root, L = cleanMat(), b = new Bat(), t = new Bat(), n = new Bat(), wood = woodMat("#d98a4a", "#a85a34", "#f7ba74"), wood2 = woodMat("#c0703e", "#8e4630", "#e09a5c"); R.position.set(...STUDY); const ZB = -3.9;
    // the room: turquoise walls with a square pattern, a wooden base, warm windows
    const wall = new THREE.PlaneGeometry(9, 6.4); { const uv = wall.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9 / 1.3, uv.getY(i) * 6.4 / 1.3); } t.add(wall, squaresMat("#1f9fae", "#3cc0c4", "#ffd06a"), TRS(0, 3.2, ZB)); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(6, 7, 1, 6), TRS(s * 2.9, 3.2, -1.0, -s * Math.PI / 2), "#147c90", "#34b8c0"), L); b.box(L, -5, -0.1, -4, 5, 0, 2, "#c87a4a");
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const x = s * (1.75 + 0.95 * i), y = 4.0; b.rbox(L, 0.8, 1.5, 0.08, 0.03, TRS(x, y, ZB + 0.05), "#fff0d0", 3); n.add(new THREE.PlaneGeometry(0.66, 1.36), new THREE.MeshBasicMaterial({ color: i ? "#fff0b0" : "#ffe48c", fog: false }), TRS(x, y, ZB + 0.1)); b.rbox(L, 0.05, 1.36, 0.03, 0.01, TRS(x, y, ZB + 0.115), "#fff0d0", 2); b.rbox(L, 0.66, 0.05, 0.03, 0.01, TRS(x, y, ZB + 0.115), "#fff0d0", 2); }
    // THE STEPS + the long desks (every row a different strong colour)
    const C = [["#e8446a", "#ff7a90"], ["#7a4ad8", "#a27cf4"], ["#2a6ae0", "#5a98ff"]]; ROWS.forEach((r) => { const y = 0.16 + ROW_H * r, z = -1.75 - 0.6 * r, w = 3.4 + 0.4 * r; t.add(wuv(rbox(w + 1.4, y + 0.02, 0.8, 0.03, 2), 0.8), wood2, TRS(0, y / 2, z - 0.1)); b.add(ramp(rbox(w, 0.78, 0.1, 0.03, 3), TRS(0, y + 0.33, z + 0.3), C[r][0], C[r][1]), L); t.add(wuv(rbox(w + 0.08, 0.05, 0.3, 0.02, 3), 0.9), wood, TRS(0, y + 0.73, z + 0.27)); for (let i = 0; i < 8; i++) b.rbox(L, w / 8 - 0.07, 0.34, 0.07, 0.014, TRS(-w / 2 + (w / 8) * (i + 0.5), y + 0.43, z + 0.352), i % 2 ? C[r][1] : C[r][0], 3); });
    // A SQUARE LIGHT behind every head
    const g0 = rbox(0.62, 0.62, 0.05, 0.06, 4), g1 = rbox(0.54, 0.54, 0.03, 0.045, 3); SEATS.forEach((s) => { b.add(g0.clone(), L, TRS(s.x, s.y + 1.36, s.z - 0.24), "#2c3a8a"); const m = new THREE.MeshBasicMaterial({ color: "#4a5cb4", fog: false }), q = new THREE.Mesh(g1, m); q.position.set(s.x, s.y + 1.36, s.z - 0.215); q.layers.set(NOINK); q.frustumCulled = false; R.add(q); this.lamps.push({ m, g: q }); });
    // things to look at: square papers and books on the desks
    ROWS.forEach((r) => { for (let i = 0; i < 9; i++) { const y = 0.16 + ROW_H * r + 0.765, z = -1.75 - 0.6 * r + 0.27, x = -1.5 + i * 0.375 + 0.1 * hash2(i, r); if (SEATS.some((s) => Math.abs(s.x - x) < 0.14 && s.r === r)) continue; b.rbox(L, 0.17, 0.03 + 0.03 * hash2(i, r + 2), 0.13, 0.008, TRS(x, y, z, 0.3 * (hash2(i, r + 4) - 0.5)), ["#ffd23c", "#ff6d8a", "#2fd0c4", "#ffffff", "#ff9a4a"][Math.floor(5 * hash2(i, r + 6))], 2); } });
    // THE LECTERN in front
    const W = LECT.x1 - LECT.x0, cz = (LECT.z0 + LECT.z1) / 2; t.add(wuv(rbox(W, LECT.top - 0.04, LECT.z1 - LECT.z0 - 0.06, 0.03, 3), 0.8), woodMat("#8e3f6a", "#64284e", "#b8608a"), TRS(0, (LECT.top - 0.04) / 2, cz)); b.rbox(L, W + 0.08, 0.06, LECT.z1 - LECT.z0, 0.025, TRS(0, LECT.top - 0.03, cz), "#ffb85a", 4); for (let i = 0; i < 4; i++) b.rbox(L, 0.66, 0.34, 0.07, 0.014, TRS(-1.14 + i * 0.76, 0.3, LECT.z1 - 0.025), "#a04c7a", 3);
    b.build(R, true); t.build(R, true); n.build(R, false, NOINK);
    // THE FOLDING SCREEN: three flat square panels
    const p = new Bat(); for (const x of [-1, 0, 1]) { p.rbox(L, 0.335, 1.1, 0.04, 0.02, TRS(x * 0.33, -0.55, x === 0 ? 0 : 0.02, x * 0.18), "#ffb03a", 3); for (let j = 0; j < 3; j++) p.rbox(L, 0.25, 0.27, 0.03, 0.02, TRS(x * 0.33, -0.2 - j * 0.34, x === 0 ? 0.022 : 0.042, x * 0.18), (j + x) % 2 ? "#17b8bc" : "#e8446a", 3); } p.build(this.para, true); R.add(this.para);
    // THE NUMBER
    const q = new Bat(); q.rbox(L, TS, TS, 0.1, 0.07, TRS(0, 0, 0), "#ffd23c", 5); q.rbox(L, 0.05, 1.6, 0.03, 0.01, TRS(-0.28, TS / 2 + 0.76, -0.02), "#3a2a5a", 2); q.rbox(L, 0.05, 1.6, 0.03, 0.01, TRS(0.28, TS / 2 + 0.76, -0.02), "#3a2a5a", 2); q.build(this.tile, true);
    [["1", "2"], ["1", "4"]].forEach(([a, c], i) => { const m = card(TS * 0.92, TS * 0.92, canvasTex("crNum" + i, 512, 512, (g) => { g.fillStyle = i ? "#e8246c" : "#6a3ad0"; g.beginPath(); g.roundRect(6, 6, 500, 500, 44); g.fill(); g.strokeStyle = "#241736"; g.lineWidth = 12; g.stroke(); sign(g, a, 154, 170, 270, "#ffffff"); sign(g, c, 358, 356, 270, "#ffd23c"); g.lineCap = "round"; g.strokeStyle = "#241736"; g.lineWidth = 48; g.beginPath(); g.moveTo(150, 404); g.lineTo(362, 108); g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 22; g.stroke(); }), true); m.position.z = 0.056; this.tile.add(m); this.face.push(m); }); R.add(this.tile);
    this.gl = new Glows(R, SEATS.map((s) => ({ p: new THREE.Vector3(STUDY[0] + s.x, s.y + 1.36, s.z - 0.12), s: 1.35 })), 0.3, true); this.tg = new Glows(R, [{ p: new THREE.Vector3(...TILE), s: 2.2 }], 0.3, true);
  }
  update(f: number) {
    const on = new THREE.Color("#ffe060"), dr = f >= 362 && f < 429, off = new THREE.Color(dr ? "#3a2a88" : "#5a70c4"), W = new THREE.Color("#ffc84a"); this.lamps.forEach((l, i) => { const k = litAt(i, f); l.m.color.lerpColors(off, on, clamp01(k)).multiplyScalar(1 + 0.12 * Math.max(0, k - 1)); l.g.scale.setScalar(k > 1 ? 1 + 0.12 * (k - 1) : 1); this.gl.col(i, W, 0.55 * Math.min(1.4, k)); }); this.gl.commit(true);
    const p = paraAt(f); this.para.visible = f < 345; this.para.position.set(p.x, p.top, 0.27); this.para.rotation.z = p.rot;
    const T = tileAt(f); this.tile.visible = T.on; this.tg.col(0, new THREE.Color(T.n ? "#ff6a9a" : "#a07aff"), T.on ? 0.42 : 0); this.tg.commit(T.on); if (T.on) { this.tile.position.set(TILE[0] - STUDY[0], TILE[1] + T.y, TILE[2]); this.tile.scale.set(Math.max(0.05, 1 - 0.95 * T.flip) * (1 - 0.5 * T.sq), 1 + T.sq, 1); this.face[0].visible = T.n === 0; this.face[1].visible = T.n === 1; }
  }
}
