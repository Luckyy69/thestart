// OWNER: agent b (interior / props). The painted Canvas2D art of ITCH HQ's gag machines: THE MONITOR's replay (a live canvas: the stranger
// scratching the back of his head, the zoom, the power-on line, the pause glyph), the switchboard's six panel ICONS (head, ear, neck, elbow,
// shoulder, upper back: no words, no lower body), the label plates ("ITCH", "SCRATCH!": glyph drawPlate), the plate glow, THE BODY SCAN paper
// (the header "BODY" / "SCAN" stacked big + a friendly bean BUST with his teal-sleeved ARM: head, shoulders, chest + the arm ONLY), the stamp
// imprints (glyph drawStamp). The ONLY words: "ITCH", "SCRATCH!", "BODY SCAN", "NO BUG", "NO RASH", "NOTHING". Everything deterministic.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { IT_PAL } from "./story";
import { drawPlate, drawStamp } from "./glyph";
import { clampT } from "./body_itkit";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
const INK = IT_PAL.ink;
const TAU = Math.PI * 2;
const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};
const poly = (g: G, pts: P2[], lw: number, col = INK, close = false) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); g.stroke(); g.restore();
};
/** an inked thick stroke (a sleeve / a limb): ink outline + fill colour */
const limb = (g: G, pts: P2[], w: number, fill: string, ink = w * 0.16) => { poly(g, pts, w + 2 * ink, INK); poly(g, pts, w, fill); };
/** fit a bold text line into maxW px; returns the font px */
const fitPx = (g: G, text: string, px: number, maxW: number) => {
  g.font = `900 ${px}px ${FONT}`; const w = g.measureText(text).width; return w > maxW ? (px * maxW) / w : px;
};

// ================================================================ THE MONITOR REPLAY
export const REPLAY_PX = { w: 768, h: 492 };
/** THE REPLAY at state (on 0..1, ph -1..1 the scratch stroke, zoom 0..1, paused 0/1). The stranger (mustard cable-knit jumper, green beanie,
 *  round glasses, blissful closed eyes) on his park bench, his LEFT hand (screen-right) curled fingertips raking the BACK OF HIS HEAD. */
