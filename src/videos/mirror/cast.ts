// OWNER: agent c (cast + fx). Every CHARACTER card for "Mirror Eyes" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (gazeAt, hookAt, friendAt, boothAt, projAt, spliceAt, clockAt, lifeAt, memeAt, endAt, beanSoles, friendSoles,
// operatorSoles, editorSoles). Expressions land 0-3 frames before their word.
// LEAD PLACEHOLDER: the float FINAL machinery (window cards, the 3D-solved arms, rlBean, safeTurn, mixArmS) drawing BEAN in ROUGH poses (the
// hook squint, the "you" point, the wipe, THE GAP eyes, the annoyed hands-on-hips, brushing / duck / gargle, a rough SPLICED FACE, the FOLLOW
// sign) plus LABELLED figures for the friend, the operator and the editor (cast_mi_chars.ts). READ the float FINAL cast
// (src/videos/float/cast.ts + cast_fa_chars.ts) + cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix
// (cast_mi*.ts).
// ===================== THE HAND LAW (binding; ghost / twonose / rumble / float QA; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger.** The ONLY single extended finger
//   is THE "YOU" POINT ("Try it" 63-90: his RIGHT hand (screen-left), cast_tn_hand "you": the INDEX straight at the lens, FORESHORTENED, the
//   arm forward + slightly down, never upright; blend in THROUGH the open hand, never through a raised finger). Every hand TWISTING through
//   edge-on goes through safeTurn. Arms NEVER tangle or cross the chest: the annoyed pose = BOTH hands ON HIS HIPS (flat hands on the hip
//   line, elbows out). Faces never cropped (the card bb always includes the hair). NOTHING long or skin-coloured near the hips: the
//   toothbrush is TEAL, short, and only ever AT HIS MOUTH; the FOLLOW pole is held high beside his head.
// THE CAST:
//   BEAN (every bathroom shot; the float BEAN: SAME drawing, striped tee, messy hair, red nose). In the MIRROR-CAM shots (1, 4, 5, 6) we SEE
//     HIS REFLECTION: he faces the lens; HIS LEFT = screen-RIGHT (gazeAt x +1 = screen-right). Never mirrored cards: just draw him frontal.
//     HOOK (1, 0-62; FRAME 0 = THE SCROLL-STOPPER = THE LOOP's landing): BIG + CENTRED + FULLY IN FRAME, leaning in to the glass (hookAt.lean:
//       the upper body leans toward the lens + the head a touch bigger), a HARD SUSPICIOUS SQUINT (lids low on both eyes, harder on "eyes" 34),
//       his screen-left brow UP (browAsym), lips PURSED, arms relaxed at his sides; pulls back a touch on "move" (41).
//     TRY IT (63-90): a cheeky grin, brows up, THE "YOU" POINT at the lens (point) + a tiny nod-wink on "it" (73).
//     THE HOP BACK (88-104: step + a little arc) to BEAN_L, then THE WIPE (96-108: his RIGHT OPEN palm wipes two small circles on the glass at
//       face height, screen-left of his face, never covering his eyes: the palm toward the lens).
//     THE TEST (138-352): concentrating (focus: brows knotted), THE GAZE (gazeAt(1): the pupils jump between his eyes; blank = the PUPILS
//       VANISH (white eyes, lids unchanged: NEVER closed lids: it must read as "gone", not a blink) for GAP_N frames), the "?" moment (huh
//       206-220: a head tilt + knotted brow), the TRY (tries 267-310: nose closer, cheeks puffed, a sweat bead), ANNOYED (317+: hands ON
//       HIPS, scowl, cheeks puffed (huff 321-345) + a slow foot tap (cyc); the ear steam puffs are fx).
//     THE FRIEND SHOT (2): BEAN at BEAN_L seen 3/4 from the room corner, concentrating, his eyes ZIPPING (gazeAt(2): x travels over ZIP_N frames;
//       speed lines are fx), a springy head-bob per jump (jump envelope).
//     LIFE (4): pose 0 BRUSHING (his RIGHT hand's grip ON a short teal toothbrush at his mouth, scrubbing (lifeAt.brush), white foam at the
//       mouth corners, blissful half-lidded eyes + a humming smile); pose 1 (902) a yellow RUBBER DUCK held up beside his cheek in his LEFT hand
//       (screen-right), a cheesy grin; pose 2 (914) MID-GARGLE: head tipped back, cheeks puffed, eyes shut, a blue cup in his RIGHT hand at his
//       chin. The two snaps (902, 914) are HARD (no blend): the white splice flash is fx.
//     THE MEME (5): THE SPLICED FACE (memeAt): BEAN cut HORIZONTALLY through the bridge of the nose: the TOP part (hair, brows, eyes) = the
//       horrified frame (eyes huge, pupils DOWN at the seam (lookDn) -> UP at the lens on "notice" (stare 948), brows up, a sweat bead, a fear
//       tremble (tremble: two-drawing, <= 1.5 px)), shifted memeAt.shift (m) to screen-RIGHT; the BOTTOM part (nose, mouth, body) = the happy
//       brushing frame (foamy blissful smile, the brush scrubbing). A strip of clear SPLICE TAPE with sprocket notches over the seam (here or
//       fx: agree). On "cut" (961) the seam twitches (snip) and the scrap falls (fx). Funny + safe: no gore, the seam shows nothing inside.
//     FOLLOW (6): the FOLLOW sign (cast_rl_bean followSignRl; SMALLER than float's: the whole board must sit INSIDE the mirror opening + >= 6 %
//       of the frame height) on its pole in his LEFT hand's grip (screen-right, beside + above his head, never across his face), from the cut
//       frame (endAt.sign dip + overshoot), a proud grin, a sly eye-flick at the sign (flick); THE LOOP: the sign POOFS away (poof 1040-1046:
//       it shrinks to 0 inside the puff: fx), his arm back down (1044-1052), the step up to the glass (step), the lean + squint + brow + purse
//       = frame 0 EXACTLY at 1076.
//   THE FRIEND (2; friendSoles): a generic bean: curly GINGER hair, round glasses, a green hoodie; leans in round the doorway jamb (peek), his
//     eyes follow BEAN's zips (follow: his pupils mirror gazeAt(2).x), SNORTS (snort: an OPEN hand over his mouth), cracks up (laugh: doubled
//     over, one hand on the jamb, eyes shut in joy). His face never behind BEAN's head.
//   THE OPERATOR (3; operatorSoles, OP_SC): a tiny bean in a cream lab coat + a little headset (NO letters): BOTH hands ON the switch grip
//     (body switchAt.grip) from 486; the wind-up (windup), THE THROWS (the lever drags his hands), the FRENZY (frenzy: faster, sweat flying, the
//     headset askew), the COLLAPSE over the console (flop 592-606, panting), stunned by the projector (stunned 648+), looks up at the clock
//     (clockAt.glance 806-816) + squints "huh?" (clockAt.huh 840-870).
//   THE EDITOR (3; editorSoles(t), ED_SC): a bean in a green eyeshade visor, rolled sleeves, a pencil behind the ear: by the projector flexing
//     his open hands, reaches the lever (projAt.reach 628-640: BOTH hands ON body projectorAt.lever), YANKS it (644); walks to the lightbox
//     (spliceAt.walk 662-690), taps the black frame (tap 700: an OPEN hand, palm down, fingers together: never a single finger), SNIPS with big
//     scissors (snip 736-742: the blades AT the frame), drops it (lift), slides the copy (slide: flat palm), presses the tape (tape: flat
//     hands), dusts his hands, proud (proud 776+).
// CARDS: window cards. Keys start "bean" for BEAN (world.ts never near-culls them) and encode ALL their draw state. HELD PROPS (the brush, the
// duck, the cup, the FOLLOW sign, the scissors) are drawn IN the hand. FEET ON THE GROUND.
import { Pen, INK } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, SACC, gazeAt, hookAt, friendAt, lifeAt, memeAt, endAt, beanSoles, friendSoles, operatorSoles, editorSoles, MI_PAL, cycSin } from "./story";
import { camB, Card, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, rgba, rrect, thru, WHITE, local } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, EYE_Y, SCLERA, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, mU, LegS, handP, mixHand, solveLeg, PALM_C, palmOf, V3u } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { miChars, friendSolesAt, crewHeadW } from "./cast_mi_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "friend" | "operator" | "editor";
/** THE FRIEND's soles (2) */
export const friendFigAt = (id: number, t: number): V3 => friendSolesAt(id, t);
/** THE OPERATOR's soles (3) */
export const operatorAt = (_id: number, _t: number): V3 => operatorSoles();
/** THE EDITOR's soles (3) */
export const editorAt = (_id: number, t: number): V3 => editorSoles(t);

