// OWNER: cast. THE FOOT for "Off and On Again" (NEW drawing): a cute chubby cartoon foot seen from the side-top (heel
// left, five round toes cascading on the right, toenails), a little face on the top of the foot, an ankle stub rising
// up-left into BEAN's jogger leg. Local frame: the foot centre at (0, 0), foot units (FOOT_SC card units).
//   sleep (the pastel SLEEP MASK with its round POWER logo, a slack snoozing mouth, slow breaths) | snore (mouth open,
//   k = how big) | pins (THE PINCUSHION: pins + sewing needles bristling all over, toes splayed in shock, the mask
//   shoved up askew, bulging eyes, a scream; 2 drawings jitter) | offline (mask on, limp, toes drooping) | boot (the
//   mask FLIPS UP onto its forehead, eyes pop open, a huge yawn) | wiggle (wide awake, toes wiggling: 2 drawings, a
//   happy stretch).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, glow, local, SH_SKIN, FaceS, face, ellPts, cl01 } from "./cast_kit";
import { SKIN_B } from "./cast_bean";

export type FootMode = "sleep" | "snore" | "pins" | "offline" | "boot" | "wiggle";
export type FootS = { mode: FootMode; ph: number; k: number; light: number; /** drawing scale */ sc: number; /** the ankle runs up-left (held up) or left (tucked under him) */ tuck: number };
/** the mask's POWER logo centre + radius (foot units, relative to the foot centre): MASK_AT sits exactly here */
export const LOGO_C: P2 = [0, -58];
export const LOGO_R = 43;
const MASK = "#c8b4ff", MASK_DK = "#9a86e0", NAIL = "#ffeef0";

