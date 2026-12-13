// OWNER: agent b (interior / props). HAND LETTERING for every in-world word of "Two Noses" (NEVER, 2 NOSES!, TRUTH, MAP, 2,300 YEARS AGO):
// centre-line stroke glyphs (cap height 1, baseline 0, y down), drawn with round caps so every word reads like a fat marker / brush, a
// tiny seeded wobble per letter (hand-made, deterministic), optional sticker outlines (ink + cream) and a rubber-STAMP mode (a distressed
// red imprint with a border). The SAME glyph set as the chalk slate (ov_prompt) + 2 3 0 Y G and the comma.
type G = CanvasRenderingContext2D;
/** [path (cap = 1, y down = +), advance width] */
export const GLYPH: Record<string, [string, number]> = {
  A: ["M0 0 L0.32 -1 L0.64 0 M0.12 -0.34 H0.52", 0.64],
  B: ["M0 0 V-1 H0.32 C0.76 -1 0.76 -0.54 0.32 -0.54 H0 M0.32 -0.54 C0.84 -0.54 0.84 0 0.32 0 H0", 0.64],
  C: ["M0.6 -0.84 C0.47 -1.06 0 -1.07 0 -0.5 C0 0.07 0.47 0.06 0.6 -0.16", 0.6],
  E: ["M0.56 -1 H0 V0 H0.56 M0 -0.52 H0.44", 0.56],
  G: ["M0.62 -0.84 C0.48 -1.06 0 -1.07 0 -0.5 C0 0.07 0.6 0.08 0.63 -0.4 H0.36", 0.64],
  H: ["M0 -1 V0 M0.6 -1 V0 M0 -0.52 H0.6", 0.6],
  M: ["M0 0 V-1 L0.38 -0.36 L0.76 -1 V0", 0.76],
  N: ["M0 0 V-1 L0.6 0 V-1", 0.6],
  O: ["M0.34 -1 C-0.1 -1 -0.1 0 0.34 0 C0.78 0 0.78 -1 0.34 -1 Z", 0.68],
  P: ["M0 0 V-1 H0.36 C0.86 -1 0.86 -0.47 0.36 -0.47 H0", 0.62],
  R: ["M0 0 V-1 H0.36 C0.86 -1 0.86 -0.47 0.36 -0.47 H0 M0.3 -0.47 L0.62 0", 0.62],
  S: ["M0.58 -0.86 C0.48 -1.04 0.04 -1.06 0.04 -0.76 C0.04 -0.46 0.6 -0.56 0.6 -0.24 C0.6 0.06 0.1 0.04 0 -0.14", 0.6],
  T: ["M0 -1 H0.64 M0.32 -1 V0", 0.64],
  U: ["M0 -1 V-0.34 C0 0.08 0.62 0.08 0.62 -0.34 V-1", 0.62],
  V: ["M0 -1 L0.32 0 L0.64 -1", 0.64],
  Y: ["M0 -1 L0.32 -0.48 L0.64 -1 M0.32 -0.48 V0", 0.64],
  "0": ["M0.3 -1 C-0.06 -1 -0.06 0 0.3 0 C0.66 0 0.66 -1 0.3 -1 Z", 0.6],
  "2": ["M0.03 -0.76 C0.08 -1.06 0.6 -1.08 0.6 -0.74 C0.6 -0.46 0.12 -0.3 0.02 0 H0.62", 0.62],
  "3": ["M0.04 -0.86 C0.16 -1.06 0.6 -1.04 0.58 -0.78 C0.56 -0.58 0.36 -0.54 0.24 -0.54 C0.4 -0.54 0.64 -0.48 0.62 -0.24 C0.6 0.06 0.1 0.06 0 -0.14", 0.62],
  ",": ["M0.1 -0.06 C0.12 0.06 0.08 0.16 -0.02 0.24", 0.12],
  "!": ["M0.06 -1 V-0.32 M0.06 -0.04 V0", 0.12],
  " ": ["", 0.32],
};
const P2D = new Map<string, Path2D>();
const path = (c: string) => { let p = P2D.get(c); if (!p) { p = new Path2D(GLYPH[c][0]); P2D.set(c, p); } return p; };
const jit = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 47.3) * 31871.519; return s - Math.floor(s) - 0.5; };

