// OWNER: cast. Every CHARACTER card for "Nose Shifts" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off story.ts.
// Drawings: cast_nb.ts (BEAN: body, front arms, head with two nostrils, the MEME jet-intake head, the bed figure), cast_crew.ts (the two
// crew beans: teal LEFT, orange RIGHT), cast_officer.ts (THE FOREMAN: peaked cap, hi-vis sash, whistle on a cord).
// CARDS (fx_cam.ts geometry): BEAN = a body card + a FRONT arms card 6 cm nearer the lens + a sharper zoomed HEAD card 3.5 cm nearer (exact
// homotheties about the lens: they look identical, only the layering changes). Every hand that touches a 3D thing (a bellows handle, the
// lab lever, a punch slot) is the 3D point projected onto the card along the camera ray (worldU), so it lands ON it in every camera.
// Keys start "bean" for BEAN; every key encodes ALL its draw state (fkey). Held props are drawn in the hand on the same card.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, Place } from "../bridge/cast";
import {
  STREET, HQ, BED, TILT, V3, FPS, BEAN_L, BED_Y, WORK_L, WORK_R, TASTE_L, TASTE_R, SIT_L, NOSELIE_L, BOTW_T, HANG_T, TOPW_T, LADDER_T, CATWALK_Y, FOREMAN_L, SHOTS,
  streetAt, memeAt, hqAt, bedAt, tiltAt, inShift, inLab, smooth, clamp01, labRightU,
} from "./story";
import { camB, CamB, Card, cardOf, unitW, worldU, nearer, zoomCard, ndc, visH } from "./fx_cam";
import { P2, HandK, lerp, mixP } from "./cast_kit";
import { INTAKE_C, NB_HEAD, NOSE_OFF, NOSE_Y, NOSE_RX, NZ, ArmP, mixArm, armToTip, POSES, Pose, mixPose, NbBodyS, nbBody, nbFront, NbHeadS, headDefaultsNB, nbHead, nbMeme, nbBed, BED_HIP, BED_HEAD, Mouth } from "./cast_nb";
import { crewDraw, CrewS, CrewArm, crewArm, crewPalm, CREW_SR, CREW_SL, CREW_HEAD, CrewProp, PADDLE_UP } from "./cast_crew";
import { drawOfficer, OfS, OfArm, ofWrist, OF_SR, OF_SL, OF_HEAD, OF_PALM } from "./cast_officer";
import { LABLEVER_L } from "./story";
import { ED_L1 as OF_L1, ED_L2 as OF_L2 } from "./cast_editor";
import { bellowsHandle, labLeverHandle, punchOutSlot, punchInSlot, tiltBellowsHandle } from "./body";
import { HAMMOCK_AT } from "./props";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = (x: number) => smooth(x);
/** the card whose unit point U sits on world W */
const placeU = (W: V3, U: P2, S: number, yaw: number, roll = 0): Card => {
  const off = unitW({ O: [0, 0, 0], S, yaw, roll }, U);
  return { O: [W[0] - off[0], W[1] - off[1], W[2] - off[2]], S, yaw, roll };
};
const yawTo = (C: V3, W: V3) => Math.atan2(C[0] - W[0], C[2] - W[2]);
const camOf = (id: number, f: number): CamB => { const s = SHOTS[id - 1]; return camB(id, Math.max(s.a, Math.min(s.b - 1, f))); };

// ======================================================================================================================
// CONTRACTS (world metres)
// ======================================================================================================================
/** BEAN: his SOLES on the street (shots 1, 2, 6, 11); in the bedroom (9) the sitting soles (SIT_L) */
export const BEAN_SC = 0.95;
export const beanAt = (id: number, _t: number): V3 => (id === 9 ? at(BED, SIT_L[0], 0, -1.0) : at(STREET, ...BEAN_L));
/** THE CREW scale (the card's 1000 units = 2.16 m * WORKER_SC: ~1.45 m to the hat top) */
export const WORKER_SC = 0.95;
export type Side = "L" | "R";
/** THE FOREMAN scale (~1.55 m to the cap top; he HANGS from the lab lever handle for the yank) */
export const FOREMAN_SC = 1.15;
export type Who = "bean" | "left" | "right" | "foreman";

// ======================================================================================================================
// BEAN
// ======================================================================================================================
const HEAD_DZ = 0.035, FRONT_DZ = 0.06;
type BeanRig = { K: Card; head: Card; hz: number; hsrc: P2; hto: P2; noseU: P2 };
/** BEAN's body card + head card (street + bed) */
const beanRig = (id: number, f: number, B: CamB): BeanRig => {
  const t = f / FPS;
  if (id === 9) {
    const Bd = bedAt(id, t), e = sm(Bd.lie);
    // (QA-B fix A1) SITTING: the card is anchored by its HIP on the duvet's front edge (top ~BED_Y + 0.08, front drape z ~-1.04),
    // the card plane just in front of the drape so the short foreshortened thighs + dangling shins hang IN FRONT of the bed
    const hipSit = at(BED, SIT_L[0], BED_Y + 0.1, -1.0), Ks = placeU(hipSit, BED_HIP, BEAN_SC, yawTo(B.C, hipSit));
    // lying: the drawn NOSE lands exactly on NOSELIE_L (the iris centre) once the head card is moved HEAD_DZ nearer
    const N = at(BED, ...NOSELIE_L), C = B.C, sN = (N[2] - HEAD_DZ - C[2]) / (N[2] - C[2] || 1e-6), Xk = mix3(C, N, sN);
    const noseU: P2 = [BED_HEAD[0] + NOSE_OFF[0], BED_HEAD[1] + NOSE_OFF[1]];
    const Kl = placeU(Xk, noseU, BEAN_SC, yawTo(C, Xk), -Math.PI / 2);
    const hipS = unitW(Ks, BED_HIP), hipL = unitW(Kl, BED_HIP);
    const hip = add(mix3(hipS, hipL, e), [0, 0.1 * Math.sin(Math.PI * e), 0]);
    const K = placeU(hip, BED_HIP, BEAN_SC, lerp(Ks.yaw, Kl.yaw, e), (-Math.PI / 2) * e);
    const Kh = nearer(K, C, HEAD_DZ), hz = 2, hto: P2 = [300, 500];
    return { K, head: zoomCard(Kh, hz, BED_HEAD, hto), hz, hsrc: BED_HEAD, hto, noseU };
  }
  const K = cardOf(at(STREET, ...BEAN_L), BEAN_SC, B.C), Kh = nearer(K, B.C, HEAD_DZ);
  const S = streetAt(id, t), nod = id === 11 ? 10 * S.nod : 0;
  const meme = id === 6, hz = meme ? 1.5 : 2, hto: P2 = meme ? [300 + 3 * memeAt(id, t).quake, 480] : [300, 470];
  const hsrc: P2 = [NB_HEAD[0], NB_HEAD[1] + nod];
  return { K, head: zoomCard(Kh, hz, hsrc, hto), hz, hsrc, hto, noseU: [NB_HEAD[0] + NOSE_OFF[0], NB_HEAD[1] + nod + NOSE_OFF[1]] };
};
/** BEAN's NOSE (world): the EXACT drawn nostrils' midpoint on his head card (street: shots 1, 2, 6, 11; bed: sitting .. lying, where
 *  lying it is NOSELIE_L, the iris centre). fx aims the air streams, the leaves and the intake stream here. */
