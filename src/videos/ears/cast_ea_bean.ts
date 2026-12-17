// OWNER: agent c (cast + fx). BEAN of "Ears", rebuilt on the channel kit (cast_ea_kit: the BEAN head with cute cartoon eyes + scalable
// round C-ears, the 3D-IK mitten arms, long sleeves with cuffs). THREE characters share this drawing:
//   BEAN (shots 1 + 4): standing at the vanity (story beanStandAt), a cosy LONG-SLEEVED STRIPED TEE (cream cuffs), joggers, yellow socks.
//     STARTLE (hookAt.startle: both open mittens up beside his chest at chest / shoulder height, splayed outward, eyes WIDE on his reflection,
//     brows up, a small plum "o", a tiny hop), CHECK (hookAt.check: his LEFT open mitten cupped BESIDE his screen-right ear at head height,
//     never over his face; eyes rolled toward it), WONDER (the photos: eyes on the row, brows up, a soft "ooh", mittens at chest height),
//     DEADPAN (seriousAt: to the LENS, ONE brow raised, flat mouth), ALARMED (the candles: eyes flicking cake <-> mirror, knotted brows, a
//     wobbly "uh-oh"), LEAN (hookAt.lean: the upper body tips toward the mirror, hands at chest height on nothing).
//   THE REFLECTION (shots 1 + 4): the SAME drawing + pose MIRRORED (cast.ts flips the card), standing behind the glass at reflSoles, ears at
//     earScaleAt "refl" (bigger: the hook gag): it looks back at him.
//   GRANDPA BEAN (shot 3): the same BEAN seated in the rocker (grandpaSeatAt: + THE LIFT; the rock carries him with the chair), ageAt blends
//     young -> GRANDPA (the WHITE TUFT, ROUND GLASSES, the mustard CARDIGAN with buttons, slippers, bigger ears). REST (both mittens ON the
//     chair's HIGH arm tops), WONDER at the ear ruler, THE MEME (flapAt: the ears flap like little wings, he LIFTS an inch, turns to the LENS,
//     DEADPAN), the look up (GRAVITY), CUP (both open mittens at chest height screen-right) -> the CATCH (APPLE_CATCH) -> HOLD, MOCK-BETRAYED,
//     the apple carried to his RIGHT fist (screen-left, chest height) where it TURNS INTO THE FOLLOW SIGN (board + pole ONE piece scaling
//     about the fist), the grin + nod, THE POOF (fx). No cane EVER.
// LAYERS (cast.ts windowed cards of the same character card): BODY (legs, torso, head), LAP (seated only: knees + shins + slippers in front of
// the chair's apron), HANDS (sleeves + mittens + the held apple / FOLLOW sign, in front of the chair arms + the chest).
// HAND LAW: mittens only; every palm at CHEST height or above (clamped); every transit re-solves the IK on the shortest path, lifted.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, alpha, rrect } from "./cast_kit";
import { SKIN_B } from "./cast_bean";
import { V3, FPS, EA_PAL, PORCH, APPLE_CATCH, APPLE_R, SEAT_Y, BEAN_CHEST_Y, GP_CHEST_Y,
  k1, cycSin, hookAt, seriousAt, beanMoodAt, earScaleAt, ageAt, flapAt, gravityAt, appleAt, followAt, blinkAt, candlesAt, rockAt, grandpaSeatAt, beanStandAt, reflSoles } from "./story";
import { Card, worldU, cardDist } from "./fx_cam";
import { BEAN_SC, V3u } from "./cast_rl_limb";
import { drawPlate } from "./glyph";
import { M, U, HEAD_K, MArm, armTo, mixArm, palmOf, sleeve, mitten, Dress, eaHead, HeadS, headS0, setEyes, setBrows, curve, dSmile, dFlat, dWobble, mixHex, sm } from "./cast_ea_kit";

const P = EA_PAL;
export type Mode = "stand" | "seat";
export type Apple = { c: P2; r: number; k: number; squash: number } | null;
export type Sign = { grip: P2; board: P2; s: number } | null;
export type BeanSt = {
  mode: Mode; f: number; lt: number; age: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: HeadS; armR: MArm; armL: MArm; apple: Apple; sign: Sign; mirror: boolean;
};

