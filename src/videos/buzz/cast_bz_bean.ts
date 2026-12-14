// OWNER: agent c (cast). BEAN for "Phantom Buzz": the ONE figure drawing (the earworm / glow rlBean skeleton, the ONE limb renderer
// cast_rl_limb rlArm + the ONE finger-level hand) REPAINTED: a SKY-BLUE SHORT-SLEEVED BUTTON SHIRT (a pointed collar, a placket with cream
// buttons, ONE CHEST POCKET on his LEFT chest = screen-right at story POCKET_OFF, the phone's top edge peeking out of it, a soft blue glow out of
// the pocket mouth when the screen is on inside), NAVY TROUSERS with NO visible pockets (a plain waistband), RED SNEAKERS. Same head (nbHead at
// HEAD_K), same lengths, same hands as every earlier short. Extras drawn ON his card (they can never drift off him): the props in his hands
// (arm `under` / `over`), the FOLLOW sign (preL), the meme's saucer eyes (overHead).
import { Pen, INK, mul, blobPts, thickAngle } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, glow } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS } from "./cast_nb";
import { BZ_PAL, POCKET_OFF } from "./story";
import { UM, mU, ArmS, LegS, rlArm, LEG_W, L_FOOT, SHOE_DY } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY, rotP, Prop, drawProp } from "./cast_rl_bean";

export type Layer = "back" | "front" | "top";
export type BzBeanS = {
  light: number; ph: number;
  /** the pelvis (units) + the upper body's lean about it (rad, + = the top goes screen-right) */
  pelvis: P2; lean: number;
  legR: LegS; legL: LegS;
  armR: ArmS; armL: ArmS; layerR: Layer; layerL: Layer;
  head: NbHeadS; headTilt: number; headDy?: number;
  /** the phone in the shirt pocket: 1 = its top edge peeks out (0 while it is in his hand) */
  pocketPhone: number;
  /** the screen glowing INSIDE the pocket (shot 4): a soft cold-blue glow out of the pocket mouth */
  pocketGlow: number;
  /** a pocket CLIP band (the phone emerging out of it, card units): the in-hand phone is clipped above this line while it is pulled out */
  preL?: Prop; mid?: Prop; overHead?: Prop;
};

/** the shirt pocket in card units (relative to the pelvis-free standing body; follows the lean) */
export const POCKET_W = 0.092 * UM, POCKET_H = 0.1 * UM;
export const pocketC = (pelvis: P2, lean: number): P2 => {
  const B = bodyPts(pelvis, lean), c0 = mU(POCKET_OFF[0], POCKET_OFF[1]), T0 = mU(0, 0.8);
  return rotP([B.torso[0] + (c0[0] - T0[0]), B.torso[1] + (c0[1] - T0[1])], B.torso, lean);
};
/** the pocket MOUTH centre (card units): the top hem, where the phone peeks out + the hand grabs it */
export const pocketMouth = (pelvis: P2, lean: number): P2 => {
  const c = pocketC(pelvis, lean);
  return rotP([c[0], c[1] - POCKET_H / 2], c, lean);
};

const SHIRT = BZ_PAL.shirt, SHIRT_DK = BZ_PAL.shirtDk, TROU = BZ_PAL.trouser, TROU_DK = "#1a2448";

/** a red sneaker (heel-ankle point c, toe toward sd): white sole, white laces, a pale toe cap */
export const bzShoe = (p: Pen, c: P2, sd: number, col = BZ_PAL.shoe, rot = 0) => local(p, c[0], c[1], rot, () => {
  const k = L_FOOT / 104;
  local(p, 0, 0, 0, () => {
    const sh: P2[] = [[-36 * sd, 0], [-38 * sd, -30], [-10 * sd, -36], [30 * sd, -26], [58 * sd, -14], [62 * sd, 4], [-36 * sd, 4]];
    p.poly(sh, col, 5);
    p.clip(sh, () => p.ell(44 * sd, -6, 22, 16, rgba(WHITE, 0.85), 0));
    p.poly(sh, null, 5);
    p.poly([[-38 * sd, -2], [64 * sd, -2], [64 * sd, 10], [-38 * sd, 10]], WHITE, 4.5);
    p.stroke([[0, -30], [14 * sd, -20]], 3.4, WHITE); p.stroke([[10 * sd, -33], [24 * sd, -22]], 3.4, WHITE);
    p.ell(-28 * sd, -40, 16, 9, TROU_DK, 4);
  }, k);
});
/** a navy trouser leg hip -> knee -> ankle (no pockets, a pressed crease) + its red sneaker */
const bzLeg = (p: Pen, L: LegS) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  const curve = thru(L.H, L.K, L.A, 12);
  p.stroke(curve, LEG_W + 2 * 5, INK); p.stroke(curve, LEG_W, TROU);
  p.stroke(thru([L.H[0] + 4, L.H[1] + 0.06 * UM], [L.K[0] + 4, L.K[1]], [L.A[0] + 4, L.A[1] - 0.04 * UM], 8), 2.6, rgba("#5a6aa8", 0.55));
  const sd = L.foot.kind === "shoe" ? L.foot.sd : 1;
  bzShoe(p, [L.A[0], L.A[1] + SHOE_DY], sd, BZ_PAL.shoe, L.foot.kind === "shoe" ? L.foot.rot ?? 0 : 0);
};

