// OWNER: cast (agent c). THE THEATRE CREW ("the muscles"): little worker beans (cast_crew style: round pink heads, big eyes, overalls over
// a white tee, boots) in their own colours (FG_PAL crew[i] = thumb .. little) with a soft work CAP (+ a tiny finger badge on the bib):
//   ptrBody  a PUPPETEER's body (no arms: his arms + his wooden CONTROL BAR go on a FRONT card at the bar's depth, so the bar's string
//            end lands EXACTLY on story ctrlAt and the arms reach OVER the rail): lean (heave back / slump forward), the face.
//   ptrArms  the arms + the control bar on the front card: shoulders projected from the body card, both hands on the bar's grip (or one
//            waving / shielding the eyes / pillowing the sleepy head), the bar from the grip to the string end + a cross-piece.
//   crewFull the PALM helper (arms on the same card: his hand on the short string).
//   handSide THE STAGEHAND, SIDE-ON (facing screen-right): stage blacks, a black cap, a profile bean head, both arms to the lever grip
//            (projected), leaning his whole body into the throw; feet planted (two steps back as he hauls).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, cl01, lerp } from "./cast_kit";
import { CREW_SKIN, CREW_HEAD, CREW_A, CREW_SR, CREW_SL, CREW_HK } from "./cast_crew";

const TEE_W = "#f8f4ee", BOOT = "#6a3a22", BOOT_DK = "#2a1a12";
export { CREW_HEAD, CREW_SR, CREW_SL };
const shadeOf = (c: string, k: number) => mul(c, [k, k, k * 1.04]);
export type PtrS = { col: string; light: number; ph: number; lid: number; face: FaceS; lean: number; slump: number; tilt: number; red: number; sweat: number; bob: number; brace: number; hk?: number };

