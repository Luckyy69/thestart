// OWNER: agent c (cast + fx). "Nose Hum" NEW little characters (Canvas2D, ink outlines; design units 600 x 1000, centre x 300, soles
// y 975 like every card):
//   germDraw   THE COLD GERM: a GENERIC round lime-green FUZZY blob (a ring of soft fur tufts), stubby legs in tiny sneakers, stubby arms
//              (the hands can reach a target: the cork overhead / dusting / folded smug), a sniffly pink nose, a tiny red SCARF. No
//              likeness of any mascot. Faces from cast_kit face().
//   airDraw    THE HERO AIR BEAN: a fluffy white cloud bean (puffed outline, cool shade), little round eyes, tiny arms (a hand can land ON
//              the mouth-door handle), tiptoe legs; the shrug; the BANG fists (frame pairs); squashed.
//   pigeonDraw THE PIGEON: a plump generic grey pigeon on the rail (iridescent neck, orange eye, pink feet), head bobs + pecks; THE PAUSE
//              gag: it puffs itself into a round BALL (cheeks bulging, eyes popping, going pink), then deflates.
//   catDraw    THE CAT: a ginger cat sitting (background), slow tail flick, the head turns toward the notes.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, alpha, thru, mixP, SH_SKIN, cl01, lerp, glow, ellPts, rnd, face, FaceS, drawHand, HandK, HAND_WRIST, puffPts } from "./cast_kit";

const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const GERM = "#7ac83a", GERM_DK = "#4a8a2a", GERM_HI = "#b8f070", SCARF = "#e0303a", SCARF_DK = "#a8182a";

