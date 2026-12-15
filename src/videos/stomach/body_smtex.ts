// OWNER: agent b (interior). The painted Canvas2D pictures of "Stomach Eats Itself"'s gag machines (body.ts builds the meshes):
//   DynTex        a canvas texture that redraws ONLY when its content key changes (the tiles, dials, calendar pages, the burger fizz).
//   drawTile      ONE LINING TILE: a bubblegum-pink rounded square (soft bevel, a white glint, ink rim), its SLIME COAT (a smooth glossy
//                 translucent blue-green layer creeping in from the left with a soft wavy front, white gleams, a raised lower lip), the
//                 sweeping GLEAM band, THE BOING ripple ring, cartoon BITE notches (ink-rimmed scallops, glyph biteOut), CRACK lines, the
//                 FRESH tile's extra shine. Everything in tile units; quantised by the caller (tileKey).
//   bandBackTex   the band's backing: white grout + every slot a dark plum recess with a little dusty-rose brick showing (only seen
//                 where a tile is missing).
//   plateTex      a PLATE face: a sunny rim, a cream plate (glyph drawPlate shape), bold plum capitals HORIZONTALLY CONDENSED so the cap
//                 height is big (>= 6 % at phone size) while the plate stays in frame ("ACID", "STOMACH", "SLIME|SHIELD", "EVERY|3–5 DAYS").
//   hatchTex      the ceiling hatch door's underside (hazard stripes round a plum disc, rivets).
//   glareTex      the monitor's glass glare (two soft white diagonal streaks + a corner sheen, transparent).
//   screenTex     the monitor's dark screen (a soft blue vignette + faint scanlines: BEAN is drawn on it by cast).
//   pictoTex      the wordless hazard pictogram: a yellow rounded diamond with three round lime bubbles (props).
//   clockTex      a numberless wall clock face (props).
// Words drawn: ONLY "ACID", "STOMACH", "SLIME SHIELD", "EVERY 3–5 DAYS" and calendar numerals (glyph drawCalPage).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { SM_PAL } from "./story";
import { drawPlate, biteOut, drawSparkle } from "./glyph";

type G = CanvasRenderingContext2D;
const INK = SM_PAL.ink;
const FONT = "'Inter Display', 'Inter', 'Arial Black', Arial, sans-serif";
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (x: number) => Math.max(0, Math.min(1, x));

/** a canvas texture that redraws only when its key changes */
export class DynTex {
  cv: HTMLCanvasElement; g: G; tex: THREE.CanvasTexture; private key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h; this.g = this.cv.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampTex(this.tex);
  }
  draw(key: string, fn: (g: G) => void) {
    if (key === this.key) return;
    this.key = key; this.g.clearRect(0, 0, this.w, this.h); fn(this.g); this.tex.needsUpdate = true;
  }
}

/** bold capitals centred on (cx, cy) with CAP HEIGHT cap px, horizontally condensed (>= minCond) to fit maxW (then shrunk if needed) */
export const capsText = (g: G, text: string, cx: number, cy: number, cap: number, maxW: number, fill: string, minCond = 0.6, glow = 0) => {
  let px = cap / 0.73;
  g.save(); g.font = `900 ${px}px ${FONT}`;
  let tw = g.measureText(text).width, cond = Math.min(1, maxW / tw);
  if (cond < minCond) { px *= cond / minCond; cond = minCond; g.font = `900 ${px}px ${FONT}`; tw = g.measureText(text).width; }
  g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "alphabetic";
  if (glow > 0.01) { g.shadowColor = `rgba(255,214,120,${0.95 * cl(glow)})`; g.shadowBlur = cap * 0.35; }
  g.fillStyle = fill; g.fillText(text, 0, (px * 0.73) / 2);
  g.restore();
};

