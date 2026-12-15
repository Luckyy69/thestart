// OWNER: agent c (cast). BEAN for "Bones": the ONE figure (bodyPts at the BODY CONTRACT sizes, the nb head at HEAD_K) STANDING in the park,
// built on the upside FINAL cast_ud_bean (itself the stomach FINAL cast_sm_bean), repainted: a LONG-SLEEVED TEAL HOODIE (a darker hood rim
// behind his neck, a kangaroo-pocket seam, ribbed hem + cuffs, NO drawstrings) over a white tee collar, navy jeans, white sneakers; a TINY GREY
// TUFT in his messy hair (he "looks ~30"). HIS EYES are the cute cartoon eyes of cast_bn_eye (simple lids + 3 lashes, story blinkAt).
// Shot 4 extras, all ON his card: THE PARTY HAT (a short striped cone + a pompom sitting on his hair, tilted: scales about its base), THE "30"
// BADGE (a rosette pinned HIGH on his RIGHT chest (screen-left), scales about its centre), THE MEME's ONE cute sparkly TEAR (wells at the lower
// lid of his RIGHT eye (screen-left), rolls down his cheek, fades), glossy wet eye shines + a wobbly proud closed smile, and THE FOLLOW sign (the
// pink pill board on a short pole) in his RIGHT fist (drawn behind the gripping hand: the hand always draws IN FRONT; the WHOLE sign scales
// about the grip, the poof shrinks it about the grip too).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { BN_PAL, FOLLOW_W as FOLLOW_WM, FOLLOW_H as FOLLOW_HM } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2 } from "./cast_bn_kit";
import { cuteEye, EyeO } from "./cast_bn_eye";
import { drawPlate, drawBadge } from "./glyph";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: BN_PAL.hoodie, clothDk: BN_PAL.hoodieDk, cuff: BN_PAL.hoodieDk, pants: BN_PAL.jeans, pantsDk: BN_PAL.jeansDk,
  shoe: BN_PAL.sneaker, shoeDk: "#b8b4ac", sole: BN_PAL.sneakerSole };
type L2 = ReturnType<typeof standLeg2>;
export type Eyes = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
/** a held prop: its grip point on the card (units), the hand-axis angle (rad, 0 = fingers up), the pop scale k */
export type Held = { at: P2; an: number; k: number };
export type BnBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headTilt: number; headDy: number; headDx: number;
  /** his eyes: R = his RIGHT (screen-left), L = his LEFT (screen-right) */ eyes: Eyes;
  /** the FOLLOW sign in his RIGHT fist: the board centre offset from the grip (units); sc = THE POOF's uniform shrink about the grip */ follow?: Held & { board: P2; sc: number };
  /** THE PARTY HAT scale (0..1.1 about its base) */ hat: number;
  /** THE "30" BADGE scale (0..1.1 about its centre) */ badge: number;
  /** THE MEME: gloss 0..1 (wet glossy eye shines), tear 0..1 (the drop's size / fade), roll 0..1 (down the cheek), wob -1..1 (the chin wobble),
   *  smile 0..1 (the wobbly proud closed smile replaces the nb mouth) */
  meme?: { gloss: number; tear: number; roll: number; wob: number; smile: number };
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<BnBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

