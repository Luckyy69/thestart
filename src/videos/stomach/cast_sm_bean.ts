// OWNER: agent c (cast). BEAN for "Stomach Eats Itself": the ONE figure (bodyPts at the BODY CONTRACT sizes, the nb head at HEAD_K) STANDING
// on the picnic grass (built on the rightear FINAL cast_re_bean), repainted: a LONG-SLEEVED SKY-BLUE HOODIE (a darker hood rim behind his
// neck, a kangaroo-pocket seam, ribbed hem + cuffs, NO drawstrings) over a white tee collar, navy jeans, white sneakers. HIS EYES are the cute
// cartoon eyes of cast_sm_eye (simple lids + 3 lashes, story blinkAt). HIS HELD PROPS are drawn HERE, behind the gripping hand (the hand always
// draws IN FRONT): THE BURGER (glyph drawBurger, one bite toward the lens) sitting on his LEFT fist, THE FOLLOW sign (a pink pill board on a
// short pole) in his RIGHT fist (the pole at chest height, the board above his hair, screen-left). Every held prop scales uniformly about its
// grip. The same drawing is used for BEAN ON THE MONITOR (waist-up: legs off, clipped by the caller).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { SM_PAL } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2 } from "./cast_sm_kit";
import { cuteEye, EyeO } from "./cast_sm_eye";
import { drawBurger, drawPlate } from "./glyph";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: SM_PAL.hoodie, clothDk: SM_PAL.hoodieDk, cuff: SM_PAL.hoodieDk, pants: SM_PAL.jeans, pantsDk: SM_PAL.jeansDk,
  shoe: SM_PAL.sneaker, shoeDk: "#b8b4ac", sole: SM_PAL.sneakerSole };
type L2 = ReturnType<typeof standLeg2>;
export type Eyes = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
/** a held prop: its grip point on the card (units), the hand-axis angle (rad, 0 = fingers up), the pop scale k */
export type Held = { at: P2; an: number; k: number };
export type SmBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2; legs: boolean;
  armR: ArmS; armL: ArmS;
  /** the arm drawn BEHIND the torso (monitor-BEAN's hide: his LEFT arm tucked behind his back) */ backL?: boolean;
  head: NbHeadS; headTilt: number; headDy: number; headDx: number;
  /** his eyes: R = his RIGHT (screen-left), L = his LEFT (screen-right) */ eyes: Eyes;
  /** THE BURGER on his LEFT fist: the burger centre (units), its width (units), tilt */ burger?: { c: P2; w: number; an: number; k: number };
  /** the FOLLOW sign in his RIGHT fist: the board centre offset from the grip (units); sc = THE POOF's uniform shrink about the grip */ follow?: Held & { board: P2; sc: number };
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<SmBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

// ---------------- THE HELD PROPS (card units) ----------------
/** THE BURGER's width (units): a big fat cartoon burger, ~0.17 m */
export const BURGER_W = 0.17 * UM;
export const drawHeldBurger = (p: Pen, B: NonNullable<SmBeanS["burger"]>) => {
  local(p, B.c[0], B.c[1], B.an, () => drawBurger(p.g, 0, 0, B.w, 1), B.k);
};
export const FOLLOW_W = 0.75 * UM, FOLLOW_H = 0.25 * UM;
/** the FOLLOW board's scale (0..1.08) for the sign value k: the POLE grows first (k 0..0.5), then the board pops at the pole top (scaled
 *  about its bottom edge at the pole), so it never passes over his face (rightear QA A2) */
export const followBoardK = (k: number) => (k >= 1 ? k : Math.max(0, (k - 0.3) / 0.7));   // (qa B5) the bare-pole moment is ~1 frame
/** THE FOLLOW sign: a white pole straight up from the fist to a big pink pill board (drawPlate) whose bottom sits above his hair */
export const drawFollow = (p: Pen, H: Held & { board: P2; sc: number }) => {
  // THE POOF (sc 1 -> 0): the board shrinks about ITS OWN CENTRE (above his hair: it never travels across his face) while the pole
  // retracts down into the fist
  const sc = Math.max(0, H.sc);
  local(p, H.at[0], H.at[1], 0, () => {
    const b = H.board, k = H.k, bs = followBoardK(k), ay = b[1] + FOLLOW_H / 2, pk = Math.min(1, k / 0.3);
    // (qa B5) on the poof the pole is GONE into the fist by half-way (no bare stick left upright under the puff)
    const top: P2 = [0, 0.06 * UM + (ay + 0.03 * UM - 0.06 * UM) * pk * Math.max(0, (sc - 0.5) / 0.5)];
    if (Math.abs(top[1] - 0.06 * UM) > 3) {
      p.stroke([[0, 0.06 * UM], top], 0.04 * UM + 9, INK); p.stroke([[0, 0.06 * UM], top], 0.04 * UM, "#f8f6f0");
      p.stroke([[-0.008 * UM, 0.04 * UM], [top[0] - 0.008 * UM, top[1]]], 3, rgba("#ffffff", 0.8));
    }
    if (bs > 0.01 && sc > 0.01) local(p, 0, ay, 0, () => local(p, b[0], -FOLLOW_H / 2, 0, () => drawPlate(p.g, "FOLLOW", 0, 0, FOLLOW_W, FOLLOW_H, SM_PAL.follow, SM_PAL.followText), sc), bs);
  });
};

