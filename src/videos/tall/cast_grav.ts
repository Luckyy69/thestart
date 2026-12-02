// OWNER: cast. GRAVITY: a grumpy cast-iron WEIGHT guy (a squat black-iron KETTLEBELL body with its handle loop on top,
// a scowl, heavy lids, a five-o'clock shadow, stubby legs, little arms; NO text on him). One card (600 x 1000 design
// units): his BOTTOM (where he sits) at design y GRAV_SEAT; the cast lowers the card so the seat lands on story gravAt.p.
//   pose: "fall" (dropping in: arms folded anyway, deadpan glare up, little legs kicked out) | "sit" (arms folded, smug) |
//   "plop" (the landing squash: eyes squeezed, cheeks puffed, "hmph") | "read" (shot 3: hidden behind a blank newspaper?
//   no: arms folded, one brow up) ; extras: hat (the holiday sunhat), case (a tiny suitcase in one hand).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rnd, thru, rgba, rrect, limb, glow, local, tapered, ellPts } from "./cast_kit";

export const GRAV_SEAT = 830;
export type GravS = { pose: "fall" | "sit" | "plop"; smug: number; squash: number; ph: number; light: number; hat: boolean; case: boolean; look?: number; perch?: boolean; arm?: number };
const ellPtsG = (cx: number, cy: number, rx: number, ry: number) => ellPts(cx, cy, rx, ry, 40);
const IRON = "#4a5164", IRON_DK = "#262a36", IRON_HI = "#8a92a8", SKIN_G = "#9aa0b4";