/** THE SHIRT (torso-local: centre 0,0): shaded sky-blue, the placket + cream buttons, side seams, the hem; the pocket + the phone + the glow */
const shirt = (p: Pen, s: BzBeanS, c: P2) => {
  const RX = TORSO_RX, RY = TORSO_RY, lt = s.light;
  local(p, c[0], c[1], s.lean, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
    p.shadedFill(pts, SHIRT, SHIRT_DK, lt, RX, 0.4);
    p.clip(pts, () => {
      // the placket (a slightly darker strip, its two stitch lines) + 4 cream buttons
      p.poly(rrect(-0.018 * UM, -RY * 1.1, 0.018 * UM, RY * 1.1, 0), rgba(SHIRT_DK, 0.28), 0);
      for (const x of [-0.018, 0.018]) p.stroke([[x * UM, -RY], [x * UM, RY]], 2.2, rgba(SHIRT_DK, 0.7));
      for (let i = 0; i < 4; i++) { const y = -0.62 * RY + i * 0.4 * RY; p.ell(0, y, 0.011 * UM, 0.011 * UM, BZ_PAL.button, 2.2); p.dot(-2, y - 2, 1.6, rgba(WHITE, 0.9)); }
      // the shirt-tail hem, the soft fold creases at the sides
      p.stroke(thru([-RX, 0.86 * RY], [0, 0.98 * RY], [RX, 0.86 * RY], 12), 3, rgba(SHIRT_DK, 0.6));
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.62 * RX, 0.25 * RY], [sd * 0.7 * RX, 0.5 * RY], [sd * 0.6 * RX, 0.78 * RY], 6), 2.6, rgba(SHIRT_DK, 0.45));
    });
    p.inkRing(pts, 5, thickAngle(lt), 0.4);
  });
  // THE CHEST POCKET (his LEFT chest, screen-right): the phone top behind its mouth, the pocket patch over it, a stitched top hem
  const pc = pocketC(s.pelvis, s.lean), w = POCKET_W, h = POCKET_H;
  local(p, pc[0], pc[1], s.lean, () => {
    if (s.pocketGlow > 0.01) glow(p, 0, -h / 2 - 0.01 * UM, 0.11 * UM, BZ_PAL.phoneGlow, 0.85 * s.pocketGlow);
    if (s.pocketPhone > 0.01) {
      // the phone's top edge peeks out (a dark rounded slab top, a lighter rim)
      const up = 0.026 * UM * cl01(s.pocketPhone), pw = 0.07 * UM;
      p.poly(rrect(-pw / 2 + 2, -h / 2 - up, pw / 2 + 2, -h / 2 + 0.03 * UM, 0.012 * UM), BZ_PAL.phone, 4);
      p.stroke([[-pw / 2 + 8, -h / 2 - up + 5], [pw / 2 - 4, -h / 2 - up + 5]], 2.4, rgba(BZ_PAL.phoneEdge, 0.9));
      if (s.pocketGlow > 0.01) p.stroke([[-pw / 2 + 8, -h / 2 - up + 9], [pw / 2 - 4, -h / 2 - up + 9]], 3, rgba(BZ_PAL.phoneGlow, 0.9 * s.pocketGlow));
    }
    const pk: P2[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - 0.022 * UM], [0, h / 2], [-w / 2, h / 2 - 0.022 * UM]];
    p.poly(pk, BZ_PAL.pocket, 4);
    p.clip(pk, () => {
      p.stroke([[-w / 2, -h / 2 + 0.018 * UM], [w / 2, -h / 2 + 0.018 * UM]], 2.2, rgba(SHIRT_DK, 0.9));
      p.ell(-w * 0.2, -h * 0.05, w * 0.22, h * 0.12, rgba(WHITE, 0.16), 0);
      if (s.pocketGlow > 0.01) glow(p, 0, -h / 2, 0.07 * UM, BZ_PAL.phoneGlow, 0.55 * s.pocketGlow);
    });
    p.poly(pk, null, 4);
  });
};

/** the pointed shirt COLLAR round the neck */
const collar = (p: Pen, neck: P2, lean: number) => local(p, neck[0], neck[1], lean, () => {
  for (const sd of [-1, 1]) p.poly([[sd * 0.004 * UM, 0.055 * UM], [sd * 0.072 * UM, -0.005 * UM], [sd * 0.088 * UM, 0.03 * UM], [sd * 0.034 * UM, 0.088 * UM]], mul(SHIRT, [1.06, 1.04, 1.02]), 4);
  p.ell(0, 0.06 * UM, 0.009 * UM, 0.009 * UM, BZ_PAL.button, 2);
});

export const bzBean = (p: Pen, s: BzBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean);
  const armPass = (L: Layer) => {
    if (s.layerR === L) rlArm(p, s.armR);
    if (s.layerL === L) { drawProp(p, s.preL); rlArm(p, s.armL); }
  };
  armPass("back");
  bzLeg(p, s.legL); bzLeg(p, s.legR);
  // the trouser waist (a plain band: no pockets, no fly)
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => {
    p.ell(0, 0.02 * UM, 0.205 * UM, 0.1 * UM, TROU, 5);
    p.stroke(thru([-0.19 * UM, -0.02 * UM], [0, 0.01 * UM], [0.19 * UM, -0.02 * UM], 10), 3, rgba(TROU_DK, 0.8));
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  shirt(p, s, B.torso);
  collar(p, B.neck, s.lean);
  drawProp(p, s.mid);
  armPass("front");
  const hc: P2 = [B.head[0], B.head[1] + (s.headDy ?? 0)];
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  drawProp(p, s.overHead);
  armPass("top");
  p.ol = olS;
};
export { B_A };
