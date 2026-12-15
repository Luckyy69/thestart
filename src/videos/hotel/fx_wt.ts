// OWNER: agent c (cast + fx). The effect DRAWINGS for "Breathe It Out" (Canvas2D, unlit cards, ink outlines; fx.ts decides when / where /
// how big). Canvas sizes noted per drawing. Pure functions of their arguments. Emoji are DRAWN, never typed.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, rrect, qbez, cl01 } from "./fx_draw";
import { WT_PAL } from "./story";
import { dTrio, dFatBlob, cuteEye } from "./cast_wt";

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

/** THE MORNING BUBBLE (1024 x 1024): a thought-cloud (+ two little trailing puffs toward the bottom-LEFT = his head) holding a tiny SUNNY
 *  MORNING: a little window with a rising sun, a tiny scale on the floor, tiny BEAN floating UP off it like a balloon (bob 0..1), a big
 *  friendly UP-ARROW. No text. */
export const dMorningBubble = (p: Pen, bob: number, ph: number) => {
  p.ell(150, 930, 34, 28, WHITE, 8); p.ell(232, 836, 52, 42, WHITE, 9);
  const cl = puffPts(560, 470, 420, 360, 11, 7, 1.12);
  p.poly(cl.map(([x, y]) => [x + 12, y + 14] as P2), rgba(INK, 0.25), 0);
  p.poly(cl, "#fffaf0", 12);
  p.clip(cl, () => {
    // the sunny morning room inside: a warm wall, a window with the rising sun, a floor
    p.poly(rrect(100, 80, 1020, 900, 0), "#ffe8c0", 0);
    const win = rrect(250, 190, 620, 520, 20);
    p.poly(win, vgrad(p, 190, 520, ["#8ad0ff", "#ffe08a"]) as unknown as string, 9);
    p.clip(win, () => {
      local(p, 435, 470, 0, () => { for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + (ph ? 0.06 : 0); p.stroke([[Math.cos(a) * 92, Math.sin(a) * 92], [Math.cos(a) * 140, Math.sin(a) * 140]], 12, "#ffb020"); } p.ell(0, 0, 76, 76, "#ffd23a", 8); p.ell(-22, -24, 22, 14, rgba(WHITE, 0.7), 0); });
      p.poly([[250, 500], [360, 430], [470, 490], [560, 440], [620, 480], [620, 520], [250, 520]], "#7ac86a", 6);
    });
    p.stroke([[435, 190], [435, 520]], 10, INK); p.stroke([[250, 355], [620, 355]], 10, INK);
    p.poly(rrect(100, 760, 1020, 900, 0), "#e8a86a", 0); p.stroke([[100, 760], [1020, 760]], 8, INK);
    // the tiny scale on the floor
    p.poly(rrect(640, 724, 860, 772, 20), "#f4f0e8", 8); p.poly(rrect(700, 734, 800, 756, 6), "#1e2a24", 4);
    // tiny BEAN floating UP off it like a balloon (pyjamas, arms out, a big happy face)
    const by = 520 - 46 * bob;
    local(p, 750, by, 0.08 * (bob - 0.5), () => {
      p.stroke([[0, 150], [0, 210]], 5, rgba(INK, 0.4));
      for (const sd of [-1, 1]) { p.stroke([[sd * 40, 40], [sd * 100, -10 + (ph ? -8 : 0)]], 26, INK); p.stroke([[sd * 40, 40], [sd * 100, -10 + (ph ? -8 : 0)]], 16, "#86a8e6"); p.ell(sd * 104, -14 + (ph ? -8 : 0), 15, 15, "#ffdcc0", 5); }
      for (const sd of [-1, 1]) { p.stroke([[sd * 22, 120], [sd * 30, 178]], 28, INK); p.stroke([[sd * 22, 120], [sd * 30, 178]], 18, "#86a8e6"); }
      p.poly(rrect(-58, 20, 58, 140, 46), "#86a8e6", 7); p.dot(-20, 70, 7, "#ffe27a"); p.dot(22, 100, 6, "#ffe27a");
      p.ell(0, -40, 70, 66, "#ffdcc0", 7);
      p.poly([[-70, -60], [-40, -112], [0, -118], [44, -110], [72, -60], [40, -84], [0, -90], [-40, -84]], "#6a3b22", 6);
      cuteEye(p, -26, -46, 16, [0, -0.3], 0, 4); cuteEye(p, 26, -46, 16, [0, -0.3], 0, 4);
      p.ell(0, -14, 10, 8, "#ff5a4a", 3.5);
      p.stroke(qbez([-24, 2], [0, 20], [24, 2], 8), 6, INK);
    });
    // the big friendly UP-ARROW
    local(p, 900, 470 - 20 * bob, 0, () => {
      const A: P2[] = [[0, -230], [92, -110], [38, -110], [38, 170], [-38, 170], [-38, -110], [-92, -110]];
      p.poly(A.map(([x, y]) => [x + 8, y + 10] as P2), rgba(INK, 0.25), 0);
      p.poly(A, vgrad(p, -230, 170, ["#7aff9a", "#2abf5a"]) as unknown as string, 10);
      p.poly([[-16, -170], [16, -170], [16, 120], [-16, 120]], rgba(WHITE, 0.3), 0);
    });
  });
  p.poly(cl, null, 12);
};

