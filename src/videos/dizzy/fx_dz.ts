// OWNER: cast + fx. New effect drawings for "The Room Keeps Spinning" (Canvas2D, ink outlines, house style). Everything is a pure
// function of its arguments (two-drawing alternations are driven by the caller on frame PAIRS, never per-frame).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, qbez, local, alpha, glow, rrect, starPts, puffPts, letter, vgrad, FONT, chromeRim, fxSpark } from "./fx_draw";

const thruP = (a: P2, k: P2, b: P2, n = 12) => qbez(a, [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], b, n);

// ---------------- speech bubbles ----------------
/** a speech bubble (512 x 256): a rounded white bubble with a tail toward (tx, ty), or a jagged SHOUT burst (shout). lines split
 *  on "\n". fill = the bubble colour, col = the text colour pair */
export const dSpeech = (p: Pen, text: string, o: { tx?: number; ty?: number; shout?: boolean; fill?: string; col?: [string, string]; ph?: number; size?: number; ink?: number } = {}) => {
  const tx = o.tx ?? 96, ty = o.ty ?? 244, fill = o.fill ?? "#ffffff", ph = o.ph ?? 0, ink = o.ink ?? 9, col = o.col ?? ["#2a2a3e", "#2a2a3e"];
  const lines = text.split("\n"), size = o.size ?? (lines.length > 1 ? 76 : Math.min(98, (420 / Math.max(3, text.length)) * 1.62));
  if (o.shout) {
    local(p, 256, 112, 0, () => { p.poly(starPts(0, 0, 250, 18, 0.74, 0.1 + ph * 0.09, 5 + ph, 0.22), fill, ink * 1.9); }, 1, 0.5);
    p.poly([[190, 190], [tx, ty], [252, 196]], fill, ink);
    local(p, 256, 112, -0.04 + ph * 0.03, () => lines.forEach((l, i) => letter(p, l, 0, (i - (lines.length - 1) / 2) * size * 0.95, size, vgrad(p, -size / 2, size / 2, col), size * 0.18, 0, 420)));
    return;
  }
  const bub = rrect(22, 14, 490, 188, 72, 8);
  // the tail first (so the outline of the bubble covers its root)
  p.poly([[Math.min(tx, 256) < 256 ? 120 : 330, 172], [tx, ty], [Math.min(tx, 256) < 256 ? 200 : 410, 176]], fill, ink);
  p.poly(bub, fill, ink);
  p.poly([[Math.min(tx, 256) < 256 ? 128 : 338, 176], [Math.min(tx, 256) < 256 ? 196 : 404, 178], [Math.min(tx, 256) < 256 ? 140 : 350, 190]], fill, 0);
  lines.forEach((l, i) => letter(p, l, 256, 101 + (i - (lines.length - 1) / 2) * size * 0.96, size, vgrad(p, -size / 2 + 101, size / 2 + 101, col), 0, 0, 430));
};
/** a tiny squawky receiver shout (256 x 128): a small jagged bubble + squiggle lines either side (ph two drawings) */
export const dSquawk = (p: Pen, text: string, ph: number, fill = "#ffe0e0") => {
  local(p, 128, 60, 0, () => { p.poly(starPts(0, 0, 118, 14, 0.78, 0.1 + ph * 0.12, 3 + ph, 0.2), fill, 14); }, 1, 0.46);
  letter(p, text, 128, 62, 38, vgrad(p, 44, 80, ["#d8203a", "#a00e24"]), 7, 0, 210);
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.stroke(thruP([128 + sd * 118, 40 + i * 40], [128 + sd * 128, 44 + i * 40 + (ph ? 5 : -5)], [128 + sd * 124, 52 + i * 40], 6), 5, INK);
};

// ---------------- shot 1 ----------------
/** the TALLY COUNTER (512 x 512): a chunky silver-blue clicker, a 2-digit window, a red thumb button (pressed on a change), on
 *  10 a yellow burst + "10!" */