/** the round POWER (⏻) logo patch, radius r at (0, 0) */
export const powerLogo = (p: Pen, r: number) => {
  p.ell(0, 0, r, r, "#ff7ab0", r * 0.1);
  p.ell(0, 0, r * 0.8, r * 0.8, "#ffd0e4", 0);
  p.arc(0, 0, r * 0.46, r * 0.46, -55, 235, r * 0.16, "#5a2a6a");
  p.stroke([[0, -r * 0.58], [0, -r * 0.08]], r * 0.16, "#5a2a6a");
  p.stroke(thru([-r * 0.55, -r * 0.45], [-r * 0.3, -r * 0.7], [r * 0.05, -r * 0.72], 8), r * 0.07, rgba(WHITE, 0.85));
};
const foot = (p: Pen, s: FootS) => {
  const skin = s.mode === "pins" ? "#ffb4a8" : SKIN_B, sk2 = mul(skin, SH_SKIN), lt = s.light;
  const splay = s.mode === "pins" ? 1 : 0, droop = s.mode === "offline" || s.mode === "sleep" || s.mode === "snore" ? 1 : 0;
  const wig = s.mode === "wiggle" ? (s.ph ? 1 : -1) : 0;
  // the ankle stub: up-left into the jogger leg (held up) or flat to the left (tucked under him)
  const ank: P2[] = s.tuck ? [[-120, -80], [-250, -70], [-250, 60], [-150, 70]] : [[-150, -10], [-170, -190], [-58, -200], [-48, -60]];
  p.poly(ank, skin, 0); p.poly(ank, null, 5.5);
  // the jogger cuff where it meets BEAN's leg
  if (s.tuck) p.poly(rrect(-262, -86, -196, 74, 22), "#6f8a7a", 5);
  else local(p, -112, -196, 0.1, () => p.poly(rrect(-78, -34, 78, 30, 22), "#6f8a7a", 5));
  // the foot body
  const body: P2[] = [...thru([-60, -90], [40, -86], [130, -40], 12), ...thru([130, -40], [168, 30], [120, 80], 8).slice(1),
    ...thru([120, 80], [-20, 92], [-150, 82], 12).slice(1), ...thru([-150, 82], [-205, 40], [-180, -30], 8).slice(1), ...thru([-180, -30], [-150, -80], [-60, -90], 8).slice(1)];
  p.shadedFill(body, skin, sk2, lt, 170, 0.4);
  p.clip(body, () => { p.ell(-20, 92, 200, 30, rgba("#c8607a", 0.22), 0); glow(p, -150, 40, 50, "#ff8aa0", 0.35); });
  p.poly(body, null, 5.5);
  // five round toes (big toe front-most), cascading up the top-right
  const toes: [number, number, number][] = [[58, -86, 19], [88, -76, 22], [118, -58, 26], [150, -30, 31], [176, 16, 42]];
  toes.forEach(([x, y, r], i) => {
    const sp = splay ? [-14, -10, -6, 0, 8][i] : 0, dr = droop ? 4 : 0, w = wig ? (i % 2 ? 1 : -1) * wig * 9 : 0;
    const cx = x + (splay ? (i - 2) * 6 : 0), cy = y + sp * 1.6 + dr + w, rot = splay ? rad((i - 2) * 14) : 0;
    p.ell(cx, cy, r * (splay ? 1.05 : 1), r * 1.08, skin, 5, 0, 360, rot * 57.3);
    p.ell(cx + r * 0.32, cy - r * 0.22, r * 0.42, r * 0.36, NAIL, 2.5);
  });
  return { skin };
};
const mask = (p: Pen, up: number, K: number) => {
  // the band across the eyes (or flipped up onto the forehead: rotated + lifted), its strap round the foot. Drawn in the
  // foot's K-scaled space: the logo lands on LOGO_C (card units) at LOGO_R while the mask is on.
  local(p, LOGO_C[0] / K, LOGO_C[1] / K - 44 * up, rad(-14 * up), () => {
    p.stroke(thru([-120, 4], [-160, 14], [-182, 30], 6), 10, MASK_DK);
    p.stroke(thru([108, 2], [126, -8], [132, -28], 6), 10, MASK_DK);
    const band: P2[] = [...thru([-108, -26], [0, -38], [108, -26], 12), ...thru([108, -26], [118, 6], [100, 30], 6).slice(1), ...thru([100, 30], [52, 18], [0, 30], 8).slice(1), ...thru([0, 30], [-52, 18], [-100, 30], 8).slice(1), ...thru([-100, 30], [-118, 6], [-108, -26], 6).slice(1)];
    p.poly(band, MASK, 5);
    p.clip(band, () => { p.ell(0, 26, 120, 14, rgba(MASK_DK, 0.5), 0); for (let i = 0; i < 5; i++) p.dot(-90 + i * 18 + (i > 2 ? 104 : 0), -12 + (i % 2) * 14, 3, rgba(WHITE, 0.7)); });
    // stitched sleepy eyes on the mask
    if (up < 0.5) for (const sd of [-1, 1]) p.arc(sd * 62, 2, 18, 10, 20, 160, 4, "#6a4ab0");
    powerLogo(p, LOGO_R / K);
  });
};
/** the FOOT card content: foot centre at (0, 0) */
export const drawFoot = (p: Pen, s: FootS) => {
  const olS = p.ol; p.ol = 5;
  const m = s.mode, j = m === "pins" ? (s.ph ? 3 : -3) : 0, K = s.sc;
  // everything scales by K about the foot centre EXCEPT the mask logo, which stays at LOGO_C / LOGO_R in card units
  local(p, j, 0, 0, () => {
    p.g.scale(K, K);
    const { skin } = foot(p, s);
    // the face on the top of the foot (head centre ~ (0, -52), half-width 70)
    const F: P2 = [0, -52];
    let fe: FaceS = { e: "snore", k: 0.5 }, eyesHidden = true, maskUp = 0;
    if (m === "snore") fe = { e: "snore", k: s.k };
    else if (m === "sleep" || m === "offline") fe = { e: "sleep" };
    else if (m === "pins") { fe = { e: "scream", k: 1, shake: s.ph }; eyesHidden = false; maskUp = 1; }
    else if (m === "boot") { fe = s.k < 0.55 ? { e: "yawn" } : { e: "hi" }; eyesHidden = false; maskUp = cl01(s.k * 2.5); }
    else if (m === "wiggle") { fe = { e: "beam" }; eyesHidden = false; maskUp = 1; }
    local(p, F[0], F[1], 0, () => {
      if (!eyesHidden) face(p, fe, 74, skin, 0, { noNose: true, mouthDy: m === "pins" ? 4 : 2 });
      else face(p, { ...fe }, 70, skin, 0, { noNose: true, noBrow: true, mouthDy: 2 });
    });
    if (m === "pins") { // shoved up askew
      local(p, -10, -30, rad(-24), () => mask(p, 1, K));
      pins(p, s.ph);
    } else mask(p, maskUp, K);
    if (m === "wiggle") for (let i = 0; i < 3; i++) p.arc(196, -20 + i * 6, 40 + i * 16, 50 + i * 16, -40 + (s.ph ? 6 : -6), 40 + (s.ph ? 6 : -6), 4.5, rgba(INK, 0.8)); // wiggle ticks
  });
  p.ol = olS;
};
/** THE PINCUSHION: sewing pins (coloured round heads) + a few long needles with thread, all over the foot */
const PINS: [number, number, number, number][] = (() => { // x, y (base on the foot), angle, colour index
  const out: [number, number, number, number][] = [];
  const spots: P2[] = [[-170, -10], [-150, 50], [-110, -70], [-90, 70], [-60, -92], [-30, 70], [10, -95], [40, 72], [80, -70], [100, 60], [130, -42], [150, 20], [178, 52], [196, -4], [160, -56], [-188, 30], [-130, 0], [60, -10], [-60, 20], [120, 20]];
  spots.forEach(([x, y], i) => { const a = Math.atan2(y + 10, x + 10) + (rnd(5, i) - 0.5) * 0.7; out.push([x, y, a, i % 5]); });
  return out;
})();
const PIN_COL = ["#ff3a52", "#ffd23a", "#3aa8ff", "#3ae08a", "#ff7ad8"];
const pins = (p: Pen, ph: number) => {
  PINS.forEach(([x, y, a0], i) => {
    const a = a0 + (ph ? 0.06 : -0.06) * (i % 2 ? 1 : -1), long = i % 6 === 2, L = long ? 120 : 62 + 14 * rnd(3, i);
    const tip: P2 = [x + Math.cos(a) * L, y + Math.sin(a) * L], base: P2 = [x - Math.cos(a) * 6, y - Math.sin(a) * 6];
    p.stroke([base, tip], long ? 13 : 11, INK); p.stroke([base, tip], long ? 6 : 5, "#e8ecf4");
    if (long) { // a sewing needle: an eye + a trailing thread
      p.ell(tip[0], tip[1], 6, 6, null, 3);
      p.stroke(thru(tip, [tip[0] + 30, tip[1] - 30 + (ph ? 8 : -8)], [tip[0] + 10, tip[1] - 60], 8), 4, "#ff3a52");
    } else { p.ell(tip[0], tip[1], 14, 14, PIN_COL[i % 5], 4.5); p.dot(tip[0] - 4, tip[1] - 4, 4, rgba(WHITE, 0.85)); }
  });
  // little ouch-crackles at the skin
  for (let i = 0; i < 5; i++) { const [x, y] = PINS[(i * 4 + ph) % PINS.length]; glow(p, x, y, 26, "#fff27a", 0.8); }
  void ellPts;
};
