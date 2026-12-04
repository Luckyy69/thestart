// OWNER: agent a (sets). BRAIN HQ (local to HQ, sets_layout HQD; shot 3 "hq"). Deja's FINAL control room (merged vertex-colour batches +
// its own sets_kit imat light rig), re-pointed to this story: only the CONSOLE CORNER is filmed (C3hq), so the room is one long front
// wall (z HQ_FRONT) under the PINK BRAIN-FOLD ceiling + a gyri frieze:
//   CONSOLE ZONE (x < ZL): dark TEAL riveted panels, a brass-trimmed recess round body's "LIVE" monitor (MONITOR_L), a gauge cluster +
//     a strip of indicator bulbs low on the left (clear of the officer's face: the wall behind it stays plain teal), a cable tray with
//     drooping cables, two caged work lamps, a HAZARD-striped floor mat under the console, the officer + the RUN! lever (RUNLEVER_L:
//     its 0.6 m stays clear), a red-orange warning band on the wall behind the lever (no words).
//   THE ARCHIVE (x > ZR, out of C3hq's frame): honey wood panelling, box-file shelves, banker's pendants (dim depth for any wider frame).
// Rig "hq" (rigAt, imat): dim + cosy: warm caged lamps, the monitor's cool spill, the console glow, the RUN! plate's warm red glow (a
// flash on the slam 120-130). HQD's camera space EMPTY. Nothing readable on any wall (no words).
import * as THREE from "three";
import { HQ, Look, MONITOR_L, MONITOR_W, MONITOR_H, CONSOLE_L, CONSOLE_W, RUNLEVER_L, hqAt } from "./story";
import { ctex, rng } from "../bridge/paint";
import { HQD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = HQD, FZ = D.front, BZ = 4.5, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the teal / panelling border on the front wall, the frieze line */
const ZL = 0.9, ZR = 0.9, FRIEZE = 3.55;

// ---------------------------------------------------------------- textures (deja's, under the bfHq prefix)
// ---------------------------------------------------------------- textures
/** BRAIN FOLDS (gyri): wormy ridges with darker sulci, tileable; pal = [base, ridge, sulcus, highlight] */
const gyriTex = (key: string, pal: [string, string, string, string], blur = 0, size = 512) => ctex("bfHqGyri" + key, size, size, (g, r) => {
  g.fillStyle = pal[0]; g.fillRect(0, 0, size, size);
  if (blur) g.filter = `blur(${blur}px)`;
  const worms: [number, number][][] = [];
  for (let i = 0; i < 34; i++) {
    let x = r() * size, y = r() * size, a = r() * TAU; const pts: [number, number][] = [];
    for (let k = 0; k < 16; k++) { pts.push([x, y]); a += (r() - 0.5) * 1.6; x += Math.cos(a) * size * 0.035; y += Math.sin(a) * size * 0.035; }
    worms.push(pts);
  }
  const pass = (col: string, lw: number, ox: number, oy: number) => {
    g.strokeStyle = col; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round";
    for (const w of worms) for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
      g.beginPath(); w.forEach(([x, y], k) => (k ? g.lineTo(x + dx + ox, y + dy + oy) : g.moveTo(x + dx + ox, y + dy + oy))); g.stroke();
    }
  };
  pass(pal[2], size * 0.075, 0, 0);
  pass(pal[1], size * 0.052, 0, 0);
  pass(pal[3], size * 0.016, -size * 0.008, -size * 0.01);
  g.filter = "none";
});
/** dark TEAL riveted panels (1.2 x 1.2 m tile) */
const tealTex = () => ctex("bfHqTeal", 512, 512, (g, r) => {
  g.fillStyle = "#2f5e62"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = i * 256, y = j * 256, gr = g.createLinearGradient(x, y, x + 256, y + 256);
    gr.addColorStop(0, "#3c7074"); gr.addColorStop(1, "#2a5458"); g.fillStyle = gr; rrect(g, x + 6, y + 6, 244, 244, 10); g.fill();
    g.strokeStyle = "rgba(10,30,34,0.8)"; g.lineWidth = 5; rrect(g, x + 6, y + 6, 244, 244, 10); g.stroke();
    g.strokeStyle = "rgba(160,220,220,0.18)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 14, y + 240); g.lineTo(x + 14, y + 14); g.lineTo(x + 240, y + 14); g.stroke();
    for (let k = 0; k < 6; k++) for (const [rx, ry] of [[x + 20 + k * 43, y + 22], [x + 20 + k * 43, y + 234], [x + 22, y + 20 + k * 43], [x + 234, y + 20 + k * 43]]) {
      g.fillStyle = "#1e3c40"; g.beginPath(); g.arc(rx, ry, 5, 0, TAU); g.fill(); g.fillStyle = "rgba(200,240,235,0.45)"; g.beginPath(); g.arc(rx - 1.5, ry - 1.5, 2, 0, TAU); g.fill();
    }
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "200,240,235" : "0,10,12"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** honey WOOD PANELLING (raised panels, 1.2 m wide x 2.1 m tile) */
const panelTex = () => ctex("bfHqPanel", 512, 896, (g, r) => {
  g.fillStyle = "#b8783e"; g.fillRect(0, 0, 512, 896);
  for (let x = 0; x < 512; x += 8) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,170" : "80,40,10"},${0.05 * r()})`; g.fillRect(x, 0, 8, 896); }
  for (const [y, h] of [[40, 380], [470, 380]] as [number, number][]) for (const x of [36, 276]) {
    const gr = g.createLinearGradient(x, y, x + 200, y + h); gr.addColorStop(0, "#d0904e"); gr.addColorStop(1, "#a86a34");
    g.fillStyle = gr; rrect(g, x, y, 200, h, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.75)"; g.lineWidth = 5; rrect(g, x, y, 200, h, 8); g.stroke();
    g.strokeStyle = "rgba(255,220,160,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 8, y + h - 8); g.lineTo(x + 8, y + 8); g.lineTo(x + 192, y + 8); g.stroke();
    for (let k = 0; k < 5; k++) { g.strokeStyle = "rgba(90,50,20,0.16)"; g.lineWidth = 2; g.beginPath(); const xx = x + 20 + r() * 160; g.moveTo(xx, y + 12); g.bezierCurveTo(xx + 8, y + h * 0.4, xx - 8, y + h * 0.6, xx + 3, y + h - 12); g.stroke(); }
  }
  g.fillStyle = "rgba(50,24,8,0.8)"; g.fillRect(0, 0, 512, 6); g.fillRect(0, 0, 4, 896);
});
const boardsTex = () => ctex("bfHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#a8744a", "#9c6a42", "#b07c50", "#966440"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(70,40,15,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.04 + r() * 0.08})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});


