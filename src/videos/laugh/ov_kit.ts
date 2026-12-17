// OWNER: agent b (overlays). Shared helpers for the 2D overlays (ov_labels / ov_bubbles / ov_stamp): ONE display face (Inter Display
// Black, installed), sizing by CAP height, DETERMINISTIC text widths from the font's own advance table (InterDisplay-Black.otf hmtx: a canvas
// measureText can run before the face is loaded and measure a fallback font: the placeholder's gauge plate overflowed that way), every word
// drawn with textLength = the table width (a box always fits its word), the shared name-tag boxes (the stamp keeps clear of them), a hash.
import React from "react";
import { headScr, clipAt as castClipAt } from "./cast";
import { shotAt, spyAt, FPS, CAP_OFF, camAt } from "./story";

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
  /** lowercase "x" (the "x30" stamp; approx. advance: agent b verifies against the font) */ x: 0.62,
};
/** the text's advance width (px) at font size `fs` (uppercase, plus the lowercase "x") */
export const textW = (text: string, fs: number) => [...text].reduce((a, c) => a + (EM[c] ?? EM[c.toUpperCase()] ?? 0.7), 0) * fs;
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

/** do two rects overlap (with a margin m px)? */
export const hits = (a: Rect, b: Rect, m = 0) => a.x0 < b.x1 + m && b.x0 < a.x1 + m && a.y0 < b.y1 + m && b.y0 < a.y1 + m;

// ---------------- FACE-SAFE LAYOUT (agent b): every label / bubble is placed ONCE per hold (static, settled) clear of every face ----------------
// The faces come from the cast contract headScr (1440 x 2560 px -> 1080 x 1920) for the SHOT camera, sampled over the label's whole window
// and unioned per character, so a bouncing laugh never reaches the label and the label never moves while it holds. The caption band and
// any extra rects (another label on screen at the same time) are obstacles too. Pure + memoised.

/** the face box margins (x head radius): hair / beanie / headphones above, the chin below */
const FACE_UP = 1.5, FACE_DN = 1.2, FACE_SIDE = 1.25, FACE_M = 10;
/** the caption band (1080 x 1920 px) while captions show (CAP_Y 0.9, ~72 px words + the halo) */
export const CAP_BAND: Rect = { x0: 0, x1: OW, y0: 0.855 * OH, y1: 0.95 * OH };
const FACES = new Map<string, Rect[]>();
/** the faces' boxes over frames [a, b] (inclusive; one shot): sitters always, the scientists in shots 2 + 3 while they peek */
export const facesOver = (a: number, b: number, step = 2): Rect[] => {
  const key = `${a}|${b}|${step}`;
  const hit = FACES.get(key);
  if (hit) return hit;
  const id = shotAt(a).id, by = new Map<string, Rect>();
  for (let f = a; f <= b; f += step) {
    const t = f / FPS;
    const whos: ("bean" | "pal" | "pip" | "sciA" | "sciB")[] = ["bean", "pal", "pip"];
    if ((id === 2 || id === 3) && spyAt(t).sci > 0) whos.push("sciA", "sciB");
    for (const w of whos) {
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
/** one face's box (unioned over [a, b]) */
export const faceOf = (who: "bean" | "pal" | "pip" | "sciA" | "sciB", a: number, b: number): [number, number, number] => {
  const id = shotAt(a).id, n = Math.max(1, Math.floor((b - a) / 2));
  let sx = 0, sy = 0, sr = 0;
  for (let i = 0; i <= n; i++) { const f = a + ((b - a) * i) / n, [x, y, r] = headScr(id, f / FPS, who); sx += x; sy += y; sr += r; }
  return [(sx / (n + 1)) * 0.75, (sy / (n + 1)) * 0.75, (sr / (n + 1)) * 0.75];
};
/** THE CLIPBOARD's centre on screen (1080 x 1920) at frame f, or null */
export const clipScr = (f: number): [number, number] | null => {
  const id = shotAt(f).id, P3 = castClipAt(id, f / FPS);
  if (!P3) return null;
  const c = camAt(id, f), F = norm(sub3(c.look, c.pos)), R = norm(cross3(F, [0, 1, 0])), U = cross3(R, F), v = sub3(P3, c.pos);
  const d = dot3(v, F), th = Math.tan((c.fov * Math.PI) / 360);
  if (d <= 0.01) return null;
  return [((dot3(v, R) / (d * th * (OW / OH))) + 1) * OW / 2, (1 - dot3(v, U) / (d * th)) * OH / 2];
};
type V3n = [number, number, number];
const sub3 = (a: V3n, b: V3n): V3n => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot3 = (a: V3n, b: V3n) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3n): V3n => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross3 = (a: V3n, b: V3n): V3n => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** are captions on at any frame of [a, b]? */
export const capsOver = (a: number, b: number) => b >= CAP_OFF[1] || a < CAP_OFF[0];

const SOLVED = new Map<string, { x: number; y: number; ok: boolean }>();
/** the nearest clear centre for a box (half sizes hw, hh) wanted at (cx, cy): clear of every obstacle (margin m), on screen below the
 *  watermark band (and below minY / above maxY); cost = |dy| x (up/down weight) + |dx| x 1.6. Memoised on `key` (one per label hold). */
export const solve = (key: string, cx: number, cy: number, hw: number, hh: number, obs: Rect[], o: { minY?: number; maxY?: number; m?: number; up?: number; down?: number; xw?: number; quiet?: boolean } = {}) => {
  const hit = SOLVED.get(key);
  if (hit) return hit;
  const m = o.m ?? 14, up = o.up ?? 1, down = o.down ?? 1, xw = o.xw ?? 1.6;
  const yLo = Math.max(TOP_Y * OH + hh, (o.minY ?? 0) + hh), yHi = Math.min(OH - OM - hh, (o.maxY ?? OH) - hh);
  let xLo = OM + hw, xHi = OW - OM - hw;
  if (xLo > xHi) xLo = xHi = OW / 2;
  const c0 = { x: clamp(cx, xLo, xHi), y: clamp(cy, yLo, yHi) };
  const cands: { x: number; y: number; c: number }[] = [];
  const DX = [0]; for (let a = 20; a <= OW / 2; a += 20) DX.push(-a, a);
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
  if (!out.ok && !o.quiet) console.warn("ov solve: no clear spot for", key);
  SOLVED.set(key, out);
  return out;
};
/** a rect from a centre + half sizes */
export const rectC = (x: number, y: number, hw: number, hh: number): Rect => ({ x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh });

/** a round heart path centred on (0, 0), width ~2s */
export const heartD = (s: number) =>
  `M0 ${s * 0.9} C${-s * 0.2} ${s * 0.72} ${-s * 1.05} ${s * 0.2} ${-s * 1.0} ${-s * 0.3} C${-s * 0.95} ${-s * 0.85} ${-s * 0.25} ${-s * 1.0} 0 ${-s * 0.5} ` +
  `C${s * 0.25} ${-s * 1.0} ${s * 0.95} ${-s * 0.85} ${s * 1.0} ${-s * 0.3} C${s * 1.05} ${s * 0.2} ${s * 0.2} ${s * 0.72} 0 ${s * 0.9} Z`;
/** a fat 5-point star polygon (points string) of radius r */
export const starPts = (r: number, inner = 0.5) =>
  Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r; return `${(rr * Math.cos(a)).toFixed(2)},${(rr * Math.sin(a)).toFixed(2)}`; }).join(" ");