export const noseAt = (id: number, t: number): V3 => {
  const f = F(t), B = camOf(id, f), r = beanRig(id, f, B);
  return unitW(nearer(r.K, B.C, HEAD_DZ), r.noseU);
};
/** THE PEAK: the giant jet-intake nostril's centre (world, on the meme head card; shot 6) */
export const intakeAt = (t: number): V3 => {
  const f = F(t), B = camOf(6, f), r = beanRig(6, f, B);
  return unitW(nearer(r.K, B.C, HEAD_DZ), [NB_HEAD[0] + INTAKE_C[0], NB_HEAD[1] + INTAKE_C[1]]);
};
/** metres per BEAN design unit (body + head cards) */
export const BEAN_U = SU * BEAN_SC;
/** (QA fix A#1) the "Try it" fingertip path (his LEFT hand; card units, BEAN design units): [frame, tip x, tip y, heading, elbow x, y] */
const NOSE_C: P2 = [NB_HEAD[0], NB_HEAD[1] + NOSE_Y];
const alaX = (side: 1 | -1, pa: number) => NOSE_C[0] + side * (NOSE_RX * NZ - (3.2 + 0.16 * NOSE_RX) * NZ * pa);   // the pressed ala's outer edge
const HOP: number[][] = [[314, 366, -0.62, 444, 590], [352, 404, -0.3, 440, 610], [300, 452, 0, 360, 600], [258, 404, 0.35, 300, 600], [287, 366, 0.5, 288, 565]];
const cr = (a: number, b: number, c: number, d: number, u: number) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
const tryArm = (f: number, S: ReturnType<typeof streetAt>): ArmP => {
  const k5 = (K: number[], tipX?: number): ArmP => armToTip([tipX ?? K[0], K[1]], K[2], [K[3], K[4]], true);
  const INV = [392, 352, -0.12, 452, 592], HOV = [330, 363, -0.6, 446, 590];
  if (f < 111) return k5(INV);
  if (f < 119) { const u = sm((f - 111) / 8); return k5(INV.map((v, i) => v + (HOV[i] - v) * u)); }
  if (f < 151) {   // ON his LEFT nostril (screen-right): the tip rides the squashed ala
    const u = sm((f - 119) / 3), K = HOV.map((v, i) => v + (HOP[0][i] - v) * u);
    return k5(K, lerp(K[0], alaX(1, S.coverA) - 1, u));
  }
  if (f < 161) {   // the hop: down off the nose, round under the chin, up onto the other side (one smooth path, 10 frames)
    const s = sm((f - 151) / 10) * (HOP.length - 1), i = Math.min(HOP.length - 2, Math.floor(s)), u = s - i, g = (j: number) => HOP[Math.max(0, Math.min(HOP.length - 1, j))];
    const K = HOP[0].map((_, c) => cr(g(i - 1)[c], g(i)[c], g(i + 1)[c], g(i + 2)[c], u));
    return k5(K);
  }
  return k5(HOP[4], Math.max(HOP[4][0], alaX(-1, S.coverB) + 1));   // ON his RIGHT nostril (screen-left)
};
/** the street pose of BEAN's arms */
const beanPose = (id: number, f: number, t: number): { P: Pose; point: number; walk: number; step: number } => {
  const S = streetAt(id, t), step = Math.floor(f / 3) % 4;
  let P: Pose = POSES.stand;
  if (id === 1 || id === 2) {
    if (S.walk > 0.01) P = mixPose(P, step % 2 ? POSES.walkA : POSES.walkB, S.walk);
    P = mixPose(P, POSES.you, S.point);
    if (S.point > 0.02) P = { ...P, R: { ...P.R, hand: "you" } };
    // (QA fix A#1/A#2) "Try it": ONE hand (his LEFT, screen-right) on ONE keyed fingertip path that hugs the face: up beside the nose
    // (the invite), onto the LEFT nostril's side (the press squashes it), then a hop down round the chin and up onto the RIGHT nostril's
    // side (the arm crossing his chest); it never leaves the frame. The free (right) hand only shrugs ("see?").
    if (f >= 85) {
      const L = tryArm(f, S);
      const k = f < 95 ? sm((f - 85) / 10) : f >= 184 ? 1 - sm((f - 184) / 5) : 1;
      P = { R: mixArm(P.R, POSES.shrug.R, S.shrug), L: mixArm(mixArm(P.L, POSES.shrug.L, f >= 184 ? S.shrug : 0), L, k), sh: lerp(P.sh, lerp(-4, POSES.shrug.sh, S.shrug), f < 95 ? sm((f - 85) / 10) : 1) };
    }
  } else if (id === 11) {
    // (QA-B fix B8) the V rises UP THE CHEST (rest -> sternum -> beside the cheek): the elbow never swings out of the frame
    if (S.two > 0 && S.two < 1) {
      const MID: ArmP = { el: [156, 592], gp: [190, 488], hand: "fist", ex: 0 };
      const R = S.two < 0.5 ? mixArm(P.R, MID, sm(S.two * 2)) : mixArm(MID, POSES.two.R, sm(S.two * 2 - 1));
      P = { ...mixPose(P, POSES.two, S.two), R };
    } else P = mixPose(P, POSES.two, S.two);
    P = mixPose(P, POSES.up, S.point);
  } else if (id === 6) {
    P = { R: { ...POSES.stand.R, hand: "fist", gp: [200, 660] }, L: { ...POSES.stand.L, hand: "fist", gp: [400, 660] }, sh: -10 };
  }
  return { P, point: S.point, walk: S.walk, step };
};
/** BEAN's head state (street + bed) */
const beanHead = (id: number, f: number, t: number, lt: number, ph: number): NbHeadS => {
  const h = headDefaultsNB(lt, ph), S = streetAt(id, t), blink = blinkAt(t, 3);
  const mouthMix = (a: Mouth, b: Mouth, k: number) => { h.mouthB = undefined; h.mouthK = undefined; if (k <= 0.02) h.mouth = a; else if (k >= 0.98) h.mouth = b; else { h.mouth = a; h.mouthB = b; h.mouthK = k; } };
  if (id === 1 || id === 2) {
    // shot 1: the "YOU" point (a knowing smirk), the slow inhale through ONE nostril (the right = screen-left flares)
    h.brow = [-4, 2]; h.browAsym = 4 * S.point; h.mouth = "smirk";
    const br = S.breath;
    if (br > 0.01) { mouthMix("smirk", "suck", sm(br * 2)); h.nosR = 0.8 * S.flow; h.nosL = -0.35 * S.flow; h.top = 0.3 * br; h.brow = [-6, -2]; }
    // shot 2: "Try it." brows up, then the WHOOSH (finger on the LEFT nostril) and the WHEEZE (finger on the RIGHT one)
    if (S.invite > 0.01) { h.brow = [lerp(-4, -14, S.invite), lerp(2, -10, S.invite)]; mouthMix("smirk", "smile", S.invite); }
    if (S.coverA > 0.01) {
      h.press = S.coverA; h.nosL = -S.coverA; h.nosR = 0.2 * S.coverA + 0.8 * S.whoosh;
      h.blow = S.whoosh; h.cheeks = 0.6 * S.whoosh; h.bulge = 0.2 * S.whoosh; h.brow = [-16 * S.whoosh - 4, -14 * S.whoosh];
      mouthMix("smile", "suck", sm(S.coverA * 1.4));
      if (f >= 147) mouthMix("suck", "grin", sm((f - 147) / 5));
    }
    if (S.coverB > 0.01) {
      h.press = -S.coverB; h.nosR = -S.coverB; h.nosL = 0.25 * S.wheeze; h.blow = 0;
      // (QA fix B#14) pathetic, not angry: worried brows (inner ends UP), eyes crossed, both cheeks hollow, a tiny squeezed mouth
      h.hollow = S.wheeze; h.cross = 0.95 * S.wheeze; h.sweat = S.wheeze > 0.3 ? 1 : 0; h.brow = [-16 * S.wheeze, 6 * S.wheeze];
      mouthMix("grin", "squeak", sm(S.coverB * 1.5));
    }
    if (S.shrug > 0.01 && f > 180) { h.brow = [-10, -4]; h.browAsym = 8 * S.shrug; mouthMix("squeak", "flat", S.shrug); }
  }
  if (id === 11) {
    h.mouth = "smile"; h.brow = [-6, -4];
    if (S.nod > 0.01) { h.top = 0.45 * S.nod; mouthMix("smile", "content", S.nod); }
    h.legs = S.legs; h.jog = S.jog;
    if (S.look > 0.01) { h.look = [0, 0.9 * S.look]; h.cross = 0.75 * S.look; h.brow = [-14 * S.look, -10 * S.look]; mouthMix("smile", "ooh", S.look); }
    if (S.two > 0.01) { h.brow = [-12 * S.two, -8 * S.two]; mouthMix("smile", "grin", S.two); }
    if (S.point > 0.01) { const up = S.point * (1 - sm((f - 896) / 8)); h.look = [0.25 * up, -0.85 * up]; h.brow = [-14, -10]; mouthMix("smile", "grin", S.point); }
    if (S.wink > 0.01) { h.wink = S.wink; mouthMix("grin", "grin", 1); h.browAsym = 6 * S.wink; }
  }
  if (id === 9) {
    const Bd = bedAt(id, t); h.hair = "bed"; h.mouth = "meh"; h.top = 0.35;
    if (Bd.yawn > 0.01) { mouthMix("meh", "yawn", Bd.yawn); h.top = Math.max(0.35, Bd.yawn); h.tilt = -0.08 * Bd.yawn; }
    h.pillow = sm(Bd.lie);
    if (Bd.snug > 0.01) { h.shut = Bd.snug; mouthMix("meh", "content", Bd.snug); h.blush = 0.4 * Bd.snug; }
  }
  // (QA fix A#2) no blink while he shows the press (eyes on us 111-189)
  if (h.shut < 0.5 && !((id === 1 || id === 2) && f >= 111)) h.top = Math.max(h.top, blink);
  return h;
};

