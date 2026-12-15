// OWNER: agent c (cast). BEAN's PLAN for "Right Ear" (shots 1 + 4, STANDING on the pavement at BEAN_L beside his friend): every pose of his
// card as a pure function of (id, t), keyed off story.ts (blinkAt, hookAt, endAt, memeAt). The drawing is cast_re_bean.ts.
// THE HAND LAW: every hand is THE CUP (his LEFT, a relaxed curved hand, fingers together, beside his mouth at HEAD height on the friend's side,
// never over his mouth / face), a GRIP (the phone in his RIGHT fist at chest height; the charger in his LEFT fist; the FOLLOW pole in his
// RIGHT fist at chest height, the board SCREEN-LEFT beside his head), THE THUMBS-UP (THE MEME: his LEFT fist round the charger at chest
// height, the thumb up: no finger ever extended) or a REST (a loose hand in front of his CHEST). Every move blends WRIST TARGETS on paths that
// never dip (mixUp) and the hands per joint; safeT wherever a twist passes edge-on. No hand ever below his chest line; arms never cross his
// face.
//   SHOT 1: FRAME 0 = leaning in beside the friend (the heads a hand's width apart), THE CUP, a cheeky grin (eyes sliding to the lens, one brow
//     up), the phone at chest height; 0-8 straightens, the cup comes down; "favor?" 10: the phone held up (battery EMPTY), the pleading puppy
//     face; 30-40 the phone down; 41-52 leans back in + THE CUP + the cheeky grin, whispering through "right ear".
//   SHOT 4: whispering (THE CUP) 545-580; 580-592 the cup comes down, he straightens + turns to the lens; 592-602 his LEFT hand reaches to the
//     hand-off point (RE_HANDOFF, chest height between them) WITHOUT LOOKING (his face already on the lens: THE MEME), takes the charger ON
//     602, 602-608 brings it back up as THE THUMBS-UP (the charger in the fist, the thumb up) at chest height, the brows bounce twice
//     (memeAt.wiggle), smug half-lidded eyes, a closed-mouth smirk, a little tilt; the phone's battery fills 600-612; 612-618 the phone + the
//     charger shrink; FOLLOW 619-684 in his RIGHT fist; the POOF; the phone pops back 686-694; 690-706 leans back in + THE CUP + the cheeky
//     grin = FRAME 0 (THE LOOP).
import { V3, FPS, STREET, hookAt, endAt, memeAt, blinkAt, beanSoles, cycSin } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { UM, handP, PALM_C, BEAN_SC, HandP, palmOf, handAng } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { ReBeanS, Eyes, FOLLOW_W, FOLLOW_H } from "./cast_re_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_re_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** THE HAND-OFF point (world, STREET): chest height between BEAN and his friend; both hands meet here 600-602, the charger changes hands ON 602 */
export const RE_HANDOFF: V3 = [STREET[0] + 0.02, STREET[1] + 1.0, STREET[2] + 0.2];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open" | "thumbs", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
/** THE CUP: a relaxed curved hand, ALL FOUR fingers together + gently curled (never one finger out), the thumb along the index, 3/4 palm */
export const cupHand = (sd: -1 | 1): HandP => {
  const H = handP("rest", sd, true);
  // QA B1: a real CUP: turned 3/4 so the curved palm opens toward the friend's ear, all four fingers together + curled into a C
  return { ...H, tw: Math.PI * 0.78, fi: [[-0.03, 0.22, 0.42, 0.2], [0, 0.24, 0.44, 0.21], [0.03, 0.26, 0.46, 0.22], [0.06, 0.28, 0.48, 0.24]], thM: [-19, -15, -3], thT: [-22, -26, -3], curl: 0.28 };
};

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX =>
  arm3(J, S, Wm(S, -sd * 0.02, 0.17 + 0.002 * br, 0.15), [sd, 1, 0.1], hand("rest", sd, false), { ha: -sd * 1.2 });