const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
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
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = Math.max(0, Math.min(1, k)); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; split?: { y: number; dx: number; top: RlBeanS } };
const finish = (K: Card, J: Proj, st: RlBeanS, extra: P2[] = [], signC?: P2): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [Bp.head, [Bp.head[0], Bp.head[1] - 0.42 * UM], [Bp.head[0] - 0.29 * UM, Bp.head[1]], [Bp.head[0] + 0.29 * UM, Bp.head[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.15 * UM, A.W[1]], [A.W[0] - 0.15 * UM, A.W[1]], [A.W[0], A.W[1] - 0.17 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, signC };
};

const pose = (J: Proj, f: number, lt: number): RlBeanS => {
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.mouth = "smile"; h.look = [0, 0];
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1), layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};

// ======================================================================================================================
// THE ARMS (the HAND LAW: open hands + grips; the ONE "you" point; blends re-solve the IK, angles on the shortest path)
// ======================================================================================================================
/** THE "YOU" POINT (his RIGHT hand, screen-left; the twonose / ruler FINAL recipe): the wrist forward + down to mid-chest, the elbow out, the
 *  index straight AT the lens (foreshortened: the fat fingertip pad), the other three curled, the thumb on top. u 0..1 the blend weight:
 *  the arm travels with an OPEN hand (fingers together) and the index only singles out once the hand is already AT the lens (u > 0.55), so
 *  no in-between ever shows a lone raised or downward finger. */
