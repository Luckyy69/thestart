// OWNER: agent b (interior). The painted Canvas2D pictures of every "Breathe It Out" machine + prop (static ones cached by key via ctex;
// the changing ones are drawn by the draw* functions into a Dyn canvas that redraws ONLY when its content key changes). Generic designs
// only: no brands, no logos, no real product's look. Text is drawn BIG (every word fills its plate: the >= 6 % reads).
//   drawLcd          THE SCALE's DISPLAY: chunky amber 7-SEGMENT digits on a dark LCD (dark + unreadable until lit), a little "kg"
//   scaleMatTex      the scale's grippy rubber mat top (ribs + two cute footprint outlines)
//   jarTagTex        the JAR's cardboard tag "0.5 kg" (an arrow pointing at the painted full line)
//   duvetTex / pillowTex / sheetTex   the patchwork duvet, the pillow case, the bottom sheet
//   curtainTex       the navy STAR-PRINT curtains (gold stars + cream moons)
//   clockFaceTex     the twin-bell alarm clock's cream face (bold numerals 12 / 3 / 6 / 9, ticks)
//   co2Tex           the windpipe's "CO2" board: unlit (dark glass, NO letters) / lit (glowing "CO" + a small "2", a little cloud)
//   exitTex          the EXIT box (green, a big UP arrow, a little drawn MOUTH): dim / lit
//   gymSignTex       the painted wall sign "GYM" + a dumbbell (generic)
//   bannerTex        THE BANNER "FANCY" / "BREATHING" / "CLUB" (cream cloth, coloured bands, a stitched hem)
//   beltTex          the treadmill belt's ribs;  consoleTex  the side console screen (a drawn heart + squiggles); stopTex the button
//   flameTex         two cartoon flame drawings (frame-PAIR flicker);  smokeTex  a soft smoke curl;  notepadTex  lab squiggles
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
export const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const vgrad = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** bold text fitted to maxW (squeezed horizontally, never cropped), an optional ink stroke under the fill */
export const word = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; w?: number; font?: string } = {}) => {
  g.save(); g.font = `${o.w ?? 900} ${size}px ${o.font ?? FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  g.translate(x, y); g.scale(sx, 1);
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
const star = (g: G, x: number, y: number, R: number, r: number, rot = 0) => {
  g.beginPath();
  for (let k = 0; k < 10; k++) { const a = rot - Math.PI / 2 + (k / 10) * TAU, q = k % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath();
};
const sheen = (g: G, x: number, y: number, w: number, h: number, a = 0.16) => {
  g.save(); g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(x + w * 0.32, y + h * 0.14, w * 0.42, h * 0.16, -0.06, 0, TAU); g.fill(); g.restore();
};
const rivet = (g: G, x: number, y: number, r: number) => {
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(x + r * 0.2, y + r * 0.25, r, 0, TAU); g.fill();
  g.fillStyle = "#f0d890"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, TAU); g.fill();
};

// ================================================================ THE DISPLAY (7-segment LCD)
export const LCD_W = 1024, LCD_H = 548;
const SEG: Record<string, string> = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg" };
/** one 7-seg digit: cell top-left (x0, y0), w x h, segment thickness t; lit segments in `on`, the rest drawn as ghosts (ghost fill) */
const digit7 = (g: G, ch: string, x0: number, y0: number, w: number, h: number, t: number, on: string | CanvasGradient, ghost: string | null) => {
  const lit = SEG[ch] ?? "", gp = t * 0.16, hm = y0 + h / 2;
  const hs = (x1: number, x2: number, y: number) => { g.moveTo(x1, y); g.lineTo(x1 + t / 2, y - t / 2); g.lineTo(x2 - t / 2, y - t / 2); g.lineTo(x2, y); g.lineTo(x2 - t / 2, y + t / 2); g.lineTo(x1 + t / 2, y + t / 2); g.closePath(); };
  const vs = (x: number, y1: number, y2: number) => { g.moveTo(x, y1); g.lineTo(x + t / 2, y1 + t / 2); g.lineTo(x + t / 2, y2 - t / 2); g.lineTo(x, y2); g.lineTo(x - t / 2, y2 - t / 2); g.lineTo(x - t / 2, y1 + t / 2); g.closePath(); };
  const path: Record<string, () => void> = {
    a: () => hs(x0 + gp, x0 + w - gp, y0), g: () => hs(x0 + gp, x0 + w - gp, hm), d: () => hs(x0 + gp, x0 + w - gp, y0 + h),
    f: () => vs(x0, y0 + gp, hm - gp), b: () => vs(x0 + w, y0 + gp, hm - gp), e: () => vs(x0, hm + gp, y0 + h - gp), c: () => vs(x0 + w, hm + gp, y0 + h - gp),
  };
  for (const s of "abcdefg") {
    const isOn = lit.includes(s);
    if (!isOn && !ghost) continue;
    g.beginPath(); path[s](); g.fillStyle = isOn ? on : (ghost as string); g.fill();
  }
};
/** THE DISPLAY's face: text "70.0" / "69.5" (one decimal; "" = blank), lit 0..1 (the backlight + digits fade up), land 0..1 (a warm
 *  landing flash). Dark + unreadable at lit 0 (glass only, no digits, no ghosts). */
export const drawLcd = (g: G, text: string, lit: number, land: number) => {
  const W = LCD_W, H = LCD_H;
  // the glass: a deep green-black LCD, warming to a soft amber backlight as it wakes
  const L = Math.max(0, Math.min(1, lit)), F = Math.max(0, Math.min(1, land));
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
  g.fillStyle = vgrad(g, 0, H, [mix([30, 40, 36], [58, 44, 22], L * 0.8 + F * 0.3), mix([18, 26, 24], [40, 30, 16], L * 0.8 + F * 0.3)]);
  g.fillRect(0, 0, W, H);
  // an inner shadow round the window edge (depth)
  const ig = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62); ig.addColorStop(0, "rgba(0,0,0,0)"); ig.addColorStop(1, "rgba(0,0,0,0.45)");
  g.fillStyle = ig; g.fillRect(0, 0, W, H);
  if (L > 0.01) {
    // parse "70.0": the integer part right-aligned in 2 cells, one decimal
    const [ip, dp] = text.includes(".") ? text.split(".") : [text, ""];
    const cells = [ip.length >= 2 ? ip[ip.length - 2] : " ", ip.length >= 1 ? ip[ip.length - 1] : " ", dp[0] ?? " "];
    const w = 164, h = 340, t = 40, y0 = 96, xs = [66, 312, 600];
    const hot = F > 0.05;
    const col = hot ? mix([255, 184, 58], [255, 244, 190], F) : "#ffb83a";
    g.save();
    g.transform(1, 0, -0.09, 1, 0.09 * (y0 + h / 2), 0);   // a slight italic, like a real LCD
    g.globalAlpha = L;
    // ghost segments (all 8s, very faint: no information) + the lit digits with a warm glow
    for (let i = 0; i < 3; i++) digit7(g, "8", xs[i], y0, w, h, t, "rgba(0,0,0,0)", "rgba(255,190,80,0.07)");
    g.shadowColor = hot ? "rgba(255,236,170,0.95)" : "rgba(255,170,50,0.85)"; g.shadowBlur = 26 + 30 * F;
    for (let i = 0; i < 3; i++) if (cells[i] !== " ") digit7(g, cells[i], xs[i], y0, w, h, t, col, null);
    // the decimal point
    g.beginPath(); g.arc(540, y0 + h - 4, 25, 0, TAU); g.fillStyle = col; g.fill();
    g.restore();
    // "kg" (small, bottom right)
    g.save(); g.globalAlpha = L; g.shadowColor = "rgba(255,170,50,0.7)"; g.shadowBlur = 14;
    word(g, "kg", 900, y0 + h - 52, 108, col, { w: 900 });
    g.restore();
  }
  // the glass sheen (always: it is a screen even when dark)
  g.save(); g.globalAlpha = 0.09; g.fillStyle = "#ffffff";
  g.beginPath(); g.moveTo(W * 0.05, 0); g.lineTo(W * 0.3, 0); g.lineTo(W * 0.12, H); g.lineTo(-W * 0.13, H); g.closePath(); g.fill();
  g.globalAlpha = 0.05; g.beginPath(); g.moveTo(W * 0.36, 0); g.lineTo(W * 0.42, 0); g.lineTo(W * 0.24, H); g.lineTo(W * 0.18, H); g.closePath(); g.fill();
  g.restore();
};

// ================================================================ the scale + the jar
export const scaleMatTex = () => clampT(ctex("wtb_scalemat", 512, 512, (g) => {
  g.fillStyle = "#5a5a6a"; g.fillRect(0, 0, 512, 512);
  for (let y = 10; y < 512; y += 22) { g.fillStyle = "rgba(255,255,255,0.09)"; g.fillRect(0, y, 512, 7); g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(0, y + 8, 512, 4); }
  // two cute footprint outlines
  g.strokeStyle = "rgba(255,240,220,0.55)"; g.lineWidth = 9;
  for (const [fx, sx] of [[170, -1], [342, 1]] as [number, number][]) {
    g.beginPath(); g.ellipse(fx, 300, 52, 104, sx * 0.08, 0, TAU); g.stroke();
    for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(fx - sx * 46 + sx * k * 22, 170 - Math.abs(k - 1) * 7, 11 - k * 1.2, 0, TAU); g.stroke(); }
  }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 504, 504);
}));
export const JAR_TAG = { w: 0.6, h: 0.25 };
export const jarTagTex = () => clampT(ctex("wtb_jartag", 1200, 500, (g) => {
  g.clearRect(0, 0, 1200, 500);
  // a cardboard tag with a pointed LEFT end (the arrow at the line), a string hole, an ink outline
  const pts: [number, number][] = [[12, 250], [150, 22], [1180, 22], [1180, 478], [150, 478]];
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = vgrad(g, 0, 500, ["#fff4d8", "#f2dfb4"]); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  g.beginPath(); g.moveTo(60, 250); g.lineTo(170, 70); g.lineTo(1150, 70); g.lineTo(1150, 430); g.lineTo(170, 430); g.closePath(); g.lineWidth = 7; g.strokeStyle = "#3a8ad8"; g.setLineDash([22, 14]); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.arc(120, 250, 22, 0, TAU); g.fillStyle = "#c8a878"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  word(g, "0.5 kg", 670, 262, 330, INK, { maxW: 920 });
}));
export const jarLineTex = () => ctex("wtb_jarline", 512, 64, (g) => {
  g.clearRect(0, 0, 512, 64);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "#e0242a"; rr(g, x + 6, 18, 44, 28, 10); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
});

// ================================================================ fabrics
export const duvetTex = () => ctex("wtb_duvet", 1024, 512, (g) => {
  const cols = ["#ffb8c8", "#ffd27a", "#8ad0ff", "#b8e08a", "#c8a8ff", "#ff9a7a", "#fff2dc"], n = 8, m = 4, w = 1024 / n, h = 512 / m;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    g.fillStyle = cols[(i * 3 + j * 5) % cols.length]; g.fillRect(i * w, j * h, w, h);
    const k = (i + j) % 3;
    g.fillStyle = "rgba(255,255,255,0.5)";
    if (k === 0) for (let d = 0; d < 6; d++) { g.beginPath(); g.arc(i * w + 18 + (d % 3) * 40, j * h + 26 + Math.floor(d / 3) * 60, 7, 0, TAU); g.fill(); }
    if (k === 1) for (let d = 0; d < 4; d++) g.fillRect(i * w + 8, j * h + 12 + d * 30, w - 16, 9);
    if (k === 2) { g.save(); g.translate(i * w + w / 2, j * h + h / 2); g.rotate(0.3); g.fillStyle = "rgba(255,255,255,0.6)"; for (let a = 0; a < 5; a++) { g.rotate(TAU / 5); g.fillRect(-6, 0, 12, 38); } g.restore(); }
    g.strokeStyle = "rgba(36,23,38,0.45)"; g.setLineDash([10, 8]); g.lineWidth = 4; g.strokeRect(i * w + 6, j * h + 6, w - 12, h - 12); g.setLineDash([]);
  }
});
export const pillowTex = () => ctex("wtb_pillow", 256, 256, (g) => {
  g.fillStyle = "#f4f0ff"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#c8d0ff"; for (let k = 0; k < 20; k++) { const x = (k * 53) % 256, y = (k * 97) % 256; star(g, x, y, 10, 4.5); g.fill(); }
});
export const sheetTex = () => ctex("wtb_sheet", 256, 256, (g) => {
  g.fillStyle = "#eef2ff"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(120,150,220,0.22)"; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
});
/** navy cotton, little gold stars + cream moons, a soft weave (tiles ~0.5 m) */
export const curtainTex = () => ctex("wtb_curtain", 512, 512, (g) => {
  g.fillStyle = "#2c3c86"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 4) { g.fillStyle = "rgba(255,255,255,0.04)"; g.fillRect(0, y, 512, 1.5); }
  for (let x = 0; x < 512; x += 4) { g.fillStyle = "rgba(0,0,0,0.04)"; g.fillRect(x, 0, 1.5, 512); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 30, y = j * 128 + 36;
    for (const ox of [0, -512]) {
      g.fillStyle = "#ffd84a"; star(g, x + ox, y, 20, 8.5, 0.2 * ((i + j) % 3)); g.fill();
      g.fillStyle = "#fff4d8"; g.beginPath(); g.arc(x + ox + 54, y + 62, 15, 0, TAU); g.fill();
      g.fillStyle = "#2c3c86"; g.beginPath(); g.arc(x + ox + 61, y + 56, 13, 0, TAU); g.fill();
      g.fillStyle = "#ffe89a"; g.beginPath(); g.arc(x + ox + 20, y + 92, 4, 0, TAU); g.fill();
    }
  }
});

// ================================================================ the alarm clock
export const clockFaceTex = () => clampT(ctex("wtb_clockface", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fillStyle = "#fff6e0"; g.fill();
  g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * TAU, big = k % 5 === 0, r0 = big ? 196 : 214;
    g.beginPath(); g.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); g.lineTo(256 + Math.sin(a) * 232, 256 - Math.cos(a) * 232);
    g.lineWidth = big ? 12 : 4; g.strokeStyle = INK; g.lineCap = "round"; g.stroke();
  }
  for (const [n, a] of [["12", 0], ["3", 0.25], ["6", 0.5], ["9", 0.75]] as [string, number][]) word(g, n, 256 + Math.sin(a * TAU) * 150, 262 - Math.cos(a * TAU) * 150, 86, INK);
  sheen(g, 40, 40, 432, 432, 0.18);
}));

// ================================================================ the windpipe boards
export const CO2_PX = { w: 1024, h: 540 };
/** the "CO2" board: lit = false: dark smoked glass on a brass frame, NO letters (unreadable); lit = true: the glowing letters only
 *  (drawn on a transparent canvas: it overlays the dark board, its opacity = labAt.co2) */
export const co2Tex = (lit: boolean) => clampT(ctex(`wtb_co2_${lit ? 1 : 0}`, CO2_PX.w, CO2_PX.h, (g) => {
  const W = CO2_PX.w, H = CO2_PX.h;
  g.clearRect(0, 0, W, H);
  if (!lit) {
    rr(g, 4, 4, W - 8, H - 8, 60); g.fillStyle = INK; g.fill();
    rr(g, 16, 16, W - 32, H - 32, 52); g.fillStyle = vgrad(g, 0, H, ["#e8b84a", "#a8782a"]); g.fill();
    rr(g, 44, 44, W - 88, H - 88, 36); g.fillStyle = vgrad(g, 0, H, ["#2a2236", "#1a1424"]); g.fill();
    g.lineWidth = 6; g.strokeStyle = "rgba(0,0,0,0.6)"; g.stroke();
    g.save(); g.globalAlpha = 0.07; g.fillStyle = "#fff"; g.beginPath(); g.moveTo(120, 44); g.lineTo(330, 44); g.lineTo(170, H - 44); g.lineTo(-40, H - 44); g.closePath(); g.fill(); g.restore();
    for (const [x, y] of [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]]) rivet(g, x, y, 11);
    return;
  }
  // the lit face: a warm-cyan glow field + big letters "CO" + a small subscript "2" + a little cloud icon
  rr(g, 44, 44, W - 88, H - 88, 36);
  const gf = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.55); gf.addColorStop(0, "rgba(120,240,255,0.55)"); gf.addColorStop(1, "rgba(40,120,170,0.35)");
  g.fillStyle = gf; g.fill();
  g.save(); g.shadowColor = "rgba(160,250,255,1)"; g.shadowBlur = 34;
  word(g, "CO", 470, H / 2 + 6, 330, "#f4feff", { stroke: 18, sc: "#0a4a6a" });
  word(g, "2", 712, H / 2 + 112, 190, "#f4feff", { stroke: 14, sc: "#0a4a6a" });
  g.restore();
  // the little cloud (top right)
  g.fillStyle = "#ffffff"; g.strokeStyle = "#0a4a6a"; g.lineWidth = 9;
  g.beginPath(); g.arc(838, 160, 34, Math.PI * 0.9, Math.PI * 1.9); g.arc(884, 150, 42, Math.PI * 1.2, Math.PI * 0.1); g.arc(918, 186, 28, Math.PI * 1.5, Math.PI * 0.5); g.lineTo(820, 214); g.arc(820, 190, 24, Math.PI * 0.5, Math.PI * 1.4); g.closePath(); g.fill(); g.stroke();
}));
export const EXIT_PX = { w: 1024, h: 480 };
export const exitTex = (lit: boolean) => clampT(ctex(`wtb_exit_${lit ? 1 : 0}`, EXIT_PX.w, EXIT_PX.h, (g) => {
  const W = EXIT_PX.w, H = EXIT_PX.h, bg = lit ? "#2ad85a" : "#1e5a32", fg = lit ? "#ffffff" : "#8aa898";
  rr(g, 0, 0, W, H, 40); g.fillStyle = INK; g.fill();
  rr(g, 16, 16, W - 32, H - 32, 30); g.fillStyle = lit ? vgrad(g, 0, H, ["#5af08a", "#18b84a"]) : vgrad(g, 0, H, ["#2a6a40", "#164a2a"]); g.fill();
  void bg;
  g.save(); if (lit) { g.shadowColor = "rgba(255,255,255,0.9)"; g.shadowBlur = 24; }
  word(g, "EXIT", 400, H / 2 + 8, 270, fg, { stroke: lit ? 14 : 0, sc: "#0a5a24", maxW: 600 });
  // the big UP arrow
  g.beginPath(); g.moveTo(830, 52); g.lineTo(960, 200); g.lineTo(880, 200); g.lineTo(880, 330); g.lineTo(780, 330); g.lineTo(780, 200); g.lineTo(700, 200); g.closePath();
  g.fillStyle = fg; g.fill(); g.lineWidth = 10; g.strokeStyle = lit ? "#0a5a24" : "#123a20"; g.lineJoin = "round"; g.stroke();
  g.restore();
  // the little drawn MOUTH (a smiling open mouth under the arrow: the exit is the mouth)
  g.beginPath(); g.ellipse(830, 392, 64, 34, 0, 0, TAU); g.fillStyle = lit ? "#ff6a7a" : "#5a3a42"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(830, 400, 40, 16, 0, 0, TAU); g.fillStyle = lit ? "#8a1a2a" : "#2a1a20"; g.fill();
  g.fillStyle = "#ffffff"; g.fillRect(800, 360, 60, 12);
}));

// ================================================================ the gym
export const gymSignTex = () => clampT(ctex("wtb_gymsign", 1600, 1000, (g) => {
  const W = 1600, H = 1000;
  rr(g, 6, 6, W - 12, H - 12, 90); g.fillStyle = INK; g.fill();
  rr(g, 24, 24, W - 48, H - 48, 76); g.fillStyle = vgrad(g, 0, H, ["#4a6ae8", "#2a46c0"]); g.fill();
  rr(g, 64, 64, W - 128, H - 128, 50); g.lineWidth = 14; g.strokeStyle = "rgba(255,255,255,0.75)"; g.setLineDash([40, 26]); g.stroke(); g.setLineDash([]);
  word(g, "GYM", W / 2, 430, 470, "#ffffff", { stroke: 30, sc: INK, maxW: 1200 });
  // a dumbbell under the word
  const y = 800;
  g.fillStyle = "#ffd84a"; g.strokeStyle = INK; g.lineWidth = 16;
  rr(g, 520, y - 18, 560, 36, 18); g.fill(); g.stroke();
  for (const s of [-1, 1]) {
    rr(g, 800 + s * 300 - 40, y - 110, 80, 220, 26); g.fillStyle = "#ff6a5a"; g.fill(); g.stroke();
    rr(g, 800 + s * 210 - 40, y - 80, 80, 160, 22); g.fillStyle = "#ff6a5a"; g.fill(); g.stroke();
  }
  sheen(g, 24, 24, W - 48, H - 48, 0.1);
}));
export const BANNER_PX = { w: 1600, h: 1100 };
/** THE BANNER: cream cloth, three lines FANCY / BREATHING (the biggest) / CLUB, coloured bands + a stitched hem */
export const bannerTex = () => clampT(ctex("wtb_banner", BANNER_PX.w, BANNER_PX.h, (g) => {
  const W = BANNER_PX.w, H = BANNER_PX.h;
  g.fillStyle = vgrad(g, 0, H, ["#fff8e4", "#fbecc8"]); g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 5) { g.fillStyle = "rgba(160,120,60,0.05)"; g.fillRect(0, y, W, 2); }
  // coloured top + bottom bands, a stitched hem
  g.fillStyle = "#ff4a6a"; g.fillRect(0, 0, W, 56); g.fillRect(0, H - 56, W, 56);
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 6; g.setLineDash([22, 14]);
  g.beginPath(); g.moveTo(0, 30); g.lineTo(W, 30); g.moveTo(0, H - 30); g.lineTo(W, H - 30); g.stroke();
  g.strokeStyle = "rgba(36,23,38,0.45)"; g.beginPath(); g.moveTo(24, 70); g.lineTo(24, H - 70); g.moveTo(W - 24, 70); g.lineTo(W - 24, H - 70); g.stroke(); g.setLineDash([]);
  word(g, "FANCY", W / 2, 240, 300, "#2a46c0", { stroke: 22, sc: INK, maxW: 1180 });
  word(g, "BREATHING", W / 2, 550, 320, "#ff4a6a", { stroke: 24, sc: INK, maxW: 1500 });
  word(g, "CLUB", W / 2, 860, 300, "#2a46c0", { stroke: 22, sc: INK, maxW: 1180 });
}));
/** the belt: dark rubber, two raised ribs per 0.5 m tile (wide spacing: the scroll never strobes), speckles, yellow edge tape */
export const beltTex = () => ctex("wtb_belt", 256, 256, (g, r) => {
  g.fillStyle = "#2e2e3a"; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 400; k++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.18)"; g.fillRect(r() * 256, r() * 256, 3, 3); }
  for (const y of [20, 148]) { g.fillStyle = "#4a4a5c"; g.fillRect(0, y, 256, 26); g.fillStyle = "rgba(255,255,255,0.14)"; g.fillRect(0, y, 256, 5); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, y + 24, 256, 4); }
  g.fillStyle = "#ffd84a"; g.fillRect(0, 0, 12, 256); g.fillRect(244, 0, 12, 256);
});
export const consoleTex = () => clampT(ctex("wtb_console", 512, 320, (g) => {
  rr(g, 0, 0, 512, 320, 36); g.fillStyle = INK; g.fill();
  rr(g, 14, 14, 484, 292, 26); g.fillStyle = vgrad(g, 0, 320, ["#1e4a5a", "#123240"]); g.fill();
  // a drawn heart + a pulse squiggle + three little bars
  g.save(); g.translate(120, 140); g.scale(1.3, 1.3); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-70, -10, -40, -60, 0, -26); g.bezierCurveTo(40, -60, 70, -10, 0, 40); g.closePath();
  g.fillStyle = "#ff4a6a"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#ffd0d8"; g.stroke(); g.restore();
  g.strokeStyle = "#7af0c8"; g.lineWidth = 10; g.lineJoin = "round"; g.lineCap = "round";
  g.beginPath(); g.moveTo(220, 150); g.lineTo(270, 150); g.lineTo(295, 90); g.lineTo(325, 215); g.lineTo(355, 120); g.lineTo(380, 150); g.lineTo(470, 150); g.stroke();
  for (let k = 0; k < 4; k++) { g.fillStyle = k < 3 ? "#ffd84a" : "rgba(255,216,74,0.3)"; rr(g, 230 + k * 62, 236, 46, 36, 8); g.fill(); }
}));
export const stopTex = () => clampT(ctex("wtb_stop", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.beginPath(); g.arc(256, 256, 252, 0, TAU); g.fillStyle = "#e0242a"; g.fill();
  const gr = g.createRadialGradient(200, 180, 20, 256, 256, 260); gr.addColorStop(0, "rgba(255,170,160,0.6)"); gr.addColorStop(1, "rgba(120,0,0,0.2)");
  g.fillStyle = gr; g.fill();
  word(g, "STOP", 256, 268, 150, "#ffffff", { stroke: 16, sc: "#7a0a12", maxW: 400 });
}));

// ================================================================ the lab
/** a friendly cartoon flame (two drawings for the frame-PAIR flicker): yellow core, orange body, red tips, ink outline */
export const flameTex = (k: 0 | 1) => clampT(ctex(`wtb_flame_${k}`, 512, 640, (g) => {
  g.clearRect(0, 0, 512, 640);
  const tongue = (cx: number, base: number, w: number, h: number, lean: number, fill: string, line: number) => {
    g.beginPath(); g.moveTo(cx - w, base);
    g.bezierCurveTo(cx - w * 1.1, base - h * 0.45, cx - w * 0.2 + lean * 0.3, base - h * 0.6, cx + lean, base - h);
    g.bezierCurveTo(cx + w * 0.35 + lean * 0.3, base - h * 0.62, cx + w * 1.15, base - h * 0.42, cx + w, base);
    g.quadraticCurveTo(cx, base + w * 0.35, cx - w, base); g.closePath();
    g.fillStyle = fill; g.fill(); if (line) { g.lineWidth = line; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  };
  const L = k ? 1 : -1;
  tongue(150, 600, 80, 330 + 40 * k, -40 * L, "#ff5a2a", 12);
  tongue(362, 600, 80, 370 - 40 * k, 40 * L, "#ff5a2a", 12);
  tongue(256, 610, 150, 560 - 30 * k, 30 * L, "#ff8a2a", 14);
  tongue(256, 600, 100, 400 + 20 * k, -26 * L, "#ffc83a", 0);
  tongue(256, 590, 56, 230 + 30 * k, 16 * L, "#fff4b0", 0);
}));
export const smokeTex = () => clampT(ctex("wtb_smoke", 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512);
  g.strokeStyle = "rgba(220,214,230,0.95)"; g.lineCap = "round";
  for (const [w, a] of [[46, 1], [26, 0.6]] as [number, number][]) {
    g.lineWidth = w; g.globalAlpha = a; g.beginPath(); g.moveTo(128, 500);
    g.bezierCurveTo(40, 400, 220, 320, 128, 240); g.bezierCurveTo(50, 170, 190, 110, 150, 40); g.stroke();
  }
}));
export const notepadTex = () => clampT(ctex("wtb_notepad", 256, 320, (g) => {
  g.fillStyle = "#fff8e0"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "rgba(90,140,220,0.4)"; for (let y = 50; y < 320; y += 28) g.fillRect(14, y, 228, 3);
  g.strokeStyle = "#3a3a8a"; g.lineWidth = 5; g.lineCap = "round";
  for (let k = 0; k < 7; k++) { const y = 42 + k * 28; g.beginPath(); g.moveTo(26, y); for (let x = 26; x < 200 - (k % 3) * 30; x += 14) g.lineTo(x + 7, y - 6 + ((x / 14) % 2) * 10); g.stroke(); }
  g.beginPath(); g.arc(190, 250, 34, 0, TAU); g.fillStyle = "#ffd84a"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.fillRect(14, 0, 228, 16);
}));
export const fireTagTex = () => clampT(ctex("wtb_extag", 256, 256, (g) => {
  g.fillStyle = "#fff4dc"; rr(g, 8, 8, 240, 240, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // a little drawn flame crossed out (no words)
  g.beginPath(); g.moveTo(128, 50); g.bezierCurveTo(70, 120, 80, 200, 128, 210); g.bezierCurveTo(176, 200, 186, 120, 128, 50); g.fillStyle = "#ff8a2a"; g.fill(); g.lineWidth = 8; g.stroke();
  g.strokeStyle = "#e0242a"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(52, 52); g.lineTo(204, 204); g.stroke();
}));