const crewHeadFG = (p: Pen, s: PtrS, at: P2, cap: string, a = CREW_A) => {
  local(p, at[0], at[1], s.tilt, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.97 * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.22 * a, s.red > 0.3 ? "#ff8a8a" : CREW_SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.5)); });
    const hp = blobPts(0, 0, headBlob(41, a, 0));
    p.shadedFill(hp, CREW_SKIN, mul(CREW_SKIN, SH_SKIN), s.light, a, 0.4);
    if (s.red > 0.02) p.clip(hp, () => { const g = p.g, gr = g.createLinearGradient(0, 0.9 * a, 0, -0.8 * a); gr.addColorStop(0, rgba("#ff3a2a", 0.1 * s.red)); gr.addColorStop(1, rgba("#ff3a2a", 0.85 * s.red)); g.fillStyle = gr; g.fillRect(-1.5 * a, -1.5 * a, 3 * a, 3 * a); });
    p.inkRing(hp, 5.5, thickAngle(s.light), 0.4);
    face(p, s.face, a, CREW_SKIN, s.lid, { nose: "#ff8a9a", browW: 1.2 });
    // the soft work CAP (crew colour) with a brim toward the lens
    const cp: P2[] = [...thru([-1.0 * a, -0.42 * a], [-0.9 * a, -1.3 * a], [0, -1.36 * a], 10), ...thru([0, -1.36 * a], [0.9 * a, -1.3 * a], [1.0 * a, -0.42 * a], 10).slice(1)];
    p.gradFill(cp, cap, shadeOf(cap, 0.72), s.light, 0.35); p.poly(cp, null, 5);
    p.poly(thru([-1.06 * a, -0.4 * a], [0, -0.18 * a], [1.06 * a, -0.4 * a], 12).concat(thru([1.06 * a, -0.4 * a], [0, -0.52 * a], [-1.06 * a, -0.4 * a], 12).slice(1)), shadeOf(cap, 0.85), 5);
    p.dot(0, -1.34 * a, 0.09 * a, shadeOf(cap, 0.7));
    p.ell(-0.42 * a, -1.04 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.5), 0, 0, 360, -0.5);
    if (s.sweat > 0.05) for (const [x, y, r] of (s.ph ? [[-1.22, -0.3, -0.6], [1.26, -0.12, 0.6]] : [[-1.3, -0.1, -0.7], [1.18, -0.36, 0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.13 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, s.sweat);
  });
};
const overallsFG = (p: Pen, col: string, light: number, ty: number) => {
  const tp = blobPts(300, ty, { a: 104, b: 116, nTop: 2.1, nBot: 2.5, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 63 }, 60);
  p.shadedFill(tp, col, shadeOf(col, 0.72), light, 110, 0.4);
  p.clip(tp, () => {
    p.poly(rrect(242, ty - 104, 358, ty + 10, 12), shadeOf(col, 1.08), 4.5);
    p.poly(rrect(270, ty - 70, 330, ty - 26, 8), shadeOf(col, 0.9), 3.5);
    // the badge: a little finger (a rounded stick + its nail)
    p.poly(rrect(292, ty - 66, 308, ty - 32, 8), "#ffe2c8", 2.5); p.poly(rrect(295, ty - 64, 305, ty - 55, 4), "#ff9ab0", 0);
    p.stroke([[300, ty + 20], [300, ty + 130]], 4, rgba(INK, 0.3));
  });
  p.inkRing(tp, 5, thickAngle(light), 0.4);
  for (const sd of [-1, 1]) { p.poly([[300 + sd * 50, ty - 100], [300 + sd * 30, ty - 100], [300 + sd * 78, ty - 150], [300 + sd * 102, ty - 140]], col, 4.5); p.dot(300 + sd * 48, ty - 92, 8, "#ffd23a"); }
};
const boot = (p: Pen, c: P2, sd: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly(rrect(-40 + sd * 8, -34, 40 + sd * 8, 4, 16), BOOT, 5);
  p.poly(rrect(-42 + sd * 8, -4, 42 + sd * 8, 10, 5), BOOT_DK, 4);
});
/** the body (no arms): legs, torso, head; lean (rad about the soles), slump (head + shoulders sink: asleep), brace (feet wide) */
export const ptrBody = (p: Pen, s: PtrS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g;
  g.save(); g.translate(300, 975); g.rotate(s.lean); g.translate(-300, -975);
  const hipY = 800 + s.bob, br = cl01(s.brace);
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 42, hipY], knee: P2 = [300 + sd * (46 + 30 * br), hipY + 80 - 12 * br], foot: P2 = [300 + sd * (46 + 60 * br), 940];
    limb(p, [hip, knee, foot], s.col, 74, 5);
    boot(p, [foot[0], foot[1] + 28], sd, sd * 0.15 * br);
  }
  const ty = 700 + s.bob + 18 * s.slump;
  for (const sd of [-1, 1]) p.ell(300 + sd * 82, 612 + s.bob + 30 * s.slump, 46, 34, TEE_W, 5);
  // (QA fix B16, all crew) a NECK: the head sits ON the body (no floating gap above the overalls)
  const hk = s.hk ?? 1, hy = CREW_HEAD[1] + s.bob + 120 * s.slump + (1 - hk) * CREW_A * 0.8;
  p.poly(rrect(300 - 34, hy + 40, 300 + 34, 640 + s.bob + 30 * s.slump, 20), mul(CREW_SKIN, SH_SKIN), 5);
  overallsFG(p, s.col, s.light, ty);
  crewHeadFG(p, s, [CREW_HEAD[0] + 0, hy], s.col, CREW_A * hk);
  g.restore();
  p.ol = olS;
};
/** the shoulder points of the body drawing (units, before the lean) */
export const ptrShoulders = (s: { bob: number; slump: number }): [P2, P2] => [[CREW_SR[0], CREW_SR[1] + s.bob + 30 * s.slump], [CREW_SL[0], CREW_SL[1] + s.bob + 30 * s.slump]];
/** rotate a unit point by the body lean about the soles */
export const leanP = (P: P2, lean: number): P2 => { const c = Math.cos(lean), sn = Math.sin(lean), x = P[0] - 300, y = P[1] - 975; return [300 + x * c - y * sn, 975 + x * sn + y * c]; };

// ---------------- arms (2D, on any card) ----------------
const L1 = 96, L2 = 92, PALM = HAND_WRIST * 0.8 * CREW_HK;
/** a 2-bone arm whose WRIST lands on wr (elbow on side sd: +1 bends clockwise on screen), stretching up to 1.3x when far */
export const ik2 = (sh: P2, wr: P2, sd: number, k = 1): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, st = Math.min(1.3, Math.max(1, d0 / ((L1 + L2) * k * 0.98))), l1 = L1 * k * st, l2 = L2 * k * st;
  const d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
