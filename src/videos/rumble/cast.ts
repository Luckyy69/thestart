// OWNER: agent c (cast + fx). Every CHARACTER card for "Muscle Rumble" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (hookAt, fibreAt / twitchK, humAt, stageAt, memeAt, endAt, beanSoles, workerSoles, fanSoles).
// Expressions land 0-3 frames before their word.
// Built from the ghost FINAL machinery (window cards, the 3D-solved arms, rlBean, safeTurn, mixArmS shortest-path blends) + ONE hand
// (cast_tn_hand). The crew (workers, the ear guard, the fans, the cricket): cast_mr_chars.ts.
// ===================== THE HAND LAW (binding; ghost / twonose QA; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included). Every hand TWISTING through edge-on goes through safeTurn (it cups
//   the fingers + turns the hand horizontal). THUMB IN EAR (thumbArm) = the "thumbs" hand with the PALM to the lens (so the thumb points IN,
//   toward his head), the four fingers curled together (loose -> TIGHT, every finger by the same per-joint amount: none ever leads or
//   lingers), the THUMB TIP placed EXACTLY in the drawn ear hole (armOnto on the thumb tip) + the ear's front rim drawn back OVER the tip (it
//   goes IN). NO rock horns, NO pointing finger, no thumbs-in-ears waggle: "let go" = the fingers open + the thumbs come OUT together as the
//   OPEN palms drop to his sides. The meme's strum = an OPEN hand (four fingers together). Arms never tangle across the chest (the meme's
//   strumming hand at BELLY level = the one allowed cross). Faces never cropped (the card bb always includes the hair).
// BEAN (the ghost BEAN: SAME drawing in every shot):
//   1 HOOK (0-100; FRAME 0 = THE LOOP's landing): THE LISTEN POSE: his LEFT forearm UP against the side of his head (the elbow forward + out),
//     a TIGHT fist above his left ear (palm side to the lens), his head tilted onto it; his RIGHT hand CUPPED round his right ear; ALARMED
//     (huge eyes, brows up, an "O"); the forearm HUMS (a tiny period-37-safe vibration). "sound" (25): the jolt. 40-56 the cup drops, 52-72
//     he stares at the fist, baffled; 66-100 the "you try" look at the lens + a nod; 82-100 the arm lowers.
//   1 THE TRY-IT (100-197): the hands rise UP THE SIDES (the twist done low, under safeTurn), the thumbs pop INTO the ears (119-127), the
//     four fingers curl TIGHT together (166-176), the squeeze grimace (176), eyes close (186-200).
//   1 THE PAUSE (197-309): eyes closed, a calm smile, NOTHING moves but a slow breath (period 37). The pop (307), the forearms tremble
//     (312-397, a two-drawing shiver), the proud glance at his left forearm (356-372).
//   5 THE STAGE: the same thumbs-in-ears pose; THE SQUEEZE (815-888: hunched, red, scrunched, a strained "eee", a temple vein, the fists
//     shaking harder and harder); "louder" (887: the blast: eyes pop, hair blasts UP + back); LET GO (921-932: fingers open, thumbs out, OPEN
//     palms drop); the sigh (924-948); the deadpan look + blink at the cricket (960-985).
//   6 THE MEME: THE ROCK STAR + A REAL ELECTRIC GUITAR (CHANNEL SAFETY: worn high, the red double-cutaway body on his belly / lower ribs,
//     the dark wooden neck (frets, six glowing strings) up across his chest to screen-right, a rectangular headstock + tuning pegs above his
//     shoulder line); his LEFT hand a CLOSED fist round the neck, his RIGHT OPEN hand STRUMS over the pickups (memeAt.strum), a wide rock
//     stance, HEADBANGING (memeAt.bang), THE FACE: a huge open yell with the TONGUE hanging OUT, wild eyes, mad brows, hair flying.
//   7 FOLLOW: the FOLLOW sign on its pole IN his LEFT fist (screen-right, never across his face), a clean THUMBS-UP (right), THE LOOP: the fist
//     lowers the sign to his hip (1100-1108), lets go (1108: it DROPS straight down out of the frame), back into THE LISTEN POSE + the alarm =
//     frame 0 exactly at 1147.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, STRUM_P, hookAt, endAt, stageAt, memeAt, beanSoles, workerSoles, HOME, LAB, GUARD_L, WORKER_SC, RING_P, pair, MR_PAL } from "./story";
import { camB, Card, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01, rgba, local, thru, glow } from "./cast_kit";
import { INK } from "../bridge/toon";
import { headDefaultsNB, NbHeadS, IRIS_N, NOSE_Y, Mouth, MOUTH_C, TONGUE_C } from "./cast_nb";
import { B_A, SKIN_B, strainOn, EAR_XK } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, mU, V3u, LegS, handP, solveLeg, PALM_C, tipOf, palmOf, handAng, HandP } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU } from "./cast_rl_bean";
import { mixTn, tnHandP, tnTip, HANDS, Fj } from "./cast_tn_hand";
import { F, fkey, at, sm, ramp, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { crewCards, guardHeadW } from "./cast_mr_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "guard" | "worker" | "fan" | "cricket";
/** THE EAR GUARD's soles (3) */
export const guardAt = (_id: number, _t: number): V3 => at(LAB, ...GUARD_L);
/** a fibre worker's soles (2): rope column col (-ROPE_HALF..ROPE_HALF), k-th in its team (0 = nearest) */
export const workerAt = (col: number, k: number): V3 => workerSoles(col, k);

const FIST_C = 23;
const TAU = Math.PI * 2;
const wristFor = (c: P2, ha: number, dist: number, z = 0): V3u => [c[0] - Math.sin(ha) * dist, c[1] + Math.cos(ha) * dist, z];
const standLegs = (pelvis: P2, spread = 0.11, bend = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, palm = false): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, palm), { ex: -sd * 0.12 });
/** (ghost QA-A 1, CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick (= a
 *  lone raised finger at phone size). Wherever a hand is near edge-on (|sin tw| high) it is turned toward HORIZONTAL (dir +1 = the fingers out
 *  to his side, -1 = toward his midline) and its fingers CUP (graded curls: a fanned claw profile, never one stick). 0 effect at tw 0 / PI. */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(cl01((e - 0.4) / 0.4));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  const ha = (A.ha ?? handAng(A)) + dir * sd * 1.2 * b;
  return { ...A, H: { ...A.H, fi }, ha };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** the drawn ear's centre (head-local, cast_bean ear: sd * 0.98 a, 0.08 a) */