// ---------------- THE HELD PROPS (card units) ----------------
export const FOLLOW_W = FOLLOW_WM * UM, FOLLOW_H = FOLLOW_HM * UM;
/** the whole sign's uniform pop scale about the grip (pole + board together, ease-out: never a lone stick in a fist) */
export const followPop = (k: number) => (k >= 1 ? k : Math.max(0, 1 - Math.pow(1 - Math.max(0, k), 2)));
/** THE FOLLOW sign: a white pole straight up from the fist to the pink pill board (drawPlate); ONE piece scaling about the grip */
export const drawFollow = (p: Pen, H: Held & { board: P2; sc: number }) => {
  const s = followPop(H.k) * Math.max(0, H.sc);
  if (s < 0.02) return;
  local(p, H.at[0], H.at[1], 0, () => {
    const b = H.board, top: P2 = [b[0] * 0.15, b[1] + FOLLOW_H * 0.3];
    p.stroke([[0, 0.05 * UM], top], 0.035 * UM + 9, INK); p.stroke([[0, 0.05 * UM], top], 0.035 * UM, "#f8f6f0");
    p.stroke([[-0.007 * UM, 0.03 * UM], [top[0] - 0.007 * UM, top[1]]], 3, rgba("#ffffff", 0.8));
    drawPlate(p.g, "FOLLOW", b[0], b[1], FOLLOW_W, FOLLOW_H, BN_PAL.follow, BN_PAL.followText);
  }, s);
};
/** THE PARTY HAT (head units, a = B_A): a short striped cone on his hair (screen-right of centre, tilted), a pompom; k scales about its base */
const partyHat = (p: Pen, k: number) => {
  if (k < 0.02) return;
  local(p, 22, -100, 0.28, () => {
    const w = 52, h = 112, cone: P2[] = [[-w, 0], [0, -h], [w, 0]];
    p.poly(thru([-w, 0], [0, 10], [w, 0], 10).concat([[0, -h]]), BN_PAL.partyHat, 5);
    p.clip(thru([-w, 0], [0, 10], [w, 0], 10).concat([[0, -h]]), () => {
      for (let i = 0; i < 3; i++) { const y = -18 - i * 32; p.poly([[-w * 1.2, y + 9], [w * 1.2, y - 3], [w * 1.2, y - 15], [-w * 1.2, y - 3]], BN_PAL.partyHatB, 0); }
      for (let i = 0; i < 4; i++) p.dot(-24 + i * 16, -40 + ((i * 37) % 3) * 22, 4.5, rgba(WHITE, 0.85));
      p.stroke([[-w * 0.55, -6], [-6, -h * 0.85]], 6, rgba(WHITE, 0.3));
    });
    p.poly(thru([-w, 0], [0, 10], [w, 0], 10).concat([[0, -h]]), null, 5);
    void cone;
    // the pompom (a fluffy round white puff)
    for (let i = 0; i < 7; i++) { const an = (i / 7) * Math.PI * 2; p.ell(Math.cos(an) * 11, -h + Math.sin(an) * 10, 10, 10, BN_PAL.pompom, 3.4); }
    p.ell(0, -h, 13, 12, BN_PAL.pompom, 0);
  }, k);
};
/** THE TEAR (head units): ONE cute sparkly drop below his RIGHT eye (screen-left), welling (size k) then rolling down the cheek (roll) */
export const TEAR_V = (roll: number): P2 => [-EYE_X - 8 - 6 * roll, EYE_Y + 44 + 58 * roll];
const tearDrop = (p: Pen, k: number, roll: number) => {
  if (k < 0.02) return;
  const [x, y] = TEAR_V(roll), r = 15 * Math.min(1, 0.45 + 0.55 * k);   // qa fix B4: a bigger tear (reads at phone size)
  p.g.save(); p.g.globalAlpha *= Math.min(1, k * 2);
  // a faint wet trail above it (short, soft: never a stream)
  if (roll > 0.05) p.stroke(thru([-EYE_X - 8, EYE_Y + 30], [x + 2, (EYE_Y + 30 + y) / 2], [x, y - r], 6), 5, rgba("#bfe8ff", 0.45));
  const drop: P2[] = [[x, y - 2.1 * r], ...thru([x + 0.95 * r, y - 0.4 * r], [x + 1.02 * r, y + 0.6 * r], [x, y + r], 8), ...thru([x, y + r], [x - 1.02 * r, y + 0.6 * r], [x - 0.95 * r, y - 0.4 * r], 8)];
  p.poly(drop, "#9ad8ff", 3.6);
  p.ell(x - 0.35 * r, y - 0.05 * r, 0.28 * r, 0.42 * r, rgba(WHITE, 0.95), 0);
  p.dot(x + 0.35 * r, y + 0.45 * r, 0.13 * r, rgba(WHITE, 0.85));
  p.g.restore();
};
/** the wobbly PROUD CLOSED SMILE (head units): a pressed happy curve with a trembling middle + little dimples (never open, never a tongue) */
const proudMouth = (p: Pen, k: number, wob: number) => {
  const my = 0.45 * 114, q: P2[] = [];
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = -26 + 52 * u, arc = 11 * Math.sin(u * Math.PI); q.push([x, my - 2 + arc * k + 2.6 * wob * Math.sin(u * Math.PI * 4) * Math.sin(u * Math.PI)]); }
  p.stroke(q, 7, INK);
  for (const sd of [-1, 1]) p.arc(sd * 29, my - 2, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
  // the chin wobble: a tiny pressed-chin crease under the lip
  p.stroke(thru([-9, my + 20 + 1.5 * wob], [0, my + 23 + 2 * wob], [9, my + 20 + 1.5 * wob], 6), 3.4, rgba(INK, 0.45 * Math.min(1, Math.abs(wob) * 2 + 0.3)));
};