/** a big red rubber-stamp "NOPE" (1024 x 512): a rough double border, inky letters with worn specks; v 0..1 = the slam (an impact ring) */
export const dNope = (p: Pen, v: number) => {
  const col = WT_PAL.nope;
  if (v < 1) alpha(p, 1 - v, () => { p.ell(512, 256, 430 + 120 * v, 230 + 70 * v, null, 0); p.arc(512, 256, 430 + 120 * v, 230 + 70 * v, 0, 360, 14 * (1 - v) + 2, rgba(col, 0.6)); });
  local(p, 512, 256, -0.12, () => {
    p.poly(rrect(-430, -190, 430, 190, 50), rgba(WHITE, 0.85), 0);
    p.poly(rrect(-430, -190, 430, 190, 50), null, 0);
    p.g.save(); p.g.lineWidth = 26; p.g.strokeStyle = col; p.path(rrect(-410, -172, 410, 172, 42), true); p.g.stroke();
    p.g.lineWidth = 8; p.path(rrect(-370, -136, 370, 136, 30), true); p.g.stroke(); p.g.restore();
    letter(p, "NOPE", 0, 12, 230, col, 0, 0, 700);
    for (let i = 0; i < 26; i++) p.dot(-380 + 760 * rnd(3, i), -150 + 300 * rnd(4, i), 3 + 8 * rnd(5, i), rgba(WHITE, 0.85));
  });
};

/** the hair dryer's HOT WIND (1024 x 512, left = the nozzle): four fat wavy warm lines streaming right, phase ph 0..1, k 0..1 */
export const dWind = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  for (let i = 0; i < 4; i++) {
    const y0 = 110 + i * 96, pts: P2[] = [];
    // (QA-B fix B7) fat cartoony wavy gusts that read at phone size
    for (let j = 0; j <= 30; j++) { const x = 30 + j * 32 * (0.5 + 0.5 * k); pts.push([x, y0 + 34 * Math.sin(j * 0.55 - ph * TAU + i)]); }
    p.stroke(pts, 52, INK); p.stroke(pts, 36, i % 2 ? "#ffb04a" : "#ff7a8a"); p.stroke(pts, 10, rgba(WHITE, 0.6));
  }
  for (let i = 0; i < 3; i++) local(p, 980 - 40 * ((ph * 3 + i) % 1), 140 + i * 116, 0, () => p.poly([[0, -30], [54, 0], [0, 30]], "#ffd27a", 6));
});

/** (QA-B fix A2) THE BIG MATCH (1024 x 512; left end = the worker's fist, right end = the head on the campfire): a long wooden stick, a
 *  fat red head, a flickering flame (lit 0..1, frame pairs ph) */
export const dMatch = (p: Pen, lit: number, ph: number) => {
  p.poly([[20, 300], [830, 286], [830, 374], [20, 360]], "#e8c890", 10);
  p.stroke([[50, 322], [800, 314]], 10, rgba("#c89a5a", 0.7));
  p.ell(900, 330, 110, 92, "#e0302a", 10);
  p.ell(870, 296, 34, 18, rgba(WHITE, 0.5), 0);
  if (lit > 0.02) alpha(p, lit, () => {
    const fl: P2[] = ph ? [[0, 40], [-46, 6], [-26, -48], [6, -88], [30, -40], [48, 8]] : [[0, 40], [-50, 10], [-34, -40], [-10, -92], [24, -48], [44, 6]];
    local(p, 905, 250, 0, () => { glow(p, 0, -20, 90, "#ffd27a", 0.5); p.poly(fl, "#ffb030", 6); p.poly(fl.map(([x, y]) => [x * 0.5, y * 0.55 + 12] as P2), "#fff3a0", 0); }, 2.0);
  });
};

