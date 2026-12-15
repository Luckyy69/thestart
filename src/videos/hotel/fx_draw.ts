// OWNER: props/fx agent. Canvas2D EFFECT drawings for "Off and On Again" (Pen style: plum ink rims, flat comic colours,
// white halos on lettering). Every drawing is a pure function of its arguments (seeded, no Math.random), so a card key
// that encodes the arguments is a valid cache key.
//   shared  letter / shaky lettering, fxImpact (bursts), fxLines (action lines), fxSpark, fxWord, fxRing, fxPuff, fxCheck
//   hook    fxZ, fxBubble (the snot bubble), fxPop, fxXray (the portal 0 face, 2048: the thigh squashing the cable)
//   line    fxTumble (tumbleweed), fxNote (nonsense paper notes), fxSlip (raining paper), fxElec (electric sparks),
//           fxSpeed (stampede speed lines), fxSmoke, fxDustRing
//   peak    fxPins (the "PINS & NEEDLES!" lettering), fxNeedle, fxPin, fxQEx ("?!"), fxXray2 (the portal 1 face, 2048)
//   it      fxStamp ("✓" stamp), fxSteam
//   button  fxLed, fxNoteMusic (♪), fxReady ("✓ READY"), fxWiggle (motion lines)
import { Pen, INK } from "../bridge/toon";

export type P2 = [number, number];
export const WHITE = "#ffffff";
const rad = (d: number) => (d * Math.PI) / 180;
export const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${cl01(a)})`; };
export const qbez = (a: P2, c: P2, b: P2, n = 12): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); }
  return out;
};
export const local = (p: Pen, x: number, y: number, a: number, fn: () => void, k = 1, ky = k) => { const g = p.g; g.save(); g.translate(x, y); g.rotate(a); if (k !== 1 || ky !== 1) g.scale(k, ky); fn(); g.restore(); };
export const alpha = (p: Pen, a: number, fn: () => void) => { const g = p.g; g.save(); g.globalAlpha *= cl01(a); fn(); g.restore(); };
export const glow = (p: Pen, x0: number, y0: number, r: number, col: string, a: number, mid = 0) => {
  if (a <= 0.005 || r <= 0) return;
  const g = p.g, gr = g.createRadialGradient(x0, y0, 0, x0, y0, r);
  gr.addColorStop(0, rgba(col, a)); if (mid) gr.addColorStop(mid, rgba(col, a * 0.55)); gr.addColorStop(1, rgba(col, 0));
  g.fillStyle = gr; g.beginPath(); g.arc(x0, y0, r, 0, Math.PI * 2); g.fill();
};
export const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 6): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]] as const)
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};
export const starPts = (cx: number, cy: number, r: number, n = 5, inner = 0.45, rot = -Math.PI / 2, seed = -1, jag = 0): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i / (n * 2)) * Math.PI * 2, j = seed >= 0 ? 1 + jag * (rnd(seed, i) - 0.5) : 1, rr = (i % 2 ? r * inner : r) * j;
    out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return out;
};
export const puffPts = (cx: number, cy: number, rx: number, ry: number, bumps: number, seed: number, bulge = 1.14): P2[] => {
  const ring: P2[] = [];
  for (let i = 0; i < bumps; i++) {
    const a0 = (i / bumps) * Math.PI * 2, a1 = ((i + 1) / bumps) * Math.PI * 2, r0 = 0.9 + 0.08 * rnd(seed, i), r1 = 0.9 + 0.08 * rnd(seed, (i + 1) % bumps);
    const P0: P2 = [cx + Math.cos(a0) * rx * r0, cy + Math.sin(a0) * ry * r0], P1: P2 = [cx + Math.cos(a1) * rx * r1, cy + Math.sin(a1) * ry * r1];
    const am = (a0 + a1) / 2, C: P2 = [cx + Math.cos(am) * rx * bulge, cy + Math.sin(am) * ry * bulge];
    ring.push(...qbez(P0, C, P1, 6).slice(0, -1));
  }
  return ring;
};
export const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
export const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
/** bold comic lettering: white halo + ink rim + fill (fill may be a gradient) */
export const letter = (p: Pen, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, ink = size * 0.16, halo = 0, maxW?: number, font = FONT, weight = 900) => {
  const g = p.g; g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (halo) { g.lineWidth = ink + 2 * halo; g.strokeStyle = WHITE; g.strokeText(s, x, y, maxW); }
  if (ink) { g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
export const vgrad = (p: Pen, y0: number, y1: number, cols: string[]) => { const gr = p.g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** one letter per glyph, each wobbling with ph (shaky comic words). w = card width, h = card height */
export const shaky = (p: Pen, word: string, w: number, h: number, size: number, ph: number, wob: number, cols: string[], ink: number, halo: number, condense = 1, font = FONT, shine = false, cy = h / 2) => {
  const n = word.length, step = Math.min((w * 0.92) / n, size * 0.74 * condense), x0 = (w - step * n) / 2;
  for (let i = 0; i < n; i++) {
    if (word[i] === " ") continue;
    const x = x0 + step * (i + 0.5), y = cy + wob * Math.sin(ph * 2.3 + i * 1.1), r = 0.14 * Math.sin(ph * 3.3 + i * 1.9), sz = size * (1 + 0.08 * Math.sin(ph * 1.9 + i * 2.7));
    local(p, x, y, r, () => {
      const g = p.g; g.save(); g.scale(condense, 1); g.font = `900 ${sz}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
      g.lineWidth = ink + 2 * halo; g.strokeStyle = WHITE; g.strokeText(word[i], 0, 0);
      g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(word[i], 0, 0);
      g.fillStyle = vgrad(p, -sz / 2, sz / 2, cols); g.fillText(word[i], 0, 0);
      if (shine) { g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(-sz * 0.14, -sz * 0.2, sz * 0.09, sz * 0.05, -0.6, 0, Math.PI * 2); g.fill(); }
      g.restore();
    });
  }
};
/** a check mark path (centre x, y, size s) */
export const checkPts = (x: number, y: number, s: number): P2[] => [[x - 0.5 * s, y], [x - 0.15 * s, y + 0.35 * s], [x + 0.55 * s, y - 0.45 * s]];
export const fxCheckMark = (p: Pen, x: number, y: number, s: number, col: string, w: number, ink = true) => {
  if (ink) p.stroke(checkPts(x, y, s), w + w * 0.6, INK);
  p.stroke(checkPts(x, y, s), w, col);
};

