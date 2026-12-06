// OWNER: agent c (cast + fx). Every CHARACTER card for "Breathe It Out" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (bedAt, scaleAt, runnerAt, sleepAt, dropAt, turnAt, labAt, trioAt, memeAt, gymAt). Expressions land 0-3 frames before
// their word. One feeling per line; BEAN's MEME face ONLY in shot 10 (memeAt.meme: fully on 689, the first frame; the shot ends on the
// hard cut at 751: never faded).
// Drawings: cast_nb.ts (BEAN: nbBody (pj = the blue moon PYJAMAS, gym = the GYM KIT), nbFront, nbHead (bed hair, sweatband, sweat
// beads), the foreshortened "YOU" point, POSES (you / thumb / stretch / search (the crouched FLASHLIGHT) / shrug / up / clench), nbBed
// (LYING on his side under the quilt mound, breathing), nbBlow (THE PEAK: the puffed-cheek blower)), cast_crew.ts (the TEAL + ORANGE
// crew in LAB COATS + goggles: the giant HAIR DRYER, the long MATCH), cast_wt.ts (the "-0.5" RUNNER, the WATER DROPLETS + SWEAT DROPS,
// the CO2 TRIOS, THE FAT BLOB).
// CARDS (fx_cam.ts geometry, as nostril): BEAN = a body card + a FRONT arms card 6 cm nearer the lens + a sharper zoomed HEAD card 3.5
// cm nearer (exact homotheties about the lens: identical look, only the layering changes). Every hand that touches a 3D thing (the
// curtain edges, the STOP button) is the 3D point projected onto the card along the camera ray (worldU), so it lands ON it in every
// camera. The lying sleeper is drawn ROTATED INSIDE an unrolled window card (no rolled-card shading seam: nostril QA-B A3). Keys start
// "bean" for BEAN; every key encodes ALL its draw state (fkey). "|noshadow" cards cast no sun shadow. HELD PROPS ARE DRAWN IN THE HAND
// (the flashlight, the hair dryer, the match, the marshmallow stick, the FAT tag). FEET on their floors (the scale top, the rug, the
// mattress, the table top, the treadmill belt).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, Place } from "../bridge/cast";
import {
  BED, LAB, GYM, V3, FPS, SHOTS, SCALE_STAND, SEARCH_L, TURN_STAND, BEANM_L, TREAD_STAND, HEADLIE_L, BED_Y, DISPLAY_L, DISPLAY_H, SCALE_TOP,
  WORKA_L, WORKB_L, FIRE_L, TABLE_Y, BLOB_L, BLOB_H, N_WATER, N_DROPS, N_TRIOS, CONGA_PATH, TRIO_PATH, WATER_PATH, RUN_PATH, bedAt, runnerAt, sleepAt, dropAt, turnAt, labAt,
  trioAt, memeAt, gymAt, inSleep, inLab, inBedtime, along3, smooth, clamp01, keys,
} from "./story";
import { camB, CamB, Card, cardOf, unitW, worldU, nearer, zoomCard, ndc, visH } from "./fx_cam";
import { P2, lerp, mixP } from "./cast_kit";
import {
  NB_HEAD, NB_SR, NB_SL, ArmP, NbHand, POSES, Pose, mixArm, mixPose, NbBodyS, nbBody, nbFront, NbHeadS, headDefaultsNB, nbHead, nbBed, nbBlow, blowLips,
  BED_HEAD, Mouth, upperDrop,
} from "./cast_nb";
import { B_A } from "./cast_bean";
import { crewDraw, CrewS, CrewArm, crewArm, crewPalm, CREW_SR, CREW_SL, CREW_HEAD, CrewProp, DRYER_NOZ, DRYER_K } from "./cast_crew";
import { dRunner, RUNNER_C, dDrop, DropPose, dTrio, dFatBlob, BLOB_MARSH } from "./cast_wt";
import { curtainEdge, bannerCorners } from "./props";
import { STOPBTN_AT } from "./body";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = (x: number) => smooth(x);
/** a pulse 0..1: up over [a, a + up], held, down over [b - dn, b] */
const pulse = (f: number, a: number, up: number, b: number, dn: number) => (f < a || f >= b ? 0 : Math.min(1, sm((f - a) / up), sm((b - f) / dn)));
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
export const BEAN_SC = 0.95;
/** metres per BEAN design unit */
export const BEAN_U = SU * BEAN_SC;
/** BEAN's SOLES (world): 1-2 on the scale top; 3 on the scale -> steps off to SEARCH_L (walk 174-190); 4-6 the lying body's hip (on the
 *  mattress, under the quilt); 7 ON the mattress (TURN_STAND); 10 BEANM_L; 11 on the treadmill belt (TREAD_STAND) */
export const beanAt = (id: number, t: number): V3 => {
  if (id <= 2) return at(BED, ...SCALE_STAND);
  if (id === 3) {
    // (QA fix) he steps FORWARD off the scale first (z leads x), so his card never passes through the display housing's plane
    const w = bedAt(id, t).walk, A = at(BED, ...SCALE_STAND), Bq = at(BED, ...SEARCH_L), zk = sm(Math.min(1, w * 4));
    return [A[0] + (Bq[0] - A[0]) * w, BED[1] + SCALE_TOP * (1 - sm(w / 0.35)), A[2] + (Bq[2] - A[2]) * zk];
  }
  if (inSleep(id)) { const f = F(t), r = beanRig(id, f, camOf(id, f)); return unitW(r.K, [300, 722]); }
  if (id === 7) return at(BED, TURN_STAND[0], TURN_STAND[1] + 0.02, TURN_STAND[2]);
  if (id === 10) return at(BED, ...BEANM_L);
  return at(GYM, ...TREAD_STAND);
};
export type Who = "bean" | "teal" | "orange" | "blob";

