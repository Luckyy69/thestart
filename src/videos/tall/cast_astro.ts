// OWNER: cast. THE ASTRONAUT: a GENERIC cartoon astronaut bean (plain white coveralls with panel seams, knee pads, a grey
// utility belt, blank pockets, a soft blue collar ring, grey gloves + white boots, a round bean head with neat dark hair,
// a happy face). NO flag, NO logo, NO patch, NO name text. One card in bean units (soles y ASTRO_SOLE, centre x 300).
//   grow (0..1): his TORSO lengthens (+ASTRO_GROW units: the head rises, the legs stay); poses: "float" (relaxed, one hand
//   waving), "tuck" (the somersault), "stretch" (the cat stretch: arms straight up, back arched, eyes shut, a long "ahh"),
//   "smug" (fists on hips), "proud" (wet, chest out on the lawn), "booped" (squashed: knees bent, arms limp, "aw").
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, thru, rgba, rrect, limb, local, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, lerp } from "./cast_kit";
import { ASTRO_GROW_M, ASTRO_SQ } from "./story";

export const ASTRO_SOLE = 965;
/** design y of his head top (hair cap) unstretched; grown = minus ASTRO_GROW */
export const ASTRO_TOP = 176, ASTRO_A = 100;
/** (qa) the growth in design units == story ASTRO_GROW_M (a big, readable cartoon stretch) */
export const ASTRO_GROW = ASTRO_GROW_M / (0.00216 * 0.95);
/** (qa) the card is drawn PADDED (scale x ASTRO_PAD, the drawing shrunk inside it): headroom for the raised gloves + the growth */
export const ASTRO_PAD = 1.4;
const SUIT = "#f4f5fa", SUIT_DK = "#b8bccc", SUIT_LN = "#9aa0b8", GLOVE = "#c8ccd8", BELT = "#6a7080", COLLAR = "#8ab0e0", SKIN_A = "#f2c8a0", HAIR_A = "#2a1e1a";
export type AstroS = {
  pose: "float" | "tuck" | "stretch" | "smug" | "proud" | "booped"; grow: number; face: FaceS; lid: number; light: number; ph: number;
  /** 0..1 blend toward the stretch arms (for smooth pose changes) */ armK: number; wave: number; wet: number; squash: number;
  /** (qa) pose blends: arms mix from `prev` (prevK 1 = all prev); fl = float legs, tk = tuck legs (0..1, else from pose) */
  prev?: AstroS["pose"]; prevK?: number; fl?: number; tk?: number;
};
type Arm = { el: P2; wr: P2; hand: HandK };
const ARMS_A: Record<string, [Arm, Arm]> = {
  float: [{ el: [150, 470], wr: [120, 560], hand: "open" }, { el: [450, 400], wr: [500, 300], hand: "open" }],
  tuck: [{ el: [150, 500], wr: [214, 610], hand: "fist" }, { el: [450, 500], wr: [386, 610], hand: "fist" }],   // (qa) a cannonball: hugging his knees (no glove leads him in)
  stretch: [{ el: [220, 250], wr: [262, 110], hand: "fist" }, { el: [380, 250], wr: [338, 110], hand: "fist" }],
  smug: [{ el: [140, 480], wr: [222, 560], hand: "fist" }, { el: [460, 480], wr: [378, 560], hand: "fist" }],
  booped: [{ el: [196, 520], wr: [190, 620], hand: "rest" }, { el: [404, 520], wr: [410, 620], hand: "rest" }],
};
const suitLimb = (p: Pen, pts: P2[], w: number) => { limb(p, pts, SUIT, w, 5); p.stroke(pts.map(([x, y]) => [x + 6, y + 4] as P2), w * 0.35, rgba(SUIT_DK, 0.55)); };