// ======================================================================================================================
// THE CREW
// ======================================================================================================================
type ArmT = { palm: P2; hand: HandK; ex?: number; prop?: CrewProp; pref: P2 };
/** an arm aimed at a WORLD point (projected onto the card), mixed from a unit palm by k */
type V3Arm = { X: V3; from: P2; k: number; hand: HandK; ex?: number; prop?: CrewProp; pref: P2 };
type CrewRig = { W: V3; U: P2; roll: number; s: Omit<CrewS, "R" | "L" | "light" | "ph" | "side">; R: ArmT | V3Arm; L: ArmT | V3Arm };
const WORKX = 0.6;   // (QA fix A#3) AT his bellows (WORK_L / R): the grip beside his raised hand, clear of his head   // the pumping spot (the inner side of each bellows handle, so the handle sits BESIDE his head, never over it)
const workSoles = (s: Side): V3 => at(HQ, s === "L" ? -WORKX : WORKX, 0, WORK_L[2]);
// (QA fix A#3) he lies IN the deeper canvas (hips in the sag, head toward the room centre, a slight tilt)
const loungeW = (s: Side): V3 => add(HAMMOCK_AT(s), [0, 0.2, 0.1]);
const LIE_ROLL = Math.PI / 2 + 0.1;
const LIE_U: P2 = [300, 680], FEET_U: P2 = [300, 975];   // (leftover fix) the body 8 cm further toward the head end: feet inside C3wide
const restR: P2 = [190, 792], restL: P2 = [410, 792];
const hipR: ArmT = { palm: [176, 772], hand: "fist", ex: 0.6, pref: [-1, 0] }, hipL: ArmT = { palm: [424, 772], hand: "fist", ex: -0.6, pref: [1, 0] };
const hang = (sd: number): ArmT => ({ palm: sd < 0 ? restR : restL, hand: "rest", ex: sd * -0.2, pref: [sd, 0.3] });
const baseS = (f: number): CrewRig["s"] => ({
  mode: "stand", lid: 0, face: { e: "calm" }, lean: 0, squash: 0, bob: 0, walk: 0, step: Math.floor(f / 3) % 4, turn: 0, tilt: 0,
  shades: 0, mask: 0, goggles: 0, toe: 0, kick: 0, comic: 0, sweat: 0,
});
const BEHIND_R: ArmT = { palm: [204, 376], hand: "rest", ex: 2.6, pref: [-1, 0.4] }, BEHIND_L: ArmT = { palm: [396, 376], hand: "rest", ex: -2.6, pref: [1, 0.4] };
/** lounging in his hammock (the card rolled so his head points to the room's centre): LEFT = sunglasses + a comic + a toe wiggle;
 *  RIGHT = hands behind his head, then the sleep mask (nap) */