// ======================================================================================================================
// BEAN
// ======================================================================================================================
const HEAD_DZ = 0.035, FRONT_DZ = 0.06;
type BeanRig = { K: Card; head: Card; hz: number; hsrc: P2; hto: P2; lie: boolean; roll: number };
/** the sleeper's roll (rad): on his LEFT side (head screen-right, a touch higher than the hip) + one eased toss in the time-lapse */
const lieRoll = (f: number) => -Math.PI / 2 + 0.12 + 0.13 * Math.sin(Math.PI * clamp01((f - 408) / 16)) * (f >= 408 && f < 424 ? 1 : 0);
const SLEEP_HZ = 1.8, SLEEP_HTO: P2 = [228, 500];
const beanRig = (id: number, f: number, B: CamB): BeanRig => {
  const t = f / FPS;
  if (inSleep(id)) {
    // the drawn head centre lands EXACTLY on HEADLIE_L once the head card is moved HEAD_DZ nearer the lens
    const Hd = at(BED, ...HEADLIE_L), C = B.C, s = (ndc(B, Hd)[2] + HEAD_DZ) / Math.max(1e-3, ndc(B, Hd)[2]), Xk = mix3(C, Hd, s);
    const rl = lieRoll(f), K = placeU(Xk, BED_HEAD, BEAN_SC, yawTo(C, Xk), rl);
    return { K, head: zoomCard(nearer(K, C, HEAD_DZ), SLEEP_HZ, BED_HEAD, SLEEP_HTO), hz: SLEEP_HZ, hsrc: BED_HEAD, hto: SLEEP_HTO, lie: true, roll: rl };
  }
  const sp = beanPose(id, f);
  const K = cardOf(beanAt(id, t), BEAN_SC, B.C, sp.roll), Kh = nearer(K, B.C, HEAD_DZ);
  const meme = id === 10, hz = meme ? 1.62 : 2, hto: P2 = meme ? [300 + 3 * memeAt(id, t).quake, 480] : [300 + sp.hdx, 470];
  const hsrc: P2 = [NB_HEAD[0], NB_HEAD[1] + upperDrop(sp.body) + sp.nod];
  return { K, head: zoomCard(Kh, hz, hsrc, hto), hz, hsrc, hto, lie: false, roll: sp.roll };
};

// ---------------- arms ----------------
const NB_L1 = 106, NB_L2 = 104;
/** a 2-bone arm whose palm lands on T (card units), the elbow on side sd (R arm -1 / L arm +1 = elbows down + out); a rubbery stretch
 *  (<= 1.35x) when the target is far; upright = the hand drawn pointing straight UP (the thumbs-up, the point up) */
const nbIK = (S0: P2, T: P2, sd: number, hand: NbHand, ex = 0, upright = false): ArmP => {
  const dx = T[0] - S0[0], dy = T[1] - S0[1], d0 = Math.hypot(dx, dy) || 1;
  const st = Math.min(1.35, Math.max(1, d0 / ((NB_L1 + NB_L2) * 0.97))), l1 = NB_L1 * st, l2 = NB_L2 * st, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const el: P2 = [S0[0] + ux * a - uy * h * sd, S0[1] + uy * a + ux * h * sd];
  const fa = Math.atan2(T[0] - el[0], -(T[1] - el[1]));
  return { el, gp: T, hand, ex: upright ? -fa : ex };
};
const shR = (sh: number): P2 => [NB_SR[0], NB_SR[1] + sh], shL = (sh: number): P2 => [NB_SL[0], NB_SL[1] + sh];
/** jogging arms (bent, fists, swinging opposite the legs) */
const JOG_A: Pose = { R: { el: [176, 560], gp: [214, 500], hand: "fist", ex: 0.3 }, L: { el: [420, 576], gp: [404, 646], hand: "fist", ex: -0.2 }, sh: -4 };
const JOG_B: Pose = { R: { el: [180, 576], gp: [196, 646], hand: "fist", ex: 0.2 }, L: { el: [424, 560], gp: [386, 500], hand: "fist", ex: -0.3 }, sh: -4 };
/** the torch CARRY (shot 3 walk): the L hand low at his side, the flashlight pointing down-forward */
const CARRY: ArmP = { el: [418, 566], gp: [430, 660], hand: "torch", ex: 0.5 };