// ============================================================ shared
/** a comic impact burst (512 x 512) with optional lettering (seeded jaggedness) */
export const fxImpact = (p: Pen, col: string, inner: string, text = "", txtCol = "#ff3a4a", seed = 1, size = 120) => {
  p.poly(starPts(256, 256, 248, 13, 0.62, 0.15, seed, 0.28), col, 13);
  p.poly(starPts(256, 256, 176, 13, 0.7, 0.4, seed + 7, 0.2), inner, 0);
  if (text) local(p, 256, 262, -0.1, () => letter(p, text, 0, 0, size, vgrad(p, -size / 2, size / 2, ["#fff2a0", txtCol]), size * 0.2, size * 0.07, 450));
};
/** radial action lines (512 x 512): a ring of tapered spikes round an empty centre */
export const fxLines = (p: Pen, seed: number, col = INK, r0b = 150) => {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + 0.2 * rnd(seed, i), r0 = r0b + 50 * rnd(seed, i + 30), r1 = 240 - 20 * rnd(seed, i + 60), w = 7 + 9 * rnd(seed, i + 90);
    const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c;
    p.poly([[256 + c * r0, 256 + s * r0], [256 + c * r1 + nx * w, 256 + s * r1 + ny * w], [256 + c * r1 - nx * w, 256 + s * r1 - ny * w]], col, 0);
  }
};
/** a 4-point twinkle (256 x 256) */
export const fxSpark = (p: Pen, col: string) => { p.poly(starPts(128, 128, 112, 4, 0.22), col, 9); p.dot(128, 128, 16, WHITE); };
/** a small comic word (512 x 256): cols = the fill gradient; ph = wobble phase */
export const fxWord = (p: Pen, word: string, cols: string[], ph = 0, size = 150, hand = false) => shaky(p, word, 512, 240, size, ph, 8, cols, size * 0.15, size * 0.05, 0.92, hand ? HAND : FONT);
/** a soft ring (soft card, 512 x 512) of colour col at alpha a */
export const fxRing = (p: Pen, a: number, col = "#bff6ff", w = 12) => alpha(p, a, () => {
  p.arc(256, 256, 232, 232, 0, 360, w, col);
  p.arc(256, 256, 222, 222, 190, 260, w * 0.9, "rgba(255,255,255,0.95)");
});
/** a soft puff (soft, 512 x 512): a bumpy cloud of colour col with a lighter core, alpha a */
export const fxPuff = (p: Pen, a: number, seed: number, col = "#ffffff", core = "#f4f0fa") => alpha(p, a, () => {
  p.poly(puffPts(256, 260, 200, 150, 9, seed, 1.18), col, 0);
  p.poly(puffPts(250, 270, 130, 90, 7, seed + 3, 1.2), core, 0);
  for (let i = 0; i < 8; i++) p.dot(70 + 370 * rnd(seed, i + 10), 80 + 350 * rnd(seed, i + 20), 6 + 8 * rnd(seed, i + 30), "rgba(255,255,255,0.7)");
});
/** a flat dust ring (soft, 512 x 512, lies on the ground): a ring of puffs, alpha a */
export const fxDustRing = (p: Pen, a: number, seed: number) => alpha(p, a, () => {
  for (let i = 0; i < 14; i++) {
    const an = (i / 14) * Math.PI * 2 + 0.2 * rnd(seed, i), r = 190 + 30 * rnd(seed, i + 5), x = 256 + Math.cos(an) * r, y = 256 + Math.sin(an) * r, s = 34 + 22 * rnd(seed, i + 9);
    p.poly(puffPts(x, y, s, s, 6, seed + i, 1.18), "rgba(232,214,190,0.9)", 0);
    p.ell(x - s * 0.2, y - s * 0.2, s * 0.45, s * 0.4, "rgba(255,246,232,0.8)", 0);
  }
});

