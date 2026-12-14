// OWNER: agent c (cast). BEAN for "Contagious Itch": the ONE figure (the name / buzz bean skeleton: bodyPts at the BODY CONTRACT sizes, the
// nb head at HEAD_K) SEATED on bench A, repainted: a TEAL long-sleeved SWEATSHIRT (crew rib, hem rib, ribbed cuffs at the wrists: every arm is
// a sleeve to the wrist, cast_it_kit sleeveArm), dark-blue JEANS, WHITE sneakers; the 3D-solved seated legs (cast_it_kit seatLegs3) drawn as
// THE LAP over the sweatshirt hem. Extras drawn ON his card (they can never drift off him): the FOLLOW sign in his RIGHT fist (board above-
// left of his head: never across his face), the deadpan mouth line.
// Layers: "back" (behind the torso: the arm along the backrest rail), "front" (after the lap, before the head: the folds, the fists, THE
// CLAP, the frozen REACH whose fingers tuck BEHIND his hair), "top" (after the head: the FOLLOW grip).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, letter } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { NbHeadS } from "./cast_nb";
import { IT_PAL } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, projLeg } from "./cast_it_kit";

export type Layer = "back" | "front" | "top";
export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: IT_PAL.sweat, clothDk: IT_PAL.sweatDk, cuff: IT_PAL.cuff, pants: IT_PAL.jeans, pantsDk: "#26406e", shoe: IT_PAL.shoe, shoeDk: "#b8b8c4", sole: "#d8d4cc" };
type L2 = ReturnType<typeof projLeg>;
export type ItBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS; layerR: Layer; layerL: Layer;
  head: NbHeadS; headYaw: number; headTilt: number; headDy: number;
  /** THE FOLLOW sign about his RIGHT fist: grip (units) + scale k (0 = gone) */
  sign?: { grip: P2; k: number };
  /** the dead-flat deadpan mouth line drawn over the (hidden) nb mouth: 0..1 */
  flat?: number;
  /** a custom open BEAM (proud FOLLOW grin: dark, top teeth, NO tongue) over the (hidden) nb mouth */
  xm?: "beam";
};

// ---------------- THE FOLLOW SIGN (the generic pink pill on a pole; the pole under the board's RIGHT end, near his head) ----------------
export const SIGN_W = 0.46 * UM, SIGN_H = 0.2 * UM;
/** the board centre for a grip (units) at scale k: above-left of the grip (the pole rises from his fist to the board's right part) */
export const signCentre = (grip: P2, k: number): P2 => [grip[0] - 0.08 * UM * k, grip[1] - 0.5 * UM * k];
export const drawFollow = (p: Pen, grip: P2, k: number) => {
  if (k < 0.06) return;
  const g = p.g;
  g.save(); g.translate(grip[0], grip[1]); g.scale(k, k); g.rotate(-0.05); g.translate(-grip[0], -grip[1]);
  const c = signCentre(grip, 1), w = SIGN_W, h = SIGN_H, px = grip[0] + 0.005 * UM;
  const pl: P2[] = [[px, c[1] + h * 0.3], [px, grip[1] + 0.03 * UM]];
  g.lineCap = "butt"; p.stroke(pl, 0.024 * UM + 2 * 4.5, INK); p.stroke(pl, 0.024 * UM, "#c8925a"); p.stroke(pl.map(([x, y]) => [x - 0.005 * UM, y] as P2), 0.006 * UM, rgba(WHITE, 0.35)); g.lineCap = "round";
  local(p, c[0], c[1], 0, () => {
    const pill = rrect(-w / 2, -h / 2, w / 2, h / 2, h / 2, 10);
    p.poly(rrect(-w / 2 + 6, -h / 2 + 8, w / 2 + 6, h / 2 + 8, h / 2, 10), rgba(INK, 0.25), 0);
    p.poly(pill, IT_PAL.follow, 7);
    p.clip(pill, () => p.poly(rrect(-w / 2 + 14, -h / 2 + 7, w / 2 - 14, -h * 0.12, 22), rgba(WHITE, 0.22), 0));
    letter(p, "FOLLOW", 0.006 * UM, 0.01 * UM, h * 0.74, IT_PAL.followText, h * 0.06, 0, w - 0.06 * UM);
  });
  g.restore();
};

export const itBean = (p: Pen, s: ItBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light;
  const armPass = (ly: Layer) => {
    if (s.layerR === ly) { if (s.sign && s.sign.k > 0.001) drawFollow(p, s.sign.grip, s.sign.k); sleeveArm(p, s.armR, L, "all", lt); }
    if (s.layerL === ly) sleeveArm(p, s.armL, L, "all", lt);
  };
  armPass("back");
  // the neck + THE SWEATSHIRT (crew rib, hem rib, a soft front fold)
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.06, seed: 31, extra: (q) => {
    q.stroke(thru([-0.05 * UM, 0.02 * UM], [0, 0.07 * UM], [0.05 * UM, 0.02 * UM], 8), 2.6, rgba(L.clothDk, 0.4));
  } });
  // the jeans waist under the hem (seated: a short band) + THE LAP (thighs toward the lens, knees, shins, white sneakers)
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, 0.0, 0.2 * UM, 0.07 * UM, L.pants, 5));
  drawLegs(p, s.legR, s.legL, L);
  armPass("front");
  const hc: P2 = [B.head[0], B.head[1] + s.headDy];
  const fl = s.flat ?? 0, h: NbHeadS = fl > 0.5 || s.xm ? { ...s.head, mouthS: 0.0001, mouthB: undefined } : s.head;
  rlHead(p, h, hc, s.headYaw, s.headTilt, 0, 0, HEAD_K, 1);
  if (fl > 0.5) local(p, hc[0], hc[1], s.headTilt, () => {
    // THE DEADPAN: a dead-flat mouth line (shifted with the turned face), a tiny tight corner tick
    const mx = 34 * Math.sin(0.8 * s.headYaw), my = 0.47 * 114;
    p.stroke([[mx - 17, my], [mx + 17, my]], 6.5);
    p.stroke([[mx + 17, my], [mx + 21, my + 1.5]], 3.2, rgba(INK, 0.6));
  }, HEAD_K);
  if (s.xm === "beam") local(p, hc[0], hc[1], s.headTilt, () => {
    const mx = 34 * Math.sin(0.8 * s.headYaw), my = 0.45 * 114, w = 32, d = 26;
    const o: P2[] = [...thru([mx - w, my - 4], [mx, my + 2], [mx + w, my - 4], 12), ...thru([mx + w, my - 4], [mx, my + d], [mx - w, my - 4], 14).slice(1)];
    p.poly(o, "#5a1424", 5); p.clip(o, () => p.poly(rrect(mx - w - 2, my - 10, mx + w + 2, my + 4, 3), WHITE, 0)); p.poly(o, null, 5);
    for (const sd of [-1, 1]) p.arc(mx + sd * (w + 3), my - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
  }, HEAD_K);
  armPass("top");
  p.ol = olS;
};
