// OWNER: agent c (cast + fx). REUSED from door/fx_door.ts: the effect DRAWINGS from "The Door Did It" (Canvas2D, unlit cards; ink outlines; asleep's fx_draw kit underneath).
// Every function draws into a 512 x 512 card unless noted; fx.ts decides when / where / how big.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, fxRing } from "./fx_draw";

// ---------------- the spoon (the bubble's picture, the falling spoon, the ghost, the lab spoons) ----------------
/** a shiny chrome spoon centred on (x, y), len units long, tilted rot (bowl at the top) */
export const dSpoon = (p: Pen, x: number, y: number, len: number, rot = 0, ink = 8) => local(p, x, y, rot, () => {
  const g = p.g, bw = len * 0.21, bh = len * 0.27, by = -len * 0.5 + bh + 2;
  p.poly([[-len * 0.045, by + bh * 0.7], [len * 0.045, by + bh * 0.7], [len * 0.07, len * 0.5 - len * 0.03], [0, len * 0.5], [-len * 0.07, len * 0.5 - len * 0.03]], "#cfd9e6", ink);
  p.stroke([[-len * 0.012, by + bh], [-len * 0.03, len * 0.44]], len * 0.025, rgba(WHITE, 0.9));
  const gr = g.createLinearGradient(-bw, by - bh, bw, by + bh); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.55, "#dfe8f4"); gr.addColorStop(1, "#9aa8be");
  g.save(); g.beginPath(); g.ellipse(0, by, bw, bh, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.restore();
  p.ell(0, by, bw, bh, null, ink);
  p.ell(-bw * 0.3, by - bh * 0.32, bw * 0.28, bh * 0.2, rgba(WHITE, 0.95), 0, 0, 360, -30);
});
const sparkle = (p: Pen, x: number, y: number, r: number, col = "#ffffff") => { p.poly(starPts(x, y, r, 4, 0.2), col, 5); };

// ---------------- thought bubbles ----------------
/** a big round thought CLOUD with a spoon picture + words, trailing puffs down-left (to his head) */
export const dBubble = (p: Pen, text: string, spoon: boolean, ph = 0, seed = 3) => {
  const cl = puffPts(256, 206, 240, 176, 9, seed, 1.18);
  p.poly(cl, "#ffffff", 11);
  p.clip(cl, () => { p.ell(256, 60, 260, 120, "rgba(214,232,255,0.5)", 0); });
  p.poly(cl, null, 11);
  p.ell(120, 410, 36, 29, WHITE, 9); p.ell(78, 470, 20, 16, WHITE, 8);
  p.arc(172, 112, 96, 36, 190, 262, 9, rgba(WHITE, 1));
  if (spoon) { dSpoon(p, 256, text ? 118 : 205, text ? 168 : 230, 0.5, 8); sparkle(p, 330 + 4 * ph, 62, 20); }
  if (text) letter(p, text, 256, spoon ? 290 : 215, text.length > 7 ? 60 : 88, vgrad(p, 250, 335, ["#3a3a5a", "#241726"]), 0, 0, 400);
};
/** the EMPTY thought bubble (2048 x 2048, the portal 0 out face): a perfect round bubble, thick ink rim, three sad dots; the rim's
 *  OUTER edge = the card edge. n = 0..3 how many dots are lit (a slow "..." beat) */
export const dEmpty = (p: Pen, n: number) => {
  p.g.save(); p.g.scale(4, 4);
  const g = p.g, gr = g.createRadialGradient(230, 210, 20, 256, 256, 246);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.7, "#f6f9ff"); gr.addColorStop(1, "#cfdcf4");
  g.beginPath(); g.arc(256, 256, 247, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
  g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  p.arc(256, 256, 214, 214, 200, 262, 10, rgba(WHITE, 1)); p.ell(150, 132, 26, 14, WHITE, 0, 0, 360, -35);
  for (let i = 0; i < 3; i++) { const on = i < n, y = 256 - (on ? 7 : 0); p.ell(176 + i * 80, y, 21, on ? 24 : 18, on ? "#5a5a78" : "#b8c0d8", 0); }
  g.restore();
};
/** the little round puff(s) that trail a thought bubble down to the head (256 x 256) */
export const dPuffs = (p: Pen) => { p.ell(170, 76, 34, 28, WHITE, 9); p.ell(96, 168, 20, 16, WHITE, 8); };

