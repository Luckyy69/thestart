// OWNER: lead (sets). THE WESTERN STREET at sunset: broad flat house fronts in strong colours, stepped false fronts, wooden steps, big flaps instead of shutters, square signs without words. The lower street (sand) ends at a calm yellow wall, the upper street = a deck of broad boards; the low sun
// stands over its far end. Here live THE SHEET with its giant shadow, the heroic painting, the doctor's rolling cabinet, the magnifying panel and THE STREET FULL OF SHEETS.
import * as THREE from "three";
import { Bat, TRS } from "./pc_bat";
import { cleanMat, texMat, sheetMat, PAP } from "./pc_mat";
import { canvasTex, Dyn, cylZ } from "./pc_pkit";
import { blk } from "./pc_blk";
import { mixH } from "./pc_skit";
import { outline } from "./pc_line";
import { NOINK } from "../bridge/ink";
import { Pen } from "../bridge/toon";
import { Sheet3, SheetGeo, sheetTex } from "./pc_sheet";
import { sitState, drawFigure, FLAT } from "./pc_body";
import { actAt } from "./pc_act";
import { DECK, HX, WALL_Z, FAR_Z, MX, MZ, PZ, SHEET, ARMY, CAB, paperAt, glowAt, armyAt, rollCab, magAt, shutAt, quakeAt } from "./story";
type Two = [string, string];
const C = cleanMat;
/** one house front that looks along dir (+1 = towards + x, the left row): z0 < z1, foot y0, height h, a stepped top */
type House = { z0: number; z1: number; h: number; c: Two; trim: string; wins: { z: number; y: number; i: number }[]; door?: number; sign?: number };
const TER: Two = ["#c8452a", "#f0703c"], TUR: Two = ["#0f8a94", "#2cc0b8"], MUS: Two = ["#e09a1c", "#ffc93c"], PLU: Two = ["#7a2a7e", "#a84a96"], CRE = "#fff0cc";
const LEFT: House[] = [
  { z0: -2.35, z1: 0.72, h: 3.5, c: TUR, trim: "#ffd45a", wins: [{ z: -0.15, y: 2.02, i: 0 }, { z: -1.5, y: 2.02, i: 1 }] },
  { z0: -5.55, z1: -2.45, h: 3.95, c: MUS, trim: "#e8443a", wins: [{ z: -3.05, y: 2.12, i: 2 }, { z: -4.0, y: 2.12, i: 3 }, { z: -4.95, y: 2.12, i: 4 }] },
  { z0: -9.0, z1: -5.65, h: 4.1, c: TER, trim: "#ffd45a", wins: [] },
];
const RIGHT: House[] = [
  { z0: -2.0, z1: 0.2, h: 3.2, c: MUS, trim: "#e8443a", wins: [{ z: -0.9, y: 1.95, i: 0 }], door: -1.6 }, { z0: -5.3, z1: -2.9, h: 3.5, c: TER, trim: "#ffd45a", wins: [{ z: -4.1, y: 2.0, i: 2 }] }, { z0: -8.9, z1: -6.1, h: 3.3, c: TUR, trim: "#ffd45a", wins: [{ z: -7.4, y: 1.95, i: 4 }] },
];
const UPL: House[] = [{ z0: 1.2, z1: 4.4, h: 3.0, c: TER, trim: "#ffd45a", wins: [{ z: 2.8, y: 1.85, i: 1 }] }, { z0: 4.6, z1: 8.2, h: 3.5, c: MUS, trim: "#e8443a", wins: [{ z: 6.4, y: 2.0, i: 3 }] }, { z0: 8.5, z1: 12.6, h: 3.0, c: TUR, trim: "#ffd45a", wins: [] }];
const UPR: House[] = [{ z0: 1.2, z1: 4.0, h: 3.3, c: TUR, trim: "#ffd45a", wins: [{ z: 2.6, y: 1.95, i: 1 }] }, { z0: 4.4, z1: 7.8, h: 2.9, c: PLU, trim: "#ffd45a", wins: [{ z: 6.1, y: 1.75, i: 3 }] }, { z0: 8.2, z1: 12.6, h: 3.3, c: TER, trim: "#ffd45a", wins: [] }];
type Flap = { g: THREE.Group; i: number; dir: number };
/** THE HEROIC PAINTING: BEAN in his proudest pose against one gigantic sheet */
const heroTex = () => canvasTex("pcHero", 1400, 900, (g) => {
  const W = 1400, H = 900, q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#1f8fb0"); q.addColorStop(0.5, "#ffd45a"); q.addColorStop(1, "#ff8a3a"); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,244,190,0.42)"; for (let i = 0; i < 9; i++) { const a = -Math.PI + (i * Math.PI) / 8 - 0.09; g.beginPath(); g.moveTo(560, 660); g.lineTo(560 + Math.cos(a) * 1500, 660 + Math.sin(a) * 1500); g.lineTo(560 + Math.cos(a + 0.18) * 1500, 660 + Math.sin(a + 0.18) * 1500); g.fill(); }
  g.fillStyle = "#7a2a7e"; g.beginPath(); g.moveTo(0, 690); g.lineTo(430, 640); g.lineTo(900, 640); g.lineTo(1400, 700); g.lineTo(1400, 900); g.lineTo(0, 900); g.fill(); g.fillStyle = "#4a1a5e"; g.fillRect(0, 810, W, 90);
  // the enemy
  g.save(); g.translate(1090, 770); g.rotate(0.05); g.fillStyle = "rgba(60,16,80,0.5)"; g.beginPath(); g.moveTo(-170, 0); g.lineTo(-520, 60); g.lineTo(-120, 70); g.lineTo(170, 0); g.fill(); g.lineJoin = "round"; g.lineWidth = 13; g.strokeStyle = "#1c1433"; g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(-170, 0); g.lineTo(-170, -500); g.lineTo(80, -500); g.lineTo(170, -410); g.lineTo(170, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#58a8e0"; g.beginPath(); g.moveTo(80, -500); g.lineTo(80, -410); g.lineTo(170, -410); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#a8d4f4"; for (let i = 0; i < 4; i++) g.fillRect(-115, -340 + i * 78, 230, 15); g.restore();
  // the hero
  const o = { ...actAt("bean", 10 / 30), hop: 0, sq: 0.03, lean: -0.05, turn: 0.5, tilt: 0.02, pitch: -0.2, lidL: 0.25, lidR: 0.25, look: [0.8, -0.1] as [number, number], brow: -4, bL: 0, bR: 0, mouth: "smile" as const, mk: 0.7, eyeK: 0, wet: 0, worry: 0, hatY: 0, hatR: -0.05, hl: 0, hy: 0, aR: [0.02, 0.02] as [number, number], aL: [0.02, 0.02] as [number, number], plaster: 0, blush: 0.6 };
  g.save(); g.translate(420, 842); g.scale(1.02, 1.02); g.translate(-300, -975); const p = new Pen(g); drawFigure(p, { ...sitState("bean", 1, 10, o, FLAT, -0.6, "#ffe08a"), dim: 0 }); g.restore();
});
/** the calm sand: a few very big soft fields */
const sandTex = () => canvasTex("pcSand", 1024, 1024, (g) => { g.fillStyle = "#f4b45c"; g.fillRect(0, 0, 1024, 1024); for (const [x, y, r, c, a] of [[200, 260, 300, "#ffcf7a", 0.7], [760, 180, 260, "#e89a48", 0.5], [640, 700, 340, "#ffcf7a", 0.6], [180, 820, 260, "#e89a48", 0.45]] as [number, number, number, string, number][]) { const q = g.createRadialGradient(x, y, 0, x, y, r), k = parseInt(c.slice(1), 16), s = `${(k >> 16) & 255},${(k >> 8) & 255},${k & 255}`; q.addColorStop(0, `rgba(${s},${a})`); q.addColorStop(1, `rgba(${s},0)`); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024); } });
/** broad boards across the street */
const deckTex = () => canvasTex("pcDeck", 512, 1024, (g) => { const c = ["#d8803c", "#e08c46", "#d07634", "#dc8840"]; for (let i = 0; i < 4; i++) { g.fillStyle = c[i]; g.fillRect(0, i * 256, 512, 256); g.fillStyle = "rgba(255,214,140,0.35)"; g.fillRect(0, i * 256 + 9, 512, 20); g.fillStyle = "#5a2418"; g.fillRect(0, i * 256 - 5, 512, 11); } g.fillStyle = "#5a2418"; g.fillRect(0, 1018, 512, 6); }, true);
export class Street {
  root = new THREE.Group(); private town = new THREE.Group(); private left = new THREE.Group(); private right = new THREE.Group(); private flaps: Flap[] = []; private sheet: Sheet3; private cab = new THREE.Group(); private pan = new THREE.Group(); private glass: Dyn; private glassM: THREE.MeshBasicMaterial; private army: THREE.InstancedMesh; private aGeo: SheetGeo; private M = new THREE.Matrix4();
  constructor() {
    const R = this.root; R.add(this.town); this.town.add(this.left, this.right);
    // ---- the ground
    const gd = new THREE.PlaneGeometry(2 * HX + 4, DECK.z - WALL_Z, 6, 10); gd.rotateX(-Math.PI / 2); gd.translate(0, 0, (DECK.z + WALL_Z) / 2); const gm = new THREE.Mesh(gd, texMat(sandTex())); gm.receiveShadow = true; R.add(gm);
    const dk = new THREE.PlaneGeometry(2 * HX, FAR_Z + 12 - DECK.z, 4, 24), uv = dk.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * ((FAR_Z + 12 - DECK.z) / 3.2)); dk.rotateX(-Math.PI / 2); dk.translate(0, DECK.y, (FAR_Z + 12 + DECK.z) / 2); const dm = new THREE.Mesh(dk, texMat(deckTex())); dm.receiveShadow = true; R.add(dm);
    { const b = new Bat(); blk(b, -HX, HX, 0, DECK.y - 0.085, DECK.z + 0.05, DECK.z + 0.3, ["#8e3a26", "#b45430"], 0.01); blk(b, -HX, HX, DECK.y - 0.1, DECK.y + 0.002, DECK.z - 0.02, DECK.z + 0.3, ["#d07634", "#f0a050"], 0.02); outline(b.build(R, false), 0.004); }   // (it throws no shadow: the ground belongs to the shadows of the sheets)
    // ---- the houses
    for (const [list, dir, y0, G] of [[LEFT, 1, 0, this.left], [RIGHT, -1, 0, this.right], [UPL, 1, DECK.y, this.left], [UPR, -1, DECK.y, this.right]] as [House[], number, number, THREE.Group][]) for (const h of list) this.house(G, h, dir, y0);
    // ---- the calm yellow wall at the end of the lower street (the giant shadow falls on it)
    { const b = new Bat(), z = WALL_Z; blk(b, -5.2, 5.2, 0, 4.9, z - 0.6, z, ["#f0a838", "#ffd76a"], 0.02); blk(b, -2.7, 2.7, 4.85, 5.7, z - 0.5, z - 0.02, ["#ffcf5a", "#ffdf7e"], 0.02); blk(b, -5.3, 5.3, 4.72, 4.95, z - 0.3, z + 0.14, "#e8443a", 0.03); blk(b, -2.85, 2.85, 5.62, 5.82, z - 0.3, z + 0.14, "#e8443a", 0.03); outline(b.build(this.town, true), 0.006); }
    // ---- far away: one low flat band of mountains; the sun stands right over the end of the boards
    { const f = new Bat(); for (const [x0, x1, y, zz, c] of [[-60, -7.2, 3.6, 62, "#b04a86"], [-60, -11, 6.0, 64, "#c45c88"], [7.2, 60, 3.2, 62, "#b04a86"], [12, 60, 6.8, 64, "#c45c88"]] as [number, number, number, number, string][]) blk(f, x0, x1, -1, y, zz, zz + 2, [c, mixH(c, "#ffb060", 0.4)], 0.02); f.build(R, false, NOINK); }
    // ---- the painting on the terracotta house
    { const b = new Bat(), x = -HX, w = 0.66, y0 = 1.8, y1 = 2.65; blk(b, x - 0.02, x + 0.07, y0 - 0.09, y1 + 0.09, PZ - w - 0.09, PZ + w + 0.09, "#ffd45a", 0.03); outline(b.build(this.left, true), 0.006); const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * w, y1 - y0), texMat(heroTex(), 0.1)); m.rotation.y = Math.PI / 2; m.position.set(x + 0.075, (y0 + y1) / 2, PZ); m.layers.set(NOINK); m.receiveShadow = true; this.left.add(m); }
    this.sheet = new Sheet3(R, SHEET.w, SHEET.h, SHEET.c);
    this.cabinet(); this.glass = new Dyn(984, 756); this.glassM = new THREE.MeshBasicMaterial({ map: this.glass.tex, fog: false }); this.panel();
    this.aGeo = new SheetGeo(SHEET.w, SHEET.h, SHEET.c); this.army = new THREE.InstancedMesh(this.aGeo.geo, sheetMat(sheetTex()), ARMY.rows * ARMY.cols); this.army.castShadow = true; this.army.frustumCulled = false; this.army.layers.set(NOINK); R.add(this.army);
  }
  private house(G: THREE.Object3D, h: House, dir: number, y0: number) {
    const b = new Bat(), x = -dir * HX, bx = (a0: number, a1: number, y: number, yy: number, z0: number, z1: number, c: Two | string, r = 0.02) => blk(b, x + dir * a0, x + dir * a1, y0 + y, y0 + yy, z0, z1, c, r), w = h.z1 - h.z0, m = (h.z0 + h.z1) / 2;
    bx(-1.6, 0, 0, h.h, h.z0, h.z1, h.c); bx(-0.35, 0.0, h.h - 0.05, h.h + 0.55, m - w * 0.3, m + w * 0.3, [h.c[1], mixH(h.c[1], "#ffffff", 0.12)]); bx(-0.4, 0.1, h.h - 0.14, h.h + 0.02, h.z0 - 0.02, h.z1 + 0.02, h.trim, 0.03); bx(-0.4, 0.1, h.h + 0.5, h.h + 0.64, m - w * 0.3 - 0.07, m + w * 0.3 + 0.07, h.trim, 0.03);
    // the wooden step in front, one plinth board
    bx(0, 0.62, 0, 0.17, h.z0 + 0.06, h.z1 - 0.06, ["#a8482a", "#e08c46"], 0.02); bx(0, 0.05, 0.17, 0.5, h.z0, h.z1, mixH(h.c[0], "#3a1450", 0.3), 0.01);
    if (h.sign !== undefined) bx(0, 0.06, 2.6, 3.1, h.sign - 0.25, h.sign + 0.25, CRE);
    if (h.door !== undefined) bx(-0.02, 0.04, 0.17, 1.6, h.door - 0.34, h.door + 0.34, ["#4a1a5e", "#6a2a78"]);
    for (const q of h.wins) { const wz = 0.36, wh = 0.72; bx(0, 0.05, q.y - 0.07, q.y + wh + 0.07, q.z - wz - 0.07, q.z + wz + 0.07, CRE, 0.02); bx(0.02, 0.056, q.y, q.y + wh, q.z - wz, q.z + wz, ["#3a1a66", "#54288a"], 0.01);
      const g = new THREE.Group(), f = new Bat(); blk(f, 0, dir * 0.05, -wh - 0.03, 0.02, -wz - 0.03, wz + 0.03, [mixH(h.trim, "#7a1a4a", 0.12), h.trim], 0.018); blk(f, dir * 0.04, dir * 0.07, -wh * 0.62, -wh * 0.38, -wz + 0.06, wz - 0.06, mixH(h.trim, "#7a1a4a", 0.35), 0.01); outline(f.build(g, true), 0.004); g.position.set(x + dir * 0.06, y0 + q.y + wh + 0.02, q.z); G.add(g); this.flaps.push({ g, i: q.i, dir }); }
    outline(b.build(G, true), 0.005);
  }
  /** THE FIRST-AID CABINET: as big as a wardrobe, one square plaster on it, four broad wheels, a step for the doctor (its origin = the doctor's feet) */
  private cabinet() {
    const b = new Bat(), w = CAB.w / 2, x0 = -0.95, x1 = -0.42; blk(b, x0, x1, 0.12, CAB.h, -w, w, ["#cfe0f4", "#ffffff"], 0.05, C(), 4); blk(b, x0 - 0.04, x1 + 0.05, CAB.h - 0.04, CAB.h + 0.1, -w - 0.05, w + 0.05, "#3cc4a4", 0.03); blk(b, x0, 0.34, 0.1, 0.19, -w, w, ["#1f8a7a", "#3cc4a4"], 0.02); blk(b, x1, x1 + 0.03, 0.34, 1.5, -w + 0.08, -0.03, ["#e4eefa", "#ffffff"], 0.02); blk(b, x1, x1 + 0.03, 0.34, 1.5, 0.03, w - 0.08, ["#e4eefa", "#ffffff"], 0.02);
    blk(b, x1, x1 + 0.05, 1.68, 2.1, -0.21, 0.21, "#ffe4c8", 0.05, C(), 4); blk(b, x1 + 0.04, x1 + 0.065, 1.79, 1.99, -0.1, 0.1, "#ff8a7a", 0.02); for (const z of [-w + 0.17, w - 0.17]) b.add(cylZ(0.1, 0.09, 0, 0, 0, 40), C(), TRS(0.35, 0.1, z, Math.PI / 2), "#4a2a86"); outline(b.build(this.cab, true), 0.004); this.root.add(this.cab);
  }
  /** THE MAGNIFYING PANEL: one square glass in a broad frame on a broad foot; it stands by itself */
  private panel() {
    const b = new Bat(), w = 0.52; blk(b, -0.09, 0.0, 0.0, 1.035, -w, w, ["#147a72", "#2fc4a8"], 0.05, C(), 4); blk(b, -0.2, 0.1, 0.0, 0.13, -w - 0.05, w + 0.05, ["#0f5f66", "#1f9c92"], 0.03, C(), 3); outline(b.build(this.pan, true), 0.004);
    const y = 0.655, gw = 0.86, gh = 0.66; const fr = new THREE.Mesh(new THREE.PlaneGeometry(gw + 0.035, gh + 0.035), new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false })), gl = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), this.glassM); for (const [m, d] of [[fr, 0.004], [gl, 0.008]] as [THREE.Mesh, number][]) { m.rotation.y = Math.PI / 2; m.position.set(d, y, 0); m.layers.set(NOINK); this.pan.add(m); } this.root.add(this.pan); this.pan.position.set(MX + 0.62, 0, MZ);
  }
  private drawGlass(f: number, dusk: boolean) {
    const W = 984, H = 756, a = magAt(f);
    const z = Math.max(0.5, a.z), zk = Math.round(z * 50) / 50, d = Math.round(a.drop * 40) / 40, cloth = (g: CanvasRenderingContext2D) => {
      g.fillStyle = "#1499a8"; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, H / 2); g.scale(zk, zk); // the sleeve: a row of squares, then only its broad weave
      g.fillStyle = "#118695"; for (let i = -10; i <= 10; i++) g.fillRect(i * 92 - 23, -900, 46, 1800); g.fillStyle = "rgba(120,240,230,0.28)"; for (let i = -10; i <= 10; i++) g.fillRect(i * 92 + 27, -900, 7, 1800);
      g.fillStyle = "#0a4a72"; g.fillRect(-900, 118, 1800, 190); for (let i = -4; i <= 4; i++) { g.fillStyle = i % 2 ? "#ff7a4a" : "#ffd23c"; g.strokeStyle = "#1c1433"; g.lineWidth = 7; g.beginPath(); g.roundRect(i * 190 - 58, 154, 116, 116, 10); g.fill(); g.stroke(); }
      g.strokeStyle = "#1c1433"; g.lineCap = "round"; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-7, 2.2); g.lineTo(7, -2.2); g.stroke(); g.restore();
      if (a.on) { const u = d, y = -90 + (H / 2 + 90) * u, s = 40, r = (1 - u) * 1.4; g.save(); g.translate(W / 2 + 60 * Math.sin(u * 5) * (1 - u), y); g.rotate(-0.3 + r); g.lineWidth = 9; g.strokeStyle = "#1c1433"; g.fillStyle = "#fff0dc"; g.beginPath(); g.roundRect(-s, -s, 2 * s, 2 * s, 14); g.fill(); g.stroke(); g.fillStyle = "#ffb0a0"; g.fillRect(-s * 0.42, -s * 0.42, s * 0.84, s * 0.84); g.restore(); }
      g.fillStyle = "rgba(255,255,255,0.2)"; g.beginPath(); g.moveTo(60, 0); g.lineTo(230, 0); g.lineTo(0, 330); g.lineTo(0, 86); g.fill(); g.beginPath(); g.moveTo(290, 0); g.lineTo(340, 0); g.lineTo(0, 486); g.lineTo(0, 414); g.fill(); }; if (!dusk) { this.glass.set(`m${zk}|${d}|${a.on}`, cloth); return; }
    const k = Math.round(a.glow * 12) / 12, zz = Math.round(a.in * 60) / 60; this.glass.set(`d${k}|${zz}`, (g) => { // far inside something begins to glow: row upon row of little lamps
      cloth(g); g.fillStyle = "rgba(14,16,80,0.5)"; g.fillRect(0, 0, W, H); if (k < 0.01) return; g.save(); g.globalAlpha = k; g.translate(W / 2, H * 0.5); g.scale(zz, zz); g.translate(-W / 2, -H * 0.5); const q = g.createRadialGradient(W / 2, H * 0.55, 20, W / 2, H * 0.55, 620); q.addColorStop(0, "#8a3ad0"); q.addColorStop(1, "#2a1766"); g.fillStyle = q; g.fillRect(0, 0, W, H); for (let j = 0; j < 7; j++) { const s = 66 + j * 16, y = 150 + j * 74 + j * j * 5.4, n = Math.ceil(W / s / 2) + 1; for (let i = -n; i <= n; i++) { const x = W / 2 + i * s * 1.16 + (j % 2 ? s * 0.58 : 0); g.fillStyle = ["#3f56d8", "#6a48d8", "#2f86d0"][(i + j + 60) % 3]; g.strokeStyle = "#140a34"; g.lineWidth = 6; g.beginPath(); g.roundRect(x - s / 2, y - s / 2, s, s, s * 0.14); g.fill(); g.stroke(); g.fillStyle = "#ff9a4a"; g.beginPath(); g.roundRect(x - s * 0.2, y - s * 0.72, s * 0.4, s * 0.26, 5); g.fill(); g.stroke(); g.lineCap = "round"; g.lineWidth = 5; for (const e of [-0.2, 0.2]) { g.beginPath(); g.arc(x + e * s, y - s * 0.04, s * 0.12, 0.3, Math.PI - 0.3); g.stroke(); } } } g.restore(); });
  }
  update(id: number, f: number) {
    this.town.position.x = quakeAt(f); this.left.visible = id !== 22; this.right.visible = id < 4 || (id > 7 && id !== 9);
    for (const q of this.flaps) q.g.rotation.z = q.dir * 1.32 * (1 - shutAt(f, q.i));
    // the sheet + its giant shadow
    const s = paperAt(f), l = glowAt(f); this.sheet.g.visible = s.on; if (s.on) { this.sheet.g.position.set(...s.p); this.sheet.g.rotation.set(0, s.yaw, s.roll, "YXZ"); this.sheet.s.pose((v) => s.lean + s.bend * Math.pow(v, 1.4)); }
    PAP.uPl.value.set(...l.l, s.on ? l.k : 0); PAP.uPb.value.set(...s.p); { const a = s.lean + 0.6 * s.bend, c = Math.cos(s.yaw), n = Math.sin(s.yaw), U = new THREE.Vector3(c, 0, -n), B = new THREE.Vector3(-n, 0, -c), V = new THREE.Vector3(0, Math.cos(a), 0).addScaledVector(B, Math.sin(a)), cr = Math.cos(s.roll), sr = Math.sin(s.roll); PAP.uPu.value.copy(U).multiplyScalar(cr).addScaledVector(V, sr); PAP.uPv.value.copy(V).multiplyScalar(cr).addScaledVector(U, -sr); } PAP.uPs.value.set(SHEET.w, SHEET.h, SHEET.c);
    // the doctor's things
    const doc = id === 6 || id === 7 || id === 9, rc = rollCab(f); this.cab.visible = doc; this.cab.position.set(MX, 0, MZ - 0.42 - rc.d); this.cab.rotation.x = rc.tip; this.pan.visible = id === 7 || id === 9; if (this.pan.visible) { this.drawGlass(f, id === 9); this.glassM.color.setScalar(id === 9 ? 0.8 + 0.5 * magAt(f).glow : 1.05); }
    // the street full of sheets
    const a = armyAt(f); this.army.visible = a.on && id === 24; if (this.army.visible) { this.aGeo.pose((v) => -a.lean - a.bend * v * v); let i = 0; for (let r = 0; r < ARMY.rows; r++) for (let c = 0; c < ARMY.cols; c++) { this.M.makeScale(ARMY.s, ARMY.s, ARMY.s); this.M.setPosition(ARMY.x(r, c), 0.004 + a.hop + a.up, ARMY.z(r) + a.step + a.hop * 0.6); this.army.setMatrixAt(i++, this.M); } this.army.instanceMatrix.needsUpdate = true; }
  }
}
