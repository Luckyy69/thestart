// OWNER: agent b (overlays). Shared helpers for the 2D overlays (ov_labels / ov_thought / ov_bubble): ONE display face (Inter Display
// Black, installed), sizing by CAP height, DETERMINISTIC text widths from the font's own advance table (InterDisplay-Black.otf hmtx: a canvas
// measureText can run before the face is loaded and measure a fallback font: the placeholder's gauge plate overflowed that way), every word
// drawn with textLength = the table width (a box always fits its word), the shared name-tag boxes (the stamp keeps clear of them), a hash.
import React from "react";
import { headScr } from "./cast";
import { shotAt, inShot, FPS, CAP_OFF, Who, V3 } from "./story";
import { camB, ndc, visH } from "./fx_cam";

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
  "!": 0.27, "?": 0.604, ".": 0.266, ",": 0.266, "=": 0.678, ":": 0.3,
};
/** the text's advance width (px) at font size `fs` (uppercase) */
export const textW = (text: string, fs: number) => [...text].reduce((a, c) => a + (EM[c] ?? EM[c.toUpperCase()] ?? 0.7), 0) * fs;
/** one word, its LEFT edge at x, its cap band centred on y (exact width = the table) */
export const Word: React.FC<{ s: string; x: number; y: number; cap: number; fill: string; stroke?: string; sw?: number; sx?: number }> = ({ s, x, y, cap, fill, stroke, sw = 0, sx = 1 }) => {
  const fs = fsForCap(cap);
  return React.createElement("text", {
    x, y: y + cap / 2, fontFamily: OV_FONT, fontWeight: 900, fontSize: fs, fill, textLength: textW(s, fs) * sx, lengthAdjust: "spacingAndGlyphs",
    ...(stroke ? { stroke, strokeWidth: sw, strokeLinejoin: "round", paintOrder: "stroke" } : {}),
  }, s);
};
/** the MINIMUM cap height of every overlay word (the channel rule: >= 6 % of the frame height; a hair over it) */
export const MIN_CAP = 0.0605 * 1920;
/** the narrowest horizontal squeeze a word may take to fit (Inter Display Black stays chunky + readable down to ~0.82) */
export const MIN_SX = 0.82;
/** fit one line: the squeeze (<= 1, >= MIN_SX) that makes `s` at cap `cap` at most `maxW` px wide, and the resulting width */
export const fitLine = (s: string, cap: number, maxW: number) => {
  const w0 = textW(s, fsForCap(cap)), sx = Math.max(MIN_SX, Math.min(1, maxW / Math.max(1e-3, w0)));
  return { sx, w: w0 * sx };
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
/** THE NAME-TAG geometry (ov_labels draws it): the tag box (px, unscaled) for content `iw` px wide at SCR;
 *  tail = the pointer below the box (px). */
export const tagBox = (scr: [number, number, number], iw: number, tail = 0) => {
  const cap = scr[2] * OH, bw = iw + cap * 1.15, bh = cap * 1.75;
  const p = placeBox(scr[0] * OW, scr[1] * OH + tail / 2, bw / 2, bh / 2 + tail / 2);
  const cy = p.y - tail / 2;
  return { cx: p.x, cy, cap, bw, bh, x0: p.x - bw / 2, x1: p.x + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 + tail };
};

/** do two rects overlap (with a margin m px)? */
export const hits = (a: Rect, b: Rect, m = 0) => a.x0 < b.x1 + m && b.x0 < a.x1 + m && a.y0 < b.y1 + m && b.y0 < a.y1 + m;

// ---------------- FACE-SAFE LAYOUT (agent b): every label / bubble is placed ONCE per hold (static, settled) clear of every face ----------------
// The faces come from the cast contract headScr (1440 x 2560 px -> 1080 x 1920) for the SHOT camera, sampled over the label's whole window
// and unioned per character, so a lean / a pop never reaches the label and the label never moves while it holds. The caption band and
// any extra rects (another label on screen at the same time) are obstacles too. Pure + memoised.

/** the face box margins (x head radius): hair / beanie / goggles above, the chin below */
const FACE_UP = 1.5, FACE_DN = 1.2, FACE_SIDE = 1.25, FACE_M = 10;
/** the caption band (1080 x 1920 px) while captions show (CAP_Y 0.9, ~72 px words + the halo) */
export const CAP_BAND: Rect = { x0: 0, x1: OW, y0: 0.855 * OH, y1: 0.95 * OH };
const FACES = new Map<string, Rect[]>();
/** the faces' boxes over frames [a, b] (inclusive; one shot): every character in the shot (story inShot) */
export const facesOver = (a: number, b: number, step = 2): Rect[] => {
  const key = `${a}|${b}|${step}`;
  const hit = FACES.get(key);
  if (hit) return hit;
  const id = shotAt(a).id, by = new Map<string, Rect>();
  for (let f = a; f <= b; f += step) {
    const t = f / FPS;
    for (const w of inShot(id)) {
      const [x, y, r] = headScr(id, t, w).map((v) => v * 0.75);
      // skip a head that is off screen or (nearly) at / behind the lens (its projection blows up)
      if (!isFinite(x + y + r) || r <= 0 || r > OW * 0.45 || x < -OW * 0.3 || x > OW * 1.3 || y < -OH * 0.3 || y > OH * 1.3) continue;
      const R: Rect = { x0: x - r * FACE_SIDE - FACE_M, x1: x + r * FACE_SIDE + FACE_M, y0: y - r * FACE_UP - FACE_M, y1: y + r * FACE_DN + FACE_M };
      const o = by.get(w);
      by.set(w, o ? { x0: Math.min(o.x0, R.x0), x1: Math.max(o.x1, R.x1), y0: Math.min(o.y0, R.y0), y1: Math.max(o.y1, R.y1) } : R);
    }
  }
  const out = [...by.values()];
  FACES.set(key, out);
  return out;
};
/** the watermark corner as an obstacle (top-left), for solve(..., { top }) callers */
export const WM_RECT: Rect = { x0: 0, x1: WM_X * OW, y0: 0, y1: TOP_Y * OH };
const BODIES = new Map<string, Rect[]>();
/** the BODIES below the faces over frames [a, b] (a SOFT obstacle: labels / bubbles prefer not to sit on a torso or hands; never a hard
 *  rule, a tight framing falls back to the faces only). Per character: x = head x +- 1.35 r, y = chin .. head y + 5.5 r. */
export const bodiesOver = (a: number, b: number, step = 4): Rect[] => {
  const key = `${a}|${b}|${step}`;
  const hit = BODIES.get(key);
  if (hit) return hit;
  const id = shotAt(a).id, by = new Map<string, Rect>();
  for (let f = a; f <= b; f += step) {
    for (const w of inShot(id)) {
      const [x, y, r] = headScr(id, f / FPS, w).map((v) => v * 0.75);
      if (!isFinite(x + y + r) || r <= 0 || r > OW * 0.45 || x < -OW * 0.3 || x > OW * 1.3 || y < -OH * 0.3 || y > OH * 1.3) continue;
      const R: Rect = { x0: x - r * 1.35, x1: x + r * 1.35, y0: y + r * 0.9, y1: Math.min(OH, y + r * 5.5) };
      const o = by.get(w);
      by.set(w, o ? { x0: Math.min(o.x0, R.x0), x1: Math.max(o.x1, R.x1), y0: Math.min(o.y0, R.y0), y1: Math.max(o.y1, R.y1) } : R);
    }
  }
  const out = [...by.values()];
  BODIES.set(key, out);
  return out;
};
/** one face's box (unioned over [a, b]) */
export const faceOf = (who: Who, a: number, b: number): [number, number, number] => {
  const id = shotAt(a).id, n = Math.max(1, Math.floor((b - a) / 2));
  let sx = 0, sy = 0, sr = 0;
  for (let i = 0; i <= n; i++) { const f = a + ((b - a) * i) / n, [x, y, r] = headScr(id, f / FPS, who); sx += x; sy += y; sr += r; }
  return [(sx / (n + 1)) * 0.75, (sy / (n + 1)) * 0.75, (sr / (n + 1)) * 0.75];
};
/** are captions on at any frame of [a, b]? */
export const capsOver = (a: number, b: number) => b >= CAP_OFF[1] || a < CAP_OFF[0];

const SOLVED = new Map<string, { x: number; y: number; ok: boolean }>();
/** the nearest clear centre for a box (half sizes hw, hh) wanted at (cx, cy): clear of every obstacle (margin m), on screen below the
 *  watermark band (and below minY / above maxY); cost = |dy| x (up/down weight) + |dx| x 1.6. Memoised on `key` (one per label hold). */
export const solve = (key: string, cx: number, cy: number, hw: number, hh: number, obs: Rect[], o: { minY?: number; maxY?: number; m?: number; up?: number; down?: number; xw?: number; quiet?: boolean; w?: number[]; top?: number } = {}) => {
  const hit = SOLVED.get(key);
  if (hit) return hit;
  const m = o.m ?? 14, up = o.up ?? 1, down = o.down ?? 1, xw = o.xw ?? 1.6;
  // o.top: a lower top limit (fraction) for callers that pass WM_RECT as an obstacle instead (the watermark only owns the LEFT corner)
  const yLo = Math.max((o.top ?? TOP_Y) * OH + hh, (o.minY ?? 0) + hh), yHi = Math.min(OH - OM - hh, (o.maxY ?? OH) - hh);
  let xLo = OM + hw, xHi = OW - OM - hw;
  if (xLo > xHi) xLo = xHi = OW / 2;
  const c0 = { x: clamp(cx, xLo, xHi), y: clamp(cy, yLo, yHi) };
  const cands: { x: number; y: number; c: number }[] = [];
  const DX = [0]; for (let a = 20; a <= OW / 2; a += 20) DX.push(-a, a);
  // + the two edge-hugging x's (a box that only just fits beside a face must not fall between two grid steps)
  DX.push(xLo - clamp(cx, xLo, xHi), xHi - clamp(cx, xLo, xHi));
  for (let dy = -OH; dy <= OH; dy += 6) for (const dx of DX) {
    const y = c0.y + dy, x = c0.x + dx;
    if (y < yLo || y > yHi || x < xLo || x > xHi) continue;
    cands.push({ x, y, c: Math.abs(dy) * (dy < 0 ? up : down) + Math.abs(dx) * xw });
  }
  cands.sort((p, q) => p.c - q.c);
  let out = { ...c0, ok: false };
  for (const p of cands) {
    const r: Rect = { x0: p.x - hw, x1: p.x + hw, y0: p.y - hh, y1: p.y + hh };
    if (!obs.some((b) => hits(r, b, m))) { out = { x: p.x, y: p.y, ok: true }; break; }
  }
  if (!out.ok && !o.quiet) {
    // no fully clear spot (a tight framing): the spot with the LEAST overlap, weighted per obstacle (o.w: faces heavy, the caption band
    // light), then the cost. The cam pass should leave room; this keeps a label off the eyes / mouth meanwhile.
    const wt = o.w ?? obs.map(() => 1);
    const ov = (r: Rect, b: Rect) => Math.max(0, Math.min(r.x1, b.x1) - Math.max(r.x0, b.x0)) * Math.max(0, Math.min(r.y1, b.y1) - Math.max(r.y0, b.y0));
    let best = Infinity;
    for (const p of cands) {
      const r: Rect = { x0: p.x - hw, x1: p.x + hw, y0: p.y - hh, y1: p.y + hh };
      const v = obs.reduce((a, b, i) => a + ov(r, b) * wt[i], 0) + p.c * 0.5;
      if (v < best) { best = v; out = { x: p.x, y: p.y, ok: false }; }
    }
    console.warn("ov solve: no clear spot for", key, "-> least overlap at", Math.round(out.x), Math.round(out.y));
  }
  SOLVED.set(key, out);
  return out;
};
/** a rect from a centre + half sizes */
export const rectC = (x: number, y: number, hw: number, hh: number): Rect => ({ x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh });

/** a fat 5-point star polygon (points string) of radius r */
export const starPts = (r: number, inner = 0.5) =>
  Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r; return `${(rr * Math.cos(a)).toFixed(2)},${(rr * Math.sin(a)).toFixed(2)}`; }).join(" ");