/** a body-frame point (bx across, by up the spine from the hip; phi + = the top toward screen-LEFT) -> card units */
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => [hip[0] + M(bx * Math.cos(phi) - by * Math.sin(phi)), hip[1] - M(bx * Math.sin(phi) + by * Math.cos(phi))];
const SH_X = 0.155, SH_Y = 0.47, HEAD_UP = 0.73;
/** chest height (card units y) below which no palm may go */
const chestMin = (mode: Mode) => U(0, (mode === "seat" ? GP_CHEST_Y : BEAN_CHEST_Y) - 0.04)[1];
const clampPalm = (P0: P2, mode: Mode): P2 => [P0[0], Math.min(P0[1], chestMin(mode))];
// poles (units: x right, y DOWN, z toward the lens): the elbows drop + swing out, a little toward the lens
const PR: V3u = [-0.3, 1, 0.35], PL: V3u = [0.3, 1, 0.35];
/** short-arm length scales: BEAN's startle / check, grandpa's rest + sign grip (short, bent, sleeved: never long tubes) */
const ST_K = 0.72, GP_K = 0.62, GRIP_K = 1, CUP_K = 0.78;
/** grandpa's elbows-out poles (units: x right, y DOWN, z toward the lens) */
const POR: V3u = [-1, 0.35, 0.25], POL: V3u = [1, 0.35, 0.25];

// ---------------- the card frames ----------------
/** BEAN's card (bath): soles + the lean's small step toward the mirror */
export const beanCard = (id: number, t: number): Card => { const s = beanStandAt(id, t), ln = sm(hookAt(t).lean); return { O: [s[0], s[1], s[2] - 0.06 * ln], S: BEAN_SC, yaw: 0 }; };
/** the REFLECTION's card (behind the glass; it mirrors his hop + lean toward the glass) */
export const reflCard = (id: number, t: number): Card => { const r = reflSoles(), s = beanStandAt(id, t), ln = sm(hookAt(t).lean); return { O: [r[0], r[1] + s[1], r[2] + 0.06 * ln], S: BEAN_SC, yaw: 0 }; };
/** GRANDPA's card (porch): the seat x / z (+ THE LIFT), carried forward / back by the chair's rock */
export const rockDz = (t: number) => 0.72 * Math.sin(rockAt(t));
export const gpCard = (id: number, t: number): Card => {
  const s = grandpaSeatAt(id, t);
  return { O: [s[0], PORCH[1] + (s[1] - PORCH[1] - SEAT_Y), s[2] + rockDz(t)], S: BEAN_SC, yaw: 0 };
};
/** the depth offsets (m toward the lens): the lap in front of the chair apron, the hands in front of the chair arm tops + the chest */
export const GP_LAP_DZ = 0.42, GP_HAND_DZ = 0.46, BEAN_HAND_DZ = 0.12;

const dressOf = (age: number): Dress => {
  const c = sm((age - 0.2) / 0.6);
  return { cloth: mixHex(P.tee, P.cardi, c), clothDk: mixHex(P.teeDk, P.cardiDk, c), cuff: P.teeCuff, skin: SKIN_B, w: M(0.085) };
};

