// OWNER: agent c (cast). BEAN's PLAN for "Upside Down" (shots 1 + 4, STANDING on his turf tuft at BEAN_L): every pose of his card as a pure
// function of (id, t), keyed off story.ts (blinkAt, hookAt, endAt). The drawing is cast_ud_bean.ts. Computed UNFLIPPED (the un-rolled camera):
// cast.ts turns the pushed card with flipPlaces.
// THE HAND LAW: frame 0 (== 679) = THE "WELL...?" SHRUG: both hands OPEN, palms UP, out at his sides at CHEST height (never in front of his
// hips), the shoulders up a touch; "Seriously." lets the shrug sink a little (still at chest height). Shot 4: his RIGHT fist grips the FOLLOW
// pole at CHEST height out at his side (the board above his hair, screen-left), his LEFT hand a loose rest in front of his chest; after THE
// POOF the RIGHT fist comes in to his chest (644-654), turns palm-UP while still a FIST (654-662: the twist never with an open hand), then the
// fingers open together into the shrug palm (662-670); the LEFT turns palm-up the same way (650-668). Wrist targets blend on paths that never
// dip (mixUp); safeT on top. No hand ever below his chest line, near his belly or across his face.
//   SHOT 1 (0-80): the unbothered-confused "hm" (one brow up, a little wavy "meh" mouth, eyes at the lens), the shrug; 22-44 his eyes roll UP
//     at the hanging lawn (the head tips back a hair), back to the lens by 44; "Seriously." 48-76: DEADPAN: flat mouth, level half-bored eyes
//     (never half-lidded: a lower-lid squint only), ONE slow nod 55-67; breathing (loop-safe cyc).
//   SHOT 4 (586-679): FOLLOW pops (586-592), the proud closed grin + a little nod, blinks 612 / 630, THE POOF 636-644, he glances round
//     puzzled as the world rolls (650-672), the "hm" face + the shrug = FRAME 0 (THE LOOP).
import { V3, FPS, hookAt, endAt, blinkAt, beanSoles, cycSin } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM, handP, BEAN_SC, HandP, palmOf } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, bbOf, BB } from "./cast_tn_kit";
import { UdBeanS, Eyes, FOLLOW_W, FOLLOW_H } from "./cast_ud_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_ud_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** THE SHRUG: an open palm UP, out at his side at chest height (fingers pointing out + a little up); sink lowers it (Seriously) */
const shrugArm = (J: Proj, S: P2, sd: -1 | 1, br: number, sink = 0, h: HandP = hand("open", sd, true)): ArmX =>
  arm3(J, S, Wm(S, sd * (0.15 - 0.02 * sink), 0.12 + 0.03 * sink + 0.002 * br, 0.17), [sd, 0.9, -0.1], h, { ha: sd * (1.2 - 0.1 * sink) });
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.16, 0.06 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("grip", -1, false), { ha: -0.04 });
/** a loose fist in front of his chest */
const chestFist = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.0, 0.16 + 0.002 * br, 0.18), [sd, 1, 0.1], hand("grip", sd, false), { ha: sd * 0.5 });
/** a relaxed hand resting in front of his chest (shot 4's LEFT while he holds the sign) */
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.02, 0.17 + 0.002 * br, 0.16), [sd, 1, 0.1], hand("rest", sd, false), { ha: -sd * 1.1 });

