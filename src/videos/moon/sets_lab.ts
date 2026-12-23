// OWNER: lead (sets). THE SCIENTISTS' ROOM (636 - 711): a warm clay study at night: a big round-cornered board with the live moon in its square frame over a little chalk town, a niche shelf full of books and square
// boxes, a square window with the night, a painted foot band, hanging flat lamps, a wide block table with a rug for the fox.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { landMat } from "./sets_ground";
import { ramp, bush, mixH } from "./sets_mokit";
import { rbox, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { LAB, MO_PAL as P, shotAt, moonFace, hash2, cycSin } from "./story";
import { Pen } from "../bridge/toon";
import { P2, rrect } from "./cast_mo_kit";
import { Glows } from "./lightfx_kit";
import { Moon } from "./moon";
const ZB = -2.7, BY = 2.36, BW = 2.5, BH = 1.62;
export class Lab {
  root = new THREE.Group(); private mo: THREE.Mesh; private g: Glows; private bulb = new THREE.MeshBasicMaterial({ color: "#ffd98a", fog: false });
  constructor(private moon: Moon) {
    this.root.position.set(...LAB); const b = new Bat(), n = new Bat(), L = landMat(), nm = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), wall = "#f0a878", wl = "#c9705c";
    b.add(ramp(new THREE.PlaneGeometry(12, 6, 1, 12), TRS(0, 3, ZB - 0.35), wl, wall, 0.7), L); b.add(ramp(new THREE.PlaneGeometry(12, 6, 1, 12), TRS(-4.2, 3, 0, Math.PI / 2), wl, wall, 0.7), L); b.add(ramp(new THREE.PlaneGeometry(12, 6, 1, 12), TRS(4.2, 3, 0, -Math.PI / 2), wl, wall, 0.7), L);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) b.rbox(L, 0.86, 0.1, 0.86, 0.03, TRS(-5.8 + i * 0.9, -0.05, ZB - 0.2 + j * 0.9), mixH("#d9785a", (i + j) % 2 ? "#f0a070" : "#b45a5c", 0.45 + 0.2 * hash2(i, j)));
    // the painted band + a row of diamonds
    b.box(L, -4.3, 0, ZB - 0.34, 4.3, 0.95, ZB - 0.28, "#1fa7a0"); b.box(L, -4.3, 0.98, ZB - 0.34, 4.3, 1.05, ZB - 0.27, "#ffe7bd"); for (let i = 0; i < 24; i++) b.box(L, -0.11, -0.11, 0, 0.11, 0.11, 0.03, i % 2 ? "#ffc637" : "#ff7a62", TRS(-4 + i * 0.35, 0.72, ZB - 0.28, 0, 0, Math.PI / 4));
    b.box(L, -4.3, 3.42, ZB - 0.34, 4.3, 3.86, ZB - 0.27, "#1fa7a0"); b.box(L, -4.3, 3.88, ZB - 0.34, 4.3, 3.95, ZB - 0.26, "#ffe7bd"); b.box(L, -4.3, 3.33, ZB - 0.34, 4.3, 3.4, ZB - 0.26, "#ffe7bd"); for (let i = 0; i < 24; i++) b.box(L, -0.12, -0.12, 0, 0.12, 0.12, 0.03, i % 2 ? "#ffc637" : "#ff7a62", TRS(-4 + i * 0.35, 3.64, ZB - 0.27, 0, 0, Math.PI / 4));
    // painted steps + diamonds on the table's front
    for (let i = 0; i < 7; i++) { const x = -0.72 + i * 0.24; b.box(L, -0.075, -0.075, 0, 0.075, 0.075, 0.012, i % 2 ? "#ffc637" : "#ffe7bd", TRS(x, 0.47, -0.595, 0, 0, Math.PI / 4)); } b.box(L, -0.84, 0.3, -0.6, 0.84, 0.335, -0.582, "#ffe7bd"); b.box(L, -0.84, 0.02, -0.6, 0.84, 0.26, -0.585, "#1fa7a0"); for (let i = 0; i < 9; i++) b.box(L, -0.8 + i * 0.19, 0.02, -0.59, -0.72 + i * 0.19, 0.12, -0.572, "#ffe7bd");
    // THE BOARD
    b.rbox(L, BW + 0.24, BH + 0.24, 0.16, 0.12, TRS(0, BY, ZB - 0.16), "#a9603c", 4); b.rbox(L, BW + 0.1, BH + 0.1, 0.18, 0.1, TRS(0, BY, ZB - 0.145), "#ffd39a", 4);
    const bt = canvasTex("moBoard", 1024, 664, (g) => { const p = new Pen(g); const q = g.createLinearGradient(0, 0, 0, 664); q.addColorStop(0, "#1c2a7c"); q.addColorStop(0.6, "#3a3aa8"); q.addColorStop(1, "#8a4aa8"); g.fillStyle = q; g.beginPath(); rrect(0, 0, 1024, 664, 60, 10).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); g.lineCap = "round"; g.lineJoin = "round"; for (let i = 0; i < 70; i++) { const x = 30 + 964 * hash2(i, 1), y = 30 + 420 * hash2(i, 2); p.dot(x, y, 2 + 4 * Math.pow(hash2(i, 3), 3), "#fff2d0"); }
      // a chalk town at the foot, dotted arcs on both sides
      const T: P2[] = [[0, 664]]; let x = 0, i = 0; while (x < 1024) { const w = 62 + 46 * hash2(i, 8), h = 40 + 66 * hash2(i, 9); T.push([x, 664 - h], [x + w, 664 - h]); x += w; i++; } T.push([1024, 664]); p.poly(T, "#2a1f6a", 0); p.stroke(T.slice(1, -1), 7, "#ffe7bd"); x = 0; i = 0; while (x < 1024) { const w = 62 + 46 * hash2(i, 8), h = 40 + 66 * hash2(i, 9); if (h > 60) p.poly(rrect(x + w / 2 - 11, 664 - h + 20, x + w / 2 + 11, 664 - h + 44, 4), "#ffd23a", 0); x += w; i++; } for (const sd of [-1, 1]) for (let k = 0; k < 8; k++) p.dot(512 + sd * (300 + 22 * k - 1.4 * k * k), 190 + 34 * k, 6, "#ffb0a0"); });
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: bt, fog: false, transparent: true })); bm.position.set(0, BY, ZB - 0.045); bm.layers.set(NOINK); bm.frustumCulled = false; bm.renderOrder = 1; this.root.add(bm);
    this.mo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false })); this.mo.layers.set(NOINK); this.mo.frustumCulled = false; this.mo.renderOrder = 2; this.root.add(this.mo);
    // THE SHELVES left + right: books + square boxes, a cushion plant
    for (const sd of [-1, 1]) for (const y of [1.55, 2.32, 3.06]) { b.rbox(L, 1.5, 0.09, 0.42, 0.03, TRS(sd * 2.25, y, ZB - 0.12), "#a9603c"); let x = -0.66, k = 0; while (x < 0.58) { const i = k + y * 7 + sd * 3, w = 0.07 + 0.06 * hash2(i, 1), h = 0.34 + 0.2 * hash2(i, 2), q = hash2(i, 3); if (q > 0.84 && x < 0.3) { b.rbox(L, 0.3, 0.26, 0.28, 0.04, TRS(sd * 2.25 + x + 0.16, y + 0.17, ZB - 0.12, 0.1), RUGC[k % 5]); b.box(L, sd * 2.25 + x + 0.03, y + 0.15, ZB + 0.03, sd * 2.25 + x + 0.29, y + 0.2, ZB + 0.035, "#ffe7bd"); x += 0.35; } else { b.rbox(L, w, h, 0.28, 0.012, TRS(sd * 2.25 + x + w / 2, y + 0.045 + h / 2, ZB - 0.12), RUGC[Math.floor(hash2(i, 5) * 6)]); b.box(L, sd * 2.25 + x + 0.012, y + 0.045 + h * 0.7, ZB + 0.015, sd * 2.25 + x + w - 0.012, y + 0.045 + h * 0.78, ZB + 0.024, "#ffe7bd"); x += w + 0.012; } k++; } }
    bush(b, L, -2.62, 3.12, ZB - 0.08, 0.3, P.bushDk, P.bushHi); bush(b, L, 1.75, 2.38, ZB - 0.02, 0.24, P.bushDk, P.bushHi, "#ff7fa6", b, L);
    // the block table of the fox (wide, low) + its rug
    b.add(ramp(rbox(1.7, 0.82, 0.86, 0.1, 4), TRS(0, 0.27, -1.02), "#8f4a50", "#e8825a"), L); b.rbox(L, 1.84, 0.09, 0.98, 0.04, TRS(0, 0.665, -1.02), "#fbe3bf"); b.rbox(L, 0.86, 0.03, 0.9, 0.012, TRS(0, 0.712, -1.0), "#1fa7a0"); for (const q of [-0.28, 0, 0.28]) b.box(L, q - 0.05, 0.725, -1.44, q + 0.05, 0.733, -0.56, "#ffe7bd");
    for (const [x, w, c, y] of [[-0.66, 0.36, "#ff7a62", 0.71], [-0.64, 0.32, "#5a6fd8", 0.79], [-0.67, 0.28, "#ffc637", 0.86]] as [number, number, string, number][]) b.rbox(L, w, 0.075, 0.42, 0.015, TRS(x, y + 0.037, -1.0, 0.12 * (y * 10 % 1)), c);
    // two flat hanging lamps
    for (const x of [-1.55, 1.55]) { b.rbox(L, 0.7, 0.12, 0.7, 0.05, TRS(x, 3.62, -1.9), "#ffc637"); n.box(this.bulb, x - 0.22, 3.5, -2.12, x + 0.22, 3.56, -1.68); b.box(L, x - 0.012, 3.68, -1.912, x + 0.012, 6, -1.888, "#5a3040"); }
    b.build(this.root, true); n.build(this.root, false, NOINK); void nm; this.g = new Glows(this.root, [...[-1.55, 1.55].map((x) => ({ p: new THREE.Vector3(LAB[0] + x, 3.46, -1.9), s: 2.6 })), { p: new THREE.Vector3(LAB[0], BY + 0.06, ZB + 0.02), s: 2.1 }], 0.4, true);
  }
  update(f: number) {
    const on = shotAt(f).place === "lab"; this.root.visible = on; if (!on) return; const o = moonFace(f), t = this.moon.heroTex(f), m = this.mo.material as THREE.MeshBasicMaterial; if (m.map !== t) { m.map = t; m.needsUpdate = true; } const s = 1.12 / 0.88, bob = 0.012 * Math.sin((f - 636) * 0.35); this.mo.position.set(0, BY + 0.14 + bob, ZB - 0.02); this.mo.scale.set(s * (1 - 0.7 * o.sq), s * (1 + o.sq), 1);
    const w = new THREE.Color("#ffb45a"); [0, 1].forEach((i) => this.g.col(i, w, 0.5 * (1 + 0.04 * cycSin(f, 1, i * 0.4)))); this.g.col(2, new THREE.Color("#ffc870"), 0.42); this.g.commit(true);
  }
}
const RUGC = ["#ff7a62", "#1fa7a0", "#ffc637", "#9a70fa", "#5a6fd8", "#f3b98a"];
