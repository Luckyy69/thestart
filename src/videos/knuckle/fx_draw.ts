// OWNER: props/fx agent. Canvas2D EFFECT drawings for "Bubble Pop" (all NEW; Pen style: plum ink rims, flat comic
// colours, white halos on lettering). Every drawing is a pure function of its arguments (seeded, no Math.random), so a
// card key that encodes the arguments is a valid cache key.
//   shared   letter / shaky lettering, fxImpact (CRACK / POP bursts), fxLines (action lines), fxSpark, fxGlow
//   hook     fxCreak (windup squiggles), fxBang ("!"), fxShh, fxPanel (thought panel: bone snaps, red X stamp),
//            fxLens (magnifier: knuckle skin + a window into the gold fluid), fxBaby (the hi-res tiny baby bubble)
//   spa      fxSkid, fxDrop (DROP arrow), fxWhistle, fxWord (bloop, tick, tink, crk, pop)
//   peak     fxPop (giant POP! letters), fxRing (soft bubble ring), fxBook, fxPage
//   refill   fxConfetti, fxZzz, fxSnore (soft soap bubble)
//   study    fxTsk, fxPopPuff, fxCalPage (torn calendar page), fxSulk (rain cloud), fxCheck (green stamp)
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
/** quadratic curve through k at its middle */
const thru = (a: P2, k: P2, b: P2, n = 12) => qbez(a, [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], b, n);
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
const SERIF = "Georgia, 'DejaVu Serif', 'Liberation Serif', serif";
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
/** radial action lines (512 x 512): a ring of tapered ink spikes round an empty centre */
export const fxLines = (p: Pen, seed: number, col = INK) => {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + 0.2 * rnd(seed, i), r0 = 150 + 50 * rnd(seed, i + 30), r1 = 236 - 20 * rnd(seed, i + 60), w = 7 + 9 * rnd(seed, i + 90);
    const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c;
    p.poly([[256 + c * r0, 256 + s * r0], [256 + c * r1 + nx * w, 256 + s * r1 + ny * w], [256 + c * r1 - nx * w, 256 + s * r1 - ny * w]], col, 0);
  }
};
/** a 4-point twinkle (256 x 256) */
export const fxSpark = (p: Pen, col: string) => { p.poly(starPts(128, 128, 112, 4, 0.22), col, 9); p.dot(128, 128, 16, WHITE); };
/** a soft radial glow (soft card, 256 x 256) */
export const fxGlow = (p: Pen, col: string, a: number) => glow(p, 128, 128, 126, col, a, 0.35);
/** a small comic word (512 x 256): style picks the palette; ph = wobble phase */
export const fxWord = (p: Pen, word: string, cols: string[], ph = 0, size = 150) => shaky(p, word, 512, 240, size, ph, 8, cols, size * 0.15, size * 0.05, 0.92);

