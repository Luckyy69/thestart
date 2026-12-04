// OWNER: agent a (sets). THE STREET CORNER (local to STREET, sets_layout STREETD; shots 1 "street", 4 THE PEAK "meme", 9 "dusk").
// A storybook T-junction in the low late sun, lit by the WORLD rig (bridge two-tone + the world sun's shadow map: the cast, the
// props and the set agree, and the "meme" / "dusk" looks re-light it at once; chili sets_street technique):
//   THE CORNER BLOCK (screen-right; x > STREETD.bx, z > STREETD.bz, a ROUNDED corner): warm apricot plaster, a little corner
//     SHOP on the ground floor (a green shopfront, a bay of cakes / plants / books on show: NO words, NO logos), a striped AWNING
//     wrapping round the corner with a scalloped valance, first-floor windows with shutters + FLOWER BOXES (their blooms peek in
//     at the top of the hook frame).
//   THE PAVEMENTS (flagstones, granite kerbs, a ROUNDED kerb at the corner) + cobbled roads: the main road (x < kerb) ends at
//     the CROSS STREET (z < kerbZ, along x) = the T-junction. The low sun (looks SUN_BEARING street: nearly straight down the
//     cross street from screen-right) lays a golden band across the cross street; the corner block throws the pavement in front
//     of the shop into BLUE shade (BEAN walks out of the sun into it).
//   THE FAR ROW across the cross street (facing the lens): low cottages (calm pale plaster directly behind BEAN's head in the
//     close framings), shutters, window boxes, a big round tree on the far pavement (screen-left), a slim tree (screen-right);
//     low enough that a band of SKY + soft clouds shows above the roofs.
//   THE LEFT BLOCK across the main road, a lamp post on the kerb at the corner (lit at dusk), distant rooftops + trees.
//   PEAK ("meme"): the same street re-lit pop-art + THE MEME BACKDROP: a hot pop-art SUNBURST with halftone dots right behind
//     BEAN (a plane across the cross street: it hides the far row), turning on memeAt.burst; hot pink clouds.
//   DUSK: the rosy sky, the lamp post + the shop window + a few cottage windows lit warm.
// Keep STREETD's camera space EMPTY; BEAN_WALK / GPA_WALK clear; nothing readable anywhere (no words at all).
import * as THREE from "three";
import { STREET, SHOTS, memeAt, Look, PAVE_Y as STORY_PAVE_Y } from "./story";
import { STREETD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng, cobbleHD, stoneHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg, house } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, D = STREETD;
const BX = D.bx, BZ = D.bz, RR = D.rr, KX = D.kerb, KZ = D.kerbZ, FKZ = D.farKerbZ, FZ = D.farZ, PAVE_Y = STORY_PAVE_Y;
/** the rounded corner's centre */
const CC = { x: BX + RR, z: BZ + RR };
/** the lamp post (on the near pavement at the corner kerb, screen-left behind BEAN; local) */
export const LAMPPOST_L: [number, number, number] = [KX + 0.32, PAVE_Y, KZ + 0.3];
/** the lamp's glass centre (local) */
export const LAMPGLASS_L: [number, number, number] = [LAMPPOST_L[0], PAVE_Y + 3.61, LAMPPOST_L[2]];
/** the shop window on the pavement face (x = BX - 0.12): z range, y range (local) */
export const SHOPW = { x: BX - 0.12, z0: -0.28, z1: 1.3, y0: 0.5, y1: 2.12 };