const EAR_V = (sd: number): P2 => [EAR_XK(sd) * B_A, 0.08 * B_A];
const earPt = (hc: P2, tilt: number, sd: number): P2 => hpt(hc, tilt, EAR_V(sd));
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };
/** a smooth, loop-safe HUM (period 37 / 9 = ~4 frames; 1147 = 31 x 37): the listening forearm's vibration */
const humV = (f: number) => Math.sin((TAU * 9 * f) / RING_P);

// ======================================================================================================================
// THE HANDS
// ======================================================================================================================
/** the four fingers curled by k (all four by the SAME per-joint amount: they move together, none leads) */
const curl4 = (k: number): [Fj, Fj, Fj, Fj] => HANDS.fist.fi.map((q) => [q[0], q[1] * k, q[2] * k, q[3] * k]) as [Fj, Fj, Fj, Fj];
/** THE THUMB-IN-EAR hand: the PALM to the lens (the thumb points IN toward his head), the thumb straight out, the four fingers curled together
 *  from LOOSE (curl 0) to a TIGHT fist (curl 1) */
const thumbHand = (sd: -1 | 1, curl: number): HandP => {
  const H = tnHandP("thumbs", sd, true);
  H.fi = curl4(lerp(0.6, 1.08, cl01(curl)));   // (QA fix B4) LOOSE (half-open) until 166, then the visible squeeze to TIGHT on "fist"
  H.curl = 1;
  return H;
};
/** THE THUMB IN THE EAR: the thumb TIP lands IN the drawn ear hole (ins 1; ins 0 = 7 cm outside it), the fist beside the ear, the elbow out +
 *  down. shake (card units, x) = the trembling fist. */
const thumbArm = (J: Proj, S: P2, hc: P2, tilt: number, sd: -1 | 1, curl: number, ins: number, shake = 0, lift = 0): ArmX => {
  const H = thumbHand(sd, curl), q = tnTip(H, 0), E = earPt(hc, tilt, sd);
  const P: P2 = [E[0] + sd * ((1 - ins) * 0.07 - 0.004) * UM + shake, E[1] - 0.004 * UM - lift];
  return armOnto(J, S, P, 0.06 * UM, q, sd * 0.1 + tilt * 0.6, H, [sd, 0.75, -0.25]);
};
/** the try-it rise: rest -> the thumb beside its ear (raise 0..1), UP THE SIDES; the hand twists back -> palm EARLY (done by raise 0.5, low
 *  at his side) under safeTurn (the fingers out to his side, cupped) */
const tryArm = (J: Proj, S: P2, hc: P2, tilt: number, sd: -1 | 1, raise: number, curl: number, ins: number, shake = 0): ArmX => {
  const A = thumbArm(J, S, hc, tilt, sd, curl, ins, shake);
  if (raise >= 0.999) return A;
  const R = restArm(J, S, sd);
  if (raise <= 0.001) return R;
  const M = mixArmS(R, A, sm(raise));
  return safeTurn({ ...M, H: mixTn(R.H, A.H, sm(cl01(raise / 0.5))) }, 1);
};
/** THE LISTEN POSE, his LEFT arm (screen-right): the forearm UP against the side of his head (the elbow forward + out), a TIGHT fist above
 *  the ear, the palm side (curled fingers) to the lens */
const flexArm = (J: Proj, S: P2, hc: P2, tilt: number, hum: number): ArmX => {
  // (QA fix A3) the forearm stands UPRIGHT just outside his left ear (the head, tilted, rests its ear ON it: drawn on the "front" layer, under
  // the head), the tight fist up at the hair line: a bodybuilder flex he is LISTENING to
  const E = earPt(hc, tilt, 1), P: P2 = [E[0] + 0.095 * UM + hum, E[1] - 0.2 * UM];
  return armOnto(J, S, P, 0.05 * UM, [0, -PALM_C], -0.05, handP("fist", 1, true), [1, 0.5, 0.2]);
};
/** THE LISTEN POSE, his RIGHT hand (screen-left): CUPPED round his right ear (the palm forward, four fingers together + curved, the thumb
 *  along them) */
const cupHand = (): HandP => {
  const H = tnHandP("flat", -1, true);
  H.fi = [[-0.02, 0.32, 0.42, 0.22], [0, 0.34, 0.44, 0.22], [0.03, 0.36, 0.46, 0.24], [0.08, 0.38, 0.48, 0.24]];
  H.thM = [-19, -15, -4]; H.thT = [-23, -28, -6];
  return H;
};
const cupArm = (J: Proj, S: P2, hc: P2, tilt: number): ArmX => {
  // (QA fix A3) the cupped hand sits BEHIND his right ear (the "front" layer: the ear + head are drawn over it), the curled fingers up
  const E = earPt(hc, tilt, -1), P: P2 = [E[0] - 0.02 * UM, E[1] - 0.01 * UM];
  return armOnto(J, S, P, -0.02 * UM, [0, -PALM_C], 0.22, cupHand(), [-1, 0.75, -0.3]);
};
/** an OPEN hand dropped to his side, palm forward (the "let go" relief) */
const openRest = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.1 * UM, S[1] + 0.46 * UM, 0.05 * UM], [sd, 0.25, -0.35], handP("open", sd, true), { ha: Math.PI - sd * 0.2 });

/** (QA fix B3) an arm swinging between a raised pose and the rest goes OUT via the side (the elbow leads, the hand trails on an arc), never
 *  folding the fist down onto the shoulder: A -> the side key -> R, u 0..1 (already eased) */
const sideKey = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] + 0.3 * UM, 0.1 * UM], [sd, 0.6, -0.1], handP("rest", sd, true), { ha: Math.PI - sd * 0.7 });
const viaSide = (J: Proj, S: P2, sd: -1 | 1, A: ArmX, R: ArmX, u: number): ArmX => {
  if (u <= 0.001) return A;
  if (u >= 0.999) return R;
  const M = sideKey(J, S, sd);
  return u < 0.5 ? mixArmS(A, M, u * 2) : mixArmS(M, R, u * 2 - 1);
};

