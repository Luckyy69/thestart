// OWNER: cast + fx. The effect DRAWINGS for "Nose Shifts" (Canvas2D, unlit cards, ink outlines; fx.ts decides when / where / how big).
// Canvas sizes noted per drawing. Pure functions of their arguments.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, rrect, qbez, FONT, HAND } from "./fx_draw";
import { NC_PAL } from "./story";

const TAU = Math.PI * 2;

// ---------------- little things ----------------
/** a leaf (any canvas): centre, length L, rotation, colour */
export const dLeaf = (p: Pen, cx: number, cy: number, L: number, rot: number, col = "#e8a030", seed = 0) => local(p, cx, cy, rot, () => {
  const w = L * 0.36, b = 0.12 * (rnd(seed, 1) - 0.5) * L;
  const pts: P2[] = [...qbez([-L / 2, 0], [-L * 0.1, -w * 1.2 + b], [L / 2, 0], 10), ...qbez([L / 2, 0], [L * 0.05, w * 1.2 + b], [-L / 2, 0], 10).slice(1)];
  p.poly(pts, col, Math.max(3, L * 0.045));
  p.stroke(qbez([-L / 2, 0], [0, b * 0.5], [L * 0.42, 0], 8), Math.max(2, L * 0.03), rgba("#8a4a10", 0.7));
  for (let i = 1; i < 4; i++) { const x = -L / 2 + (i / 4) * L * 0.9; p.stroke([[x, 0], [x + L * 0.1, -w * 0.5]], Math.max(1.5, L * 0.02), rgba("#8a4a10", 0.5)); p.stroke([[x, 0], [x + L * 0.1, w * 0.5]], Math.max(1.5, L * 0.02), rgba("#8a4a10", 0.5)); }
  p.stroke([[-L / 2, 0], [-L * 0.62, L * 0.05]], Math.max(3, L * 0.04), "#7a4a1a");
});
/** a striped sock (256 x 256) */
export const dSock = (p: Pen) => {
  const s: P2[] = [[96, 30], [160, 30], [160, 150], [186, 176], [196, 214], [150, 232], [80, 218], [70, 190], [96, 150]];
  p.poly(s, "#ffffff", 8);
  p.clip(s, () => { for (let i = 0; i < 5; i++) p.poly(rrect(60, 44 + i * 34, 220, 60 + i * 34, 2), i % 2 ? "#ff6a8a" : "#5ab8ff", 0); p.ell(120, 226, 50, 22, "#ff6a8a", 0); });
  p.poly(s, null, 8); p.poly(rrect(90, 24, 166, 48, 8), "#f4f0ff", 7);
};
/** a feather (256 x 256) */
export const dFeather = (p: Pen) => local(p, 128, 128, 0.5, () => {
  const v: P2[] = [...qbez([0, -110], [56, -20], [8, 100], 12), ...qbez([8, 100], [-50, -10], [0, -110], 12).slice(1)];
  p.poly(v, "#fff4e0", 6);
  for (let i = 0; i < 6; i++) p.stroke([[2, -80 + i * 30], [-24 + (i % 2) * 50, -64 + i * 30]], 3, rgba("#c8a080", 0.7));
  p.stroke(qbez([0, -110], [10, 0], [6, 120], 10), 5, "#c89a6a");
});
/** a little bobble hat (256 x 256) */
export const dHat = (p: Pen) => {
  const h: P2[] = [...qbez([46, 178], [60, 44], [128, 40], 10), ...qbez([128, 40], [196, 44], [210, 178], 10).slice(1)];
  p.poly(h, "#ff5a4a", 8);
  p.clip(h, () => { for (let i = 0; i < 4; i++) p.stroke([[40, 70 + i * 34], [220, 70 + i * 34]], 8, rgba("#ffd23a", 0.8)); });
  p.poly(h, null, 8); p.poly(rrect(36, 166, 220, 206, 14), "#ffd23a", 7); p.ell(128, 40, 26, 24, "#ffffff", 7);
};
/** a scrap of paper (256 x 256) */
export const dPaper = (p: Pen) => {
  const q: P2[] = [[50, 60], [200, 40], [214, 190], [70, 214]];
  p.poly(q, "#fffaf0", 7);
  for (let i = 0; i < 4; i++) p.stroke([[78, 92 + i * 28], [186, 78 + i * 28]], 5, rgba("#7a8aa8", 0.7));
  p.poly([[180, 41], [200, 40], [203, 62]], "#e8e0d0", 4);
};
/** a 4-point twinkle (256 x 256) */
export const dTwinkle = (p: Pen, col = "#fff6a0") => { glow(p, 128, 128, 120, col, 0.45); p.poly(starPts(128, 128, 112, 4, 0.2), col, 8); p.dot(128, 128, 14, WHITE); };
/** a red "no entry" mark (256 x 256): a red disc with a white bar */
export const dNoEntry = (p: Pen) => { p.ell(128, 128, 96, 96, "#e8303a", 10); p.poly(rrect(66, 112, 190, 144, 10), WHITE, 6); };
/** a little blocked "pff" puff (256 x 256) */
export const dPff = (p: Pen, v: number) => alpha(p, 1 - v * 0.6, () => {
  for (let i = 0; i < 3; i++) p.poly(puffPts(80 + i * 46 + 20 * v, 150 - i * 22 - 30 * v, 30 + 8 * i, 26 + 6 * i, 6, 7 + i, 1.16), rgba("#ffffff", 0.9 - 0.2 * i), 5);
});