// ---------------- pops + shards ----------------
/** a ring of glassy bubble shards flying out (v 0..1) with a few stray sparkles (512 x 512) */
export const dShards = (p: Pen, v: number, seed = 1) => {
  const r = 70 + 175 * (1 - (1 - v) * (1 - v)), a = 1 - Math.max(0, (v - 0.6) / 0.4);
  alpha(p, a, () => {
    for (let i = 0; i < 11; i++) {
      const an = (i / 11) * Math.PI * 2 + 0.3 * rnd(seed, i), rr = r * (0.82 + 0.3 * rnd(seed + 1, i)), c = Math.cos(an), s = Math.sin(an), w = 17 + 13 * rnd(seed + 2, i), L = 34 + 26 * rnd(seed + 3, i);
      const x = 256 + c * rr, y = 256 + s * rr;
      p.poly([[x + c * L, y + s * L], [x - s * w, y + c * w], [x + s * w, y - c * w]], i % 3 ? "#e6f4ff" : "#ffffff", 6);
    }
    for (let i = 0; i < 4; i++) { const an = 0.5 + i * 1.6; sparkle(p, 256 + Math.cos(an) * r * 0.55, 256 + Math.sin(an) * r * 0.55, 16 + 6 * rnd(seed, i)); }
  });
};
/** a tiny spoon sprite (256 x 256), tumbling: rot (rad); a = alpha (the blink) */
export const dSpoonSprite = (p: Pen, rot: number, a = 1) => alpha(p, a, () => dSpoon(p, 128, 128, 190, rot, 8));
/** comic lettering burst, 512 x 512: lines split on "\n" */
export const dBurst = (p: Pen, text: string, fill: string, inner: string, txt: [string, string] = ["#fff6a0", "#ff4a3a"], o: { spikes?: number; seed?: number; size?: number; tilt?: number; ph?: number } = {}) => {
  const n = o.spikes ?? 14, sd = o.seed ?? 1, ph = o.ph ?? 0;
  p.poly(starPts(256, 256, 250, n, 0.64, 0.15 + ph * 0.08, sd, 0.26), fill, 13);
  p.poly(starPts(256, 256, 180, n, 0.72, 0.4 + ph * 0.08, sd + 7, 0.18), inner, 0);
  const lines = text.split("\n"), size = o.size ?? (lines.length > 1 ? 92 : Math.min(124, (520 / Math.max(3, text.length)) * 1.5));
  local(p, 256, 262, o.tilt ?? -0.1, () => lines.forEach((l, i) => letter(p, l, 0, (i - (lines.length - 1) / 2) * size * 0.95, size, vgrad(p, -size / 2, size / 2, txt), size * 0.2, size * 0.07, 400)));
};
const checkPath = (x: number, y: number, s: number): P2[] => [[x - 0.5 * s, y + 0.02 * s], [x - 0.14 * s, y + 0.36 * s], [x + 0.56 * s, y - 0.44 * s]];
const crossPath = (x: number, y: number, s: number): P2[][] => [[[x - 0.42 * s, y - 0.42 * s], [x + 0.42 * s, y + 0.42 * s]], [[x + 0.42 * s, y - 0.42 * s], [x - 0.42 * s, y + 0.42 * s]]];
/** the big green TICK (512 x 512) on a spiky green burst, sparkles */
export const dTick = (p: Pen, ph = 0) => {
  p.poly(starPts(256, 256, 248, 16, 0.7, 0.1 + ph * 0.06, 5, 0.2), "#2fd36e", 13);
  p.poly(starPts(256, 256, 190, 16, 0.78, 0.3, 9, 0.14), "#7dfba0", 0);
  const pts = checkPath(256, 262, 270); p.stroke(pts, 76, INK); p.stroke(pts, 54, WHITE);
  sparkle(p, 90, 96, 30, "#fff27a"); sparkle(p, 430, 120, 22, "#fff27a"); sparkle(p, 410, 420, 26, "#ffffff");
};
/** the big red CROSS (512 x 512) on a spiky red burst */
export const dCross = (p: Pen, ph = 0) => {
  p.poly(starPts(256, 256, 248, 15, 0.66, 0.1 + ph * 0.06, 6, 0.24), "#ee3344", 13);
  p.poly(starPts(256, 256, 188, 15, 0.74, 0.3, 11, 0.16), "#ff7a7a", 0);
  for (const seg of crossPath(256, 258, 250)) p.stroke(seg, 80, INK);
  for (const seg of crossPath(256, 258, 250)) p.stroke(seg, 58, WHITE);
};
/** the "SAVED ✓" plate (512 x 512, spiky green): the tick is drawn, no font glyph needed */
export const dSaved = (p: Pen, ph = 0) => {
  p.poly(starPts(256, 256, 250, 15, 0.66, 0.1 + ph * 0.06, 4, 0.22), "#3fe07a", 13);
  p.poly(starPts(256, 256, 186, 15, 0.74, 0.3, 8, 0.15), "#a8ffc4", 0);
  local(p, 256, 216, -0.06, () => letter(p, "SAVED", 0, 0, 104, vgrad(p, -52, 52, ["#ffffff", "#c8ffd8"]), 22, 7, 380));
  const pts = checkPath(256, 336, 120); p.stroke(pts, 34, INK); p.stroke(pts, 20, "#ffffff");
};