// ======================================================================================================================
// THE PLAN (one per frame: a card + its projector + the pose)
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; extraKey: string; post?: (p: Pen) => void };
const finish = (K: Card, J: Proj, st: RlBeanS, extra: P2[] = [], signC?: P2, extraKey = "", post?: (p: Pen) => void): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.5 * UM], [hc[0] - 0.3 * UM, hc[1]], [hc[0] + 0.3 * UM, hc[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], tipOf(A), [A.W[0] + 0.15 * UM, A.W[1]], [A.W[0] - 0.15 * UM, A.W[1]], [A.W[0], A.W[1] - 0.17 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, signC, extraKey, post };
};
const baseS = (lt: number, f: number, pelvis: P2, lean: number, armR: ArmX, armL: ArmX, h: NbHeadS, legs: [LegS, LegS]): RlBeanS => {
  const B = bodyPts(pelvis, lean);
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: legs[0], legL: legs[1], armR, armL, layerR: "top", layerL: "top", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};
/** the head centre (card units) of a pose before the arms are solved */
const headC = (pelvis: P2, lean: number, headDy: number): P2 => { const B = bodyPts(pelvis, lean); return [B.head[0], B.head[1] + headDy]; };
/** the ear's front RIM drawn back OVER the thumb tip (the thumb goes IN): head-local, after the arms */
const earRimOver = (hc: P2, tilt: number, ins: number, insL = ins) => (p: Pen) => {
  if (Math.max(ins, insL) < 0.5) return;
  local(p, hc[0], hc[1], tilt, () => {
    for (const sd of [-1, 1]) local(p, EAR_XK(sd) * B_A, 0.08 * B_A, 0, () => {
      const a = B_A, k = cl01(((sd > 0 ? insL : ins) - 0.5) * 2.5);
      if (k < 0.01) return;
      // the tragus flap + the inner rim: a little skin lip in front of the thumb tip with its ink edge
      p.g.globalAlpha = k;
      p.poly(thru([-sd * 0.1 * a, -0.13 * a], [-sd * 0.2 * a, 0], [-sd * 0.1 * a, 0.14 * a], 10).concat(thru([-sd * 0.1 * a, 0.14 * a], [-sd * 0.05 * a, 0], [-sd * 0.1 * a, -0.13 * a], 8).slice(1)), SKIN_B, 0);
      p.stroke(thru([-sd * 0.1 * a, -0.13 * a], [-sd * 0.2 * a, 0], [-sd * 0.1 * a, 0.14 * a], 10), 4.2, INK);
      p.g.globalAlpha = 1;
    });
  }, HEAD_K);
};

// ---------------- THE LISTEN POSE (shot 1 hook + THE LOOP in 7: ONE function, so endAt(1147) draws exactly hookAt(0)) ----------------
type ListenSt = { cup: number; flex: number; alarm: number; hum: number; jolt: number; lookArm: number; lens: number; nod: number };
const listenPose = (J: Proj, f: number, lt: number, L: ListenSt): { s: RlBeanS; hc: P2 } => {
  const pelvis = PELVIS0, lean = 0.05 * sm(L.flex), legs = standLegs(pelvis);
  const tilt = 0.3 * sm(L.flex) * (1 - 0.6 * L.lens);
  const headDy = -6 * L.jolt + 5 * L.nod;
  const hc = headC(pelvis, lean, headDy), B = bodyPts(pelvis, lean);
  const hum = 1.1 * humV(f) * L.hum;
  let armR = restArm(J, B.shR, -1), armL = restArm(J, B.shL, 1);
  if (L.cup > 0.001) armR = safeTurn(viaSide(J, B.shR, -1, cupArm(J, B.shR, hc, tilt), armR, 1 - sm(L.cup)), 1);
  if (L.flex > 0.001) armL = safeTurn(viaSide(J, B.shL, 1, flexArm(J, B.shL, hc, tilt, hum), armL, 1 - sm(L.flex)), 1);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0; h.mouth = "smile"; h.look = [0, 0]; h.blush = 0.2;
  // THE ALARM: eyes huge + small irises, brows up, hair half up, a wobbly "O"
  const k = L.alarm;
  if (k > 0.001) { h.bulge = 0.85 * k; h.R = lerp(IRIS_N, IRIS_N * 0.72, k); h.brow = [lerp(-3, -16, k), lerp(-4, -19, k)]; h.hairUp = 0.38 * k; mouth2(h, "smile", "gasp", k); h.look = [0.6 * k, -0.25 * k]; }   // (QA fix A3) the alarmed eyes slide to the humming arm
  // the "sound" jolt: the eyes pop wider, the hair SPRINGS
  if (L.jolt > 0.01) { h.bulge = Math.min(1, h.bulge + 0.3 * L.jolt); h.hairUp = cl01((h.hairUp ?? 0) + 0.55 * L.jolt); h.brow = [h.brow[0] - 5 * L.jolt, h.brow[1] - 6 * L.jolt]; }
  const s = baseS(lt, f, pelvis, lean, armR, armL, h, legs);
  s.headTilt = tilt; s.headDy = headDy;
  // (QA fix A3) the cup + the flexed forearm sit UNDER the head (ear over the cup, the head resting on the forearm); they switch to the top
  // layer only once the hand is well clear of the head (no pop)
  if (L.cup > 0.4) s.layerR = "front";
  if (L.flex > 0.4) s.layerL = "front";
  return { s, hc };
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
  if (id === 1) return hookPlan(K, J, f, t, lt);
  if (id === 5) return stagePlan(K, J, f, t, lt);
  if (id === 6) return memePlan(K, J, f, t, lt);
  return followPlan(K, J, f, t, lt);
};