/** draw an arm: tee sleeve + skin + a hand at the wrist, pointing along the forearm (+ ex), scale k */
export const arm2 = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, ex: number, mirror: boolean, k = 1, sleeve = TEE_W, skin = CREW_SKIN) => {
  limb(p, [sh, el, wr], skin, 34 * k, 5);
  limb(p, [sh, mixP(sh, el, 0.5)], sleeve, 50 * k, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + ex;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), CREW_HK * k);
};
/** the wrist that puts the PALM centre on `palm` given the elbow side (the hand along the forearm) */
export const wristFor = (sh: P2, palm: P2, sd: number, k = 1): { el: P2; wr: P2 } => {
  const v: P2 = [palm[0] - sh[0], palm[1] - sh[1]], l = Math.hypot(v[0], v[1]) || 1;
  const w0: P2 = [palm[0] - (v[0] / l) * PALM * k, palm[1] - (v[1] / l) * PALM * k];
  const [el, wr] = ik2(sh, w0, sd, k);
  const f: P2 = [wr[0] - el[0], wr[1] - el[1]], fl = Math.hypot(f[0], f[1]) || 1;
  const w1: P2 = [palm[0] - (f[0] / fl) * PALM * k, palm[1] - (f[1] / fl) * PALM * k];
  const [el2, wr2] = ik2(sh, w1, sd, k);
  return { el: el2, wr: wr2 };
};
/** THE CONTROL BAR (2D): from the grip G to the string end E: a chunky wooden bar + a cross-piece + a screw eye at E */
export const controlBar = (p: Pen, G: P2, E: P2, k: number) => {
  const dx = E[0] - G[0], dy = E[1] - G[1], l = Math.hypot(dx, dy) || 1, n: P2 = [-dy / l, dx / l];
  const back: P2 = [G[0] - (dx / l) * 26 * k, G[1] - (dy / l) * 26 * k];
  p.stroke([back, E], 28 * k, INK); p.stroke([back, E], 17 * k, "#c8864a"); p.stroke([back, E], 4 * k, rgba(WHITE, 0.3));
  const c0: P2 = [E[0] + n[0] * 70 * k - (dx / l) * 18 * k, E[1] + n[1] * 70 * k - (dy / l) * 18 * k], c1: P2 = [E[0] - n[0] * 70 * k - (dx / l) * 18 * k, E[1] - n[1] * 70 * k - (dy / l) * 18 * k];
  p.stroke([c0, c1], 22 * k, INK); p.stroke([c0, c1], 13 * k, "#b8763a");
  p.arc(E[0], E[1] + 8 * k, 9 * k, 9 * k, 0, 360, 6 * k, "#ffcc3a");
};

/** THE STAGEHAND, SIDE-ON facing screen-right (+x): stage blacks + black cap, a profile head; the arms reach the GRIP (units on the
 *  card, given); lean (rad, + = leaning forward toward +x / - back), step (frame-pair walk 0/1 while hauling), face */
