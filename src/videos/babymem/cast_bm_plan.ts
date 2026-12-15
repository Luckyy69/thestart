// OWNER: agent c (cast). BEAN's PLAN for "Baby Memory" (shots 1 + 5, STANDING on the lawn at BEAN_L): every pose of his card as a pure
// function of (id, t), keyed off story.ts (blinkAt, hookAt, endAt, memeAt). The drawing is cast_bm_bean.ts. (Built on the stomach FINAL plan.)
// THE HAND LAW: his LEFT hand is ALWAYS THE POLAROID GRIP (a fist on the photo's blank bottom margin at CHEST height, screen-right; it rises
// to SHOULDER height for the shrug 100-109); his RIGHT hand is THE "HUH?" PALM (open, fingers together, palm to the lens tipped outward =
// "palm up", at CHEST height screen-left, never in front of his face), THE SHRUG palm (the same open hand at SHOULDER height), the meme REST
// (a relaxed curled hand beside his chest), the FOLLOW GRIP (a fist at chest height out at his side, the pole straight up, the board above
// his hair screen-left) or a curled fist between. THE TWIST back <-> palm only ever happens with the fingers CURLED (a fist): FOLLOW fist ->
// a palm-up fist at the HUH spot (684-692) -> the fingers open together into the HUH palm (692-700) = frame 0. Every move blends WRIST
// TARGETS on paths that never dip (mixUp) + the hands per joint; safeT on top.
//   SHOT 1 (0-151): FRAME 0 = the confused squint at the photo (eyes down-right on it, knitted brows, lower lids up, a wobbly mouth, head
//     tilted toward it) + the HUH palm; the photo turns flat 24-34; the blank stare 72-102 ("ooh" mouth, eyes level on the lens); THE SHRUG
//     settled ON 109 (photo + palm at shoulder height, shoulders up, brows up, a "meh" mouth); the bounce ON 121; blinks 52 / 140.
//   SHOT 5 (598-718): THE MEME 598-631 (THE WHO-DIS CHIN TUCK: eyes photo -> lens -> photo, the slow chin tuck + double chin, his LEFT brow
//     (screen-right) up + HELD, a flat mouth; photo-baby waves inside the polaroid); FOLLOW 632-638 in his RIGHT fist (a proud grin + nod);
//     THE POOF 682-690; back to frame 0's pose by 704 (THE LOOP).
import { V3, FPS, hookAt, endAt, memeAt, blinkAt, beanSoles, cycSin } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM, handP, BEAN_SC, HandP, palmOf } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, bbOf, BB } from "./cast_tn_kit";
import { SmBeanS, Eyes, FOLLOW_W, FOLLOW_H, PHOTO_WU } from "./cast_bm_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_bm_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** THE POLAROID GRIP (his LEFT): a fist in front of his chest screen-right; up = 0..1 the shrug lift to SHOULDER height (out beside his head) */
const photoArm = (J: Proj, S: P2, up: number, br = 0): ArmX =>
  arm3(J, S, Wm(S, lerp(0.02, 0.16, up), lerp(0.2, -0.03, up) + 0.002 * br, lerp(0.22, 0.12, up)), [1, 1, lerp(0.1, -0.2, up)], hand("grip", 1, false), { ha: lerp(-0.1, 0.15, up) });
/** THE "HUH?" PALM (his RIGHT): open, fingers together, palm to the lens tipped OUT (palm up), at CHEST height screen-left */
const huhArm = (J: Proj, S: P2, br = 0, h: HandP = hand("open", -1, true)): ArmX =>
  arm3(J, S, Wm(S, -0.17, 0.13 + 0.002 * br, 0.14), [-1, 0.8, -0.2], h, { ha: -1.05 });
/** THE SHRUG palm (his RIGHT): the same open hand at SHOULDER height beside his head */
const shrugArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, -0.16, -0.04, 0.12), [-1, 0.8, -0.2], hand("open", -1, true), { ha: -0.55 });
/** the meme REST (his RIGHT): a relaxed curled hand hanging at his SIDE (outside his silhouette, fingers down: never in front of his
 *  belly / hips) */
