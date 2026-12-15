// OWNER: agent c (cast). BEAN for "Blink Blackout": the ONE figure (bodyPts at the BODY CONTRACT sizes, the nb head at HEAD_K) STANDING on
// the promenade, repainted: a LONG-SLEEVED sky-blue + white striped BRETON top (stripes on the body + bands round both sleeves, a navy cuff
// at each wrist), rolled-up navy chinos, red canvas sneakers. HIS EYES are the cute cartoon eyes of cast_bl_eye (simple lids + 3 lashes,
// driven by story blinkAt). THE CLICKER and THE BLACKOUT / FOLLOW signs are NOT drawn here: interior draws them (props_blheld heldClickerC /
// heldSignC) behind his LEFT fist.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, mixP, INKS, cl01 } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { BL_PAL } from "./story";
import { UM, ArmS, INK_W } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2, SLEEVE_W } from "./cast_bl_kit";
import { cuteEye, EyeO } from "./cast_bl_eye";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: BL_PAL.top, clothDk: BL_PAL.topDk, cuff: "#62acdc", pants: BL_PAL.chinos, pantsDk: BL_PAL.chinosDk,
  shoe: BL_PAL.sneaker, shoeDk: "#a82a2a", sole: BL_PAL.sneakerSole };
type L2 = ReturnType<typeof standLeg2>;
export type Eyes = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
export type BlBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headTilt: number; headDy: number; headDx: number;
  /** his eyes: R = his RIGHT (screen-left), L = his LEFT (screen-right) */ eyes: Eyes;
};

const SLEEVE_BANDS = false;
// ---------------- THE BRETON SLEEVE: the kit's long sleeve + white stripe bands round it ----------------
const bretonArm = (p: Pen, A: ArmS, L: Look, part: "arm" | "hand", lt: number) => {
  sleeveArm(p, A, L, part, lt);
  if (part !== "arm" || !SLEEVE_BANDS) return;
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]], cw = SLEEVE_W / INKS.k;
  const segs: [P2, P2][] = [[S, E], [E, W]];
  for (const [a, b] of segs) {
    const d: P2 = [b[0] - a[0], b[1] - a[1]], dl = Math.hypot(d[0], d[1]);
    if (dl < 10) continue;
    const n: P2 = [-d[1] / dl, d[0] / dl], step = 0.05 * UM, end = b === W ? dl - 0.06 * UM : dl - 0.02 * UM;
    for (let s = 0.035 * UM; s < end; s += step) {
      const c = mixP(a, b, s / dl), h = cw * 0.4;
      p.stroke([[c[0] + n[0] * h, c[1] + n[1] * h], [c[0] - n[0] * h, c[1] - n[1] * h]], 0.016 * UM, rgba(BL_PAL.topStripe, 0.92));
    }
  }
};

/** the head centre on his card (units) */
export const beanHC = (s: Pick<BlBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

export const blBean = (p: Pen, s: BlBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light, hc = beanHC(s);
  // the legs (rolled-up chinos + red sneakers)
  drawLegs(p, s.legR, s.legL, L);
  for (const q of [s.legR, s.legL]) { // the rolled-up turn-ups (a lighter band just above the shoe)
    const d: P2 = [q.A[0] - q.K[0], q.A[1] - q.K[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl], c = mixP(q.K, q.A, 0.84), w = 0.07 * UM;
    p.stroke([[c[0] + n[0] * w, c[1] + n[1] * w], [c[0] - n[0] * w, c[1] - n[1] * w]], 0.045 * UM + 8, INK);
    p.stroke([[c[0] + n[0] * w, c[1] + n[1] * w], [c[0] - n[0] * w, c[1] - n[1] * w]], 0.045 * UM, "#3e5088");
  }
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly([[-0.055 * UM, -0.05 * UM], [0.055 * UM, -0.05 * UM], [0.055 * UM, 0.06 * UM], [-0.055 * UM, 0.06 * UM]], SKIN_B, 4.5));
  // THE BRETON TOP (white stripes, a navy boat-neck band)
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.06, seed: 31, rib: false, neck: false, extra: (q) => {
    for (let i = 0; i < 9; i++) { const y = (-0.78 + i * 0.22) * TORSO_RY; q.stroke([[-1.3 * TORSO_RX, y], [1.3 * TORSO_RX, y]], 0.03 * UM, rgba(BL_PAL.topStripe, 0.95)); }
    q.poly(thru([-0.5 * TORSO_RX, -1.05 * TORSO_RY], [0, -0.82 * TORSO_RY], [0.5 * TORSO_RX, -1.05 * TORSO_RY], 10).concat(thru([0.5 * TORSO_RX, -1.2 * TORSO_RY], [0, -1.0 * TORSO_RY], [-0.5 * TORSO_RX, -1.2 * TORSO_RY], 8)), BL_PAL.topDk, 3);
  } });
  // THE HEAD (the nb head; then the cute eyes OVER its own eyes)
  rlHead(p, s.head, hc, 0, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => {
    cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
    cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
  }, HEAD_K);
  // the arms (sleeves), then the HANDS in front (THE CLICKER + THE SIGNS are interior's held props, drawn behind his fists)
  bretonArm(p, s.armR, L, "arm", lt);
  bretonArm(p, s.armL, L, "arm", lt);
  bretonArm(p, s.armR, L, "hand", lt);
  bretonArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
  void B_A; void cl01;
};
