// OWNER: agent c (cast). BEAN's + PAL's PLANS for "Past" (STANDING on the park lawn at beanSoles / palSoles): every pose of their cards as a
// pure function of (id, t), keyed off story.ts (blinkAt, hookAt, bufferAt, endAt, palBlinkAt). The drawings are cast_ps_bean.ts. Built on the
// bones FINAL cast_bn_plan.
// THE HAND LAW: frame 0 (== 688) = THE "HUH?" SHRUG: both hands OPEN, palms UP, out at his sides at CHEST height (never in front of his hips).
// "Seriously." lets the shrug sink a little (still at chest height). The glide to the flower (80-94): both hands come in to a loose REST in front
// of his chest; THE LATE "oh!" (126-136) they pop up a little, open, at chest height (a happy "oh!"), back to the rest by 152.
// Shot 4: both hands a relaxed open palm-up rest at chest height; THE MEME: his LEFT open palm (fingers together, palm to the lens) STARTS to
// rise toward PAL's (540-544) and FREEZES half-way at CHEST height (544-578: the funniest part: a hand stuck mid-air), then on "late." it
// completes the swing up to SHOULDER height and meets PAL's ON 583 at story HIFIVE_C (palms overlap a little: a high five, never across a
// face), holds to 587, back to the chest rest by 594. His RIGHT: the open rest closes into a palm-up FIST (588-594: the twist only ever with a
// closed hand), the fist turns + rises to the FOLLOW grip (594-600: his RIGHT fist at CHEST height out at his side, the board screen-left of
// his head at FOLLOW_C); after THE POOF the grip opens flat (660-665) and turns into the open shrug (665-676) (QA fix A3: never a fist edge-on). safeT on top of every arm.
//   SHOT 1 (0-199): THE "HUH?" at THE "LIVE" BOARD (screen-left, lower) + the brows climb on "past" (a double take); "Seriously." 46-80: to the
//     lens, DEADPAN + ONE slow nod; watching THE FLOWER (screen-left, low) from 78; THE LATE "oh!" 126-136 (brows up, a small dark "o", a happy
//     hop), a happy wonder after; "hits" 176: THE EYE SHINE in his RIGHT eye (screen-left).
//   SHOT 4 (538-688): turns to PAL with a happy smile that starts to open -> THE FREEZE (544-578: EVERYTHING stops: no breath, no blink, the
//     toothy "cheese" smile stuck half-way, eyes round + level, the brows half up, the hand half up) -> a tiny reboot shudder (578-582) -> THE
//     LATE HIGH FIVE ON 583 (a hop, the big grin) -> FOLLOW to the lens (proud grin + nod) -> THE POOF -> the "huh?" at the board = FRAME 0.
//   PAL (shot 4): faces the lens 3/4 toward BEAN (his eyes + head turned to BEAN). His RIGHT open palm (palm to the lens, fingers together) up
//     at SHOULDER height offering the high five (538-544), held while he WAITS (brows climbing, a polite smile tightening, a glance at the lens
//     562-574 "...?", back to BEAN), meets BEAN's ON 583 at HIFIVE_C, the big grin, a little open-palm WAVE at shoulder height 640-656. His LEFT
//     a loose rest in front of his chest the whole shot. Blinks palBlinkAt.
import { V3, FPS, hookAt, endAt, bufferAt, blinkAt, palBlinkAt, beanSoles, palSoles, cycSin, FOLLOW_C, HIFIVE_C, PARK } from "./story";
import { Card, worldU } from "./fx_cam";
import { P2, lerp } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM, handP, BEAN_SC, HandP, palmOf, PALM_C } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { PsBeanS, Eyes, FOLLOW_W, FOLLOW_H, MyMouth, PalS } from "./cast_ps_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_ps_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
const Pk = (x: number, y: number, z: number): V3 => [PARK[0] + x, PARK[1] + y, PARK[2] + z];

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** THE SHRUG: an open palm UP, out at his side at chest height (fingers pointing out + a little up); sink lowers it a touch */
const shrugArm = (J: Proj, S: P2, sd: -1 | 1, br: number, sink = 0, h: HandP = hand("open", sd, true)): ArmX =>
  arm3(J, S, Wm(S, sd * (0.15 - 0.03 * sink), 0.12 + 0.035 * sink + 0.002 * br, 0.17 + 0.02 * sink), [sd, 0.9, -0.1], h, { ha: sd * (1.2 - 0.15 * sink) });