// (QA A1 / A2 / C16) ONE path, re-solved every frame: the wrist TARGET travels in 3D from the rest wrist up the front of his body to the point
// (a one-way ramp: never two arm solutions mixed, so the elbow + forearm never take the long way round), the elbow pole fixed. The hand is
// ONE per-joint blend (never an alpha blend): the loose rest hand pitches toward the lens + turns its axis to horizontal (fingers toward his
// midline, the thumb on TOP) while the fingers stay curled; only then (k) the index straightens AT the lens: a short, inked, horizontal
// foreshortened finger + the fat pad, the thumb over the curled fist. A sliver of forearm + the cuff always shows (the wrist is forward of
// the shoulder, not straight at the lens); the hand is drawn a touch bigger (cartoon foreshortening: nearer the lens).
const YOU_PT = 1.38, YOU_HA = Math.PI * 0.85, YOU_D = 170; // pad-at-lens point; ha never passes "up" (no upright finger)
const youArm = (J: Proj, SR: P2, rest: ArmX, u: number): ArmX => {
  if (u <= 0.001) return rest;
  const W0 = rest.W3 ?? [SR[0] - 0.07 * UM, SR[1] + 0.47 * UM, 0.03 * UM];
  const Wp: V3u = [SR[0] + 0.14 * UM, SR[1] + 0.06 * UM, 0.42 * UM];
  // the wrist first rises up his SIDE + forward (beside the ribs: never in front of the hips), then swings in to the point
  const Wm: V3u = [SR[0] - 0.05 * UM, SR[1] + 0.16 * UM, 0.24 * UM], l3 = (a: V3u, b: V3u, k: number): V3u => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const W = u < 0.5 ? l3(W0, Wm, sm(u / 0.5)) : l3(Wm, Wp, sm((u - 0.5) / 0.5));
  const pk = sm(u / 0.7), k = sm((u - 0.62) / 0.38);
  const H0 = { ...handP("rest", -1, false), pt: YOU_PT * pk, D: YOU_D }, H1 = { ...handP("you", -1, false), pt: YOU_PT, D: YOU_D };
  const H = mixHand(H0, H1, k);
  const ha0 = Math.PI + 0.12, ha = ha0 + (YOU_HA - ha0) * sm(u / 0.8);
  const P = arm3(J, SR, W, [-1, 0.35, -0.3], H, { ha });
  return { ...P, hk: (P.hk ?? 1) * (1 + 0.4 * pk) };
};
/** HAND ON HIP (sd -1 his right = screen-left, +1 his left): the flat hand ON the hip side at the waist, the fingers forward + down toward
 *  the belly, the elbow well out (the classic "annoyed" frame: nothing ever crosses the chest) */
const hipArm = (J: Proj, S: P2, sd: -1 | 1, pelvis: P2): ArmX => {
  const P: P2 = [pelvis[0] + sd * 0.215 * UM, pelvis[1] - 0.1 * UM];
  return armOnto(J, S, P, 0.06 * UM, [0, -PALM_C], -sd * Math.PI * 0.8, handP("flat", sd, false), [sd * 1, -0.05, -0.35]);
};
/** THE WIPE: his RIGHT open palm toward the lens at face height, screen-left of his face, circling (k 0..1 the phase) */
// (QA B9) the palm circles ON the breath patch (body glass: in front of his chest / chin), never over his face: it reads as wiping, not waving
const wipeArm = (J: Proj, SR: P2, hc: P2, k: number): ArmX => {
  const a = k * Math.PI * 4, P: P2 = [hc[0] - 0.12 * UM + 0.1 * UM * Math.cos(a), hc[1] + 0.36 * UM + 0.055 * UM * Math.sin(a)];
  return armOnto(J, SR, P, 0.3 * UM, [0, -PALM_C], -0.55 + 0.12 * Math.sin(a), handP("open", -1, true), [-1, 0.6, -0.3]);
};
/** a GRIP: the fist centre ON card point P at depth z, the hand axis ha; `under` = the held thing (hand-local, fist centre (0, -PALM_C)) */
const gripArm = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number, under?: (p: Pen) => void, pole?: [number, number, number]): ArmX =>
  armOnto(J, S, P, z * UM, [0, -PALM_C], ha, handP("grip", sd, false), pole ?? [sd, 0.6, -0.3], { under });
