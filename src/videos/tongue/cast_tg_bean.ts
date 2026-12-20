// OWNER: agent c (cast). BEAN (SITTING in the squashy armchair: the strain, the lean toward the glow bubble, the deflate, the scrunch, the
// ceiling stare, the blank, the curious / worried look up at the thought bubble, the slump + the gaze out of the window, the POP jolt +
// delight, the sheepish ask) + PAL (STANDING by the window like a quizmaster with his ROUND-CORNERED QUIZ CARD: the lamp tap, the glance up,
// the deadpan + the slow card-lower) for "Tongue" (every shot): each ONE character drawn on THREE camera-exact layers of the same card (the
// plane z = story seatAt(who, id)[2], yaw 0; card units = world metres x UM about SHOP: x = 300 + wx * UM, y = 975 - wy * UM, so every drawn
// point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's TEAL cardigan-knit with a mustard collar / PAL's LILAC shirt), the head (rlHead: BEAN =
//                                 messy brown hair + his red cartoon nose; PAL = CURLY BLACK hair), the face (one feeling per line: story
//                                 beanMoodAt / palMoodAt), the puffed cheeks (THE STRAIN + THE SCRUNCH), sweat
//   LAP   (nearer by LAP_DZ)      BEAN: the seated thighs on the armchair seat + SHORT CHUNKY rust corduroy shins down to the floor + ROUND tan
//                                 shoes (never thin tubes, nothing between the legs); PAL: two short chunky standing trouser legs + round shoes
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (bump-free four-lobe open palms / smooth fists only) + PAL's
//                                 QUIZ CARD (a round-cornered cream card, three blank drawn shapes: NO text) in his RIGHT (screen-left) mitten
// RULES: mittens only (open four-lobe palms / round fists: never a lone digit, no thumbs, no bumps), arms short + bent + sleeved, never across
// a face, NEVER a hand near the face (no chin / mouth / nose / temple "thinking" pose: the strain is the FACE + the head tilt + the strain
// puffs (fx)), never at the belly / in the lap; every transition LIFTED (mixArm). BEAN's REST (seated) = both forearms resting ON the
// armchair's fat round arms, a smooth fist each at the armrest front, OUT at his sides (never in the lap, never two fists side by side at the
// chest). THE DELIGHT (the POP jolt 558-586) = short bent sleeved arms with OPEN palms at SHOULDER height, splayed OUTWARD. THE SLUMP = the
// arms flopped wider on the armrests + a squash. GONE / THE SLUMP / THE POP = a squash / stretch of the WHOLE character about the seat (goneAt.sq,
// giveUpAt.sq, popAt.sq). PAL: the card hand at SHOULDER height (palCardAt.up 1) or CHEST height (0: never below); his free LEFT (screen-right)
// arm hangs relaxed at his side and reaches out at CHEST height with an OPEN palm to tap the lamp's round button (palTurnAt.lamp, the tap ON
// 379).
// LEAD PLACEHOLDER (step's mitten kit re-pointed: BEAN on the seated path, PAL on the standing path; the faces wired to the new moods; the arms
// first-pass): agent c BUILDS + tunes: frame 0's strain (+ the loop run-up 660-697), the lean, the deflate, THE SCRUNCH close-up (the big
// readable face), the ceiling stare, the blank + the slow blink, the lamps glance, the curious / worried looks, the slump + the window gaze, THE
// POP jolt + delight, the sheepish grin into the lens; PAL's quizmaster face, the lamp tap, the glance up, the DEADPAN + the slow card-lower,
// the amused smile, the card raise in the loop.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, TG_PAL, SHOP, FPS, GROUND_Y, CARD_W, CARD_H, ARM_H, ARM_DX, CHAIR_C, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt,
  strainAt, goneAt, scrunchAt, giveUpAt, popAt, palTurnAt, palCardAt, LAMP_BTN,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = TG_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
/** who SITS (the seated path: the hip on the seat point, the seated lap) vs STANDS (the standing path: the hip above the floor, standing legs) */
export const seated = (who: Sitter) => who === "bean";
export const SEAT_SC = 1;
/** a character's card for shot id (SHOP origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [SHOP[0], SHOP[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.12, HAND_DZ = 0.42;
/** BEAN's knees sit KNEE_D in front of his card plane (over the seat cushion's front): his LAP layer sits there too, IN FRONT of the armchair's
 *  cushion (its front face ~0.21 m in front of his plane), so the thighs + shins + shoes read in front of the chair, never behind it */
