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