/** curtain SWISH arcs (512 x 256: the hand at the right end, the arcs trailing to the left) */
export const dSwish = (p: Pen, k: number) => alpha(p, k, () => {
  for (let i = 0; i < 3; i++) { const pts = qbez([40 + i * 20, 60 + i * 60], [260, 30 + i * 70], [480, 90 + i * 40], 14); p.stroke(pts, 16 - 3 * i, rgba(INK, 0.6)); p.stroke(pts, 8 - i, WHITE); }
});

/** a fluffy DUST BUNNY with tiny eyes (256 x 256), blinking on ph */
export const dDustBunny = (p: Pen, ph: number) => {
  const pts = puffPts(128, 150, 96, 70, 13, 5, 1.25);
  p.poly(pts, "#b8b0b8", 7);
  p.clip(pts, () => { for (let i = 0; i < 14; i++) p.stroke([[60 + 140 * rnd(8, i), 100 + 100 * rnd(9, i)], [70 + 140 * rnd(8, i), 96 + 100 * rnd(9, i)]], 4, rgba("#7a707a", 0.6)); });
  p.poly(pts, null, 7);
  if (ph) { p.stroke([[96, 140], [112, 140]], 6); p.stroke([[146, 140], [162, 140]], 6); } else { cuteEye(p, 104, 138, 15, [0.3, 0], 0, 4); cuteEye(p, 154, 138, 15, [0.3, 0], 0, 4); }
};

/** a little blue SPLASH (256 x 256), v 0..1 */
export const dSplash = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.1 + 0.8 * (i / 6)), r = 40 + 90 * v; local(p, 128 + Math.cos(a) * r, 200 + Math.sin(a) * r * 1.2 + 60 * v * v, a + Math.PI / 2, () => p.poly([[0, -18], [10, 4], [0, 14], [-10, 4]], WT_PAL.water, 4)); }
  p.ell(128, 206, 70 + 40 * v, 16, rgba(WT_PAL.water, 0.7), 4);
});

/** "pat pat" bounce marks (256 x 256) */
export const dPat = (p: Pen, ph: number) => { for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.5; p.stroke([[128 + Math.cos(a) * (60 + (ph ? 8 : 0)), 160 + Math.sin(a) * (60 + (ph ? 8 : 0))], [128 + Math.cos(a) * (100 + (ph ? 8 : 0)), 160 + Math.sin(a) * (100 + (ph ? 8 : 0))]], 9, INK); } };

/** the STOP slap's "!" star (512 x 512), v 0..1 */
export const dBang = (p: Pen, v: number) => {
  const r = 150 + 70 * sm(v * 2);
  p.poly(starPts(256, 256, r, 12, 0.62, -Math.PI / 2, 4, 0.15), "#fff27a", 10);
  p.poly(starPts(256, 256, r * 0.72, 12, 0.66, -Math.PI / 2 + 0.2, 6, 0.1), "#ff7a3a", 0);
  letter(p, "!", 256, 264, 220, WHITE, 26, 0);
};

/** campfire SPARKS (256 x 384): little rising embers (frame pairs) */
export const dSparks = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  for (let i = 0; i < 7; i++) { const x = 70 + 120 * rnd(2, i) + (ph ? 8 : -8) * (i % 2 ? 1 : -1), y = 340 - 300 * ((rnd(3, i) + ph * 0.18) % 1); p.poly(starPts(x, y, 14 + 8 * rnd(4, i), 4, 0.35), i % 2 ? "#ffd23a" : "#ff8a3a", 3); }
});

/** little BUBBLES (256 x 512) trailing a rising trio */
export const dBubbles = (p: Pen, ph: number) => { for (let i = 0; i < 5; i++) { const r = 14 + 10 * rnd(6, i); const x = 128 + 50 * Math.sin(i * 1.7 + ph), y = 80 + i * 90; p.ell(x, y, r, r, rgba("#e8f8ff", 0.5), 4); p.ell(x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.2, WHITE, 0); } };

