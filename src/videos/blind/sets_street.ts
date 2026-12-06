// OWNER: agent a (sets). THE SUNNY STORYBOOK STREET (local to STREET, sets_layout STREETD; shots 1-2 "street" (THE HOOK in BEAN's POV +
// the orbit + CLOSE), 3 (under the test card: never seen), 4 "meme" (THE PEAK), 10 "street" (FOLLOW + THE LOOP: frame 959 flows into 0)).
// Technique: deja's FINAL sets_street.ts (painted facade canvases, merged Bat batches, the WORLD rig: two-tone + the world sun's shadow
// map, so the cast, props + set agree).
//   THE STREET runs along -z between two rows of pastel plaster houses (fronts at x = +-STREET_HW): a cobbled lane (x +-KERB_X), raised
//     flagstone pavements + granite kerbs both sides, gutters, drain grates. It runs far into the low sun + haze: two side ALLEYS on the
//     left (the low sun pours out of them: long golden SUN BARS slant across the cobbles toward the camera; the first one lands on BEAN's
//     spot), a sunny PLAZA at the far end (trees, a fountain, a generic round tower with a cone roof: no clock, no words), clouds.
//   LEFT ROW (x < 0, faces +x, in BLUE SHADE): behind BEAN (z -1.7 .. 2.2, y 0.5 .. 2.9) a CALM pale plaster wall (the side cameras' backdrop
//     for the slap, THE MEME + FOLLOW); a shuttered window beside it with A CAT on the sill (background gag: tail swish + slow head turn,
//     periodic in 960).
//   RIGHT ROW (x > 0, faces -x, its upper floors LIT GOLD): THE SHOP = a greengrocer with THE LONG RED / CREAM STRIPED AWNING (scalloped
//     valance) through AWNING_L, fruit stands; a hanging shop sign (a drawn pear: no words) SWINGING (periodic).
//   OVERHEAD: two strings of bunting + a laundry line (a striped tee, socks, a towel, shorts: swaying, periodic) across the street.
//   GROUND: lamp posts + bollards in the sun bars (their long shadows run toward the camera); three PIGEONS pecking on the cobbles ahead
//     (periodic bobs).
// THE LOOP: every animated piece is a pure function of (f mod 960) with periods dividing 960 (nothing differs between 959 + 1 and 0).
// NO words, NO logos, NO shop names anywhere. Keep STREETD's camera space EMPTY.
import * as THREE from "three";
import { STREET, SHOTS, Look, PAVE_Y, STREET_HW, TOTAL } from "./story";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng, cobbleHD, stoneHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, HW = STREET_HW;
/** the kerb line (the cobbled lane is x +-KERB_X), the pavement height */
export const KERB_X = 2.7, PAVE_H = 0.1;
/** THE AWNING: along the right fronts from z AWN_Z0 (far) to AWN_Z1 (near); its wall line y AWN_Y1 at x HW - 0.05, its valance edge
 *  x AWN_X, y AWN_Y0 (story AWNING_L (3, 2.6, -5) lies on it) */
export const AWN_Z0 = -13.4, AWN_Z1 = -2.6, AWN_X = 2.6, AWN_Y0 = 2.36, AWN_Y1 = 2.96;
/** the left alleys (z ranges: the low sun pours out of these = the sun bars) */
export const ALLEYS: [number, number][] = [[-13.0, -9.0], [-27.0, -24.0]];
/** lamp posts (local soles; each in a sun bar) */
export const LAMPS: [number, number, number][] = [[-3.15, 0.1, -8.6], [-3.15, 0.1, -23.5], [3.2, 0.1, -19.6], [3.2, 0.1, -33.0]];
/** (QA fix B10) the calm wall's warm bounce: emissive colour x its own paint; k for the street look, meme for THE PEAK */
const CALM_BOUNCE = { col: "#ffb27a", k: 0.26, meme: 0.0 };
/** a periodic phase: one cycle every `per` frames (per must divide TOTAL: THE LOOP) */
const ph = (f: number, per: number) => (TAU * (((f % TOTAL) + TOTAL) % TOTAL)) / per;

// ---------------------------------------------------------------- painted textures
type Win = { x: number; y: number; w: number; h: number; sh?: boolean; box?: boolean };
type Fac = { wall: string; trim: string; shutter: string; glass: string; wins: Win[]; door?: { x: number; w: number; h: number; col: string }; plinth?: string; band?: number };
/** a facade W x H metres at PX px / m: plaster (soft blotches + speckle + hairline cracks), a plinth, a string band, windows (trim, glass,
 *  curtain, glints, louvred shutters, sills), a door with a fanlight */
