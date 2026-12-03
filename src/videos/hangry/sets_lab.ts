// OWNER: agent a (sets). THE LAB AT BLUE DUSK (local to LAB, sets_layout LABD; shots 7, 8 "lab": THE TURN; ONE timeline: a pure
// function of the global t, so the seamless boundary 644 never changes a thing). A COSY, friendly storybook lab (never
// creepy: no skeletons, no jars of anything odd):
//   THE BACK WALL (z LAB_BACK): dusty-teal plaster over honey beadboard; THE BIG WINDOW screen-left (x -3.1 .. -0.8, y 0.9 ..
//     3.0: 3 x 3 panes in a white frame, a deep sill with a fern + a flask) onto a painted BLUE DUSK (deep blue -> violet -> a
//     last peach band low, a far blue skyline with a few warm windows, the first stars); props' BOARD on the plain wall behind
//     the couple (its rectangle CLEAR, plain wall round + under it: nothing busy behind the faces or the dolls).
//   RIGHT: a tall SHELF unit of glass BEAKERS + FLASKS (a few glow softly: green, pink, amber) + rows of books over a cupboard;
//     an A-frame CHALKBOARD of doodles (a heart, a fork, a pin: no words).
//   THE ONE WARM LAMP (story LAMP_L): a green-glass banker's shade on a long cord from the beamed ceiling; its warm pool on the
//     table + the couple (a spot cone in the rig; lightfx adds the visible cone + motes). Cool blue shade everywhere else.
//   FLOOR: dark honey boards + a round rug under the table. Potted ferns in the corners.
// Own light rig (sets_kit imat) "lab": cool blue ambient, the cool window fill, the lamp's warm point + spot cone, faint beaker
// glows. LABD's camera space EMPTY.
import * as THREE from "three";
import { LAB, Look, LAMP_L, BOARD_L, BOARD_W, BOARD_H, LTABLE_L } from "./story";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { LABD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect, lump } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = LABD, BZ = D.back, FZ2 = 4.6, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(LAB[0] + x, LAB[1] + y, LAB[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the window opening (local) */
export const LWIN = { x0: -3.1, x1: -0.8, y0: 0.9, y1: 3.0 };
const DADO = 0.9;

// ---------------------------------------------------------------- textures
const plasterTex = () => ctex("hgLbPlaster", 512, 512, (g, r) => {
  g.fillStyle = "#7f9ea0"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, rad = 40 + 80 * r(), gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(200,225,220,0.22)" : "rgba(60,80,90,0.16)"); gr.addColorStop(1, "rgba(0,0,0,0)"); for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.fillStyle = gr; g.fillRect(x - rad + ox, y - rad + oy, rad * 2, rad * 2); } }
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "30,40,50"},${0.035 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
const beadTex = () => ctex("hgLbBead", 256, 256, (g, r) => {
  g.fillStyle = "#b8804a"; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 32) { g.fillStyle = ["#bf884f", "#b07844", "#c48e56"][(x / 32) % 3]; g.fillRect(x, 0, 32, 256); g.fillStyle = "rgba(60,30,12,0.6)"; g.fillRect(x, 0, 3, 256); g.fillStyle = "rgba(255,220,170,0.25)"; g.fillRect(x + 4, 0, 3, 256); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = "rgba(90,50,20,0.15)"; g.beginPath(); const x = r() * 256; g.moveTo(x, 0); g.lineTo(x + 4, 256); g.stroke(); }
});
const boardsTex = () => ctex("hgLbFloor", 512, 512, (g, r) => {
  const n = 5, h = 512 / n;
  for (let j = 0; j < n; j++) {
    g.fillStyle = ["#8a5a36", "#7e5230", "#93623c", "#84562f", "#8e5e38"][j]; g.fillRect(0, j * h, 512, h);
    for (let k = 0; k < 8; k++) { g.strokeStyle = "rgba(50,25,10,0.18)"; g.lineWidth = 2; g.beginPath(); const y = j * h + 6 + r() * (h - 12); g.moveTo(0, y); g.bezierCurveTo(170, y + 5, 340, y - 5, 512, y + 2); g.stroke(); }
    g.fillStyle = "rgba(30,14,6,0.7)"; g.fillRect(0, j * h, 512, 3); g.fillRect(r() * 512, j * h, 3, h);
  }
});
const rugTex = () => ctex("hgLbRug", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const ring = (rad: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(256, 256, rad, 0, TAU); g.fill(); };
  ring(254, "#3a4a6a"); ring(236, "#c87a6a"); ring(222, "#3a4a6a"); ring(160, "#5a6a8a"); ring(146, "#e8c88a"); ring(136, "#5a6a8a");
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; g.fillStyle = "#e8c88a"; g.beginPath(); g.arc(256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190, 10, 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(20,20,40,0.4)"; g.lineWidth = 3; g.beginPath(); g.arc(256, 256, 253, 0, TAU); g.stroke();
});
/** the dusk VIEW outside the window: deep blue -> violet -> a last peach band, a far skyline (a few warm windows), first stars */
const duskTex = () => ctex("hgLbDusk", 1536, 1024, (g) => {
  const r = rng(808), H = 1024, hz = 600;
  const sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, "#141c4a"); sky.addColorStop(0.45, "#2c3a7a"); sky.addColorStop(0.75, "#6a5a9a"); sky.addColorStop(0.9, "#c88a9a"); sky.addColorStop(1, "#f4b088");
  g.fillStyle = sky; g.fillRect(0, 0, 1536, hz + 4);
  for (let i = 0; i < 70; i++) { const x = r() * 1536, y = r() * hz * 0.6, s = r() < 0.15 ? 2.6 : 1.4; g.fillStyle = `rgba(255,250,230,${0.5 + 0.5 * r()})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  // a few bigger twinkly stars (4-point)
  for (const [x, y] of [[260, 120], [980, 70], [1300, 210], [620, 260]] as [number, number][]) { g.strokeStyle = "rgba(255,250,230,0.9)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.moveTo(x, y - 9); g.lineTo(x, y + 9); g.stroke(); }
  // a thin crescent moon (upper right)
  g.fillStyle = "#fff4d8"; g.beginPath(); g.arc(1180, 160, 34, 0, TAU); g.fill(); g.fillStyle = "#1e2a62"; g.beginPath(); g.arc(1194, 150, 32, 0, TAU); g.fill();
  // far hills + the skyline (blue-violet silhouettes, a few warm windows)
  g.fillStyle = "#4a4a82"; g.beginPath(); g.moveTo(0, hz); for (let x = 0; x <= 1536; x += 32) g.lineTo(x, hz - 40 - 30 * Math.sin(x / 210) - 16 * Math.sin(x / 77)); g.lineTo(1536, H); g.lineTo(0, H); g.fill();
  g.fillStyle = "#2a2c5a";
  let x = 0; const wins: [number, number][] = [];
  while (x < 1536) { const w = 50 + r() * 110, h = 50 + r() * 130; g.fillRect(x, hz - h + 30, w + 1, h + H); if (r() < 0.5) { g.beginPath(); g.moveTo(x - 4, hz - h + 30); g.lineTo(x + w / 2, hz - h + 4); g.lineTo(x + w + 4, hz - h + 30); g.fill(); } for (let k = 0; k < 3; k++) if (r() < 0.45) wins.push([x + 8 + r() * (w - 20), hz - h + 50 + r() * (h - 40)]); x += w; }
  g.fillRect(700, hz - 210, 40, 240); g.beginPath(); g.moveTo(690, hz - 210); g.lineTo(720, hz - 270); g.lineTo(750, hz - 210); g.fill();
  for (const [wx, wy] of wins) { g.fillStyle = "#ffcf7a"; g.fillRect(wx, wy, 9, 12); }
  g.fillStyle = "#1a1c40"; g.fillRect(0, hz + 120, 1536, H);
});
/** the chalkboard doodles: a heart, a fork, a pin, a little sugar cube, arrows (no words) */
const doodleTex = () => ctex("hgLbDoodle", 512, 384, (g, r) => {
  g.fillStyle = "#2c3a34"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(255,255,255,${0.025 * r()})`; g.fillRect(r() * 512, r() * 384, 4, 2); }
  g.strokeStyle = "rgba(250,246,232,0.9)"; g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(110, 170); g.bezierCurveTo(50, 120, 70, 60, 110, 88); g.bezierCurveTo(150, 60, 170, 120, 110, 170); g.stroke();
  g.beginPath(); g.moveTo(250, 60); g.lineTo(250, 190); for (const dx of [-18, -6, 6, 18]) { g.moveTo(250 + dx, 60); g.lineTo(250 + dx, 100); } g.moveTo(232, 100); g.quadraticCurveTo(250, 118, 268, 100); g.stroke();
  g.beginPath(); g.moveTo(360, 190); g.lineTo(420, 80); g.stroke(); g.fillStyle = "rgba(255,120,120,0.9)"; g.beginPath(); g.arc(424, 72, 16, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,220,120,0.85)"; g.lineWidth = 5; g.beginPath(); g.moveTo(150, 250); g.quadraticCurveTo(250, 300, 340, 250); g.lineTo(326, 240); g.moveTo(340, 250); g.lineTo(328, 264); g.stroke();
  g.strokeStyle = "rgba(250,246,232,0.85)"; g.lineWidth = 6; g.strokeRect(380, 260, 60, 60); g.beginPath(); g.moveTo(380, 260); g.lineTo(400, 240); g.lineTo(460, 240); g.lineTo(440, 260); g.moveTo(460, 240); g.lineTo(460, 300); g.lineTo(440, 320); g.stroke();
  g.strokeStyle = "rgba(150,220,255,0.8)"; g.lineWidth = 5; g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(50 + k * 40, 330 - (k % 2) * 26 - k * 6); g.stroke();
});
/** book spines (rows of plain coloured spines, gold bands, no titles) */
const spinesTex = () => ctex("hgLbSpines", 512, 128, (g, r) => {
  g.clearRect(0, 0, 512, 128);
  let x = 0;
  while (x < 500) {
    const w = 14 + r() * 22, h = 80 + r() * 44, c = ["#8a3a3a", "#3a5a8a", "#4a7a4a", "#c8923a", "#6a4a7a", "#2f5a5a", "#a85a3a"][Math.floor(r() * 7)];
    g.fillStyle = c; g.fillRect(x, 128 - h, w, h); g.fillStyle = "rgba(255,220,140,0.6)"; g.fillRect(x, 128 - h + 10, w, 3); g.fillRect(x, 128 - 16, w, 3);
    g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(x, 128 - h, w, h); x += w + 1;
  }
});

// ---------------------------------------------------------------- the rig
type Rig = { au: C3; ad: C3; lamp: C3; spot: C3; win: C3; fill: C3; glow: number; em: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // BLUE DUSK: cool blue ambient + window fill everywhere, ONE warm lamp key (a point + a spot cone onto the table)
  lab: { au: [0.17, 0.23, 0.44], ad: [0.08, 0.09, 0.17], lamp: [2.1, 1.45, 0.7], spot: [1.5, 1.05, 0.5], win: [0.32, 0.42, 0.86], fill: [0.1, 0.13, 0.26], glow: 1, em: 1 },
};

export class LabShell {
  root = new THREE.Group();
  private S = lset();
  private lampEm: THREE.ShaderMaterial; private glowM: THREE.ShaderMaterial[] = [];
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat(), q = rng(4242);
    G.position.set(...LAB);
    const wallM = imat(S, { map: plasterTex(), rep: [1 / 1.6, 1 / 1.6], rim: 0.03 }), beadM = imat(S, { map: beadTex(), rep: [1 / 0.8, 1], spec: 30, specK: 0.2 });
    const floorM = imat(S, { map: boardsTex(), rep: [1 / 2.2, 1 / 2.2], spec: 40, specK: 0.3 });
    const glass = imat(S, { col: "#cfe4ff", spec: 90, specK: 1.0, rim: 0.7 });
    // ---- the shell ----
    b.add(flat(X0, BZ, X1, FZ2, 0), floorM);
    const hole = [[LWIN.x0, LWIN.x1, LWIN.y0, LWIN.y1]];
    b.add(wallZ(X0, X1, DADO, CEIL, BZ, hole), wallM);
    b.add(wallZ(X0, X1, 0, DADO, BZ, hole), beadM);
    for (const x of [X0, X1]) { b.add(wallX(x, BZ, FZ2, DADO, CEIL), wallM); b.add(wallX(x, BZ, FZ2, 0, DADO), beadM); }
    b.add(wallZ(X0, X1, 0, CEIL, FZ2), wallM);
    b.add(flat(X0, BZ, X1, FZ2, CEIL), P.paint, undefined, "#5a6a80");
    const wood = P.wood;
    // the dado rail, skirting, the crown, ceiling BEAMS
    c.box(wood, X0, DADO - 0.02, BZ, LWIN.x0, DADO + 0.04, BZ + 0.05, "#7a4a22"); c.box(wood, LWIN.x1, DADO - 0.02, BZ, X1, DADO + 0.04, BZ + 0.05, "#7a4a22");
    c.box(wood, X0, 0, BZ, X1, 0.12, BZ + 0.04, "#5a3418");
    c.box(wood, X0, CEIL - 0.12, BZ, X1, CEIL, BZ + 0.08, "#6a4020");
    for (const z of [-2.0, -0.6, 0.8, 2.2, 3.6]) c.box(wood, X0, CEIL - 0.2, z - 0.1, X1, CEIL, z + 0.1, "#5a3a22");
    // ================================================== THE WINDOW: frame, 3 x 3 panes, a deep sill + the dusk view
    {
      const { x0, x1, y0, y1 } = LWIN, fz0 = BZ - 0.08, fz1 = BZ + 0.0, fc = "#e8e2d4", bw = 0.035;
      for (const [a, bb] of [[x0, x0 + 0.08], [x1 - 0.08, x1]]) c.box(P.paint, a, y0, fz0, bb, y1, fz1, fc);
      for (const [a, bb] of [[y0, y0 + 0.08], [y1 - 0.08, y1]]) c.box(P.paint, x0, a, fz0, x1, bb, fz1, fc);
      for (let i = 1; i < 3; i++) { const x = x0 + ((x1 - x0) * i) / 3; c.box(P.paint, x - bw, y0, fz0 + 0.01, x + bw, y1, fz1 - 0.01, fc); }
      for (let i = 1; i < 3; i++) { const y = y0 + ((y1 - y0) * i) / 3; c.box(P.paint, x0, y - bw * 0.8, fz0 + 0.01, x1, y + bw * 0.8, fz1 - 0.01, fc); }
      c.box(P.paint, x0 - 0.12, y0 - 0.06, BZ, x1 + 0.12, y0, BZ + 0.26, "#f0e8d8");                         // the deep sill
      c.box(P.paint, x0 - 0.1, y1, BZ, x1 + 0.1, y1 + 0.1, BZ + 0.05, "#f0e8d8");
      for (const x of [x0 - 0.1, x1]) c.box(P.paint, x, y0, BZ, x + 0.1, y1, BZ + 0.04, "#f0e8d8");
      // the reveals
      c.box(P.paint, x0 - 0.01, y0, BZ - 0.25, x0, y1, BZ, "#6a8088"); c.box(P.paint, x1, y0, BZ - 0.25, x1 + 0.01, y1, BZ, "#6a8088");
      c.box(P.paint, x0, y1, BZ - 0.25, x1, y1 + 0.01, BZ, "#5a7078"); c.box(P.paint, x0, y0 - 0.01, BZ - 0.25, x1, y0, BZ, "#6a8088");
      // the painted DUSK VIEW outside (unlit, NOINK)
      const view = new THREE.Mesh(new THREE.PlaneGeometry(14, 9.3), new THREE.MeshBasicMaterial({ map: duskTex(), fog: false }));
      view.position.set((x0 + x1) / 2 - 1.0, 2.3, BZ - 3.6); view.layers.set(NOINK); G.add(view);
      // a faint cool sheen on the glass
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.16, y1 - y0 - 0.16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.35, 0.6), transparent: true, opacity: 0.08, depthWrite: false, fog: false }));
      sh.position.set((x0 + x1) / 2, (y0 + y1) / 2, BZ - 0.06); sh.layers.set(NOINK); sh.renderOrder = 3; G.add(sh);
      // on the sill: a small fern pot + a round flask
      c.lathe(P.paint, [[0.001, 0], [0.09, 0], [0.12, 0.18], [0.13, 0.2], [0.001, 0.2]], TRS(x0 + 0.35, y0, BZ + 0.13), 16, "#c06a3e");
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; c.add(new THREE.ConeGeometry(0.035, 0.42, 5), P.paint, TRS(x0 + 0.35 + Math.cos(a) * 0.08, y0 + 0.36, BZ + 0.13 + Math.sin(a) * 0.05, a, 0.5 * Math.cos(a), 0.5 * Math.sin(a)), i % 2 ? "#4a8a44" : "#3a7a3a"); }
      c.lathe(glass, [[0.001, 0], [0.07, 0.01], [0.1, 0.08], [0.07, 0.16], [0.025, 0.2], [0.025, 0.3], [0.001, 0.3]], TRS(x1 - 0.4, y0, BZ + 0.12), 18, "#ffffff");
      c.sph(imat(S, { col: "#7ad8a0", em: [0.08, 0.3, 0.15], spec: 80, specK: 0.8 }), TRS(x1 - 0.4, y0 + 0.08, BZ + 0.12, 0, 0, 0, [0.085, 0.06, 0.085]), 14, "#ffffff");
    }
    // ================================================== the plain wall round props' BOARD (a thin honey picture rail above it)
    c.box(wood, LWIN.x1 + 0.15, BOARD_L[1] + BOARD_H / 2 + 0.25, BZ, X1, BOARD_L[1] + BOARD_H / 2 + 0.29, BZ + 0.03, "#9a6232");
    // ================================================== RIGHT: the SHELF unit (beakers, flasks, books) over a cupboard
    {
      const sx0 = 1.72, sx1 = 3.38, sz = BZ + 0.02, dep = 0.36;
      c.box(wood, sx0, 0, sz, sx1, 0.88, sz + dep + 0.04, "#8a5430");
      for (let i = 0; i < 3; i++) { const a = sx0 + 0.04 + i * ((sx1 - sx0 - 0.08) / 3); c.box(wood, a + 0.03, 0.1, sz + dep + 0.04, a + (sx1 - sx0 - 0.08) / 3 - 0.03, 0.8, sz + dep + 0.06, "#a0663a"); c.sph(P.brass, TRS(a + (sx1 - sx0 - 0.08) / 6, 0.62, sz + dep + 0.08, 0, 0, 0, 0.02), 8, "#f0c860"); }
      c.box(wood, sx0 - 0.03, 0.88, sz, sx1 + 0.03, 0.92, sz + dep + 0.08, "#6a3c1a");
      for (const x of [sx0, sx1 - 0.04]) c.box(wood, x, 0.92, sz, x + 0.04, 3.05, sz + dep, "#7a4a22");
      c.box(wood, sx0 - 0.04, 3.05, sz, sx1 + 0.04, 3.12, sz + dep + 0.04, "#6a3c1a");
      const shelves = [1.38, 1.86, 2.34, 2.82];
      for (const y of shelves) c.box(wood, sx0, y - 0.03, sz, sx1, y, sz + dep, "#8a5430");
      const books = imat(S, { map: spinesTex(), cut: true, rim: 0.05 });
      c.add(new THREE.PlaneGeometry(0.9, 0.24), books, TRS(sx0 + 0.5, 0.92 + 0.12, sz + 0.25), "#ffffff");
      c.add(new THREE.PlaneGeometry(0.75, 0.2), books, TRS(sx1 - 0.45, shelves[2] + 0.1, sz + 0.25), "#ffffff");
      // glassware: beakers (some with coloured liquid, a few GLOWING), round flasks, test-tube racks
      const liq = (col: string, em: C3) => { const m = imat(S, { col, em, spec: 60, specK: 0.6 }); this.glowM.push(m); return m; };
      const glowC: [string, C3][] = [["#7ad8a0", [0.15, 0.5, 0.25]], ["#ff9ac0", [0.5, 0.18, 0.3]], ["#ffc86a", [0.5, 0.32, 0.08]], ["#8ac8ff", [0.12, 0.25, 0.5]]];
      const beaker = (x: number, y: number, h: number, rr: number, k: number) => {
        c.lathe(glass, [[0.001, 0], [rr, 0], [rr, h], [rr + 0.01, h + 0.01], [rr - 0.004, h], [rr - 0.004, 0.006], [0.001, 0.006]], TRS(x, y, sz + 0.2), 18, "#ffffff");
        if (k >= 0) c.cyl(k < 4 ? liq(glowC[k][0], glowC[k][1]) : P.paint, rr - 0.006, rr - 0.006, h * 0.55, 16, TRS(x, y + h * 0.28, sz + 0.2), "#ffffff");
      };
      const flask = (x: number, y: number, s: number, k: number) => {
        c.lathe(glass, [[0.001, 0], [0.06 * s, 0.005], [0.09 * s, 0.07 * s], [0.06 * s, 0.14 * s], [0.02 * s, 0.17 * s], [0.02 * s, 0.27 * s], [0.026 * s, 0.28 * s], [0.001, 0.28 * s]], TRS(x, y, sz + 0.2), 18, "#ffffff");
        c.sph(liq(glowC[k][0], glowC[k][1]), TRS(x, y + 0.06 * s, sz + 0.2, 0, 0, 0, [0.075 * s, 0.055 * s, 0.075 * s]), 14, "#ffffff");
      };
      beaker(1.95, 1.38, 0.22, 0.07, 0); beaker(2.15, 1.38, 0.16, 0.06, -1); flask(2.4, 1.38, 1.1, 1); beaker(2.68, 1.38, 0.2, 0.065, 4); flask(3.05, 1.38, 0.9, 2);
      flask(1.98, 1.86, 1.0, 3); beaker(2.25, 1.86, 0.24, 0.075, 2); beaker(2.5, 1.86, 0.14, 0.05, -1);
      beaker(1.95, 2.34, 0.18, 0.06, 1); flask(2.25, 2.34, 1.2, 0);
      for (let i = 0; i < 5; i++) { c.rod(glass, v3(2.0 + i * 0.07, 2.82, sz + 0.18), v3(2.0 + i * 0.07, 3.0, sz + 0.18), 0.016, 8, "#ffffff"); }
      c.box(wood, 1.95, 2.84, sz + 0.1, 2.33, 2.87, sz + 0.26, "#a0663a");
      beaker(2.55, 2.82, 0.18, 0.07, 3); flask(2.95, 2.82, 0.9, 1);
    }
    // ================================================== the A-frame CHALKBOARD of doodles (right, in front of the cupboard)
    {
      const M = TRS(2.3, 0, -1.45, -0.35), dm = imat(S, { map: doodleTex(), self: [0.08, 0.08, 0.1], rim: 0.04 });
      for (const s of [1, -1]) {
        const leg = M.clone().multiply(TRS(0, 0, s * 0.03, 0, s * -0.15, 0));
        for (const lx of [-0.42, 0.42]) c.add(new THREE.BoxGeometry(0.045, 1.5, 0.04).translate(lx, 0.75, 0), wood, leg, "#8a5a32");
        c.add(new THREE.BoxGeometry(0.88, 0.05, 0.04).translate(0, 1.47, 0), wood, leg, "#8a5a32");
        if (s > 0) c.add(new THREE.PlaneGeometry(0.8, 0.6).translate(0, 1.12, 0.025), dm, leg, "#ffffff");
      }
    }
    // ================================================== potted FERNS (the corners), the round RUG under the table
    {
      const fern = (x: number, z: number, s: number) => {
        c.lathe(P.paint, [[0.001, 0], [0.16 * s, 0], [0.22 * s, 0.38 * s], [0.24 * s, 0.4 * s], [0.001, 0.4 * s]], TRS(x, 0, z), 18, "#b8643a");
        for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + q(); c.add(lump(0.07 * s, 0.32 * s, 0.03 * s, 900 + i, 0.1, 8, false), P.paint, TRS(x + Math.cos(a) * 0.12 * s, 0.62 * s, z + Math.sin(a) * 0.12 * s, -a + Math.PI / 2, 0, 0.85, 1), i % 2 ? "#4a8a44" : "#3a7a3e"); }
      };
      fern(-3.15, -2.25, 1.3); fern(3.15, -0.6, 1.1);
      c.add(new THREE.CircleGeometry(1.0, 48), imat(S, { map: rugTex(), cut: true, rim: 0.05 }), TRS(LTABLE_L[0], 0.006, LTABLE_L[2] - 0.15, 0, -Math.PI / 2, 0, [1.9, 1.2, 1]), "#ffffff");
    }
    // ================================================== THE ONE WARM LAMP: a green-glass banker's shade on a long cord
    {
      const [lx, ly, lz] = LAMP_L;
      c.rod(P.metal, v3(lx, CEIL - 0.2, lz), v3(lx, ly + 0.2, lz), 0.006, 5, "#2a2a30");
      c.cyl(P.brass, 0.05, 0.05, 0.03, 12, TRS(lx, CEIL - 0.21, lz), "#c8923a");
      c.cyl(P.brass, 0.025, 0.03, 0.08, 10, TRS(lx, ly + 0.17, lz), "#c8923a");
      c.add(new THREE.SphereGeometry(0.24, 28, 10, 0, TAU, 0, Math.PI * 0.42).scale(1, 0.75, 1), imat(S, { col: "#2f8a5a", spec: 90, specK: 1.0, rim: 0.5, self: [0.1, 0.25, 0.14] }), TRS(lx, ly - 0.02, lz), "#ffffff");
      c.torus(P.brass, 0.215, 0.008, TRS(lx, ly + 0.025, lz, 0, Math.PI / 2), "#e8b84a");
      this.lampEm = imat(S, { em: [2.6, 2.0, 1.1] });
      c.add(new THREE.CircleGeometry(0.2, 28), this.lampEm, TRS(lx, ly + 0.03, lz, 0, Math.PI / 2), "#ffffff");
      c.sph(this.lampEm, TRS(lx, ly + 0.06, lz, 0, 0, 0, 0.055), 12, "#ffffff");
    }
    // ================================================== a wall CLOCK (no numerals) on the right wall section + a coat hook with a lab coat
    {
      const cx = 2.55, cy = 3.32;
      c.cyl(P.wood, 0.17, 0.17, 0.04, 28, TRS(cx, cy, BZ + 0.02, 0, Math.PI / 2), "#6a3c1a");
      c.add(new THREE.CircleGeometry(0.145, 28), imat(S, { col: "#f4ecdc", self: [0.12, 0.12, 0.14] }), TRS(cx, cy, BZ + 0.042), "#ffffff");
      c.rod(P.paint, v3(cx, cy, BZ + 0.05), v3(cx, cy + 0.1, BZ + 0.05), 0.008, 5, INK); c.rod(P.paint, v3(cx, cy, BZ + 0.05), v3(cx + 0.07, cy - 0.03, BZ + 0.05), 0.008, 5, INK);
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    void BOARD_W;
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.lab) as Rig;
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...LAB);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ2);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5;
    // the lamp's warm SPOT cone straight down onto the table (+ the couple), soft edge
    const [lx, ly, lz] = LAMP_L;
    (S.u.uSpP.value as THREE.Vector4).set(LAB[0] + lx, LAB[1] + ly, LAB[2] + lz, Math.cos(0.72));
    (S.u.uSpD.value as THREE.Vector3).set(0, -1, -0.12).normalize();
    (S.u.uSpC.value as THREE.Vector3).set(...rg.spot);
    const L: LDef[] = [
      { p: W(lx, ly - 0.15, lz), c: rg.lamp, r: 1.05 },                                                    // THE LAMP (warm key)
      { p: W((LWIN.x0 + LWIN.x1) / 2, 2.0, BZ + 0.5), c: rg.win, r: 2.2 },                                 // the cool WINDOW fill
      { p: W((LWIN.x0 + LWIN.x1) / 2, 0.3, BZ + 1.2), c: [rg.win[0] * 0.5, rg.win[1] * 0.5, rg.win[2] * 0.5], r: 1.8 },
      { p: W(0.2, 2.2, 3.8), c: rg.fill, r: 4.5 },                                                         // a soft cool fill from the camera side
      { p: W(2.5, 1.9, BZ + 0.6), c: [0.12 * rg.glow, 0.22 * rg.glow, 0.18 * rg.glow], r: 0.9 },           // the beakers' faint glows
      { p: W(2.5, 2.9, BZ + 0.6), c: [0.22 * rg.glow, 0.12 * rg.glow, 0.16 * rg.glow], r: 0.8 },
      { p: W(lx, 0.9, lz + 0.2), c: [rg.lamp[0] * 0.16, rg.lamp[1] * 0.12, rg.lamp[2] * 0.08], r: 1.6 },  // warm bounce off the table
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(2.6 * rg.em, 2.0 * rg.em, 1.1 * rg.em);
    void this.glowM; void rrect;
  }
}