// ---------------- 1 THE HOOK + THE TRY-IT + THE PAUSE + THE RUMBLE ----------------
const hookPlan = (K: Card, J: Proj, f: number, t: number, lt: number): Plan => {
  const Hk = hookAt(1, t);
  if (f < 101) {
    // THE LISTEN POSE -> released (the cup 40-56, the flexed arm 82-100); baffled stare 52-72; the "you try" look 66-100
    const nod = Math.sin(Math.PI * cl01((f - 70) / 10)) * (f < 80 ? 1 : 0);
    const { s, hc } = listenPose(J, f, lt, { cup: Hk.listen, flex: 1 - Hk.lower, alarm: Hk.alarm, hum: Hk.ring, jolt: Hk.jolt, lookArm: Hk.baffled, lens: Hk.lens, nod });
    const h = s.head;
    if (Hk.baffled > 0.01) { const b = Hk.baffled; h.look = [0.75 * b, -0.45 * b]; h.browAsym = 13 * b; mouth2(h, "gasp", "wobble", b); h.bulge = Math.max(h.bulge, 0.25 * b); }
    if (Hk.lens > 0.01) {
      const l = Hk.lens;
      h.look = [h.look[0] * (1 - l), h.look[1] * (1 - l)]; h.browAsym = Math.max(h.browAsym * (1 - l), 10 * l); h.brow = [lerp(h.brow[0], -11, l), lerp(h.brow[1], -13, l)];
      mouth2(h, Hk.baffled > 0.5 ? "wobble" : "gasp", "grin", l); h.bulge *= 1 - l; h.R = lerp(h.R, IRIS_N, l); h.hairUp = (h.hairUp ?? 0) * (1 - l);
    }
    if (f >= 74 && Hk.lens > 0.5) mouth2(h, "wobble", "grin", 1);
    // (QA fix C10) the "you try" WINK on "Try it" (70-82)
    h.wink = ramp(f, 69, 3) * (1 - ramp(f, 80, 3));
    void hc;
    return finish(K, J, s);
  }
  // ---- THE TRY-IT (101-197) + THE PAUSE (197-309) + THE RUMBLE (309-397): thumbs in ears ----
  const pelvis = PELVIS0, legs = standLegs(pelvis);
  const breath = 1.4 * Math.sin((TAU * f) / RING_P) * Hk.calm;
  const sq = Hk.squeeze;
  const headDy = breath + 2.5 * sq;
  const hc = headC(pelvis, 0, headDy), B = bodyPts(pelvis, 0);
  // the forearm tremble (312+) + (QA fix B4) the squeeze shiver on "fist" (176: a two-drawing shake, gone by ~196, before THE PAUSE)
  const shake = (Hk.tremble > 0 ? 2.2 * pair(f) * Hk.tremble : 0) + (f >= 170 && f < 197 ? 2.4 * pair(f) * sq : 0);
  const ins = Hk.thumbs, curl = Hk.fist;
  const armR = tryArm(J, B.shR, hc, 0, -1, Hk.raise, curl, ins, -shake);
  let armL = tryArm(J, B.shL, hc, 0, 1, Hk.raise, curl, ins, shake);
  // (QA fix B2) "That's your muscles": the LEFT hand comes OUT of the ear (328-346) and FLEXES (the forearm upright, the fist up by his hair:
  // the frame-0 flex), trembling hard (a two-drawing shiver); the right thumb stays in
  const flexK = ramp(f, 328, 18), insL = ins * (1 - cl01(flexK * 2.5));
  if (flexK > 0.001) {
    const tremF = 3.6 * pair(f) * Hk.tremble;
    const A = tryArm(J, B.shL, hc, 0, 1, Hk.raise, curl, insL, shake);
    armL = safeTurn(mixArmS(A, flexArm(J, B.shL, hc, 0, tremF), flexK), 1);
  }
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0; h.mouth = "smile"; h.look = [0, 0]; h.blush = 0.2; h.brow = [-6, -8];
  // the thumbs pop in (119-127): a tiny wince-blink + "ooh"
  const plip = Math.sin(Math.PI * cl01((f - 119) / 10));
  if (plip > 0.01) { h.top = 0.45 * plip; mouth2(h, "smile", "ooh", plip); h.brow = [-6 + 4 * plip, -8 + 2 * plip]; }
  // focused while the fists curl (160-176), the SQUEEZE grimace (176)
  // the "you try" grin fades into the try-it face (101-108; no pop at 100 -> 101)
  if (Hk.lens > 0.01) { const l = Hk.lens; mouth2(h, h.mouth, "grin", l); h.brow = [lerp(h.brow[0], -11, l), lerp(h.brow[1], -13, l)]; h.browAsym = 10 * l; }
  if (f >= 150) { const k = ramp(f, 160, 8); h.brow = [lerp(-6, 4, k), lerp(-8, -4, k)]; mouth2(h, "smile", "tight", k); }
  if (sq > 0.01) { h.top = Math.max(h.top, 0.5 * sq); h.brow = [h.brow[0] + 6 * sq, h.brow[1] - 2 * sq]; h.blush = 0.2 + 0.4 * sq; }
  // eyes close (186-200) into THE PAUSE: the calm listening face
  if (Hk.eyes > 0.001) { h.top = Math.max(h.top, Hk.eyes); h.bot = 0.35 * Hk.eyes; }
  if (Hk.calm > 0.01) { mouth2(h, "tight", "content", Hk.calm); h.brow = [lerp(h.brow[0], -5, Hk.calm), lerp(h.brow[1], -7, Hk.calm)]; h.blush = lerp(h.blush, 0.35, Hk.calm); }
  // THE POP (307): eyes POP open, delighted shock -> grin (314)
  if (Hk.pop > 0.01 || f >= 305) {
    const pk = Hk.pop;
    h.bulge = 0.9 * pk; h.R = lerp(IRIS_N, IRIS_N * 0.78, pk); h.brow = [lerp(-5, -17, cl01(pk * 1.5)), lerp(-7, -20, cl01(pk * 1.5))]; h.hairUp = 0.5 * pk;
    if (f < 314) mouth2(h, "content", "gasp", ramp(f, 305, 3));
    else mouth2(h, "gasp", "grin", ramp(f, 314, 6));
    if (f >= 314) h.brow = [lerp(-17, -10, ramp(f, 314, 10)), lerp(-20, -12, ramp(f, 314, 10))];
  }
  // proud + amazed: a glance at his trembling left forearm (356-372), a smug grin
  if (Hk.proud > 0.01) { const pr = Hk.proud; h.look = [0.85 * pr, -0.35 * pr]; h.browAsym = 9 * pr; mouth2(h, "grin", "content", pr); h.blush = 0.2 + 0.3 * pr; }
  const s = baseS(lt, f, pelvis, 0, armR, armL, h, legs);
  s.headDy = headDy;
  if (sq > 0.01) s.strain = 0.4 * sq;
  return finish(K, J, s, [], undefined, `i${Math.round(ins * 20)}|${Math.round(insL * 20)}`, earRimOver(hc, 0, ins, insL));
};

