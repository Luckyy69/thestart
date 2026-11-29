// OWNER: props/fx agent. Canvas2D EFFECT drawings for "Tiny Bomb" (Pen style: plum ink rims, flat comic colours,
// white halos on lettering). Every drawing is a pure function of its arguments (seeded, no Math.random), so a card key
// that encodes the arguments is a valid cache key.
//   shared  letter / shaky lettering, fxImpact (bursts), fxLines (action lines), fxSpark, fxWord, fxRing, fxPuff, fxDrop
//   hook    fxFuseSpark, fxSmoke, fxBombTag, fxSweat, fxLens (the magnifier: the portal 0 face, hi-res), fxLensHandle
//   cell    fxKnock, fxSigh, fxShadow (the blade's shadow band), fxGlint, fxDust, fxSwirl (the MIX ribbons)
//   peak    fxMushroom (the onion-dome cloud), fxBoom, fxWisp, fxPokeStar, fxIris (the portal 2 face, hi-res)
//   eye     fxZap, fxSeep, fxBell ("RING"), fxSpray (sprinkler cone), fxWater (a jet blob), fxSplash
//   garden  fxQuestion, fxPoof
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
const local = (p: Pen, x: number, y: number, a: number, fn: () => void, k = 1, ky = k) => { const g = p.g; g.save(); g.translate(x, y); g.rotate(a); if (k !== 1 || ky !== 1) g.scale(k, ky); fn(); g.restore(); };
export const alpha = (p: Pen, a: number, fn: () => void) => { const g = p.g; g.save(); g.globalAlpha *= cl01(a); fn(); g.restore(); };
const glow = (p: Pen, x0: number, y0: number, r: number, col: string, a: number, mid = 0) => {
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
const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
/** bold comic lettering: white halo + ink rim + fill (fill may be a gradient) */
export const letter = (p: Pen, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, ink = size * 0.16, halo = 0, maxW?: number, font = FONT, weight = 900) => {
  const g = p.g; g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (halo) { g.lineWidth = ink + 2 * halo; g.strokeStyle = WHITE; g.strokeText(s, x, y, maxW); }
  if (ink) { g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
const vgrad = (p: Pen, y0: number, y1: number, cols: string[]) => { const gr = p.g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** one letter per glyph, each wobbling with ph (shaky comic words). w = card width, h = card height */
const shaky = (p: Pen, word: string, w: number, h: number, size: number, ph: number, wob: number, cols: string[], ink: number, halo: number, condense = 1, font = FONT, shine = false) => {
  const n = word.length, step = Math.min((w * 0.92) / n, size * 0.74 * condense), x0 = (w - step * n) / 2;
  for (let i = 0; i < n; i++) {
    const x = x0 + step * (i + 0.5), y = h / 2 + wob * Math.sin(ph * 2.3 + i * 1.1), r = 0.14 * Math.sin(ph * 3.3 + i * 1.9), sz = size * (1 + 0.08 * Math.sin(ph * 1.9 + i * 2.7));
    local(p, x, y, r, () => {
      const g = p.g; g.save(); g.scale(condense, 1); g.font = `900 ${sz}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
      g.lineWidth = ink + 2 * halo; g.strokeStyle = WHITE; g.strokeText(word[i], 0, 0);
      g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(word[i], 0, 0);
      g.fillStyle = vgrad(p, -sz / 2, sz / 2, cols); g.fillText(word[i], 0, 0);
      if (shine && word[i] !== " ") { g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(-sz * 0.14, -sz * 0.2, sz * 0.09, sz * 0.05, -0.6, 0, Math.PI * 2); g.fill(); }
      g.restore();
    });
  }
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
export const fxRing = (p: Pen, a: number, col = "#bff6ff", w = 12) => {
  alpha(p, a, () => {
    p.arc(256, 256, 232, 232, 0, 360, w, col);
    p.arc(256, 256, 222, 222, 190, 260, w * 0.9, "rgba(255,255,255,0.95)");
  });
};
/** a soft puff (soft, 512 x 512): a bumpy cloud of colour col with a lighter core, alpha a */
export const fxPuff = (p: Pen, a: number, seed: number, col = "#ffffff", core = "#f4f0fa") => alpha(p, a, () => {
  p.poly(puffPts(256, 260, 200, 150, 9, seed, 1.18), col, 0);
  p.poly(puffPts(250, 270, 130, 90, 7, seed + 3, 1.2), core, 0);
  for (let i = 0; i < 8; i++) p.dot(70 + 370 * rnd(seed, i + 10), 80 + 350 * rnd(seed, i + 20), 6 + 8 * rnd(seed, i + 30), "rgba(255,255,255,0.7)");
});
/** a water / tear droplet (128 x 128, pointing up: rotate the card along its velocity) */
export const fxDrop = (p: Pen, col = "#9fdcff") => {
  p.poly([[64, 10], [98, 70], [64, 114], [30, 70]], col, 7);
  p.ell(64, 78, 33, 33, col, 0);
  p.ell(53, 68, 9, 14, "rgba(255,255,255,0.9)", 0);
};

// ============================================================ hook
/** a fuse spark (256 x 256): a hot yellow-white star + flying flecks (v two drawings) */
export const fxFuseSpark = (p: Pen, v: number) => {
  glow(p, 128, 128, 120, "#ffb020", 0.55, 0.4);
  p.poly(starPts(128, 128, 92, 7, 0.38, v * 0.4, 3 + v, 0.5), "#ffe24a", 7);
  p.poly(starPts(128, 128, 48, 7, 0.45, v * 0.4 + 0.3), WHITE, 0);
  for (let i = 0; i < 7; i++) {
    const a = rnd(11 + v, i) * Math.PI * 2, r0 = 70 + 30 * rnd(12 + v, i), r1 = r0 + 22 + 20 * rnd(13 + v, i);
    p.stroke([[128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0], [128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1]], 7, i % 2 ? "#fff6c0" : "#ff9a2a");
  }
};
/** a little grey smoke curl (soft, 256 x 384): three puffs rising in an S, alpha a */
export const fxSmoke = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  for (let i = 0; i < 4; i++) {
    const y = 330 - i * 80, x = 128 + 40 * Math.sin(ph + i * 1.3), r = 34 + i * 10;
    p.poly(puffPts(x, y, r, r * 0.85, 6, 20 + i, 1.15), rgba("#d8d0d8", 0.85 - i * 0.16), 0);
  }
});
/** the "BOMB" luggage tag (512 x 320): a cream paper tag (hole + string loop on the left), red stencil BOMB */
export const fxBombTag = (p: Pen) => {
  const tag: P2[] = [[110, 70], [470, 60], [488, 250], [120, 262], [56, 166]];
  p.poly(tag, "#fff1cf", 12);
  p.clip(tag, () => { for (let i = 0; i < 6; i++) p.stroke([[60, 90 + i * 36], [490, 80 + i * 36]], 3, "rgba(180,140,90,0.25)"); });
  p.ell(112, 164, 20, 20, "#c89a60", 8);
  letter(p, "BOMB", 300, 166, 128, "#e8243a", 18, 0, 330);
  p.stroke([[110, 164], [40, 150], [10, 120]], 8, "#b07a3a");
};
/** a single sweat drop (128 x 192): pale blue, a highlight */
export const fxSweat = (p: Pen) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 32; i++) { const a = (i / 32) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); const r = 44 * (s > 0 ? 1 : 1 - 0.7 * (-s) ** 1.5); pts.push([64 + c * r, 120 + s * (s > 0 ? 44 : 100)]); }
  p.poly(pts, "#bfe6ff", 9);
  p.ell(50, 118, 10, 18, "rgba(255,255,255,0.9)", 0);
};
/** the MAGNIFIER LENS (2048 x 2048, the portal 0 face; the brass rim's OUTER edge = the card edge = LENS_D): inside, a
 *  crisp cartoon of onion flesh magnified: a honeycomb of long cells drawn as little lit apartment blocks; the CENTRE cell
 *  is the two-room cell with its dividing wall and the round yellow "DO NOT MIX" plaque dead centre (round into round:
 *  the dive lands on it). Glass glare on top. */
export const fxLens = (p: Pen) => {
  const g = p.g, C = 1024, RO = 1016, R = 900;
  // the glass interior
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const bg = g.createRadialGradient(C - 180, C - 220, 60, C, C, R * 1.1); bg.addColorStop(0, "#fff6d6"); bg.addColorStop(0.6, "#f6dfa2"); bg.addColorStop(1, "#d9b26a");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  // rows of long cells (brick bond), each a little building: wall, roof line, windows (a few lit)
  const cw = 560, ch = 300;
  for (let row = -4; row <= 4; row++) {
    const y0 = C - ch / 2 + row * ch, off = row % 2 ? cw / 2 : 0;
    for (let col = -3; col <= 3; col++) {
      const x0 = C - cw / 2 + col * cw + off;
      if (row === 0 && col === 0) continue; // the hero cell: drawn last
      const inset = 16, x1 = x0 + cw - inset, y1 = y0 + ch - inset, xa = x0 + inset, ya = y0 + inset;
      const k = rnd(31, row * 13 + col);
      p.poly(rrect(xa, ya, x1, y1, 46), k > 0.5 ? "#fff4d8" : "#fbe8bc", 14);
      p.poly(rrect(xa + 26, ya + 26, x1 - 26, y1 - 26, 30), "rgba(255,235,190,0.6)", 0);
      // windows
      for (let w = 0; w < 4; w++) {
        const wx = xa + 70 + w * ((x1 - xa - 140) / 3), lit = rnd(37, row * 31 + col * 7 + w) > 0.62;
        p.poly(rrect(wx - 30, ya + 86, wx + 30, ya + 166, 12), lit ? "#ffd76a" : "#8a6a9a", 8);
        if (lit) glow(p, wx, ya + 126, 70, "#ffe08a", 0.45);
      }
      // a nucleus-ish round blob as a little door
      p.ell(xa + 60 + 150 * k, y1 - 50, 26, 30, "#d6a2c8", 7);
    }
  }
  // the hero cell (centre): a fatter cell, two rooms, the dividing wall + the round plaque EXACTLY at the centre
  const hx0 = C - 330, hx1 = C + 330, hy0 = C - 190, hy1 = C + 190;
  glow(p, C, C, 520, "#fff2b0", 0.7, 0.4);
  p.poly(rrect(hx0, hy0, hx1, hy1, 60), "#fff8e4", 18);
  p.poly(rrect(hx0 + 30, hy0 + 30, C - 44, hy1 - 30, 30), "#e8dcff", 8);
  p.poly(rrect(C + 44, hy0 + 30, hx1 - 30, hy1 - 30, 30), "#fff1a0", 8);
  p.poly([[C - 40, hy0 + 18], [C + 40, hy0 + 18], [C + 40, hy1 - 18], [C - 40, hy1 - 18]], "#e8c890", 10);
  // tiny folk silhouettes in each room
  p.ell(C - 200, C + 70, 34, 52, "#b8a0f0", 8); p.ell(C - 200, C + 2, 28, 28, "#ffe2c2", 7);
  p.ell(C + 200, C + 70, 34, 52, "#f0d840", 8); p.ell(C + 200, C + 2, 28, 28, "#ffe2c2", 7);
  // the plaque (yellow + black chevrons ring)
  p.ell(C, C, 66, 66, "#ffd23a", 9);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.poly([[C + Math.cos(a) * 46, C + Math.sin(a) * 46], [C + Math.cos(a + 0.2) * 62, C + Math.sin(a + 0.2) * 62], [C + Math.cos(a + 0.3) * 46, C + Math.sin(a + 0.3) * 46]], INK, 0); }
  p.ell(C, C, 40, 40, "#fff3b0", 5); p.dot(C - 13, C - 6, 8, INK); p.dot(C + 13, C - 6, 8, INK); p.stroke([[C - 16, C + 18], [C + 16, C + 18]], 6);
  // the magnification falloff: a gentle darker rim inside the glass + glare
  const vg = g.createRadialGradient(C, C, R * 0.7, C, C, R); vg.addColorStop(0, "rgba(120,80,30,0)"); vg.addColorStop(1, "rgba(120,80,30,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(255,255,255,0.32)"; g.lineWidth = 80; g.beginPath(); g.arc(C, C, R - 140, rad(200), rad(245)); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 26; g.beginPath(); g.arc(C, C, R - 250, rad(206), rad(232)); g.stroke();
  p.ell(C - 430, C - 470, 60, 26, "rgba(255,255,255,0.55)", 0, 0, 360, -40);
  g.restore();
  // the brass rim (outer edge = the card edge)
  g.save(); g.beginPath(); g.arc(C, C, RO - 10, 0, Math.PI * 2); g.arc(C, C, R, 0, Math.PI * 2, true);
  const rg = g.createLinearGradient(0, C - RO, 0, C + RO); rg.addColorStop(0, "#fff0a8"); rg.addColorStop(0.45, "#e0b048"); rg.addColorStop(1, "#8a5e1e");
  g.fillStyle = rg; g.fill("evenodd"); g.restore();
  p.ell(C, C, RO - 12, RO - 12, null, 20); p.ell(C, C, R, R, null, 14);
  p.arc(C, C, R + 56, R + 56, 200, 255, 16, "rgba(255,255,255,0.8)");
  p.arc(C, C, R + 56, R + 56, 20, 70, 10, "rgba(90,50,10,0.5)");
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; p.dot(C + Math.cos(a) * (R + 56), C + Math.sin(a) * (R + 56), 14, "#7a5418"); p.dot(C + Math.cos(a) * (R + 56) - 4, C + Math.sin(a) * (R + 56) - 4, 6, "#fff0b0"); }
};
/** the lens handle (256 x 768): a turned wooden handle with a brass ferrule at the top (the lens end) */
export const fxLensHandle = (p: Pen) => {
  p.poly(rrect(98, 40, 158, 150, 14), "#e0b048", 9);
  p.stroke([[112, 60], [112, 130]], 8, "rgba(255,255,255,0.7)");
  const body: P2[] = [[96, 150], [160, 150], [176, 300], [170, 640], [150, 730], [106, 730], [86, 640], [80, 300]];
  p.poly(body, "#8a4a26", 11);
  p.clip(body, () => { p.stroke([[104, 170], [100, 700]], 14, "rgba(255,210,160,0.45)"); for (let i = 0; i < 4; i++) p.stroke([[84, 250 + i * 120], [174, 256 + i * 120]], 6, "rgba(60,20,10,0.4)"); });
};

// ============================================================ cell
/** knock ticks (256 x 256): three little impact arcs (v two drawings) */
export const fxKnock = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) { const a = -0.9 + k * 0.9 + v * 0.1; p.stroke([[128 + Math.cos(a) * 60, 128 + Math.sin(a) * 60], [128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110]], 14, WHITE); }
  p.poly(starPts(128, 128, 40, 5, 0.5, v * 0.3), "#fff6a8", 7);
};
/** the blade's shadow band on the roof (soft, 512 x 512): a long dark soft-edged bar */
export const fxShadow = (p: Pen) => {
  const g = p.g, gr = g.createLinearGradient(0, 0, 512, 0);
  gr.addColorStop(0, "rgba(20,8,30,0)"); gr.addColorStop(0.3, "rgba(20,8,30,0.55)"); gr.addColorStop(0.7, "rgba(20,8,30,0.55)"); gr.addColorStop(1, "rgba(20,8,30,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const fade = g.createLinearGradient(0, 0, 0, 512); fade.addColorStop(0, "rgba(0,0,0,1)"); fade.addColorStop(0.1, "rgba(0,0,0,0)"); fade.addColorStop(0.9, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = fade; g.fillRect(0, 0, 512, 512); g.globalCompositeOperation = "source-over";
};
/** a gleaming glint star (256 x 256): long 4-point flare + a small diagonal one */
export const fxGlint = (p: Pen, v: number) => {
  glow(p, 128, 128, 100, "#ffffff", 0.6);
  p.poly(starPts(128, 128, 124, 4, 0.12, -Math.PI / 2), WHITE, 0);
  p.poly(starPts(128, 128, 60 + 10 * v, 4, 0.18, -Math.PI / 4), "#e8f6ff", 0);
  p.dot(128, 128, 16, WHITE);
};
/** a dust puff (soft, 512 x 512): warm grey-beige, alpha a */
export const fxDust = (p: Pen, a: number, seed: number) => fxPuff(p, a, seed, "#e6d6bc", "#f4ead8");
/** the MIX swirl (512 x 512): green + purple ribbons spiralling round an empty centre + sparkles (v two drawings) */
export const fxSwirl = (p: Pen, v: number) => {
  for (let k = 0; k < 2; k++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * Math.PI * 2.6 + k * Math.PI + v * 0.35, r = 70 + 170 * u; pts.push([256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.62]); }
    p.line(pts, k ? "#c86af0" : "#8af04a", 22 - 4 * k);
    p.stroke(pts.slice(4, 30), 6, "rgba(255,255,255,0.75)");
  }
  for (let i = 0; i < 8; i++) { const a = rnd(51 + v, i) * Math.PI * 2, r = 80 + 150 * rnd(52 + v, i); p.poly(starPts(256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.62, 16 + 12 * rnd(53, i), 4, 0.3), i % 2 ? "#f6ffb0" : "#ffd6ff", 5); }
};
/** chemistry bubbles (256 x 256): a few round bubbles with highlights */
export const fxBubbles = (p: Pen, seed: number) => {
  for (let i = 0; i < 4; i++) { const x = 50 + 156 * rnd(seed, i), y = 50 + 156 * rnd(seed, i + 9), r = 14 + 22 * rnd(seed, i + 19); p.ell(x, y, r, r, i % 2 ? "rgba(200,255,140,0.85)" : "rgba(230,170,255,0.85)", 6); p.dot(x - r * 0.35, y - r * 0.35, r * 0.25, WHITE); }
};

// ============================================================ peak
/** the MUSHROOM CLOUD (768 x 1024): an onion-shaped dome cap (layered like onion rings, with a little sprout curl on
 *  top) on a ringed stem, a skirt of puffs at the base; yellow-green onion gas, cream highlights (v two drawings: the
 *  buzz); a = overall alpha (fades as it dissipates) */
export const fxMushroom = (p: Pen, v: number, a: number) => alpha(p, a, () => {
  const j = v ? 6 : -6;
  // base skirt
  p.poly(puffPts(384, 930, 300, 70, 11, 41 + v, 1.2), "#d6e48a", 10);
  // the stem (wavy column with ring bulges)
  const stem: P2[] = [[300, 920], [330 + j, 760], [318, 600], [340 - j, 470], [428 + j, 470], [450, 600], [438 - j, 760], [468, 920]];
  p.poly(stem, "#e4ee9c", 11);
  for (let i = 0; i < 3; i++) p.ell(384 + (i % 2 ? j : -j), 820 - i * 120, 92, 26, "#d2e07e", 8);
  p.stroke([[350, 900], [362, 520]], 14, "rgba(255,255,240,0.6)");
  // the cap: an onion dome (pointed top), with its layer lines
  const cap: P2[] = [];
  for (let i = 0; i <= 48; i++) {
    const u = i / 48, a2 = Math.PI * u, x = 384 - Math.cos(a2) * 330, base = 500, top = 150;
    const y = base - Math.sin(a2) * (base - top) * (0.75 + 0.25 * Math.sin(a2) ** 6) + (u > 0.42 && u < 0.58 ? -60 * (1 - Math.abs(u - 0.5) / 0.08) : 0);
    cap.push([x + (i % 6 === 0 ? j * 0.5 : 0), y]);
  }
  p.poly([...cap, [714, 500], [600, 560], [384, 580], [168, 560], [54, 500]], "#eef6b0", 13);
  p.clip(cap.concat([[714, 520], [54, 520]]), () => {
    for (let k = 1; k <= 3; k++) p.arc(384, 520, 330 - k * 70, 340 - k * 70, 190, 350, 7, "rgba(150,170,60,0.55)");
    glow(p, 300, 280, 200, "#ffffff", 0.55);
  });
  // the underside puffs + the sprout curl at the tip
  p.poly(puffPts(384, 540, 320, 50, 12, 47 + v, 1.25), "#dde98e", 9);
  p.line(qbez([384, 110], [420 + j, 60], [380, 30], 8), "#8acb4a", 12);
  // little dazed eyes on the cap (the cloud is a cartoon, never scary)
  p.ell(330, 380, 26, 30, WHITE, 7); p.ell(438, 380, 26, 30, WHITE, 7); p.dot(330 + j * 0.6, 384, 10, INK); p.dot(438 + j * 0.6, 384, 10, INK);
});
/** the giant BOOM! (1600 x 560): fat letters, yellow -> orange -> red, highlights, a few debris specks (ph two drawings) */
export const fxBoom = (p: Pen, ph: number) => {
  for (let i = 0; i < 9; i++) { const x = 80 + 1440 * rnd(61 + ph, i), y = 40 + 480 * rnd(62 + ph, i), r = 12 + 20 * rnd(63, i); p.poly(starPts(x, y, r, 4, 0.35, rnd(64, i)), i % 2 ? "#fff6a8" : "#ffb04a", 5); }
  shaky(p, "BOOM!", 1600, 540, 400, ph * 1.7 + 0.3, 14, ["#fff6a0", "#ffb020", "#ff3a2a"], 44, 18, 0.88, FONT, true);
};
/** a gas wisp (soft, 384 x 256): a curly yellow-green trail, alpha a */
export const fxWisp = (p: Pen, a: number, v: number) => alpha(p, a, () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([30 + 320 * u, 128 + 60 * Math.sin(u * 7 + v * 1.7) * (1 - u * 0.5)]); }
  p.stroke(pts, 40, "rgba(214,236,120,0.55)"); p.stroke(pts, 18, "rgba(240,255,190,0.7)");
});
/** the POKE star (256 x 256): a white-yellow impact star with little stars (v two drawings) */
export const fxPokeStar = (p: Pen, v: number) => {
  p.poly(starPts(128, 128, 112, 8, 0.42, v * 0.25, 5 + v, 0.3), "#fff6a8", 9);
  p.poly(starPts(128, 128, 56, 8, 0.5, v * 0.25 + 0.2), WHITE, 0);
};
/** the IRIS close-up (2048 x 2048, soft card, the portal 2 face): a white eyeball disc melting into the drawn eye at its
 *  rim, a warm hazel iris with radial fibres + a dark limbal ring, a big black pupil with two highlights (one a little
 *  round window: round into round), alpha a */
export const fxIris = (p: Pen, a: number) => alpha(p, a, () => {
  const g = p.g, C = 1024;
  const sc = g.createRadialGradient(C, C, 0, C, C, 1020); sc.addColorStop(0, "rgba(255,252,246,1)"); sc.addColorStop(0.86, "rgba(250,244,240,1)"); sc.addColorStop(0.94, "rgba(236,214,214,0.85)"); sc.addColorStop(1, "rgba(236,214,214,0)");
  g.fillStyle = sc; g.beginPath(); g.arc(C, C, 1020, 0, Math.PI * 2); g.fill();
  // iris
  const ir = g.createRadialGradient(C, C, 150, C, C, 620); ir.addColorStop(0, "#f2c25a"); ir.addColorStop(0.45, "#9a6a2a"); ir.addColorStop(0.85, "#6a4220"); ir.addColorStop(1, "#3a2414");
  g.fillStyle = ir; g.beginPath(); g.arc(C, C, 620, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 90; i++) {
    const an = (i / 90) * Math.PI * 2 + 0.03 * rnd(81, i), r0 = 280 + 40 * rnd(82, i), r1 = 560 - 60 * rnd(83, i);
    p.stroke([[C + Math.cos(an) * r0, C + Math.sin(an) * r0], [C + Math.cos(an + 0.03) * r1, C + Math.sin(an + 0.03) * r1]], 5 + 6 * rnd(84, i), i % 3 ? "rgba(255,220,140,0.35)" : "rgba(60,30,10,0.35)");
  }
  p.arc(C, C, 600, 600, 0, 360, 44, "#2a1a14");
  p.ell(C, C, 640, 640, null, 0);
  // pupil + highlights
  p.dot(C, C, 270, "#140c10");
  p.dot(C - 150, C - 160, 92, WHITE);
  p.ell(C + 150, C + 140, 46, 46, "rgba(255,255,255,0.85)", 0);
  // eyelid shadow at the top of the ball
  const ls = g.createLinearGradient(0, C - 1000, 0, C - 500); ls.addColorStop(0, "rgba(120,70,80,0.35)"); ls.addColorStop(1, "rgba(120,70,80,0)");
  g.save(); g.beginPath(); g.arc(C, C, 1000, 0, Math.PI * 2); g.clip(); g.fillStyle = ls; g.fillRect(0, 0, 2048, 1024); g.restore();
});

// ============================================================ eye room
/** a ZAP (256 x 256): a yellow zigzag bolt + spark ticks (v two drawings) */
export const fxZap = (p: Pen, v: number) => {
  const pts: P2[] = [[150 - 20 * v, 10], [92, 116], [140, 120], [84, 246], [190, 98], [140, 98], [190 + 10 * v, 10]];
  p.poly(pts, "#fff04a", 9);
  for (let k = 0; k < 4; k++) { const a = rnd(91 + v, k) * Math.PI * 2; p.stroke([[128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90], [128 + Math.cos(a) * 120, 128 + Math.sin(a) * 120]], 8, "#9af0ff"); }
};
/** a seeping wisp (soft, 256 x 256): a small curl of yellow-green gas, alpha a */
export const fxSeep = (p: Pen, a: number, v: number) => alpha(p, a, () => {
  p.poly(puffPts(128, 140, 80, 56, 7, 70 + v, 1.2), "rgba(214,236,120,0.75)", 0);
  p.arc(128, 120, 40, 34, 200, 520, 10, "rgba(160,190,60,0.6)");
});
/** a sprinkler spray cone (soft, 512 x 512, apex at the top centre): blue-white streaks fanning down + drops, alpha a */
export const fxSpray = (p: Pen, v: number, a: number) => alpha(p, a, () => {
  const g = p.g, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "rgba(200,240,255,0.55)"); gr.addColorStop(1, "rgba(200,240,255,0)");
  g.fillStyle = gr; g.beginPath(); g.moveTo(236, 0); g.lineTo(276, 0); g.lineTo(500, 512); g.lineTo(12, 512); g.closePath(); g.fill();
  for (let i = 0; i < 16; i++) {
    const u = (i + 0.5) / 16, x1 = 30 + 452 * u, y0 = 40 + 120 * rnd(101 + v, i), y1 = y0 + 120 + 160 * rnd(102 + v, i), x0 = 256 + (x1 - 256) * (y0 / 512), xe = 256 + (x1 - 256) * (y1 / 512);
    p.stroke([[x0, y0], [xe, y1]], 6, "rgba(235,250,255,0.85)");
  }
  for (let i = 0; i < 14; i++) { const u = rnd(103 + v, i), y = 120 + 380 * rnd(104 + v, i), x = 256 + (u - 0.5) * 2 * 230 * (y / 512); p.ell(x, y, 8, 12, "rgba(255,255,255,0.9)", 0); }
});
/** a water blob for the firehose jets (256 x 256): a glossy aqua lump with a white foam edge (v two drawings) */
export const fxWater = (p: Pen, v: number) => {
  p.poly(puffPts(128, 128, 104, 84, 7, 111 + v, 1.16), "#6ad0f4", 9);
  p.poly(puffPts(118, 110, 64, 44, 6, 113 + v, 1.2), "#b8f0ff", 0);
  p.ell(96, 92, 22, 12, "rgba(255,255,255,0.95)", 0, 0, 360, -25);
  for (let i = 0; i < 4; i++) p.dot(40 + 176 * rnd(115 + v, i), 40 + 176 * rnd(116 + v, i), 8 + 6 * rnd(117, i), WHITE);
};
/** a splash (512 x 512): a crown of white-aqua droplets round a foamy burst (v two drawings) */
export const fxSplash = (p: Pen, v: number) => {
  p.poly(puffPts(256, 256, 170, 150, 9, 121 + v, 1.22), "#e8fbff", 10);
  p.poly(puffPts(256, 262, 100, 86, 7, 123 + v, 1.2), "#9ee4ff", 0);
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + v * 0.3, r = 200 + 30 * rnd(125 + v, i); p.ell(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 18, 24, "#c8f4ff", 6, 0, 360, (a * 180) / Math.PI + 90); }
};

// ============================================================ garden
/** a "?" (256 x 384): fat cream question mark with a white halo (v tilt variant) */
export const fxQuestion = (p: Pen, v: number) => local(p, 128, 200, -0.1 + 0.12 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#ffe08a"]), 40, 14));
/** the onion's gas POOF (soft, 512 x 512): a yellow-green puff with tiny dazed stars, alpha a */
export const fxPoof = (p: Pen, a: number, seed: number) => alpha(p, a, () => {
  p.poly(puffPts(256, 270, 210, 160, 10, seed, 1.2), "rgba(220,238,130,0.92)", 0);
  p.poly(puffPts(246, 280, 130, 96, 7, seed + 3, 1.2), "rgba(246,255,200,0.9)", 0);
  for (let i = 0; i < 3; i++) p.poly(starPts(150 + 110 * i, 150 + 40 * rnd(seed, i), 22, 4, 0.3), "#fff6a8", 0);
});
