// OWNER: agent c (cast + fx). The "Red Alert" effect DRAWINGS (Canvas2D, each in its own canvas size; fx.ts places them):
// the SQUEAK! burst, heat shimmer, kettle STEAM jets, the pop-art RING, "!" alarm signs, the FIRE "POW!", JOLT's sparks + ZAP
// lightning, capsule speed lines, "CLUNK!", "SNAP!" + the sprung coil, "?", the "YOU'RE BLUSHING!" speech bubble, bump stars,
// the volcano FOAM, foot-tap dust, an anger scribble, the TRUST-O-METER (+ the ding sparkles + the FAKE! stamp), hearts, BEAN's
// glow rays, sparkles. Pure functions of their arguments (seeded), two-drawing alternations via `ph`.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, FONT } from "./fx_draw";

const TAU = Math.PI * 2;
const zz = (a: P2, b: P2, n: number, amp: number, seed: number): P2[] => {
  const out: P2[] = [a], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  for (let i = 1; i < n; i++) { const u = i / n, o = (i % 2 ? 1 : -1) * amp * (0.5 + 0.5 * rnd(seed, i)); out.push([a[0] + dx * u + nx * o, a[1] + dy * u + ny * o]); }
  out.push(b); return out;
};
export const sparkle = (p: Pen, x: number, y: number, r: number, col = "#fff6b0", ol = 6) => { p.poly(starPts(x, y, r, 4, 0.22), col, ol); p.dot(x, y, r * 0.16, WHITE); };

