// OWNER: props/fx agent. Canvas2D EFFECT drawings for "Secret Tunnel" (Pen style: plum ink rims, flat comic colours,
// white halos on lettering). Every drawing is a pure function of its arguments (seeded, no Math.random), so a card key
// that encodes the arguments is a valid cache key.
//   shared   letter / shaky lettering, fxImpact (bursts), fxLines (action lines), fxSpark, fxGlow, fxWord, fxRing
//   hook     fxZig (ear-pain zigzags), fxXray (the round x-ray cutaway: the portal 0 face, hi-res)
//   ear      fxPulse (map ring), fxSqueak, fxBubble ("bye!"), fxBrr, fxStrain (drum creak lines), fxLetter (YAAAWN),
//            fxSpeed (tunnel speed lines)
//   peak     fxPop (giant POP!), fxCork
//   bologna  fxPuff (wig powder), fxBang ("!"), fxPus (the comic green blob), fxDrop (droplet)
//   button   fxSweat
import { Pen, INK } from "../bridge/toon";

export type P2 = [number, number];
export const WHITE = "#ffffff";
const rad = (d: number) => (d * Math.PI) / 180;
export const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${cl01(a)})`; };
const qbez = (a: P2, c: P2, b: P2, n = 12): P2[] => {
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
/** a soft radial glow (soft card, 256 x 256) */
export const fxGlow = (p: Pen, col: string, a: number) => glow(p, 128, 128, 126, col, a, 0.35);
/** a small comic word (512 x 256): cols = the fill gradient; ph = wobble phase */
export const fxWord = (p: Pen, word: string, cols: string[], ph = 0, size = 150) => shaky(p, word, 512, 240, size, ph, 8, cols, size * 0.15, size * 0.05, 0.92);
/** a soft ring (soft card, 512 x 512) of colour col at alpha a */
export const fxRing = (p: Pen, a: number, col = "#bff6ff", w = 12) => {
  alpha(p, a, () => {
    p.arc(256, 256, 232, 232, 0, 360, w, col);
    p.arc(256, 256, 222, 222, 190, 260, w * 0.9, "rgba(255,255,255,0.95)");
  });
};

// ============================================================ hook
/** ear-pain zigzags (256 x 256): three jagged red-orange bolts fanning out (v = variant: two drawings) */
export const fxZig = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) {
    const a = rad(-40 + k * 40 + 6 * (v ? 1 : -1)), pts: P2[] = [];
    for (let i = 0; i <= 5; i++) { const r = 40 + i * 32, o = (i % 2 ? 1 : -1) * (14 + 5 * rnd(v + 3, i + k * 7)); pts.push([128 + Math.cos(a) * r - Math.sin(a) * o, 128 + Math.sin(a) * r + Math.cos(a) * o]); }
    p.line(pts.map(([x, y]): P2 => [x - 70, y]), k === 1 ? "#ff3a2a" : "#ffb02a", 12);
  }
};
/** the round X-RAY CUTAWAY (2048, the portal 0 face: crisp from 0.48 m): a thin brass rim; inside, on deep x-ray blue,
 *  a clean cartoon cross-section: the warm CANAL from the glowing opening (top right) down to the pearly DRUM at the
 *  centre (the dive lands under it), the tiny cosy ROOM under it (lamp, armchair, rug), the tiny round DOOR (lower
 *  right), and the dotted SECRET TUNNEL glowing cyan from the door down to "THROAT" (tun 0..1 traced), a "SECRET" tag */
export const fxXray = (p: Pen, tun: number) => {
  const g = p.g, C = 1024, R = 940;
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const bg = g.createRadialGradient(C - 200, C - 260, 80, C, C, R * 1.1); bg.addColorStop(0, "#1e4e7e"); bg.addColorStop(1, "#071a34");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  // x-ray grid + bone ring (the skull, a soft ivory band round the edge)
  g.strokeStyle = "rgba(140,220,255,0.10)"; g.lineWidth = 4;
  for (let x = 64; x < 2048; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(2048, x); g.stroke(); }
  g.lineWidth = 110; g.strokeStyle = "rgba(220,240,255,0.16)"; g.beginPath(); g.arc(C, C, R - 70, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 60; i++) { const a = rnd(71, i) * Math.PI * 2, r = R - 40 - 80 * rnd(72, i); p.dot(C + Math.cos(a) * r, C + Math.sin(a) * r, 5 + 8 * rnd(73, i), "rgba(230,245,255,0.25)"); }
  // the CANAL: a warm glowing tube from the opening (upper right) down to the drum
  const canal = qbez([C + 760, C - 560], [C + 420, C - 520], [C + 60, C - 120], 20);
  glow(p, C + 760, C - 560, 360, "#ffd890", 0.85, 0.4);
  p.stroke(canal, 250, "rgba(255,170,140,0.45)"); p.stroke(canal, 170, "rgba(255,226,190,0.75)");
  p.stroke(canal.map(([x, y]): P2 => [x - 30, y - 50]), 22, "rgba(255,255,255,0.45)");
  // the DRUM (centre): a pearly glowing ellipse in a brass hoop
  glow(p, C, C - 60, 520, "#fff0d0", 0.75, 0.5);
  p.ell(C, C - 60, 330, 120, "#fff4e4", 14);
  p.ell(C, C - 60, 330, 120, null, 0);
  p.arc(C, C - 60, 336, 126, 0, 360, 22, "#e0b048"); p.arc(C, C - 60, 336, 126, 200, 300, 9, "rgba(255,255,255,0.7)");
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 360; p.stroke([[C + 60 * Math.cos(rad(a)), C - 60 + 22 * Math.sin(rad(a))], [C + 300 * Math.cos(rad(a)), C - 60 + 108 * Math.sin(rad(a))]], 4, "rgba(220,170,120,0.35)"); }
  p.ell(C - 120, C - 100, 80, 26, "rgba(255,255,255,0.85)", 0, 0, 360, -8);
  // the tiny ROOM under the drum: walls (cyan line art), a warm rug, a lamp, an armchair
  const room: P2[] = [[C - 520, C + 40], [C + 520, C + 40], [C + 520, C + 560], [C - 520, C + 560]];
  p.poly(room, "rgba(255,190,150,0.20)", 0);
  p.stroke([[C - 520, C + 40], [C - 520, C + 560], [C + 520, C + 560], [C + 520, C + 40]], 14, "#8ae8ff");
  p.ell(C - 80, C + 548, 260, 34, "#e86a6a", 8);
  p.stroke([[C - 400, C + 548], [C - 400, C + 330]], 10, "#8ae8ff"); p.poly([[C - 460, C + 330], [C - 340, C + 330], [C - 370, C + 260], [C - 430, C + 260]], "#ffd890", 8);
  glow(p, C - 400, C + 320, 170, "#ffd890", 0.6);
  p.poly(rrect(C - 200, C + 400, C + 20, C + 540, 30), "#ff9a6a", 8); p.poly(rrect(C - 220, C + 340, C - 160, C + 540, 20), "#ff9a6a", 8); p.poly(rrect(C - 30, C + 340, C + 30, C + 540, 20), "#ff9a6a", 8);
  // the tiny round DOOR (lower right) + the dotted SECRET TUNNEL to THROAT (bottom left)
  const D: P2 = [C + 330, C + 400];
  p.ell(D[0], D[1], 96, 96, "#3a1a2a", 12); p.arc(D[0], D[1], 108, 108, 0, 360, 16, "#e0b048");
  p.arc(D[0], D[1], 50, 22, 200, 340, 10, "#ff8aa0");
  const tunnel = [...qbez(D, [C + 420, C + 760], [C + 60, C + 820], 14), ...qbez([C + 60, C + 820], [C - 300, C + 880], [C - 520, C + 760], 14).slice(1)];
  const L: number[] = [0]; for (let i = 1; i < tunnel.length; i++) L.push(L[i - 1] + Math.hypot(tunnel[i][0] - tunnel[i - 1][0], tunnel[i][1] - tunnel[i - 1][1]));
  const at = (u: number): P2 => { const s = u * L[L.length - 1]; let i = 1; while (i < tunnel.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [tunnel[i - 1][0] + (tunnel[i][0] - tunnel[i - 1][0]) * k, tunnel[i - 1][1] + (tunnel[i][1] - tunnel[i - 1][1]) * k]; };
  for (let i = 0; i <= 18; i++) { const [x, y] = at(i / 18); p.dot(x, y, 10, "rgba(140,230,255,0.25)"); }
  const n = Math.round(18 * cl01(tun));
  for (let i = 0; i <= n; i++) { const [x, y] = at(i / 18); glow(p, x, y, 60, "#7ae8ff", 0.55); p.dot(x, y, 22, "#d8fbff"); }
  if (tun > 0.02 && tun < 0.98) { const [x, y] = at(cl01(tun)); glow(p, x, y, 120, "#ffffff", 0.8); }
  // THROAT tag (bottom left) + the SECRET tag on a string by the door
  local(p, C - 560, C + 640, -0.06, () => { p.poly(rrect(-150, -48, 150, 48, 20), tun > 0.97 ? "#ffe14a" : "#d8f4ff", 9); letter(p, "THROAT", 0, 4, 58, INK, 0, 0, 270); });
  p.stroke([[D[0] + 80, D[1] - 70], [C + 560, C + 160]], 6, "#e8f8ff");
  local(p, C + 610, C + 110, 0.16, () => {
    p.poly([[-150, -60], [130, -60], [170, 0], [130, 60], [-150, 60]], "#ffe14a", 10);
    p.dot(118, 0, 12, INK);
    letter(p, "SECRET", -14, 4, 62, "#e8243a", 0, 0, 250);
  });
  // glass glare
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, R - 150, rad(198), rad(242)); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.15)"; g.lineWidth = 24; g.beginPath(); g.arc(C, C, R - 240, rad(204), rad(230)); g.stroke();
  g.restore();
  // thin brass rim
  g.save(); g.beginPath(); g.arc(C, C, R + 60, 0, Math.PI * 2); g.arc(C, C, R, 0, Math.PI * 2, true);
  const rg = g.createLinearGradient(0, C - R, 0, C + R); rg.addColorStop(0, "#fff0a8"); rg.addColorStop(0.5, "#e0b048"); rg.addColorStop(1, "#a8782a");
  g.fillStyle = rg; g.fill("evenodd"); g.restore();
  p.ell(C, C, R + 60, R + 60, null, 20); p.ell(C, C, R, R, null, 14);
  p.arc(C, C, R + 30, R + 30, 200, 250, 12, "rgba(255,255,255,0.75)");
};

// ============================================================ ear
/** the map's pulse ring (soft, 256): a red ring at alpha a */
export const fxPulse = (p: Pen, a: number, col = "#ff3a3a") => alpha(p, a, () => { p.arc(128, 128, 110, 110, 0, 360, 14, col); p.arc(128, 128, 96, 96, 0, 360, 5, "rgba(255,255,255,0.8)"); });
/** squeeze squeak lines (256 x 256): three curved pressure ticks pointing inward (to the right) + tiny stars */
export const fxSqueak = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) { const y = 70 + k * 58, d = v ? 8 : 0; p.line(qbez([60 + d, y - 26], [120 + d, y], [60 + d, y + 26], 8), "#ffffff", 10); }
  p.poly(starPts(200, 60 + 30 * v, 26, 4, 0.3), "#fff6a8", 6);
};
/** a white speech bubble (512 x 320) with a tail down-left and a word */
export const fxBubble = (p: Pen, word: string, ph: number, col = "#2a7ad8") => {
  p.poly([[150, 230], [80, 310], [220, 248]], WHITE, 10);
  p.poly(puffPts(256, 150, 220, 110, 9, 3, 1.08), WHITE, 11);
  shaky(p, word, 512, 300, 130, ph, 5, [col, col], 0, 0, 0.9, HAND);
};
/** "brrr" (512 x 256): icy blue shaky letters + shiver ticks */
export const fxBrr = (p: Pen, ph: number) => {
  for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) p.stroke([[256 + sd * (210 + 16 * k), 80 + k * 70], [256 + sd * (232 + 16 * k), 110 + k * 70], [256 + sd * (210 + 16 * k), 140 + k * 70]], 8, "#bfe6ff");
  shaky(p, "brrr", 512, 240, 140, ph, 10, ["#ffffff", "#7ac8ff"], 20, 6, 0.9);
};
/** drum strain / creak lines (256 x 256): three wavy stretch lines (v = variant) */
export const fxStrain = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) {
    const pts: P2[] = [], y0 = 70 + k * 56;
    for (let i = 0; i <= 8; i++) pts.push([30 + i * 25, y0 + (i % 2 ? -10 : 10) * (1 + 0.3 * rnd(v, i + k * 9))]);
    p.line(pts, "#ffffff", 7);
  }
};
/** one big wobbly letter (256 x 320) of the YAAAWN (lavender, sleepy) */
export const fxLetter = (p: Pen, ch: string, cols: string[]) => {
  const g = p.g; g.save(); g.font = `900 250px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 56; g.strokeStyle = WHITE; g.strokeText(ch, 128, 170);
  g.lineWidth = 34; g.strokeStyle = INK; g.strokeText(ch, 128, 170);
  g.fillStyle = vgrad(p, 60, 280, cols); g.fillText(ch, 128, 170); g.restore();
};
/** tunnel speed lines (soft, 1024 x 1024): long white streaks round the edge, the centre empty (v = variant) */
export const fxSpeed = (p: Pen, v: number, a: number) => alpha(p, a, () => {
  for (let i = 0; i < 34; i++) {
    const an = (i / 34) * Math.PI * 2 + 0.15 * rnd(v + 9, i), r0 = 330 + 120 * rnd(v + 1, i), r1 = 500 + 30 * rnd(v + 2, i), w = 4 + 9 * rnd(v + 3, i);
    const c = Math.cos(an), s = Math.sin(an), nx = -s * w, ny = c * w;
    p.poly([[512 + c * r0, 512 + s * r0], [512 + c * r1 + nx, 512 + s * r1 + ny], [512 + c * r1 - nx, 512 + s * r1 - ny]], i % 3 ? "rgba(255,255,255,0.85)" : "rgba(255,230,150,0.85)", 0);
  }
});