export const drawReplay = (g: G, on: number, ph: number, zoom: number, paused: number) => {
  const W = REPLAY_PX.w, H = REPLAY_PX.h;
  g.fillStyle = "#0c1410"; g.fillRect(0, 0, W, H);
  if (on <= 0.001) { g.fillStyle = "rgba(200,255,230,0.6)"; g.fillRect(W * 0.46, H * 0.495, W * 0.08, H * 0.01); return; }
  g.save();
  // the zoom: the scratching hand slides to the screen centre while the picture scales 1 -> 2.4
  // the figure's layout: the body centre (bx, by), the head (hx, hy, hr); the scratching hand rides ON the back-top of his head (ph)
  const bx = W * 0.47, by = H * 0.62, hx = bx, hy = H * 0.37, hr = H * 0.17;
  const ha = -0.95 + ph * 0.13, hand: P2 = [hx + Math.cos(ha) * hr * 1.02, hy + Math.sin(ha) * hr * 1.02];
  // the zoom: frames the hand AND his blissful face (a point between them slides to the centre; 1 -> 1.9x)
  const Z = 1 + 0.9 * zoom, tx = hand[0] * 0.55 + hx * 0.45, ty = hand[1] * 0.55 + (hy + hr * 0.2) * 0.45;
  const px = W / 2 + (tx - W / 2) * zoom, py = H / 2 + (ty - H / 2) * zoom;
  g.translate(W / 2, H / 2); g.scale(Z, Z); g.translate(-px, -py);
  // the park: a golden sky, far trees, the lawn
  const sky = g.createLinearGradient(0, -H * 0.5, 0, H * 0.62); sky.addColorStop(0, "#ffcf8a"); sky.addColorStop(1, "#ffe8b8");
  g.fillStyle = sky; g.fillRect(-W, -H, W * 3, H * 1.62 + H * 0.0);
  for (let i = 0; i < 9; i++) ell(g, -W * 0.1 + i * W * 0.16, H * 0.56, W * 0.11, H * 0.12, i % 2 ? "#4a8a4a" : "#3e7a44", 3);
  g.fillStyle = IT_PAL.lawn; g.fillRect(-W, H * 0.6, W * 3, H * 1.5);
  // the bench (slats behind him + the seat)
  for (let i = 0; i < 3; i++) { rr(g, -W * 0.1, H * (0.5 + i * 0.075), W * 1.2, H * 0.05, 6); g.fillStyle = IT_PAL.bench; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  // the body: a mustard cable-knit jumper (a bean torso), the far arm resting on the backrest
  limb(g, [[bx - W * 0.1, by - H * 0.02], [bx - W * 0.2, by + H * 0.02], [bx - W * 0.3, by - H * 0.02]], H * 0.095, IT_PAL.strJumper);
  g.beginPath(); g.ellipse(bx, by + H * 0.22, W * 0.15, H * 0.36, 0, 0, TAU); g.fillStyle = IT_PAL.strJumper; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip();
  for (let k = -2; k <= 2; k++) { // the cable knit: soft vertical braids
    const x = bx + k * W * 0.055;
    for (let j = 0; j < 9; j++) { const y = by - H * 0.1 + j * H * 0.06; poly(g, [[x - 9, y], [x, y + H * 0.03], [x + 9, y]], 3, IT_PAL.strJumperDk); }
  }
  g.restore();
  // the head (a bean head), the beanie, the round glasses, closed blissful eyes, a contented smile, rosy cheeks
  ell(g, hx, hy, hr * 0.98, hr, IT_PAL.skin, 5);
  ell(g, hx - hr * 0.55, hy + hr * 0.28, hr * 0.17, hr * 0.1, "rgba(255,120,120,0.45)");
  ell(g, hx + hr * 0.55, hy + hr * 0.28, hr * 0.17, hr * 0.1, "rgba(255,120,120,0.45)");
  g.beginPath(); g.arc(hx, hy - hr * 0.12, hr * 1.0, Math.PI * 1.02, Math.PI * 1.98); g.closePath(); g.fillStyle = IT_PAL.strBeanie; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  rr(g, hx - hr * 1.04, hy - hr * 0.26, hr * 2.08, hr * 0.24, hr * 0.1); g.fillStyle = "#2e8050"; g.fill(); g.lineWidth = 4; g.stroke();
  ell(g, hx, hy - hr * 1.12, hr * 0.16, hr * 0.14, "#2e8050", 4);
  for (const s of [-1, 1]) {
    ell(g, hx + s * hr * 0.4, hy + hr * 0.08, hr * 0.27, hr * 0.27, "rgba(255,255,255,0.35)", 5);
    poly(g, [[hx + s * hr * 0.4 - hr * 0.15, hy + hr * 0.12], [hx + s * hr * 0.4, hy + hr * 0.02], [hx + s * hr * 0.4 + hr * 0.15, hy + hr * 0.12]], 5);
  }
  poly(g, [[hx - hr * 0.13, hy + hr * 0.08], [hx + hr * 0.13, hy + hr * 0.08]], 4);
  g.beginPath(); g.arc(hx, hy + hr * 0.42, hr * 0.26, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  // THE SCRATCH: his LEFT arm (screen-right): the shoulder -> the elbow OUT + UP at head height -> the curled fingertips at the BACK of his head
  const sh: P2 = [bx + W * 0.12, by + H * 0.02], el: P2 = [hx + hr * 2.0, hy - hr * 0.05];
  const toC = Math.atan2(hy - hand[1], hx - hand[0]);                                                // from the hand toward the head centre
  const wr: P2 = [hand[0] + Math.cos(toC + Math.PI) * hr * 0.32, hand[1] + Math.sin(toC + Math.PI) * hr * 0.32];
  limb(g, [sh, el, wr], H * 0.1, IT_PAL.strJumper);
  ell(g, wr[0], wr[1], H * 0.055, H * 0.05, IT_PAL.strJumperDk, 4);                                // the ribbed cuff
  ell(g, (wr[0] + hand[0]) / 2, (wr[1] + hand[1]) / 2, H * 0.05, H * 0.044, IT_PAL.skin, 4, INK, toC);   // the back of the hand
  for (let i = 0; i < 4; i++) {                                                                        // four fingertips CURLED together, ON the beanie
    const a = toC + (i - 1.5) * 0.42, fx = hand[0] + Math.cos(a) * H * 0.012, fy = hand[1] + Math.sin(a) * H * 0.012;
    ell(g, fx + Math.cos(toC) * H * 0.01, fy + Math.sin(toC) * H * 0.01, H * 0.02, H * 0.017, IT_PAL.skin, 3, INK, a);
  }
  // scratch motion marks + two short itch zigzags (round, blunt)
  for (const s of [-1, 1]) {
    const mx = hand[0] + s * W * 0.06, my = hand[1] - H * 0.01;
    g.beginPath(); g.arc(mx - s * W * 0.03, my, H * 0.05, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); g.lineWidth = 4; g.strokeStyle = INK; g.globalAlpha = 0.5 + 0.5 * Math.abs(ph); g.stroke(); g.globalAlpha = 1;
  }
  for (let k = 0; k < 2; k++) {
    const zx = hand[0] - W * 0.02 + k * W * 0.07, zy = hand[1] - H * 0.12 - k * H * 0.02;
    poly(g, [[zx, zy], [zx + 8, zy - 9], [zx + 16, zy], [zx + 24, zy - 9]], 7, INK); poly(g, [[zx, zy], [zx + 8, zy - 9], [zx + 16, zy], [zx + 24, zy - 9]], 3.5, IT_PAL.itch);
  }
  g.restore();
  // CRT: soft scan lines + a vignette
  g.fillStyle = "rgba(0,0,0,0.10)"; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 1.6);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,10,6,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  // PAUSED: dim + a two-bar pause glyph (no text)
  if (paused > 0) {
    g.fillStyle = `rgba(6,10,20,${0.38 * paused})`; g.fillRect(0, 0, W, H);
    g.globalAlpha = paused;
    for (const s of [-1, 1]) { rr(g, W / 2 + s * W * 0.055 - W * 0.032, H * 0.32, W * 0.064, H * 0.36, 10); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
    g.globalAlpha = 1;
  }
  // POWER-ON: a bright horizontal line opening into the picture (on 0 -> 1)
  if (on < 0.999) {
    const band = H * Math.max(0.012, on * on), y0 = (H - band) / 2;
    g.fillStyle = "#0c1410"; g.fillRect(0, 0, W, y0); g.fillRect(0, y0 + band, W, H - y0 - band);
    const k = 1 - on, gl = g.createLinearGradient(0, y0 - 18, 0, y0 + band + 18);
    gl.addColorStop(0, "rgba(220,255,240,0)"); gl.addColorStop(0.5, `rgba(235,255,245,${0.85 * k})`); gl.addColorStop(1, "rgba(220,255,240,0)");
    g.fillStyle = gl; g.fillRect(0, y0 - 18, W, band + 36);
  }
};

// ================================================================ THE SWITCHBOARD
/** the six panel icons (row-major, top-left first = the light order): head, ear, neck, elbow, shoulder, upper back. Ink drawings of a small
 *  bean on a transparent ground, the itchy spot marked by a pink zigzag burst. No words, nothing below the chest. */
export const PANEL_PARTS = ["head", "ear", "neck", "elbow", "shoulder", "back"] as const;
const burst = (g: G, x: number, y: number, r: number) => {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.62, ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux, r0 = r * 0.45;
    const pts: P2[] = [0, 1, 2, 3].map((j) => { const s = r0 + (r * 0.55 * j) / 3, o = j === 0 || j === 3 ? 0 : (j % 2 ? 1 : -1) * r * 0.08; return [x + ux * s + px * o, y + uy * s + py * o]; });
    poly(g, pts, r * 0.16, INK); poly(g, pts, r * 0.08, IT_PAL.itch);
  }
  ell(g, x, y, r * 0.16, r * 0.16, IT_PAL.itch, r * 0.06);
};
export const panelIconTex = (j: number) => clampT(ctex(`itb_panel_${j}`, 256, 256, (g) => {
  const part = PANEL_PARTS[j], c = 128, lw = 7;
  g.fillStyle = IT_PAL.panel; g.fillRect(0, 0, 256, 256);
  const head = (x: number, y: number, r: number, back = false) => {
    ell(g, x, y, r, r * 1.02, IT_PAL.skin, lw);
    g.save(); g.beginPath(); g.ellipse(x, y, r, r * 1.02, 0, 0, TAU); g.clip();
    g.beginPath(); g.ellipse(x, y - r * (back ? 0.15 : 0.7), r * 1.1, r * (back ? 0.95 : 0.55), 0, 0, TAU); g.fillStyle = IT_PAL.hair; g.fill(); g.restore();
    ell(g, x, y, r, r * 1.02, null, lw);
    if (!back) { ell(g, x - r * 0.33, y + r * 0.05, r * 0.09, r * 0.12, INK); ell(g, x + r * 0.33, y + r * 0.05, r * 0.09, r * 0.12, INK); ell(g, x, y + r * 0.32, r * 0.13, r * 0.11, IT_PAL.knob, 4); }
  };
  const torso = (x: number, y: number, w: number, h: number) => {
    g.beginPath(); g.moveTo(x - w / 2, y + h); g.quadraticCurveTo(x - w / 2, y, x, y); g.quadraticCurveTo(x + w / 2, y, x + w / 2, y + h); g.closePath();
    g.fillStyle = IT_PAL.sweat; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  };
  if (part === "head") { torso(c, 196, 150, 80); head(c, 128, 62); burst(g, c + 44, 66, 44); }
  else if (part === "ear") { torso(c, 200, 150, 70); head(c, 134, 64); ell(g, c + 66, 140, 13, 20, IT_PAL.skin, 6); burst(g, c + 70, 140, 48); }
  else if (part === "neck") { torso(c - 6, 186, 160, 80); g.fillStyle = IT_PAL.skin; g.fillRect(c - 22, 150, 44, 40); poly(g, [[c - 22, 150], [c - 22, 190]], lw); poly(g, [[c + 22, 150], [c + 22, 190]], lw); head(c, 104, 56); burst(g, c + 30, 172, 42); }
  else if (part === "elbow") {
    limb(g, [[60, 200], [150, 150], [96, 74]], 40, IT_PAL.sweat, 6);                    // a bent sleeved arm, the elbow out
    ell(g, 96, 66, 22, 20, IT_PAL.skin, 6);
    burst(g, 158, 150, 50);
  } else if (part === "shoulder") { torso(c, 160, 190, 110); head(c - 20, 98, 52); burst(g, c + 70, 150, 46); }
  else { torso(c, 150, 180, 120); head(c, 92, 56, true); burst(g, c, 196, 44); }                  // the UPPER back, seen from behind
}));
/** the "ITCH" / "SCRATCH!" plates (cream, red capitals, ink rim: glyph drawPlate) */
export const plateTex = (key: string, text: string, w: number, h: number) => clampT(ctex(`itb_plate_${key}`, w, h, (g) => drawPlate(g, text, w / 2, h / 2, w - 8, h - 8)));
/** the plate's letter GLOW (additive): the same letters, blurred warm orange, transparent elsewhere */
export const plateGlowTex = (key: string, text: string, w: number, h: number) => clampT(ctex(`itb_plateglow_${key}`, w, h, (g) => {
  const ph = h - 8, px = fitPx(g, text, ph * 0.66, (w - 8) * 0.86);
  g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  // the HALO only (the letters stay crisp red): draw the text far off-canvas and keep just its shadow
  g.shadowColor = "rgba(255,140,50,1)"; g.shadowBlur = h * 0.2; g.shadowOffsetX = 4 * w; g.fillStyle = "#000";
  for (let i = 0; i < 3; i++) g.fillText(text, w / 2 - 4 * w, h / 2 + ph * 0.04);
}));

// ================================================================ THE BODY SCAN
/** the paper (SCAN_W x SCAN_H = 0.95 x 1.25 m) in canvas px; m2px(x, y) maps paper metres (origin centre, +y up) to px */
export const CHART_PX = { w: 1024, h: 1348 };
const CW = 0.95;
const m2px = (x: number, y: number): P2 => [CHART_PX.w / 2 + (x / CW) * CHART_PX.w, CHART_PX.h / 2 - (y / CW) * CHART_PX.w];
/** THE DRAWN ARM (paper metres, origin the paper centre, +y up): shoulder -> elbow -> wrist -> hand centre (the detective's lens path,
 *  scanBodyAt.armPt) */
const ARM0: P2[] = [[-0.12, -0.1], [0.1, -0.25], [0.27, -0.37], [0.33, -0.41]];
/** (cam pass) the figure is drawn MIRRORED (the bust on the right, the arm reaching to the lower LEFT, toward the detective: his lens arm
 *  stays short + bent); the stamps stay right of centre (toward the operator). CHART_ARM = the mirrored path (paper metres). */
export const CHART_ARM: P2[] = ARM0.map(([x, y]) => [-x, y] as P2);
/** the bust: head centre + radius, torso box (x0, x1, top y, bottom y) */
const CHART_BUST = { hx: -0.27, hy: 0.13, hr: 0.1, x0: -0.44, x1: -0.1, top: -0.02, bot: -0.5 };
/** the header lines' centres (paper metres, y) + cap height */
export const CHART_HEAD = { y1: 0.49, y2: 0.335, cap: 0.13 };
/** THE STAMPS on the paper (paper metres: centre x, y, width, rotation rad CCW): "NO BUG" across the shoulder + upper arm, "NO RASH" across
 *  the forearm, "NOTHING" big + diagonal across the whole chart (never over the drawn face) */
export const CHART_STAMPS = { bug: [0.06, -0.08, 0.8, -0.12], rash: [0.12, -0.42, 0.7, 0.07], nothing: [-0.05, -0.15, 1.0, -0.75] } as Record<"bug" | "rash" | "nothing", [number, number, number, number]>;
export const chartTex = () => clampT(ctex("itb_chart", CHART_PX.w, CHART_PX.h, (g) => {
  const W = CHART_PX.w, H = CHART_PX.h, s = W / CW;
  // the paper: warm cream, a faint blue grid, a darker rim
  g.fillStyle = IT_PAL.chart; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(90,130,200,0.16)"; g.lineWidth = 2;
  for (let x = 0; x < W; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y < H; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.lineWidth = 10; g.strokeStyle = "rgba(60,40,30,0.35)"; g.strokeRect(5, 5, W - 10, H - 10);
  // THE HEADER: "BODY" / "SCAN" stacked, big ink capitals + a red rule under it
  const cap = CHART_HEAD.cap * s, px0 = cap / 0.73;
  for (const [t, y] of [["BODY", CHART_HEAD.y1], ["SCAN", CHART_HEAD.y2]] as [string, number][]) {
    const px = fitPx(g, t, px0, W * 0.86); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = INK; g.fillText(t, W / 2, m2px(0, y)[1] + px * 0.03);
  }
  // THE FIGURE: a friendly BEAN BUST (head, shoulders, chest: nothing lower) + his teal-sleeved ARM reaching to the lower right (drawn
  // through a horizontal mirror: on the paper it reaches to the lower LEFT)
  g.save(); g.translate(W, 0); g.scale(-1, 1);
  const lw = 9, Bu = CHART_BUST;
  const [x0, yt] = m2px(Bu.x0, Bu.top), [x1, yb] = m2px(Bu.x1, Bu.bot), r0 = 0.07 * s;
  g.beginPath();                                                                                     // the torso: shoulders -> chest, a rounded bust
  g.moveTo(x0, yb - r0); g.lineTo(x0, yt + r0); g.quadraticCurveTo(x0, yt, x0 + r0, yt); g.lineTo(x1 - r0, yt); g.quadraticCurveTo(x1, yt, x1, yt + r0);
  g.lineTo(x1, yb - r0); g.quadraticCurveTo(x1, yb, x1 - r0, yb); g.lineTo(x0 + r0, yb); g.quadraticCurveTo(x0, yb, x0, yb - r0); g.closePath();
  g.fillStyle = IT_PAL.sweat; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  const [cx0, cy0] = m2px(Bu.hx, Bu.top);
  poly(g, [[cx0 - 0.05 * s, cy0 + 0.004 * s], [cx0, cy0 + 0.05 * s], [cx0 + 0.05 * s, cy0 + 0.004 * s]], lw * 0.8);   // the collar
  // the arm: sleeve to the wrist (a ribbed cuff), then a small closed mitten hand (fingers together, the thumb up)
  const A = ARM0.map(([x, y]) => m2px(x, y));
  limb(g, [A[0], A[1], A[2]], 0.085 * s, IT_PAL.sweat, lw * 0.9);
  poly(g, [[A[1][0] - 0.012 * s, A[1][1] - 0.032 * s], [A[1][0] + 0.014 * s, A[1][1] + 0.024 * s]], lw * 0.6);   // the elbow crease
  const ca = Math.atan2(A[2][1] - A[1][1], A[2][0] - A[1][0]);
  g.save(); g.translate(A[2][0], A[2][1]); g.rotate(ca);
  rr(g, -0.018 * s, -0.05 * s, 0.036 * s, 0.1 * s, 0.012 * s); g.fillStyle = IT_PAL.cuff; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  ell(g, 0.065 * s, 0, 0.055 * s, 0.045 * s, IT_PAL.skin, lw * 0.8);
  ell(g, 0.05 * s, -0.045 * s, 0.022 * s, 0.016 * s, IT_PAL.skin, lw * 0.7, INK, -0.6);
  poly(g, [[0.085 * s, -0.018 * s], [0.105 * s, -0.016 * s]], lw * 0.5); poly(g, [[0.088 * s, 0.012 * s], [0.108 * s, 0.014 * s]], lw * 0.5);
  g.restore();
  // the head: round, messy brown hair, dot eyes, the red nose, a small calm smile
  const [hx, hy] = m2px(Bu.hx, Bu.hy), hr = Bu.hr * s;
  ell(g, hx, hy, hr, hr * 1.02, IT_PAL.skin, lw);
  g.save(); g.beginPath(); g.ellipse(hx, hy, hr, hr * 1.02, 0, 0, TAU); g.clip();
  g.beginPath(); g.ellipse(hx, hy - hr * 0.72, hr * 1.15, hr * 0.55, 0, 0, TAU); g.fillStyle = IT_PAL.hair; g.fill(); g.restore();
  for (let i = 0; i < 5; i++) { const a = Math.PI * (1.15 + i * 0.17); ell(g, hx + Math.cos(a) * hr * 0.95, hy + Math.sin(a) * hr * 0.95, hr * 0.2, hr * 0.15, IT_PAL.hair, lw * 0.6, INK, a); }
  ell(g, hx, hy, hr, hr * 1.02, null, lw);
  ell(g, hx - hr * 0.33, hy + hr * 0.08, hr * 0.08, hr * 0.11, INK); ell(g, hx + hr * 0.33, hy + hr * 0.08, hr * 0.08, hr * 0.11, INK);
  ell(g, hx, hy + hr * 0.32, hr * 0.15, hr * 0.13, IT_PAL.knob, lw * 0.6);
  g.beginPath(); g.arc(hx, hy + hr * 0.45, hr * 0.22, 0.2 * Math.PI, 0.8 * Math.PI); g.lineWidth = lw * 0.7; g.strokeStyle = INK; g.stroke();
  // scan marks: dashed target rings on the shoulder, the elbow, the wrist (where the lens checks)
  g.save(); g.setLineDash([14, 10]); g.lineWidth = 5; g.strokeStyle = "rgba(58,106,216,0.75)";
  for (const p of [A[0], A[1], A[2]]) { g.beginPath(); g.arc(p[0], p[1], 0.07 * s, 0, TAU); g.stroke(); }
  g.restore();
  g.restore();
  for (let i = 0; i < 9; i++) { const y = m2px(0, 0.16 - i * 0.1)[1]; g.fillStyle = "rgba(36,23,38,0.45)"; g.fillRect(W - 46, y - 2, i % 2 ? 18 : 30, 4); }   // a ruler of ticks (no numbers)
}));
/** a STAMP imprint card (transparent) `text`, canvas cw x ch (the stamp spans 92 % of cw, rot 0: the mesh rotates it) */
export const stampTex = (key: string, text: string, cw = 1024, ch = 400) => clampT(ctex(`itb_stamp_${key}`, cw, ch, (g) => drawStamp(g, text, cw / 2, ch / 2, cw * 0.92, 0, 1, 0.95)));
/** a soft round glow (additive card texture) */
export const softGlowTex = (key: string, rgb: string) => clampT(ctex(`itb_soft_${key}`, 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.4, `rgba(${rgb},0.45)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
/** a soft rounded-rect glow (the board's alarm halo / a lit panel's flash ring) */
export const rectGlowTex = (key: string, rgb: string, ring = false) => clampT(ctex(`itb_rglow_${key}`, 256, 256, (g) => {
  g.filter = "blur(14px)";
  rr(g, 40, 40, 176, 176, 34);
  if (ring) { g.lineWidth = 22; g.strokeStyle = `rgba(${rgb},1)`; g.stroke(); } else { g.fillStyle = `rgba(${rgb},1)`; g.fill(); }
  g.filter = "none";
}));
/** the speaker grille + brass chin of the monitor (slots), and a little round dial face */
export const grilleTex = () => clampT(ctex("itb_grille", 512, 64, (g) => {
  g.fillStyle = "#b88a2a"; g.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 14; i++) { rr(g, 40 + i * 20, 18, 9, 28, 4.5); g.fillStyle = "#3a2a1a"; g.fill(); }
}));
export const pickTex = (t: THREE.Texture) => t;
void hs;
