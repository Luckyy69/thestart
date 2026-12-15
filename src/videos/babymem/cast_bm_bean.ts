// OWNER: agent c (cast). BEAN for "Baby Memory" (built on the stomach FINAL cast_sm_bean): the ONE figure (bodyPts at the BODY CONTRACT
// sizes, the nb head at HEAD_K) STANDING on the lawn, repainted: a LONG-SLEEVED MUSTARD CARDIGAN (open front over a white tee, two buttons,
// ribbed hem + cuffs) , teal trousers, white sneakers. HIS EYES are the cute cartoon eyes of cast_bm_eye (simple lids + 3 lashes, story
// blinkAt; the squint = the lower lids up a touch). HIS HELD PROPS are drawn HERE, behind the gripping hand (the hand always draws IN FRONT):
// THE BABY POLAROID (cast_bm_photo: photo-baby in his romper, waving in the meme) standing on his LEFT fist (the fist on its blank bottom
// margin: never over the picture), THE FOLLOW sign (a pink pill board on a short pole) in his RIGHT fist (the pole at chest height, the board
// above his hair, screen-left). Every held prop scales uniformly about its grip. THE MEME: the chin tuck (headDy + a double-chin arc + the
// collar over the neck) + ONE brow up (browR: his LEFT = screen-right).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { BM_PAL, PHOTO_W } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2 } from "./cast_bm_kit";
import { cuteEye, EyeO } from "./cast_bm_eye";
import { drawPlate } from "./glyph";
import { drawBabyPhoto } from "./cast_bm_photo";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: BM_PAL.cardigan, clothDk: BM_PAL.cardiganDk, cuff: BM_PAL.cardiganDk, pants: BM_PAL.trousers, pantsDk: BM_PAL.trousersDk,
  shoe: BM_PAL.sneaker, shoeDk: "#b8b4ac", sole: BM_PAL.sneakerSole };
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
  /** THE BABY POLAROID on his LEFT fist: its centre (units), width (units), tilt, turn (0.6 = 3/4 .. 1 = flat to the lens), wave (0..1),
   *  wavePh (frames) */ photo?: { c: P2; w: number; an: number; k: number; turn: number; wave: number; wavePh: number };
  /** THE MEME: chin tuck 0..1 (the double chin) + his LEFT brow (screen-right) lift (units, + = up) */ tuck?: number; browR?: number;
  /** the FOLLOW sign in his RIGHT fist: the board centre offset from the grip (units); sc = THE POOF's uniform shrink about the grip */ follow?: Held & { board: P2; sc: number };
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<SmBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

// ---------------- THE HELD PROPS (card units) ----------------
/** THE POLAROID's width (units): story PHOTO_W (0.2 m; the frame 1.2 x as tall) */
export const PHOTO_WU = PHOTO_W * UM;
export const drawHeldPhoto = (p: Pen, B: NonNullable<SmBeanS["photo"]>) => {
  local(p, B.c[0], B.c[1], B.an, () => drawBabyPhoto(p.g, 0, 0, B.w, B.turn, B.wave, B.wavePh), B.k);
};
export const FOLLOW_W = 0.78 * UM, FOLLOW_H = 0.32 * UM;
/** the FOLLOW board's scale (0..1.08) for the sign value k: the POLE grows first (k 0..0.5), then the board pops at the pole top (scaled
 *  about its bottom edge at the pole), so it never passes over his face (rightear QA A2) */