// ============================================================ hook
/** a sleepy "Z" (256 x 256): fat lilac-white letter with ink + halo */
export const fxZ = (p: Pen, v: number) => local(p, 128, 132, -0.12 + 0.1 * v, () => letter(p, "Z", 0, 0, 190, vgrad(p, -95, 95, ["#ffffff", "#c8c8ff"]), 26, 10));
/** the SNOT BUBBLE (soft, 256 x 256): a see-through pale-green bubble with a fat highlight + a rim */
export const fxBubble = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(108, 100, 10, 128, 128, 118);
  gr.addColorStop(0, "rgba(230,255,240,0.25)"); gr.addColorStop(0.8, "rgba(170,230,200,0.45)"); gr.addColorStop(1, "rgba(120,200,170,0.85)");
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 116, 0, Math.PI * 2); g.fill();
  g.lineWidth = 6; g.strokeStyle = "rgba(60,120,100,0.75)"; g.stroke();
  p.ell(92, 86, 26, 16, "rgba(255,255,255,0.95)", 0, 0, 360, -35);
  p.dot(70, 120, 7, "rgba(255,255,255,0.85)");
};
/** the bubble POP (256 x 256): a ring of droplet flecks + a tiny star (v two drawings) */
export const fxPop = (p: Pen, v: number) => {
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + v * 0.3, r = 80 + 26 * rnd(7 + v, i); p.ell(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 12, 9, "#d4f6e4", 5, 0, 360, (a * 180) / Math.PI); }
  p.poly(starPts(128, 128, 46, 6, 0.42, v * 0.3), "#ffffff", 6);
};
/** the round X-RAY circle (2048 x 2048, the portal 0 out face; the chrome rim's OUTER edge = the card edge = XRAY_D):
 *  inside, an x-ray-blue cutaway of BEAN's thigh (a pale glowing outline + the femur) pressing the glowing yellow nerve
 *  CABLE flat like a stepped-on garden hose (flat 0..1: the thigh sinks, the hose flattens + bulges upstream), a "NERVE"
 *  tag with an arrow, an "X-RAY" tab on the rim. The squashed cable sits dead centre (the dive lands on it). */