/** "SQUEAK!" (512 x 512): a jagged yellow burst, a cracked music note, two drawings */
export const fxSqueak = (p: Pen, ph: number) => {
  p.poly(starPts(256, 256, 246, 13, 0.62, 0.2 + ph * 0.1, 5, 0.3), "#fff04a", 12);
  p.poly(starPts(256, 256, 176, 13, 0.7, 0.4 + ph * 0.1, 9, 0.2), "#ff8a2a", 0);
  local(p, 256, 250, -0.12 + ph * 0.05, () => letter(p, "SQUEAK!", 0, 0, 112, vgrad(p, -56, 56, ["#ffffff", "#ffd0e0"]), 22, 0, 440));
  local(p, 120, 110, -0.4, () => { p.ell(0, 30, 24, 18, INK, 0); p.stroke([[20, 30], [20, -40], [46, -24]], 9); p.stroke([[-8, -10], [12, 6], [-2, 18], [16, 30]], 4, "#ffffff"); });
};
/** heat shimmer (256 x 512, soft): three wavy rising lines */
export const fxShimmer = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  for (let k = 0; k < 3; k++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([60 + k * 68 + 14 * Math.sin(u * 9 + ph * 1.4 + k), 480 - 440 * u]); }
    p.stroke(pts, 11, rgba("#fff0e0", 0.55 - 0.1 * k)); p.stroke(pts, 4, rgba("#ffffff", 0.7));
  }
});
/** a kettle STEAM jet (256 x 768, soft; base at the bottom centre): a tight hot core that billows into puffs; two drawings */
export const fxSteamJet = (p: Pen, ph: number, k: number) => {
  const g = p.g;
  const core = g.createLinearGradient(0, 768, 0, 300);
  core.addColorStop(0, "rgba(255,255,255,0.95)"); core.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = core; g.beginPath(); g.moveTo(112, 768); g.lineTo(144, 768); g.lineTo(170, 340); g.lineTo(86, 340); g.closePath(); g.fill();
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5 * ph) / 7, y = 700 - 620 * u, r = (24 + 70 * u) * (0.7 + 0.3 * k), x = 128 + (rnd(7 + ph, i) - 0.5) * 60 * u;
    if (y - r < 0) continue;
    p.poly(puffPts(x, y, r, r * 0.9, 7, i + 3 * ph, 1.12), rgba("#ffffff", 0.82 - 0.5 * u), 0);
    p.poly(puffPts(x - r * 0.2, y - r * 0.25, r * 0.5, r * 0.4, 5, i + 9, 1.1), rgba("#ffffff", 0.6 - 0.3 * u), 0);
  }
  for (let i = 0; i < 3; i++) p.stroke([[128 + (i - 1) * 30, 620 - 40 * ph], [128 + (i - 1) * 40, 520 - 40 * ph]], 6, rgba("#ffffff", 0.9));
};
/** the pop-art RING behind his head (1024 x 1024, soft): hot rays + a halftone ring, empty middle (alpha a) */
export const fxPopRing = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  const g = p.g;
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU + 0.04 * ph, a1 = a0 + TAU / 48;
    g.fillStyle = i % 2 ? "rgba(255,60,140,0.85)" : "rgba(255,226,60,0.9)";
    g.beginPath(); g.moveTo(512 + Math.cos(a0) * 250, 512 + Math.sin(a0) * 250); g.lineTo(512 + Math.cos(a0) * 500, 512 + Math.sin(a0) * 500); g.lineTo(512 + Math.cos(a1) * 500, 512 + Math.sin(a1) * 500); g.lineTo(512 + Math.cos(a1) * 250, 512 + Math.sin(a1) * 250); g.closePath(); g.fill();
  }
  for (let r = 270; r < 470; r += 28) for (let i = 0; i < Math.round(r / 7); i++) { const an = (i / Math.round(r / 7)) * TAU + (r / 28) * 0.2; p.dot(512 + Math.cos(an) * r, 512 + Math.sin(an) * r, 4 + 3 * ((r - 270) / 200), "rgba(255,255,255,0.55)"); }
  const fade = g.createRadialGradient(512, 512, 380, 512, 512, 512);
  fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = fade; g.fillRect(0, 0, 1024, 1024); g.restore();
});
/** a red "!" WARNING sign (256 x 256): a red triangle with a white "!" and a flashing rim */
export const fxBang = (p: Pen, ph: number) => {
  if (ph) glow(p, 128, 140, 128, "#ff3a2a", 0.6);
  p.poly([[128, 24], [236, 216], [20, 216]], "#ff2a2a", 10);
  p.poly([[128, 62], [204, 196], [52, 196]], "#ffde3a", 0);
  letter(p, "!", 128, 140, 120, INK, 0, 0);
};
/** comic burst words (512 x 512): POW! / CLUNK! / SNAP! / DING! */
export const fxWordBurst = (p: Pen, word: string, ph: number, fill = "#fff04a", inner = "#ff4a2a", seed = 3) => {
  p.poly(starPts(256, 256, 244, 12, 0.6, 0.15 + ph * 0.12, seed, 0.3), fill, 12);
  p.poly(starPts(256, 256, 170, 12, 0.7, 0.4 + ph * 0.12, seed + 4, 0.2), inner, 0);
  local(p, 256, 256, -0.1 + ph * 0.05, () => letter(p, word, 0, 0, Math.min(140, 620 / word.length), vgrad(p, -60, 60, ["#ffffff", "#fff2a0"]), 24, 0, 440));
};
/** JOLT's crackle sparks (256 x 256): little jagged bolts round a centre, two drawings */
export const fxSparks = (p: Pen, ph: number) => {
  for (let i = 0; i < 5; i++) {
    const an = (i / 5) * TAU + ph * 0.6, r0 = 60, r1 = 118, z = zz([128 + Math.cos(an) * r0, 128 + Math.sin(an) * r0], [128 + Math.cos(an + 0.2) * r1, 128 + Math.sin(an + 0.2) * r1], 3, 10, i + ph * 7);
    p.stroke(z, 12, rgba(INK, 0.9)); p.stroke(z, 5, "#fffbd0");
  }
};
/** the ZAP (2048 x 256, soft): jagged lightning from JOLT's hands (centre top) to the valve points (x 0..1 along the bottom) */
export const fxZap = (p: Pen, ph: number, xs: number[], a: number) => alpha(p, a, () => {
  const src: P2 = [1024, 40];
  for (let i = 0; i < xs.length; i++) {
    const dst: P2 = [xs[i] * 2048, 220], z = zz(src, dst, 7, 26, i * 5 + ph * 11);
    p.stroke(z, 34, "rgba(255,236,120,0.35)"); p.stroke(z, 14, "#fff27a"); p.stroke(z, 5, "#ffffff");
    glow(p, dst[0], dst[1], 46, "#fff27a", 0.8);
  }
  glow(p, src[0], src[1], 70, "#ffffff", 0.9);
});
/** capsule SPEED LINES (256 x 512, soft): vertical streaks trailing above it */
export const fxSpeed = (p: Pen, ph: number, a: number) => alpha(p, a, () => {
  for (let i = 0; i < 7; i++) { const x = 30 + i * 32 + (ph ? 8 : 0), y0 = 40 + 120 * rnd(i, 3 + ph), y1 = y0 + 200 + 160 * rnd(i, 5); p.stroke([[x, y0], [x, y1]], 6, rgba("#ffffff", 0.75)); }
});
/** the sprung COIL flying off the snapped lever (256 x 256) */
export const fxCoil = (p: Pen, ph: number) => {
  const pts: P2[] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([60 + 136 * u + 22 * Math.cos(u * 6 * TAU), 128 + 22 * Math.sin(u * 6 * TAU) * (ph ? 1 : 0.8)]); }
  p.stroke(pts, 12, INK); p.stroke(pts, 5, "#c8d0dc");
  for (let k = 0; k < 3; k++) p.stroke([[40 - k * 10, 90 + k * 24], [16 - k * 10, 84 + k * 26]], 5, INK);
};
/** a big "?" (256 x 320) */
export const fxQ = (p: Pen, v: number) => local(p, 128, 170, -0.12 + 0.12 * v, () => letter(p, "?", 0, 0, 260, vgrad(p, -130, 130, ["#ffffff", "#ffe08a"]), 34, 12));
/** "YOU'RE BLUSHING!" speech bubble (1024 x 640): the tail (from the bubble's bottom-left) ends at (tx, ty) in this canvas */
export const fxSpeech = (p: Pen, tx: number, ty: number, ph: number) => {
  const bub = puffPts(560, 250, 430, 210, 13, 17, 1.06);
  // the tail first (behind the bubble)
  p.poly([[360, 380], [470, 410], [tx, ty]], WHITE, 12);
  p.poly(bub, WHITE, 12);
  p.poly([[372, 372], [462, 398], [tx + 8, ty - 14]], WHITE, 0);
  local(p, 560, 250, -0.05 + ph * 0.03, () => {
    letter(p, "YOU'RE", 0, -78, 140, vgrad(p, -140, -16, ["#ff4a6a", "#d8102e"]), 22, 0, 720);
    letter(p, "BLUSHING!", 0, 72, 150, vgrad(p, 10, 140, ["#ff4a6a", "#d8102e"]), 24, 0, 800);
  });
};
/** bump STARS orbiting (512 x 256) at angle phase u */
export const fxBumpStars = (p: Pen, u: number) => {
  for (let i = 0; i < 4; i++) { const an = u * TAU + (i / 4) * TAU, x = 256 + Math.cos(an) * 190, y = 128 + Math.sin(an) * 70; sparkle(p, x, y, 34 + 8 * Math.sin(an), i % 2 ? "#fff27a" : "#ffffff", 6); }
};
/** the volcano's pink FOAM eruption (512 x 768, base = the crater at (256, 700)): k 0..1 how much, two fizzing drawings */
export const fxFoam = (p: Pen, k: number, ph: number) => {
  if (k <= 0.01) return;
  const h = 560 * k;
  // the fountain column + the spill down the cone sides
  for (let i = 0; i < 9; i++) {
    const u = i / 8, y = 700 - h * u, r = (46 + 70 * Math.sin(Math.PI * Math.min(1, u * 1.2))) * (0.6 + 0.4 * k), x = 256 + (rnd(3 + ph, i) - 0.5) * 50;
    p.poly(puffPts(x, y, r, r * 0.85, 8, i + ph * 5, 1.12), i % 2 ? "#ff8ac4" : "#ffb2da", 7);
  }
  for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) p.poly(puffPts(256 + sd * (70 + 40 * j) * k, 700 - 90 * j * k + 40 * j, 40 - 6 * j, 30, 6, j + 9 + sd, 1.1), "#ffa2d2", 6);
  for (let i = 0; i < 8; i++) p.ell(256 + (rnd(i, 7 + ph) - 0.5) * 340 * k, 700 - h * rnd(i, 8 + ph), 9 + 8 * rnd(i, 9), 9 + 8 * rnd(i, 9), rgba(WHITE, 0.85), 3.5);
};
/** a foot-tap DUST puff (256 x 128, soft) */
export const fxTapDust = (p: Pen, v: number) => alpha(p, 1 - v, () => { for (let i = 0; i < 4; i++) p.ell(128 + (i - 1.5) * (30 + 30 * v), 90 - 20 * v - (i % 2) * 12, 24 + 16 * v, 18 + 10 * v, "rgba(220,220,236,0.75)", 0); });
/** an anger SCRIBBLE (256 x 256): a tangled ink knot + a little lightning */
export const fxAnger = (p: Pen, ph: number) => {
  const pts: P2[] = []; for (let i = 0; i <= 50; i++) { const u = i / 50, an = u * 5 * TAU; pts.push([128 + Math.cos(an) * (40 + 40 * rnd(ph, i % 7)), 128 + Math.sin(an) * (34 + 30 * rnd(ph + 2, i % 5))]); }
  p.stroke(pts, 10, INK);
  p.stroke(zz([200, 40], [236, 100], 3, 12, ph), 9, "#ff3a2a");
};
/** a HEART (256 x 256) */
export const fxHeart = (p: Pen, ph: number) => {
  const s = 1 + 0.06 * ph;
  local(p, 128, 128, 0, () => { p.poly([[0, 96], [-104, -6], [-96, -66], [-50, -92], [0, -50], [50, -92], [96, -66], [104, -6]], "#ff4a8a", 10); p.ell(-48, -46, 22, 14, rgba(WHITE, 0.7), 0, 0, 360, -30); }, s);
};
/** THE TRUST-O-METER (1024 x 1024): a thought CLOUD (puffs trailing down-left to PIP's head) with a big round gauge: LOW (red)
 *  / mid (yellow) / MAX (green) bands, the red NEEDLE at v (0..1), "TRUST" lettering; ding sparkles (ding 0..1), the FAKE! stamp
 *  (stamp 0..1: slams in with an overshoot) */
