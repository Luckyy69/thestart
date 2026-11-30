// OWNER: cast + fx. The two round X-RAY circles of "Blood Falls Down" (unlit cards, drawn in a 2048 design space, scaled to
// the canvas: pass cw = 1024 while they animate far away, 2048 once the camera dives in; the chrome rim's OUTER edge = the card edge).
//   fxXrayBelly  portal 0 out face: a cyan x-ray of BEAN's tummy + thighs; a playground SLIDE from the chest into the legs; the
//                red-cell guys queue up, go WHEEE down it, and the legs FILL with red as slide 0 -> 1.
//   fxXrayNeck   portal 1 out face: BEAN's neck as a nightclub entrance: the two tiny bouncers peek out round a round PRESSURE
//                GAUGE dead centre (the dive lands on a round gauge).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, letter, local, glow, chromeRim, starPts, vgrad, HAND, rnd } from "./fx_draw";
import { thru, ellPts, rad } from "./cast_kit";
import { drawCell } from "./cast_cells";

const C = 1024, R = 900;
const BG = (p: Pen, c0: string, c1: string, c2: string) => {
  const g = p.g, bg = g.createRadialGradient(C, C - 120, 80, C, C, R * 1.05); bg.addColorStop(0, c0); bg.addColorStop(0.65, c1); bg.addColorStop(1, c2);
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(140,210,255,0.10)"; g.lineWidth = 4;
  for (let x = 64; x < 2048; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(2048, x); g.stroke(); }
};
const GLASS = (p: Pen) => {
  const g = p.g, vg = g.createRadialGradient(C, C, R * 0.72, C, C, R); vg.addColorStop(0, "rgba(0,10,30,0)"); vg.addColorStop(1, "rgba(0,10,30,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, R - 130, rad(200), rad(245)); g.stroke();
  p.ell(C - 420, C - 460, 56, 24, "rgba(255,255,255,0.4)", 0, 0, 360, -40);
};
/** a Catmull-Rom point on a polyline of knots at u 0..1 */
const cr = (k: P2[], u: number): P2 => {
  const n = k.length - 1, x = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(x), t = x - i, p0 = k[Math.max(0, i - 1)], p1 = k[i], p2 = k[i + 1], p3 = k[Math.min(n, i + 2)];
  const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
};

// ---------------------------------------------------------------- the belly x-ray
const SLIDE: P2[] = [[C - 250, 400], [C - 120, 430], [C + 190, 520], [C + 370, 700], [C + 250, 900], [C - 40, 1060], [C - 230, 1250], [C - 230, 1450], [C - 215, 1560]];
const LEG = (sd: number): P2[] => [[C + sd * 40, 1180], [C + sd * 420, 1180], [C + sd * 400, 1500], [C + sd * 330, 2060], [C + sd * 70, 2060], [C + sd * 90, 1500]];
export const fxXrayBelly = (p: Pen, slide: number, cw: number) => {
  const g = p.g;
  g.save(); g.scale(cw / 2048, cw / 2048);
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  BG(p, "#2a6aa8", "#12355e", "#081a34");
  // ---- BEAN's insides: torso, ribs, belly, pelvis, two thighs (a pale glowing x-ray) ----
  const torso: P2[] = [...thru([C - 470, 130], [C - 500, 400], [C - 380, 760], 10), ...thru([C - 380, 760], [C - 330, 1000], [C - 430, 1190], 8).slice(1),
    [C + 430, 1190], ...thru([C + 430, 1190], [C + 330, 1000], [C + 380, 760], 8).slice(1), ...thru([C + 380, 760], [C + 500, 400], [C + 470, 130], 10).slice(1)];
  g.save(); p.path(torso, true); g.fillStyle = "rgba(170,225,255,0.22)"; g.fill(); g.lineWidth = 22; g.strokeStyle = "rgba(215,245,255,0.92)"; g.stroke(); g.restore();
  for (let i = 0; i < 5; i++) { const y = 210 + i * 78; p.stroke(thru([C - 170, y], [C, y + 52], [C + 170, y], 8), 16, "rgba(235,250,255,0.55)"); p.stroke(thru([C - 170, y], [C - 330 + i * 12, y - 30], [C - 420 + i * 26, y + 30], 6), 14, "rgba(235,250,255,0.42)"); p.stroke(thru([C + 170, y], [C + 330 - i * 12, y - 30], [C + 420 - i * 26, y + 30], 6), 14, "rgba(235,250,255,0.42)"); }
  for (let i = 0; i < 16; i++) p.dot(C, 150 + i * 62, 17, "rgba(235,250,255,0.5)"); // the spine
  p.stroke(thru([C - 280, 1040], [C, 1130], [C + 280, 1040], 8), 20, "rgba(235,250,255,0.5)"); // the pelvis
  p.ell(C, 880, 200, 150, "rgba(235,250,255,0.08)", 12); // the tummy
  const levelY = 2060 - slide * 620;
  for (const sd of [-1, 1]) {
    const leg = LEG(sd);
    g.save(); p.path(leg, true); g.fillStyle = "rgba(170,225,255,0.2)"; g.fill(); g.restore();
    p.clip(leg, () => { // the red fills the legs from the bottom
      if (slide > 0.01) {
        const top = levelY + 14 * Math.sin(sd * 2 + slide * 20);
        g.fillStyle = "rgba(240,52,64,0.82)"; g.beginPath(); g.moveTo(C - 600, 2100); g.lineTo(C - 600, top);
        for (let x = C - 600; x <= C + 600; x += 40) g.lineTo(x, top + 12 * Math.sin(x * 0.02 + slide * 30)); g.lineTo(C + 600, 2100); g.closePath(); g.fill();
        g.fillStyle = "rgba(255,170,170,0.5)"; g.fillRect(C + sd * 230 - 22, top + 40, 14, 220);
        for (let i = 0; i < 5; i++) p.dot(C + sd * (90 + 50 * i) + 10 * Math.sin(i * 7 + slide * 12), top + 70 + ((i * 97 + slide * 700) % 300), 10, "rgba(255,200,200,0.7)");
      }
      p.stroke([[C + sd * 230, 1240], [C + sd * 215, 2060]], 62, "rgba(245,252,255,0.55)"); p.dot(C + sd * 230, 1230, 52, "rgba(245,252,255,0.6)"); // the femur
    });
    g.save(); p.path(leg, true); g.lineWidth = 22; g.strokeStyle = "rgba(215,245,255,0.92)"; g.stroke(); g.restore();
  }
  // ---- the playground SLIDE: a fat yellow tube from the chest platform down into the left thigh ----
  const pts: P2[] = []; for (let i = 0; i <= 80; i++) pts.push(cr(SLIDE, i / 80));
  p.stroke(pts, 150, INK); p.stroke(pts, 118, "#ffc83a"); p.stroke(pts.map(([x, y]) => [x - 18, y - 16] as P2), 28, "#fff1a0"); p.stroke(pts.map(([x, y]) => [x + 22, y + 24] as P2), 16, rgba("#c8801a", 0.7));
  // the platform + ladder at the top-left
  p.poly(rrect(C - 520, 380, C - 190, 430, 8), "#e8a02a", 9); p.stroke([[C - 480, 430], [C - 480, 640]], 22, INK); p.stroke([[C - 480, 430], [C - 480, 640]], 12, "#c8c8d8");
  p.stroke([[C - 560, 440], [C - 560, 700]], 22, INK); p.stroke([[C - 560, 440], [C - 560, 700]], 12, "#c8c8d8");
  for (let i = 0; i < 4; i++) p.stroke([[C - 560, 470 + i * 60], [C - 480, 470 + i * 60]], 14, "#ffffff");
  local(p, C - 330, 280, -0.05, () => { p.stroke([[0, 100], [0, -60]], 12); p.poly([[0, -60], [160, -30], [0, 10]], "#ff4a5a", 8); letter(p, "WHEEE!", 70, -26, 46, WHITE, 8, 0, 130); }); // the flag
  // ---- the red-cell guys: queue on the platform, then slide ----
  for (let i = 5; i >= 0; i--) {
    const s = slide * 1.7 - i * 0.13;
    if (s > 1.02) continue;
    let pos: P2, rot = 0, pose: "slide" | "queue" = "queue";
    if (s <= 0) pos = [SLIDE[0][0] - 20 + s * 900, 330 + ((i % 2) ? -6 : 0)];
    else { pos = cr(SLIDE, s); const a = cr(SLIDE, Math.min(1, s + 0.02)), b = cr(SLIDE, Math.max(0, s - 0.02)); rot = Math.atan2(a[1] - b[1], a[0] - b[0]) * 0.35 - 0.1; pose = "slide"; }
    const al = s > 0.92 ? Math.max(0, 1 - (s - 0.92) / 0.1) : 1, kk = 0.52 * (i === 3 ? 0.78 : 1);
    g.save(); g.globalAlpha = al; local(p, pos[0], pos[1] - 120, rot, () => local(p, -300, -640, 0, () => drawCell(p, { pose, i, ph: Math.floor((slide * 90 + i) / 3) % 2, light: -2.3, lid: 0 })), kk); g.restore();
  }
  if (slide > 0.55 && slide < 0.97) local(p, C + 420, 1000, 0.25 + 0.05 * Math.sin(slide * 60), () => letter(p, "WHEEE!", 0, 0, 130, vgrad(p, -65, 65, ["#ffffff", "#ffe08a"]), 24, 0, 560));
  p.poly(rrect(C + 230, C + 450, C + 700, C + 620, 40), "#fff6c8", 12); letter(p, "BLOOD", C + 465, C + 506, 74, "#e8402a", 12, 0, 400); letter(p, "FALLS DOWN", C + 465, C + 584, 52, INK, 0, 0, 420);
  GLASS(p);
  g.restore();
  chromeRim(p, C, 1016, R, "X-RAY");
  g.restore();
};

// ---------------------------------------------------------------- the neck x-ray
const bouncerBust = (p: Pen, x: number, y: number, sd: number, skin: string, big: number, ph: number) => local(p, x, y, sd * 0.06 + (ph ? 0.03 : -0.03), () => {
  const k = big;
  p.poly(rrect(-150 * k, 60 * k, 150 * k, 300 * k, 40 * k), "#26242e", 10); letter(p, "SEC", 0, 150 * k, 60 * k, "#ffd23a", 0, 0, 160);
  p.ell(0, -20 * k, 100 * k, 112 * k, skin, 10);
  p.poly([...thru([-96 * k, -34 * k], [0, -44 * k], [96 * k, -34 * k], 8), ...thru([96 * k, -34 * k], [90 * k, 8 * k], [0, 6 * k], 8).slice(1), ...thru([0, 6 * k], [-90 * k, 8 * k], [-96 * k, -34 * k], 8).slice(1)], "#14121c", 8);
  p.stroke([[-26 * k, -20 * k], [26 * k, -20 * k]], 9); p.ell(-52 * k, -34 * k, 26 * k, 7 * k, "rgba(255,255,255,0.5)", 0, 0, 360, -20);
  p.stroke([[-30 * k, 60 * k], [30 * k, 60 * k]], 9); // the stern mouth
  p.dot(sd * 102 * k, -4 * k, 11 * k, "#7aeaff");
});
export const fxXrayNeck = (p: Pen, ph: number, cw: number) => {
  const g = p.g;
  g.save(); g.scale(cw / 2048, cw / 2048);
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  BG(p, "#2c5c9a", "#132e56", "#0a1a36");
  // the neck: a tall tube between the jaw (top) and the shoulders (bottom)
  const neck: P2[] = [...thru([C - 640, 1900], [C - 440, 1860], [C - 330, 1600], 8), [C - 320, 1100], [C - 340, 600], ...thru([C - 340, 600], [C - 420, 330], [C - 700, 160], 8).slice(1),
    [C + 700, 160], ...thru([C + 700, 160], [C + 420, 330], [C + 340, 600], 8).slice(1), [C + 320, 1100], [C + 330, 1600], ...thru([C + 330, 1600], [C + 440, 1860], [C + 640, 1900], 8).slice(1)];
  g.save(); p.path(neck, true); g.fillStyle = "rgba(170,225,255,0.2)"; g.fill(); g.lineWidth = 22; g.strokeStyle = "rgba(215,245,255,0.92)"; g.stroke(); g.restore();
  for (let i = 0; i < 6; i++) p.ell(C, 1750 - i * 110 - (i > 3 ? 20 : 0), 70 - i * 3, 36, "rgba(235,250,255,0.4)", 10); // vertebrae behind
  // the little club door in the neck: an arch, a red carpet, a velvet rope + two brass posts
  p.poly([...thru([C - 250, 1500], [C - 260, 560], [C, 470], 8), ...thru([C, 470], [C + 260, 560], [C + 250, 1500], 8).slice(1)], "#2a1236", 12);
  p.poly([[C - 130, 1500], [C + 130, 1500], [C + 250, 1760], [C - 250, 1760]], "#c8283a", 10); // the red carpet
  for (const sd of [-1, 1]) { p.stroke([[C + sd * 230, 1480], [C + sd * 230, 1700]], 26, INK); p.stroke([[C + sd * 230, 1480], [C + sd * 230, 1700]], 14, "#e8c04a"); p.dot(C + sd * 230, 1472, 26, "#f4d26a"); }
  p.stroke(thru([C - 230, 1490], [C, 1620], [C + 230, 1490], 10), 20, INK); p.stroke(thru([C - 230, 1490], [C, 1620], [C + 230, 1490], 10), 10, "#e8283a");
  letter(p, "THE NECK", C, 380, 100, "#ff7aea", 14, 0, 540, HAND); letter(p, "VIP ONLY", C, 510, 56, "#7aeaff", 8, 0, 360, HAND);
  // the two bouncers peeking out of the doorway, either side of the gauge
  bouncerBust(p, C - 300, 1050, -1, "#8a5636", 1.0, ph); bouncerBust(p, C + 290, 1110, 1, "#f2c4a0", 1.12, 1 - ph);
  // the round PRESSURE GAUGE dead centre (portal 1 lands on it)
  p.ell(C, C, 360, 360, "#e8c04a", 14); p.ell(C, C, 318, 318, "#fbf6ea", 8);
  for (let i = 0; i <= 10; i++) { const a = rad(150 + i * 24); p.stroke([[C + Math.cos(a) * 262, C + Math.sin(a) * 262], [C + Math.cos(a) * 304, C + Math.sin(a) * 304]], i % 5 ? 7 : 13); }
  p.arc(C, C, 230, 230, 150 + 24 * 3.5, 150 + 24 * 10, 26, "#3acf5a"); p.arc(C, C, 230, 230, 150, 150 + 24 * 3.5, 26, "#e8303a");
  letter(p, "OK", C + 100, C - 90, 56, "#2a8a3a", 0, 0, 120); letter(p, "LOW", C - 150, C + 150, 50, "#c8203a", 0, 0, 120);
  local(p, C, C, rad(150 + 24 * 8.4), () => { p.poly([[-8, -16], [250, -3], [250, 3], [-8, 16]], "#e8303a", 8); }); p.dot(C, C, 30, "#2a2e3a");
  p.arc(C - 20, C - 20, 280, 280, 200, 260, 14, "rgba(255,255,255,0.7)");
  glow(p, C, C, 420, "#fff6c0", 0.12, 0.3);
  GLASS(p);
  g.restore();
  chromeRim(p, C, 1016, R, "X-RAY");
  g.restore();
};
void starPts; void rnd; void ellPts;