/** BOX FILES on a shelf (1 m strip): coloured spines with blank label windows + finger holes (no words) */
const filesTex = (seed: number) => ctex("bfHqFiles" + seed, 512, 160, (g) => {
  const r = rng(seed); g.fillStyle = "#3a2418"; g.fillRect(0, 0, 512, 160);
  let x = 4;
  while (x < 508) {
    const w = 36 + r() * 22, h = 118 + r() * 34, col = ["#3a6aa8", "#c84a3a", "#e8b84a", "#4a8a5a", "#8a5ab0", "#e8e0d0", "#2f6e64"][Math.floor(r() * 7)];
    g.fillStyle = col; g.fillRect(x, 160 - h, w - 3, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, 160 - h, w - 3, h);
    g.fillStyle = "#fbf3dc"; g.fillRect(x + 7, 160 - h + 14, w - 17, 26); g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = 2; g.strokeRect(x + 7, 160 - h + 14, w - 17, 26);
    g.fillStyle = "rgba(0,0,0,0.6)"; g.beginPath(); g.arc(x + w / 2 - 1.5, 160 - h * 0.35, 6, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x + 3, 160 - h + 4, 4, h - 8);
    x += w;
  }
});
/** a little round GAUGE (no words): brass rim, cream face, green / amber / red zones, a needle */
const dialTex = (k: number) => ctex("bfHqDial" + k, 256, 256, (g) => {
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 106, 0, TAU); g.fill(); g.lineWidth = 3; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 16;
  for (const [u0, u1, c] of [[0, 0.5, "#3cae5a"], [0.5, 0.75, "#f0b83a"], [0.75, 1, "#d42a2a"]] as [number, number, string][]) { g.strokeStyle = c; g.beginPath(); g.arc(128, 128, 80, a0 + (a1 - a0) * u0, a0 + (a1 - a0) * u1); g.stroke(); }
  for (let i = 0; i <= 16; i++) { const a = a0 + ((a1 - a0) * i) / 16; g.strokeStyle = INK; g.lineWidth = i % 4 ? 2 : 4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102); g.stroke(); }
  const na = a0 + (a1 - a0) * k;
  g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 78, 128 + Math.sin(na) * 78); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(96, 80, 36, 16, -0.6, 0, TAU); g.fill();
});
/** hazard stripes (the floor mat under the console) */
const hazTex = () => ctex("bfHqHaz", 256, 256, (g) => {
  g.fillStyle = "#1e1a1e"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#ffc82a";
  for (let i = -8; i < 8; i++) { g.beginPath(); g.moveTo(i * 48, 0); g.lineTo(i * 48 + 24, 0); g.lineTo(i * 48 + 24 + 256, 256); g.lineTo(i * 48 + 256, 256); g.closePath(); g.fill(); }
  g.strokeStyle = "#1e1a1e"; g.lineWidth = 22; g.strokeRect(0, 0, 256, 256);
});
/** the warning band behind the RUN! lever: red-orange chevrons on dark (no words) */
const bandTex = () => ctex("bfHqBand", 512, 128, (g) => {
  g.fillStyle = "#3a1414"; g.fillRect(0, 0, 512, 128);
  for (let x = -64; x < 576; x += 64) { g.fillStyle = "#e8502a"; g.beginPath(); g.moveTo(x, 20); g.lineTo(x + 30, 20); g.lineTo(x + 58, 64); g.lineTo(x + 30, 108); g.lineTo(x, 108); g.lineTo(x + 28, 64); g.closePath(); g.fill(); }
  g.strokeStyle = "#ffc82a"; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120);
});