// ---------------- streams + lines (draw from LEFT (wide) to the RIGHT end (the target point at x = W - pad, y = H / 2)) ----------------
/** soft breath ribbons converging on the right end (1024 x 256): n ribbons, phase ph (0..1 travelling), motes + a leaf flake */
export const dBreath = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  const W = 1024, H = 256, T: P2 = [W - 24, H / 2];
  for (let r = 0; r < 3; r++) {
    const y0 = H / 2 + (r - 1) * 92, pts: P2[] = [];
    for (let i = 0; i <= 30; i++) { const u = i / 30, x = 24 + u * (T[0] - 24), env = (1 - u) ** 1.4; pts.push([x, T[1] + (y0 - T[1]) * env + 18 * env * Math.sin(u * 9 - ph * TAU + r * 2)]); }
    for (let i = 0; i < pts.length - 1; i++) { const u = i / 30, w = 5 + 30 * (1 - u) * (r === 1 ? 1 : 0.7), a = Math.min(1, u * 4); p.stroke([pts[i], pts[i + 1]], w + 8, rgba("#c89a5a", 0.35 * a)); p.stroke([pts[i], pts[i + 1]], w, rgba(r === 1 ? "#fff6d8" : "#ffffff", 0.85 * a)); }
  }
  for (let m = 0; m < 6; m++) {
    const u = (ph + m / 6) % 1, x = 40 + u * (T[0] - 60), env = (1 - u) ** 1.4, y = T[1] + (rnd(9, m) - 0.5) * 170 * env;
    if (m === 2) dLeaf(p, x, y, 46 * (1 - 0.7 * u), u * 7, "#e0a030", m);
    else { p.dot(x, y, 10 * (1 - 0.6 * u) + 3, rgba("#c89a5a", 0.6)); p.dot(x, y, 7 * (1 - 0.6 * u) + 2, "#fff6d0"); }
  }
});
/** a tapered ribbon polygon along pts (half-width hw(u), u 0..1 along) */
const taper = (pts: P2[], hw: (u: number) => number): P2[] => {
  const L: P2[] = [], R: P2[] = [], n = pts.length - 1;
  for (let i = 0; i <= n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = hw(i / n);
    L.push([pts[i][0] - (dy / l) * w, pts[i][1] + (dx / l) * w]); R.push([pts[i][0] + (dy / l) * w, pts[i][1] - (dx / l) * w]);
  }
  return [...L, ...R.reverse()];
};
/** fat WHOOSH speed strokes rushing into the right end (1024 x 512), ph = frame-pair wobble */
export const dWhooshLines = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  const T: P2 = [1000, 256];
  for (let i = 0; i < 5; i++) {
    const y0 = 50 + i * 103 + (ph ? 8 : -8), c: P2 = [520, (y0 + T[1]) / 2 + (i - 2) * 30], pts = qbez([30 + 40 * (i % 2), y0], c, [T[0] - 60 - 30 * Math.abs(i - 2), T[1] + (i - 2) * 12], 16);
    p.poly(taper(pts, (u) => 4 + 30 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (1 - 0.55 * u)), i % 2 ? "#ffffff" : "#fff2c0", 7);
  }
});
/** the thin wobbly WHEEZE line + a tiny squiggle into the right end (512 x 256) */
export const dWheeze = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([20 + u * 470, 128 + 26 * (1 - u) * Math.sin(u * 22 + ph * 2.4)]); }
  p.stroke(pts, 16, rgba(INK, 0.85)); p.stroke(pts, 8, "#ffffff");
  for (let i = 0; i < 3; i++) p.arc(90 + i * 46, 62 + (ph ? 5 : -5), 16, 13, 200, 520, 7, INK);
});
/** a scent WISP (1024 x 256): a swirly coloured ribbon to the right end + its icon riding it (lemon / pine), ph travelling */
export const dScent = (p: Pen, kind: "lemon" | "pine", ph: number, k: number) => alpha(p, k, () => {
  const col = kind === "lemon" ? NC_PAL.lemon : "#5ad07a", dk = kind === "lemon" ? "#e8a810" : NC_PAL.pine, T: P2 = [1000, 128];
  for (let r = 0; r < 2; r++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40, env = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7; pts.push([24 + u * (T[0] - 24), T[1] + 60 * env * Math.sin(u * 11 - ph * TAU + r * 2.6)]); }
    p.stroke(pts, 44 - 14 * r, rgba(dk, 0.6)); p.stroke(pts, 28 - 10 * r, rgba(col, 0.95));
  }
  for (let m = 0; m < 3; m++) {
    const u = (ph * 0.8 + m / 3) % 1, x = 60 + u * 860, y = T[1] + 50 * Math.sin(u * 11 - ph * TAU);
    if (m === 1) { if (kind === "lemon") dLemon(p, x, y, 110); else dPine(p, x, y, 120); }
    else { p.dot(x, y, 16, rgba(dk, 0.7)); p.dot(x, y, 11, col); }
  }
});
export const dLemon = (p: Pen, x: number, y: number, s: number) => local(p, x, y, -0.3, () => {
  const pts: P2[] = [...qbez([-s * 0.62, 0], [0, -s * 0.62], [s * 0.62, 0], 10), ...qbez([s * 0.62, 0], [0, s * 0.62], [-s * 0.62, 0], 10).slice(1)];
  p.poly(pts, NC_PAL.lemon, 5); p.ell(-s * 0.14, -s * 0.12, s * 0.16, s * 0.08, rgba(WHITE, 0.7), 0); p.ell(s * 0.6, 0, s * 0.08, s * 0.06, "#e8a810", 3);
  p.poly([[-s * 0.3, -s * 0.28], [-s * 0.05, -s * 0.5], [s * 0.05, -s * 0.34]], "#5ac85a", 3.5);
});
export const dPine = (p: Pen, x: number, y: number, s: number) => local(p, x, y, 0.2, () => {
  p.stroke([[0, -s * 0.5], [0, s * 0.5]], 5, "#7a4a2a");
  for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) { const yy = -s * 0.4 + i * s * 0.2; p.stroke([[0, yy], [sd * s * (0.42 - 0.05 * i), yy - s * 0.18]], 6, NC_PAL.pine); }
});
/** three short SNIFF lines curving to the right end (512 x 256), v 0..1 travelling */
export const dSniff = (p: Pen, v: number) => {
  for (let i = 0; i < 3; i++) {
    const y = 60 + i * 68, x0 = 30 + 100 * v + 20 * i, pts = qbez([x0, y], [x0 + 150, y - 30 + i * 10], [x0 + 300, 128], 10);
    p.stroke(pts, 20, rgba(INK, 0.7)); p.stroke(pts, 10, WHITE);
  }
};