// (QA B10) the rest hand sits bent at CHEST level beside his chest (never a long sleeve loop down at the hip)
const restArm = (J: Proj, S: P2, br = 0): ArmX => arm3(J, S, Wm(S, -0.19, 0.08 + 0.002 * br, 0.1), [-1, 0.8, -0.3], hand("fist", -1, false), { ha: -0.9 });
/** the FOLLOW grip (his RIGHT fist at CHEST height out at his side; the pole straight up through the fist) */
const followArm = (J: Proj, S: P2, br = 0, h: HandP = hand("grip", -1, false)): ArmX => arm3(J, S, Wm(S, -0.2, 0.07 + 0.002 * br, 0.1), [-1, 0.8, -0.3], h, { ha: -0.04 });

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
/** where his eyes look when on the photo (screen-right + down) */
const LOOK_PHOTO: P2 = [0.62, 0.5];
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), M = memeAt(id, t), Bl = blinkAt(t);
  const s1 = id === 1;
  const br = cycSin(f);
  const shrug = s1 ? cl01(Hk.shrug) : 0, shrugO = s1 ? Hk.shrug : 0, bounce = s1 ? Hk.bounce * Math.sin(Math.max(0, f - 121) * 0.9 + 1.2) : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.012 * UM * bounce];
  const lean = 0.004 * br;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br - 0.035 * UM * shrugO;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the head ----
  const tuck = s1 ? 0 : M.tuck;
  let tilt = s1 ? Hk.tilt : M.on > 0.5 ? 0.04 * (1 - M.look) * (1 - tuck) - 0.02 * tuck : E.tilt + 0.05 * E.nod;
  const headDx = 0;
  let headDy = 0.004 * UM * br - 0.012 * UM * shrugO + 0.048 * UM * tuck;
  if (!s1) headDy += 0.012 * UM * Math.max(0, E.nod);
  if (s1 && Hk.blank > 0.01) tilt = lerp(tilt, 0, Hk.blank);
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // ---- the LEFT arm: THE POLAROID (always) ----
  let aL = photoArm(J, shL, shrug, br);
  // ---- the RIGHT arm ----
  let aR: ArmX;
  if (s1) {
    aR = huhArm(J, shR, br);
    if (shrug > 0.001) aR = mixUp(J, shR, aR, shrugArm(J, shR), shrug, 0.02);
  } else {
    const rs = restArm(J, shR, br), fo = followArm(J, shR, br);
    // (QA A1) the poof empties the fist FIRST (the pole is gone from 683): the grip closes into a ROUND FIST (knuckles to the lens, same
    // spot) 682-687, only THEN the twist to the palm-side fist at the HUH spot 689-696, then it opens into the HUH palm 696-703
    const foF = followArm(J, shR, br, hand("fist", -1, false)), cupF = huhArm(J, shR, br, hand("fist", -1, true)), huh = huhArm(J, shR, br);
    if (f < 682) aR = mixUp(J, shR, rs, fo, k1(f, [[626, 0], [632, 1]]), 0.03);
    else if (f < 689) aR = mixUp(J, shR, fo, foF, k1(f, [[682, 0], [687, 1]]), 0.0);
    else if (f < 696) aR = mixUp(J, shR, foF, cupF, k1(f, [[689, 0], [696, 1]]), 0.03);
    else aR = mixUp(J, shR, cupF, huh, k1(f, [[696, 0], [703, 1]]), 0.0);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // cam pass (hand safety): the photo fist's ribbed cuff peeked out BELOW the fist as a narrow band (read as a little stick at belly height):
  // the photo hand's cuff is not drawn (the sleeve runs straight into the fist)
  (aL as ArmX & { noCuff?: boolean }).noCuff = true;
  // ---- the held props (card units) ----
  const pl = palmOf(aL), hk = aL.hk ?? 1;
  const pw = PHOTO_WU * 1.15 * hk;
  const photo: SmBeanS["photo"] = (s1 ? Hk.photo : E.photo) > 0.005
    ? { c: [pl[0] + 0.005 * UM, pl[1] - 0.6 * pw - 0.004 * UM * hk], w: pw, an: lerp(-0.05, 0.08, shrug), k: 1, turn: s1 ? Hk.turn : E.turn, wave: s1 ? 0 : M.wave, wavePh: M.wavePh }
    : undefined;
  let follow: SmBeanS["follow"];
  if (!s1 && E.sign > 0.003) {
    const g = palmOf(aR), popIn = f < 680, k = popIn ? E.sign : 1, sc = popIn ? 1 : 1 - E.poof;
    // the board centred a touch screen-left of his head, its bottom above his hair: never over his face (rightear QA A2)
    // (QA B13) the board sits further screen-left (nearer the pole: the pole meets it well inside its bottom edge), clear of the sun disc
    follow = { at: g, an: 0, k, sc, board: [hc[0] - 0.03 * UM - g[0], hc[1] - 0.34 * UM - FOLLOW_H / 2 - g[1]] };
  }
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25, browR = 0;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let look: P2 = [0, 0], bot = 0;
  if (s1) {
    // the confused squint at the photo -> the blank stare -> the shrug
    const sq = Hk.squint, lk = Hk.look;
    look = [LOOK_PHOTO[0] * lk, LOOK_PHOTO[1] * lk];
    brow = [lerp(-4, 7, sq), lerp(-4, -6, sq)]; asym = 16 * sq; bot = 0.36 * sq;
    mA = "smile"; mB = "wobble"; mk = sq;
    if (Hk.blank > 0.01) { mA = sq > 0.5 ? "wobble" : "smile"; mB = "ooh"; mk = Hk.blank; brow = [lerp(brow[0], -6, Hk.blank), lerp(brow[1], -6, Hk.blank)]; asym = lerp(asym, 0, Hk.blank); }
    if (shrug > 0.01) { mA = "ooh"; mB = "meh"; mk = shrug; brow = [lerp(brow[0], -16, shrug), lerp(brow[1], -8, shrug)]; look = [lerp(look[0], -0.15, shrug), lerp(look[1], 0, shrug)]; }
  } else {
    const onPhoto = f < 631 ? 1 - M.look : k1(f, [[631, 1], [636, 0], [680, 0], [690, 1]]);
    look = [LOOK_PHOTO[0] * onPhoto, LOOK_PHOTO[1] * onPhoto];
    if (M.on > 0.01 && f < 640) {
      // THE WHO-DIS: eyes round, open + level; one brow (screen-right) up + HELD; a flat mouth
      brow = [lerp(-4, -2, M.flat), lerp(-4, -2, M.flat)];
      browR = 30 * M.brow; blush = 0.15;
      mA = "flat"; mB = "flat"; mk = M.flat;   // (QA B10) deadpan from the cut 598 (no grin)
    }
    if (E.grin > 0.01) { mA = M.flat > 0.5 ? "flat" : "smile"; mB = "content"; mk = E.grin; brow = [lerp(brow[0], -12, E.grin), lerp(brow[1], -14, E.grin)]; browR = lerp(browR, 0, E.grin); blush = 0.25 + 0.15 * E.grin; }
    if (E.squint > 0.01) {
      const sq = E.squint;
      brow = [lerp(brow[0], 7, sq), lerp(brow[1], -6, sq)]; asym = 16 * sq; bot = 0.36 * sq;
      mA = E.grin > 0.5 ? "content" : "smile"; mB = "wobble"; mk = sq; blush = lerp(blush, 0.25, sq);
    }
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const eyes: Eyes = { R: { lid: Bl.r, bot: bot * (1 - Bl.r), look }, L: { lid: Bl.l, bot: bot * (1 - Bl.l), look } };
  const s: SmBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, legs: true, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes, photo, follow, tuck, browR };
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.5 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  if (photo) pts.push([photo.c[0] - photo.w * 0.7, photo.c[1] - photo.w * 0.75], [photo.c[0] + photo.w * 0.7, photo.c[1] + photo.w * 0.75]);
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