type BeanPose = { body: Omit<NbBodyS, "light" | "ph">; roll: number; nod: number; hdx: number; tk: number };
/** BEAN's body pose per shot (arms solved on the card; world targets projected along the camera ray) */
const beanPose = (id: number, f: number): BeanPose => {
  const t = f / FPS, base = { pj: id !== 11, frontR: true, frontL: true, walk: 0, step: 0, point: 0, chest: 0 };
  let P: Pose = POSES.stand, roll = 0, nod = 0, hdx = 0, crouch = 0, walk = 0, step = 0, bob = 0, tk = 1;
  if (inBedtime(id)) {
    const Bd = bedAt(id, t);
    P = mixPose(P, POSES.you, Bd.you); if (Bd.you > 0.02) P = { ...P, R: { ...P.R, hand: "you" } };
    P = mixPose(P, POSES.thumb, Bd.thumb);
    P = mixPose(P, POSES.stretch, sm(Bd.yawn * 1.3));
    nod = 9 * Bd.nod;
    return { body: { ...base, pose: P, point: Bd.you, chest: 0.6 * Bd.yawn }, roll, nod, hdx, tk };
  }
  if (id === 3) {
    const Bd = bedAt(id, t);
    // the walk to the bed's foot (174-190): a 4-step walk on frame pairs; the flashlight comes out of his pocket as he goes
    walk = Bd.walk > 0.02 && Bd.walk < 0.98 ? Math.min(1, Bd.walk * 6, (1 - Bd.walk) * 6) : 0; step = Math.floor(f / 3) % 4;
    if (walk > 0.01) P = mixPose(P, step % 2 ? POSES.walkA : POSES.walkB, walk);
    tk = sm((f - 176) / 6);
    const carry = sm((f - 174) / 8);
    if (carry > 0) P = { ...P, L: mixArm(P.L, CARRY, carry) };
    if (carry > 0.5) P = { ...P, L: { ...P.L, hand: "torch" } };
    // the crouched search (190-212): knees out, the torch aimed under the bed, sweeping
    crouch = Bd.peek;
    // (QA fix A5) down on all fours, leaning to screen-right: the R hand PLANTED on the rug, the L hand pushes the flashlight out
    // sideways, aimed level into the dark gap under the bed (lightfx: the beam + its spot under the bed; fx: the dust bunnies in it)
    if (crouch > 0.01) { const S: Pose = { R: { el: [150, 616], gp: [146, 742], hand: "open", ex: 0.1 }, L: { el: [360, 610], gp: [436, 632], hand: "torch", ex: -0.66 + 0.1 * Bd.sweep }, sh: 4 }; P = mixPose(P, S, crouch); P = { ...P, L: { ...P.L, hand: "torch" } }; }
    roll = -0.12 * sm(crouch);
    // the big baffled shrug (212-232): R palm up, the torch hand out too
    if (Bd.shrug > 0.01) { const SH: Pose = { ...POSES.shrug, L: { ...POSES.shrug.L, hand: "torch", ex: 1.7 } }; P = mixPose(P, SH, Bd.shrug); P = { ...P, L: { ...P.L, hand: "torch" } }; }
    return { body: { ...base, pose: P, walk, step, crouch, chest: 0, tk: q(tk, 6) }, roll, nod, hdx, tk };
  }
  if (id === 7) {
    // THE TURN: the hands RIDE the curtains' inner edges (props curtainEdge) from the cut (464: already gripping, the curtains closed)
    // through the fling (466-475) to the rails' ends; held to "part" (482); then a glide in onto his tummy (482-490) + the pat (488-496)
    const T7 = turnAt(id, t), B = camOf(id, f), K = cardOf(beanAt(id, t), BEAN_SC, B.C), Kf = nearer(K, B.C, FRONT_DZ);
    const eR = worldU(Kf, curtainEdge(id, t, -1), B.C), eL = worldU(Kf, curtainEdge(id, t, 1), B.C);
    const pat = T7.pat ? -12 : 0, tR: P2 = [252, 604 + pat], tL: P2 = [348, 604 + (T7.pat ? 0 : -12) * (f >= 488 && f < 496 ? 1 : 0)];
    const k = sm((f - 482) / 8);
    // the elbow always bends OUTWARD + DOWN (never across his chest when the hands come in to the tummy): pick the IK branch whose
    // elbow scores higher on (outward x + down y); the branches only swap where both score equal (a target up-and-out at 45 deg: never
    // reached here), so no snap
    const ikOut = (S0: P2, T: P2, side: -1 | 1, hand: NbHand, ex: number) => {
      const a = nbIK(S0, T, -1, hand, ex), b = nbIK(S0, T, 1, hand, ex), sc = (r: typeof a) => side * r.el[0] + r.el[1];
      return sc(a) >= sc(b) ? a : b;
    };
    const R = ikOut(shR(0), mixP(eR, tR, k), -1, k > 0.5 ? "pat" : "grip", k > 0.5 ? 0.5 : -0.2), L = ikOut(shL(0), mixP(eL, tL, k), 1, k > 0.5 ? "pat" : "grip", k > 0.5 ? -0.5 : 0.2);
    P = { R, L, sh: -6 * (1 - k) };
    hdx = 10 * T7.lean;
    return { body: { ...base, pose: P, frontR: true, frontL: true, chest: 0.4 * T7.squint }, roll, nod, hdx, tk };
  }
  if (id === 10) return { body: { ...base, pose: POSES.clench, chest: 1 }, roll, nod, hdx, tk };
  if (id === 11) {
    const G = gymAt(id, t), B = camOf(id, f);
    const running = f < 858 ? 1 - sm((f - 852) / 6) : 0;
    walk = running; step = Math.floor(G.run * 4) % 4; bob = running * (step % 2 === 0 ? 10 : 0);
    P = mixPose(POSES.stand, step % 2 ? JOG_A : JOG_B, running);
    nod = 8 * G.nod;
    // the wheezy THUMBS-UP (R hand, thumb UP) 824-844
    if (G.thumb > 0.01) P = { ...P, R: mixArm(P.R, nbIK(shR(-6), [170, 404], -1, "thumbup", 0, true), G.thumb) };
    // the STOP slap (846-855): the L hand ON the big red button (projected), a little lean toward it
    const K0 = cardOf(beanAt(id, t), BEAN_SC, B.C), btn = worldU(nearer(K0, B.C, FRONT_DZ), STOPBTN_AT, B.C);
    const sk = pulse(f, 845, 3, 857, 4);
    roll = -0.07 * sk;
    if (sk > 0.01) { const K1 = cardOf(beanAt(id, t), BEAN_SC, B.C, roll), b1 = worldU(nearer(K1, B.C, FRONT_DZ), STOPBTN_AT, B.C); P = { ...P, L: mixArm(P.L, nbIK(shL(-4), [b1[0], b1[1] - 30], 1, "open", -1.4), sk) }; }
    void btn;
    // the point UP at the FOLLOW badge (856-868, held): L arm straight up (the hand upright)
    if (G.point > 0.01) P = { ...P, L: mixArm(P.L, nbIK(shL(-6), [440, 236], 1, "point", 0, true), G.point) };
    return { body: { ...base, pose: P, walk, step, bob, gym: true, chest: 0.3 * G.pant }, roll, nod, hdx, tk };
  }
  return { body: { ...base, pose: P }, roll, nod, hdx, tk };
};
/** BEAN's head state per shot */
const beanHead = (id: number, f: number, lt: number, ph: number): NbHeadS => {
  const t = f / FPS, h = headDefaultsNB(lt, ph), blink = blinkAt(t, 3);
  const mouthMix = (a: Mouth, b: Mouth, k: number) => { h.mouthB = undefined; h.mouthK = undefined; if (k <= 0.02) h.mouth = a; else if (k >= 0.98) h.mouth = b; else { h.mouth = a; h.mouthB = b; h.mouthK = k; } };
  h.hair = id >= 3 && id !== 11 ? "bed" : "cap";
  let noBlink = false;
  if (inBedtime(id)) {
    const Bd = bedAt(id, t);
    // "YOU'RE lighter...": the knowing look + smirk; the dreamy glance up at the MORNING BUBBLE; the thumb; the big YAWN; the display
    h.brow = [-4, 2]; h.browAsym = 6 * Bd.you; h.mouth = "smirk";
    const dream = pulse(f, 14, 6, 36, 6);
    if (dream > 0.01) { h.look = [0.7 * dream, -0.55 * dream]; h.brow = [-8 * dream - 2, -6 * dream]; mouthMix("smirk", "smile", dream); }
    if (Bd.thumb > 0.01) { h.look = [0.8 * Bd.thumb, 0]; h.browAsym = 6 * Bd.thumb; }
    if (Bd.yawn > 0.01) { mouthMix("smirk", "yawn", sm(Bd.yawn * 1.4)); h.top = Math.max(h.top, 0.85 * Bd.yawn); h.tilt = -0.07 * Bd.yawn; noBlink = true; }
    const ld = Bd.lookDown;
    if (ld > 0.01) { h.look = [0.62 * ld, 0.8 * ld]; h.top = Math.max(h.top, 0.2 * ld); }
    if (f >= 92) { const sat = pulse(f, 94, 4, 118, 6); mouthMix("smirk", "content", sat); h.blush = 0.35 * sat; h.brow = [-6 * sat, -4 * sat]; }
  }
  if (id === 3) {
    const Bd = bedAt(id, t);
    // the match cut: sleepy, half-shut eyes, bed hair, a flat "meh"; the EYE-POP + jaw drop as the "-0.5" springs out; following it off
    h.top = Math.max(0, 0.55 * Bd.sleepy); h.mouth = "meh"; h.brow = [4 * Bd.sleepy, 6 * Bd.sleepy];
    if (Bd.lookDown > 0.01) h.look = [0.62 * Bd.lookDown, 0.8 * Bd.lookDown];
    if (Bd.pop > 0.01) { h.bulge = Bd.pop; h.top = Math.min(h.top, 0.55 * (1 - Bd.pop)); mouthMix("meh", "ooh", Bd.pop); h.brow = [-16 * Bd.pop, -12 * Bd.pop]; noBlink = true; }
    if (Bd.follow > 0.01) h.look = [lerp(h.look[0], 1, Bd.follow), lerp(h.look[1], 0.1, Bd.follow)];
    if (Bd.walk > 0.2) { h.bulge *= 1 - sm((Bd.walk - 0.2) / 0.4); mouthMix("ooh", "tight", sm((Bd.walk - 0.2) / 0.4)); h.brow = [-10, -4]; }
    if (Bd.peek > 0.01) { h.look = [0.9 * Bd.peek, 0.6 * Bd.peek]; h.tilt = 0.12 * Bd.peek; h.brow = [-12, -2]; mouthMix("tight", "ooh", 0.6 * Bd.peek); }
    if (Bd.shrug > 0.01) { h.look = [0, 0]; h.tilt = -0.08 * Bd.shrug; h.brow = [-14 * Bd.shrug, -2]; h.browAsym = 10 * Bd.shrug; mouthMix("tight", "wobble", Bd.shrug); h.bulge = 0.25 * Bd.shrug; }
  }
  if (inSleep(id)) {
    // asleep on his side: eyes shut in a blissful arc, a content little smile, the mouth opens a touch on each exhale; sweat beads
    const S = sleepAt(id, t);
    h.shut = 1; h.pillow = 1; h.blush = 0.3; mouthMix("content", "ooh", 0.85 * S.exhale); h.beads = S.sweat; noBlink = true;
    if (f >= 348 && f < 362) h.beads = S.sweat * (1 - sm((f - 352) / 8));   // the beads hop OFF (the sweat drops) ...
    if (f >= 362) h.beads = 0.35 * S.sweat;                                      // ... a few stay
  }
  if (id === 7) {
    const T7 = turnAt(id, t);
    h.mouth = "grin"; h.brow = [-10, -6];
    if (T7.squint > 0.01) { h.top = Math.max(h.top, 0.75 * T7.squint); h.bot = 0.3 * T7.squint; mouthMix("grin", "grin", 1); noBlink = true; }
    if (T7.lean > 0.01) { h.tilt = 0.1 * T7.lean; h.browAsym = 12 * T7.lean; h.brow = [-6, -10 * T7.lean]; mouthMix("grin", "smirk", T7.lean); }
    if (T7.tummy > 0.01) { h.look = [0, 0.9 * T7.tummy]; h.tilt = 0.06 * (1 - T7.tummy); mouthMix("smirk", "smile", T7.tummy); h.browAsym = 6; }
  }
  if (id === 11) {
    const G = gymAt(id, t);
    h.band = 1; h.mouth = G.pant ? "ooh" : "smile"; h.brow = [-6, -4]; h.sweat = f < 852 ? 1 : 0; h.blush = 0.5;
    if (G.nod > 0.01) { h.look = [0.1, -0.85 * G.nod]; h.top = 0.3 * G.nod; }
    if (G.thumb > 0.01) { mouthMix("ooh", "grin", G.thumb); h.top = 0.35 * G.thumb; h.brow = [-14 * G.thumb, -6]; }
    if (G.stop > 0.01) { h.bulge = 0.4 * G.stop; mouthMix("smile", "grin", G.stop); }
    if (G.point > 0.01) { const up = G.point * (1 - sm((f - 874) / 6)); h.look = [0.35 * up, -0.85 * up]; h.brow = [-14, -10]; mouthMix("smile", "grin", G.point); }
    if (G.wink > 0.01) { h.wink = G.wink; mouthMix("grin", "grin", 1); h.browAsym = 6 * G.wink; noBlink = true; }
  }
  if (!noBlink && h.shut < 0.5) h.top = Math.max(h.top, blink);
  return h;
};