// ---------------------------------------------------------------- painted textures
type Win = { x: number; y: number; w: number; h: number; sh?: boolean };
type Fac = { wall: string; trim: string; shutter: string; glass: string; wins: Win[]; door?: { x: number; w: number; h: number; col: string }; plinth?: string };
/** a facade W x H metres at PX px / m: plaster (soft blotches), a plinth, windows with trim + glass + glints + shutters, a door */
const facadeTex = (key: string, Wm: number, Hm: number, o: Fac, PX = 96) => ctex("djStFac" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g, r) => {
  const W = Wm * PX, H = Hm * PX, X = (x: number) => x * PX, Y = (y: number) => H - y * PX;
  g.fillStyle = o.wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < Wm * Hm * 3; i++) {
    const x = r() * W, y = r() * H, rad = X(0.3 + r() * 1.0), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? "rgba(255,250,235,0.10)" : "rgba(120,80,60,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < Wm * Hm * 40; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "80,50,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  if (o.plinth) { g.fillStyle = o.plinth; g.fillRect(0, Y(0.5), W, X(0.5)); g.fillStyle = "rgba(40,24,30,0.35)"; g.fillRect(0, Y(0.5), W, 3); }
  for (const w of o.wins) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y), tw = X(0.07);
    if (w.sh) for (const s of [-1, 1]) {                                    // louvred shutters either side
      const sx = s < 0 ? x0 - tw - X(w.w / 2) : x1 + tw;
      g.fillStyle = o.shutter; g.fillRect(sx, y0, X(w.w / 2), y1 - y0);
      g.strokeStyle = "rgba(20,14,24,0.55)"; g.lineWidth = 3; g.strokeRect(sx + 1.5, y0 + 1.5, X(w.w / 2) - 3, y1 - y0 - 3);
      for (let k = y0 + 10; k < y1 - 6; k += 9) { g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(sx + 5, k, X(w.w / 2) - 10, 3); g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(sx + 5, k - 2, X(w.w / 2) - 10, 2); }
    }
    // the trim + the glass (mid blue-violet, never black) + two diagonal glints + a curtain on one side
    g.fillStyle = o.trim; g.fillRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, o.glass); gl.addColorStop(1, "#8a8ab8");
    g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (r() < 0.6) { g.fillStyle = "rgba(255,246,230,0.75)"; const cw = (x1 - x0) * (0.22 + 0.1 * r()); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cw, y0); g.quadraticCurveTo(x0 + cw * 0.5, (y0 + y1) / 2, x0 + cw * 0.8, y1); g.lineTo(x0, y1); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = X(0.05);
    for (const k of [0.25, 0.42]) { g.beginPath(); g.moveTo(x0 + (x1 - x0) * k, y1 - 4); g.lineTo(x0 + (x1 - x0) * (k + 0.3), y0 + 4); g.stroke(); }
    g.fillStyle = o.trim; g.fillRect((x0 + x1) / 2 - X(0.025), y0, X(0.05), y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - X(0.025), x1 - x0, X(0.05));
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    g.fillStyle = "rgba(255,250,235,0.9)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6, x1 - x0 + 3.2 * tw, X(0.06));   // the sill
  }
  if (o.door) {
    const d = o.door, x0 = X(d.x - d.w / 2), x1 = X(d.x + d.w / 2), y0 = Y(d.h), y1 = Y(0.04), rr = (x1 - x0) / 2;
    g.fillStyle = o.trim; g.beginPath(); g.moveTo(x0 - 10, y1); g.lineTo(x0 - 10, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr + 10, Math.PI, 0); g.lineTo(x1 + 10, y1); g.fill();
    g.fillStyle = d.col; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4;
    for (const k of [0.18, 0.5, 0.82]) g.strokeRect(x0 + (x1 - x0) * 0.12, y0 + rr + (y1 - y0 - rr) * (k - 0.13), (x1 - x0) * 0.76, (y1 - y0 - rr) * 0.22);
    g.fillStyle = "#e8c050"; g.beginPath(); g.arc(x1 - X(0.12), (y0 + y1) / 2 + 10, X(0.035), 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.stroke();
  }
});
/** the LIT-window mask for the same layout (dusk): warm glass on a few seeded windows, black elsewhere */
const litTex = (key: string, Wm: number, Hm: number, wins: Win[], seed: number, PX = 48) => ctex("djStLit" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g) => {
  const r = rng(seed), H = Hm * PX;
  g.fillStyle = "#000"; g.fillRect(0, 0, Wm * PX, H);
  for (const w of wins) {
    if (r() < 0.45) continue;
    const gr = g.createLinearGradient(0, H - (w.y + w.h) * PX, 0, H - w.y * PX); gr.addColorStop(0, "#ffb860"); gr.addColorStop(1, "#ffe0a0");
    g.fillStyle = gr; g.fillRect((w.x - w.w / 2) * PX, H - (w.y + w.h) * PX, w.w * PX, w.h * PX);
    g.fillStyle = "#000"; g.fillRect((w.x - 0.025) * PX, H - (w.y + w.h) * PX, 0.05 * PX, w.h * PX); g.fillRect((w.x - w.w / 2) * PX, H - (w.y + w.h / 2 + 0.025) * PX, w.w * PX, 0.05 * PX);
  }
});
/** the awning canvas: wide stripes, soft fold shading, a sun-faded top band */
const awningTex = () => ctex("djStAwn", 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fbf1dc" : "#2f8a6a"; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(40,30,30,0.12)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "60,40,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.14)"; g.fillRect(0, 0, 512, 36);
});
const valTex = () => ctex("djStVal", 512, 64, (g) => {
  g.clearRect(0, 0, 512, 64);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? "#fbf1dc" : "#2f8a6a"; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
});
/** the shop's WINDOW DISPLAY (no words): a tiered cake stand, a jar of sweets, potted plants, a stack of books, bunting */
const displayTex = () => ctex("djStDisplay", 1024, 1024, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 1024); bg.addColorStop(0, "#5a3a3a"); bg.addColorStop(0.55, "#7a4a3a"); bg.addColorStop(1, "#4a2a2a");
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 1024);
  for (const y of [360, 640]) { g.fillStyle = "#c8945a"; g.fillRect(0, y, 1024, 22); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, y + 22, 1024, 14); }
  g.fillStyle = "#d8a66a"; g.fillRect(0, 900, 1024, 124);
  g.strokeStyle = "#f4e8d0"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(512, 150, 1024, 60); g.stroke();
  for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11, x = u * 1024, y = 60 + 180 * u * (1 - u) + 4; g.fillStyle = ["#e8483a", "#ffd23a", "#3a8ad8", "#58c07a", "#f06aa8"][i % 5]; g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x + 30, y); g.lineTo(x, y + 56); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  const ink = (lw = 5) => { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
  g.fillStyle = "#c8a070"; g.fillRect(506, 500, 12, 390);
  for (const [y, w] of [[880, 300], [700, 230], [520, 160]] as [number, number][]) {
    g.fillStyle = "#f4f0ea"; g.beginPath(); g.ellipse(512, y, w / 2 + 20, 16, 0, 0, TAU); g.fill(); ink(4);
    for (let k = 0; k < Math.round(w / 70); k++) {
      const x = 512 - w / 2 + 35 + k * 70; g.fillStyle = ["#ff9ab8", "#ffe08a", "#a8e0c8", "#c8a8ff"][(k + y) % 4];
      g.beginPath(); g.moveTo(x - 28, y - 8); g.lineTo(x - 24, y - 62); g.quadraticCurveTo(x, y - 92, x + 24, y - 62); g.lineTo(x + 28, y - 8); g.closePath(); g.fill(); ink(4);
      g.fillStyle = "#e8241e"; g.beginPath(); g.arc(x, y - 88, 9, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(x - 18, y - 56, 8, 30);
    }
  }
  for (const [x, y, s] of [[150, 900, 1.1], [300, 640, 0.8], [120, 360, 0.75]] as [number, number, number][]) {
    g.fillStyle = "#c8643a"; g.beginPath(); g.moveTo(x - 50 * s, y - 80 * s); g.lineTo(x + 50 * s, y - 80 * s); g.lineTo(x + 38 * s, y); g.lineTo(x - 38 * s, y); g.closePath(); g.fill(); ink(4);
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.32; g.fillStyle = k % 2 ? "#4e9a38" : "#3f8a34"; g.beginPath(); g.ellipse(x + Math.cos(a) * 60 * s, y - 80 * s + Math.sin(a) * 70 * s, 18 * s, 44 * s, a + Math.PI / 2, 0, TAU); g.fill(); ink(3); }
    if (s > 1) for (let k = 0; k < 5; k++) { g.fillStyle = "#ff6a8a"; g.beginPath(); g.arc(x - 50 + k * 25, y - 170 - (k % 2) * 30, 13, 0, TAU); g.fill(); ink(3); }
  }
  const BK = ["#3a6aa8", "#c84a3a", "#e8b84a", "#4a8a5a", "#8a4ab8", "#e87a3a"];
  for (let k = 0; k < 6; k++) { const y = 900 - k * 38, w = 210 - (k % 3) * 18, x = 800 - w / 2 + (k % 2) * 10; g.fillStyle = BK[k]; g.fillRect(x, y - 36, w, 34); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, y - 36, w, 34); g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(x + 14, y - 26, 10, 14); }
  g.fillStyle = "rgba(230,240,255,0.55)"; g.beginPath(); g.moveTo(760, 640); g.lineTo(760, 470); g.quadraticCurveTo(760, 440, 790, 440); g.lineTo(890, 440); g.quadraticCurveTo(920, 440, 920, 470); g.lineTo(920, 640); g.closePath(); g.fill(); ink(5);
  for (let k = 0; k < 40; k++) { g.fillStyle = ["#ff4a6a", "#ffd23a", "#4ac8ff", "#7ae05a", "#ff8a3a"][k % 5]; g.beginPath(); g.arc(775 + r() * 130, 480 + r() * 150, 11, 0, TAU); g.fill(); }
  g.fillStyle = "#e8483a"; g.fillRect(770, 420, 140, 26); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(770, 420, 140, 26);
  g.fillStyle = "#5ab0c8"; g.beginPath(); g.ellipse(820, 300, 70, 56, 0, 0, TAU); g.fill(); ink(5);
  g.strokeStyle = "#5ab0c8"; g.lineWidth = 12; g.beginPath(); g.moveTo(888, 290); g.quadraticCurveTo(940, 260, 950, 230); g.stroke();
  for (const x of [620, 690]) { g.fillStyle = "#fbe8d0"; g.fillRect(x - 26, 300, 52, 56); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 26, 300, 52, 56); }
  const vg = g.createRadialGradient(512, 560, 200, 512, 560, 760); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,10,20,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 1024, 1024);
});
/** the shop window's lit mask at dusk (warm, brighter at the centre) */
const displayLitTex = () => ctex("djStDisplayLit", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 150, 10, 128, 140, 190); gr.addColorStop(0, "#ffd890"); gr.addColorStop(0.7, "#b8783a"); gr.addColorStop(1, "#4a2a18");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** clay roof tiles (2 m x 1.6 m per repeat) */
const roofTile = (col: string) => ctex("djStRoofT" + col, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) {
    const x = i * 32 + (j % 2 ? 16 : 0), y = j * 32;
    g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "60,30,30"},${0.06 + 0.08 * r()})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(40,20,30,0.45)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.stroke();
  }
});
/** the pop-art SUNBURST (the meme backdrop): alternating hot rays, HALFTONE dots that grow outward, a pale hot core */
const burstTex = () => ctex("djStBurst", 2048, 2048, (g) => {
  const c = 1024, n = 24, cols = ["#ffd21a", "#ff7a1a", "#ffd21a", "#ff3a8a"];
  for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU; g.fillStyle = cols[i % 4]; g.beginPath(); g.moveTo(c, c); g.arc(c, c, 1500, a0, a1); g.closePath(); g.fill(); }
  for (let y = 0; y < 2048; y += 34) for (let x = (y / 34) % 2 ? 17 : 0; x < 2048; x += 34) {
    const d = Math.hypot(x - c, y - c) / 1024; if (d < 0.28) continue;
    g.fillStyle = "rgba(200,20,90,0.3)"; g.beginPath(); g.arc(x, y, Math.min(15, 3 + 13 * (d - 0.28)), 0, TAU); g.fill();
  }
  g.strokeStyle = "rgba(70,10,60,0.6)"; g.lineWidth = 7;
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; g.beginPath(); g.moveTo(c + Math.cos(a) * 240, c + Math.sin(a) * 240); g.lineTo(c + Math.cos(a) * 1500, c + Math.sin(a) * 1500); g.stroke(); }
  const core = g.createRadialGradient(c, c, 0, c, c, 440); core.addColorStop(0, "rgba(255,252,220,1)"); core.addColorStop(0.55, "rgba(255,238,150,0.95)"); core.addColorStop(1, "rgba(255,210,90,0)");
  g.fillStyle = core; g.beginPath(); g.arc(c, c, 440, 0, TAU); g.fill();
  const ed = g.createRadialGradient(c, c, 860, c, c, 1024); ed.addColorStop(0, "rgba(0,0,0,0)"); ed.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = ed; g.fillRect(0, 0, 2048, 2048); g.globalCompositeOperation = "source-over";
});

