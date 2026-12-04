// OWNER: agent c (cast + fx). The effect DRAWINGS for "Deja Vu" (Canvas2D, unlit cards, plum ink rims, flat comic colours;
// fx.ts decides when / where / how big). Canvas sizes noted per drawing. Pure functions of their arguments (seeded).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, shaky, FONT, HAND } from "./fx_draw";
import { drawWordCard } from "./fx_port";

const sparkle = (p: Pen, x: number, y: number, r: number, col = WHITE, ol = 5) => { p.poly(starPts(x, y, r, 4, 0.2), col, ol); };
const HOT = ["#fff6a0", "#ffb020", "#e8202a"];

/** THE "I KNOW THIS!" SHOUT BUBBLE (1024 x 768): a huge jagged comic burst (white-yellow, ink rim, a drop shadow) with a fat
 *  pointer toward the bottom-left (BEAN's mouth), two lines of hot wobbling lettering; ph = the frame-pair wobble (0 / 1) */
export const dKnow = (p: Pen, ph: number) => {
  const cx = 540, cy = 340, n = 22;
  const ring = starPts(0, 0, 1, n, 0.84, 0.1 + 0.05 * ph, 17 + ph, 0.12).map(([x, y]) => [cx + x * 470, cy + y * 300] as P2);
  // the pointer: a jagged wedge from the bubble's lower-left rim down toward the corner
  const tail: P2[] = [[250, 520], [70, 740], [380, 590]];
  const sh = (pts: P2[]) => pts.map(([x, y]) => [x + 16, y + 18] as P2);
  p.poly(sh(ring), rgba("#241726", 0.35), 0); p.poly(sh(tail), rgba("#241726", 0.35), 0);
  p.poly(tail, "#fff27a", 12);
  p.poly(ring, "#fff27a", 14);
  p.poly(starPts(0, 0, 1, n, 0.88, 0.3 + 0.05 * ph, 23 + ph, 0.1).map(([x, y]) => [cx + x * 400, cy + y * 248] as P2), WHITE, 0);
  p.poly([[262, 512], [150, 640], [350, 572]], WHITE, 0);
  shaky(p, "I KNOW", 1024, 768, 190, ph * 1.7, 7, HOT, 30, 12, 0.9, FONT, true, 250);
  shaky(p, "THIS!", 1024, 768, 210, ph * 1.7 + 0.9, 7, HOT, 32, 12, 0.9, FONT, true, 440);
  // little "!" ticks round the rim (confidence)
  for (let i = 0; i < 3; i++) local(p, 930 - i * 50, 90 + i * 30, 0.4 + 0.1 * i, () => p.line([[0, -30], [0, 10]], "#e8202a", 14), 1);
};

/** THE "100% SURE" RUBBER STAMP imprint (800 x 600): red double-ruled frame, "100%" over "SURE" (each ~37 % of the height), rough
 *  ink (seeded knock-outs); a white halo so it reads on the pop-art street */
export const dSure = (p: Pen) => {
  const g = p.g, R = "#e0242a";
  const frame = (w: number, col: string) => { g.lineJoin = "round"; g.lineWidth = w; g.strokeStyle = col; g.strokeRect(34, 34, 732, 532); };
  frame(56, WHITE); frame(30, R);
  g.lineWidth = 9; g.strokeStyle = R; g.strokeRect(66, 66, 668, 468);
  letter(p, "100%", 400, 196, 224, R, 0, 16, 620);
  letter(p, "SURE", 400, 410, 230, R, 0, 16, 620);
  g.save(); g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 110; i++) { g.fillStyle = "rgba(0,0,0,0.85)"; g.beginPath(); g.arc(40 + 720 * rnd(611, i), 40 + 520 * rnd(612, i), 2 + 5 * rnd(613, i), 0, Math.PI * 2); g.fill(); }
  g.restore();
};

/** a dust ring round a landed stamp (soft, 1024 x 512): puffs along a flat ellipse, v 0..1 spreading + fading */
export const dStampDust = (p: Pen, v: number) => alpha(p, 1 - v * v, () => {
  for (let i = 0; i < 16; i++) {
    const an = (i / 16) * Math.PI * 2 + 0.2 * rnd(77, i), rx = 380 + 90 * v, ry = 170 + 50 * v, s = (30 + 22 * rnd(78, i)) * (1 + 0.4 * v);
    const x = 512 + Math.cos(an) * rx, y = 256 + Math.sin(an) * ry;
    p.poly(puffPts(x, y, s, s * 0.85, 6, 80 + i, 1.18), "rgba(255,240,214,0.95)", 0);
  }
});