export const fxXray = (p: Pen, flat: number) => {
  const g = p.g, C = 1024, RO = 1016, R = 900;
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const bg = g.createRadialGradient(C, C - 120, 80, C, C, R * 1.05); bg.addColorStop(0, "#2a6aa8"); bg.addColorStop(0.65, "#12355e"); bg.addColorStop(1, "#081a34");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  // faint scan grid
  g.strokeStyle = "rgba(140,210,255,0.10)"; g.lineWidth = 4;
  for (let x = 64; x < 2048; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(2048, x); g.stroke(); }
  // the rug / floor line + its shadow band
  const fy = C + 330;
  g.fillStyle = "rgba(120,190,255,0.16)"; g.fillRect(0, fy, 2048, 2048);
  p.stroke([[0, fy], [2048, fy]], 10, "rgba(170,230,255,0.7)");
  // the cable: a glowing hose along y = C, squashed under the thigh (x in [C-300, C+300]) to ~25 %, bulging upstream (left)
  const sq = 0.25 + 0.75 * (1 - flat), r0 = 110;
  const top: P2[] = [], bot: P2[] = [];
  for (let i = 0; i <= 64; i++) {
    const x = -100 + (2248 * i) / 64, d = (x - C) / 340, under = Math.exp(-(d * d) * 2.2);
    const bulge = flat * 0.42 * Math.exp(-(((x - (C - 520)) / 220) ** 2)), r = r0 * (1 - (1 - sq) * under + bulge);
    const cy = C + (1 - sq) * under * r0 * 0.55; // pressed down toward the floor
    top.push([x, cy - r]); bot.push([x, cy + r * (0.9 + 0.1 * sq)]);
  }
  const hose = top.concat(bot.slice().reverse());
  glow(p, C - 300, C, 700, "#ffcf4a", 0.35, 0.4);
  p.poly(hose, "#ffc83a", 16);
  p.clip(hose, () => {
    g.fillStyle = "rgba(255,250,200,0.9)"; g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y + 26) : g.moveTo(x, y + 26))); for (let i = top.length - 1; i >= 0; i--) g.lineTo(top[i][0], top[i][1] + 60 - 20 * (1 - sq)); g.closePath(); g.fill();
    for (let i = 0; i < 12; i++) { const x = 40 + i * 170; p.stroke([[x, 0], [x + 30, 2048]], 22, "rgba(200,120,20,0.45)"); } // copper bands
  });
  // little "pressure" stress ticks round the squeeze
  if (flat > 0.3) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = C + s * (330 + k * 40), y = C - 150 - k * 50; p.stroke([[x, y], [x + s * 50, y - 60]], 14, rgba("#ffe9a0", flat)); }
  // the thigh: a big rounded pale outline coming down from the top, sitting on the cable; the femur inside
  const sink = 160 * flat, ty = C - 120 + sink - 60;
  const thigh: P2[] = [];
  for (let i = 0; i <= 40; i++) { const a = Math.PI * (i / 40); thigh.push([C - 560 * Math.cos(a), ty + 210 * Math.sin(a)]); }
  thigh.push([C + 640, -200], [C - 640, -200]);
  g.save(); p.path(thigh, true); g.fillStyle = "rgba(170,225,255,0.30)"; g.fill(); g.lineWidth = 22; g.strokeStyle = "rgba(215,245,255,0.95)"; g.stroke(); g.restore();
  p.clip(thigh, () => {
    // the femur: a long bone with knobbly ends, diagonal
    const bone: P2[] = [[C - 520, ty - 330], [C + 420, ty - 200]];
    p.line(bone, "rgba(245,252,255,0.95)", 120, false);
    for (const [bx, by] of [[C - 520, ty - 330], [C + 420, ty - 200]] as P2[]) { p.dot(bx, by - 60, 85, "rgba(245,252,255,0.95)"); p.dot(bx + 30, by + 50, 75, "rgba(245,252,255,0.95)"); }
    p.stroke([[C - 400, ty - 330], [C + 300, ty - 225]], 22, "rgba(170,220,255,0.6)");
  });
  // the "NERVE" tag with an arrow to the cable (lower right)
  p.poly(rrect(C + 210, C + 430, C + 650, C + 600, 40), "#fff6c8", 12);
  letter(p, "NERVE", C + 430, C + 518, 112, "#e8402a", 14, 0, 400);
  p.line([[C + 300, C + 430], [C + 220, C + 260], [C + 180, C + 150]], "#fff6c8", 22);
  p.poly([[C + 150, C + 120], [C + 228, C + 170], [C + 150, C + 210]], "#fff6c8", 10);
  // label "SQUISHED!" stamp (top left of the glass), appears with the flattening
  if (flat > 0.55) local(p, C - 260, C - 560, -0.14, () => {
    p.poly(rrect(-300, -90, 300, 90, 30), rgba("#ff5a4a", 0.92), 12);
    letter(p, "SQUISHED!", 0, 6, 104, "#ffffff", 14, 0, 560);
  });
  // glass falloff + glare
  const vg = g.createRadialGradient(C, C, R * 0.72, C, C, R); vg.addColorStop(0, "rgba(0,10,30,0)"); vg.addColorStop(1, "rgba(0,10,30,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, R - 130, rad(200), rad(245)); g.stroke();
  p.ell(C - 420, C - 460, 56, 24, "rgba(255,255,255,0.45)", 0, 0, 360, -40);
  g.restore();
  chromeRim(p, C, RO, R, "X-RAY");
};
/** the chrome rim of the x-ray circles (outer edge = the card edge) + a tab on the top with a label */
export const chromeRim = (p: Pen, C: number, RO: number, R: number, tab: string) => {
  const g = p.g;
  g.save(); g.beginPath(); g.arc(C, C, RO - 10, 0, Math.PI * 2); g.arc(C, C, R, 0, Math.PI * 2, true);
  const rg = g.createLinearGradient(0, C - RO, 0, C + RO); rg.addColorStop(0, "#ffffff"); rg.addColorStop(0.3, "#c8d4e4"); rg.addColorStop(0.55, "#8a98b0"); rg.addColorStop(0.8, "#dce6f4"); rg.addColorStop(1, "#6a768e");
  g.fillStyle = rg; g.fill("evenodd"); g.restore();
  p.ell(C, C, RO - 12, RO - 12, null, 20); p.ell(C, C, R, R, null, 14);
  p.arc(C, C, R + 56, R + 56, 200, 255, 16, "rgba(255,255,255,0.85)");
  p.arc(C, C, R + 56, R + 56, 20, 70, 10, "rgba(40,50,80,0.45)");
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.39; p.dot(C + Math.cos(a) * (R + 56), C + Math.sin(a) * (R + 56), 13, "#4a5670"); p.dot(C + Math.cos(a) * (R + 56) - 4, C + Math.sin(a) * (R + 56) - 4, 5, "#ffffff"); }
  // the tab on the rim (top)
  p.poly(rrect(C - 210, C - RO + 6, C + 210, C - RO + 104, 30), "#ffd23a", 12);
  letter(p, tab, C, C - RO + 58, 70, INK, 0, 0, 380);
};
/** the round X-RAY circle 2 over the foot (2048 x 2048, the portal 1 out face): a calmer x-ray blue, the outline of the
 *  foot + its little bones, the nerve cable running through it FIZZING with neat little sparkles (v 0..3 = the sparkle
 *  phase), and dead centre a round "IT" department sticker on the cable (round into round: the loading spinner's badge). */
