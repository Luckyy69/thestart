// OWNER: agent a (sets). THE STREET at GOLDEN HOUR (local to STREET, sets_layout STREETD; shots 1 + 2 "street" (one camera timeline,
// seamless at 80), 6 THE PEAK "meme", 11 THE BUTTON "street"). Lit by the WORLD rig (bridge two-tone + the world sun's shadow map: the
// cast, the props and the set agree; "meme" re-lights it at once). Model: deja's FINAL storybook corner (sets_street.ts), re-laid as a
// straight cosy street (the cameras look -z across it at BEAN):
//   NEAR: warm FLAGSTONE pavement (top at ST.PAVE = 4 mm: NO raised slab where anyone stands) under BEAN + the camera, edged by a GRANITE
//     kerb (kerb face at ST.KZ), a kerbed TREE BUILD-OUT (a rounded pavement island into the road) holding THE TREE (TREE_L) in a grated
//     pit; the cobbled road (ST.ROAD) beyond, gutters + drain grates, a few flat fallen leaves.
//   ACROSS THE ROAD (house fronts at ST.HZ): a LOW apricot COTTAGE right behind BEAN (calm plain plaster behind his head in C2mirror /
//     C6meme / C11bean; its low roof lets a band of golden SKY + long clouds show above: the FOLLOW badge's calm room), a rose house
//     (left: shutters, flower boxes, a bakery BAY of cakes: NO words) and a butter-yellow one (right: a striped café awning), a proud
//     lilac block further left, more houses both ways, a LOW skyline of roofs + autumn trees far behind.
//   THE TREE (TREE_L, screen-right): a big round tree in autumn GOLD (rim-lit lobes): its crown fills the top-right of the frames.
//   OFF-SCREEN LEFT (never in a frame): a lamp post + a gold tree on the near pavement: their LONG low-sun shadows stripe the pavement +
//     the road toward screen-right (rule 3).
//   THE SKY: golden long clouds (street) / hot pink + gold clouds (meme) in the band over the cottage.
// No words, no logos anywhere. STREETD's camera space stays EMPTY; nothing within 0.5 m of BEAN.
import * as THREE from "three";
import { STREET, SHOTS, Look } from "./story";
import { STREETD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rep2, rimMat } from "./sets_mat";
import { ctex, rng, cobbleHD, stoneHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, house } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, D = STREETD;
/** the street's levels + lines (local): pavement top, road surface, the near kerb face, the far kerb face, the house fronts, the tree
 *  build-out (x IX0..IX1, out to IZ) */
export const ST = { PAVE: 0.004, ROAD: -0.13, KZ: D.kerbZ - 0.22, FKZ: -5.75, HZ: -7.0, IX0: D.tree[0] - 1.15, IX1: D.tree[0] + 1.15, IZ: D.tree[2] - 0.85 };
/** the off-screen near-left shadow casters (local): a lamp post + a gold tree */
export const NEARLAMP_L: [number, number, number] = [-3.3, 0, 0.3];
const NEARTREE_L: [number, number, number] = [-6.2, 0, 2.4];

