// OWNER: agent c (cast). BEAN for "Someone Staring": the ONE figure (the name / itch bean skeleton: bodyPts at the BODY CONTRACT sizes, the nb
// head at HEAD_K) SEATED at his café table, repainted: a CORAL long-sleeved JUMPER (crew rib, hem rib, ribbed cuffs at the wrists: every arm is
// a sleeve to the wrist, cast_st_kit sleeveArm), cream CHINOS, brown BOOTS (the 3D seated legs under the table). Extras drawn ON his card (they
// can never drift off him): THE MUG (white, a blue band, coffee, no logo) between his hands (the hands draw IN FRONT of it), THE FOLLOW sign in
// his LEFT fist (board SCREEN-RIGHT of his head, never across his face), THE TURN (the torso squashes toward the side he turns to + the head
// yaws on its sphere: a real 3/4 swivel, never a flat card flip) and the SPIN SMEAR (two soft ghost silhouettes of his head on the TRAILING
// side, drawn UNDER him: never across his face).
import { Pen, INK, blobPts, headBlob, mul } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, letter, mixP } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS } from "./cast_nb";
import { ST_PAL } from "./story";
import { UM, ArmS } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, projLeg, SLEEVE_W } from "./cast_st_kit";
import { INKS } from "./cast_kit";
import { INK_W } from "./cast_rl_limb";

/** (QA fix A1) BEAN's sleeved arm: the UPPER ARM (shoulder -> elbow) as one tube, then the bent FOREARM (elbow -> wrist) as its own inked tube
 *  drawn IN FRONT of it (a visible coral forearm all the way to the hand), and a SHORT ribbed cuff band right at the wrist (along the forearm,
 *  never a long bar). Short, bent, sleeved: no floating cuff, no stick. */
const beanArm = (p: Pen, A: ArmS, L: Look) => {
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]], g = p.g;
  g.lineCap = "round"; g.lineJoin = "round";
  const cw = SLEEVE_W / INKS.k, fw = cw * 0.86;
  // the upper arm (slightly tapered toward the elbow)
  const up: P2[] = [S, E];
  p.stroke(up, cw + 2 * INK_W, INK); p.stroke(up, cw, L.cloth); p.stroke(up, cw, rgba(L.clothDk, 0.34));
  p.stroke(up.map(([x, y]) => [x + 3, y + 0.3 * cw] as P2), cw * 0.25, rgba(L.clothDk, 0.3));
  // the forearm (in front): elbow -> just short of the wrist
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, ud: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-ud[1], ud[0]];
  const cl = Math.min(0.32 * cw, 0.3 * dl), c0: P2 = [W[0] - ud[0] * cl, W[1] - ud[1] * cl];
  const fo: P2[] = [E, c0];
  p.stroke(fo, fw + 2 * INK_W, INK); p.stroke(fo, fw, L.cloth);
  p.stroke(fo.map(([x, y]) => [x - n[0] * fw * 0.28, y - n[1] * fw * 0.28] as P2), fw * 0.16, rgba("#fff0d8", 0.18));
  // the elbow crease
  const ce: P2 = [E[0] + ud[0] * fw * 0.35, E[1] + ud[1] * fw * 0.35];
  p.stroke([[ce[0] + n[0] * fw * 0.2, ce[1] + n[1] * fw * 0.2], [ce[0] - n[0] * fw * 0.05, ce[1] - n[1] * fw * 0.05]], 3, rgba(L.clothDk, 0.7));
  // THE CUFF: a short band ALONG the forearm, the sleeve's own width (+ a hair), right at the wrist
  const hw = fw * 0.52, c1: P2 = [W[0] + ud[0] * 2, W[1] + ud[1] * 2];
  const cf: P2[] = [[c0[0] + n[0] * hw, c0[1] + n[1] * hw], [c1[0] + n[0] * hw, c1[1] + n[1] * hw], [c1[0] - n[0] * hw, c1[1] - n[1] * hw], [c0[0] - n[0] * hw, c0[1] - n[1] * hw]];
  p.poly(cf, L.cuff, 4);
  p.clip(cf, () => { for (const u of [0.33, 0.66]) { const c = mixP(c0, c1, u); p.stroke([[c[0] + n[0] * hw, c[1] + n[1] * hw], [c[0] - n[0] * hw, c[1] - n[1] * hw]], 1.8, rgba(INK, 0.2)); } });
};

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: ST_PAL.jumper, clothDk: ST_PAL.jumperDk, cuff: ST_PAL.cuff, pants: ST_PAL.chinos, pantsDk: "#c8b48e", shoe: ST_PAL.boot, shoeDk: "#4a2a1a", sole: "#3a2418" };
type L2 = ReturnType<typeof projLeg>;
export type StBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  /** THE TURN: the torso's horizontal squash (1 = square to the lens) + its shift (units) toward the turn */
  sx: number; tx: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headYaw: number; headTilt: number; headDy: number; headDx: number;
  /** THE MUG: centre (units), perspective scale, roll (rad) */
  mug: { c: P2; k: number; rot: number };
  /** THE FOLLOW sign about his LEFT fist: grip (units) + scale k (0 = gone) */
  sign?: { grip: P2; k: number; pv?: number };
  /** THE SPIN SMEAR: ghost heads offset dx (units), alpha */
  ghosts?: [number, number][];
};