export const dTally = (p: Pen, n: number, press: number) => {
  const done = n >= 10;
  if (done) p.poly(starPts(256, 270, 250, 12, 0.7, 0.2, 9, 0.2), "#ffe92e", 12);
  p.poly(rrect(112, 170, 400, 436, 56, 8), "#8aa6c8", 11);
  p.poly(rrect(126, 184, 386, 230, 30, 6), rgba("#ffffff", 0.45), 0);
  p.poly(rrect(148, 230, 364, 330, 18, 6), "#101826", 8);
  const s = String(n).padStart(2, "0");
  for (let i = 0; i < 2; i++) { p.poly(rrect(160 + i * 100, 240, 250 + i * 100, 320, 10, 4), "#f4f8ff", 5); letter(p, s[i], 205 + i * 100, 284, 76, done ? "#e8302a" : "#1a2a4a", 0, 0, 70); }
  p.ell(256, 390, 70, 24, "#6a86a8", 6);
  p.poly(rrect(214, 100 + press * 14, 298, 176, 18, 6), "#e8302a", 9); p.poly(rrect(224, 108 + press * 14, 288, 126, 8, 4), rgba("#ffffff", 0.4), 0);
  p.stroke([[256, 100], [256, 60]], 10, INK); p.ell(256, 46, 28, 26, null, 11);
  if (done) letter(p, "10!", 256, 470, 100, vgrad(p, 420, 500, ["#fff6a0", "#ff4a3a"]), 20, 8, 240);
};
/** rock lines either side of the chair (512 x 256): two curved ticks per side, ph two drawings */
export const dRock = (p: Pen, ph: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 60 + i * 34 + (ph ? 6 : 0); p.arc(256 + sd * 150, 150, r, r * 1.2, sd > 0 ? -50 : 130, sd > 0 ? 50 : 230, 12, INK); p.arc(256 + sd * 150, 150, r, r * 1.2, sd > 0 ? -48 : 132, sd > 0 ? 48 : 228, 6, i === 1 ? "#ffd23a" : WHITE); }
};
/** the spin SMEAR round the chair (768 x 384): three wide sweeping arcs (two drawings), white with an ink edge, soft alpha k */
export const dSmear = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  for (let i = 0; i < 4; i++) {
    const a0 = (ph ? 200 : 20) + i * 85, rx = 330 - (i % 2) * 40, ry = 100 + (i % 2) * 20, y = 192 + (i % 2 ? 26 : -22);
    p.arc(384, y, rx, ry, a0, a0 + 62, 20, INK); p.arc(384, y, rx, ry, a0 + 2, a0 + 60, 12, i % 2 ? "#ffe9a0" : WHITE);
  }
});
/** the round ear X-RAY (2048 x 2048; the chrome rim's OUTER edge = the card edge). sw = the fluid's phase (turns): beads + comet
 *  tails round the three canals, STILL going; the dive lands in the AMPULLA at dead centre (the cupula + the hair-guys' tufts) */