// ---------------- THE HOODIE ----------------
const hoodieFront = (q: Pen) => {
  // the kangaroo pocket seam (a soft rounded trapezoid low on the front) + a centre seam above it; the ribbed hem band
  q.stroke(thru([-0.62 * TORSO_RX, 0.78 * TORSO_RY], [-0.5 * TORSO_RX, 0.3 * TORSO_RY], [-0.36 * TORSO_RX, 0.16 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.stroke([[-0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.36 * TORSO_RX, 0.16 * TORSO_RY]], 3.4, rgba(INK, 0.5));
  q.stroke(thru([0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.5 * TORSO_RX, 0.3 * TORSO_RY], [0.62 * TORSO_RX, 0.78 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.poly([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], SM_PAL.hoodieDk, 0);
  for (let i = -8; i <= 8; i++) q.stroke([[i * 0.15 * TORSO_RX, 0.84 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
};

export const smBean = (p: Pen, s: SmBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  if (s.legs) {
    drawLegs(p, s.legR, s.legL, L);
    local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  }
  // the hidden arm (monitor-BEAN's hide) goes behind everything
  if (s.backL) {
    if (s.burger && s.burger.k > 0.005) drawHeldBurger(p, s.burger);
    sleeveArm(p, s.armL, L, "all", lt);
  }
  // THE HOOD: a soft darker rim lying behind his neck + shoulders
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const hd = [...thru([-0.17 * UM, -TORSO_RY + 0.03 * UM], [0, -TORSO_RY - 0.07 * UM], [0.17 * UM, -TORSO_RY + 0.03 * UM], 12), ...thru([0.1 * UM, -TORSO_RY + 0.05 * UM], [0, -TORSO_RY + 0.0 * UM], [-0.1 * UM, -TORSO_RY + 0.05 * UM], 8)];
    p.poly(hd, SM_PAL.hoodieDk, 4.4);
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, rib: false, neck: false, extra: hoodieFront });
  // the neckline: a white tee collar peeking out + the hoodie's rib round it
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tee = [...thru([-0.075 * UM, -TORSO_RY + 0.005 * UM], [0, -TORSO_RY + 0.06 * UM], [0.075 * UM, -TORSO_RY + 0.005 * UM], 10), ...thru([0.05 * UM, -TORSO_RY - 0.01 * UM], [0, -TORSO_RY + 0.03 * UM], [-0.05 * UM, -TORSO_RY - 0.01 * UM], 8)];
    p.poly(tee, SM_PAL.tee, 3.4);
    const nb = [...thru([-0.11 * UM, -TORSO_RY + 0.01 * UM], [0, -TORSO_RY + 0.085 * UM], [0.11 * UM, -TORSO_RY + 0.01 * UM], 10), ...thru([0.08 * UM, -TORSO_RY + 0.0 * UM], [0, -TORSO_RY + 0.06 * UM], [-0.08 * UM, -TORSO_RY + 0.0 * UM], 8)];
    p.poly(nb, SM_PAL.hoodieDk, 3.4);
  });
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
    // HIS BROWS (over the hair fringe so they always read): h.brow [inner, outer] dy (- = up), browAsym lifts the screen-left brow
    const [bi, bo] = s.head.brow, as = s.head.browAsym ?? 0;
    for (const sd of [-1, 1]) {
      const lift = sd < 0 ? -as : 0, y0 = EYE_Y - 44 + lift, xi = sd * EYE_X * 0.45, xo = sd * EYE_X * 1.45;
      const pts = thru([xi, y0 + bi * 0.9], [sd * EYE_X * 0.95, y0 - 7 + 0.5 * (bi + bo)], [xo, y0 + 4 + bo * 0.9], 8);
      p.stroke(pts, 15, "#e8c0a0"); p.stroke(pts, 11, "#3a1e10");
    }
  }, HEAD_K);
  // the sleeves, then the held props, then the HANDS in front
  sleeveArm(p, s.armR, L, "arm", lt);
  if (!s.backL) sleeveArm(p, s.armL, L, "arm", lt);
  if (s.follow && s.follow.k > 0.005) drawFollow(p, s.follow);
  if (!s.backL && s.burger && s.burger.k > 0.005) drawHeldBurger(p, s.burger);
  sleeveArm(p, s.armR, L, "hand", lt);
  if (!s.backL) sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};