// ---------------- THE MUG (white, a blue band, coffee seen from above; the handle on his LEFT = screen-right) ----------------
export const MUG_W = 0.095 * UM, MUG_H = 0.1 * UM;
export const drawMug = (p: Pen, c: P2, k: number, rot: number) => {
  local(p, c[0], c[1], rot, () => {
    const w = MUG_W * k, h = MUG_H * k, g = p.g;
    g.lineJoin = "round"; g.lineCap = "round";
    // the handle (behind the body)
    const hd = thru([w * 0.44, -h * 0.26], [w * 0.8, -h * 0.03], [w * 0.44, h * 0.22], 10);
    p.stroke(hd, 0.014 * UM * k + 9, INK); p.stroke(hd, 0.014 * UM * k, ST_PAL.mug);
    // the body: slightly tapered, rounded base
    const body: P2[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w * 0.47, h * 0.38], ...thru([w * 0.47, h * 0.38], [0, h * 0.56], [-w * 0.47, h * 0.38], 10).slice(1)];
    p.poly(body, ST_PAL.mug, 0);
    p.clip(body, () => {
      p.poly(rrect(-w, -h * 0.3, w, -h * 0.1, 0), ST_PAL.mugBand, 0);
      p.stroke([[-w, -h * 0.3], [w, -h * 0.3]], 2, rgba(INK, 0.35));
      p.poly([[w * 0.12, -h], [w, -h], [w, h], [w * 0.3, h]], rgba("#c8d0e0", 0.45), 0);
      p.stroke([[-w * 0.3, -h * 0.05], [-w * 0.3, h * 0.3]], 0.012 * UM * k, rgba(WHITE, 0.9));
    });
    p.poly(body, null, 4.6);
    // the rim (seen from above): the coffee inside
    p.ell(0, -h / 2, w / 2, w * 0.17, ST_PAL.mug, 4.2);
    p.ell(0, -h / 2 + w * 0.02, w * 0.4, w * 0.11, ST_PAL.coffee, 0);
    p.arc(-w * 0.12, -h / 2 + w * 0.0, w * 0.16, w * 0.05, 200, 300, 2.2, rgba("#e8c8a0", 0.7));
  });
};

// ---------------- THE FOLLOW SIGN (the generic pink pill on a pole; the pole from his LEFT fist up to the board's left part) ----------------
export const SIGN_W = 0.46 * UM, SIGN_H = 0.2 * UM;
/** the board centre for a grip (units) at scale k: ABOVE his head, offset back over it from the upright pole (the pole runs up just
 *  outside his ear; the board's bottom clears his hair spikes; the board's right end stays inside the C5meme frame) */