// ---------------- THE HOODIE ----------------
const hoodieFront = (q: Pen) => {
  q.stroke(thru([-0.62 * TORSO_RX, 0.78 * TORSO_RY], [-0.5 * TORSO_RX, 0.3 * TORSO_RY], [-0.36 * TORSO_RX, 0.16 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.stroke([[-0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.36 * TORSO_RX, 0.16 * TORSO_RY]], 3.4, rgba(INK, 0.5));
  q.stroke(thru([0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.5 * TORSO_RX, 0.3 * TORSO_RY], [0.62 * TORSO_RX, 0.78 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.poly([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], BN_PAL.hoodieDk, 0);
  for (let i = -8; i <= 8; i++) q.stroke([[i * 0.15 * TORSO_RX, 0.84 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
};
/** THE "30" BADGE spot on his torso (torso-local units): HIGH on his RIGHT chest (screen-left), clear of the heart hand */
export const BADGE30_V: P2 = [-0.5 * TORSO_RX, -0.5 * TORSO_RY];
export const BADGE30_R = 0.085 * UM;

export const bnBean = (p: Pen, s: BnBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  drawLegs(p, s.legR, s.legL, L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  // THE HOOD: a soft darker rim lying behind his neck + shoulders
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const hd = [...thru([-0.17 * UM, -TORSO_RY + 0.03 * UM], [0, -TORSO_RY - 0.07 * UM], [0.17 * UM, -TORSO_RY + 0.03 * UM], 12), ...thru([0.1 * UM, -TORSO_RY + 0.05 * UM], [0, -TORSO_RY + 0.0 * UM], [-0.1 * UM, -TORSO_RY + 0.05 * UM], 8)];
    p.poly(hd, BN_PAL.hoodieDk, 4.4);
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, rib: false, neck: false, extra: hoodieFront });
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tee = [...thru([-0.075 * UM, -TORSO_RY + 0.005 * UM], [0, -TORSO_RY + 0.06 * UM], [0.075 * UM, -TORSO_RY + 0.005 * UM], 10), ...thru([0.05 * UM, -TORSO_RY - 0.01 * UM], [0, -TORSO_RY + 0.03 * UM], [-0.05 * UM, -TORSO_RY - 0.01 * UM], 8)];
    p.poly(tee, BN_PAL.tee, 3.4);
    const nb = [...thru([-0.11 * UM, -TORSO_RY + 0.01 * UM], [0, -TORSO_RY + 0.085 * UM], [0.11 * UM, -TORSO_RY + 0.01 * UM], 10), ...thru([0.08 * UM, -TORSO_RY + 0.0 * UM], [0, -TORSO_RY + 0.06 * UM], [-0.08 * UM, -TORSO_RY + 0.0 * UM], 8)];
    p.poly(nb, BN_PAL.hoodieDk, 3.4);
    // THE "30" BADGE (pinned high on his right chest; pops about its centre)
    if (s.badge > 0.02) local(p, BADGE30_V[0], BADGE30_V[1], -0.12, () => drawBadge(p.g, "30", 0, 0, BADGE30_R, BN_PAL.badge30), s.badge);
  });
  const meme = s.meme, smileK = meme ? meme.smile : 0;
  if (smileK > 0.01) s.head.mouthS = 0.001;
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    // THE TINY GREY TUFT: three little grey wisps at the front of his hair (screen-right of the parting)
    for (let i = 0; i < 3; i++) {
      const x0 = 26 + i * 13, y0 = -96 + i * 3;
      p.stroke(thru([x0, y0], [x0 + 6, y0 - 16], [x0 + 16 - i * 3, y0 - 26 + i * 4], 6), 11, INK);
      p.stroke(thru([x0, y0], [x0 + 6, y0 - 16], [x0 + 16 - i * 3, y0 - 26 + i * 4], 6), 6, BN_PAL.greyTuft);
    }
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
    // THE MEME: glossy wet eyes (big extra shines + a wet blue lower-lid glint: round + cute, never puffy)
    if (meme && meme.gloss > 0.01) {
      const gk = meme.gloss;
      for (const sd of [-1, 1]) {
        const E = sd < 0 ? s.eyes.R : s.eyes.L, lk = E.look ?? [0, 0], x = sd * EYE_X + lk[0] * 6, y = EYE_Y + lk[1] * 6;
        p.g.save(); p.g.globalAlpha *= gk * (1 - (E.lid ?? 0));
        p.dot(x + 7, y - 9, 6.5, rgba(WHITE, 0.95)); p.dot(x - 6, y + 8, 3.6, rgba(WHITE, 0.9)); p.dot(x + 10, y + 3, 2, rgba(WHITE, 0.85));
        p.stroke(thru([sd * EYE_X - 17, EYE_Y + 24], [sd * EYE_X, EYE_Y + 29], [sd * EYE_X + 17, EYE_Y + 24], 8), 4, rgba("#8ad8ff", 0.9));
        p.g.restore();
      }
    }
    // HIS BROWS (over the hair fringe so they always read): h.brow [inner, outer] dy (- = up), browAsym lifts the screen-left brow
    const [bi, bo] = s.head.brow, as = s.head.browAsym ?? 0;
    for (const sd of [-1, 1]) {
      const lift = sd < 0 ? -as : 0, y0 = EYE_Y - 44 + lift, xi = sd * EYE_X * 0.45, xo = sd * EYE_X * 1.45;
      const pts = thru([xi, y0 + bi * 0.9], [sd * EYE_X * 0.95, y0 - 7 + 0.5 * (bi + bo)], [xo, y0 + 4 + bo * 0.9], 8);
      p.stroke(pts, 15, "#e8c0a0"); p.stroke(pts, 11, "#3a1e10");
    }
    if (meme && smileK > 0.01) proudMouth(p, smileK, meme.wob);
    if (meme && meme.tear > 0.02) tearDrop(p, meme.tear, meme.roll);
    partyHat(p, s.hat);
  }, HEAD_K);
  // the sleeves, then the held props, then the HANDS in front
  sleeveArm(p, s.armR, L, "arm", lt);
  sleeveArm(p, s.armL, L, "arm", lt);
  if (s.follow && s.follow.k > 0.005) drawFollow(p, s.follow);
  sleeveArm(p, s.armR, L, "hand", lt);
  sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};