/** a soft "familiar" SHIMMER (soft, 512 x 512): two thin ghost-echo rings slightly offset (double vision), alpha a, ph = drift */
export const dShimmer = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  // QA fix: a twinkling halo of little warm / cool SPARKLES just outside the head outline (the old thin arcs read as fishbowl glass)
  const an = [-172, -140, -112, -68, -40, -8, 12, 168];
  an.forEach((d, k) => {
    const r = 228 + 10 * Math.sin(ph * 1.5 + k), x = 256 + Math.cos((d * Math.PI) / 180) * r, y = 256 + Math.sin((d * Math.PI) / 180) * r * 0.92;
    const sz = 10 + 9 * (0.5 + 0.5 * Math.sin(ph * 2 + k * 2.1));
    sparkle(p, x, y, sz, k % 2 ? "#c8ecff" : "#fff2a8", 3);
  });
});

/** a little "?" (256 x 384): fat cream "?" (v tilt variant) */
export const dQm = (p: Pen, v: number) => local(p, 128, 200, -0.16 + 0.14 * v, () => letter(p, "?", 0, 0, 290, vgrad(p, -145, 145, ["#ffffff", "#ffe08a"]), 38, 14));

/** a cluster of 4-point stars (256 x 256): v = which drawing (frame pairs) */
export const dStars = (p: Pen, v: number, col = "#fff27a") => {
  sparkle(p, 80, 110 + 8 * v, 56 - 8 * v, col, 7);
  sparkle(p, 186, 70 - 6 * v, 34 + 8 * v, WHITE, 6);
  sparkle(p, 168, 190, 26 + 6 * v, col, 5);
  p.dot(80, 110 + 8 * v, 9, WHITE);
};

/** a DING flash ring (soft, 512 x 512): a hot amber ring + rays, v 0..1 spreading out + fading */
export const dDing = (p: Pen, v: number) => {
  const a = 1 - v * v, r = 120 + 110 * v;
  glow(p, 256, 256, 250, "#ffd060", 0.55 * a, 0.35);
  alpha(p, a, () => {
    p.arc(256, 256, r, r, 0, 360, 22 - 10 * v, "#fff0a0");
    p.arc(256, 256, r - 14, r - 14, 200, 290, 8, WHITE);
    for (let i = 0; i < 12; i++) {
      const an = (i / 12) * Math.PI * 2 + 0.13, r0 = r + 18, r1 = r + 46 + 20 * v;
      p.stroke([[256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1]], 10, "#fff6c0");
    }
  });
};

/** a SOUND WORD on a jagged burst (1024 x 512) (BOOP! / ERROR!): ph = the 2-drawing wobble (frame pairs) */
export const dSound = (p: Pen, word: string, ph: number, burst: [string, string], txt: string[], tilt = -0.08, size = 230) => {
  const n = 18, st = starPts(512, 256, 250, n, 0.72, 0.1 + 0.06 * ph, 3 + ph, 0.22).map(([x, y]) => [512 + (x - 512) * 1.85, y] as P2);
  p.poly(st.map(([x, y]) => [x + 14, y + 14] as P2), rgba("#241726", 0.35), 0);
  p.poly(st, burst[0], 12);
  p.poly(starPts(512, 256, 190, n, 0.8, 0.35 + 0.06 * ph, 9 + ph, 0.16).map(([x, y]) => [512 + (x - 512) * 1.85, y] as P2), burst[1], 0);
  local(p, 512, 262, tilt + (ph ? 0.015 : -0.015), () => local(p, -512, -256, 0, () => shaky(p, word, 1024, 512, size, ph * 1.7, 6, txt, size * 0.15, size * 0.05, 0.9, FONT, true, 256)));
};