// ---------------- 5 THE STAGE: THE SQUEEZE + LOUDER + LET GO ----------------
const stagePlan = (K: Card, J: Proj, f: number, t: number, lt: number): Plan => {
  const S = stageAt(5, t), pelvis = PELVIS0, legs = standLegs(pelvis);
  const sq = S.squeeze, lg = S.letgo, bl = S.blow;
  const sigh = S.sigh;
  // (QA-B fix 16) "LOUDER": the blast HOLDS (886-896, eased off by 904), a 2-frame head KNOCK-BACK (887-889) + the cheeks wobble
  const blast = Math.max(bl, ramp(f, 885, 2) * (1 - ramp(f, 896, 8))), knock = Math.sin(Math.PI * cl01((f - 886) / 4));
  const headDy = 6 * sq * (1 - lg) - 3 * bl - 14 * knock + 4 * sigh;
  const hc = headC(pelvis, 0, headDy), B = bodyPts(pelvis, 0);
  // the fists shake harder + harder (a two-drawing shiver, never a strobe)
  const shake = (0.6 + 4.2 * sq) * pair(f) * (sq > 0.02 ? 1 : 0) * (1 - lg);
  // LET GO: the fingers open + the thumbs come out together (921-927), then the OPEN palms drop to his sides (924-932)
  const open = cl01(lg * 1.7), drop = sm(cl01((lg - 0.25) / 0.75));
  const arm = (S0: P2, sd: -1 | 1) => {
    const A = thumbArm(J, S0, hc, 0, sd, 1 - open, 1 - sm(open), sd * shake, 0.012 * UM * sq);
    if (open <= 0.001) return A;
    const Ao = { ...A, H: mixTn(A.H, handP("open", sd, true), sm(open)) };
    return drop > 0.001 ? mixArmS(Ao, openRest(J, S0, sd), drop) : Ao;
  };
  const armR = arm(B.shR, -1), armL = arm(B.shL, 1);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0; h.mouth = "smile"; h.look = [0, 0]; h.blush = 0.2; h.brow = [-6, -8];
  // the turn (769-800): eyes wide under the spots, thumbs in
  if (f < 815) { const w = ramp(f, 772, 8); h.bulge = 0.35 * w; h.brow = [-6 - 6 * w, -8 - 6 * w]; mouth2(h, "smile", "ooh", w * (1 - ramp(f, 800, 10))); }
  // THE SQUEEZE: hunched, scrunched, strained "eee", red, a vein
  if (sq > 0.01) {
    const k = sq * (1 - lg);
    h.top = Math.max(h.top, 0.82 * k); h.bot = 0.5 * k; h.brow = [lerp(-6, 14, k), lerp(-8, -6, k)]; mouth2(h, "smile", "squeak", cl01(k * 2.2));
    h.blush = 0.2 + 0.8 * k; h.bulge = 0;
  }
  // "LOUDER" (887): the blast: eyes POP, brows fly up, the hair blasts up + back
  if (bl > 0.01 && lg < 0.5) { h.top *= 1 - bl; h.bot *= 1 - bl; h.bulge = Math.max(h.bulge, bl); h.R = lerp(h.R, IRIS_N * 0.7, bl); h.brow = [lerp(h.brow[0], -20, bl), lerp(h.brow[1], -24, bl)]; mouth2(h, "squeak", "gasp", cl01(bl * 1.4)); }
  h.hairUp = cl01(1.6 * blast * (1 - lg) + 0.12 * sq * (1 - lg));
  if (blast > 0.05 && lg < 0.5) h.cheeks = Math.max(h.cheeks ?? 0, 0.6 * blast * (0.75 + 0.25 * pair(f)));
  // the sigh (924-948): eyes half-closed, an "ooh" puff, shoulders drop
  if (sigh > 0.01) { h.top = lerp(h.top, 0.55, sigh); h.bot = lerp(h.bot, 0.1, sigh); h.brow = [lerp(h.brow[0], -2, sigh), lerp(h.brow[1], -6, sigh)]; mouth2(h, "smile", "ooh", sigh); h.blush = lerp(h.blush, 0.3, sigh); }
  // the hush: DEADPAN (948+), a look down at the cricket (960+), the slow blink (979-985)
  if (f >= 940) {
    const d = ramp(f, 940, 10), lk = ramp(f, 958, 6);
    h.top = lerp(h.top, 0.42, d); h.bot = lerp(h.bot, 0.12, d); h.brow = [lerp(h.brow[0], 4, d), lerp(h.brow[1], 4, d)];
    if (sigh < 0.01) mouth2(h, "smile", "flat", d);
    h.look = [-0.6 * lk, 0.75 * lk];
    if (S.blink > 0.01) h.top = lerp(h.top, 1, S.blink);
  }
  const s = baseS(lt, f, pelvis, 0, armR, armL, h, legs);
  s.headDy = headDy;
  if (sq > 0.01) s.strain = sq * (1 - lg);
  const ins = 1 - sm(open), ph = Math.floor(f / 2) % 2, vein = sq * (1 - lg);
  const post = (p: Pen) => { earRimOver(hc, 0, ins)(p); if (vein > 0.05) local(p, hc[0], hc[1], 0, () => strainOn(p, B_A, ph, vein, true), HEAD_K); };
  return finish(K, J, s, [], undefined, `i${Math.round(ins * 20)}|v${Math.round(vein * 10)}`, post);
};