// ---------------------------------------------------------------- helpers
/** a polygon in (x, z) as a Shape in (x, -z) with optional rounded vertices (a quadratic fillet of radius r) */
const lShape = (pts: [number, number][], rounds: { i: number; r: number }[] = []) => {
  const sh = new THREE.Shape();
  pts.forEach(([x, z], i) => {
    const rd = rounds.find((q) => q.i === i);
    if (!rd) { if (i === 0) sh.moveTo(x, -z); else sh.lineTo(x, -z); return; }
    const p = pts[(i - 1 + pts.length) % pts.length], n = pts[(i + 1) % pts.length];
    const a = new THREE.Vector2(p[0] - x, -(p[1] - z)).normalize(), b = new THREE.Vector2(n[0] - x, -(n[1] - z)).normalize();
    const s = new THREE.Vector2(x, -z).addScaledVector(a, rd.r), e = new THREE.Vector2(x, -z).addScaledVector(b, rd.r);
    if (i === 0) sh.moveTo(s.x, s.y); else sh.lineTo(s.x, s.y);
    sh.quadraticCurveTo(x, -z, e.x, e.y);
  });
  sh.closePath();
  return sh;
};
/** a raised pavement slab (top = flagstones, sides = the granite kerb face) */
const slab = (sh: THREE.Shape, h: number, top: THREE.Material, side: THREE.Material) => {
  const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 16 });
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, [top, side]); m.receiveShadow = true; m.castShadow = false;
  return m;
};
/** a point on the corner block's outline at arc length s from the far end of the pavement face (z = zA), round the corner, then
 *  along the cross-street face: [x, z, outward normal x, outward normal z] */