// ---------------------------------------------------------------- the rig per look
type Rig = { au: C3; ad: C3; lamp: C3; mon: C3; cons: C3; fill: C3; pend: C3; plate: C3; em: number; bulb: C3; bulbRed: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  // dim + cosy: warm caged lamps + green-glass pendants, the monitor's cool spill, the RUN! plate's warm red, a cool camera fill
  hq: { au: [0.24, 0.21, 0.3], ad: [0.16, 0.11, 0.1], lamp: [1.3, 0.85, 0.44], mon: [0.4, 0.66, 0.95], cons: [0.32, 0.42, 0.3],
    fill: [0.24, 0.25, 0.4], pend: [1.1, 0.95, 0.5], plate: [1.1, 0.26, 0.14], em: 1, bulb: [0.25, 1.5, 0.45], bulbRed: [1.2, 0.12, 0.08] },
};

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private cageEm: THREE.ShaderMaterial; private pendEm: THREE.ShaderMaterial; private bulbG: THREE.ShaderMaterial; private bulbR: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HQ);
    const tealM = imat(S, { map: tealTex(), rep: [1 / 1.2, 1 / 1.2], spec: 30, specK: 0.2, rim: 0.05 });
    const panelM = imat(S, { map: panelTex(), rep: [1 / 1.2, 1 / 2.1], spec: 26, specK: 0.18, rim: 0.05 });
    const floorM = imat(S, { map: boardsTex(), rep: [0.8, 0.8], spec: 40, specK: 0.22 });
    const pinkM = imat(S, { map: gyriTex("pink", ["#e8909e", "#f6b4bc", "#b85a72", "#ffe0e0"]), rep: [1 / 1.6, 1 / 1.6], rim: 0.1 });
    const wood = P.wood, brass = P.brass;
    // ================================================== THE SHELL: floor, the front wall in two zones, sides, back, ceiling
    b.add(flat(X0, FZ, X1, BZ, 0), floorM);
    b.add(wallZ(X0, ZL, 0, FRIEZE, FZ), tealM);
    b.add(wallZ(ZR, X1, 0, FRIEZE, FZ), panelM);
    b.add(wallZ(X0, X1, FRIEZE, CEIL, FZ), pinkM);                                                    // the gyri frieze along the top
    b.add(wallZ(X0, X1, 0, CEIL, BZ), panelM);
    b.add(wallX(X0, FZ, BZ, 0, CEIL), tealM);
    b.add(wallX(X1, FZ, BZ, 0, CEIL), panelM);
    b.add(flat(X0, FZ, X1, BZ, CEIL), pinkM);
    // the pink BRAIN-FOLD ceiling: soft lumps + long ridges (folds) hanging a little below it
    for (let i = 0; i < 18; i++) c.add(new THREE.SphereGeometry(0.4 + (i % 3) * 0.07, 14, 8, 0, TAU, 0, Math.PI / 2), pinkM, TRS(-3.5 + (i % 9) * 0.88, CEIL + 0.02, -2.5 + Math.floor(i / 9) * 1.7 + ((i * 37) % 5) * 0.12, 0, Math.PI, 0, [1.3, 0.42, 1.1]), "#ffffff");
    for (let i = 0; i < 10; i++) c.add(new THREE.CapsuleGeometry(0.1, 1.3, 4, 10), pinkM, TRS(-3.6 + i * 0.8, CEIL - 0.04, FZ + 0.3, 0.3 * Math.sin(i * 1.7), 0, Math.PI / 2), "#ffffff");
    // the frieze's honey crown rail, the skirting, the zone pillar
    c.box(wood, X0, FRIEZE - 0.08, FZ, X1, FRIEZE, FZ + 0.07, "#8a5228");
    c.box(wood, X0, 0, FZ, X1, 0.14, FZ + 0.05, "#6a3c1a");
    c.box(wood, ZL - 0.07, 0, FZ, ZL + 0.07, FRIEZE, FZ + 0.08, "#b8824a");
    // ================================================== THE CONSOLE ZONE (teal)
    {
      const [mx, my] = MONITOR_L, mw = MONITOR_W, mh = MONITOR_H;
      // the monitor RECESS: a darker panel + a brass trim frame round body's monitor (behind it: z <= FZ + 0.03)
      c.box(P.paint, mx - mw / 2 - 0.22, my - mh / 2 - 0.2, FZ, mx + mw / 2 + 0.22, my + mh / 2 + 0.2, FZ + 0.012, "#1c3236");
      for (const [x0, y0, x1, y1] of [[mx - mw / 2 - 0.26, my + mh / 2 + 0.16, mx + mw / 2 + 0.26, my + mh / 2 + 0.24], [mx - mw / 2 - 0.26, my - mh / 2 - 0.24, mx + mw / 2 + 0.26, my - mh / 2 - 0.16],
        [mx - mw / 2 - 0.26, my - mh / 2 - 0.16, mx - mw / 2 - 0.18, my + mh / 2 + 0.16], [mx + mw / 2 + 0.18, my - mh / 2 - 0.16, mx + mw / 2 + 0.26, my + mh / 2 + 0.16]] as [number, number, number, number][])
        c.box(brass, x0, y0, FZ, x1, y1, FZ + 0.03, "#d8a83a");
      for (const [x, y] of [[mx - mw / 2 - 0.22, my + mh / 2 + 0.2], [mx + mw / 2 + 0.22, my + mh / 2 + 0.2], [mx - mw / 2 - 0.22, my - mh / 2 - 0.2], [mx + mw / 2 + 0.22, my - mh / 2 - 0.2]])
        c.sph(brass, TRS(x, y, FZ + 0.035, 0, 0, 0, 0.03), 8, "#f0c860");
      // the GAUGE cluster (left of the monitor: clear of the officer's face; below the watermark corner)
      const px = -3.05, y0 = 0.95, y1 = 2.35;
      c.rbox(wood, 0.66, y1 - y0, 0.06, 0.03, TRS(px, (y0 + y1) / 2, FZ + 0.03), "#5a3420");
      c.rbox(brass, 0.72, y1 - y0 + 0.06, 0.03, 0.02, TRS(px, (y0 + y1) / 2, FZ + 0.01), "#c8923a");
      ([[px - 0.1, 2.05, 0.17, 0.35], [px - 0.1, 1.62, 0.15, 0.62], [px - 0.1, 1.2, 0.17, 0.85]] as [number, number, number, number][]).forEach(([x, y, rr, k], i) => {
        c.cyl(brass, rr * 1.02, rr * 1.06, 0.06, 28, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#d8a83a");
        c.add(new THREE.CircleGeometry(rr, 36), imat(S, { map: dialTex(k), self: [0.14, 0.12, 0.1], spec: 60, specK: 0.5 }), TRS(x, y, FZ + 0.122 + i * 0.0001));
      });
      this.bulbG = imat(S, { em: [0.25, 1.5, 0.45] }); this.bulbR = imat(S, { em: [1.2, 0.12, 0.08] });
      for (let i = 0; i < 5; i++) {
        const x = px + 0.22, y = 1.1 + i * 0.25, red = i % 3 === 0;
        c.cyl(P.metal, 0.04, 0.045, 0.03, 12, TRS(x, y, FZ + 0.075, 0, Math.PI / 2), "#3a3a42");
        c.add(new THREE.SphereGeometry(0.032, 12, 8, 0, TAU, 0, Math.PI / 2), red ? this.bulbR : this.bulbG, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#ffffff");
      }
      // a short strip of indicator bulbs low over the console's left end (left of the officer's face: the wall behind him stays plain)
      c.box(brass, -2.72, 1.22, FZ, -2.05, 1.28, FZ + 0.025, "#c8923a");
      for (let i = 0; i < 5; i++) c.add(new THREE.SphereGeometry(0.026, 10, 6, 0, TAU, 0, Math.PI / 2), i % 4 === 1 ? this.bulbR : this.bulbG, TRS(-2.64 + i * 0.13, 1.25, FZ + 0.03, 0, Math.PI / 2), "#ffffff");
      // the cable TRAY high on the wall + drooping cables (decor) down to behind the console
      c.box(P.metal, X0, 3.18, FZ, ZL - 0.08, 3.22, FZ + 0.22, "#4a5258");
      c.box(P.metal, X0, 3.22, FZ + 0.2, ZL - 0.08, 3.3, FZ + 0.22, "#4a5258");
      const q = rng(311);
      for (let i = 0; i < 4; i++) {
        const xa = -3.7 + i * 0.25 + q() * 0.1, col = ["#c84a3a", "#3a6aa8", "#e8b84a", "#2a2a2a"][i];
        c.tube(P.rubber, [v3(xa, 3.2, FZ + 0.12), v3(xa + 0.15, 2.9 - 0.1 * i, FZ + 0.1), v3(xa + 0.3, 2.65, FZ + 0.06), v3(xa + 0.5, 1.6, FZ + 0.05), v3(xa + 0.9, 0.9, FZ + 0.08)], 0.018, 30, col, 6);
      }
      for (let i = 0; i < 3; i++) { const xa = -0.55 - i * 0.18; c.tube(P.rubber, [v3(xa, 3.2, FZ + 0.12), v3(xa - 0.05, 3.0, FZ + 0.12), v3(xa - 0.1, 2.9 + 0.05 * i, FZ + 0.14), v3(xa - 0.4, 3.05, FZ + 0.13), v3(xa - 0.55, 3.2, FZ + 0.12)], 0.016, 24, ["#e8b84a", "#c84a3a", "#3a8a5a"][i], 6); }
      // the HAZARD-striped rubber mat under the console, the officer + the RUN! lever
      const [cx0] = CONSOLE_L, mcx = (cx0 - CONSOLE_W / 2 + RUNLEVER_L[0] + 0.45) / 2, mw2 = RUNLEVER_L[0] + 0.45 - (cx0 - CONSOLE_W / 2) + 0.2;
      c.rbox(P.rubber, mw2 + 0.12, 0.02, 1.5, 0.008, TRS(mcx, 0.01, -1.85), "#2a2626");
      c.add(new THREE.PlaneGeometry(mw2, 1.38), imat(S, { map: hazTex(), rep: [mw2 / 1.2, 1.2], self: [0.1, 0.08, 0.03], spec: 30, specK: 0.2 }), TRS(mcx, 0.021, -1.85, 0, -Math.PI / 2), "#ffffff");
      // a warning band on the wall behind the RUN! lever (chevrons, no words) + two brass bolts
      const lx = RUNLEVER_L[0];
      c.add(new THREE.PlaneGeometry(1.0, 0.25), imat(S, { map: bandTex(), self: [0.12, 0.08, 0.06], spec: 30, specK: 0.2 }), TRS(lx, 0.62, FZ + 0.02), "#ffffff");
      c.box(P.paint, lx - 0.52, 0.48, FZ, lx + 0.52, 0.76, FZ + 0.015, "#1e1a1e");
      // two CAGED work lamps high on the teal wall (warm practicals)
      this.cageEm = imat(S, { em: [1.8, 1.2, 0.6] });
      for (const lx2 of [-3.55, 0.25]) {
        c.box(P.metal, lx2 - 0.06, 2.95, FZ, lx2 + 0.06, 3.07, FZ + 0.03, "#3a3a42");
        c.rod(P.metal, v3(lx2, 3.0, FZ + 0.03), v3(lx2, 2.96, FZ + 0.2), 0.015, 6, "#3a3a42");
        c.sph(this.cageEm, TRS(lx2, 2.9, FZ + 0.24, 0, 0, 0, [0.07, 0.09, 0.07]), 12, "#ffffff");
        for (let k = 0; k < 4; k++) c.torus(P.metal, 0.085, 0.006, TRS(lx2, 2.9, FZ + 0.24, (k * Math.PI) / 4, 0, 0), "#2a2a32", TAU, 5);
        c.torus(P.metal, 0.085, 0.007, TRS(lx2, 2.9, FZ + 0.24, 0, Math.PI / 2, 0), "#2a2a32", TAU, 5);
      }
    }
    // ================================================== THE ARCHIVE (honey panelling, box-file shelves, the pendants: out of frame depth)
    {
      const shelf = (x0: number, x1: number, y: number, seed: number) => {
        c.box(wood, x0, y - 0.04, FZ, x1, y, FZ + 0.34, "#8a5228");
        for (const x of [x0 + 0.05, x1 - 0.05]) c.box(brass, x - 0.015, y - 0.16, FZ, x + 0.015, y - 0.04, FZ + 0.25, "#c8923a");
        const len = x1 - x0 - 0.06, g = new THREE.PlaneGeometry(len, 0.4), uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len);
        c.add(g, imat(S, { map: filesTex(seed), rep: [1, 1], self: [0.06, 0.05, 0.04], rim: 0.04 }), TRS((x0 + x1) / 2, y + 0.2, FZ + 0.24), "#ffffff");
        c.box(P.paint, x0 + 0.03, y, FZ + 0.01, x1 - 0.03, y + 0.4, FZ + 0.22, "#3a2418");
      };
      shelf(ZR + 0.2, X1 - 0.05, 1.4, 31); shelf(ZR + 0.2, X1 - 0.05, 2.0, 32); shelf(ZR + 0.2, X1 - 0.05, 2.6, 33);
      this.pendEm = imat(S, { em: [1.8, 1.5, 0.8] });
      for (const [px, pz] of [[1.8, -1.6], [3.1, -1.4]] as [number, number][]) {
        c.rod(P.metal, v3(px, CEIL, pz), v3(px, 3.78, pz), 0.006, 4, "#3a3a42");
        c.lathe(P.glass, [[0.001, 0.2], [0.06, 0.2], [0.24, 0.02], [0.25, 0], [0.23, 0.01], [0.001, 0.18]], TRS(px, 3.58, pz), 24, "#2f8a52");
        c.sph(this.pendEm, TRS(px, 3.6, pz, 0, 0, 0, 0.07), 10, "#ffffff");
      }
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.hq) as Rig, st = hqAt(id, t);
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HQ);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, FZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, BZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
    // the RUN! plate glows warm red; the SLAM (120-130) flashes it (a quick pulse peaking on the hit at 127)
    const fl = f >= 118 && f < 140 ? Math.exp(-Math.pow((f - 127) / 4, 2)) : 0, live = 0.92 + 0.08 * Math.sin(st.live * TAU);
    const [cx, , cz] = CONSOLE_L, [rx, , rz] = RUNLEVER_L;
    const L: LDef[] = [
      { p: W(MONITOR_L[0], MONITOR_L[1] - 0.2, FZ + 0.7), c: k3(rg.mon, live), r: 1.6 },             // the monitor's cool spill
      { p: W(cx, 1.45, cz + 0.4), c: rg.cons, r: 1.1 },                                                // the console's glow
      { p: W(-3.55, 2.85, FZ + 0.45), c: rg.lamp, r: 1.6 },                                            // the caged lamps
      { p: W(0.25, 2.85, FZ + 0.45), c: rg.lamp, r: 1.6 },
      { p: W(1.8, 3.45, -1.6), c: rg.pend, r: 2.1 },                                                   // the banker's pendants
      { p: W(3.1, 3.45, -1.4), c: rg.pend, r: 2.1 },
      { p: W(-0.6, 2.6, 3.4), c: rg.fill, r: 4.8 },                                                    // a soft cool fill from the camera side
      { p: W(rx, 0.75, rz + 0.45), c: k3(rg.plate, 1 + 2.2 * fl), r: 1.0 + 0.6 * fl },                 // the RUN! plate's warm red glow
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.cageEm.uniforms.uEm.value as THREE.Vector3).set(1.8 * rg.em, 1.2 * rg.em, 0.6 * rg.em);
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(1.6 * rg.em, 1.4 * rg.em, 0.75 * rg.em);
    (this.bulbG.uniforms.uEm.value as THREE.Vector3).set(...rg.bulb);
    (this.bulbR.uniforms.uEm.value as THREE.Vector3).set(...k3(rg.bulbRed, 1 + 1.5 * fl));
  }
}