export const KNEE_D = 0.23, BEAN_LAP_DZ = 0.27;
export const lapDz = (who: Sitter, _id: number) => (seated(who) ? BEAN_LAP_DZ : LAP_DZ);
/** world metres (SHOP-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y for a hip at HIP_Y): chest height; YO = the drawn character's hip offset (floor / seat) */
const CHEST_MIN = 0.86;
let YO = 0, CHEST_PAL = 0;
// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
const MW = M(0.04), ML = M(0.05), MC = M(0.048);
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  const [E, W] = solveArm(S3, Wt, pole);
  return { S3, E3: E, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands on card point Pc at depth z (m toward the lens), mitten angle a; never below chest height */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0, low = false): MArm => {
  // (low = the relaxed REST pose only: a smooth fist hanging at the SIDE, out from the body, may sit under chest height)
  const Pq: P2 = low ? Pc : [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + YO - CHEST_PAL)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
/** (QA A6) PAL's hidden free arm: the elbow points DOWN + back (it projects inside his torso, never up past the shoulder like a raised tube) */
const PAL_BACK: V3u = [0.1, 0.85, -0.5];
const nrm = (v: V3u): V3u => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const FWD = 0.6;
/** blend two arm poses (IK re-solved, the mitten angle on the SHORTEST path, the transit LIFTED, the elbow swinging toward the lens) */
const mixArm = (J: Proj, a: MArm, b: MArm, u: number, lift = 0.03): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u) * UM, S = mix3u(a.S3, b.S3, u);
  const ea = nrm([a.E3[0] - a.S3[0], a.E3[1] - a.S3[1], a.E3[2] - a.S3[2]]), eb = nrm([b.E3[0] - b.S3[0], b.E3[1] - b.S3[1], b.E3[2] - b.S3[2]]);
  const pl = mix3u(ea, eb, u), fz = FWD * Math.sin(Math.PI * u);
  // (safety) a hand OPENS early on its way up + closes late on its way down: a raised hand is always an open four-lobe palm, never a half fist
  const fu = b.flat > a.flat ? cl01(u * 2.5) : cl01(u * 2.5 - 1.5);
  return solve(J, S, [W[0], W[1] - up, W[2]], [pl[0], pl[1], pl[2] + fz], lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, sm(fu)));
};

/** (step's QA A1 transit) a hanging REST arm -> a raised pose, run in PALM space: the mitten swings OUT first (x eases out), then UP (y eases
 *  in), the elbow keeping the rest pose's back-pointing pole early (never jutting out beside the waist: no hand-on-hip silhouette in any
 *  in-between), opening early (a raised hand is always an open palm) / closing late on the way back */
const swing = (J: Proj, A: MArm, Bf: MArm, S: V3u, u: number, za: number, zb: number, pole: V3u, p0?: V3u): MArm => {
  if (u <= 0) return A;
  if (u >= 1) return Bf;
  const pa = palmOf(A), pb = palmOf(Bf), ux = 1 - (1 - u) * (1 - u), uy = u * u, sd = pole[0] < 0 ? -1 : 1;
  const pl = mix3u(p0 ?? [sd * 0.3, 0.1, -0.95], pole, sm(u));
  const fl = Bf.flat > A.flat ? lerp(A.flat, Bf.flat, sm(cl01(u * 2.5))) : lerp(A.flat, Bf.flat, sm(cl01(u * 2.5 - 1.5)));
  // (QA B7) the mitten turns to its target angle EARLY (an opening palm faces up + out while it rises: never two sideways fist profiles mid-way)
  return armTo(J, S, [lerp(pa[0], pb[0], ux), lerp(pa[1], pb[1], uy)], lerp(za, zb, u), lerpAng(A.a, Bf.a, sm(cl01(u * 1.7))), pl, fl, true);
};

// ---------------- PAL's QUIZ CARD (held item) ----------------
/** THE QUIZ CARD as drawn (card units): c = its centre just in front of PAL's RIGHT (screen-left) mitten, k = depth scale, a = its tilt */
export type QuizCard = { c: P2; k: number; a: number } | null;

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "grin"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
const dWavy = (u: number) => 6 + 3 * Math.sin(u * 5);

export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; card: QuizCard; puff: number; floor: number; sq: number; lg: SitLeg[] | null;
  /** (QA A6) PAL's free LEFT arm is drawn BEHIND the torso (hanging relaxed behind his back) while its palm is inside his silhouette */
  backL: boolean;
};
/** BEAN's seated leg (card units, projected camera-exact): the hip-line top, the KNEE (toward the lens), the ankle, the shoe + their depth
 *  scales */