const contour = (s: number, zA: number): [number, number, number, number] => {
  const L1 = zA - CC.z, L2 = (Math.PI / 2) * RR;
  if (s <= L1) return [BX, zA - s, -1, 0];
  if (s <= L1 + L2) { const a = Math.PI + (s - L1) / RR; return [CC.x + Math.cos(a) * RR, CC.z + Math.sin(a) * RR, Math.cos(a), Math.sin(a)]; }
  return [CC.x + (s - L1 - L2), BZ, 0, -1];
};
/** a vertical strip along the contour from s0 to s1 (y0..y1), u in metres (uOff - s), v 0..1 over y; finer round the corner */
const contourWall = (zA: number, s0: number, s1: number, y0: number, y1: number, uOff: number, uScale: number) => {
  const L1 = zA - CC.z, L2 = (Math.PI / 2) * RR, ss: number[] = [];
  for (const s of [s0, s1, ...Array.from({ length: 17 }, (_, k) => L1 + (L2 * k) / 16)]) if (s >= s0 && s <= s1) ss.push(s);
  ss.sort((a, b) => a - b);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  ss.forEach((s, k) => {
    const [x, z] = contour(s, zA);
    pos.push(x, y0, z, x, y1, z); uv.push((uOff - s) / uScale, 0, (uOff - s) / uScale, 1);
    if (k < ss.length - 1) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class StreetShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private hot: THREE.Mesh[] = []; private rose: THREE.Mesh[] = [];
  private burst: THREE.Mesh; private lit: THREE.MeshLambertMaterial[] = []; private lampM: THREE.MeshLambertMaterial; private shopLit: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...STREET);
    const near = new Bat(), nearNC = new Bat(), far = new Batch(), veg = new Batch();
    const plain = hm("djStPlainV", { vertexColors: true }), gloss = hp("djStGlossV", { vertexColors: true, shininess: 60, specular: "#fff0d8" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE GROUND: cobbled roads, flagstone pavements with granite kerbs
    {
      const cob = hm("djStCob", { map: rep2(cobbleHD(), 1 / 7, 1 / 7), vertexColors: true });
      const g = new THREE.PlaneGeometry(220, 220, 1, 1).rotateX(-Math.PI / 2).translate(10, 0, -40);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      near.add(g, cob, undefined, "#f2e6d6");
      const flag = hm("djStFlag", { map: rep2(stoneHD("djStFlagHD", ["#cfc2ac", "#c6b8a0", "#d8ccb6", "#bfb098"], "#978a76"), 1 / 2.4, 1 / 2.4) }), kerb = hm("djStKerb", { color: "#c8bcac" });
      // the corner block's L of pavement (its outer kerb corner ROUNDED), the far row's pavement, the left block's L
      R.add(slab(lShape([[KX, 16], [KX, KZ], [70, KZ], [70, BZ], [BX, BZ], [BX, 16]], [{ i: 1, r: 0.7 }]), PAVE_Y, flag, kerb));
      R.add(slab(lShape([[-70, FKZ], [70, FKZ], [70, FZ - 0.4], [-70, FZ - 0.4]]), PAVE_Y, flag, kerb));
      R.add(slab(lShape([[D.roadX0, 16], [D.roadX0, KZ], [-70, KZ], [-70, BZ], [D.farX, BZ], [D.farX, 16]], [{ i: 1, r: 0.7 }]), PAVE_Y, flag, kerb));
      // gutters (a darker band of setts along the kerbs) + drain grates
      near.box(plain, KX - 0.28, 0.002, KZ + 0.4, KX - 0.02, 0.006, 16, "#8a7c6c");
      near.box(plain, KX + 0.4, 0.002, KZ - 0.28, 70, 0.006, KZ - 0.02, "#8a7c6c");
      near.box(plain, -70, 0.002, FKZ + 0.02, 70, 0.006, FKZ + 0.28, "#8a7c6c");
      for (const [x, z] of [[KX - 0.16, -0.4], [4.2, KZ - 0.16], [-0.6, FKZ + 0.16]] as [number, number][]) {
        near.box(plain, x - 0.22, 0.004, z - 0.14, x + 0.22, 0.012, z + 0.14, "#3a3640");
        for (let k = 0; k < 5; k++) near.box(plain, x - 0.18 + k * 0.09, 0.012, z - 0.1, x - 0.15 + k * 0.09, 0.014, z + 0.1, "#6a6670");
      }
    }
    // ================================================== THE CORNER BLOCK (the shop)
    {
      const zA = 14, H = 8.2, FY = 2.9, L1 = zA - CC.z, L2 = (Math.PI / 2) * RR, L3 = 12, SE = L1 + L2 + L3;
      // the upper walls: one texture strip round the contour (the corner at texture u 3 m: window columns at u 1.0 / 3.2 / ...)
      const UW = 16;
      const wallTex = facadeTex("corner", UW, H - FY, {
        wall: "#f0a874", trim: "#fff3e0", shutter: "#3f8a7a", glass: "#5a6aa8",
        wins: [0.6, 4.2, 7.0, 9.8, 12.6].flatMap((x) => [{ x, y: 0.45, w: 0.85, h: 1.35, sh: true }, { x, y: 3.1, w: 0.85, h: 1.3, sh: true }]),
      });
      addM(contourWall(zA, 0, SE, FY, H, L1 + 3.0, UW), hm("djStCornWall", { map: wallTex }));
      // the GROUND FLOOR: rusticated plaster all round (the shopfront stands proud of it on the pavement face)
      const stoneM = hm("djStRust", { map: rep2(stoneHD("djStRustHD", ["#e8c8a0", "#e0bc94", "#f0d0aa", "#d8b48c"], "#b08a64"), 1, 1) });
      addM(contourWall(zA, 0, SE, 0, FY, L1 + 3.0, 1.6), stoneM);
      // the string course, the eaves cornice, the base course: straight runs as boxes + the corner as a quarter shell
      const band = (y0: number, y1: number, out: number, col: string) => {
        near.box(plain, BX - out, y0, CC.z, BX, y1, zA, col);
        near.box(plain, CC.x, y0, BZ - out, CC.x + L3, y1, BZ, col);
        near.add(new THREE.CylinderGeometry(RR + out, RR + out, y1 - y0, 16, 1, false, Math.PI, Math.PI / 2), plain, TRS(CC.x, (y0 + y1) / 2, CC.z), col);
      };
      band(FY - 0.06, FY + 0.1, 0.07, "#fff0d8"); band(H - 0.32, H, 0.18, "#fff0d8"); band(0, 0.3, 0.03, "#b89a7a");
      // ---- THE SHOPFRONT on the pavement face: stallriser, pilasters, the display window, the door, the fascia (no words) ----
      const fx = SHOPW.x, shopG = hm("djStShopGreen", { vertexColors: true });
      near.box(shopG, fx, 0, SHOPW.z0 - 0.4, BX, 2.62, 3.3, "#3f8a7a");                                 // the frame block behind the glass
      near.box(shopG, fx - 0.04, 0, SHOPW.z0 - 0.3, fx, SHOPW.y0, SHOPW.z1 + 0.1, "#357a6c");            // the stallriser
      for (let k = 0; k < 3; k++) near.box(shopG, fx - 0.05, 0.1, SHOPW.z0 - 0.08 + k * 0.56, fx - 0.04, 0.4, SHOPW.z0 + 0.36 + k * 0.56, "#4a9a88");
      near.box(shopG, fx - 0.08, 2.18, SHOPW.z0 - 0.42, fx, 2.62, 3.32, "#2f6e64");                       // the fascia (plain: no words)
      for (const y of [2.27, 2.51]) near.box(plain, fx - 0.09, y, SHOPW.z0 - 0.3, fx - 0.08, y + 0.02, 3.2, "#e8c050");
      for (const z of [SHOPW.z0 - 0.3, SHOPW.z1 + 0.06, SHOPW.z1 + 1.17, 3.2]) { near.box(shopG, fx - 0.1, 0, z - 0.1, fx, 2.18, z + 0.1, "#357a6c"); near.box(plain, fx - 0.13, 2.1, z - 0.13, fx, 2.18, z + 0.13, "#e8c050"); }
      this.shopLit = hm("djStDisp", { map: displayTex(), emissive: "#ffffff", emissiveMap: displayLitTex(), emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
      const disp = new THREE.Mesh(new THREE.PlaneGeometry(SHOPW.z1 - SHOPW.z0, SHOPW.y1 - SHOPW.y0), this.shopLit);
      disp.position.set(fx + 0.06, (SHOPW.y0 + SHOPW.y1) / 2, (SHOPW.z0 + SHOPW.z1) / 2); disp.rotation.y = -Math.PI / 2; disp.receiveShadow = true; R.add(disp);
      near.box(shopG, fx - 0.03, SHOPW.y1 - 0.02, SHOPW.z0, fx, SHOPW.y1 + 0.06, SHOPW.z1, "#2f6e64");                            // glazing bars
      near.box(shopG, fx - 0.03, 1.66, SHOPW.z0, fx, 1.69, SHOPW.z1, "#2f6e64");
      for (const z of [(SHOPW.z0 * 2 + SHOPW.z1) / 3, (SHOPW.z0 + SHOPW.z1 * 2) / 3]) near.box(shopG, fx - 0.03, 1.66, z - 0.015, fx, SHOPW.y1, z + 0.015, "#2f6e64");
      // the glass: a faint cool sheen (additive, NOINK)
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(SHOPW.z1 - SHOPW.z0, SHOPW.y1 - SHOPW.y0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.07, 0.08, 0.1), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
      glass.position.set(fx - 0.012, (SHOPW.y0 + SHOPW.y1) / 2, (SHOPW.z0 + SHOPW.z1) / 2); glass.rotation.y = -Math.PI / 2; glass.layers.set(NOINK); R.add(glass);
      // the door (half-glazed, brass knob) + a stone step
      near.box(shopG, fx - 0.02, 0.06, SHOPW.z1 + 0.18, fx + 0.02, 2.08, SHOPW.z1 + 1.05, "#c8503a");
      near.box(plain, fx - 0.03, 1.0, SHOPW.z1 + 0.3, fx - 0.02, 1.9, SHOPW.z1 + 0.93, "#7a8ac0");
      near.sph(gloss, TRS(fx - 0.07, 1.0, SHOPW.z1 + 0.92, 0, 0, 0, 0.035), 10, "#e8c050");
      near.box(stoneM, fx - 0.25, 0, SHOPW.z1 + 0.13, fx, PAVE_Y + 0.06, SHOPW.z1 + 1.1, "#ffffff");
      // ---- THE AWNING: striped canvas sloping out from the fascia top, swept round the rounded corner + a scalloped valance ----
      {
        const aM = hm("djStAwnM", { map: awningTex(), side: THREE.DoubleSide }), vM = hm("djStValM", { map: valTex(), side: THREE.DoubleSide, alphaTest: 0.5 });
        const sA = zA - 3.2, sB = L1 + L2 + 2.6, n = 48, out = 0.86, yIn = 2.72, yOut = 2.3;
        const ap: number[] = [], au: number[] = [], vp: number[] = [], vu: number[] = [], ai: number[] = [];
        for (let k = 0; k <= n; k++) {
          const s = sA + ((sB - sA) * k) / n, [x, z, nx, nz] = contour(s, zA), ox = x + nx * 0.12, oz = z + nz * 0.12, u = (s - sA) / 1.3;
          ap.push(ox, yIn, oz, ox + nx * out, yOut, oz + nz * out); au.push(u, 1, u * 1.35, 0);
          vp.push(ox + nx * out, yOut + 0.01, oz + nz * out, ox + nx * out, yOut - 0.21, oz + nz * out); vu.push(u * 1.35 * 0.8, 1, u * 1.35 * 0.8, 0);
          if (k < n) { const a = k * 2; ai.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        }
        const mk = (p: number[], u: number[], m: THREE.Material) => {
          const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ai.slice()); g.computeVertexNormals();
          addM(g, m);
        };
        mk(ap, au, aM); mk(vp, vu, vM);
        for (const s of [sA + 0.15, L1 - 1.3, L1 + L2 * 0.5, sB - 0.15]) {
          const [x, z, nx, nz] = contour(s, zA);
          nearNC.rod(plain, V3(x + nx * 0.12, 2.16, z + nz * 0.12), V3(x + nx * (out + 0.08), yOut + 0.04, z + nz * (out + 0.08)), 0.014, 5, "#2a2a32");
        }
      }
      // ---- FLOWER BOXES under the first-floor windows (their blooms peek in at the top of the hook frame) ----
      const q = rng(4120);
      const flowerBox = (s: number, w: number) => {
        const [x, z, nx, nz] = contour(s, zA), tx = -nz, tz = nx, cx = x + nx * 0.14, cz = z + nz * 0.14, y = FY + 0.42;
        near.add(new THREE.BoxGeometry(w, 0.2, 0.22), plain, TRS(cx, y, cz, Math.atan2(tx, tz) - Math.PI / 2), "#7a4a2a");
        for (let k = 0; k < Math.round(w * 22); k++) {
          const a = (q() - 0.5) * w, b = (q() - 0.5) * 0.16, px = cx + tx * a + nx * b, pz = cz + tz * a + nz * b;
          near.sph(plain, TRS(px, y + 0.13 + q() * 0.08, pz, 0, 0, 0, 0.07 + q() * 0.03), 8, ["#4e9a38", "#5fa83e", "#3f8a34"][k % 3]);
          if (k % 2 === 0) near.sph(plain, TRS(px, y + 0.2 + q() * 0.1, pz, 0, 0, 0, 0.045), 8, ["#e8304a", "#ff6a9a", "#ffd23a", "#f8f0f8"][k % 4]);
        }
        for (let k = 0; k < 4; k++) { const a = (k / 3 - 0.5) * w * 0.9; nearNC.add(new THREE.CapsuleGeometry(0.025, 0.25, 3, 6), plain, TRS(cx + tx * a + nx * 0.12, y - 0.15, cz + tz * a + nz * 0.12, 0, 0, 0.3 * (k % 2 ? 1 : -1)), "#4e9a38"); }
      };
      // window column u -> arc length s = L1 + 3.0 - u (the pavement face for u > 3, the cross-street face for u < 3 - L2)
      for (const u of [4.2, 7.0, 9.8]) flowerBox(L1 + 3.0 - u, 1.0);
      flowerBox(L1 + 3.0 - 0.6, 1.0);
      // a drainpipe down the cross-street side (out of the walk lanes)
      nearNC.rod(plain, V3(CC.x + 0.55, 0.02, BZ - 0.08), V3(CC.x + 0.55, H, BZ - 0.08), 0.045, 8, "#4a5a6a");
      for (let y = 1; y < H; y += 1.6) nearNC.box(plain, CC.x + 0.5, y, BZ - 0.12, CC.x + 0.6, y + 0.05, BZ - 0.02, "#3a4a5a");
    }
    // ================================================== THE FAR ROW across the cross street (facing the lens: calm cottages)
    {
      type Cot = { x0: number; x1: number; h: number; ridge: number; wall: string; shutter: string; roof: string; wins: Win[]; door?: Fac["door"] };
      const ROW: Cot[] = [
        { x0: -10.5, x1: -4.6, h: 4.4, ridge: 6.2, wall: "#e8d0a8", shutter: "#8c3b4a", roof: "#8f6a7a", wins: [{ x: 1.4, y: 0.9, w: 0.8, h: 1.1, sh: true }, { x: 4.4, y: 0.9, w: 0.8, h: 1.1, sh: true }, { x: 1.4, y: 2.8, w: 0.75, h: 1.0, sh: true }, { x: 4.4, y: 2.8, w: 0.75, h: 1.0, sh: true }], door: { x: 2.9, w: 0.9, h: 2.05, col: "#3a6aa8" } },
        { x0: -4.6, x1: -1.4, h: 4.1, ridge: 5.6, wall: "#a8c8c0", shutter: "#f4ead8", roof: "#c8604a", wins: [{ x: 0.75, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 2.45, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 1.6, y: 2.65, w: 0.8, h: 1.0, sh: true }] },
        // directly behind BEAN's head in the close framings: calm pale plaster at head height, the door + a little window at the sides
        { x0: -1.4, x1: 2.2, h: 3.3, ridge: 4.5, wall: "#f4e2c4", shutter: "#5a8ac8", roof: "#d0704e", wins: [{ x: 0.3, y: 1.05, w: 0.5, h: 0.8 }, { x: 1.8, y: 2.15, w: 0.7, h: 0.7, sh: true }], door: { x: 3.15, w: 0.8, h: 2.0, col: "#c84a3a" } },
        { x0: 2.2, x1: 5.6, h: 4.6, ridge: 6.4, wall: "#e8b4b0", shutter: "#3f7f5a", roof: "#8a7a8a", wins: [{ x: 0.9, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 2.6, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 0.9, y: 2.9, w: 0.8, h: 1.1, sh: true }, { x: 2.6, y: 2.9, w: 0.8, h: 1.1, sh: true }] },
        { x0: 5.6, x1: 10.5, h: 4.2, ridge: 6.0, wall: "#f0d890", shutter: "#4a6aa8", roof: "#c8604a", wins: [{ x: 1.0, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 3.0, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 2.0, y: 2.8, w: 0.8, h: 1.0, sh: true }], door: { x: 4.2, w: 0.85, h: 2.05, col: "#3f8a7a" } },
        { x0: 10.5, x1: 16, h: 4.8, ridge: 6.6, wall: "#d8c0e0", shutter: "#8c3b4a", roof: "#8f97a8", wins: [{ x: 1.2, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 3.4, y: 0.95, w: 0.8, h: 1.1, sh: true }, { x: 1.2, y: 2.9, w: 0.8, h: 1.1, sh: true }, { x: 3.4, y: 2.9, w: 0.8, h: 1.1, sh: true }] },
      ];
      const cap = hm("djStCape", { color: "#fbf0dc" }), chim = hm("djStChim", { color: "#b8684a" });
      ROW.forEach((c, i) => {
        const w = c.x1 - c.x0, zb = FZ - 6, zm = (FZ + zb) / 2;
        const mat = hm("djStRowM" + i, { map: facadeTex("row" + i, w, c.h, { wall: c.wall, trim: "#fff6e8", shutter: c.shutter, glass: "#5a6aa8", wins: c.wins, door: c.door, plinth: "rgba(90,70,70,0.35)" }), emissive: "#ffffff", emissiveMap: litTex("row" + i, w, c.h, c.wins, 900 + i), emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
        this.lit.push(mat);
        addM(new THREE.PlaneGeometry(w, c.h).translate((c.x0 + c.x1) / 2, c.h / 2, FZ), mat);
        const side = hm("djStRowS" + i, { color: c.wall, side: THREE.DoubleSide });
        // the gable ends (they show between neighbours of different height: the sun catches them), the back is never seen
        for (const [x, s] of [[c.x0, -1], [c.x1, 1]] as [number, number][]) {
          const g = new THREE.BufferGeometry();
          g.setAttribute("position", new THREE.Float32BufferAttribute([x, 0, FZ, x, 0, zb, x, c.h, zb, x, c.h, FZ, x, c.ridge, zm], 3));
          g.setIndex(s < 0 ? [0, 2, 1, 0, 3, 2, 3, 4, 2] : [0, 1, 2, 0, 2, 3, 3, 2, 4]); g.computeVertexNormals();
          addM(g, side);
        }
        const o = 0.3, roof = hm("djStRowR" + i, { map: rep2(roofTile(c.roof), 1, 1), side: THREE.DoubleSide });
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([c.x0 - o, c.h - 0.2, FZ + o, c.x1 + o, c.h - 0.2, FZ + o, c.x1 + o, c.ridge, zm, c.x0 - o, c.ridge, zm], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, (w + 2 * o) / 2, 0, (w + 2 * o) / 2, 1.6, 0, 1.6], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
        near.box(cap, c.x0 - 0.05, c.h - 0.22, FZ, c.x1 + 0.05, c.h, FZ + 0.16, "#fbf0dc");                      // the eaves cornice
        const chx = c.x0 + w * (i % 2 ? 0.25 : 0.72), chz = zm + 0.6;
        near.box(chim, chx - 0.25, c.ridge - 0.9, chz - 0.25, chx + 0.25, c.ridge + 0.7, chz + 0.25, "#b8684a");
        near.box(cap, chx - 0.3, c.ridge + 0.7, chz - 0.3, chx + 0.3, c.ridge + 0.82, chz + 0.3, "#d8c8b0");
        const q2 = rng(5100 + i);
        for (const wn of c.wins) if (wn.y < 1.5 && wn.sh) {                                                     // window boxes (ground floor)
          const x = c.x0 + wn.x, y = wn.y - 0.12;
          near.box(plain, x - wn.w / 2 - 0.05, y - 0.16, FZ, x + wn.w / 2 + 0.05, y, FZ + 0.18, "#8a5a3a");
          for (let k = 0; k < 10; k++) near.sph(plain, TRS(x + (q2() - 0.5) * wn.w, y + 0.05 + q2() * 0.07, FZ + 0.06 + q2() * 0.1, 0, 0, 0, 0.06), 8, k % 2 ? "#4e9a38" : ["#ff6a9a", "#ffd23a", "#e8304a"][k % 3]);
        }
      });
      // a big round TREE on the far pavement (screen-left) + a slim one (screen-right), tree pits
      addVeg(veg, "round", -3.0, PAVE_Y, FKZ - 0.45, 6.4, 7011, 0);
      addVeg(veg, "tall", 4.1, PAVE_Y, FKZ - 0.45, 5.2, 7012, 0);
      for (const tx of [-3.0, 4.1]) near.box(hm("djStTreePit", { color: "#6a5a48" }), tx - 0.45, PAVE_Y, FKZ - 0.9, tx + 0.45, PAVE_Y + 0.02, FKZ - 0.02, "#6a5a48");
      // distant rooftops + trees behind the row (a low, soft skyline: the sky band above stays calm)
      const q3 = rng(7700);
      for (let i = 0; i < 9; i++) { const x = -16 + i * 4.2 + q3() * 1.5; house(far, x, -19 - q3() * 4, 0, 3.6 + q3() * 1.6, 6, 4.2 + q3() * 2.2, Math.floor(q3() * 8), 0); }
      for (let i = 0; i < 10; i++) { const x = -18 + i * 4 + q3() * 2; addVeg(veg, q3() < 0.5 ? "round" : "fat", x, 0, -14.5 - q3() * 3, 6 + q3() * 3, 7100 + i, 1); }
    }
    // ================================================== THE LEFT BLOCK across the main road
    {
      house(far, D.farX - 3, -4.6, Math.PI / 2, 6.2, 6, 7.4, 1, 0);
      house(far, D.farX - 3, 1.8, Math.PI / 2, 6.0, 6, 8.2, 4, 0);
      house(far, D.farX - 3, 8.2, Math.PI / 2, 6.4, 6, 7.0, 6, 0);
      addVeg(veg, "round", D.roadX0 - 0.6, PAVE_Y, 3.6, 5.6, 7020, 0);
    }
    // ================================================== THE LAMP POST (screen-left behind BEAN, on the corner kerb; lit at dusk)
    {
      const [lx, ly, lz] = LAMPPOST_L, iron = hm("djStIron", { vertexColors: true });
      near.cyl(iron, 0.11, 0.15, 0.34, 12, TRS(lx, ly + 0.17, lz), "#26323a");
      near.cyl(iron, 0.05, 0.07, 3.0, 10, TRS(lx, ly + 1.8, lz), "#2c3a42");
      for (const y of [0.42, 3.15]) near.torus(iron, 0.07, 0.02, TRS(lx, ly + y, lz, 0, Math.PI / 2), "#26323a");
      near.cyl(iron, 0.09, 0.05, 0.12, 10, TRS(lx, ly + 3.34, lz), "#26323a");
      this.lampM = hm("djStLampGl", { color: "#fff0c8", emissive: "#ffb860", emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.12, 0.42, 6), this.lampM); gl.position.set(lx, ly + 3.61, lz); R.add(gl);
      near.add(new THREE.ConeGeometry(0.28, 0.24, 6), iron, TRS(lx, ly + 3.94, lz), "#26323a");
      near.sph(iron, TRS(lx, ly + 4.1, lz, 0, 0, 0, 0.05), 8, "#26323a");
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, true); veg.build(R, true);
    // ================================================== CLOUDS (painted billboards, NOINK) in the band of sky over the far row
    {
      const HOT = { lit: "#fff07a", mid: "#ff8a5a", shade: "#b84aa8" }, ROSE = { lit: "#ffc8a8", mid: "#ec90a4", shade: "#7a6ab0" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], s0: number, n: number) => {
        const q = rng(s0);
        for (let i = 0; i < n; i++) {
          const az = -0.42 + (0.84 * (i + q() * 0.7)) / n, d = 2300 + 500 * q(), el = (12 + 8 * q()) * (Math.PI / 180), w = 240 + 260 * q();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 61, 7); mk(HOT, this.hot, 67, 7); mk(ROSE, this.rose, 71, 7);
    }
    // ================================================== THE MEME BACKDROP: the pop-art sunburst right behind BEAN (shot 4 only)
    // (inked layer + depth write: the ink pass sees one flat plane here, so no far-row ink lines show through the rays)
    this.burst = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: burstTex(), transparent: true, depthWrite: true, fog: false, color: new THREE.Color(1.0, 0.97, 0.94) }));
    this.burst.position.set(0.25, 1.3, -4.4); this.burst.scale.set(11, 11, 1); this.burst.renderOrder = 2; this.burst.visible = false; R.add(this.burst);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const look: Look = SHOTS[id - 1].look, peak = look === "meme", dusk = look === "dusk";
    for (const m of this.gold) m.visible = look === "street";
    for (const m of this.hot) m.visible = peak;
    for (const m of this.rose) m.visible = dusk;
    this.burst.visible = peak;
    // the burst turns slowly (memeAt.burst: one cycle = 2 rays = the identical picture: no wrap jump)
    if (peak) this.burst.rotation.z = -memeAt(id, t).burst * 2 * (TAU / 24);
    for (const m of this.lit) m.emissiveIntensity = dusk ? 1.1 : 0;
    this.lampM.emissiveIntensity = dusk ? 1.3 : 0;
    this.shopLit.emissiveIntensity = dusk ? 0.85 : 0;
  }
}
