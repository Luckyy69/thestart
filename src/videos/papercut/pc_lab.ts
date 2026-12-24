// OWNER: lead (sets). THE PAPER LABORATORY (white, lemon, cobalt, calm big fields): the board with three blank wanted sheets, the scientists' desk with their own journal, the window wall with its lamps, the test stage: a square block of green jelly, the square press, the thin sheet, the cardboard slab, THE JOURNAL with its one page.
import * as THREE from "three";
import { Bat, TRS } from "./pc_bat";
import { cleanMat, glowMat, texMat } from "./pc_mat";
import { canvasTex, rbox } from "./pc_pkit";
import { blk } from "./pc_blk";
import { ramp } from "./pc_skit";
import { sign } from "./pc_geo";
import { outline } from "./pc_line";
import { NOINK } from "../bridge/ink";
import { Sheet3 } from "./pc_sheet";
import { LAB, WIN_Z, STAGE, JEL, UP, slabX, WANTED, thinAt, thickAt, journalAt, jellyAt, drumAt, clamp01, smooth, k1, pop, swing, BEAT } from "./story";
const COB = "#2548e0", COBD = "#152a9a", LEM = "#ffd92a", LEMD = "#f0a81c", WHT = "#ffffff", GRY = "#c4d4f4";
/** the plain cover: one word, a simple pattern of squares */
const coverTex = () => canvasTex("pcCover", 720, 800, (g) => { g.fillStyle = COB; g.fillRect(0, 0, 720, 800); g.fillStyle = "#1c38b8"; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) g.fillRect(i * 180, 300 + j * 180, 180, 180); g.fillStyle = LEM; g.fillRect(0, 262, 720, 26); g.fillRect(270, 480, 180, 180); g.fillStyle = "#ffffff"; g.fillRect(315, 525, 90, 90); sign(g, "SCIENCE", 360, 146, 158, "#ffffff", "#140a34", 0.16, 640); g.strokeStyle = "#ffffff"; g.lineWidth = 14; g.strokeRect(22, 22, 676, 756); });
/** two halves of a box of jelly; origin = the middle of its foot */
export class Lab {
  root = new THREE.Group(); private board = new THREE.Group(); private desk = new THREE.Group(); private wall = new THREE.Group(); private stage = new THREE.Group(); private lamps: THREE.MeshBasicMaterial[] = []; private jel = new THREE.Group(); private top = new THREE.Group(); private bot = new THREE.Group(); private whole = new THREE.Group(); private press = new THREE.Group(); private thin: Sheet3; private slab = new THREE.Group(); private jour = new THREE.Group(); private cover = new THREE.Group(); private page: Sheet3; private wanted: THREE.Group[] = [];
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...LAB); const b = new Bat();
    blk(b, -4, 4, 0, 1.62, -2.9, -2.7, [COBD, COB], 0.01); blk(b, -4, 4, 1.62, 5, -2.9, -2.72, ["#dfe8ff", WHT], 0.01); blk(b, -4, 4, 1.56, 1.7, -2.74, -2.66, LEM, 0.02); blk(b, -5, 5, -0.2, 0, -3, 4, [GRY, "#e8f0ff"], 0.01); outline(b.build(R, true), 0.004);
    // ---- the board: three blank sheets, a lemon frame
    { const q = new Bat(); blk(q, -0.94, 0.94, 1.83, 2.4, -2.7, -2.62, LEM, 0.04, C, 4); blk(q, -0.88, 0.88, 1.89, 2.34, -2.64, -2.605, ["#1c38b8", COB], 0.02); outline(q.build(this.board, true), 0.004); [-0.58, 0, 0.58].forEach((x) => { const g = new THREE.Group(), s = new Sheet3(g, 0.27, 0.37, 0.075); s.s.pose(() => 0); s.m.receiveShadow = false; g.position.set(x, 1.93, -2.585); this.board.add(g); this.wanted.push(g); }); R.add(this.board); }
    // ---- their desk + their own journal on a slanted rest
    { const d = new Bat(), z = -0.9; blk(d, -2.4, 2.4, 0, 0.72, z - 0.3, z, ["#dfe8ff", WHT], 0.02); blk(d, -2.45, 2.45, 0.68, 0.775, z - 0.36, z + 0.05, LEM, 0.03); blk(d, -2.4, 2.4, 0.1, 0.2, z, z + 0.012, COB, 0.005); outline(d.build(this.desk, true), 0.004); const j = this.journal(0.36, 0.4); j.position.set(0, 0.772, z - 0.02); j.rotation.x = -0.72; this.desk.add(j); R.add(this.desk); }
    // ---- the window wall round one broad square window, lamps on its frame
    { const w = new Bat(), z = WIN_Z, X = 0.8, y0 = 0.98 + UP, y1 = 1.72 + UP; blk(w, -3, 3, 0, y0, z - 0.12, z, ["#dfe8ff", WHT], 0.01); blk(w, -3, 3, y1, 4, z - 0.12, z, ["#eef4ff", WHT], 0.01); for (const s of [-1, 1]) blk(w, s * X, s * 3, y0 - 0.01, y1 + 0.01, z - 0.12, z, "#f4f8ff", 0.01); outline(w.build(this.wall, true), 0.004); const fr = new Bat(), t = 0.085; for (const y of [y0, y1]) blk(fr, -X - t, X + t, y - t / 2, y + t / 2, z - 0.05, z + 0.07, LEM, 0.02, C, 3); for (const s of [-1, 1]) blk(fr, s * X - t / 2, s * X + t / 2, y0, y1, z - 0.05, z + 0.07, LEM, 0.02, C, 3); outline(fr.build(this.wall, true), 0.004);
      for (const s of [-1, 1]) { const m = new THREE.MeshBasicMaterial({ color: "#ff5a4a", fog: false }), q = new THREE.Group(); for (const x of [s < 0 ? 0.17 : 0.43]) { const k = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.16), new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false })), o = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), m); k.position.set(x, y1 + 0.2, z + 0.004); o.position.set(x, y1 + 0.2, z + 0.008); for (const e of [k, o]) { e.layers.set(NOINK); q.add(e); } } this.wall.add(q); this.lamps.push(m); } R.add(this.wall); }
    // ---- the stage
    { const s = new Bat(), z = STAGE.z; blk(s, -2, 2, 0, STAGE.y - 0.14, z - 0.34, z + 0.3, [COBD, COB], 0.02); blk(s, -2.05, 2.05, STAGE.y - 0.17, STAGE.y, z - 0.36, z + 0.34, LEM, 0.025, C, 3); blk(s, -2, 2, 0.3, 0.36, z + 0.3, z + 0.31, LEMD, 0.004); outline(s.build(this.stage, true), 0.004); R.add(this.stage); }
    // ---- the jelly
    const J = (y0: number, y1: number, G: THREE.Group) => { const s = JEL.s, q = new Bat(), g = rbox(s, y1 - y0, s, 0.03, 5); q.add(ramp(g, TRS(0, (y0 + y1) / 2, 0), "#1fa83c", "#6af05a"), glowMat(0.35)); outline(q.build(G, true), 0.004); const h = new Bat(), z = s / 2 + 0.002; for (const [x, y, w, hh] of [[-s * 0.33, (y0 + y1) / 2 + (y1 - y0) * 0.12, 0.05, (y1 - y0) * 0.5]] as [number, number, number, number][]) { const p = new THREE.PlaneGeometry(w, hh); p.translate(x, y, z); h.add(p, new THREE.MeshBasicMaterial({ color: "#c8ffb0", fog: false })); } h.build(G, false, NOINK); };
    const H = JEL.s; J(0, H, this.whole); J(0, H * 0.5, this.bot); J(H * 0.5, H, this.top); this.jel.add(this.whole, this.bot, this.top); this.jel.position.set(JEL.x, STAGE.y, STAGE.z); this.jel.matrixAutoUpdate = false; R.add(this.jel);
    // ---- the arm: one broad flat bar that slides in from the side, always below the faces; what is tested hangs under it by itself
    { const p = new Bat(); blk(p, -0.17, 3.2, 0, 0.055, -0.1, 0.1, [LEMD, LEM], 0.02, C, 3); outline(p.build(this.press, true), 0.004); R.add(this.press); }
    this.thin = new Sheet3(this.press, 0.28, 0.16, 0.04);
    // the card: a wide low slab, wavy layer between two flat ones
    { const p = new Bat(), w = 0.29, h = 0.125; blk(p, -w, w, -h, 0.005, -0.14, 0.14, ["#e8bc7c", "#ffe0a8"], 0.012); outline(p.build(this.slab, true), 0.004); const wave = (W: number, n: number) => { const tx = canvasTex("pcWave" + n, 1024, 224, (g) => { g.fillStyle = "#ffdca0"; g.fillRect(0, 0, 1024, 224); g.fillStyle = "#c98a48"; g.fillRect(0, 48, 1024, 128); g.strokeStyle = "#fff0cc"; g.lineWidth = 24; g.beginPath(); for (let x = -8; x <= 1032; x += 4) { const y = 112 + 44 * Math.sin((x / 1024) * n * 2 * Math.PI); if (x < 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); g.fillStyle = "#6a3a1c"; g.fillRect(0, 42, 1024, 9); g.fillRect(0, 173, 1024, 9); }, false), m = new THREE.Mesh(new THREE.PlaneGeometry(W, h - 0.02), new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.layers.set(NOINK); this.slab.add(m); return m; }; wave(2 * w - 0.02, 9).position.set(0, -h / 2, 0.1415); const s = wave(0.26, 4); s.position.set(-w - 0.0015, -h / 2, 0); s.rotation.y = -Math.PI / 2; this.press.add(this.slab); }
    // ---- the journal
    this.jour = this.journal(0.36, 0.4, this.cover); R.add(this.jour); this.page = new Sheet3(R, 0.32, 0.3, 0.06); void texMat;
  }
  /** a closed journal, standing; origin = the middle of its foot. cover = the group that swings open (hinge on the left) */
  private journal(w: number, h: number, cover = new THREE.Group()): THREE.Group {
    const g = new THREE.Group(), q = new Bat(), c = new Bat(), C = cleanMat(); blk(q, -w / 2, w / 2, 0, h, -0.05, -0.03, COBD, 0.008); blk(q, -w / 2 + 0.01, w / 2 - 0.012, 0.012, h - 0.012, -0.032, 0.012, ["#e8ecff", WHT], 0.004); outline(q.build(g, true), 0.003); blk(c, 0, w, 0, h, 0, 0.014, COBD, 0.005); outline(c.build(cover, true), 0.003); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.985, h * 0.985), texMat(coverTex(), 0.15)); m.position.set(w / 2, h / 2, 0.0155); m.layers.set(NOINK); cover.add(m); cover.position.set(-w / 2, 0, 0.014); g.add(cover); void C; return g;
  }
  update(id: number, f: number) {
    const front = id === 15 || id === 21; this.board.visible = front || id === 19; this.desk.visible = front; this.wall.visible = !front; this.stage.visible = !front && id !== 19;
    this.wanted.forEach((g, i) => { const k = 1 + 0.12 * Math.max(0, pop(f, WANTED[i] - 1, 7) - 1) * 2; g.scale.setScalar(k); g.rotation.z = swing(f, WANTED[i], 0.2, 5, 0.75); }); const dr = drumAt(f); this.lamps.forEach((m, i) => m.color.set(dr === 0 ? "#ff5a4a" : (i ? 1 : -1) === dr ? "#ffe25a" : "#8a2a4a").multiplyScalar(dr && (i ? 1 : -1) === dr ? 1.5 : 1));
    // the jelly
    const j = jellyAt(f), jo = journalAt(f), cut = id === 20 && f >= BEAT.sliced - 3; this.jel.visible = j.on && id !== 19; const jx = id === 20 ? 0.215 : 0; { const sy = 1 + j.sq, sx = 1 - 0.55 * j.sq, m = this.jel.matrix; m.set(sx, j.sh / JEL.s, 0, jx, 0, sy, 0, STAGE.y + j.y, 0, 0, sx, STAGE.z, 0, 0, 0, 1); this.jel.matrixWorldNeedsUpdate = true; } this.whole.visible = !cut; this.top.visible = this.bot.visible = cut; this.top.position.set(jo.apart, jo.apart * 0.3, 0);
    // the press
    this.press.visible = id === 17 || id === 18; const T = STAGE.y + JEL.s; this.thin.g.visible = id === 17; this.slab.visible = id === 18;
    if (id === 17) { const t = thinAt(f), L = 0.16, H = L + t.y; this.press.position.set(t.x, T + H, STAGE.z); const v1 = clamp01((H - 0.025) / L), u = t.fold, dr2 = t.flop; this.thin.g.position.set(0, 0.006, 0); this.thin.g.rotation.y = 1.15; this.thin.s.pose((v) => { const b = smooth((v - v1 + 0.12) / 0.24) * smooth(u * 1.8), e = smooth((v - 0.84) / 0.14) * dr2; return -(1.55 * b - 1.35 * e * b) + 0.35 * Math.sin(v * 9) * u * (1 - u) * 1.2 + (u < 0.05 ? 0.05 * Math.sin(f * 0.5 + v * 3) * (f < BEAT.thinTouch ? 1 : 0) : 0); }, true); }
    if (id === 18) this.press.position.set(slabX(f), T + 0.125 + thickAt(f), STAGE.z);
    // the journal + the one page
    this.jour.visible = id === 20; this.page.g.visible = id === 20 && f >= BEAT.slice - 3; if (id === 20) { this.jour.rotation.z = jo.tip; this.jour.position.set(-0.225 + jo.x, STAGE.y + 0.18 * Math.abs(Math.sin(jo.tip)), STAGE.z + 0.02); this.cover.rotation.y = -2.05 * jo.open; const u = jo.page; this.page.g.position.set(k1(u, [[0, -0.24], [1, 0.31]]), STAGE.y + JEL.s * 0.5, STAGE.z + 0.17); this.page.g.rotation.set(0, 0, 0); this.page.s.pose(() => Math.PI / 2); }
  }
}