export const signCentre = (grip: P2, k: number): P2 => [grip[0] - 0.15 * UM * k, grip[1] - 0.86 * UM * k];
export const drawFollow = (p: Pen, grip: P2, k: number, pv = 0) => {
  if (k < 0.04) return;
  const g = p.g, o: P2 = pv ? signCentre(grip, 1) : grip;
  g.save(); g.translate(o[0], o[1]); g.scale(k, k); g.translate(-o[0], -o[1]); g.translate(grip[0], grip[1]); g.rotate(0.04); g.translate(-grip[0], -grip[1]);
  const c = signCentre(grip, 1), w = SIGN_W, h = SIGN_H, px = grip[0] - 0.004 * UM;
  const pl: P2[] = [[px, c[1] + h * 0.3], [px, grip[1] + 0.05 * UM]];
  g.lineCap = "butt"; p.stroke(pl, 0.024 * UM + 2 * 4.5, INK); p.stroke(pl, 0.024 * UM, "#c8925a"); p.stroke(pl.map(([x, y]) => [x - 0.005 * UM, y] as P2), 0.006 * UM, rgba(WHITE, 0.35)); g.lineCap = "round";
  local(p, c[0], c[1], 0, () => {
    const pill = rrect(-w / 2, -h / 2, w / 2, h / 2, h / 2, 10);
    p.poly(rrect(-w / 2 + 6, -h / 2 + 8, w / 2 + 6, h / 2 + 8, h / 2, 10), rgba(INK, 0.25), 0);
    p.poly(pill, ST_PAL.follow, 7);
    p.clip(pill, () => p.poly(rrect(-w / 2 + 14, -h / 2 + 7, w / 2 - 14, -h * 0.12, 22), rgba(WHITE, 0.22), 0));
    letter(p, "FOLLOW", 0.006 * UM, 0.01 * UM, h * 0.74, ST_PAL.followText, h * 0.06, 0, w - 0.06 * UM);
  });
  g.restore();
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<StBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

export const stBean = (p: Pen, s: StBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, g = p.g;
  const hc = beanHC(s);
  // THE SPIN SMEAR: soft ghost heads on the trailing side (under everything)
  if (s.ghosts) for (const [dx, a] of s.ghosts) local(p, hc[0] + dx, hc[1], s.headTilt, () => {
    const hp = blobPts(0, 0, headBlob(23, B_A, 0));
    p.poly(hp, rgba(SKIN_B, a), 0);
    p.clip(hp, () => p.poly(rrect(-1.2 * B_A, -1.3 * B_A, 1.2 * B_A, -0.35 * B_A, 0), rgba(ST_PAL.hair, 0.55 * a), 0));
  }, HEAD_K);
  // the neck + THE JUMPER (squashed toward the turn: a 3/4 torso)
  local(p, B.neck[0] + s.tx * 0.6, B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  g.save(); g.translate(B.torso[0] + s.tx, B.torso[1]); g.scale(s.sx, 1); g.translate(-B.torso[0], -B.torso[1]);
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, extra: (q) => {
    // a soft front fold + a cable rib down the middle (shifts with the turn)
    q.stroke(thru([-0.05 * UM, 0.02 * UM], [0, 0.07 * UM], [0.05 * UM, 0.02 * UM], 8), 2.6, rgba(L.clothDk, 0.4));
    for (const cx of [-0.075, 0.075]) q.stroke(thru([cx * UM, -0.16 * UM], [cx * 1.08 * UM, 0.0], [cx * UM, 0.16 * UM], 8), 2.2, rgba(L.clothDk, 0.35));
  } });
  g.restore();
  // the chinos waist under the hem (seated) + the legs (under the table: the table hides the lap)
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, 0.0, 0.2 * UM * s.sx, 0.07 * UM, L.pants, 5));
  drawLegs(p, s.legR, s.legL, L);
  // THE HEAD (yawed on its sphere for the turn)
  rlHead(p, s.head, hc, s.headYaw, s.headTilt, 0, 0, HEAD_K, 1);
  // the arms (sleeves), THE MUG, the FOLLOW sign, then the HANDS in front
  beanArm(p, s.armR, L);
  beanArm(p, s.armL, L);
  drawMug(p, s.mug.c, s.mug.k, s.mug.rot);
  if (s.sign && s.sign.k > 0.001) drawFollow(p, s.sign.grip, s.sign.k, s.sign.pv ?? 0);
  sleeveArm(p, s.armR, L, "hand", lt);
  sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};
void mul;