// ============================================================ hook
/** windup creak squiggles (256 x 256): three little wavy strain lines + a tiny "crk" (v = variant) */
export const fxCreak = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) {
    const pts: P2[] = [], y0 = 70 + k * 46, x0 = 30 + 18 * rnd(v + 2, k);
    for (let i = 0; i <= 8; i++) pts.push([x0 + i * 20, y0 + (i % 2 ? -9 : 9) * (1 + 0.3 * rnd(v, i + k * 9))]);
    p.stroke(pts, 9, INK);
  }
  local(p, 150, 214, -0.15 + 0.1 * v, () => letter(p, "crk", 0, 0, 58, "#fff2c0", 10, 4));
};
/** a "!" mark (256 x 384): fat orange exclamation with a white halo */
export const fxBang = (p: Pen, v: number) => {
  local(p, 128, 192, -0.08 + 0.1 * v, () => {
    p.poly([[-38, -170], [38, -170], [22, 60], [-22, 60]], "#ff8a2a", 11);
    p.ell(0, 128, 34, 34, "#ff8a2a", 11);
    p.poly([[-24, -150], [-8, -150], [-12, 20], [-18, 20]], "rgba(255,240,180,0.85)", 0);
  });
};
/** "SHHH!" (768 x 384): lilac speech puff with a tail down-left, shaky serif letters */
export const fxShh = (p: Pen, ph: number) => {
  p.poly([[230, 300], [140, 376], [300, 312]], "#f2e6ff", 10);
  p.poly(puffPts(384, 180, 350, 150, 11, 4, 1.1), "#f2e6ff", 12);
  shaky(p, "SHHH!", 768, 360, 170, ph, 6, ["#b07ae0", "#6a3aa8"], 24, 8, 0.85);
};
/** a cartoon dog-bone (local, centred at 0,0, length L) */
const bone = (p: Pen, L: number, half: 0 | 1 | 2 = 0) => {
  // half 0 = whole, 1 = left half (broken edge at x 0), 2 = right half
  const r = L * 0.13, t = L * 0.1, x0 = -L / 2 + r, x1 = L / 2 - r;
  const shaft: P2[] = [[x0, -t], [x1, -t], [x1, t], [x0, t]];
  const jag: P2[] = [[0, -t - 2], [10, -t * 0.4], [-8, 0], [12, t * 0.5], [0, t + 2]];
  const knobs = (x: number, sd: number) => { p.ell(x, -t * 1.05, r, r, "#f6efdc", 9); p.ell(x, t * 1.05, r, r, "#f6efdc", 9); p.ell(x + sd * r * 0.2, 0, r * 0.7, r * 0.9, "#f6efdc", 0); };
  if (half !== 2) knobs(x0, -1);
  if (half !== 1) knobs(x1, 1);
  if (half === 0) p.poly(shaft, "#f6efdc", 9);
  else if (half === 1) p.poly([[x0, -t], ...jag, [x0, t]], "#f6efdc", 9);
  else p.poly([...jag, [x1, t], [x1, -t]].reverse() as P2[], "#f6efdc", 9);
  p.stroke([[x0 + 10, -t * 0.45], [half === 1 ? -14 : x1 - 10, -t * 0.45]], 6, "rgba(255,255,255,0.9)");
};
/** the CUTAWAY thought panel (1024 x 1024): cloud-tail dots to the lower left (toward BEAN), a comic panel with a
 *  "MYTH:" tab, a cartoon bone that SNAPS (snap 0..1: halves rotate apart, splinters, "SNAP!"), then a rubber-stamp
 *  red X (x = stamp scale incl. squash; 0 = none) */