const lounge = (side: Side, id: number, f: number, t: number): CrewRig => {
  const H = hqAt(id, t), s = baseS(f);
  s.mode = "lie"; s.toe = H.lounge; s.face = { e: side === "L" ? "smug" : "bliss" };
  let L: ArmT = BEHIND_L;
  if (side === "L") { s.shades = 1; s.comic = 1; L = { palm: [384, 668], hand: "grip", ex: -0.3, pref: [1, 0.6] }; }
  else { s.mask = inLab(id) ? 1 : H.nap; if (s.mask > 0.5) s.face = { e: "snore" }; }
  return { W: loungeW(side), U: LIE_U, roll: side === "L" ? -LIE_ROLL : LIE_ROLL, s, R: BEHIND_R, L };
};
/** pumping at his bellows: the OUTER arm on the handle (beside his head), the other fist on his hip, sweating */
const working = (side: Side, id: number, f: number, t: number): CrewRig => {
  const s = baseS(f), H = hqAt(id, t), ph = Math.floor(f / 4) % 2;
  s.face = { e: ph ? "crackSq" : "strain2" }; s.sweat = 1;
  s.bob = 36 * (0.5 - 0.5 * Math.cos(H.pump * Math.PI * 2)) * (side === "L" ? H.work : 1 - H.work);
  const grip: V3Arm = { X: bellowsHandle(id, t, side), from: [0, 0], k: 1, hand: "grip", ex: side === "L" ? 1.3 : -1.3, pref: side === "L" ? [-0.4, 1] : [0.4, 1] };
  return side === "L" ? { W: workSoles(side), U: FEET_U, roll: 0, s, R: grip, L: { ...hipL, palm: [hipL.palm[0], hipL.palm[1] + s.bob] } }
    : { W: workSoles(side), U: FEET_U, roll: 0, s, L: grip, R: { ...hipR, palm: [hipR.palm[0], hipR.palm[1] + s.bob] } };
};
const crewShift = (side: Side, id: number, f: number, t: number): CrewRig => {
  const H = hqAt(id, t);
  if (side === "L") {
    if (H.hop <= 0) return lounge("L", id, f, t);
    if (H.hop >= 1) return working("L", id, f, t);
    // THE HOP: he rolls out of his hammock (a quarter-turn in the air), lands with a squash + grabs his handle
    const u = H.hop, e = sm(Math.min(1, u / 0.8)), g = working("L", id, f, t).R as V3Arm, s = baseS(f);
    s.mode = e < 0.35 ? "lie" : "stand"; s.squash = u > 0.8 ? 0.9 * Math.sin((Math.PI * (u - 0.8)) / 0.2) : 0;
    s.shades = 1 - sm((u - 0.1) / 0.3); s.comic = 1 - sm(u / 0.25); s.face = { e: u < 0.6 ? "startle" : "determined" };
    const W = add(mix3(loungeW("L"), workSoles("L"), e), [0, 0.2 * Math.sin(Math.PI * e), 0]), kg = sm((u - 0.6) / 0.35);
    return {
      W, U: mixP(LIE_U, FEET_U, e), roll: -LIE_ROLL * (1 - e), s,
      R: { ...g, from: [150, 440], k: kg, hand: kg > 0.5 ? "grip" : "open", ex: 1.3 * kg },
      L: { palm: mixP([452, 440], hipL.palm, kg), hand: kg > 0.5 ? "fist" : "open", ex: -0.6 * kg, pref: [1, 0.2] },
    };
  }
  if (H.flop <= 0) return working("R", id, f, t);
  if (H.flop >= 1) return lounge("R", id, f, t);
  // THE FLOP: he lets go, staggers, then flops backwards up into his hammock
  const u = H.flop, s = baseS(f), g = working("R", id, f, t).L as V3Arm;
  if (u < 0.35) {
    const v = u / 0.35, d = sm(v / 0.6);
    s.face = { e: "gsag" }; s.lid = 0.5; s.sweat = 1 - v; s.lean = -0.09 * Math.sin(v * Math.PI * 2);
    return { W: workSoles("R"), U: FEET_U, roll: 0, s, L: { ...g, from: restL, k: 1 - d, hand: d > 0.5 ? "rest" : "grip", ex: -1.3 * (1 - d) }, R: { palm: mixP(hipR.palm, restR, d), hand: d > 0.5 ? "rest" : "fist", ex: 0, pref: [-1, 0.3] } };
  }
  const e = sm((u - 0.35) / 0.65);
  s.mode = e > 0.6 ? "lie" : "stand"; s.face = { e: e > 0.6 ? "bliss" : "gsag" };
  const W = add(mix3(workSoles("R"), loungeW("R"), e), [0, 0.2 * Math.sin(Math.PI * e), 0]);
  return { W, U: mixP(FEET_U, LIE_U, e), roll: LIE_ROLL * e, s, R: { ...BEHIND_R, palm: mixP(restR, BEHIND_R.palm, e), ex: 2.6 * e }, L: { ...BEHIND_L, palm: mixP(restL, BEHIND_L.palm, e), ex: -2.6 * e } };
};
/** the walk arms (swinging opposite the legs) */
const swing = (f: number, k = 1): { R: ArmT; L: ArmT } => {
  const st = Math.floor(f / 3) % 4, sw = (st === 0 ? 1 : st === 2 ? -1 : 0) * k;
  return { R: { palm: [190 - 22 * sw, 790], hand: "rest", ex: 0.1, pref: [-1, 0.3] }, L: { palm: [410 - 22 * sw, 790], hand: "rest", ex: -0.1, pref: [1, 0.3] } };
};
/** the tasting spots: a little narrower + further back than story TASTE_L / TASTE_R so both tasters (+ their raised boards) stay
 *  FULLY inside the C8lab frame (only ~1.5 m wide at z -1.75); CONTRACT NOTE for the lead */