export const followBoardK = (k: number) => (k >= 1 ? k : Math.max(0, (k - 0.5) / 0.5));
/** THE FOLLOW sign: a white pole straight up from the fist to a big pink pill board (drawPlate) whose bottom sits above his hair */
export const drawFollow = (p: Pen, H: Held & { board: P2; sc: number }) => {
  // THE POOF (sc 1 -> 0; QA A1): the WHOLE sign (pole + board) shrinks UNIFORMLY about ONE pivot, the board centre (above his hair: it never
  // travels across his face), under the puffs; the pole is gone outright once the poof starts (sc < 0.9): no stub is ever left in the fist
  // entry (k 0..1): the WHOLE sign (pole + board) grows uniformly about the board centre (above his hair), never a bare pole in the fist
  const kin = H.k >= 1 ? 1 : Math.min(1, Math.max(0, H.k) / 0.6), kinE = 1 - (1 - kin) * (1 - kin);
  const sc = Math.max(0, H.sc) * kinE;
  if (sc < 0.01) return;
  const b = H.board, k = H.k, bs = k >= 1 ? k : 1, ay = b[1] + FOLLOW_H / 2, pk = 1;
  const pv: P2 = [H.at[0] + b[0], H.at[1] + b[1]];
  local(p, pv[0], pv[1], 0, () => local(p, -b[0], -b[1], 0, () => {
    if (Math.max(0, H.sc) > 0.9) {
      const top: P2 = [0, 0.06 * UM + (ay + 0.03 * UM - 0.06 * UM) * pk];
      p.stroke([[0, 0.06 * UM], top], 0.04 * UM + 9, INK); p.stroke([[0, 0.06 * UM], top], 0.04 * UM, "#f8f6f0");
      if (pk > 0.6) p.stroke([[-0.008 * UM, 0.04 * UM], [top[0] - 0.008 * UM, top[1]]], 3, rgba("#ffffff", 0.8));
    }
    if (bs > 0.01) local(p, 0, ay, 0, () => local(p, b[0], -FOLLOW_H / 2, 0, () => drawPlate(p.g, "FOLLOW", 0, 0, FOLLOW_W, FOLLOW_H, BM_PAL.follow, BM_PAL.followText)), bs);
  }), sc);
};

// ---------------- THE CARDIGAN ----------------
/** the open front: a white tee panel down the middle (a soft V at the top), the two cardigan edges with their button band, TWO buttons, the
 *  ribbed hem band, two little patch pockets */
