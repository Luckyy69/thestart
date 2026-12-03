// OWNER: cast + fx. "Shower Star" effect drawings (Canvas2D, drawn into fx cards by fx.ts; every drawing is centred in its
// canvas and stays inside it, so a card never shows a cut edge):
//   pixelText / fxBanner   the arcade "CHEAT CODE ACTIVATED" banner (a 5x7 pixel font, neon frame, scanlines, the
//                          up-up-down-down button row) + the "+100 SINGING" pixel pop
//   fxWave                 the VOICE: a glowing cyan crescent wave-front (+ a riding note), drawn bulging toward +x
//   fxRipple               a hit on the tiles: concentric glossy rings + a star glint (v 0..1 = age)
//   fxBead                 one glowing bead of the ECHO RIBBON (the ribbon = many beads along a 3D path: one look for the
//                          bathroom + the studio)
//   fxSideRings            the BASS: "((  ))" arcs on both sides of a gap (the face stays clear)
//   fxFloorRing            the BASS ring on the floor plane (a flat card)
//   fxStar / fxSparkle     4-point sparkle stars (frame-pair twinkle)
//   fxSoapBubble           an iridescent shampoo bubble
//   fxWord                 a comic sound word (CRACK!, LA LA LAAA!, ECHO!) on an optional jagged burst
//   fxGlory                the diva's stage glory: a hot halo + light rays (two drawings)
//   fxShards / fxPuffs     the broken note's shards + a dust puff; steam puffs
//   fxShake                little rattle marks ")  (" either side of a wobbling thing
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, rnd, local, alpha, starPts, puffPts, letter, vgrad, FONT } from "./fx_draw";
import { ECHO_PAL, NOTE_PAL } from "./story";

