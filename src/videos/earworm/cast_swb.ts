// OWNER: agent c (cast + fx). The NEW drawings for "Trapdoor Throat" (BEAN's parts come from cast_nb / cast_bsb / cast_hmb / cast_bean:
// IDENTICAL BEAN in every shot; these only ADD pieces):
//   gulpCheek   BEAN's FULL CHEEK in 3/4 profile (the hook gulp + THE LOOP): a round skin bulge at the face silhouette under the nose, inked
//               only outside the head outline (merged into the face), a blush + a shine.
//   gulpLump    THE GULP LUMP (round, juicy orange-tinted bulge on his neck / under his tee: the match cut's round orange thing).
//   reachArm    a BEAN arm whose PALM lands on a card point (2-bone, soft-curve nArm; never stretched past `maxK` x its length).
//   babyDraw    BABY BEAN: BEAN's bean head (rounder, chubbier), BEAN's cowlick TUFTS + a fringe wisp, BEAN's RED NOSE, big eyes, a STRIPED
//               ONESIE (SW_PAL onesie / onesieB) with footed legs, chubby arms with mitten hands (ON the bottle), the lips round the teat,
//               the milk gulp lump; THE MEME: TINY SUNGLASSES (slide down his nose, the smug eyes peek over them, one brow up), the
//               BICEP FLEX (a bump), the one-finger shades slide.
//   squirrelDraw  a generic little red squirrel (bushy tail, acorn in its paws): nibble, stuff, the cheek bulge, the gulp lump, frozen.
//   blobDraw    THE JUICE BLOB: an orange glossy wobbly blob (pulp flecks, a shine) with a cute face + tiny feet + little arms.
//   airBean     a cloud AIR BEAN (cast_hmx airDraw) + blue tint (holding its breath) + puffed cheeks; the crossing GUARD's hi-vis vest +
//               cap + the STOP sign (generic red octagon, white "STOP") on a pole IN his hand.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, ellPts, HandK, face, FaceS } from "./cast_kit";
import { SKIN_B, B_A, HAIR, ear } from "./cast_bean";
import { drawEyeFace } from "./fx_port";
import { NOSE_Y, noseDraw, headDefaultsNB, nArm } from "./cast_nb";
import { ik2 } from "./cast_hmini";
import { AIR_C, AIR_R, airDraw, AirS } from "./cast_hmx";
import { puffPts, letter } from "./fx_draw";
import { SW_PAL } from "./story";

const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const hex = (a: string, b: string, k: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), m = (s: number) => Math.round(((A >> s) & 255) + ((((B >> s) & 255) - ((A >> s) & 255)) * cl01(k)));
  return `#${((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1)}`;
};
export { hex as mixHexSW };

// ======================================================================================================================
// BEAN: the full cheek (3/4 profile), the gulp lump, the reaching arm
// ======================================================================================================================
/** the full cheek in 3/4 profile (head-local; call inside the same local(at, tilt) as yawHead). yaw > 0 = facing screen-right. */
export const gulpCheek = (p: Pen, yaw: number, k: number, lt: number) => {
  if (k < 0.02) return;
  const a = B_A, sd = Math.sign(yaw) || 1, yawF = 0.8 * yaw, g = p.g;
  const xs = a * Math.sin(Math.min(Math.PI / 2, 0.62 + Math.abs(yawF))) * 0.9, c: P2 = [sd * xs, 0.53 * a], r = (0.1 + 0.13 * sm(k)) * a;
  const hp = blobPts(0, 0, headBlob(23, a, 0)), cp = ellPts(c[0], c[1], r, r * 0.88, 36);
  p.poly(cp, SKIN_B, 0);
  p.clip(cp, () => { glow(p, c[0], c[1] + 0.2 * r, r * 1.1, "#ff7a8a", 0.45 * k); glow(p, c[0] - sd * 0.3 * r, c[1] - 0.35 * r, 0.5 * r, WHITE, 0.4); });
  g.save(); p.path(hp, true); g.rect(-4000, -4000, 8000, 8000); g.clip("evenodd"); p.poly(cp, null, 5.5); g.restore();
  alpha(p, k, () => p.stroke(thru([c[0] - sd * 0.85 * r, c[1] - 0.55 * r], [c[0] - sd * 1.02 * r, c[1]], [c[0] - sd * 0.85 * r, c[1] + 0.55 * r], 8), 4, rgba(INK, 0.6)));
  p.ell(c[0] + sd * 0.2 * r, c[1] - 0.45 * r, 0.28 * r, 0.14 * r, rgba(WHITE, 0.8), 0, 0, 360, sd * 0.4);
  void lt;
};
/** THE GULP LUMP (card units): a round juicy-orange bulge, r units, k 0..1 (size), squash = the bob stretch */
export const gulpLump = (p: Pen, c: P2, r: number, k: number, squash = 0) => {
  if (k < 0.03) return;
  const rr = r * sm(k), sx = 1 + 0.12 * squash, sy = 1 - 0.12 * squash;
  local(p, c[0], c[1], 0, () => {
    const pts = ellPts(0, 0, rr, rr * 0.94, 32);
    p.poly(pts, "#ffb46a", 4.5);
    p.clip(pts, () => { glow(p, 0.15 * rr, 0.25 * rr, rr * 1.1, SW_PAL.juice, 0.85); glow(p, -0.3 * rr, -0.35 * rr, 0.55 * rr, WHITE, 0.55); });
    p.poly(pts, null, 4.5);
    p.ell(-0.32 * rr, -0.4 * rr, 0.26 * rr, 0.15 * rr, rgba(WHITE, 0.9), 0, 0, 360, -0.5);
    for (const sd of [-1, 1]) p.arc(0, 0, rr * 1.35, rr * 1.3, sd < 0 ? 150 : -30, sd < 0 ? 210 : 30, 3.5, rgba(INK, 0.55));
  }, sx, sy);
};
/** a BEAN arm (soft-curve nArm) from shoulder `sh` whose PALM lands on `palm` (units); bend = the elbow side (+1 / -1); mirror = his LEFT
 *  arm; maxK = the max reach as a fraction of the arm length (1 = never stretched) */
