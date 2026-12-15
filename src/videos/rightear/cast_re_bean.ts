// OWNER: agent c (cast). BEAN for "Right Ear": the ONE figure (bodyPts at the BODY CONTRACT sizes, the nb head at HEAD_K) STANDING on the
// pavement (built on the blink FINAL cast_bl_bean), repainted: a LONG-SLEEVED TEAL BOMBER jacket (ribbed dark collar, hem + cuffs, a zip
// either side of the open front) over a WHITE TEE, navy jeans, white sneakers. HIS EYES are the cute cartoon eyes of cast_re_eye (simple lids
// + 3 lashes, story blinkAt). HIS HELD PROPS are drawn HERE, behind the gripping hand (the hand always draws IN FRONT): the PHONE (a rounded
// navy phone, the screen a battery glyph) in his RIGHT fist, THE CHARGER (glyph drawCharger, no cable) in his LEFT fist, THE FOLLOW sign (a
// pink pill board on a short pole) in his RIGHT fist (the pole at chest height, the board beside his head SCREEN-LEFT). Every held prop scales
// uniformly about its grip.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, mixP } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { RE_PAL } from "./story";
import { UM, ArmS, palmOf } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2 } from "./cast_re_kit";
import { cuteEye, EyeO } from "./cast_re_eye";
import { drawBattery, drawCharger, drawPlate } from "./glyph";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: RE_PAL.jacket, clothDk: RE_PAL.jacketDk, cuff: RE_PAL.jacketDk, pants: RE_PAL.jeans, pantsDk: RE_PAL.jeansDk,
  shoe: RE_PAL.sneaker, shoeDk: "#b8b4ac", sole: RE_PAL.sneakerSole };
type L2 = ReturnType<typeof standLeg2>;
export type Eyes = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
/** a held prop: its grip point on the card (units), the hand-axis angle (rad, 0 = fingers up), the pop scale k */
export type Held = { at: P2; an: number; k: number };
export type ReBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headTilt: number; headDy: number; headDx: number;
  /** his eyes: R = his RIGHT (screen-left), L = his LEFT (screen-right) */ eyes: Eyes;
  /** the phone in his RIGHT fist (battery 0..1, charging) */ phone?: Held & { batt: number; chg: boolean };
  /** the charger in his LEFT fist */ charger?: Held;
  /** the FOLLOW sign in his RIGHT fist: the board centre offset from the grip (units) */ follow?: Held & { board: P2 };
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<ReBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

// ---------------- THE HELD PROPS (card units) ----------------
export const PHONE_W = 0.078 * UM, PHONE_H = 0.15 * UM, CHG_S = 0.085 * UM;
/** the phone: a rounded navy slab standing up out of the fist (its lower third inside the fist), the screen = the battery glyph */
export const drawPhone = (p: Pen, H: Held & { batt: number; chg: boolean }) => {
  local(p, H.at[0], H.at[1], H.an, () => {
    const g = p.g, w = PHONE_W, h = PHONE_H, cy = -h * 0.26;
    const r = (x0: number, y0: number, x1: number, y1: number, rr: number): P2[] => {
      const o: P2[] = [];
      const c: [number, number, number, number][] = [[x1 - rr, y0 + rr, -90, 0], [x1 - rr, y1 - rr, 0, 90], [x0 + rr, y1 - rr, 90, 180], [x0 + rr, y0 + rr, 180, 270]];
      for (const [cx, cyy, a0, a1] of c) for (let i = 0; i <= 5; i++) { const a = ((a0 + ((a1 - a0) * i) / 5) * Math.PI) / 180; o.push([cx + Math.cos(a) * rr, cyy + Math.sin(a) * rr]); }
      return o;
    };
    p.poly(r(-w / 2, cy - h / 2, w / 2, cy + h / 2, w * 0.2), RE_PAL.phone, 4.5);
    p.poly(r(-w / 2 + 6, cy - h / 2 + 9, w / 2 - 6, cy + h / 2 - 12, w * 0.12), RE_PAL.phoneScreen, 0);
    drawBattery(g, 0, cy - h * 0.06, w * 0.62, w * 0.3, H.batt, H.chg);
    p.stroke([[-w * 0.12, cy - h / 2 + 5], [w * 0.12, cy - h / 2 + 5]], 3, rgba("#8aa0d0", 0.9));
  }, H.k);
};
/** the charger brick (glyph): centred a touch above the fist (the fingers wrap its lower half) */
export const drawHeldCharger = (p: Pen, H: Held) => {
  local(p, H.at[0], H.at[1], H.an, () => drawCharger(p.g, 0, -CHG_S * 0.28, CHG_S), H.k);
};
export const FOLLOW_W = 1.2 * UM, FOLLOW_H = 0.38 * UM;
/** QA fix A2: the FOLLOW board's scale (0..1.08) for the sign value k: the POLE grows first (k 0..0.5), then the board pops at the pole top
 *  (scaled about its bottom edge at the pole), so it never passes over his face */