const WHITE = "#ffffff";
// ---------------- the pixel font (5 x 7) ----------------
const GLYPH: Record<string, string> = {
  A: "01110100011000111111100011000110001", C: "01111100001000010000100001000001111", D: "11110100011000110001100011000111110",
  E: "11111100001000011110100001000011111", G: "01111100001000010111100011000101111", H: "10001100011000111111100011000110001",
  I: "11111001000010000100001000010011111", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110",
  S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", V: "10001100011000110001100010101000100",
  "0": "01110100111010110101101011100101110", "1": "00100011000010000100001000010001110", "+": "00000001000010011111001000010000000",
  "!": "00100001000010000100001000000000100", " ": "00000000000000000000000000000000000",
};
const PX_ASPECT = 0.72;
/** width of a pixel-font string (cell height ch) */
export const pixelW = (s: string, ch: number) => s.length * 6 * ch * PX_ASPECT - ch * PX_ASPECT;
/** a pixel-font string centred at (cx, cy): a hard drop shadow, the lit cells (a top-lit gradient), a dark cell outline */
export const pixelText = (g: CanvasRenderingContext2D, s: string, cx: number, cy: number, ch: number, top: string, bot: string, shadow = "#000000") => {
  const cw = ch * PX_ASPECT, W0 = pixelW(s, ch), x0 = cx - W0 / 2, y0 = cy - 3.5 * ch;
  const cells: [number, number][] = [];
  for (let i = 0; i < s.length; i++) { const gl = GLYPH[s[i]] ?? GLYPH[" "]; for (let k = 0; k < 35; k++) if (gl[k] === "1") cells.push([x0 + (i * 6 + (k % 5)) * cw, y0 + Math.floor(k / 5) * ch]); }
  g.fillStyle = shadow; for (const [x, y] of cells) g.fillRect(x + ch * 0.32, y + ch * 0.32, cw + 0.5, ch + 0.5);
  const gr = g.createLinearGradient(0, y0, 0, y0 + 7 * ch); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; for (const [x, y] of cells) g.fillRect(x, y, cw + 0.5, ch + 0.5);
  g.fillStyle = "rgba(255,255,255,0.55)"; for (const [x, y] of cells) g.fillRect(x + cw * 0.12, y + ch * 0.1, cw * 0.3, ch * 0.22);
};
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
/** THE ARCADE BANNER (canvas 1024 x 440): "CHEAT CODE" / "ACTIVATED" + the button row; ph = the two-drawing sparkle phase */
export const fxBanner = (p: Pen, ph: number) => {
  const g = p.g, W = 1024, H = 440;
  // the outer neon glow + the panel
  g.save(); g.shadowColor = "#ff3ad8"; g.shadowBlur = 26; rr(g, 22, 18, W - 44, H - 36, 34); g.fillStyle = "#170c30"; g.fill(); g.restore();
  rr(g, 22, 18, W - 44, H - 36, 34); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  rr(g, 34, 30, W - 68, H - 60, 26); g.lineWidth = 7; g.strokeStyle = "#ff4ad8"; g.stroke();
  rr(g, 46, 42, W - 92, H - 84, 20); g.lineWidth = 3; g.strokeStyle = "#5af0ff"; g.stroke();
  // scanlines
  g.save(); rr(g, 46, 42, W - 92, H - 84, 20); g.clip(); g.fillStyle = "rgba(120,80,255,0.08)"; for (let y = 44; y < H - 40; y += 8) g.fillRect(46, y, W - 92, 3); g.restore();
  pixelText(g, "CHEAT CODE", W / 2, 118, 19.6, "#f4ff7a", "#5aff4a", "#0a3a10");
  pixelText(g, "ACTIVATED", W / 2, 262, 19.6, "#ffffff", "#5af0ff", "#10306a");
  // the button row: up up down down left right left right (icons only)
  const icons: number[] = [-Math.PI / 2, -Math.PI / 2, Math.PI / 2, Math.PI / 2, Math.PI, 0, Math.PI, 0];
  icons.forEach((a, i) => {
    const x = W / 2 - 3.5 * 52 - 60 + i * 52, y = 362;
    g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(16, 0); g.lineTo(-10, -14); g.lineTo(-10, 14); g.closePath(); g.fillStyle = "#ffd23a"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.restore();
  });
  for (const [x, c] of [[W / 2 + 3.5 * 52 - 10, "#ff4a5a"], [W / 2 + 3.5 * 52 + 38, "#4aff8a"]] as const) { g.beginPath(); g.arc(x, 362, 17, 0, Math.PI * 2); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  // pixel sparkles at the corners (two drawings)
  const sp = (x: number, y: number, s: number) => { g.fillStyle = "#ffffff"; g.fillRect(x - s / 2, y - s * 1.5, s, s * 3); g.fillRect(x - s * 1.5, y - s / 2, s * 3, s); };
  if (ph) { sp(70, 66, 9); sp(W - 70, H - 64, 9); } else { sp(W - 72, 64, 9); sp(72, H - 66, 9); }
};
/** "+100" / "SINGING" pixel pop (canvas 512 x 320) */
export const fxPlus = (p: Pen) => {
  const g = p.g;
  // a dark neon-rimmed plate (like the banner) so the gold pixels read over the suds + the curtain print (QA A#13)
  g.save(); g.shadowColor = "#ffb21a"; g.shadowBlur = 16; rr(g, 30, 20, 452, 280, 30); g.fillStyle = "rgba(23,12,48,0.92)"; g.fill(); g.restore();
  rr(g, 30, 20, 452, 280, 30); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  rr(g, 40, 30, 432, 260, 22); g.lineWidth = 5; g.strokeStyle = "#ffc23a"; g.stroke();
  pixelText(g, "+100", 256, 112, 16.5, "#fff7a0", "#ffb21a", "#5a2a00");
  pixelText(g, "SINGING", 256, 228, 11.5, "#ffffff", "#ffd23a", "#5a2a00");
};

// ---------------- the voice ----------------
/** THE VOICE WAVE (canvas 256 x 256): a FAT glowing crescent wave-front bulging toward +x (ink-rimmed so it reads on the pale
 *  tiles), a bright halo, two thinner echo arcs behind it; head = the leading copy (a hot white core + a riding sparkle) */
export const fxWave = (p: Pen, k = 1, head = true) => {
  const g = p.g, c = 128;
  const gr = g.createRadialGradient(c + 24, c, 6, c + 24, c, 124); gr.addColorStop(0, rgba(head ? WHITE : ECHO_PAL.wave, 0.85 * k)); gr.addColorStop(0.45, rgba(ECHO_PAL.wave, 0.5 * k)); gr.addColorStop(1, rgba(ECHO_PAL.wave, 0));
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.lineCap = "round";
  for (const [r, w, a] of [[104, 34, 1], [76, 16, 0.8], [52, 10, 0.6]] as const) {
    g.beginPath(); g.arc(c - r + 44, c, r, -1.0, 1.0);
    g.strokeStyle = rgba("#123a6a", 0.9 * a * k); g.lineWidth = w + 10; g.stroke();
    g.strokeStyle = rgba("#38c8ff", a * k); g.lineWidth = w; g.stroke();
    g.strokeStyle = rgba(WHITE, a * k); g.lineWidth = w * (head ? 0.5 : 0.35); g.stroke();
  }
  if (head) { g.save(); g.translate(c + 44, c); g.fillStyle = rgba(WHITE, k); star4(g, 0, 0, 30, 0.2); g.restore(); }
};
/** a hit on the tiles (canvas 256 x 256): v 0..1 the age: rings expand + fade, a star glint at the start */
export const fxRipple = (p: Pen, v: number) => {
  const g = p.g, c = 128;
  for (let i = 0; i < 3; i++) {
    const u = Math.max(0, v * 1.25 - i * 0.18); if (u <= 0 || u >= 1) continue;
    const r = 18 + 100 * u, a = (1 - u) * (1 - u);
    g.beginPath(); g.ellipse(c, c, r, r * 0.92, 0, 0, Math.PI * 2);
    g.strokeStyle = rgba(ECHO_PAL.wave, 0.9 * a); g.lineWidth = 12 * (1 - u) + 3; g.stroke();
    g.strokeStyle = rgba(WHITE, a); g.lineWidth = 4 * (1 - u) + 1; g.stroke();
  }
  if (v < 0.5) { const s = 1 - v * 2; g.save(); g.translate(c, c); g.fillStyle = rgba(WHITE, s); star4(g, 0, 0, 70 * s + 10, 0.18); g.restore(); }
};
const star4 = (g: CanvasRenderingContext2D, x: number, y: number, r: number, inner = 0.22) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 4, rr2 = i % 2 ? r * inner : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); };
/** a ribbon BEAD (canvas 64 x 64): a soft glowing disc with a bright core; hot 0..1 = the travelling shimmer */
export const fxBead = (p: Pen, col: string, hot: number) => {
  const g = p.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 31);
  gr.addColorStop(0, rgba(WHITE, 0.95)); gr.addColorStop(0.28 - 0.1 * hot, rgba(mixHex(col, WHITE, 0.4 + 0.5 * hot), 0.85)); gr.addColorStop(0.62, rgba(col, 0.42)); gr.addColorStop(1, rgba(col, 0));
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
};
const mixHex = (a: string, b: string, k: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const m = (s: number) => Math.round(((A >> s) & 255) * (1 - k) + ((B >> s) & 255) * k); return `#${((m(16) << 16) | (m(8) << 8) | m(0)).toString(16).padStart(6, "0")}`; };