export const drawAstro = (p: Pen, s: AstroS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, lt = s.light, G = s.grow * ASTRO_GROW, sq = s.squash, j = s.ph ? 1 : -1;
  // (qa) the boop squash: the whole drawing compresses about the soles (wider, shorter); the story's head top matches
  g.save(); g.translate(300, 975); g.scale(1 + 0.6 * ASTRO_SQ * sq, 1 - ASTRO_SQ * sq); g.translate(-300, -975);
  const sole = ASTRO_SOLE, hipY = 640, waist = 580, shY = 400 - G, headY = ASTRO_TOP + ASTRO_A * 1.04 - G;
  // ---- legs (blended: stand / float / tuck)
  const tk = s.tk ?? (s.pose === "tuck" ? 1 : 0), fl = s.fl ?? (s.pose === "float" || s.pose === "tuck" ? 1 : 0), sqk = Math.max(0, sq);
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 44, hipY];
    let knee: P2 = [300 + sd * (50 + 50 * sqk), lerp(hipY, sole, 0.52)], ft: P2 = [300 + sd * (52 + 20 * sqk), sole - 30];
    knee = mixP(knee, [300 + sd * 62 + (sd < 0 ? 10 : 30), lerp(hipY, sole, 0.48)], fl); ft = mixP(ft, [300 + sd * 40 + (sd < 0 ? -20 : 50), sole - 60 - (sd > 0 ? 30 : 0)], fl);
    knee = mixP(knee, [300 + sd * 120, hipY - 40], tk); ft = mixP(ft, [300 + sd * 90, hipY + 100], tk);
    suitLimb(p, [hip, knee, ft], 74);
    p.ell(knee[0], knee[1], 34, 30, SUIT_DK, 4.5);
    local(p, ft[0], ft[1] + 24, sd * (0.1 + 0.4 * tk), () => { p.poly(rrect(-46, -34, 52, 20, 18), WHITE, 5); p.poly(rrect(-48, 8, 54, 26, 8), "#7a8090", 4.5); });
  }
  // ---- arms behind (computed first so the torso overlaps the shoulders)
  const nm = (k: AstroS["pose"]) => (k === "proud" ? "smug" : k);
  const b1 = ARMS_A[nm(s.pose)], b0 = ARMS_A[nm(s.prev ?? s.pose)], pk = s.prevK ?? 0, st = ARMS_A.stretch;
  const base = b1.map((A, i) => ({ el: mixP(A.el, b0[i].el, pk), wr: mixP(A.wr, b0[i].wr, pk), hand: pk > 0.5 ? b0[i].hand : A.hand }));
  const arms = base.map((A, i) => ({ el: mixP(A.el, st[i].el, s.armK), wr: mixP(A.wr, st[i].wr, s.armK), hand: s.armK > 0.5 ? st[i].hand : A.hand }));
  if (s.pose === "float" && s.wave > 0) { arms[1].wr = [arms[1].wr[0] + j * 26, arms[1].wr[1]]; }
  arms.forEach((A) => { A.el = [A.el[0], A.el[1] - G * (A.el[1] < 470 ? 1 : 0.4)]; A.wr = [A.wr[0], A.wr[1] - G * (A.wr[1] < 470 ? 1 : 0.3)]; });
  // ---- torso (the coverall), stretched by G
  const tor = rrect(196, shY - 20, 404, hipY + 20, 70, 8);
  p.gradFill(tor, SUIT, SUIT_DK, lt, 0.35);
  p.clip(tor, () => {
    p.stroke([[300, shY + 30], [300, hipY]], 4, SUIT_LN); // the zip seam
    for (const sd of [-1, 1]) { p.poly(rrect(300 + sd * 30 - (sd < 0 ? 64 : 0), shY + 60, 300 + sd * 30 + (sd > 0 ? 64 : 0), shY + 130, 10), mul(SUIT, [0.94, 0.95, 0.99]), 3.5); p.stroke([[300 + sd * 40, shY + 74], [300 + sd * 84, shY + 74]], 3, SUIT_LN); }
    p.poly(rrect(190, waist - 18, 410, waist + 18, 4), BELT, 4); p.poly(rrect(282, waist - 22, 318, waist + 22, 6), "#c8ccd8", 4);
    // the stretch: little panel ribs on the side that open up as he grows
    if (G > 4) for (let i = 0; i < 3; i++) { const y = shY + 160 + i * (G / 3 + 12); p.stroke([[204, y], [226, y]], 3, SUIT_LN); p.stroke([[374, y], [396, y]], 3, SUIT_LN); }
  });
  p.inkRing(tor, 5, thickAngle(lt), 0.4);
  const SR: P2 = [214, shY + 26], SL: P2 = [386, shY + 26];
  arms.forEach((A, i) => {
    const sh = i ? SL : SR;
    suitLimb(p, [sh, A.el, A.wr], 56);
    const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1]));
    local(p, A.wr[0], A.wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, GLOVE, i === 1)), 0.4);
    p.ell(A.wr[0], A.wr[1], 30, 22, SUIT_DK, 4.5, 0, 360, an * 57.3); // the glove cuff
  });
  // ---- the collar ring + the head
  p.ell(300, shY - 14, 92, 30, COLLAR, 5);
  p.ell(300, shY - 20, 70, 18, mul(COLLAR, [0.8, 0.85, 0.95]), 3);
  local(p, 300, headY, s.pose === "stretch" ? -0.08 * s.armK : 0, () => {
    const a = ASTRO_A;
    for (const sd of [-1, 1]) { p.ell(sd * 0.98 * a, 0.1 * a, 0.17 * a, 0.23 * a, SKIN_A, 4.5); }
    const hp = blobPts(0, 0, headBlob(31, a, 0));
    p.shadedFill(hp, SKIN_A, mul(SKIN_A, SH_SKIN), lt, a, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, SKIN_A, s.lid, { nose: "#e8806a" });
    // neat short dark hair with a side part
    const cap: P2[] = [...thru([-1.0 * a, -0.1 * a], [-0.86 * a, -0.96 * a], [0, -1.04 * a], 12), ...thru([0, -1.04 * a], [0.86 * a, -0.96 * a], [1.0 * a, -0.1 * a], 12).slice(1),
      ...thru([1.0 * a, -0.1 * a], [0.8 * a, -0.5 * a], [0.3 * a, -0.56 * a], 8).slice(1), ...thru([0.3 * a, -0.56 * a], [-0.4 * a, -0.62 * a], [-1.0 * a, -0.1 * a], 8).slice(1)];
    p.gradFill(cap, HAIR_A, mul(HAIR_A, [0.7, 0.7, 0.85]), lt, 0.3); p.poly(cap, null, 5);
    p.stroke(thru([-0.3 * a, -1.0 * a], [-0.34 * a, -0.8 * a], [-0.3 * a, -0.6 * a], 6), 4, rgba("#6a5a5a", 0.8));
    // wet: drips on the head
    if (s.wet > 0.05) for (const [x, y] of [[-0.7, -0.6], [0.5, -0.9], [0.95, 0.3]] as const) p.poly([[x * a, y * a - 14], [x * a + 8, y * a + 4], [x * a, y * a + 10], [x * a - 8, y * a + 4]], rgba("#bfe8ff", s.wet), 3);
  });
  // wet patches on the suit
  if (s.wet > 0.05) for (const [x, y] of [[250, 560], [350, 470], [330, 760], [240, 840]] as const) p.ell(x, y - G * 0.3, 26, 18, rgba("#a8c8e8", 0.5 * s.wet), 0);
  g.restore();
  void INK;
  p.ol = olS;
};