// ======================================================================================================================
// THE STATE
// ======================================================================================================================
/** BEAN standing (bath: shots 1 + 4) */
export const beanStandState = (_id: number, t: number, lt: number, mirror = false): BeanSt => {
  const f = Math.round(t * FPS * 1000) / 1000;
  const H = hookAt(t), S = seriousAt(t), Md = beanMoodAt(t), Bl = blinkAt(t);
  const br = 0.006 * cycSin(f, 1);
  const lean = sm(H.lean), st = sm(H.startle);
  const phi = -0.13 * lean + 0.035 * st;
  const hip: P2 = U(0.012 * lean, 0.55 + br * 0.3);
  // ---- the face ----
  const h = headS0(lt);
  h.earK = earScaleAt(t, mirror ? "refl" : "bean");
  let tilt = -phi * 0.6, hdy = 0;
  // ALARMED (the candles): wide, knotted brows, a wobbly uh-oh; the eyes flick cake (screen-left, down) <-> mirror (screen-right, up)
  if (Md.alarmed > 0.001) {
    const k = Md.alarmed, n = candlesAt(t).n, flick = n % 2 ? 1 : 0;
    setEyes(h, { bot: 0, wide: 0.85, look: flick ? [0.75, -0.3] : [-0.7, 0.35] }, k); setBrows(h, [-13, 5], k);
    if (k > 0.2) h.mouth = curve(16, (u) => dWobble(u, f * 0.9));
    h.gloss = lerp(h.gloss, 0.85, k);
  }
  // WONDER (the photo row, screen-left): eyes on the photos, brows up, a soft "ooh"
  if (Md.wonder > 0.001) { const k = Md.wonder; setEyes(h, { bot: 0, wide: 0.75, look: [-0.85, -0.25] }, k); setBrows(h, [-10, -12], k); if (k > 0.3) h.mouth = { kind: "o", k: 0.25 }; h.gloss = lerp(h.gloss, 0.9, k); }
  // CHECK (his screen-right ear): eyes rolled toward it, a little worried pout
  if (H.check > 0.001) { const k = sm(H.check); setEyes(h, { bot: 0.04, wide: 0.6, look: [-0.9, -0.05] }, k); setBrows(h, [-8, 2], k); if (k > 0.4) h.mouth = curve(12, (u) => 8 + 3 * u * u - 4 * (1 - u * u)); tilt += 0.06 * k; }
  // DEADPAN "Seriously.": to the LENS, ONE brow (screen-right) raised high, a flat mouth, the other eye a touch narrowed
  const dp = Md.deadpan, lens = sm(S.lens);
  if (lens > 0.001) setEyes(h, { look: [0, 0], wide: 0.4, bot: 0.06 }, lens);
  if (dp > 0.001) {
    setEyes(h, { bot: 0.12, wide: 0.35, look: [0, 0] }, dp); h.eyes[0] = { ...h.eyes[0], lid: lerp(h.eyes[0].lid, 0.22, dp) };
    h.browUp = [-6 * dp, 30 * dp]; setBrows(h, [3, -4], dp); if (dp > 0.25) h.mouth = curve(16, dFlat); h.blush = 0.2;
  }
  // LEAN: eyes close on the mirror (screen-right, up)
  if (lean > 0.001) { setEyes(h, { look: [0.85, -0.3], wide: 0.75 }, lean); tilt -= 0.05 * lean; }
  // STARTLE (frame 0 / the loop's end): eyes WIDE on the reflection (screen-right, back), brows up, a small plum "o"
  if (st > 0.001) {
    const gl = cl01(H.glance);
    setEyes(h, { bot: 0, wide: 1.0, look: [lerp(0, 0.8, gl), lerp(0, -0.3, gl)] }, st); setBrows(h, [-16, -14], st); h.gloss = lerp(h.gloss, 0.95, st);
    if (st > 0.15) h.mouth = { kind: "o", k: 0.65 }; h.blush = lerp(h.blush, 0.35, st); hdy += 0.008 * st;
  } else if (H.glance > 0.001 && Md.alarmed < 0.5 && lean < 0.5) setEyes(h, { look: [0.8, -0.3] }, sm(H.glance));
  // blinks (never at the loop's ends: BLINKS)
  h.eyes = h.eyes.map((e) => ({ ...e, lid: Math.max(e.lid, Bl.any) })) as HeadS["eyes"];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0], hb[1] - M(hdy)];
  // ---- the arms ----
  const B = (bx: number, by: number): P2 => bodyU(hip, phi, bx, by + br * 0.5);
  const SR = B(-SH_X, SH_Y), SL = B(SH_X, SH_Y);
  const restR = armTo(SR, clampPalm(B(-0.075, 0.39), "stand"), 1.15, PR, M(0.1)), restL = armTo(SL, clampPalm(B(0.075, 0.39), "stand"), -1.15, PL, M(0.1));
  const wowR = armTo(SR, B(-0.14, 0.42), 0.45, PR, M(0.1), 0.6), wowL = armTo(SL, B(0.14, 0.42), -0.45, PL, M(0.1), 0.6);
  // STARTLE: SHORT bent arms (lengths x ST_K), the elbows OUT at chest height, the OPEN palms splayed outward beside the shoulders
  const stR = armTo(SR, B(-0.3, 0.5), -0.95, [-1, 0.45, 0.45], M(0.08), 1, ST_K), stL = armTo(SL, B(0.3, 0.5), 0.95, [1, 0.45, 0.45], M(0.08), 1, ST_K);
  // CHECK: his RIGHT open palm lying FLAT beside his screen-LEFT ear (fingers level, pointing at the ear: nothing rises above the hand);
  // the screen-right ear stays free for THE LONGER tape
  const ckR = armTo(SR, [hc[0] - M(0.33), hc[1] + M(0.03)], 1.35, [-1, 0.55, 0.3], M(0.04), 1, ST_K);
  let armR = mixArm(restR, wowR, sm(Md.wonder), M(0.01)), armL = mixArm(restL, wowL, sm(Md.wonder), M(0.01));
  // the startle first, then the CHECK on top (the check owns his right arm 32-46 while the startle fades)
  const stA = sm(Math.min(1, H.startle * 1.6)); armR = mixArm(armR, stR, stA, M(0.02)); armL = mixArm(armL, stL, stA, M(0.02));
  armR = mixArm(armR, ckR, sm(H.check), M(0.03));
  return { mode: "stand", f, lt, age: 0, hip, phi, hc, tilt, br, head: h, armR, armL, apple: null, sign: null, mirror };
};