// ======================================== THE PLATES ========================================
/** a plate face (W x H px): a sunny rim + the cream plate (drawPlate, no text) + condensed capitals; capFrac = cap height / H per line */
export const drawPlateFace = (g: G, W: number, H: number, lines: string[], capFrac: number, o: { rim?: string; bg?: string; fg?: string; glow?: number; rimW?: number } = {}) => {
  const rim = o.rim ?? SM_PAL.plateRim, bg = o.bg ?? SM_PAL.plateBg, fg = o.fg ?? SM_PAL.plateInk, rw = o.rimW ?? Math.min(W, H) * 0.07;
  const lw = Math.max(4, Math.min(W, H) * 0.035);
  g.save(); g.lineJoin = "round";
  rr(g, lw / 2, lw / 2, W - lw, H - lw, Math.min(W, H) * 0.2); g.fillStyle = rim; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  drawPlate(g, "", W / 2, H / 2, W - 2 * rw, H - 2 * rw, bg, fg, 0);
  const n = lines.length, cap = H * capFrac, lead = cap * 1.36;
  lines.forEach((l, i) => capsText(g, l, W / 2, H / 2 + (i - (n - 1) / 2) * lead, cap, W - 2 * rw - W * 0.06, fg, 0.58, o.glow ?? 0));
  g.restore();
};
export const plateTex = (key: string, lines: string[], W: number, H: number, capFrac: number, o: { rim?: string; bg?: string; fg?: string; glow?: number; rimW?: number } = {}) =>
  clampTex(ctex(`smp_${key}`, W, H, (g) => drawPlateFace(g, W, H, lines, capFrac, o)));