/** the clerk's "!!" SHOUT BURST (512 x 512): a spiky red-orange burst with two fat "!" (ph = frame-pair wobble) */
export const dShout = (p: Pen, ph: number) => {
  p.poly(starPts(256, 256, 248, 15, 0.6, 0.15 + 0.07 * ph, 31 + ph, 0.3).map(([x, y]) => [x + 12, y + 12] as P2), rgba("#241726", 0.35), 0);
  p.poly(starPts(256, 256, 248, 15, 0.6, 0.15 + 0.07 * ph, 31 + ph, 0.3), "#ff5a3a", 13);
  p.poly(starPts(256, 256, 176, 15, 0.7, 0.4 + 0.07 * ph, 37 + ph, 0.2), "#ffd84a", 0);
  local(p, 256, 262, -0.12 + (ph ? 0.04 : -0.02), () => letter(p, "!!", 0, 0, 250, vgrad(p, -125, 125, ["#ffffff", "#ffe08a"]), 40, 12));
};

/** jump SPEED LINES (512 x 512): short vertical streaks (white with ink), v = drawing */
export const dJump = (p: Pen, v: number) => {
  for (let i = 0; i < 7; i++) {
    const x = 60 + 392 * (i / 6) + 14 * rnd(41 + v, i), y0 = 90 + 120 * rnd(42 + v, i), L = 160 + 140 * rnd(43 + v, i);
    p.line([[x, y0], [x, y0 + L]], WHITE, 10 + 4 * rnd(44, i));
  }
};

/** THE MOTH (256 x 256): a dusty little moth, fuzzy body, wings UP (wing 0) or DOWN (wing 1), feathery antennae, two dot eyes */
export const dMoth = (p: Pen, wing: number) => {
  const col = "#c8b89a", dk = "#8a7a62", up = wing === 0;
  for (const s of [-1, 1]) {
    const fw: P2[] = up ? [[128, 120], [128 + s * 40, 30], [128 + s * 112, 40], [128 + s * 104, 110], [128 + s * 20, 136]] : [[128, 124], [128 + s * 70, 96], [128 + s * 118, 132], [128 + s * 94, 168], [128 + s * 18, 140]];
    const hw: P2[] = up ? [[128, 140], [128 + s * 60, 132], [128 + s * 80, 176], [128 + s * 30, 186]] : [[128, 146], [128 + s * 58, 160], [128 + s * 60, 200], [128 + s * 22, 190]];
    p.poly(hw, "#b8a888", 7);
    p.poly(fw, col, 7);
    const c: P2 = [(fw[1][0] + fw[2][0] + fw[3][0]) / 3, (fw[1][1] + fw[2][1] + fw[3][1]) / 3];
    p.ell(c[0], c[1], 12, 10, dk, 0); p.dot(c[0] + s * 18, c[1] + 12, 5, dk);
  }
  p.ell(128, 150, 18, 46, "#a89878", 7);
  for (let i = 0; i < 3; i++) p.stroke([[114, 140 + i * 16], [142, 140 + i * 16]], 3, rgba("#6a5a42", 0.6));
  p.ell(128, 102, 20, 18, "#b8a888", 7);
  p.dot(120, 98, 5, INK); p.dot(136, 98, 5, INK);
  for (const s of [-1, 1]) { p.stroke([[128 + s * 8, 88], [128 + s * 26, 56], [128 + s * 44, 44]], 5); for (let k = 0; k < 3; k++) p.stroke([[128 + s * (16 + k * 9), 74 - k * 10], [128 + s * (26 + k * 9), 78 - k * 10]], 3); }
};

/** a soft DUST PUFF (soft, 512 x 384): drawer dust, v 0..1 rising + fading */
export const dDust = (p: Pen, v: number) => alpha(p, 0.85 * (1 - v), () => {
  for (let i = 0; i < 6; i++) {
    const x = 120 + 270 * rnd(51, i), y = 300 - 160 * v - 60 * rnd(52, i), r = (34 + 26 * rnd(53, i)) * (0.7 + 0.6 * v);
    p.poly(puffPts(x, y, r, r * 0.8, 6, 54 + i, 1.16), "rgba(220,208,186,0.9)", 0);
  }
  for (let i = 0; i < 8; i++) p.dot(80 + 350 * rnd(55, i), 260 - 220 * v * rnd(56, i), 5, "rgba(240,232,214,0.9)");
});

/** the alarm's sad "wee-oo" (1024 x 384): droopy lettering along a sagging line, the letters shrinking + drooping toward the end
 *  (ph 0..1 slow drift) + a weary sound wave arc */
