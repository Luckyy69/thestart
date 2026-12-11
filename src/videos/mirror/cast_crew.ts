// OWNER: cast (agent c). "Breathe It Out": THE LAB CREW = nostril's crew beans + a WHITE LAB COAT over the overalls (coat), lab goggles,
// the canvas offset dx (room for a big held prop), and two new held props: the GIANT retro HAIR DRYER (side-on, nozzle to screen-right,
// both hands on it, held below the face) and the long MATCH (flame on frame pairs).
// Original header (nostril): THE NOSE CREW for "Nose Shifts": two generic little nose-pink crew beans (round heads, BIG eyes, a hard hat, overalls
// over a white tee, boots). The sides read by COLOUR: the LEFT crew = TEAL overalls + hat, the RIGHT crew = ORANGE.
// One drawing (crewDraw) in the card's own design units (600 x 1000, soles y 975, centre x 300; cast.ts WORKER_SC), posed by cast.ts:
//   mode "stand"  standing / pumping (both hands ON the bellows handle: cast.ts projects the handle onto the card), the swap's landing
//                 squash, the TASTER (lab goggles, the score paddle raised beside his head), the punch (a time card into a slot)
//   mode "walk"   a 3/4 walk (4 leg drawings on frame pairs) with the body turned toward the walk (the lunchbox, the wave bye)
//   mode "lie"    the LOUNGER in his hammock (cast.ts rolls the card +-90 deg): one hand behind his head, a wordless comic on his chest,
//                 one knee up with the other foot's toe wiggling on frame pairs, sunglasses / the sleep mask
//   mode "hang"   dangling from his tipped hammock by one hand, legs swaying (asleep: the sleep mask), then kicking awake
// Props are drawn IN the hand on the same card (time card, score paddle, lunchbox, comic). Face: cast_kit face() expressions.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, alpha, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, letter, cl01, lerp, glow } from "./cast_kit";

export const CREW_SKIN = "#ffc2c2";
export const CREW_COL = { L: { ov: "#2aa8a0", dk: "#1a7a74", hat: "#3ac8be" }, R: { ov: "#ff8a3a", dk: "#c85a1a", hat: "#ffa04a" } };
const TEE_W = "#f8f4ee", BOOT = "#6a3a22", BOOT_DK = "#2a1a12";
/** the head centre + half-width (design units) */
export const CREW_HEAD: P2 = [300, 420];
export const CREW_A = 106;
/** the shoulders (design units) */
export const CREW_SR: P2 = [212, 608], CREW_SL: P2 = [388, 608];
/** upper arm + forearm (units), the hand scale, the palm offset from the wrist */
export const CREW_L1 = 96, CREW_L2 = 92, CREW_HK = 0.34, CREW_PALM = HAND_WRIST * 0.8 * 0.34;

export type CrewProp = { kind: "none" } | { kind: "timecard" } | { kind: "lunch" } | { kind: "score"; text: string; col: string; fg: string; flip: number; k: number } | { kind: "clip" }
  | { kind: "dryer"; blast: number; ph: number; /** the prop's rotation about the palm (rad; 0 = aimed side-on at +x) */ rot?: number } | { kind: "match"; lit: number; ph: number };