export const fxPanel = (p: Pen, snap: number, x: number) => {
  // tail: three thought dots
  p.ell(150, 930, 30, 26, "#fffaf0", 8); p.ell(205, 860, 44, 38, "#fffaf0", 9);
  // the panel (slightly rotated card with a drop shadow)
  local(p, 560, 470, -0.035, () => {
    p.poly(rrect(-392, -352, 412, 372, 26), "rgba(36,23,38,0.35)", 0);
    const box = rrect(-410, -370, 390, 350, 26);
    p.poly(box, "#bfe8ff", 14);
    p.clip(box, () => {
      const g = p.g, gr = g.createLinearGradient(0, -370, 0, 350); gr.addColorStop(0, "#d8f2ff"); gr.addColorStop(1, "#9fd4f2"); g.fillStyle = gr; g.fillRect(-420, -380, 830, 740);
      for (let i = -12; i < 12; i++) p.stroke([[i * 70, -380], [i * 70 + 300, 360]], 18, "rgba(255,255,255,0.18)");
      p.ell(0, 250, 300, 60, "rgba(60,110,160,0.25)", 0);
    });
    p.poly(box, null, 14);
    // MYTH tab
    local(p, -250, -360, -0.06, () => { p.poly(rrect(-120, -46, 120, 46, 18), "#ffe14a", 10); letter(p, "MYTH:", 0, 4, 64, INK, 0, 0, 220); });
    // the bone
    const s = cl01(snap), a = 0.55 * s, dx = 40 * s, dy = -26 * s;
    if (s < 0.02) local(p, 0, 40, 0, () => bone(p, 560));
    else {
      local(p, -dx, 40 + dy, -a, () => bone(p, 560, 1));
      local(p, dx, 40 + dy, a, () => bone(p, 560, 2));
      // splinters + crack lines
      for (let i = 0; i < 6; i++) { const an = rad(-150 + i * 22 + 8 * rnd(3, i)), r0 = 50 + 30 * s, r1 = 120 + 80 * s; p.stroke([[Math.cos(an) * r0, 30 + Math.sin(an) * r0], [Math.cos(an) * r1, 30 + Math.sin(an) * r1]], 10, INK); }
      for (let i = 0; i < 4; i++) local(p, (i - 1.5) * 50 * (1 + s), -60 - 70 * s * rnd(5, i), rnd(6, i) * 3, () => p.poly([[-8, -22], [8, -18], [4, 24], [-6, 20]], "#f6efdc", 6));
      local(p, 0, -210, -0.08, () => letter(p, "SNAP!", 0, 0, 120, vgrad(p, -60, 60, ["#ffffff", "#ffb03a"]), 22, 8, 560), 0.7 + 0.3 * s);
    }
    // the red X rubber stamp (with speckle holes) + "NOPE"
    if (x > 0.01) local(p, 0, 20, -0.12, () => {
      const g = p.g;
      g.save(); g.globalAlpha = 0.92;
      const arm = (sg: number) => p.poly([[-250, -190 * sg], [-190, -250 * sg], [250, 190 * sg], [190, 250 * sg]], "#e8243a", 0);
      arm(1); arm(-1);
      for (let i = 0; i < 40; i++) { const u = (rnd(11, i) - 0.5) * 460, v = (rnd(12, i) - 0.5) * 460; if (Math.abs(Math.abs(u) - Math.abs(v)) < 50) p.dot(u, v, 4 + 6 * rnd(13, i), "#ffd8d8"); }
      g.restore();
      local(p, 150, 260, 0.1, () => { g.save(); g.strokeStyle = "#e8243a"; g.lineWidth = 12; p.path(rrect(-120, -50, 120, 50, 12), true); g.stroke(); g.restore(); letter(p, "NOPE", 0, 4, 70, "#e8243a", 0, 0, 220); });
    }, x, x);
  });
};
/** the MAGNIFIER lens (1024 x 1024): brass rim + a turned wooden handle to the lower right; inside: a big close-up of
 *  the knuckle skin (peach, the classic knuckle wrinkle rings) with a round see-through window into the joint: glowing
 *  golden fluid (the baby bubble itself is the hi-res fxBaby card in front). glare streaks. */