const facadeTex = (key: string, Wm: number, Hm: number, o: Fac, PX = 110) => ctex("bsStFac" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g, r) => {
  const W = Wm * PX, H = Hm * PX, X = (x: number) => x * PX, Y = (y: number) => H - y * PX;
  g.fillStyle = o.wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < Wm * Hm * 3; i++) {
    const x = r() * W, y = r() * H, rad = X(0.3 + r() * 1.0), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? "rgba(255,250,235,0.10)" : "rgba(120,80,60,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < Wm * Hm * 40; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "80,50,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.strokeStyle = "rgba(60,40,40,0.22)"; g.lineWidth = 1.5;
  for (let i = 0; i < Wm * 0.5; i++) { let x = r() * W, y = r() * H * 0.5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * X(0.25); y += X(0.06 + r() * 0.1); g.lineTo(x, y); } g.stroke(); }
  if (o.plinth) { g.fillStyle = o.plinth; g.fillRect(0, Y(0.55), W, X(0.55)); g.fillStyle = "rgba(40,24,30,0.35)"; g.fillRect(0, Y(0.55), W, 3); }
  if (o.band) { g.fillStyle = "rgba(255,250,236,0.85)"; g.fillRect(0, Y(o.band + 0.12), W, X(0.12)); g.fillStyle = "rgba(40,24,30,0.3)"; g.fillRect(0, Y(o.band), W, 3); }
  for (const w of o.wins) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y), tw = X(0.07);
    if (w.sh) for (const s of [-1, 1]) {
      const sx = s < 0 ? x0 - tw - X(w.w / 2) : x1 + tw;
      g.fillStyle = o.shutter; g.fillRect(sx, y0, X(w.w / 2), y1 - y0);
      g.strokeStyle = "rgba(20,14,24,0.6)"; g.lineWidth = 3; g.strokeRect(sx + 1.5, y0 + 1.5, X(w.w / 2) - 3, y1 - y0 - 3);
      for (let k = y0 + 10; k < y1 - 6; k += 9) { g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(sx + 5, k, X(w.w / 2) - 10, 3); g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(sx + 5, k - 2, X(w.w / 2) - 10, 2); }
    }
    g.fillStyle = o.trim; g.fillRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, o.glass); gl.addColorStop(1, "#8a8ab8");
    g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (r() < 0.7) { g.fillStyle = "rgba(255,246,230,0.78)"; const cw = (x1 - x0) * (0.22 + 0.1 * r()); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cw, y0); g.quadraticCurveTo(x0 + cw * 0.5, (y0 + y1) / 2, x0 + cw * 0.8, y1); g.lineTo(x0, y1); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = X(0.05);
    for (const k of [0.25, 0.42]) { g.beginPath(); g.moveTo(x0 + (x1 - x0) * k, y1 - 4); g.lineTo(x0 + (x1 - x0) * (k + 0.3), y0 + 4); g.stroke(); }
    g.fillStyle = o.trim; g.fillRect((x0 + x1) / 2 - X(0.025), y0, X(0.05), y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - X(0.025), x1 - x0, X(0.05));
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    g.fillStyle = "rgba(255,250,235,0.92)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6, x1 - x0 + 3.2 * tw, X(0.06));
    g.fillStyle = "rgba(40,24,30,0.35)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6 + X(0.06), x1 - x0 + 3.2 * tw, 3);
  }
  if (o.door) {
    const d = o.door, x0 = X(d.x - d.w / 2), x1 = X(d.x + d.w / 2), y0 = Y(d.h), y1 = Y(0.0), rr = (x1 - x0) / 2;
    g.fillStyle = o.trim; g.beginPath(); g.moveTo(x0 - 10, y1); g.lineTo(x0 - 10, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr + 10, Math.PI, 0); g.lineTo(x1 + 10, y1); g.fill();
    g.fillStyle = d.col; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.fill();
    g.fillStyle = "rgba(255,240,200,0.6)"; g.beginPath(); g.arc((x0 + x1) / 2, y0 + rr, rr * 0.75, Math.PI, 0); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4;
    for (const k of [0.3, 0.62]) g.strokeRect(x0 + (x1 - x0) * 0.14, y0 + rr + (y1 - y0 - rr) * (k - 0.13), (x1 - x0) * 0.72, (y1 - y0 - rr) * 0.24);
    g.fillStyle = "#e8c050"; g.beginPath(); g.arc(x1 - X(0.12), (y0 + y1) / 2 + 10, X(0.035), 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.stroke();
  }
});
/** clay roof tiles */
const roofTile = (col: string) => ctex("bsStRoofT" + col, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) {
    const x = i * 32 + (j % 2 ? 16 : 0), y = j * 32;
    g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "60,30,30"},${0.06 + 0.08 * r()})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(40,20,30,0.45)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.stroke();
  }
});
/** THE AWNING canvas: bold red / cream stripes running down the slope (8 stripes per repeat = 0.3 m each), soft fold shading, a sun-faded top */
const awningTex = () => ctex("bsStAwn", 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fff4dc" : "#e0303a"; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(60,20,30,0.12)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "60,30,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.12)"; g.fillRect(0, 0, 512, 30);
});
/** the scalloped VALANCE (alpha cut), the same stripes, a gold braid along the top */
const valTex = () => ctex("bsStVal", 512, 96, (g) => {
  g.clearRect(0, 0, 512, 96);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? "#fff4dc" : "#e0303a"; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 50); g.arc((i + 0.5) * w, 50, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 50); g.arc((i + 0.5) * w, 50, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
  g.fillStyle = "#e8c050"; g.fillRect(0, 5, 512, 6);
});
/** the greengrocer's display window: crates of fruit on two shelves, bunting (NO words) */
const displayTex = () => ctex("bsStDisplay", 1024, 640, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 640); bg.addColorStop(0, "#4a3a3a"); bg.addColorStop(1, "#6a4a3a");
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 640);
  const FR = ["#e8303a", "#ff9a2a", "#ffd83a", "#7ac83a", "#a8d84a", "#8a3a9a", "#f06a3a"];
  for (const [y, h] of [[250, 120], [470, 140]] as [number, number][]) {
    for (let c = 0; c < 6; c++) {
      const x = 20 + c * 168, col = FR[(c + y) % FR.length];
      g.fillStyle = "#b8844a"; g.fillRect(x, y, 150, h); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, y, 150, h);
      for (let k = 0; k < 14; k++) { const fx = x + 18 + (k % 5) * 28 + (Math.floor(k / 5) % 2) * 12, fy = y + 6 - Math.floor(k / 5) * 22; g.fillStyle = col; g.beginPath(); g.arc(fx, fy, 16, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.arc(fx - 5, fy - 5, 4, 0, TAU); g.fill(); }
    }
  }
  g.strokeStyle = "#f4e8d0"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(512, 120, 1024, 40); g.stroke();
  for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11, x = u * 1024, y = 40 + 160 * u * (1 - u) + 4; g.fillStyle = ["#e8483a", "#ffd23a", "#3a8ad8", "#58c07a", "#f06aa8"][i % 5]; g.beginPath(); g.moveTo(x - 26, y); g.lineTo(x + 26, y); g.lineTo(x, y + 48); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,240,220,${0.03 * r()})`; g.fillRect(r() * 1024, r() * 640, 3, 3); }
  const vg = g.createRadialGradient(512, 330, 150, 512, 330, 620); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,10,20,0.45)");
  g.fillStyle = vg; g.fillRect(0, 0, 1024, 640);
});
/** bunting flags (a strip of triangles along u) */
const buntTex = () => ctex("bsStBunt", 1024, 128, (g) => {
  g.clearRect(0, 0, 1024, 128);
  const n = 8, w = 1024 / n, C = ["#e0303a", "#ffd23a", "#3a8ad8", "#58c07a", "#f06aa8", "#ff8a3a"];
  for (let i = 0; i < n; i++) { g.fillStyle = C[i % C.length]; g.beginPath(); g.moveTo(i * w + 8, 6); g.lineTo((i + 1) * w - 8, 6); g.lineTo((i + 0.5) * w, 120); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
});
/** the laundry (one canvas: a striped tee, a sock pair, a towel, polka-dot shorts), each cell 256 x 256 */
const laundryTex = () => ctex("bsStLaundry", 1024, 256, (g) => {
  g.clearRect(0, 0, 1024, 256);
  const ink = () => { g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
  const tee = () => { g.beginPath(); g.moveTo(40, 20); g.lineTo(216, 20); g.lineTo(250, 80); g.lineTo(200, 100); g.lineTo(196, 236); g.lineTo(60, 236); g.lineTo(56, 100); g.lineTo(6, 80); g.closePath(); };
  g.save(); tee(); g.clip();
  for (let y = 0; y < 256; y += 32) { g.fillStyle = (y / 32) % 2 ? "#fff4dc" : "#3a6ad8"; g.fillRect(0, y, 256, 32); } g.restore();
  tee(); ink();
  for (const [x, c] of [[300, "#ff6a9a"], [400, "#ffd23a"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, 16); g.lineTo(x + 56, 16); g.lineTo(x + 56, 160); g.quadraticCurveTo(x + 60, 220, x + 10, 222); g.lineTo(x - 30, 222); g.quadraticCurveTo(x - 46, 190, x, 168); g.closePath(); g.fill(); ink(); g.fillStyle = "#ffffff"; g.fillRect(x + 2, 22, 52, 22); }
  g.fillStyle = "#f4ead8"; g.fillRect(530, 16, 200, 226); g.fillStyle = "#2aa8a0"; g.fillRect(530, 180, 200, 22); g.fillRect(530, 44, 200, 14);
  g.beginPath(); g.rect(530, 16, 200, 226); ink();
  const sh = () => { g.beginPath(); g.moveTo(790, 20); g.lineTo(1010, 20); g.lineTo(1018, 220); g.lineTo(920, 220); g.lineTo(900, 120); g.lineTo(880, 220); g.lineTo(782, 220); g.closePath(); };
  g.fillStyle = "#e0303a"; sh(); g.fill();
  g.save(); sh(); g.clip(); g.fillStyle = "#fff4dc"; for (let k = 0; k < 18; k++) { g.beginPath(); g.arc(800 + (k % 6) * 36, 50 + Math.floor(k / 6) * 52 + (k % 2) * 16, 9, 0, TAU); g.fill(); } g.restore();
  sh(); ink();
});
/** the hanging SHOP SIGN: an oval board with a drawn PEAR (no words), both faces */
const signTex = () => ctex("bsStSign", 512, 384, (g) => {
  g.clearRect(0, 0, 512, 384);
  g.fillStyle = "#2f7a5a"; g.beginPath(); g.ellipse(256, 192, 236, 172, 0, 0, TAU); g.fill(); g.strokeStyle = "#e8c050"; g.lineWidth = 18; g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(256, 192, 247, 183, 0, 0, TAU); g.stroke();
  g.fillStyle = "#c8e04a"; g.beginPath(); g.moveTo(256, 92); g.bezierCurveTo(300, 92, 296, 170, 330, 220); g.bezierCurveTo(370, 290, 320, 320, 256, 320); g.bezierCurveTo(192, 320, 142, 290, 182, 220); g.bezierCurveTo(216, 170, 212, 92, 256, 92); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.ellipse(222, 240, 14, 34, 0.3, 0, TAU); g.fill();
  g.strokeStyle = "#6a4a2a"; g.lineWidth = 10; g.beginPath(); g.moveTo(256, 96); g.quadraticCurveTo(262, 70, 280, 58); g.stroke();
  g.fillStyle = "#5ab03a"; g.beginPath(); g.ellipse(296, 82, 30, 13, -0.5, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
});
/** THE CAT (flat cards in the house style: body + head + tail, so the head + tail move) */
const catTex = (part: "body" | "head" | "tail") => ctex("bsStCat" + part, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const OR = "#f29a3a", DK = "#c8682a", ink = (lw = 7) => { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
  if (part === "body") {
    g.fillStyle = OR; g.beginPath(); g.moveTo(70, 250); g.bezierCurveTo(40, 160, 70, 40, 128, 40); g.bezierCurveTo(186, 40, 216, 160, 186, 250); g.closePath(); g.fill(); ink();
    g.fillStyle = "#fff4e4"; g.beginPath(); g.ellipse(128, 150, 38, 70, 0, 0, TAU); g.fill();
    g.fillStyle = DK; for (const y of [90, 120]) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(128 + s * 66, y, 14, 5, s * 0.3, 0, TAU); g.fill(); }
    g.fillStyle = "#fff4e4"; for (const x of [104, 152]) { g.beginPath(); g.ellipse(x, 240, 24, 14, 0, 0, TAU); g.fill(); ink(5); }
  } else if (part === "head") {
    for (const s of [-1, 1]) {
      g.fillStyle = OR; g.beginPath(); g.moveTo(128 + s * 30, 90); g.lineTo(128 + s * 82, 22); g.lineTo(128 + s * 92, 120); g.closePath(); g.fill(); ink(6);
      g.fillStyle = "#ffb8c0"; g.beginPath(); g.moveTo(128 + s * 50, 86); g.lineTo(128 + s * 78, 46); g.lineTo(128 + s * 82, 104); g.closePath(); g.fill();
    }
    g.fillStyle = OR; g.beginPath(); g.ellipse(128, 140, 96, 82, 0, 0, TAU); g.fill(); ink();
    g.fillStyle = DK; for (const x of [108, 128, 148]) { g.beginPath(); g.ellipse(x, 72, 6, 18, 0, 0, TAU); g.fill(); }
    g.fillStyle = "#fff4e4"; g.beginPath(); g.ellipse(128, 176, 46, 32, 0, 0, TAU); g.fill();
    for (const s of [-1, 1]) {
      g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(128 + s * 40, 130, 24, 28, 0, 0, TAU); g.fill(); ink(5);
      g.fillStyle = "#7ac83a"; g.beginPath(); g.ellipse(128 + s * 40, 132, 15, 21, 0, 0, TAU); g.fill();
      g.fillStyle = "#141018"; g.beginPath(); g.ellipse(128 + s * 40, 133, 6, 17, 0, 0, TAU); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128 + s * 40 - 6, 122, 5, 0, TAU); g.fill();
    }
    g.fillStyle = "#ff7a8a"; g.beginPath(); g.moveTo(118, 162); g.lineTo(138, 162); g.lineTo(128, 174); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(128, 174); g.quadraticCurveTo(118, 190, 106, 184); g.moveTo(128, 174); g.quadraticCurveTo(138, 190, 150, 184); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.strokeStyle = "rgba(36,23,38,0.8)"; g.lineWidth = 3; for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(128 + s * 52, 170 + k * 8); g.lineTo(128 + s * 112, 162 + k * 16); g.stroke(); }
  } else {
    g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(30, 230); g.bezierCurveTo(120, 230, 160, 160, 150, 70); g.stroke();
    g.strokeStyle = OR; g.lineWidth = 22; g.stroke();
    g.strokeStyle = DK; g.lineWidth = 22; g.setLineDash([16, 22]); g.stroke(); g.setLineDash([]);
  }
});

// ---------------------------------------------------------------- the house rows
type House = { z0: number; z1: number; h: number; wall: string; shutter: string; roof: string; door?: number; calm?: boolean; shop?: boolean; px?: number };
/** LEFT ROW (x = -HW, faces +x) with the alley gaps; RIGHT ROW (x = +HW, faces -x). z0 = the far end, z1 = the near end. */
const LEFT: House[] = [
  { z0: 4.6, z1: 14, h: 7.4, wall: "#a8c8b8", shutter: "#f4ead8", roof: "#c8604a", door: 0.5 },
  // directly behind BEAN in the side cameras: CALM pale peach plaster (z -1.7 .. 2.2, y 0.5 .. 2.9), the cat's window at its far end
  { z0: -3.4, z1: 4.6, h: 6.3, wall: "#f2d4b4", shutter: "#5a8ac8", roof: "#d0704e", calm: true, px: 190 },
  { z0: -9.0, z1: -3.4, h: 7.0, wall: "#e8b4b0", shutter: "#3f7f5a", roof: "#8a7a8a", door: 0.3 },
  { z0: -18.5, z1: -13.0, h: 6.6, wall: "#f0d890", shutter: "#4a6aa8", roof: "#c8604a", door: 0.6 },
  { z0: -24.0, z1: -18.5, h: 5.2, wall: "#d8c0e0", shutter: "#8c3b4a", roof: "#8f97a8" },
  { z0: -33.0, z1: -27.0, h: 5.8, wall: "#a8c8c0", shutter: "#f4ead8", roof: "#c8604a", door: 0.4 },
  { z0: -40.0, z1: -33.0, h: 6.0, wall: "#f0c8a0", shutter: "#3f7f5a", roof: "#8a7a8a" },
];
const RIGHT: House[] = [
  { z0: 3.5, z1: 14, h: 7.2, wall: "#f0d890", shutter: "#3f8a7a", roof: "#c8604a", door: 0.5 },
  { z0: -15.0, z1: 3.5, h: 8.4, wall: "#f0a874", shutter: "#3f8a7a", roof: "#8a6a7a", shop: true },   // THE SHOP block (the awning on its ground floor)
  { z0: -26.0, z1: -18.0, h: 7.4, wall: "#e8d0a8", shutter: "#8c3b4a", roof: "#c8604a", door: 0.5 },
  { z0: -40.0, z1: -26.0, h: 6.8, wall: "#c8d8a8", shutter: "#5a6ab8", roof: "#8f97a8", door: 0.3 },
];

export class StreetShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private hot: THREE.Mesh[] = [];
  private sign = new THREE.Group(); private cHead!: THREE.Mesh; private cTail!: THREE.Mesh;
  private wash: { m: THREE.Object3D; p: number; a: number }[] = []; private bunt: { m: THREE.Object3D; p: number }[] = [];
  private pig: { head: THREE.Group; body: THREE.Group; p: number; per: number }[] = [];
  /** (QA fix B10) the calm wall's warm BOUNCE (sunlight thrown back off the sunlit right row + the sun bar on the cobbles): an emissive
   *  copy of its own paint, so the side / close-up backdrop reads warm + luminous instead of murky grey-mauve (its blue shade stays) */
  private calmM: THREE.MeshLambertMaterial | null = null;
  constructor() {
    const R = this.root;
    R.position.set(...STREET);
    const near = new Bat(), nearNC = new Bat(), veg = new Batch();
    const plain = hm("bsStPlainV", { vertexColors: true }), gloss = hp("bsStGlossV", { vertexColors: true, shininess: 60, specular: "#fff0d8" });
    const shopG = hm("bsStShopGreen", { vertexColors: true });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE GROUND: cobbles, flagstone pavements, granite kerbs, gutters, grates
    {
      const cob = hm("bsStCob", { map: rep2(cobbleHD(), 1 / 6, 1 / 6), vertexColors: true });
      const g = new THREE.PlaneGeometry(240, 240, 1, 1).rotateX(-Math.PI / 2).translate(0, PAVE_Y, -60);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      near.add(g, cob, undefined, "#f4e8d8");
      const flag = hm("bsStFlag", { map: rep2(stoneHD("bsStFlagHD", ["#d6c8b0", "#cdbfa6", "#ddd1bb", "#c6b89e"], "#978a76"), 1 / 2.2, 1 / 2.2) });
      const kerb = hm("bsStKerb", { vertexColors: true });
      for (const sd of [-1, 1]) {
        const xa = sd * KERB_X, xk = sd * (KERB_X + 0.16), xb = sd * (HW + 0.3);
        // the pavement, broken at the left alleys (cobbled through)
        const spans: [number, number][] = sd < 0 ? [[-9.0, 16], [-24.0, -13.0], [-40.5, -27.0]] : [[-40.5, 16]];
        for (const [z0, z1] of spans) {
          near.box(flag, Math.min(xk, xb), PAVE_Y, z0, Math.max(xk, xb), PAVE_Y + PAVE_H, z1);
          near.box(kerb, Math.min(xa, xk), PAVE_Y, z0, Math.max(xa, xk), PAVE_Y + PAVE_H + 0.012, z1, "#b8b0a8");
          near.box(plain, Math.min(xa, xa - sd * 0.28), PAVE_Y, z0, Math.max(xa, xa - sd * 0.28), PAVE_Y + 0.008, z1, "#8a7c6c");   // the gutter
        }
      }
      for (const [x, z] of [[-2.32, -4.2], [2.32, -7.8], [-2.32, -16.5], [2.32, -22.0]] as [number, number][]) {
        near.box(plain, x - 0.14, PAVE_Y + 0.008, z - 0.24, x + 0.14, PAVE_Y + 0.014, z + 0.24, "#3a3640");
        for (let k = 0; k < 5; k++) near.box(plain, x - 0.1, PAVE_Y + 0.014, z - 0.19 + k * 0.09, x + 0.1, PAVE_Y + 0.018, z - 0.16 + k * 0.09, "#6a6670");
      }
    }
    // ================================================== THE HOUSE ROWS (facades + cornices + roofs + gables + chimneys + window boxes)
    const capM = hm("bsStCape", { color: "#fbf0dc" }), chimM = hm("bsStChim", { color: "#b8684a" });
    const row = (list: House[], sd: number) => list.forEach((c, i) => {
      const w = c.z1 - c.z0, zc = (c.z0 + c.z1) / 2, fx = sd * HW, D = 7, key = (sd < 0 ? "L" : "R") + i, q = rng(4400 + i * 17 + (sd < 0 ? 0 : 300));
      // windows in texture metres (u = 0 at the near end for the left row, at the far end for the right row: never mirrored)
      const wins: Win[] = [], n = Math.max(1, Math.round(w / 2.4)), pitch = w / n, floors = c.h > 7.6 ? [3.3, 5.7] : [3.25];
      const dk = c.door !== undefined ? Math.min(n - 1, Math.round(c.door * (n - 1))) : -1;
      for (let k = 0; k < n; k++) {
        const u = pitch * (k + 0.5);
        for (const y of floors) if (y + 1.4 < c.h - 0.4) wins.push({ x: u, y, w: 0.85, h: 1.3, sh: true, box: y < 4 });
        if (k !== dk && !c.shop) wins.push({ x: u, y: 0.95, w: 0.85, h: 1.25, sh: true });
      }
      let door: Fac["door"] | undefined = dk >= 0 ? { x: pitch * (dk + 0.5), w: 0.95, h: 2.1, col: ["#c84a3a", "#3a6aa8", "#3f8a7a", "#e8a83a"][i % 4] } : undefined;
      if (c.calm) {
        // the CALM wall: a door at the camera end, the cat's shuttered window at the far end, first-floor windows only at the ends
        wins.length = 0;
        wins.push({ x: w - 0.95, y: 1.62, w: 0.8, h: 1.15, sh: true }, { x: 1.2, y: 3.6, w: 0.85, h: 1.2, sh: true, box: true }, { x: w - 1.0, y: 3.6, w: 0.85, h: 1.2, sh: true, box: true });
        door = { x: 1.15, w: 0.95, h: 2.15, col: "#3f8a7a" };
      }
      const tex = facadeTex(key, w, c.h, { wall: c.wall, trim: "#fff6e8", shutter: c.shutter, glass: "#5a6aa8", wins, door, plinth: c.shop ? undefined : "rgba(90,70,70,0.32)", band: c.calm || c.shop ? undefined : 2.9 }, c.px ?? 110);
      const facM = hm("bsStFacM" + key, { map: tex });
      if (c.calm) { facM.emissive = new THREE.Color(CALM_BOUNCE.col); facM.emissiveMap = tex; facM.emissiveIntensity = CALM_BOUNCE.k; this.calmM = facM; }
      addM(new THREE.PlaneGeometry(w, c.h).translate(0, c.h / 2, 0).rotateY(sd < 0 ? Math.PI / 2 : -Math.PI / 2).translate(fx, 0, zc), facM);
      // the gables (party walls + their triangles: seen down the alleys + between houses of different heights) + the back wall
      const side = hm("bsStSide" + key, { color: c.wall, side: THREE.DoubleSide }), ry = c.h + 2.6;
      for (const z of [c.z0, c.z1]) {
        near.add(new THREE.PlaneGeometry(D, c.h).translate(0, c.h / 2, 0), side, TRS(fx + (sd * D) / 2, 0, z));
        const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute([fx, c.h, z, fx + (sd * D) / 2, ry, z, fx + sd * D, c.h, z], 3)); tg.computeVertexNormals();
        near.add(tg, side);
      }
      near.box(side, fx + sd * (D - 0.1), 0, c.z0, fx + sd * D, c.h, c.z1);
      // the eaves cornice + the roof (both slopes; the ridge parallel to the street) + a chimney
      near.box(capM, fx - sd * 0.16, c.h - 0.22, c.z0 - 0.04, fx, c.h, c.z1 + 0.04, "#fbf0dc");
      const roof = hm("bsStRoof" + key, { map: rep2(roofTile(c.roof), 0.5, 0.6), side: THREE.DoubleSide }), e = 0.35;
      for (const [xa, xb] of [[fx - sd * e, fx + (sd * D) / 2], [fx + sd * (D + e), fx + (sd * D) / 2]]) {
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([xa, c.h - 0.15, c.z1 + e, xa, c.h - 0.15, c.z0 - e, xb, ry, c.z0 - e, xb, ry, c.z1 + e], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, w + 2 * e, 0, w + 2 * e, 4.4, 0, 4.4], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
      }
      const chz = c.z0 + w * (0.3 + 0.4 * q()), chx = fx + sd * (D * 0.32);
      near.box(chimM, chx - 0.28, c.h, chz - 0.28, chx + 0.28, ry + 0.9, chz + 0.28, "#b8684a");
      near.box(capM, chx - 0.34, ry + 0.9, chz - 0.34, chx + 0.34, ry + 1.02, chz + 0.34, "#d8c8b0");
      for (const k of [-0.12, 0.12]) near.cyl(plain, 0.07, 0.07, 0.28, 10, TRS(chx + k, ry + 1.16, chz), "#a85a3a");
      // window boxes under the first-floor windows (3D blooms catch the sun on the lit side)
      for (const wn of wins) if (wn.box) {
        const zz = sd < 0 ? c.z1 - wn.x : c.z0 + wn.x, y = wn.y - 0.14;
        near.box(plain, fx, y - 0.18, zz - wn.w / 2 - 0.08, fx - sd * 0.22, y, zz + wn.w / 2 + 0.08, "#8a5a3a");
        for (let k = 0; k < 12; k++) {
          const a = (q() - 0.5) * (wn.w + 0.1), b = q() * 0.14;
          near.sph(plain, TRS(fx - sd * (0.05 + b), y + 0.04 + q() * 0.07, zz + a, 0, 0, 0, 0.065), 8, ["#4e9a38", "#5fa83e", "#3f8a34"][k % 3]);
          if (k % 2 === 0) near.sph(plain, TRS(fx - sd * (0.06 + b), y + 0.12 + q() * 0.08, zz + a, 0, 0, 0, 0.045), 8, ["#e8304a", "#ff6a9a", "#ffd23a", "#f8f0f8"][k % 4]);
        }
        for (let k = 0; k < 3; k++) nearNC.add(new THREE.CapsuleGeometry(0.022, 0.22, 3, 6), plain, TRS(fx - sd * 0.2, y - 0.16, zz + (k - 1) * wn.w * 0.35, 0, 0, 0.25 * (k % 2 ? 1 : -1)), "#4e9a38");
      }
    });
    row(LEFT, -1); row(RIGHT, 1);
    // the alleys' far ends (a sunny cottage across each, so an alley never opens into the void)
    for (const [z0, z1] of ALLEYS) {
      const wm = hm("bsStAlleyEnd" + z0, { map: facadeTex("alley" + z0, z1 - z0, 6.0, { wall: "#f4e2c4", trim: "#fff6e8", shutter: "#c8604a", glass: "#5a6aa8", wins: [{ x: (z1 - z0) / 2, y: 3.0, w: 0.8, h: 1.1, sh: true }], plinth: "rgba(90,70,70,0.3)" }, 70) });
      addM(new THREE.PlaneGeometry(z1 - z0, 6.0).translate(0, 3.0, 0).rotateY(Math.PI / 2).translate(-HW - 9.5, 0, (z0 + z1) / 2), wm);
    }
    // the far end: THE PLAZA (open cobbles, a fountain, trees), its far row facing the lens (backlit: soft silhouettes in the haze), a
    // generic round TOWER with a cone roof (no clock, no words) left of the vanishing point
    {
      const FZ = -62, cols = ["#e8c8a8", "#d8b8c8", "#f0d8a8", "#c8d0b8", "#e8b8a0", "#d0c0d8"];
      for (let i = 0; i < 8; i++) {
        const x0 = -22 + i * 5.6, h = 6 + ((i * 37) % 5);
        const m = hm("bsStFar" + i, { map: facadeTex("far" + i, 5.6, h, { wall: cols[i % cols.length], trim: "#fff6e8", shutter: "#5a6ab8", glass: "#6a7ab0", wins: [{ x: 1.4, y: 1.0, w: 0.8, h: 1.1, sh: true }, { x: 4.2, y: 1.0, w: 0.8, h: 1.1, sh: true }, { x: 2.8, y: 3.4, w: 0.8, h: 1.1, sh: true }], door: i % 2 ? { x: 2.8, w: 0.9, h: 2.0, col: "#3a6aa8" } : undefined, plinth: "rgba(90,70,70,0.3)" }, 48) });
        addM(new THREE.PlaneGeometry(5.6, h).translate(x0 + 2.8, h / 2, FZ), m);
        const roof = hm("bsStFarR" + i, { map: rep2(roofTile(["#c8604a", "#8a7a8a", "#d0704e"][i % 3]), 0.5, 0.6), side: THREE.DoubleSide });
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([x0 - 0.1, h, FZ + 0.3, x0 + 5.7, h, FZ + 0.3, x0 + 5.7, h + 2.4, FZ - 3, x0 - 0.1, h + 2.4, FZ - 3], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 5.8, 0, 5.8, 4, 0, 4], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
      }
      const ps = hm("bsStPlazaSide", { color: "#e8d0b0" });
      for (const sd of [-1, 1]) { near.box(ps, sd * 22, 0, FZ, sd * 22.3, 7, -40); near.box(ps, sd * (HW + 7), 0, -40.3, sd * 22, 6.5, -40); }
      const tw = hm("bsStTower", { color: "#f0dcc0" }), tr = hm("bsStTowerR", { color: "#5a6ab8" });
      near.cyl(tw, 2.3, 2.6, 21, 24, TRS(-9, 10.5, -76));
      near.cyl(tw, 2.7, 2.7, 0.5, 24, TRS(-9, 21.2, -76));
      near.add(new THREE.ConeGeometry(3.0, 6.5, 24), tr, TRS(-9, 24.7, -76));
      near.sph(gloss, TRS(-9, 28.2, -76, 0, 0, 0, 0.35), 12, "#e8c050");
      for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; near.box(plain, -9 + Math.cos(a) * 2.35 - 0.3, 15.5, -76 + Math.sin(a) * 2.35 - 0.3, -9 + Math.cos(a) * 2.35 + 0.3, 17.4, -76 + Math.sin(a) * 2.35 + 0.3, "#5a6aa8"); }
      near.cyl(plain, 1.7, 1.8, 0.55, 28, TRS(1.5, 0.27, -50), "#d8ccb6");
      near.cyl(plain, 1.5, 1.5, 0.05, 28, TRS(1.5, 0.52, -50), "#6aa8d8");
      near.cyl(plain, 0.18, 0.28, 1.6, 12, TRS(1.5, 1.2, -50), "#d8ccb6");
      near.cyl(plain, 0.6, 0.3, 0.2, 16, TRS(1.5, 2.0, -50), "#d8ccb6");
      addVeg(veg, "round", -6.5, PAVE_Y, -51, 7.5, 9011, 0);
      addVeg(veg, "round", 9.0, PAVE_Y, -53, 6.5, 9012, 1);
      addVeg(veg, "tall", 15.0, PAVE_Y, -49, 6.0, 9013, 1);
      for (let i = 0; i < 9; i++) addVeg(veg, i % 2 ? "round" : "fat", -24 + i * 6.2, 0, -70 - (i % 3) * 2.2, 7 + (i % 4), 9100 + i, 2);
    }
    // ================================================== THE SHOP: the greengrocer's front under THE AWNING (right row ground floor)
    {
      const fx = HW - 0.02, Z0 = AWN_Z0 + 0.2, Z1 = AWN_Z1 - 0.2;
      near.box(shopG, fx - 0.06, 0, Z0, fx, AWN_Y1 + 0.05, Z1, "#2f7a5a");                                   // the frame
      near.box(shopG, fx - 0.12, PAVE_H, Z0 + 0.1, fx - 0.06, 0.62, Z1 - 0.1, "#276a4e");                       // the stallriser
      const disp = hm("bsStDisp", { map: displayTex() });
      for (const [a, b] of [[Z0 + 0.3, -6.1], [-4.6, Z1 - 0.3]] as [number, number][]) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(b - a, 1.55), disp); m.position.set(fx - 0.07, 1.42, (a + b) / 2); m.rotation.y = -Math.PI / 2; m.receiveShadow = true; R.add(m);
        near.box(shopG, fx - 0.1, 2.18, a, fx - 0.06, 2.24, b, "#276a4e"); near.box(shopG, fx - 0.1, 0.62, a, fx - 0.06, 0.66, b, "#276a4e");
        for (let k = 0; k <= 4; k++) { const z = a + ((b - a) * k) / 4; near.box(shopG, fx - 0.1, 0.62, z - 0.025, fx - 0.06, 2.24, z + 0.025, "#276a4e"); }
      }
      near.box(shopG, fx - 0.09, PAVE_H, -6.0, fx - 0.065, 2.25, -4.7, "#e8a83a");                              // the door + its glass + knob
      near.box(plain, fx - 0.1, 1.2, -5.85, fx - 0.09, 2.05, -4.85, "#7a8ac0");
      near.sph(gloss, TRS(fx - 0.13, 1.15, -4.85, 0, 0, 0, 0.035), 10, "#e8c050");
      // fruit stands on the pavement under the awning (apples, oranges, lemons, greens)
      const FR = ["#e8303a", "#ff9a2a", "#ffd83a", "#7ac83a", "#c8e04a"];
      [-12.4, -11.3, -8.9, -7.8, -3.6].forEach((z, i) => {
        const x = HW - 0.42, stand = TRS(x, 0.55 + PAVE_H, z, 0, 0, 0.32);
        near.box(plain, x - 0.3, PAVE_H, z - 0.45, x + 0.3, 0.42 + PAVE_H, z + 0.45, "#a87a4a");
        near.add(new THREE.BoxGeometry(0.62, 0.14, 0.9), plain, stand, "#c8945a");
        const qq = rng(77 + i);
        for (let k = 0; k < 24; k++) {
          const a = ((k % 4) - 1.5) * 0.13, b = (Math.floor(k / 4) - 2.5) * 0.14, p = new THREE.Vector3(a, 0.1, b).applyMatrix4(stand);
          near.sph(gloss, TRS(p.x, p.y + 0.02 * qq(), p.z, 0, 0, 0, 0.065), 10, FR[i % FR.length]);
        }
      });
    }
    // ================================================== THE AWNING: striped canvas sloping out from the fascia + a scalloped valance + cheeks
    {
      const aM = hm("bsStAwnM", { map: awningTex(), side: THREE.DoubleSide }), vM = hm("bsStValM", { map: valTex(), side: THREE.DoubleSide, alphaTest: 0.5 });
      const L = AWN_Z1 - AWN_Z0, rep = 2.4, sag = 0.06, nz = 72, nx = 6, xi = HW - 0.05;
      const pos: number[] = [], uv: number[] = [], idx: number[] = [];
      for (let j = 0; j <= nx; j++) for (let k = 0; k <= nz; k++) {
        const a = j / nx, z = AWN_Z0 + (L * k) / nz, x = xi + (AWN_X - xi) * a, y = AWN_Y1 + (AWN_Y0 - AWN_Y1) * a - sag * Math.sin(Math.PI * a);
        pos.push(x, y, z); uv.push((z - AWN_Z0) / rep, 1 - a);
      }
      for (let j = 0; j < nx; j++) for (let k = 0; k < nz; k++) { const a = j * (nz + 1) + k, b = a + 1, c = a + nz + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      addM(g, aM);
      const vg = new THREE.PlaneGeometry(L, 0.3).rotateY(-Math.PI / 2).translate(AWN_X - 0.005, AWN_Y0 - 0.14, (AWN_Z0 + AWN_Z1) / 2);
      const vu = vg.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < vu.count; i++) vu.setX(i, vu.getX(i) * (L / rep));
      addM(vg, vM);
      for (const z of [AWN_Z0, AWN_Z1]) {
        const cg = new THREE.BufferGeometry();
        cg.setAttribute("position", new THREE.Float32BufferAttribute([xi, AWN_Y1, z, AWN_X, AWN_Y0, z, AWN_X, AWN_Y0 - 0.28, z, xi, AWN_Y1 - 0.5, z], 3));
        cg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 0.56, 0.4, 0.56, 0.2, 0, 0.6], 2)); cg.setIndex([0, 1, 2, 0, 2, 3]); cg.computeVertexNormals();
        addM(cg, aM);
      }
      for (const z of [AWN_Z0 + 0.1, -8.0, AWN_Z1 - 0.1]) nearNC.rod(plain, V3(xi, 2.1, z), V3(AWN_X + 0.04, AWN_Y0 + 0.02, z), 0.016, 6, "#2a2a32");
      near.box(shopG, xi - 0.16, AWN_Y1 - 0.02, AWN_Z0 - 0.06, xi, AWN_Y1 + 0.18, AWN_Z1 + 0.06, "#2f7a5a");
    }
    // ================================================== LAMP POSTS + BOLLARDS (their long shadows run toward the camera)
    {
      const iron = hm("bsStIron", { vertexColors: true }), glassM = hm("bsStLampGl", { color: "#fff6dc", emissive: "#ffe0a0", emissiveIntensity: 0.15 });
      for (const [lx, ly, lz] of LAMPS) {
        near.cyl(iron, 0.11, 0.15, 0.34, 12, TRS(lx, ly + 0.17, lz), "#26323a");
        near.cyl(iron, 0.05, 0.07, 3.0, 10, TRS(lx, ly + 1.8, lz), "#2c3a42");
        for (const y of [0.42, 3.15]) near.torus(iron, 0.07, 0.02, TRS(lx, ly + y, lz, 0, Math.PI / 2), "#26323a");
        near.cyl(iron, 0.09, 0.05, 0.12, 10, TRS(lx, ly + 3.34, lz), "#26323a");
        const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.12, 0.42, 6), glassM); gl.position.set(lx, ly + 3.61, lz); gl.castShadow = true; R.add(gl);
        near.add(new THREE.ConeGeometry(0.28, 0.24, 6), iron, TRS(lx, ly + 3.94, lz), "#26323a");
        near.sph(iron, TRS(lx, ly + 4.1, lz, 0, 0, 0, 0.05), 8, "#26323a");
      }
      const bol = (x: number, z: number) => { near.cyl(iron, 0.07, 0.085, 0.62, 12, TRS(x, PAVE_H + 0.31, z), "#2c3a42"); near.sph(gloss, TRS(x, PAVE_H + 0.64, z, 0, 0, 0, [0.075, 0.05, 0.075]), 12, "#e8c050"); };
      for (let z = -1.5; z > -38; z -= 2.6) if (!(z < AWN_Z1 + 0.3 && z > AWN_Z0 - 0.3)) bol(KERB_X + 0.3, z);
      for (const z of [-7.2, -14.4, -16.8, -21.5, -28.4, -31.0, -36.0]) bol(-KERB_X - 0.3, z);
    }
    // the near end (behind the cameras): a cross row closing the street (an orbit never sees the void)
    near.box(hm("bsStNearEnd", { color: "#e8c8a0" }), -HW - 7, 0, 15.8, HW + 7, 7.5, 16.2);
    // the cat's window sill (3D, so the cat sits ON something)
    const CAT_Z = 4.6 - (8.0 - 0.95), CAT_Y = 1.6;
    near.box(hm("bsStSill", { color: "#fff6e8" }), -HW, CAT_Y - 0.06, CAT_Z - 0.52, -HW + 0.24, CAT_Y, CAT_Z + 0.52);
    near.build(R, true); nearNC.build(R, false); veg.build(R, true);
    // ================================================== OVERHEAD: bunting (2 strings) + the laundry line (sway: periodic in 960)
    {
      const line = hm("bsStLine", { color: "#f4ead8" });
      const sagLine = (z: number, y: number, s: number) => { const pts: THREE.Vector3[] = []; for (let k = 0; k <= 16; k++) { const a = k / 16; pts.push(V3(-HW + 2 * HW * a, y - s * 4 * a * (1 - a), z)); } return pts; };
      const bM = hm("bsStBuntM", { map: buntTex(), side: THREE.DoubleSide, alphaTest: 0.5 });
      ([[-6.4, 5.4, 0.6, 0], [-21.0, 5.0, 0.55, 1]] as [number, number, number, number][]).forEach(([z, y, s, i]) => {
        const pts = sagLine(z, y, s);
        R.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 5), line));
        for (let k = 0; k < 4; k++) {
          const a = pts[k * 4], b = pts[k * 4 + 4], grp = new THREE.Group(); grp.position.copy(a).add(b).multiplyScalar(0.5);
          const m = new THREE.Mesh(new THREE.PlaneGeometry(a.distanceTo(b), 0.34).translate(0, -0.17, 0), bM);
          m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); m.castShadow = true; grp.add(m); R.add(grp);
          this.bunt.push({ m: grp, p: i * 2.1 + k * 0.9 });
        }
      });
      const lz = -14.2, ly = 6.0;
      R.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sagLine(lz, ly, 0.5)), 40, 0.012, 5), line));
      const lM = hm("bsStLaundryM", { map: laundryTex(), side: THREE.DoubleSide, alphaTest: 0.5 }), pinM = hm("bsStPin", { color: "#c8945a" });
      ([[0.28, 0, 0.62], [0.42, 1, 0.5], [0.58, 2, 0.6], [0.72, 3, 0.58]] as [number, number, number][]).forEach(([a, cell, s], k) => {
        const grp = new THREE.Group(); grp.position.set(-HW + 2 * HW * a, ly - 0.5 * 4 * a * (1 - a), lz);
        const g2 = new THREE.PlaneGeometry(s, s).translate(0, -s / 2 + 0.03, 0), u2 = g2.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < u2.count; i++) u2.setX(i, (cell + u2.getX(i)) / 4);
        const m = new THREE.Mesh(g2, lM); m.castShadow = true; grp.add(m); R.add(grp);
        for (const dx of [-s * 0.32, s * 0.32]) { const pin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.07, 0.03), pinM); pin.position.set(dx, 0.0, 0); grp.add(pin); }
        this.wash.push({ m: grp, p: k * 1.7, a: 0.16 + 0.05 * (k % 2) });
      });
    }
    // ================================================== THE HANGING SHOP SIGN (a drawn pear; swings, periodic) on a scroll bracket
    {
      const bx = HW, by = 3.55, bz = -15.6, iron = hm("bsStIron2", { color: "#26323a" });
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.04), iron); br.position.set(bx - 0.45, by, bz); R.add(br);
      const st = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 6, 20, Math.PI / 2), iron); st.position.set(bx - 0.22, by - 0.22, bz); R.add(st);
      this.sign.position.set(bx - 0.5, by - 0.02, bz); R.add(this.sign);
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.54).translate(0, -0.36, 0), hm("bsStSignM", { map: signTex(), side: THREE.DoubleSide, alphaTest: 0.5 }));
      sp.rotation.y = Math.PI / 2; sp.castShadow = true; this.sign.add(sp);
      for (const dz of [-0.2, 0.2]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 4), iron); ch.position.set(0, -0.05, dz); this.sign.add(ch); }
    }
    // ================================================== THE CAT on the calm house's window sill (left row; faces +x: the side cameras)
    {
      const card = (part: "body" | "head" | "tail") => hm("bsStCatM" + part, { map: catTex(part), side: THREE.DoubleSide, alphaTest: 0.5 });
      const cat = new THREE.Group(); cat.position.set(-HW + 0.14, CAT_Y, CAT_Z); cat.rotation.y = Math.PI / 2; R.add(cat);
      const body = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34).translate(0, 0.17, 0), card("body")); cat.add(body);
      this.cTail = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3).translate(0.12, 0.13, 0), card("tail")); this.cTail.position.set(0.1, 0.02, -0.01); cat.add(this.cTail);
      this.cHead = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3).translate(0, 0.1, 0), card("head")); this.cHead.position.set(0, 0.29, 0.01); cat.add(this.cHead);
      for (const m of [body, this.cTail, this.cHead]) { m.castShadow = true; m.receiveShadow = false; }
    }
    // ================================================== PIGEONS pecking on the cobbles ahead (3D, inked; periodic bobs)
    {
      const grey = hm("bsStPig", { color: "#9aa0b8" }), dk = hm("bsStPigD", { color: "#5a6078" }), neck = hp("bsStPigN", { color: "#5aa890", shininess: 50, specular: "#c8ffe8" });
      const pink = hm("bsStPigP", { color: "#ff8a9a" }), eyeM = hm("bsStPigE", { color: "#ffb03a" }), blk = hm("bsStPigB", { color: "#141018" });
      ([[-1.55, -5.6, 0.9, 40], [-1.05, -6.5, 2.6, 60], [1.75, -8.2, -2.2, 48]] as [number, number, number, number][]).forEach(([x, z, yaw, per], i) => {
        const p = new THREE.Group(); p.position.set(x, PAVE_Y, z); p.rotation.y = yaw; R.add(p);
        const body = new THREE.Group(); p.add(body);
        const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), grey); b.scale.set(0.085, 0.075, 0.13); b.position.set(0, 0.12, 0); body.add(b);
        const w = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), dk); w.scale.set(0.088, 0.05, 0.1); w.position.set(0, 0.145, -0.03); body.add(w);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.12), dk); tl.position.set(0, 0.13, -0.15); tl.rotation.x = -0.35; body.add(tl);
        for (const s of [-1, 1]) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 5), pink); lg.position.set(s * 0.03, 0.035, 0.01); p.add(lg); }
        const head = new THREE.Group(); head.position.set(0, 0.17, 0.08); body.add(head);
        const nk = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), neck); nk.scale.set(0.045, 0.06, 0.045); nk.position.set(0, 0.02, 0.02); head.add(nk);
        const hd = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), grey); hd.scale.setScalar(0.042); hd.position.set(0, 0.07, 0.05); head.add(hd);
        const bk = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.04, 6), blk); bk.rotation.x = Math.PI / 2; bk.position.set(0, 0.065, 0.1); head.add(bk);
        for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), eyeM); e.position.set(s * 0.032, 0.08, 0.07); head.add(e); const pu = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), blk); pu.position.set(s * 0.04, 0.08, 0.074); head.add(pu); }
        p.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
        this.pig.push({ head, body, p: i * 1.9, per });
      });
    }
    // ================================================== CLOUDS (painted billboards, NOINK) in the sky over the street's far end
    {
      const HOT = { lit: "#fff07a", mid: "#ff8a5a", shade: "#b84aa8" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], s0: number, n: number) => {
        const q = rng(s0);
        for (let i = 0; i < n; i++) {
          const az = -0.55 + (1.1 * (i + q() * 0.7)) / n, d = 2300 + 500 * q(), el = (13 + 11 * q()) * (Math.PI / 180), w = 220 + 240 * q();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 61, 7); mk(HOT, this.hot, 67, 7);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    const look: Look = SHOTS[id - 1].look;
    for (const m of this.gold) m.visible = look !== "meme";
    for (const m of this.hot) m.visible = look === "meme";
    // (QA-B fix 17) FOLLOW (10): a warmer, brighter sunlit wall behind BEAN (no murky mauve), easing back to the hook's level in THE LOOP
    const k10 = id === 10 ? 0.18 * (1 - Math.max(0, Math.min(1, (f - 932) / 14))) : 0;
    if (this.calmM) this.calmM.emissiveIntensity = look === "meme" ? CALM_BOUNCE.meme : CALM_BOUNCE.k + k10; // THE PEAK: a darker backdrop (QA B11)
    // every motion below is periodic with a period dividing 960 (THE LOOP: 959 + 1 == 0)
    this.sign.rotation.x = 0.07 * Math.sin(ph(f, 120)) + 0.025 * Math.sin(ph(f, 60) + 1.1);
    this.cTail.rotation.z = 0.32 * Math.sin(ph(f, 80)) + 0.1 * Math.sin(ph(f, 40) + 0.7);
    // the cat slowly turns its head down the street (toward the hole) and back, with a curious tilt
    const lk = 0.5 - 0.5 * Math.cos(ph(f, 480));
    this.cHead.rotation.z = 0.16 * Math.sin(ph(f, 160)) - 0.08 * lk;
    this.cHead.scale.x = 1 - 0.18 * lk; this.cHead.position.x = -0.03 * lk;
    for (const b of this.bunt) b.m.rotation.x = 0.12 * Math.sin(ph(f, 96) + b.p) + 0.05 * Math.sin(ph(f, 48) + b.p * 1.7);
    for (const w of this.wash) w.m.rotation.x = w.a * Math.sin(ph(f, 120) + w.p) + 0.06 * Math.sin(ph(f, 40) + w.p * 2.3);
    for (const p of this.pig) {
      const peck = Math.max(0, Math.sin(ph(f, p.per) + p.p)) ** 3;
      p.head.rotation.x = 0.9 * peck; p.head.position.z = 0.08 + 0.03 * Math.sin(ph(f, p.per / 2) + p.p);
      p.body.rotation.x = 0.25 * peck;
    }
  }
}