export type CrewArm = { wr: P2; el: P2; hand: HandK; ex: number; prop?: CrewProp };
export type CrewS = {
  side: "L" | "R"; light: number; ph: number; lid: number; face: FaceS;
  mode: "stand" | "walk" | "lie" | "hang";
  /** whole-body lean about the soles (radians, + = top toward screen-right) */ lean: number;
  /** landing squash 0..1; body bob (units, + = down) */ squash: number; bob: number;
  R: CrewArm; L: CrewArm;
  /** the walk: on 0..1 + its 4-step phase; the facing turn (-1 screen-left .. 1 screen-right: a 3/4 turn) */ walk: number; step: number; turn: number;
  /** head tilt (radians) */ tilt: number;
  shades: number; /** the sleep mask: 0 none, 0..1 down over the eyes, 2 pushed up on the forehead */ mask: number; goggles: number;
  /** lounge: the toe wiggle frame pair (0/1); hang: the slow leg sway (-1..1); kick 0..1 = scrambling legs (frame pairs) */ toe: number; kick: number;
  /** the comic on his chest (lounge) 0..1 */ comic: number;
  sweat: number;
  /** the white LAB COAT over the overalls */ coat?: boolean;
  /** the drawing's x offset in the canvas (units; the card is placed by its soles at 300 + dx) */ dx?: number;
};
/** THE HAIR DRYER, relative to the PALM gripping its handle (units, unscaled): the nozzle mouth's centre */
export const DRYER_NOZ: P2 = [262, -192];
/** (QA-B fix B7) the dryer's draw scale on the card (a HUGE cartoony dryer) */
export const DRYER_K = 1.3;
/** THE MATCH, relative to the palm: the flame's centre */
export const MATCH_TIP: P2 = [-214, -20];
/** the elbow of a 2-bone arm reaching sh -> wr (bend side sd = +-1: + bends clockwise on screen); returns [elbow, clamped wrist] */
export const crewIK = (sh: P2, wr: P2, sd: number, l1 = CREW_L1, l2 = CREW_L2): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
/** an arm whose PALM lands on `palm` (elbow on side sd); the hand along the forearm + ex */
export const crewArm = (sh: P2, palm: P2, sd: number, hand: HandK, ex = 0, prop?: CrewProp): CrewArm => {
  const v: P2 = [palm[0] - sh[0], palm[1] - sh[1]], l = Math.hypot(v[0], v[1]) || 1;
  const w0: P2 = [palm[0] - (v[0] / l) * CREW_PALM * 0.9, palm[1] - (v[1] / l) * CREW_PALM * 0.9];
  const [el, wr] = crewIK(sh, w0, sd);
  // re-aim the wrist so the palm (along the forearm) sits on the target
  const f: P2 = [wr[0] - el[0], wr[1] - el[1]], fl = Math.hypot(f[0], f[1]) || 1;
  const w1: P2 = [palm[0] - (f[0] / fl) * CREW_PALM, palm[1] - (f[1] / fl) * CREW_PALM];
  const [el2, wr2] = crewIK(sh, w1, sd);
  return { el: el2, wr: wr2, hand, ex, prop };
};
/** the palm centre of an arm */
export const crewPalm = (A: CrewArm): P2 => { const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1])) + A.ex; return [A.wr[0] + Math.sin(an) * CREW_PALM, A.wr[1] - Math.cos(an) * CREW_PALM]; };

// ---------------- props ----------------
const timecard = (p: Pen) => {
  p.poly(rrect(-26, -64, 26, 10, 4), "#f4ecd0", 3.5);
  for (let i = 0; i < 4; i++) p.stroke([[-16, -50 + i * 12], [16, -50 + i * 12]], 2.4, rgba("#8a7a5a", 0.7));
  p.poly(rrect(-20, -60, 20, -54, 1), "#e0404a", 0);
};
const lunchbox = (p: Pen) => {
  p.arc(0, 14, 26, 22, 180, 360, 7);
  p.poly(rrect(-50, 20, 50, 92, 10), "#e8403a", 4.5);
  p.poly(rrect(-50, 20, 50, 38, 8), "#c82a2a", 4);
  p.dot(0, 30, 6, "#ffd23a");
  p.stroke([[-36, 60], [36, 60]], 4, rgba(WHITE, 0.4));
};
/** the score PADDLE: a handle in the fist, the board above; flip 0..0.5 = the blank back turning, 0.5..1 = the verdict face */
const scorePaddle = (p: Pen, text: string, col: string, fg: string, flip: number) => {
  const W = 200, H = PADDLE_H;   // (QA-B fix B1) taller board + letters (cap >= 6 % in C8lab), a thinner outline so the "!" reads
  p.poly(rrect(-8, -150, 8, 20, 5), "#c8a070", 3.5);
  const sx = Math.abs(Math.cos(flip * Math.PI)), front = flip > 0.5;
  local(p, 0, -150 - H, 0, () => {
    const g = p.g; g.save(); g.scale(Math.max(0.04, sx), 1);
    p.poly(rrect(-W, -H, W, H, 18), front ? "#fffaf0" : "#d8d0c0", 6);
    if (front) {
      p.poly(rrect(-W + 12, -H + 12, W - 12, H - 12, 12), col, 0);
      letter(p, text, 0, 6, 150, fg, 13, 0, 2 * W - 30);
    } else p.stroke([[-W * 0.6, 0], [W * 0.6, 0]], 4, rgba("#8a7a6a", 0.4));
    g.restore();
  });
};