// ======================================== THE TILES ========================================
export type TileDraw = {
  bites: number; biteK: number; crack: number; slime: number; fresh: boolean;
  /** gleam band centre in tile units across x (null = none) */ gleam: number | null;
  /** the boing ring: centre (tile units, y down) + radius (tile units) + strength 0..1 (null = none) */ ring: [number, number, number, number] | null;
  seed: number;
};
const BITE_AT: [number, number][] = [[0.86, 0.14], [0.14, 0.86], [0.16, 0.16]];
/** draw ONE TILE into a P x P canvas (the tile fills it minus a hair of margin) */
export const drawTile = (g: G, P: number, T: TileDraw) => {
  const m = P * 0.03, s = P - 2 * m, rad = s * 0.14, lw = Math.max(3, P * 0.03);
  g.save(); g.lineJoin = "round";
  // the tile body + bevel
  rr(g, m, m, s, s, rad); g.fillStyle = SM_PAL.tile; g.fill();
  g.save(); rr(g, m, m, s, s, rad); g.clip();
  const bv = g.createLinearGradient(m, m, m + s, m + s);
  bv.addColorStop(0, "rgba(255,235,245,0.55)"); bv.addColorStop(0.35, "rgba(255,255,255,0)"); bv.addColorStop(0.7, "rgba(224,112,152,0)"); bv.addColorStop(1, "rgba(200,80,130,0.55)");
  g.fillStyle = bv; g.fillRect(m, m, s, s);
  // a soft inner rounded panel (the "pillowy" face)
  rr(g, m + s * 0.12, m + s * 0.12, s * 0.76, s * 0.76, s * 0.12); g.fillStyle = "rgba(255,190,214,0.35)"; g.fill();
  // glint
  g.beginPath(); g.ellipse(m + s * 0.27, m + s * 0.22, s * 0.11, s * 0.05, -0.6, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.8)"; g.fill();
  g.beginPath(); g.arc(m + s * 0.42, m + s * 0.16, s * 0.025, 0, Math.PI * 2); g.fill();
  // THE SLIME COAT (creeps in from the left: a smooth wavy front)
  const sl = cl(T.slime);
  if (sl > 0.01) {
    const fx = m + s * sl * 1.08 - s * 0.04;
    const coat = () => {
      g.beginPath(); g.moveTo(m - 2, m - 2);
      const n = 8;
      for (let i = 0; i <= n; i++) { const y = m - 2 + ((s + 4) * i) / n, x = fx + (sl < 0.99 ? Math.sin(i * 1.3 + T.seed * 6) * s * 0.035 : s); g.lineTo(Math.min(P + 2, x), y); }
      g.lineTo(m - 2, P + 2); g.closePath();
    };
    coat();
    const cg = g.createLinearGradient(0, m, 0, m + s);
    cg.addColorStop(0, "rgba(130,240,226,0.78)"); cg.addColorStop(0.6, "rgba(90,216,200,0.74)"); cg.addColorStop(1, "rgba(42,154,154,0.82)");
    g.fillStyle = cg; g.fill();
    // the raised lip (a darker band along the bottom + a bright upper edge) + the front's soft ink edge
    g.save(); coat(); g.clip();
    g.fillStyle = "rgba(30,120,128,0.45)"; g.fillRect(m, m + s * 0.86, s, s * 0.14);
    g.fillStyle = "rgba(232,255,248,0.55)"; g.fillRect(m, m + s * 0.03, s, s * 0.05);
    // two soft glossy gleams
    g.globalAlpha = 0.85;
    g.beginPath(); g.ellipse(m + s * 0.3, m + s * 0.3, s * 0.2, s * 0.06, -0.75, 0, Math.PI * 2); g.fillStyle = SM_PAL.slimeHi; g.fill();
    g.beginPath(); g.ellipse(m + s * 0.68, m + s * 0.64, s * 0.09, s * 0.03, -0.75, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 1;
    // the sweeping GLEAM band (diagonal, bright)
    if (T.gleam !== null) {
      const gx = m + T.gleam * s;
      const gg = g.createLinearGradient(gx - s * 0.45, 0, gx + s * 0.45, 0);
      gg.addColorStop(0, "rgba(255,255,255,0)"); gg.addColorStop(0.5, "rgba(255,255,255,0.92)"); gg.addColorStop(1, "rgba(255,255,255,0)");
      g.save(); g.translate(gx, m + s / 2); g.transform(1, 0, -0.45, 1, 0, 0); g.translate(-gx, -(m + s / 2));
      g.fillStyle = gg; g.fillRect(gx - s * 0.45, m - s * 0.2, s * 0.9, s * 1.4); g.restore();
    }
    // THE BOING ripple ring
    if (T.ring) {
      const [rx, ry, rq, k] = T.ring;
      g.lineWidth = s * 0.07 * k; g.strokeStyle = `rgba(232,255,248,${0.95 * k})`;
      g.beginPath(); g.arc(m + rx * s, m + ry * s, rq * s, 0, Math.PI * 2); g.stroke();
      g.lineWidth = s * 0.035 * k; g.strokeStyle = `rgba(30,120,128,${0.7 * k})`;
      g.beginPath(); g.arc(m + rx * s, m + ry * s, rq * s + s * 0.06, 0, Math.PI * 2); g.stroke();
    }
    g.restore();
    if (sl < 0.99) { g.lineWidth = lw * 0.6; g.strokeStyle = "rgba(30,110,118,0.8)"; g.beginPath(); for (let i = 0; i <= 8; i++) { const y = m + (s * i) / 8, x = fx + Math.sin(i * 1.3 + T.seed * 6) * s * 0.035; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  }
  // the FRESH tile's extra shine
  if (T.fresh && sl < 0.5) drawSparkle(g, m + s * 0.74, m + s * 0.26, s * 0.13, 1);
  // CRACKS (ink zigzags growing from a corner)
  if (T.crack > 0.01) {
    g.lineCap = "round"; g.lineWidth = Math.max(3, P * 0.028); g.strokeStyle = INK;
    const paths: [number, number][][] = [
      [[0.08, 0.3], [0.3, 0.38], [0.42, 0.6], [0.66, 0.64], [0.78, 0.9]],
      [[0.42, 0.6], [0.36, 0.84], [0.44, 0.96]],
      [[0.66, 0.64], [0.88, 0.48], [0.96, 0.52]],
    ];
    paths.forEach((p, j) => {
      const k = cl(T.crack * 1.6 - j * 0.3);
      if (k <= 0) return;
      const n = (p.length - 1) * k;
      g.beginPath(); g.moveTo(m + p[0][0] * s, m + p[0][1] * s);
      for (let i = 1; i <= Math.ceil(n); i++) { const u = Math.min(1, n - (i - 1)), a = p[i - 1], b = p[i]; g.lineTo(m + (a[0] + (b[0] - a[0]) * u) * s, m + (a[1] + (b[1] - a[1]) * u) * s); }
      g.stroke();
    });
  }
  g.restore();
  // the ink rim
  rr(g, m, m, s, s, rad); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // BITES: an ink scallop rim, then the notch erased
  for (let b = 0; b < Math.min(3, T.bites); b++) {
    const k = b === T.bites - 1 ? cl(T.biteK || 1) : 1, [bx, by] = BITE_AT[b], R = s * 0.34, x = m + bx * s, y = m + by * s;
    if (k < 0.02) continue;
    g.save(); g.lineWidth = lw * 1.1; g.strokeStyle = INK;
    for (const [dx, dy] of [[-0.55, 0.15], [0, -0.1], [0.55, 0.15]]) { g.beginPath(); g.arc(x + dx * R, y + dy * R, R * 0.55 * k + lw * 0.5, 0, Math.PI * 2); g.stroke(); }
    g.restore();
    biteOut(g, x, y, R, k);
  }
};
export const tileKey = (T: TileDraw) => `${T.bites}|${Math.round(T.biteK * 8)}|${Math.round(T.crack * 10)}|${Math.round(T.slime * 24)}|${T.fresh ? 1 : 0}|${T.gleam === null ? "n" : Math.round(T.gleam * 12)}|${T.ring ? T.ring.map((v) => Math.round(v * 30)).join(",") : "n"}`;

/** the band backing (cols x rows slots): white grout, each slot a dark plum recess with a little brick showing */
export const bandBackTex = (cols: number, rows: number, px: number) => clampTex(ctex(`sm_bandback_${cols}x${rows}`, cols * px, rows * px, (g) => {
  g.fillStyle = SM_PAL.grout; g.fillRect(0, 0, cols * px, rows * px);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * px + px * 0.05, y = r * px + px * 0.05, s = px * 0.9;
    g.save(); rr(g, x, y, s, s, s * 0.12); g.clip();
    g.fillStyle = "#6a3050"; g.fillRect(x, y, s, s);
    // bricks (two courses peeking)
    const bh = s * 0.24;
    for (let k = 0; k < 5; k++) {
      const yy = y + s * 0.1 + k * (bh + s * 0.03), off = k % 2 ? s * 0.25 : 0;
      for (let j = -1; j < 3; j++) { rr(g, x + off + j * s * 0.5 + s * 0.02, yy, s * 0.46, bh, bh * 0.25); g.fillStyle = hs(c * 7 + k, r * 3 + j) > 0.5 ? SM_PAL.brick : "#c87a80"; g.fill(); }
    }
    // inner shadow (it is a recess)
    const sh = g.createLinearGradient(x, y, x, y + s); sh.addColorStop(0, "rgba(40,10,30,0.75)"); sh.addColorStop(0.35, "rgba(40,10,30,0.25)"); sh.addColorStop(1, "rgba(40,10,30,0.1)");
    g.fillStyle = sh; g.fillRect(x, y, s, s);
    g.restore();
    rr(g, x, y, s, s, s * 0.12); g.lineWidth = Math.max(3, px * 0.025); g.strokeStyle = INK; g.stroke();
  }
}));

// ======================================== THE HATCH, THE MONITOR ========================================
export const hatchTex = () => clampTex(ctex("sm_hatch", 512, 512, (g) => {
  const c = 256, R = 250;
  g.save(); g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.clip();
  for (let i = -12; i < 12; i++) { g.save(); g.translate(c, c); g.rotate(-Math.PI / 4); g.fillStyle = i % 2 ? SM_PAL.hazard : SM_PAL.hazardDk; g.fillRect(i * 44, -400, 44, 800); g.restore(); }
  g.beginPath(); g.arc(c, c, R * 0.7, 0, Math.PI * 2); g.fillStyle = SM_PAL.trim; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; g.beginPath(); g.arc(c + Math.cos(a) * R * 0.58, c + Math.sin(a) * R * 0.58, 10, 0, Math.PI * 2); g.fillStyle = SM_PAL.rivet; g.fill(); }
  g.restore();
  g.beginPath(); g.arc(c, c, R - 6, 0, Math.PI * 2); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
}));
export const screenTex = () => clampTex(ctex("sm_screen", 512, 360, (g) => {
  const gr = g.createRadialGradient(256, 170, 20, 256, 180, 320); gr.addColorStop(0, "#3a5a7a"); gr.addColorStop(1, SM_PAL.screen);
  g.fillStyle = gr; g.fillRect(0, 0, 512, 360);
  g.fillStyle = "rgba(255,255,255,0.04)"; for (let y = 0; y < 360; y += 6) g.fillRect(0, y, 512, 2);
}));
export const glareTex = () => clampTex(ctex("sm_glare", 512, 360, (g) => {
  g.save(); g.translate(256, 180); g.rotate(-0.5);
  const s = (x: number, w: number, a: number) => { const gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - w, -400, 2 * w, 800); };
  s(-150, 40, 0.3); s(-90, 14, 0.24); s(170, 26, 0.14);
  g.restore();
  const v = g.createRadialGradient(256, 180, 120, 256, 180, 320); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(10,20,40,0.35)");
  g.fillStyle = v; g.fillRect(0, 0, 512, 360);
}));