// ---------------- the bass ----------------
/** THE BASS "((  ))" (canvas 512 x 512): concentric arcs either side of a clear centre (radius in canvas units), fading with v */
export const fxSideRings = (p: Pen, v: number, col: string) => {
  const g = p.g, c = 256; g.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    const u = Math.min(1, Math.max(0, v - i * 0.16) / 0.84); if (u <= 0) continue;
    const r = 150 + 96 * u, a = 1 - u * u, w = 30 * (1 - 0.5 * u);
    for (const sd of [-1, 1]) {
      const a0 = sd > 0 ? -0.62 : Math.PI - 0.62, a1 = a0 + 1.24;
      g.beginPath(); g.arc(c, c, r, a0, a1); g.strokeStyle = rgba("#10204a", 0.7 * a); g.lineWidth = w + 10; g.stroke();
      g.beginPath(); g.arc(c, c, r, a0, a1); g.strokeStyle = rgba(col, a); g.lineWidth = w; g.stroke();
      g.beginPath(); g.arc(c, c, r - w * 0.15, a0 + 0.1, a1 - 0.1); g.strokeStyle = rgba(WHITE, 0.8 * a); g.lineWidth = w * 0.25; g.stroke();
    }
  }
};
/** the BASS ring on the floor / tub plane (canvas 512 x 512, a flat card): a fat ring + an inner thin one */
export const fxFloorRing = (p: Pen, v: number, col: string) => {
  const g = p.g, a = (1 - v) * (1 - v);
  for (const [r, w, k] of [[220, 34, 1], [170, 12, 0.6]] as const) {
    g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.strokeStyle = rgba(col, a * k); g.lineWidth = w; g.stroke();
    g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.strokeStyle = rgba(WHITE, 0.7 * a * k); g.lineWidth = w * 0.25; g.stroke();
  }
};