export const dXray = (p: Pen, sw: number) => {
  const g = p.g, C = 1024, RO = 1016, R = 900;
  g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
  const bg = g.createRadialGradient(C, C - 140, 80, C, C, R * 1.05); bg.addColorStop(0, "#2a6aa8"); bg.addColorStop(0.6, "#12355e"); bg.addColorStop(1, "#081a34");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(140,210,255,0.10)"; g.lineWidth = 4;
  for (let x = 64; x < 2048; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(2048, x); g.stroke(); }
  // the bony labyrinth: a soft pale head-shaped blob behind the canals
  p.ell(C, C - 60, 780, 700, "rgba(170,225,255,0.10)", 0);
  type L = { cx: number; cy: number; rx: number; ry: number; rot: number };
  const loops: L[] = [{ cx: C, cy: 640, rx: 330, ry: 330, rot: 0 }, { cx: 560, cy: 640, rx: 120, ry: 300, rot: -0.12 }, { cx: 1460, cy: 520, rx: 300, ry: 105, rot: 0.14 }];
  const tube = (l: L) => { for (const [w, c] of [[78, "rgba(150,225,255,0.30)"], [48, "rgba(205,245,255,0.95)"], [30, "#0c2c4e"]] as const) { g.save(); g.translate(l.cx, l.cy); g.rotate(l.rot); g.beginPath(); g.ellipse(0, 0, l.rx, l.ry, 0, 0, Math.PI * 2); g.lineWidth = w; g.strokeStyle = c; g.stroke(); g.restore(); } };
  loops.slice(1).forEach(tube); tube(loops[0]);
  // the vestibule sac where the loops join + the ampulla bulb at the bottom of loop A (centred on the card)
  p.ell(C, 330, 120, 80, "rgba(205,245,255,0.55)", 12); p.ell(C, 330, 96, 58, "#0c2c4e", 0);
  p.ell(C, 1040, 250, 230, "rgba(205,245,255,0.8)", 14); p.ell(C, 1040, 226, 208, "#0e3358", 0);
  // inside the ampulla: the crista ridge, the jelly cupula (leaning a little the way the fluid goes), five tiny hair tufts
  p.ell(C, 1190, 190, 36, "#ff9ab8", 7);
  const cup = [[C - 70, 1170], [C - 100, 1000], [C - 40, 880], [C + 50, 850], [C + 100, 960], [C + 80, 1170]] as P2[];
  p.poly(cup, "rgba(255,120,190,0.55)", 8); p.clip(cup, () => p.ell(C - 20, 930, 40, 100, "rgba(255,255,255,0.28)", 0));
  for (let i = 0; i < 5; i++) { const x = C - 100 + i * 50; p.stroke(thruP([x, 1170], [x + 8, 1110], [x + 22, 1060], 5), 7, "#ffe9c0"); p.dot(x + 22, 1060, 10, "#ffd23a"); }
  // the fluid: comet-tailed beads riding each loop, STILL swirling
  const bead = (l: L, a: number, r: number, k: number) => {
    const pt = (b: number): P2 => { const x = Math.cos(b) * l.rx, y = Math.sin(b) * l.ry; return [l.cx + x * Math.cos(l.rot) - y * Math.sin(l.rot), l.cy + x * Math.sin(l.rot) + y * Math.cos(l.rot)]; };
    const tail: P2[] = []; for (let i = 0; i <= 8; i++) tail.push(pt(a - i * 0.07 * k));
    p.stroke(tail, r * 1.6, rgba("#ffffff", 0.35)); p.stroke(tail.slice(0, 5), r * 1.0, rgba("#ffd2f0", 0.7));
    const [x, y] = pt(a); p.dot(x, y, r, "#ffffff"); p.dot(x, y, r * 0.55, "#ff6ab8");
  };
  loops.forEach((l, li) => { const n = li ? 5 : 8; for (let i = 0; i < n; i++) bead(l, 2 * Math.PI * (i / n + sw * (li ? 1.3 : 1)) + li, li ? 24 : 30, 1.6); });
  // the label: a yellow tag "STILL GOING!" with an arrow toward the swirling fluid
  local(p, 1500, 1420, -0.12, () => { p.poly(rrect(-300, -86, 300, 86, 36), "#fff6c8", 12); letter(p, "STILL GOING!", 0, 6, 94, "#e8402a", 12, 0, 540); });
  p.line([[1300, 1330], [1230, 1180], [1180, 1010]], "#fff6c8", 24); p.poly([[1140, 1030], [1210, 960], [1240, 1050]], "#fff6c8", 10);
  const vg = g.createRadialGradient(C, C, R * 0.72, C, C, R); vg.addColorStop(0, "rgba(0,10,30,0)"); vg.addColorStop(1, "rgba(0,10,30,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, R - 130, (200 * Math.PI) / 180, (245 * Math.PI) / 180); g.stroke();
  g.restore();
  chromeRim(p, C, RO, R, "EAR X-RAY");
};
/** a ta-da SPARKLE cluster (256 x 256): one bold 4-point star + two small ones (v two drawings) */
export const dTada = (p: Pen, v: number) => { fxSpark(p, "#fff27a"); local(p, 40 + v * 4, 56, 0, () => p.poly(starPts(0, 0, 26, 4, 0.25, 0.3), "#ffffff", 6)); local(p, 212, 206 - v * 4, 0, () => p.poly(starPts(0, 0, 22, 4, 0.25, 0.1), "#ffe36a", 6)); };

// ---------------- shot 2 ----------------
/** a numbered round TAG (256 x 256): a yellow badge with a big number */
export const dBadge = (p: Pen, n: number) => { p.ell(128, 128, 104, 104, "#ffd23a", 11); p.ell(128, 128, 84, 84, "#ffe680", 0); p.arc(128, 128, 84, 84, 200, 330, 7, rgba("#ffffff", 0.8)); letter(p, String(n), 128, 136, 128, vgrad(p, 70, 190, ["#ff6a5a", "#d8101e"]), 20, 0, 100); };
/** the "REAL SIZE: 6 mm" scale tag + a grain of rice (512 x 256) */
export const dRice = (p: Pen) => {
  // (qa) the tag on top, a SMALL inked rice grain (with a soft shadow + a shine) and a hand-written "= 1 grain of rice" under it
  local(p, 256, 40, 0.02, () => { p.poly(rrect(-190, -30, 190, 30, 14), "#ffd23a", 9); letter(p, "REAL SIZE: 6 mm", 0, 3, 40, INK, 0, 0, 360); });
  p.ell(170, 158, 70, 12, rgba("#2a1830", 0.28), 0);
  local(p, 166, 132, -0.35, () => {
    p.ell(0, 0, 66, 28, "#fffbea", 9); p.ell(6, 8, 52, 14, rgba("#e8d8b0", 0.9), 0); p.ell(-18, -10, 26, 7, rgba("#ffffff", 1), 0);
    p.stroke([[40, -12], [56, -4]], 5, rgba("#c8b890", 0.9));
  });
  local(p, 340, 138, -0.04, () => { p.poly(rrect(-92, -40, 92, 40, 18), "#ffffff", 7); letter(p, "= 1 rice", 0, 2, 44, "#7a2a3a", 0, 0, 160); });
  p.stroke(thruP([256, 136], [236, 116], [224, 128], 8), 6, INK);
};
/** a big curved TURNING arrow with "SPIN!" (512 x 512; ph two drawings) */
export const dCircArrow = (p: Pen, ph: number) => {
  const pts: P2[] = []; for (let i = 0; i <= 40; i++) { const a = (-200 + i * 8.5 + (ph ? 6 : 0)) * Math.PI / 180; pts.push([256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190]); }
  p.stroke(pts, 66, INK); p.stroke(pts, 44, "#ff4a8a"); p.stroke(pts.map(([x, y]) => [x + (x < 256 ? 3 : -3), y - 3] as P2).slice(2, 24), 8, rgba("#ffffff", 0.55));
  const e = pts[pts.length - 1], a2 = Math.atan2(e[1] - pts[pts.length - 3][1], e[0] - pts[pts.length - 3][0]);
  local(p, e[0], e[1], a2, () => p.poly([[-14, -62], [70, 0], [-14, 62]], "#ff4a8a", 11));
  letter(p, "SPIN!", 256, 262, 112, vgrad(p, 200, 320, ["#ffffff", "#ffe0f0"]), 22, 0, 300);
};
/** a SPLASH (256 x 256): droplet flecks + a blob (v two drawings) */
export const dSplash = (p: Pen, v: number) => {
  p.poly(puffPts(128, 140, 52, 36, 7, 4 + v, 1.2), "#9ae6ff", 8);
  for (let i = 0; i < 7; i++) { const a = -Math.PI + (i / 6) * Math.PI + (v ? 0.1 : 0), r = 70 + 26 * rnd(3 + v, i); p.ell(128 + Math.cos(a) * r, 130 + Math.sin(a) * r * 0.9, 12, 16, "#bff2ff", 6, 0, 360, (a * 180) / Math.PI + 90); }
};
/** (qa) a FLOW STREAK (512 x 128) rushing toward +x (the caller mirrors it with rot pi): a comet of speed lines + 3 bubbles at its head */
export const dFlow = (p: Pen, v: number) => {
  for (let i = 0; i < 3; i++) { const y = 40 + i * 24 + (v ? 3 : -3) * (i % 2 ? 1 : -1), x0 = 30 + i * 60 + (v ? 14 : 0); p.stroke([[x0, y], [400 - i * 30, y]], 13 - i * 3, rgba("#ffffff", 0.55 - i * 0.12)); p.stroke([[x0 + 120, y], [400 - i * 30, y]], 6, rgba("#d8f6ff", 0.9)); }
  for (let i = 0; i < 3; i++) { const x = 420 + i * 30, y = 46 + ((i * 37 + v * 11) % 40), r = 15 - i * 3; p.ell(x, y, r, r, rgba("#e8fbff", 0.5), 5); p.dot(x - r * 0.35, y - r * 0.35, r * 0.25, "#ffffff"); }
};
/** a "phew" PUFF (256 x 256): a soft cloud + the word */
export const dPhew = (p: Pen, ph: number) => { p.poly(puffPts(128, 140, 108, 64, 8, 9, 1.16), "#ffffff", 9); letter(p, "phew", 128, 138 + (ph ? 3 : 0), 64, "#4a5a7a", 0, 0, 170); };
/** the panic "?!" (256 x 256) with alarm ticks (v two drawings) */
export const dPanic = (p: Pen, v: number) => {
  local(p, 128, 140, -0.1 + 0.1 * v, () => letter(p, "?!", 0, 0, 200, vgrad(p, -100, 100, ["#ffffff", "#ffb0c8"]), 30, 10, 220));
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const a = (sd > 0 ? -50 : 230) + i * 22 * -sd + (v ? 5 : -5), r0 = 112, r1 = 128; p.stroke([[128 + Math.cos(a * Math.PI / 180) * r0, 140 + Math.sin(a * Math.PI / 180) * r0], [128 + Math.cos(a * Math.PI / 180) * r1, 140 + Math.sin(a * Math.PI / 180) * r1]], 8, INK); }
};
/** a steam wisp (soft, 128 x 256) rising, ph moves it */
export const dWisp = (p: Pen, a: number, ph: number) => alpha(p, a, () => { for (let k = 0; k < 2; k++) { const pts: P2[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([64 + (k ? 16 : -16) + 20 * Math.sin(u * 5 + ph + k * 2), 240 - 220 * u]); } p.stroke(pts, 18 - 6 * k, "rgba(255,255,255,0.7)"); } });