/** the "oh!": open palms popping up a little at chest height (fingers up + out) */
const ohArm = (J: Proj, S: P2, sd: -1 | 1, br: number): ArmX =>
  arm3(J, S, Wm(S, sd * 0.12, 0.1 + 0.002 * br, 0.2), [sd, 0.9, -0.1], hand("open", sd, true), { ha: sd * 0.55 });
/** a relaxed hand resting in front of his chest (the back of the hand to the lens) */
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.03, 0.15 + 0.002 * br, 0.16), [sd, 1, 0.1], hand("flat", sd, false), { ha: -sd * 1.2 });
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.14, 0.08 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("grip", -1, false), { ha: -0.04 });
/** THE HIGH FIVE: the open palm (fingers together, palm to the lens, tilted toward the partner) with its palm centre ON the card point P */
const hi5Arm = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number): ArmX =>
  armOnto(J, S, P, z, [0, -PALM_C], ha, hand("flat", sd, true), [sd, 0.9, -0.25]);

const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = Math.max(0, Math.min(1, k)); if (u < 0.02 || a === b) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.98) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: PsBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], S[1], S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the head-local mouth point (units, before the tilt) */
export const MOUTH_V: P2 = [0, 0.45 * B_A];
/** THE MEME's timing (frames, from story bufferAt): the hand starts up 539, frozen 544-578, the swing 578-583, contact 583-587, down by 594 */
const FR0 = 544, FR1 = 578;
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Bu = bufferAt(id, t), Bl = blinkAt(t);
  const s1 = id === 1;
  // THE FREEZE: every idle reads its value at the freeze frame (no breath, no motion), thawing over 578-581
  const fz = s1 ? 0 : Bu.freeze, fr = s1 ? f : f >= FR0 && f < FR1 + 3 ? lerp(FR0, f, 1 - fz) : f;
  const br = cycSin(fr);
  // ---- shot 1 drivers ----
  const sink = s1 ? Math.max(Hk.deadpan, k1(f, [[78, 0], [80, 0]])) : 0;
  const take = s1 ? Hk.brow * (1 - Hk.deadpan) : 0;
  const toRest = s1 ? k1(f, [[80, 0], [92, 1]]) : 0;
  const oh = s1 ? k1(f, [[125, 0], [129, 1], [136, 1], [150, 0]]) : 0;
  const hop = s1 ? Math.max(0, Math.sin(((f - 127) / 8) * Math.PI)) * (f >= 127 && f < 135 ? 1 : 0) : 0;
  // ---- shot 4 drivers ----
  const meme = s1 ? 0 : Bu.on;
  const lookP = s1 ? 0 : k1(f, [[538, 1], [598, 1], [604, 0]]) * (1 - E.look);   // toward PAL (screen-right)
  const lookB = s1 ? Hk.look : E.look;                                               // toward THE "LIVE" BOARD (screen-left, lower)
  const watch = s1 ? Hk.watch * (f < 199 ? 1 : 0) : 0;                                // toward THE FLOWER (screen-left, low)
  const hop4 = s1 ? 0 : Math.max(0, Math.sin(((f - 583) / 8) * Math.PI)) * (f >= 583 && f < 591 ? 1 : 0);
  const shud = !s1 && f >= FR1 && f < FR1 + 5 ? Math.sin(((f - FR1) / 5) * Math.PI * 3) * (1 - (f - FR1) / 5) : 0;   // the reboot shudder
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.025 * UM * (hop + 0.8 * hop4)];
  const lean = 0.004 * br - 0.035 * take + 0.015 * lookP * (1 - fz * 0.0);
  const B = bodyPts(pelvis, lean);
  const shrugUp = s1 ? (1 - 0.6 * Hk.deadpan) * (1 - toRest) : k1(f, [[664, 0], [672, 1]]);
  const lift = -0.003 * UM * br - 0.02 * UM * shrugUp - 0.012 * UM * oh;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  const nod = s1 ? Hk.nod : E.nod * 0.8;
  let tilt = -0.07 * lookB - 0.06 * watch + 0.06 * lookP - 0.04 * take + 0.03 * oh;
  let headDx = -0.012 * UM * lookB - 0.014 * UM * watch + 0.012 * UM * lookP + 0.01 * UM * shud;
  let headDy = 0.004 * UM * br - 0.006 * UM * shrugUp + 0.012 * UM * lookB + 0.01 * UM * watch;
  headDy += 0.022 * UM * Math.max(0, nod) - 0.012 * UM * take - 0.01 * UM * oh;
  tilt += 0.05 * shud;
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // ---- the arms ----
  let aR: ArmX, aL: ArmX;
  if (s1) {
    const r = (sd: -1 | 1, S: P2) => {
      const sh = shrugArm(J, S, sd, br, sink), rs = restArm(J, S, sd, br), o = ohArm(J, S, sd, br);
      // the shrug (palms up) -> the rest (backs to the lens) turns while travelling UP + in; the "oh!" pops from the rest, open
      let A = mixUp(J, S, sh, rs, toRest, 0.03);
      if (oh > 0.001) A = mixUp(J, S, A, o, oh, 0.02);
      return A;
    };
    aR = r(-1, shR); aL = r(1, shL);
  } else {
    // his LEFT: a loose rest in front of his chest (the BACK of the hand to the lens) -> starts up -> FROZEN part-way at CHEST height -> THE
    // HIGH FIVE at HIFIVE_C (still the back of the hand to the lens: his palm faces PAL's; fingers up, together) -> back to the rest -> a
    // the open hand turns palm-up into the shrug (frame 0) (QA fix A3: no fist turn)
    const restL = restArm(J, shL, 1, br);
    const H5 = J.w3(Pk(HIFIVE_C[0] - 0.035, HIFIVE_C[1], HIFIVE_C[2])), P5 = J.pr(H5);
    const h5 = armOnto(J, shL, P5, H5[2], [0, -PALM_C], 0.3, hand("flat", 1, false), [1, 0.9, -0.25]);
    const up = k1(fr, [[539, 0], [544, 0.4]]);           // the start of the rise (frozen at 0.4: the hand stuck mid-air at CHEST height)
    const go = k1(f, [[FR1, 0], [583, 1], [587, 1], [594, 0]]);
    const uL = f < FR1 ? up : f < 587 ? lerp(0.4, 1, go) : go;
    // (QA fix A3) NO fist turn at all: after FOLLOW his LEFT goes from the open chest rest (back of the hand to the lens) straight into the
    // open palm-up shrug (the same per-joint open-hand turn as shot 1's 80-92, safeT on top: never a fist edge-on, never one digit)
    // two stages: the flat hand (back to the lens) first swings out to the shrug spot, fingers pointing OUT sideways (656-663); only then it
    // turns palm-up (663-672): the edge-on moment is a HORIZONTAL open hand (safeT cups it), never upright
    const midL = shrugArm(J, shL, 1, br, 0, hand("flat", 1, false));
    if (f < 656) aL = mixUp(J, shL, restL, h5, uL, 0.03);
    else if (f < 663) aL = mixUp(J, shL, restL, midL, k1(f, [[656, 0], [663, 1]]), 0.03);
    else aL = mixUp(J, shL, midL, shrugArm(J, shL, 1, br, 0), k1(f, [[663, 0], [672, 1]]), 0.0);
    // his RIGHT: the loose chest rest -> closes into the FOLLOW grip as it rises (594-600) -> (poof done 660) the grip OPENS in place into a flat
    // hand (back to the lens, fingers together, 660-665) -> the open palm-up shrug (665-676)
    const restR = restArm(J, shR, -1, br), fo = followArm(J, shR, br);
    const foOpen = arm3(J, shR, Wm(shR, -0.14, 0.08 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("flat", -1, false), { ha: -0.04 }), so = shrugArm(J, shR, -1, br, 0);
    const midR = shrugArm(J, shR, -1, br, 0, hand("flat", -1, false));
    if (f < 660) aR = mixUp(J, shR, restR, fo, k1(f, [[594, 0], [600, 1]]), 0.03);
    else if (f < 665) aR = mixUp(J, shR, fo, foOpen, k1(f, [[660, 0], [665, 1]]), 0.0);
    else if (f < 670) aR = mixUp(J, shR, foOpen, midR, k1(f, [[665, 0], [670, 1]]), 0.03);
    else aR = mixUp(J, shR, midR, so, k1(f, [[670, 0], [678, 1]]), 0.0);
    void meme;
  }
  // (QA fix A3) after FOLLOW (656+) the turns already happen with the hand HORIZONTAL (fingers out): safeT only cups, never swings it upright
  const td = !s1 && f >= 656 ? 0 : 1;
  aR = safeT(aR, -td); aL = safeT(aL, td);
  // ---- the held FOLLOW sign (card units): its board centre = story FOLLOW_C projected onto his card ----
  let follow: PsBeanS["follow"];
  if (!s1 && (E.sign > 0.003 || (E.poof > 0 && E.poof < 1))) {
    const g = palmOf(aR), popIn = f < 652, k = popIn ? E.sign : 1, sc = popIn ? 1 : 1 - E.poof;
    const bc = worldU(K, Pk(...FOLLOW_C), C);
    follow = { at: g, an: 0, k, sc, board: [bc[0] - g[0], bc[1] - g[1]] };
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(fr / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25, bot = 0, wide = 0;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let my: MyMouth | undefined;
  let look: P2 = [0, 0];
  const conf = s1 ? Hk.confused : E.confused;
  // THE LOOKS: the board (screen-left, lower), the flower (screen-left, low), PAL (screen-right, level)
  if (lookB > 0.001) look = [lerp(look[0], -0.8, lookB), lerp(look[1], 0.35, lookB)];
  if (watch > 0.001) look = [lerp(look[0], -0.75, watch), lerp(look[1], 0.6, watch)];
  if (lookP > 0.001) look = [lerp(look[0], 0.75, lookP), lerp(look[1], 0.05, lookP)];
  // THE "HUH?" (frame 0 == 688): one brow up (screen-left), the other level, a little wavy "meh" mouth
  if (conf > 0.01) {
    mA = "smile"; mB = "meh"; mk = conf;
    brow = [lerp(brow[0], -8, conf), lerp(brow[1], -2, conf)]; asym = lerp(asym, 12, conf); blush = lerp(blush, 0.2, conf);
  }
  if (take > 0.01) { brow = [lerp(brow[0], -20, take), lerp(brow[1], -18, take)]; wide = 0.3 * take; asym = lerp(asym, 4, take); }
  // "SERIOUSLY.": DEADPAN at the lens (a flat line, level eyes, the lower lids up a hair: never half-lidded), both brows flat
  if (s1 && Hk.deadpan > 0.01) {
    const d = Hk.deadpan;
    mA = mk > 0.5 ? mB : mA; mB = "flat"; mk = d;
    brow = [lerp(brow[0], 2, d), lerp(brow[1], 2, d)]; asym = lerp(asym, 0, d); bot = 0.28 * d; wide = lerp(wide, 0, d);
  }
  // watching the flower: a soft calm interest (a gentle smile)
  if (watch > 0.01 && Hk.react < 0.01) { mA = "smile"; mB = "smile"; mk = 0; brow = [lerp(brow[0], -6, watch), lerp(brow[1], -5, watch)]; bot = lerp(bot, 0.1, watch); }
  // THE LATE "oh!": brows UP, eyes wide, a small round dark "o" (no tongue), then a happy wonder (a smile)
  if (s1 && Hk.react > 0.01) {
    const r = Hk.react, o = k1(f, [[125, 0], [128, 1], [137, 1], [141, 0]]);
    brow = [lerp(brow[0], -20, r), lerp(brow[1], -17, r)]; wide = lerp(wide, 0.35, r); bot = lerp(bot, 0, r);
    mA = "content"; mB = "ooh"; mk = o; blush = lerp(blush, 0.45, r);
  }
  // shot 4: THE TURN TO PAL (a happy smile that starts to open) -> THE STUCK "CHEESE" (half-way) -> THE GRIN
  if (!s1 && meme > 0.001) {
    const ch = k1(fr, [[538, 0], [544, 0.8]]);
    const gr = Bu.grin;
    my = gr > 0.5 ? { kind: "grin", k: gr } : { kind: "cheese", k: lerp(ch, 0.9, cl(gr * 2)) };
    if (f < 540) { my = undefined; mA = "smile"; mB = "content"; mk = k1(f, [[538, 0.5], [540, 1]]); }
    // the frozen face: brows half up (a hopeful "here it comes"), eyes ROUND + level + open (never a blink), a touch of blush
    const hb = k1(fr, [[538, 0], [544, 0.5]]);
    brow = [lerp(-4, -14, hb), lerp(-4, -12, hb)]; wide = 0.18 * hb; blush = 0.35;
    // (QA fix B1) THE FREEZE reads as BUFFERING: the mouth STUCK mid-word (a lopsided half-open "uh-"), eyes blank + glassy straight ahead,
    // one brow stuck up (never his normal smile)
    if (fz > 0.5 && gr < 0.5) { my = { kind: "stuck", k: 0.7 }; brow = [-16, -6]; asym = 6; wide = 0.3; look = [0.0, 0.05]; }
    if (gr > 0.01) { brow = [lerp(brow[0], -13, gr), lerp(brow[1], -15, gr)]; bot = 0.1 * gr; wide = lerp(wide, 0.08, gr);   /* (QA fix B9) never half-lidded */ blush = 0.25 + 0.25 * gr; }
  }
  // FOLLOW: a proud closed grin at the lens
  if (!s1 && f >= 598 && E.grin2 > 0.01 && conf < 0.5) {
    const g2 = E.grin2;
    my = undefined; mA = "smile"; mB = "content"; mk = g2; brow = [lerp(-4, -12, g2), lerp(-4, -14, g2)]; bot = 0.08 * g2;   /* (QA fix B9) round happy eyes, never heavy lids */ blush = 0.25 + 0.2 * g2;
    if (f < 604) { const u = k1(f, [[598, 0], [604, 1]]); my = u < 0.5 ? { kind: "grin", k: 1 - u } : undefined; }
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const lid = fz > 0.5 ? 0 : Bl.any;
  const glassy = !s1 && meme > 0.001 ? fz * (1 - cl(Bu.grin * 2)) : 0;
  const eyes: Eyes = { R: { lid, bot: bot * (1 - lid), look, wide, glassy }, L: { lid, bot: bot * (1 - lid), look, wide, glassy } };
  const shine = s1 ? Hk.hit : 0;
  const s: PsBeanS = { light: lt, ph: Math.floor(fr / 2) % 2, pelvis, lean, legR, legL, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, follow, shine, my };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.9 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  if (follow) { const c: P2 = [follow.at[0] + follow.board[0], follow.at[1] + follow.board[1]]; pts.push([c[0] - FOLLOW_W * 0.6, c[1] - FOLLOW_H * 0.7], [c[0] + FOLLOW_W * 0.6, c[1] + FOLLOW_H * 0.7]); }
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, top, key: [legKey(legR), legKey(legL)] };
};
const cl = (x: number) => Math.max(0, Math.min(1, x));

// ---------------- the plan cache ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 4;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};

// ======================================================================================================================
// PAL's PLAN (shot 4)
// ======================================================================================================================
export type PalPlan = { K: Card; J: Proj; s: PalS; bb: BB; hc: P2 };
export const palPlan = (id: number, t: number, C: V3, lt = -2.3): PalPlan => {
  const f = t * FPS, fi = F(t), Bu = bufferAt(id, t), E = endAt(id, t);
  const S = palSoles(id, t), Fw = camOf(id, fi).F;
  const K: Card = { O: [S[0], S[1], S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }, J = projector(K, C);
  const br = cycSin(f, 1, 0.37);
  const wait = Bu.wait, glance = k1(f, [[561, 0], [565, 1], [572, 1], [576, 0]]);
  const hop = Math.max(0, Math.sin(((f - 583) / 8) * Math.PI)) * (f >= 583 && f < 591 ? 1 : 0);
  const lean = 0.004 * br - 0.03 * (1 - glance) * Bu.offer - 0.015 * wait * (1 - glance);   // leaning in toward BEAN (screen-left)
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.02 * UM * hop];
  const B = bodyPts(pelvis, lean);
  const shR: P2 = [B.shR[0], B.shR[1] - 0.003 * UM * br], shL: P2 = [B.shL[0], B.shL[1] - 0.003 * UM * br];
  // ---- the arms: his RIGHT = THE HIGH FIVE palm (screen-left, toward BEAN), his LEFT a loose rest at the chest ----
  const lowR = shrugArm(J, shR, -1, br, 1);
  const H0 = J.w3(Pk(HIFIVE_C[0] + 0.1, HIFIVE_C[1] + 0.02, HIFIVE_C[2])), H1 = J.w3(Pk(HIFIVE_C[0] + 0.035, HIFIVE_C[1], HIFIVE_C[2]));
  const nudge = k1(f, [[566, 0], [569, 1], [572, 0]]) * 0.25;   // "hello...?": a tiny patient nudge of the offered palm
  const hit = k1(f, [[578, 0], [583, 1]]);
  const Hm: T3 = [lerp(H0[0], H1[0], Math.max(hit, nudge)), lerp(H0[1], H1[1], hit), lerp(H0[2], H1[2], hit)];
  const offer = hi5Arm(J, shR, -1, J.pr(Hm), Hm[2], -0.3);
  let aR = mixUp(J, shR, lowR, offer, Bu.offer, 0.03);
  // THE WAVE (bye): the open palm up at shoulder height beside his head (screen-left side, clear of his face), rocking
  if (E.bye > 0.001) {
    const wg = Math.sin(((f - 640) / 4) * Math.PI);
    const wave = arm3(J, shR, Wm(shR, -0.17, -0.05, 0.14), [-1, 0.9, -0.2], hand("flat", -1, true), { ha: -0.25 + 0.3 * wg });
    aR = mixUp(J, shR, aR, wave, E.bye, 0.03);
  }
  let aL = restArm(J, shL, 1, br);
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the face ----
  const lookBean = 1 - glance;
  const grin = Math.max(Bu.grin, E.grin2 * 0.8, E.bye);
  const eyes = { lid: palBlinkAt(t), bot: 0.12 + 0.25 * grin, look: [lerp(0.05, -0.8, lookBean), lerp(-0.05, 0.02, lookBean)] as P2, wide: 0.12 * glance };
  const climb = wait * k1(f, [[552, 0.4], [578, 1]]);
  const brow: [number, number] = [lerp(-4, -22, Math.max(climb, glance * 0.8)) * (1 - grin) + -12 * grin, lerp(-4, -16, Math.max(climb, glance * 0.8)) * (1 - grin) + -14 * grin];
  let mouth: PalS["mouth"] = "smile", mk = 1;
  if (wait > 0.3 && grin < 0.3) mouth = climb > 0.75 ? "tight" : "smile";
  if (grin > 0.3) { mouth = "grin"; mk = 0.6 + 0.4 * grin; }
  const headDx = -0.012 * UM * lookBean, headDy = 0.003 * UM * br;
  const s: PalS = { light: lt, pelvis, lean, legR: standLeg2(pelvis, -1, -0.1), legL: standLeg2(pelvis, 1, 0.1), armR: aR, armL: aL,
    headTilt: -0.06 * lookBean + 0.05 * glance, headDx, headDy, eyes, brow, mouth, mk, blush: 0.3 + 0.3 * grin };
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.9 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(s.legR), ...legPts2(s.legL), ...armPts([aR, aL]), [300, 990]];
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc };
};