export const fxLens = (p: Pen) => {
  const g = p.g, C = 512, R = 300;
  // handle (behind the rim)
  local(p, C, C, rad(45), () => {
    p.poly(rrect(R + 30, -34, R + 120, 34, 10), "#d8a848", 10);
    p.poly(rrect(R + 110, -44, R + 200, 44, 40), "#8a4a2a", 11);
    p.stroke([[R + 130, -24], [R + 190, -24]], 8, "rgba(255,220,180,0.5)");
  });
  // inside: skin
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const sk = g.createRadialGradient(C - 90, C - 110, 30, C, C, R * 1.1); sk.addColorStop(0, "#ffe0c8"); sk.addColorStop(1, "#f0a888");
  g.fillStyle = sk; g.fillRect(C - R, C - R, 2 * R, 2 * R);
  // pores + wrinkle rings round the window
  for (let i = 0; i < 70; i++) p.dot(C - R + 2 * R * rnd(21, i), C - R + 2 * R * rnd(22, i), 2 + 3 * rnd(23, i), "rgba(190,110,90,0.35)");
  for (let k = 0; k < 4; k++) p.arc(C, C, 175 + k * 34, 120 + k * 22, 200 + 6 * k, 340 - 6 * k, 9 - k, "rgba(170,90,80,0.55)");
  for (let k = 0; k < 3; k++) p.arc(C, C, 170 + k * 36, 116 + k * 22, 25 + 6 * k, 155 - 6 * k, 8 - k, "rgba(170,90,80,0.45)");
  // the window into the joint (gold fluid, two bone ends meeting)
  const W0 = 150;
  g.save(); g.beginPath(); g.arc(C, C, W0, 0, Math.PI * 2); g.clip();
  const fl = g.createRadialGradient(C, C, 10, C, C, W0); fl.addColorStop(0, "#fff4b8"); fl.addColorStop(0.5, "#ffc84a"); fl.addColorStop(1, "#d88a1a");
  g.fillStyle = fl; g.fillRect(C - W0, C - W0, 2 * W0, 2 * W0);
  p.ell(C - 190, C, 130, 150, "#eaf4ff", 9); p.ell(C + 195, C, 130, 150, "#eaf4ff", 9);
  p.ell(C - 200, C - 50, 40, 70, "rgba(255,255,255,0.7)", 0);
  g.restore();
  p.ell(C, C, W0, W0, null, 10);
  p.arc(C, C, W0 + 12, W0 + 12, 190, 260, 8, "rgba(255,255,255,0.6)");
  // glass glare
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 34; g.beginPath(); g.arc(C, C, R - 40, rad(195), rad(245)); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 12; g.beginPath(); g.arc(C, C, R - 80, rad(200), rad(228)); g.stroke();
  g.restore();
  // brass rim
  g.save(); g.beginPath(); g.arc(C, C, R + 46, 0, Math.PI * 2); g.arc(C, C, R, 0, Math.PI * 2, true);
  const rg = g.createLinearGradient(0, C - R, 0, C + R); rg.addColorStop(0, "#fff0a8"); rg.addColorStop(0.5, "#e0b048"); rg.addColorStop(1, "#a8782a");
  g.fillStyle = rg; g.fill("evenodd"); g.restore();
  p.ell(C, C, R + 46, R + 46, null, 14); p.ell(C, C, R, R, null, 10);
  p.arc(C, C, R + 23, R + 23, 200, 250, 8, "rgba(255,255,255,0.75)");
};
/** the tiny BABY BUBBLE (1024 x 1024, transparent surround; hi-res for the dive): glossy cyan-white sphere, a curl,
 *  rosy cheeks; eyes closed (born 0) -> big shiny open eyes (born 1); blink = 0..1 lid */
export const fxBaby = (p: Pen, born: number) => {
  const g = p.g, C = 512, R = 300;
  glow(p, C, C, R * 1.45, "#ffffff", 0.55, 0.6);
  const gr = g.createRadialGradient(C - 100, C - 120, 20, C, C, R); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.55, "#d8f6ff"); gr.addColorStop(1, "#8ad0f0");
  g.fillStyle = gr; g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.fill();
  p.ell(C, C, R, R, null, 16);
  // rainbow sheen + highlight
  p.arc(C, C, R - 26, R - 26, 20, 80, 14, "rgba(255,160,220,0.45)"); p.arc(C, C, R - 44, R - 44, 25, 75, 10, "rgba(140,255,200,0.4)");
  p.ell(C - 120, C - 150, 70, 40, "rgba(255,255,255,0.95)", 0, 0, 360, -35); p.dot(C - 40, C - 210, 18, WHITE);
  // curl on top
  p.stroke(thru([C - 10, C - R + 10], [C + 40, C - R - 70], [C + 70, C - R - 20], 10), 14, INK);
  // cheeks
  p.ell(C - 160, C + 80, 46, 28, "rgba(255,130,170,0.5)", 0); p.ell(C + 160, C + 80, 46, 28, "rgba(255,130,170,0.5)", 0);
  const o = cl01(born);
  if (o < 0.5) { p.arc(C - 95, C + 10, 44, 30, 20, 160, 14); p.arc(C + 95, C + 10, 44, 30, 20, 160, 14); }
  else {
    for (const sd of [-1, 1]) {
      const ex = C + sd * 95, ey = C + 5;
      p.ell(ex, ey, 62, 76, WHITE, 13); p.ell(ex + 6, ey + 10, 44, 56, INK, 0);
      p.dot(ex - 10, ey - 12, 18, WHITE); p.dot(ex + 18, ey + 28, 8, WHITE);
      p.stroke([[ex - 40 * sd, ey - 78], [ex - 60 * sd, ey - 100]], 9); p.stroke([[ex - 10 * sd, ey - 84], [ex - 18 * sd, ey - 108]], 9);
    }
  }
  // tiny "o" mouth
  p.ell(C, C + 120, o < 0.5 ? 22 : 30, o < 0.5 ? 10 : 30, o < 0.5 ? INK : "#c8406a", 10);
};

