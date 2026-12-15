// OWNER: agent c (cast). BEAN's PLAN for "Stomach Eats Itself" (shots 1 + 5, STANDING on the picnic grass at BEAN_L): every pose of his card
// as a pure function of (id, t), keyed off story.ts (blinkAt, hookAt, endAt). The drawing is cast_sm_bean.ts.
// THE HAND LAW: his LEFT hand is ALWAYS the BURGER GRIP (a fist under the burger at CHEST height; 658-674 it rises to his mouth FROM BELOW and
// comes back down); his RIGHT hand is THE "WHOA" PALM (open, fingers TOGETHER + up, palm to the lens, BESIDE his shoulder, never in front of
// his face), the FOLLOW GRIP (a fist at chest height out at his side, the pole straight up, the board above his hair) or a curled fist in
// between. THE TWIST palm <-> back only ever happens with the fingers CURLED (a fist), never with an open hand: FOLLOW fist (back to the
// lens) -> a fist at his chest (658-670) -> the fist turns palm-out while rising beside his shoulder (670-678) -> the fingers open together
// into the whoa palm (678-686) = frame 0. Every move blends WRIST TARGETS on paths that never dip (mixUp) and the hands per joint; safeT on
// top. No hand ever below his chest line, near his belly or across his face.
//   SHOT 1 (0-18): FRAME 0 = horror mid-chew: eyes WIDE toward the thought bubble (screen-right, up), brows up, cheeks full + a wobbly closed
//     mouth, the burger at his chest, the whoa palm; secondary only (the chew bob, breathing: loop-safe cyc).
//   SHOT 5 (595-687): the FOLLOW fist from 595 (the pole grows, then the board pops above his hair), the gulp (cheeks down), relief, the proud
//     grin + nod, blinks 624 / 646, he eyes the burger (640-650); THE POOF 650-658 (the WHOLE sign shrinks uniformly about the grip); the
//     burger rises 658-666, THE BITE ON 666, back to the chest 666-674, chewing; horror 676-684 + the whoa palm 678-686 = FRAME 0 (THE LOOP).
import { V3, FPS, hookAt, endAt, blinkAt, beanSoles, cycSin } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM, handP, PALM_C, BEAN_SC, HandP, palmOf } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, HEAD_K, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { SmBeanS, Eyes, FOLLOW_W, FOLLOW_H, BURGER_W } from "./cast_sm_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_sm_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** THE BURGER GRIP (his LEFT): a fist in front of his chest, the burger sitting on it (chest height, screen-right of his middle) */
export const burgerArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.02, 0.2 + 0.002 * br, 0.2), [1, 1, 0.1], hand("grip", 1, false), { ha: -0.12 });
/** THE BITE: the fist lifts the burger to his mouth FROM BELOW (the burger's centre at his mouth, a touch toward the lens) */
const biteArm = (J: Proj, S: P2, mouth: P2): ArmX => armOnto(J, S, [mouth[0] + 0.03 * UM, mouth[1] + 0.105 * UM], 0.24 * UM, [0, -PALM_C], -0.1, hand("grip", 1, false), [1, 1, -0.1]);
/** THE "WHOA" PALM (his RIGHT): open, fingers together + up, palm to the lens, beside his shoulder (outside his face) */
export const whoaArm = (J: Proj, S: P2, br = 0, h: HandP = hand("flat", -1, true)): ArmX =>
  armOnto(J, S, [S[0] - 0.135 * UM, S[1] - 0.05 * UM - 0.002 * br * UM * 0.01], 0.14 * UM, [0, -PALM_C], -0.22, h, [-1, 1, -0.1]);
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.16, 0.06 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("grip", -1, false), { ha: -0.04 });
/** a loose fist in front of his chest (his RIGHT, between the poof and the whoa) */
const chestFist = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, 0.0, 0.16 + 0.002 * br, 0.18), [-1, 1, 0.1], hand("grip", -1, false), { ha: 0.5 });

