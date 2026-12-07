// OWNER: cast. THE OFFICER (shot 3): Brain HQ's heat-desk DUTY OFFICER (nose's EDITOR re-dressed; a generic bean, no real
// uniform / insignia): a navy peaked SECURITY CAP with a round gold flame badge, a light-blue duty shirt with epaulettes, a
// fluorescent HI-VIS SASH with reflective stripes, a black belt with a WALKIE-TALKIE (stubby antenna, a little red LED), navy
// trousers, boots, a big diner MUG of coffee in his screen-left hand. Drawn in his card's design units (600 x 1000, soles y 975,
// centre x 300; cast.ts OFFICER_SC). Arms are WRIST points (+ an optional elbow) given by cast.ts (2-bone IK from cast_editor).
// Two layers: "body" and "front" (the slam arm: cast.ts projects it onto a card in front of the FIRE button so the palm lands
// ON the cap; that card is shifted sideways so the reaching hand is never cut by a canvas edge).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, zig, glow } from "./cast_kit";
import { edIK, ED_HEAD, ED_A, ED_SR, ED_SL, ED_L1, ED_L2, ED_HK, ED_PALM } from "./cast_editor";

export { ED_HEAD as OF_HEAD, ED_SR as OF_SR, ED_SL as OF_SL, ED_PALM as OF_PALM };
const SKIN = "#e8b48a", HAIR = "#4a3426", SHIRT = "#bcd8f4", SHIRT_DK = "#8aa8d0", NAVY = "#24305a", NAVY_DK = "#161e3c";
const VIS = "#d8ff3a", VIS_DK = "#a8c81a", SILVER = "#eef2f6", GOLD = "#ffc83a", MUG = "#f4f0e6", COFFEE = "#6a3a1a";

export type OfArm = { wr: P2; el?: P2; hand: HandK; ex: number; front?: boolean; mug?: { tilt: number; slosh: number }; /** THE FOREMAN's clipboard held in this hand */ clip?: boolean };
export type OfS = {
  R: OfArm; L: OfArm; face: FaceS; lid: number; light: number; ph: number;
  /** shoulders up (design units: the jolt / the scream); head tilt; the cap pops up off his head 0..1 (+ askew) */ sh: number; tilt: number; capUp: number; askew: number;
  sweat: number;
  /** THE FOREMAN (Nose Shifts): a whistle on a cord round his neck; walk 0..1 + its 4-step phase (frame pairs) */ fore?: boolean; walk?: number; step?: number;
  /** scream lines round the head 0..1 */ yell: number;
};
/** the wrist for a PALM target (the palm centre lands on the target, the hand along the forearm) */
export const ofWrist = (sh: P2, palm: P2, out: number, stretch = 1): { el: P2; wr: P2 } => {
  const [el, w] = edIK(sh, palm, out, ED_L1 * stretch, (ED_L2 + ED_PALM) * stretch);
  const d: P2 = [w[0] - el[0], w[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
  return { el, wr: [w[0] - (d[0] / l) * ED_PALM, w[1] - (d[1] / l) * ED_PALM] };
};

const mug = (p: Pen, tilt: number, slosh: number) => local(p, 0, 0, tilt, () => {
  // a chunky diner mug, handle toward the palm, coffee + a jumping splash on slosh
  p.poly(rrect(-30, -40, 30, 30, 10), MUG, 4.5);
  p.ell(0, -40, 30, 8, COFFEE, 4);
  p.ell(-6, -42, 12, 3, rgba("#c88a5a", 0.7), 0);
  p.arc(34, -6, 14, 18, -90, 90, 9);
  p.stroke([[-20, -28], [-20, 18]], 5, rgba(WHITE, 0.7));
  p.poly(rrect(-30, -12, 30, -4, 2), rgba("#e83a3a", 0.8), 0);
  if (slosh > 0.05) for (const [x, y, r] of [[-8, -64, 9], [10, -84, 7], [-18, -96, 5], [20, -60, 6]] as const) p.ell(x, y - 30 * slosh, r, r * 1.2, COFFEE, 2.5);
});
/** the foreman's clipboard: a brown board, a silver clip, a sheet with ticked lines (no words) */
const clipboard = (p: Pen) => {
  p.poly(rrect(-46, -70, 46, 56, 6), "#b07a44", 4.5);
  p.poly(rrect(-38, -56, 38, 48, 3), "#fffaf0", 3);
  for (let i = 0; i < 5; i++) { p.stroke([[-14, -38 + i * 18], [28, -38 + i * 18]], 3, rgba("#7a8aa8", 0.8)); p.stroke([[-30, -40 + i * 18], [-25, -35 + i * 18], [-18, -46 + i * 18]], 3, i < 3 ? "#2a9a4a" : rgba("#7a8aa8", 0.5)); }
  p.poly(rrect(-20, -78, 20, -60, 5), "#d8dce4", 3.5);
};
const armO = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra: number, A: OfArm) => {
  limb(p, [mixP(el, wr, 0.1), wr], SKIN, 27, 4.5);
  limb(p, [sh, mixP(sh, el, 0.5), el, mixP(el, wr, 0.3)], SHIRT, 40, 4.5);
  // a short-sleeve duty shirt: the cuff band at the elbow
  const fd: P2 = [wr[0] - el[0], wr[1] - el[1]], fl = Math.hypot(fd[0], fd[1]) || 1, fn: P2 = [-fd[1] / fl, fd[0] / fl], c1 = mixP(el, wr, 0.3);
  p.stroke([[c1[0] + fn[0] * 21, c1[1] + fn[1] * 21], [c1[0] - fn[0] * 21, c1[1] - fn[1] * 21]], 7, NAVY);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  const palm: P2 = [wr[0] + Math.sin(an) * ED_PALM, wr[1] - Math.cos(an) * ED_PALM];
  if (A.clip) local(p, palm[0] + (mirror ? -30 : 30), palm[1] - 10, mirror ? 0.12 : -0.12, () => clipboard(p), 0.95);
  if (A.mug) local(p, palm[0] + (mirror ? -22 : 22), palm[1] - 4, 0, () => mug(p, A.mug!.tilt, A.mug!.slosh), 0.9);
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN, mirror)), ED_HK);
};

