// OWNER: agent c (cast). BEAN's PLAN for "Bones" (shots 1 + 4, STANDING on the park lawn at beanSoles): every pose of his card as a pure
// function of (id, t), keyed off story.ts (blinkAt, hookAt, endAt, memeAt). The drawing is cast_bn_bean.ts. Built on the upside FINAL
// cast_ud_plan.
// THE HAND LAW: frame 0 (== 663) = THE "HUH?" SHRUG: both hands OPEN, palms UP, out at his sides at CHEST height (never in front of his hips),
// the shoulders up a touch; "Seriously." lets the shrug sink a little (still at chest height). Shot 4: 492-503 both hands resting loosely in
// front of his chest; "thirty" 503-507 THE "I'M THIRTY!" TA-DA (both open palms out + up at chest / shoulder height, presenting himself) held
// to 524, back to the chest rest 524-532; THE MEME 547-551 his RIGHT palm goes FLAT ON HIS HEART (his left chest, fingers together, the back
// of the hand to the lens, the elbow low at his side: the forearm never crosses his face or the "30" badge), held to 571; 571-578 it travels
// (at chest height) out to the FOLLOW grip (his RIGHT fist at CHEST height, the board screen-left of his head above the buddy at FOLLOW_C);
// his LEFT stays a loose rest in front of his chest. After THE POOF the RIGHT fist comes in to his chest (634-644), turns palm-UP while still a
// FIST (644-652: the twist never with an open hand), then the fingers open together into the shrug palm (652-660); the LEFT turns palm-up the
// same way (640-650 fist, 650-658 open). Wrist targets blend on paths that never dip (mixUp); safeT on top. No hand ever below his chest line,
// near his belly or across his face.
//   SHOT 1 (0-100): THE "HUH?" (confused: one brow up, a little wavy "meh" mouth), his eyes + a small head turn DOWN-LEFT at THE BONE BUDDY
//     waving beside him; "younger" 22-30: BOTH brows shoot up + a little lean back (a double take) as the buddy hops; "Seriously." 54-60: eyes
//     to the lens, DEADPAN (a flat line, level eyes: a lower-lid squint, never half-lidded) + ONE slow nod 63-75; breathing (loop-safe cycSin).
//   SHOT 4 (492-663): the proud "I'm thirty!" grin + ta-da (505), the glance at the buddy + its "10" (529-546), THE MEME "THE PROUD PARENT
//     TEAR" (546-576: from the buddy to the lens, hand on heart, the "aww" brows (inner ends up), a soft head tilt, glossy eyes, the chin wobble,
//     ONE tear, the wobbly proud smile, ONE slow proud nod), FOLLOW (577-583) + the proud grin + nod, blinks 598 / 620, THE POOF 626-634, back to
//     the "huh?" look at the buddy + the shrug = FRAME 0 (THE LOOP).
import { V3, FPS, hookAt, endAt, memeAt, blinkAt, beanSoles, cycSin, FOLLOW_C } from "./story";
import { Card, worldU } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM, handP, BEAN_SC, HandP, palmOf, PALM_C } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP, TORSO_RY } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { BnBeanS, Eyes, FOLLOW_W, FOLLOW_H } from "./cast_bn_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_bn_kit";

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
/** THE TA-DA: both open palms out + up beside his shoulders (presenting himself: "I'm thirty!") */
const tadaArm = (J: Proj, S: P2, sd: -1 | 1, br: number): ArmX =>
  arm3(J, S, Wm(S, sd * 0.16, 0.085 + 0.002 * br, 0.17), [sd, 0.9, -0.1], hand("open", sd, true), { ha: sd * 1.2 });
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.14, 0.08 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("grip", -1, false), { ha: -0.04 });
/** a loose fist in front of his chest */
const chestFist = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.0, 0.15 + 0.002 * br, 0.18), [sd, 1, 0.1], hand("grip", sd, false), { ha: sd * 0.5 });
/** a relaxed hand resting in front of his chest */
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.03, 0.15 + 0.002 * br, 0.16), [sd, 1, 0.1], hand("flat", sd, false), { ha: -sd * 1.2 });
/** THE SECOND HAND ON HEART: his LEFT palm laid flat over the back of his RIGHT (both hands on his heart: "my bones grow up so fast") */
const heart2Arm = (J: Proj, S: P2, torso: P2, pat = 0): ArmX =>
  armOnto(J, S, [torso[0] + 0.1 * UM, torso[1] - 0.3 * TORSO_RY + 0.006 * UM * pat], 0.24 * UM, [0, -PALM_C], -0.95, hand("flat", 1, false), [1, 1.2, 0.2]);
