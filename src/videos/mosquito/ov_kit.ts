// OWNER: agent b (overlays). Shared helpers for the 2D overlays (ov_labels / ov_gauge / ov_stamp / ov_wipe): ONE display face (Inter Display
// Black, installed), sizing by CAP height, DETERMINISTIC text widths from the font's own advance table (InterDisplay-Black.otf hmtx: a canvas
// measureText can run before the face is loaded and measure a fallback font: the placeholder's gauge plate overflowed that way), every word
// drawn with textLength = the table width (a box always fits its word), the shared name-tag boxes (the stamp keeps clear of them), a hash.
import React from "react";

export const OV_FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** Inter Display cap height / em */
export const OV_CAP_EM = 0.7275;
/** the overlay canvas (the comp's 1080 x 1920; the SVG viewBox scales to the render size) */
export const OW = 1080, OH = 1920, OM = 24;
/** the watermark band: nothing of ours above TOP_Y (fraction) when it reaches left of WM_X (the corner = x < 560 / 1440, y 170-320 / 2560) */
export const WM_X = 0.4, TOP_Y = 0.135;
/** the font size (px) whose cap height is `cap` px */
export const fsForCap = (cap: number) => cap / OV_CAP_EM;
/** InterDisplay-Black advance widths (em) */
const EM: Record<string, number> = {
  A: 0.764, B: 0.65, C: 0.729, D: 0.711, E: 0.632, F: 0.605, G: 0.74, H: 0.727, I: 0.281, J: 0.585, K: 0.729, L: 0.575, M: 0.925, N: 0.738,
  O: 0.746, P: 0.648, Q: 0.746, R: 0.666, S: 0.685, T: 0.656, U: 0.705, V: 0.75, W: 1.037, X: 0.741, Y: 0.73, Z: 0.652, "0": 0.682, "1": 0.413,
  "2": 0.63, "3": 0.638, "4": 0.69, "5": 0.618, "6": 0.646, "7": 0.579, "8": 0.642, "9": 0.646, " ": 0.184, "-": 0.459, "+": 0.678, "%": 1.018,
  "!": 0.27, "?": 0.604, ".": 0.266, ",": 0.266,
};
/** the text's advance width (px) at font size `fs` (uppercase) */
export const textW = (text: string, fs: number) => [...text.toUpperCase()].reduce((a, c) => a + (EM[c] ?? 0.7), 0) * fs;
/** one word, its LEFT edge at x, its cap band centred on y (exact width = the table) */
export const Word: React.FC<{ s: string; x: number; y: number; cap: number; fill: string; stroke?: string; sw?: number }> = ({ s, x, y, cap, fill, stroke, sw = 0 }) => {
  const fs = fsForCap(cap);
  return React.createElement("text", {
    x, y: y + cap / 2, fontFamily: OV_FONT, fontWeight: 900, fontSize: fs, fill, textLength: textW(s, fs), lengthAdjust: "spacingAndGlyphs",
    ...(stroke ? { stroke, strokeWidth: sw, strokeLinejoin: "round", paintOrder: "stroke" } : {}),
  }, s);
};
/** a seeded 0..1 hash */
export const hs = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
/** an overlay scale: exactly 1 when within 1e-3 of it (SETTLED values never wobble by float noise) */
export const snap = (k: number) => (Math.abs(k - 1) < 1e-3 ? 1 : k);
export type Rect = { x0: number; y0: number; x1: number; y1: number };
/** keep a box (centre cx, cy, half sizes hw, hh) on screen, below the top band (the hook band + the watermark corner) */
export const placeBox = (cx: number, cy: number, hw: number, hh: number) => ({
  x: clamp(cx, OM + hw, OW - OM - hw),
  y: clamp(cy, TOP_Y * OH + hh, OH - OM - hh),
});
/** THE NAME-TAG geometry (ov_labels draws it, ov_stamp keeps clear of it): the tag box (px, unscaled) for content `iw` px wide at SCR;
 *  tail = the pointer below the box (px). */
