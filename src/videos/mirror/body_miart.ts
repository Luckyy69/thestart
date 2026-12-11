// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Mirror Eyes"'s gag machines (static, cached by key via ctex):
//   drawBeanFace   BEAN's face exactly as the cast draws him (the dark-brown tufted hair, big white eyes + amber irises, the red nose ball,
//                  pink cheeks, the red / cream striped tee), pupils at `view` (-1 screen-left .. +1 screen-right), painted for the
//                  EYE-WINDOW picture, the projected NEXT frame and the tiny film frames
//   viewTex        THE EYE-WINDOW's live picture: his reflection in the bathroom mirror (tiles, the frosted window glow behind his head
//                  screen-left, the bulb columns at both sides), soft + glowing like a screen
//   cellTex        one cell of THE FILM STRIP (amber celluloid, sprocket holes top + bottom, the frame: eyes-left / eyes-right / THE GAP black)
//   plateTex       THE VISION SWITCH plate: EXACTLY "ON" | "OFF" (bold dark ink caps on cream, screws, a divider)
//   clockTex       the wall clock's cream face: 60 ticks (12 big), NO numerals, a little brass centre ring
//   tapeTex        the clear splice tape (sprocket notches)
//   milkTex        the lightbox's milky glass top (a soft glow + a faint grid)
// Generic designs only: no logos, no words except ON / OFF.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { MI_PAL } from "./story";

export const INK = MI_PAL.ink;
export const FONT = "'Inter Display', Inter, 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};