export const dWeeOo = (p: Pen, ph: number) => {
  const s = "wee-oo...", n = s.length;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), x = 90 + 840 * u, y = 120 + 170 * u * u + 8 * Math.sin(ph * 6.28 + i), sz = 170 - 80 * u;
    local(p, x, y, 0.15 + 0.5 * u * u, () => letter(p, s[i], 0, 0, sz, vgrad(p, -sz / 2, sz / 2, ["#ffd0d0", "#ff4a4a"]), sz * 0.16, sz * 0.06, undefined, HAND));
  }
};

/** the volunteer's THOUGHT BUBBLE (1024 x 640): a bumpy cloud, the LURE word card inside with its big red "?" */
export const dSleep = (p: Pen, word: string) => {
  p.poly(puffPts(512, 320, 470, 280, 13, 91, 1.12).map(([x, y]) => [x + 14, y + 16] as P2), rgba("#241726", 0.3), 0);
  p.poly(puffPts(512, 320, 470, 280, 13, 91, 1.12), WHITE, 12);
  p.poly(puffPts(500, 300, 360, 200, 11, 95, 1.1), "#f4f6ff", 0);
  drawWordCard(p.g, 470, 330, 210, word, { q: 1 });
};
/** a little thought PUFF (256 x 256) */
export const dPuff = (p: Pen) => { p.poly(puffPts(128, 128, 110, 92, 7, 97, 1.14), WHITE, 10); };

/** a card POP (512 x 256: the card's width spans the middle 60 %): short rays off both ends + a few stars, v 0..1 out + fade */
export const dCardPop = (p: Pen, v: number) => alpha(p, 1 - v * v, () => {
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const an = (i - 1) * 0.45, x0 = 256 + s * (170 + 20 * v), L = 50 + 30 * v;
    p.line([[x0, 128 + Math.sin(an) * 30], [x0 + s * Math.cos(an) * L, 128 + Math.sin(an) * (30 + L)]], "#fff27a", 10);
  }
  sparkle(p, 70 + 20 * v, 40, 22, WHITE, 4); sparkle(p, 440 - 20 * v, 210, 18, "#fff27a", 4);
});

/** a click flash (512 x 512): a small cyan ring + a star (v 0..1) */
export const dClick = (p: Pen, v: number) => alpha(p, 1 - v * v, () => {
  p.arc(256, 256, 80 + 120 * v, 80 + 120 * v, 0, 360, 16 - 8 * v, "#bff6ff");
  sparkle(p, 256, 256, 90 - 40 * v, WHITE, 8);
});

/** "nope" SHAKE LINES (512 x 256): two little arc pairs either side of the head (v = drawing) */
export const dNope = (p: Pen, v: number) => {
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
    const r = 70 + 34 * k, cx = 256 + s * (110 + 10 * v);
    p.arc(cx, 128, r * 0.5, r, s > 0 ? -50 : 130, s > 0 ? 50 : 230, 10, k ? WHITE : INK);
  }
};

/** the blinds' PULL CORD (64 x 1024): a thin cord top to bottom-80, a wooden toggle at the bottom; k = light 0..1 (dark at the turn) */
export const dCord = (p: Pen, k: number) => {
  const mix = (a: number) => Math.round(a * (0.35 + 0.65 * k));
  const cord = `rgb(${mix(236)},${mix(226)},${mix(204)})`, wood = `rgb(${mix(196)},${mix(138)},${mix(82)})`;
  p.g.fillStyle = cord; p.g.fillRect(28, 0, 8, 944);
  p.g.strokeStyle = rgba("#241726", 0.8); p.g.lineWidth = 3; p.g.strokeRect(28, 0, 8, 944);
  p.ell(32, 970, 18, 44, wood, 6);
};

/** THE "zzz" Z (256 x 256): fat pale-blue Z (v tilt) */
export const dZ = (p: Pen, v: number) => local(p, 128, 132, -0.16 + 0.12 * v, () => letter(p, "Z", 0, 0, 200, vgrad(p, -100, 100, ["#ffffff", "#9ab8ff"]), 26, 10));

/** a hot SPARK (256 x 256): an orange-gold 4-point star with a glow (soft) */
export const dHot = (p: Pen, v: number) => {
  glow(p, 128, 128, 120, "#ffb02a", 0.7);
  p.poly(starPts(128, 128, 100 - 20 * v, 4, 0.2, -Math.PI / 2 + 0.3 * v), "#fff2a8", 0);
  p.dot(128, 128, 18, WHITE);
};