// ---------------- the held props (hand-local: the fist centre at (0, -PALM_C); +x = screen-right when ha = 0) ----------------
const FC = () => -PALM_C;
/** THE TOOTHBRUSH (short, TEAL, ONLY at his mouth): the handle runs through the fist toward screen-right, the bristle head + foam at the end */
const BRUSH_L = 0.13;
const brushDraw = (p: Pen) => {
  const y = FC(), x0 = -0.035 * UM, x1 = BRUSH_L * UM, w = 0.024 * UM;
  p.g.lineCap = "round";
  p.stroke([[x0, y], [x1, y - 0.006 * UM]], w + 9, INK); p.stroke([[x0, y], [x1, y - 0.006 * UM]], w, MI_PAL.brush);
  p.stroke([[x0 + 6, y - w * 0.25], [x1 - 10, y - 0.006 * UM - w * 0.25]], w * 0.22, rgba(WHITE, 0.45));
  // the bristle block (white tufts) on top of the head end + a blob of foam
  p.poly(rrect(x1 - 0.045 * UM, y - 0.006 * UM - w * 0.5 - 0.022 * UM, x1 - 0.004 * UM, y - 0.006 * UM - w * 0.45, 3), MI_PAL.bristle, 3.4);
  for (let i = 1; i < 4; i++) p.stroke([[x1 - 0.045 * UM + i * 0.01 * UM, y - 0.006 * UM - w * 0.5 - 0.02 * UM], [x1 - 0.045 * UM + i * 0.01 * UM, y - 0.006 * UM - w * 0.5]], 1.6, rgba(INK, 0.35));
};
/** THE CUP (blue tumbler) gripped round its middle: the rim up (toward his lips) */
const cupDraw = (p: Pen) => {
  const y = FC(), hw0 = 0.04 * UM, hw1 = 0.05 * UM, top = y - 0.085 * UM, bot = y + 0.05 * UM;
  const body: P2[] = [[-hw1, top], [hw1, top], [hw0, bot], [-hw0, bot]];
  p.poly(body, MI_PAL.cup, 4.6);
  p.clip(body, () => { p.poly([[-hw1 * 0.7, top + 6], [-hw1 * 0.35, top + 6], [-hw0 * 0.4, bot - 6], [-hw0 * 0.75, bot - 6]], rgba(WHITE, 0.4), 0); });
  p.ell(0, top, hw1, 0.014 * UM, "#cfe8ff", 4);
};
/** THE RUBBER DUCK (yellow, held up beside his cheek: the fist under its belly) */
const duckDraw = (p: Pen) => {
  const y = FC();
  p.ell(0.01 * UM, y - 0.055 * UM, 0.085 * UM, 0.06 * UM, MI_PAL.duck, 5);
  p.poly([[0.07 * UM, y - 0.09 * UM], [0.115 * UM, y - 0.125 * UM], [0.1 * UM, y - 0.07 * UM]], MI_PAL.duck, 4);
  p.ell(-0.035 * UM, y - 0.135 * UM, 0.048 * UM, 0.046 * UM, MI_PAL.duck, 5);
  p.ell(-0.085 * UM, y - 0.128 * UM, 0.03 * UM, 0.014 * UM, MI_PAL.duckBeak, 3.5);
  p.dot(-0.045 * UM, y - 0.148 * UM, 0.009 * UM, INK); p.dot(-0.048 * UM, y - 0.151 * UM, 0.003 * UM, WHITE);
  p.stroke(thru([-0.01 * UM, y - 0.07 * UM], [0.03 * UM, y - 0.05 * UM], [0.06 * UM, y - 0.075 * UM], 8), 3.4, rgba(INK, 0.6));
  p.ell(-0.02 * UM, y - 0.1 * UM, 0.025 * UM, 0.012 * UM, rgba(WHITE, 0.5), 0);
};
/** the brushing fist at his mouth (sc = the scrub -1..1): the bristles at the mouth corner, the fist out on the screen-left cheek */
const brushArm = (J: Proj, SR: P2, hc: P2, tilt: number, sc: number): ArmX => {
  const m = hpt(hc, tilt, [0, 0.45 * B_A]);
  return gripArm(J, SR, -1, [m[0] - (BRUSH_L - 0.02) * UM + 0.022 * UM * sc, m[1] + 0.006 * UM + 0.006 * UM * Math.abs(sc)], 0.22, 0.02, brushDraw, [-1, 0.75, -0.2]);
};
/** white toothpaste FOAM round his mouth (head-local; the bubbles jiggle on frame pairs) */
const foamDraw = (p: Pen, hc: P2, tilt: number, ph: number, k = 1) => local(p, hc[0], hc[1], tilt, () => {
  const my = 0.45 * B_A;
  for (const [x, y, r] of [[-26, 6, 7], [-30, -3, 5], [24, 8, 6.5], [29, 0, 4.5], [-6, 15, 5], [10, 16, 4.5]] as [number, number, number][])
    p.ell(x + (ph ? 0.8 : -0.8), my + y, r * k, r * k * 0.9, MI_PAL.foam, 2.4);
}, HEAD_K);

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
/** the squint / suspicious face (frame 0 + the loop's landing) */
const suspicious = (h: NbHeadS, squint: number, browUp: number, purse: number) => {
  // (QA A4) a HARD suspicious squint that still shows the pupils (never sleepy lid bars): lids narrowed, the screen-left brow cranked UP, the
  // other one down hard at the inner end
  h.top = Math.max(h.top, 0.4 * squint); h.bot = Math.max(h.bot, 0.25 * squint); h.brow = [lerp(h.brow[0], 13, Math.min(1, squint)), lerp(h.brow[1], -1, Math.min(1, squint))];
  h.browAsym = Math.max(h.browAsym, 22 * browUp); if (purse > 0.01) mouth2(h, "smile", "suck", purse);
};
/** THE HOOK POSE (frame 0 == 1076, THE LOOP): leaning IN at his reflection (the head forward: bigger + lower + a suspicious tilt), his LEFT
 *  fist rubbing his chin (the "hmmm" detective), alive from frame 0 with a loop-safe idle (cyc: a slow sway, a bob, the chin rub). The SAME
 *  function draws shot 1 (hookAt) and shot 6's landing (endAt), so 1075 flows into 0. */