// ---------------------------------------------------------------- BEAN's face (head radius s px, centre cx, cy)
export type FaceOpt = { view: number; mood?: "focus" | "plain"; shirt?: boolean; ink?: number };
export const drawBeanFace = (g: G, cx: number, cy: number, s: number, o: FaceOpt) => {
  const lw = (o.ink ?? 0.05) * s, vx = Math.max(-1, Math.min(1, o.view));
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // the shirt (red / cream stripes) + neck
  if (o.shirt !== false) {
    g.save();
    g.beginPath(); g.moveTo(cx - 1.55 * s, cy + 2.6 * s); g.bezierCurveTo(cx - 1.5 * s, cy + 1.25 * s, cx - 0.9 * s, cy + 1.02 * s, cx, cy + 1.0 * s);
    g.bezierCurveTo(cx + 0.9 * s, cy + 1.02 * s, cx + 1.5 * s, cy + 1.25 * s, cx + 1.55 * s, cy + 2.6 * s); g.closePath();
    g.fillStyle = MI_PAL.stripeCream; g.fill(); g.clip();
    g.fillStyle = MI_PAL.stripeRed;
    for (let k = 0; k < 8; k++) g.fillRect(cx - 2 * s, cy + (1.06 + k * 0.24) * s, 4 * s, 0.13 * s);
    g.restore();
    g.beginPath(); g.moveTo(cx - 1.55 * s, cy + 2.6 * s); g.bezierCurveTo(cx - 1.5 * s, cy + 1.25 * s, cx - 0.9 * s, cy + 1.02 * s, cx, cy + 1.0 * s);
    g.bezierCurveTo(cx + 0.9 * s, cy + 1.02 * s, cx + 1.5 * s, cy + 1.25 * s, cx + 1.55 * s, cy + 2.6 * s);
    g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
    // collar
    g.beginPath(); g.arc(cx, cy + 0.86 * s, 0.32 * s, 0.25 * Math.PI, 0.75 * Math.PI); g.lineWidth = lw * 0.8; g.strokeStyle = "#b8303a"; g.stroke();
  }
  // ears
  for (const sd of [-1, 1]) { ell(g, cx + sd * 1.0 * s, cy + 0.08 * s, 0.2 * s, 0.26 * s, MI_PAL.skin, lw); ell(g, cx + sd * 1.0 * s, cy + 0.1 * s, 0.08 * s, 0.13 * s, "#f0a888"); }
  // the head (a wide rounded bean)
  const sk = g.createRadialGradient(cx - 0.25 * s, cy - 0.3 * s, 0.2 * s, cx, cy, 1.1 * s); sk.addColorStop(0, "#ffe0c0"); sk.addColorStop(1, "#f6bb90");
  ell(g, cx, cy, 0.98 * s, 0.9 * s, sk, lw);
  // hair: a dark-brown cap with a jagged fringe + two tufts
  g.save(); g.beginPath(); g.ellipse(cx, cy, 0.98 * s, 0.9 * s, 0, 0, TAU); g.clip();
  g.beginPath(); g.moveTo(cx - 1.05 * s, cy + 0.05 * s);
  const fr: [number, number][] = [[-0.92, -0.05], [-0.78, -0.3], [-0.62, -0.2], [-0.45, -0.42], [-0.25, -0.3], [-0.05, -0.45], [0.15, -0.33], [0.35, -0.46], [0.55, -0.3], [0.72, -0.4], [0.88, -0.12], [1.05, 0.05]];
  for (const [x, y] of fr) g.lineTo(cx + x * s, cy + y * s);
  g.lineTo(cx + 1.05 * s, cy - 1.1 * s); g.lineTo(cx - 1.05 * s, cy - 1.1 * s); g.closePath();
  g.fillStyle = "#5a3826"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "rgba(255,220,180,0.25)"; g.lineWidth = lw * 0.6;
  for (const x of [-0.5, -0.1, 0.3]) { g.beginPath(); g.moveTo(cx + x * s, cy - 0.82 * s); g.quadraticCurveTo(cx + (x + 0.12) * s, cy - 0.65 * s, cx + (x + 0.05) * s, cy - 0.5 * s); g.stroke(); }
  g.restore();
  // tufts on top
  g.beginPath(); g.moveTo(cx - 0.25 * s, cy - 0.86 * s); g.lineTo(cx - 0.12 * s, cy - 1.22 * s); g.lineTo(cx + 0.02 * s, cy - 0.9 * s);
  g.lineTo(cx + 0.18 * s, cy - 1.14 * s); g.lineTo(cx + 0.28 * s, cy - 0.85 * s); g.closePath(); g.fillStyle = "#5a3826"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // cheeks
  for (const sd of [-1, 1]) { const cg = g.createRadialGradient(cx + sd * 0.6 * s, cy + 0.32 * s, 0, cx + sd * 0.6 * s, cy + 0.32 * s, 0.24 * s); cg.addColorStop(0, "rgba(255,120,130,0.55)"); cg.addColorStop(1, "rgba(255,120,130,0)"); g.fillStyle = cg; g.fillRect(cx - 1.2 * s, cy - s, 2.4 * s, 2 * s); }
  // eyes: big whites, amber irises, the pupils at the view
  for (const sd of [-1, 1]) {
    const ex = cx + sd * 0.34 * s, ey = cy - 0.02 * s, er = 0.27 * s;
    ell(g, ex, ey, er, er * 1.05, "#fffaf2", lw);
    const ix = ex + vx * er * 0.5, iy = ey + 0.02 * s, ir = er * 0.5;
    g.save(); g.beginPath(); g.ellipse(ex, ey, er - lw * 0.4, er * 1.05 - lw * 0.4, 0, 0, TAU); g.clip();
    const ig = g.createRadialGradient(ix - ir * 0.2, iy - ir * 0.2, 0, ix, iy, ir); ig.addColorStop(0, "#e0a050"); ig.addColorStop(1, "#8a4a1a");
    ell(g, ix, iy, ir, ir, ig, lw * 0.4); ell(g, ix, iy, ir * 0.5, ir * 0.5, "#140c12"); ell(g, ix - ir * 0.35, iy - ir * 0.38, ir * 0.22, ir * 0.22, "#ffffff");
    g.restore();
    // brows: concentrating (knotted toward the nose) or plain
    const bk = o.mood === "focus" ? 0.12 : 0;
    g.beginPath(); g.moveTo(ex - sd * 0.24 * s, ey - 0.36 * s - bk * s * 0.3); g.quadraticCurveTo(ex, ey - 0.42 * s, ex + sd * 0.22 * s, ey - 0.3 * s + bk * s);
    g.lineWidth = lw * 1.7; g.strokeStyle = "#3a2216"; g.stroke();
  }
  // the red nose ball
  const ng = g.createRadialGradient(cx - 0.06 * s, cy + 0.24 * s, 0, cx, cy + 0.3 * s, 0.16 * s); ng.addColorStop(0, "#ff7a7a"); ng.addColorStop(1, "#d8202e");
  ell(g, cx, cy + 0.3 * s, 0.15 * s, 0.13 * s, ng, lw); ell(g, cx - 0.05 * s, cy + 0.25 * s, 0.04 * s, 0.03 * s, "#ffffff");
  // mouth: a small concentrating line
  g.beginPath(); g.moveTo(cx - 0.12 * s, cy + 0.56 * s); g.quadraticCurveTo(cx, cy + 0.53 * s, cx + 0.12 * s, cy + 0.57 * s); g.lineWidth = lw * 1.1; g.strokeStyle = INK; g.stroke();
  g.restore();
};