// ======================================================================================================================
// THE COLD GERM
// ======================================================================================================================
/** germ body centre + radius (units) */
export const GERM_C: P2 = [300, 740], GERM_R = 150;
export const GERM_SH_R: P2 = [GERM_C[0] - 128, GERM_C[1] + 10], GERM_SH_L: P2 = [GERM_C[0] + 128, GERM_C[1] + 10];
export type GermS = {
  light: number; ph: number; lid: number; face: FaceS;
  /** landing squash 0..1 (+) / stretch (-) */ squash: number;
  /** the palms (units) of his right (screen-left) + left (screen-right) hand, or null = resting at his sides */ hR: P2 | null; hL: P2 | null;
  /** arms folded smug 0..1 */ fold: number; hand: HandK; tilt: number;
};
const germFur = (c: P2, r: number, seed: number): P2[] => {
  const out: P2[] = [], n = 26;
  for (let i = 0; i < n * 4; i++) {
    const t = (i / (n * 4)) * Math.PI * 2, k = i % 4, bump = k === 0 ? 1.13 + 0.05 * rnd(seed, i) : k === 2 ? 1.0 : 1.05;
    out.push([c[0] + Math.cos(t) * r * bump, c[1] + Math.sin(t) * r * bump * 0.96]);
  }
  return out;
};
export const germDraw = (p: Pen, s: GermS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, sq = s.squash, lt = s.light;
  g.save();
  g.translate(300, 975); g.scale(1 + 0.16 * sq, 1 - 0.16 * sq); g.translate(-300, -975);
  // the legs + tiny sneakers
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 62, 860], foot: P2 = [300 + sd * 74, 944];
    limb(p, [hip, foot], GERM_DK, 34, 5);
    local(p, foot[0] + sd * 10, foot[1] + 14, 0, () => { p.poly(rrect(-34, -18, 34, 14, 12), "#3a6ae0", 4.5); p.poly(rrect(-36, 6, 36, 16, 5), WHITE, 3.5); });
  }
  // the body (fur ring) + face
  local(p, GERM_C[0], GERM_C[1], s.tilt, () => {
    const C: P2 = [0, 0], fur = germFur(C, GERM_R, 7);
    p.shadedFill(fur, GERM, GERM_DK, lt, GERM_R, 0.45);
    p.clip(fur, () => {
      glow(p, -50, -70, 90, GERM_HI, 0.55);
      for (let i = 0; i < 9; i++) { const a = rnd(3, i) * Math.PI * 2, r = 40 + 90 * rnd(5, i); p.ell(Math.cos(a) * r, Math.sin(a) * r, 14, 10, rgba(GERM_DK, 0.45), 0); }
      for (const sd of [-1, 1]) glow(p, sd * 80, 40, 40, "#ff7a8a", 0.4);
    });
    p.inkRing(fur, 5.5, thickAngle(lt), 0.4);
    // two little antenna tufts
    for (const sd of [-1, 1]) { p.stroke(thru([sd * 40, -GERM_R + 6], [sd * 58, -GERM_R - 40], [sd * 80, -GERM_R - 52], 8), 7, INK); p.ell(sd * 82, -GERM_R - 56, 15, 15, GERM_HI, 4.5); }
    face(p, s.face, 88, GERM, s.lid, { nose: "#ff8aa0", browW: 1.3 });
    // the sniffle: a tiny clear drip bead under the nose
    p.ell(10, 34, 6, 9, rgba("#bfe8ff", 0.9), 2.5);
    // the tiny red scarf round the lower body + a tail end
    const sc: P2[] = [...thru([-GERM_R * 0.92, 70], [0, 108], [GERM_R * 0.92, 70], 14), ...thru([GERM_R * 0.86, 104], [0, 140], [-GERM_R * 0.86, 104], 14)];
    p.poly(sc, SCARF, 5); p.clip(sc, () => { for (let i = 0; i < 6; i++) p.stroke([[-120 + i * 48, 70], [-140 + i * 48, 150]], 8, SCARF_DK); });
    p.poly([[GERM_R * 0.5, 104], [GERM_R * 0.74, 190 + (s.ph ? 4 : 0)], [GERM_R * 0.42, 196], [GERM_R * 0.3, 112]], SCARF, 4.5);
  }, 1);
  // the stubby arms (a palm target each, or resting / folded)
  const arm = (sh: P2, palm: P2 | null, sd: number) => {
    const fold = sm(s.fold);
    const rest: P2 = [sh[0] + sd * 34, sh[1] + 80], fp: P2 = [300 - sd * 40, GERM_C[1] + 60];
    const P = palm ?? mixP(rest, fp, fold);
    const el: P2 = [lerp(sh[0], P[0], 0.5) + sd * 26, lerp(sh[1], P[1], 0.5) + 10];
    limb(p, [sh, el, P], GERM, 34, 5);
    const an = Math.atan2(P[0] - el[0], -(P[1] - el[1]));
    local(p, P[0], P[1], an, () => local(p, 0, -HAND_WRIST * 0.5, 0, () => drawHand(p, palm ? s.hand : fold > 0.5 ? "fist" : "rest", GERM_HI, sd > 0)), 0.3);
  };
  arm(GERM_SH_R, s.hR, -1); arm(GERM_SH_L, s.hL, 1);
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE HERO AIR BEAN (a fluffy cloud bean)
// ======================================================================================================================
export const AIR_C: P2 = [300, 690], AIR_R = 190;
export const AIR_SH_R: P2 = [AIR_C[0] - 150, AIR_C[1] + 40], AIR_SH_L: P2 = [AIR_C[0] + 150, AIR_C[1] + 40];
export type AirS = { light: number; ph: number; lid: number; face: FaceS; squash: number; hR: P2 | null; hL: P2 | null; hand: HandK; shrug: number; step: number; tilt: number };
export const airDraw = (p: Pen, s: AirS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, sq = s.squash, lt = s.light;
  g.save(); g.translate(300, 975); g.scale(1 + 0.18 * sq, 1 - 0.18 * sq); g.translate(-300, -975);
  // tiptoe legs (a step alternation)
  for (const sd of [-1, 1]) {
    const up = s.step && ((s.step > 0) === (sd > 0)) ? 1 : 0, hip: P2 = [300 + sd * 54, 860], foot: P2 = [300 + sd * 60, 950 - 22 * up];
    limb(p, [hip, foot], "#dfe8f8", 30, 5);
    p.ell(foot[0] + sd * 6, foot[1] + 12, 26, 14, WHITE, 4.5);
  }
  local(p, AIR_C[0], AIR_C[1], s.tilt, () => {
    const pts = puffPts(0, 0, AIR_R, AIR_R * 0.92, 9, 11, 1.1);
    p.shadedFill(pts, "#ffffff", "#c8d8f0", lt, AIR_R, 0.5);
    p.clip(pts, () => { glow(p, -60, -70, 110, WHITE, 0.8); glow(p, 70, 90, 120, "#a8c0e8", 0.35); });
    p.inkRing(pts, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, 110, "#ffffff", s.lid, { noNose: true, browW: 1.2, noBlush: false });
  });
  const arm = (sh: P2, palm: P2 | null, sd: number) => {
    const shr = sm(s.shrug), rest: P2 = [sh[0] + sd * 40, sh[1] + 90], up: P2 = [sh[0] + sd * 110, sh[1] - 40];
    const P = palm ?? mixP(rest, up, shr);
    const el: P2 = [lerp(sh[0], P[0], 0.5) + sd * 30, lerp(sh[1], P[1], 0.5) + 16];
    limb(p, [sh, el, P], "#eef4ff", 28, 5);
    const an = Math.atan2(P[0] - el[0], -(P[1] - el[1]));
    local(p, P[0], P[1], an, () => local(p, 0, -HAND_WRIST * 0.5, 0, () => drawHand(p, palm ? s.hand : shr > 0.5 ? "open" : "rest", "#ffffff", sd > 0)), 0.3);
  };
  arm(AIR_SH_R, s.hR, -1); arm(AIR_SH_L, s.hL, 1);
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE PIGEON (units: soles on the rail y 975; ~ 300 units tall at puff 0)
// ======================================================================================================================
export type PigeonS = { light: number; ph: number; puff: number; bob: number; peck: number; lid: number; look: number; pff: number };
const PG = "#a8a8c0", PG_DK = "#6a6a88", PG_NECK = "#6ac8a8", PG_NECK2 = "#b07ad8";
export const pigeonDraw = (p: Pen, s: PigeonS) => {
  const olS = p.ol; p.ol = 5;
  const pf = sm(s.puff), lt = s.light;
  // feet on the rail
  for (const sd of [-1, 1]) { p.stroke([[300 + sd * 26, 900], [300 + sd * 30, 962]], 9, "#e88a8a"); for (const k of [-1, 0, 1]) p.stroke([[300 + sd * 30, 962], [300 + sd * 30 + k * 16, 975]], 6, "#e88a8a"); }
  // the tail (left = behind, the bird faces screen-right)
  p.poly([[220 - 10 * pf, 800], [110 - 30 * pf, 760], [120 - 30 * pf, 820], [230, 860]], PG_DK, 5);
  // the body: an egg -> a ball
  const bx = 300, by = 820 - 40 * pf, rx = 120 + 70 * pf, ry = 90 + 95 * pf;
  const body = ellPts(bx, by, rx, ry, 48, -0.12 * (1 - pf));
  // puffed (QA B15): an opaque, rosy, strained FEATHER BALL (not a bubble): warmer fill, a feather-tuft rim, a red strain glow
  if (pf > 0.05) for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; p.ell(bx + (rx + 6) * Math.cos(a), by + (ry + 6) * Math.sin(a), 20 * pf, 13 * pf, mul(PG, [1.02, 0.9, 0.92]), 4, 0, 360, a); }
  p.shadedFill(body, mul(PG, [1 + 0.1 * pf, 1 - 0.2 * pf, 1 - 0.22 * pf]), PG_DK, lt, rx, 0.45);
  p.clip(body, () => {
    p.ell(bx + 60 - 40 * pf, by - 40, 70 + 40 * pf, 50 + 30 * pf, rgba(PG_NECK, 0.55), 0); p.ell(bx + 80 - 40 * pf, by - 10, 50, 40, rgba(PG_NECK2, 0.4), 0);
    for (let i = 0; i < 2; i++) p.stroke(thru([bx - 90 + i * 26, by + 10], [bx - 40 + i * 26, by + 40], [bx + 10 + i * 26, by + 20], 8), 6, rgba(PG_DK, 0.8));
    if (pf > 0.05) { glow(p, bx + 40, by, 150, "#ff5a6a", 0.55 * pf); for (const sd of [-1, 1]) p.stroke([[bx + 40 + sd * 120, by - 120], [bx + 40 + sd * 140, by - 150]], 6, rgba(INK, 0.7 * pf)); }
  });
  p.inkRing(body, 5, thickAngle(lt), 0.4);
  // the head (bobs forward / pecks down); at puff it is swallowed into the ball (only the face on the front)
  const hx = bx + 100 - 60 * pf + 18 * s.bob, hy = by - 80 + 50 * pf + 60 * s.peck;
  local(p, hx, hy, 0.5 * s.peck, () => {
    if (pf < 0.85) alpha(p, 1 - sm((pf - 0.5) / 0.35), () => p.ell(0, 0, 52, 48, PG, 5));
    // cheeks bulging while puffed
    if (pf > 0.05) for (const sd of [-1, 1]) p.ell(10 + sd * 26, 22, 22 * pf, 18 * pf, mul(PG, [1.08, 1.0, 1.05]), 4);
    // eye (pops when puffed)
    const er = 11 + 7 * pf;
    p.ell(16, -8, er, er, "#ff9a3a", 4); p.dot(18, -8, er * 0.45, INK); p.dot(14, -12, er * 0.2, WHITE);
    if (s.lid > 0.5) p.stroke([[16 - er, -8], [16 + er, -8]], 5, INK);
    // beak (squeezed shut while puffed, a tiny "pff" open)
    const open = s.pff;
    p.poly([[40, 2], [74 - 6 * pf, 10 - 3 * open], [40, 18]], "#5a4a4a", 4);
    if (open > 0.1) p.poly([[42, 14], [70, 18 + 8 * open], [40, 22]], "#5a4a4a", 3.5);
    p.ell(44, 0, 9, 5, "#f4f0f0", 2.5);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE CAT (background; sitting, facing the lens, the head turns)
// ======================================================================================================================
export type CatS = { light: number; ph: number; tail: number; look: number; lid: number };
const CAT = "#f0a050", CAT_DK = "#c86a2a";
export const catDraw = (p: Pen, s: CatS) => {
  const olS = p.ol; p.ol = 6;
  const lt = s.light;
  // the tail (a slow flick)
  const tw = s.tail;
  p.stroke(thru([380, 930], [470 + 30 * tw, 860], [440 + 60 * tw, 700 - 20 * Math.abs(tw)], 14), 46, INK);
  p.stroke(thru([380, 930], [470 + 30 * tw, 860], [440 + 60 * tw, 700 - 20 * Math.abs(tw)], 14), 34, CAT);
  const body: P2[] = blobPts(300, 790, { a: 130, b: 180, nTop: 2.2, nBot: 2.6, egg: 0.2, asym: 0, rot: 0, noise: 0.01, seed: 4 }, 50);
  p.shadedFill(body, CAT, CAT_DK, lt, 130, 0.4);
  p.clip(body, () => { for (let i = 0; i < 3; i++) p.stroke(thru([190, 700 + i * 60], [230, 690 + i * 60], [260, 710 + i * 60], 6), 10, rgba(CAT_DK, 0.8)); p.ell(300, 830, 70, 110, "#fbe8d0", 0); });
  p.inkRing(body, 5.5, thickAngle(lt), 0.4);
  for (const sd of [-1, 1]) p.ell(300 + sd * 50, 958, 40, 20, "#fbe8d0", 5);
  local(p, 300 + 30 * s.look, 560, 0.12 * s.look, () => {
    for (const sd of [-1, 1]) p.poly([[sd * 40, -70], [sd * 100, -150], [sd * 112, -40]], CAT, 5.5);
    const hp = ellPts(0, 0, 120, 100, 40);
    p.shadedFill(hp, CAT, CAT_DK, lt, 110, 0.35);
    p.clip(hp, () => { for (let i = 0; i < 3; i++) p.stroke([[-20 + i * 20, -100], [-14 + i * 14, -60]], 9, rgba(CAT_DK, 0.9)); p.ell(0, 46, 60, 40, "#fbe8d0", 0); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    for (const sd of [-1, 1]) {
      const ex = sd * 44 + 14 * s.look;
      if (s.lid > 0.5) p.stroke(thru([ex - 16, -4], [ex, 4], [ex + 16, -4], 6), 6, INK);
      else { p.ell(ex, -6, 18, 20, "#b8e05a", 4.5); p.ell(ex + 4 * s.look, -6, 6, 15, INK, 0); }
    }
    p.poly([[-10 + 8 * s.look, 26], [10 + 8 * s.look, 26], [8 * s.look, 38]], "#ff7a8a", 3);
    for (const sd of [-1, 1]) for (const k of [0, 1]) p.stroke([[sd * 40, 40 + k * 12], [sd * 120, 30 + k * 26]], 3.5, INK);
  });
  p.ol = olS;
};
export { SH_SKIN, alpha, glow };