// ============================================================ peak
/** the giant POP! (1600 x 560): fat letters, cyan -> white, a highlight on every glyph, little bubbles round */
export const fxPop = (p: Pen, ph: number) => {
  for (let i = 0; i < 8; i++) { const x = 90 + 1420 * rnd(31 + ph, i), y = 50 + 460 * rnd(32 + ph, i), r = 16 + 26 * rnd(33, i); p.ell(x, y, r, r, "rgba(220,250,255,0.85)", 6); p.dot(x - r * 0.35, y - r * 0.35, r * 0.25, WHITE); }
  shaky(p, "POP!", 1600, 540, 420, ph * 1.7 + 0.3, 14, ["#ffffff", "#9af0ff", "#2ab0ff"], 42, 18, 0.92, FONT, true);
};
/** the CORK (256 x 256): a tapered tan cork seen side-on, speckles, little motion ticks behind it (v two drawings) */
export const fxCork = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) p.stroke([[20 + 10 * v, 90 + k * 38], [70 + 10 * v, 90 + k * 38]], 9, "rgba(255,255,255,0.9)");
  const body: P2[] = [[90, 82], [216, 66], [226, 128], [216, 190], [90, 174]];
  p.poly(body, "#d8a868", 11);
  p.clip(body, () => { p.ell(150, 170, 110, 26, "rgba(140,90,40,0.35)", 0); for (let i = 0; i < 14; i++) p.dot(100 + 110 * rnd(41, i), 85 + 85 * rnd(42, i), 4 + 4 * rnd(43, i), "rgba(120,74,30,0.6)"); });
  p.ell(220, 128, 14, 62, "#e8c08a", 9);
  p.stroke([[104, 96], [200, 84]], 8, "rgba(255,240,210,0.8)");
};