// ---------------- little effects ----------------
/** a "?" (256 x 384): fat question mark; v = tilt variant */
export const dQ = (p: Pen, v: number, col: [string, string] = ["#ffffff", "#ffe08a"]) => local(p, 128, 200, -0.14 + 0.2 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, col), 40, 14));
/** the door's glint (256 x 256): a 4-point twinkle + small stars */
export const dTing = (p: Pen, v: number) => {
  p.poly(starPts(96, 140, 84, 4, 0.2, -Math.PI / 2 + v * 0.1), "#fff27a", 8); p.dot(96, 140, 15, WHITE);
  sparkle(p, 190, 70, 24, "#ffffff"); sparkle(p, 40, 226, 18, "#ffffff");
};
export const dTingWord = (p: Pen) => local(p, 128, 100, -0.16, () => letter(p, "ting!", 0, 0, 92, vgrad(p, -46, 46, ["#fffbd0", "#ffc830"]), 18, 6, 230));
/** stars from the bonk on the lintel (256 x 256) */
export const dBonk = (p: Pen, v: number) => { sparkle(p, 70, 120 + 10 * v, 40, "#fff27a"); sparkle(p, 180, 90 - 8 * v, 32, "#ffffff"); sparkle(p, 128, 190, 22, "#ffc830"); };
/** the speed streaks (1024 x 512): white streaks above + below the strip's band, three drawings */
export const dSpeed = (p: Pen, v: number) => {
  for (let i = 0; i < 22; i++) {
    const row = i % 2 ? 1 : 0, y = row ? 330 + 150 * rnd(40 + v, i) : 30 + 150 * rnd(41 + v, i), x = 1024 * rnd(42 + v, i), L = 180 + 380 * rnd(43 + v, i), w = 3 + 6 * rnd(44 + v, i);
    p.g.fillStyle = `rgba(255,255,255,${0.35 + 0.45 * rnd(45 + v, i)})`;
    p.g.beginPath(); p.g.moveTo(x - L, y); p.g.lineTo(x, y - w); p.g.lineTo(x + 30, y); p.g.lineTo(x, y + w); p.g.closePath(); p.g.fill();
  }
};
/** the POOF cloud (512 x 512): a cool grey-blue smoke cluster blooming (v 0..1) + dust stars */
export const dPoof = (p: Pen, v: number, seed = 2) => {
  const k = 0.55 + 0.5 * (1 - (1 - v) * (1 - v)), a = 1 - Math.max(0, (v - 0.55) / 0.45);
  alpha(p, a, () => {
    for (let i = 0; i < 8; i++) {
      const an = (i / 8) * Math.PI * 2 + rnd(seed, i), d = 100 * k * (0.7 + 0.5 * rnd(seed + 1, i)), x = 256 + Math.cos(an) * d, y = 256 + Math.sin(an) * d * 0.85, r = (62 + 34 * rnd(seed + 2, i)) * k;
      p.poly(puffPts(x, y, r, r * 0.9, 7, seed + i, 1.16), i % 2 ? "#dfe4f0" : "#f2f4fa", 9);
    }
    p.poly(puffPts(256, 256, 84 * k, 76 * k, 7, seed + 20, 1.16), "#ffffff", 9);
    for (let i = 0; i < 5; i++) { const an = 0.4 + i * 1.3; sparkle(p, 256 + Math.cos(an) * 200 * k, 256 + Math.sin(an) * 190 * k, 14 + 8 * rnd(seed, i + 9), "#ffffff"); }
  });
};
/** the click RING (soft, 512 x 512) */
export const dClick = (p: Pen, v: number) => { fxRing(p, 1 - v, "#bff6ff", 14 - 6 * v); };
/** the spoon's GHOST (512 x 512): a translucent white spoon with a wavy ghost tail, a tiny face and one waving arm */
export const dGhost = (p: Pen, ph: number) => {
  glow(p, 256, 230, 230, "#cfe8ff", 0.35);
  const body: P2[] = [];
  for (let i = 0; i <= 28; i++) { const a = Math.PI + (i / 28) * Math.PI; body.push([256 + Math.cos(a) * 118, 190 + Math.sin(a) * 140]); }
  const sway = ph ? 14 : -14;
  const tail: P2[] = [[366, 290], [336 + sway, 360], [300, 410], [276 - sway, 470], [256, 500], [236 + sway, 470], [212, 410], [176 - sway, 360], [146 + sway, 290]];
  p.poly([...body, ...tail], "rgba(246,250,255,0.92)", 9);
  p.ell(214, 190, 17, 21, INK, 0); p.ell(298, 190, 17, 21, INK, 0); p.dot(220, 182, 5, WHITE); p.dot(304, 182, 5, WHITE);
  p.ell(256, 246, 18, 24, "#5a5a78", 4);
  p.ell(170, 232, 22, 12, "rgba(255,150,170,0.6)", 0); p.ell(342, 232, 22, 12, "rgba(255,150,170,0.6)", 0);
  p.ell(206, 120, 24, 12, "rgba(255,255,255,0.95)", 0, 0, 360, -25);
  const a = ph ? -0.5 : 0.1;
  p.stroke([[366, 250], [412, 214 + 30 * a], [436, 160 + 40 * a]], 24, INK); p.stroke([[366, 250], [412, 214 + 30 * a], [436, 160 + 40 * a]], 14, "#f4f8ff");
  p.ell(438, 150 + 40 * a, 20, 20, "#f4f8ff", 6);
};
/** a floating word (512 x 256): e.g. "bye!" */
export const dWord = (p: Pen, word: string, cols: [string, string], tilt = -0.1) => local(p, 256, 128, tilt, () => letter(p, word, 0, 0, 150, vgrad(p, -75, 75, cols), 28, 10, 470));
/** the pop-art MEME burst (512 x 512): a hot yellow burst with a magenta offset shadow, halftone dots, lettering */
export const dMeme = (p: Pen, ph: number) => {
  p.poly(starPts(268, 272, 246, 17, 0.62, 0.12, 14, 0.28), "#ff2f8e", 0);
  const star = starPts(256, 256, 246, 17, 0.62, 0.12 + ph * 0.07, 14, 0.28);
  p.poly(star, "#ffe92e", 14);
  p.clip(star, () => { for (let y = 30; y < 500; y += 30) for (let x = ((y / 30) % 2) * 15 + 20; x < 500; x += 30) p.dot(x, y, 4.5, "rgba(255,120,60,0.55)"); });
  local(p, 256, 262, -0.08 + ph * 0.04, () => {
    letter(p, "WHAT WAS", 0, -78, 86, vgrad(p, -120, -36, ["#ffffff", "#ffe0e8"]), 20, 0, 400);
    letter(p, "I DOING", 0, 6, 100, vgrad(p, -44, 56, ["#ffffff", "#ff9ab8"]), 22, 0, 400);
    letter(p, "?!", 0, 96, 110, vgrad(p, 40, 150, ["#ff4a6a", "#e8102e"]), 22, 0, 400);
  });
};
/** pop-art action rays (1024 x 1024) round an empty middle */
export const dRays = (p: Pen, ph: number) => {
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + 0.05 * ph, a2 = a + (Math.PI / 28) * (0.7 + 0.3 * rnd(3 + ph, i)), c = Math.cos(a), s = Math.sin(a), c2 = Math.cos(a2), s2 = Math.sin(a2);
    p.g.fillStyle = i % 2 ? "rgba(255,255,255,0.55)" : "rgba(255,230,80,0.5)";
    p.g.beginPath(); p.g.moveTo(512 + c * 150, 512 + s * 150); p.g.lineTo(512 + c * 520, 512 + s * 520); p.g.lineTo(512 + c2 * 520, 512 + s2 * 520); p.g.lineTo(512 + c2 * 150, 512 + s2 * 150); p.g.closePath(); p.g.fill();
  }
};
/** a small floating tag (512 x 256): the tape measure "3 m" */
export const dTag = (p: Pen, text: string) => {
  p.poly([[40, 56], [472, 56], [472, 200], [40, 200]], "#ffd23a", 11);
  p.poly([[40, 56], [472, 56], [472, 100], [40, 100]], "#ffe680", 0); p.poly([[40, 56], [472, 56], [472, 200], [40, 200]], null, 11);
  letter(p, text, 256, 136, 104, INK, 0, 0, 400);
};
/** the flat TAPE MEASURE along a lane (128 x 2048; the TOP is the far end): frac = how much has zipped out of its case at the
 *  near end; ticks every 0.25 m of a 3 m tape */