export type HandSideS = { light: number; ph: number; lid: number; lean: number; grip: P2; walk: number; step: number; effort: number; phew: number };
const BLK = "#2c2c3a", BLK_HI = "#4a4a5e";
export const STAGE_SH: P2 = [306, 612];
export const handSide = (p: Pen, s: HandSideS, part: "body" | "fists") => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, lt = s.light, a = CREW_A;
  const LP = (P: P2) => leanP(P, s.lean);
  if (part === "body") {
    // legs (side-on: a planted back leg + a front leg; the haul = two steps back on frame pairs)
    const st = s.walk > 0.5 ? s.step : -1;
    const hipW = LP([300, 800]);
    const legs: [P2, P2][] = st === 0 ? [[[276, 942], [250, 880]], [[356, 942], [340, 880]]] : st === 1 ? [[[236, 930], [262, 870]], [[346, 942], [330, 876]]] : [[[250, 942], [262, 874]], [[350, 942], [334, 874]]];
    for (const [foot, knee] of legs) { limb(p, [hipW, mixP(knee, LP(knee), 0.6), foot], BLK, 70, 5); local(p, foot[0] + 14, foot[1] + 26, 0, () => { p.poly(rrect(-38, -30, 46, 4, 15), BOOT, 5); p.poly(rrect(-40, -4, 48, 10, 5), BOOT_DK, 4); }); }
    // the torso (a side-on bean in a black long-sleeve)
    g.save(); g.translate(300, 975); g.rotate(s.lean); g.translate(-300, -975);
    const tp = blobPts(300, 700, { a: 86, b: 118, nTop: 2.0, nBot: 2.4, egg: 0.06, asym: 0.1, rot: 0, noise: 0.01, seed: 71 }, 60);
    p.shadedFill(tp, BLK_HI, BLK, lt, 110, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
    p.stroke([[350, 640], [350, 780]], 3, rgba(WHITE, 0.18));
    // the profile head (facing +x): bean head, the nose bump, one eye, a brow, the mouth; the black cap with its brim forward
    local(p, CREW_HEAD[0] + 6, CREW_HEAD[1] + 20, 0, () => {
      p.ell(-0.62 * a, 0.12 * a, 0.17 * a, 0.22 * a, CREW_SKIN, 4.5);
      const hp = blobPts(0, 0, headBlob(47, a * 0.96, 0));
      p.shadedFill(hp, CREW_SKIN, mul(CREW_SKIN, SH_SKIN), lt, a, 0.4);
      if (s.effort > 0.02) p.clip(hp, () => { const gr = g.createLinearGradient(0, 0.9 * a, 0, -0.8 * a); gr.addColorStop(0, rgba("#ff3a2a", 0.05)); gr.addColorStop(1, rgba("#ff3a2a", 0.14 * s.effort)); /* (QA fix C25) effort = gritted teeth + sweat, not a red face */ g.fillStyle = gr; g.fillRect(-1.5 * a, -1.5 * a, 3 * a, 3 * a); });
      p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
      p.ell(0.98 * a, 0.12 * a, 0.2 * a, 0.16 * a, "#ff8a9a", 4.5);                 // the nose (in profile)
      const ex = 0.55 * a, ey = -0.08 * a, sq = cl01(s.effort);
      if (s.lid > 0.6) p.arc(ex, ey + 4, 16, 9, 20, 160, 5);
      else { p.ell(ex, ey, 17, 21 * (1 - 0.45 * sq), WHITE, 4); p.ell(ex + 6, ey + 1, 9, 11 * (1 - 0.4 * sq), INK, 0); p.dot(ex + 3, ey - 4, 3.5, WHITE); }
      p.stroke([[ex - 22, ey - 32 + 10 * sq], [ex + 20, ey - 34 - 4 * sq]], 8, INK);                        // the brow (down hard on the effort)
      if (s.effort > 0.4) { const m = rrect(0.38 * a, 0.42 * a, 0.86 * a, 0.62 * a, 6); p.poly(m, WHITE, 4); p.stroke([[0.4 * a, 0.52 * a], [0.84 * a, 0.52 * a]], 2.5); }
      else if (s.phew > 0.4) p.stroke(thru([0.4 * a, 0.5 * a], [0.64 * a, 0.6 * a], [0.86 * a, 0.46 * a], 8), 6);
      else p.stroke(thru([0.44 * a, 0.52 * a], [0.64 * a, 0.56 * a], [0.84 * a, 0.5 * a], 8), 6);
      // the cap (black) + its brim forward
      const cp: P2[] = [...thru([-0.98 * a, -0.38 * a], [-0.86 * a, -1.26 * a], [0.05 * a, -1.3 * a], 10), ...thru([0.05 * a, -1.3 * a], [0.9 * a, -1.16 * a], [0.98 * a, -0.4 * a], 10).slice(1)];
      p.gradFill(cp, "#3a3a4e", "#1a1a26", lt, 0.35); p.poly(cp, null, 5);
      p.poly(rrect(0.5 * a, -0.52 * a, 1.5 * a, -0.38 * a, 0.07 * a), "#2a2a3a", 5);
      if (s.effort > 0.4) for (const k of [0, 1]) local(p, -0.9 * a - k * 18, -0.7 * a + k * 30 + (s.ph ? 4 : 0), -0.4, () => p.poly([[0, -16], [8, 3], [0, 11], [-8, 3]], "#bfe8ff", 3.2));
    });
    g.restore();
  }
  // the ARMS (both to the grip): the far arm (behind the torso) is drawn on the body card; the near arm + both FISTS on the fists card
  const sh = LP(STAGE_SH), shFar = LP([STAGE_SH[0] - 18, STAGE_SH[1] - 6]);
  // (QA fix A9) the FISTS close ON the knob: the wrist sits one hand-length back along the forearm from the grip, so the drawn fist
  // covers the knob in every frame of the throw (never hanging beside it)
  const reach = (S0: P2, G: P2, dy: number) => {
    const T: P2 = [G[0], G[1] + dy * 0.5], [e0] = ik2(S0, T, -1, 1.25), ux = T[0] - e0[0], uy = T[1] - e0[1], ul = Math.hypot(ux, uy) || 1, hl = HAND_WRIST * 0.8 * CREW_HK * 1.25 * 0.75;
    const [el, wr] = ik2(S0, [T[0] - (ux / ul) * hl, T[1] - (uy / ul) * hl], -1, 1.25); return { el, wr };
  };
  const far = reach(shFar, s.grip, -8), near = reach(sh, s.grip, 14);
  if (part === "body") {
    limb(p, [shFar, far.el, far.wr], BLK, 44, 5);
    limb(p, [sh, near.el, near.wr], BLK_HI, 46, 5);
  } else {
    for (const [A, dy] of [[far, -8], [near, 14]] as [{ el: P2; wr: P2 }, number][]) {
      const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1]));
      local(p, A.wr[0], A.wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "fist", CREW_SKIN, false)), CREW_HK * 1.25);
      void dy;
    }
  }
  p.ol = olS;
};
void lerp; void rgba;
