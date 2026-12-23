// OWNER: lead. THE DIGITS: one chunky square seven-segment face for every clock, cloud, star and ship in the film. A "1" is a wide double block at its own width (no ghost gap), so 11:11 always reads as four even strokes round two square dots.
// Pure geometry (cells of rectangles, y down, height 1), painted on canvases or built as boxes. Never mirrored.
export type R4 = [number, number, number, number];
const SEG: Record<string, string> = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg" };
/** a time as rectangles: thickness t, digit width W, all in units of the height; returns the parts (which character, the segment) + the total width */
export const layTime = (s: string, t = 0.235, W = 0.62, gap = 0.17): { r: R4; i: number; seg: string }[] & { w: number } => {
  const out: { r: R4; i: number; seg: string }[] = []; let x = 0; const g = 0.026;   // (g = the hair of a gap between two segments)
  [...s].forEach((c, i) => {
    if (i) x += gap; if (c === ":") { const d = t * 0.98; out.push({ r: [x, 0.27 - d / 2, x + d, 0.27 + d / 2], i, seg: ":" }, { r: [x, 0.73 - d / 2, x + d, 0.73 + d / 2], i, seg: ":" }); x += d; return; }
    const one = c === "1", w = one ? t : W, x1 = x + w, h = 0.5, R: Record<string, R4> = { a: [x, 0, x1, t], d: [x, 1 - t, x1, 1], g: [x, h - t / 2, x1, h + t / 2], f: [x, 0, x + t, h - g], e: [x, h + g, x + t, 1], b: [x1 - t, 0, x1, h - g], c: [x1 - t, h + g, x1, 1] };
    const S = SEG[c] ?? ""; if (one) { out.push({ r: R.b, i, seg: "b" }, { r: R.c, i, seg: "c" }); x = x1; return; }
    for (const q of S) { let r = [...R[q]] as R4; if (q === "b" || q === "c") { if (q === "b" && !S.includes("c")) r = [r[0], r[1], r[2], h]; if (q === "c" && !S.includes("b")) r = [r[0], h, r[2], r[3]]; } out.push({ r, i, seg: q }); } x = x1;
  });
  return Object.assign(out, { w: x });
};
/** paint a time centred on (cx, cy): h = the height, at most w wide */
export const drawTime = (g: CanvasRenderingContext2D, s: string, cx: number, cy: number, o: { h: number; w?: number; on: string; ink?: string; inkW?: number; hi?: string }) => {
  const L = layTime(s), k = Math.min(o.h, (o.w ?? 1e9) / L.w), x0 = cx - (L.w * k) / 2, y0 = cy - k / 2, box = (e: number, col: string) => { g.fillStyle = col; for (const { r } of L) { const rr = Math.max(0.5, 0.035 * k); g.beginPath(); g.roundRect(x0 + r[0] * k - e, y0 + r[1] * k - e, (r[2] - r[0]) * k + 2 * e, (r[3] - r[1]) * k + 2 * e, rr + e * 0.6); g.fill(); } };
  if (o.ink) box(o.inkW ?? 0.05 * k, o.ink); box(0, o.on); if (o.hi) { g.fillStyle = o.hi; for (const { r, seg } of L) if ("abf:".includes(seg)) { g.beginPath(); g.roundRect(x0 + r[0] * k + 0.035 * k, y0 + r[1] * k + 0.035 * k, (r[2] - r[0]) * k - 0.07 * k, 0.035 * k, 0.015 * k); g.fill(); } }
};
