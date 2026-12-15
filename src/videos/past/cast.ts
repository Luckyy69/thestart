// OWNER: agent c (cast + fx). Every CHARACTER card for "Past" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (blinkAt, hookAt, puffAt, bufferAt, endAt, palBlinkAt, crewAt, crewBlinkAt, pieceAt, editorAt, editorBlinkAt, beanSoles,
// palSoles, crewSoles, editorSoles) + body contracts (tossPt, clockBodyAt.coverEdge, playBodyAt.top). Expressions land 0-3 frames before
// their word.
// BUILT (agent c): BEAN + PAL = cast_ps_bean (drawings) + cast_ps_plan (plans); THE CREW + THE EDITOR (+ PAL's card) = cast_ps_chars, on
// the shared figure kit cast_ps_kit + the cute eyes cast_ps_eye, all copied from the bones FINAL cast. (Was: the bones machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING card at BEAN_L
// (rough arms; the FOLLOW pole hand) + LABELLED figures for PAL, THE CREW and THE EDITOR (cast_ps_chars.ts). READ the bones FINAL cast
// (src/videos/bones/cast*.ts + cast_bn_*: the standing BEAN with lids, the FOLLOW sign as ONE piece + the poof + the loop, the bone buddy
// behind its planter, the round blob crew + chiefs; it is IN QA: copy, never edit), the upside FINAL cast (cast_ud_*: BEAN + Brainy behind his
// desk = the model for THE EDITOR behind hers), cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix
// (cast_ps*.ts / fx_ps*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED teal HOODIE (PS_PAL.hoodie / hoodieDk; cuffs at both wrists, the hood behind his neck, NO
//   drawstrings hanging), navy jeans, white sneakers. The same head (messy hair, red nose, cute cartoon eyes with simple lids: blinkAt).
//   STANDING at BEAN_L, facing the lens, turned BEAN_YAW.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK + THE FLOWER + THE LIGHT (0-199; hookAt + puffAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers),
//     standing normally, PUZZLED (hookAt.confused: brows up, a small wavy "hm" mouth), his eyes + a small head turn toward THE "LIVE" BOARD
//     screen-left (hookAt.look 1), arms relaxed (REST at his sides, never in front of the hips; or a tiny palms-up shrug at CHEST height), the
//     "?" PUFF screen-right (fx); the brows climb on "past" (hookAt.brow 12-18); "Seriously." 46-80: to the lens (look -> 0 44-50), DEADPAN
//     (flat mouth, level eyes) + ONE slow nod (hookAt.nod 52-64). The glide 78-96: he turns his head + eyes to THE FLOWER (hookAt.watch),
//     watching it calmly while the butterfly lands (104) and rewinds; THE LATE "oh!" (hookAt.react 126-136: brows up, a small round DARK "o"
//     mouth (no tongue), a tiny happy bounce) AFTER the replay landed (122) + the stamp (123): he only just saw it. C1eye (166-189): his face
//     big (3/4), still watching the flower, his screen-left EYE exactly at the trail's end (story TRAIL_PTS last point: tell the lead if it
//     drifts); ON "hits" 176 (hookAt.hit) a bright happy SHINE in that eye (a bigger round highlight + a sparkle; the eye stays a cute cartoon
//     eye: flat, round, glossy). The push 189-199 dives into that eye's dark pupil disc (keep it a clean flat round shape: no iris texture).
//   4 THE MEME + FOLLOW + THE LOOP (538-688; bufferAt + endAt): "About" 538: he turns to PAL (screen-right) with a happy smile as PAL offers the
//     high five; ON 544 he FREEZES (bufferAt.freeze: every idle + breath STOPS, his smile stuck half-way, eyes open + level, a polite stuck
//     face: no blink, no motion) while THE SPINNER turns over his head (fx); ON "late." the spinner pings away (578-583), he thaws and his LEFT
//     OPEN palm swings up (at chest -> shoulder height, fingers together, the arm short + bent) to meet PAL's ON 583 at HIFIVE_C (bufferAt.clap:
//     the two palms meet exactly there); a big grin (bufferAt.grin); FOLLOW 600-606 pops up in his RIGHT fist (endAt.sign: the board + pole as
//     ONE piece scaling about the grip, the pole at CHEST height, the board SCREEN-LEFT of his head at FOLLOW_C: never across a face), a proud
//     grin + nod (grin2 / nod), idle blinks (blinkAt 594, 628); THE POOF 652-660 (the WHOLE sign + pole shrink uniformly); back to frame 0's
//     puzzled look at the "LIVE" board (endAt.look / confused 664-680) = THE LOOP (endAt at 688 == hookAt at 0).
//   PAL, THE CREW, THE EDITOR: cast_ps_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for BEAN + PAL; the crew + the editor use round
//   mitten-ish cartoon hands (same rules). **NO hand pose may ever read as an obscene gesture, in ANY frame (blends included): never a lone
//   upright MIDDLE finger.** No point is planned (if
//   you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). Every hand is OPEN, a
//   GRIP (the FOLLOW pole, a jigsaw piece, the editor's round stopwatch, the "LIVE" cover's edge, a coffee mug: all at CHEST height), a
//   PRESENT / TA-DA (open palms at chest height), a WAVE (open palm, fingers together, at shoulder height), THE HIGH FIVE (an OPEN palm,
//   fingers together, at SHOULDER height), a PRESS (the editor's flat palm DOWN onto the PLAY dome at her chest height) or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on.
//   **No one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT +
//   BENT with SLEEVES (BEAN's hoodie cuffs; PAL's sweater cuffs; the crew's + the editor's stubby blob arms: NEVER bare sleeve TUBES);
//   clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Wrists never blocky: the cuff overlaps the hand's
//   heel. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height (no levers, joysticks, handles, mic stands: the stopwatch is
//   round + at chest height, the PLAY control is a dome).** Arms NEVER cross a face (the high five meets BETWEEN the faces at shoulder height;
//   the FOLLOW pole never slants across a face); hands NEVER
//   pass in front of anyone's lower belly,
//   hips or crotch, and NEVER rest in a lap: transitions travel at CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never
//   cropped. NEVER the nb mouth "tongue" (and no pink lower-mouth fill that reads as one: open mouths are a dark plum shape). No nose-picking
//   (BEAN's hands never near his nose). Eyes stay cute cartoon eyes, never half-lidded (THE BONE BUDDY has big white cartoon eyes with dark
//   pupils + shine; the editor's round glasses are clear with the cute eyes readable behind them).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, beanSoles, palSoles } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { NOSE_Y, EYE_X, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, palmOf } from "./cast_rl_limb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { F, fkey, camOf, armKey, windowed, ArmX } from "./cast_tn_kit";
import { psBean } from "./cast_ps_bean";
import { planAt, beanShot, MOUTH_V } from "./cast_ps_plan";
import { psChars, psCharHead, psHandAt, PsWho } from "./cast_ps_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 4), PAL "pal" (4), THE CREW "c0" / "c1" / "c2" (2; "c0" also in 3, by the belt), THE EDITOR "ed" (3) */
export type Who = "bean" | PsWho;

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: a point keeps its index straight (the others still curl). */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = Math.max(0, Math.min(1, (e - 0.4) / 0.4)), bb = b * b * (3 - 2 * b);
  if (bb < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * bb, q[1] + (0.45 + 0.2 * j) * bb, q[2] + (0.55 + 0.15 * j) * bb, q[3] + 0.35 * bb])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * bb };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