// ============================================================ spa
/** skid squeak lines (512 x 256): three speed streaks to the left + tiny squeak puffs */
export const fxSkid = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) { const y = 70 + k * 56, x0 = 40 + 40 * rnd(v + 1, k); p.line([[x0, y], [380 - 30 * k, y]], WHITE, 12); }
  for (let k = 0; k < 3; k++) p.poly(puffPts(420 + 26 * k, 90 + 50 * k, 26, 20, 6, k + v), "#fff6e0", 6);
};
/** the pressure DROP arrow (512 x 768): a fat cyan arrow plunging down with "DROP!" on it, speed streaks */
export const fxDrop = (p: Pen, ph: number) => {
  for (let k = 0; k < 3; k++) p.stroke([[140 + k * 116, 40 + 20 * rnd(ph, k)], [140 + k * 116, 220 + 30 * rnd(ph + 1, k)]], 10, "rgba(36,23,38,0.6)");
  const arr: P2[] = [[180, 140], [332, 140], [332, 470], [440, 470], [256, 730], [72, 470], [180, 470]];
  p.poly(arr, "#7ad8ff", 13);
  p.clip(arr, () => { p.poly([[180, 140], [230, 140], [230, 500], [140, 500]], "rgba(255,255,255,0.45)", 0); p.ell(256, 700, 160, 60, "rgba(30,90,170,0.35)", 0); });
  p.poly(arr, null, 13);
  local(p, 256, 330, -Math.PI / 2, () => letter(p, "DROP!", 0, 0, 104, vgrad(p, -50, 50, ["#ffffff", "#e8f8ff"]), 18, 0, 320));
};
/** the lifeguard's silver WHISTLE on a red cord end (256 x 256) */
export const fxWhistle = (p: Pen) => {
  p.stroke(thru([60, 60], [40, 120], [92, 150], 8), 10, "#e8243a");
  p.poly(rrect(84, 120, 200, 186, 26), "#d8e0ec", 10);
  p.ell(206, 140, 22, 16, "#b8c4d4", 8);
  p.ell(150, 156, 18, 18, "#6a7a90", 6);
  p.stroke([[104, 132], [170, 132]], 7, WHITE);
};

