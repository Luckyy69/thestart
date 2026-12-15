// OWNER: agent c (cast). BEAN + PAL for "Past": the ONE standing figure (bodyPts at the BODY CONTRACT sizes) built on the bones FINAL
// cast_bn_bean (itself the upside / stomach FINAL cast), repainted for this short.
//   BEAN: the nb head at HEAD_K (messy brown hair, red nose) + the cute cartoon eyes of cast_ps_eye (simple lids + 3 lashes, story blinkAt), a
//     LONG-SLEEVED TEAL HOODIE (a darker hood rim behind his neck, a kangaroo-pocket seam, a ribbed hem + cuffs, NO drawstrings) over a white
//     tee collar, navy jeans, white sneakers. Extras ON his card: THE EYE SHINE (hookAt.hit: a big round extra highlight + a tiny 4-point star
//     in his RIGHT eye (screen-left), the eye stays a flat glossy cartoon eye), THE MOUTHS this short adds (never the nb "grin": it has a
//     tongue): THE STUCK "CHEESE" SMILE of THE MEME (a wide toothy smile frozen half-way: a dark plum shape, a white top-teeth band, NO tongue,
//     no pink lower fill) and THE HAPPY GRIN (the same shape, open wider), and THE FOLLOW sign (the pink pill board on a short pole) in his
//     RIGHT fist (drawn behind the gripping hand: the hand always draws IN FRONT; the WHOLE sign scales about the grip, the poof too).
//   PAL: the SAME body kit (legs, the long-sleeved top, sleeveArm + the finger-level hand) in his own look: a LONG-SLEEVED MUSTARD SWEATER
//     (ribbed cuffs + hem, a crew neck), green trousers, white sneakers; his own round head (warm skin, CURLY DARK HAIR, the same cute eyes,
//     a little warm round nose, brows, the crew mouths of cast_ps_kit: never a tongue).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, rrect, cl01 } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { PS_PAL, FOLLOW_W as FOLLOW_WM, FOLLOW_H as FOLLOW_HM } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2, headShape, hairOn, crewMouth, CMouth } from "./cast_ps_kit";
import { cuteEye, EyeO } from "./cast_ps_eye";
import { drawPlate } from "./glyph";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: PS_PAL.hoodie, clothDk: PS_PAL.hoodieDk, cuff: PS_PAL.hoodieDk, pants: PS_PAL.jeans, pantsDk: PS_PAL.jeansDk,
  shoe: PS_PAL.sneaker, shoeDk: "#b8b4ac", sole: PS_PAL.sneakerSole };
export const PAL_LOOK: Look = { skin: PS_PAL.palSkin, cloth: PS_PAL.palSweater, clothDk: PS_PAL.palSweaterDk, cuff: PS_PAL.palSweaterDk, pants: PS_PAL.palPants,
  pantsDk: PS_PAL.palPantsDk, shoe: PS_PAL.sneaker, shoeDk: "#b8b4ac", sole: PS_PAL.sneakerSole };
type L2 = ReturnType<typeof standLeg2>;
export type Eyes = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
/** a held prop: its grip point on the card (units), the hand-axis angle (rad, 0 = fingers up), the pop scale k */
export type Held = { at: P2; an: number; k: number };
/** the mouths this short draws itself: "cheese" = THE STUCK SMILE (k = how far open), "grin" = the happy open grin */
export type MyMouth = { kind: "cheese" | "grin" | "stuck"; k: number; asym?: number };
export type PsBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headTilt: number; headDy: number; headDx: number;
  /** his eyes: R = his RIGHT (screen-left), L = his LEFT (screen-right) */ eyes: Eyes;
  /** the FOLLOW sign in his RIGHT fist: the board centre offset from the grip (units); sc = THE POOF's uniform shrink about the grip */ follow?: Held & { board: P2; sc: number };
  /** THE EYE SHINE in his RIGHT eye (screen-left) 0..1 ("hits") */ shine: number;
  /** a mouth drawn here instead of the nb one */ my?: MyMouth;
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<PsBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

