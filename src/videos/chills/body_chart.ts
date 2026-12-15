// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Song Chills"'s machines + held props. Static ones are cached by key
// (ctex); the changing ones (the song screen, the reels, the monitor) are drawn by draw* functions into a Dyn canvas that redraws ONLY when
// its quantised content key changes. Shared glyphs (lead glyph.ts) for every plate / arrow / coin / note / sparkle. The ONLY words drawn:
// "DOPAMINE", "BEST PART", "BEFORE!", "FOLLOW". Labels are drawn with the glyph plate / arrow shape and then CONDENSED capitals (the same
// font, squeezed horizontally, never shrunk) so the letters stay as TALL as the plate allows (the >= 6 % reads).
// The held-prop painters (paintBurger / paintNote / paintMedal / paintPopper / paintFollow) are plain Canvas2D functions in px: props.ts
// textures its 3D cards with them, and cast may call the same painters inside its own cards instead (then props.ts HELD_3D = false).
import { ctex } from "../bridge/paint";
import { CH_PAL } from "./story";
import { drawPlate, drawArrowSign, drawCoin, drawSparkle, drawNote } from "./glyph";
import { clampT } from "./body_chkit";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const LFONT = "'Inter Display', 'Inter', 'Liberation Sans', Arial, sans-serif";
const INK = CH_PAL.ink;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const star5 = (g: G, x: number, y: number, R: number, r: number, rot = 0) => {
  g.beginPath();
  for (let k = 0; k < 10; k++) { const a = rot - Math.PI / 2 + (k / 10) * TAU, q = k % 2 ? r : R; if (k) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath();
};
/** CONDENSED capitals: font px (cap height ~0.72 px), squeezed horizontally to maxW (never shrunk), an ink stroke under the fill */
export const capsFit = (g: G, s: string, x: number, y: number, px: number, maxW: number, fill: string, o: { stroke?: number; glow?: number; sxMax?: number } = {}) => {
  g.save(); g.font = `900 ${px}px ${LFONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = Math.min(o.sxMax ?? 1, maxW / Math.max(1, tw));
  g.translate(x, y + px * 0.04); g.scale(sx, 1);
  if (o.glow && o.glow > 0.01) { g.shadowColor = `rgba(255,200,90,${0.95 * cl(o.glow)})`; g.shadowBlur = px * 0.45; }
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};

// ======================================================================== THE SONG SCREEN
/** screen canvas (SCREEN_W x SCREEN_H = 1.5 x 0.8 m) */
export const SCR_PX = { w: 1536, h: 820 };
/** draw THE SONG SCREEN: the navy glass, the fat bar (mint played / dark ahead), the coral waveform (taller toward the marker), the star pin
 *  at `best` (BLAZING with hit), the playhead knob at pos; gap 0..1 = the shot-4 "too early" band between the playhead + the marker.
 *  uBar 0..1 = the bar's left / right ends in canvas fractions; yBar = the bar centre (canvas px); ph = the waveform wobble phase 0..1. */
export const drawScreen = (g: G, o: { pos: number; best: number; hit: number; gap: number; ph: number; x0: number; x1: number; yBar: number; dim: number }) => {
  const W = SCR_PX.w, H = SCR_PX.h, { x0, x1, yBar } = o, px = (u: number) => x0 + (x1 - x0) * u;
  // the glass: a deep navy gradient + a soft inner vignette + a faint scanline-free sheen
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#26346c"); bg.addColorStop(0.55, CH_PAL.screen); bg.addColorStop(1, "#141c40");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const vg = g.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.5, W * 0.62); vg.addColorStop(0, "rgba(90,120,220,0.18)"); vg.addColorStop(1, "rgba(0,0,10,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  // soft twinkle dots (a cosy starry screen: deterministic, still)
  for (let i = 0; i < 26; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H * 0.34 + 14; g.fillStyle = `rgba(220,230,255,${0.12 + 0.18 * hs(i, 3)})`; g.beginPath(); g.arc(x, y, 2 + 3 * hs(i, 4), 0, TAU); g.fill(); }
  const bh = 74, bx0 = px(0), bx1 = px(1), hx = px(o.pos), mx = px(o.best);
  // THE WAVEFORM (behind the bar): rounded coral sticks, taller toward the marker ("the build"), shorter after it
  const n = 46;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = px(u), build = u < o.best ? 0.32 + 0.68 * Math.pow(u / o.best, 1.6) : 0.85 - 0.5 * (u - o.best) / (1 - o.best);
    const wob = 0.7 + 0.3 * Math.sin(TAU * (o.ph + u * 3.1)) * Math.sin(TAU * (o.ph * 2 + u * 7.3) + 1.1);
    const hh = bh * 0.5 + 66 * build * wob + 6, played = u <= o.pos;
    g.fillStyle = played ? CH_PAL.wave : "#8a5a7a"; rr(g, x - 9, yBar - hh, 18, hh * 2, 9); g.fill();
    g.lineWidth = 3; g.strokeStyle = "rgba(20,16,40,0.55)"; g.stroke();
  }
  // THE BAR: ink rim, dark track, mint fill up to the playhead, a glossy top highlight
  rr(g, bx0 - 6, yBar - bh / 2 - 6, bx1 - bx0 + 12, bh + 12, bh / 2 + 6); g.fillStyle = INK; g.fill();
  rr(g, bx0, yBar - bh / 2, bx1 - bx0, bh, bh / 2); g.fillStyle = "#2c3a72"; g.fill();
  if (hx > bx0 + 4) { rr(g, bx0, yBar - bh / 2, hx - bx0, bh, bh / 2); const fg = g.createLinearGradient(0, yBar - bh / 2, 0, yBar + bh / 2); fg.addColorStop(0, "#a6f4d8"); fg.addColorStop(0.5, CH_PAL.bar); fg.addColorStop(1, CH_PAL.barDk); g.fillStyle = fg; g.fill(); }
  // shot 4: the GAP between the playhead and the marker (a warm dashed band + chevrons toward the marker), pulsing gently
  if (o.gap > 0.01 && mx - hx > 40) {
    g.save(); g.globalAlpha = cl(o.gap);
    rr(g, hx + 30, yBar - bh / 2 + 8, mx - hx - 60, bh - 16, (bh - 16) / 2); g.fillStyle = "rgba(255,200,80,0.35)"; g.fill();
    g.setLineDash([22, 16]); g.lineWidth = 7; g.strokeStyle = "#ffd23a"; g.stroke(); g.setLineDash([]);
    const nC = Math.max(1, Math.floor((mx - hx - 90) / 70));
    for (let i = 0; i < nC; i++) { const cx = hx + 60 + (i + 0.5) * ((mx - hx - 120) / nC); g.beginPath(); g.moveTo(cx - 12, yBar - 16); g.lineTo(cx + 8, yBar); g.lineTo(cx - 12, yBar + 16); g.lineWidth = 8; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#fff2a8"; g.stroke(); }
    g.restore();
  }
  g.beginPath(); g.moveTo(bx0 + bh / 2, yBar - bh * 0.28); g.lineTo(bx1 - bh / 2, yBar - bh * 0.28); g.lineWidth = 7; g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.28)"; g.stroke();
  // THE BEST PART STAR PIN: a short gold stem out of the bar + a fat gold star (rays + a glow when it BLAZES)
  const hit = cl(o.hit), sy = yBar - bh / 2 - 44, sR = 46 + 10 * hit;
  if (hit > 0.02) {
    const gl = g.createRadialGradient(mx, sy, 0, mx, sy, 200); gl.addColorStop(0, `rgba(255,236,150,${0.85 * hit})`); gl.addColorStop(0.4, `rgba(255,190,60,${0.4 * hit})`); gl.addColorStop(1, "rgba(255,170,40,0)");
    g.fillStyle = gl; g.fillRect(mx - 200, sy - 200, 400, 400);
    g.save(); g.globalAlpha = hit; g.strokeStyle = "#fff2a8"; g.lineWidth = 9; g.lineCap = "round";
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + 0.2; g.beginPath(); g.moveTo(mx + Math.cos(a) * (sR + 14), sy + Math.sin(a) * (sR + 14)); g.lineTo(mx + Math.cos(a) * (sR + 40 + 10 * (k % 2)), sy + Math.sin(a) * (sR + 40 + 10 * (k % 2))); g.stroke(); }
    g.restore();
  }
  g.fillStyle = INK; rr(g, mx - 9, sy, 18, yBar - sy, 6); g.fill(); g.fillStyle = "#e8a828"; rr(g, mx - 5, sy, 10, yBar - sy, 4); g.fill();
  star5(g, mx, sy, sR, sR * 0.48); g.fillStyle = hit > 0.5 ? "#fff0a0" : CH_PAL.bestPin; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  star5(g, mx - 6, sy - 6, sR * 0.45, sR * 0.22); g.fillStyle = "rgba(255,255,255,0.55)"; g.fill();
  // THE PLAYHEAD: a round white knob with an ink rim + a soft shadow
  g.fillStyle = "rgba(0,0,20,0.35)"; g.beginPath(); g.arc(hx + 4, yBar + 8, 50, 0, TAU); g.fill();
  g.beginPath(); g.arc(hx, yBar, 50, 0, TAU); g.fillStyle = CH_PAL.playhead; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(hx - 15, yBar - 16, 13, 0, TAU); g.fillStyle = "#dff6ff"; g.fill();
  if (o.dim > 0.01) { g.fillStyle = `rgba(10,6,30,${0.25 * o.dim})`; g.fillRect(0, 0, W, H); }
};
/** "BEST PART" label plate (cream on gold rim / BLAZING gold) */
export const LABEL_PX = { w: 1200, h: 320 };
export const bestLabelTex = (lit: boolean) => clampT(ctex(`chb_bestlabel_${lit ? 1 : 0}`, LABEL_PX.w, LABEL_PX.h, (g) => {
  const W = LABEL_PX.w, H = LABEL_PX.h;
  drawPlate(g, " ", W / 2, H / 2, W - 16, H - 16, lit ? "#ffe680" : CH_PAL.marquee, CH_PAL.marqueeInk, 0);
  if (lit) { g.save(); rr(g, 20, 20, W - 40, H - 40, 50); g.clip(); const gl = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.55); gl.addColorStop(0, "rgba(255,255,230,0.9)"); gl.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.restore(); }
  capsFit(g, "BEST PART", W / 2, H / 2, H * 0.74, W * 0.86, lit ? "#c0181e" : "#2a2a6a", { glow: lit ? 0.6 : 0 });
}));

// ======================================================================== THE DOPAMINE MACHINE
/** the marquee plate "DOPAMINE" (cream, red condensed capitals; lit = a warm backlit glow) */
export const MARQ_PX = { w: 1200, h: 420 };
export const marqueeTex = (lit: boolean) => clampT(ctex(`chb_marquee_${lit ? 1 : 0}`, MARQ_PX.w, MARQ_PX.h, (g) => {
  const W = MARQ_PX.w, H = MARQ_PX.h;
  drawPlate(g, " ", W / 2, H / 2, W - 16, H - 16, lit ? "#fff6c8" : CH_PAL.marquee, CH_PAL.marqueeInk, 0);
  if (lit) { g.save(); rr(g, 20, 20, W - 40, H - 40, 60); g.clip(); const gl = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.6); gl.addColorStop(0, "rgba(255,240,170,0.85)"); gl.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.restore(); }
  capsFit(g, "DOPAMINE", W / 2, H / 2, H * 0.76, W * 0.88, CH_PAL.marqueeInk, { glow: lit ? 0.55 : 0 });
}));
/** the reel window canvas (3 reels side by side) */
export const REEL_PX = { w: 900, h: 300 };
/** draw THE REELS: k = 0..2 per reel: idle symbols (a note, a coin, a star: no fruit, no numbers), spinning blur bands (sp 0..1, scroll s),
 *  or stopped on a big GOLD STAR (st 0..1, a pop-in scale) */
export const drawReels = (g: G, reels: { sp: number; st: number; s: number }[]) => {
  const W = REEL_PX.w, H = REEL_PX.h, cw = W / 3;
  g.fillStyle = INK; g.fillRect(0, 0, W, H);
  reels.forEach((R, i) => {
    const x0 = i * cw + 8, w = cw - 16;
    g.save(); rr(g, x0, 8, w, H - 16, 26); g.clip();
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#c8b8a0"); bg.addColorStop(0.5, "#fffaf0"); bg.addColorStop(1, "#c8b8a0"); g.fillStyle = bg; g.fillRect(x0, 0, w, H);
    const cx = x0 + w / 2, cy = H / 2;
    if (R.st > 0.01) {
      const k = R.st, sR = 96 * (0.6 + 0.4 * k);
      const gl = g.createRadialGradient(cx, cy, 10, cx, cy, 140); gl.addColorStop(0, `rgba(255,230,120,${0.7 * k})`); gl.addColorStop(1, "rgba(255,230,120,0)"); g.fillStyle = gl; g.fillRect(x0, 0, w, H);
      star5(g, cx, cy + 6, sR, sR * 0.47); g.fillStyle = CH_PAL.coin; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
      star5(g, cx - 10, cy - 6, sR * 0.42, sR * 0.2); g.fillStyle = CH_PAL.coinHi; g.fill();
    } else if (R.sp > 0.01) {
      // motion-blurred bands scrolling down (soft colour streaks; never a strobe)
      const cols = ["#ffc83a", "#ff8ac0", "#6ae0b8", "#5a7ad8"];
      for (let j = -1; j < 5; j++) {
        const y = ((j * 90 + R.s * 360) % 360) - 30;
        const gr = g.createLinearGradient(0, y - 40, 0, y + 40); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, cols[(j + 4 + i) % 4]); gr.addColorStop(1, "rgba(255,255,255,0)");
        g.globalAlpha = 0.85 * R.sp; g.fillStyle = gr; g.fillRect(x0 + w * 0.18, y - 40, w * 0.64, 80); g.globalAlpha = 1;
      }
    } else {
      const sym = (i + 1) % 3;
      if (sym === 0) drawNote(g, cx - 14, cy + 38, 150, CH_PAL.note);
      else if (sym === 1) drawCoin(g, cx, cy, 70);
      else { star5(g, cx, cy + 6, 80, 38); g.fillStyle = "#ff8ac0"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); }
    }
    // the curved-glass shading top + bottom
    const sh = g.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, "rgba(40,20,30,0.55)"); sh.addColorStop(0.22, "rgba(40,20,30,0)"); sh.addColorStop(0.78, "rgba(40,20,30,0)"); sh.addColorStop(1, "rgba(40,20,30,0.55)");
    g.fillStyle = sh; g.fillRect(x0, 0, w, H);
    g.restore();
  });
  // the win line
  g.fillStyle = "rgba(224,36,42,0.55)"; g.fillRect(0, H / 2 - 4, W, 8);
};
/** a gold coin face (the instanced pile coins' faces) */
export const coinFaceTex = () => clampT(ctex("chb_coinface", 256, 256, (g) => { g.fillStyle = CH_PAL.coinDk; g.fillRect(0, 0, 256, 256); drawCoin(g, 128, 128, 124); }));

// ======================================================================== "BEFORE!"
export const BEFORE_PX = { w: 1400, h: 500 };
/** THE "BEFORE!" ARROW SIGN (glyph arrow board, condensed white capitals in its body) */
export const beforeTex = () => clampT(ctex("chb_before", BEFORE_PX.w, BEFORE_PX.h, (g) => {
  const W = BEFORE_PX.w, H = BEFORE_PX.h, head = (H - 20) * 0.62;
  drawArrowSign(g, " ", W / 2, H / 2, W - 20, H - 20, 1, CH_PAL.arrow, CH_PAL.arrowText);
  capsFit(g, "BEFORE!", W / 2 - head / 2 + 4, H / 2, H * 0.6, (W - 20 - head) * 0.9, CH_PAL.arrowText, { stroke: 14 });
}));

// ======================================================================== THE DISCO BALL
export const discoTex = () => ctex("chb_disco", 1024, 512, (g) => {
  const nx = 48, ny = 24, cw = 1024 / nx, ch = 512 / ny;
  g.fillStyle = "#3a3e4e"; g.fillRect(0, 0, 1024, 512);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const r = hs(i, j), b = 150 + Math.floor(95 * r), tint = hs(j, i + 3);
    g.fillStyle = tint > 0.9 ? `rgb(${b},${b - 20},255)` : tint > 0.82 ? `rgb(255,${b - 30},${b})` : `rgb(${b},${b + 4},${Math.min(255, b + 18)})`;
    g.fillRect(i * cw + 1.5, j * ch + 1.5, cw - 3, ch - 3);
    if (r > 0.93) { g.fillStyle = "#ffffff"; g.fillRect(i * cw + 3, j * ch + 3, cw - 6, ch - 6); }
  }
});

// ======================================================================== THE LAB MONITOR
export const MON_PX = { w: 1024, h: 668 };
/** draw THE MONITOR: a navy screen, a friendly cartoon BRAIN (rounded pink-gold lobes + soft folds, glowing gold with `brain`), a mint graph
 *  line drawing left -> right to `graph` (a rising wiggle, a glowing head dot), soft grid; no words, no numbers */
export const drawMonitor = (g: G, brain: number, graph: number, on: number) => {
  const W = MON_PX.w, H = MON_PX.h;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#22306a"); bg.addColorStop(1, "#141c44"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // the brain (left)
  const bx = W * 0.27, by = H * 0.47, s = H * 0.3, k = cl(brain);
  if (k > 0.01) { const gl = g.createRadialGradient(bx, by, s * 0.4, bx, by, s * 1.9); gl.addColorStop(0, `rgba(255,210,90,${0.75 * k})`); gl.addColorStop(1, "rgba(255,190,60,0)"); g.fillStyle = gl; g.fillRect(0, 0, W * 0.6, H); }
  const lobes: [number, number, number][] = [[-0.55, -0.1, 0.5], [-0.2, -0.45, 0.52], [0.28, -0.42, 0.52], [0.6, -0.05, 0.48], [0.35, 0.3, 0.45], [-0.25, 0.3, 0.47]];
  const fill = `rgb(${255},${Math.round(150 + 60 * k)},${Math.round(190 - 110 * k)})`;
  g.save(); g.lineJoin = "round";
  g.beginPath(); for (const [x, y, r] of lobes) { g.moveTo(bx + x * s + r * s, by + y * s); g.arc(bx + x * s, by + y * s, r * s, 0, TAU); }
  g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.fillStyle = fill; g.fill();
  // soft folds (short rounded arcs, cute)
  g.strokeStyle = `rgba(200,70,120,${0.75 - 0.35 * k})`; g.lineWidth = 8; g.lineCap = "round";
  for (const [x, y, a] of [[-0.45, -0.15, 0.4], [-0.1, -0.4, 2.2], [0.3, -0.35, 1.0], [0.5, 0.05, 2.6], [0.2, 0.25, 0.2], [-0.25, 0.22, 2.9], [0.05, -0.05, 1.6]] as const) {
    g.beginPath(); g.arc(bx + x * s, by + y * s, s * 0.2, a, a + 1.9); g.stroke();
  }
  // a stem
  g.fillStyle = "#e88aa8"; rr(g, bx - s * 0.12, by + s * 0.55, s * 0.24, s * 0.4, s * 0.1); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.restore();
  if (k > 0.3) for (let i = 0; i < 4; i++) { const a = i * 1.7 + 0.4; drawSparkle(g, bx + Math.cos(a) * s * 1.35, by + Math.sin(a) * s * 1.1, 18 + 8 * hs(i, 5), (k - 0.3) / 0.7, "#fff2a8"); }
  // the graph (right): soft grid, the line
  const gx0 = W * 0.56, gx1 = W * 0.94, gy0 = H * 0.82, gy1 = H * 0.16;
  g.strokeStyle = "rgba(120,160,255,0.22)"; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { const y = gy0 + (gy1 - gy0) * (i / 4); g.beginPath(); g.moveTo(gx0, y); g.lineTo(gx1, y); g.stroke(); }
  for (let i = 0; i <= 4; i++) { const x = gx0 + (gx1 - gx0) * (i / 4); g.beginPath(); g.moveTo(x, gy0); g.lineTo(x, gy1); g.stroke(); }
  g.strokeStyle = "rgba(200,220,255,0.7)"; g.lineWidth = 6; g.beginPath(); g.moveTo(gx0, gy1); g.lineTo(gx0, gy0); g.lineTo(gx1, gy0); g.stroke();
  const gv = cl(graph);
  if (gv > 0.005 && on > 0.01) {
    const yAt = (u: number) => gy0 - (gy0 - gy1) * (0.08 + 0.78 * Math.pow(u, 1.7) + 0.06 * Math.sin(u * 19) * (0.3 + u));
    g.save(); g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); const N = Math.max(2, Math.round(60 * gv));
    for (let i = 0; i <= N; i++) { const u = (i / N) * gv, x = gx0 + (gx1 - gx0) * u; if (i) g.lineTo(x, yAt(u)); else g.moveTo(x, yAt(u)); }
    g.shadowColor = "rgba(106,224,184,0.9)"; g.shadowBlur = 24; g.lineWidth = 12; g.strokeStyle = CH_PAL.graph; g.stroke();
    const hx = gx0 + (gx1 - gx0) * gv, hy = yAt(gv);
    g.shadowBlur = 30; g.beginPath(); g.arc(hx, hy, 15, 0, TAU); g.fillStyle = "#eafff6"; g.fill();
    g.restore();
  }
  // the bezel shine
  const sh = g.createLinearGradient(0, 0, W, H); sh.addColorStop(0, "rgba(255,255,255,0.10)"); sh.addColorStop(0.35, "rgba(255,255,255,0)"); g.fillStyle = sh; g.fillRect(0, 0, W, H);
  if (on < 0.99) { g.fillStyle = `rgba(8,10,26,${0.55 * (1 - on)})`; g.fillRect(0, 0, W, H); }
};
/** the lab's wall chart (coloured bars + dots, no words) */
export const chartTex = () => clampT(ctex("chb_chart", 512, 640, (g) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 640); g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(6, 6, 500, 628);
  const cols = [CH_PAL.graph, CH_PAL.coin, "#ff8ac0", "#5a7ad8", CH_PAL.graph];
  for (let i = 0; i < 5; i++) { const h = 90 + 60 * i + 30 * hs(i, 2); g.fillStyle = cols[i]; rr(g, 60 + i * 82, 560 - h, 58, h, 10); g.fill(); g.lineWidth = 6; g.stroke(); }
  g.strokeStyle = "#e0303a"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(80, 380); g.quadraticCurveTo(250, 330, 440, 120); g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = cols[i]; g.beginPath(); g.arc(90 + i * 110, 70, 20, 0, TAU); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
}));

// ======================================================================== HELD PROPS (px painters; props.ts textures its cards with these)
/** THE BURGER (centred in a w x h box): sesame bun, lettuce, cheese, patty; glow 0..1 = a warm gold aura */
export const paintBurger = (g: G, cx: number, cy: number, w: number, glow = 0) => {
  const h = w * 0.78, x0 = cx - w / 2, y0 = cy - h / 2;
  g.save(); g.lineJoin = "round"; g.lineWidth = w * 0.035; g.strokeStyle = INK;
  if (glow > 0.01) { g.shadowColor = `rgba(255,200,80,${0.95 * cl(glow)})`; g.shadowBlur = w * 0.18; }
  // bottom bun
  rr(g, x0 + w * 0.06, y0 + h * 0.72, w * 0.88, h * 0.24, h * 0.12); g.fillStyle = CH_PAL.burgerBun; g.fill(); g.stroke();
  g.shadowBlur = 0;
  // patty
  rr(g, x0 + w * 0.02, y0 + h * 0.54, w * 0.96, h * 0.21, h * 0.1); g.fillStyle = "#7a3e22"; g.fill(); g.stroke();
  // cheese (a slice with drips)
  g.beginPath(); g.moveTo(x0 + w * 0.04, y0 + h * 0.52); g.lineTo(x0 + w * 0.96, y0 + h * 0.52); g.lineTo(x0 + w * 0.9, y0 + h * 0.62); g.lineTo(x0 + w * 0.72, y0 + h * 0.58);
  g.lineTo(x0 + w * 0.6, y0 + h * 0.68); g.lineTo(x0 + w * 0.48, y0 + h * 0.58); g.lineTo(x0 + w * 0.1, y0 + h * 0.6); g.closePath(); g.fillStyle = "#ffcf3a"; g.fill(); g.stroke();
  // lettuce (a wavy band)
  g.beginPath(); g.moveTo(x0, y0 + h * 0.5);
  for (let i = 0; i <= 8; i++) g.quadraticCurveTo(x0 + w * (i / 8 - 1 / 16), y0 + h * (i % 2 ? 0.58 : 0.42), x0 + w * (i / 8), y0 + h * 0.5);
  g.lineTo(x0 + w, y0 + h * 0.4); g.lineTo(x0, y0 + h * 0.4); g.closePath(); g.fillStyle = CH_PAL.lettuce; g.fill(); g.stroke();
  // top bun (a dome) + sesame + shine
  g.beginPath(); g.moveTo(x0 + w * 0.02, y0 + h * 0.46); g.bezierCurveTo(x0 + w * 0.02, y0 - h * 0.02, x0 + w * 0.98, y0 - h * 0.02, x0 + w * 0.98, y0 + h * 0.46); g.closePath();
  g.fillStyle = CH_PAL.burgerBun; g.fill(); g.stroke();
  g.fillStyle = "#fff6dc";
  for (let i = 0; i < 7; i++) { g.save(); g.translate(x0 + w * (0.2 + 0.6 * hs(i, 8)), y0 + h * (0.12 + 0.2 * hs(i, 9))); g.rotate(hs(i, 7) * 3); g.beginPath(); g.ellipse(0, 0, w * 0.025, w * 0.012, 0, 0, TAU); g.fill(); g.restore(); }
  g.beginPath(); g.ellipse(x0 + w * 0.3, y0 + h * 0.15, w * 0.12, h * 0.05, -0.4, 0, TAU); g.fillStyle = "rgba(255,255,255,0.45)"; g.fill();
  g.restore();
};
export const paintNote = (g: G, cx: number, cy: number, h: number, glow = 0) => drawNote(g, cx, cy, h, CH_PAL.note, glow);
/** THE MEDAL: a blue ribbon V + a gold star coin (glyph drawCoin) */
export const paintMedal = (g: G, cx: number, cy: number, r: number) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = r * 0.12; g.strokeStyle = INK;
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * r * 0.15, cy - r * 0.2); g.lineTo(cx + s * r * 0.85, cy - r * 1.9); g.lineTo(cx + s * r * 0.25, cy - r * 1.9); g.lineTo(cx - s * r * 0.35, cy - r * 0.5); g.closePath();
    g.fillStyle = s < 0 ? CH_PAL.medalRibbon : "#2a5ab0"; g.fill(); g.stroke();
  }
  g.restore();
  drawCoin(g, cx, cy, r);
};
/** THE PARTY POPPER: a short FAT striped cone, mouth UP (centre of the mouth at (cx, top)), w wide x h tall; popped 0..1 = the mouth open
 *  (the paper cap gone, a few paper bits left at the rim) */
export const paintPopper = (g: G, cx: number, top: number, w: number, h: number, popped = 0) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = w * 0.06; g.strokeStyle = INK;
  const cone = () => { g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx + w / 2, top); g.lineTo(cx + w * 0.16, top + h); g.quadraticCurveTo(cx, top + h * 1.06, cx - w * 0.16, top + h); g.closePath(); };
  cone(); g.fillStyle = CH_PAL.popper; g.fill();
  g.save(); cone(); g.clip(); g.fillStyle = CH_PAL.popperB;
  for (let i = -3; i < 6; i++) { g.beginPath(); const y = top + i * h * 0.22; g.moveTo(cx - w, y + h * 0.2); g.lineTo(cx + w, y - h * 0.1); g.lineTo(cx + w, y - h * 0.0); g.lineTo(cx - w, y + h * 0.3); g.closePath(); if (i % 2 === 0) g.fill(); }
  g.restore(); cone(); g.stroke();
  // the mouth rim
  g.beginPath(); g.ellipse(cx, top, w / 2, w * 0.13, 0, 0, TAU); g.fillStyle = popped > 0.5 ? "#5a2a48" : "#fff4dc"; g.fill(); g.stroke();
  if (popped > 0.5) for (let i = 0; i < 4; i++) { g.fillStyle = [CH_PAL.confettiA, CH_PAL.confettiC, CH_PAL.confettiD, CH_PAL.confettiB][i]; g.beginPath(); g.arc(cx - w * 0.3 + i * w * 0.2, top - w * 0.04, w * 0.05, 0, TAU); g.fill(); }
  else { g.beginPath(); g.ellipse(cx, top - w * 0.02, w * 0.32, w * 0.07, 0, 0, TAU); g.fillStyle = "#ffffff"; g.fill(); }
  g.restore();
};
/** THE FOLLOW BOARD: the pink pill, white condensed capitals with an ink rim (w x h px centred) */
export const paintFollow = (g: G, cx: number, cy: number, w: number, h: number) => {
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, h / 2); g.fillStyle = CH_PAL.follow; g.fill(); g.lineWidth = h * 0.07; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(cx - w * 0.28, cy - h * 0.26, w * 0.16, h * 0.07, -0.05, 0, TAU); g.fillStyle = "rgba(255,255,255,0.35)"; g.fill(); g.restore();
  capsFit(g, "FOLLOW", cx, cy, h * 0.7, w * 0.8, CH_PAL.followText, { stroke: h * 0.09 });
};
export const HELD_PX = 512;
export const burgerTex = (lit: boolean) => clampT(ctex(`chp_burger_${lit ? 1 : 0}`, HELD_PX, HELD_PX, (g) => paintBurger(g, 256, 256, 400, lit ? 1 : 0)));
export const noteTex = (lit: boolean) => clampT(ctex(`chp_note_${lit ? 1 : 0}`, HELD_PX, HELD_PX, (g) => paintNote(g, 230, 340, 400, lit ? 1 : 0)));
export const medalTex = () => clampT(ctex("chp_medal", 256, 512, (g) => paintMedal(g, 128, 380, 110)));
export const popperTex = (popped: boolean) => clampT(ctex(`chp_popper_${popped ? 1 : 0}`, 256, 512, (g) => paintPopper(g, 128, 60, 200, 400, popped ? 1 : 0)));
export const FOLLOW_PX = { w: 1200, h: 460 };
export const followTex = () => clampT(ctex("chp_follow", FOLLOW_PX.w, FOLLOW_PX.h, (g) => paintFollow(g, FOLLOW_PX.w / 2, FOLLOW_PX.h / 2, FOLLOW_PX.w - 30, FOLLOW_PX.h - 30)));