// ---------------- 6 THE MEME: THE ROCK STAR + HIS ELECTRIC GUITAR ----------------
// (CHANNEL SAFETY) a REAL electric guitar, worn high: the red double-cutaway BODY over his belly / lower ribs (never at the hips), the dark
// wooden NECK (frets, dots, six strings) rising up across his chest to screen-right at ~33 deg, ending in a RECTANGULAR HEADSTOCK with six
// tuning pegs above his shoulder line. His LEFT hand = a CLOSED fist wrapped round the neck (no finger ever out); his RIGHT OPEN hand strums
// over the pickups. The strings glow rumble-orange + vibrate after each strum.
const GTR_A = -0.58;   // the neck's screen angle (rad, y down: -0.58 = up + to screen-right, ~33 deg)
const memeGtr = (B: { torso: P2 }, lean: number) => {
  const a = GTR_A + lean * 0.5, u: P2 = [Math.cos(a), Math.sin(a)], n: P2 = [-u[1], u[0]];
  // the body centre: on his belly / lower ribs, a touch to his right (screen-left) like a real strap
  const G: P2 = [B.torso[0] - 0.05 * UM, B.torso[1] + 0.01 * UM];
  const at2 = (x: number, y: number): P2 => [G[0] + (u[0] * x + n[0] * y) * UM, G[1] + (u[1] * x + n[1] * y) * UM];
  return { G, u, n, at2 };
};
/** a closed Catmull-Rom outline through pts */
const crClosed = (pts: P2[], k = 8): P2[] => {
  const out: P2[] = [], N = pts.length;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
    for (let j = 0; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
    }
  }
  return out;
};
const NECK0 = 0.1, NECK1 = 0.6, HEAD1 = 0.78, NECK_W = 0.075, BRIDGE_X = -0.13;
/** the guitar's bb points (units) */
const gtrPts = (g: ReturnType<typeof memeGtr>): P2[] => [g.at2(HEAD1 + 0.03, 0.09), g.at2(HEAD1 + 0.03, -0.09), g.at2(-0.27, 0.2), g.at2(-0.27, -0.2), g.at2(0.2, 0.22), g.at2(0.2, -0.22)];
/** THE ELECTRIC GUITAR (units on BEAN's card): vib 0..1 the string wobble, ph the 2-frame phase, gk 0..1 the string glow */
const guitar = (p: Pen, g: ReturnType<typeof memeGtr>, vib: number, ph: number, gk: number) => {
  const { at2 } = g, M = (q: [number, number][]) => q.map(([x, y]) => at2(x, y));
  p.g.lineJoin = "round"; p.g.lineCap = "round";
  // the strap (a black band from the body's bottom end round behind him: only the bit over his chest shows)
  p.stroke([at2(-0.24, -0.06), at2(-0.05, -0.3), at2(0.2, -0.33)], 0.045 * UM, "#1c1420");
  // the NECK (dark wood) + the rosewood FRETBOARD
  const nk = M([[NECK0, -NECK_W / 2], [NECK1, -NECK_W * 0.42], [NECK1, NECK_W * 0.42], [NECK0, NECK_W / 2]]);
  p.poly(nk, "#7a4a22", 5);
  const fb = M([[NECK0 + 0.01, -NECK_W * 0.4], [NECK1 - 0.005, -NECK_W * 0.34], [NECK1 - 0.005, NECK_W * 0.34], [NECK0 + 0.01, NECK_W * 0.4]]);
  p.poly(fb, "#3e2414", 0);
  // the frets (silver, closer together toward the body) + the pearl dots
  const frets: number[] = [];
  for (let i = 1, x = NECK1; i <= 12; i++) { x -= (NECK1 - NECK0) * 0.115 * Math.pow(0.944, i - 1); frets.push(x); }
  for (const x of frets) if (x > NECK0 + 0.01) p.stroke([at2(x, -NECK_W * 0.38), at2(x, NECK_W * 0.38)], 3.2, "#dfe4ee");
  for (const i of [2, 4, 6, 8]) { const x = (frets[i - 1] + frets[i]) / 2; if (x > NECK0) { const c = at2(x, 0); p.ell(c[0], c[1], 0.011 * UM, 0.011 * UM, "#f4ecd8", 0); } }
  // the nut
  p.stroke([at2(NECK1, -NECK_W * 0.42), at2(NECK1, NECK_W * 0.42)], 6, "#f4ecd8");
  // the HEADSTOCK: a clear rectangle (slightly flared), black with a cream edge line, six chrome tuning pegs (three a side)
  const hs = M([[NECK1, -NECK_W * 0.5], [HEAD1, -NECK_W * 0.78], [HEAD1 + 0.02, -NECK_W * 0.7], [HEAD1 + 0.02, NECK_W * 0.7], [HEAD1, NECK_W * 0.78], [NECK1, NECK_W * 0.5]]);
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const x = NECK1 + 0.04 + i * 0.05, c0 = at2(x, sd * NECK_W * 0.62), c1 = at2(x, sd * NECK_W * 1.05);
    p.stroke([c0, c1], 0.016 * UM, INK); p.stroke([c0, c1], 0.016 * UM - 4, "#c8ccd6");
    p.ell(c1[0], c1[1], 0.019 * UM, 0.019 * UM, "#e6e9f0", 4);
  }
  p.poly(hs, "#1e1a24", 5);
  p.poly(M([[NECK1 + 0.015, -NECK_W * 0.42], [HEAD1 - 0.01, -NECK_W * 0.62], [HEAD1 - 0.01, NECK_W * 0.62], [NECK1 + 0.015, NECK_W * 0.42]]), null, 0);
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const c = at2(NECK1 + 0.04 + i * 0.05, sd * NECK_W * 0.48); p.ell(c[0], c[1], 0.009 * UM, 0.009 * UM, "#c8ccd6", 2); }
  // the BODY: a bold red double-cutaway (two horns toward the neck), a dark-red bevel, a white PICKGUARD, two black pickups, the bridge, knobs
  const body = crClosed(M([[-0.27, 0], [-0.25, 0.15], [-0.13, 0.2], [-0.01, 0.16], [0.07, 0.15], [0.19, 0.18], [0.17, 0.1], [0.1, 0.055],
    [0.1, -0.055], [0.16, -0.1], [0.21, -0.17], [0.09, -0.17], [-0.01, -0.15], [-0.13, -0.2], [-0.25, -0.15]]));
  p.poly(body, "#e3262f", 5);
  p.clip(body, () => { p.stroke(body, 0.05 * UM, "#a8141e"); const hi = at2(-0.12, -0.08); p.ell(hi[0], hi[1], 0.1 * UM, 0.06 * UM, rgba("#ff8a80", 0.45), 0); });
  p.poly(body, null, 5);
  const guard = crClosed(M([[-0.2, 0.11], [-0.08, 0.15], [0.04, 0.12], [0.1, 0.06], [0.06, -0.02], [-0.05, 0.02], [-0.16, 0.06]]));
  p.poly(guard, "#fbf6ea", 3);
  for (const x of [0.01, -0.07]) p.poly(M([[x - 0.022, -0.05], [x + 0.022, -0.05], [x + 0.022, 0.05], [x - 0.022, 0.05]]), "#1c1820", 3);
  p.poly(M([[BRIDGE_X - 0.015, -0.055], [BRIDGE_X + 0.015, -0.055], [BRIDGE_X + 0.015, 0.055], [BRIDGE_X - 0.015, 0.055]]), "#c8ccd6", 3);
  for (const [x, y] of [[-0.19, 0.12], [-0.13, 0.15], [-0.21, 0.06]] as [number, number][]) { const c = at2(x, y); p.ell(c[0], c[1], 0.017 * UM, 0.017 * UM, "#f2c23a", 3); }
  // the six STRINGS (bridge -> nut), glowing rumble-orange + wobbling after each strum
  const S0 = BRIDGE_X, S1 = NECK1, sx = (j: number) => (j - 2.5) * NECK_W * 0.13;
  for (let j = 0; j < 6; j++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 20; i++) { const s = i / 20, w = vib * 0.006 * Math.sin(s * Math.PI) * (ph ? 1 : -1) * (j % 2 ? 1 : -1); pts.push(at2(lerp(S0, S1, s), sx(j) * lerp(1.15, 0.85, s) + w)); }
    if (gk > 0.01) p.stroke(pts, 5, rgba(MR_PAL.rumble, 0.55 * gk));
    p.stroke(pts, 1.8, "#fff4d8");
  }
};
const memePlan = (K: Card, J: Proj, f: number, t: number, lt: number): Plan => {
  const M = memeAt(6, t), st = M.strum, bg = M.bang;
  // a wide rock stance, knees bent, a bob DOWN on every strum
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.035 * UM + 0.02 * UM * st], lean = -0.05 - 0.04 * bg;
  const legs = standLegs(pelvis, 0.22, 0.4);
  const B = bodyPts(pelvis, lean);
  const g = memeGtr(B, lean);
  // the FRETTING hand: his LEFT fist CLOSED round the neck (all four fingers curled; the back of the hand to the lens), the hand across the
  // neck (fingers over the top), the forearm coming up from below
  const fret = g.at2(0.44, 0), fa = GTR_A + lean * 0.5 - Math.PI / 2 + 0.25;
  const armL = armOnto(J, B.shL, fret, 0.12 * UM, [0, -FIST_C + 3], fa + Math.PI / 2, handP("fist", 1, false), [0.5, 1, 0.3]);
  // THE STRUM: the RIGHT OPEN hand (four fingers together) over the pickups, a BIG down-sweep across the strings every STRUM_P frames
  const sw = lerp(0.12, -0.12, st);
  const handC = g.at2(-0.04, sw);
  const strumH = tnHandP("rest", -1, false);
  strumH.fi = [[-0.02, 0.22, 0.32, 0.18], [0, 0.24, 0.34, 0.18], [0.03, 0.26, 0.36, 0.2], [0.07, 0.28, 0.38, 0.2]];
  const armR = armOnto(J, B.shR, handC, 0.26 * UM, [0, -PALM_C], 2.25 + 0.35 * st, strumH, [-1, 0.8, 0.2]);
  // THE FACE + the headbang
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const fk = M.face;
  h.mouth = "ooh"; h.look = [0, 0]; h.top = 0; h.bot = 0;
  h.bulge = 0.95 * fk; h.R = lerp(IRIS_N, 8.2, fk); h.brow = [lerp(-6, 12, fk), lerp(-8, -20, fk)]; h.blush = 0.5;
  h.hairUp = cl01(0.85 * fk + 0.4 * bg);
  const s = baseS(lt, f, pelvis, lean, armR, armL, h, legs);
  s.layerL = "front"; s.layerR = "top";
  // (QA-B fix 2) a REAL headbang: the head slams DOWN on every second strum, swinging to alternate sides (the hair flies)
  const nb = Math.floor((f - 1000) / (2 * STRUM_P)), sgB = nb % 2 ? 1 : -1;
  s.headDy = 42 * bg - 6; s.headTilt = -0.03 + sgB * 0.17 * bg;
  const hcM: P2 = headC(pelvis, lean, s.headDy);
  const vib = Math.round(10 * (1 - st) * (f >= 1000 ? 1 : 0.3)) / 10, sph = Math.floor(f / 2) % 2;
  const glowK = Math.round(10 * (0.55 + 0.45 * (1 - st))) / 10;
  s.mid = { kind: "draw", draw: (p: Pen) => guitar(p, g, vib, sph, glowK) };
  const post = (p: Pen) => memeFace(p, hcM, s.headTilt, fk, sph, bg);
  return finish(K, J, s, gtrPts(g), undefined, `g${vib}|${sph}|${glowK}|${Math.round(fk * 10)}`, post);
};
/** THE MEME FACE (head-local over the drawn head): a huge open rock YELL with the TONGUE hanging OUT (wagging on frame pairs) */
const memeFace = (p: Pen, hc: P2, tilt: number, k: number, ph: number, bang: number) => {
  if (k < 0.02) return;
  local(p, hc[0], hc[1], tilt, () => {
    const a = B_A, my = 0.47 * a, w = 0.34 * a * (0.6 + 0.4 * k), hgt = (0.2 + 0.06 * bang) * a * k;
    const m: P2[] = [...thru([-w, my - 0.04 * a], [0, my - 0.12 * a], [w, my - 0.04 * a], 12), ...thru([w, my - 0.04 * a], [0, my + hgt * 1.5], [-w, my - 0.04 * a], 14).slice(1)];
    p.poly(m, MOUTH_C, 5);
    p.clip(m, () => {
      p.poly([[-w, my - 0.16 * a], [w, my - 0.16 * a], [w, my - 0.03 * a], [-w, my - 0.03 * a]], "#ffffff", 0);
      p.stroke([[-w * 0.3, my - 0.15 * a], [-w * 0.3, my - 0.04 * a]], 1.6, rgba(INK, 0.4)); p.stroke([[w * 0.3, my - 0.15 * a], [w * 0.3, my - 0.04 * a]], 1.6, rgba(INK, 0.4));
    });
    p.poly(m, null, 5);
    // THE TONGUE: OUT, long, hanging down over the chin, a centre groove, wagging
    const sw = (ph ? 1 : -1) * 0.05 * a, tl = (0.42 + 0.06 * bang) * a * k, tx = 0.06 * a;
    const T: P2[] = [[tx - 0.15 * a, my + 0.02 * a], ...thru([tx - 0.16 * a, my + 0.1 * a], [tx - 0.15 * a + sw, my + tl * 0.8], [tx + sw, my + tl], 10), ...thru([tx + sw, my + tl], [tx + 0.15 * a + sw, my + tl * 0.8], [tx + 0.16 * a, my + 0.1 * a], 10).slice(1), [tx + 0.15 * a, my + 0.02 * a]];
    p.poly(T, TONGUE_C, 4.6);
    p.stroke(thru([tx, my + 0.06 * a], [tx + sw * 0.6, my + tl * 0.5], [tx + sw * 0.85, my + tl * 0.8], 8), 2.6, rgba("#c8405a", 0.8));
    p.ell(tx - 0.07 * a + sw * 0.5, my + tl * 0.45, 0.035 * a, 0.06 * a, rgba("#ffffff", 0.5), 0);
  }, HEAD_K);
};