const onCard = (id: number, t: number, q: P2, z = 0): V3 => { const P = planAt(id, t); return P.J.world(P.J.un(q, z)); };

// ---------------- the contract helpers other modules read ----------------
/** the head centre of a character at (id, t) (world; fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return psCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD;
  return onCard(id, t, planAt(id, t).hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** (NEW, lightfx / the cam pass) BEAN's RIGHT eye centre (screen-left: THE LIGHT TRAIL's end in C1eye, the push target) (world) */
export const eyeRAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [-EYE_X, EYE_Y]));
};
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, MOUTH_V));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the FOLLOW pole), L = his LEFT (THE HIGH FIVE); everyone else via cast_ps_chars
 *  psHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return psHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return onCard(id, t, palmOf(A), A.W[2]);
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 4 while held or poofing; null otherwise): story FOLLOW_C (screen-LEFT of his head),
 *  scaled about the grip with the pop / poof */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 4) return null;
  const P = planAt(id, t), fo = P.s.follow;
  if (!fo) return null;
  const sc = (fo.k >= 1 ? fo.k : Math.max(0, 1 - Math.pow(1 - Math.max(0, fo.k), 2))) * fo.sc;
  return onCard(id, t, [fo.at[0] + fo.board[0] * sc, fo.at[1] + fo.board[1] * sc]);
};
/** (fx) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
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
    windowed(out.places, B, `beanPs|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => psBean(p, s), { shadow: false });
    const O = beanAt(id, t); blob(out, O[0], O[1], O[2] + 0.05, 1, 0.5);
  }
  if (id === 4) { const O = palSoles(id, t); blob(out, O[0], O[1], O[2] + 0.05, 1, 0.5); }
  psChars(out.places, B, id, t, C);
  return out;
};
