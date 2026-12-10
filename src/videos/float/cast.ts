// OWNER: agent c (cast + fx). Every CHARACTER card for "Floating Arm" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (heroUp, hookAt, brainAt, doorAt, snackAt, memeAt, endAt, beanSoles). Expressions land 0-3 frames before their word.
// Built on the rumble / ghost FINAL machinery (window cards, the 3D-solved arms, rlBean, safeTurn, mixArmS) + cast_tn_hand (THE finger-level
// hand) + cast_fa_chars (the operator, the auctioneer, the bidders, the giraffe).
// ===================== THE HAND LAW (binding; ghost / twonose / rumble QA; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger, NO single raised or pointing
//   finger at all in this short.** Every hand TWISTING through edge-on goes through safeTurn. THE FLOATING HAND (his LEFT, screen-right):
//   OPEN, four fingers TOGETHER ("flat"), the arm STRAIGHT + relaxed, rising SIDEWAYS in the screen plane (heroUp = the abduction angle), the
//   palm toward the lens with a soft drooping wrist: NEVER edge-on. THE PUSH HAND: the arm hangs straight, the BACK of the open hand pressed
//   OUTWARD on the jamb (fingers together pointing DOWN), drawn 3/4 (TW_PUSH) so it never collapses to a stick; the arm is solved so the
//   back of the hand lands EXACTLY on JAMB_PUSH_L (he leans into the jamb as far as the reach needs). THE PRESS (frame 0 / THE LOOP): his
//   RIGHT OPEN palm flat ON TOP of the left elbow (the one allowed cross: a clean diagonal BELOW his chin). THE GRIP (FOLLOW): all four
//   fingers round the pole, palm to the lens (no twist on the way in or out). Arms never tangle. Faces never cropped. The sandwich is a
//   TRIANGLE (never a long snack).
// THE STATES (story beats): THE HOOK (frame 0 = THE LOOP's landing: baffled, the arm drifting up under his pressing palm; the boing 40, the
//   gritted shove 48-62, phew, "try it" to the LENS + the open-palm offer, the hop BACK into the doorway with a crouch + a land squash), THE
//   PUSH (1 + 3: the hand turns 3/4 at his side 122-136, swings onto the jamb 140-149, gritted teeth + sweat; shot 3 MAX: red, sweat beads,
//   the two-drawing shiver ONLY in THE HOLD), THE RELEASE (589-597 through safeTurn), the hop OUT, the arm shake, the LIMP dangle, the twitch,
//   THE FLOAT (amazed), the "not me" open-palm shrug + deadpan, THE BENCH (SEATED: the lap + knees toward the lens; the triangle sandwich with
//   bites; his FINGERTIPS ON CHAIN_L at 897-900), THE MEME (seated, the bid, the forced grin + pinpoint pupils + the twitch + the drain, his
//   head squashed by the giraffe's chin), FOLLOW (the sign IN his floating hand, board ABOVE the hand, the drop STRAIGHT DOWN out of frame,
//   the press + baffled = frame 0 at 1186).
// CARDS: window cards. Keys start "bean" for BEAN (world.ts never near-culls them) and encode ALL their draw state.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import {
  V3, heroUp, hookAt, doorAt, snackAt, memeAt, endAt, beanSoles, SEAT_L, AUC_SEAT_L, GROUND_Y, pair, HOME, JAMB_PUSH_L, CHAIN_L, keys, cycSin,
} from "./story";
import { camB, Card, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01, rgba, rrect, local, letter, WHITE, thru } from "./cast_kit";
import { headDefaultsNB, NbHeadS, IRIS_N, NOSE_Y, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, mU, LegS, handP, solveLeg, PALM_C, tipOf, palmOf, handAng, HandP, mixHand, L_UP, L_FORE, L_HAND } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP } from "./cast_rl_bean";
import { INK } from "../bridge/toon";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB, rotH } from "./cast_tn_kit";
import { faChars, operatorSolesAt, auctSoles, giraffeChinW, gavelPose } from "./cast_fa_chars";
import { FA_PAL } from "./story";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "operator" | "auctioneer" | "giraffe" | "bidder";
/** THE OPERATOR's soles (2, 4): on his step stool / in the leap / hanging under the knob (cast_fa_chars) */
export const operatorAt = (id: number, t: number): V3 => operatorSolesAt(id, t);
/** THE AUCTIONEER's soles (6: on a hidden step behind the podium) */
export const auctioneerAt = (_id: number, _t: number): V3 => auctSoles();
/** THE GIRAFFE's soles (6) */
export { GIRAFFE_L } from "./story";
import { GIRAFFE_L, AUCTION } from "./story";
export const giraffeAt = (_id: number, _t: number): V3 => at(AUCTION, ...GIRAFFE_L);