export type SitLeg = { sd: -1 | 1; top: P2; knee: P2; ank: P2; shoe: P2; kk: number; ka: number; ks: number };

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", sit = seated(who);
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Sr = strainAt(t), Go = goneAt(t), Sc = scrunchAt(t), Gu = giveUpAt(t), Po = popAt(t), Pt = palTurnAt(t), Pc = palCardAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const seat = seatAt(who, id);
  const base: V3 = [seat[0] - SHOP[0], seat[1] - SHOP[1], seat[2] - SHOP[2]];
  // the squash / stretch of the whole bean (GONE's deflate, THE SLUMP, THE POP's stretch): the WHOLE drawing is scaled about the seat
  const sq = bean ? Go.sq + Gu.sq + Po.sq : 0;
  // THE LEAN (toward the glowing bubble: up + toward screen-centre) tilts the body frame; THE SLUMP sinks the hip a touch
  const phi = bean ? -0.09 * sm(Sr.lean) : 0;
  YO = sit ? base[1] + 0.06 - HIP_Y - (bean ? 0.03 * Gu.k + 0.02 * Go.deflate : 0) : base[1] + HIP_Y - 0.56;
  CHEST_PAL = sit ? 0.05 : 0;
  const hip: P2 = [base[0], HIP_Y + YO + br * 0.4];
  /** a card point at world x, at height y ABOVE the drawn hip line (shifted by YO) */
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  h.noNostrils = true;
  // default look: BEAN up at the glow bubble (a little up + toward screen-centre), PAL at BEAN (screen-left, down a touch)
  const lk0: P2 = bean ? [0.2, -0.4] : [-0.55, 0.2];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0, puff = 0;
  const hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    // THE STRAIN (frame 0 + the hook): eyes squeezed half shut, cheeks puffed, a wobbly closed mouth, the head tilted + trembling, a sweat drop
    if (Bm.strain > 0.001) { const k = Bm.strain * (1 - 0.6 * Bm.eager); setEyes({ lid: 0.7, bot: 0.3, look: [0.25, -0.3] }, k); setBrows([12, -2], k); puff = Math.max(puff, 0.7 * k); mouth = curve(9, dWavy); sweat = Math.max(sweat, 0.5 * Bm.strain); tilt += 0.08 * Bm.strain + 0.012 * Bm.strain * Sr.wob; headDx += 0.004 * Bm.strain * Sr.wob; blink = 0; }
    if (Bm.eager > 0.001) { const k = Bm.eager; setEyes({ lid: 0, wide: 0.7, look: [0.3, -0.75] }, k); setBrows([-10, -4], k); wide = Math.max(wide, 0.55 * k * (0.6 + 0.4 * Sr.lean)); headDy += 0.03 * Sr.lean; headDx += 0.03 * Sr.lean; blink = 0; }
    if (Bm.deflate > 0.001) { const k = Bm.deflate; setEyes({ lid: 0.55, bot: 0.1, look: [0.1, 0.4] }, k); setBrows([6, 8], k); mouth = curve(9, dWavy); headDy += 0.03 * k; tilt -= 0.06 * k; }
    if (Bm.scrunch > 0.001) { const k = Bm.scrunch; setEyes({ lid: 0.95, bot: 0.25 }, k); setBrows([14, -4], k); puff = Math.max(puff, k); mouth = curve(8, dWavy); sweat = Math.max(sweat, k); tilt += 0.015 * k * Sc.wob; headDx += 0.005 * k * Sc.wob; blink = 0; }
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.5, look: [-0.3, -0.95] }, k); setBrows([-8, -3], k); headDy -= 0.02 * k; tilt -= 0.05 * k; mouth = curve(8, dFlat); }
    if (Bm.blank > 0.001) { const k = Bm.blank; setEyes({ lid: 0.25, bot: 0.05, look: [0, 0.05] }, k); setBrows([0, 0], k); mouth = curve(8, dFlat); }
    if (Bm.lamps > 0.001) { const k = Bm.lamps; setEyes({ lid: 0, wide: 0.5, look: [0.8, -0.2] }, k); setBrows([-8, -3], k); }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0.05, wide: 0.55, look: [0.15, -0.9] }, k); setBrows([-9, -2], k); browUp = 8 * k; mouth = curve(10, dSmile); }
    if (Bm.worried > 0.001) { const k = Bm.worried; wide = Math.max(wide, 0.8 * k); setEyes({ look: [0.5, -0.8] }, k); setBrows([-14, -6], k); mouth = curve(8, dWavy); blink = 0; }
    if (Bm.frantic > 0.001) { const k = Bm.frantic; setEyes({ lid: 0.6, bot: 0.25, look: [0.1, -0.6] }, k); setBrows([12, -4], k); puff = Math.max(puff, 0.6 * k); mouth = curve(8, dWavy); sweat = Math.max(sweat, k); tilt += 0.012 * k * Sr.wob; blink = 0; }
    if (Bm.slump > 0.001) { const k = Bm.slump; setEyes({ lid: 0.5, bot: 0.12 }, k); setBrows([4, 6], k); mouth = curve(10, dFlat); headDy += 0.03 * k; tilt -= 0.08 * k; puff = 0; }
    if (Bm.lookWin > 0.001) { const k = Bm.lookWin; setEyes({ look: [0.75, -0.35] }, k); }
    if (Bm.delight > 0.001) { const k = Bm.delight; wide = Math.max(wide, 0.6 * k); setEyes({ look: [0.2, -0.5] }, k); setBrows([-14, -8], k); browUp = Math.max(browUp, 10 * k); blush = lerp(blush, 0.8, k); mouth = { kind: "grin", k: 0.8 * k }; headDy -= 0.02 * k; puff = 0; sweat = 0; blink = 0; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.sheepish > 0.001) { const g = Bm.sheepish; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.9, g); mouth = g > 0.4 ? { kind: "grin", k: 0.55 * g } : curve(14, dSmile); }
  } else {
    // PAL by the window: the patient QUIZMASTER (default: one brow up, a small expectant closed smile, looking at BEAN), the lamp turn, the
    // glance up at the thought bubble, THE DEADPAN (unblinking), amused
    if (Pm.quiz > 0.001) { const k = Pm.quiz; browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
    if (Pm.lamp > 0.001) { const k = Pm.lamp; setEyes({ lid: 0.1, look: [0.85, 0.3] }, k); headDx += 0.02 * k; }
    if (Pm.lookUp > 0.001) { const k = Pm.lookUp; setEyes({ lid: 0, wide: 0.5, look: [-0.6, -0.8] }, k); setBrows([-8, -3], k); }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.55, bot: 0.1, look: [-0.7, 0.15] }, k); setBrows([3, 3], k); browUp = lerp(browUp, 0, k); if (k > 0.4) mouth = curve(9, dFlat); blink = 0; }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  let armR: MArm, armL: MArm, card: QuizCard = null, backL = false;
  if (bean) {
    // REST (seated): both forearms resting ON the armchair's fat round arms, a smooth fist each at the armrest front, OUT at his sides (never
    // in the lap, never side by side at the chest); THE SLUMP flops them a touch wider + lower
    // (QA B1) the fists are PLANTED on top of the armrest rolls near their fronts (a real 3D point on the roll, projected camera-exact), the
    // elbows bent back + out along the roll: short bent forearms resting ON the armrests (never a straight diagonal sleeve, never hovering)
    const ax = CHAIR_C[0] - SHOP[0], ay = ARM_H + 0.045 - 0.015 * Gu.k, dx = ARM_DX - 0.07 + 0.03 * Gu.k, rz = 0.2;
    const onRoll = (x: number): P2 => { const q = U(x, ay); return J.pr([q[0], q[1], M(rz)]); };
    const restR = armTo(J, SR, onRoll(ax - dx), rz, Math.PI + 0.15, [-0.8, 0.1, -0.6], 0, true);
    const restL = armTo(J, SL, onRoll(ax + dx), rz, Math.PI - 0.15, [0.8, 0.1, -0.6], 0, true);
    armR = restR; armL = restL;
    // THE DELIGHT (THE POP jolt): OPEN palms at SHOULDER height, splayed OUTWARD (the forearms leaning out, never upright bars), short bent
    // sleeves, the elbows out; a small loop-safe wiggle
    const fl = 0.02 * cycSin(f, 6), fy = 1.03 + fl;
    const fR = armTo(J, SR, Uy(hip[0] - 0.45, fy), 0.14, -1.15, [-0.9, 0.35, 0.3], 1), fL = armTo(J, SL, Uy(hip[0] + 0.34, fy + 0.03), 0.14, 1.1, [0.9, 0.35, 0.3], 1);   // (the PAL side a touch narrower: clear of PAL's card + body)
    const fk = sm(cl01(Po.jolt * (1 - Bm.lookCam)));
    // (step QA A1) the transit runs in PALM space: out first, then up (never an upright forearm bar, never a hand passing the face)
    if (fk > 0) { armR = swing(J, restR, fR, SR, fk, rz, 0.14, [-0.9, 0.35, 0.3]); armL = swing(J, restL, fL, SL, fk, rz, 0.14, [0.9, 0.35, 0.3]); }
  } else {
    // PAL standing: the QUIZ CARD in ONE smooth fist (his RIGHT, screen-left) OUT at his shoulder side toward BEAN, well clear of his face:
    // the fist at upper-chest height (up) or chest height (down: never below), the card standing on it beside (never over) the face
    const up = sm(Pc.up), cy = lerp(0.9, 1.0, up) + 0.005 * Pc.wag, z = 0.2, kk = J.k(M(z));
    // (QA A2) the GRIP: a SIDEWAYS smooth fist (fingers pointing at the card's centre, screen-left) clamped on the card's RIGHT SIDE EDGE; the
    // card is drawn IN FRONT of the mitten (drawSitHands), so only the heel + the cuff show beside the card edge: never an upright oval.
    // (lowered = the deadpan + the ask: the card comes in to the front of his chest-left, the grip still sideways on its edge)
    const ca = -0.06 * up + 0.02 * Pc.wag;
    armR = armTo(J, SR, Uy(hip[0] - lerp(0.1, 0.38, up), cy), z, -Math.PI / 2 + ca, [-0.6, 0.55, 0.5]);
    const pc = palmOf(armR), off = rotH([-M(CARD_W / 2 - 0.035) * kk, -M(0.005) * kk], ca);
    card = { c: [pc[0] + off[0], pc[1] + off[1]], k: kk, a: ca };
    // the free LEFT (screen-right) arm: relaxed at his side (a smooth fist slightly out from the body); THE LAMP TAP = an OPEN palm at CHEST
    // height laid ON the lamp's round button AS SEEN FROM THE LENS (the button projected onto PAL's own card plane), the hand kept ON / in
    // front of his card plane (never reaching behind it), a little press toward the button ON 379
    // (QA A6) REST = the free arm hangs relaxed BEHIND his back (the hand hidden behind the torso at chest height, the elbow back: drawn
    // behind the torso), never at the hip. THE TAP = it swings OUT of the silhouette at chest height and arcs UP onto the lamp button with an
    // OPEN four-lobe palm (chest height or above all the way: never a low swing)
    const restL = armTo(J, SL, Uy(hip[0] + 0.08, 0.92), -0.1, Math.PI - 0.1, PAL_BACK, 0, true);
    const bs = J.pr(J.w3([SHOP[0] + LAMP_BTN[0], SHOP[1] + LAMP_BTN[1], SHOP[2] + LAMP_BTN[2]]));
    const tz = 0.06, press = 0.012 * Pt.tap;
    const tgt: P2 = [bs[0] - M(0.01), Math.min(bs[1] + M(press) - M(0.01), U(0, CHEST_MIN + YO + 0.06)[1])];
    const tapL = armTo(J, SL, tgt, tz, 0.75, [0.75, 0.45, 0.25], 1);   // (the open palm faces the lamp, fingers up-out: its four lobes read)
    const lk = sm(Pt.lamp);
    armL = lk <= 0 ? restL : lk >= 1 ? tapL : swing(J, restL, tapL, SL, lk, -0.1, tz, [0.75, 0.45, 0.25], PAL_BACK);
    backL = palmOf(armL)[0] < U(hip[0] + 0.2, 0)[0];
  }
  // BEAN's SEATED LEGS: the thighs run forward over the seat cushion to the KNEES (KNEE_D toward the lens), the chunky shins drop down the
  // cushion front to the floor, the round shoes rest on the boards in front of the armchair (all projected camera-exact onto his card)
  let lg: SitLeg[] | null = null;
  if (sit) {
    const fl = GROUND_Y, P3 = (x: number, y: number, d: number): P2 => { const q = U(x, y); return J.pr([q[0], q[1], M(d)]); };
    lg = ([-1, 1] as (-1 | 1)[]).map((sd) => {
      const x = hip[0] + sd * 0.1, ky = hip[1] - 0.075;
      return { sd, top: U(x, hip[1] - 0.02), knee: P3(x + sd * 0.01, ky, KNEE_D), ank: P3(x + sd * 0.015, fl + 0.1, KNEE_D + 0.02), shoe: P3(x + sd * 0.03, fl + 0.055, KNEE_D + 0.06), kk: J.k(M(KNEE_D)), ka: J.k(M(KNEE_D + 0.02)), ks: J.k(M(KNEE_D + 0.06)) };
    });
  }
  return { who, id, f, lt, hip, phi, hc, tilt, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR, armL, card, puff, floor: sit ? GROUND_Y : base[1], sq, lg, backL };
};