// ---------------- shot 3 ----------------
/** the WHOA burst words (512 x 512): a hot pop-art burst, two drawings; ABOVE his head */
export const dWhoa = (p: Pen, ph: number) => {
  p.poly(starPts(268, 272, 244, 15, 0.64, 0.12, 14, 0.26), "#ff2f8e", 0);
  const star = starPts(256, 256, 244, 15, 0.64, 0.12 + ph * 0.07, 14, 0.26);
  p.poly(star, "#ffe92e", 14);
  p.clip(star, () => { for (let y = 30; y < 500; y += 30) for (let x = ((y / 30) % 2) * 15 + 20; x < 500; x += 30) p.dot(x, y, 4.5, "rgba(255,120,60,0.55)"); });
  local(p, 256, 262, -0.1 + ph * 0.05, () => letter(p, "WHOA...", 0, 0, 104, vgrad(p, -52, 52, ["#ffffff", "#ffd0e0"]), 22, 0, 430));
};

// ---------------- shot 4 ----------------
/** the spotting WHIP swish (512 x 256): a curved swoosh each side of the head, v two drawings */
export const dSwish = (p: Pen, v: number) => { for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 70 + i * 34; p.arc(256 - sd * 40, 128, r, r * 0.9, sd > 0 ? 150 + v * 8 : -30 - v * 8, sd > 0 ? 215 + v * 8 : 35 - v * 8, 11 - i * 3, INK); p.arc(256 - sd * 40, 128, r, r * 0.9, sd > 0 ? 154 + v * 8 : -26 - v * 8, sd > 0 ? 211 + v * 8 : 31 - v * 8, 6 - i * 2, WHITE); } };
/** the ONE lonely BIRDIE (256 x 256): wings up / down (v) */
export const dBirdie = (p: Pen, v: number, tumble = 0) => local(p, 128, 128, tumble, () => {
  p.ell(0, 4, 50, 42, "#ffd23a", 7); p.poly([[44, -2], [82, 10], [44, 24]], "#ff8a2a", 6); p.dot(18, -8, 7, INK); p.dot(20, -10, 2.4, WHITE);
  const wy = v ? -56 : 30; p.poly([[-12, 0], [-62, wy], [-26, 28]], "#ffe46a", 7);
  p.stroke([[-44, 40], [-56, 62]], 5); p.stroke([[-14, 44], [-18, 66]], 5);
  p.stroke(thruP([-48, -14], [-60, -26], [-70, -14], 5), 5);
});
/** a calendar PAGE (256 x 256): a white sheet with a red band + a month + a big number */
export const dPage = (p: Pen, i: number) => {
  const M = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  p.poly(rrect(34, 24, 222, 232, 12), "#ffffff", 9); p.poly(rrect(34, 24, 222, 92, 12), "#e8402a", 9); p.poly([[34, 70], [222, 70], [222, 92], [34, 92]], "#e8402a", 0); p.poly(rrect(34, 24, 222, 232, 12), null, 9);
  letter(p, M[i % 12], 128, 56, 46, WHITE, 0, 0, 150); letter(p, String(1 + ((i * 7) % 28)), 128, 160, 100, INK, 0, 0, 140);
};
/** the CALENDAR (512 x 512): a wall calendar with a spiral binding, "YEARS" on top, the current page (hangs from the nail) */
export const dCalendar = (p: Pen, i: number) => {
  p.stroke([[256, 8], [256, 60]], 6); p.dot(256, 14, 11, "#9a9aa8");
  p.poly(rrect(70, 56, 442, 486, 18), "#ffffff", 10); p.poly(rrect(70, 56, 442, 200, 18), "#e8402a", 10); p.poly([[70, 170], [442, 170], [442, 200], [70, 200]], "#e8402a", 0); p.poly(rrect(70, 56, 442, 486, 18), null, 10);
  for (let k = 0; k < 8; k++) { p.ell(100 + k * 46, 60, 12, 20, "#c8cad8", 5); }
  letter(p, "YEARS", 256, 130, 76, WHITE, 8, 0, 330);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) p.poly(rrect(98 + c * 56, 230 + r * 62, 132 + c * 56, 266 + r * 62, 5), (r * 6 + c + i) % 7 === 0 ? "#ffd2c8" : "#eef2ff", 4);
};
/** a chunky pointing ARROW + label (512 x 256): the tip at the UPPER-left (96, 18), the label "THIS BIT" below-right */
export const dPoint = (p: Pen, ph: number) => {
  const y = ph * 3;
  local(p, 96, 16 + y, -0.62, () => p.poly([[0, 0], [-46, 66], [-18, 66], [-18, 132], [18, 132], [18, 66], [46, 66]], "#ffd23a", 11));
  p.poly(rrect(120, 126 + y, 500, 236 + y, 30), "#ffd23a", 11);
  letter(p, "THIS BIT", 310, 182 + y, 70, INK, 0, 0, 340);
};
/** "pfff" (256 x 256): a deflating puff of air + the word, v two drawings */
export const dPfff = (p: Pen, v: number) => { for (let i = 0; i < 3; i++) p.poly(puffPts(60 + i * 62, 140 + (i % 2) * 22 - v * 4, 34 + i * 6, 26 + i * 4, 7, 12 + i, 1.16), "#ffffff", 7); letter(p, "pfff...", 128, 56, 64, vgrad(p, 24, 88, ["#ffffff", "#bfe0ff"]), 13, 0, 230); };