// ======================================== PROPS ========================================
export const pictoTex = () => clampTex(ctex("sm_picto", 512, 512, (g) => {
  g.save(); g.translate(256, 256); g.rotate(Math.PI / 4);
  rr(g, -165, -165, 330, 330, 50); g.fillStyle = SM_PAL.hazard; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  rr(g, -140, -140, 280, 280, 36); g.lineWidth = 8; g.stroke();
  g.restore();
  for (const [x, y, r] of [[210, 300, 52], [300, 250, 38], [260, 175, 26]] as [number, number, number][]) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.acid; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.2, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  }
  g.fillStyle = SM_PAL.acidDk; rr(g, 150, 350, 212, 26, 13); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
}));
export const clockTex = () => clampTex(ctex("sm_clock", 512, 512, (g) => {
  g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.fillStyle = SM_PAL.lampShade; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(256, 256, 206, 0, Math.PI * 2); g.fillStyle = SM_PAL.gaugeFace; g.fill(); g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, q = i % 3 ? 14 : 22; g.beginPath(); g.arc(256 + Math.cos(a) * 172, 256 + Math.sin(a) * 172, q * 0.5, 0, Math.PI * 2); g.fillStyle = i % 3 ? SM_PAL.rivet : SM_PAL.tileDk; g.fill(); }
  g.lineCap = "round"; g.strokeStyle = INK;
  g.lineWidth = 18; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + 90, 256 - 60); g.stroke();
  g.lineWidth = 12; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 - 40, 256 - 140); g.stroke();
  g.beginPath(); g.arc(256, 256, 18, 0, Math.PI * 2); g.fillStyle = SM_PAL.brass; g.fill(); g.lineWidth = 6; g.stroke();
}));
export const checkTex = (key: string, n: number, a: string, b: string) => ctex(`sm_check_${key}`, 512, 512, (g) => {
  g.fillStyle = b; g.fillRect(0, 0, 512, 512);
  const s = 512 / n;
  g.globalAlpha = 0.62; g.fillStyle = a;
  for (let i = 0; i < n; i++) { if (i % 2 === 0) { g.fillRect(i * s, 0, s, 512); g.fillRect(0, i * s, 512, s); } }
  g.globalAlpha = 1; g.fillStyle = a;
  for (let i = 0; i < n; i += 2) for (let j = 0; j < n; j += 2) g.fillRect(i * s, j * s, s, s);
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3;
  for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(i * s + s / 2, 0); g.lineTo(i * s + s / 2, 512); g.stroke(); }
});
export const wickerTex = () => ctex("sm_wicker", 256, 256, (g) => {
  g.fillStyle = SM_PAL.basketDk; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const o = (x + y) % 2;
    rr(g, x * 32 + (o ? 3 : 8), y * 32 + (o ? 8 : 3), o ? 26 : 16, o ? 16 : 26, 7); g.fillStyle = o ? SM_PAL.basket : "#d8a060"; g.fill();
  }
});