/** the FOLLOW grip (card metres: his RIGHT fist raised beside his screen-left ear, clear of his face) + the board centre (above-left of his
 *  head: it grows straight UP out of the fist on his screen-left side, never across his face) + the board size (metres) */
export const GRIP_M: P2 = [-0.54, 1.27], BOARD_M: P2 = [-0.54, 1.66], SIGN_W = 0.44, SIGN_H = 0.19;
/** the poof value at which the cloud fully covers the sign: board + pole vanish together on that frame */
export const POOF_HIDE = 0.1;
/** the apple's world point at the catch (APPLE_CATCH, with the chair's rock) */
const catchW = (t: number): V3 => [PORCH[0] + APPLE_CATCH[0], PORCH[1] + APPLE_CATCH[1], PORCH[2] + APPLE_CATCH[2] + rockDz(t) * 0];
/** GRANDPA seated (porch: shot 3); C = the shot camera position (contact points project onto his card plane) */
export const gpState = (id: number, t: number, lt: number, C: V3): BeanSt => {
  const f = Math.round(t * FPS * 1000) / 1000;
  const K = gpCard(id, t), age = ageAt(t), Md = beanMoodAt(t), Fl = flapAt(t), Gr = gravityAt(t), Ap = appleAt(t), Fo = followAt(t), Bl = blinkAt(t);
  const onB = (X: V3): P2 => worldU(K, X, C);
  const br = 0.006 * cycSin(f, 1) * (1 - Fl.deadpan);
  const phi = 0.0;
  const hip: P2 = U(0, 0.54 + br * 0.3);
  // ---- the face ----
  const h = headS0(lt);
  h.age = age; h.earK = earScaleAt(t, "bean");
  h.flap = Fl.flap * 0.5 * Math.sin(Fl.ph);
  let tilt = 0, hdy = 0;
  // CONTENT (rocking through the years): a calm happy smile, soft eyes
  if (Md.content > 0.001) { setEyes(h, { bot: 0.2, wide: 0.25, look: [0.25, -0.1] }, Md.content); setBrows(h, [-4, -6], Md.content); h.mouth = curve(18, dSmile); h.blush = lerp(h.blush, 0.55, Md.content); }
  // WONDER at the ear ruler (screen-right, ear height)
  if (Md.wonder > 0.001) { const k = Md.wonder; setEyes(h, { bot: 0, wide: 0.8, look: [0.9, -0.15] }, k); setBrows(h, [-11, -12], k); if (k > 0.3) h.mouth = { kind: "o", k: 0.3 }; h.gloss = lerp(h.gloss, 0.9, k); }
  // THE MEME (before the turn): calm in the breeze, eyes off screen-right, a little content smile while the ears flap
  const memeOn = k1(f, [[504, 0], [512, 1], [580, 1], [586, 0]]);
  if (memeOn > 0.001 && Fl.turn < 0.999) { const k = memeOn * (1 - sm(Fl.turn)); setEyes(h, { bot: 0.14, wide: 0.35, look: [0.55, -0.15] }, k); setBrows(h, [-5, -7], k); if (k > 0.3) h.mouth = curve(15, dSmile); h.blush = lerp(h.blush, 0.5, k); }
  // THE TURN to the LENS + THE DEADPAN: eyes level + round behind the glasses, a flat tiny mouth, no blink
  const tu = sm(Fl.turn);
  if (tu > 0.001) { setEyes(h, { bot: 0.04, wide: 0.5, look: [0, 0], glassy: 0 }, tu); setBrows(h, [-2, -3], tu); if (tu > 0.5) h.mouth = curve(lerp(13, 9, Fl.deadpan), dFlat); h.blush = lerp(h.blush, 0.2, tu); h.gloss = lerp(h.gloss, 0.85, tu); }
  // the look UP (GRAVITY + the branch, up screen-right)
  if (Gr.look > 0.001) { const k = sm(Gr.look); setEyes(h, { bot: 0, wide: 0.75, look: [0.45, -0.85] }, k); setBrows(h, [-12, -13], k); if (k > 0.3) h.mouth = { kind: "o", k: 0.3 }; hdy += 0.006 * k; }
  // MOCK-BETRAYED (to the lens): eyes round, brows knotted UP in the middle, a wobbly little frown
  if (Md.betrayed > 0.001) { const k = Md.betrayed; setEyes(h, { bot: 0, wide: 0.7, look: [0, 0] }, k); setBrows(h, [-15, 4], k); if (k > 0.2) h.mouth = curve(lerp(14, 18, k), (u) => dWobble(u, f * 0.8)); h.gloss = lerp(h.gloss, 0.95, k); h.blush = lerp(h.blush, 0.45, k); }
  // FOLLOW: a proud friendly grin + a nod
  if (Fo.grin > 0.001) { const k = Fo.grin; setEyes(h, { bot: 0.16, wide: 0.45, look: [0, 0] }, k); setBrows(h, [-10, -13], k); h.blush = lerp(h.blush, 0.65, k); h.mouth = k > 0.12 ? { kind: "grin", k } : curve(18, dSmile); hdy -= 0.014 * Fo.nod; tilt += 0.025 * Fo.nod; }
  // blinks (never in the turn / deadpan)
  const bl = Fl.deadpan > 0.01 || (tu > 0.01 && f < 572) ? 0 : Bl.any;
  h.eyes = h.eyes.map((e) => ({ ...e, lid: Math.max(e.lid, bl) })) as HeadS["eyes"];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0], hb[1] - M(hdy)];
  // ---- the arms ----
  const B = (bx: number, by: number): P2 => bodyU(hip, phi, bx, by + br * 0.5);
  const SR = B(-SH_X, SH_Y), SL = B(SH_X, SH_Y);
  const Z = M(0.12);
  // REST: SHORT bent arms, the elbows out at the sides, both OPEN palms folded together at CHEST height (breast-pocket line and above)
  const restR = armTo(SR, B(-0.07, 0.42), 1.15, [-1, 0.3, 0.2], Z, 1, GP_K), restL = armTo(SL, B(0.07, 0.42), -1.15, [1, 0.3, 0.2], Z, 1, GP_K);
  // the apple + the cup (APPLE_CATCH projected onto the card plane; its radius seen at that depth)
  const cw = catchW(t), ac = onB(cw), aR = M(APPLE_R) * (cardDist(K, C) / Math.max(0.3, cardDist({ ...K, O: cw }, C)));
  const sq = Ap.catch;
  // the cup / hold arms: SHORTER (CUP_K) with the elbows out at the sides (never a tall upright forearm from the lap)
  const cupR = armTo(SR, clampPalm([ac[0] - aR * 1.2, ac[1] + aR * 0.5 + M(0.012) * sq], "seat"), 0.95, POR, Z, 1, CUP_K);
  const cupL = armTo(SL, clampPalm([ac[0] + aR * 1.2, ac[1] + aR * 0.5 + M(0.012) * sq], "seat"), -0.95, POL, Z, 1, CUP_K);
  // the carry to the grip (624-634) + the morph (634-640)
  const grip = U(GRIP_M[0], GRIP_M[1] - 0.012 * Fo.nod);
  // the carry: the LEFT mitten lets go first (624-628, back to the chest rest, never across his face); the RIGHT open palm carries the apple
  // screen-left at CHEST height first (624-630), THEN up beside his ear to the grip (629-634): the apple never passes over his face
  const carryX = sm(k1(f, [[624, 0], [630, 1]])), carryY = sm(k1(f, [[629, 0], [634, 1]]));
  const gripA: P2 = [grip[0] + aR * 0.2, grip[1] - aR * 0.9];
  const appleC: P2 = [lerp(ac[0], gripA[0], carryX), lerp(ac[1], gripA[1], carryY)];
  const holdR = armTo(SR, clampPalm([appleC[0] - aR * 1.2, appleC[1] + aR * 0.5 + M(0.012) * sq], "seat"), 0.95, POR, Z, 1, CUP_K);
  const holdL = armTo(SL, clampPalm([appleC[0] + aR * 1.2, appleC[1] + aR * 0.5 + M(0.012) * sq], "seat"), -0.95, POL, Z, 1, CUP_K);
  const carryR = armTo(SR, [appleC[0], appleC[1] + aR * 1.05], 0, [-1, 0.25, 0.3], Z, 1, lerp(CUP_K, GRIP_K, carryY));
  const gripR = armTo(SR, grip, 0.12, [-1, 0.6, 0.3], Z, 0, GRIP_K);
  let armR = mixArm(restR, cupR, sm(Gr.cup), M(0.03)), armL = mixArm(restL, cupL, sm(Gr.cup), M(0.03));
  if (f >= 598 && f < 704) {
    // HOLD -> the LEFT lets go, the RIGHT carries it screen-left at chest height, then up beside his ear -> the RIGHT fist grips (the apple
    // becomes the sign)
    armR = holdR; armL = holdL;
    if (f >= 624) { armR = mixArm(holdR, carryR, sm(k1(f, [[624, 0], [626, 1]])), 0); armL = mixArm(holdL, restL, sm(k1(f, [[624, 0], [630, 1]])), 0); }
    if (f >= 632) armR = mixArm(carryR, gripR, sm(k1(f, [[632, 0], [636, 1]])), 0);
    // after THE POOF: the empty hand comes back down to the chest rest (open palms folded)
    if (f >= 689) armR = mixArm(gripR, restR, sm(k1(f, [[689, 0], [698, 1]])), M(0.02));
  }
  // the apple (held: in the mittens on the HANDS layer; shrinking into the fist as the sign grows)
  let apple: Apple = null;
  if (Ap.held > 0 && Ap.morph < 0.999) apple = { c: appleC, r: aR, k: 1 - sm(Ap.morph * 1.6), squash: sq };
  // the sign (ONE piece, scaling about the fist; THE POOF shrinks it)
  let sign: Sign = null;
  // THE POOF: the sign stays whole (board + pole together) until the cloud covers it fully, then BOTH vanish on the SAME frame (POOF_HIDE)
  const sgS = Fo.poof > 0 ? (Fo.poof < POOF_HIDE ? 1 : 0) : Fo.sign;
  if (sgS > 0.01) {
    const bc = U(BOARD_M[0], BOARD_M[1] - 0.012 * Fo.nod);
    sign = { grip: palmOf(gripR), board: bc, s: Math.min(1.08, sgS) };
  }
  return { mode: "seat", f, lt, age, hip, phi, hc, tilt, br, head: h, armR, armL, apple, sign, mirror: false };
};