export const reachArm = (p: Pen, sh: P2, palm: P2, bend: number, hand: HandK, mirror: boolean, maxK = 1, hk = 0.42) => {
  const L1 = 106, L2 = 100, palmOff = HAND_WRIST * 0.8 * hk;
  let [el] = ik2(sh, palm, bend, L1, L2);
  for (let i = 0; i < 2; i++) {
    const d: P2 = [palm[0] - el[0], palm[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1, wr: P2 = [palm[0] - (d[0] / l) * palmOff, palm[1] - (d[1] / l) * palmOff];
    [el] = ik2(sh, wr, bend, L1 * maxK, L2 * maxK);
  }
  const d: P2 = [palm[0] - el[0], palm[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
  let wr: P2 = [palm[0] - (d[0] / l) * palmOff, palm[1] - (d[1] / l) * palmOff];
  const rw = Math.hypot(wr[0] - el[0], wr[1] - el[1]), MX = L2 * maxK;
  if (rw > MX) wr = [el[0] + ((wr[0] - el[0]) / rw) * MX, el[1] + ((wr[1] - el[1]) / rw) * MX];
  nArm(p, sh, el, wr, hand, mirror, 0, false, hk);
};

// ======================================================================================================================
// BABY BEAN (units: soles y 975 (sitting on the mattress), centre x 300; head centre BABY_HEAD)
// ======================================================================================================================
export const BABY_HEAD: P2 = [300, 556];
export const BABY_A = 150;
export const BABY_SH_R: P2 = [196, 724], BABY_SH_L: P2 = [404, 724];
export type BabyEyes = "sleep" | "squint" | "open" | "happy" | "smug";
export type BabyS = {
  light: number; ph: number; eyes: BabyEyes; lid: number; look: P2; brow: [number, number]; browAsym: number;
  /** the lips centre (units, the teat tip) + suck 0..1 (cheeks pulse) */ mouth: P2; suck: number; tilt: number;
  /** the palms (units) or null = resting; their hand shapes */ hR: P2 | null; hL: P2 | null; handR: HandK; handL: HandK;
  /** 0..1 the screen-left arm flexes a bicep + bump */ flex: number; bump: number;
  /** 0..1 the SHADES on + slid down; the finger on the bridge (0..1) */ shades: number; slide: number; finger: number;
  /** the milk gulp lump 0..1 */ lump: number;
  /** (QA-B fix 2) the nose breath puff phase 0..1 (0 = off): drawn IN the card, out of the nostrils toward screen-left (away from the
   *  bottle), in front of the face */ puff?: number;
};
/** (QA-B fix 1/12) the shades' slide-down distance (units, head-local) at slide 0..1: they land ON the nose bulb */
export const SHADES_SLIDE = 0.36 * 150;
const bab = (k = 1): P2[] => blobPts(0, 0, headBlob(23, BABY_A, 0)).map(([x, y]) => [x * 1.07 * k, y * k] as P2);
const mitten = (p: Pen, c: P2, an: number, kind: HandK, mirror: boolean) =>
  local(p, c[0], c[1], an, () => drawHand(p, kind, SKIN_B, mirror), 0.36);
/** a chubby baby arm: the onesie sleeve + a skin forearm + a mitten hand at the palm */
const babyArm = (p: Pen, sh: P2, palm: P2, bend: number, kind: HandK, mirror: boolean) => {
  const L1 = 82, L2 = 78, [el] = ik2(sh, palm, bend, L1, L2), wrK = 0.62;
  const wr: P2 = mixP(el, palm, wrK);
  limb(p, thru(sh, el, wr, 10), SKIN_B, 50, 5);
  limb(p, [sh, mixP(sh, el, 0.7)], SW_PAL.onesie, 62, 5);
  p.stroke([mixP(sh, el, 0.35), mixP(sh, el, 0.5)], 58, rgba(SW_PAL.onesieB, 0.9));
  const an = Math.atan2(palm[0] - el[0], -(palm[1] - el[1]));
  mitten(p, palm, an, kind, mirror);
};
/** the flexing arm (screen-left: his RIGHT): upper arm out, forearm up, a fist, the BICEP bulge; k 0 = resting on his tummy */
const FLEX_EL: P2 = [96, 700], FLEX_FIST: P2 = [112, 546];
const flexArm = (p: Pen, k: number, bump: number) => {
  const sh = BABY_SH_R, u = sm(k);
  // (QA-B fix 11) a tighter flex (the fist + elbow stay inside the C6meme frame)
  const el: P2 = mixP([200, 846], FLEX_EL, u), fist: P2 = mixP([268, 860], FLEX_FIST, u);
  limb(p, thru(sh, mixP(sh, el, 0.5), el, 6), SKIN_B, 54, 5);
  limb(p, [sh, mixP(sh, el, 0.55)], SW_PAL.onesie, 66, 5);
  p.stroke([mixP(sh, el, 0.25), mixP(sh, el, 0.38)], 62, rgba(SW_PAL.onesieB, 0.9));
  limb(p, [el, fist], SKIN_B, 50, 5);
  // the bicep: a round bump on top of the upper arm (grows with the flex, + the boing bump)
  const bk = u * (1 + 0.35 * bump);
  if (bk > 0.05) {
    const c = mixP(mixP(sh, el, 0.72), [0, 0], 0), r = 30 * bk;
    p.ell(c[0] + 4, c[1] - 26 * bk, r * 1.15, r, SKIN_B, 5);
    p.ell(c[0] - 6, c[1] - 36 * bk, r * 0.45, r * 0.22, rgba(WHITE, 0.8), 0, 0, 360, -0.3);
  }
  const an = Math.atan2(fist[0] - el[0], -(fist[1] - el[1]));
  mitten(p, fist, an, u > 0.4 ? "fist" : "rest", false);
};
/** (QA-B fix 1) THE COOL SHADES PUSH (screen-left arm, his RIGHT): straight on from the flex, the fist comes up BESIDE his head (outside
 *  the face outline, at eye height) and ONE index finger reaches in onto the OUTER RIM of the screen-left lens, then pushes the shades
 *  down his nose (slide). Nowhere near the nostrils: the hand stays at the temple / cheek side. k 0..1 = flex fist -> the rim grip. */
const shadesArm = (p: Pen, k: number, slide: number, tilt: number) => {
  const a = BABY_A, u = sm(k), dy = SHADES_SLIDE * sm(slide);
  // the lens' outer-top corner (head-local -> card units, with the head tilt)
  const lx = -(SH_EX + SH_W / 2) + 6, ly = SH_Y0 + dy - SH_H * 0.28;
  const rim: P2 = [BABY_HEAD[0] + lx * Math.cos(tilt) - ly * Math.sin(tilt), BABY_HEAD[1] + lx * Math.sin(tilt) + ly * Math.cos(tilt)];
  const FIN = 96, fistAt: P2 = [rim[0] - FIN, rim[1] + 10];
  const fist = mixP(FLEX_FIST, fistAt, u), el: P2 = mixP(FLEX_EL, [84, 712 + 0.5 * dy], u), sh = BABY_SH_R;
  limb(p, thru(sh, mixP(sh, el, 0.5), el, 6), SKIN_B, 54, 5);
  limb(p, [sh, mixP(sh, el, 0.55)], SW_PAL.onesie, 66, 5);
  p.stroke([mixP(sh, el, 0.25), mixP(sh, el, 0.38)], 62, rgba(SW_PAL.onesieB, 0.9));
  // the bicep relaxes a little (still a bump: the cool guy)
  { const c = mixP(sh, el, 0.72), r = 30 * (1 - 0.4 * u); p.ell(c[0] + 4, c[1] - 26 * (1 - 0.4 * u), r * 1.15, r, SKIN_B, 5); }
  limb(p, [el, fist], SKIN_B, 50, 5);
  // the fist (knuckles toward the lens) + THE ONE FINGER reaching in flat onto the rim (grows out of the fist)
  const d: P2 = [rim[0] - fist[0], rim[1] - fist[1]], an = Math.atan2(d[1], d[0]), fl = Math.hypot(d[0], d[1]) * u;
  local(p, fist[0], fist[1], an, () => {
    if (fl > 30) {
      p.poly(rrect(10, -11, fl + 4, 11, 11), SKIN_B, 4.5);
      p.ell(fl - 6, 0, 7, 6, "#ffe4dc", 2.5);                                   // the fingernail ON the rim
      p.arc(fl * 0.55, 0, 6, 9, 60, 300, 2.5, rgba(INK, 0.5));                  // the knuckle crease
    }
    p.ell(0, 0, 36, 32, SKIN_B, 5);
    for (let i = 0; i < 3; i++) p.arc(14, -16 + i * 14, 9, 6, 290, 430, 3, rgba(INK, 0.5));
  });
};
/** (QA-B fix 12) CHUNKY black wayfarer SHADES (head-local; ~1.6x the old tiny wire pair): y0 = the lens centre row, w x h = one lens, ex =
 *  the lens centre offset; dy = how far they slid down (they land on the nose bulb) */
const SH_W = 0.46 * BABY_A, SH_H = 0.31 * BABY_A, SH_EX = 0.37 * BABY_A, SH_Y0 = -0.05 * BABY_A;
const shades = (p: Pen, dy: number, ph: number) => {
  const a = BABY_A, y = SH_Y0 + dy, w = SH_W, h = SH_H, ex = SH_EX;
  // the thick arms back to the ears
  for (const sd of [-1, 1]) { const A: P2[] = [[sd * (ex + w / 2 - 6), y - h * 0.32], [sd * 1.05 * a, y - 0.1 * a - dy * 0.45]]; p.stroke(A, 22, INK); p.stroke(A, 12, "#2a2236"); }
  // the THICK bridge (sits on the nose when slid)
  const br = thru([-ex + w / 2 - 8, y - h * 0.3], [0, y - h * 0.42], [ex - w / 2 + 8, y - h * 0.3], 8);
  p.stroke(br, 26, INK); p.stroke(br, 14, "#2a2236");
  for (const sd of [-1, 1]) {
    // a wayfarer lens: wider at the top, a heavy top brow bar
    const x0 = sd * ex - w / 2, x1 = sd * ex + w / 2, L: P2[] = [...thru([x0, y - h / 2], [sd * ex, y - h * 0.56], [x1, y - h / 2], 6), ...thru([x1 - (sd > 0 ? 4 : 10), y + h * 0.18], [sd * ex + sd * w * 0.2, y + h / 2 + 4], [sd * ex - sd * w * 0.25, y + h / 2], 8), [x0 + (sd > 0 ? 10 : 4), y + h * 0.18]];
    p.poly(L, SW_PAL.shades, 8);
    p.clip(L, () => {
      glow(p, sd * ex, y + h * 0.1, w * 0.75, "#4a3a7a", 0.6);
      // the white GLARE streak (+ a thin second one)
      p.stroke([[sd * ex - w * 0.32, y + h * 0.42], [sd * ex + w * 0.02, y - h * 0.48]], 13, rgba(WHITE, 0.85));
      p.stroke([[sd * ex + w * 0.08, y + h * 0.42], [sd * ex + w * 0.24, y + h * 0.02]], 6, rgba(WHITE, 0.55));
    });
    p.stroke(thru([x0 - 2, y - h * 0.44], [sd * ex, y - h * 0.62], [x1 + 2, y - h * 0.44], 6), 16, INK);   // the heavy brow bar
  }
  void ph;
};
/** (QA-B fix 2) the NOSE BREATH (head-local; v 0..1 the puff's life): two little breath clouds streaming out of the nostrils DOWN-LEFT
 *  (screen-left, away from the bottle) + two puff lines, in front of the face (drawn after the shades) */
const nosePuff = (p: Pen, v: number) => {
  const a = BABY_A, k = sm(v / 0.35), fade = 1 - sm((v - 0.6) / 0.4);
  if (k < 0.02 || fade < 0.02) return;
  const o: P2 = [-0.1 * a, 0.3 * a], dir: P2 = [-0.8, 0.6];
  alpha(p, fade, () => {
    // a little stream of three breath clouds (smallest at the nostril), plus a soft cool wisp behind them
    for (const [dd, rr, sd] of [[0.66, 0.17, 3], [0.4, 0.12, 7], [0.2, 0.07, 11]] as [number, number, number][]) {
      const d = dd * a * (0.55 + 0.45 * k), c: P2 = [o[0] + dir[0] * d, o[1] + dir[1] * d], r = rr * a * (0.6 + 0.5 * k);
      p.poly(puffPts(c[0], c[1], r * 1.15, r, 7, sd, 1.18), rgba(WHITE, 0.97), 5);
      p.ell(c[0] - 0.3 * r, c[1] - 0.3 * r, 0.32 * r, 0.2 * r, "#e8f4ff", 0);
    }
  });
};
/** BEAN's cowlick TUFTS + a fringe wisp, scaled to the baby head (head-local) */
const babyHair = (p: Pen, lt: number) => {
  const a = BABY_A;
  const wisp: P2[] = [...thru([-0.5 * a, -0.86 * a], [0, -1.08 * a], [0.5 * a, -0.86 * a], 12), ...thru([0.42 * a, -0.74 * a], [0.12 * a, -0.82 * a], [0.02 * a, -0.66 * a], 6), ...thru([-0.08 * a, -0.78 * a], [-0.3 * a, -0.7 * a], [-0.5 * a, -0.86 * a], 6)];
  p.gradFill(wisp, HAIR, mul(HAIR, [0.75, 0.7, 0.72]), lt, 0.3); p.poly(wisp, null, 4.5);
  // BEAN's two cowlick tufts (the same shapes as cast_bean hairCap, at the same spot on the crown)
  p.poly([[-0.1 * a, -0.98 * a], [-0.3 * a, -1.36 * a], [0.06 * a, -1.02 * a]], HAIR, 4.5);
  p.poly([[0.08 * a, -1.0 * a], [0.24 * a, -1.3 * a], [0.26 * a, -0.96 * a]], HAIR, 4.5);
};
export const babyDraw = (p: Pen, s: BabyS) => {
  const olS = p.ol; p.ol = 5;
  const a = BABY_A, H = BABY_HEAD, lt = s.light, g = p.g, on = SW_PAL.onesie, onB = SW_PAL.onesieB;
  // ---- the footed legs (sitting, the feet toward us) ----
  for (const sd of [-1, 1]) {
    const L = ellPts(300 + sd * 74, 902, 70, 58, 30);
    p.poly(L, on, 5); p.clip(L, () => { for (let i = 0; i < 5; i++) p.poly(rrect(200, 850 + i * 30, 400 + sd * 40 + 60, 864 + i * 30, 2), rgba(onB, 0.9), 0); }); p.poly(L, null, 5);
    p.ell(300 + sd * 96, 948, 48, 30, on, 5); p.ell(300 + sd * 98, 954, 30, 16, rgba(onB, 0.95), 0);
  }
  // ---- the onesie torso ----
  const T = ellPts(300, 792, 150, 140, 48);
  p.shadedFill(T, on, mul(on, [0.82, 0.72, 0.75]), lt, 150, 0.4);
  p.clip(T, () => { for (let i = 0; i < 10; i++) p.poly(rrect(120, 660 + i * 30, 480, 674 + i * 30, 2), rgba(onB, 0.92), 0); });
  p.inkRing(T, 5, thickAngle(lt), 0.4);
  for (let i = 0; i < 3; i++) p.ell(300, 760 + i * 44, 7, 7, WHITE, 3);
  // the round collar
  for (const sd of [-1, 1]) p.poly([[300, 690], [300 + sd * 74, 676], [300 + sd * 60, 712]], WHITE, 4);
  // ---- the HEAD ----
  local(p, H[0], H[1], s.tilt, () => {
    for (const sd of [-1, 1]) ear(p, sd * 1.06, a, SKIN_B);
    const hp = bab();
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.34 * a, (0.26 + 0.05 * s.suck) * a, "#ff7a8a", 0.55 + 0.2 * s.suck); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // the chubby cheeks (they pulse on the suck)
    for (const sd of [-1, 1]) p.arc(sd * (0.62 + 0.03 * s.suck) * a, 0.42 * a, 0.2 * a, 0.16 * a, sd < 0 ? 110 : 290, sd < 0 ? 250 : 430, 3.5, rgba(INK, 0.35));
    // ---- the eyes ----
    const ex = 0.38 * a, ey = -0.04 * a, R = 18, scl: [number, number] = [31, 35];
    const eyesOn = s.shades < 0.5 || s.slide > 0.25;
    if (eyesOn) for (const sd of [-1, 1]) {
      if (s.eyes === "sleep" || s.lid > 0.95) { p.arc(sd * ex, ey + 8, 22, 12, 20, 160, 6.5); continue; }
      if (s.eyes === "happy") { p.arc(sd * ex, ey + 10, 24, 20, 200, 340, 7); continue; }
      const top = s.eyes === "squint" ? 0.62 : s.eyes === "smug" ? 0.5 : s.lid;
      drawEyeFace(g, sd * ex, ey, R, { look: s.look, sclera: scl, top, bot: s.eyes === "smug" ? 0.12 : 0, skin: SKIN_B, ink: 4.4, pupil: 0.44 });
    }
    // the brows (small, high: a baby's)
    for (const sd of [-1, 1]) {
      const up = sd < 0 ? -s.browAsym : 0.3 * s.browAsym, by = ey - 52 + up;
      tapered(p, [sd * (ex - 16), by + s.brow[0]], [sd * (ex + 18), by + s.brow[1]], 9, 5, INK);
    }
    // ---- the lips round the teat (the bottle is a 3D prop in front of this card) ----
    const m = s.mouth, pr = 15 + 3 * s.suck;
    p.ell(m[0], m[1], pr * 1.25, pr, "#ff8a96", 4.5);
    p.ell(m[0], m[1], pr * 0.6, pr * 0.45, "#7a1a2a", 0);
    // ---- BEAN's RED NOSE (the same drawing, a touch bigger) ----
    local(p, 0, 0.2 * a, 0, () => noseDraw(p, headDefaultsNB(lt, s.ph), 0, 0), 1.12);
    // ---- the shades ----
    if (s.shades > 0.02) {
      const dy = SHADES_SLIDE * sm(s.slide);
      shades(p, dy, s.ph);
      // (QA-B fix 1) slid down, the shades REST on his nose: the red bulb pokes out in front of them below the bridge (BEAN's nose stays)
      if (dy > 4) { const by = SH_Y0 + dy - SH_H * 0.3; p.clip(rrect(-0.3 * a, by, 0.3 * a, 0.6 * a, 2), () => local(p, 0, 0.2 * a, 0, () => noseDraw(p, headDefaultsNB(lt, s.ph), 0, 0), 1.12)); }
    }
    babyHair(p, lt);
    if (s.puff && s.puff > 0) nosePuff(p, s.puff);
  });
  // ---- the arms ----
  if (s.hL) babyArm(p, BABY_SH_L, s.hL, -1, s.handL, true);
  else babyArm(p, BABY_SH_L, [372, 850], -1, "rest", true);
  if (s.finger > 0.01) shadesArm(p, s.finger, s.slide, s.tilt);
  else if (s.flex > 0.01) flexArm(p, s.flex, s.bump);
  else if (s.hR) babyArm(p, BABY_SH_R, s.hR, 1, s.handR, false);
  else babyArm(p, BABY_SH_R, [228, 850], 1, "rest", false);
  // ---- the milk gulp lump (under his chin: the round white milk drop of the match cut; drawn OVER the arms so the 660 match reads) ----
  if (s.lump > 0.03) {
    const c: P2 = [300, H[1] + 1.02 * a], r = 30 * sm(s.lump);
    p.ell(c[0], c[1], r, r * 0.92, "#fffdf6", 4.5);
    p.ell(c[0] - 0.3 * r, c[1] - 0.35 * r, 0.3 * r, 0.18 * r, WHITE, 0);
    p.ell(c[0] + 0.25 * r, c[1] + 0.3 * r, 0.5 * r, 0.3 * r, rgba("#d8d0c0", 0.6), 0);
  }
  p.ol = olS;
};

// ======================================================================================================================
// THE SQUIRREL (units: soles on the table y 975, centre x 300; ~ 640 units tall; faces screen-left toward BEAN)
// ======================================================================================================================
export type SquirrelS = { light: number; ph: number; nib: number; cheeks: number; lump: number; eyes: "open" | "happy" | "wide" | "squeeze"; lid: number; acorn: number };
const SQ = SW_PAL.squirrel, SQ_DK = "#8a4a22", SQ_BELLY = "#ffe0b8";
export const squirrelDraw = (p: Pen, s: SquirrelS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light;
  // the bushy tail (behind, curling up screen-right)
  const tail: P2[] = [...thru([350, 930], [560, 860], [520, 520], 14), ...thru([520, 520], [500, 380], [400, 420], 8).slice(1), ...thru([400, 420], [470, 520], [440, 640], 8).slice(1), ...thru([440, 640], [430, 800], [330, 880], 10).slice(1)];
  p.shadedFill(tail, SQ, SQ_DK, lt, 200, 0.4); p.clip(tail, () => { for (let i = 0; i < 5; i++) p.stroke(thru([380 + i * 20, 900 - i * 40], [500, 700 - i * 40], [470, 470 + i * 30], 8), 5, rgba(SQ_DK, 0.5)); }); p.inkRing(tail, 5, thickAngle(lt), 0.4);
  // the body (sitting) + feet
  const body = ellPts(300, 830, 120, 140, 40);
  p.shadedFill(body, SQ, SQ_DK, lt, 140, 0.4); p.clip(body, () => p.ell(280, 860, 70, 100, SQ_BELLY, 0)); p.inkRing(body, 5, thickAngle(lt), 0.4);
  for (const sd of [-1, 1]) p.ell(300 + sd * 70, 960, 52, 20, SQ, 4.5);
  // the head (3/4, facing screen-left)
  const hy = 600 + 6 * s.nib, hc: P2 = [270, hy];
  for (const sd of [-1, 1]) p.poly([[hc[0] + sd * 60 - 26, hc[1] - 70], [hc[0] + sd * 64, hc[1] - 160], [hc[0] + sd * 60 + 26, hc[1] - 74]], SQ, 4.5);
  const hp = ellPts(hc[0], hc[1], 110, 96, 40);
  p.shadedFill(hp, SQ, SQ_DK, lt, 110, 0.4);
  p.clip(hp, () => p.ell(hc[0] - 30, hc[1] + 50, 70, 50, SQ_BELLY, 0));
  p.inkRing(hp, 5, thickAngle(lt), 0.4);
  // the stuffed cheeks (bulging out past the head)
  const ck = sm(s.cheeks);
  if (ck > 0.02) for (const sd of [-1, 1]) { const r = 30 + 46 * ck; p.ell(hc[0] + sd * (70 + 20 * ck), hc[1] + 34, r, r * 0.85, SQ_BELLY, 5); p.ell(hc[0] + sd * (70 + 20 * ck) - 10, hc[1] + 20, r * 0.3, r * 0.18, rgba(WHITE, 0.8), 0); }
  // the eyes
  for (const sd of [-1, 1]) {
    const ex = hc[0] - 22 + sd * 40, ey = hc[1] - 14;
    if (s.eyes === "happy" || s.lid > 0.9) p.arc(ex, ey + 4, 14, 10, 200, 340, 6);
    else if (s.eyes === "squeeze") p.stroke([[ex - 12, ey - 8], [ex + 4, ey], [ex - 12, ey + 8]].map(([x, y]) => [sd < 0 ? x : 2 * ex - x, y] as P2), 6);
    else { const k = s.eyes === "wide" ? 1.35 : 1; p.ell(ex, ey, 15 * k, 17 * k, WHITE, 4); p.dot(ex - 4, ey + 2, 8 * (s.eyes === "wide" ? 0.8 : 1), INK); p.dot(ex - 7, ey - 3, 2.6, WHITE); }
  }
  // the nose + mouth
  p.ell(hc[0] - 62, hc[1] + 22, 12, 9, "#4a2a2a", 3);
  if (ck < 0.3) p.stroke(thru([hc[0] - 70, hc[1] + 46], [hc[0] - 58, hc[1] + 52 + 4 * s.nib], [hc[0] - 46, hc[1] + 46], 6), 4.5);
  // the gulp lump (its throat)
  if (s.lump > 0.02) { const r = 22 * sm(s.lump); p.ell(hc[0] - 20, hc[1] + 118, r, r * 0.9, SQ_BELLY, 4); }
  // the paws + the acorn
  const pw: P2 = [hc[0] - 40, hc[1] + 110 - 30 * s.nib];
  if (s.acorn > 0.05) local(p, pw[0], pw[1] - 30, 0.2, () => {
    p.ell(0, 10, 34, 36, "#b8742a", 4.5); p.ell(-10, 4, 8, 12, rgba(WHITE, 0.45), 0);
    p.poly(rrect(-38, -34, 38, -6, 14), "#7a4a22", 4.5); p.stroke([[0, -34], [6, -52]], 7, "#5a3418");
  }, s.acorn);
  for (const sd of [-1, 1]) p.ell(pw[0] + sd * 30, pw[1], 20, 16, SQ, 4);
  p.ol = olS;
};

// ======================================================================================================================
// THE JUICE BLOB (units: the blob sits on y 975, centre x 300; ~340 units wide)
// ======================================================================================================================
export type BlobS = { light: number; ph: number; squash: number; face: FaceS; lid: number; arms: number; tap: number; tilt: number };
export const BLOB_C: P2 = [300, 790];
export const blobDraw = (p: Pen, s: BlobS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, sq = Math.max(-0.4, Math.min(0.6, s.squash)), g = p.g;
  g.save(); g.translate(300, 975); g.scale(1 + 0.22 * sq, 1 - 0.22 * sq); g.translate(-300, -975);
  // tiny feet (a tap)
  for (const sd of [-1, 1]) p.ell(300 + sd * 66, 962 - (sd > 0 ? 10 * s.tap : 0), 34, 16, SW_PAL.juiceDk, 4.5);
  // little arms (up on the "wheee")
  for (const sd of [-1, 1]) {
    const sh: P2 = [300 + sd * 150, 790], hand: P2 = mixP([300 + sd * 200, 860], [300 + sd * 220, 620], sm(s.arms));
    limb(p, thru(sh, mixP(sh, hand, 0.5), hand, 6), SW_PAL.juice, 26, 4.5);
    p.ell(hand[0], hand[1], 20, 20, SW_PAL.juice, 4.5);
  }
  local(p, BLOB_C[0], BLOB_C[1], s.tilt, () => {
    const pts: P2[] = [];
    for (let i = 0; i < 48; i++) { const t = (i / 48) * Math.PI * 2, w = 1 + 0.03 * Math.sin(3 * t + s.ph * 1.3) + (Math.sin(t) > 0 ? 0.05 * Math.sin(t) : 0); pts.push([Math.cos(t) * 170 * w, Math.sin(t) * 165 * w + (Math.sin(t) > 0 ? 18 * Math.sin(t) : 0)]); }
    p.shadedFill(pts, SW_PAL.juice, SW_PAL.juiceDk, lt, 170, 0.4);
    p.clip(pts, () => {
      glow(p, -60, -70, 120, SW_PAL.juiceHi, 0.85);
      for (const [x, y, r] of [[-90, 40, 10], [60, 80, 8], [110, -20, 9], [-20, 120, 7], [20, -110, 6]] as [number, number, number][]) p.ell(x, y, r, r * 0.6, rgba("#ffe09a", 0.85), 0, 0, 360, 0.6);
    });
    p.inkRing(pts, 5.5, thickAngle(lt), 0.4);
    p.ell(-78, -96, 34, 18, rgba(WHITE, 0.9), 0, 0, 360, -0.6); p.ell(-34, -128, 10, 7, rgba(WHITE, 0.9), 0);
    face(p, s.face, 92, SW_PAL.juice, s.lid, { noNose: true, browW: 1.1, mouthDy: 6 });
  });
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE AIR BEANS (cast_hmx airDraw + breath-hold tint + puffed cheeks) + THE CROSSING GUARD
// ======================================================================================================================
export type AirSW = AirS & { blue: number; cheeks: number };
const airPts = () => puffPts(0, 0, AIR_R, AIR_R * 0.92, 9, 11, 1.1);
export const airBean = (p: Pen, s: AirSW) => {
  airDraw(p, s);
  if (s.blue < 0.02 && s.cheeks < 0.02) return;
  const g = p.g, sq = s.squash;
  g.save(); g.translate(300, 975); g.scale(1 + 0.18 * sq, 1 - 0.18 * sq); g.translate(-300, -975);
  local(p, AIR_C[0], AIR_C[1], s.tilt, () => {
    const pts = airPts();
    if (s.blue > 0.02) p.clip(pts, () => { glow(p, 0, -20, AIR_R * 1.2, SW_PAL.airBlue, 0.75 * s.blue); glow(p, 0, 60, AIR_R * 0.8, "#6a8ae0", 0.35 * s.blue); });
    if (s.cheeks > 0.02) for (const sd of [-1, 1]) {
      const r = 30 + 22 * s.cheeks;
      p.ell(sd * 74, 52, r, r * 0.86, hex("#ffffff", SW_PAL.airBlue, 0.6 * s.blue), 4);
      p.ell(sd * 74 - 8, 42, r * 0.32, r * 0.2, rgba(WHITE, 0.9), 0);
    }
  });
  g.restore();
};
/** the generic STOP sign (centred on 0,0; radius r): a red octagon, a white rim, white "STOP" */
export const stopSign = (p: Pen, r: number) => {
  const oct = (R: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 8; i++) { const t = ((i + 0.5) / 8) * Math.PI * 2; o.push([Math.cos(t) * R, Math.sin(t) * R]); } return o; };
  p.poly(oct(r).map(([x, y]) => [x + 8, y + 10] as P2), rgba(INK, 0.3), 0);
  p.poly(oct(r), WHITE, 6);
  p.poly(oct(r * 0.88), SW_PAL.stopRed, 0);
  p.clip(oct(r * 0.88), () => glow(p, -0.4 * r, -0.5 * r, r * 0.8, "#ff7a6a", 0.5));
  letter(p, "STOP", 0, 6, r * 0.62, SW_PAL.stopText, r * 0.06, 0, r * 1.5);
};
/** THE CROSSING GUARD: the air bean + a hi-vis vest + a cap + the STOP sign on a pole IN his screen-left hand (up 0..1) */
export const guardDraw = (p: Pen, s: AirSW, up: number) => {
  const u = sm(up), ov = up > 1 ? up - 1 : 0;
  const sc: P2 = mixP([150, 520], [40, 40], u), rot = lerp(-0.75, 0, u) + 0.4 * ov, grip: P2 = mixP([160, 720], [110, 560], u);
  const top: P2 = [sc[0] - Math.sin(rot) * 150, sc[1] + Math.cos(rot) * 150];
  // the pole (behind the body), the sign
  limb(p, [[grip[0] + (grip[0] - top[0]) * 0.25, grip[1] + (grip[1] - top[1]) * 0.25], top], "#c8c8d0", 16, 4.5);
  local(p, sc[0], sc[1], rot, () => stopSign(p, 165));
  airBean(p, { ...s, hR: grip, hand: "grip" });
  // the vest (hi-vis yellow-green, two silver bands) over the lower cloud body
  const g = p.g, sq = s.squash;
  g.save(); g.translate(300, 975); g.scale(1 + 0.18 * sq, 1 - 0.18 * sq); g.translate(-300, -975);
  local(p, AIR_C[0], AIR_C[1], s.tilt, () => {
    const pts = airPts(), vest: P2[] = [[-170, 70], [-60, 40], [0, 120], [60, 40], [170, 70], [190, 240], [-190, 240]];
    p.clip(pts, () => {
      p.poly(vest, "#d8f03a", 0);
      p.poly(rrect(-200, 150, 200, 176, 2), "#e8eef4", 0); p.poly(rrect(-200, 196, 200, 214, 2), "#e8eef4", 0);
      p.stroke([[-170, 70], [-60, 40], [0, 120], [60, 40], [170, 70]], 5, INK);
    });
    // the cap (a little peaked cap, tipped)
    local(p, 10, -AIR_R * 0.86, -0.08, () => {
      p.poly(rrect(-92, -64, 92, 6, 30), "#2a3a7a", 5);
      p.poly(thru([-110, 4], [0, 26], [130, 4], 8), "#1a2450", 5);
      p.poly(rrect(-26, -50, 26, -24, 8), "#ffd83a", 3.5);
    });
  });
  g.restore();
};
void WHITE; void lerp; void alpha;