/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id), C), lt);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (m.kind === "curve") { p.stroke(m.pts, 6.5); return; }
  // a CLOSED happy grin: a wide deep smile curve (never an open mouth showing inside)
  const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
  p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : [P.palShirt, P.palShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved top (BEAN: a chunky mustard knit with a ribbed neck; PAL: a lilac shirt) */
const torso = (p: Pen, s: Sit) => {
  // BEAN: a long chunky knit bean body down to TORSO_LO under the hip line (so his trouser legs stay SHORT); PAL: the seated shirt
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, bn ? 0.215 + s.br * 0.3 : 0.25 + s.br * 0.3), RX = M(bn ? 0.225 : 0.205), RY = M(bn ? 0.315 : 0.27);
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    if (s.who === "bean") p.clip(pts, () => { for (let i = -4; i <= 4; i++) p.stroke([[i * M(0.045), -RY], [i * M(0.045), RY]], 3, rgba(c1, 0.35)); });
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
  if (s.who === "bean") { const cl = bodyU(s.hip, s.phi, 0, 0.5); p.poly(rrect(cl[0] - M(0.08), cl[1] - M(0.02), cl[0] + M(0.08), cl[1] + M(0.025), 12), P.collar, 4.5); }
};
const SLV_W = M(0.09);
const sleeve = (p: Pen, A: MArm, s: Sit, cuff = true) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const path = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
  const k = (A.hk + 1) / 2;
  p.stroke(path, SLV_W * k + 10, INK); p.stroke(path, SLV_W * k, c0);
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), SLV_W * 0.26, rgba(c1, 0.4));
  // (QA A1 / A3) the cuff follows the MITTEN's own axis (the wrist bends inside the sleeve), a short band tucked right under the heel and no
  // wider than it: never a separate upright bar beside the hand, never a side bump that could read as a thumb
  if (!cuff) return;
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], cw = Math.min(SLV_W * 0.5, MW * 0.95) * A.hk, L = M(0.024) * A.hk;
  const W2: P2 = [W[0] - u[0] * M(0.004) * A.hk, W[1] - u[1] * M(0.004) * A.hk], c: P2 = [W2[0] + u[0] * L, W2[1] + u[1] * L];
  p.stroke([W, c], SLV_W * k * 0.9 + 10, INK); p.stroke([W, c], SLV_W * k * 0.9, c0);
  p.poly([[c[0] + n[0] * cw, c[1] + n[1] * cw], [W2[0] + n[0] * cw, W2[1] + n[1] * cw], [W2[0] - n[0] * cw, W2[1] - n[1] * cw], [c[0] - n[0] * cw, c[1] - n[1] * cw]], P.cuff, 4);
};
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  // (QA B7) the open palm is WIDER with DEEPER, equal finger lobes (it must read as an open hand at phone size, never as a knuckled fist)
  const f = cl01(fl), w = w0 * (1 + 0.42 * f), l = l0 * (1 + 0.8 * f), cy = -c0 * (1 + 0.68 * f);
  const ex = 2 + 3.2 * f, lob = l * 0.27 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 3.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  const dips: P2[] = [-0.5, 0, 0.5].map((ux) => [ux * w, cy - l * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex) + lob]);
  return { pts, w, l, cy, dips };
};
/** draw one mitten (open palm / fist) at card point W, angle a, scale k (cast_et_barista uses it too: ONE mitten design) */
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, SKIN_B, "#e8a888", -2.3, S.w, 0.35);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);

    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm) => drawMitt(p, A.W, A.a, A.hk * (1 + 0.15 * cl01(A.flat)), A.flat);