const hookPose = (J: Proj, s: RlBeanS, f: number, lean: number, chin: number) => {
  const B = bodyPts(s.pelvis, 0), sway = cycSin(f, 1), bob = cycSin(f, 2, 0.25);
  s.headS = 1 + 0.12 * lean;
  // (QA2 B14) a bigger loop-safe idle (the loop tail 1062-1076 was a dead freeze): a slow sway + bob
  s.headDy = (0.028 * UM + 4.5 * bob) * lean;
  s.headTilt = (-0.08 + 0.07 * sway) * lean;
  if (chin > 0.001) {
    const hc: P2 = [B.head[0], B.head[1] + s.headDy], k = s.headS, rub = 0.011 * UM * cycSin(f, 3);
    const c = hpt(hc, s.headTilt, [0.08 * B_A * k, 0.98 * B_A * k]);
    const A = gripArm(J, B.shL, 1, [c[0] + 0.02 * UM + rub, c[1] - 0.012 * UM], 0.16, -0.25 + 0.15 * cycSin(f, 3, 0.2), undefined, [1, 0.85, -0.1]);
    s.armL = mixArmS(s.armL, A, sm(chin));
    if (chin > 0.35) s.layerL = "top";
  }
};
/** (QA2 B14) the hook face's loop-safe life (cyc: equal at 0 and 1076): the squint tightens + eases, the raised brow twitches */
const idleFace = (h: NbHeadS, f: number, k: number) => {
  if (k < 0.001) return;
  const sq = cycSin(f, 2, 0.1), tw = cycSin(f, 5, 0.35);
  h.top = Math.max(0, h.top + 0.09 * k * sq); h.bot = Math.max(0, h.bot + 0.05 * k * sq);
  h.browAsym += 5 * k * Math.max(0, tw);
};
/** the previous saccade target before frame f (shot 2: the zip's start) */
const zipPrev = (id: number, f: number) => {
  const L = SACC[id] ?? [];
  let prev = 0, x = 0;
  for (const [sf, tx] of L) if (f >= sf) { prev = x; x = tx; }
  return prev;
};
const applyGaze = (h: NbHeadS, id: number, t: number) => {
  const G = gazeAt(id, t);
  h.look = [0.85 * G.x, h.look[1]];
  // THE GAP: the irises + pupils simply GONE (clean white eyeballs; lids, brows, everything else unchanged: never a blink)
  if (G.blank > 0) h.blank = 1;
  // THE ZIP (the friend's view): the pupils visibly TRAVEL with a motion smear from where they were
  if (G.zip > 0.01) { h.zipFrom = 0.85 * zipPrev(id, F(t)); h.zipK = G.zip; }
};
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t);
  // ---------------- 1 THE HOOK + THE MIRROR TEST ----------------
  if (id === 1) {
    const Hk = hookAt(id, t), hop = Hk.step > 0 && Hk.step < 1 ? Math.sin(Math.PI * Hk.step) * 0.1 : 0;
    const K: Card = cardOf(at(O, 0, hop, 0), BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt), B = bodyPts(s.pelvis, 0), h = s.head, hc: P2 = [B.head[0], B.head[1]];
    hookPose(J, s, f, Hk.lean, Hk.chin);
    suspicious(h, Math.min(1.2, Hk.squint), Hk.browUp, Hk.purse);
    idleFace(h, f, Hk.lean * Math.min(1, Hk.squint));
    if (Hk.grin > 0.01) { mouth2(h, "smile", "grin", Hk.grin); h.brow = [lerp(h.brow[0], -8, Hk.grin), lerp(h.brow[1], -10, Hk.grin)]; }
    if (Hk.point > 0.001) {
      s.armR = youArm(J, B.shR, s.armR, Hk.point);
      if (Hk.point > 0.3) s.layerR = "top";
      // the nod-wink on "it" (73)
      const wk = Math.max(0, 1 - Math.abs(f - 75) / 5);
      h.wink = wk; s.headTilt += 0.05 * wk;
    }
    if (Hk.wipe > 0.001) { s.armR = mixArmS(s.armR, wipeArm(J, B.shR, hc, (f - 96) / 12), sm(Hk.wipe)); if (Hk.wipe > 0.5) s.layerR = "top"; }
    if (Hk.focus > 0.01) { h.brow = [lerp(h.brow[0], 5, Hk.focus), lerp(h.brow[1], 1, Hk.focus)]; mouth2(h, "smile", "flat", Hk.focus); }
    if (Hk.huh > 0.01) { s.headTilt = 0.12 * Hk.huh; h.browAsym = 8 * Hk.huh; }
    if (Hk.tries > 0.01) { h.cheeks = 0.5 * Hk.tries; h.sweat = Hk.tries; s.headDy = -6 * Hk.tries; }
    if (Hk.annoyed > 0.001) {
      // (QA B8) the scowl is on before "can't" (309-315); the hands travel to the hips over 13 frames (310-323) and stay pinned there
      const an = sm(Hk.annoyed), aa = sm(Hk.annoyedArms);
      s.armR = mixArmS(s.armR, hipArm(J, B.shR, -1, s.pelvis), aa); s.armL = mixArmS(s.armL, hipArm(J, B.shL, 1, s.pelvis), aa);
      if (aa > 0.4) { s.layerR = "top"; s.layerL = "top"; }
      h.brow = [lerp(h.brow[0], 9, Hk.annoyed), lerp(h.brow[1], -2, Hk.annoyed)]; mouth2(h, "flat", "tight", Hk.annoyed); h.cheeks = Math.max(h.cheeks, 0.6 * Hk.huff);
      // the slow foot TAP (his right foot, screen-left: the toe lifts + slaps down, ~1.3 taps per second from 326)
      if (f >= 326) { const ph = ((f - 326) / 23) % 1, up = ph < 0.35 ? Math.sin((ph / 0.35) * Math.PI) : 0; s.legR = { ...s.legR, foot: { kind: "shoe", sd: -1, rot: 0.22 * up * an } }; }
    }
    applyGaze(h, 1, t);
    return finish(K, J, s);
  }
  // ---------------- 2 THE FRIEND (BEAN zips) ----------------
  if (id === 2) {
    const Fr = friendAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C), s = pose(J, f, lt), h = s.head;
    h.brow = [5 * Fr.focus, 1]; mouth2(h, "smile", "tongue", Fr.focus); h.top = 0.12;
    // (QA C14) continuity over the cut 352 -> 353: still hands on hips, released by 366
    const hip = 1 - sm((f - 354) / 12);
    if (hip > 0.001) { const B = bodyPts(s.pelvis, 0); s.armR = mixArmS(s.armR, hipArm(J, B.shR, -1, s.pelvis), hip); s.armL = mixArmS(s.armL, hipArm(J, B.shL, 1, s.pelvis), hip); }
    applyGaze(h, 2, t);
    const G = gazeAt(2, t);
    s.headDy = -4 * G.jump; s.headTilt = 0.03 * G.jump * Math.sign(G.x || 1);
    return finish(K, J, s);
  }
  // ---------------- 4 LIFE (brushing / duck / gargle: HARD pose snaps 902, 914) ----------------
  if (id === 4) {
    const Lf = lifeAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C), s = pose(J, f, lt), B = bodyPts(s.pelvis, 0), h = s.head;
    const hc: P2 = [B.head[0], B.head[1]], mth = hpt(hc, 0, [0, 0.45 * B_A]);
    if (Lf.pose === 0) {
      // blissful brushing: half-lidded, humming, foamy; a little head bob with the scrub
      s.headTilt = 0.04 * Lf.brush; s.headDy = 1.5 * Math.abs(Lf.brush);
      s.armR = brushArm(J, B.shR, [hc[0], hc[1] + s.headDy], s.headTilt, Lf.brush); s.layerR = "top";
      h.top = 0.5; h.brow = [-4, -6]; mouth2(h, "smile", "content", 1);
      const ph = s.ph, hy = hc[1] + (s.headDy ?? 0), tl = s.headTilt;
      s.overHead = { kind: "draw", draw: (p) => foamDraw(p, [hc[0], hy], tl, ph) };
    } else if (Lf.pose === 1) {
      // the DUCK beside his cheek (his LEFT hand, screen-right), a cheesy grin, brows up
      s.armL = gripArm(J, B.shL, 1, [hc[0] + 0.33 * UM, hc[1] + 0.14 * UM], 0.12, 0.12, duckDraw, [1, 0.7, -0.3]); s.layerL = "top";
      mouth2(h, "smile", "grin", 1); h.brow = [-8, -10]; h.look = [0.5, 0]; s.headTilt = 0.08;
    } else {
      // MID-GARGLE: head tipped back (raised + tilted), cheeks puffed, eyes shut, the cup at his chin
      s.headDy = -9; s.headTilt = -0.06; h.shut = 1; h.cheeks = 0.85; h.brow = [-6, -8]; mouth2(h, "smile", "ooh", 1);
      const m2 = hpt([hc[0], hc[1] - 9], -0.06, [0, 0.45 * B_A]);
      s.armR = gripArm(J, B.shR, -1, [m2[0] - 0.06 * UM, m2[1] + 0.1 * UM], 0.22, 0.42, cupDraw, [-1, 0.8, -0.2]); s.layerR = "top";
    }
    void mth;
    return finish(K, J, s, [[hc[0] + 0.45 * UM, hc[1]]]);
  }
  // ---------------- 5 THE MEME: THE SPLICED FACE ----------------
  if (id === 5) {
    const M = memeAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C), s = pose(J, f, lt), B = bodyPts(s.pelvis, 0), h = s.head;
    const hc: P2 = [B.head[0], B.head[1]];
    // (QA2 B15) the BOTTOM: still the happy brushing frame: a BIG foamy grin, the brush off to the screen-left corner of the mouth (the fist
    // below the cheek, never over the grin), bobbing with the scrub
    s.headTilt = 0; s.armR = brushArm(J, B.shR, [hc[0] - 0.12 * UM, hc[1] + 0.012 * UM], 0, M.brush); s.layerR = "top";
    h.top = 0.5; mouth2(h, "smile", "grin", 1); h.cheeks = 0.5;
    // the TOP: the frame where he NOTICED: huge horrified eyes (down at the seam -> UP at the lens on "notice"), brows UP, sweat
    const up = sm(M.stare), down = M.lookDn;
    const ph = s.ph;
    s.overHead = { kind: "draw", draw: (p) => foamDraw(p, hc, 0, ph, 1.2) };
    const top: RlBeanS = { ...s, overHead: undefined, head: { ...h, top: 0, bot: 0, bulge: 0.7, sweat: 1, cheeks: 0, brow: [-18, -20], browAsym: 0, mouth: "flat", mouthB: undefined, look: [0, lerp(0.95 * down, -0.15, up)] } };
    const P = finish(K, J, s, [[hc[0] + 0.45 * UM, hc[1]], [hc[0] - 0.32 * UM, hc[1]]]);
    // the seam runs just UNDER the nose (eyes + nose = the horrified frame, the mouth = the happy one); a sideways kick on the CUT
    P.split = { y: hpt(hc, 0, [0, NOSE_Y + 19])[1], dx: M.shift * UM + 0.9 * M.tremble + 9 * M.snip * Math.cos(f * 1.7), top };
    return P;
  }
  // ---------------- 6 FOLLOW + THE LOOP ----------------
  // (QA2 B14) the STEP up to the glass (1046-1062) reads as steps: two little bobs (0 outside the step)
  const E = endAt(id, t), stp = E.step > 0 && E.step < 1 ? 0.035 * Math.abs(Math.sin(2 * Math.PI * E.step)) : 0;
  const K: Card = cardOf(at(O, 0, stp, 0), BEAN_SC, C), J = projector(K, C);
  const s = pose(J, f, lt), B = bodyPts(s.pelvis, 0), h = s.head, extra: P2[] = [];
  let signC: P2 | undefined;
  // the sign arm: up from the cut frame, then (THE LOOP) back down 1044-1052 after the poof
  const armUp = f < 1046 ? 1 : 1 - sm((f - 1044) / 16);
  if (armUp > 0.001) {
    const k = Math.min(1, E.sign) * (1 - E.poof), lift = 0.05 * Math.max(0, E.sign - 1) - 0.04 * (1 - Math.min(1, E.sign) / 0.92) ;
    const g: P2 = mU(SIGN_GX, SIGN_GY + lift);
    const up = gripArm(J, B.shL, 1, g, 0.1, 0.04, undefined, [1, 0.5, -0.4]);
    s.armL = mixArmS(s.armL, up, sm(armUp));
    if (f < 1046) {
      const Wp = palmOf(s.armL), c: P2 = [Wp[0] + SIGN_DX * UM, Wp[1] - SIGN_DY * UM];
      s.preL = { kind: "draw", draw: (p) => smallSign(p, c, Wp, k) };
      signC = c;
      extra.push([c[0] + SIGN_WU * SIGN_K / 2 + 10, c[1] - SIGN_HU * SIGN_K / 2 - 10], [c[0] - SIGN_WU * SIGN_K / 2, c[1] + SIGN_HU * SIGN_K / 2]);
    }
  }
  mouth2(h, "smile", "grin", E.grin);
  if (E.grin > 0.5) h.brow = [lerp(0, -6, E.grin), lerp(0, -8, E.grin)];
  if (E.flick > 0.01) h.look = [0.8 * E.flick, -0.45 * E.flick];
  hookPose(J, s, f, E.lean, E.chin);
  suspicious(h, E.squint, E.browUp, E.purse);
  idleFace(h, f, E.lean * Math.min(1, E.squint));
  return finish(K, J, s, extra, signC);
};
/** THE FOLLOW SIGN (6), SMALLER than float's: the whole board sits INSIDE the mirror opening, beside + above his head (screen-right), the
 *  pole held high in his LEFT fist. Board = SIGN_K x float's (0.36 x 0.16 m: "FOLLOW" >= 6 % of the C6follow frame). */