// ---------------------------------------------------------------- painted textures
type Win = { x: number; y: number; w: number; h: number; sh?: boolean; round?: boolean };
type Fac = { wall: string; trim: string; shutter: string; glass: string; wins: Win[]; door?: { x: number; w: number; h: number; col: string }; plinth?: string; quoin?: string };
/** a facade W x H metres at PX px / m: plaster (soft blotches), a plinth, windows with trim + glass + glints + shutters, a door */
const facadeTex = (key: string, Wm: number, Hm: number, o: Fac, PX = 110) => ctex("ncStFac" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g, r) => {
  const W = Wm * PX, H = Hm * PX, X = (x: number) => x * PX, Y = (y: number) => H - y * PX;
  g.fillStyle = o.wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < Wm * Hm * 3; i++) {
    const x = r() * W, y = r() * H, rad = X(0.3 + r() * 1.0), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? "rgba(255,250,235,0.09)" : "rgba(120,80,60,0.06)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < Wm * Hm * 40; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "80,50,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  if (o.quoin) for (const x0 of [0, W - X(0.3)]) for (let y = H - X(0.5), k = 0; y > X(0.3); y -= X(0.36), k++) { g.fillStyle = o.quoin; g.fillRect(x0 + (k % 2 ? 0 : X(0.04)) * (x0 ? -1 : 1) + (x0 ? X(0.04) : 0), y - X(0.32), X(0.26), X(0.32)); }
  if (o.plinth) { g.fillStyle = o.plinth; g.fillRect(0, Y(0.5), W, X(0.5)); g.fillStyle = "rgba(40,24,30,0.35)"; g.fillRect(0, Y(0.5), W, 3); }
  for (const w of o.wins) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y), tw = X(0.07);
    if (w.round) {                                                              // a little round window (calm)
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rr = (x1 - x0) / 2;
      g.fillStyle = o.trim; g.beginPath(); g.arc(cx, cy, rr + tw, 0, TAU); g.fill();
      const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, o.glass); gl.addColorStop(1, "#8a8ab8"); g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, rr, 0, TAU); g.fill();
      g.strokeStyle = o.trim; g.lineWidth = X(0.04); g.beginPath(); g.moveTo(cx - rr, cy); g.lineTo(cx + rr, cy); g.moveTo(cx, cy - rr); g.lineTo(cx, cy + rr); g.stroke();
      g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = X(0.035); g.beginPath(); g.arc(cx, cy, rr * 0.7, -2.6, -1.9); g.stroke();
      g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rr + tw, 0, TAU); g.stroke();
      continue;
    }
    if (w.sh) for (const s of [-1, 1]) {                                    // louvred shutters either side
      const sx = s < 0 ? x0 - tw - X(w.w / 2) : x1 + tw;
      g.fillStyle = o.shutter; g.fillRect(sx, y0, X(w.w / 2), y1 - y0);
      g.strokeStyle = "rgba(20,14,24,0.55)"; g.lineWidth = 3; g.strokeRect(sx + 1.5, y0 + 1.5, X(w.w / 2) - 3, y1 - y0 - 3);
      for (let k = y0 + 10; k < y1 - 6; k += 9) { g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(sx + 5, k, X(w.w / 2) - 10, 3); g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(sx + 5, k - 2, X(w.w / 2) - 10, 2); }
    }
    g.fillStyle = o.trim; g.fillRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, o.glass); gl.addColorStop(1, "#8a8ab8");
    g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (r() < 0.6) { g.fillStyle = "rgba(255,246,230,0.75)"; const cw = (x1 - x0) * (0.22 + 0.1 * r()); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cw, y0); g.quadraticCurveTo(x0 + cw * 0.5, (y0 + y1) / 2, x0 + cw * 0.8, y1); g.lineTo(x0, y1); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = X(0.05);
    for (const k of [0.25, 0.42]) { g.beginPath(); g.moveTo(x0 + (x1 - x0) * k, y1 - 4); g.lineTo(x0 + (x1 - x0) * (k + 0.3), y0 + 4); g.stroke(); }
    g.fillStyle = o.trim; g.fillRect((x0 + x1) / 2 - X(0.025), y0, X(0.05), y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - X(0.025), x1 - x0, X(0.05));
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    g.fillStyle = "rgba(255,250,235,0.9)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6, x1 - x0 + 3.2 * tw, X(0.06));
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
/** the awning canvas: wide stripes, soft fold shading, a sun-faded top band */
const awningTex = () => ctex("ncStAwn", 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fbf1dc" : "#d8483e"; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(40,30,30,0.12)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "60,40,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.14)"; g.fillRect(0, 0, 512, 36);
});
const valTex = () => ctex("ncStVal", 512, 64, (g) => {
  g.clearRect(0, 0, 512, 64);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? "#fbf1dc" : "#d8483e"; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
});
/** the bakery BAY's window display (no words): a cake stand of cupcakes, loaves, a cake, a jar of sweets, bunting */
const displayTex = () => ctex("ncStDisplay", 1024, 768, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 768); bg.addColorStop(0, "#5a3a3a"); bg.addColorStop(0.55, "#7a4a3a"); bg.addColorStop(1, "#4a2a2a");
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 768);
  const ink = (lw = 5) => { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
  g.fillStyle = "#c8945a"; g.fillRect(0, 430, 1024, 20); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, 450, 1024, 12);
  g.fillStyle = "#d8a66a"; g.fillRect(0, 680, 1024, 88);
  g.strokeStyle = "#f4e8d0"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 50); g.quadraticCurveTo(512, 130, 1024, 50); g.stroke();
  for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11, x = u * 1024, y = 50 + 160 * u * (1 - u) + 4; g.fillStyle = ["#e8483a", "#ffd23a", "#3a8ad8", "#58c07a", "#f06aa8"][i % 5]; g.beginPath(); g.moveTo(x - 28, y); g.lineTo(x + 28, y); g.lineTo(x, y + 50); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = "#c8a070"; g.fillRect(506, 300, 12, 380);
  for (const [y, w] of [[670, 300], [470, 210]] as [number, number][]) {
    g.fillStyle = "#f4f0ea"; g.beginPath(); g.ellipse(512, y, w / 2 + 20, 16, 0, 0, TAU); g.fill(); ink(4);
    for (let k = 0; k < Math.round(w / 70); k++) {
      const x = 512 - w / 2 + 35 + k * 70; g.fillStyle = ["#ff9ab8", "#ffe08a", "#a8e0c8", "#c8a8ff"][(k + y) % 4];
      g.beginPath(); g.moveTo(x - 28, y - 8); g.lineTo(x - 24, y - 62); g.quadraticCurveTo(x, y - 92, x + 24, y - 62); g.lineTo(x + 28, y - 8); g.closePath(); g.fill(); ink(4);
      g.fillStyle = "#e8241e"; g.beginPath(); g.arc(x, y - 88, 9, 0, TAU); g.fill();
    }
  }
  for (let k = 0; k < 4; k++) {
    const x = 90 + k * 82; g.fillStyle = ["#d8904a", "#c87a3a", "#e0a058"][k % 3];
    g.beginPath(); g.ellipse(x, 400, 38, 28, 0, Math.PI, TAU); g.lineTo(x + 38, 428); g.lineTo(x - 38, 428); g.closePath(); g.fill(); ink(4);
    for (const o of [-14, 0, 14]) { g.strokeStyle = "rgba(255,240,200,0.7)"; g.lineWidth = 4; g.beginPath(); g.moveTo(x + o - 6, 384); g.lineTo(x + o + 6, 396); g.stroke(); }
  }
  g.fillStyle = "#fff0f4"; g.fillRect(760, 330, 190, 98); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(760, 330, 190, 98);
  g.fillStyle = "#ff8ab0"; g.fillRect(760, 330, 190, 26); for (let k = 0; k < 6; k++) { g.fillStyle = "#e8241e"; g.beginPath(); g.arc(776 + k * 32, 326, 10, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(230,240,255,0.55)"; g.beginPath(); g.moveTo(130, 670); g.lineTo(130, 540); g.quadraticCurveTo(130, 510, 160, 510); g.lineTo(250, 510); g.quadraticCurveTo(280, 510, 280, 540); g.lineTo(280, 670); g.closePath(); g.fill(); ink(5);
  for (let k = 0; k < 34; k++) { g.fillStyle = ["#ff4a6a", "#ffd23a", "#4ac8ff", "#7ae05a", "#ff8a3a"][k % 5]; g.beginPath(); g.arc(145 + r() * 120, 550 + r() * 110, 11, 0, TAU); g.fill(); }
  const vg = g.createRadialGradient(512, 420, 160, 512, 420, 640); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,10,20,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 1024, 768);
});
/** clay roof tiles (2 m x 1.6 m per repeat) */
const roofTile = (col: string) => ctex("ncStRoofT" + col, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) {
    const x = i * 32 + (j % 2 ? 16 : 0), y = j * 32;
    g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "60,30,30"},${0.06 + 0.08 * r()})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(40,20,30,0.45)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.stroke();
  }
});
/** the gold autumn canopy paint (unit sphere, like bridge leafTex): a light crown, a warmer belly, leaf-clump dabs */
const GOLD = ["#f2b23a", "#e8962c", "#f6c44a", "#e0a032"];
const goldLeafTex = (i: number) => ctex("ncStGoldLeaf" + i, 256, 128, (g, r) => {
  const base = new THREE.Color(GOLD[i]), top = base.clone().offsetHSL(0.01, 0.02, 0.1), bot = base.clone().offsetHSL(-0.02, 0.02, -0.1);
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, "#" + top.getHexString()); gr.addColorStop(0.45, "#" + base.getHexString()); gr.addColorStop(1, "#" + bot.getHexString());
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  for (let k = 0; k < 60; k++) {
    const x = r() * 256, y = 8 + r() * 112, rad = 4 + r() * 8, light = y < 64 ? r() < 0.7 : r() < 0.25;
    for (const ox of [-256, 0, 256]) {
      g.strokeStyle = light ? "rgba(255,248,200,0.28)" : "rgba(150,60,20,0.24)"; g.lineWidth = 2.5; g.lineCap = "round";
      g.beginPath(); g.arc(x + ox, y + rad * 0.6, rad, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    }
  }
  for (let k = 0; k < 18; k++) { g.fillStyle = `rgba(${r() < 0.5 ? "230,90,40" : "170,190,70"},0.22)`; g.beginPath(); g.arc(r() * 256, 20 + r() * 100, 3 + r() * 5, 0, TAU); g.fill(); }
});
/** four flat autumn leaves side by side (pavement scatter), alpha cut */
const flatLeafTex = () => ctex("ncStFlatLeaf", 256, 64, (g) => {
  g.clearRect(0, 0, 256, 64);
  ["#f2b23a", "#e8762c", "#d8a030", "#c85a2a"].forEach((c, i) => {
    const cx = i * 64 + 32, cy = 32;
    const path = () => { g.beginPath(); g.moveTo(cx, cy - 26); g.quadraticCurveTo(cx + 24, cy - 10, cx + 4, cy + 22); g.lineTo(cx, cy + 28); g.lineTo(cx - 4, cy + 22); g.quadraticCurveTo(cx - 24, cy - 10, cx, cy - 26); };
    g.fillStyle = c; path(); g.fill();
    g.strokeStyle = "rgba(90,40,20,0.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - 22); g.lineTo(cx, cy + 26); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 2.5; path(); g.stroke();
  });
});
/** a cast-iron tree grate (square, radial slots) */
const grateTex = () => ctex("ncStGrate", 256, 256, (g) => {
  g.fillStyle = "#2e2a32"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#5a4a3a"; g.beginPath(); g.arc(128, 128, 46, 0, TAU); g.fill();
  g.strokeStyle = "#141018"; g.lineWidth = 7;
  for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; g.beginPath(); g.moveTo(128 + Math.cos(a) * 58, 128 + Math.sin(a) * 58); g.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116); g.stroke(); }
  for (const rr of [56, 86, 118]) { g.strokeStyle = "#4a4650"; g.lineWidth = 5; g.beginPath(); g.arc(128, 128, rr, 0, TAU); g.stroke(); }
  g.strokeStyle = "#4a4650"; g.lineWidth = 10; g.strokeRect(5, 5, 246, 246);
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
/** a slab from y0 to y1 (top material, side material) */
const slab = (sh: THREE.Shape, y0: number, y1: number, top: THREE.Material, side: THREE.Material) => {
  const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false, curveSegments: 14 });
  g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
  const m = new THREE.Mesh(g, [top, side]); m.receiveShadow = true; m.castShadow = false;
  return m;
};
/** a gold round tree (trunk + boughs + rim-lit canopy lobes) into a Bat; base (x, y, z), height h */
const goldTree = (B: Bat, bark: THREE.Material, leaves: THREE.Material[], x: number, y: number, z: number, h: number, seed: number) => {
  const r = rng(seed), U = (a: number, c: number) => a + (c - a) * r();
  B.add(new THREE.CylinderGeometry(0.6, 1, 1, 12, 1, true).translate(0, 0.5, 0), bark, TRS(x, y - 0.1, z, 0, 0, 0, [0.06 * h, 0.5 * h, 0.06 * h]), "#8a5a3c");
  for (let k = 0; k < 3; k++) { const a = r() * TAU, s = 0.26 * h; B.rod(bark, V3(x, y + 0.42 * h, z), V3(x + Math.cos(a) * s * 0.6, y + 0.62 * h, z + Math.sin(a) * s * 0.6), 0.025 * h, 8, "#8a5a3c", 0.04 * h); }
  const lobe = (px: number, py: number, pz: number, rad: number, sy = 0.88) => B.add(new THREE.SphereGeometry(1, 22, 14), leaves[Math.floor(r() * leaves.length)], TRS(x + px, y + py, z + pz, r() * TAU, 0, 0, [rad, rad * sy, rad]), "#ffffff");
  const cy = 0.66 * h;
  lobe(0, cy, 0, 0.25 * h);
  const a0 = r() * TAU;
  for (let i = 0; i < 6; i++) { const a = a0 + (i * TAU) / 6 + U(-0.3, 0.3), d = 0.2 * h * U(0.85, 1.1); lobe(Math.cos(a) * d, cy + U(-0.06, 0.04) * h, Math.sin(a) * d, U(0.15, 0.2) * h); }
  for (let i = 0; i < 3; i++) { const a = a0 + 1 + (i * TAU) / 3, d = 0.09 * h; lobe(Math.cos(a) * d, cy + 0.17 * h, Math.sin(a) * d, U(0.14, 0.17) * h); }
};
/** merge plain geometries into one (position, normal, uv) */
const mergeFlat = (list: THREE.BufferGeometry[]) => {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  for (const g0 of list) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    pos.push(...(g.getAttribute("position").array as Float32Array)); nor.push(...(g.getAttribute("normal").array as Float32Array)); uv.push(...(g.getAttribute("uv").array as Float32Array));
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  return out;
};