/** the paddle's scale on the card + its board centre's height above the palm (units) */
const PADDLE_H = 116;
export const PADDLE_K = 0.8, PADDLE_UP = (150 + PADDLE_H) * PADDLE_K;
/** THE GIANT HAIR DRYER (local at the palm on its handle; the barrel side-on, nozzle to +x): a big friendly retro dryer, pink + cream */
const hairDryer = (p: Pen, blast: number, ph: number) => {
  p.poly(rrect(-30, -150, 30, 24, 22), "#f4ecd8", 5);                                  // the handle (the fist wraps it)
  for (let i = 0; i < 3; i++) p.stroke([[-18, -60 + i * 26], [18, -60 + i * 26]], 3.5, rgba("#b8a88a", 0.8));
  p.poly([[-26, 24], [-10, 64], [10, 64], [26, 24]], "#3a3a4a", 3.5); p.stroke(thru([0, 64], [-40, 110], [-90, 100], 8), 7, "#3a3a4a");   // the cord
  const barrel = rrect(-110, -262, 214, -126, 66);
  p.poly(barrel, "#ff8ab8", 6);
  p.clip(barrel, () => { p.poly(rrect(-110, -262, 214, -228, 30), rgba(WHITE, 0.35), 0); p.poly(rrect(-110, -150, 214, -126, 20), rgba("#c8507a", 0.4), 0); for (let i = 0; i < 4; i++) p.stroke([[-40 + i * 22, -244], [-40 + i * 22, -146]], 4, rgba("#c8507a", 0.5)); });
  p.poly(barrel, null, 6);
  p.ell(-110, -194, 30, 66, "#f4ecd8", 5);                                              // the rear grille
  for (let i = 0; i < 4; i++) p.stroke([[-130, -236 + i * 28], [-90, -236 + i * 28]], 3, rgba(INK, 0.55));
  p.poly([[206, -248], [262, -226], [262, -158], [206, -140]], "#f4ecd8", 5);          // the nozzle
  p.ell(262, -192, 12, 34, "#3a3a4a", 4);
  p.poly(rrect(40, -212, 100, -176, 14), "#ffd23a", 4);                               // a big friendly switch
  if (blast > 0.02) alpha(p, blast, () => { p.ell(262, -192, 7, 26, ph ? "#ffd27a" : "#ffb04a", 0); });
};
/** THE MATCH (local at the palm): a long wooden match held out to screen-left, its red head + a flickering flame (frame pairs) */
const bigMatch = (p: Pen, lit: number, ph: number) => {
  p.poly([[-200, -30], [16, -12], [16, 6], [-200, -12]], "#e8c890", 4);
  p.ell(-206, -21, 20, 15, "#e0302a", 4);
  if (lit > 0.02) local(p, -214, -20, 0, () => {
    const fl: P2[] = ph ? [[0, 22], [-22, 4], [-12, -30], [2, -64], [14, -28], [24, 6]] : [[0, 22], [-24, 6], [-16, -26], [-4, -70], [12, -34], [22, 4]];
    p.poly(fl, "#ffb030", 4); p.poly(fl.map(([x, y]) => [x * 0.5, y * 0.55 + 8] as P2), "#fff3a0", 0);
  }, lit);
};

// ---------------- the arm ----------------
const crewArmDraw = (p: Pen, sh: P2, A: CrewArm, mirror: boolean) => {
  limb(p, [sh, A.el, A.wr], CREW_SKIN, 34, 5);
  const e = mixP(sh, A.el, 0.5);
  limb(p, [sh, e], TEE_W, 50, 5);
  const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1])) + A.ex;
  const pr = A.prop;
  const palm: P2 = [A.wr[0] + Math.sin(an) * CREW_PALM, A.wr[1] - Math.cos(an) * CREW_PALM];
  if (pr && pr.kind === "score") local(p, palm[0], palm[1], 0, () => scorePaddle(p, pr.text, pr.col, pr.fg, pr.flip), PADDLE_K * Math.max(0.05, pr.k));
  local(p, A.wr[0], A.wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, CREW_SKIN, mirror)), CREW_HK);
  if (pr && pr.kind === "timecard") local(p, palm[0], palm[1] - 4, an * 0.3, () => timecard(p));
  if (pr && pr.kind === "lunch") local(p, palm[0], palm[1] - 10, 0, () => lunchbox(p), 0.8);
  if (pr && pr.kind === "dryer") local(p, palm[0], palm[1], pr.rot ?? 0, () => hairDryer(p, pr.blast, pr.ph), DRYER_K);
  if (pr && pr.kind === "match") local(p, palm[0], palm[1], 0, () => bigMatch(p, pr.lit, pr.ph));
};