const cardiganFront = (q: Pen) => {
  const tee: P2[] = [[-0.2 * TORSO_RX, -1.2 * TORSO_RY], [0.2 * TORSO_RX, -1.2 * TORSO_RY], [0.3 * TORSO_RX, 1.3 * TORSO_RY], [-0.3 * TORSO_RX, 1.3 * TORSO_RY]];
  q.poly(tee, BM_PAL.tee, 0);
  q.poly(tee.map(([x, y]) => [x * 0.6, y] as P2), rgba("#e8eef8", 0.35), 0);
  for (const sd of [-1, 1]) {
    const e = thru([sd * 0.22 * TORSO_RX, -1.1 * TORSO_RY], [sd * 0.24 * TORSO_RX, 0], [sd * 0.3 * TORSO_RX, 1.3 * TORSO_RY], 10);
    q.stroke(e, 0.05 * UM, BM_PAL.cardiganDk); q.stroke(e.map(([x, y]) => [x - sd * 0.025 * UM, y] as P2), 3.4, rgba(INK, 0.65)); q.stroke(e.map(([x, y]) => [x + sd * 0.025 * UM, y] as P2), 2.4, rgba(INK, 0.3));
    q.poly(rrect(sd * 0.42 * TORSO_RX - 0.06 * UM, 0.28 * TORSO_RY, sd * 0.42 * TORSO_RX + 0.06 * UM, 0.62 * TORSO_RY, 8), BM_PAL.cardiganDk, 3);
  }
  for (const y of [-0.15, 0.25]) { q.ell(0.24 * TORSO_RX, y * TORSO_RY, 0.017 * UM, 0.017 * UM, "#8a5a2a", 2.6); q.ell(0.24 * TORSO_RX - 0.005 * UM, y * TORSO_RY - 0.005 * UM, 0.005 * UM, 0.005 * UM, rgba(WHITE, 0.6), 0); }
  q.poly([[-1.3 * TORSO_RX, 0.82 * TORSO_RY], [1.3 * TORSO_RX, 0.82 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], BM_PAL.cardiganDk, 0);
  for (let i = -8; i <= 8; i++) q.stroke([[i * 0.15 * TORSO_RX, 0.86 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.82 * TORSO_RY], [1.3 * TORSO_RX, 0.82 * TORSO_RY]], 2.6, rgba(INK, 0.4));
};

export const smBean = (p: Pen, s: SmBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  if (s.legs) {
    drawLegs(p, s.legR, s.legL, L);
    local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  }
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, rib: false, neck: false, extra: cardiganFront });
  // the neckline: the white tee's crew collar + the cardigan's ribbed V edges rising to the back of the neck
  const collar = (front: boolean) => local(p, B.torso[0], B.torso[1], s.lean, () => {
    if (!front) {
      const tee = [...thru([-0.075 * UM, -TORSO_RY + 0.005 * UM], [0, -TORSO_RY + 0.06 * UM], [0.075 * UM, -TORSO_RY + 0.005 * UM], 10), ...thru([0.05 * UM, -TORSO_RY - 0.01 * UM], [0, -TORSO_RY + 0.03 * UM], [-0.05 * UM, -TORSO_RY - 0.01 * UM], 8)];
      p.poly(tee, BM_PAL.tee, 3.4);
    }
    for (const sd of [-1, 1]) {
      const band = [...thru([sd * 0.05 * UM, -TORSO_RY - 0.015 * UM], [sd * 0.1 * UM, -TORSO_RY + 0.02 * UM], [sd * 0.065 * UM, -TORSO_RY + 0.16 * UM], 8), ...thru([sd * 0.035 * UM, -TORSO_RY + 0.15 * UM], [sd * 0.06 * UM, -TORSO_RY + 0.03 * UM], [sd * 0.02 * UM, -TORSO_RY + 0.0 * UM], 8)];
      p.poly(band, BM_PAL.cardiganDk, 3.4);
    }
  });
  collar(false);
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
    // HIS BROWS (over the hair fringe so they always read): h.brow [inner, outer] dy (- = up), browAsym lifts the screen-left brow
    const [bi, bo] = s.head.brow, as = s.head.browAsym ?? 0;
    for (const sd of [-1, 1]) {
      const lift = sd < 0 ? -as : -(s.browR ?? 0), y0 = EYE_Y - 44 + lift, xi = sd * EYE_X * 0.45, xo = sd * EYE_X * 1.45;
      const pts = thru([xi, y0 + bi * 0.9], [sd * EYE_X * 0.95, y0 - 7 + 0.5 * (bi + bo)], [xo, y0 + 4 + bo * 0.9], 8);
      p.stroke(pts, 15, "#e8c0a0"); p.stroke(pts, 11, "#3a1e10");
    }
    // THE CHIN TUCK: a soft double-chin crescent under the jaw (skin, inked along its lower edge)
    const tk = s.tuck ?? 0;
    if (tk > 0.01) {
      const y0 = 0.9 * 114, dy = 0.16 * 114 * tk, hw = 0.42 * 114;
      const cr = [...thru([-hw, y0 - 4], [0, y0 + dy], [hw, y0 - 4], 12), ...thru([hw * 0.8, y0 - 8], [0, y0 + dy * 0.35], [-hw * 0.8, y0 - 8], 10)];
      p.poly(cr, SKIN_B, 0);
      p.stroke(thru([-hw * 0.9, y0 - 2], [0, y0 + dy], [hw * 0.9, y0 - 2], 12), 4.4 * Math.min(1, tk * 2), INK);
      p.stroke(thru([-hw * 0.45, y0 + dy * 0.2], [0, y0 + dy * 0.5], [hw * 0.45, y0 + dy * 0.2], 8), 3, rgba(INK, 0.35 * tk));
    }
  }, HEAD_K);
  // the sleeves, then the held props, then the HANDS in front
  sleeveArm(p, s.armR, L, "arm", lt);
  if (!s.backL) sleeveArm(p, s.armL, L, "arm", lt);
  if (s.follow && s.follow.k > 0.005) drawFollow(p, s.follow);
  if (s.photo && s.photo.k > 0.005) drawHeldPhoto(p, s.photo);
  sleeveArm(p, s.armR, L, "hand", lt);
  if (!s.backL) sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};
