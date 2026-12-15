// OWNER: agent c (cast + fx). Every CHARACTER card for "Someone Staring" (Canvas2D window cards, ink outlines), pure functions of (id, t)
// keyed off story.ts state (stareAt, hookAt, memeAt, endAt, guardAt, guardPopAt, farAt, sciAt, testerAt, pigeonStateAt, beanSeatAt,
// guardSoles, guardHatchAt, farSeatAt, sciSoles, testerSeatAt, pigeonAt) + body contracts (buttonTopAt, testerButtonAt, cardsBodyAt.topEdge,
// statueAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN SEATED behind his café table (cast_st_beanplan.ts = the plan, cast_st_bean.ts = the drawing, cast_st_kit.ts = the
// shared figure kit copied from the itch FINAL), the supporting cast in cast_st_chars.ts. (Lead placeholder notes kept below as the spec.)
// (was) LEAD PLACEHOLDER: the name / itch machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING card sunk
// so his head sits at BEAN_HEAD_SIT (the builder makes him properly SEATED on the café chair behind the table) + LABELLED figures for every
// other character (cast_st_chars.ts). READ the itch FINAL cast (src/videos/itch/cast.ts + cast_it_bean.ts + cast_it_kit.ts + cast_it_chars.ts:
// the SEATED bean on the bench, safeTurn, the slow clap, the FOLLOW sign + the loop, the operator / detective / Brainy / the stranger / the
// row), the name FINAL cast (src/videos/name), src/videos/eigengrau/cast_nb.ts (nbBed: a SEATED figure), cast_tn_hand.ts + cast_tn_kit.ts
// BEFORE you build. Copy what you reuse under your own prefix (cast_st*.ts / fx_st*.ts).
// BEAN's WARDROBE (this short): a CORAL long-sleeved jumper (ST_PAL.jumper, ribbed cuffs AT THE WRISTS: every arm is a sleeve to the wrist),
//   cream chinos, brown boots. The same head (messy hair, red nose). SEATED on the bistro chair at BEAN_SEAT behind his café table (TABLE_C /
//   TABLE_Y / TABLE_R: the table top hides his lap + legs from the front), facing the lens; his ELBOWS may rest on the table edge; THE MUG (a
//   white mug with a blue band, coffee, NO logo: CUP_D x CUP_H) is held in BOTH hands at CHEST height (CUP_HOLD), never above his chin.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-96): FRAME 0 = THE SCROLL-STOPPER: BIG, centred, FROZEN STIFF mid-sip (hookAt.freeze / sip 0.7: shoulders up, elbows on the
//     table edge, the mug just below his chin in both hands), his head square to the lens but his EYES SLID HARD SCREEN-LEFT (stareAt.slide
//     -0.8: toward the statue behind him; NOT a head turn), brows knotted, a tight small mouth, a sweat drop (fx), the neck tingle on the
//     SCREEN-LEFT side of his neck (fx: neckAt). Motion from frame 1 (breathing, a tiny mug tremble, the tingle shimmer: loop-safe cyc()).
//     "staring" 24: a prickle (stareAt.zap .55: shoulders hitch, eyes slide further); 66 THE ZAP: a jolt (hookAt.jolt), the eyes POP wide and
//     round to the centre (hookAt.wide), the mug rattles (hookAt.rattle: two drawings), then frozen again, eyes creeping back left (74-96).
//   5 THE MEME + FOLLOW + THE LOOP (570-732; memeAt + endAt): 570 frozen, eyes slid left; 572-586 THE SPIN (memeAt.spin): he SWIVELS round in
//     his chair toward the statue (screen-left, behind him): his torso + head turn 3/4 away from the lens to face it (the card can switch to a
//     3/4-back body + a 3/4 face profile at the spin's midpoint behind a speed-tick smear: no 1-frame flip of a hand), the mug still in both
//     hands at his chest; 588 the reveal (eyes pop at the statue); THE MEME "THE STARE-DOWN" 590-640 (memeAt.meme / lids / brow / lean): eyes
//     narrowed to SLITS (two thick lid lines with a sliver of pupil), ONE brow cocked sky-high, cheeks puffed, lips pressed, a sweat bead, a slow
//     lean IN toward the statue's face (never crossing it: the gap between his nose and the statue's face stays >= 0.15 m on screen); 634-646
//     back to the lens (memeAt.back); FOLLOW 643 (endAt.sign: the pole in his LEFT fist at chest height, the board beside his head SCREEN-RIGHT,
//     never across his face; the mug in his RIGHT hand at chest) + a proud grin; the POOF 690-698 (the WHOLE sign + pole shrink uniformly
//     about the grip); his left hand back on the mug 698-708; the mug rises to frame 0's mid-sip (endAt.sip 702-722), the frozen stare returns
//     (endAt.stare, stareAt.slide) = FRAME 0's pose exactly (THE LOOP: endAt at 732 == hookAt at 0).
//   THE GUARD (+ his shot-5 cameo out of the hatch in BEAN's hair), THE FAR STRANGER, THE SCIENTIST, THE TESTERS, THE PIGEONS: cast_st_chars
//     (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; six / glow / earworm / buzz / name / alarm QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger.** No point is planned (if you ever
//   extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). A PRESS = a FLAT palm,
//   all four fingers together, on a chest-height button cap. Every hand is OPEN, a GRIP, a PRESS, a SALUTE / SHADE (flat at the brow) or a REST.
//   Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame limb flips: blend
//   WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT + BENT with SLEEVES; clamp every
//   projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. **NOTHING stick- or knob-shaped is ever gripped at belly / hip
//   height** (the sign poles are gripped at CHEST height). Arms NEVER cross a face; hands NEVER pass in front of
//   anyone's lower belly, hips or crotch, and NEVER rest in a lap: transitions travel at CHEST height or above. NO CHARACTER DIRECTLY BEHIND
//   ANOTHER. Faces never cropped.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, beanSeatAt } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { NOSE_Y, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, palmOf } from "./cast_rl_limb";
import { rotP, HEAD_K } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, ArmX, armKey, windowed } from "./cast_tn_kit";
import { P2 } from "./cast_kit";
import { stBean } from "./cast_st_bean";
import { planAt, beanShot, HIP_J } from "./cast_st_beanplan";
import { stChars, stCharHead } from "./cast_st_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's seat anchor (world: his hip centre): story beanSeatAt */
export const beanAt = (id: number, t: number): V3 => beanSeatAt(id, t);
export type Who = "bean" | "guard" | "far" | "scientist" | "tester0" | "tester1" | "tester2" | "pigeon";

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: a point keeps its index straight (the others still curl). (No point is planned in this short.) */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);