const tasteAt = (side: Side): V3 => at(HQ, side === "L" ? -0.56 : 0.56, 0, TASTE_L[2] - 0.2);   // (cam pass) +-0.56: the bigger paddles never overlap
const SCORE: Record<Side, { text: string; col: string; fg: string }> = { L: { text: "LEMON", col: "#ffd83a", fg: "#4a3410" }, R: { text: "PINE?", col: "#2f9a52", fg: "#fffaf0" } };
const crewLab = (side: Side, id: number, f: number, t: number): CrewRig => {
  const H = hqAt(id, t), u = side === "R" ? labRightU(f) : H.toLab, gog = sm((f - 499) / 6), tasteW = tasteAt(side);
  if (u <= 0) return side === "L" ? working("L", id, f, t) : lounge("R", id, f, t);
  if (u < 1) {
    const s = baseS(f); s.goggles = gog; s.face = { e: "cautious" };
    if (side === "R") {
      s.mask = 1 + sm(u / 0.25);
      const land = at(HQ, 1.25, 0, -2.3);   // (QA-B fix B5) lands right of the planted foreman, never on him
      if (u < 0.3) {   // hops out of his hammock, the sleep mask pushed up onto his forehead
        const e = sm(u / 0.3);
        s.mode = e < 0.4 ? "lie" : "stand"; s.face = { e: "startle" };
        return { W: add(mix3(loungeW("R"), land, e), [0, 0.25 * Math.sin(Math.PI * e), 0]), U: mixP(LIE_U, FEET_U, e), roll: LIE_ROLL * (1 - e), s, R: { palm: [160, 450], hand: "open", ex: 0, pref: [-1, 0.2] }, L: { palm: [440, 450], hand: "open", ex: 0, pref: [1, 0.2] } };
      }
      const v = (u - 0.3) / 0.7;
      s.mode = "walk"; s.walk = Math.min(1, v * 8, (1 - v) * 8); s.turn = -0.45;
      return { W: mix3(land, tasteW, v), U: FEET_U, roll: 0, s, ...swing(f, s.walk) };
    }
    s.mode = "walk"; s.walk = Math.min(1, u * 8, (1 - u) * 8); s.turn = -0.25;
    return { W: mix3(workSoles("L"), tasteW, u), U: FEET_U, roll: 0, s, ...swing(f, s.walk) };
  }
  // at the tasting bench: the sniff, the verdict paddle (raised + flipped ABOVE the head), the baffled stare
  const s = baseS(f); s.goggles = 1; s.mask = side === "R" ? 2 : 0;
  const sn = side === "L" ? H.sniffL : H.sniffR, v = side === "L" ? H.verdictL : H.verdictR, sd = side === "L" ? 1 : -1;
  s.lean = sd * 0.1 * sn; s.face = { e: sn > 0.2 ? "hum" : "cautious" };
  if (v > 0.02) s.face = { e: side === "L" ? "eureka" : "puzzled" };
  if (H.stare > 0.02) { s.face = { e: side === "L" ? "suspect" : "puzzled", look: [sd * H.stare, 0] }; s.turn = sd * 0.8 * H.stare; s.lean = sd * 0.06 * H.stare; }   // (QA-B fix B6) a real turn toward each other
  const raise = sm(v / 0.45), flip = sm((v - 0.45) / 0.55);
  const prop: CrewProp | undefined = v > 0.02 ? { kind: "score", ...SCORE[side], flip, k: raise } : undefined;
  const sw = swing(f, 0);
  // the INNER arm raises the paddle so its board sits ABOVE his head, inside the frame (C8lab is only ~1.5 m wide at the bench)
  // (QA-B fix B1) the bigger boards: held a little further over the head so the two never touch
  const up: ArmT = side === "L" ? { palm: mixP(restL, [366, 398], raise), hand: "fist", ex: 0, prop, pref: [1, 0.3] } : { palm: mixP(restR, [234, 398], raise), hand: "fist", ex: 0, prop, pref: [-1, 0.3] };
  return side === "L" ? { W: tasteW, U: FEET_U, roll: 0, s, L: up, R: sw.R } : { W: tasteW, U: FEET_U, roll: 0, s, L: sw.L, R: up };
};
/** the tilted room's top bellows handle (world): the RIGHT bellows' handle carried through tiltPt, pumped sideways from 717
 *  (CONTRACT REQUEST: body should export this as bellowsHandleTilt so the two stay identical) */
