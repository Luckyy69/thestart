// OWNER: lead (sets). THE STUDY (story STUDY): one gigantic framed board packed with hundreds of cartoon things (cast_ke_things.ts, the same drawings), a sunny cream + apricot room, square lamps, the long desk.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { Bat, TRS } from "./sets_kit";
import { cleanMat } from "./sets_ground";
import { ramp, mixH } from "./sets_kekit";
import { canvasTex, tmat } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { STUDY, BOARD, DESK, DUCK_B, hash2, cycSin, BEAT, duckAt, smooth } from "./story";
import { Glows } from "./lightfx_kit";
import { table, clothTex } from "./sets_table";
import { BOARD_KINDS, sticker } from "./cast_ke_things";
const PX = 620;
/** THE MESS: a loose grid of big and small things on patches of painted paper; an empty nest for the duck (she is an actor) */
const boardTex = () => canvasTex("keBoard", Math.round((BOARD.x1 - BOARD.x0) * PX), Math.round((BOARD.y1 - BOARD.y0) * PX), (g) => {
  const W = Math.round((BOARD.x1 - BOARD.x0) * PX), H = Math.round((BOARD.y1 - BOARD.y0) * PX), p = new Pen(g), pal = ["#7fd0e8", "#ffd98a", "#ffb0a0", "#a8dca0", "#c8b4f4", "#ffe8b8", "#8fb8f4", "#ffc4dc"]; g.fillStyle = "#6fc4dc"; g.fillRect(0, 0, W, H); g.lineJoin = "round";
  const n = 11, m = 9; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const x = ((i + 0.5) * W) / n + 40 * (hash2(i, j) - 0.5), y = ((j + 0.5) * H) / m + 40 * (hash2(j, i + 5) - 0.5), w = (W / n) * (1.15 + 0.35 * hash2(i, j + 9)), h = (H / m) * (1.15 + 0.35 * hash2(i + 3, j)); g.save(); g.translate(x, y); g.rotate(0.22 * (hash2(i, j + 2) - 0.5)); g.fillStyle = "rgba(60,20,80,0.18)"; g.fillRect(-w / 2 + 6, -h / 2 + 9, w, h); g.fillStyle = pal[(i * 3 + j * 5 + Math.floor(hash2(i, j + 7) * 3)) % 8]; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
  const dx = (DUCK_B[0] - STUDY[0] - BOARD.x0) * PX, dy = (BOARD.y1 - DUCK_B[1] - 0.14) * PX, put: [number, number, number][] = [], free = (x: number, y: number, r: number) => Math.hypot(x - dx, y - dy) > r + 86 && put.every(([a, b, q]) => Math.hypot(x - a, y - b) > (r + q) * 0.93); let q = 0;
  for (const [r, tries] of [[104, 260], [80, 520], [60, 900], [43, 1600], [30, 2400]]) for (let i = 0; i < tries; i++) { const x = W * hash2(i, r), y = H * hash2(i, r + 1); if (!free(x, y, r)) continue; put.push([x, y, r]); let k = BOARD_KINDS[(q * 7 + Math.floor(6 * hash2(i, 3))) % BOARD_KINDS.length]; if (Math.hypot(x - dx, y - dy) < 320 && (k === "star" || k === "cheese" || k === "crown")) k = "boat"; g.save(); g.shadowColor = "rgba(50,16,70,0.4)"; g.shadowBlur = 10; g.shadowOffsetX = 5; g.shadowOffsetY = 8; const c = document.createElement("canvas"), S = Math.ceil(r * 2.6); c.width = c.height = S; const pg = new Pen(c.getContext("2d")!); sticker(pg, S / 2, S / 2, r * 1.75, 0.7 * (hash2(q, 4) - 0.5), k, q + Math.floor(4 * hash2(q, 8))); g.drawImage(c, x - S / 2, y - S / 2); g.restore(); q++; }
  void p;
});
export class Study {
  root = new THREE.Group(); private g: Glows; private hot: Glows; private lamp = new THREE.MeshBasicMaterial({ color: "#fff2c8", fog: false }); private dim: THREE.Mesh;
  constructor() {
    this.root.position.set(...STUDY); const b = new Bat(), n = new Bat(), L = cleanMat(), B = BOARD, ZB = B.z - 0.12;
    b.add(ramp(new THREE.PlaneGeometry(12, 6, 1, 6), TRS(0, 2.6, ZB - 0.1), "#ff9f78", "#ffd9a0", 0.8), L); for (let i = 0; i < 40; i++) b.box(L, -6 + i * 0.3, -0.4, ZB - 0.1, -6 + i * 0.3 + 0.015, 6, ZB - 0.085, "#f29a70"); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(6, 6, 1, 6), TRS(s * 3.4, 2.6, 1, -s * Math.PI / 2), "#f08a6a", "#ffcf98"), L); b.box(L, -6, -0.1, ZB, 6, 0, 4, "#c8805a");
    // the frame: thick teal wood with cream corners
    const W = B.x1 - B.x0, H = B.y1 - B.y0, cy = (B.y0 + B.y1) / 2; for (const s of [-1, 1]) { b.rbox(L, W + 0.36, 0.18, 0.16, 0.03, TRS(0, cy + s * (H / 2 + 0.09), B.z + 0.02), "#1f8f9c", 3); b.rbox(L, 0.18, H + 0.2, 0.16, 0.03, TRS(s * (W / 2 + 0.09), cy, B.z + 0.02), "#1f8f9c", 3); for (const t of [-1, 1]) b.rbox(L, 0.3, 0.3, 0.2, 0.03, TRS(s * (W / 2 + 0.09), cy + t * (H / 2 + 0.09), B.z + 0.03), "#ffe3b8", 3); } for (let i = 0; i < 16; i++) for (const s of [-1, 1]) b.add(new THREE.BoxGeometry(0.07, 0.07, 0.02), L, TRS(-W / 2 + 0.28 + i * ((W - 0.56) / 15), cy + s * (H / 2 + 0.09), B.z + 0.11, 0, 0, Math.PI / 4), i % 2 ? "#ffd23a" : "#ffe3b8");
    const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), tmat(boardTex(), 0.22)); m.position.set(0, cy, B.z); m.receiveShadow = true; m.layers.set(NOINK); m.frustumCulled = false; this.root.add(m);
    this.dim = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: "#3a1c60", transparent: true, opacity: 0, depthWrite: false, fog: false })); this.dim.position.set(0, cy, B.z + 0.012); this.dim.layers.set(NOINK); this.dim.frustumCulled = false; this.root.add(this.dim);
    for (const x of [-1.5, 0, 1.5]) { b.rbox(L, 0.62, 0.13, 0.4, 0.04, TRS(x, B.y1 + 0.42, B.z + 0.5), "#e2543f"); n.box(this.lamp, x - 0.25, B.y1 + 0.34, B.z + 0.36, x + 0.25, B.y1 + 0.36, B.z + 0.66); }
    b.build(this.root, true); n.build(this.root, false, NOINK); table(this.root, DESK, clothTex("S", "#3a3f9e", "#7d8cf0", "#5a68cf"), ["#e8a468", "#ffcf96"], "#ffd23a", 2); const t = new Bat(); for (const [x, c, s] of [[-1.12, "#ff6b5e", 0.1], [1.14, "#2fb8a8", -0.12]] as [number, string, number][]) { t.rbox(L, 0.4, 0.07, 0.3, 0.012, TRS(x, DESK.top + 0.036, 0.62, s), c); t.rbox(L, 0.36, 0.055, 0.27, 0.01, TRS(x, DESK.top + 0.1, 0.62, -s), mixH(c, "#ffffff", 0.6)); t.rbox(L, 0.38, 0.07, 0.28, 0.012, TRS(x, DESK.top + 0.162, 0.62, s * 0.4), "#ffd23a"); } t.build(this.root, true);
    this.g = new Glows(this.root, [-1.5, 0, 1.5].map((x) => ({ p: new THREE.Vector3(STUDY[0] + x, B.y1 + 0.2, B.z + 0.5), s: 2.6 })), 0.4, true); this.hot = new Glows(this.root, [{ p: new THREE.Vector3(), s: 1.6 }], 0.3, true);
  }
  update(f: number) {
    const w = new THREE.Color("#ffe6a8"), d = duckAt(f); for (let i = 0; i < 3; i++) this.g.col(i, w, 0.3 * (1 + 0.05 * cycSin(f, 1, i / 3))); this.g.commit(true); this.hot.pos(0, new THREE.Vector3(d.p[0], d.p[1] + 0.14, d.p[2] - 0.02), 1.3); this.hot.col(0, new THREE.Color("#ffd860"), 0.55 * d.glow); this.hot.commit(d.glow > 0.02);
    (this.dim.material as THREE.MeshBasicMaterial).opacity = 0.42 * smooth((f - BEAT.spot + 3) / 5) * (1 - smooth((f - BEAT.full + 6) / 8));
  }
}