// ---------------- the contract helpers other modules read ----------------
const REST_HEAD: V3 = [0, HIP_J + 0.73, -0.08];
/** the head centre of a character at (id, t) (world, on BEAN's body-card plane: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return stCharHead(id, t, who);
  if (!beanShot(id)) return REST_HEAD;
  const P = planAt(id, t);
  return P.J.world([P.hc[0], P.hc[1], 0]);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball; front-facing approximation) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.04, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, NOSE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, 0.02, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, EYE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.1, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, 0.45 * B_A]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (the mug, all the time), L = his LEFT (the mug; the FOLLOW pole 643-698) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.3, 0.1);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** (fx) BEAN's NECK point for the tingle (world: the SCREEN-LEFT side of his neck, just under the jaw, on his drawn card) */
export const neckAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, -0.12, -0.2, 0.02);
  const P = planAt(id, t);
  return P.J.world([P.neck[0], P.neck[1], 0]);
};
/** (fx / props) BEAN's MUG centre (world; shots 1 + 5): the drawn mug in his hands at his chest */
export const mugAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.3, 0.2);
  const P = planAt(id, t);
  return P.J.world(P.mug3);
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 5); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  return P.signC ? P.J.world([P.signC[0], P.signC[1], 0.1 * UM]) : null;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = planAt(id, t, C), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanSt|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => stBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.2, 1, 0.5);
  }
  stChars(out, B, id, t, C);
  return out;
};