// ======================================================================================================================
// THE LAB CREW (shots 8-9)
// ======================================================================================================================
export const WORKER_SC = 0.9;
/** the drawing offsets in the canvas: room for the dryer (teal: to the right) + the match (orange: to the left) */
const CREW_DX = { teal: -110, orange: 110 };
type ArmT = { palm: P2; hand: CrewArm["hand"]; ex?: number; prop?: CrewProp; sd: number };
type CrewRig = { W: V3; s: Omit<CrewS, "R" | "L" | "light" | "ph" | "side">; R: ArmT; L: ArmT; dx: number };
const baseS = (f: number, dx: number): CrewRig["s"] => ({
  mode: "stand", lid: 0, face: { e: "calm" }, lean: 0, squash: 0, bob: 0, walk: 0, step: Math.floor(f / 3) % 4, turn: 0, tilt: 0,
  shades: 0, mask: 0, goggles: 1, toe: 0, kick: 0, comic: 0, sweat: 0, coat: true, dx,
});
// (QA-B fix A1) crewIK bends an arm with sd -1 toward +x: the R arm (screen-left shoulder) needs sd +1 + the L arm sd -1 for the elbows to
// point OUT (they used to bend inward: the forearms crossed in an "X" over the chest)
const restR: ArmT = { palm: [196, 792], hand: "rest", ex: 0.2, sd: 1 }, restL: ArmT = { palm: [404, 792], hand: "rest", ex: -0.2, sd: -1 };
/** the bend side blends (a straight arm mid-swing) instead of flipping the elbow in one frame */
const mixT = (a: ArmT, b: ArmT, u: number): ArmT => ({ palm: mixP(a.palm, b.palm, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex ?? 0, b.ex ?? 0, u), prop: u < 0.5 ? a.prop : b.prop, sd: lerp(a.sd, b.sd, u) });
/** a wave bye (an open hand up beside the head, frame pairs) */
const waveT = (side: "R" | "L", ph: number): ArmT => side === "R" ? { palm: [ph ? 126 : 146, 470], hand: "open", ex: ph ? -0.3 : 0.15, sd: -1 } : { palm: [ph ? 474 : 454, 470], hand: "open", ex: ph ? 0.3 : -0.15, sd: 1 };
const shrugT = (side: "R" | "L"): ArmT => side === "R" ? { palm: [150, 690], hand: "open", ex: -1.4, sd: 1 } : { palm: [450, 690], hand: "open", ex: 1.4, sd: -1 };
/** THE TEAL WORKER (screen-left): holds the giant HAIR DRYER lowered at his side, swings it up + blasts the blob side-on (546-578), lowers
 *  it, shrugs at the NOPE; gasps at the POOF; waves the trios off */