// ---------------- the head ----------------
const crewHead = (p: Pen, s: CrewS) => {
  const a = CREW_A, lt = s.light, C = CREW_COL[s.side], sh = 0.55 * s.turn;
  local(p, CREW_HEAD[0], CREW_HEAD[1] + s.bob * 0.6 + 14 * s.squash, s.tilt, () => {
    for (const sd of [-1, 1]) { if (sd * s.turn < -0.5) continue; local(p, sd * 0.97 * a - 0.25 * sh * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.22 * a, CREW_SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.5)); }); }
    const hp = blobPts(0, 0, headBlob(s.side === "L" ? 41 : 47, a, 0));
    p.shadedFill(hp, CREW_SKIN, mul(CREW_SKIN, SH_SKIN), lt, a, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    const fs: FaceS = s.face;
    face(p, fs, a, CREW_SKIN, s.mask > 0.5 && s.mask <= 1.3 ? 1 : s.lid, { nose: "#ff8a9a", shift: sh, browW: 1.2 });
    // the sleep mask (over the eyes 0..1, or pushed up onto the forehead = 2)
    if (s.mask > 0.02) {
      const y = s.mask <= 1 ? lerp(-0.62 * a, -0.08 * a, cl01(s.mask)) : lerp(-0.08 * a, -0.58 * a, cl01(s.mask - 1));
      const m: P2[] = [...thru([-0.86 * a + sh * a * 0.45, y - 0.08 * a], [sh * a * 0.45, y - 0.2 * a], [0.86 * a + sh * a * 0.45, y - 0.08 * a], 10), ...thru([0.86 * a + sh * a * 0.45, y + 0.16 * a], [sh * a * 0.45, y + 0.26 * a], [-0.86 * a + sh * a * 0.45, y + 0.16 * a], 10)];
      p.poly(m, "#8a5ad8", 4.5);
      p.clip(m, () => { for (const sd of [-1, 1]) p.arc(sd * 0.36 * a + sh * a * 0.45, y + 0.04 * a, 0.16 * a, 0.08 * a, 20, 160, 4, "#f4e0ff"); });
      p.stroke([[-0.86 * a, y], [-1.02 * a, y - 0.04 * a]], 5, "#5a3aa8"); p.stroke([[0.86 * a, y], [1.02 * a, y - 0.04 * a]], 5, "#5a3aa8");
    }
    // sunglasses (the lounger)
    if (s.shades > 0.02) alpha(p, s.shades, () => {
      const y = -0.05 * a, x0 = sh * a * 0.45;
      for (const sd of [-1, 1]) p.poly(rrect(x0 + sd * 0.4 * a - 0.27 * a, y - 0.17 * a, x0 + sd * 0.4 * a + 0.27 * a, y + 0.17 * a, 0.12 * a), "#20202e", 4.5);
      p.stroke([[x0 - 0.13 * a, y - 0.08 * a], [x0 + 0.13 * a, y - 0.08 * a]], 5, INK);
      for (const sd of [-1, 1]) p.stroke([[x0 + sd * 0.4 * a - 0.14 * a, y - 0.1 * a], [x0 + sd * 0.4 * a - 0.02 * a, y - 0.1 * a]], 4, rgba(WHITE, 0.6));
    });
    // lab goggles (slide down from the hat brim onto the eyes)
    if (s.goggles > 0.02) {
      const y = lerp(-0.7 * a, -0.05 * a, cl01(s.goggles)), x0 = sh * a * 0.45;
      p.stroke([[-1.0 * a, y], [1.0 * a, y]], 9, "#3a4a6a");
      for (const sd of [-1, 1]) { p.ell(x0 + sd * 0.38 * a, y, 0.28 * a, 0.24 * a, rgba("#bfe8ff", 0.55), 6); p.ell(x0 + sd * 0.38 * a - 0.08 * a, y - 0.08 * a, 0.07 * a, 0.045 * a, rgba(WHITE, 0.85), 0); }
      p.stroke([[x0 - 0.1 * a, y], [x0 + 0.1 * a, y]], 6, INK);
    }
    // the HARD HAT (crew colour) + a little brim + a highlight
    const hh: P2[] = [...thru([-1.0 * a, -0.46 * a], [-0.92 * a, -1.38 * a], [0, -1.46 * a], 10), ...thru([0, -1.46 * a], [0.92 * a, -1.38 * a], [1.0 * a, -0.46 * a], 10).slice(1)];
    p.gradFill(hh, C.hat, C.dk, lt, 0.35); p.poly(hh, null, 5);
    p.poly(rrect(-1.2 * a + sh * 0.2 * a, -0.56 * a, 1.2 * a + sh * 0.2 * a, -0.4 * a, 0.08 * a), C.hat, 5);
    p.stroke([[0, -1.44 * a], [0, -0.56 * a]], 5, rgba(INK, 0.45));
    p.ell(-0.45 * a, -1.08 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.6), 0, 0, 360, -0.5);
    // sweat drops (two drawings)
    if (s.sweat > 0.05) for (const [x, y, r] of (s.ph ? [[-1.22, -0.3, -0.6], [1.26, -0.12, 0.6]] : [[-1.3, -0.1, -0.7], [1.18, -0.36, 0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.13 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, s.sweat);
  });
};