const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.02 || a === b) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.98) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: SmBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the head-local mouth point (units, before the tilt) */
export const MOUTH_V: P2 = [0, 0.45 * B_A];
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Bl = blinkAt(t);
  const s1 = id === 1;
  const br = cycSin(f);
  // the chew bob (loop-safe: 6 chews per idle cycle) while his cheeks are full
  const chewK = s1 ? Hk.chew : E.chew, chewS = cycSin(f, 6) * chewK;
  const horror = s1 ? Hk.horror : E.horror, palm = s1 ? Hk.palm : E.palm;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const lean = 0.004 * br - 0.02 * horror;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br - 0.006 * UM * horror;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  let tilt = -0.03 * horror, headDx = 0, headDy = 0.004 * UM * br + 0.003 * UM * chewS;
  if (!s1) {
    tilt += 0.06 * E.nod + 0.04 * E.eye;
    headDy += 0.014 * UM * Math.max(0, E.nod) + 0.01 * UM * E.gulp;
    headDx += 0.01 * UM * E.eye;
  }
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  const mouth = rotP([hc[0] + MOUTH_V[0] * HEAD_K, hc[1] + MOUTH_V[1] * HEAD_K], hc, tilt);
  // ---- the LEFT arm: the burger (always) + the bite ----
  const raise = s1 ? 0 : E.raise;
  let aL = burgerArm(J, shL, br);
  if (raise > 0.001) aL = mixUp(J, shL, aL, biteArm(J, shL, mouth), raise, 0.0);
  // ---- the RIGHT arm ----
  const whoa = whoaArm(J, shR, br);
  let aR: ArmX;
  if (s1) aR = whoa;
  else {
    const fo = followArm(J, shR, br), cf = chestFist(J, shR, br), wf = whoaArm(J, shR, br, hand("grip", -1, true));
    if (f < 658) aR = fo;
    else if (f < 670) aR = mixUp(J, shR, fo, cf, k1(f, [[658, 0], [670, 1]]), 0.02);
    else if (f < 678) aR = mixUp(J, shR, cf, wf, k1(f, [[670, 0], [678, 1]]), 0.04);
    else aR = mixUp(J, shR, wf, whoa, palm, 0.0);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the held props (card units) ----
  const pl = palmOf(aL);
  const burger: SmBeanS["burger"] = (s1 ? Hk.burger : E.burger) > 0.005 ? { c: [pl[0] + 0.01 * UM, pl[1] - 0.085 * UM], w: BURGER_W * (aL.hk ?? 1), an: -0.06 + 0.06 * raise, k: 1 } : undefined;
  let follow: SmBeanS["follow"];
  if (!s1 && E.sign > 0.003) {
    const g = palmOf(aR), popIn = f < 650, k = popIn ? E.sign : 1, sc = popIn ? 1 : 1 - E.poof;
    follow = { at: g, an: 0, k, sc, board: [-0.17 * UM + FOLLOW_W / 2, hc[1] - 0.3 * UM - FOLLOW_H / 2 - g[1]] };
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let look: P2 = [0, 0], wide = 0;
  // cheeks full while chewing (the gulp empties them)
  h.cheeks = 0.42 * chewK * (0.85 + 0.15 * chewS);
  if (!s1) {
    // FOLLOW: relief -> a proud closed grin -> eyes the burger -> the chomp + chew -> horror
    if (E.relief > 0.01) { mA = "smile"; mB = "content"; mk = E.relief * 0.6; brow = [lerp(-4, -10, E.relief), lerp(-4, -8, E.relief)]; }
    if (E.grin > 0.01) { mA = E.relief > 0.5 ? "content" : "smile"; mB = "content"; mk = E.grin; brow = [lerp(brow[0], -12, E.grin), lerp(brow[1], -14, E.grin)]; blush = 0.25 + 0.15 * E.grin; }
    if (E.eye > 0.01) { look = [0.55 * E.eye, 0.5 * E.eye]; brow = [lerp(brow[0], 2, E.eye), lerp(brow[1], -12, E.eye)]; asym = 6 * E.eye; mA = "content"; mB = "tight"; mk = E.eye; }
    if (f >= 658 && f < 676) { mA = "tight"; mB = "sealed"; mk = k1(f, [[662, 0], [666, 1]]); look = [lerp(look[0], 0.15, cl01((f - 658) / 6)), lerp(look[1], 0.35, cl01((f - 658) / 6))]; }
  }
  // HORROR (frame 0 == 687): round eyes WIDE toward the thought bubble (screen-right, up), brows up, a wobbly closed mouth over full cheeks
  if (horror > 0.01) {
    mA = s1 ? "wobble" : "sealed"; mB = "wobble"; mk = s1 ? 1 : horror;
    brow = [lerp(brow[0], -20, horror), lerp(brow[1], -14, horror)]; asym = lerp(asym, 0, horror);
    look = [lerp(look[0], 0.5, horror), lerp(look[1], -0.3, horror)]; wide = 0.6 * horror; blush = lerp(blush, 0.12, horror);
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const eyes: Eyes = { R: { lid: Bl.r, wide: wide * (1 - Bl.r), look }, L: { lid: Bl.l, wide: wide * (1 - Bl.l), look } };
  const s: SmBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, legs: true, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, burger, follow };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.5 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  if (burger) pts.push([burger.c[0] - burger.w * 0.6, burger.c[1] - burger.w * 0.55], [burger.c[0] + burger.w * 0.6, burger.c[1] + burger.w * 0.5]);
  if (follow) { const c: P2 = [follow.at[0] + follow.board[0], follow.at[1] + follow.board[1]]; pts.push([c[0] - FOLLOW_W * 0.6, c[1] - FOLLOW_H * 0.7], [c[0] + FOLLOW_W * 0.6, c[1] + FOLLOW_H * 0.7]); }
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, top, key: [legKey(legR), legKey(legL)] };
};

// ---------------- the plan cache ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 5;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