/** the PHONE fist (his RIGHT) in front of his chest, the phone standing up out of it */
const phoneArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, 0.06, 0.15 + 0.002 * br, 0.17), [-1, 1, 0.1], hand("grip", -1, false), { ha: 0.12 });
/** the phone SHOWN ("favor?"): raised to his upper chest, tipped toward the friend + the lens */
const showArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, 0.13, 0.085, 0.24), [-1, 0.9, -0.1], hand("grip", -1, false), { ha: 0.3 });
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.16, 0.05 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("grip", -1, false), { ha: -0.04 });
/** THE THUMBS-UP (his LEFT fist round the charger at chest height, the knuckles toward his middle, the thumb straight up) */
const thumbsArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, 0.1, 0.03 + 0.002 * br, 0.22), [1, 0.8, -0.2], hand("grip", 1, false), { ha: -Math.PI / 2 + 0.28 });   // cam pass (SAFETY): a GRIP round the charger held up, no lone upright digit

const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.02 || a === b) { h.mouth = a; } else if (u > 0.98) { h.mouth = b; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: ReBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the lean toward the friend (0..1) -> body lean (rad), head shift + tilt (THE WHISPER: the heads a hand's width apart) */
const LEAN_RAD = 0.1, LEAN_DX = 0.045, LEAN_TILT = 0.13;
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), M = memeAt(id, t), Bl = blinkAt(t);
  const br = cycSin(f);
  const s1 = id === 1;
  const leanK = s1 ? Hk.lean : E.lean;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const lean = LEAN_RAD * leanK + 0.004 * br;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  let tilt = LEAN_TILT * leanK, headDx = LEAN_DX * UM * leanK, headDy = 0.004 * UM * br + 0.012 * UM * leanK;
  if (!s1) { tilt += 0.07 * M.tilt - 0.03 * E.grin * (1 - leanK); tilt += 0.05 * E.nod; headDy += 0.012 * UM * Math.max(0, E.nod); }
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // ---- THE CUP target (beside his mouth on the friend's side, head-local, follows the head) ----
  const cupP = rotP([hc[0] + 0.24 * UM, hc[1] + 0.075 * UM], hc, tilt);   // QA B1: off his cheek, beside his MOUTH in the gap
  const cupA = armOnto(J, shL, cupP, 0.12 * UM, [0, -PALM_C], -0.3 + tilt, cupHand(1), [1, 1, -0.2]);
  // ---- the arms ----
  const rR = restArm(J, shR, -1, br), rL = restArm(J, shL, 1, br), pR = phoneArm(J, shR, br);
  let aR: ArmX, aL: ArmX;
  const off = J.w3(RE_HANDOFF) as T3;
  const reachA = armOnto(J, shL, [off[0], off[1]], off[2], [0, -PALM_C], 0.5, hand("grip", 1, false), [1, 0.9, -0.2]);
  if (s1) {
    aR = mixUp(J, shR, pR, showArm(J, shR), Hk.show, 0.03);
    aL = mixUp(J, shL, rL, cupA, Hk.cup, 0.03);
  } else {
    // RIGHT: the phone -> FOLLOW (612-620) -> the phone again (684-692)
    const fR = followArm(J, shR, br);
    aR = f < 650 ? mixUp(J, shR, pR, fR, k1(f, [[612, 0], [620, 1]]), 0.03) : mixUp(J, shR, fR, pR, k1(f, [[684, 0], [692, 1]]), 0.03);
    // LEFT: the cup -> rest -> the reach (592-602) -> THE THUMBS-UP with the charger (602-616) -> rest -> the cup (694-706)
    if (f < 602) aL = mixUp(J, shL, mixUp(J, shL, rL, cupA, E.cup, 0.03), reachA, E.reach, 0.02);
    else if (f < 650) aL = mixUp(J, shL, mixUp(J, shL, thumbsArm(J, shL, br), rL, k1(f, [[616, 0], [626, 1]]), 0.03), reachA, E.reach, 0.02);
    else aL = mixUp(J, shL, rL, cupA, E.cup, 0.03);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the held props (grip points on the card) ----
  const gripOf = (A: ArmX): { at: P2; an: number } => ({ at: palmOf(A), an: handAng(A) });
  let phone: ReBeanS["phone"], charger: ReBeanS["charger"], follow: ReBeanS["follow"];
  const phK = s1 ? Hk.phone : E.phone;
  if (phK > 0.005) { const g = gripOf(aR); phone = { at: g.at, an: g.an, k: phK, batt: s1 ? Hk.battery : E.battery, chg: !s1 && f >= 600 && f < 612 }; }
  if (!s1 && E.charger > 0.005 && f >= 602) { const g = gripOf(aL); charger = { at: g.at, an: g.an, k: E.charger }; }
  if (!s1 && E.sign > 0.003) {
    const g = gripOf(aR);
    follow = { at: g.at, an: 0, k: E.sign, board: [-0.17 * UM + FOLLOW_W / 2, hc[1] - 0.4 * UM - FOLLOW_H / 2 - g.at[1]] };   // QA A2: the board above his hair, off his face
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.28;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let look: P2 = [0, 0], wide = 0, smug = 0;
  // THE CHEEKY WHISPER GRIN (frame 0 == 709): a sly smirk, the eyes sliding to the lens, one brow up
  const cheeky = s1 ? Hk.grin : Math.max(E.cheeky, (f < 586 ? 1 : 0) * E.cup);
  if (cheeky > 0.01) { mA = "smile"; mB = "smirk"; mk = cheeky; asym = 11 * cheeky; brow = [lerp(-4, -13, cheeky), lerp(-4, -11, cheeky)]; look = [0.12 * cheeky, 0.05 * cheeky]; smug = 0; }
  if (s1) {
    const pl = Hk.plead;
    if (pl > 0.01) { brow = [lerp(brow[0], -16, pl), lerp(brow[1], 4, pl)]; asym = lerp(asym, 0, pl); wide = 0.35 * pl; look = [lerp(look[0], 0.45, pl), lerp(look[1], -0.35, pl)]; mA = cheeky > 0.5 ? "smirk" : "smile"; mB = "wobble"; mk = pl; blush = 0.28 + 0.15 * pl; smug = 0; }
  } else {
    // THE MEME: to the LENS, a closed-mouth smug SMIRK, smug half lids, BOTH brows bouncing twice, a little tilt
    if (M.on > 0.01 || M.smirk > 0.01) {
      const on = Math.max(M.on, M.smirk);
      mA = "smile"; mB = "smirk"; mk = Math.max(mk, M.smirk);
      look = [lerp(look[0], 0, M.look), lerp(look[1], 0, M.look)];
      const w = Math.max(0, M.wiggle);
      // QA B10: SMUG, not angry: round open eyes (no heavy lids), both brows raised + level (the inner ends a touch higher), bouncing UP
      brow = [lerp(brow[0], -9 - 12 * w, on), lerp(brow[1], -7 - 12 * w, on)]; asym = lerp(asym, 0, on);
      smug = lerp(smug, 0, on); blush = 0.28 + 0.12 * on;
    }
    // FOLLOW: a proud grin
    if (E.grin > 0.01 && M.smirk < 0.5 && f > 615) { mA = M.smirk > 0.01 ? "smirk" : "smile"; mB = "grin"; mk = E.grin; brow = [lerp(brow[0], -12, E.grin), lerp(brow[1], -14, E.grin)]; asym = lerp(asym, 0, E.grin); smug = lerp(smug, 0, E.grin); look = [0, 0]; }
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const lid = (b: number) => Math.max(b, smug);
  const eyes: Eyes = { R: { lid: lid(Bl.r), wide: wide * (1 - Bl.r), look }, L: { lid: lid(Bl.l), wide: wide * (1 - Bl.l), look } };
  const s: ReBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, phone, charger, follow };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.5 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  if (phone) pts.push([phone.at[0] - 0.12 * UM, phone.at[1] - 0.24 * UM], [phone.at[0] + 0.12 * UM, phone.at[1] + 0.04 * UM]);
  if (charger) pts.push([charger.at[0] - 0.1 * UM, charger.at[1] - 0.14 * UM], [charger.at[0] + 0.1 * UM, charger.at[1] + 0.06 * UM]);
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