// ---------------- shot 5 + 6 ----------------
/** the muffled phone "spinning..." (256 x 128): a small, grey, fuzzy bubble, ph two drawings */
export const dMuffled = (p: Pen, ph: number) => {
  local(p, 128, 60, 0, () => { p.poly(rrect(-112, -34, 112, 34, 30), "#eceaf4", 7); }, 1, 1);
  letter(p, "spinning...", 128, 60 + (ph ? 2 : 0), 34, "#8a88a0", 0, 0, 200);
  p.poly([[64, 92], [48, 118], [92, 92]], "#eceaf4", 7);
};
/** the earmuff TAP ticks (256 x 256): "thup" + two little impact arcs */
export const dThup = (p: Pen, v: number) => { letter(p, "thup", 128, 170, 62, vgrad(p, 140, 200, ["#ffffff", "#ffc0e0"]), 13, 0, 190); for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.arc(128 + sd * 60, 90, 28 + i * 20 + (v ? 4 : 0), 28 + i * 20, sd > 0 ? -50 : 130, sd > 0 ? 50 : 230, 7, INK); };
/** the topple WHOOSH (512 x 512): curved motion lines (two drawings) */
export const dWhoosh = (p: Pen, v: number) => { for (let i = 0; i < 4; i++) { const r = 150 + i * 36 + (v ? 8 : 0); p.arc(256, 256, r, r, 200 + i * 6, 290 + i * 4, 16, INK); p.arc(256, 256, r, r, 203 + i * 6, 287 + i * 4, 8, i % 2 ? "#ffe9a0" : WHITE); } };
/** the THUD (512 x 256): jagged lettering + a short impact star */
export const dThud = (p: Pen, v: number) => { p.poly(starPts(256, 128, 120, 11, 0.62, 0.1 + v * 0.08, 7 + v, 0.2), "#ffe92e", 11); letter(p, "THUD", 256, 132, 98, vgrad(p, 80, 180, ["#ff6a5a", "#c8101e"]), 18, 7, 330); };
export { glow, FONT };