// ---------------- sparkles, bubbles, words ----------------
/** a big 4-point sparkle (canvas 256 x 256), ink-rimmed, with a glow; tw = the two-drawing twinkle (0/1) */
export const fxStar = (p: Pen, col: string, tw: number) => {
  const g = p.g, r = tw ? 112 : 86;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 126); gr.addColorStop(0, rgba(col, 0.6)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  local(p, 128, 128, tw ? 0.12 : -0.05, () => { p.poly(starPts(0, 0, r, 4, 0.2), col, 8); p.poly(starPts(0, 0, r * 0.5, 4, 0.3, -Math.PI / 4), WHITE, 0); });
  p.dot(128, 128, 12, WHITE);
};
/** an iridescent soap bubble (canvas 128 x 128) */
export const fxSoapBubble = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(54, 50, 6, 64, 64, 60);
  gr.addColorStop(0, "rgba(255,255,255,0.05)"); gr.addColorStop(0.75, "rgba(190,230,255,0.25)"); gr.addColorStop(0.9, "rgba(255,180,240,0.6)"); gr.addColorStop(1, "rgba(150,220,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 58, 0, Math.PI * 2); g.fill();
  g.lineWidth = 3.5; g.strokeStyle = "rgba(60,80,120,0.6)"; g.beginPath(); g.arc(64, 64, 55, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(44, 40, 12, 7, -0.6, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(84, 86, 4, 0, Math.PI * 2); g.fill();
};
/** a comic SOUND WORD (canvas 1024 x 384): a jagged burst behind (optional), the word in a gradient with a fat ink rim */
export const fxWord = (p: Pen, word: string, cols: [string, string], o: { burst?: string; tilt?: number; ph?: number; size?: number; seed?: number } = {}) => {
  const ph = o.ph ?? 0;
  if (o.burst) { const pts = starPts(512, 192, 440, 14, 0.78, -Math.PI / 2 + ph * 0.1).map(([x, y]) => [512 + (x - 512), 192 + (y - 192) * 0.42] as P2); p.poly(pts, o.burst, 12); }
  local(p, 512, 192, (o.tilt ?? -0.06) + (ph ? 0.02 : -0.02), () => letter(p, word, 0, 0, o.size ?? 190, vgrad(p, -95, 95, cols), (o.size ?? 190) * 0.15, (o.size ?? 190) * 0.05, 960, FONT));
};
/** THE DIVA's stage glory (canvas 512 x 512): a hot halo + 12 light rays (two drawings: the rays step half a gap) */
export const fxGlory = (p: Pen, ph: number) => {
  const g = p.g, c = 256;
  const gr = g.createRadialGradient(c, c, 10, c, c, 250); gr.addColorStop(0, "rgba(255,250,220,0.95)"); gr.addColorStop(0.35, "rgba(255,210,120,0.6)"); gr.addColorStop(0.7, "rgba(255,90,200,0.22)"); gr.addColorStop(1, "rgba(255,90,200,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + (ph ? Math.PI / 12 : 0), w = 0.09;
    g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a - w) * 250, c + Math.sin(a - w) * 250); g.lineTo(c + Math.cos(a + w) * 250, c + Math.sin(a + w) * 250); g.closePath();
    const rg = g.createRadialGradient(c, c, 40, c, c, 250); rg.addColorStop(0, "rgba(255,255,230,0.55)"); rg.addColorStop(1, "rgba(255,200,240,0)"); g.fillStyle = rg; g.fill();
  }
};
/** the broken note's shards (canvas 256 x 256): v 0..1 they fly out + down and fade; plus a little dust puff */
export const fxShards = (p: Pen, v: number) => {
  // (QA-B B#13) a real SHATTER: 14 inked shards burst UP + outward, then drop; a dust ring spreads on the floor; a white impact star
  const g = p.g, fade = v < 0.6 ? 1 : 1 - (v - 0.6) / 0.4;
  alpha(p, fade, () => {
    g.save(); g.lineWidth = 6; g.strokeStyle = rgba(WHITE, 0.85 * (1 - v)); g.beginPath(); g.ellipse(128, 214, 30 + 86 * v, 8 + 20 * v, 0, 0, Math.PI * 2); g.stroke(); g.restore();
    p.poly(puffPts(128, 206, 50 + 46 * v, 20 + 12 * v, 7, 5), rgba("#e8e4f0", 0.55 * (1 - v)), 0);
    if (v < 0.3) p.poly(starPts(128, 196, 60 * (1 - v / 0.3), 8, 0.35), rgba(WHITE, 0.95), 0);
    for (let i = 0; i < 14; i++) {
      const a = Math.PI + 0.12 + (i / 13) * (Math.PI - 0.24), d = 24 + 104 * v * (0.6 + 0.6 * rnd(3, i)), x = 128 + Math.cos(a) * d;
      const y = 196 + Math.sin(a) * d * (1.1 - 1.1 * v) + 26 * v * v, sc = 1.1 + 0.6 * rnd(5, i);
      local(p, x, y, i * 0.9 + v * 7 * (rnd(7, i) - 0.5), () => p.poly([[-14 * sc, -9 * sc], [16 * sc, -4 * sc], [3 * sc, 14 * sc]], i % 2 ? NOTE_PAL.broken : "#c8c6e0", 4));
    }
  });
};
/** a soft steam puff (canvas 256 x 256) */
export const fxSteamPuff = (p: Pen, a: number, seed: number) => alpha(p, a, () => { p.poly(puffPts(128, 128, 100, 80, 8, seed), rgba(WHITE, 0.75), 0); p.poly(puffPts(118, 118, 62, 50, 7, seed + 3), rgba(WHITE, 0.6), 0); });
/** rattle marks ")  (" either side of a wobbling thing (canvas 256 x 128): ph = the two drawings */
export const fxShake = (p: Pen, ph: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 128 + sd * (70 + 20 * i + (ph ? 6 : 0)), pts: P2[] = [];
    for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([x + sd * 14 * Math.sin(u * Math.PI), 34 + 60 * u]); }
    p.stroke(pts, 9, INK); p.stroke(pts, 4, "#ffffff");
  }
};