// ---------------- HQ ----------------
/** a music note bubble (256 x 256) */
export const dNote = (p: Pen, ph: number) => local(p, 128, 128, ph ? 0.1 : -0.1, () => {
  p.ell(-26, 54, 34, 26, "#ffd23a", 7, 0, 360, -0.4); p.stroke([[4, 46], [4, -92]], 10, INK); p.poly([[4, -92], [66, -66], [66, -34], [4, -58]], INK, 0);
});
/** CLOCK WHIRL arcs (512 x 512): speed arcs on a ring round a clock, rotated by ang */
export const dWhirl = (p: Pen, ang: number) => {
  for (let i = 0; i < 3; i++) {
    const a0 = ang + (i * TAU) / 3, pts: P2[] = [];
    for (let j = 0; j <= 16; j++) { const a = a0 + (j / 16) * 1.3; pts.push([256 + Math.cos(a) * 236, 256 + Math.sin(a) * 236]); }
    for (let j = 0; j < 16; j++) { const w = 3 + 12 * (j / 16); p.stroke([pts[j], pts[j + 1]], w + 6, rgba(INK, 0.75)); p.stroke([pts[j], pts[j + 1]], w, "#fffaf0"); }
  }
};
/** the SWAP: two curved arrows trading places (512 x 256): teal top arrow to the LEFT, orange bottom arrow to the RIGHT */
export const dSwap = (p: Pen, ph: number) => {
  const arrow = (pts: P2[], col: string) => {
    p.stroke(pts, 26, INK); p.stroke(pts, 16, col);
    const a = pts[pts.length - 1], b = pts[pts.length - 3], d = Math.atan2(a[1] - b[1], a[0] - b[0]);
    local(p, a[0], a[1], d, () => p.poly([[22, 0], [-20, -26], [-20, 26]], col, 7));
  };
  arrow(qbez([420, 110 + (ph ? 3 : -3)], [256, 20], [90, 100], 14), NC_PAL.leftCrew);
  arrow(qbez([90, 150], [256, 240 + (ph ? -3 : 3)], [420, 160], 14), NC_PAL.rightCrew);
};
/** BOING lines (512 x 512): springy short zigzags radiating out, v phase */
export const dBoing = (p: Pen, v: number) => {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2, r0 = 150 + 30 * v, pts: P2[] = [];
    for (let j = 0; j <= 6; j++) { const r = r0 + j * 14, s = (j % 2 ? 1 : -1) * 10; pts.push([256 + Math.cos(a) * r - Math.sin(a) * s, 256 + Math.sin(a) * r + Math.cos(a) * s]); }
    p.stroke(pts, 12, INK); p.stroke(pts, 6, "#ffe0ea");
  }
};
/** a soft "Z" (256 x 256) */
export const dZ = (p: Pen, v: number, col = "#c8c8ff") => local(p, 128, 132, -0.14 + 0.1 * v, () => letter(p, "Z", 0, 0, 190, vgrad(p, -95, 95, ["#ffffff", col]), 26, 10));
/** a "?" (256 x 384) */
export const dQ = (p: Pen, v: number) => local(p, 128, 200, -0.1 + 0.12 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#9ad8ff"]), 40, 14));
/** shock / surprise lines round a head (512 x 512): short ink wedges on a ring with a gap at the bottom */
export const dShock = (p: Pen, ph: number) => {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.36, r0 = 160 + (ph ? 8 : 0), r1 = 236, w = 9;
    const c = Math.cos(a), s = Math.sin(a);
    p.poly([[256 + c * r0, 256 + s * r0], [256 + c * r1 - s * w, 256 + s * r1 + c * w], [256 + c * r1 + s * w, 256 + s * r1 - c * w]], INK, 0);
  }
};
/** motion lines (512 x 256): horizontal speed dashes, sliding toward the right */
export const dSlide = (p: Pen, ph: number) => {
  for (let i = 0; i < 5; i++) { const y = 40 + i * 44, x0 = 40 + 50 * rnd(5, i) + (ph ? 10 : 0), L = 160 + 160 * rnd(6, i); p.stroke([[x0, y], [x0 + L, y]], 9, rgba(INK, 0.75)); p.stroke([[x0 + 4, y], [x0 + L - 4, y]], 4, WHITE); }
};
/** the flying time card (256 x 256) + its speed streaks */
export const dCard = (p: Pen) => {
  for (let i = 0; i < 3; i++) p.stroke([[150 + i * 10, 90 + i * 34], [240, 80 + i * 34]], 6, rgba(INK, 0.6));
  local(p, 110, 128, -0.2, () => { p.poly(rrect(-40, -64, 40, 64, 6), NC_PAL.card, 7); for (let i = 0; i < 4; i++) p.stroke([[-24, -34 + i * 22], [24, -34 + i * 22]], 4, rgba("#8a7a5a", 0.7)); p.poly(rrect(-30, -56, 30, -46, 2), "#e0404a", 0); });
};