/** a soft DOT EYE (head-local, centred on the eye): lid 0 open .. 1 shut, look shifts the dot, bot a small lower squint */
const dotEye = (p: Pen, e: E1, gloss: number, r0 = 15) => {
  const lid = cl01(e.lid), rx = r0 + 3 * cl01(e.wide ?? 0), ry = r0 * 1.33 + 3 * cl01(e.wide ?? 0), lk = e.look ?? [0, 0];
  const cx = lk[0] * 7, cy = 2 + lk[1] * 6;
  if (lid > 0.88) { p.g.lineCap = "round"; p.stroke(thru([cx - rx - 3, cy - 1], [cx, cy + 7], [cx + rx + 3, cy - 1], 10), 6.5); return; }
  const yl = cy - ry + 2 * ry * lid * 0.9, yb = cy + ry - 2 * ry * cl01(e.bot ?? 0) * 0.35;
  const pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([cx + rx * Math.cos(a), Math.min(yb, Math.max(yl, cy + ry * Math.sin(a)))]); }
  p.poly(pts, "#2a1a20", 0);
  const k = gloss * cl01(1 - lid * 1.4);
  if (k > 0.02) alpha(p, k, () => { p.clip(pts, () => { p.dot(cx - 5, cy - 7, 5.5, rgba(WHITE, 0.95)); p.dot(cx + 5, cy + 7, 2.6, rgba(WHITE, 0.85)); }); });
  if (lid > 0.04) { const w = rx * Math.sqrt(Math.max(0, 1 - ((yl - cy) / ry) ** 2)) + 4; p.g.lineCap = "round"; p.stroke([[cx - w, yl], [cx + w, yl]], 6); }
};
/** cute WIDE eye (head-local): a big round WHITE (ink ring) + a dark round pupil + two shines (the alarm / the frantic) */
export const wideEye = (p: Pen, look: P2, k: number, lid = 0, r0 = 21, pr0 = 9.5) => {
  const rx = r0 * (1 + 0.15 * k), ry = rx * 1.12, cx = look[0] * 4, cy = look[1] * 4;
  p.ell(cx, cy, rx, ry, P.eyeWhite, 4.5);
  const pr = pr0, px = cx + look[0] * rx * 0.35, py = cy + look[1] * ry * 0.35;
  p.dot(px, py, pr, P.pupil); p.dot(px - pr * 0.4, py - pr * 0.45, pr * 0.42, rgba(WHITE, 0.95)); p.dot(px + pr * 0.35, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.8));
  if (lid > 0.04) { const yl = cy - ry + 2 * ry * cl01(lid) * 0.9; p.clip(rrect(cx - rx - 2, cy - ry - 6, cx + rx + 2, yl, 4), () => p.ell(cx, cy, rx + 1, ry + 1, SKIN_B, 0)); p.g.lineCap = "round"; p.stroke([[cx - rx, yl], [cx + rx, yl]], 5); }
};
/** cute light-blue SWEAT TEARDROPS on the forehead (1-3 by amount; head-local) */
export const sweatDrops = (p: Pen, amt: number, top = -0.5 * B_A) => {
  const n = amt > 0.85 ? 3 : amt > 0.45 ? 2 : amt > 0.05 ? 1 : 0;
  const at: P2[] = [[-0.42 * B_A, top], [0.5 * B_A, top + 10], [-0.12 * B_A, top - 14]];
  for (let i = 0; i < n; i++) {
    const [x, y] = at[i], r = 9;
    const pts: P2[] = [];
    for (let j = 0; j <= 24; j++) { const a = (j / 24) * Math.PI * 2; const pull = Math.max(0, -Math.sin(a)); pts.push([x + r * Math.cos(a) * (1 - 0.75 * pull), y + r * Math.sin(a) - pull * r * 0.9]); }
    p.poly(pts, P.sweat, 3.5); p.dot(x - 3, y - 1, 2.6, P.sweatHi);
  }
};
/** THE SQUASH / STRETCH (THE LURCH + THE PLOP): the whole drawing scaled about the feet (sq < 0 = squash: wider + shorter) */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { if (Math.abs(s.sq) < 1e-4) return q; const [sx, sy] = sqS(s), o = sqFoot(s); return [o[0] + (q[0] - o[0]) * sx, o[1] + (q[1] - o[1]) * sy]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  if (Math.abs(s.sq) < 1e-4) { fn(); return; }
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head + the face (+ PAL's curly black hair, the puffing cheeks, sweat) */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => drawSitBody0(p, s));
const drawSitBody0 = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  // (QA A6) PAL's free arm hanging BEHIND his back: drawn before (= behind) the torso
  // (only the sleeve: the hand is hidden behind his back, so no pale mitten edge can peek out beside the torso)
  if (s.backL) sleeve(p, s.armL, s, false);
  // (the torso first)
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    // THE PUFF: both cheeks PUFF out round (a closed mouth: BEAN catching his breath, PAL munching his snack)
    if (s.puff > 0.02) for (const sd of [-1, 1]) {
      const cx = sd * 0.74 * B_A, cy = 0.34 * B_A, rx = 0.27 * B_A * s.puff, ry = 0.25 * B_A * s.puff;
      p.ell(cx, cy, rx, ry, SKIN_B, 0);
      const arc: P2[] = []; for (let i = 0; i <= 14; i++) { const a = -1.15 + (2.3 * i) / 14; arc.push([cx + sd * Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
      p.g.lineCap = "round"; p.stroke(arc, 5.5);
    }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const wk = sm(s.wide);
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
      });
    }
    // the BROWS: brows = [inner, outer] offsets (negative = up), browUp lifts the screen-right brow
    {
      const wd = cl01(s.eyes[0].wide ?? 0), topDot = EYE_Y + 2 - (20 + 3 * wd), topWide = EYE_Y - 21 * 1.12, by = lerp(topDot, topWide, wk) - 13;
      for (const sd of [-1, 1] as (-1 | 1)[]) {
        const b = s.brows, up = sd > 0 ? s.browUp : 0, a: P2 = [sd * (EYE_X - 19), by + b[0] - up], c: P2 = [sd * (EYE_X + 22), by + b[1] + 3 - up], m: P2 = [sd * (EYE_X + 1), (a[1] + c[1]) / 2 - 4];
        const pts = thru(a, m, c, 10);
        p.g.lineCap = "round"; p.stroke(pts, 8.5 + 6, s.who === "bean" ? "#9a6a48" : rgba(SKIN_B, 0.9)); p.stroke(pts, 8.5);
      }
    }
    drawMouth(p, s.mouth);
    sweatDrops(p, s.sweat);
  }, HEAD_K * s.hs);
  p.ol = olS;
};
/** the LEGS (LAP layer). BEAN (seated): the thigh mass resting on the armchair seat toward the lens + two SHORT CHUNKY rust shins down to the
 *  floor + ROUND tan shoes; PAL (standing): two short chunky olive trouser legs + round shoes (nothing between the legs, never thin tubes) */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const shoe = (x: number, sd: number, col: string) => {
    const sc = U0(x + sd * 0.02, s.floor + 0.05), rx = M(0.105), ry = M(0.062);
    local(p, sc[0], sc[1], sd * 0.06, () => {
      p.ell(0, ry * 0.45, rx * 1.02, ry * 0.42, P.sole, 4);
      p.ell(0, 0, rx, ry, col, 5);
      p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.45), 0);
    });
  };
  if (s.who === "pal") {
    const top = s.hip[1] - 0.04;
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const x = s.hip[0] + sd * 0.085, k0 = U0(x - 0.08, top), k1v = U0(x + 0.08, s.floor + 0.07);
      p.shadedFill(rrect(k0[0], k0[1], k1v[0], k1v[1], 26), P.palShorts, "#3a4a2a", s.lt, M(0.08), 0.35); p.poly(rrect(k0[0], k0[1], k1v[0], k1v[1], 26), null, 5);
      shoe(x, sd, P.palShoe);
    }
    const hy0 = U0(0, s.hip[1] - 0.02)[1];
    p.clip(rrect(U0(hx - 0.6, 0)[0], hy0, U0(hx + 0.6, 0)[0], hy0 + M(1.5), 0), () => torso(p, s));
    return;
  }
  // BEAN seated: per leg a chunky SHIN from the knee down to the floor (behind), a rolled cuff, the ROUND shoe on the boards (toe toward the
  // lens), then the THIGH running forward from the hip line to the round KNEE (in front); the knit's hem over the thigh tops
  const L = s.lg ?? [];
  for (const l of L) {
    const w = M(0.09);
    const sh = capsule(l.knee, l.ank, w * l.kk, w * l.ka * 0.96);
    p.shadedFill(sh, P.shorts, P.shortsDk, s.lt, w, 0.35); p.poly(sh, null, 5);
    p.poly(rrect(l.ank[0] - w * l.ka * 1.04, l.ank[1] - M(0.045) * l.ka, l.ank[0] + w * l.ka * 1.04, l.ank[1] + M(0.0) * l.ka, 10), P.shortsDk, 4);
  }
  for (const l of L) shoe2(p, s, l);
  // ONE merged LAP (both thighs as one soft rounded trouser mass over the seat, its rounded front = the knees: never two separate balls)
  if (L.length === 2) {
    const kb = Math.max(L[0].knee[1], L[1].knee[1]) + M(0.075) * L[0].kk, top = U0(0, s.hip[1] + 0.04)[1];
    const x0 = Math.min(L[0].knee[0], L[1].knee[0]) - M(0.1) * L[0].kk, x1 = Math.max(L[0].knee[0], L[1].knee[0]) + M(0.1) * L[0].kk;
    const lap = rrect(x0, top, x1, kb, M(0.085) * L[0].kk);
    p.shadedFill(lap, P.shorts, P.shortsDk, s.lt, (x1 - x0) / 2, 0.35); p.inkRing(lap, 5, 6, 0.4);
    p.ell((x0 + x1) / 2 - (x1 - x0) * 0.22, kb - M(0.06), (x1 - x0) * 0.16, M(0.02), rgba(WHITE, 0.16), 0);
  }
  // the knit's hem redrawn over the lap's top (from the lap's top edge down: the sweater sits ON the lap)
  const hy0 = U0(0, s.hip[1] + 0.05)[1];
  p.clip(rrect(U0(hx - 0.6, 0)[0], hy0, U0(hx + 0.6, 0)[0], hy0 + M(1.5), 0), () => torso(p, s));
};
/** a soft capsule outline from a (radius ra) to b (radius rb) */
const capsule = (a: P2, b: P2, ra: number, rb: number, n = 18): P2[] => {
  const an = Math.atan2(b[1] - a[1], b[0] - a[0]), pts: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = an + Math.PI / 2 + (Math.PI * i) / n; pts.push([a[0] + Math.cos(t) * ra, a[1] + Math.sin(t) * ra]); }
  for (let i = 0; i <= n; i++) { const t = an - Math.PI / 2 + (Math.PI * i) / n; pts.push([b[0] + Math.cos(t) * rb, b[1] + Math.sin(t) * rb]); }
  return pts;
};
/** BEAN's ROUND tan shoe on the boards in front of the armchair (toe toward the lens: a fat round oval, a cream sole, a shine) */
const shoe2 = (p: Pen, s: Sit, l: SitLeg) => {
  const rx = M(0.108) * l.ks, ry = M(0.07) * l.ks;
  local(p, l.shoe[0], l.shoe[1], l.sd * 0.08, () => {
    p.ell(0, ry * 0.45, rx * 1.02, ry * 0.45, P.sole, 4);
    p.ell(0, 0, rx, ry, P.shoe, 5);
    p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.45), 0);
  });
  void s;
};
export const drawSitLap = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; legs(p, s); p.ol = olS; });
/** PAL's QUIZ CARD (local): a round-cornered cream card with three blank drawn shapes (circle / triangle / square): NO text */
const drawCard = (p: Pen, Q: NonNullable<QuizCard>) => {
  local(p, Q.c[0], Q.c[1], Q.a, () => {
    const w = M(CARD_W) / 2, h = M(CARD_H) / 2, r = h * 0.28;
    p.poly(rrect(-w, -h, w, h, r * 1.4), P.quizCard, 5);
    p.dot(-w * 0.55, 0, r, P.shapeA);
    p.poly([[0, -r], [r * 1.05, r * 0.8], [-r * 1.05, r * 0.8]], P.shapeB, 3.5);
    p.poly(rrect(w * 0.55 - r * 0.85, -r * 0.85, w * 0.55 + r * 0.85, r * 0.85, r * 0.3), P.shapeC, 3.5);
  }, Q.k);
};
/** HANDS layer: the sleeves, PAL's quiz card (under the mittens), the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  if (!s.backL) sleeve(p, s.armL, s);
  sleeve(p, s.armR, s);
  if (!s.backL) mitten(p, s.armL);
  mitten(p, s.armR);
  // (QA A2) the card IN FRONT of the gripping mitten (only its heel + cuff peek out beside the card's side edge)
  if (s.card) drawCard(p, s.card);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => {
  const pts: P2[] = [U(s.hip[0] - 0.4, s.floor - 0.05), U(s.hip[0] + 0.4, s.hip[1] + 0.12)];
  for (const l of s.lg ?? []) pts.push([l.shoe[0] - M(0.16) * l.ks, l.shoe[1] - M(0.12) * l.ks], [l.shoe[0] + M(0.16) * l.ks, l.shoe[1] + M(0.12) * l.ks], [l.knee[0] - M(0.13), l.knee[1] + M(0.13)]);
  return pts.map((q) => sqT(s, q));
};
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.card) { const e = M(CARD_W) * 0.7 * s.card.k; pts.push([s.card.c[0] - e, s.card.c[1] - e], [s.card.c[0] + e, s.card.c[1] + e]); }
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose (head-local) */
export const NOSE_HY = NOSE_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