// ============================================================ peak
/** the giant POP! (1600 x 640): fat bubble letters, cyan -> white, a highlight on every glyph, little bubbles round */
export const fxPop = (p: Pen, ph: number) => {
  for (let i = 0; i < 9; i++) { const x = 90 + 1420 * rnd(31 + ph, i), y = 60 + 520 * rnd(32 + ph, i), r = 18 + 30 * rnd(33, i); p.ell(x, y, r, r, "rgba(220,250,255,0.8)", 6); p.dot(x - r * 0.35, y - r * 0.35, r * 0.25, WHITE); }
  shaky(p, "POP!", 1600, 600, 470, ph * 1.7 + 0.3, 16, ["#ffffff", "#9af0ff", "#2ab0ff"], 46, 20, 0.92, FONT, true);
};
/** a soft concentric bubble RING (soft card, 512 x 512): thin cyan-white ring + an iridescent highlight arc */
export const fxRing = (p: Pen, a: number) => {
  alpha(p, a, () => {
    p.ell(256, 256, 236, 236, null, 0);
    p.arc(256, 256, 232, 232, 0, 360, 10, "rgba(190,245,255,0.9)");
    p.arc(256, 256, 222, 222, 190, 260, 12, "rgba(255,255,255,0.95)");
    p.arc(256, 256, 222, 222, 20, 70, 8, "rgba(255,170,230,0.7)");
  });
};
const BOOK_COLS = ["#e8243a", "#2a8ae8", "#3ab05a", "#ffb02a", "#9a5ae0"];
/** a flying open BOOK (256 x 256): cover colour by seed, pages flap (v = 0/1 two drawings) */
export const fxBook = (p: Pen, seed: number, v: number) => {
  const c = BOOK_COLS[seed % BOOK_COLS.length], fl = v ? 34 : -6;
  p.poly([[20, 150], [128, 176], [236, 150], [226, 96], [128, 120], [30, 96]], c, 9);
  p.poly([[34, 140 - fl * 0.2], [128, 162], [128, 104 - fl], [40, 76 - fl * 0.6]], "#fffaf0", 8);
  p.poly([[222, 140 - fl * 0.2], [128, 162], [128, 104 - fl], [216, 76 - fl * 0.6]], "#fffaf0", 8);
  for (let i = 0; i < 3; i++) { p.stroke([[56, 108 + i * 14 - fl * 0.4], [112, 124 + i * 14 - fl * 0.8]], 4, "rgba(36,23,38,0.4)"); p.stroke([[144, 124 + i * 14 - fl * 0.8], [200, 108 + i * 14 - fl * 0.4]], 4, "rgba(36,23,38,0.4)"); }
};
/** a loose PAGE (128 x 160) */
export const fxPage = (p: Pen, seed: number) => {
  p.poly([[14, 12], [114, 8 + 6 * rnd(seed, 1)], [118, 148], [10, 152]], "#fffaf0", 7);
  for (let i = 0; i < 6; i++) p.stroke([[26, 34 + i * 18], [100 - 20 * rnd(seed, i), 34 + i * 18]], 4, "rgba(36,23,38,0.35)");
};

// ============================================================ refill
/** a confetti bit (64 x 64): shape 0 strip, 1 dot, 2 squiggle */
export const fxConfetti = (p: Pen, col: string, shape: number) => {
  if (shape === 0) p.poly([[14, 22], [50, 18], [52, 42], [16, 46]], col, 4);
  else if (shape === 1) p.ell(32, 32, 18, 18, col, 4);
  else p.line([[10, 40], [22, 22], [34, 42], [46, 22], [56, 36]], col, 7);
};
/** "Z z z" (512 x 512) lavender letters rising to the upper right (ph wobble) */
export const fxZzz = (p: Pen, ph: number) => {
  const zs: [number, number, number][] = [[140, 380, 150], [270, 250, 110], [380, 140, 80]];
  zs.forEach(([x, y, s], i) => local(p, x + 8 * Math.sin(ph + i), y, -0.2 + 0.1 * Math.sin(ph * 1.3 + i), () => letter(p, i ? "z" : "Z", 0, 0, s, vgrad(p, -s / 2, s / 2, ["#ffffff", "#c8b8ff"]), s * 0.18, s * 0.06)));
};
/** a soap SNORE bubble (soft card, 256 x 256) */
export const fxSnore = (p: Pen, a: number) => {
  alpha(p, a, () => {
    const g = p.g, gr = g.createRadialGradient(100, 96, 8, 128, 128, 118); gr.addColorStop(0, "rgba(255,255,255,0.55)"); gr.addColorStop(0.7, "rgba(200,240,255,0.25)"); gr.addColorStop(1, "rgba(160,220,255,0.6)");
    g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 116, 0, Math.PI * 2); g.fill();
    p.arc(128, 128, 114, 114, 0, 360, 7, "rgba(90,150,200,0.8)");
    p.ell(88, 82, 26, 14, "rgba(255,255,255,0.95)", 0, 0, 360, -35);
    p.arc(128, 128, 100, 100, 20, 70, 6, "rgba(255,170,230,0.6)");
  });
};