/** a world sphere's screen box (px @1080 x 1920; centre P, radius r m) unioned over frames [a, b] of one shot (a prop the label keeps clear of) */
export const worldRect = (P: V3, r: number, a: number, b: number, step = 4): Rect[] => {
  const id = shotAt(a).id;
  let R: Rect | null = null;
  for (let f = a; f <= b; f += step) {
    const B = camB(id, f), [x, y, d] = ndc(B, P);
    if (!(d > 0.05)) continue;
    const X = (x + 1) * 540, Y = (1 - y) * 960, rr = (r / visH(B, d)) * 1920;
    if (!isFinite(X + Y + rr) || rr > OW) continue;
    const q = { x0: X - rr, x1: X + rr, y0: Y - rr, y1: Y + rr };
    R = R ? { x0: Math.min(R.x0, q.x0), x1: Math.max(R.x1, q.x1), y0: Math.min(R.y0, q.y0), y1: Math.max(R.y1, q.y1) } : q;
  }
  return R ? [R] : [];
};

/** (QA A5) THE HANDLEBAR MUSTACHE outline (one closed SVG path, unit r = ~half its width, y down, centred on 0): two wide flat lobes
 *  pinched thin at the middle (no centre blob), their outer ends curling UP into round tips. Shared by the meme stickers + the GUYS! icon. */