export const fxMeter = (p: Pen, v: number, ding: number, stamp: number, ph: number) => {
  const g = p.g;
  // the thought cloud + its trailing puffs (to the bottom-left)
  p.ell(150, 930, 40, 32, WHITE, 9); p.ell(220, 862, 56, 44, WHITE, 10);
  const cl = puffPts(540, 470, 440, 400, 12, 11, 1.1);
  p.poly(cl, WHITE, 12);
  // the gauge face
  const C: P2 = [540, 520], R = 330;
  p.ell(C[0], C[1], R + 24, R + 24, "#3a3a52", 12);
  p.ell(C[0], C[1], R, R, "#fffaf0", 0);
  const band = (a0: number, a1: number, col: string) => { g.strokeStyle = col; g.lineWidth = 70; g.lineCap = "butt"; g.beginPath(); g.arc(C[0], C[1], R - 60, a0, a1); g.stroke(); };
  band(Math.PI, Math.PI * 1.36, "#ff4a4a"); band(Math.PI * 1.36, Math.PI * 1.66, "#ffd23a"); band(Math.PI * 1.66, TAU, "#3ad06a");
  for (let i = 0; i <= 10; i++) { const an = Math.PI + (i / 10) * Math.PI; p.stroke([[C[0] + Math.cos(an) * (R - 100), C[1] + Math.sin(an) * (R - 100)], [C[0] + Math.cos(an) * (R - 128), C[1] + Math.sin(an) * (R - 128)]], i % 5 ? 6 : 10, INK); }
  // LOW / MAX in the bands' ends (chunky), TRUST big under the pivot
  letter(p, "LOW", C[0] - 205, C[1] - 40, 62, "#c81a2a", 10, 0);
  letter(p, "MAX", C[0] + 205, C[1] - 40, 62, "#1a8a3a", 10, 0);
  letter(p, "TRUST", C[0], C[1] + 170, 200, vgrad(p, C[1] + 80, C[1] + 260, ["#ff6a8a", "#d8102e"]), 28, 0, 640);   // (qa B) >= 5 % of the frame height
  // the needle
  const an = Math.PI + v * Math.PI, tip: P2 = [C[0] + Math.cos(an) * (R - 50), C[1] + Math.sin(an) * (R - 50)];
  p.poly([[C[0] + Math.cos(an + 1.57) * 16, C[1] + Math.sin(an + 1.57) * 16], tip, [C[0] + Math.cos(an - 1.57) * 16, C[1] + Math.sin(an - 1.57) * 16]], "#e8202a", 7);
  p.ell(C[0], C[1], 34, 34, "#3a3a52", 7); p.dot(C[0] - 8, C[1] - 8, 7, WHITE);
  if (ding > 0.01) for (let i = 0; i < 5; i++) { const a2 = -0.3 - i * 0.5 + ph * 0.2, r = (R - 10) + 80 * ding; sparkle(p, tip[0] + Math.cos(a2) * 90 * ding, tip[1] + Math.sin(a2) * 90 * ding - 20, 30 * ding + 10 * (i % 2), i % 2 ? "#fff27a" : "#ffffff", 6); void r; }
  // (qa B) the FAKE! stamp is BIGGER than the gauge and overhangs the bubble (rotated), ink-edged so it reads over the cloud
  if (stamp > 0.01) local(p, C[0] - 10, C[1] + 10, -0.3, () => {
    const W = 470, H = 180;
    p.poly([[-W, -H], [W, -H], [W, H], [-W, H]], rgba("#ffffff", 0.55), 0);
    g.strokeStyle = INK; g.lineWidth = 40; g.strokeRect(-W + 14, -H + 14, 2 * W - 28, 2 * H - 28);
    g.strokeStyle = "#e8202a"; g.lineWidth = 26; g.strokeRect(-W + 14, -H + 14, 2 * W - 28, 2 * H - 28);
    letter(p, "FAKE!", 0, 8, 290, "#e8202a", 26, 0, 2 * W - 80);
  }, stamp);
};
/** BEAN's glow RAYS (1024 x 1024, soft, centre = his chest): warm red-gold rays round an empty middle */
export const fxRays = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  const g = p.g;
  for (let i = 0; i < 20; i++) {
    const a0 = (i / 20) * TAU + 0.05 * ph, a1 = a0 + TAU / 44;
    const gr = g.createRadialGradient(512, 512, 160, 512, 512, 512);
    gr.addColorStop(0, i % 2 ? "rgba(255,90,70,0.75)" : "rgba(255,200,90,0.75)"); gr.addColorStop(1, "rgba(255,150,80,0)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(512 + Math.cos(a0) * 160, 512 + Math.sin(a0) * 160); g.lineTo(512 + Math.cos(a0) * 512, 512 + Math.sin(a0) * 512); g.lineTo(512 + Math.cos(a1) * 512, 512 + Math.sin(a1) * 512); g.lineTo(512 + Math.cos(a1) * 160, 512 + Math.sin(a1) * 160); g.closePath(); g.fill();
  }
  glow(p, 512, 512, 420, "#ff7a4a", 0.45);
});
/** THE MEME EXIT cloud (1024 x 1024): an opaque, inked cluster of steam puffs that hides the whole head + "PSSHT!" (v 0..1 life:
 *  the puffs churn outward a little; a 0..1 opacity as it thins) */