export const followBoardK = (k: number) => (k >= 1 ? k : Math.max(0, (k - 0.5) / 0.5));
/** THE FOLLOW sign: a white pole straight up from the fist to a big pink pill board (drawPlate) whose bottom sits above his hair; the
 *  board hangs off the pole toward his head side (a flag-sign), never over his face */
export const drawFollow = (p: Pen, H: Held & { board: P2 }) => {
  local(p, H.at[0], H.at[1], 0, () => {
    const b = H.board, k = H.k, bs = followBoardK(k), ay = b[1] + FOLLOW_H / 2, pk = Math.min(1, k / 0.5);
    const top: P2 = [0, 0.06 * UM + (ay + 0.03 * UM - 0.06 * UM) * pk];
    p.stroke([[0, 0.06 * UM], top], 0.04 * UM + 9, INK); p.stroke([[0, 0.06 * UM], top], 0.04 * UM, RE_PAL.pole);
    p.stroke([[-0.008 * UM, 0.04 * UM], [top[0] - 0.008 * UM, top[1]]], 3, rgba("#ffffff", 0.8));
    if (bs > 0.01) local(p, 0, ay, 0, () => drawPlate(p.g, "FOLLOW", b[0], -FOLLOW_H / 2, FOLLOW_W, FOLLOW_H, RE_PAL.follow, RE_PAL.followText), bs);
  });
};

// ---------------- THE BOMBER ----------------
const bomberFront = (q: Pen) => {
  // the open front: the white tee in a V-ish strip, the two zip edges, the ribbed hem band
  q.poly([[-0.22 * TORSO_RX, -1.2 * TORSO_RY], [0.22 * TORSO_RX, -1.2 * TORSO_RY], [0.3 * TORSO_RX, 1.3 * TORSO_RY], [-0.3 * TORSO_RX, 1.3 * TORSO_RY]], RE_PAL.tee, 3.4);
  for (const sd of [-1, 1]) q.stroke([[sd * 0.24 * TORSO_RX, -1.0 * TORSO_RY], [sd * 0.31 * TORSO_RX, 0.82 * TORSO_RY]], 4, rgba("#d8dce0", 0.9));
  q.poly([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [-0.3 * TORSO_RX, 0.8 * TORSO_RY], [-0.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], RE_PAL.jacketDk, 0);
  q.poly([[1.3 * TORSO_RX, 0.8 * TORSO_RY], [0.3 * TORSO_RX, 0.8 * TORSO_RY], [0.3 * TORSO_RX, 1.25 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY]], RE_PAL.jacketDk, 0);
  for (let i = -8; i <= 8; i++) if (Math.abs(i) > 1) q.stroke([[i * 0.15 * TORSO_RX, 0.84 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
  // a little sleeve-pocket stripe (bomber detail) on his left chest
  q.poly([[0.42 * TORSO_RX, -0.42 * TORSO_RY], [0.66 * TORSO_RX, -0.46 * TORSO_RY], [0.68 * TORSO_RX, -0.32 * TORSO_RY], [0.44 * TORSO_RX, -0.28 * TORSO_RY]], RE_PAL.jacketDk, 2.4);
};

export const reBean = (p: Pen, s: ReBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  drawLegs(p, s.legR, s.legL, L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, rib: false, neck: false, extra: bomberFront });
  // the ribbed bomber COLLAR (a dark band round the neck)
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const nb = [...thru([-0.13 * UM, -TORSO_RY + 0.01 * UM], [0, -TORSO_RY + 0.075 * UM], [0.13 * UM, -TORSO_RY + 0.01 * UM], 10), ...thru([0.09 * UM, -TORSO_RY - 0.02 * UM], [0, -TORSO_RY + 0.03 * UM], [-0.09 * UM, -TORSO_RY - 0.02 * UM], 8)];
    p.poly(nb, RE_PAL.jacketDk, 3.6);
  });
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
    // HIS BROWS (drawn over the hair fringe so they always read: THE MEME's wiggle): h.brow [inner, outer] dy (- = up), browAsym lifts the
    // screen-left brow
    const [bi, bo] = s.head.brow, as = s.head.browAsym ?? 0;
    for (const sd of [-1, 1]) {
      const lift = sd < 0 ? -as : 0, y0 = EYE_Y - 44 + lift, xi = sd * EYE_X * 0.45, xo = sd * EYE_X * 1.45;
      const pts = thru([xi, y0 + bi * 0.9], [sd * EYE_X * 0.95, y0 - 7 + 0.5 * (bi + bo)], [xo, y0 + 4 + bo * 0.9], 8);
      p.stroke(pts, 15, "#e8c0a0"); p.stroke(pts, 11, "#3a1e10");
    }
  }, HEAD_K);
  // the sleeves, then the held props, then the HANDS in front
  sleeveArm(p, s.armR, L, "arm", lt);
  sleeveArm(p, s.armL, L, "arm", lt);
  if (s.follow && s.follow.k > 0.005) drawFollow(p, s.follow);
  if (s.phone && s.phone.k > 0.005) drawPhone(p, s.phone);
  if (s.charger && s.charger.k > 0.005) drawHeldCharger(p, s.charger);
  sleeveArm(p, s.armR, L, "hand", lt);
  sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
  void mixP; void palmOf;
};