export const handleTilt = (id: number, t: number): V3 => tiltBellowsHandle(id, t);   // (merge) ONE source: body's grip
const PUNCHX = -1.25;
const crewTilt = (side: Side, id: number, f: number, t: number): CrewRig => {
  const T = tiltAt(id, t), s = baseS(f), ph = Math.floor(f / 2) % 2;
  if (side === "L") {
    // the BOTTOM crew: steps to the OUT clock, punches OUT (ka-chunk 682), waves bye, walks off screen-left with his lunchbox
    const lunch: ArmT = { palm: [404, 786], hand: "grip", ex: -0.1, prop: { kind: "lunch" }, pref: [1, 0.3] };
    let x = BOTW_T[0], R: ArmT | V3Arm = hang(-1);
    s.face = { e: "itMeh" };
    if (f >= 662 && f < 674) { const v = (f - 662) / 12; x = lerp(BOTW_T[0], PUNCHX, sm(v)); s.mode = "walk"; s.walk = Math.min(1, v * 6, (1 - v) * 6); s.turn = -0.6; R = swing(f, s.walk).R; }
    if (f >= 674) x = PUNCHX;
    if (f >= 668 && f < 690) {
      s.face = { e: f < 683 ? "determined" : "jolly" }; s.turn = -0.2;
      const k = sm((f - 668) / 6) * (f < 684 ? 1 : 1 - sm((f - 684) / 5));
      R = { X: add(punchOutSlot, [0, -0.1 - 0.04 * Math.max(0, T.punchOut - 1), 0]), from: restR, k, hand: "grip", ex: 0.2, prop: f < 683 ? { kind: "timecard" } : undefined, pref: [-1, 0.6] };
    }
    if (f >= 689 && f < 700) { s.face = { e: "hi" }; s.turn = -0.3; R = { palm: mixP(restR, [150, 470], sm((f - 689) / 4) * (1 - sm((f - 696) / 4))), hand: "open", ex: ph ? 0.35 : -0.25, pref: [-1, 0.3] }; }
    if (f >= 690) { const v = f - 690; x = PUNCHX - (v < 3 ? 0.0125 * v * v : 0.075 * (v - 1.5)); s.mode = "walk"; s.walk = Math.min(1, v / 3); s.turn = -0.8; s.face = { e: "jolly" }; if (f >= 700) R = swing(f, s.walk).R; }   // (QA-B fix C6) off by ~714
    return { W: at(TILT, x, 0, BOTW_T[2]), U: FEET_U, roll: 0, s, R, L: lunch };
  }
  // the TOP crew: dangling asleep from his tipped hammock, jolts awake, scrambles onto the catwalk, FLINGS his time card into the IN
  // clock (ka-chunk 716), then pumps the tipped bellows SIDEWAYS (the outer arm on the handle beside him)
  const hangW = at(TILT, ...HANG_T), topW = at(TILT, ...TOPW_T);
  if (T.climb <= 0) {
    s.mode = "hang"; s.toe = Math.sin(f / 11); s.kick = T.wake; s.mask = 1 + T.wake; s.face = { e: T.wake < 0.3 ? "snore" : "gasp" };
    return { W: hangW, U: FEET_U, roll: 0, s, R: { palm: [262, 236 + 8 * T.wake], hand: "grip", ex: 0, pref: [-1, 0.1] }, L: T.wake > 0.2 ? { palm: [ph ? 452 : 440, ph ? 440 : 470], hand: "open", ex: 0, pref: [1, 0.2] } : hang(1) };
  }
  // (QA-B fix A4) THE CLIMB, via the LADDER (never through the deck): a swing across onto the ladder (700-703), hand over hand up the
  // rungs (703-709, his card just in front of the ladder), a hop left onto the deck (709-714) to his pump spot
  s.mask = 2;
  // the ladder leg runs 0.45 m nearer the lens (in front of the tipped bellows' drum, never behind it), back onto the deck after
  const u = T.climb, LX = LADDER_T[0] - 0.08, LZ = TOPW_T[2] + 0.45;
  const P0: V3 = hangW, P1 = at(TILT, LX, 2.45, LZ), P2 = at(TILT, LX, CATWALK_Y, LZ);
  let W: V3;
  if (u < 0.18) { const e = sm(u / 0.18); W = add(mix3(P0, P1, e), [0, -0.06 * Math.sin(Math.PI * e), 0]); }
  else if (u < 0.55) W = mix3(P1, P2, sm((u - 0.18) / 0.37));
  else { const e = sm((u - 0.55) / 0.45); W = add(mix3(P2, topW, e), [0, 0.1 * Math.abs(Math.sin(2 * Math.PI * e)), 0]); }
  s.squash = u > 0.9 && u < 1 ? 0.8 * Math.sin((Math.PI * (u - 0.9)) / 0.1) : 0;
  s.mode = u < 0.1 ? "hang" : u > 0.55 && u < 0.97 ? "walk" : "stand"; s.kick = u < 0.1 ? 1 : 0; if (s.mode === "walk") { s.walk = 1; s.turn = -0.6; }
  s.face = { e: f < 711 ? "uhoh" : f < 717 ? "determined" : ph ? "crackSq" : "strain2" };
  let R: ArmT | V3Arm, L: ArmT | V3Arm;
  if (u < 0.55) {
    // hands on the rungs: hand over hand (frame-PAIR alternation), the time card clamped in his teeth-side hand
    const up = Math.floor(f / 2) % 2;
    R = { palm: up ? [214, 300] : [222, 400], hand: "grip", ex: 0, prop: { kind: "timecard" }, pref: [-1, 0.2] };
    L = { palm: up ? [382, 400] : [390, 300], hand: "grip", ex: 0, pref: [1, 0.2] };
  } else if (f < 709) { R = { palm: [200, 300], hand: "open", ex: 0, prop: { kind: "timecard" }, pref: [-1, 0.2] }; L = { palm: [400, 380], hand: "open", ex: 0, pref: [1, 0.2] }; }
  else {
    // the fling: wind up (709-711), whip toward the IN clock (screen-left, up) 711-713; the card flies (fx) 712-716
    const whip = sm((f - 711) / 2), back = sm((f - 714) / 4);
    R = { palm: mixP(mixP([250, 560], [130, 380], whip), restR, back), hand: whip > 0.5 ? "open" : "grip", ex: lerp(0.4, -0.6, whip), prop: f < 712 ? { kind: "timecard" } : undefined, pref: [-1, 0.6] };
    L = { X: handleTilt(id, t), from: [430, 640], k: sm((f - 713) / 4), hand: "fist", ex: -0.3, pref: [0.4, 1] };
    if (f >= 717) { s.sweat = 1; s.bob = 6 * Math.abs(Math.sin(T.pump * Math.PI)); }
  }
  return { W, U: FEET_U, roll: 0, s, R, L };
};
const crewRig = (id: number, f: number, side: Side): CrewRig => {
  const t = f / FPS;
  if (inShift(id)) return crewShift(side, id, f, t);
  if (inLab(id)) return crewLab(side, id, f, t);
  if (id === 10) return crewTilt(side, id, f, t);
  return { W: at(HQ, ...(side === "L" ? WORK_L : WORK_R)), U: FEET_U, roll: 0, s: baseS(f), R: hang(-1), L: hang(1) };
};
/** resolve a rig into its card + the full draw state (the arms solved on the card) */
const crewSolve = (r: CrewRig, side: Side, B: CamB, lt: number, ph: number, lid: number): { K: Card; S: CrewS } => {
  const K = placeU(r.W, r.U, WORKER_SC, yawTo(B.C, r.W), r.roll), s = r.s;
  const sh = (which: "R" | "L"): P2 => { const b = which === "R" ? CREW_SR : CREW_SL; return [b[0] + 10 * s.turn, b[1] + s.bob + 14 * s.squash]; };
  const solve = (a: ArmT | V3Arm, which: "R" | "L"): CrewArm => {
    const S0 = sh(which);
    const palm: P2 = "X" in a ? mixP(a.from, worldU(K, a.X, B.C), a.k) : a.palm;
    const d: P2 = [palm[0] - S0[0], palm[1] - S0[1]], cr = -d[1] * a.pref[0] + d[0] * a.pref[1];
    return crewArm(S0, palm, cr >= 0 ? 1 : -1, a.hand, a.ex ?? 0, a.prop);
  };
  return { K, S: { ...s, side, light: lt, ph, lid: Math.max(s.lid, lid), R: solve(r.R, "R"), L: solve(r.L, "L") } };
};
/** THE CREW: workerAt(id, t, side) = the card ORIGIN (world): standing = his soles (shots 3-5 at the bellows, x -+0.39 = the inner
 *  side of each handle; 7-8 the tasting spots; 10 the tilted room); lying in a hammock the rolled card's origin (use headAt for him) */
export const workerAt = (id: number, t: number, side: Side): V3 => {
  const f = F(t), B = camOf(id, f), r = crewRig(id, f, side);
  return placeU(r.W, r.U, WORKER_SC, yawTo(B.C, r.W), r.roll).O;
};

// ======================================================================================================================
// THE FOREMAN (shots 7-8)
// ======================================================================================================================
const FORE_Z = FOREMAN_L[2] + 0.35;   // (QA fix B#8) 0.35 m nearer the lens: his cap stays under ON SHIFT
/** (QA-B fix A2/B5) he is PLANTED at a fixed x screen-right of the lever's whole swing (the switch never hidden), feet on the floor;
 *  only his lean (a card roll about his soles) and his arms reach up-left to the handle; after the throw a baffled head scratch on
 *  "part", then he marches off screen-right during the glide (out of shot 8: never hidden behind a taster) */
