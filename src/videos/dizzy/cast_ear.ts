// OWNER: cast. THE EAR's little people for "The Room Keeps Spinning" (shot 2), design units 600 x 1000, soles y 975:
//   THE HAIR-TUFT GUYS (the hair cells, HAIR_SC 0.19 so ~0.4 m): a chubby pastel bean, big eyes, a staircase TUFT of 7 bristles
//     (the tallest a "kinocilium" with a knob) that BENDS with the cupula; poses idle (lazy sway) | wave "hi!" | bend (leaning
//     over, holding on to the tuft, "wheee") | dizzy (spiral eyes, slumped the other way) | phone (the EAR GUY reaches for the red
//     phone, 520-528) | yell (the EAR GUY roars "STILL SPINNING!" into the receiver). EAR GUY = index 2: a tiny headset + "EAR" badge.
//   THE EYE GUY (EYEGUY_SC 0.85): an EYEBALL-headed bean in a blue "EYES DEPT." polo: calm + smug (arms folded, half-lidded)
//     then YELLING into the blue receiver, the other arm pointing at the still EYES screen.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, thru, limb, local, FaceS, face, rrect, zig, letter, SH_SKIN } from "./cast_kit";
import { HandK, drawHand, HAND_WRIST } from "./cast_kit";

const arm2 = (p: Pen, skin: string, sl: string, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.3, w = 34, slW = 48) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sl) limb(p, [sh, [sh[0] + (el[0] - sh[0]) * 0.55, sh[1] + (el[1] - sh[1]) * 0.55]], sl, slW, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};

/** a telephone receiver (a curved handle + two cups), centre (x, y), rotated, in colour col */
export const handset = (p: Pen, x: number, y: number, rot: number, col: string, k = 1) => local(p, x, y, rot, () => {
  const body: P2[] = [...thru([-70, -34], [0, -14], [70, -34], 10), ...thru([70, -34], [76, 6], [60, 14], 6).slice(1), ...thru([60, 14], [0, -2], [-60, 14], 10).slice(1), ...thru([-60, 14], [-76, 6], [-70, -34], 6).slice(1)];
  p.poly(body, col, 5);
  p.clip(body, () => p.ell(0, -22, 60, 8, rgba("#ffffff", 0.4), 0));
  for (const sd of [-1, 1]) p.ell(sd * 62, 0, 24, 30, mul(col, [0.82, 0.8, 0.8]), 5);
}, k);

// ---------------- the hair-tuft guys ----------------
export type HairPose = "idle" | "wave" | "bend" | "dizzy" | "phone" | "yell";
export type HairS = { who: number; pose: HairPose; lean: number; ph: number; k: number; light: number; lid: number; ear: boolean };
export const HAIR_COL = ["#ffb0c8", "#a8d8ff", "#ffa860", "#bfeeA8", "#d4b8ff"];
const HAIR_TUFT = "#7a4a3a";
/** the EAR GUY's hand (design units) while he is on the phone: where the receiver is held */
export const EARGUY_HAND: P2 = [470, 330];
/** (qa) the hair-tuft guys are drawn at HAIR_DRAW about their soles (so the lean + the bending tufts stay inside the 600-wide
 *  canvas: they were cut by a straight edge), leaning HAIR_ROT x lean radians; cast scales the card by 1 / HAIR_DRAW */