export const stacheD = (r: number) => {
  const R = (x: number, y: number) => `${(x * r).toFixed(2)} ${(y * r).toFixed(2)}`, L = (x: number, y: number) => R(-x, y);
  return `M${R(0, -0.1)} C${R(0.2, -0.24)} ${R(0.55, -0.24)} ${R(0.74, -0.12)} C${R(0.84, -0.06)} ${R(0.9, -0.14)} ${R(0.92, -0.24)} `
    + `C${R(0.94, -0.34)} ${R(1.06, -0.36)} ${R(1.07, -0.25)} C${R(1.08, -0.08)} ${R(0.92, 0.12)} ${R(0.6, 0.18)} C${R(0.36, 0.22)} ${R(0.14, 0.16)} ${R(0, 0.06)} `
    + `C${L(0.14, 0.16)} ${L(0.36, 0.22)} ${L(0.6, 0.18)} C${L(0.92, 0.12)} ${L(1.08, -0.08)} ${L(1.07, -0.25)} C${L(1.06, -0.36)} ${L(0.94, -0.34)} ${L(0.92, -0.24)} `
    + `C${L(0.9, -0.14)} ${L(0.84, -0.06)} ${L(0.74, -0.12)} C${L(0.55, -0.24)} ${L(0.2, -0.24)} ${R(0, -0.1)} Z`;
};
/** the mustache colours: a warm mid-brown (never near-black) + a tan shine */
export const STACHE_COL = "#8a4a24", STACHE_HI = "#d29a62";