const D2R = Math.PI / 180;
/** the push hand's twist: the BACK of the hand turned out toward the jamb, 3/4 toward the lens (never edge-on) */
const TW_PUSH = 0.6;
/** the hand-local contact point of the push hand (the outer edge of the back of the hand, mid-palm) */
const JAMB_Q: P2 = [-15, -PALM_C - 4];
const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
/** SEATED legs: the hips at the pelvis, the knees toward the lens (lower on screen, a little wider), the soles on the floor */
const seatLegsOf = (pelvis: P2): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.09 * UM, pelvis[1] + 0.01 * UM], K: P2 = [pelvis[0] + sd * 0.14 * UM, pelvis[1] + 0.17 * UM], A: P2 = [300 + sd * 0.15 * UM, 975 - 0.06 * UM];
    return { H, K, A, foot: { kind: "shoe", sd, rot: -sd * 0.05 } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, H: HandP = handP("rest", sd, false), out = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.07 + out) * UM, S[1] + (0.47 - 0.3 * out) * UM, 0.03 * UM], [sd, 0.25, -0.35], H, { ex: -sd * (0.12 + out) });
/** (ghost QA-A 1, CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick (= a
 *  lone raised finger at phone size). Wherever a hand is near edge-on (|sin tw| high) it is turned toward HORIZONTAL (dir +1 = the fingers out
 *  to his side, -1 = toward his midline) and its fingers CUP (graded curls: a fanned claw profile, never one stick). 0 effect at tw 0 / PI. */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false, haK = 1): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(cl01((e - 0.4) / 0.4));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  const ha = (A.ha ?? handAng(A)) + dir * sd * 1.2 * b * haK;
  return { ...A, H: { ...A.H, fi }, ha };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };
/** set the mouth to b over whatever is there (crossfade from the current one) */
const mouthTo = (h: NbHeadS, b: Mouth, k: number) => { if (k < 0.01) return; const a = h.mouthB && (h.mouthK ?? 0) > 0.5 ? h.mouthB : h.mouth; mouth2(h, a, b, k); };
const lookTo = (h: NbHeadS, l: P2, k: number) => { if (k < 0.001) return; h.look = [lerp(h.look[0], l[0], k), lerp(h.look[1], l[1], k)]; };
const browTo = (h: NbHeadS, b: [number, number], k: number) => { if (k < 0.001) return; h.brow = [lerp(h.brow[0], b[0], k), lerp(h.brow[1], b[1], k)]; };

