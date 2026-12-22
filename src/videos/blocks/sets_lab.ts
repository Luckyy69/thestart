// OWNER: agent a (sets). THE SLEEP LAB (two rooms in one; world LAB / SLEEP).
//   THE DAY ROOM  (x 78..82): puffy teal wall pads with stitched rims + honey buttons, a deep plum ceiling band with round lights, a honey rail + plum wainscot, a
//                 plum floor + a round amber ring rug, a chunky shelf (round pots, a sleeping star), two picture discs, a big lamp dome, and THE ROUND
//                 WINDOW (LAB_WIN_C). Its picture (roomAt) makes every day instantly different: intro noon, DAY 1 morning blue, DAY 2 orange
//                 sunset, DAY 3 night + moon, 340 (forgot) a new pink dawn. The room light turns with it (looks LAB_DAYS + lightfx).
//   THE SLEEP CORNER (x 82.2..85.8): a big upright quilted CUSHION WALL (CUSHION_Z) with stitched stars / moons right behind standing PAL + a round MOON night
//                 lamp in the close-up's upper right. ON "still" 441 the wall FALLS OPEN backward about its foot (wallOpenAt.k) and everything sinks
//                 away (.gone): the dream (sets_dream) is behind it.
import * as THREE from "three";
import { BX_PAL, LAB, SLEEP, LAB_WIN_C, LAB_WIN_R, LAB_BACK_Z, CUSHION_Z, FPS, hash2, k1, smooth, wallOpenAt, dimAt } from "./story";
import { Bat, TRS } from "./sets_kit";
import { hm } from "./sets_mat";
import { rbox, sph, cylY, cylZ, ringZ, pmat, Dyn } from "./props_kit";
import { drawStamp } from "./props";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { mixH, mul, ramp } from "./sets_bxkit";
import { roomAt } from "./looks";
const P = BX_PAL;
type G = CanvasRenderingContext2D;
const M = () => hm("bxLab", { color: "#ffffff", vertexColors: true });
/** the moon night lamp (local to SLEEP): in frame through the whole close-up, clear of the nightcap */
export const NIGHT_LAMP: [number, number, number] = [0.38, 2.02, CUSHION_Z + 0.16];
/** the day room's lamp dome (local to LAB) */
export const DOME: [number, number, number] = [0.62, 2.74, LAB_BACK_Z + 0.3];
// ---------------- the round window's pictures (512 x 512; the subject sits LOW so the DAY label never hides it) ----------------
const SKY: string[][] = [["#49b4ff", "#a4e2ff", "#e6fbff"], ["#2f9dff", "#8fd8ff", "#fff3b8"], ["#7a3fb0", "#ff6a5a", "#ffc04a"], ["#120c4a", "#2a2090", "#5a48c8"], ["#8f7ae8", "#ff9cc0", "#ffd9a0"]];
const HILL: string[][] = [["#6fd06a", "#3fa85a"], ["#7fdc5e", "#46b060"], ["#a84a7a", "#6f2f6e"], ["#2f3f9a", "#1c2670"], ["#8a7ad0", "#5f9a90"]];
const drawWin = (g: G, m: number, u: number) => {
  const gr = g.createLinearGradient(0, 0, 0, 470); SKY[m].forEach((c, i) => gr.addColorStop([0, 0.55, 1][i], c)); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const disc = (x: number, y: number, r: number, c: string, halo: string) => { for (const [k, a] of [[2.0, 0.16], [1.55, 0.22], [1.25, 0.3]]) { g.globalAlpha = a; g.fillStyle = halo; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const cloud = (x: number, y: number, s: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [dx, dy, r] of [[-46, 8, 26], [-14, -8, 36], [26, -2, 32], [54, 10, 22]]) { g.moveTo(x + (dx + r) * s, y + dy * s); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); } g.fill(); };
  if (m === 0) { cloud(150 + 30 * u, 210, 1.15, "#ffffff"); cloud(370 + 20 * u, 300, 0.95, "#ffffff"); disc(330, 130, 40, "#fff3a0", "#fff6c8"); }
  if (m === 1) { disc(256, 372 - 90 * u, 74, "#ffd92e", "#fff2a0"); cloud(100 + 36 * u, 250, 0.95, "#ffffff"); cloud(420 + 26 * u, 200, 0.85, "#ffffff"); }
  if (m === 2) { disc(256, 296 + 66 * u, 92, "#fff0a0", "#ffb03a"); cloud(110 + 30 * u, 232, 0.9, "#ff9ab0"); cloud(424 + 24 * u, 316, 0.95, "#c04a90"); }
  if (m === 3) { for (let i = 0; i < 20; i++) { g.fillStyle = i % 3 ? "#fff3c8" : "#a8d8ff"; g.beginPath(); g.arc(40 + 432 * hash2(i, 2), 40 + 360 * hash2(i, 3), 4 + 6 * hash2(i, 4), 0, 7); g.fill(); } disc(256 + 16 * u, 306 - 24 * u, 82, "#fff0c4", "#b8a8ff"); g.fillStyle = "rgba(236,170,110,0.45)"; for (const [x, y, r] of [[230, 290, 18], [286, 326, 24], [292, 268, 11]]) { g.beginPath(); g.arc(x + 16 * u, y - 24 * u, r, 0, 7); g.fill(); } }
  if (m === 4) { disc(256, 420 - 60 * u, 84, "#fff2b0", "#ffd0a0"); cloud(120 + 30 * u, 190, 1, "#ffe4ee"); cloud(404 + 24 * u, 262, 0.95, "#ffd0e0"); }
  g.fillStyle = HILL[m][0]; g.beginPath(); g.ellipse(120, 520, 260, 104, 0, 0, 7); g.fill(); g.fillStyle = HILL[m][1]; g.beginPath(); g.ellipse(420, 540, 260, 120, 0, 0, 7); g.fill();
  // a soft inner shade + one round glass shine
  const e = g.createRadialGradient(256, 256, 190, 256, 256, 262); e.addColorStop(0, "rgba(30,10,60,0)"); e.addColorStop(1, "rgba(30,10,60,0.42)"); g.fillStyle = e; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.3)"; g.beginPath(); g.ellipse(124, 150, 26, 44, 0.7, 0, 7); g.fill();
};
/** a stitched pad face (dashes = round dots), optional sleepy stamp in its middle */
const padMap = (key: string, lo: string, hi: string, dot: string, mark: "" | "moon" | "star" | "dots") => ctex("bxPad" + key, 512, 512, (g) => {
  const gr = g.createRadialGradient(210, 170, 20, 256, 256, 380); gr.addColorStop(0, hi); gr.addColorStop(0.55, mixH(hi, lo, 0.55)); gr.addColorStop(1, lo); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = dot; g.globalAlpha = 0.8; const L = 392, n = 11; for (let i = 0; i < n; i++) for (const [x, y] of [[60 + (i * L) / (n - 1), 60], [60 + (i * L) / (n - 1), 452], [60, 60 + (i * L) / (n - 1)], [452, 60 + (i * L) / (n - 1)]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } g.globalAlpha = 1;
  if (mark === "dots") { g.globalAlpha = 0.4; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(146 + (i % 3) * 110, 146 + Math.floor(i / 3) * 110, 17, 0, 7); g.fill(); } g.globalAlpha = 1; }
  else if (mark) { g.globalAlpha = 0.85; drawStamp(g, mark, 256, 256, 82, dot); g.globalAlpha = 1; }
});
/** a picture disc for the wall (no words) */
const pic = (k: "cloud" | "stack") => ctex("bxPic" + k, 256, 256, (g) => {
  g.fillStyle = k === "cloud" ? "#3a2f9c" : "#ffd9a0"; g.fillRect(0, 0, 256, 256);
  if (k === "cloud") { g.fillStyle = "#fff0c4"; g.beginPath(); g.arc(150, 96, 40, 0, 7); g.fill(); g.fillStyle = "#c9b6ff"; g.beginPath(); for (const [x, y, r] of [[78, 160, 32], [122, 142, 42], [170, 156, 34]]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.fill(); for (const [x, y] of [[56, 70], [206, 200], [70, 214]]) { g.fillStyle = "#ffe27a"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); } }
  else for (const [x, y, w, c] of [[66, 160, 124, "#ff6250"], [66, 108, 60, "#25c79a"], [130, 108, 60, "#3f9cff"], [98, 56, 60, "#a85cf0"]] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, 48, 14); g.fill(); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.roundRect(x + 10, y + 8, w - 20, 10, 5); g.fill(); }
});
export class LabShell {
  root = new THREE.Group();
  private day = new THREE.Group(); private slp = new THREE.Group(); private wall = new THREE.Group(); private lampG!: THREE.Group; private rest = new THREE.Group();
  private win = new Dyn(512, 512); private lamp: THREE.MeshBasicMaterial; private lamp2: THREE.MeshBasicMaterial; private winM: THREE.MeshBasicMaterial;
  /** a puffy pad with a painted face */
  private pad(parent: THREE.Object3D, b: Bat, m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, lo: string, hi: string, dot: string, mark: "" | "moon" | "star" | "dots", key: string) {
    b.add(ramp(rbox(w, h, d, Math.min(0.16, d * 0.48), 6), TRS(x, y, z), lo, hi), m);
    const f = new THREE.Mesh(new THREE.ShapeGeometry(rr(w * 0.78, h * 0.78, 0.1), 10), hm("bxPadF" + key, { map: padMap(key, lo, hi, dot, mark), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    const uv = f.geometry.getAttribute("uv") as THREE.BufferAttribute, p = f.geometry.getAttribute("position"); for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / (w * 0.86) + 0.5, p.getY(i) / (h * 0.86) + 0.5);
    f.position.set(x, y, z + d / 2 + 0.002); f.receiveShadow = true; f.layers.set(NOINK); parent.add(f);
  }
  constructor() {
    const m = M(), gl = pmat("gloss", 0.3); this.root.add(this.day, this.slp); this.slp.add(this.wall, this.rest);
    this.lamp = new THREE.MeshBasicMaterial({ color: P.lamp }); this.lamp2 = this.lamp.clone();
    // ================================ the day room (local to LAB)
    this.day.position.set(...LAB);
    const b = new Bat(), bz = LAB_BACK_Z;
    b.box(m, -2.6, 0, bz - 0.1, 2.4, 3.6, bz, "#155a6a"); b.box(m, -2.7, 0, bz, -2.6, 3.6, 5, "#2b8796");
    const T = [["#1d7480", "#3fb0b0"], ["#17616f", "#2f929c"]];
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const k = (i + j) % 2; this.pad(this.day, b, m, -2.04 + i * 0.68, 1.12 + j * 0.68, bz + 0.03, 0.655, 0.655, 0.12, T[k][0], T[k][1], k ? "#7fe0d4" : "#ffd98a", k ? "dots" : "", "T" + k); }
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) b.add(sph(0.036, 0, 0, 0, 1, 1, 0.6, 14), m, TRS(-2.38 + i * 0.68, 0.78 + j * 0.68, bz + 0.07), "#ffc25a");
    // wainscot (plum) + the honey rail, the ceiling band + its round lights
    b.add(ramp(rbox(5, 0.76, 0.12, 0.05, 4), TRS(-0.1, 0.36, bz + 0.04), "#4a1f56", "#8f3f80"), m); for (let i = 0; i < 10; i++) b.add(ramp(rbox(0.4, 0.46, 0.05, 0.022, 4), TRS(-2.3 + i * 0.48, 0.38, bz + 0.1), "#6a2c6c", "#b2569a"), m);
    b.add(ramp(rbox(5, 0.09, 0.17, 0.04, 4), TRS(-0.1, 0.765, bz + 0.07), "#c9803a", "#ffd27a"), m); b.add(ramp(rbox(5, 0.13, 0.15, 0.05, 4), TRS(-0.1, 0.06, bz + 0.09), "#c9803a", "#ffd27a"), m);
    b.add(ramp(rbox(5, 0.7, 0.34, 0.09, 4), TRS(-0.1, 3.2, bz + 0.1), "#5a2a78", "#35185a"), m); b.add(ramp(rbox(5, 0.08, 0.38, 0.035, 4), TRS(-0.1, 2.85, bz + 0.1), "#c9803a", "#ffd27a"), m);
    // the window frame: a fat honey ring, a cream inner ring, a round sill with two tiny pots
    const wx = LAB_WIN_C[0] - LAB[0], wy = LAB_WIN_C[1];
    b.add(ringZ(LAB_WIN_R + 0.06, 0.062, 0, 0, 0, 64, 18), gl, TRS(wx, wy, bz + 0.14), "#ffb43a"); b.add(ringZ(LAB_WIN_R + 0.005, 0.022, 0, 0, 0, 64, 12), m, TRS(wx, wy, bz + 0.17), "#fff1d0"); b.add(cylZ(LAB_WIN_R + 0.05, 0.1, 0, 0, 0, 64), m, TRS(wx, wy, bz + 0.06), "#8a4a2a");
    // two picture discs
    for (const [x, y, r, k, c] of [[-1.06, 1.46, 0.24, "cloud", "#ff72b0"]] as [number, number, number, "cloud" | "stack", string][]) { b.add(ringZ(r, 0.034, 0, 0, 0), gl, TRS(x, y, bz + 0.13), c); const d = new THREE.Mesh(new THREE.CircleGeometry(r, 40), hm("bxPic_" + k, { map: pic(k) })); d.position.set(x, y, bz + 0.13); this.day.add(d); }
    // the lamp dome: a fat coral shade on a round wall plate, a glowing ball under it
    b.add(cylZ(0.12, 0.08, 0, 0, 0, 32), m, TRS(DOME[0], DOME[1] + 0.02, bz + 0.12), "#ffd27a");
    b.add(ramp(new THREE.SphereGeometry(0.27, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), TRS(DOME[0], DOME[1] - 0.08, DOME[2], 0, 0, 0, [1, 0.86, 0.9]), "#ff5f6a", "#ff9a7a"), gl); b.add(new THREE.TorusGeometry(0.262, 0.026, 12, 48), m, TRS(DOME[0], DOME[1] - 0.08, DOME[2], 0, Math.PI / 2, 0, [1, 0.9, 1]), "#ffd98a");
    b.build(this.day);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 20), this.lamp); ball.position.set(DOME[0], DOME[1] - 0.13, DOME[2]); this.day.add(ball);
    const flT = ctex("bxLabFloor", 1024, 1024, (g) => { g.fillStyle = "#6a2f6c"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? "#8f4488" : "#7a3878"; g.beginPath(); g.roundRect(i * 128 + 5, j * 128 + 5, 118, 118, 26); g.fill(); g.fillStyle = "rgba(255,190,220,0.16)"; g.beginPath(); g.arc(i * 128 + 64, j * 128 + 64, 26, 0, 7); g.fill(); } });
    const rug = ctex("bxRug2", 1024, 1024, (g) => { [["#c9602a", 512], ["#ffd27a", 486], ["#ffa838", 440], ["#ff7f5a", 330], ["#ffe0a0", 300], ["#ffb648", 270], ["#35b0a8", 150], ["#ffe0a0", 122]].forEach(([c, r]) => { g.fillStyle = c as string; g.beginPath(); g.arc(512, 512, r as number, 0, 7); g.fill(); }); for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283; g.fillStyle = "#fff3d0"; g.beginPath(); g.arc(512 + Math.cos(a) * 386, 512 + Math.sin(a) * 386, 15, 0, 7); g.fill(); } });
    const floor = (p: THREE.Group, x: number, z0: number, r: number, rx: number, rz: number) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(5, 5.4), hm("bxLabFl", { map: flT })); f.rotation.x = -Math.PI / 2; f.position.set(x, 0, z0 + 2.7); f.receiveShadow = true; const q = new THREE.Mesh(new THREE.CircleGeometry(r, 80), hm("bxRug2", { map: rug, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); q.rotation.x = -Math.PI / 2; q.position.set(rx, 0.008, rz); q.receiveShadow = true; p.add(f, q); };
    floor(this.day, -0.1, bz, 1.3, 0, 0.35);
    this.winM = new THREE.MeshBasicMaterial({ map: this.win.tex, color: new THREE.Color(1.12, 1.12, 1.12) }); const pw = new THREE.Mesh(new THREE.CircleGeometry(LAB_WIN_R, 64), this.winM); pw.position.set(wx, wy, bz + 0.15); this.day.add(pw);
    // ================================ the sleep corner (local to SLEEP)
    this.slp.position.set(...SLEEP);
    const w = new Bat(), S = 0.54;
    w.add(ramp(rbox(4.0, 3.5, 0.2, 0.09, 4), TRS(0, 1.75, -0.16), "#2f1a70", "#4a2a98"), m);
    const Q = [["#4a2bb0", "#7f58ea", "#ffd98a"], ["#a22a78", "#e85a9c", "#ffe2b8"], ["#1f6f98", "#3fb4c0", "#fff0c8"]] as const;
    for (let i = -3; i <= 3; i++) for (let j = 0; j < 6; j++) {
      const a = (((i + 2 * j) % 3) + 3) % 3, mk = i < 0 && j >= 3 ? 0 : ((i * 3 + j * 5) % 4 + 4) % 4; this.pad(this.wall, w, m, i * S, 0.3 + j * S, -0.02, S * 0.965, S * 0.965, 0.24, Q[a][0], Q[a][1], Q[a][2], mk === 1 ? "moon" : mk === 2 ? "star" : mk === 3 ? "dots" : "", `S${a}${mk}`);
      w.add(ramp(sph(0.05, 0, 0, 0, 1, 1, 0.6, 16), TRS((i + 0.5) * S, 0.3 + (j + 0.5) * S, 0.075), "#d9822a", "#ffd98a"), m);
    }
    w.add(ramp(rbox(4.1, 0.2, 0.36, 0.09, 4), TRS(0, 3.52, -0.04), "#c9803a", "#ffd27a"), m); w.build(this.wall); this.lampG = new THREE.Group(); this.wall.add(this.lampG); this.wall.position.z = CUSHION_Z - 0.16;
    const r = new Bat(); r.add(cylZ(0.185, 0.1, 0, 0, 0, 48), m, TRS(NIGHT_LAMP[0], NIGHT_LAMP[1], 0.22), "#8a4a2a"); r.add(ringZ(0.178, 0.03, 0, 0, 0, 56, 16), gl, TRS(NIGHT_LAMP[0], NIGHT_LAMP[1], 0.28), "#ffb43a"); r.build(this.lampG); floor(this.rest, 0, CUSHION_Z - 0.3, 1.15, 0, 0.3);
    const nl = new THREE.Mesh(new THREE.CircleGeometry(0.165, 48), this.lamp2); this.lamp2.map = ctex("bxNightMoon", 256, 256, (g) => { const q = g.createRadialGradient(110, 100, 10, 128, 128, 132); q.addColorStop(0, "#fffbe4"); q.addColorStop(0.7, "#ffe6a0"); q.addColorStop(1, "#ffb85a"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (const [x, y, k] of [[88, 96, 20], [168, 158, 27], [168, 84, 12], [92, 176, 12]]) { g.fillStyle = "rgba(240,160,80,0.5)"; g.beginPath(); g.arc(x, y, k, 0, 7); g.fill(); } }); nl.position.set(NIGHT_LAMP[0], NIGHT_LAMP[1], 0.32); this.lampG.add(nl);
  }
  update(id: number, t: number) {
    this.root.visible = id === 3 || id === 4; this.day.visible = id === 3; this.slp.visible = id === 4;
    const f = t * FPS;
    if (id === 3) { const R = roomAt(f), u = Math.round(R.u * 24) / 24; this.win.set(`w${R.mode}_${u}`, (g) => drawWin(g, R.mode, u)); this.lamp.color.set(P.lamp).multiplyScalar(R.mode === 3 ? 2.0 : R.mode === 1 ? 1.25 : 1.6); }
    const O = wallOpenAt(t), d = dimAt(t);
    this.lampG.visible = O.k < 0.8; this.wall.rotation.x = -O.k * 1.56; this.wall.position.y = -1.2 * O.gone; { const q = Math.max(0.01, 1 - smooth((t * FPS - 453) / 9)); this.rest.scale.set(q, 1, q); } this.slp.visible = id === 4 && O.gone < 0.99;
    this.lamp2.color.setScalar(1.3 - 0.5 * d + 0.03 * k1(f, [[402, 0], [410, 1]]) * Math.sin(f * 0.23));
  }
}
const HON = ["#a35a30", "#e8a052"];
/** a rounded-rect shape centred on 0 */
function rr(w: number, h: number, r: number) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
