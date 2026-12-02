// OWNER: agent c (cast + fx). The PORTAL FACES, SHARED by every place they appear so the portal dissolves read as ONE push
// (yawn QA A #23: two different drawings of the same face ghost through each other):
//   drawXrayFace: the round X-RAY disc on BEAN's torso (portal 1 out: fx's crisp XRAYPORT card at story XRAY_L, XRAY_D): a
//     glowing cyan ring + a dark blue-teal x-ray field with the spine section seen front-on, EXACTLY the hero section of
//     body's tower at the dissolve (SECT_L, SECT_D across the disc): vertebra 12 (top) / the hero jelly cushion 11 (with its
//     cute face, cast_cush) / vertebra 11 (bottom), + slivers of the next cushions at the rim, in TALL_PAL bone + jelly colours.
//     Scale: the disc's radius R == SECT_D / 2 = 0.55 m of tower: VERT_H 0.32 m -> 0.582 R, CUSH_H_MAX 0.18 m -> 0.327 R,
//     VERT_R 0.5 m -> 0.909 R half-width, CUSH_R 0.46 m -> 0.836 R.
//   drawMoonFace: the MOON in the night window (portal 2 out: sets' moon disc + fx's crisp MOONPORT card over it): a pale cream
//     disc with soft painted craters + a cool halo ring; its round shape + size matches the station PORTHOLE's glass.
// Pure Canvas2D (no Pen) so any owner can draw it into its own canvas.
import { TALL_PAL, SECT_D, VERT_H, VERT_R, CUSH_R, CUSH_H_MAX, CUSH_HERO } from "./story";
import { Pen } from "../bridge/toon";
import { drawCushFace, CUSH_FACE_SC, CUSH_FACE_U } from "./cast_cush";
import { SU } from "../bridge/cast";