export const fxPssht = (p: Pen, v: number, ph: number, a: number) => alpha(p, a, () => {
  const k = 0.86 + 0.14 * v;
  for (let i = 0; i < 11; i++) {
    const an = (i / 11) * TAU + 0.3 * rnd(5, i) + 0.15 * v, d = (250 + 70 * rnd(6, i)) * k, r = (205 + 60 * rnd(7, i)) * k;
    p.poly(puffPts(512 + Math.cos(an) * d, 512 + Math.sin(an) * d * 0.9, r, r * 0.88, 7, i + 4 * ph, 1.14), i % 2 ? "#eef1f8" : "#ffffff", 12);
  }
  p.poly(puffPts(512, 512, 330 * k, 300 * k, 9, 31 + ph, 1.12), "#ffffff", 12);
  p.poly(puffPts(470, 470, 160 * k, 120 * k, 7, 41, 1.12), "#f6f8fc", 0);
  local(p, 512, 520, -0.12 + 0.03 * ph, () => letter(p, "PSSHT!", 0, 0, 170, vgrad(p, -85, 85, ["#ffffff", "#bfe2ff"]), 30, 0, 620));
});
/** BEAN's LAMP HALO (512 x 512, soft, behind his head): a hot warm-white core fading through orange to red (a 0..1) */
export const fxHalo = (p: Pen, a: number) => {
  const g = p.g, gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, `rgba(255,250,226,${a})`); gr.addColorStop(0.3, `rgba(255,190,96,${0.92 * a})`); gr.addColorStop(0.6, `rgba(255,70,40,${0.6 * a})`); gr.addColorStop(1, "rgba(230,20,40,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
};
/** a single SPARKLE (256 x 256) */
export const fxTwinkle = (p: Pen, col = "#fff6b0") => { sparkle(p, 128, 128, 112, col, 9); };
void FONT;