// ---------------- 7 FOLLOW + THE LOOP ----------------
const followPlan = (K: Card, J: Proj, f: number, t: number, lt: number): Plan => {
  const E = endAt(7, t);
  // from 1108 THE LOOP is the listen pose itself (cup, flex, alarm, hum): 1147 == frame 0
  const L = sm(E.listen);
  const { s } = listenPose(J, f, lt, { cup: E.listen, flex: E.listen, alarm: E.alarm, hum: E.ring, jolt: 0, lookArm: 0, lens: 0, nod: 0 });
  const B = bodyPts(s.pelvis, s.lean), h = s.head;
  const extra: P2[] = [];
  let signC: P2 | undefined;
  // THE FOLLOW SIGN in his LEFT fist on its pole (screen-right, beside him: never across his face)
  // 1060-1072 the pop (dip, up, overshoot, settle); 1100-1108 the fist LOWERS it to his hip; 1108 he lets go: it DROPS straight down (out of the
  // frame by ~1116) while the hand rises into the listen pose
  const lowK = sm(cl01((f - 1100) / 8)), rel = f >= 1108;
  const gy = lerp(0.66 + 0.26 * Math.min(1.06, E.sign), 0.6, lowK), gx = lerp(0.5, 0.36, lowK);
  const grip = mU(gx, gy), c: P2 = [grip[0] + 0.25 * UM, grip[1] - 0.34 * UM];
  const gripA = arm3(J, B.shL, wristFor(grip, Math.PI, FIST_C - 4, 0.02 * UM), [1, 0.4, -0.4], handP("grip", 1, false), { ha: Math.PI });
  if (!rel && E.sign > -0.5) s.armL = mixArmS(gripA, s.armL, L);
  else if (rel) s.armL = mixArmS(gripA, s.armL, Math.max(L, sm(cl01((f - 1108) / 5))));
  // (cam pass) 1108 he FLINGS it off screen-RIGHT (full size, spinning, a little arc): with the wider frame-0 camera a straight drop would
  // fall through the lawn in view; the toss leaves the frame by ~1113 and never crosses his face
  // (QA-B fix 7 + 8) while he lowers it (1100-1108) the sign TIPS outward about his fist (the pole leans clear of his forearm: never a
  // floating board), a little wind-up, then 1108 the FLING: it keeps spinning the same way + flies out of the RIGHT edge on a readable arc
  // (up, then over + down) over ~6 frames, a swoosh behind it (fx), never across his face
  const tt = rel ? f - 1107 : 0, fall = rel ? -0.045 * UM * tt + 0.012 * UM * tt * tt : 0, fly = rel ? 0.085 * UM * tt + 0.014 * UM * tt * tt : 0;
  const tip = 0.5 * lowK - 0.08 * Math.sin(Math.PI * cl01((f - 1104) / 4)) * (rel ? 0 : 1);
  if (f < 1122 && E.sign > 0.001) {
    const sc = Math.min(1, Math.max(0, E.sign)), gF: P2 = [grip[0] + fly, grip[1] + fall], cF: P2 = [c[0] + fly, c[1] + fall];
    const rot = tip + (rel ? 0.2 * tt : 0);
    s.preL = { kind: "follow", c: cF, grip: gF, k: sc, rot };
    signC = rotP(cF, gF, rot);
    for (const [ox, oy] of [[1, -1], [-1, -1], [1, 1], [-1, 1]]) extra.push(rotP([cF[0] + ox * SIGN_WU / 2, cF[1] + oy * SIGN_HU / 2], gF, rot));
    extra.push(rotP([gF[0], gF[1] + 0.1 * UM], gF, rot));
    s.layerL = "front";
  }
  // the right hand: a clean THUMBS-UP (1070-1102; palm to the lens, the curled fingers across, the thumb UP), then rest, then the cup
  if (E.thumbs > 0.001) {
    const th = arm3(J, B.shR, wristFor(mU(-0.11, 1.0), -Math.PI / 2, FIST_C, 0.1 * UM), [-1, 0.7, -0.2], handP("thumbs", -1, true), { ha: -Math.PI / 2 });
    s.armR = mixArmS(s.armR, th, sm(E.thumbs));
  }
  // the face: a proud grin, a wink on the thumbs-up; from 1100 the curious "ooh?" as the arm comes up; the alarm (1126-1136)
  if (f < 1126) {
    h.brow = [-5, -7]; h.bulge = 0; h.R = IRIS_N; h.hairUp = 0; h.look = [0, 0];
    mouth2(h, "grin", "content", ramp(f, 1086, 10));
    h.wink = ramp(f, 1072, 3) * (1 - ramp(f, 1082, 3));
    // (QA-B fix 21) the grin -> "ooh?" goes THROUGH a closed flat mouth (never two mouths at once)
    if (f >= 1104) { const k = ramp(f, 1106, 12); if (k < 0.5) mouth2(h, "content", "flat", k * 2); else mouth2(h, "flat", "ooh", k * 2 - 1); h.look = [0.6 * k, -0.3 * k]; h.brow = [lerp(-5, -10, k), lerp(-7, -12, k)]; }
  } else {
    const a = E.alarm;
    // (QA fix A3, THE LOOP) the eyes stay on the humming arm into the alarm: == frame 0's glance at 1147
    h.look = [0.6, lerp(-0.3, -0.25, a)];
    if (a < 0.99) mouth2(h, "ooh", "gasp", a);
  }
  // blinks held open from 1110 (none here at all)
  return finish(K, J, s, extra, signC, `L${Math.round(lowK * 20)}|${Math.round(fall)}`, undefined);
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 5 || id === 6 || id === 7;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards). worker: col 0, k 0. */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "guard") return guardHeadW(id, t);
  if (who === "worker") return at(workerAt(0, 0), 0, 1.28 * WORKER_SC, 0.02);
  if (!beanShot(id)) return at(HOME, 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "bean" && beanShot(id)) { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A])); }
  return at(headAt(id, t, who), 0, -0.1, 0.02);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(HOME, 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's EAR (world, side R = his right = screen-left): the drawn ear (the thumb tip goes IN here + the fx rings start here) */
export const earAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(HOME, side === "R" ? -0.215 : 0.215, 1.27, 0);
  const P = planAt(id, t);
  return unitW(P.K, earPt(P.hc, P.tilt, side === "R" ? -1 : 1));
};
/** BEAN's hand (world, the palm / fist centre at its depth): R = his RIGHT (screen-left) hand, L = his LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(HOME, 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
/** BEAN's fist (= handAt: the four curled fingers) */
export const fistAt = handAt;
/** BEAN's LEFT FOREARM (world, at depth): u 0 the elbow .. 1 the wrist (0.5 the mid-point): the rumble rings, the meme's guitar neck */
export const forearmAt = (id: number, t: number, u = 0.5): V3 => {
  if (!beanShot(id)) return at(HOME, 0.3, 1.1, 0);
  const P = planAt(id, t), A = P.s.armL;
  const X: V3u = [lerp(A.E[0], A.W[0], u), lerp(A.E[1], A.W[1], u), lerp(A.E[2], A.W[2], u)];
  return P.J.world(P.J.un([X[0], X[1]], X[2]));
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 7); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 7) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}|${Pl.extraKey}`, Pl.K, Pl.bb, (p) => { rlBean(p, s); if (Pl.post) Pl.post(p); }, { shadow: id === 1 || id === 7 });
  }
  crewCards(out.places, id, t, B, C, lt);
  void FPS;
  return out;
};
