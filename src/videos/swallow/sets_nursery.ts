// OWNER: agent a (sets). THE NURSERY (local to NURSERY, sets_layout NURSERYD; shots 4 "dusk" -> "nursery" 572-586 (THE TURN), 6 "meme").
//   A cosy closed room (walls + ceiling cast into the world sun's shadow map, so the ONLY sunlight is what comes through THE WINDOW):
//   honey floorboards, a soft round rug, cream wallpaper with little blue clouds + gold stars (drawn), white skirting, the back wall with
//   THE WINDOW at WINDOW_L (a white frame, a cross of glazing bars: they print into the shaft), a sunset garden + rooftops + the low sun
//   beyond (MeshBasic: always glowing, sharp), THE CURTAINS: heavy blue velvet, live-pleated geometry rebuilt from curtainAt() every frame
//   (inner edges EXACTLY at edgeL / edgeR at mid-height, z wall + 0.12): SHUT until 571 (a thin gold slit of sunset between them), FLUNG
//   571-578 (bunching into deep folds at the sides + a damped hem swing), and they CAST into the shadow map, so the shaft is born by the
//   fling itself. The crib screen-right (white bars, the FRONT side dropped low so the bars never cross baby BEAN's face in C4crib /
//   C6meme; mattress, pillow, star blanket), the MOBILE (clouds, a moon, a sun, a star: turning, period 130), a toy train circling its
//   oval track on the rug (period 208), a chest of drawers + an OFF lamp, a toy shelf (blocks without letters, a ball), a rocking horse,
//   a dust-bunny under the crib (breathing, period 52). Top-left of every framing = plain wall / ceiling. Camera space z > 1.0 empty.
import * as THREE from "three";
import { NURSERY, SW_PAL, curtainAt } from "./story";
import { NURSERYD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { TAU, INK } from "./sets_cut";

const D = NURSERYD, WZ = D.wallZ, WX = D.win[0], WY = D.win[1], HW = D.winW / 2, HH = D.winH / 2;
const RX0 = -2.05, RX1 = 2.3, CEIL = 2.9, FRONT = 0.9, WT = 0.12;
const CR = { x: D.crib[0], z: D.crib[2], hx: 0.5, hz: 0.31 };
const CUR = { top: WY + HH + 0.2, bot: 0.6, z: WZ + 0.12, nx: 36, ny: 14, folds: 7 };

// ---------------------------------------------------------------- painted textures
const wallTex = () => ctex("swNurWall", 512, 512, (g, r) => {
  g.fillStyle = "#fff0d8"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,226,190,0.6)"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 22, 512);
  const cloud = (x: number, y: number, s: number) => { g.fillStyle = "#cfe6f8"; for (const [dx, dy, rr] of [[-14, 0, 12], [0, -6, 16], [16, 0, 11]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, rr * s, 0, TAU); g.fill(); } g.fillRect(x - 14 * s, y, 30 * s, 10 * s); };
  const star = (x: number, y: number, s: number) => { g.fillStyle = "#ffd36a"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * TAU) / 10 - Math.PI / 2, rr = (k % 2 ? 5 : 12) * s; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.fill(); };
  for (const [x, y] of [[80, 90], [340, 60], [210, 260], [450, 330], [100, 420]]) cloud(x, y, 1.6);
  for (const [x, y] of [[250, 120], [430, 180], [50, 270], [330, 450], [180, 380]]) star(x, y, 1.1);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "120,80,60"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
const floorTex = () => ctex("swNurFloor", 1024, 1024, (g, r) => {
  const PW = 1024 / 10;
  for (let i = 0; i < 10; i++) {
    const base = ["#d8a060", "#cc945a", "#e0aa6a", "#d29a5c"][i % 4];
    let y = -r() * 400; while (y < 1024) { const L = 300 + 300 * r(); g.fillStyle = base; g.fillRect(i * PW, y, PW, L); g.fillStyle = "rgba(90,50,20,0.5)"; g.fillRect(i * PW, y, PW, 3); for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(120,70,30,${0.12 + 0.1 * r()})`; g.lineWidth = 2; g.beginPath(); const x0 = i * PW + 10 + r() * (PW - 20); g.moveTo(x0, y + 8); g.bezierCurveTo(x0 + 8, y + L * 0.3, x0 - 8, y + L * 0.6, x0 + 4, y + L - 8); g.stroke(); } y += L; }
    g.fillStyle = "rgba(80,40,15,0.55)"; g.fillRect(i * PW, 0, 3, 1024);
  }
});
const rugTex = () => ctex("swNurRug", 512, 512, (g) => {
  const cols = ["#f4b8c8", "#fff4e4", "#a8d4f0", "#fff4e4", "#ffd88a", "#fff4e4", "#b8e0b0"];
  for (let i = 0; i < cols.length; i++) { g.fillStyle = cols[i]; g.beginPath(); g.arc(256, 256, 250 - i * 34, 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 3; g.setLineDash([8, 10]); for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(256, 256, 232 - i * 34, 0, TAU); g.stroke(); }
});
/** the world beyond the window: a sunset sky, the LOW SUN (upper-left of the window: "the sun is out there"), rooftops, a tree, a hedge */
const BD = { x0: -4.8, x1: 3.2, y0: -1.0, y1: 4.2, z: WZ - 3.0 };
const outTex = () => ctex("swNurOut", 1024, 668, (g, r) => {
  const W = 1024, H = 668, X = (x: number) => ((x - BD.x0) / (BD.x1 - BD.x0)) * W, Y = (y: number) => H - ((y - BD.y0) / (BD.y1 - BD.y0)) * H;
  const sk = g.createLinearGradient(0, Y(BD.y1), 0, Y(0.6)); sk.addColorStop(0, "#ffa878"); sk.addColorStop(0.55, "#ffcc88"); sk.addColorStop(1, "#fff0b8"); g.fillStyle = sk; g.fillRect(0, 0, W, H);
  // the sun + its glow
  const sx = X(-1.85), sy = Y(2.55), gl = g.createRadialGradient(sx, sy, 0, sx, sy, 260); gl.addColorStop(0, "rgba(255,250,220,1)"); gl.addColorStop(0.12, "rgba(255,240,190,0.95)"); gl.addColorStop(0.4, "rgba(255,210,140,0.45)"); gl.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gl; g.fillRect(0, 0, W, H); g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, 30, 0, TAU); g.fill();
  // soft golden clouds
  g.fillStyle = "rgba(255,236,200,0.85)"; for (const [x, y, s] of [[-0.4, 3.2, 1], [1.6, 2.9, 0.8], [-3.3, 3.4, 0.9]]) for (const [dx, dy, rr] of [[-0.25, 0, 0.18], [0, 0.08, 0.24], [0.27, 0, 0.17]]) { g.beginPath(); g.arc(X(x + dx * s), Y(y + dy * s), ((rr * s) / (BD.x1 - BD.x0)) * W, 0, TAU); g.fill(); }
  // rooftops (sun-backed: soft lilac shade, gold rims) + chimneys
  let x = BD.x0; while (x < BD.x1) { const w = 0.7 + 0.6 * r(), h = 1.0 + 0.5 * r(); g.fillStyle = r() < 0.5 ? "#b88aa8" : "#a87e9e"; g.beginPath(); g.moveTo(X(x), Y(0.4)); g.lineTo(X(x), Y(h)); g.lineTo(X(x + w / 2), Y(h + 0.35)); g.lineTo(X(x + w), Y(h)); g.lineTo(X(x + w), Y(0.4)); g.fill(); g.strokeStyle = "rgba(255,214,150,0.9)"; g.lineWidth = 3; g.beginPath(); g.moveTo(X(x), Y(h)); g.lineTo(X(x + w / 2), Y(h + 0.35)); g.stroke(); if (r() < 0.5) { g.fillStyle = "#9a7090"; g.fillRect(X(x + w * 0.7), Y(h + 0.38), 10, Y(h + 0.1) - Y(h + 0.38)); } g.fillStyle = "rgba(255,226,150,0.9)"; g.fillRect(X(x + w * 0.3), Y(h - 0.35), 9, 12); x += w + 0.08; }
  // a round tree + the garden hedge + a picket fence
  g.fillStyle = "#7a5a40"; g.fillRect(X(0.75), Y(1.3), 10, Y(0.3) - Y(1.3)); g.fillStyle = "#6aa86a"; g.beginPath(); g.arc(X(0.78), Y(1.55), 52, 0, TAU); g.fill(); g.fillStyle = "rgba(255,220,140,0.55)"; g.beginPath(); g.arc(X(0.7), Y(1.68), 26, 0, TAU); g.fill();
  g.fillStyle = "#7cb870"; g.fillRect(0, Y(0.62), W, H - Y(0.62)); g.fillStyle = "#8cc87c"; for (let k = 0; k < 40; k++) { g.beginPath(); g.arc((k / 40) * W, Y(0.62), 16, 0, TAU); g.fill(); }
  g.fillStyle = "#fff4e4"; for (let px = 0; px < W; px += 22) { g.beginPath(); g.moveTo(px, Y(0.45)); g.lineTo(px + 6, Y(0.52)); g.lineTo(px + 12, Y(0.45)); g.lineTo(px + 12, Y(0.1)); g.lineTo(px, Y(0.1)); g.fill(); } g.fillRect(0, Y(0.36), W, 5);
});
/** a felt mobile piece: cloud / moon / sun / star, drawn on a disc (two-sided) */
const mobTex = (k: number) => ctex("swNurMob" + k, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.lineWidth = 6; g.strokeStyle = INK;
  if (k === 0) { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(44, 72, 24, 0, TAU); g.arc(70, 58, 30, 0, TAU); g.arc(94, 74, 22, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.arc(44, 72, 21, 0, TAU); g.arc(70, 58, 27, 0, TAU); g.arc(94, 74, 19, 0, TAU); g.fill(); }
  if (k === 1) { g.fillStyle = "#ffe27a"; g.beginPath(); g.arc(64, 64, 44, 0.6, TAU - 0.6); g.arc(84, 52, 34, TAU - 0.9, 0.9, true); g.closePath(); g.fill(); g.stroke(); }
  if (k === 2) { g.fillStyle = "#ffb03a"; for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; g.beginPath(); g.moveTo(64 + 34 * Math.cos(a - 0.15), 64 + 34 * Math.sin(a - 0.15)); g.lineTo(64 + 56 * Math.cos(a), 64 + 56 * Math.sin(a)); g.lineTo(64 + 34 * Math.cos(a + 0.15), 64 + 34 * Math.sin(a + 0.15)); g.fill(); } g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(64, 64, 34, 0, TAU); g.fill(); g.stroke(); }
  if (k === 3) { g.fillStyle = "#a8d4f8"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10 - Math.PI / 2, rr = i % 2 ? 22 : 54; g.lineTo(64 + rr * Math.cos(a), 64 + rr * Math.sin(a)); } g.closePath(); g.fill(); g.stroke(); }
  if (k !== 0) { g.fillStyle = INK; g.beginPath(); g.arc(k === 1 ? 50 : 54, 60, 4, 0, TAU); g.arc(k === 1 ? 50 : 74, 60, 4, 0, TAU); g.fill(); }
});

type Curtain = { mesh: THREE.Mesh; s: number; rings: THREE.Mesh[] };
export class NurseryShell {
  root = new THREE.Group();
  private cur: Curtain[] = [];
  private mobile = new THREE.Group(); private mobPieces: THREE.Object3D[] = [];
  private train: THREE.Group[] = []; private bunny = new THREE.Group();
  private slit!: THREE.Mesh;
  constructor() {
    const R = this.root;
    R.position.set(...NURSERY);
    const near = new Bat(), nc = new Bat();
    const plain = hm("swnPlainV", { vertexColors: true }), gloss = hp("swnGlossV", { vertexColors: true, shininess: 50, specular: "#fff4e8" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE ROOM: the floor, the walls (the back one round the window hole), the ceiling
    {
      const ft = rep2(floorTex(), 1, 1); const fg = new THREE.PlaneGeometry(RX1 - RX0, 4.2).rotateX(-Math.PI / 2).translate((RX0 + RX1) / 2, 0, WZ + 2.1);
      const fp = fg.getAttribute("position") as THREE.BufferAttribute, fuv = fg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < fp.count; i++) fuv.setXY(i, fp.getX(i) / 2, -fp.getZ(i) / 2);
      addM(fg, hm("swnFloor", { map: ft }), false);
      near.box(plain, RX0 - 0.2, -0.2, WZ - 0.2, RX1 + 0.2, 0, FRONT + 1.5, "#a87040");                        // the subfloor block (casts)
      const wt = rep2(wallTex(), 1, 1), wm = hm("swnWall", { map: wt });
      // the back wall's papered face (a shape with the window hole; uv = metres)
      const sh = new THREE.Shape([V2(RX0, 0), V2(RX1, 0), V2(RX1, CEIL), V2(RX0, CEIL)]); sh.holes.push(new THREE.Path([V2(WX - HW, WY - HH), V2(WX - HW, WY + HH), V2(WX + HW, WY + HH), V2(WX + HW, WY - HH)]));
      addM(new THREE.ShapeGeometry(sh).translate(0, 0, WZ), wm, false);
      // its body (casts: only the hole lets the sun in)
      near.box(plain, RX0, 0, WZ - WT, RX1, WY - HH, WZ - 0.005, "#fff0d8"); near.box(plain, RX0, WY + HH, WZ - WT, RX1, CEIL, WZ - 0.005, "#fff0d8");
      near.box(plain, RX0, WY - HH, WZ - WT, WX - HW, WY + HH, WZ - 0.005, "#fff0d8"); near.box(plain, WX + HW, WY - HH, WZ - WT, RX1, WY + HH, WZ - 0.005, "#fff0d8");
      // the side walls (papered inside) + the ceiling (+ a cornice) + the skirting
      for (const [x, s] of [[RX0, 1], [RX1, -1]] as [number, number][]) {
        const g = new THREE.PlaneGeometry(FRONT - WZ, CEIL).rotateY((s * Math.PI) / 2).translate(x, CEIL / 2, (WZ + FRONT) / 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
        addM(g, wm, false); near.box(plain, x - (s > 0 ? WT : 0), 0, WZ - WT, x + (s > 0 ? 0 : WT), CEIL, FRONT, "#fff0d8");
        near.box(plain, x - (s < 0 ? 0.03 : 0), 0, WZ, x + (s > 0 ? 0.03 : 0), 0.12, FRONT, "#ffffff");
      }
      near.box(plain, RX0 - WT, CEIL, WZ - WT, RX1 + WT, CEIL + 0.12, FRONT, "#fff8ee");
      near.box(plain, RX0, CEIL - 0.08, WZ, RX1, CEIL, WZ + 0.06, "#ffffff");
      near.box(plain, RX0, 0, WZ, RX1, 0.12, WZ + 0.03, "#ffffff");
      // the rug
      addM(new THREE.CircleGeometry(0.78, 64).rotateX(-Math.PI / 2).translate(-0.22, 0.006, -0.42), hm("swnRug", { map: rugTex() }), false);
    }
    // ================================================== THE WINDOW: a white frame, a cross of glazing bars, a deep sill, the world beyond
    {
      const wh = "#ffffff", fw = 0.07;
      near.box(plain, WX - HW - fw, WY - HH - fw, WZ, WX + HW + fw, WY - HH, WZ + 0.05, wh); near.box(plain, WX - HW - fw, WY + HH, WZ, WX + HW + fw, WY + HH + fw, WZ + 0.05, wh);
      near.box(plain, WX - HW - fw, WY - HH, WZ, WX - HW, WY + HH, WZ + 0.05, wh); near.box(plain, WX + HW, WY - HH, WZ, WX + HW + fw, WY + HH, WZ + 0.05, wh);
      near.box(plain, WX - 0.022, WY - HH, WZ - 0.07, WX + 0.022, WY + HH, WZ - 0.03, wh); near.box(plain, WX - HW, WY + 0.1 - 0.022, WZ - 0.07, WX + HW, WY + 0.1 + 0.022, WZ - 0.03, wh);
      near.box(plain, WX - HW - 0.12, WY - HH - 0.06, WZ - WT, WX + HW + 0.12, WY - HH, WZ + 0.09, "#fffaf2");          // the sill
      // a pot plant on the sill (left pane) + a little duck (right pane): silhouettes in the shaft
      nc.lathe(plain, [[0, 0], [0.06, 0], [0.075, 0.1], [0, 0.1]], TRS(WX - 0.38, WY - HH, WZ + 0.0), 16, "#e8805a");
      for (let k = 0; k < 6; k++) nc.sph(plain, TRS(WX - 0.38 + 0.05 * Math.cos(k), WY - HH + 0.16 + 0.03 * (k % 3), WZ + 0.04 * Math.sin(k * 2), 0, 0, 0, [0.05, 0.07, 0.05]), 8, "#6ab860");
      nc.sph(gloss, TRS(WX + 0.36, WY - HH + 0.05, WZ, 0, 0, 0, [0.07, 0.05, 0.05]), 12, "#ffd23a"); nc.sph(gloss, TRS(WX + 0.4, WY - HH + 0.12, WZ, 0, 0, 0, 0.035), 10, "#ffd23a");
      const out = new THREE.Mesh(new THREE.PlaneGeometry(BD.x1 - BD.x0, BD.y1 - BD.y0), new THREE.MeshBasicMaterial({ map: outTex(), fog: false }));
      out.position.set((BD.x0 + BD.x1) / 2, (BD.y0 + BD.y1) / 2, BD.z); R.add(out);
      // THE SLIT (while shut): a thin hot line of sunset glow between the curtain edges (fades as they fling)
      const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.15, 0.55), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      this.slit = new THREE.Mesh(new THREE.PlaneGeometry(0.05, D.winH + 0.1), sm); this.slit.position.set(WX, WY, WZ + 0.1); this.slit.layers.set(NOINK); this.slit.renderOrder = 4; R.add(this.slit);
    }
    // ================================================== THE CURTAINS (live geometry) + the rail + its rings
    {
      const rx0 = WX - HW - 0.55, rx1 = WX + HW + 0.55;
      nc.rod(gloss, V3(rx0, CUR.top + 0.05, CUR.z), V3(rx1, CUR.top + 0.05, CUR.z), 0.018, 10, "#c89a50");
      for (const x of [rx0, rx1]) nc.sph(gloss, TRS(x, CUR.top + 0.05, CUR.z, 0, 0, 0, 0.035), 12, "#c89a50");
      for (const x of [rx0 + 0.06, rx1 - 0.06]) near.box(plain, x - 0.015, CUR.top + 0.03, WZ, x + 0.015, CUR.top + 0.07, CUR.z, "#c89a50");
      const vm = hp("swnCurtain", { vertexColors: true, shininess: 12, specular: "#3a4a88", side: THREE.DoubleSide }); vm.shadowSide = THREE.DoubleSide;
      const ringM = hp("swnRing", { color: "#d8aa58", shininess: 60 });
      for (const s of [-1, 1]) {
        const g = new THREE.BufferGeometry(), n = (CUR.nx + 1) * (CUR.ny + 1), idx: number[] = [], col: number[] = [], c = new THREE.Color(), a = new THREE.Color(SW_PAL.curtain), b = new THREE.Color(SW_PAL.curtainDk);
        for (let i = 0; i <= CUR.nx; i++) for (let j = 0; j <= CUR.ny; j++) { const u = i / CUR.nx, k = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * CUR.folds); c.copy(b).lerp(a, 0.25 + 0.75 * k); if (i === 0) c.lerp(new THREE.Color("#7a9af0"), 0.3); col.push(c.r, c.g, c.b); }
        for (let i = 0; i < CUR.nx; i++) for (let j = 0; j < CUR.ny; j++) { const p = i * (CUR.ny + 1) + j, q = p + CUR.ny + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
        g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
        const mesh = new THREE.Mesh(g, vm); mesh.castShadow = true; mesh.receiveShadow = true; R.add(mesh);
        const rings: THREE.Mesh[] = []; for (let k = 0; k < 6; k++) { const rm = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 14), ringM); rm.castShadow = true; R.add(rm); rings.push(rm); }
        this.cur.push({ mesh, s, rings });
      }
    }
    // ================================================== THE CRIB (white bars; the FRONT side dropped low: never across baby BEAN's face)
    {
      const x0 = CR.x - CR.hx, x1 = CR.x + CR.hx, z0 = CR.z - CR.hz, z1 = CR.z + CR.hz, wh = "#f8f2e8";
      for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { nc.rbox(gloss, 0.06, D.railY + 0.06, 0.06, 0.012, TRS(x, (D.railY + 0.06) / 2, z), wh); nc.sph(gloss, TRS(x, D.railY + 0.08, z, 0, 0, 0, 0.04), 12, wh); }
      const rail = (xa: number, za: number, xb: number, zb: number, y: number) => nc.rod(gloss, V3(xa, y, za), V3(xb, y, zb), 0.02, 8, wh);
      const bars = (xa: number, za: number, xb: number, zb: number, ya: number, yb: number, n: number) => { for (let k = 1; k < n; k++) { const u = k / n; nc.rod(gloss, V3(xa + (xb - xa) * u, ya, za + (zb - za) * u), V3(xa + (xb - xa) * u, yb, za + (zb - za) * u), 0.011, 6, wh); } };
      rail(x0, z0, x1, z0, D.railY); rail(x0, z0, x1, z0, 0.3); bars(x0, z0, x1, z0, 0.3, D.railY, 12);                 // the back side
      for (const x of [x0, x1]) { rail(x, z0, x, z1, D.railY); rail(x, z0, x, z1, 0.3); bars(x, z0, x, z1, 0.3, D.railY, 7); }   // the ends
      const FY = D.mattressY + 0.2; rail(x0, z1, x1, z1, FY); rail(x0, z1, x1, z1, 0.3); bars(x0, z1, x1, z1, 0.3, FY, 12);         // the dropped front
      near.box(plain, x0 + 0.03, 0.26, z0 + 0.03, x1 - 0.03, 0.31, z1 - 0.03, "#e8dcc8");                                     // the base board
      nc.rbox(hm("swnMattress", { color: "#ffffff" }), 2 * CR.hx - 0.08, D.mattressY - 0.31, 2 * CR.hz - 0.08, 0.04, TRS(CR.x, (D.mattressY + 0.31) / 2, CR.z), "#ffffff");
      // the star blanket (folded over the foot end) + the pillow
      const bl = ctex("swNurBlanket", 256, 256, (g) => { g.fillStyle = "#a8d4f0"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#ffffff"; for (let y = 0; y < 256; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < 256; x += 64) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * TAU) / 10 - Math.PI / 2, rr = k % 2 ? 6 : 14; g.lineTo(x + 16 + rr * Math.cos(a), y + 16 + rr * Math.sin(a)); } g.fill(); } });
      addM(new THREE.BoxGeometry(0.36, 0.05, 2 * CR.hz - 0.1).translate(x1 - 0.24, D.mattressY + 0.01, CR.z), hm("swnBlanket", { map: bl }));
      nc.rbox(hm("swnPillow", { color: "#fff6ea" }), 0.2, 0.07, 0.34, 0.03, TRS(x0 + 0.17, D.mattressY + 0.035, CR.z - 0.04), "#fff6ea");
      // THE DUST-BUNNY under the crib (a grey fluff with two dot eyes: breathing, period 52)
      const fl = hm("swnBunny", { color: "#b8b0c0" });
      for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035 + 0.01 * (k % 3), 0), fl); m.position.set(0.04 * Math.cos(k * 2.1), 0.03 + 0.012 * (k % 2), 0.035 * Math.sin(k * 1.7)); this.bunny.add(m); }
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), hm("swnInk", { color: INK })); e.position.set(0.06, 0.05, 0.018 * s); this.bunny.add(e); }
      this.bunny.position.set(CR.x + 0.28, 0, CR.z - 0.12); this.bunny.rotation.y = 0.6; R.add(this.bunny);
    }
    // ================================================== THE MOBILE (an arm from the crib's back post; four felt pieces turning, period 130)
    {
      const [mx, my, mz] = D.mobile, post = V3(CR.x + CR.hx, D.railY + 0.06, CR.z - CR.hz);
      nc.tube(gloss, [post, V3(post.x, my + 0.3, post.z), V3(post.x - 0.15, my + 0.42, (post.z + mz) / 2), V3(mx + 0.04, my + 0.38, mz), V3(mx, my + 0.28, mz)], 0.014, 30, "#f8f2e8");
      this.mobile.position.set(mx, my + 0.28, mz); R.add(this.mobile);
      const arms = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.008, 6, 40).rotateX(Math.PI / 2), hp("swnMobArm", { color: "#f8f2e8" })); this.mobile.add(arms);
      for (let k = 0; k < 4; k++) {
        const a = (k * TAU) / 4, L = 0.18 + 0.06 * (k % 2), piv = new THREE.Group(); piv.position.set(0.2 * Math.cos(a), 0, 0.2 * Math.sin(a)); this.mobile.add(piv);
        piv.add(new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, L, 4).translate(0, -L / 2, 0), hm("swnString", { color: "#8a7a6a" })));
        const pc = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), hm("swnMobP" + k, { map: mobTex(k), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); pc.position.y = -L - 0.08; pc.castShadow = true; piv.add(pc);
        this.mobPieces.push(piv);
      }
    }
    // ================================================== THE CHEST OF DRAWERS + THE LAMP (OFF), THE TOY SHELF, THE ROCKING HORSE
    {
      const cx0 = 1.62, cx1 = 2.22, cz0 = WZ, cz1 = WZ + 0.42, ch = 0.78;
      near.box(plain, cx0, 0.04, cz0, cx1, ch, cz1, "#f4e4cc"); near.box(plain, cx0 - 0.02, ch, cz0, cx1 + 0.02, ch + 0.04, cz1 + 0.02, "#e8d0b0");
      for (let k = 0; k < 3; k++) { const y0 = 0.1 + k * 0.22; near.box(plain, cx0 + 0.04, y0, cz1, cx1 - 0.04, y0 + 0.18, cz1 + 0.015, ["#a8d4f0", "#f4b8c8", "#ffd88a"][k]); nc.sph(gloss, TRS((cx0 + cx1) / 2, y0 + 0.09, cz1 + 0.03, 0, 0, 0, 0.02), 8, "#ffffff"); }
      const lx = cx0 + 0.18, lz = WZ + 0.2;
      nc.lathe(gloss, [[0, 0], [0.08, 0], [0.07, 0.03], [0.025, 0.06], [0.02, 0.26], [0, 0.26]], TRS(lx, ch + 0.04, lz), 20, "#a8d4f0");
      nc.lathe(hm("swnShade", { color: "#fff4e0", side: THREE.DoubleSide }), [[0.15, 0], [0.09, 0.16]], TRS(lx, ch + 0.26, lz), 24, "#fff4e0");
      // the toy shelf on the right wall-end (blocks without letters, a ball, a teddy-ish round toy)
      near.box(plain, 1.55, 1.42, WZ, 2.22, 1.46, WZ + 0.22, "#e8d0b0");
      [["#ff7a6a", 1.62], ["#7ab8f0", 1.73], ["#ffd23a", 1.84]].forEach(([c, x], k) => nc.rbox(plain, 0.09, 0.09, 0.09, 0.012, TRS(x as number, 1.505, WZ + 0.11, 0.2 * k), c as string));
      nc.rbox(plain, 0.09, 0.09, 0.09, 0.012, TRS(1.68, 1.595, WZ + 0.11, 0.5), "#8ad08a");
      nc.sph(gloss, TRS(2.02, 1.53, WZ + 0.11, 0, 0, 0, 0.07), 16, "#ff6a8a"); nc.torus(plain, 0.07, 0.008, TRS(2.02, 1.53, WZ + 0.11, 0.3, 0.4), "#ffffff");
      // the rocking horse (left of BEAN, facing him)
      const H = new THREE.Group(); H.position.set(-1.35, 0, -0.72); H.rotation.y = -0.25; R.add(H);
      const hb = new Bat();
      hb.torus(plain, 0.6, 0.02, TRS(0, 0.62, 0.11, 0, 0, -Math.PI / 2 - 0.475), "#c8783a", 0.95, 8); hb.torus(plain, 0.6, 0.02, TRS(0, 0.62, -0.11, 0, 0, -Math.PI / 2 - 0.475), "#c8783a", 0.95, 8);
      hb.rbox(plain, 0.46, 0.18, 0.18, 0.08, TRS(0, 0.42, 0), "#fff4e4");
      for (const [x, z] of [[-0.16, 0.08], [0.16, 0.08], [-0.16, -0.08], [0.16, -0.08]]) hb.rod(plain, V3(x, 0.38, z), V3(x * 1.4, 0.06, z * 1.35), 0.022, 6, "#fff4e4");
      hb.rbox(plain, 0.13, 0.26, 0.12, 0.05, TRS(0.24, 0.6, 0, 0, 0, -0.35), "#fff4e4"); hb.rbox(plain, 0.2, 0.1, 0.1, 0.04, TRS(0.33, 0.72, 0, 0, 0, -0.2), "#fff4e4");
      hb.rbox(plain, 0.06, 0.22, 0.04, 0.02, TRS(0.2, 0.68, 0, 0, 0, -0.35), "#ff8a6a"); hb.rbox(plain, 0.16, 0.03, 0.2, 0.01, TRS(0.0, 0.52, 0), "#e84a5a");
      hb.sph(plain, TRS(0.36, 0.76, 0.05, 0, 0, 0, 0.012), 8, INK); hb.sph(plain, TRS(0.36, 0.76, -0.05, 0, 0, 0, 0.012), 8, INK);
      hb.build(H, true);
      // the toy train: an oval track on the rug, an engine + two cars (period 208)
      for (const rr of [-0.025, 0.025]) { const pts: THREE.Vector3[] = []; for (let k = 0; k <= 64; k++) { const a = (k / 64) * TAU; pts.push(V3(TR.x + (TR.rx + rr) * Math.cos(a), 0.012, TR.z + (TR.rz + rr) * Math.sin(a))); } nc.tube(gloss, pts, 0.006, 96, "#9a9aa8", 5); }
      for (let k = 0; k < 3; k++) {
        const g = new THREE.Group(), cb = new Bat(), cc = ["#e84a4a", "#4a8ae8", "#ffd23a"][k];
        cb.rbox(plain, 0.1, 0.05, 0.06, 0.012, TRS(0, 0.045, 0), cc);
        if (k === 0) { cb.cyl(plain, 0.024, 0.024, 0.08, 12, TRS(0.02, 0.08, 0, 0, 0, Math.PI / 2), "#2a2a3a"); cb.rbox(plain, 0.04, 0.05, 0.06, 0.01, TRS(-0.03, 0.1, 0), cc); cb.cyl(plain, 0.008, 0.012, 0.04, 8, TRS(0.045, 0.12, 0), "#2a2a3a"); }
        else cb.rbox(plain, 0.07, 0.03, 0.045, 0.01, TRS(0, 0.08, 0), k === 1 ? "#ffffff" : "#ff8a3a");
        for (const [x, z] of [[-0.03, 0.03], [0.03, 0.03], [-0.03, -0.03], [0.03, -0.03]]) cb.cyl(plain, 0.014, 0.014, 0.01, 10, TRS(x, 0.016, z, 0, Math.PI / 2), INK);
        cb.build(g, true); R.add(g); this.train.push(g);
      }
    }
    near.build(R, true); nc.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    // THE CURTAINS: rebuild both from curtainAt (inner edges exact at mid-height), bunching + a damped hem swing after the fling
    const C = curtainAt(id, t), o = C.open, ex = [C.edgeL[0] - NURSERY[0], C.edgeR[0] - NURSERY[0]], ymid = C.edgeL[1] - NURSERY[1];
    const df = f - 571, swing = id === 4 && df > 0 ? 0.09 * Math.sin(df * 0.42) * Math.exp(-df / 13) : 0;
    const w = Math.max(0.3, 0.92 - 0.56 * o), A = 0.022 + 0.05 * Math.min(1, Math.max(0, o));
    for (const cu of this.cur) {
      const s = cu.s, e = ex[s < 0 ? 0 : 1], P = cu.mesh.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i <= CUR.nx; i++) for (let j = 0; j <= CUR.ny; j++) {
        const u = i / CUR.nx, v = j / CUR.ny, y = CUR.top - (CUR.top - CUR.bot) * v, below = Math.max(0, (ymid - y) / (ymid - CUR.bot));
        const x = e + s * u * w + s * swing * below * below * (1 - 0.6 * u) + s * 0.03 * below * u, z = CUR.z + A * Math.sin(u * Math.PI * CUR.folds) * (0.85 + 0.15 * v) - 0.01 * u;
        P.setXYZ(i * (CUR.ny + 1) + j, x, y, z);
      }
      P.needsUpdate = true; cu.mesh.geometry.computeVertexNormals(); cu.mesh.geometry.computeBoundingSphere();
      cu.rings.forEach((rm, k) => rm.position.set(e + s * (k / 5) * w, CUR.top + 0.05, CUR.z));
    }
    // the slit glows only while shut, fading over the fling (never a pop)
    this.slit.visible = o < 0.4; (this.slit.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - o / 0.4) * 0.85;
    // the mobile turns (130) with each piece bobbing (65); the train circles its oval (208); the dust-bunny breathes (52)
    this.mobile.rotation.y = (TAU * f) / 130;
    this.mobPieces.forEach((p, k) => { p.position.y = 0.015 * Math.sin((TAU * f) / 65 + k * 1.6); p.rotation.y = 0.4 * Math.sin((TAU * f) / 130 + k); });
    this.train.forEach((g, k) => { const a = (TAU * f) / 208 - k * 0.42, x = TR.x + TR.rx * Math.cos(a), z = TR.z + TR.rz * Math.sin(a); g.position.set(x, 0.012, z); g.rotation.y = Math.atan2(-TR.rz * Math.cos(a), -TR.rx * Math.sin(a)); });
    const b = 1 + 0.05 * Math.sin((TAU * f) / 52); this.bunny.scale.set(b, 1 / b, b);
  }
}
const TR = { x: -0.05, z: 0.24, rx: 0.42, rz: 0.2 };
function V2(x: number, y: number) { return new THREE.Vector2(x, y); }