const head = (p: Pen, s: OfS) => {
  const a = ED_A, lt = s.light, ph = s.ph;
  local(p, ED_HEAD[0], ED_HEAD[1] - s.sh * 0.4, s.tilt, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.18 * a, 0.25 * a, SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.13 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.55)); });
    const hp = blobPts(0, 0, headBlob(52, a, 0));
    p.shadedFill(hp, SKIN, mul(SKIN, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      p.poly([...thru([-1.1 * a, 0.1 * a], [-0.95 * a, -0.5 * a], [-0.55 * a, -0.95 * a], 8), [0.55 * a, -0.95 * a], ...thru([0.55 * a, -0.95 * a], [0.95 * a, -0.5 * a], [1.1 * a, 0.1 * a], 8), [0.86 * a, -0.1 * a], [0.8 * a, -0.4 * a], [-0.8 * a, -0.4 * a], [-0.86 * a, -0.1 * a]], HAIR, 0);
      p.ell(0, 0.66 * a, 0.6 * a, 0.3 * a, rgba("#5a4a6a", 0.12), 0);   // stubble shadow
    });
    p.inkRing(hp, 5, thickAngle(lt), 0.4);
    face(p, s.face, a, SKIN, s.lid, { nose: "#e08a6a" });
    // a bushy moustache (generic duty-officer look)
    p.poly([...thru([-0.36 * a, 0.36 * a], [0, 0.22 * a], [0.36 * a, 0.36 * a], 8), [0.3 * a, 0.42 * a], [0.12 * a, 0.36 * a], [0, 0.4 * a], [-0.12 * a, 0.36 * a], [-0.3 * a, 0.42 * a]], HAIR, 3.5);
    // the peaked SECURITY CAP (jumps up off his head on the jolt + the scream)
    const cu = s.capUp;
    local(p, 0, -0.72 * a - 0.5 * a * cu, s.askew - 0.12 * cu, () => {
      const crown: P2[] = [...thru([-0.98 * a, 0.12 * a], [-1.02 * a, -0.4 * a], [-0.2 * a, -0.62 * a], 8), ...thru([-0.2 * a, -0.62 * a], [0.9 * a, -0.56 * a], [1.02 * a, 0.12 * a], 8).slice(1)];
      p.gradFill(crown, NAVY, NAVY_DK, lt, 0.3); p.poly(crown, null, 4.5);
      p.poly(rrect(-1.0 * a, 0.02 * a, 1.0 * a, 0.22 * a, 6), "#10162e", 4);
      p.stroke([[-0.9 * a, 0.12 * a], [0.9 * a, 0.12 * a]], 3, GOLD);
      // the peak (a glossy black visor)
      const pk: P2[] = [...thru([-0.86 * a, 0.2 * a], [0, 0.5 * a], [0.86 * a, 0.2 * a], 12), ...thru([0.86 * a, 0.2 * a], [0, 0.3 * a], [-0.86 * a, 0.2 * a], 10).slice(1)];
      p.poly(pk, "#0e1020", 4); p.stroke(thru([-0.5 * a, 0.3 * a], [0, 0.4 * a], [0.4 * a, 0.3 * a], 8), 3, rgba(WHITE, 0.45));
      // the round gold FLAME badge
      p.ell(0, -0.22 * a, 0.2 * a, 0.2 * a, GOLD, 3.5);
      p.poly([[0, -0.36 * a], [0.09 * a, -0.2 * a], [0.05 * a, -0.1 * a], [-0.05 * a, -0.1 * a], [-0.09 * a, -0.2 * a]], "#e84a2a", 0);
    });
    if (s.sweat > 0.05) for (const [x, y, r] of (ph ? [[-1.25, -0.2, -0.6], [1.3, -0.05, 0.6]] : [[-1.35, 0.0, -0.7], [1.22, -0.3, 0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.14 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5), 0.5 + 0.5 * s.sweat);
    // SCREAM lines (two drawings) round the head, never over the face
    if (s.yell > 0.05) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
      const an = (sd < 0 ? Math.PI : 0) + (i - 1) * 0.42 + (ph ? 0.06 : -0.06), r0 = 1.45 * a, r1 = (1.85 + 0.12 * (i % 2)) * a * (0.7 + 0.3 * s.yell);
      p.stroke([[Math.cos(an) * r0, Math.sin(an) * r0 * 0.9], [Math.cos(an) * r1, Math.sin(an) * r1 * 0.9]], 8, INK);
    }
  });
};
const torsoO = (p: Pen, lt: number, sh: number) => {
  const c: P2 = [300, 650 - sh * 0.5];
  const tp = blobPts(c[0], c[1], { a: 84, b: 102, nTop: 2.2, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(tp, SHIRT, SHIRT_DK, lt, 84, 0.4);
  p.clip(tp, () => {
    // the placket + buttons, two chest pockets, the HI-VIS SASH (shoulder to hip) with two reflective stripes
    p.stroke([[c[0], c[1] - 100], [c[0], c[1] + 100]], 3, rgba(SHIRT_DK, 0.9));
    for (let i = 0; i < 4; i++) p.dot(c[0] + 4, c[1] - 70 + i * 34, 4, WHITE);
    for (const sd of [-1, 1]) p.poly(rrect(c[0] + sd * 52 - 22, c[1] - 62, c[0] + sd * 52 + 22, c[1] - 30, 4), mul(SHIRT, [0.94, 0.95, 0.98]), 3);
    const sash: P2[] = [[c[0] - 96, c[1] - 112], [c[0] - 54, c[1] - 112], [c[0] + 96, c[1] + 70], [c[0] + 96, c[1] + 116], [c[0] + 60, c[1] + 116]];
    p.gradFill(sash, VIS, VIS_DK, lt, 0.4); p.poly(sash, null, 4);
    p.clip(sash, () => { for (const o of [-14, 14]) p.stroke([[c[0] - 110 + o, c[1] - 120 - o * 0.2], [c[0] + 110 + o, c[1] + 130 - o * 0.2]], 8, SILVER); });
    p.poly(rrect(c[0] - 96, c[1] + 80, c[0] + 96, c[1] + 100, 4), "#1a1a22", 3);   // the belt
    p.poly(rrect(c[0] - 12, c[1] + 78, c[0] + 12, c[1] + 102, 3), "#c8c8d0", 2.5);
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  for (const sd of [-1, 1]) { p.poly(rrect(c[0] + sd * 66 - 22, c[1] - 104, c[0] + sd * 66 + 22, c[1] - 90, 5), NAVY, 3); p.stroke([[c[0] + sd * 66 - 16, c[1] - 97], [c[0] + sd * 66 + 16, c[1] - 97]], 2.5, GOLD); }   // epaulettes
  for (const sd of [-1, 1]) p.poly([[c[0] + sd * 4, c[1] - 106], [c[0] + sd * 32, c[1] - 112], [c[0] + sd * 22, c[1] - 86]], SHIRT, 3.5);
  // the WALKIE-TALKIE on the belt (screen-right hip): a stubby black radio, antenna, a red LED
  local(p, c[0] + 74, c[1] + 104, 0.12, () => {
    p.poly(rrect(-16, -30, 16, 30, 5), "#22222a", 4); p.poly(rrect(-10, -22, 10, -2, 3), "#5a8a6a", 2.5);
    for (let i = 0; i < 3; i++) p.stroke([[-8, 8 + i * 7], [8, 8 + i * 7]], 2, rgba(WHITE, 0.4));
    p.stroke([[8, -30], [8, -62]], 6, INK); p.dot(8, -64, 5, INK); p.dot(-8, -36, 4, "#ff3a2a");
  });
};
const legsO = (p: Pen, walk = 0, st = 0) => {
  for (const sd of [-1, 1]) {
    const fw = walk * (st === 0 ? sd : st === 2 ? -sd : 0), up = walk * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
    const hip: P2 = [300 + sd * 34, 716], knee: P2 = [300 + sd * 38 + fw * 10, 842 - 34 * up], foot: P2 = [300 + sd * 40 + fw * 24, 952 - 46 * up];
    limb(p, [hip, knee, foot], NAVY, 52, 4.5);
    p.stroke(thru(hip, mixP(hip, foot, 0.5), foot, 8), 3, rgba(GOLD, 0.5));
    local(p, foot[0] + sd * 8, foot[1] + 18, 0, () => { p.poly([[-34, 4], [-32, -22], [22, -22], [40, -6], [40, 6]].map(([x, y]) => [x * sd, y] as P2), "#1a1418", 4.5); p.stroke([[-24 * sd, -14], [20 * sd, -14]], 2.5, rgba(WHITE, 0.3)); });
  }
  p.poly(rrect(222, 690, 378, 726, 14), NAVY, 4.5);
};
/** draw one layer of the officer: "body" or "front" (the arms marked front) */
export const drawOfficer = (p: Pen, s: OfS, layer: "body" | "front") => {
  const olS = p.ol; p.ol = 5;
  const sh = s.sh, SR: P2 = [ED_SR[0], ED_SR[1] - sh], SL: P2 = [ED_SL[0], ED_SL[1] - sh];
  const arm = (A: OfArm, S0: P2, out: number) => { const el = A.el ?? edIK(S0, A.wr, out)[0]; armO(p, S0, el, A.wr, A.hand, out > 0, A.ex, A); };
  if (layer === "body") {
    legsO(p, s.walk ?? 0, s.step ?? 0);
    torsoO(p, s.light, sh);
    if (s.fore) {
      // the foreman's brass WHISTLE on a red cord round his neck
      p.stroke(thru([ED_HEAD[0] - 30, 556 - sh * 0.5], [ED_HEAD[0] - 6, 616 - sh * 0.5], [ED_HEAD[0] + 26, 556 - sh * 0.5], 10), 4, "#d83a3a");
      local(p, ED_HEAD[0] - 6, 626 - sh * 0.5, 0.3, () => { p.poly(rrect(-16, -9, 16, 9, 8), GOLD, 3.5); p.ell(10, 0, 5, 5, "#8a6a1a", 0); p.stroke([[-8, -4], [4, -4]], 2.5, rgba(WHITE, 0.6)); });
    }
    p.poly(rrect(ED_HEAD[0] - 24, ED_HEAD[1] + 0.6 * ED_A, ED_HEAD[0] + 24, 556 - sh * 0.5, 10), SKIN, 4.5);
    head(p, s);
    if (!s.R.front) arm(s.R, SR, -1);
    if (!s.L.front) arm(s.L, SL, 1);
  } else {
    if (s.R.front) arm(s.R, SR, -1);
    if (s.L.front) arm(s.L, SL, 1);
  }
  p.ol = olS;
};
void zig; void glow;