export const fxXray2 = (p: Pen, v: number) => {
  const g = p.g, C = 1024, RO = 1016, R = 900;
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const bg = g.createRadialGradient(C, C - 100, 60, C, C, R * 1.05); bg.addColorStop(0, "#2c5c9a"); bg.addColorStop(0.7, "#132e56"); bg.addColorStop(1, "#0a1a36");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(140,210,255,0.09)"; g.lineWidth = 4;
  for (let x = 64; x < 2048; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(2048, x); g.stroke(); }
  // the foot outline + toe bones (soft)
  const foot: P2[] = [];
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2; foot.push([C + 40 + 760 * Math.cos(a), C + 120 + 430 * Math.sin(a) * (Math.sin(a) < 0 ? 1 : 0.85)]); }
  g.save(); p.path(foot, true); g.fillStyle = "rgba(170,225,255,0.18)"; g.fill(); g.lineWidth = 18; g.strokeStyle = "rgba(215,245,255,0.75)"; g.stroke(); g.restore();
  for (let k = 0; k < 5; k++) { const y = C - 150 + k * 95; p.line([[C + 380, y], [C + 640, y - 10 + k * 8]], "rgba(240,250,255,0.6)", 46, false); p.dot(C + 690, y + k * 8 - 10, 34, "rgba(240,250,255,0.6)"); }
  // the cable: a glossy glowing hose across the middle
  const cy = C;
  glow(p, C, cy, 820, "#ffcf4a", 0.3, 0.35);
  p.poly([[-50, cy - 120], [2100, cy - 120], [2100, cy + 120], [-50, cy + 120]], "#ffc83a", 16);
  g.fillStyle = "rgba(255,250,210,0.85)"; g.fillRect(-50, cy - 92, 2150, 40);
  for (let i = 0; i < 12; i++) { const x = 30 + i * 170; g.fillStyle = "rgba(200,120,20,0.42)"; g.fillRect(x, cy - 118, 24, 236); }
  // tidy sparkles marching along the cable (left -> right), phase v
  for (let i = 0; i < 9; i++) {
    const x = ((i + v / 4) / 9) * 2400 - 160, s = 70 + 20 * Math.sin(i * 1.7 + v);
    if (Math.abs(x - C) < 210) continue;
    glow(p, x, cy, s * 1.5, "#fff6c0", 0.6);
    p.poly(starPts(x, cy, s, 4, 0.24, v * 0.2), "#fffbe0", 6);
  }
  // the round "IT" sticker dead centre (the dept badge: white disc, blue ring, a yellow lightning bolt + "IT")
  itBadge(p, C, cy, 190);
  const vg = g.createRadialGradient(C, C, R * 0.72, C, C, R); vg.addColorStop(0, "rgba(0,10,30,0)"); vg.addColorStop(1, "rgba(0,10,30,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, R - 130, rad(200), rad(245)); g.stroke();
  g.restore();
  chromeRim(p, C, RO, R, "X-RAY");
};
/** the IT department badge (round: a white disc, a blue ring, a yellow bolt + "IT") at (x, y) radius r */
export const itBadge = (p: Pen, x: number, y: number, r: number) => {
  p.ell(x, y, r, r, "#ffffff", r * 0.07);
  p.arc(x, y, r * 0.82, r * 0.82, 0, 360, r * 0.14, "#2a7ae0");
  p.poly([[x - r * 0.05, y - r * 0.6], [x - r * 0.38, y + r * 0.08], [x - r * 0.08, y + r * 0.08], [x - r * 0.22, y + r * 0.62], [x + r * 0.3, y - r * 0.12], [x + r * 0.02, y - r * 0.12], [x + r * 0.16, y - r * 0.6]], "#ffd23a", r * 0.05);
  letter(p, "IT", x + r * 0.34, y + r * 0.36, r * 0.42, "#2a7ae0", r * 0.06, 0);
};