// ============================================================ bologna
/** a powder puff (soft, 512 x 512): a white bumpy cloud with a few flecks, alpha a */
export const fxPuff = (p: Pen, a: number, seed: number) => alpha(p, a, () => {
  p.poly(puffPts(256, 260, 200, 150, 9, seed, 1.18), "rgba(255,255,255,0.92)", 0);
  p.poly(puffPts(250, 270, 130, 90, 7, seed + 3, 1.2), "rgba(240,236,250,0.9)", 0);
  for (let i = 0; i < 10; i++) p.dot(60 + 390 * rnd(seed, i + 10), 70 + 360 * rnd(seed, i + 20), 6 + 8 * rnd(seed, i + 30), "rgba(255,255,255,0.9)");
});
/** a "!" (256 x 384): fat yellow exclamation with a white halo (v = tilt variant) */
export const fxBang = (p: Pen, v: number) => {
  local(p, 128, 192, -0.08 + 0.1 * v, () => {
    p.poly([[-38, -170], [38, -170], [22, 60], [-22, 60]], "#ffe14a", 11);
    p.ell(0, 128, 34, 34, "#ffe14a", 11);
    p.poly([[-24, -150], [-8, -150], [-12, 20], [-18, 20]], "rgba(255,255,255,0.85)", 0);
  });
};
/** the PUS blob (512 x 512): a glossy comic green blob, stretched along +x by st (1 = round), two tiny trailing
 *  droplets, a big highlight: cute, never gross */