const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.02 || a === b) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.98) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: UdBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], S[1], S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the head-local mouth point (units, before the tilt) */
export const MOUTH_V: P2 = [0, 0.45 * B_A];
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Bl = blinkAt(t);
  const s1 = id === 1;
  const br = cycSin(f);
  // ---- the shrug strength (both hands) + the "Seriously" sink ----
  const sink = s1 ? Hk.deadpan : 0;
  const shrugUp = s1 ? 1 - 0.6 * Hk.deadpan : k1(f, [[652, 0], [670, 1]]);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const lean = 0.004 * br;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br - 0.02 * UM * shrugUp;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  const glance = s1 ? Hk.glance : 0, nod = s1 ? Hk.nod : E.nod;
  let tilt = 0.02 * (s1 ? 0 : E.look), headDx = 0, headDy = 0.004 * UM * br - 0.012 * UM * shrugUp * 0.5;
  headDy += -0.012 * UM * glance + 0.02 * UM * Math.max(0, nod) * (s1 ? 1 : 0.8);
  tilt += -0.03 * glance;
  if (!s1) headDx += 0.008 * UM * E.look;
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // ---- the arms ----
  let aR: ArmX, aL: ArmX;
  if (s1) { aR = shrugArm(J, shR, -1, br, sink); aL = shrugArm(J, shL, 1, br, sink); }
  else {
    const fo = followArm(J, shR, br), cf = chestFist(J, shR, -1, br), sf = shrugArm(J, shR, -1, br, 0, hand("grip", -1, true)), so = shrugArm(J, shR, -1, br);
    if (f < 644) aR = fo;
    else if (f < 654) aR = mixUp(J, shR, fo, cf, k1(f, [[644, 0], [654, 1]]), 0.02);
    else if (f < 662) aR = mixUp(J, shR, cf, sf, k1(f, [[654, 0], [662, 1]]), 0.03);
    else aR = mixUp(J, shR, sf, so, k1(f, [[662, 0], [670, 1]]), 0.0);
    const rs = restArm(J, shL, 1, br), lf = shrugArm(J, shL, 1, br, 0, hand("grip", 1, true)), lo = shrugArm(J, shL, 1, br);
    if (f < 650) aL = rs;
    else if (f < 660) aL = mixUp(J, shL, rs, lf, k1(f, [[650, 0], [660, 1]]), 0.03);
    else aL = mixUp(J, shL, lf, lo, k1(f, [[660, 0], [668, 1]]), 0.0);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the held FOLLOW sign (card units) ----
  let follow: UdBeanS["follow"];
  if (!s1 && E.sign > 0.003) {
    const g = palmOf(aR), popIn = f < 636, k = popIn ? E.sign : 1, sc = popIn ? 1 : 1 - E.poof;
    follow = { at: g, an: 0, k, sc, board: [-0.17 * UM + FOLLOW_W / 2, hc[1] - 0.3 * UM - FOLLOW_H / 2 - g[1]] };
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25, bot = 0;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let look: P2 = [0, 0];
  const conf = s1 ? Hk.confused : E.confused;
  if (!s1) {
    // FOLLOW: a proud closed grin + nod
    if (E.grin > 0.01) { mA = "smile"; mB = "content"; mk = E.grin; brow = [lerp(-4, -12, E.grin), lerp(-4, -14, E.grin)]; blush = 0.25 + 0.15 * E.grin; bot = 0.25 * E.grin; }
    // the world rolls: he glances round, puzzled (eyes left / right, one brow up)
    const lk = E.look;
    if (Math.abs(lk) > 0.001) { look = [0.75 * lk, -0.25 * Math.abs(lk)]; asym = Math.max(asym, 8 * Math.abs(lk)); }
  }
  // THE "HM" (frame 0 == 679): one brow up (screen-left), the other level, a little wavy "meh" mouth, eyes at the lens
  if (conf > 0.01) {
    mA = s1 ? "meh" : E.grin > 0.5 ? "content" : "smile"; mB = "meh"; mk = s1 ? 1 : conf;
    brow = [lerp(brow[0], -8, conf), lerp(brow[1], -2, conf)]; asym = lerp(asym, 12, conf); blush = lerp(blush, 0.2, conf); bot = lerp(bot, 0, conf);
    look = [lerp(look[0], 0, conf * (1 - Math.abs(E.look))), lerp(look[1], 0, conf)];
  }
  // the glance UP at the hanging lawn
  if (glance > 0.01) { look = [lerp(look[0], 0.12, glance), lerp(look[1], -0.95, glance)]; brow = [lerp(brow[0], -14, glance), lerp(brow[1], -10, glance)]; }
  // "SERIOUSLY.": DEADPAN (a flat line, level eyes, the lower lids up a hair: bored, never half-lidded), both brows flat
  if (s1 && Hk.deadpan > 0.01) {
    const d = Hk.deadpan;
    mA = "meh"; mB = "flat"; mk = d;
    brow = [lerp(brow[0], 2, d), lerp(brow[1], 2, d)]; asym = lerp(asym, 0, d); bot = 0.28 * d; look = [lerp(look[0], 0, d), lerp(look[1], 0.05, d)];
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const eyes: Eyes = { R: { lid: Bl.r, bot: bot * (1 - Bl.r), look }, L: { lid: Bl.l, bot: bot * (1 - Bl.l), look } };
  const s: UdBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, legs: true, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, follow };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.5 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  if (follow) { const c: P2 = [follow.at[0] + follow.board[0], follow.at[1] + follow.board[1]]; pts.push([c[0] - FOLLOW_W * 0.6, c[1] - FOLLOW_H * 0.7], [c[0] + FOLLOW_W * 0.6, c[1] + FOLLOW_H * 0.7]); }
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, top, key: [legKey(legR), legKey(legL)] };
};

// ---------------- the plan cache ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 4;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