/** a big "!" (256 x 384): red-orange exclamation with stars (v = drawing) */
export const dBang = (p: Pen, v: number) => {
  local(p, 128, 200, 0.08 - 0.12 * v, () => letter(p, "!", 0, 0, 300, vgrad(p, -150, 150, ["#fff6a0", "#ff4a2a"]), 40, 14));
  sparkle(p, 40, 70 + 10 * v, 26, "#fff27a", 4); sparkle(p, 220, 110 - 10 * v, 20, WHITE, 4);
};

/** red INK SPLATS round the stamp hit (512 x 512): droplets + streaks; the centre stays clear; v 0..1 */
export const dSplat = (p: Pen, v: number) => alpha(p, 1 - 0.7 * v, () => {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.3 * rnd(63, i), r = (150 + 70 * rnd(63, i + 9)) * (0.8 + 0.35 * v), s = 10 + 16 * rnd(63, i + 3);
    p.ell(256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.5, s, s * 0.7, "#d8182e", 3);
    if (i % 2) p.stroke([[256 + Math.cos(a) * (r - 40), 256 + Math.sin(a) * (r - 40) * 0.5], [256 + Math.cos(a) * (r - 8), 256 + Math.sin(a) * (r - 8) * 0.5]], 6, "#d8182e");
  }
});
/** IMPACT lines + the THUNK ring (512 x 512): an ink ring of spikes + a white ring, v 0..1 out + fade */
export const dThunk = (p: Pen, v: number) => alpha(p, 1 - v * v, () => {
  const r = 120 + 110 * v;
  p.arc(256, 256, r, r * 0.55, 0, 360, 16 - 8 * v, WHITE);
  for (let i = 0; i < 14; i++) {
    const an = (i / 14) * Math.PI * 2 + 0.1, r0 = r + 20, r1 = r0 + 50;
    p.stroke([[256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0 * 0.55], [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1 * 0.55]], 10, INK);
  }
});

/** the green CHECK TICK (512 x 512) on a spiky green burst + sparkles (ph = frame-pair wobble) */
export const dTick = (p: Pen, ph = 0) => {
  p.poly(starPts(256, 256, 248, 16, 0.7, 0.1 + ph * 0.06, 5, 0.2), "#2fd36e", 13);
  p.poly(starPts(256, 256, 190, 16, 0.78, 0.3, 9, 0.14), "#7dfba0", 0);
  const pts: P2[] = [[121, 263], [218, 359], [407, 143]];
  p.stroke(pts, 76, INK); p.stroke(pts, 54, WHITE);
  sparkle(p, 90, 96, 30, "#fff27a"); sparkle(p, 430, 120, 22, "#fff27a"); sparkle(p, 410, 420, 26, WHITE);
};

/** a music NOTE (256 x 256): ♪ (v 0) or a beamed pair ♫ (v 1), warm cream with ink */
export const dNote = (p: Pen, v: number, col = "#fff0c8") => {
  if (v) {
    p.poly([[96, 60], [206, 34], [206, 66], [96, 92]], col, 9);
    p.stroke([[100, 74], [100, 186]], 16); p.stroke([[202, 50], [202, 160]], 16);
    p.ell(78, 190, 34, 26, col, 9, 0, 360, -20); p.ell(180, 164, 34, 26, col, 9, 0, 360, -20);
  } else {
    p.stroke([[160, 40], [160, 180]], 16);
    p.line([[160, 44], [210, 90], [198, 140]], col, 14);
    p.ell(130, 186, 42, 32, col, 10, 0, 360, -20);
  }
};

/** double-take MOTION LINES (512 x 256): curved swoosh arcs either side of the head (v = drawing) */
export const dTake = (p: Pen, v: number) => {
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const cx = 256 + s * (120 + 16 * k), r = 50 + 20 * k;
    p.arc(cx, 128, r * 0.45, r, s > 0 ? -60 + v * 8 : 120 - v * 8, s > 0 ? 60 + v * 8 : 240 - v * 8, 9 - 2 * k, k === 1 ? WHITE : INK);
  }
};

/** "?!" (384 x 384): fat lettering (v tilt) */
export const dQEx = (p: Pen, v: number) => local(p, 192, 200, -0.12 + 0.08 * v, () => letter(p, "?!", 0, 0, 240, vgrad(p, -120, 120, ["#ffffff", "#9ad8ff"]), 34, 12));