// ============================================================ study
/** "TSK TSK!" (1024 x 384): magenta shaky letters + three wag arcs */
export const fxTsk = (p: Pen, ph: number) => {
  for (let k = 0; k < 3; k++) p.arc(512, 360, 470 - k * 40, 150 - k * 20, 215 + 4 * k, 325 - 4 * k, 9, "rgba(36,23,38,0.55)");
  shaky(p, "TSK TSK!", 1024, 330, 150, ph, 8, ["#ffd0e0", "#e83a7a"], 22, 8, 0.82);
};
/** a happy little "pop!" (256 x 256): white burst + tiny bubbles */
export const fxPopPuff = (p: Pen, seed: number) => {
  p.poly(starPts(128, 136, 92, 8, 0.6, 0.2, seed, 0.3), "#e8fbff", 8);
  for (let i = 0; i < 4; i++) { const a = rad(-160 + i * 45), r = 104; p.ell(128 + Math.cos(a) * r, 136 + Math.sin(a) * r, 13, 13, "rgba(220,250,255,0.9)", 4); }
  letter(p, "pop!", 128, 140, 58, "#2a9aff", 10, 3);
};
/** a torn-off CALENDAR page (256 x 352): cream, torn top edge, the big red year */
export const fxCalPage = (p: Pen, year: number) => {
  const top: P2[] = []; for (let i = 0; i <= 12; i++) top.push([10 + i * 19.7, 18 + 10 * rnd(year, i)]);
  const pts: P2[] = [...top, [246, 340], [10, 340]];
  p.poly(pts, "#fbf4e2", 7);
  letter(p, "YEAR", 128, 84, 34, "#6a5a4a", 0);
  letter(p, String(year), 128, 190, 92, "#d8302a", 0, 0, 230, SERIF, 900);
  p.stroke([[40, 268], [216, 268]], 4, "rgba(36,23,38,0.35)"); p.stroke([[40, 296], [180, 296]], 4, "rgba(36,23,38,0.35)");
};
/** the RIGHT hand's sulk cloud (384 x 384): grey cloud, a frown, drizzle (v = rain phase) */
export const fxSulk = (p: Pen, v: number) => {
  for (let i = 0; i < 6; i++) { const x = 100 + i * 38, y = 250 + ((v * 30 + i * 37) % 90); p.stroke([[x, y], [x - 8, y + 30]], 8, "#7ab0e8"); }
  p.poly(puffPts(192, 170, 150, 86, 9, 7, 1.2), "#a8a8b8", 10);
  p.clip(puffPts(192, 170, 150, 86, 9, 7, 1.2), () => p.ell(210, 220, 160, 60, "#8a8a9c", 0));
  p.poly(puffPts(192, 170, 150, 86, 9, 7, 1.2), null, 10);
  p.dot(160, 160, 9); p.dot(226, 160, 9);
  p.arc(193, 200, 30, 16, 200, 340, 8);
};
/** the green CHECK stamp (512 x 512): rounded stamp border + a fat tick + "OK!" */
export const fxCheck = (p: Pen, a = 1) => {
  alpha(p, a, () => {
    local(p, 256, 256, -0.12, () => {
      const g = p.g;
      g.save(); g.strokeStyle = "#2ec05a"; g.lineWidth = 22; p.path(rrect(-200, -200, 200, 200, 40), true); g.stroke(); g.restore();
      p.line([[-120, 0], [-30, 100], [140, -120]], "#3ae06a", 62);
      p.stroke([[-112, -4], [-36, 80]], 12, "rgba(255,255,255,0.7)");
      for (let i = 0; i < 24; i++) { const u = (rnd(41, i) - 0.5) * 360, v = (rnd(42, i) - 0.5) * 360; p.dot(u, v, 2 + 4 * rnd(43, i), "rgba(255,255,255,0.35)"); }
    });
  });
};
