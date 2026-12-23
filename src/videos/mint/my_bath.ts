// OWNER: lead (sets). THE BATHROOM (BATH) on a bright morning: aqua square tiles with a patterned band, a big square mirror, the open square window (the army looks in there), flat shelves with boxes and folded towels, a wide
// leafy bowl; the wash table in front with one broad calm top and one clean edge. No tubes, no brushes, no foam but his.
import * as THREE from "three";
import { Bat, TRS } from "./my_bat";
import { cleanMat, texMat, landMat } from "./my_mat";
import { ramp, mixH, CloudCards } from "./my_skit";
import { canvasTex, rbox, sph } from "./my_pkit";
import { NOINK } from "../bridge/ink";
import { BATH, SINK, WINB, hash2, loopT } from "./story";
import { leafGeo } from "./my_field";
import { rimMat } from "./my_noise";
import { Glows } from "./my_glow";
const wallTex = () => canvasTex("myBathTile", 256, 256, (g) => { const c = ["#c8f2ea", "#b4e8e2", "#d8f8f0", "#bdeee6"]; g.fillStyle = "#f4fffb"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = c[(i * 3 + j * 5 + (i * j) % 3) % 4]; g.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(i * 64 + 8, j * 64 + 8, 26, 5); } }, true);
const bandTex = () => canvasTex("myBathBand", 256, 256, (g) => { g.fillStyle = "#1f9aa8"; g.fillRect(0, 0, 256, 256); for (const [x, y] of [[64, 64], [192, 64], [64, 192], [192, 192]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillStyle = "#fff4d8"; g.fillRect(-34, -34, 68, 68); g.fillStyle = "#ff9a6a"; g.fillRect(-16, -16, 32, 32); g.restore(); } }, true);
export class Bath {
  root = new THREE.Group(); private c: CloudCards; private g: Glows;
  constructor() {
    this.root.position.set(...BATH); const b = new Bat(), t = new Bat(), n = new Bat(), L = cleanMat(), R = this.root, Z = WINB.p[2], wx = WINB.p[0] - BATH[0], wy = WINB.p[1], W = WINB.w, H = WINB.h, tm = texMat(wallTex()), bm = texMat(bandTex());
    const pan = (x0: number, y0: number, x1: number, y1: number, m: THREE.Material, s: number) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0), uv = g.getAttribute("uv"), p = g.getAttribute("position"), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + cx) / s, (p.getY(i) + cy) / s); t.add(g, m, TRS(cx, cy, Z)); };
    pan(-4, 0, wx - W, 5, tm, 0.72); pan(wx + W, 0, 4, 5, tm, 0.72); pan(wx - W, 0, wx + W, wy - H, tm, 0.72); pan(wx - W, wy + H, wx + W, 5, tm, 0.72); b.box(L, -4, 2.36, Z, 4, 2.4, Z + 0.03, "#fff8ea"); { const g = new THREE.PlaneGeometry(8, 0.24), uv = g.getAttribute("uv"); for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * 33.3, uv.getY(i)); t.add(g, bm, TRS(0, 2.52, Z + 0.012)); } b.box(L, -4, 2.64, Z, 4, 2.68, Z + 0.03, "#fff8ea");
    // the window: a deep square frame, a flat sill
    for (const [x0, y0, x1, y1] of [[-W - 0.07, -H - 0.02, -W + 0.015, H + 0.07], [W - 0.015, -H - 0.02, W + 0.07, H + 0.07], [-W - 0.07, H - 0.015, W + 0.07, H + 0.07]]) b.rbox(L, x1 - x0, y1 - y0, 0.2, 0.02, TRS(wx + (x0 + x1) / 2, wy + (y0 + y1) / 2, Z + 0.02), "#ffffff", 3); b.rbox(L, 2 * W + 0.3, 0.08, 0.3, 0.025, TRS(wx, wy - H - 0.025, Z + 0.09), "#fff4e0", 3); b.rbox(L, 2 * W + 0.5, 0.3, 0.18, 0.02, TRS(wx, wy + H + 0.2, Z + 0.09), "#ff8a5c", 3); for (let i = 0; i < 6; i++) b.box(L, wx - W - 0.24 + i * 0.2, wy + H + 0.05, Z + 0.18, wx - W - 0.14 + i * 0.2, wy + H + 0.35, Z + 0.186, "#fff1dc");
    // outside: a sunny bush, soft clouds
    for (let i = 0; i < 16; i++) { const r = 0.2 + 0.16 * hash2(i, 1); b.add(ramp(sph(r, 0, 0, 0, 1.2, 0.8, 1, 14), TRS(wx - 0.9 + i * 0.12, wy - H - 0.16 + 0.12 * hash2(i, 2), Z - 1.1 - 0.5 * hash2(i, 3)), "#2f8a4a", "#a8e05a"), landMat()); }
    // the square mirror, a flat bright picture of the room
    { const x = -0.92, y = 1.86, s = 0.98; b.rbox(L, s, s, 0.08, 0.03, TRS(x, y, Z + 0.05), "#ffb84a", 4); const mt = canvasTex("myMirror", 256, 256, (g) => { const q = g.createLinearGradient(0, 0, 256, 256); q.addColorStop(0, "#f0ffff"); q.addColorStop(0.5, "#a8e4f0"); q.addColorStop(1, "#74c4e0"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.moveTo(20, 256); g.lineTo(150, 0); g.lineTo(196, 0); g.lineTo(66, 256); g.fill(); g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.moveTo(98, 256); g.lineTo(228, 0); g.lineTo(244, 0); g.lineTo(114, 256); g.fill(); g.fillStyle = "rgba(255,138,92,0.4)"; g.fillRect(150, 150, 70, 62); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.84, s * 0.84), new THREE.MeshBasicMaterial({ map: mt, fog: false })); m.position.set(x, y, Z + 0.095); m.layers.set(NOINK); R.add(m); }
    // shelves with square boxes and folded towels
    for (const [x, y, w, sd] of [[-0.95, 1.18, 1.1, 1], [1.62, 2.12, 0.9, 2], [1.66, 1.42, 0.9, 3], [-2.0, 2.0, 0.9, 4]]) { b.rbox(L, w, 0.05, 0.26, 0.015, TRS(x, y, Z + 0.14), "#e8a868", 3); let q = x - w / 2 + 0.05, k = 0; while (q < x + w / 2 - 0.2) { const bw = 0.17 + 0.12 * hash2(k, sd), bh = 0.1 + 0.14 * hash2(k, sd + 4); if (hash2(k, sd + 8) > 0.5) for (let j = 0; j < 3; j++) b.rbox(L, bw, 0.05, 0.2, 0.022, TRS(q + bw / 2, y + 0.052 + j * 0.052, Z + 0.14), ["#ff9a7a", "#ffe0a0", "#7fd4e0"][(j + k) % 3], 4); else { b.rbox(L, bw, bh, 0.16, 0.012, TRS(q + bw / 2, y + 0.025 + bh / 2, Z + 0.14), ["#5a8af0", "#ffcf5a", "#ff8fa8", "#4fc0b0"][k % 4]); b.box(L, q + 0.03, y + 0.06, Z + 0.22, q + bw - 0.03, y + 0.05 + bh * 0.4, Z + 0.224, "#ffffff"); } q += bw + 0.03; k++; } }
    // the wash table
    { const D = SINK, w = D.x1 - D.x0, cz = (D.z0 + D.z1) / 2, d = D.z1 - D.z0; b.add(ramp(rbox(w, 0.12, d, 0.035, 4), TRS(0, D.top - 0.06, cz), "#ffe8c8", "#fffaf0"), L); b.box(L, D.x0 + 0.03, 0, D.z0 + 0.03, D.x1 - 0.03, D.top - 0.1, D.z1 - 0.04, "#1f8a9a"); const g = new THREE.PlaneGeometry(w, D.top - 0.12), uv = g.getAttribute("uv"); for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * w / 0.42, uv.getY(i) * (D.top - 0.12) / 0.42); t.add(g, bm, TRS(0, (D.top - 0.12) / 2, D.z1 - 0.034)); b.box(L, D.x0, D.top - 0.15, D.z1 - 0.04, D.x1, D.top - 0.12, D.z1 - 0.004, "#ff9a6a"); }
    // a wide leafy bowl at the right end, folded towels
    b.lathe(L, [[0, 0], [0.12, 0], [0.18, 0.05], [0.2, 0.12], [0.185, 0.12], [0, 0.09]], TRS(0.98, SINK.top, 0.62), 32, "#ff8a5c"); const lm = rimMat("myLeaf", {}); for (let i = 0; i < 11; i++) b.add(leafGeo(0.3 + 0.05 * hash2(i, 2), 0.76, 0.4, "#1f9a5a", "#8ae05a", i, 18, 8), lm, TRS(0.98, SINK.top + 0.1 + 0.03 * (i % 3), 0.62, i * 0.95, -0.25 - 0.18 * (i % 3))); void mixH;
    b.build(R, true); t.build(R, true); n.build(R); this.c = new CloudCards(R, "myBath", [[6, 6, 16], [22, 10, 22], [14, 17, 16]], 60, 1, "#ffffff", "#f4fcff", "#c0e4f8", "#90c4ec", 0); this.g = new Glows(R, [{ p: new THREE.Vector3(BATH[0] + wx, wy, Z + 0.3), s: 2.3 }], 0.3, true);
  }
  update(f: number) { this.c.update(loopT(f) * 2, new THREE.Color("#ffffff"), 1); this.g.col(0, new THREE.Color("#fff4c8"), 0.16); this.g.commit(true); }
}