// ============================================================ line
/** a TUMBLEWEED (256 x 256): a scribbly ink ball of dry twigs (v two drawings) */
export const fxTumble = (p: Pen, v: number) => {
  // (qa) a pale straw body behind the twigs (it reads as a ball against the cobbles), lighter twigs
  p.ell(128, 128, 100, 96, "rgba(246,222,160,0.45)", 0);
  for (let k = 0; k < 16; k++) {
    const pts: P2[] = [], a0 = rnd(201 + v, k) * Math.PI * 2, r = 50 + 52 * rnd(202 + v, k);
    for (let i = 0; i <= 18; i++) { const a = a0 + (i / 18) * Math.PI * (1.4 + rnd(203, k)), rr = r * (0.75 + 0.35 * Math.sin(i * 1.3 + k)); pts.push([128 + Math.cos(a) * rr, 128 + Math.sin(a) * rr * 0.96]); }
    p.stroke(pts, 10, INK); p.stroke(pts, 5.5, k % 3 ? "#e8c47a" : "#fbe4ae");
  }
  for (let k = 0; k < 6; k++) { const a = rnd(207 + v, k) * Math.PI * 2; p.stroke([[128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92], [128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118]], 7, INK); }
};
/** a nonsense NOTE (512 x 256): a slightly crumpled paper slip with a red stamp line + handwritten text */
export const fxNote = (p: Pen, text: string, seed: number) => {
  const j = (k: number) => 10 * (rnd(seed, k) - 0.5);
  const slip: P2[] = [[30 + j(1), 40 + j(2)], [482 + j(3), 30 + j(4)], [490 + j(5), 214 + j(6)], [260, 222 + j(7)], [22 + j(8), 220 + j(9)]];
  p.poly(slip, "#fffaf0", 10);
  p.clip(slip, () => { for (let i = 0; i < 4; i++) p.stroke([[20, 92 + i * 38], [500, 88 + i * 38]], 3, "rgba(120,160,220,0.35)"); p.stroke([[70, 20], [70, 240]], 3, "rgba(230,90,90,0.4)"); });
  // little red stamp "URGENT?!"
  local(p, 420, 70, 0.15, () => { p.poly(rrect(-58, -22, 58, 22, 8), null, 0); letter(p, "URGENT", 0, 2, 26, "#e8402a", 0, 0, 110); p.g.strokeStyle = "#e8402a"; p.g.lineWidth = 4; p.g.strokeRect(-60, -20, 120, 40); });
  const size = Math.min(78, 760 / Math.max(6, text.length));
  letter(p, text, 262, 142, size, "#241726", 0, 0, 430, HAND, 700);
};
/** a small raining paper slip (128 x 96): v variant (lines / a scribble) */
export const fxSlip = (p: Pen, v: number) => {
  p.poly([[10, 14], [118, 8], [120, 86], [8, 90]], v % 2 ? "#fffaf0" : "#fff2c8", 6);
  for (let i = 0; i < 3; i++) p.stroke([[24, 32 + i * 18], [96 - 20 * ((i + v) % 2), 30 + i * 18]], 5, "rgba(60,40,70,0.55)");
  if (v === 2) letter(p, "?", 96, 66, 44, "#e8402a", 0, 0);
};
/** an electric SPARK (256 x 256): a hot zigzag fork + flecks (v two drawings) */
export const fxElec = (p: Pen, v: number) => {
  glow(p, 128, 128, 110, "#ffe060", 0.0);
  const a: P2[] = [[128, 128], [160 + 10 * v, 96], [150, 76], [196, 34 - 10 * v]], b: P2[] = [[128, 128], [96, 150 - 10 * v], [104, 176], [58 + 12 * v, 214]];
  p.line(a, "#fff26a", 16); p.line(b, "#fff26a", 14);
  p.line([[128, 128], [84 - 10 * v, 92], [60, 96], [30, 60]], "#9af0ff", 10);
  p.poly(starPts(128, 128, 44, 6, 0.4, v * 0.4), "#ffffff", 7);
};
/** speed lines (soft, 1024 x 1024): long white streaks round the frame edges, empty middle (v two drawings) */
export const fxSpeed = (p: Pen, v: number) => {
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + 0.07 * rnd(301 + v, i), r0 = 330 + 120 * rnd(302 + v, i), r1 = 520 + 40 * rnd(303 + v, i), w = 3 + 7 * rnd(304 + v, i);
    const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c;
    p.g.fillStyle = `rgba(255,255,255,${0.35 + 0.4 * rnd(305 + v, i)})`;
    p.g.beginPath(); p.g.moveTo(512 + c * r0, 512 + s * r0); p.g.lineTo(512 + c * r1 + nx * w, 512 + s * r1 + ny * w); p.g.lineTo(512 + c * r1 - nx * w, 512 + s * r1 - ny * w); p.g.closePath(); p.g.fill();
  }
};
/** a little grey smoke curl (soft, 256 x 384): three puffs rising in an S, alpha a */
export const fxSmoke = (p: Pen, a: number, ph: number, col = "#d8d0d8") => alpha(p, a, () => {
  for (let i = 0; i < 4; i++) {
    const y = 330 - i * 80, x = 128 + 40 * Math.sin(ph + i * 1.3), r = 34 + i * 10;
    p.poly(puffPts(x, y, r, r * 0.85, 6, 20 + i, 1.15), rgba(col, 0.85 - i * 0.16), 0);
  }
});
/** a "?" (256 x 384): fat cream question mark with a white halo (v tilt variant) */
export const fxQuestion = (p: Pen, v: number) => local(p, 128, 200, -0.1 + 0.12 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#ffe08a"]), 40, 14));

// ============================================================ peak
/** "PINS & NEEDLES!" (1600 x 760): two lines of jagged hot lettering on a spiky burst plate (v two drawings: the buzz) */
export const fxPins = (p: Pen, v: number) => {
  p.poly(starPts(800, 380, 760, 22, 0.8, v * 0.08, 401 + v, 0.18).map(([x, y]) => [800 + (x - 800), 380 + (y - 380) * 0.46] as P2), "#fff27a", 14);
  p.poly(starPts(800, 380, 640, 22, 0.86, v * 0.08 + 0.1, 405 + v, 0.12).map(([x, y]) => [800 + (x - 800), 380 + (y - 380) * 0.42] as P2), "#ffffff", 0);
  shaky(p, "PINS &", 1600, 760, 230, v * 1.7, 12, ["#fff6a0", "#ff9a20", "#e8202a"], 34, 12, 0.86, FONT, true, 262);
  shaky(p, "NEEDLES!", 1600, 760, 230, v * 1.7 + 0.8, 12, ["#fff6a0", "#ff9a20", "#e8202a"], 34, 12, 0.86, FONT, true, 500);
  for (let i = 0; i < 10; i++) { const x = 140 + 1320 * rnd(411 + v, i), y = 90 + 580 * rnd(412 + v, i); if (y > 180 && y < 600 && x > 260 && x < 1340) continue; p.poly(starPts(x, y, 18 + 16 * rnd(413, i), 4, 0.3, rnd(414, i)), i % 2 ? "#9af0ff" : "#fff6a8", 5); }
};
/** a sewing NEEDLE (256 x 64, pointing +x) */
export const fxNeedle = (p: Pen) => {
  p.poly([[14, 26], [200, 24], [248, 32], [200, 40], [14, 38]], "#d8e0ec", 6);
  p.ell(36, 32, 14, 5, "#2a2e3a", 0);
  p.stroke([[60, 28], [190, 28]], 3, "rgba(255,255,255,0.9)");
};
/** a round-headed PIN (256 x 64, pointing +x): red ball head */
export const fxPin = (p: Pen, col = "#e8302a") => {
  p.poly([[40, 29], [214, 30], [250, 32], [214, 34], [40, 35]], "#d8e0ec", 5);
  p.ell(34, 32, 26, 26, col, 6);
  p.dot(26, 24, 7, "rgba(255,255,255,0.9)");
};
/** "?!" (384 x 384): fat lettering (v tilt) */
export const fxQEx = (p: Pen, v: number) => local(p, 192, 200, -0.12 + 0.08 * v, () => letter(p, "?!", 0, 0, 240, vgrad(p, -120, 120, ["#ffffff", "#9ad8ff"]), 34, 12));

// ============================================================ it
/** the "✓" STAMP (512 x 512): a rubber-stamp ring in green with a fat check + "OK" (slightly rough) */
export const fxStamp = (p: Pen) => {
  const g = p.g;
  p.ell(256, 256, 226, 226, "rgba(255,255,255,0.0)", 0);
  p.arc(256, 256, 214, 214, 0, 360, 30, "#2ab84a");
  p.arc(256, 256, 172, 172, 0, 360, 10, "#2ab84a");
  fxCheckMark(p, 248, 236, 230, "#2ab84a", 54, false);
  letter(p, "OK", 256, 382, 70, "#2ab84a", 0, 0);
  // rough stamp texture: knock out a few specks
  g.save(); g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(0,0,0,0.9)"; g.beginPath(); g.arc(40 + 432 * rnd(501, i), 40 + 432 * rnd(502, i), 2 + 5 * rnd(503, i), 0, Math.PI * 2); g.fill(); }
  g.restore();
};
/** a coffee STEAM curl (soft, 256 x 384), alpha a */
export const fxSteam = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  for (let k = 0; k < 2; k++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([128 + (k ? 30 : -30) + 34 * Math.sin(u * 6 + ph + k * 2), 360 - 330 * u]); }
    p.stroke(pts, 26 - 8 * k, "rgba(255,255,255,0.55)");
  }
});