// (QA-B fix B7) the bigger dryer (DRYER_K) held low at his chest, its nozzle tilted UP at the blob's middle; the L glove on the barrel top
const DRY_PALM: P2 = [292, 880], DRY_ROT = -0.32;
const tealRig = (id: number, f: number): CrewRig => {
  const L8 = labAt(id, f / FPS), dx = CREW_DX.teal, s = baseS(f, dx), ph = Math.floor(f / 2) % 2;
  const up = sm((f - 546) / 6) * (1 - sm((f - 578) / 6));
  const rot = lerp(1.15, DRY_ROT, up);
  const dry: CrewProp = { kind: "dryer", blast: L8.dryer, ph, rot };
  const R: ArmT = { palm: mixP([214, 800], DRY_PALM, up), hand: "grip", ex: lerp(0.4, 0, up), prop: dry, sd: 1 };
  const c0 = Math.cos(DRY_ROT), s0 = Math.sin(DRY_ROT), lt: P2 = [70 * DRYER_K, -270 * DRYER_K], top: P2 = [DRY_PALM[0] + lt[0] * c0 - lt[1] * s0, DRY_PALM[1] + lt[0] * s0 + lt[1] * c0];
  let L: ArmT = mixT(restL, { palm: top, hand: "grip", ex: -0.9, sd: 1 }, up);
  s.face = { e: f < 546 ? "curious" : up > 0.5 ? "determined" : "calm" };
  if (up > 0.5) s.lean = -0.03;
  const sh = pulse(f, 584, 5, 600, 6);
  if (sh > 0.01) { L = mixT(L, shrugT("L"), sh); s.face = { e: "puzzled" }; s.tilt = 0.08 * sh; }
  const wow = pulse(f, 636, 4, 664, 4);
  if (wow > 0.01) s.face = { e: "gasp" };
  const wv = sm((f - 662) / 6);
  if (wv > 0.01) { L = mixT(L, waveT("L", ph), wv); s.face = { e: "jolly" }; }
  return { W: at(LAB, ...WORKA_L), s, R, L, dx };
};
/** THE ORANGE WORKER (screen-right): strikes a big MATCH and lights the campfire (576-590), then stares, baffled, at the unbothered blob
 *  (a shrug on NOPE 2); gasps at the POOF; waves the trios off */
const orangeRig = (id: number, f: number): CrewRig => {
  const dx = CREW_DX.orange, s = baseS(f, dx), ph = Math.floor(f / 2) % 2;
  // (QA-B fix A2) his screen-left (R) arm reaches out + up toward the campfire; the MATCH itself is its own card (fx: matchAt) from this
  // palm to the fire, so it can really touch the tray; it goes out, he lowers it, and it fades as the hand comes down (never a 1-frame pop)
  const hold = sm((f - 572) / 7) * (1 - sm((f - 594) / 8));
  let R: ArmT = mixT(restR, { palm: [6, 588], hand: "grip", ex: 0.25, sd: 1 }, hold);
  let L: ArmT = restL;
  s.face = { e: f < 572 ? "curious" : hold > 0.3 ? "determined" : "calm" };
  if (hold > 0.3) s.lean = -0.04 * hold;
  const sh = pulse(f, 602, 6, 622, 6);
  if (sh > 0.01) { R = mixT(R, shrugT("R"), sh); L = mixT(L, shrugT("L"), sh); s.face = { e: "puzzled" }; s.tilt = -0.08 * sh; }
  const wow = pulse(f, 636, 4, 664, 4);
  if (wow > 0.01) s.face = { e: "gasp" };
  const wv = sm((f - 664) / 6);
  if (wv > 0.01) { R = mixT(R, waveT("R", ph), wv); s.face = { e: "jolly" }; }
  return { W: at(LAB, ...WORKB_L), s, R, L, dx };
};
const crewSolve = (r: CrewRig, side: "L" | "R", B: CamB, lt: number, ph: number, lid: number): { K: Card; S: CrewS } => {
  const K = placeU(r.W, [300 + r.dx, 975], WORKER_SC, yawTo(B.C, r.W)), s = r.s;
  const sh = (which: "R" | "L"): P2 => { const b = which === "R" ? CREW_SR : CREW_SL; return [b[0] + 10 * s.turn, b[1] + s.bob + 14 * s.squash]; };
  const solve = (a: ArmT, which: "R" | "L"): CrewArm => crewArm(sh(which), a.palm, a.sd, a.hand, a.ex ?? 0, a.prop);
  return { K, S: { ...s, side, light: lt, ph, lid: Math.max(s.lid, lid), R: solve(r.R, "R"), L: solve(r.L, "L") } };
};
const crewRig = (id: number, f: number, who: "teal" | "orange") => (who === "teal" ? tealRig(id, f) : orangeRig(id, f));
/** the worker's SOLES (world) */
export const workerAt = (_id: number, _t: number, who: "teal" | "orange"): V3 => at(LAB, ...(who === "teal" ? WORKA_L : WORKB_L));

// ======================================================================================================================
// THE FAT BLOB (shots 8-9)
// ======================================================================================================================
/** the blob card's scale (the drawing's body is BLOB_U units tall at x BLOB_X: room on the right for the marshmallow stick) */
export const BLOB_SC = 0.723;
const BLOB_X = 220, BLOB_UH = BLOB_H / (SU * BLOB_SC);
/** its base centre on the table (world); gone in the POOF (labAt.poof > 0.5) */
export const blobAt = (_id: number, _t: number): V3 => at(LAB, ...BLOB_L);
const blobCard = (id: number, f: number, B: CamB): Card => placeU(blobAt(id, f / FPS), [BLOB_X, 975], BLOB_SC, yawTo(B.C, blobAt(id, f / FPS)));