// ======================================================================================================================
// DRAWING
// ======================================================================================================================
/** the torso: a soft round long-sleeved tee (stripes) blending into the mustard CARDIGAN (age): placket + buttons + pockets */
const torso = (p: Pen, s: BeanSt) => {
  const c = bodyU(s.hip, s.phi, 0, 0.255 + s.br * 0.3), RX = M(0.205), RY = M(0.27), cardi = sm((s.age - 0.2) / 0.6);
  const d = dressOf(s.age);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: 31 }, 64);
    p.shadedFill(pts, d.cloth, d.clothDk, s.lt, RX, 0.42);
    p.clip(pts, () => {
      if (cardi < 0.999) alpha(p, 1 - cardi, () => { for (let i = -3; i <= 4; i++) { const y = i * RY * 0.24; p.stroke(thru([-RX, y], [0, y + 6], [RX, y], 10), RY * 0.08, rgba(P.teeStripe, 0.85)); } });
      if (cardi > 0.001) alpha(p, cardi, () => {
        p.poly([[-M(0.07), -RY * 1.05], [M(0.07), -RY * 1.05], [M(0.012), -RY * 0.15], [-M(0.012), -RY * 0.15]], P.teeStripe, 4);
        p.stroke(thru([0, -RY * 0.2], [2, RY * 0.4], [0, RY * 1.1], 8), 4.5, rgba(P.cardiDk, 0.9));
        for (const y of [-0.05, 0.22, 0.49]) p.ell(M(0.022), y * RY, 7, 7, P.cardiBtn, 3);
        for (const sd of [-1, 1]) p.poly(rrect(sd * M(0.1) - M(0.05), RY * 0.38, sd * M(0.1) + M(0.05), RY * 0.62, 6), rgba(P.cardiDk, 0.5), 3.5);
        for (let i = -6; i <= 6; i++) p.stroke([[i * M(0.03), RY * 0.82], [i * M(0.03), RY * 1.0]], 2.4, rgba(P.cardiDk, 0.45));
      });
      p.stroke(thru([-M(0.07), -RY * 0.92], [0, -RY * 0.76], [M(0.07), -RY * 0.92], 10), 9, P.teeCuff);
    });
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.535);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.035), 12), SKIN_B, 4.5));
};
/** standing legs: joggers hip -> ankle + yellow socks */
const legsStand = (p: Pen, s: BeanSt) => {
  for (const sd of [-1, 1]) {
    const h0: P2 = [s.hip[0] + M(sd * 0.085), s.hip[1] - M(0.02)], a0 = U(sd * 0.1, 0.08);
    p.g.lineCap = "round"; p.stroke([h0, a0], M(0.12) + 10, INK); p.stroke([h0, a0], M(0.12), P.jog);
    p.stroke([[h0[0] + sd * M(0.03), h0[1] + M(0.08)], [a0[0] + sd * M(0.03), a0[1]]], 3, rgba(P.jogDk, 0.6));
    const ft = U(sd * 0.12, 0.045);
    const sock = blobPts(ft[0], ft[1], { a: M(0.085), b: M(0.05), nTop: 2.2, nBot: 3, egg: 0, asym: 0, rot: sd * 0.1, noise: 0.02, seed: 9 + sd }, 40);
    p.shadedFill(sock, P.sock, "#d8a820", s.lt, M(0.08), 0.4); p.inkRing(sock, 4.5, 5, 0.4);
  }
};
/** the seated LAP layer: two round knees (joggers) at the seat front, the shins down to the deck, socks -> SLIPPERS (age) */
export const drawLap = (p: Pen, s: BeanSt) => {
  const olS = p.ol; p.ol = 5;
  const sl = sm((s.age - 0.3) / 0.5);
  for (const sd of [-1, 1]) {
    const k0 = U(sd * 0.11, 0.47), a0 = U(sd * 0.12, 0.09);
    p.g.lineCap = "round"; p.stroke([k0, a0], M(0.12) + 10, INK); p.stroke([k0, a0], M(0.12), P.jog);
    p.stroke([[k0[0] + sd * M(0.03), k0[1] + M(0.06)], [a0[0] + sd * M(0.03), a0[1]]], 3, rgba(P.jogDk, 0.6));
    const ft = U(sd * 0.13, 0.05);
    const col = mixHex(P.sock, "#8a4a3a", sl), dk = mixHex("#d8a820", "#5a2a22", sl);
    const sock = blobPts(ft[0], ft[1], { a: M(0.09), b: M(0.055), nTop: 2.2, nBot: 3, egg: 0, asym: 0, rot: sd * 0.08, noise: 0.02, seed: 9 + sd }, 40);
    p.shadedFill(sock, col, dk, s.lt, M(0.08), 0.4); p.inkRing(sock, 4.5, 5, 0.4);
    if (sl > 0.01) alpha(p, sl, () => p.stroke(thru([ft[0] - M(0.07), ft[1] - M(0.02)], [ft[0], ft[1] - M(0.045)], [ft[0] + M(0.07), ft[1] - M(0.02)], 8), 6, "#e8c8a0"));
  }
  for (const sd of [-1, 1]) { const k = U(sd * 0.105, 0.5); const pts = blobPts(k[0], k[1], { a: M(0.085), b: M(0.07), nTop: 2.2, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 4 + sd }, 40); p.shadedFill(pts, P.jog, P.jogDk, s.lt, M(0.08), 0.4); p.inkRing(pts, 4.5, 5, 0.4); }
  p.ol = olS;
};
/** BODY layer: legs (standing), torso, head */
export const drawBody = (p: Pen, s: BeanSt) => {
  const olS = p.ol; p.ol = 5;
  if (s.mode === "stand") legsStand(p, s);
  torso(p, s);
  local(p, s.hc[0], s.hc[1], s.tilt, () => eaHead(p, s.head), HEAD_K);
  p.ol = olS;
};
/** THE APPLE (centre c, radius r units; k its scale, squash the soft catch) */
export const drawApple = (p: Pen, c: P2, r: number, k = 1, squash = 0) => local(p, c[0], c[1], 0, () => {
  const pts: P2[] = [];
  for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a); pts.push([x * r * (1 + 0.1 * squash), y * r * 0.94 * (1 - 0.1 * squash) - (y < 0 && Math.abs(x) < 0.25 ? r * 0.1 * (1 - Math.abs(x) * 4) : 0)]); }
  p.shadedFill(pts, P.apple, P.appleDk, -2.3, r, 0.4);
  p.ell(-r * 0.38, -r * 0.35, r * 0.22, r * 0.14, rgba(P.appleHi, 0.85), 0, 0, 360, -30);
  p.poly(pts, null, Math.max(3, r * 0.09));
  p.stroke([[0, -r * 0.88], [r * 0.08, -r * 1.22]], Math.max(3, r * 0.1), P.trunk);
  local(p, r * 0.3, -r * 1.1, 0.5, () => p.ell(0, 0, r * 0.3, r * 0.14, P.appleLeaf, Math.max(2.5, r * 0.06)));
}, k);
/** THE FOLLOW SIGN: board + pole ONE piece, scaling about the grip (the pole straight up out of the fist to the board) */
export const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const w = M(SIGN_W), h = M(SIGN_H), g = sg.grip, b = sg.board;
  local(p, g[0], g[1], 0, () => {
    const top: P2 = [0, b[1] - g[1] + h * 0.42], bot: P2 = [0, M(0.035)];
    p.g.lineCap = "butt"; p.stroke([bot, top], M(0.028) + 9, INK); p.stroke([bot, top], M(0.028), "#fff4e4"); p.g.lineCap = "round";
    p.stroke([[bot[0] - M(0.007), bot[1]], [top[0] - M(0.007), top[1]]], 3, rgba(WHITE, 0.8));
    const cx = b[0] - g[0], cy = b[1] - g[1];
    p.poly(rrect(cx - w / 2 + 6, cy - h / 2 + 8, cx + w / 2 + 6, cy + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", cx, cy, w, h, P.follow, P.followText);
  }, sg.s);
};
/** HANDS layer: sleeves, the held apple / sign, the mittens over them */
export const drawHands = (p: Pen, s: BeanSt) => {
  const olS = p.ol; p.ol = 5;
  const d = dressOf(s.age);
  sleeve(p, s.armL, d); sleeve(p, s.armR, d);
  if (s.sign) drawSign(p, s.sign);
  if (s.apple) drawApple(p, s.apple.c, s.apple.r, s.apple.k, s.apple.squash);
  const op = (A: MArm) => cl01((A.flat - 0.6) / 0.4);
  mitten(p, s.armL, SKIN_B, s.lt, 1, op(s.armL)); mitten(p, s.armR, SKIN_B, s.lt, 1, op(s.armR));
  p.ol = olS;
};
/** card-unit bbox points per layer */
export const bodyPts = (s: BeanSt): P2[] => {
  const a = M(0.5);
  return s.mode === "stand"
    ? [U(-0.32, 0), U(0.32, 0), [s.hc[0] - a, s.hc[1] - a * 0.85], [s.hc[0] + a, s.hc[1] + a * 0.6]]
    : [U(-0.3, 0.3), U(0.3, 0.3), [s.hc[0] - a, s.hc[1] - a * 0.85], [s.hc[0] + a, s.hc[1] + a * 0.6]];
};
export const lapPts = (): P2[] => [U(-0.3, -0.02), U(0.3, 0.62)];
export const handPts = (s: BeanSt): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.13), A.W[1] - M(0.13)], [A.W[0] + M(0.13), A.W[1] + M(0.13)]);
  if (s.sign) { const b = s.sign.board, g = s.sign.grip; pts.push([b[0] - M(SIGN_W / 2 + 0.08), b[1] - M(SIGN_H / 2 + 0.08)], [b[0] + M(SIGN_W / 2 + 0.08), b[1] + M(SIGN_H / 2 + 0.08)], [g[0] + M(0.1), g[1] + M(0.1)]); }
  if (s.apple) pts.push([s.apple.c[0] - s.apple.r * 2, s.apple.c[1] - s.apple.r * 2], [s.apple.c[0] + s.apple.r * 2, s.apple.c[1] + s.apple.r * 2]);
  return pts;
};
/** head-local point -> card units */
export const headPt = (s: BeanSt, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