export const dTape = (p: Pen, frac: number) => {
  const H = 2048, len = H * 0.9 * frac, y1 = H - 100, y0 = y1 - len;
  if (frac > 0.003) {
    p.poly([[22, y0], [106, y0], [106, y1], [22, y1]], "#ffd23a", 7);
    for (let i = 0; i <= 12; i++) { const y = y1 - (i / 12) * H * 0.9; if (y < y0) break; p.stroke([[22, y], [i % 2 ? 54 : 74, y]], i % 2 ? 4 : 6, INK); }
    p.poly([[22, y0 - 10], [106, y0 - 10], [106, y0 + 8], [22, y0 + 8]], "#e8302a", 5);
  }
  p.poly([[8, H - 100], [120, H - 100], [120, H - 8], [8, H - 8]], "#e8302a", 7); p.ell(64, H - 54, 24, 24, "#ffd23a", 5);
};
/** the door's landing dust (flat, 512 x 512) */
export const dDust = (p: Pen, v: number) => {
  const a = 1 - v, k = 0.5 + 0.5 * v;
  alpha(p, a, () => {
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * Math.PI * 2 + 0.2 * rnd(8, i), r = (160 + 40 * rnd(9, i)) * k, x = 256 + Math.cos(an) * r, y = 256 + Math.sin(an) * r, s = (30 + 24 * rnd(10, i)) * (0.7 + 0.5 * v);
      p.poly(puffPts(x, y, s, s, 6, 20 + i, 1.18), "rgba(236,222,200,0.95)", 0); p.ell(x - s * 0.2, y - s * 0.2, s * 0.45, s * 0.4, "rgba(255,248,236,0.9)", 0);
    }
  });
};