// ======================================================================================================================
// THE SMALL CAST: the "-0.5" runner (3), the droplets (4-6), the CO2 trios (9, 11)
// ======================================================================================================================
const RUN_SC = 0.234, RUN_LIFT = (975 - RUNNER_C[1]) * SU * RUN_SC;
/** the runner's soles (world): rises out from BEHIND the display (154-160) onto its top, salutes (stepping in front of the glass),
 *  then hops down + dashes off screen-right along RUN_PATH */
const runnerSoles = (id: number, t: number): V3 => {
  const R = runnerAt(id, t), f = F(t), top = DISPLAY_L[1] + DISPLAY_H / 2, zb = DISPLAY_L[2] - 0.07, zf = DISPLAY_L[2] + 0.06;
  const P0 = at(BED, DISPLAY_L[0], top + 0.005, lerp(zb, zf, sm((f - 160) / 6)));
  if (R.run <= 0) return at(P0, 0, -0.34 * (1 - R.pop), 0);
  // (QA fix A3) the hop + the drop behind the housing take run 0-0.3, the dash along the rug 0.3-1 (it stays on screen to ~182)
  const P = [P0, ...RUN_PATH.slice(1).map((p) => at(BED, ...p))], Ls = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1], p[2] - P[i][2]));
  const sD = (Ls[0] + Ls[1]) / (Ls[0] + Ls[1] + Ls[2]), u = R.run < 0.3 ? (R.run / 0.3) * sD : sD + ((R.run - 0.3) / 0.7) ** 2 * (1 - sD);
  return add(along3(P, u), [0, 0.1 * Math.sin(Math.PI * clamp01(R.run / 0.12)), 0]);
};
/** the "-0.5" runner's chip centre (world, shot 3) */
export const runnerPos = (id: number, t: number): V3 => at(runnerSoles(id, t), 0, RUN_LIFT, 0);

/** the droplets: total height (m) + the card scale (the drawing is DROP_UH units tall) */
const DROP_H = 0.23, DROP_UH = 600, DROP_SC = DROP_H / (DROP_UH * SU), DROP_DZ = 0.06;
const CONGA = CONGA_PATH.map((p) => at(BED, ...p));
const SEGL = CONGA.slice(1).map((p, i) => Math.hypot(p[0] - CONGA[i][0], p[1] - CONGA[i][1], p[2] - CONGA[i][2]));
const SEGC = SEGL.reduce((a: number[], l) => [...a, a[a.length - 1] + l], [0]).map((v, _i, A) => v / A[A.length - 1]);
/** the path segment index at u (0 mouth -> edge, 1 along the duvet, 2 the drape, 3 the rug, 4 the ladder, 5 over the jar mouth) */
const segAt = (u: number) => { let i = 0; while (i < SEGC.length - 2 && u > SEGC[i + 1]) i++; return i; };
/** the sweat drops' hop off his forehead onto the path start (12 frames before their birth), over the TOP of his head (never across his
 *  eyes) */
const sweatHop = (i: number, f: number): { on: boolean; P: V3; k: number } => {
  if (i < N_WATER) return { on: false, P: [0, 0, 0], k: 0 };
  const b = 360 + 4 * (i - N_WATER), u = (f - (b - 12)) / 12;
  if (u < 0 || u >= 1) return { on: false, P: [0, 0, 0], k: 0 };
  const H = at(BED, ...HEADLIE_L), A: V3 = [H[0] + 0.14, H[1] + 0.06 + 0.03 * (i % 2), H[2] + 0.1], Bp = CONGA[0], e = sm(u);
  const P = add(mix3(A, Bp, e), [0, 0.32 * Math.sin(Math.PI * u), 0.04]);
  return { on: true, P, k: Math.min(1, u * 4) };
};
/** droplet i's SOLES (world, shots 4-6) along CONGA_PATH (+ the sweat drops' hop; the plunge into the jar at the end) */
export const dropPos = (i: number, f: number): V3 => {
  const hp = sweatHop(i, f); if (hp.on) return hp.P;
  const D = dropAt(i, f), P = along3(CONGA, D.u), sg = segAt(D.u);
  const dive = sg === 5 ? sm((D.u - SEGC[5]) / (1 - SEGC[5])) : 0;
  return add(P, [0, -0.16 * dive, DROP_DZ]);
};
/** the CO2 trios: width (m) + card scale (the drawing is TRIO_UW units wide); TRIO_PATH = their SOLES */
const TRIO_W = 0.42, TRIO_UW = 560, TRIO_SC = TRIO_W / (TRIO_UW * SU), TRIO_HH = 0.68 * TRIO_W / 2;
const TRIOP = TRIO_PATH.map((p) => at(LAB, ...p)), WATERP = WATER_PATH.map((p) => at(LAB, ...p));
/** trio i's CENTRE (world, shot 9): its soles along TRIO_PATH (a hop down off the table edge) + half its height (the water droplets:
 *  WATER_PATH) */
export const trioPos = (i: number, f: number): V3 => {
  const T9 = trioAt(i, f), P = along3(T9.water ? WATERP : TRIOP, T9.u), walk = T9.water || at(P, 0, 0, 0)[1] < TRIOP[5][1] ? 1 : 0;
  // a little march hop (on the walk only)
  return at(P, 0, TRIO_HH + 0.04 * Math.abs(Math.sin(f * 0.5 + i)) * walk, 0.04);
};
/** the two BANNER trios of the gym (811): their CENTRES (world) at (side, f): up out of his panting mouth (794-806), holding the banner's
 *  top corners as it unrolls (806-822), then letting go + floating up off the top of the frame (836-850): gone before the FOLLOW badge */
const GYM_TRIO_W = 0.42;
export const bannerTrioPos = (side: -1 | 1, f: number): { P: V3; on: number; wave: number } => {
  const t = f / FPS, Cn = bannerCorners(11, t)[side < 0 ? 0 : 1], M = mouthAt(11, Math.min(t, 793 / FPS));
  const hold: V3 = at(Cn, 0, -0.06, 0.06);
  if (f < 792 || f >= 852) return { P: hold, on: 0, wave: 0 };
  if (f < 806) { const u = sm((f - 792) / 14); return { P: add(mix3(at(M, side * 0.12, 0.1, 0.1), hold, u), [side * 0.25 * Math.sin(Math.PI * u), 0.2 * Math.sin(Math.PI * u), 0]), on: Math.min(1, (f - 792) / 4), wave: 0 }; }
  const go = sm((f - 836) / 14);
  return { P: add(hold, [side * 0.3 * go, 1.6 * go, 0]), on: 1, wave: f >= 822 ? 1 : 0 };
};