const SIGN_K = 0.55, SIGN_GX = 0.34, SIGN_GY = 1.2, SIGN_DX = 0.0, SIGN_DY = 0.45;
const smallSign = (p: Pen, c: P2, grip: P2, k: number) => {
  const g = p.g;
  // the pole: from inside the fist up to the board's middle (the board covers its top)
  g.lineCap = "butt"; p.stroke([[c[0], c[1]], [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM + 9, INK); p.stroke([[c[0], c[1]], [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM, "#c8925a"); g.lineCap = "round";
  if (k < 0.02) return;
  const kk = SIGN_K * k, px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(c[0], c[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};
// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id !== 3;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return crewHeadW(id, t, who, camOf(id, F(t)).C);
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
/** BEAN's eyes' midpoint (world): speed lines (2), the meme's horror (5) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left in the mirror-cam), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** THE MEME SEAM (world, 5): its centre on the face (the scrap falls from here) + the shift (m); null outside shot 5 */
export const seamAt = (id: number, t: number): { C: V3; shift: number } | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  return P.split ? { C: unitW(P.K, [P.hc[0], P.split.y]), shift: memeAt(id, t).shift } : null;
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 6); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 6) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

/** THE SPLICE TAPE across the seam (card units): a clear, slightly milky strip with a cool sheen, square sprocket NOTCHES along both edges,
 *  cut ends with a tiny nick; a thin straight splice line under it (nothing shows inside the seam) */
/** (QA2 B15) THE SPLICE TAPE, bold: a face-wide strip of amber-cream FILM TAPE (half see-through) with square sprocket holes along BOTH edges
 *  the whole length, an inked outline, a bright cut line under it; on the CUT (snip 0..1) a white flash runs along the seam */
const filmTape = (p: Pen, x0: number, x1: number, y: number, snip: number) => {
  const h = 0.05 * UM, y0 = y - h / 2, y1 = y + h / 2, g = p.g;
  const body = rrect(x0, y0, x1, y1, 4);
  p.poly(body, rgba("#f6e2a8", 0.5), 0);
  p.clip(body, () => {
    p.poly([[x0, y0 + 2], [x1, y0 + 2], [x1, y0 + h * 0.2], [x0, y0 + h * 0.2]], rgba(WHITE, 0.4), 0);
    const hw = 0.016 * UM, hh = 0.01 * UM;
    for (let x = x0 + 0.012 * UM; x < x1 - hw; x += 0.034 * UM)
      for (const yy of [y0 + 0.004 * UM, y1 - 0.004 * UM - hh]) p.poly(rrect(x, yy, x + hw, yy + hh, 2.5), rgba("#3a2410", 0.75), 1.6);
    for (const gx of [0.08, 0.55, 0.93]) { const xx = x0 + (x1 - x0) * gx; p.stroke([[xx, y1], [xx + h * 0.5, y0]], 5, rgba(WHITE, 0.45)); }
  });
  p.stroke([[x0 + 4, y], [x1 - 4, y]], 3, rgba(INK, 0.6));
  if (snip > 0.02) { p.stroke([[x0 - 30, y], [x1 + 30, y]], 16 * snip, rgba(WHITE, 0.85 * snip)); p.stroke([[x0 - 50, y], [x1 + 50, y]], 40 * snip, rgba("#fff6c0", 0.35 * snip)); }
  g.lineJoin = "round";
  p.poly(body, null, 4.2);
  for (const [x, sd] of [[x0, 1], [x1, -1]] as [number, number][]) p.stroke([[x, y0 + h * 0.15], [x + sd * 7, y0 + h * 0.3]], 2.4, rgba(INK, 0.55));
};
// (superseded by filmTape)
export const spliceTape = (p: Pen, x0: number, x1: number, y: number, cx: number, dx: number) => {
  const h = 0.044 * UM, y0 = y - h / 2, y1 = y + h / 2, g = p.g;
  p.stroke([[x0 + 6, y], [x1 - 6, y]], 2.2, rgba(INK, 0.55));
  const body = rrect(x0, y0, x1, y1, 3);
  p.poly(body, rgba(MI_PAL.spliceTape, 0.2), 0);
  p.clip(body, () => {
    p.poly([[x0, y0 + 2], [x1, y0 + 2], [x1, y0 + h * 0.22], [x0, y0 + h * 0.22]], rgba(WHITE, 0.3), 0);
    for (let x = x0 + 0.018 * UM; x < x1 - 0.03 * UM; x += 0.05 * UM) {
      if (x > cx - 0.21 * UM && x < cx + 0.19 * UM + dx) continue;   // the notches only out past the face: the eyes read clean through the clear tape
      // the sprocket notches: little rounded square holes on both edges
      for (const yy of [y0 + 0.004 * UM, y1 - 0.004 * UM - 0.012 * UM]) p.poly(rrect(x, yy, x + 0.02 * UM, yy + 0.012 * UM, 2.5), rgba("#2a3450", 0.55), 1.8);
    }
    // a couple of diagonal glints
    for (const gx of [0.12, 0.9]) { const xx = x0 + (x1 - x0) * gx; p.stroke([[xx, y1], [xx + h * 0.6, y0]], 5, rgba(WHITE, 0.5)); }
  });
  g.lineJoin = "round";
  p.poly(body, null, 2.6);
  // the cut ends: a tiny nick in each corner
  for (const [x, sd] of [[x0, 1], [x1, -1]] as [number, number][]) p.stroke([[x, y0 + h * 0.2], [x + sd * 5, y0 + h * 0.32]], 2, rgba(INK, 0.5));
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s, sp = Pl.split, L = lifeAt(id, t), M = memeAt(id, t);
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: s.mid ? `mid${id}|${L.pose}|${Math.round((L.brush + M.brush) * 4)}` : undefined, sp: sp ? [sp.y, sp.dx, sp.top.head.look, Math.round(M.snip * 20)] : 0 };
    const draw = sp
      ? (p: Pen) => {
        const g = p.g, x0 = Pl.hc[0] - 0.27 * UM, x1 = Pl.hc[0] + 0.25 * UM + sp.dx;
        g.save(); g.beginPath(); g.rect(-4000, sp.y, 8000, 8000); g.clip(); rlBean(p, s); g.restore();          // the BOTTOM: the happy frame
        g.save(); g.beginPath(); g.rect(-4000, -8000, 8000, 8000 + sp.y); g.clip(); g.translate(sp.dx, 0); rlBean(p, sp.top); g.restore();   // the TOP: horrified, shifted
        filmTape(p, x0, x1, sp.y, M.snip);
      }
      : (p: Pen) => rlBean(p, s);
    const bb: BB = sp ? [Pl.bb[0], Pl.bb[1], Pl.bb[2] + Math.abs(sp.dx) + 10, Pl.bb[3]] : Pl.bb;
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, bb, draw, { shadow: true });
    // (QA2 B17) he never floats: a soft contact pool under his soles + a faint long low-sun tail toward the mirror (the floor stays put
    // under the hops; identical at 0 and 1076)
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  miChars(out.places, B, id, t, C, lt);
  return out;
};