// ============================================================ button
/** the foot's status LED (soft, 128 x 128): a bright dot + halo; col = red / green */
export const fxLed = (p: Pen, col: string, k: number) => {
  glow(p, 64, 64, 62, col, 0.55 * k, 0.3);
  p.ell(64, 64, 16, 16, col, 4);
  p.dot(59, 59, 5, rgba("#ffffff", 0.6 + 0.4 * k));
};
/** a music note ♪ (256 x 256): filled head + stem + flag (v two drawings) */
export const fxMusic = (p: Pen, col: string, v: number) => {
  if (v) { // a beamed pair
    p.poly([[96, 60], [206, 34], [206, 66], [96, 92]], col, 9);
    p.stroke([[100, 74], [100, 186]], 16); p.stroke([[202, 50], [202, 160]], 16);
    p.ell(78, 190, 34, 26, col, 9, 0, 360, -20); p.ell(180, 164, 34, 26, col, 9, 0, 360, -20);
  } else {
    p.stroke([[160, 40], [160, 180]], 16);
    p.line([[160, 44], [210, 90], [198, 140]], col, 14);
    p.ell(130, 186, 42, 32, col, 10, 0, 360, -20);
  }
};
/** "✓ READY" (512 x 192): a green pill with a white check + READY */
export const fxReady = (p: Pen) => {
  p.poly(rrect(14, 30, 498, 166, 66), "#2ac85a", 12);
  p.poly(rrect(34, 44, 478, 90, 30), "rgba(255,255,255,0.25)", 0);
  fxCheckMark(p, 96, 96, 84, "#ffffff", 22);
  letter(p, "READY", 296, 102, 92, "#ffffff", 14, 0, 330);
};
/** toe-wiggle motion lines (256 x 256): three little arcs (v two drawings) */
export const fxWiggle = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) p.arc(128, 128, 60 + k * 30, 60 + k * 30, -50 + v * 12, 50 + v * 12, 12, k === 1 ? "#ffffff" : INK);
};