// ======================================================================================================================
// fx / lightfx / props helpers
// ======================================================================================================================
/** the head centre of a character at (id, t) (world, on its card) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t), B = camOf(id, f);
  if (who === "teal" || who === "orange") { const r = crewRig(id, f, who), K = placeU(r.W, [300 + r.dx, 975], WORKER_SC, yawTo(B.C, r.W)); return unitW(K, [CREW_HEAD[0] + r.dx, CREW_HEAD[1]]); }
  if (who === "blob") { const L8 = labAt(id, t); return unitW(blobCard(id, f, B), [BLOB_X, 975 - 0.72 * BLOB_UH * (1 + 0.12 * sm(L8.inhale))]); }
  const r = beanRig(id, f, B);
  return unitW(nearer(r.K, B.C, HEAD_DZ), r.hsrc);
};
/** BEAN's drawn MOUTH (world): the breath puffs + the conga start (4-6), the PARADE's origin (10: the pursed lips), the pant puffs (11) */
export const mouthAt = (id: number, t: number): V3 => {
  const f = F(t), B = camOf(id, f), r = beanRig(id, f, B), Kh = nearer(r.K, B.C, HEAD_DZ);
  if (r.lie) return unitW(Kh, [BED_HEAD[0], BED_HEAD[1] + 0.45 * B_A]);
  if (id === 10) { const L = blowLips(memeAt(id, t).blow); return unitW(Kh, [NB_HEAD[0] + L[0], NB_HEAD[1] + L[1]]); }
  return unitW(Kh, [r.hsrc[0], r.hsrc[1] + 0.45 * B_A]);
};
/** (QA-B fix A2) THE MATCH (shot 8, an fx card): A = the orange worker's R palm (world), T = the match head (world: on the campfire at
 *  full reach), k its visibility (struck 572-576, gone by 606 as the hand comes down), lit (579-594) */
const FIRE_TOP: V3 = at(LAB, FIRE_L[0] + 0.04, TABLE_Y + 0.12, FIRE_L[2]);
export const matchAt = (id: number, t: number): { A: V3; T: V3; k: number; lit: number } => {
  const f = F(t), B = camOf(id, f);
  const palm = (ff: number): V3 => { const r = orangeRig(id, ff), { K, S } = crewSolve(r, "R", B, 0, 0, 0), p = crewPalm(S.R); return unitW(K, [p[0] + r.dx, p[1]]); };
  const A = palm(f), A1 = palm(586), Lm = Math.hypot(FIRE_TOP[0] - A1[0], FIRE_TOP[1] - A1[1], FIRE_TOP[2] - A1[2]);
  const d = [FIRE_TOP[0] - A[0], FIRE_TOP[1] - A[1], FIRE_TOP[2] - A[2]], l = Math.hypot(d[0], d[1], d[2]) || 1, L = Math.min(l, Lm);
  const T: V3 = [A[0] + (d[0] / l) * L, A[1] + (d[1] / l) * L, A[2] + (d[2] / l) * L];
  return { A, T, k: sm((f - 571) / 5) * (1 - sm((f - 599) / 7)), lit: sm((f - 578) / 3) * (1 - sm((f - 591) / 4)) };
};
/** BEAN's tummy (world): the drawn belly between his patting hands = THE TUMMY IRIS centre (shot 7). NOTE: on the drawn figure this is
 *  ~BED_Y + 0.79 (TUMMY_L says BED_Y + 0.62, which is his pyjama-trouser waistband): CONTRACT NOTE for the lead / cam */
export const tummyAt = (_id: number, t: number): V3 => { const f = F(t), B = camOf(7, Math.max(464, f)); return unitW(cardOf(beanAt(7, t), BEAN_SC, B.C), [300, 600]); };
/** a hand point for fx / props / body / lightfx (world): "bean" = 1 the YOU fingertip, 3 the FLASHLIGHT's lens (the beam starts here),
 *  7 his R hand (on the screen-left curtain edge), 11 the STOP hand / the raised point; "teal" = the HAIR DRYER's nozzle; "orange" =
 *  the match flame; "blob" = the marshmallow on its stick */