export type HandOpt = {
  /** stroke width as a fraction of the cap height */ sw?: number; /** letter gap (fraction of cap) */ gap?: number;
  /** horizontal condense (1 = none) */ kx?: number; /** max width (px): condenses further when needed */ maxW?: number;
  /** wobble seed + amount (deg / fraction of cap) */ seed?: number; wob?: number;
  /** sticker outlines: [colour, extra width px][] drawn under the letters, widest first */ under?: [string, number][];
};
/** the laid-out width (px) of a word at cap height `cap` */
export const handWidth = (s: string, cap: number, o: HandOpt = {}) => {
  const sw = (o.sw ?? 0.16) * cap, gap = (o.gap ?? 0.1) * cap;
  return s.split("").reduce((a, c) => a + GLYPH[c][1] * cap + (c === " " ? 0 : sw) + gap, 0) - gap;
};
/** one line of hand-lettered caps centred on cx, baseline y (px), in `col` */
export const handLine = (g: G, s: string, cx: number, y: number, cap: number, col: string, o: HandOpt = {}) => {
  const sw = (o.sw ?? 0.16) * cap, gap = (o.gap ?? 0.1) * cap, W = handWidth(s, cap, o);
  const kx = Math.min(o.kx ?? 1, o.maxW ? o.maxW / W : 1), seed = o.seed ?? 1, wob = o.wob ?? 1;
  const layers: [string, number][] = [...(o.under ?? []), [col, 0]];
  for (const [lc, extra] of layers) {
    let x = -W / 2;
    g.save(); g.translate(cx, y); g.scale(kx, 1);
    s.split("").forEach((c, i) => {
      const [d, w] = GLYPH[c], x0 = x + sw / 2; x += w * cap + (c === " " ? 0 : sw) + gap;
      if (!d) return;
      const r = (2.4 * wob * jit(i, seed) * Math.PI) / 180, dy = 0.03 * wob * cap * jit(i, seed + 3);
      g.save(); g.translate(x0 + (w * cap) / 2, dy - cap / 2); g.rotate(r); g.translate(-(w * cap) / 2, cap / 2); g.scale(cap, cap);
      g.lineWidth = (sw + extra / kx) / cap; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = lc; g.stroke(path(c));
      g.restore();
    });
    g.restore();
  }
};
/** a rounded-rect path */
export const rrp = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** deterministic pseudo-random 0..1 */
export const hrnd = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** a RUBBER-STAMP imprint (a rounded border + hand caps, distressed: ink-starved specks + a slightly heavier lower edge), drawn into its
 *  own canvas (w x h px) so the caller can composite it at any angle / alpha. Lines are centred; cap per line. */
export const stampCanvas = (lines: string[], w: number, h: number, col: string, seed: number, solid = false) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d")!;
  const bw = Math.round(h * 0.06), pad = bw * 1.6;
  g.strokeStyle = col; g.lineWidth = bw; g.lineJoin = "round";
  const r = h * 0.12; rrp(g, bw, bw, w - 2 * bw, h - 2 * bw, r); g.stroke();
  g.lineWidth = bw * 0.35; rrp(g, bw * 2.4, bw * 2.4, w - 4.8 * bw, h - 4.8 * bw, r * 0.6); g.stroke();
  const n = lines.length, inner = h - 2 * pad - bw * 2, cap = (inner / (n + (n - 1) * 0.3)) * 0.98;
  if (solid) { // a SOLID block stamp: the ink block, the letters knocked out (the paper shows through them)
    rrp(g, bw * 2.4, bw * 2.4, w - 4.8 * bw, h - 4.8 * bw, r * 0.6); g.fillStyle = col; g.fill();
    g.globalCompositeOperation = "destination-out";
  }
  lines.forEach((s, i) => handLine(g, s, w / 2, pad + bw + cap * (i + 1) + i * cap * 0.3, cap, solid ? "#000" : col, { sw: 0.2, gap: 0.1, maxW: w - 2 * pad - 2 * bw, seed: seed + i * 7, wob: 0.6 }));
  g.globalCompositeOperation = "source-over";
  // distress: ink-starved specks + a few dry streaks (destination-out)
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 900; i++) { const x = hrnd(i, seed) * w, y = hrnd(i, seed + 1) * h, rr = (0.4 + 2.6 * hrnd(i, seed + 2) ** 3) * (w / 600); g.globalAlpha = 0.35 + 0.65 * hrnd(i, seed + 3); g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 0.18; g.lineWidth = h * 0.012;
  for (let i = 0; i < 7; i++) { const y = hrnd(i, seed + 5) * h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + (hrnd(i, seed + 6) - 0.5) * h * 0.2); g.stroke(); }
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  return cv;
};