/** THE MEME's BLOWN PUFF (1024 x 512, left = his lips): a big curling breath stream widening to the right, swirl lines spinning on ph */
export const dStream = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  const top: P2[] = [], bot: P2[] = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24, x = 20 + u * 990, w = 22 + 160 * Math.pow(u, 0.9), c = 256 + 18 * Math.sin(u * 7 + ph * TAU) * u; top.push([x, c - w]); bot.push([x, c + w]); }
  const shape = [...top, ...bot.reverse()];
  p.poly(shape, rgba("#f4fbff", 0.5), 0);
  p.poly(top, null, 0);
  for (let j = 0; j < 4; j++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 30; i++) { const u = i / 30, x = 60 + u * 940, w = 20 + 170 * Math.pow(u, 0.8); pts.push([x, 256 + w * Math.sin(u * 9 - ph * TAU * 1.5 + j * 1.6) * 0.8]); }
    p.stroke(pts, 9, rgba("#9ad0ff", 0.55)); p.stroke(pts, 4, rgba(WHITE, 0.9));
  }
});

/** THE FOLLOW BADGE (1024 x 320): a GENERIC rounded pink pill, a small drawn "+" disc, a BIG "FOLLOW" (cap ~ 50 % of the pill), a
 *  shine sweep (shine 0..1) */
export const dFollowBig = (p: Pen, shine: number) => {
  const pill = rrect(10, 14, 1014, 306, 146);
  p.poly(rrect(22, 30, 1020, 318, 146), rgba(INK, 0.3), 0);
  p.poly(pill, WT_PAL.badge, 12);
  p.poly(rrect(40, 30, 984, 120, 50), rgba(WHITE, 0.18), 0);
  p.ell(140, 160, 92, 92, WHITE, 10);
  p.poly(rrect(92, 146, 188, 174, 10), WT_PAL.badge, 0); p.poly(rrect(126, 112, 154, 208, 10), WT_PAL.badge, 0);
  letter(p, "FOLLOW", 600, 166, 236, WHITE, 22, 0, 760);
  if (shine > 0.01) alpha(p, shine, () => p.clip(pill, () => p.poly([[-100 + 1200 * shine, 0], [-20 + 1200 * shine, 0], [-160 + 1200 * shine, 320], [-240 + 1200 * shine, 320]], rgba(WHITE, 0.45), 0)));
};

/** a PARADE item (512 x 512): a little FAT BLOB (u < morph) that turns into a waving CO2 TRIO, a sparkle at the swap */
export const dParade = (p: Pen, morph: number, wave: number, ph: number) => {
  const m = cl01(morph);
  if (m < 0.999) alpha(p, 1 - sm(m * 1.4), () => {
    const s = 1 - 0.5 * m;
    dFatBlob(p, 256, 256 + 170 * s, 300 * s, { light: -2.3, ph, hello: 1, tag: 1, sun: 0, ripple: 0, marsh: 0, toast: 0, inhale: 0, look: [0.4, -0.2] });
  });
  if (m > 0.001) alpha(p, sm((m - 0.2) * 1.6), () => { const s = 0.4 + 0.6 * sm(m); dTrio(p, 256, 256 + 110 * s, 330 * s, { step: ph, wave, water: false, ph, face: "happy" }); });
  const sp = Math.sin(Math.PI * cl01((m - 0.15) / 0.7));
  if (sp > 0.02) local(p, 256, 230, ph ? 0.2 : 0, () => { glow(p, 0, 0, 200 * sp, "#fff6a0", 0.5 * sp); p.poly(starPts(0, 0, 150 * sp, 4, 0.2), "#fff6a0", 6); p.dot(0, 0, 14 * sp, WHITE); });
};

/** a soft breath PUFF (soft, 512 x 512): a pale curl of cloud, a, seed */
export const dBreathPuff = (p: Pen, a: number, seed: number, col = "#eef6ff") => alpha(p, a, () => {
  p.poly(puffPts(256, 260, 210, 150, 8, seed, 1.16), rgba(col, 0.75), 0);
  p.poly(puffPts(240, 270, 120, 80, 6, seed + 2, 1.2), rgba(WHITE, 0.8), 0);
  p.arc(270, 250, 110, 70, 200, 330, 10, rgba("#b8d0f0", 0.7));
});
/** a pant puff with a tiny CO2 trio inside (512 x 512) */
export const dPantPuff = (p: Pen, a: number, seed: number, ph: number) => alpha(p, a, () => {
  p.poly(puffPts(256, 260, 220, 170, 9, seed, 1.16), rgba("#ffffff", 0.7), 0);
  dTrio(p, 256, 340, 300, { step: ph, wave: 1, water: false, ph, face: "happy" });
});
void glow;