/** HAND ON HEART: his RIGHT palm FLAT on his LEFT chest (fingers together pointing up toward his left shoulder, the back of the hand to the
 *  lens), the elbow low at his side; pat 0..1 a tiny press */
const heartArm = (J: Proj, S: P2, torso: P2, pat = 0): ArmX =>
  armOnto(J, S, [torso[0] + 0.06 * UM, torso[1] - 0.42 * TORSO_RY + 0.006 * UM * pat], 0.2 * UM, [0, -PALM_C], 0.95, hand("flat", -1, false), [-1, 1.2, 0.2]);

const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.02 || a === b) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.98) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: BnBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], S[1], S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the head-local mouth point (units, before the tilt) */
export const MOUTH_V: P2 = [0, 0.45 * B_A];
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), M = memeAt(id, t), Bl = blinkAt(t);
  const s1 = id === 1;
  const br = cycSin(f);
  // ---- the shrug strength (both hands) + the "Seriously" sink; the double take ----
  const sink = s1 ? Hk.deadpan : 0;
  const shrugUp = s1 ? 1 - 0.6 * Hk.deadpan : k1(f, [[652, 0], [660, 1]]);
  const take = s1 ? Hk.brow * (1 - Hk.deadpan) : 0;
  const tada = s1 ? 0 : k1(f, [[503, 0], [507, 1], [524, 1], [532, 0]]);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const lean = 0.004 * br - 0.035 * take - 0.02 * tada;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br - 0.02 * UM * shrugUp - 0.02 * UM * tada - 0.012 * UM * M.heart;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  const nod = s1 ? Hk.nod : E.nod * 0.8 + M.nod;
  const lookB = s1 ? Hk.look : Math.max(M.look, E.look);   // toward THE BONE BUDDY (screen-left, lower)
  let tilt = -0.07 * lookB + 0.09 * M.on * (1 - M.look) - 0.04 * take;
  let headDx = -0.012 * UM * lookB, headDy = 0.004 * UM * br - 0.006 * UM * shrugUp + 0.012 * UM * lookB;
  headDy += 0.022 * UM * Math.max(0, nod) - 0.012 * UM * take - 0.008 * UM * tada;
  headDy += 0.004 * UM * M.wobble * M.on;
  if (!s1) headDx += 0.006 * UM * M.on * (1 - M.look);
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // ---- the arms ----
  let aR: ArmX, aL: ArmX;
  if (s1) { aR = shrugArm(J, shR, -1, br, sink); aL = shrugArm(J, shL, 1, br, sink); }
  else {
    // his RIGHT: rest -> ta-da -> HEART -> FOLLOW grip -> (poof) chest fist -> palm-up fist -> the open shrug
    const rs = restArm(J, shR, -1, br), td = tadaArm(J, shR, -1, br), ht = heartArm(J, shR, B.torso, k1(f, [[556, 0], [559, 1], [563, 0]]) * 0.5);
    const fo = followArm(J, shR, br), cf = chestFist(J, shR, -1, br), sf = shrugArm(J, shR, -1, br, 0, hand("grip", -1, true)), so = shrugArm(J, shR, -1, br);
    // the ta-da holds on his RIGHT until the heart, then glides straight up onto the heart (never rests over the "30" badge)
    const tadaR = s1 ? 0 : k1(f, [[503, 0], [507, 1], [540, 1], [550, 0]]);
    if (f < 571) aR = mixUp(J, shR, mixUp(J, shR, rs, ht, M.heart, 0.02), td, tadaR, 0.03);
    else if (f < 634) aR = mixUp(J, shR, ht, fo, k1(f, [[571, 0], [578, 1]]), 0.03);
    else if (f < 644) aR = mixUp(J, shR, fo, cf, k1(f, [[634, 0], [644, 1]]), 0.02);
    else if (f < 652) aR = mixUp(J, shR, cf, sf, k1(f, [[644, 0], [652, 1]]), 0.03);
    else aR = mixUp(J, shR, sf, so, k1(f, [[652, 0], [660, 1]]), 0.0);
    // his LEFT: rest -> ta-da -> rest (the whole meme + FOLLOW) -> palm-up fist -> the open shrug
    const pat = k1(f, [[556, 0], [559, 1], [563, 0]]), h2 = 0;   // qa fix (C4): ONE hand on the heart (his RIGHT); the left stays at rest, clear of the "30" badge
    const rl = mixUp(J, shL, restArm(J, shL, 1, br), heart2Arm(J, shL, B.torso, pat), h2, 0.02), tl = tadaArm(J, shL, 1, br), lf = shrugArm(J, shL, 1, br, 0, hand("grip", 1, true)), lo = shrugArm(J, shL, 1, br);
    if (f < 640) aL = mixUp(J, shL, rl, tl, tada, 0.03);
    else if (f < 650) aL = mixUp(J, shL, rl, lf, k1(f, [[640, 0], [650, 1]]), 0.03);
    else aL = mixUp(J, shL, lf, lo, k1(f, [[650, 0], [658, 1]]), 0.0);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the held FOLLOW sign (card units): its board centre = story FOLLOW_C projected onto his card ----
  let follow: BnBeanS["follow"];
  if (!s1 && (E.sign > 0.003 || (E.poof > 0 && E.poof < 1 && f < 634))) {
    const g = palmOf(aR), popIn = f < 626, k = popIn ? E.sign : 1, sc = popIn ? 1 : 1 - E.poof;
    const bc = worldU(K, FOLLOW_C, C);
    follow = { at: g, an: 0, k, sc, board: [bc[0] - g[0], bc[1] - g[1]] };
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25, bot = 0, wide = 0;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let look: P2 = [0, 0];
  const conf = s1 ? Hk.confused : E.confused;
  if (!s1) {
    // "thirty": the proud "I'm thirty!" grin at the lens; FOLLOW: a proud closed grin
    const gr = Math.max(E.grin, E.grin2);
    if (gr > 0.01) { mA = "smile"; mB = E.grin > E.grin2 ? "grin" : "content"; mk = gr; brow = [lerp(-4, -13, gr), lerp(-4, -15, gr)]; blush = 0.25 + 0.2 * gr; bot = 0.22 * gr; }
  }
  // THE LOOK at the buddy (screen-left, lower): eyes left + down
  if (lookB > 0.001) look = [lerp(look[0], -0.8, lookB), lerp(look[1], 0.4, lookB)];
  // THE "HUH?" (frame 0 == 663): one brow up (screen-left), the other level, a little wavy "meh" mouth
  if (conf > 0.01) {
    mA = s1 ? "meh" : mk > 0.5 ? mB : "smile"; mB = "meh"; mk = s1 ? 1 : conf;
    brow = [lerp(brow[0], -8, conf), lerp(brow[1], -2, conf)]; asym = lerp(asym, 12, conf); blush = lerp(blush, 0.2, conf); bot = lerp(bot, 0, conf);
  }
  // "younger": THE DOUBLE TAKE (both brows shoot up, the eyes go a touch wide)
  if (take > 0.01) { brow = [lerp(brow[0], -20, take), lerp(brow[1], -18, take)]; wide = 0.3 * take; asym = lerp(asym, 4, take); }
  // "SERIOUSLY.": DEADPAN at the lens (a flat line, level eyes, the lower lids up a hair: never half-lidded), both brows flat
  if (s1 && Hk.deadpan > 0.01) {
    const d = Hk.deadpan;
    mA = "meh"; mB = "flat"; mk = d;
    brow = [lerp(brow[0], 2, d), lerp(brow[1], 2, d)]; asym = lerp(asym, 0, d); bot = 0.28 * d; wide = lerp(wide, 0, d);
  }
  // THE MEME "THE PROUD PARENT TEAR": the "aww" brows (inner ends UP), glossy round eyes at the lens, a soft lower-lid smile, blush
  let meme: BnBeanS["meme"];
  if (!s1 && M.on > 0.001) {
    const o = M.on;
    brow = [lerp(brow[0], -18, o), lerp(brow[1], -3, o)]; asym = lerp(asym, 0, o); blush = lerp(blush, 0.6, o); bot = lerp(bot, 0.16, o); wide = lerp(wide, 0.12, o);
    look = [lerp(look[0], 0, o * (1 - M.look)), lerp(look[1], -0.05, o * (1 - M.look))];
    mA = "smile"; mB = "content"; mk = 0;
    meme = { gloss: o, tear: M.tear, roll: M.roll, wob: M.wobble, smile: M.smile * o };
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const eyes: Eyes = { R: { lid: Bl.r, bot: bot * (1 - Bl.r), look, wide }, L: { lid: Bl.l, bot: bot * (1 - Bl.l), look, wide } };
  // ---- THE PARTY HAT + "30" BADGE (settle about their base / centre; the poof shrinks them uniformly) ----
  const party = s1 ? 0 : E.thirty;
  const s: BnBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, follow, hat: party, badge: party, meme };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.9 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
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