export const HAIR_DRAW = 0.75, HAIR_ROT = 0.3;
/** a design point of a hair-tuft guy (unleaned design units) -> card design units (after the lean + the draw scale) */
export const hairPt = (P: P2, lean: number): P2 => {
  const r = lean * HAIR_ROT, x = P[0] - 300, y = P[1] - 975;
  return [300 + HAIR_DRAW * (x * Math.cos(r) - y * Math.sin(r)), 975 + HAIR_DRAW * (x * Math.sin(r) + y * Math.cos(r))];
};
export const drawHairGuy = (p: Pen, s: HairS) => {
  const olS = p.ol; p.ol = 5; const g = p.g, lt = s.light, col = HAIR_COL[s.who] ?? HAIR_COL[0], dk = mul(col, [0.82, 0.78, 0.86]);
  const a = 126, HC: P2 = [300, 395], lean = s.lean, j = s.ph ? 6 : -6;
  g.save();
  const rr = lean * HAIR_ROT, cr = Math.cos(rr), sr = Math.sin(rr), lim = 282 / HAIR_DRAW;
  g.translate(300, 975); g.scale(HAIR_DRAW, HAIR_DRAW); g.rotate(rr); g.translate(-300, -975); // the whole guy leans with the cupula, pivoting at his feet
  // feet + stubby legs
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 52, 870], [300 + sd * 54, 945]], mul(col, [0.9, 0.9, 0.95]), 46, 5); p.ell(300 + sd * 62, 962, 44, 22, "#fff6f0", 5); }
  // the body (a pastel bean) + belly
  const tp = blobPts(300, 700, { a: 128, b: 170, nTop: 2.2, nBot: 2.5, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 14 + s.who }, 50);
  p.shadedFill(tp, col, dk, lt, 128, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  p.ell(300, 760, 70, 80, rgba("#ffffff", 0.35), 0);
  if (s.ear) { // the EAR GUY: a name badge
    p.poly(rrect(262, 690, 342, 740, 8), "#fff6c8", 4); letter(p, "EAR", 302, 716, 30, "#e8402a", 3, 0, 70);
  }
  // arms
  const SR: P2 = [196, 640], SL: P2 = [404, 640];
  const P = s.pose;
  if (P === "wave") { arm2(p, "#ffe9dc", "", SR, [150, 560], [118, 470 + j * 3], "open", false, -0.2, 0.26, 30, 0); arm2(p, "#ffe9dc", "", SL, [440, 720], [430, 800], "rest", true, 0.2, 0.22, 30, 0); }
  else if (P === "bend") { arm2(p, "#ffe9dc", "", SR, [170, 470], [262, 300], "grip", false, 0.2, 0.24, 30, 0); arm2(p, "#ffe9dc", "", SL, [430, 470], [340, 300], "grip", true, -0.2, 0.24, 30, 0); }
  else if (P === "dizzy") { arm2(p, "#ffe9dc", "", SR, [150, 700 + j], [110, 790], "rest", false, 0.5, 0.22, 30, 0); arm2(p, "#ffe9dc", "", SL, [450, 700 - j], [490, 790], "rest", true, -0.5, 0.22, 30, 0); }
  else if (P === "phone" || P === "yell") {
    arm2(p, "#ffe9dc", "", SR, [150, 720], [120, 800], "rest", false, 0.3, 0.22, 30, 0);
    const wr: P2 = P === "yell" ? [EARGUY_HAND[0] - 40, EARGUY_HAND[1] + 40 + j * 0.5] : [EARGUY_HAND[0] + 50 - s.k * 60, EARGUY_HAND[1] + 300 - s.k * 260];
    arm2(p, "#ffe9dc", "", SL, [470, 560], wr, "grip", true, -0.3, 0.24, 30, 0);
  } else { arm2(p, "#ffe9dc", "", SR, [160, 720 + j * 0.4], [140, 810], "rest", false, 0.3, 0.22, 30, 0); arm2(p, "#ffe9dc", "", SL, [440, 720 - j * 0.4], [460, 810], "rest", true, -0.3, 0.22, 30, 0); }
  // the TUFT: a staircase of 7 bristles rooted on the head top, bending with the lean (the tallest = the kinocilium + a knob)
  const bend = lean;
  for (let i = 0; i < 7; i++) {
    const x0 = 300 + (i - 3) * 24, y0 = HC[1] - a * 0.92 + Math.abs(i - 3) * 6, h = 90 + i * 24 + (i === 6 ? 40 : 0), w = i === 6 ? 17 : 14;
    // (qa) a tip that would leave the canvas (after the lean + the draw scale) is pulled back in: x - 300 within +-lim on the card
    const clampX = (x: number, y: number) => { const off = (y - 975) * sr; return Math.max(300 + (-lim + off) / cr, Math.min(300 + (lim + off) / cr, x)); };
    const tipy = y0 - h * (1 - 0.18 * Math.abs(bend)), tipx = clampX(x0 + bend * h * 1.0, tipy), my = y0 - h * 0.5;
    const pts = thru([x0, y0], [clampX(x0 + bend * h * 0.4 + (i % 2 ? 4 : -4) * (s.ph ? 1 : -1), my), my], [tipx, tipy], 8);
    p.stroke(pts, w + 9, INK); p.stroke(pts, w, i === 6 ? "#ffd23a" : mul(col, [0.62, 0.58, 0.7]));
    if (i === 6) { p.dot(tipx, tipy - 4, 24, INK); p.dot(tipx, tipy - 4, 17, "#ff7ab0"); p.dot(tipx - 5, tipy - 9, 5, "#ffffff"); }
  }
  // the head
  const hp = blobPts(HC[0], HC[1], headBlob(31 + s.who, a, 0));
  p.shadedFill(hp, col, dk, lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  p.ell(300, 470, 90, 20, rgba("#ffffff", 0.0), 0);
  if (s.ear) { // a tiny headset
    const hb = thru([300 - a * 0.98, HC[1] + 10], [300, HC[1] - a * 1.12], [300 + a * 0.98, HC[1] + 10], 12);
    p.stroke(hb, 18, INK); p.stroke(hb, 9, "#3a3a46");
    for (const sd of [-1, 1]) { p.ell(300 + sd * a * 1.0, HC[1] + 14, 22, 32, "#e8402a", 5); }
    p.stroke(thru([300 + a * 1.0, HC[1] + 40], [300 + a * 0.85, HC[1] + 110], [300 + a * 0.45, HC[1] + 120], 8), 7, INK); p.dot(300 + a * 0.42, HC[1] + 120, 11, "#3a3a46");
  }
  const fc: Record<HairPose, FaceS> = {
    idle: { e: "calm", look: [0, 0.1] }, wave: { e: "hi" }, bend: { e: "wheee" }, dizzy: { e: "tumble", shake: s.ph },
    phone: { e: "determined" }, yell: { e: "scream", shake: s.ph },
  };
  local(p, HC[0], HC[1], P === "dizzy" ? (s.ph ? 0.08 : -0.08) : 0, () => face(p, fc[P], a, col, s.lid, { nose: mul(col, [0.9, 0.7, 0.75]) }));
  if (P === "yell") handset(p, EARGUY_HAND[0] - 60, EARGUY_HAND[1] - 5, 1.1, "#e8302a", 0.9);
  else if (P === "phone" && s.k > 0.4) handset(p, EARGUY_HAND[0] - 60, EARGUY_HAND[1] + 20, 0.9, "#e8302a", 0.9);
  g.restore();
  p.ol = olS;
};

// ---------------- THE EYE GUY ----------------
export type EyeGuyPose = "calm" | "yell";
export type EyeGuyS = { pose: EyeGuyPose; ph: number; light: number; lid: number; look: P2 };
export const EYEGUY_HEAD: P2 = [300, 170];
const POLO = "#3a8ae8", POLO_DK = "#2260b8", PANTS = "#8a7a62", ESKIN = "#ffd8c0";
export const drawEyeGuy = (p: Pen, s: EyeGuyS) => {
  const olS = p.ol; p.ol = 5; const g = p.g, lt = s.light, yell = s.pose === "yell", j = s.ph ? 6 : -6, a = 112;
  // legs + shoes
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 40, 690], [300 + sd * 42, 930]], PANTS, 62, 5); p.ell(300 + sd * 56, 952, 54, 26, "#4a3a2a", 5); }
  // torso: the blue polo
  const tp = blobPts(300, 520, { a: 118, b: 190, nTop: 2.2, nBot: 2.5, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 54);
  p.shadedFill(tp, POLO, POLO_DK, lt, 118, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  p.poly([[250, 340], [300, 395], [350, 340], [330, 330], [300, 365], [270, 330]], "#ffffff", 4); // collar
  p.poly(rrect(318, 470, 396, 522, 8), "#ffffff", 4); letter(p, "EYES", 357, 488, 20, "#2a6ae8", 2, 0, 64); letter(p, "DEPT.", 357, 510, 17, "#2a6ae8", 2, 0, 64);
  const SR: P2 = [196, 380], SL: P2 = [404, 380];
  if (yell) {
    arm2(p, ESKIN, POLO, SR, [130, 300 - j], [150, 140], "point", false, -0.3, 0.32, 34, 52); // pointing at the (still) EYES screen, up-left
    arm2(p, ESKIN, POLO, SL, [470, 330], [418, 150 + j], "grip", true, 0.1, 0.32, 34, 52);
    handset(p, 410, 146 + j, 1.2, "#2a6ae8", 1.0);
  } else { // arms folded, smug
    arm2(p, ESKIN, POLO, SR, [210, 480], [360, 450], "fist", false, 1.5, 0.3, 34, 52);
    arm2(p, ESKIN, POLO, SL, [390, 510], [240, 485], "fist", true, -1.5, 0.3, 34, 52);
  }
  // the EYEBALL head
  const H = EYEGUY_HEAD;
  local(p, H[0], H[1], yell ? (s.ph ? 0.05 : -0.05) : 0.04, () => {
    const hp = blobPts(0, 0, headBlob(52, a, 0));
    p.shadedFill(hp, "#fffaf6", "#e6d2dc", lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.clip(hp, () => { // veins
      for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2 + 0.2, r0 = a * 1.05, v = zig([Math.cos(an) * r0, Math.sin(an) * r0 * 1.02], [Math.cos(an) * a * 0.56, Math.sin(an) * a * 0.58], 4, 0.05 * a, i + 3); p.stroke(v, 3.2, "#f08aa0"); }
      const lx = s.look[0] * 0.2 * a, ly = s.look[1] * 0.12 * a, ir = 0.5 * a;
      p.ell(lx, ly + 6, ir, ir, "#4aa8ff", 5);
      p.ell(lx, ly + 6, ir * 0.72, ir * 0.72, "#2a78d8", 0);
      p.dot(lx, ly + 6, ir * 0.38, INK); p.dot(lx - ir * 0.22, ly + 6 - ir * 0.26, ir * 0.14, "#ffffff"); p.dot(lx + ir * 0.18, ly + 6 + ir * 0.2, ir * 0.07, "#ffffff");
      // the lids: smug half-lids calm; wide open + angry brows yelling
      const lidY = yell ? -0.62 * a : -0.18 * a, lidBot = yell ? -0.55 * a : 0.1 * a;
      p.poly([[-1.2 * a, -1.3 * a], [1.2 * a, -1.3 * a], [1.2 * a, lidBot - 0.18 * a * (yell ? 0 : 0)], [0, lidY + (yell ? 0 : 0.0)], [-1.2 * a, lidBot]], ESKIN, 5);
      if (!yell) p.poly([[-1.2 * a, 0.62 * a], [1.2 * a, 0.62 * a], [1.2 * a, 1.3 * a], [-1.2 * a, 1.3 * a]], rgba(ESKIN, 0.0), 0);
      if (s.lid > 0.5) p.poly([[-1.2 * a, -1.3 * a], [1.2 * a, -1.3 * a], [1.2 * a, 0.35 * a], [-1.2 * a, 0.35 * a]], ESKIN, 5);
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // brows + mouth (under the eyeball: a mouth sits where the chin would be)
    if (yell) {
      p.stroke([[-0.62 * a, -0.78 * a], [-0.1 * a, -0.58 * a]], 13, INK); p.stroke([[0.62 * a, -0.78 * a], [0.1 * a, -0.58 * a]], 13, INK);
      const mo = 0.18 * a + (s.ph ? 0.05 : 0) * a;
      p.ell(0, 0.7 * a, 0.46 * a, mo + 0.12 * a, "#5a1424", 5); p.ell(0, 0.7 * a + mo * 0.7, 0.28 * a, 0.09 * a, "#ff6f86", 0);
      for (let i = 0; i < 3; i++) { const z = zig([(-0.7 + 0.7 * i) * a, -1.28 * a], [(-0.6 + 0.7 * i) * a, -1.7 * a], 3, 0.06 * a, i + (s.ph ? 1 : 0)); p.stroke(z, 10, INK); p.stroke(z, 4, "#fff27a"); }
    } else {
      p.stroke([[-0.6 * a, -0.42 * a], [-0.12 * a, -0.5 * a]], 11, INK); p.stroke([[0.12 * a, -0.5 * a], [0.62 * a, -0.4 * a]], 11, INK);
      p.stroke(thru([-0.3 * a, 0.7 * a], [0.12 * a, 0.78 * a], [0.46 * a, 0.56 * a], 8), 8, INK); // a smug smirk
    }
  });
  p.ol = olS; void g;
};