export const handAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t), B = camOf(id, f);
  if (who === "teal" || who === "orange") {
    const r = crewRig(id, f, who), { K, S } = crewSolve(r, who === "teal" ? "L" : "R", B, 0, 0, 0);
    if (who === "teal") { const p = crewPalm(S.R), rot = ((r.R.prop as { rot?: number }).rot ?? 0), c = Math.cos(rot), s = Math.sin(rot); return unitW(K, [p[0] + r.dx + DRYER_K * (DRYER_NOZ[0] * c - DRYER_NOZ[1] * s), p[1] + DRYER_K * (DRYER_NOZ[0] * s + DRYER_NOZ[1] * c)]); }
    void S; return matchAt(id, t).T;
  }
  if (who === "blob") return unitW(blobCard(id, f, B), [BLOB_X + BLOB_MARSH[0] * BLOB_UH, 975 + BLOB_MARSH[1] * BLOB_UH]);
  if (id === 7) return curtainEdge(id, t, -1);
  if (inSleep(id) || id === 10) return mouthAt(id, t);
  const r = beanRig(id, f, B), bp = beanPose(id, f), Kf = nearer(r.K, B.C, FRONT_DZ), dY = upperDrop(bp.body);
  if (id === 3) {
    // the flashlight's lens: along the L hand from the wrist (hk 0.42 * (HAND_WRIST * 0.8 + 372) units)
    const A = bp.body.pose.L, an = Math.atan2(A.gp[0] - A.el[0], -(A.gp[1] - A.el[1])) + A.ex, wr: P2 = [A.gp[0] - 46 * Math.sin(Math.atan2(A.gp[0] - A.el[0], -(A.gp[1] - A.el[1]))), A.gp[1] + 46 * Math.cos(Math.atan2(A.gp[0] - A.el[0], -(A.gp[1] - A.el[1])))];
    const L = 0.42 * (136 + 372);
    return unitW(Kf, [wr[0] + Math.sin(an) * L, wr[1] - Math.cos(an) * L + dY]);
  }
  const A = id === 1 || id === 2 ? bp.body.pose.R : bp.body.pose.L;
  return unitW(Kf, [A.gp[0], A.gp[1] + dY]);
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
/** an UNROLLED window card showing a rolled card K's drawing (rotated inside the canvas instead: no shading seam; nostril QA-B A3) */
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
  // ---------------- BEAN (the bedroom 1-7 + 10, the gym 11) ----------------
  if (place === "bed" || place === "gym") {
    const r = beanRig(id, f, B), h = beanHead(id, f, lt, ph);
    if (r.lie) {
      const S = sleepAt(id, t), chest = q(0.5 - 0.5 * Math.cos(S.breath * Math.PI * 2), 8);
      const bs = { light: lt, ph, k: 1, yawn: 0, duvet: 0, chest, mound: 1 };
      const rl = r.roll, BC: P2 = [300, 640], BT: P2 = [300, 500];
      put(`beanBed|${fkey(bs)}|${q(rl, 200)}|noshadow`, zdr(0.6, BC, BT, rl, (p) => nbBed(p, bs)), unrolledWin(r.K, 0.6, BC, BT));
      put(`beanH|bed|${fkey(h)}|${q(rl, 200)}|noshadow`, zdr(r.hz, r.hsrc, r.hto, rl, (p) => nbHead(p, h, BED_HEAD)), unrolledWin(nearer(r.K, B.C, HEAD_DZ), r.hz, r.hsrc, r.hto));
    } else {
      const bp = beanPose(id, f), bs: NbBodyS = { ...bp.body, light: lt, ph };
      put(`beanB|${fkey(bs)}`, (p) => nbBody(p, bs), r.K);
      if (id === 10) {
        const M = memeAt(id, t), ms = { light: lt, ph, puff: q(M.puff, 20), blow: q(M.blow, 10), bulge: M.bulge, sweat: M.sweat };
        put(`beanM|${fkey(ms)}|${r.hto[0]}|noshadow`, zd(r.hz, r.hsrc, r.hto, (p) => nbBlow(p, ms)), r.head);
      } else put(`beanH|${fkey(h)}|${fkey(r.hsrc)}|${fkey(r.hto)}|noshadow`, zd(r.hz, r.hsrc, r.hto, (p) => nbHead(p, h, r.hsrc)), r.head);
      put(`beanF|${fkey(bs)}|noshadow`, (p) => nbFront(p, bs), nearer(r.K, B.C, FRONT_DZ));
    }
  }
  // ---------------- the "-0.5" runner (3) ----------------
  if (id === 3) {
    const R = runnerAt(id, t);
    if (R.on) {
      const S0 = runnerSoles(id, t), K = cardOf(S0, RUN_SC, B.C), rs = { light: lt, salute: q(R.salute, 8), run: q(Math.min(1, R.run * 8), 4), leg: R.leg, pop: 1 };
      put(`runner|${fkey(rs)}`, (p) => dRunner(p, rs), K, 1280);
    }
  }
  // ---------------- the conga (4-6) ----------------
  if (inSleep(id)) {
    for (let i = 0; i < N_DROPS; i++) {
      const D = dropAt(i, f), hp = sweatHop(i, f);
      const kind = D.kind, sweat = kind === "sweat";
      let on = hp.on ? hp.k : sweat ? (f >= 360 + 4 * (i - N_WATER) && D.on > 0 ? 1 : 0) : D.on;
      if (on < 0.02) continue;
      const sg = segAt(D.u), dive = sg === 5 ? sm((D.u - SEGC[5]) / (1 - SEGC[5])) : 0;
      on *= 1 - 0.85 * dive;
      const pose: DropPose = hp.on ? "hop" : sg === 2 ? "slide" : sg === 4 ? "climb" : sg === 5 ? "hop" : "walk";
      const dir: 1 | -1 = hp.on || sg <= 2 ? -1 : 1;
      const ds = { kind, pose, step: D.step, face: 0, band: sweat && i === N_DROPS - 1, dir };
      const P = dropPos(i, f), sc = DROP_SC * (sweat ? 0.88 : 1) * on, K = cardOf(P, sc, B.C);
      put(`drop|${fkey(ds)}|${q(on, 10)}`, (p) => dDrop(p, 300, 975, DROP_UH, ds), K, 800);
    }
  }
  // ---------------- THE FAT LAB (8-9): the crew, THE FAT BLOB, the CO2 trios ----------------
  if (place === "lab") {
    for (const who of ["teal", "orange"] as const) {
      const { K, S } = crewSolve(crewRig(id, f, who), who === "teal" ? "L" : "R", B, lt, ph, blinkAt(t, who === "teal" ? 5 : 8));
      put(`crew${who}|${fkey(S)}`, (p) => crewDraw(p, S), K);
    }
    const L8 = labAt(id, t);
    if (L8.poof < 0.5) {
      const look: P2 = L8.dryer > 0.1 ? [-0.8, 0] : L8.fire > 0.1 ? [0.7, 0.4] : [0, 0.1];
      const bs = { light: lt, ph, hello: q(L8.hello, 10), tag: q(L8.tag, 16), sun: q(L8.dryer, 10), ripple: q(L8.blast, 12) * (L8.dryer > 0.05 ? 1 : 0), marsh: q(L8.marsh, 10), toast: q(clamp01((f - 592) / 20), 5), inhale: q(L8.inhale, 12), look };
      const K = blobCard(id, f, B);
      put(`blob|${fkey(bs)}`, (p) => dFatBlob(p, BLOB_X, 975, BLOB_UH, bs), K);
    }
    if (inLab(id)) for (let i = 0; i < N_TRIOS; i++) {
      const T9 = trioAt(i, f);
      if (T9.on < 0.02) continue;
      const C = trioPos(i, f), soles = at(C, 0, -TRIO_HH, 0), K = cardOf(soles, TRIO_SC * T9.on, B.C), ts = { step: T9.step, wave: T9.wave, water: T9.water, ph, face: (f < 652 ? "wow" : "happy") as "wow" | "happy" };
      put(`trio|${fkey(ts)}|${q(T9.on, 8)}`, (p) => dTrio(p, 300, 975, TRIO_UW, ts), K, 800);
    }
  }
  // ---------------- the gym's two BANNER trios (11) ----------------
  if (id === 11) for (const sd of [-1, 1] as const) {
    const T = bannerTrioPos(sd, f);
    if (T.on < 0.02) continue;
    const sc = (GYM_TRIO_W / (TRIO_UW * SU)) * T.on, K = cardOf(at(T.P, 0, -0.68 * GYM_TRIO_W / 2, 0), sc, B.C), ts = { step: Math.floor(f / 3) % 2, wave: 1, water: false, ph, face: "happy" as const };
    put(`btrio|${fkey(ts)}|${q(T.on, 8)}`, (p) => dTrio(p, 300, 975, TRIO_UW, ts), K, 800);
  }
  return out;
};
void BED_Y; void mixArm;