type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; skey: string };
const finish = (K: Card, J: Proj, st: RlBeanS, extra: P2[] = [], signC?: P2, skey = ""): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [Bp.head, [Bp.head[0], Bp.head[1] - 0.42 * UM], [Bp.head[0] - 0.29 * UM, Bp.head[1]], [Bp.head[0] + 0.29 * UM, Bp.head[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], tipOf(A), [A.W[0] + 0.15 * UM, A.W[1]], [A.W[0] - 0.15 * UM, A.W[1]], [A.W[0], A.W[1] - 0.17 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, signC, skey };
};
const baseS = (lt: number, f: number, pelvis: P2, armR: ArmX, armL: ArmX, h: NbHeadS, legs: [LegS, LegS]): RlBeanS => {
  const B = bodyPts(pelvis, 0);
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR, armL, layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};

// ======================================================================================================================
// THE ARMS (the SAME functions serve the hook + the loop so 1186 == 0)
// ======================================================================================================================
const UPPER_U = 0.26 * UM;
/** an open hand with a given twist (0 = the back to the lens, PI = the palm), curl blend 0 flat .. 1 relaxed rest */
const handTw = (sd: -1 | 1, tw: number, rest = 0): HandP => {
  const H = rest > 0.001 ? mixHand(handP("flat", sd, false), handP("rest", sd, false), cl01(rest)) : handP("flat", sd, false);
  return { ...H, tw, palm: tw > Math.PI / 2 };
};
/** THE FLOATING ARM (his LEFT, screen-right): abduction `deg` in the screen plane, straight (0.49 of the 0.50 reach), the open hand (palm to
 *  the lens), the hand continuing the arm's line with a soft droop */
const floatArm = (J: Proj, S: P2, deg: number, H: HandP = handTw(1, Math.PI), droop = 0.3): ArmX => {
  const a = deg * D2R, L = 0.49 * UM;
  return arm3(J, S, [S[0] + Math.sin(a) * L, S[1] + Math.cos(a) * L, 0.02 * UM], [0.2, -0.3, -1], H, { ha: Math.PI - a + droop * Math.sin(a) });
};
/** the elbow of the floating arm (card units) */
const elbowOf = (S: P2, deg: number): P2 => { const a = deg * D2R; return [S[0] + Math.sin(a) * UPPER_U, S[1] + Math.cos(a) * UPPER_U]; };
/** THE PRESS: his RIGHT open palm flat on top of the left elbow / upper forearm (the back to the lens); `lift` raises it off (the boing) */
const pressArm = (J: Proj, SR: P2, SL: P2, deg: number, lift = 0): ArmX => {
  // (QA A3) the arm floats ABOVE horizontal at frame 0: the palm sits on TOP of the raised upper arm (half way to the elbow) so his right
  // arm bends low across the chest (a clean diagonal well below the chin), never a straight bar under it
  const a = deg * D2R, P: P2 = [SL[0] + Math.sin(a) * 0.5 * UPPER_U, SL[1] + Math.cos(a) * 0.5 * UPPER_U - (0.05 + 0.12 * lift) * UM];
  return armOnto(J, SR, P, 0.08 * UM, [0, -PALM_C], Math.PI - a + Math.PI / 2 - 0.15, handP("flat", -1, false), [-0.3, 0.6, -1]);
};
/** an OPEN palm UP out to his RIGHT side (the offer to the viewer / the "not me" shrug): four fingers together, palm up */
const palmUpArm = (J: Proj, SR: P2, out = 0.3, fwd = 0.15, lift = 0): ArmX =>
  arm3(J, SR, [SR[0] - out * UM, SR[1] + (0.32 - lift) * UM, fwd * UM], [-1, 0.6, -0.3], handP("flat", -1, true), { ha: -Math.PI / 2 - 0.25 });
/** THE PUSH ARM: the BACK of his open left hand (fingers down) ON the jamb point Pj (card-local 3D) */
const pushArm = (J: Proj, S: P2, Pj: [number, number, number], squash = 0): ArmX =>
  armOnto(J, S, [Pj[0], Pj[1]], Pj[2], [JAMB_Q[0] + 2 * squash, JAMB_Q[1]], Math.PI - 0.03, handTw(1, TW_PUSH), [1, -0.1, -0.5]);
/** the upper-body lean (rad) that lets the push hand reach the jamb point (+ the effort lean) */
const pushLean = (J: Proj, pelvis: P2, Pj: [number, number, number], base: number) => {
  const hk = J.k(Pj[2]), r = rotH(JAMB_Q, Math.PI - 0.03), W = J.un([Pj[0] - hk * r[0], Pj[1] - hk * r[1]], Pj[2]), reach = L_UP + L_FORE - 0.5;
  let lean = base;
  for (let i = 0; i < 60; i++) {
    const S = bodyPts(pelvis, lean).shL, d = Math.hypot(W[0] - S[0], W[1] - S[1], W[2]);
    if (d <= reach) break;
    lean += 0.005;
  }
  return lean;
};
/** the jamb push point (card-local 3D) for card K seen from C */
// (QA A2) solved on the card plane at the jamb point's SCREEN position (the 3/4 camera puts the jamb behind the card plane: a depth solve
// left the hand short of the wood): the straight arm angles OUT to the wood, clear air between the thigh and the hand
const jambOn = (J: Proj): [number, number, number] => { const q = J.pr(J.w3(at(HOME, ...JAMB_PUSH_L))); return [q[0], q[1], 0]; };

// ---------------- THE SANDWICH (a TRIANGLE: crust, filling, bites) ----------------
/** hand-local (the fist at 0, -PALM_C; the sandwich stands ABOVE the fist along the hand axis); n = bites taken (0..3) */
const sandwichIn = (n: number) => (p: Pen) => {
  const r = 0.1 * UM, cy = -PALM_C - r * 0.95, top = cy - r * 1.05, bl = -r * 1.05, br = r * 1.05, by = cy + r * 0.55;
  const cut = [0, 0.3, 0.48, 0.62][Math.max(0, Math.min(3, n))];
  const yc = top + (by - top) * cut;
  const xAt = (y: number) => ((y - top) / (by - top)) * br;
  let pts: P2[];
  if (cut <= 0) pts = [[0, top], [br, by], [bl, by]];
  else {
    const w = xAt(yc), bites: P2[] = [];
    for (let i = 0; i <= 12; i++) { const x = w - (2 * w * i) / 12; bites.push([x, yc + Math.abs(Math.sin((i / 12) * Math.PI * 3)) * r * 0.16]); }
    pts = [[w, yc], [br, by], [bl, by], [-w, yc], ...bites.reverse()];
  }
  // the filling peeking out under the bread: a lettuce frill + a tomato slice
  p.poly([[bl * 1.04, by - 4], [br * 1.04, by - 4], [br * 0.9, by + 9], [bl * 0.9, by + 9]], "#6ac04a", 4);
  p.ell(r * 0.35, by + 4, r * 0.28, r * 0.1, "#e8403a", 3);
  p.poly(pts, "#c8884a", 5);
  const inner = pts.map(([x, y]) => [x * 0.8, cy + (y - cy) * 0.8 + 3] as P2);
  p.poly(inner, "#fff2d0", 0);
  for (const [x, y] of [[-0.3, 0.1], [0.25, 0.25], [0.0, -0.3]] as P2[]) if (cy + y * r > yc + 6) p.dot(x * r, cy + y * r, 3, rgba("#d8b070", 0.9));
};
/** BEAN's pose base: standing (pelvis PELVIS0 + a crouch) or SEATED (the pelvis at seat height over the soles) */
const pose = (J: Proj, f: number, lt: number, o: { seatY?: number; crouch?: number } = {}): RlBeanS => {
  const pelvis: P2 = o.seatY !== undefined ? mU(0, o.seatY) : [PELVIS0[0], PELVIS0[1] + (o.crouch ?? 0) * 0.07 * UM];
  const B = bodyPts(pelvis, 0), legs = o.seatY !== undefined ? seatLegsOf(pelvis) : standLegs(pelvis, 0.11 + 0.03 * (o.crouch ?? 0));
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0; h.mouth = "smile"; h.look = [0, 0];
  const s = baseS(lt, f, pelvis, restArm(J, B.shR, -1), restArm(J, B.shL, 1), h, legs);
  s.layerR = "top"; s.layerL = "front"; s.seat = o.seatY !== undefined;
  return s;
};
/** BAFFLED (frame 0 + the loop's landing): eyes on the floating arm, brows knotted, a wobbly mouth */
const baffledFace = (h: NbHeadS, k: number) => {
  if (k < 0.001) return;
  lookTo(h, [0.85, -0.45], k); browTo(h, [7, -7], k); h.bulge = lerp(h.bulge, 0.25, k); mouthTo(h, "wobble", k);
};
/** the frame-0 / loop core: the floating arm at `deg` (palm, a soft loop-safe sway) + his right palm pressing the elbow */
const hookArms = (J: Proj, s: RlBeanS, f: number, deg: number, press: number, lift: number) => {
  const B = bodyPts(s.pelvis, s.lean), sway = 0.06 * cycSin(f, 1);
  s.armL = floatArm(J, B.shL, deg, handTw(1, Math.PI, cl01(1 - deg / 18)), 0.3 + sway);
  if (press > 0.001) s.armR = mixArmS(s.armR, pressArm(J, B.shR, B.shL, deg, lift), sm(Math.min(1, press * 1.6)));
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t), deg = heroUp(id, t);
  // ---------------- 1 THE HOOK + THE DOORWAY PUSH ----------------
  if (id === 1) {
    const Hk = hookAt(id, t);
    const crouch = keys(f, [[101, 0], [106, 1.6], [109, 0.3], [112, 0], [117, 0], [119, 0.85], [125, 0]])[0];   // (QA C8) a deeper anticipation crouch
    const hop = Hk.step > 0 && Hk.step < 1 ? Math.sin(Math.PI * Hk.step) * 0.14 : 0, flap = Hk.step > 0 && Hk.step < 1 ? Math.sin(Math.PI * Hk.step) : 0;
    const K: Card = cardOf(at(O, 0, hop, 0), BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt, { crouch }), h = s.head;
    let B = bodyPts(s.pelvis, 0);
    // the left arm: frame 0 float -> the shove down -> hanging (relaxed) -> the 3/4 turn (122-136, safeTurn) -> the swing ONTO the jamb
    const tw = lerp(Math.PI, TW_PUSH, sm((f - 122) / 14));
    if (f < 120) {
      hookArms(J, s, f, deg + 22 * flap, Hk.press, 1 - Hk.press);
      if (flap > 0.01) s.armR = mixArmS(s.armR, restArm(J, B.shR, -1, handP("rest", -1, false), 0.2), flap);
    } else {
      const hang = safeTurn(floatArm(J, B.shL, 0, handTw(1, tw, 1 - sm((f - 128) / 10)), 0.3), 1, false, 0.35);
      s.armL = hang;
      if (Hk.swing > 0.001) {
        const Pj = jambOn(J);
        s.lean = pushLean(J, s.pelvis, Pj, -0.02 * Hk.swing - 0.03 * Hk.push + (Hk.push > 0.01 ? 0.004 * pair(f) * Hk.push : 0));   // braced AWAY from the jamb
        B = bodyPts(s.pelvis, s.lean);
        const pa = pushArm(J, B.shL, Pj, Hk.thunk);
        s.armL = mixArmS(floatArm(J, B.shL, deg, handTw(1, TW_PUSH), 0.3), pa, sm(Hk.swing * 1.05));
        s.armR = restArm(J, B.shR, -1, mixHand(handP("rest", -1, false), handP("fist", -1, false), sm(Hk.push * 2)));
      }
    }
    if (Hk.offer > 0.001) s.armR = mixArmS(s.armR, palmUpArm(J, B.shR, 0.07, 0.36, 0.08), sm(Hk.offer));   // (QA B3) offered toward the LENS, inside the frame
    // the face
    baffledFace(h, Hk.baffled);
    if (Hk.boing > 0.05) { h.bulge = Math.max(h.bulge, 0.8 * Hk.boing); mouthTo(h, "ooh", Math.min(1, Hk.boing * 1.5)); browTo(h, [-10, -12], Hk.boing); }
    if (Hk.strainDn > 0.01) { s.strain = Hk.strainDn; mouthTo(h, "gritted", Hk.strainDn); browTo(h, [9, 2], Hk.strainDn); lookTo(h, [0.8, 0.5], Hk.strainDn); }
    if (Hk.phew > 0.01) { mouthTo(h, "content", Hk.phew); h.top = 0.45 * Hk.phew; lookTo(h, [0, 0], Hk.phew); browTo(h, [-3, -3], Hk.phew); }
    const lens = Hk.lens;
    if (lens > 0.01) { lookTo(h, [0, 0], lens); h.top = 0; browTo(h, [-11, -13], lens); h.browAsym = 9 * lens; mouthTo(h, "grin", lens); }
    if (f >= 100) { const k = sm((f - 100) / 20); mouthTo(h, "tight", k); browTo(h, [5, 0], k); h.browAsym = lerp(h.browAsym, 0, k); }
    if (f >= 104 && f < 121) { const k = flap; h.bulge = Math.max(h.bulge, 0.3 * k); mouthTo(h, "ooh", k * 0.8); }
    if (f >= 121 && f < 150) lookTo(h, [0.6, 0.35], sm((f - 130) / 8));
    if (Hk.push > 0.001) {
      const k = sm(Hk.push * 3);
      // (QA B9) it ESCALATES: "hard" (184) a strain level-up (redder, puffed cheeks, more sweat); the shiver from the push lean
      const hard = sm((f - 182) / 8);
      s.strain = 0.6 * Hk.push + 0.35 * hard; browTo(h, [9 + 2 * hard, 3 + 2 * hard], k); mouthTo(h, "gritted", k); lookTo(h, [0.15, 0.1], k);
      h.cheeks = Math.max(h.cheeks ?? 0, 0.3 * hard); h.beads = sm((f - 175) / 20) * 0.9; h.sweat = sm((f - 190) / 20) * 0.75;
    }
    if (Hk.glance > 0.01) lookTo(h, [0, 0], Hk.glance);
    s.headDy = 14 * Hk.nod * Math.cos(Math.max(0, f - 250) * 0.45) + 6 * crouch;   // (QA B9) a readable strained double nod
    return finish(K, J, s);
  }
  // ---------------- 3 THE HOLD + THE RELEASE + THE FLOAT ----------------
  if (id === 3) {
    const D = doorAt(id, t), hop = D.hop > 0 && D.hop < 1 ? Math.sin(Math.PI * D.hop) * 0.14 : 0, flap = D.hop > 0 && D.hop < 1 ? Math.sin(Math.PI * D.hop) : 0;
    const crouch = keys(f, [[593, 0], [597, 1], [599, 0.25], [602, 0], [610, 0], [613, 0.85], [619, 0]])[0];
    const K: Card = cardOf(at(O, 0, hop, 0), BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt, { crouch }), h = s.head;
    let B = bodyPts(s.pelvis, 0);
    const limp = D.limp * 5 * Math.sin((f - 636) * 0.7) * Math.exp(-Math.max(0, f - 640) / 8);
    const shakeA = D.shake > 0.01 ? D.shake * (14 + 9 * pair(f)) : 0;
    const dg = Math.max(0, deg + limp + 20 * flap + shakeA);
    if (f < 597) {
      const Pj = jambOn(J);
      s.lean = pushLean(J, s.pelvis, Pj, -0.04 * D.push + 0.004 * pair(f) * D.strain);
      B = bodyPts(s.pelvis, s.lean);
      // (QA B5) the release keeps the FLAT push hand (back 3/4 to the lens, fingers together): no twist, no curl while it leaves the jamb
      const pa = pushArm(J, B.shL, Pj), hang = floatArm(J, B.shL, 0, handTw(1, TW_PUSH, 0), 0.3);
      s.armL = D.push > 0.999 ? pa : mixArmS(pa, hang, sm(1 - D.push));
      s.armR = restArm(J, B.shR, -1, mixHand(handP("rest", -1, false), handP("fist", -1, false), D.strain));
    } else {
      // (QA B5) the flat hand turns palm-to-lens mid-hop (601-607, through safeTurn: cupped + horizontal), then relaxes
      const twH = lerp(TW_PUSH, Math.PI, sm((f - 601) / 6));
      s.armL = safeTurn(floatArm(J, B.shL, dg, handTw(1, twH, cl01(1 - dg / 18) * sm((f - 607) / 5)), 0.3 + 0.05 * cycSin(f, 1)), 1, false, 0.35);
      const rOut = 0.25 * flap + (D.shake > 0.01 ? D.shake * (0.12 - 0.08 * pair(f)) : 0);
      s.armR = restArm(J, B.shR, -1, handP("rest", -1, false), rOut);
    }
    if (D.shrug > 0.001) s.armR = safeTurn(mixArmS(s.armR, palmUpArm(J, B.shR, 0.17, 0.25, 0.07), sm(D.shrug)), 1);
    if (D.strain > 0.01) {
      s.strain = D.strain; h.sweat = D.strain; h.beads = D.strain; browTo(h, [10, 4], D.strain); mouthTo(h, "gritted", D.strain); lookTo(h, [0.1, 0.1], D.strain);
      h.R = IRIS_N * (1 - 0.15 * D.strain);
    }
    if (D.relief > 0.01) { mouthTo(h, "content", D.relief); h.top = 0.5 * D.relief; browTo(h, [-4, -4], D.relief); }
    if (f >= 597 && f < 640) { lookTo(h, [0, 0], 1); mouthTo(h, f < 616 ? "ooh" : "smile", 1); h.bulge = 0.2 * flap; }
    if (D.shake > 0.01) { s.headDy = 2 * pair(f) * D.shake; mouthTo(h, "wobble", D.shake); }
    if (D.limp > 0.01) { lookTo(h, [0.7, 0.6], D.limp); mouthTo(h, "meh", D.limp); h.top = 0.3 * D.limp; }
    if (D.twitch > 0.05) { h.bulge = Math.max(h.bulge, 0.6 * D.twitch); h.top = 0; }
    // (QA-C19) the twitch -> a "huh?" face (wide, brows up, a small "o") until the amazed face takes over: no early smile
    if (f >= 655) { const k = sm((f - 655) / 4); mouthTo(h, "ooh", 0.7 * k); browTo(h, [-7, -10], k); h.top = lerp(h.top, 0, k); }
    if (D.amazed > 0.01) {
      // (QA-B18) both pupils ON his floating hand (the head -> palm direction, card units: y down)
      const Hp = palmOf(s.armL), dx = Hp[0] - B.head[0], dy = Hp[1] - B.head[1], dl = Math.hypot(dx, dy) || 1;
      lookTo(h, [0.9 * dx / dl, 0.9 * dy / dl], D.amazed); h.top = 0; h.bulge = Math.max(h.bulge, 0.6 * D.amazed); browTo(h, [-12, -14], D.amazed); mouthTo(h, "ooh", D.amazed * (1 - D.deadpan));
    }
    if (D.deadpan > 0.01) { lookTo(h, [0, 0], D.deadpan); h.top = 0.42 * D.deadpan; h.bulge = lerp(h.bulge, 0, D.deadpan); browTo(h, [3, 3], D.deadpan); mouthTo(h, "flat", D.deadpan); }
    s.headDy = (s.headDy ?? 0) + 6 * crouch + 7 * sm(D.shrug);
    return finish(K, J, s);
  }
  // ---------------- 5 THE BENCH (seated) ----------------
  if (id === 5) {
    const Sn = snackAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt, { seatY: SEAT_L[1] - GROUND_Y });
    const B = bodyPts(s.pelvis, 0), hc: P2 = [B.head[0], B.head[1]], h = s.head;
    // the floating arm (+ THE BUMP: his fingertips ON the chain bead at 897-900)
    const fl = floatArm(J, B.shL, deg, handTw(1, Math.PI), 0.3 + 0.05 * cycSin(f, 1));
    const wc = sm((f - 886) / 11) * (1 - sm((f - 900) / 10));
    if (wc > 0.001) {
      const Pc = J.w3(at(HOME, ...CHAIN_L)), S2: P2 = [B.shL[0], B.shL[1]], ha = Math.atan2(Pc[0] - S2[0], -(Pc[1] - S2[1])) + 0.12;
      const touch = armOnto(J, S2, [Pc[0], Pc[1]], Pc[2], [0, -L_HAND], ha, handTw(1, Math.PI), [0.2, -0.3, -1]);
      s.armL = mixArmS(fl, touch, wc);
    } else s.armL = fl;
    // the right hand: the triangle SANDWICH (bites to the mouth; frozen mid-bite on THE TURN; lowered to the lap after)
    // (QA-C23) the startle lift of the sandwich eases over 4 frames with a little overshoot (never a 2-frame snap)
    const fzS = f >= 900 && f < 930 ? keys(f, [[900, 0], [904, 1.1], [907, 1]])[0] : Sn.freeze;
    const bite = Sn.bite * (1 - Math.min(1, fzS)) + 0.55 * fzS, nb = f >= 882 ? 3 : f >= 866 ? 2 : f >= 850 ? 1 : 0;
    const low: P2 = [B.shR[0] + 0.05 * UM, B.shR[1] + 0.33 * UM], up: P2 = [hc[0] - 0.13 * UM, hc[1] + 0.5 * B_A * HEAD_K];
    const Pm: P2 = [lerp(low[0], up[0], bite), lerp(low[1], up[1], bite)];
    s.armR = armOnto(J, B.shR, Pm, 0.14 * UM, [0, -PALM_C], 0.15 + 0.75 * bite, handP("grip", -1, false), [-1, 0.6, -0.3], { over: sandwichIn(nb) });
    // the face
    if (Sn.chill > 0.01) { h.top = 0.42 * Sn.chill; mouthTo(h, "content", Sn.chill); browTo(h, [-3, -4], Sn.chill); lookTo(h, [-0.2, 0.15], Sn.chill); }
    if (Sn.chew > 0 && Sn.chill > 0.01) h.cheeks = 0.15 + 0.25 * Sn.chew;
    if (Sn.bite > 0.3) { mouthTo(h, "ooh", sm((Sn.bite - 0.3) / 0.5)); h.top = lerp(h.top, 0.15, Sn.bite); }
    if (Sn.freeze > 0.01) { h.top = lerp(h.top, 0, Sn.freeze); h.bulge = 0.55 * Sn.freeze; h.cheeks = 0.35 * Sn.freeze; mouthTo(h, "tight", Sn.freeze); lookTo(h, [0.85, -0.1], Sn.freeze * (1 - Sn.realise)); browTo(h, [-10, -12], Sn.freeze); }
    if (Sn.realise > 0.01) lookTo(h, [0.9, -0.75], Sn.realise);
    if (f >= 940) { const k = sm((f - 940) / 10); h.cheeks = lerp(h.cheeks, 0, k); mouthTo(h, "wobble", k); h.bulge = 0.35; browTo(h, [6, -6], k); }
    if (Sn.lookArm > 0.01) lookTo(h, [0.9, -0.7], Sn.lookArm);
    if (Sn.lookShoulder > 0.01) lookTo(h, [0.95, 0.35], Sn.lookShoulder);
    if (Sn.lookUp > 0.01) { lookTo(h, [0, -1], Sn.lookUp); mouthTo(h, "ooh", Sn.lookUp); browTo(h, [-12, -14], Sn.lookUp); }
    s.headDy = f < 898 ? 1.5 * Sn.chew * Sn.chill : 0;
    return finish(K, J, s, [], undefined, `sn${nb}`);
  }
  // ---------------- 6 THE MEME (seated front row: the bid + THE MEME FACE + the giraffe's chin on his head) ----------------
  if (id === 6) {
    const M = memeAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt, { seatY: AUC_SEAT_L[1] - GROUND_Y }), h = s.head;
    const B = bodyPts(s.pelvis, 0);
    s.armL = floatArm(J, B.shL, deg, handTw(1, Math.PI), 0.12 + 0.04 * Math.sin((f - 1054) * 0.5) * (f < 1062 ? 1 : 0));
    // the right hand CLUTCHES his knee (back to the lens, fingers wrapped down over the knee cap)
    const kn = s.legR.K;
    s.armR = armOnto(J, B.shR, [kn[0] + 0.01 * UM, kn[1] - 0.02 * UM], 0.18 * UM, [0, -PALM_C], Math.PI + 0.25, handP("rest", -1, false), [-1, 0.5, -0.2]);
    // THE MEME FACE: a huge clenched-teeth FORCED GRIN, PINPOINT pupils, one eye twitching, the colour draining top-down, a fat sweat drop
    mouth2(h, "forced", "forced", 1); h.R = IRIS_N * 0.26; h.bulge = 0.85; h.sweat = 1; h.beads = 0.9; h.brow = [-17, -5]; h.look = [0.05, -0.05];
    h.twitchE = M.twitch; h.drain = 0.15 + 0.85 * M.drain;
    const chin = sm((f - 1075) / 2);
    s.headDy = 5 * chin + (f >= 1076 ? 2 * Math.exp(-(f - 1076) / 3) * Math.cos((f - 1076) * 1.1) : 0) + 1.5 * M.chew * chin;
    return finish(K, J, s);
  }
  // ---------------- 7 FOLLOW + THE LOOP ----------------
  const E = endAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
  const s = pose(J, f, lt), h = s.head;
  const B = bodyPts(s.pelvis, 0), extra: P2[] = [];
  let signC: P2 | undefined, skey = "";
  hookArms(J, s, f, deg, E.press, 0);
  if (E.sign > 0.001 && E.drop < 0.999) {
    // the sign IN his floating LEFT hand's grip (palm to the lens: no twist); the board straight ABOVE his hand (screen-right of his head);
    // "drop": the hand opens + the sign falls STRAIGHT DOWN out of the frame
    const open = sm(E.drop * 4);
    const gA = floatArm(J, B.shL, deg, mixHand({ ...handP("grip", 1, true) }, handTw(1, Math.PI), open), 0.05);
    s.armL = mixArmS(gA, s.armL, sm((E.drop - 0.25) / 0.4));
    const W = palmOf(gA), k = Math.min(1, Math.max(0, E.sign));
    // (QA-B7) the drop: the sign leaves the grip where it was on 1134 and falls STRAIGHT DOWN (no sideways shift), accelerating like a real
    // fall: out of the frame bottom by ~1145
    let grip: P2 = W;
    if (E.drop > 0) {
      const W0 = palmOf(floatArm(J, B.shL, heroUp(id, 1134 / 30), { ...handP("grip", 1, true) }, 0.05)), u = cl01((f - 1134.5) / 11);
      grip = [W0[0], W0[1] + 3.4 * UM * u * u];
    }
    const c: P2 = [grip[0] + 0.04 * UM, grip[1] - (0.42 + 0.1 * Math.max(0, E.sign - 1)) * UM * Math.max(0.2, k)];
    s.preL = { kind: "draw", draw: (p) => faSign(p, c, grip, k) };
    signC = c; skey = `sg${Math.round(c[0])},${Math.round(c[1])},${Math.round(grip[1])},${Math.round(k * 50)}`;
    extra.push([c[0] + SIGN_W / 2, c[1] - SIGN_H / 2], [c[0] - SIGN_W / 2, c[1] + SIGN_H / 2]);
  }
  // (QA-B17) the shrug's palm-up turn goes through safeTurn: never edge-on (one stick) mid-flip
  if (E.shrug > 0.001) s.armR = safeTurn(mixArmS(s.armR, palmUpArm(J, B.shR, 0.3, 0.15, 0.04), sm(E.shrug)), 1);
  mouth2(h, "smile", "grin", E.grin);
  if (E.shrug > 0.01) { browTo(h, [-6, -10], E.shrug); h.browAsym = 6 * E.shrug; lookTo(h, [0, 0], 1); }
  s.headDy = 6 * sm(E.shrug);
  baffledFace(h, E.baffled);
  return finish(K, J, s, extra, signC, skey);
};