export class StreetShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private hot: THREE.Mesh[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...STREET);
    const near = new Bat(), nearNC = new Bat(), far = new Batch();
    const plain = hm("ncStPlainV", { vertexColors: true });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const { PAVE, ROAD, KZ, FKZ, HZ, IX0, IX1, IZ } = ST, K = 0.22;
    // ================================================== THE GROUND: the cobbled road, flagstone pavements with granite kerbs
    {
      const cob = hm("ncStCob", { map: rep2(cobbleHD(), 1 / 7, 1 / 7), vertexColors: true });
      const g = new THREE.PlaneGeometry(160, 40, 1, 1).rotateX(-Math.PI / 2).translate(0, ROAD, -6);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      near.add(g, cob, undefined, "#f2e6d6");
      const flag = hm("ncStFlag", { map: rep2(stoneHD("ncStFlagHD", ["#d8c8ae", "#cfbea2", "#e0d2ba", "#c8b698"], "#9a8a72"), 1 / 1.8, 1 / 1.8) });
      const gran = hm("ncStGranite", { map: rep2(stoneHD("ncStGranHD", ["#b8b0aa", "#aaa29c", "#c4bcb4", "#a49c98"], "#7a7270"), 1 / 0.9, 1 / 0.9) });
      // the near pavement + the tree build-out: the GRANITE kerb outline (up to y 0) + the flagstone top inset K (up to y PAVE)
      const nearPts = (k: number): [number, number][] => [[-60, 18], [-60, KZ + k], [IX0 + k, KZ + k], [IX0 + k, IZ + k], [IX1 - k, IZ + k], [IX1 - k, KZ + k], [60, KZ + k], [60, 18]];
      R.add(slab(lShape(nearPts(0), [{ i: 2, r: 0.45 }, { i: 3, r: 0.75 }, { i: 4, r: 0.75 }, { i: 5, r: 0.45 }]), ROAD, 0, gran, gran));
      R.add(slab(lShape(nearPts(K), [{ i: 2, r: 0.45 + K }, { i: 3, r: 0.75 - K }, { i: 4, r: 0.75 - K }, { i: 5, r: 0.45 + K }]), 0, PAVE, flag, flag));
      // the far pavement (granite kerb face at FKZ, flags behind)
      R.add(slab(lShape([[-60, FKZ], [60, FKZ], [60, HZ - 0.6], [-60, HZ - 0.6]]), ROAD, 0, gran, gran));
      R.add(slab(lShape([[-60, FKZ - K], [60, FKZ - K], [60, HZ - 0.6], [-60, HZ - 0.6]]), 0, PAVE, flag, flag));
      // gutters (a darker band of setts along both kerbs) + drain grates
      near.box(plain, -60, ROAD + 0.002, KZ - 0.26, IX0 - 0.6, ROAD + 0.006, KZ - 0.01, "#7a6c5c");
      near.box(plain, IX1 + 0.6, ROAD + 0.002, KZ - 0.26, 60, ROAD + 0.006, KZ - 0.01, "#7a6c5c");
      near.box(plain, -60, ROAD + 0.002, FKZ + 0.01, 60, ROAD + 0.006, FKZ + 0.26, "#7a6c5c");
      for (const [x, z] of [[-1.6, KZ - 0.15], [5.6, KZ - 0.15], [0.9, FKZ + 0.15]] as [number, number][]) {
        near.box(plain, x - 0.24, ROAD + 0.008, z - 0.13, x + 0.24, ROAD + 0.014, z + 0.13, "#3a3640");
        for (let k = 0; k < 5; k++) near.box(plain, x - 0.19 + k * 0.09, ROAD + 0.014, z - 0.09, x - 0.16 + k * 0.09, ROAD + 0.018, z + 0.09, "#6a6670");
      }
      // the tree pit on the build-out: a granite surround + an iron grate round the trunk
      const [tx, , tz] = D.tree;
      near.box(gran, tx - 0.62, 0, tz - 0.62, tx + 0.62, PAVE + 0.008, tz + 0.62, "#b8b0aa");
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 1.06).rotateX(-Math.PI / 2), hm("ncStGrateM", { map: grateTex() }));
      gr.position.set(tx, PAVE + 0.016, tz); gr.receiveShadow = true; R.add(gr);
      // a few fallen leaves on the pavements (flat, 3-6 mm over the flags; well clear of BEAN's mark)
      const lf = rng(3301), lm = hm("ncStFlatLeafM", { map: flatLeafTex(), alphaTest: 0.5, side: THREE.DoubleSide });
      const leafG: THREE.BufferGeometry[] = [];
      const leafAtXZ = (x: number, z: number, k: number, y = PAVE) => {
        const s = 0.13 + 0.05 * lf(), q = new THREE.PlaneGeometry(s, s * 0.25 * 4).rotateX(-Math.PI / 2).rotateY(lf() * TAU), u = q.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) + (k % 4)) / 4);
        q.translate(x, y + 0.003 + 0.0015 * (k % 3), z); leafG.push(q);
      };
      for (let k = 0; k < 40; k++) { const a = lf() * TAU, d = 0.75 + lf() * 0.5; const x = tx + Math.cos(a) * d, z = tz + Math.sin(a) * d * 0.55; if (z < KZ + 0.1 && z > IZ + 0.15 && x > IX0 + 0.15 && x < IX1 - 0.15) leafAtXZ(x, z, k, PAVE); }
      for (let k = 0; k < 44; k++) { const x = -4 + lf() * 9, z = KZ + 0.4 + lf() * 1.2; if (Math.hypot(x - D.bean[0], z - D.bean[2]) > 0.9 && !(x > IX0 - 0.2 && z < KZ + 0.6)) leafAtXZ(x, z, k + 1); }
      for (let k = 0; k < 30; k++) leafAtXZ(-5 + lf() * 12, FKZ - 0.35 - lf() * 0.8, k + 2);
      const lmesh = new THREE.Mesh(mergeFlat(leafG), lm); lmesh.receiveShadow = true; R.add(lmesh);
    }
    // ================================================== THE HOUSES ACROSS THE ROAD (fronts at HZ, facing the lens)
    {
      type Hs = { x0: number; x1: number; h: number; ridge: number; wall: string; shutter: string; roof: string; wins: Win[]; door?: Fac["door"]; z?: number; quoin?: string; low?: boolean };
      const W2 = (x: number, y: number, sh = true, w = 0.8, h = 1.1): Win => ({ x, y, w, h, sh });
      const ROW: Hs[] = [
        { x0: -17, x1: -12.4, h: 5.6, ridge: 7.2, wall: "#e8d0a8", shutter: "#8c3b4a", roof: "#8f6a7a", wins: [W2(1.2, 0.95), W2(3.4, 0.95), W2(1.2, 3.1), W2(3.4, 3.1)], door: { x: 2.3, w: 0.9, h: 2.05, col: "#3a6aa8" } },
        // the proud LILAC block (its front 1.05 m forward): its corner throws the facades left of BEAN into blue shade
        { x0: -12.4, x1: -3.9, h: 7.4, ridge: 9.0, z: HZ + 1.05, wall: "#c8b4dc", shutter: "#f4ead8", roof: "#8f97a8", quoin: "rgba(255,250,240,0.45)", wins: [W2(1.4, 1.0), W2(3.6, 1.0), W2(5.8, 1.0), W2(7.6, 1.0), W2(1.4, 3.3), W2(3.6, 3.3), W2(5.8, 3.3), W2(7.6, 3.3), W2(3.6, 5.5, true, 0.75, 1.0), W2(5.8, 5.5, true, 0.75, 1.0)] },
        // the ROSE house (left of BEAN): shutters + a flower box up top, the bakery BAY on its ground floor
        { x0: -3.9, x1: -1.75, h: 5.9, ridge: 7.3, wall: "#eab0a8", shutter: "#3f7f6a", roof: "#c8604a", wins: [W2(1.05, 3.25, true, 0.75, 1.15)] },
        // THE COTTAGE behind BEAN: LOW (the sky shows above it), calm plain apricot plaster behind his head; a little round window high
        // left, its door far right
        { x0: -1.75, x1: 1.85, h: 2.6, ridge: 3.2, low: true, wall: "#f6dcb8", shutter: "#5a8ac8", roof: "#d0704e", wins: [{ x: 0.42, y: 1.55, w: 0.42, h: 0.42, round: true }], door: { x: 3.05, w: 0.72, h: 1.95, col: "#3f8a7a" } },
        // the BUTTER house (right, half behind the tree): the striped café awning on its ground floor
        { x0: 1.85, x1: 6.2, h: 6.1, ridge: 7.6, wall: "#f4d68a", shutter: "#4a6aa8", roof: "#a85a4a", wins: [W2(1.1, 3.25), W2(3.2, 3.25), W2(1.0, 0.95, false, 1.2, 1.4), W2(3.3, 0.95, false, 1.2, 1.4)] },
        { x0: 6.2, x1: 10.8, h: 5.2, ridge: 6.8, wall: "#a8c8c0", shutter: "#f4ead8", roof: "#c8604a", wins: [W2(1.2, 0.95), W2(3.4, 0.95), W2(2.3, 3.0)], door: { x: 3.9, w: 0.85, h: 2.05, col: "#c84a3a" } },
        { x0: 10.8, x1: 17, h: 6.0, ridge: 7.6, wall: "#f0c8a0", shutter: "#8c3b4a", roof: "#8f6a7a", wins: [W2(1.3, 0.95), W2(3.5, 0.95), W2(1.3, 3.1), W2(3.5, 3.1), W2(5.4, 3.1)] },
      ];
      const cap = hm("ncStCape", { color: "#fbf0dc" }), chim = hm("ncStChim", { color: "#b8684a" });
      ROW.forEach((c, i) => {
        const w = c.x1 - c.x0, fz = c.z ?? HZ, zb = fz - 6, zm = (fz + zb) / 2;
        const mat = hm("ncStRowM" + i, { map: facadeTex("row" + i, w, c.h, { wall: c.wall, trim: "#fff6e8", shutter: c.shutter, glass: "#5a6aa8", wins: c.wins, door: c.door, plinth: "rgba(90,70,70,0.35)", quoin: c.quoin }) });
        addM(new THREE.PlaneGeometry(w, c.h).translate((c.x0 + c.x1) / 2, c.h / 2, fz), mat);
        const side = hm("ncStRowS" + i, { color: c.wall, side: THREE.DoubleSide });
        // the gable ends (they show between neighbours of different height + on the proud block: the low sun catches them)
        for (const [x, s] of [[c.x0, -1], [c.x1, 1]] as [number, number][]) {
          const g = new THREE.BufferGeometry();
          g.setAttribute("position", new THREE.Float32BufferAttribute([x, 0, fz, x, 0, zb, x, c.h, zb, x, c.h, fz, x, c.ridge, zm], 3));
          g.setIndex(s < 0 ? [0, 2, 1, 0, 3, 2, 3, 4, 2] : [0, 1, 2, 0, 2, 3, 3, 2, 4]); g.computeVertexNormals();
          addM(g, side);
        }
        const o = 0.3, roof = hm("ncStRowR" + i, { map: rep2(roofTile(c.roof), 1, 1), side: THREE.DoubleSide });
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute([c.x0 - o, c.h - 0.2, fz + o, c.x1 + o, c.h - 0.2, fz + o, c.x1 + o, c.ridge, zm, c.x0 - o, c.ridge, zm], 3));
        rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, (w + 2 * o) / 2, 0, (w + 2 * o) / 2, 1.6, 0, 1.6], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals();
        addM(rg, roof);
        near.box(cap, c.x0 - 0.05, c.h - 0.22, fz, c.x1 + 0.05, c.h, fz + 0.16, "#fbf0dc");                         // the eaves cornice
        if (w > 3 && !c.low) {
          const chx = c.x0 + w * (i % 2 ? 0.25 : 0.72), chz = zm + 0.6;
          near.box(chim, chx - 0.25, c.ridge - 0.9, chz - 0.25, chx + 0.25, c.ridge + 0.7, chz + 0.25, "#b8684a");
          near.box(cap, chx - 0.3, c.ridge + 0.7, chz - 0.3, chx + 0.3, c.ridge + 0.82, chz + 0.3, "#d8c8b0");
        }
        const q2 = rng(5100 + i);
        for (const wn of c.wins) if (wn.sh) {                                                                      // window boxes
          const x = c.x0 + wn.x, y = wn.y - 0.12;
          near.box(plain, x - wn.w / 2 - 0.05, y - 0.16, fz, x + wn.w / 2 + 0.05, y, fz + 0.18, "#8a5a3a");
          for (let k = 0; k < 12; k++) near.sph(plain, TRS(x + (q2() - 0.5) * wn.w, y + 0.05 + q2() * 0.07, fz + 0.06 + q2() * 0.1, 0, 0, 0, 0.06), 8, k % 2 ? "#4e9a38" : ["#ff6a9a", "#ffd23a", "#e8304a"][k % 3]);
          for (let k = 0; k < 3; k++) nearNC.add(new THREE.CapsuleGeometry(0.022, 0.22, 3, 6), plain, TRS(x - wn.w / 2 + 0.1 + (k * (wn.w - 0.2)) / 2, y - 0.25, fz + 0.16, 0, 0, 0.3 * (k % 2 ? 1 : -1)), "#4e9a38");
        }
      });
      // ---- the BAKERY BAY on the rose house (a shallow bay of cakes: no words) ----
      {
        const bx = -2.78, bw = 1.5, bz = HZ, by0 = 0.55, by1 = 2.05, dep = 0.42;
        const wood = hm("ncStBayWood", { vertexColors: true });
        near.box(wood, bx - bw / 2 - 0.08, 0, bz, bx + bw / 2 + 0.08, by0, bz + dep + 0.04, "#2f6e64");                 // the stallriser
        near.box(wood, bx - bw / 2 - 0.12, by1, bz, bx + bw / 2 + 0.12, by1 + 0.3, bz + dep + 0.1, "#2f6e64");           // the hood (plain fascia)
        near.box(plain, bx - bw / 2 - 0.13, by1 + 0.3, bz, bx + bw / 2 + 0.13, by1 + 0.34, bz + dep + 0.12, "#e8c050");
        for (const s of [-1, 1]) near.box(wood, bx + s * (bw / 2) - 0.05, by0, bz, bx + s * (bw / 2) + 0.05, by1, bz + dep + 0.05, "#357a6c");
        const disp = new THREE.Mesh(new THREE.PlaneGeometry(bw - 0.1, by1 - by0), hm("ncStDisp", { map: displayTex() }));
        disp.position.set(bx, (by0 + by1) / 2, bz + dep); disp.receiveShadow = true; R.add(disp);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(bw - 0.1, by1 - by0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.06, 0.07, 0.09), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
        glass.position.set(bx, (by0 + by1) / 2, bz + dep + 0.015); glass.layers.set(NOINK); R.add(glass);
        near.box(wood, bx - 0.02, by0, bz + dep + 0.006, bx + 0.02, by1, bz + dep + 0.03, "#2f6e64");                    // a glazing bar
      }
      // ---- the CAFÉ AWNING on the butter house (striped canvas sloping out + a scalloped valance) ----
      {
        const ax0 = 2.15, ax1 = 5.9, yIn = 2.55, yOut = 2.18, out = 1.0, z0 = HZ + 0.02;
        const aM = hm("ncStAwnM", { map: awningTex(), side: THREE.DoubleSide }), vM = hm("ncStValM", { map: valTex(), side: THREE.DoubleSide, alphaTest: 0.5 });
        const quadG = (p: number[], uv: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; };
        const ur = (ax1 - ax0) / 1.3;
        addM(quadG([ax0, yIn, z0, ax1, yIn, z0, ax1, yOut, z0 + out, ax0, yOut, z0 + out], [0, 1, ur, 1, ur, 0, 0, 0]), aM);
        addM(quadG([ax0, yOut + 0.01, z0 + out + 0.004, ax1, yOut + 0.01, z0 + out + 0.004, ax1, yOut - 0.21, z0 + out + 0.004, ax0, yOut - 0.21, z0 + out + 0.004], [0, 1, ur * 0.8, 1, ur * 0.8, 0, 0, 0]), vM);
        for (const x of [ax0 + 0.15, (ax0 + ax1) / 2, ax1 - 0.15]) nearNC.rod(plain, V3(x, 1.95, z0), V3(x, yOut + 0.03, z0 + out - 0.04), 0.014, 5, "#2a2a32");
      }
      // a slim drainpipe between the cottage + the butter house
      nearNC.rod(plain, V3(1.95, 0.02, HZ + 0.09), V3(1.95, 5.8, HZ + 0.09), 0.045, 8, "#4a5a6a");
      for (let y = 1; y < 5.8; y += 1.5) nearNC.box(plain, 1.89, y, HZ + 0.02, 2.01, y + 0.05, HZ + 0.15, "#3a4a5a");
      // distant rooftops behind the row (a LOW soft skyline: the sky band above the cottage stays calm)
      const q3 = rng(7701);
      for (let i = 0; i < 9; i++) { const x = -18 + i * 4.4 + q3() * 1.5; if (Math.abs(x) < 3.2) { q3(); q3(); q3(); q3(); continue; } house(far, x, -21 - q3() * 3, 0, 3.6 + q3() * 1.4, 6, 3.0 + q3() * 1.0, Math.floor(q3() * 8), 0); }
    }
    // ================================================== THE TREES: the hero gold tree (TREE_L) + far ones + the off-screen near one
    {
      const bark = hm("ncStBark", { vertexColors: true });
      const leaves = GOLD.map((_, i) => rimMat("ncStGoldM" + i, { map: goldLeafTex(i), rim: 0.9, trans: 0.4, rimCol: "#ffc070", transCol: "#ffd060" }));
      const B = new Bat();
      goldTree(B, bark, leaves, D.tree[0], PAVE + 0.016, D.tree[2], 5.7, 4411);
      goldTree(B, bark, leaves, NEARTREE_L[0], 0, NEARTREE_L[2], 6.0, 4417);
      const q4 = rng(7101);
      for (let i = 0; i < 9; i++) goldTree(B, bark, [leaves[i % 4]], -16 + i * 4.1 + q4() * 1.6, 0, -15.5 - q4() * 2.5, 4.4 + q4() * 1.4, 7100 + i);
      B.build(R, true);
    }
    // ================================================== THE OFF-SCREEN LAMP POST (near-left): its long low-sun shadow stripes the pavement
    {
      const [lx, ly, lz] = NEARLAMP_L, iron = hm("ncStIron", { vertexColors: true });
      near.cyl(iron, 0.11, 0.15, 0.34, 12, TRS(lx, ly + 0.17, lz), "#26323a");
      near.cyl(iron, 0.05, 0.07, 3.0, 10, TRS(lx, ly + 1.8, lz), "#2c3a42");
      near.cyl(iron, 0.17, 0.12, 0.42, 6, TRS(lx, ly + 3.55, lz), "#fff0c8");
      near.add(new THREE.ConeGeometry(0.28, 0.24, 6), iron, TRS(lx, ly + 3.88, lz), "#26323a");
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, true);
    // ================================================== CLOUDS (painted billboards, NOINK) in the band of sky over the cottage
    {
      const HOT = { lit: "#fff07a", mid: "#ff8a5a", shade: "#b84aa8" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], s0: number, n: number) => {
        const q = rng(s0);
        for (let i = 0; i < n; i++) {
          const az = -0.36 + (0.72 * (i + q() * 0.7)) / n, d = 2300 + 500 * q(), el = (13.5 + 7 * q()) * (Math.PI / 180), w = 300 + 280 * q();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.42), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 61, 7); mk(HOT, this.hot, 67, 7);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number) {
    const look: Look = SHOTS[id - 1].look, peak = look === "meme";
    for (const m of this.gold) m.visible = !peak;
    for (const m of this.hot) m.visible = peak;
  }
}