export const fxPus = (p: Pen, st: number) => {
  const rx = 150 * st, ry = 150 / Math.sqrt(st), cx = 256 + 40 * (st - 1);
  for (let k = 0; k < 2; k++) { const r = 26 - 9 * k; p.ell(cx - rx - 40 - 50 * k, 256 + 10 * (k ? -1 : 1), r, r, "#6ad83a", 7); }
  const g = p.g, gr = g.createRadialGradient(cx - rx * 0.3, 256 - ry * 0.35, 10, cx, 256, Math.max(rx, ry)); gr.addColorStop(0, "#d8ff8a"); gr.addColorStop(0.6, "#6ad83a"); gr.addColorStop(1, "#3aa828");
  // a teardrop-ish body: rounder at the front (+x)
  const pts: P2[] = [];
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = c < 0 ? 1 + 0.25 * c * (st - 1) : 1; pts.push([cx + c * rx, 256 + s * ry * k]); }
  p.poly(pts, null, 0); g.fillStyle = gr; g.fill(); p.poly(pts, null, 12);
  p.ell(cx + rx * 0.15, 256 - ry * 0.4, rx * 0.36, ry * 0.18, "rgba(255,255,255,0.92)", 0, 0, 360, -10);
  p.dot(cx + rx * 0.5, 256 - ry * 0.48, Math.min(rx, ry) * 0.08, WHITE);
};
/** a green droplet (128 x 128) */
export const fxDrop = (p: Pen, col = "#6ad83a") => {
  p.poly([[64, 14], [96, 70], [64, 112], [32, 70]].map(([x, y]): P2 => [x, y]), col, 7);
  p.ell(64, 78, 32, 32, col, 0);
  p.ell(54, 66, 9, 13, "rgba(255,255,255,0.85)", 0);
};

// ============================================================ button
/** a single sweat drop (128 x 192): pale blue, a highlight */
export const fxSweat = (p: Pen) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 32; i++) { const a = (i / 32) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); const r = 44 * (s > 0 ? 1 : 1 - 0.7 * (-s) ** 1.5); pts.push([64 + c * r, 120 + s * (s > 0 ? 44 : 100)]); }
  p.poly(pts, "#bfe6ff", 9);
  p.ell(50, 118, 10, 18, "rgba(255,255,255,0.9)", 0);
};