// ---------------------------------------------------------------- THE EYE-WINDOW's live picture (1024 square; the disc maps the full square)
const bathBg = (g: G, W: number) => {
  // tiles (mint) + grout
  g.fillStyle = MI_PAL.tile; g.fillRect(0, 0, W, W);
  g.strokeStyle = MI_PAL.grout; g.lineWidth = W * 0.006;
  const t = W / 9;
  for (let i = 0; i <= 9; i++) { g.beginPath(); g.moveTo(i * t, 0); g.lineTo(i * t, W); g.stroke(); g.beginPath(); g.moveTo(0, i * t); g.lineTo(W, i * t); g.stroke(); }
  // the frosted window glow behind his head (screen-left, high)
  const wx = W * 0.27, wy = W * 0.3;
  const wg = g.createRadialGradient(wx, wy, 0, wx, wy, W * 0.42); wg.addColorStop(0, "rgba(255,236,190,0.95)"); wg.addColorStop(0.4, "rgba(255,200,130,0.45)"); wg.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = wg; g.fillRect(0, 0, W, W);
  rr(g, wx - W * 0.14, wy - W * 0.17, W * 0.28, W * 0.34, W * 0.02); g.fillStyle = "rgba(255,244,220,0.85)"; g.fill(); g.lineWidth = W * 0.012; g.strokeStyle = "#c8a070"; g.stroke();
  g.beginPath(); g.moveTo(wx, wy - W * 0.17); g.lineTo(wx, wy + W * 0.17); g.moveTo(wx - W * 0.14, wy); g.lineTo(wx + W * 0.14, wy); g.stroke();
  // the gold mirror rails + bulbs at both sides
  for (const sd of [-1, 1]) {
    const x = W / 2 + sd * W * 0.46;
    g.fillStyle = MI_PAL.mirrorFrame; g.fillRect(x - W * 0.04, 0, W * 0.08, W);
    for (let k = 0; k < 5; k++) {
      const y = W * (0.12 + k * 0.2), bg2 = g.createRadialGradient(x, y, 0, x, y, W * 0.07);
      bg2.addColorStop(0, "rgba(255,250,220,1)"); bg2.addColorStop(0.45, "rgba(255,226,150,0.9)"); bg2.addColorStop(1, "rgba(255,200,120,0)");
      g.fillStyle = bg2; g.beginPath(); g.arc(x, y, W * 0.07, 0, TAU); g.fill();
    }
  }
};
/** his live view (view -1 / +1 = the pupils screen-left / screen-right); `next` = the projected NEXT frame (same drawing) */
export const viewTex = (view: number) => clampT(ctex(`mi_view_${view}`, 1024, 1024, (g) => {
  const W = 1024;
  bathBg(g, W);
  drawBeanFace(g, W / 2, W * 0.5, W * 0.27, { view, mood: "focus", ink: 0.045 });
  // screen glow: a soft vignette + faint scan lines
  const vg = g.createRadialGradient(W / 2, W / 2, W * 0.3, W / 2, W / 2, W * 0.52); vg.addColorStop(0, "rgba(255,255,255,0)"); vg.addColorStop(1, "rgba(40,30,60,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, W, W);
  g.fillStyle = "rgba(255,255,255,0.04)"; for (let y = 0; y < W; y += 8) g.fillRect(0, y, W, 3);
}));

// ---------------------------------------------------------------- THE FILM STRIP: one cell (pitch FILM_FW + 0.04 wide x the strip height)
export const CELL_PX = { w: 680, h: 680 };
/** kind: "L" eyes-left, "R" eyes-right, "G" THE GAP (black), "B" a blank amber leader cell */
export const cellTex = (kind: "L" | "R" | "G" | "B", fwk: number, fhk: number) => clampT(ctex(`mi_cell_${kind}`, CELL_PX.w, CELL_PX.h, (g) => {
  const W = CELL_PX.w, H = CELL_PX.h, fw = W * fwk, fh = H * fhk, x0 = (W - fw) / 2, y0 = (H - fh) / 2;
  // celluloid: warm amber, a darker edge band with sprocket holes
  const am = g.createLinearGradient(0, 0, 0, H); am.addColorStop(0, "#b8661c"); am.addColorStop(0.15, MI_PAL.film); am.addColorStop(0.85, MI_PAL.film); am.addColorStop(1, "#b8661c");
  g.fillStyle = am; g.fillRect(0, 0, W, H);
  g.fillStyle = "#5a3412"; g.fillRect(0, 0, W, y0 * 0.82); g.fillRect(0, H - y0 * 0.82, W, y0 * 0.82);
  const nh = 4, hw = W / nh;
  for (const yy of [y0 * 0.41, H - y0 * 0.41]) for (let k = 0; k < nh; k++) { rr(g, k * hw + hw * 0.28, yy - y0 * 0.2, hw * 0.44, y0 * 0.4, y0 * 0.08); g.fillStyle = "#fff6dc"; g.fill(); }
  // the frame window
  rr(g, x0, y0, fw, fh, W * 0.02);
  if (kind === "G") {
    g.fillStyle = MI_PAL.gapFrame; g.fill();
  } else if (kind === "B") {
    g.fillStyle = "rgba(255,230,170,0.7)"; g.fill();
  } else {
    g.save(); g.clip();
    g.fillStyle = MI_PAL.tile; g.fillRect(x0, y0, fw, fh);
    const wg = g.createRadialGradient(x0 + fw * 0.22, y0 + fh * 0.25, 0, x0 + fw * 0.22, y0 + fh * 0.25, fw * 0.45); wg.addColorStop(0, "rgba(255,236,190,0.95)"); wg.addColorStop(1, "rgba(255,200,130,0)");
    g.fillStyle = wg; g.fillRect(x0, y0, fw, fh);
    drawBeanFace(g, W / 2, y0 + fh * 0.5, fh * 0.3, { view: kind === "L" ? -1 : 1, mood: "plain", ink: 0.06 });
    // warm sepia celluloid tint
    g.fillStyle = "rgba(255,170,60,0.16)"; g.fillRect(x0, y0, fw, fh);
    g.restore();
  }
  rr(g, x0, y0, fw, fh, W * 0.02); g.lineWidth = W * 0.012; g.strokeStyle = "#3a2410"; g.stroke();
  // the frame lines between cells
  g.fillStyle = "#3a2410"; g.fillRect(0, y0, W * 0.012, fh); g.fillRect(W - W * 0.012, y0, W * 0.012, fh);
}));

// ---------------------------------------------------------------- THE VISION SWITCH plate: "ON" | "OFF"
export const PLATE_PX = { w: 1400, h: 560 };
/** the divider's position across the plate (0..1): ON fills the left field, OFF the right one */
export const PLATE_DIV = 0.43;
/** the centres (0..1 across the plate) of the ON / OFF words (the lamps sit above them) */
export const PLATE_U = { on: (0.09 + PLATE_DIV - 0.025) / 2, off: (PLATE_DIV + 0.025 + 0.91) / 2 };
export const plateTex = () => clampT(ctex("mi_plate", PLATE_PX.w, PLATE_PX.h, (g) => {
  const W = PLATE_PX.w, H = PLATE_PX.h, m = 22, uOn = PLATE_U.on, uOff = PLATE_U.off;
  rr(g, m, m, W - 2 * m, H - 2 * m, 56);
  const pg = g.createLinearGradient(0, 0, 0, H); pg.addColorStop(0, "#fffaf0"); pg.addColorStop(1, "#f0e0c0"); g.fillStyle = pg; g.fill();
  g.lineWidth = 26; g.strokeStyle = INK; g.stroke();
  rr(g, m + 30, m + 30, W - 2 * m - 60, H - 2 * m - 60, 36); g.lineWidth = 8; g.strokeStyle = "rgba(160,110,40,0.55)"; g.stroke();
  // the divider
  const xd = W * PLATE_DIV;
  g.fillStyle = INK; rr(g, xd - 9, H * 0.2, 18, H * 0.6, 9); g.fill();
  // screws
  for (const [x, y] of [[m + 64, H / 2], [W - m - 64, H / 2]]) {
    g.fillStyle = "#c8a040"; g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x - 13, y - 6); g.lineTo(x + 13, y + 6); g.lineWidth = 6; g.stroke();
  }
  // the letters: cap height ~ 64 % of the plate
  const cap = H * 0.64;
  g.font = `900 ${Math.round(cap / 0.727)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = INK;
  const by = H / 2 + cap / 2;
  const fit = (s: string, x: number, maxW: number) => { const tw = g.measureText(s).width, sx = Math.min(1, maxW / tw); g.save(); g.translate(x, by); g.scale(sx, 1); g.fillText(s, 0, 0); g.restore(); };
  fit("ON", W * uOn, W * (PLATE_DIV - 0.025 - 0.09));
  fit("OFF", W * uOff, W * (0.91 - PLATE_DIV - 0.025));
}));

// ---------------------------------------------------------------- THE CLOCK face (no numerals)
export const clockTex = () => clampT(ctex("mi_clockface", 1024, 1024, (g) => {
  const W = 1024, c = W / 2, R = W / 2;
  const fg = g.createRadialGradient(c - 120, c - 160, 40, c, c, R); fg.addColorStop(0, "#fffdf4"); fg.addColorStop(1, "#f0dcb0");
  g.fillStyle = fg; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  g.lineCap = "round";
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * TAU, big = k % 5 === 0, r0 = R * (big ? 0.72 : 0.82), r1 = R * 0.9;
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1);
    g.lineWidth = big ? 26 : 9; g.strokeStyle = INK; g.stroke();
  }
  // a tiny star at 12 (decor, no numeral)
  g.fillStyle = "#e0303a"; g.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k / 10) * TAU, q = k % 2 ? 18 : 42; g.lineTo(c + Math.cos(a) * q, c - R * 0.56 + Math.sin(a) * q); }
  g.closePath(); g.fill();
  g.beginPath(); g.arc(c, c, R * 0.995, 0, TAU); g.lineWidth = 14; g.strokeStyle = "rgba(120,80,30,0.5)"; g.stroke();
}));

// ---------------------------------------------------------------- the clear splice tape (alpha) + the milky lightbox glass
export const tapeTex = () => clampT(ctex("mi_tape", 128, 512, (g) => {
  g.fillStyle = "rgba(230,244,255,0.55)"; g.fillRect(0, 0, 128, 512);
  g.fillStyle = "rgba(255,255,255,0.75)"; g.fillRect(14, 0, 10, 512);
  g.clearRect(0, 0, 128, 6); g.clearRect(0, 506, 128, 6);
  for (const x of [0, 116]) for (let y = 40; y < 512; y += 72) g.clearRect(x, y, 12, 22);
  g.strokeStyle = "rgba(120,160,200,0.6)"; g.lineWidth = 4; g.strokeRect(2, 8, 124, 496);
}));
export const milkTex = () => clampT(ctex("mi_milk", 1024, 512, (g) => {
  const mg = g.createRadialGradient(512, 256, 40, 512, 256, 600); mg.addColorStop(0, "#fffef6"); mg.addColorStop(1, "#f4e8c8");
  g.fillStyle = mg; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = "rgba(180,160,120,0.25)"; g.lineWidth = 3;
  for (let x = 32; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (let y = 32; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
}));