export const drawGrav = (p: Pen, s: GravS) => {
  const olS = p.ol; p.ol = 7;
  const g = p.g, sq = s.squash, sx = 1 + 0.14 * sq, sy = 1 - 0.16 * sq, j = s.ph ? 1 : -1;
  g.save(); g.translate(300, GRAV_SEAT); g.scale(sx, sy);
  const R = 205, cy = -196; // the bell's centre (local: seat at 0)
  // ---- stubby legs (dangling forward over the edge he sits on; kicked out while falling)
  const fall = s.pose === "fall";
  for (const sd of [-1, 1]) {
    // (qa) perch (shot 3, a hat on BEAN's head): the legs splay out SIDEWAYS along his hair, the soles never below the seat
    const per = !!s.perch && !fall;
    const hip: P2 = [sd * 84, -30], knee: P2 = fall ? [sd * 150, 20 + 10 * j * sd] : per ? [sd * 160, -44] : [sd * 92, 40], ft: P2 = fall ? [sd * 196, -6 - 12 * j * sd] : per ? [sd * 222, -24] : [sd * 96, 102];
    limb(p, [hip, knee, ft], IRON_DK, 50, 7);
    local(p, ft[0], ft[1], fall ? sd * 0.9 : per ? sd * 1.25 : 0, () => { p.poly(rrect(-40, -16, 40, 28, 16), "#5a3a2a", 6); p.stroke([[-30, 22], [30, 22]], 5, "#2a1a12"); });
  }
  // ---- the handle loop on top
  const hl: P2[] = [...thru([-120, cy - R * 0.72], [-150, cy - R * 1.62], [0, cy - R * 1.72], 12), ...thru([0, cy - R * 1.72], [150, cy - R * 1.62], [120, cy - R * 0.72], 12).slice(1)];
  p.stroke(hl, 76, INK); p.stroke(hl, 56, IRON); p.stroke(hl.map(([x, y]) => [x * 0.98 - 6, y + 4] as P2).slice(4, 18), 10, rgba(IRON_HI, 0.7));
  // ---- the bell body (flattened base)
  const body: P2[] = ellPts(0, cy, R * 1.08, R, 64).map(([x, y]) => [x, Math.min(y, -6)] as P2);
  const gr = g.createRadialGradient(-R * 0.45, cy - R * 0.5, R * 0.1, 0, cy, R * 1.2);
  gr.addColorStop(0, "#7a84a0"); gr.addColorStop(0.4, IRON); gr.addColorStop(1, IRON_DK);
  p.path(body, true); g.fillStyle = gr; g.fill();
  p.clip(body, () => {
    p.ell(-R * 0.5, cy - R * 0.55, R * 0.32, R * 0.14, rgba("#c8d0e8", 0.45), 0, 0, 360, -30); // the iron's shine
    for (let i = 0; i < 18; i++) p.dot((rnd(11, i) - 0.5) * R * 1.8, cy + (rnd(13, i) - 0.4) * R * 1.6, 3 + 3 * rnd(17, i), rgba("#1a1c24", 0.5)); // cast pits
    p.poly([[-R * 1.2, -40], [R * 1.2, -40], [R * 1.2, 0], [-R * 1.2, 0]], rgba(IRON_DK, 0.6), 0); // the base band
  });
  p.poly(body, null, 8);
  // ---- the face (on the bell's front)
  const fy = cy - 20, brow = s.smug;
  const plop = s.pose === "plop";
  // five-o'clock shadow
  p.clip(body, () => { for (let i = 0; i < 46; i++) { const an = Math.PI * (0.15 + 0.7 * rnd(21, i)), d = R * (0.45 + 0.35 * rnd(23, i)); p.dot(Math.cos(an) * d * 0.85, fy + 24 + Math.sin(an) * d * 0.55, 3.2, rgba("#101218", 0.55)); } });
  if (plop) {
    for (const sd of [-1, 1]) { p.stroke([[sd * 40, fy - 36], [sd * 92, fy - 22], [sd * 40, fy - 8]], 11, WHITE); p.stroke([[sd * 40, fy - 36], [sd * 92, fy - 22], [sd * 40, fy - 8]], 6, INK); }
    for (const sd of [-1, 1]) p.ell(sd * 120, fy + 50, 46, 38, mul(SKIN_G, [0.7, 0.7, 0.78]), 5);
    p.ell(0, fy + 70, 30, 14, "#1a0a10", 5);
  } else {
    for (const sd of [-1, 1]) {
      const ex = sd * 74, ey = fy - 22;
      p.ell(ex, ey, 50, 42, WHITE, 7);
      const look = s.look ?? (fall ? -1 : 0);
      p.dot(ex, ey + 8 + look * 12, 17, INK); p.dot(ex - 5, ey + 2 + look * 12, 5, WHITE);
      // heavy lids (grumpy): a flat lid across the top half
      const ly = ey + (sd > 0 && brow > 0.5 ? -12 : 0);
      p.clip(ellPtsG(ex, ey, 50, 42), () => p.poly([[ex - 56, ey - 50], [ex + 56, ey - 50], [ex + 56, ly], [ex - 56, ly]], "#5a6278", 0));
      p.stroke([[ex - 48, ly], [ex + 48, ly]], 8, INK);
      p.ell(ex, ey, 50, 42, null, 7);
    }
    // the scowl: one thick unibrow V (smug: the right half arches up)
    const by = fy - 70;
    tapered(p, [-118, by - 10], [-14, by + 16], 22, 14, "#0e0f14");
    tapered(p, [118, by - 10 - 26 * brow], [14, by + 16 - 10 * brow], 22, 14, "#0e0f14");
    // a lumpy iron nose
    p.ell(0, fy + 24, 26, 20, mul(IRON, [1.25, 1.25, 1.3]), 5);
    // the mouth: a grumpy frown, smug = a lopsided smirk
    const m = brow > 0.5 ? thru([-52, fy + 78], [8, fy + 74], [58, fy + 60], 10) : thru([-56, fy + 84], [0, fy + 66], [56, fy + 84], 10);
    p.stroke(m, 13, INK);
  }
  // ---- little arms folded across the bell (smug / sit), or up on the plop
  // (qa) the arm pose is NUMERIC (0 folded across the belly .. 0.5 flung out .. 1 up on the plop): it morphs, never snaps
  const am = s.arm ?? (plop ? 1 : 0), y = fy + 132;
  const L3 = (a: P2, b: P2, c: P2): P2 => (am < 0.5 ? [a[0] + (b[0] - a[0]) * am * 2, a[1] + (b[1] - a[1]) * am * 2] : [b[0] + (c[0] - b[0]) * (am * 2 - 1), b[1] + (c[1] - b[1]) * (am * 2 - 1)]);
  for (const sd of [-1, 1]) {
    const sh = L3([sd * R * 0.98, cy + 40], [sd * R * 0.98, cy + 36], [sd * R * 0.98, cy + 30]);
    const el = L3([sd * R * 0.8, y + 16], [sd * R * 1.25, cy + 50], [sd * R * 1.3, cy - 30]);
    const hd = L3([-sd * 52, y - 4 + 6 * sd], [sd * R * 1.5, cy - 4], [sd * R * 1.36, cy - 110]);
    const hc = L3([-sd * 62, y - 6 + 6 * sd], [sd * R * 1.56, cy - 14], [sd * R * 1.36, cy - 130]);
    limb(p, [sh, el, hd], "#76809c", 50, 8); // (qa) lighter iron than the bell so the folded arms READ
    p.ell(hc[0], hc[1], 31, 29, "#c4c8d6", 7);
  }
  // ---- the holiday sunhat (over the handle) + a tiny suitcase
  if (s.hat) {
    const hy = cy - R * 1.48;
    p.ell(0, hy + 26, 250, 46, "#ffe08a", 7);
    p.ell(0, hy - 20, 140, 84, "#ffe08a", 7, 180, 360);
    p.poly([[-140, hy - 20], [140, hy - 20], [140, hy + 6], [-140, hy + 6]], "#ff5a6a", 6);
    p.ell(96, hy - 24, 30, 22, "#ff9ad0", 5); p.ell(118, hy - 6, 22, 16, "#ffd84a", 4.5);
  }
  if (s.case) local(p, R * 1.18, cy + 70, 0.08, () => {
    p.stroke(thru([-26, -40], [0, -64], [26, -40], 6), 9, INK);
    p.poly(rrect(-70, -40, 70, 54, 12), "#c8743a", 6);
    p.poly(rrect(-70, -6, 70, 6, 2), "#8a4a1a", 3);
    for (const [x, y, r, c] of [[-38, 22, 14, "#5ad0ff"], [30, -18, 12, "#ff6a8a"], [36, 26, 10, "#9aff6a"]] as const) p.ell(x, y, r, r * 0.8, c, 3.5);
  });
  g.restore();
  // grumpy steam puffs on the plop
  if (plop) for (const sd of [-1, 1]) local(p, 300 + sd * 230, GRAV_SEAT - 380, sd * 0.3, () => { p.ell(0, 0, 34, 26, "#ffffff", 5); p.ell(sd * 30, -26, 22, 18, "#ffffff", 4.5); });
  void glow;
  p.ol = olS;
};
