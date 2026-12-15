// OWNER: agent c (cast + fx). Every CHARACTER card for "Song Chills" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (chillAt, hookAt, memeAt, endAt, brainyAt, partyAt, sciAt, scanAt, beanSoles, beanLieHead, brainySoles, crewSoles,
// sciSoles) + body contracts (machineButtonAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN STANDING (cast_ch_plan.ts = the plan, cast_ch_bean.ts = the drawing, cast_ch_kit.ts = the shared figure kit copied
// from the stare FINAL), the supporting cast + BEAN lying in cast_ch_chars.ts. (The lead placeholder notes below are kept as the spec.)
// (was) LEAD PLACEHOLDER: the name / itch / stare machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING
// card at BEAN_L (no headphones, no shiver, rough arms) + LABELLED figures for every other character (cast_ch_chars.ts). READ the stare FINAL
// cast (src/videos/stare/cast.ts + cast_st_bean.ts + cast_st_beanplan.ts + cast_st_kit.ts + cast_st_chars.ts), the itch FINAL cast
// (src/videos/itch: the standing bean, Brainy, the slow clap, the FOLLOW sign + the loop), src/videos/eigengrau/cast_nb.ts (nbBed: a LYING
// figure), cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix (cast_ch*.ts / fx_ch*.ts).
// BEAN's WARDROBE (this short): a MUSTARD-YELLOW long-sleeved hoodie (CH_PAL.hoodie; the RIGHT sleeve PUSHED UP to the elbow (a bunched cuff
//   ring; his bare RIGHT forearm shows the goosebumps: SHORT, bent, held level at chest height), the LEFT sleeve to the wrist with a ribbed
//   cuff), dark-teal jeans, white sneakers, big round WIRELESS HEADPHONES (coral cups, a teal padded band over the top of his messy hair: NO
//   cords, NO cables, NO logo). The same head (messy hair, red nose). STANDING on the rooftop decking at BEAN_L, facing the lens.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-154; hookAt + chillAt): FRAME 0 = THE SCROLL-STOPPER: BIG, centred, FULLY in frame (head to sneakers), face below the hook
//     band, headphones on, his LEFT hand CUPPING the left ear cup (hookAt.ear: the hand beside his head, never over his face), his RIGHT
//     forearm raised LEVEL at CHEST height in front of him (hookAt.arm: elbow bent ~90 deg, the forearm across below his chest line, the inside
//     of the forearm toward the lens so fx's goosebumps read; never across his face, never near his belly), eyes WIDE + round (hookAt.wide),
//     mouth a round "o" (hookAt.oh), his HAIR standing up in spikes (chillAt.spikes: the messy hair redrawn as stiff upright tufts, NOT hair on
//     skin), the whole figure a tiny bit tense (shoulders up). Motion from frame 1 (breathing, a tiny tremble on the shiver shimmer: cyc()).
//     "chills" 14: the ZAP (chillAt.zap: a 2-frame-pair judder of the whole card, the spikes spring up); "Goosebumps" 63: he STARES DOWN at his
//     forearm, amazed (hookAt.look: eyes + head tilt down toward it); "shivers" 87: the full-body WOBBLE (chillAt.wobble: the card sways
//     left/right with a squash, two ways, damped); "the whole thing" 114-130: the hair POOF (chillAt.spikes 1.15 + hookAt.poof: a little hop),
//     a delighted open grin, eyes back to the lens.
//   5 THE MEME + FOLLOW + THE LOOP (627-814; memeAt + endAt + chillAt): 627 calm, listening (headphones, the left hand on the ear cup, the right
//     forearm resting low at his CHEST); he turns his head toward Brainy on the parapet (memeAt.look, screen-left); THE MEME "THE SECONDHAND
//     CRINGE" 645-718: his RIGHT eye (screen-left, nearer Brainy) squeezed SHUT (a "^" crease), the other a tight squint, a wide clenched-teeth
//     GRIMACE (a row of flat teeth, corners pulled DOWN-and-out, no smile), brows pinched UP in the middle, shoulders hunched to his ears, head
//     tilted + leaning AWAY from Brainy (memeAt.lean), his RIGHT hand raised in a flat "hold on" PALM toward Brainy at SHOULDER height (memeAt.
//     palm: fingers together, thumb alongside, the palm facing screen-left; the arm stays BELOW + beside his face, never across it); back to the
//     lens 718-728; FOLLOW 726 (endAt.sign: the pole in his LEFT fist at chest height, the board beside his head SCREEN-RIGHT, never across his
//     face) + a proud grin; the POOF 768-776 (the WHOLE sign + pole shrink uniformly about the grip); his left hand back on the ear cup
//     (endAt.ear 776-788), his right forearm rises back to chest height (endAt.arm 782-798), the anticipation shiver builds (chillAt + endAt.chill:
//     the spikes rise, the eyes widen, the mouth opens to the "o") = FRAME 0's pose exactly (THE LOOP: endAt at 814 == hookAt at 0).
//   3 BEAN LYING IN THE SCANNER (392-509): cast_ch_chars (see its header).
//   BRAINY, THE CREW, THE SCIENTIST: cast_ch_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character (Brainy's + the crew's
//   gloves too). **NO hand pose may ever read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE
//   finger.** No point is planned (if you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest /
//   shoulder height). A PRESS = a FLAT palm, all four fingers together, on a chest-height button cap. THE HOLD-ON palm = flat, fingers
//   together, at shoulder height. Every hand is OPEN, a GRIP, a PRESS, the HOLD-ON palm, a CUP (on the ear cup) or a REST. Blend poses PER
//   JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame limb flips: blend WRIST TARGETS on
//   the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT + BENT with SLEEVES / glove cuffs (BEAN's one bare
//   forearm short + level); clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. **NOTHING stick- or
//   knob-shaped is ever gripped at belly / hip height** (the FOLLOW pole at CHEST height; Brainy's popper at his shoulders / above his head).
//   Arms NEVER cross a face; hands NEVER pass in front of anyone's lower belly, hips or crotch, and NEVER rest in a lap: transitions travel at
//   CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never cropped.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, beanSoles } from "./story";
import { camB, ndc, visH, fromNdc } from "./fx_cam";
import { NOSE_Y, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, palmOf } from "./cast_rl_limb";
import { rotP, HEAD_K } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, ArmX, armKey, windowed } from "./cast_tn_kit";
import { P2 } from "./cast_kit";
import { chBean } from "./cast_ch_bean";
import { planAt, beanShot } from "./cast_ch_plan";
import { chChars, chCharHead } from "./cast_ch_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "brainy" | "crew0" | "crew1" | "scientist" | "beanLie";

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
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return chCharHead(id, t, who);
  if (!beanShot(id)) return id === 3 ? chCharHead(id, t, "beanLie") : BEAN_HEAD;
  const P = planAt(id, t);
  return P.J.world([P.hc[0], P.hc[1], 0]);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.04, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, NOSE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, 0.02, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, EYE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.1, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, 0.45 * B_A]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (the goosebump forearm's hand; THE CRINGE's hold-on palm), L = his LEFT (the ear cup;
 *  the hold-on palm; the FOLLOW pole) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.4, 0.1);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** (fx) BEAN's NECK point (world: just under his jaw, centre, on his drawn card) */