export const tagBox = (scr: [number, number, number], iw: number, tail = 0) => {
  const cap = scr[2] * OH, bw = iw + cap * 1.15, bh = cap * 1.75;
  const p = placeBox(scr[0] * OW, scr[1] * OH + tail / 2, bw / 2, bh / 2 + tail / 2);
  const cy = p.y - tail / 2;
  return { cx: p.x, cy, cap, bw, bh, x0: p.x - bw / 2, x1: p.x + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 + tail };
};

// ---------------- agent b additions ----------------
/** THE "MAGNET SCORE 100" CARD geometry (ov_score draws it; ov_labels keeps "YEARS" / "SHOWERS" clear of it): row 1 "MAGNET", row 2
 *  "SCORE" + a 3-drum odometer window "100" (both rows at the SCORE_SCR cap); the card centred on SCORE_SCR, kept below the top band. ~3.3 caps tall. */
export const scoreBox = (scr: [number, number, number]) => {
  const cap = scr[2] * OH, fs = fsForCap(cap), dcap = cap, fsd = fsForCap(dcap);
  const cell = fsd * 0.64 + cap * 0.1, winW = cell * 3 + cap * 0.12, winH = dcap * 1.4, gap = cap * 0.28;
  const wM = textW("MAGNET", fs), wS = textW("SCORE", fs), row2 = wS + gap + winW;
  const padX = cap * 0.42, padT = cap * 0.34, padB = cap * 0.3, rowGap = cap * 0.22;
  const bw = Math.max(wM, row2) + padX * 2, bh = padT + cap + rowGap + winH + padB;
  const p = placeBox(scr[0] * OW, scr[1] * OH, bw / 2, bh / 2);
  return { cx: p.x, cy: p.y, cap, fs, dcap, fsd, cell, winW, winH, gap, wM, wS, row2, padT, rowGap, bw, bh, x0: p.x - bw / 2, x1: p.x + bw / 2, y0: p.y - bh / 2, y1: p.y + bh / 2 };
};
/** do two rects overlap (with a margin m px)? */
export const hits = (a: Rect, b: Rect, m = 0) => a.x0 < b.x1 + m && b.x0 < a.x1 + m && a.y0 < b.y1 + m && b.y0 < a.y1 + m;
/** a cute cheese wedge (centre 0, 0; width ~s): a wedge body, a lighter top face, three round holes, an ink outline */
export const CheeseIcon: React.FC<{ s: number; ink: string; sw?: number }> = ({ s, ink, sw = 8 }) => {
  const u = s / 100;
  const body = `M${-50 * u} ${-6 * u} L${46 * u} ${-34 * u} Q${52 * u} ${-30 * u} ${50 * u} ${-22 * u} L${50 * u} ${30 * u} Q${50 * u} ${36 * u} ${44 * u} ${36 * u} L${-44 * u} ${36 * u} Q${-50 * u} ${36 * u} ${-50 * u} ${30 * u} Z`;
  const top = `M${-50 * u} ${-6 * u} L${46 * u} ${-34 * u} Q${52 * u} ${-30 * u} ${50 * u} ${-22 * u} L${50 * u} ${-8 * u} L${-50 * u} ${-6 * u} Z`;
  return React.createElement("g", null,
    React.createElement("path", { d: body, fill: "#ffd23a" }),
    React.createElement("path", { d: top, fill: "#fff0a0" }),
    ...[[-18, 12, 9], [16, 20, 7], [28, 2, 5], [-34, 24, 5]].map(([x, y, r], i) => React.createElement("circle", { key: i, cx: x * u, cy: y * u, r: r * u, fill: "#e8a820" })),
    React.createElement("path", { d: body, fill: "none", stroke: ink, strokeWidth: sw, strokeLinejoin: "round" }),
  );
};