// ---------------- THE FOLLOW SIGN (a generic pink pill on a pole: the pole straight down the board's middle INTO his fist) ----------------
const SIGN_W = 0.8 * UM, SIGN_H = 0.35 * UM;
const faSign = (p: Pen, c: P2, grip: P2, k: number) => {
  const w = SIGN_W, hh = SIGN_H, g = p.g;
  const pl: P2[] = [[c[0], c[1]], [grip[0], grip[1] + 0.02 * UM]];
  g.lineCap = "butt"; p.stroke(pl, 0.026 * UM + 9, INK); p.stroke(pl, 0.026 * UM, "#c8925a"); g.lineCap = "round";
  if (k < 0.02) return;
  local(p, c[0], c[1], 0, () => {
    const pill = rrect(-w / 2, -hh / 2, w / 2, hh / 2, hh / 2, 10);
    p.poly(rrect(-w / 2 + 6, -hh / 2 + 8, w / 2 + 6, hh / 2 + 8, hh / 2, 10), rgba(INK, 0.25), 0);
    p.poly(pill, FA_PAL.follow, 7);
    p.clip(pill, () => p.poly(rrect(-w / 2 + 14, -hh / 2 + 7, w / 2 - 14, -hh * 0.12, 26), rgba(WHITE, 0.22), 0));
    letter(p, "FOLLOW", 0.012 * UM, 0.014 * UM, hh * 0.8, FA_PAL.followText, hh * 0.055, 0, w - 0.08 * UM);
  }, k);
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id !== 2 && id !== 4;
const planCache = new Map<string, Plan>();
const planAt = (id: number, t: number) => {
  const k = `${id}|${F(t)}`, c = planCache.get(k);
  if (c) return c;
  const P = beanPlan(id, t, camOf(id, F(t)).C, -2.3);
  if (planCache.size > 64) planCache.clear();
  planCache.set(k, P);
  return P;
};
/** the top of BEAN's drawn hair (world): where the giraffe's chin lands */
const hairTopAt = (id: number, t: number): V3 => { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, -1.0 * B_A])); };
/** THE GIRAFFE's CHIN (world, 6): up high (at the giraffe's depth) -> ON BEAN's hair (memeAt.neck 1066-1076: it lands at 1076) */
export const giraffeHeadAt = (id: number, t: number): V3 => giraffeChinW(id, t, hairTopAt(6, t), camOf(6, F(t)).C);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "operator") return at(operatorAt(id, t), 0, 1.32 * 0.55, 0.02);
  if (who === "auctioneer") return at(auctioneerAt(id, t), 0, 1.32 * 0.95, 0.02);
  if (who === "giraffe") return at(giraffeHeadAt(id, t), 0, 0.14, 0);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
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
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left) hand, L = his LEFT = THE FLOATING HAND */
export const handAt = (id: number, t: number, side: "R" | "L" = "L"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** BEAN's floating hand's FINGERTIPS (world): the lamp-chain bump (897-900) */
export const fingertipAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t);
  return unitW(P.K, tipOf(P.s.armL));
};
/** BEAN's LEFT WRIST (world): the ARM tag's string hangs here */
export const wristAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0.3, 0.6, 0);
  const P = planAt(id, t);
  return unitW(P.K, [P.s.armL.W[0], P.s.armL.W[1]]);
};
/** BEAN's LEFT SHOULDER = the deltoid (world): the muscle glow + the MUSCLES tag */
export const beanShoulderAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0.155, 1.02, 0);
  const P = planAt(id, t);
  return unitW(P.K, [P.s.armL.S[0], P.s.armL.S[1]]);
};
/** BEAN's head radius on his card (world m) */
export const BEAN_HEAD_RW = 0.22;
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
/** THE GAVEL head (world, 6): resting on the block, raised by memeAt.gavelUp, slammed ON the block (BLOCK_L) at 1061 */
export const gavelAt = (id: number, t: number): V3 => gavelPose(id, t).head;

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: undefined, preL: undefined, sk: Pl.skey };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p) => rlBean(p, s), { shadow: id !== 6 });
  }
  faChars(out.places, B, id, t, C, lt, id === 6 ? hairTopAt(6, t) : undefined);
  return out;
};