const INK = "#241726";
/** a rounded rectangle path */
const rr = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.lineTo(x1 - r, y0); g.quadraticCurveTo(x1, y0, x1, y0 + r); g.lineTo(x1, y1 - r); g.quadraticCurveTo(x1, y1, x1 - r, y1);
  g.lineTo(x0 + r, y1); g.quadraticCurveTo(x0, y1, x0, y1 - r); g.lineTo(x0, y0 + r); g.quadraticCurveTo(x0, y0, x0 + r, y0); g.closePath();
};
/** one vertebra drum seen front-on (centre cx, top y0, bottom y1, half-width hw) in bone colours */
export const xVertebra = (g: CanvasRenderingContext2D, cx: number, y0: number, y1: number, hw: number, R: number) => {
  const h = y1 - y0, lw = R * 0.018;
  g.fillStyle = TALL_PAL.boneDk; g.strokeStyle = INK; g.lineWidth = lw;
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * hw * 1.02, y0 + h * 0.42, hw * 0.24, h * 0.2, sd * 0.25, 0, Math.PI * 2); g.fill(); g.stroke(); }
  const gr = g.createLinearGradient(cx - hw, 0, cx + hw, 0);
  gr.addColorStop(0, TALL_PAL.boneDk); gr.addColorStop(0.3, TALL_PAL.bone); gr.addColorStop(0.62, "#fffaf0"); gr.addColorStop(1, TALL_PAL.boneDk);
  rr(g, cx - hw, y0, cx + hw, y1, h * 0.28); g.fillStyle = gr; g.fill();
  g.save(); rr(g, cx - hw, y0, cx + hw, y1, h * 0.28); g.clip();
  g.fillStyle = "rgba(200,180,138,0.35)";
  for (let i = 0; i < 26; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, u = a - Math.floor(a), b = Math.sin(i * 78.233) * 12345.678, v = b - Math.floor(b); g.beginPath(); g.arc(cx - hw * 0.8 + u * hw * 1.6, y0 + h * 0.2 + v * h * 0.6, R * 0.012, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(cx - hw, y0 + h * 0.06, hw * 2, h * 0.08);
  g.fillStyle = "rgba(120,96,60,0.28)"; g.fillRect(cx - hw, y1 - h * 0.14, hw * 2, h * 0.14);
  g.restore();
  rr(g, cx - hw, y0, cx + hw, y1, h * 0.28); g.lineWidth = lw * 1.2; g.strokeStyle = INK; g.stroke();
};
/** one jelly cushion seen front-on (centre cx, cy, half-width hw, half-height hh), glossy aqua, the water inside */
export const xCushion = (g: CanvasRenderingContext2D, cx: number, cy: number, hw: number, hh: number, R: number, face: boolean | number, fill = 1) => {
  const lw = R * 0.018;
  const gr = g.createLinearGradient(0, cy - hh, 0, cy + hh);
  gr.addColorStop(0, TALL_PAL.jellyHi); gr.addColorStop(0.35, TALL_PAL.jelly); gr.addColorStop(1, TALL_PAL.jellyDk);
  g.beginPath(); g.ellipse(cx, cy, hw, hh, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
  g.save(); g.beginPath(); g.ellipse(cx, cy, hw, hh, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = "rgba(90,184,255,0.45)"; g.fillRect(cx - hw, cy + hh * (0.9 - fill * 0.8), hw * 2, hh * 2);
  g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.ellipse(cx - hw * 0.45, cy - hh * 0.5, hw * 0.3, hh * 0.16, -0.08, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.55)"; for (const [x, y, r] of [[0.55, -0.1, 0.05], [0.68, 0.25, 0.035], [-0.6, 0.3, 0.03]]) { g.beginPath(); g.arc(cx + x * hw, cy + y * hh, r * hw, 0, Math.PI * 2); g.fill(); }
  g.restore();
  g.beginPath(); g.ellipse(cx, cy, hw, hh, 0, 0, Math.PI * 2); g.lineWidth = lw * 1.2; g.strokeStyle = INK; g.stroke();
  // (qa) EXACTLY the 3D hero face card (cast: CUSH_FACE_SC, CUSH_FACE_U, seed CUSH_HERO % 5, wide 2.0, centred on the cushion)
  if (face) { const p = new Pen(g); p.ol = lw; drawCushFace(p, cx, cy, CUSH_FACE_U * SU * CUSH_FACE_SC * (R / (SECT_D / 2)), "rest", typeof face === "number" ? face % 5 : CUSH_HERO % 5, 0, 1, true, 2.0); }
};
/** the X-RAY disc centred at (cx, cy), radius R (k 0..1 intensity / bloom-in) */
export const drawXrayFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { k?: number } = {}) => {
  const k = o.k ?? 1;
  g.save(); g.globalAlpha = k;
  const bg = g.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  bg.addColorStop(0, "#1c5a72"); bg.addColorStop(0.75, TALL_PAL.xrayBg); bg.addColorStop(1, "#06202e");
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fillStyle = bg; g.fill();
  g.save(); g.beginPath(); g.arc(cx, cy, R * 0.97, 0, Math.PI * 2); g.clip();
  g.strokeStyle = "rgba(159,244,255,0.10)"; g.lineWidth = R * 0.006;
  for (let i = -10; i <= 10; i++) { g.beginPath(); g.moveTo(cx + i * R * 0.1, cy - R); g.lineTo(cx + i * R * 0.1, cy + R); g.stroke(); g.beginPath(); g.moveTo(cx - R, cy + i * R * 0.1); g.lineTo(cx + R, cy + i * R * 0.1); g.stroke(); }
  const s = R / (SECT_D / 2), ch = CUSH_H_MAX * s, vh = VERT_H * s, vw = VERT_R * s, cw = CUSH_R * s;
  xVertebra(g, cx, cy - ch / 2 - vh, cy - ch / 2, vw, R);
  xVertebra(g, cx, cy + ch / 2, cy + ch / 2 + vh, vw, R);
  xCushion(g, cx, cy - ch - vh, cw, ch / 2, R, CUSH_HERO + 1);
  xCushion(g, cx, cy + ch + vh, cw, ch / 2, R, CUSH_HERO - 1);
  xCushion(g, cx, cy, cw, ch / 2, R, true);
  const sg = g.createRadialGradient(cx, cy, R * 0.5, cx, cy, R);
  sg.addColorStop(0, "rgba(159,244,255,0)"); sg.addColorStop(1, "rgba(159,244,255,0.28)");
  g.fillStyle = sg; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.restore();
  g.lineWidth = R * 0.075; g.strokeStyle = TALL_PAL.xray; g.beginPath(); g.arc(cx, cy, R * 0.955, 0, Math.PI * 2); g.stroke();
  g.lineWidth = R * 0.02; g.strokeStyle = "#ffffff"; g.beginPath(); g.arc(cx, cy, R * 0.955, 0, Math.PI * 2); g.stroke();
  g.lineWidth = R * 0.025; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, R * 0.995, 0, Math.PI * 2); g.stroke();
  g.restore();
};
/** the moon centred at (cx, cy), radius R (the halo reaches 1.3 R) */
export const drawMoonFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number) => {
  g.save();
  const gr = g.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.3); gr.addColorStop(0, "rgba(220,232,255,0.55)"); gr.addColorStop(1, "rgba(220,232,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R * 1.3, 0, Math.PI * 2); g.fill();
  const body = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
  body.addColorStop(0, "#fffdf2"); body.addColorStop(0.7, TALL_PAL.moon); body.addColorStop(1, "#d8d4c0");
  g.fillStyle = body; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
  g.fillStyle = "rgba(170,172,165,0.38)";
  for (const [x, y, rx, ry, a] of [[-0.25, -0.2, 0.36, 0.26, 0.4], [0.25, 0.05, 0.26, 0.2, -0.3], [-0.05, 0.38, 0.22, 0.15, 0.1]]) { g.beginPath(); g.ellipse(cx + x * R, cy + y * R, rx * R, ry * R, a, 0, Math.PI * 2); g.fill(); }
  for (const [x, y, r] of [[-0.48, 0.2, 0.11], [0.42, -0.42, 0.09], [0.1, -0.55, 0.06], [0.55, 0.38, 0.07], [-0.2, 0.62, 0.05], [0.05, 0.15, 0.05]]) {
    g.fillStyle = "rgba(150,150,140,0.45)"; g.beginPath(); g.arc(cx + x * R, cy + y * R, r * R, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(255,255,248,0.8)"; g.lineWidth = r * R * 0.25; g.beginPath(); g.arc(cx + x * R, cy + y * R, r * R, Math.PI * 0.15, Math.PI * 0.95); g.stroke();
  }
  const sh = g.createRadialGradient(cx - R * 0.45, cy - R * 0.45, R * 0.9, cx - R * 0.45, cy - R * 0.45, R * 1.9);
  sh.addColorStop(0, "rgba(120,130,170,0)"); sh.addColorStop(1, "rgba(120,130,170,0.45)");
  g.fillStyle = sh; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.restore();
  g.lineWidth = R * 0.02; g.strokeStyle = "rgba(36,23,38,0.55)"; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  g.restore();
};