const FORE_X = 0.6, EXIT_X = 2.45;
type ForeArm = { palm?: P2; X?: V3; hand: HandK; ex: number };
type ForeRig = { W: V3; roll: number; s: Omit<OfS, "R" | "L" | "light" | "ph">; R: ForeArm; L: ForeArm };
const OF_REACH = (OF_L1 + OF_L2 + OF_PALM) * 0.94;
/** the least lean (roll, rad) that lets his screen-left (R) hand reach X; + the card */
const foreLean = (W: V3, X: V3, C: V3): number => {
  for (let r = 0; r <= 0.16; r += 0.004) {
    const K = cardOf(W, FOREMAN_SC, C, r), u = worldU(K, X, C);
    if (Math.hypot(u[0] - OF_SR[0], u[1] - OF_SR[1]) <= OF_REACH * 1.22) return r;
  }
  return 0.16;
};
const foreRig = (id: number, f: number): ForeRig => {
  const t = f / FPS, H = hqAt(id, t), C = camOf(id, f).C;
  const s: ForeRig["s"] = { face: { e: "stern" }, lid: 0, sh: 0, tilt: 0, capUp: 0, askew: 0, sweat: 0, yell: 0, fore: true, walk: 0, step: Math.floor(f / 3) % 4 };
  const hipR: ForeArm = { palm: [212, 700], hand: "fist", ex: 0.7 }, hipL: ForeArm = { palm: [388, 700], hand: "fist", ex: -0.7 };
  const W0 = at(HQ, FORE_X, 0, FORE_Z);
  // the lever: his R (screen-left) hand on the red ball, his L hand LOW on the blade (below his chin: never across his face)
  const onLever = (ff: number) => {
    const tt = ff / FPS, Hd = labLeverHandle(id, tt), Pv = at(HQ, LABLEVER_L[0], LABLEVER_L[1], LABLEVER_L[2] + 0.06);
    const lean = foreLean(W0, Hd, C), lv = hqAt(id, tt).lever;
    const recoil = ff >= 483 ? -0.07 * Math.sin(Math.min(1, (ff - 483) / 8) * Math.PI) : 0;
    const K = cardOf(W0, FOREMAN_SC, C, lean + recoil);
    let g = lerp(0.3, 0.7, clamp01(lv));
    for (; g > 0.12; g -= 0.02) { const u = worldU(K, mix3(Pv, Hd, g), C); if (Math.hypot(u[0] - OF_SL[0], u[1] - OF_SL[1]) <= OF_REACH && u[1] >= 560) break; }
    return { roll: lean + recoil, R: { X: Hd, hand: "fist" as HandK, ex: 0.2 }, L: { X: mix3(Pv, Hd, g), hand: "fist" as HandK, ex: -0.2 } };
  };
  if (f < 493) {
    s.face = { e: f < 484 ? "crackSq" : "proud" }; s.sweat = f < 486 ? 1 : 0; s.tilt = f < 484 ? 0.05 : 0;
    const o = onLever(f);
    return { W: W0, roll: o.roll, s, R: o.R, L: o.L };
  }
  // 493-505: lets go (arms down over 5 frames), a baffled head scratch on "part"; 505-525 he marches off screen-right
  const o = onLever(492), K0 = cardOf(W0, FOREMAN_SC, C, o.roll);
  const g0 = worldU(K0, o.R.X, C), g1 = worldU(K0, o.L.X, C), k0 = sm((f - 493) / 5), rl = o.roll * (1 - k0);
  const v = clamp01((f - 499) / 16), ve = v * v * (3 - 2 * v) * 0.5 + v * 0.5, x = lerp(FORE_X, EXIT_X, ve), z = lerp(FORE_Z, -2.05, ve);
  s.walk = v > 0 && v < 1 ? Math.min(1, v * 6, (1 - v) * 6) : 0; s.face = { e: v > 0 ? "curious" : "proud" };
  let R: ForeArm = { palm: mixP(g0, hipR.palm!, k0), hand: "fist", ex: lerp(0.2, 0.7, k0) };
  const L: ForeArm = { palm: mixP(g1, hipL.palm!, k0), hand: "fist", ex: lerp(-0.2, -0.7, k0) };
  const sc = sm((f - 493) / 3) * (1 - sm((f - 498) / 3));
  if (sc > 0.01) {
    const ph = Math.floor(f / 3) % 2;
    s.face = { e: "puzzled" }; s.tilt = 0.06 * sc;
    R = { palm: mixP(hipR.palm!, [ph ? 228 : 236, ph ? 392 : 402], sc), hand: sc > 0.5 ? "pat" : "fist", ex: lerp(0.7, -1.2, sc) };
  }
  return { W: at(HQ, x, 0, z), roll: rl, s, R, L };
};
const foreSolve = (r: ForeRig, B: CamB, lt: number, ph: number, lid: number): { K: Card; S: OfS } => {
  const K = cardOf(r.W, FOREMAN_SC, B.C, r.roll);
  const arm = (a: ForeArm, sh: P2, out: number): OfArm => {
    const palm = a.X ? worldU(K, a.X, B.C) : (a.palm as P2);
    // a rubbery cartoon stretch (<= 1.3x) on the big yank up to the raised handle: the hand always lands ON the ball
    const w = ofWrist(sh, palm, out, Math.min(1.3, Math.max(1, Math.hypot(palm[0] - sh[0], palm[1] - sh[1]) / (OF_REACH / 0.94 * 0.97))));
    return { wr: w.wr, el: w.el, hand: a.hand, ex: a.ex };
  };
  return { K, S: { ...r.s, light: lt, ph, lid: Math.max(r.s.lid, lid), R: arm(r.R, OF_SR, -1), L: arm(r.L, OF_SL, 1) } };
};
/** THE FOREMAN's soles (world): under the lab lever's handle while he throws it (477-493), then at his watching spot */
export const foremanAt = (id: number, t = 477 / FPS): V3 => foreRig(id, F(t)).W;

// ======================================================================================================================
// fx / lightfx helpers
// ======================================================================================================================
/** the head centre of a character at (id, t) (world, on its card) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t), B = camOf(id, f);
  if (who === "foreman") { const r = foreRig(id, f); return unitW(cardOf(r.W, FOREMAN_SC, B.C, r.roll), OF_HEAD); }
  if (who === "left" || who === "right") { const r = crewRig(id, f, who === "left" ? "L" : "R"); return unitW(placeU(r.W, r.U, WORKER_SC, yawTo(B.C, r.W), r.roll), CREW_HEAD); }
  const r = beanRig(id, f, B);
  return unitW(nearer(r.K, B.C, HEAD_DZ), id === 9 ? BED_HEAD : r.hsrc);
};
/** a hand point (world): "foreman" = his grip on the lab lever; "left" / "right" = the bellows grip (3-5), the score paddle's board
 *  centre (7-8), the punch slots (10); "bean" = BEAN's raised hand (the nose press, the two fingers, the point up) */