// ---------------- the body ----------------
const overalls = (p: Pen, s: CrewS, ty: number) => {
  const C = CREW_COL[s.side], lt = s.light, sq = s.squash;
  const tp = blobPts(300, ty, { a: 104 * (1 + 0.12 * sq) * (1 - 0.12 * Math.abs(s.turn)), b: 116 * (1 - 0.1 * sq), nTop: 2.1, nBot: 2.5, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 63 }, 60);
  p.shadedFill(tp, C.ov, C.dk, lt, 110, 0.4);
  p.clip(tp, () => {
    const bx = 300 + 30 * s.turn;
    p.poly(rrect(bx - 58, ty - 104, bx + 58, ty + 10, 12), mul(C.ov, [1.08, 1.06, 1.06]), 4.5);   // the bib
    p.poly(rrect(bx - 30, ty - 70, bx + 30, ty - 26, 8), mul(C.ov, [0.9, 0.9, 0.92]), 3.5);         // the pocket
    // the crew badge on the pocket: a little nose with its two nostrils (generic, no words)
    p.ell(bx, ty - 50, 12, 10, "#ffe2d0", 2.5); p.dot(bx - 4, ty - 45, 2.4, INK); p.dot(bx + 4, ty - 45, 2.4, INK);
    p.stroke([[300, ty + 20], [300, ty + 130]], 4, rgba(INK, 0.3));
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  for (const sd of [-1, 1]) { p.poly([[300 + sd * 50, ty - 100], [300 + sd * 30, ty - 100], [300 + sd * 78, ty - 150], [300 + sd * 102, ty - 140]], C.ov, 4.5); p.dot(300 + sd * 48, ty - 92, 8, "#ffd23a"); }
};
/** the WHITE LAB COAT over the overalls: a long coat to the knees, open at the front (the overall bib shows), lapels, two pockets */
const labCoat = (p: Pen, s: CrewS, ty: number) => {
  const lt = s.light, sq = s.squash, bx = 300 + 30 * s.turn;
  const L: P2[] = [[214, ty - 112], [178, ty - 40], [170, ty + 170], [bx - 26, ty + 178], [bx - 40, ty - 96]];
  const R: P2[] = [[386, ty - 112], [422, ty - 40], [430, ty + 170], [bx + 26, ty + 178], [bx + 40, ty - 96]];
  for (const half of [L, R]) { const pts = half.map(([x, y]) => [x + (x - 300) * 0.12 * sq, y] as P2); p.gradFill(pts, "#fbfbff", "#c8cce8", lt, 0.3); p.poly(pts, null, 5); }
  for (const sd of [-1, 1]) {
    p.poly([[bx + sd * 40, ty - 96], [bx + sd * 74, ty - 112], [bx + sd * 64, ty - 30]], "#eef0ff", 4.5);   // lapel
    p.poly(rrect(300 + sd * 88 - 34, ty + 70, 300 + sd * 88 + 34, ty + 120, 8), "#eef0ff", 4);             // pocket
  }
  p.stroke([[300 - 88 - 20, ty + 60], [300 - 88 - 20, ty + 40]], 6, "#3a7aff");                              // a pen in the pocket
};
const boot = (p: Pen, c: P2, sd: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly(rrect(-40 + sd * 8, -34, 40 + sd * 8, 4, 16), BOOT, 5);
  p.poly(rrect(-42 + sd * 8, -4, 42 + sd * 8, 10, 5), BOOT_DK, 4);
});
export const crewDraw = (p: Pen, s: CrewS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, C = CREW_COL[s.side], ph = s.ph, sq = s.squash;
  g.save(); g.translate(s.dx ?? 0, 0); g.translate(300, 975); g.rotate(s.lean); g.translate(-300, -975);
  const hipY = 800 + 30 * sq + s.bob;
  // ---- legs ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 42, hipY];
    let knee: P2, foot: P2, rot = 0;
    if (s.mode === "lie") {
      // one leg straight, the other knee up with the first foot crossed on it (the toe wiggles on frame pairs)
      // (leftover fix) a little more curled up: the feet stay inside the C3wide frame
      if (sd < 0) { knee = [300 - 52, 846]; foot = [300 - 50, 898]; }
      else { knee = [300 + 92, 832]; foot = [300 + 40, 888]; rot = -0.3 + (s.toe ? 0.18 : -0.06); }
    } else if (s.mode === "hang") {
      const sw = s.toe * sd * 10 + (ph ? 1 : -1) * sd * 30 * s.kick;
      knee = [300 + sd * 44 + sw * 0.5, hipY + 80 - 26 * s.kick * (ph === (sd > 0 ? 1 : 0) ? 1 : 0)]; foot = [300 + sd * 40 + sw, hipY + 165 - 50 * s.kick * (ph === (sd > 0 ? 1 : 0) ? 1 : 0)];
      rot = sd * 0.15 + sw * 0.004;
    } else {
      const w = s.walk, st = s.step, fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
      const spread = 1 + 0.3 * sq;
      knee = [300 + sd * 46 * spread + fw * 10 + 16 * s.turn, hipY + 80 * (1 - 0.3 * sq) - 40 * up]; foot = [300 + sd * 46 * spread + fw * 22 + 22 * s.turn, 940 - 50 * up];
    }
    limb(p, [hip, knee, foot], C.ov, 74, 5);
    boot(p, [foot[0], foot[1] + 28], s.mode === "walk" ? (s.turn < 0 ? -1 : 1) : sd, rot);
  }
  // ---- the torso, the tee neck ----
  const ty = 700 + 22 * sq + s.bob;
  for (const sd of [-1, 1]) p.ell(300 + sd * 82 + 10 * s.turn, 612 + s.bob + 14 * sq, 46, 34, TEE_W, 5);
  overalls(p, s, ty);
  if (s.coat) labCoat(p, s, ty);
  // ---- arms + props (behind the head when raised behind it: the lounger's pillow hand) ----
  const sr: P2 = [CREW_SR[0] + 10 * s.turn, CREW_SR[1] + s.bob + 14 * sq], sl: P2 = [CREW_SL[0] + 10 * s.turn, CREW_SL[1] + s.bob + 14 * sq];
  const behindR = s.mode === "lie", behindL = s.mode === "lie" && s.comic < 0.02;
  if (behindR) crewArmDraw(p, sr, s.R, false);
  if (behindL) crewArmDraw(p, sl, s.L, true);
  crewHead(p, s);
  // the wordless comic on his chest (lounge): a little open book with colourful panels
  if (s.comic > 0.02) local(p, 312, 640, 0.08 + (ph ? 0.02 : 0), () => {
    for (const sd of [-1, 1]) {
      const pg: P2[] = [[0, -6], [sd * 92, -14], [sd * 96, 86], [0, 92]];
      p.poly(pg, "#fffaf0", 4.5);
      const cols = sd < 0 ? ["#ff6a5a", "#5ab8ff", "#ffd23a"] : ["#7ad08a", "#ff9ad0", "#5ab8ff"];
      for (let i = 0; i < 3; i++) p.poly(rrect(Math.min(sd * 10, sd * 84), -4 + i * 30, Math.max(sd * 10, sd * 84), 20 + i * 30, 3), cols[i], 2.4);
      local(p, sd * 46, 50, 0, () => { p.dot(-8, 0, 5, INK); p.dot(10, -4, 4, INK); p.stroke([[-14, 12], [16, 10]], 3, INK); });
    }
    p.poly(rrect(-100, 82, 100, 96, 4), "#e8402a", 4);
  }, s.comic);
  if (!behindR) crewArmDraw(p, sr, s.R, false);
  if (!behindL) crewArmDraw(p, sl, s.L, true);
  g.restore();
  p.ol = olS;
};
/** the default standing arms (hands at the hips) */
export const crewRest = (side: "L" | "R", which: "R" | "L"): CrewArm => which === "R" ? { el: [176, 700], wr: [196, 780], hand: "rest", ex: 0.25 } : { el: [424, 700], wr: [404, 780], hand: "rest", ex: -0.25 };
void glow; void alpha;