export const neckAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.22, 0.02);
  const P = planAt(id, t);
  return P.J.world([P.neck[0], P.neck[1], 0]);
};
/** (fx) the middle of BEAN's bare RIGHT FOREARM (world; shots 1 + 5): the GOOSEBUMPS sit here (+ dir: unit world direction elbow -> wrist) */
export const forearmAt = (id: number, t: number): { C: V3; dir: V3 } => {
  if (!beanShot(id)) return { C: headAt(id, t), dir: [1, 0, 0] };
  const P = planAt(id, t), A = P.s.armR;
  const E = P.J.world(P.J.un(P.fore[0], A.E[2])), Wr = P.J.world(P.J.un(P.fore[1], A.W[2])), d = Math.hypot(Wr[0] - E[0], Wr[1] - E[1], Wr[2] - E[2]) || 1;
  const u = 0.56;
  return { C: [E[0] + (Wr[0] - E[0]) * u, E[1] + (Wr[1] - E[1]) * u, E[2] + (Wr[2] - E[2]) * u + 0.035], dir: [(Wr[0] - E[0]) / d, (Wr[1] - E[1]) / d, (Wr[2] - E[2]) / d] };
};
/** (fx) BEAN's body silhouette points for the SHIVER zigzags (world): [shoulder L, shoulder R, side L, side R, head L, head R] (L / R =
 *  screen-left / screen-right; even index = screen-left), just OUTSIDE his outline, never on his face */
export const shiverPts = (id: number, t: number): V3[] => {
  if (!beanShot(id)) { const H = headAt(id, t); return [at(H, -0.3, -0.35, 0.03), at(H, 0.3, -0.35, 0.03)]; }
  const P = planAt(id, t);
  return P.sides.map((q) => P.J.world([q[0], q[1], 0.05 * UM]));
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx / lightfx / interior props) the FULL-SIZE FOLLOW board centre (world, shot 5, 726-776; interior scales it about handAt(L) by
 *  endAt.sign x (1 - poof)): above + a little right of his head, the pole up from his LEFT fist; clamped so the 0.62 m board stays in frame
 *  and clear of the watermark corner. null when not held. */
export const SIGN_BOARD_W = 0.62, SIGN_BOARD_H = 0.238;
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  if (!P.signC) return null;
  const B = camB(id, Math.max(0, F(t))), G = handAt(id, t, "L"), T = beanTopAt(id, t);
  const W: V3 = [G[0] + B.R[0] * 0.06, T[1] + 0.05 + SIGN_BOARD_H / 2, G[2] + B.R[2] * 0.06];
  const [x, y, d] = ndc(B, W), vh = visH(B, d), hw = (SIGN_BOARD_W / 2 / vh) * 2560, hh = (SIGN_BOARD_H / 2 / vh) * 2560;
  let X = (x + 1) * 720, Y = (1 - y) * 1280;
  X = Math.max(hw + 50, Math.min(1440 - hw - 50, X));
  if (X - hw < 600) Y = Math.max(Y, 360 + hh);
  return fromNdc(B, X / 720 - 1, 1 - Y / 1280, d);
};
export const beanTopAt = (id: number, t: number): V3 => { if (!beanShot(id)) return at(headAt(id, t), 0, 0.25, 0); const P = planAt(id, t); return P.J.world([P.top[0], P.top[1], 0]); };

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = planAt(id, t, C), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanCh|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => chBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.05, 1, 0.5);
  }
  chChars(out, B, id, t, C);
  return out;
};