export const handAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t), B = camOf(id, f);
  if (who === "foreman") return labLeverHandle(id, t);
  if (who === "left" || who === "right") {
    const side: Side = who === "left" ? "L" : "R";
    if (inShift(id)) return bellowsHandle(id, t, side);
    if (id === 10) return side === "L" ? punchOutSlot : punchInSlot;
    const { K, S } = crewSolve(crewRig(id, f, side), side, B, 0, 0, 0), p = crewPalm(side === "L" ? S.L : S.R);
    return unitW(K, [p[0], p[1] - PADDLE_UP]);
  }
  const r = beanRig(id, f, B), S = streetAt(id, t), P = beanPose(id, f, t).P, A = S.two > 0.5 || S.point > 0.5 && id !== 11 ? P.R : P.L;
  return unitW(nearer(r.K, B.C, FRONT_DZ), A.gp);
};
/** the top crew's flung time card leaves his hand here (world, frame 712): fx flies it into punchInSlot 712-716 */
export const flingFrom = (): V3 => {
  const f = 712, B = camOf(10, f), { K, S } = crewSolve(crewRig(10, f, "R"), "R", B, 0, 0, 0);
  return unitW(K, crewPalm(S.R));
};

// ======================================================================================================================
// THE STAGE
// ======================================================================================================================
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** the canvas tier from the card's projected height on the 2560-px final */
const tierFor = (B: CamB, K: Card, cap = 2048): [number, number, number] => {
  const d = Math.max(0.2, ndc(B, unitW(K, [300, 500]))[2]), pxH = ((1000 * SU * K.S) / visH(B, d)) * 2560;
  let h = 2048;
  for (const T of [400, 800, 1280, 2048]) if (pxH * 0.92 <= T) { h = T; break; }
  h = Math.min(cap, h);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** draw in a card's units onto a zoomed window card (zoomCard(K, zoom, src, to)) */
const zd = (zoom: number, src: P2, to: P2, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(to[0], to[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); fn(p); g.restore();
};

/** (QA-B fix A3) an UNROLLED window card showing a rolled card K's drawing (rotated inside the canvas instead): the card shader's
 *  screen-side gradient assumes the card's u axis runs screen-horizontal; on a card rolled 90 deg it splits the face along a hard,
 *  jagged line. Same world picture, roll 0. */
const unrolledWin = (K: Card, zoom: number, src: P2, to: P2): Card => {
  const W = unitW(K, src), s2 = SU * (K.S / zoom), lx = (to[0] - 300) * s2, ly = (975 - to[1]) * s2;
  return { O: [W[0] - Math.cos(K.yaw) * lx, W[1] - ly, W[2] + Math.sin(K.yaw) * lx], S: K.S / zoom, yaw: K.yaw, roll: 0 };
};
const zdr = (zoom: number, src: P2, to: P2, roll: number, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(to[0], to[1]); g.scale(zoom, zoom); g.rotate(-roll); g.translate(-src[0], -src[1]); fn(p); g.restore();
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = q(lightOf(cam), 8), place = SHOTS[id - 1].place, f = F(t), ph = Math.floor(f / 2) % 2;
  const B = camOf(id, f);
  const put = (key: string, draw: (p: Pen) => void, K: Card, cap = 2048) => {
    const pl: Place = { key, draw, x: K.O[0], y: K.O[1], z: K.O[2], scale: K.S, yaw: K.yaw, roll: K.roll ?? 0, size: tierFor(B, K, cap) };
    out.places.push(pl);
  };
  // ---------------- BEAN ----------------
  if (place === "street" || place === "bed") {
    const r = beanRig(id, f, B), h = beanHead(id, f, t, lt, ph);
    if (id === 9) {
      const Bd = bedAt(id, t), bs = { light: lt, ph, k: sm(Bd.lie), yawn: Bd.yawn, duvet: Bd.snug };
      const rl = r.K.roll ?? 0, BC: P2 = [300, 640], BT: P2 = [300, 500];
      put(`beanBed|${fkey(bs)}|${q(rl, 200)}|noshadow`, zdr(0.6, BC, BT, rl, (p) => nbBed(p, bs)), unrolledWin(r.K, 0.6, BC, BT));
      put(`beanH|bed|${fkey(h)}|${q(rl, 200)}|noshadow`, zdr(r.hz, r.hsrc, r.hto, rl, (p) => nbHead(p, h, BED_HEAD)), unrolledWin(nearer(r.K, B.C, HEAD_DZ), r.hz, r.hsrc, r.hto));
    } else {
      const bp = beanPose(id, f, t), S = streetAt(id, t);
      const bs: NbBodyS = { pose: bp.P, light: lt, ph, pj: false, frontR: true, frontL: true, walk: bp.walk, step: bp.step, point: bp.point, chest: id === 6 ? 1 : Math.max(S.breath, S.whoosh) };
      put(`beanB|${fkey(bs)}`, (p) => nbBody(p, bs), r.K);
      if (id === 6) {
        const M = memeAt(id, t), ms = { light: lt, flare: M.flare, roar: q(M.roar, 18), sweat: M.sweat, snore: q(M.snore, 30), hair: q(M.hair, 8), ph };
        put(`beanM|${fkey(ms)}|${r.hto[0]}|noshadow`, zd(r.hz, r.hsrc, r.hto, (p) => nbMeme(p, ms)), r.head);
      } else put(`beanH|${fkey(h)}|${fkey(r.hsrc)}|noshadow`, zd(r.hz, r.hsrc, r.hto, (p) => nbHead(p, h, r.hsrc)), r.head);
      put(`beanF|${fkey(bs)}|noshadow`, (p) => nbFront(p, bs), nearer(r.K, B.C, FRONT_DZ));
    }
  }
  // ---------------- THE CREW + THE FOREMAN (NOSE HQ 3-5, 7-8; the tilted HQ 10) ----------------
  if (place === "hq" || place === "tilt") {
    for (const side of ["L", "R"] as Side[]) {
      if (id === 10 && side === "L" && f > 735) continue;   // he has walked off screen-left
      const { K, S } = crewSolve(crewRig(id, f, side), side, B, lt, ph, blinkAt(t, side === "L" ? 5 : 8));
      put(`crew${side}|${fkey(S)}`, (p) => crewDraw(p, S), K);
    }
    if (inLab(id) && f < 527) {
      const { K, S } = foreSolve(foreRig(id, f), B, lt, ph, blinkAt(t, 11));
      put(`fore|${fkey(S)}`, (p) => drawOfficer(p, S, "body"), K);
    }
  }
  return out;
};
void WORK_R; void TASTE_R;