// ---------------- words + cards ----------------
/** a comic SOUND WORD on a jagged burst (1024 x 512): word, burst colours, text gradient, ph = frame-pair wobble */
export const dBurstWord = (p: Pen, word: string, ph: number, burst: [string, string], txt: [string, string], tilt = -0.08, size = 200) => {
  const st = starPts(512, 256, 250, 16, 0.76, 0.1 + 0.05 * ph, 3 + ph, 0.2).map(([x, y]) => [512 + (x - 512) * 1.86, y] as P2);
  p.poly(st.map(([x, y]) => [x + 12, y + 12] as P2), rgba(INK, 0.3), 0);
  p.poly(st, burst[0], 12);
  p.poly(starPts(512, 256, 196, 16, 0.82, 0.32 + 0.05 * ph, 9 + ph, 0.14).map(([x, y]) => [512 + (x - 512) * 1.86, y] as P2), burst[1], 0);
  local(p, 512, 262, tilt + (ph ? 0.012 : -0.012), () => letter(p, word, 0, 0, size, vgrad(p, -size / 2, size / 2, txt), size * 0.15, size * 0.05, 900));
};
/** a hand-lettered small word with no burst (1024 x 256) */
export const dHandWord = (p: Pen, word: string, ph: number, col = "#ffffff") => local(p, 512, 128, -0.05 + (ph ? 0.01 : -0.01), () => letter(p, word, 0, 0, 170, col, 26, 10, 980, HAND, 900));
/** the "2 SHIFTS" card (1024 x 512): a cream rounded card, a sun + a moon icon, the words */
export const dTwoShifts = (p: Pen, ph: number) => {
  p.poly(rrect(30, 40, 994, 472, 70), rgba(INK, 0.3), 0);
  p.poly(rrect(20, 26, 984, 456, 70), "#fff8e8", 12);
  // sun (left) + moon (right)
  local(p, 130, 240, ph ? 0.05 : 0, () => { for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; p.stroke([[Math.cos(a) * 66, Math.sin(a) * 66], [Math.cos(a) * 92, Math.sin(a) * 92]], 12, "#ffb020"); } p.ell(0, 0, 54, 54, "#ffd23a", 8); });
  local(p, 894, 240, 0, () => { p.ell(0, 0, 70, 70, "#ffe27a", 8); p.ell(30, -22, 58, 58, "#fff8e8", 0); p.arc(30, -22, 58, 58, 100, 250, 8, INK); });
  letter(p, "2 SHIFTS", 512, 248, 176, vgrad(p, 160, 336, ["#2aa8a0", "#ff8a3a"]), 26, 8, 620);
};
/** THE FOLLOW BADGE (1024 x 384): a generic rounded pink pill, a drawn "+" in a white disc, "FOLLOW" */
export const dFollow = (p: Pen, shine: number) => {
  p.poly(rrect(24, 36, 1000, 362, 160), rgba(INK, 0.3), 0);
  p.poly(rrect(12, 20, 988, 344, 160), NC_PAL.badge, 13);
  p.poly(rrect(40, 40, 960, 150, 56), rgba(WHITE, 0.18), 0);
  p.ell(172, 182, 104, 104, WHITE, 10);
  p.poly(rrect(122, 166, 222, 198, 10), NC_PAL.badge, 0); p.poly(rrect(156, 132, 188, 232, 10), NC_PAL.badge, 0);
  letter(p, "FOLLOW", 600, 190, 176, WHITE, 26, 0, 680);
  if (shine > 0.01) alpha(p, shine, () => p.clip(rrect(12, 20, 988, 344, 160), () => p.poly([[-100 + 1200 * shine, 0], [-20 + 1200 * shine, 0], [-160 + 1200 * shine, 384], [-240 + 1200 * shine, 384]], rgba(WHITE, 0.45), 0)));
};
void FONT;