// ---------------- THE FOLLOW SIGN (card units) ----------------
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
    drawPlate(p.g, "FOLLOW", b[0], b[1], FOLLOW_W, FOLLOW_H, PS_PAL.follow, PS_PAL.followText);
  }, s);
};

// ---------------- THE MOUTHS (head units, a = B_A; never a tongue, never a pink lower fill) ----------------
const MOUTH_C = "#5a1424";
/** "cheese" (k 0..1: a closed wide smile -> a toothy smile) / "grin" (a big happy open grin): a dark plum shape + a white TOP teeth band */
export const myMouth = (p: Pen, M: MyMouth) => {
  const my = 0.45 * B_A, k = cl01(M.k), as = M.asym ?? 0;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (M.kind === "stuck") {
    // (QA fix B1) THE FROZEN MID-WORD MOUTH: a small lopsided half-open "uh-" (one corner up), a white top-teeth sliver, no tongue
    const cy = my, w = 17 + 3 * k, lo = 8 + 12 * k;
    local(p, 2, cy, -0.18, () => {
      const m = [...thru([-w, -2], [0, -6], [w, -4], 10), ...thru([w, -4], [w * 0.2, lo], [-w, -2], 12).slice(1)];
      p.poly(m, MOUTH_C, 0);
      p.clip(m, () => p.poly(rrect(-w - 4, -12, w + 4, -1, 2), WHITE, 0));
      p.poly(m, null, 5);
    });
    return;
  }
  if (M.kind === "cheese") {
    // wide + a touch stiff: corners pulled UP, the bottom lip a flat-ish curve (a polite frozen "cheese")
    const w = 30 + 6 * k, cy = my - 4, lo = 6 + 16 * k;
    const top = thru([-w, cy - 4 - as * 3], [0, cy + 2], [w, cy - 4 + as * 3], 12), bot = thru([w, cy - 4 + as * 3], [0, cy + lo], [-w, cy - 4 - as * 3], 12);
    if (k < 0.08) { p.stroke(thru([-w, cy - 4], [0, cy + 9], [w, cy - 4], 12), 7, INK); }
    else {
      const m = [...top, ...bot.slice(1)];
      p.poly(m, MOUTH_C, 0);
      p.clip(m, () => { p.poly(rrect(-w - 4, cy - 12, w + 4, cy + 3 + 7 * k, 3), WHITE, 0); p.stroke([[-w * 0.5, cy + 1], [-w * 0.5, cy + 2 + 7 * k]], 2, rgba(INK, 0.18)); p.stroke([[w * 0.5, cy + 1], [w * 0.5, cy + 2 + 7 * k]], 2, rgba(INK, 0.18)); });
      p.poly(m, null, 5);
    }
    for (const sd of [-1, 1]) p.arc(sd * (w + 3), cy - 4 + sd * as * 3, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
  } else {
    const w = 30, cy = my - 2, lo = 10 + 18 * k;
    const m = [...thru([-w, cy - 3], [0, cy + 2], [w, cy - 3], 12), ...thru([w, cy - 3], [0, cy + lo + 4], [-w, cy - 3], 14).slice(1)];
    p.poly(m, MOUTH_C, 0);
    p.clip(m, () => p.poly(rrect(-w - 4, cy - 10, w + 4, cy + 7, 3), WHITE, 0));
    p.poly(m, null, 5);
    for (const sd of [-1, 1]) p.arc(sd * (w + 3), cy - 3, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
  }
};

// ---------------- THE HOODIE ----------------
const hoodieFront = (q: Pen) => {
  q.stroke(thru([-0.62 * TORSO_RX, 0.78 * TORSO_RY], [-0.5 * TORSO_RX, 0.3 * TORSO_RY], [-0.36 * TORSO_RX, 0.16 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.stroke([[-0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.36 * TORSO_RX, 0.16 * TORSO_RY]], 3.4, rgba(INK, 0.5));
  q.stroke(thru([0.36 * TORSO_RX, 0.16 * TORSO_RY], [0.5 * TORSO_RX, 0.3 * TORSO_RY], [0.62 * TORSO_RX, 0.78 * TORSO_RY], 8), 3.4, rgba(INK, 0.5));
  q.poly([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], PS_PAL.hoodieDk, 0);
  for (let i = -8; i <= 8; i++) q.stroke([[i * 0.15 * TORSO_RX, 0.84 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
};
/** the brows (head units): [inner, outer] dy (- = up), asym lifts the screen-left brow */
const brows = (p: Pen, bi: number, bo: number, as: number, hair: string) => {
  for (const sd of [-1, 1]) {
    const lift = sd < 0 ? -as : 0, y0 = EYE_Y - 44 + lift, xi = sd * EYE_X * 0.45, xo = sd * EYE_X * 1.45;
    const pts = thru([xi, y0 + bi * 0.9], [sd * EYE_X * 0.95, y0 - 7 + 0.5 * (bi + bo)], [xo, y0 + 4 + bo * 0.9], 8);
    p.stroke(pts, 15, "#e8c0a0"); p.stroke(pts, 11, hair);
  }
};
/** THE EYE SHINE ("hits": the light arrives): a big round extra highlight + a tiny 4-point star glint, on the eye (flat + cute) */
const eyeShine = (p: Pen, cx: number, cy: number, k: number, look: P2) => {
  if (k < 0.02) return;
  const x = cx + look[0] * 6, y = cy + look[1] * 6;
  p.g.save(); p.g.globalAlpha *= cl01(k * 1.5);
  p.dot(x + 6, y - 10, 7.5 * k + 2, rgba(WHITE, 0.98));
  p.dot(x - 7, y + 9, 3.6, rgba(WHITE, 0.9));
  p.g.restore();
};

export const psBean = (p: Pen, s: PsBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  drawLegs(p, s.legR, s.legL, L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  // THE HOOD: a soft darker rim lying behind his neck + shoulders
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const hd = [...thru([-0.17 * UM, -TORSO_RY + 0.03 * UM], [0, -TORSO_RY - 0.07 * UM], [0.17 * UM, -TORSO_RY + 0.03 * UM], 12), ...thru([0.1 * UM, -TORSO_RY + 0.05 * UM], [0, -TORSO_RY + 0.0 * UM], [-0.1 * UM, -TORSO_RY + 0.05 * UM], 8)];
    p.poly(hd, PS_PAL.hoodieDk, 4.4);
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, rib: false, neck: false, extra: hoodieFront });
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tee = [...thru([-0.075 * UM, -TORSO_RY + 0.005 * UM], [0, -TORSO_RY + 0.06 * UM], [0.075 * UM, -TORSO_RY + 0.005 * UM], 10), ...thru([0.05 * UM, -TORSO_RY - 0.01 * UM], [0, -TORSO_RY + 0.03 * UM], [-0.05 * UM, -TORSO_RY - 0.01 * UM], 8)];
    p.poly(tee, PS_PAL.tee, 3.4);
    const nb = [...thru([-0.11 * UM, -TORSO_RY + 0.01 * UM], [0, -TORSO_RY + 0.085 * UM], [0.11 * UM, -TORSO_RY + 0.01 * UM], 10), ...thru([0.08 * UM, -TORSO_RY + 0.0 * UM], [0, -TORSO_RY + 0.06 * UM], [-0.08 * UM, -TORSO_RY + 0.0 * UM], 8)];
    p.poly(nb, PS_PAL.hoodieDk, 3.4);
  });
  if (s.my) s.head.mouthS = 0.001;
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
    eyeShine(p, -EYE_X, EYE_Y, s.shine * (1 - (s.eyes.R.lid ?? 0)), s.eyes.R.look ?? [0, 0]);
    const [bi, bo] = s.head.brow;
    brows(p, bi, bo, s.head.browAsym ?? 0, "#3a1e10");
    if (s.my) myMouth(p, s.my);
  }, HEAD_K);
  // the sleeves, then the held props, then the HANDS in front
  sleeveArm(p, s.armR, L, "arm", lt);
  sleeveArm(p, s.armL, L, "arm", lt);
  if (s.follow && s.follow.k > 0.005) drawFollow(p, s.follow);
  sleeveArm(p, s.armR, L, "hand", lt);
  sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};

// ======================================================================================================================
// PAL
// ======================================================================================================================
export type PalS = {
  light: number; pelvis: P2; lean: number; legR: L2; legL: L2; armR: ArmS; armL: ArmS;
  headTilt: number; headDx: number; headDy: number;
  eyes: Omit<EyeO, "sd" | "skin">;
  /** brows [inner, outer] dy (- = up) */ brow: [number, number];
  mouth: CMouth | "cheese" | "grin"; mk: number; blush: number;
};
/** the sweater's front: a soft cable-knit hint (two short vertical rib rows) + the ribbed hem */
const sweaterFront = (q: Pen) => {
  for (const x of [-0.32, 0.32]) q.stroke(thru([x * TORSO_RX, -0.55 * TORSO_RY], [x * TORSO_RX * 1.05, 0.1 * TORSO_RY], [x * TORSO_RX, 0.75 * TORSO_RY], 8), 2.4, rgba(INK, 0.22));
  q.poly([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 1.25 * TORSO_RY], [-1.3 * TORSO_RX, 1.25 * TORSO_RY]], PS_PAL.palSweaterDk, 0);
  for (let i = -8; i <= 8; i++) q.stroke([[i * 0.15 * TORSO_RX, 0.84 * TORSO_RY], [i * 0.15 * TORSO_RX, 1.12 * TORSO_RY]], 1.6, rgba(INK, 0.25));
  q.stroke([[-1.3 * TORSO_RX, 0.8 * TORSO_RY], [1.3 * TORSO_RX, 0.8 * TORSO_RY]], 2.6, rgba(INK, 0.4));
};
export const palHC = (s: Pick<PalS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy + 0.01 * UM]; };
export const psPal = (p: Pen, s: PalS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = PAL_LOOK, lt = s.light, hc = palHC(s), skin = PS_PAL.palSkin;
  drawLegs(p, s.legR, s.legL, L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], PS_PAL.palSkinDk, 4.5));
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.1, seed: 47, rib: false, neck: true, extra: sweaterFront });
  local(p, hc[0], hc[1], s.headTilt, () => {
    const a = B_A;
    headShape(p, a, skin, lt, 23, true);
    // rosy cheeks
    for (const sd of [-1, 1]) p.ell(sd * 0.55 * a, 0.3 * a, 0.17 * a, 0.1 * a, rgba(PS_PAL.cheek, 0.35 + 0.35 * s.blush), 0);
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes, sd: -1, skin, iris: "#3a2214" });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes, sd: 1, skin, iris: "#3a2214" });
    // a little warm round nose
    p.ell(0, 0.17 * a, 0.13 * a, 0.11 * a, mul(skin, [0.93, 0.8, 0.76]), 4);
    p.ell(-0.04 * a, 0.13 * a, 0.04 * a, 0.03 * a, rgba(WHITE, 0.6), 0);
    brows(p, s.brow[0], s.brow[1], 0, PS_PAL.palHair);
    if (s.mouth === "cheese" || s.mouth === "grin") myMouth(p, { kind: s.mouth, k: s.mk });
    else crewMouth(p, s.mouth, 0, 0.42 * a, a / 50, 1);
    hairOn(p, "curly", PS_PAL.palHair, a);
  }, HEAD_K);
  sleeveArm(p, s.armL, L, "all", lt);
  sleeveArm(p, s.armR, L, "all", lt);
  p.ol = olS;
};
