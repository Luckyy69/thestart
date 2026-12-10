// OWNER: agent c (cast). The supporting characters of "Floating Arm" (window cards), built on BEAN's skeleton (BEAN units, the SAME
// 3D-solved limbs: cast_tn_kit arm3 / armOnto) with THE SAME finger-level hand (cast_rl_limb rlArm -> cast_tn_hand) in their own skins +
// sleeves (the rumble FINAL crew recipe, cast_mr_chars). Every hand sits ON its grip point; open hands or fists only, never a single finger.
//   THE OPERATOR (2, 4): a tiny bean (OP_SC) in a cream lab coat + a little headset (NO letters). He is far too small for the big lever, so
//     he stands on a little wooden STEP STOOL (its own card, screen-left of the lever). 302-306 he crouches; 306-316 he LEAPS up to the OFF
//     knob (both fists ON leverKnob); 318-332 his dangling weight YANKS it over to ON; 334-342 he plants his feet back on the stool, hands still
//     ON the knob; 338-356 he cheers (his free fist pumps); 397-466 worried by the goo; 466 startle; 470-508 the vain TUG (leans back, heaves,
//     sweat). Shot 4: he HANGS off the stuck knob, feet off the floor, legs kicking slowly; the stool lies tipped over on the floor.
//   THE AUCTIONEER (6): a generic bean in a dark suit + a red bow tie behind the podium (on a hidden step: his chest shows over the podium);
//     his RIGHT fist (screen-left) round the gavel handle: raised 1056-1060, BANG on the block at 1061 (the head ON BLOCK_L), then the gavel
//     swings out toward BEAN ("sold to him!"); his LEFT open palm rests flat on the podium top.
//   THE BIDDERS (6): seated generic beans seen from BEHIND (the camera looks over the rows at the podium), muted coats; their heads turn toward
//     BEAN after the bang (a profile nose peeks out).
//   THE GIRAFFE (6): a friendly cartoon giraffe (~4 m) with a big red BOW; its BODY card stands at GIRAFFE_L (facing screen-left), its HEAD has
//     its own card that swings from up high (at the giraffe's depth) down onto BEAN's hair (at BEAN's depth, a touch nearer the lens): its
//     CHIN rests ON his hair at 1076 (cast giraffeHeadAt = the chin), chewing from 1078. The neck is drawn on the body card from the shoulders
//     to the projection of the head card's neck joint, so it always meets the head on screen.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FA_PAL, AUCTION, BRAIN, AUCT_SC, OP_SC, BIDDER_SEATS, bidderSeat, brainAt, memeAt, GIRAFFE_L, AUCT_L, BLOCK_L, leverKnob, OP_L, keys, hash2,
} from "./story";
import { CamB, cardOf, unitW, worldU, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, glow, mixP } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { F, fkey, at, sm, arm3, armOnto, ArmX, armKey, windowed, projector, Proj, BB } from "./cast_tn_kit";

const legsOf = (pelvis: P2, spread = 0.1, bend = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1), mk(1)];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string, rot = 0) => local(p, A[0], A[1] + SHOE_DY, rot, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
const HEAD_A = 0.235 * UM;
/** a generic bean head (centre 0,0; radius a): ears, skin blob, an expression, short hair */
const crewHead = (p: Pen, a: number, skin: string, hair: string, e: Expr, look: P2, lt: number, seed: number, shake = 0) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  face(p, { e, look, k: 1, shake }, a, skin, 0, { nose: mul(skin, [1.0, 0.78, 0.74]), browW: 1.2 });
  // short hair: a cap of tufts over the crown
  const cap: P2[] = [...thru([-0.98 * a, -0.18 * a], [-0.78 * a, -1.0 * a], [0.05 * a, -1.06 * a], 12), ...thru([0.05 * a, -1.06 * a], [0.84 * a, -0.92 * a], [0.98 * a, -0.2 * a], 12).slice(1),
    [0.8 * a, -0.5 * a], [0.45 * a, -0.62 * a], [0.12 * a, -0.5 * a], [-0.2 * a, -0.64 * a], [-0.55 * a, -0.55 * a], [-0.82 * a, -0.48 * a]];
  p.poly(cap, hair, 4.5);
  p.stroke(thru([-0.5 * a, -0.8 * a], [-0.2 * a, -0.95 * a], [0.2 * a, -0.92 * a], 8), 0.06 * a, rgba(WHITE, 0.25));
};
const sweatDrops = (p: Pen, a: number, k: number) => {
  if (k < 0.05) return;
  for (const [x, yy, r] of [[-1.15, -0.2, -0.6], [1.12, -0.1, 0.6]] as [number, number, number][])
    local(p, x * a, yy * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.03 * a], [0, 0.13 * a], [-0.1 * a, 0.03 * a]], "#bfe8ff", 3.4); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, 0.8 * k);
};

// ======================================================================================================================
// THE OPERATOR
// ======================================================================================================================
/** the step stool (world, local to BRAIN): its top height + the operator's standing soles on it */
export const STOOL_H = 0.25;
const STOOL_X = OP_L[0], STOOL_Z = OP_L[2];
/** (QA A1) he never hangs with the knob over his crown: he hangs DIAGONALLY beside it (his soles HANG_DX screen-left of the knob, HANG_DROP
 *  below it), the knob up + to the right of his head, a clear gap; his arms are a cartoon touch long (OP_ARM, every arm of his) so both fists
 *  reach it. Once the knob sinks low enough his feet land on the stool (the soles never go below STOOL_LAND in shot 2). */
const HANG_DX = 0.27, HANG_DROP = 0.66, STOOL_LAND = 0.28, OP_ARM = 1.3;   // (QA-B fixer2) his feet hang clear ABOVE the base (never "standing" on it)
const OPL: [number, number] = [L_UP * OP_ARM, L_FORE * OP_ARM];
const LEVER_ON_Y = leverKnob(1)[1];
type OpSt = { soles: V3; mode: "stand" | "hang" | "air"; crouch: number; lean: number; e: Expr; look: P2; cheer: number; reach: number; kick: number; sweat: number; onKnob: number; dangle?: number };
const opState = (id: number, t: number): OpSt => {
  const f = F(t), Br = brainAt(id, t), kn = at(BRAIN, ...leverKnob(Br.lever));
  const stand: V3 = at(BRAIN, STOOL_X, STOOL_H, STOOL_Z), hangAt = (k: V3): V3 => [k[0] - HANG_DX, Math.max(k[1] - HANG_DROP, BRAIN[1] + (id === 4 ? 0.14 : STOOL_LAND)), STOOL_Z + BRAIN[2]];
  const base: OpSt = { soles: stand, mode: "stand", crouch: 0, lean: 0, e: "determined", look: [0.5, -0.6], cheer: 0, reach: 0, kick: 0, sweat: 0, onKnob: 1 };
  if (id === 4) {
    // (QA-A4) he DANGLES: a slow pendulum swing about the knob (his soles swing on an arc under it, the body tilts with it) + the kicks
    const sw = 0.13 * Math.sin(((f - 779) / 44) * Math.PI * 2), dx = -0.2, dy = -0.64;
    const soles: V3 = [kn[0] + dx * Math.cos(sw) - dy * Math.sin(sw), Math.max(BRAIN[1] + 0.1, kn[1] + dx * Math.sin(sw) + dy * Math.cos(sw)), STOOL_Z + BRAIN[2]];
    return { ...base, soles, mode: "hang", e: "strain2", look: [0.5, -0.5], kick: Br.kick, sweat: 1, lean: 0.08 + sw, dangle: 1 };
  }
  if (f < 306) return { ...base, crouch: sm((f - 301) / 4), onKnob: 0, e: "determined", look: [0.8, -0.8] };
  if (f < 316) {
    // THE LEAP (QA C6: a determined reach, no "wheee"): an arc from the stool up to hang under the OFF knob (hands reach it on 314)
    const u = sm((f - 306) / 9), h = hangAt(kn), arc = Math.sin(Math.PI * u) * 0.22;
    return { ...base, soles: [lerp(stand[0], h[0], u), lerp(stand[1], h[1], u) + arc, stand[2]], mode: "air", crouch: 0.6 * (1 - sm((f - 306) / 3)), reach: sm((f - 306) / 6), onKnob: sm((f - 311) / 4), e: "determined", look: [0.8, -0.7] };
  }
  // (QA A1) his hanging weight swings the knob over + DOWN to ON (318-330); he rides it and swings his feet back onto the stool (329-338): the
  // ON knob then sits IN FRONT of him (screen-right) just above his shoulders, both fists ON it, his face clear of it
  if (f < 338) {
    // the ride: the drop shrinks as the lever comes over, so his feet land ON the stool exactly as it reaches ON (the overshoot = a squat)
    const l = sm(Math.min(1, Br.lever)), dx = lerp(HANG_DX, kn[0] - BRAIN[0] - STOOL_X, l), dy = lerp(HANG_DROP, LEVER_ON_Y - STOOL_H, l);
    const y = kn[1] - BRAIN[1] - dy, landed = y <= STOOL_H + 0.004, sq = landed ? Math.min(1, (STOOL_H - y) / 0.06) : 0;
    const soles: V3 = [kn[0] - dx, BRAIN[1] + Math.max(y, STOOL_H), STOOL_Z + BRAIN[2]];
    return { ...base, soles, mode: landed ? "stand" : "hang", e: f < 331 ? "strain" : "happy", look: f < 331 ? [0.5, -0.3] : [0.4, 0.2], kick: landed ? 0 : Math.sin((f - 316) * 0.5) * 0.6 * (1 - l), lean: landed ? 0 : 0.08 * (1 - l), crouch: 0.6 * sq };
  }
  if (f < 397) {
    const ch = sm((f - 340) / 4) * (1 - sm((f - 364) / 8));
    return { ...base, e: ch > 0.3 ? "jolly" : "proud", look: [0.6, 0.4], cheer: ch, crouch: 0.15 * ch * (0.5 + 0.5 * Math.sin((f - 340) * 0.9)) };
  }
  if (f < 466) return { ...base, e: f < 430 ? "curious" : "worry", look: [0.6, 0.5] };
  if (f < 470) return { ...base, e: "startle", look: [0.5, 0.4], crouch: -0.1 };
  // the vain TUG: he sits back + down on every heave (the knob never moves)
  return { ...base, e: Br.tug > 0.4 ? "crackSq" : "strain", look: [0.6, -0.1], lean: -0.03 - 0.06 * Br.tug, crouch: 0.15 + 0.35 * Br.tug, sweat: sm((f - 474) / 6) };
};
/** THE OPERATOR's soles (world, 2 + 4): on his step stool, in the air (the leap) or hanging under the knob */
export const operatorSolesAt = (id: number, t: number): V3 => opState(id, t).soles;
const COAT = FA_PAL.coat, COAT_DK = "#c8ccd8", OP_SKIN = "#f2c29c", OP_HAIR = "#3a2a22", OP_PANTS = "#8a6a48";
const opDraw = (p: Pen, J: Proj, s: OpSt, knobW: V3, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + s.crouch * 0.1 * UM], B = bodyPts(pelvis, s.lean);
  // legs: standing (bent by the crouch) / dangling + kicking when hanging or in the air
  let legs: [LegS, LegS];
  if (s.mode === "stand") legs = legsOf(pelvis, 0.1 + 0.03 * s.crouch, 0.2 * s.crouch);
  else legs = ([-1, 1] as const).map((sd) => {
    const k = s.kick * sd, H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]];
    const kk = s.dangle ? 2 : 1;   // (QA-A4) the shot-4 dangle: big, readable bicycle kicks
    const A: P2 = [H[0] + (sd * 0.04 + 0.12 * kk * k - 0.05) * UM, H[1] + (0.34 - 0.06 * kk * Math.abs(k) - (s.mode === "air" ? 0.08 : 0)) * UM];   // knees tucked: clearly dangling
    const [K, A2] = solveLeg(H, A, [sd * 0.2 + 0.3 * kk * k, -0.2, 1]);
    return { H, K, A: A2, foot: { kind: "none" } } as LegS;
  }) as [LegS, LegS];
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, OP_PANTS, "#5a4430"); shoe(p, Lg.A, sd, "#5a3a2a", "#2a1a12", s.mode === "stand" ? 0 : sd * 0.3); }
  p.g.save(); p.g.translate(pelvis[0], pelvis[1]); p.g.rotate(s.lean); p.g.translate(-pelvis[0], -pelvis[1]);
  const Bq = bodyPts(pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(OP_SKIN, [0.92, 0.82, 0.84]), 4.5);
  // the LAB COAT: the torso + a coat skirt flaring to mid-thigh, lapels, a breast pocket with two pens (plain caps), buttons
  const skirt: P2[] = [[tc[0] - TORSO_RX * 0.95, tc[1] + 0.05 * UM], [tc[0] + TORSO_RX * 0.95, tc[1] + 0.05 * UM], [tc[0] + TORSO_RX * 1.08, tc[1] + TORSO_RY + 0.16 * UM], [tc[0] - TORSO_RX * 1.08, tc[1] + TORSO_RY + 0.16 * UM]];
  p.poly(skirt, COAT_DK, 5);
  p.stroke([[tc[0], tc[1] + 0.05 * UM], [tc[0], tc[1] + TORSO_RY + 0.16 * UM]], 3.4, rgba(INK, 0.5));
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * 1.04, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 37 }, 60);
  p.shadedFill(tp, COAT, COAT_DK, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    p.poly([[tc[0] - 0.08 * UM, top - 10], [tc[0] + 0.08 * UM, top - 10], [tc[0], top + 0.16 * UM]], "#8ab8e8", 3.4);
    for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.02 * UM, top + 0.16 * UM], [tc[0] + sd * 0.1 * UM, top - 6], [tc[0] + sd * 0.16 * UM, top + 0.05 * UM]], mul(COAT, [0.94, 0.94, 0.96]), 3.4);
    p.stroke([[tc[0], top + 0.16 * UM], [tc[0], tc[1] + TORSO_RY]], 3.4, rgba(INK, 0.5));
    for (let i = 0; i < 3; i++) p.ell(tc[0] + 9, top + 0.22 * UM + i * 0.09 * UM, 5, 5, "#c8c8d0", 2.2);
    p.poly(rrect(tc[0] - 0.15 * UM, top + 0.17 * UM, tc[0] - 0.05 * UM, top + 0.25 * UM, 4), mul(COAT, [0.92, 0.92, 0.95]), 3);
    p.stroke([[tc[0] - 0.12 * UM, top + 0.12 * UM], [tc[0] - 0.12 * UM, top + 0.19 * UM]], 7, "#e0303a");
    p.stroke([[tc[0] - 0.085 * UM, top + 0.13 * UM], [tc[0] - 0.085 * UM, top + 0.19 * UM]], 7, "#3a6ad8");
  });
  p.poly(tp, null, 5);
  p.g.restore();
  // the arms: both fists ON the knob (grip, the fingers wrapped round it) / reaching up in the leap / the cheer
  const dress = (A: ArmX): ArmX => ({ ...A, skin: OP_SKIN, cloth: COAT, stripe: COAT_DK, sleeveK: 0.85 });
  const kc = J.w3(knobW), r = 0.05 / (OP_SC * 0.00216 * BEAN_SC);
  const onK = (sd: -1 | 1, S: P2) => armOnto(J, S, [kc[0] - 0.55 * r + sd * 0.8 * r, kc[1] + 0.25 * r], kc[2] + 2, [0, -PALM_C], 0.75 + sd * 0.25, handP("grip", sd, false), [sd, 0.6, 0.4], {}, OPL);
  const free = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + sd * 0.1 * UM, S[1] + 0.5 * UM, 0.04 * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 }, OPL);
  const upA = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + (sd * 0.1 + 0.3) * UM, S[1] - 0.48 * UM, 0.04 * UM], [sd, 0.2, 0.3], handP("open", sd, true), { ha: 0.6 + sd * 0.15 }, OPL);
  const pump = (S: P2) => arm3(J, S, [S[0] - 0.4 * UM, S[1] - 0.28 * UM, 0.05 * UM], [-1, 0.3, 0.3], handP("fist", -1, false), { ha: -0.9 }, OPL);   // (QA A1) out to the side, well clear of his ear
  const mixA = (a: ArmX, b: ArmX, u: number): ArmX => (u <= 0.001 ? a : u >= 0.999 ? b : { ...b, ...arm3(J, mixP([a.S[0], a.S[1]], [b.S[0], b.S[1]], u), [lerp(a.W3![0], b.W3![0], u), lerp(a.W3![1], b.W3![1], u), lerp(a.W3![2], b.W3![2], u)], b.pole!, u < 0.5 ? a.H : b.H, { ha: lerp(a.ha ?? 0, b.ha ?? 0, u) }, OPL) });
  let aR: ArmX, aL: ArmX;
  if (s.onKnob > 0.999) { aR = onK(-1, B.shR); aL = onK(1, B.shL); }
  else if (s.mode === "air") { aR = mixA(upA(-1, B.shR), onK(-1, B.shR), s.onKnob); aL = mixA(upA(1, B.shL), onK(1, B.shL), s.onKnob); }
  else { aR = mixA(free(-1, B.shR), upA(-1, B.shR), s.reach); aL = mixA(free(1, B.shL), upA(1, B.shL), s.reach); }
  if (s.cheer > 0.01) aR = mixA(aR, pump(B.shR), s.cheer);
  const armsOver = s.onKnob > 0.5;
  if (!armsOver) { rlArm(p, dress(aL)); rlArm(p, dress(aR)); } else rlArm(p, dress(aR));
  // the head + the HEADSET (a band, one ear cup, a little mic boom: no letters)
  const hc = rotAbout(mU(0, 1.32), pelvis, s.lean), a = HEAD_A;
  local(p, hc[0], hc[1], s.lean * 0.6, () => {
    crewHead(p, a, OP_SKIN, OP_HAIR, s.e, s.look, lt, 43);
    p.stroke(thru([-1.0 * a, -0.1 * a], [0, -1.32 * a], [1.0 * a, -0.1 * a], 14), 0.1 * a + 9, INK); p.stroke(thru([-1.0 * a, -0.1 * a], [0, -1.32 * a], [1.0 * a, -0.1 * a], 14), 0.1 * a, FA_PAL.headset);
    p.ell(1.0 * a, 0.05 * a, 0.2 * a, 0.27 * a, FA_PAL.headset, 4.5); p.ell(1.0 * a, 0.05 * a, 0.1 * a, 0.14 * a, "#5a5a7a", 0);
    p.stroke(thru([1.05 * a, 0.25 * a], [0.9 * a, 0.62 * a], [0.4 * a, 0.62 * a], 8), 9, INK); p.stroke(thru([1.05 * a, 0.25 * a], [0.9 * a, 0.62 * a], [0.4 * a, 0.62 * a], 8), 4, FA_PAL.headset);
    p.ell(0.36 * a, 0.62 * a, 0.08 * a, 0.07 * a, "#e0303a", 3);
    sweatDrops(p, a, s.sweat);
  });
  if (armsOver) rlArm(p, dress(aL));   // the NEAR arm over the head; the far one behind it (never across his face)
  p.ol = olS;
};
const rotAbout = (q: P2, c: P2, a: number): P2 => { const x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };
/** the step stool (front view, design units on its own card: the feet on 975); tipped over on its side when `down` */
const stoolDraw = (p: Pen, down: boolean) => {
  const w = 0.36 * UM, h = STOOL_H * UM, wood = "#b8743a", dk = "#7a4a22";
  if (down) {
    local(p, 300, 975 - w * 0.5, Math.PI / 2 - 0.08, () => stoolDraw2(p, w, h, wood, dk));
    return;
  }
  local(p, 300, 975 - h, 0, () => stoolDraw2(p, w, h, wood, dk));
};
const stoolDraw2 = (p: Pen, w: number, h: number, wood: string, dk: string) => {
  for (const sd of [-1, 1]) p.poly([[sd * w * 0.38, 0], [sd * w * 0.3, 0], [sd * w * 0.44, h], [sd * w * 0.52, h]].map(([x, y]) => [x, y] as P2), dk, 4.5);
  p.poly(rrect(-w * 0.4, h * 0.5, w * 0.4, h * 0.6, 3), dk, 4);
  p.poly(rrect(-w / 2, -0.035 * UM, w / 2, 0.02 * UM, 8), wood, 5);
  p.stroke([[-w * 0.4, -0.012 * UM], [w * 0.4, -0.012 * UM]], 3, rgba("#ffd8a0", 0.6));
};
const operatorCards = (P: Place[], B: CamB, id: number, t: number, C: V3, lt: number) => {
  const s = opState(id, t), Br = brainAt(id, t), kn = at(BRAIN, ...leverKnob(Br.lever));
  const K = cardOf(s.soles, BEAN_SC * OP_SC, C), J = projector(K, C);
  const key = fkey({ ...s, soles: s.soles.map((v) => Math.round(v * 400) / 400), kn: kn.map((v) => Math.round(v * 400) / 400) });
  windowed(P, B, `operator|${key}|${Math.round(lt * 10)}`, K, [-60, 120, 660, 1020], (p) => opDraw(p, J, s, kn, lt), { shadow: true, cap: 1280 });
  const So = id === 4 ? at(BRAIN, -0.36, 0, STOOL_Z + 0.22) : at(BRAIN, STOOL_X, 0, STOOL_Z + 0.02);
  windowed(P, B, `opstool|${id === 4 ? 1 : 0}`, cardOf(So, BEAN_SC, C), [100, 650, 500, 990], (p) => stoolDraw(p, id === 4), { shadow: true, cap: 800 });
};

// ======================================================================================================================
// THE AUCTIONEER
// ======================================================================================================================
/** his hidden step behind the podium (m): his chest + both arms show over the podium top */
export const AUCT_STEP = 0.36;
const SUIT = FA_PAL.suit, SUIT_DK = "#16161f", AU_SKIN = "#e8b48a", AU_HAIR = "#d8d4cc";
/** THE GAVEL: the fist (world) + the handle direction angle in the screen plane (rad, 0 = toward screen-right) + the head centre (world) */
export const gavelPose = (id: number, t: number): { fist: V3; head: V3; th: number } => {
  const M = memeAt(id, t), f = F(t), blk = at(AUCTION, BLOCK_L[0], BLOCK_L[1], BLOCK_L[2]);
  const HL = 0.27, up = M.gavelUp, out = sm((f - 1066) / 10);
  // the head sits ON the block at rest / on the bang; the raise lifts the fist + tips the head up
  const th = -0.95 * up + (f >= 1061 && f < 1066 ? -0.06 * Math.exp(-(f - 1061) / 2) : 0) + 0.55 * out;
  const fist: V3 = [blk[0] - HL + 0.02 - 0.3 * out, blk[1] + 0.085 + 0.1 * up + 0.12 * out, blk[2] - 0.08 + 0.12 * out];
  const head: V3 = [fist[0] + Math.cos(th) * HL, fist[1] - Math.sin(th) * HL, fist[2]];
  return { fist, head, th };
};
const auctDraw = (p: Pen, J: Proj, id: number, t: number, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const M = memeAt(id, t), f = F(t), pelvis = PELVIS0, B = bodyPts(pelvis, 0), tc = B.torso;
  const [lr, ll] = legsOf(pelvis, 0.1);
  for (const Lg of [ll, lr]) rlLeg(p, Lg, SUIT_DK, SUIT_DK);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(AU_SKIN, [0.92, 0.82, 0.84]), 4.5);
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * 1.06, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 47 }, 60);
  p.shadedFill(tp, SUIT, SUIT_DK, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    p.poly([[tc[0] - 0.09 * UM, top - 10], [tc[0] + 0.09 * UM, top - 10], [tc[0], top + 0.22 * UM]], WHITE, 3.4);
    for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.015 * UM, top + 0.22 * UM], [tc[0] + sd * 0.1 * UM, top - 6], [tc[0] + sd * 0.17 * UM, top + 0.1 * UM]], mul(SUIT, [1.25, 1.25, 1.3]), 3.4);
    p.poly([[tc[0] + 0.1 * UM, top + 0.17 * UM], [tc[0] + 0.15 * UM, top + 0.13 * UM], [tc[0] + 0.17 * UM, top + 0.18 * UM]], "#e0303a", 2.6);
    for (let i = 0; i < 2; i++) p.ell(tc[0] + 6, top + 0.27 * UM + i * 0.08 * UM, 5, 5, "#c8a050", 2.2);
  });
  p.poly(tp, null, 5);
  // the red BOW TIE
  local(p, B.neck[0], B.neck[1] + 0.035 * UM, 0, () => {
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.075 * UM, -0.04 * UM], [sd * 0.08 * UM, 0.04 * UM]], FA_PAL.bowTie, 4);
    p.ell(0, 0, 0.022 * UM, 0.026 * UM, mul(FA_PAL.bowTie, [0.8, 0.8, 0.8]), 3.5);
  });
  // THE GAVEL ARM (his RIGHT, screen-left): the fist ROUND the handle, the handle + head drawn under the fingers
  const G = gavelPose(id, t), fc = J.w3(G.fist), hd = J.w3(G.head);
  const hx = hd[0] - fc[0], hy = hd[1] - fc[1], ha = Math.atan2(hy, hx), hk = J.k(fc[2]), Lh = Math.hypot(hx, hy) / hk;
  const gav = (q: Pen) => {
    const y0 = -PALM_C, hw = 0.022 * UM, hh = 0.075 * UM, hr = 0.04 * UM;
    q.stroke([[-0.05 * UM, y0], [Lh, y0]], hw + 9, INK); q.stroke([[-0.05 * UM, y0], [Lh, y0]], hw, FA_PAL.gavel);
    q.poly(rrect(Lh - hr, y0 - hh, Lh + hr, y0 + hh, 10), mul(FA_PAL.gavel, [1.1, 1.0, 0.95]), 5);
    for (const sd of [-1, 1]) q.stroke([[Lh - hr, y0 + sd * hh * 0.62], [Lh + hr, y0 + sd * hh * 0.62]], 4, FA_PAL.gold);
  };
  const aR = armOnto(J, B.shR, [fc[0], fc[1]], fc[2], [0, -PALM_C], ha, handP("grip", -1, false), [-1, 0.7, 0.4], { under: gav });
  // his LEFT open palm flat on the podium top (back to the lens, fingers toward screen-left)
  const pd = J.w3(at(AUCTION, BLOCK_L[0] + 0.3, BLOCK_L[1] - 0.02, BLOCK_L[2] + 0.02));
  const aL = armOnto(J, B.shL, [pd[0], pd[1]], pd[2], [0, -PALM_C], -1.45, handP("flat", 1, false), [1, 0.7, 0.3]);
  const dress = (A: ArmX): ArmX => ({ ...A, skin: AU_SKIN, cloth: SUIT, stripe: WHITE, sleeveK: 0.9 });
  rlArm(p, dress(aL)); rlArm(p, dress(aR));
  // the head: smug -> the BANG ("SOLD!": a big open beam) -> proud
  const e: Expr = f < 1056 ? "smug" : f < 1061 ? "intent" : f < 1072 ? "laugh" : "proud";
  const hc = mU(0, 1.32), a = HEAD_A;
  local(p, hc[0], hc[1], f >= 1061 && f < 1072 ? -0.06 : 0, () => {
    crewHead(p, a, AU_SKIN, AU_HAIR, e, [-0.6, 0.2], lt, 53);
    // a posh grey moustache (generic)
    p.poly([[-0.34 * a, 0.36 * a], [-0.12 * a, 0.27 * a], [0, 0.31 * a], [0.12 * a, 0.27 * a], [0.34 * a, 0.36 * a], [0.18 * a, 0.4 * a], [0, 0.35 * a], [-0.18 * a, 0.4 * a]], "#cfcac0", 3);
  });
  void M;
  p.ol = olS;
};

// ======================================================================================================================
// THE BIDDERS (seated, seen from BEHIND)
// ======================================================================================================================
const BID_COLS = ["#5a4a6a", "#4a5a6a", "#6a4a4a", "#4a6a5a", "#6a5a3a"];
const BID_HAIR = ["#3a2a22", "#8a6a4a", "#1a1414", "#c8c0b8", "#6a3a22"];
const bidderDraw = (p: Pen, v: number, turn: number, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const col = BID_COLS[v % BID_COLS.length], hair = BID_HAIR[(v * 3) % BID_HAIR.length], skin = ["#f2c29c", "#d99a6c", "#ffd6b8", "#b87a52"][v % 4];
  const pelvis = mU(0, 0.5), B = bodyPts(pelvis, 0), tc = B.torso;
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * 1.06, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 61 + v }, 60);
  p.shadedFill(tp, col, mul(col, [0.75, 0.75, 0.8]), lt, TORSO_RX, 0.4);
  p.clip(tp, () => p.stroke([[tc[0], tc[1] - TORSO_RY], [tc[0], tc[1] + TORSO_RY]], 3, rgba(INK, 0.3)));
  p.poly(tp, null, 5);
  for (const S of [B.shR, B.shL]) p.ell(S[0], S[1] + 0.12 * UM, 0.06 * UM, 0.14 * UM, col, 4.5);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(skin, [0.85, 0.75, 0.78]), 4.5);
  // the head from BEHIND; turning toward BEAN (turn -1 = to screen-left) shows an ear, a cheek + a nose bump in profile
  const hc = mU(0, 1.26 - 0.55 + 0.5), a = HEAD_A, tn = turn;
  local(p, hc[0], hc[1], 0, () => {
    for (const sd of [-1, 1]) if (sd !== Math.sign(tn) || Math.abs(tn) < 0.3) p.ell(sd * 0.97 * a - tn * 0.25 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5);
    const hp = blobPts(0, 0, headBlob(63 + v, a, 0));
    p.poly(hp, skin, 4.5);
    if (Math.abs(tn) > 0.05) {
      const sd = Math.sign(tn), k = Math.abs(tn);
      p.ell(sd * (0.93 + 0.1 * k) * a, 0.18 * a, 0.12 * a * k, 0.1 * a, mul(skin, [0.95, 0.8, 0.8]), 3.6);
      p.dot(sd * 0.72 * a, -0.06 * a, 0.06 * a * k, INK);
    }
    // the hair covers the back of the head (a little less on the turned side)
    const hcap: P2[] = [...thru([-1.0 * a, 0.25 * a], [-0.95 * a, -0.95 * a], [0, -1.05 * a], 12), ...thru([0, -1.05 * a], [0.95 * a, -0.95 * a], [1.0 * a, 0.25 * a], 12).slice(1), ...thru([1.0 * a, 0.25 * a], [0, 0.55 * a], [-1.0 * a, 0.25 * a], 10).slice(1)]
      .map(([x, y]) => [x - tn * 0.18 * a * (1 + y / a) * 0.5, y] as P2);
    p.poly(hcap, hair, 4.5);
    p.stroke(thru([-0.5 * a, -0.7 * a], [0, -0.85 * a], [0.5 * a, -0.7 * a], 8), 0.06 * a, rgba(WHITE, 0.2));
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE GIRAFFE
// ======================================================================================================================
/** the giraffe's body is drawn this far screen-left of GIRAFFE_L (m): the podium + the auctioneer stay clear beside its rump */
const GX = -0.58;   // (QA-B11) a touch further screen-left: the auctioneer + his gavel read beside its rump
const GC = FA_PAL.giraffe, GP = FA_PAL.giraffePatch, GDK = mul(FA_PAL.giraffe, [0.78, 0.66, 0.5]);
/** the head's local frame (metres; x right, y UP) about the CHIN; the neck joint at the back of the jaw */
const NECK_J: [number, number] = [0.2, 0.12];
const patchAt = (p: Pen, x: number, y: number, r: number, seed: number) => {
  const pts: P2[] = [];
  for (let i = 0; i < 7; i++) { const an = (i / 7) * Math.PI * 2, rr = r * (0.75 + 0.45 * hash2(seed, i)); pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.85]); }
  p.poly(pts, GP, 0);
};
/** the head (card units; chin at mU(0, 0); rot = the head pitch (+ = the muzzle tips down), chew 0..1, eyes: 0 curious .. 1 content) */
const giraffeHeadDraw = (p: Pen, rot: number, chew: number, content: number, blink: number) => {
  const olS = p.ol; p.ol = 6;
  const u = UM, C0 = mU(0, 0), Q = (x: number, y: number): P2 => [x * u, -y * u];
  local(p, C0[0], C0[1], rot, () => {
    // ears + ossicones (behind the skull)
    for (const [x, y, an] of [[0.17, 0.25, -0.5], [0.24, 0.2, 0.7]] as [number, number, number][]) local(p, x * u, -y * u, an, () => { p.ell(0, -0.07 * u, 0.04 * u, 0.09 * u, GC, 4.5); p.ell(0, -0.07 * u, 0.018 * u, 0.06 * u, "#ffb0a0", 0); });
    for (const x of [0.07, 0.15]) { p.stroke([Q(x, 0.24), Q(x + 0.015, 0.36)], 0.035 * u + 9, INK); p.stroke([Q(x, 0.24), Q(x + 0.015, 0.36)], 0.035 * u, GC); p.ell(...Q(x + 0.015, 0.37), 0.03 * u, 0.028 * u, "#7a4a22", 4); }
    // the lower JAW (chewing: it slides side to side + drops a touch)
    const cj = chew * 0.015;
    p.poly([Q(-0.24 + cj, 0.06), Q(-0.18 + cj, 0.0 - cj * 0.5), Q(0.05, 0.0), Q(0.2, 0.06), Q(0.1, 0.12), Q(-0.2, 0.12)], GC, 5);
    // the skull + the long MUZZLE (facing screen-left)
    const skull: P2[] = [...thru(Q(-0.3, 0.08), Q(-0.33, 0.16), Q(-0.26, 0.22), 8), ...thru(Q(-0.26, 0.22), Q(-0.05, 0.25), Q(0.1, 0.3), 8).slice(1), ...thru(Q(0.1, 0.3), Q(0.26, 0.26), Q(0.24, 0.1), 8).slice(1), ...thru(Q(0.24, 0.1), Q(0.0, 0.05), Q(-0.3, 0.08), 8).slice(1)];
    p.poly(skull, GC, 6);
    p.clip(skull, () => { patchAt(p, 0.17 * u, -0.17 * u, 0.04 * u, 5); patchAt(p, 0.08 * u, -0.26 * u, 0.03 * u, 9); glow(p, -0.22 * u, -0.12 * u, 0.12 * u, "#fff0c8", 0.6); });
    p.poly(skull, null, 6);
    p.ell(...Q(-0.3, 0.155), 0.018 * u, 0.012 * u, "#5a3a22", 0); p.ell(...Q(-0.255, 0.18), 0.016 * u, 0.011 * u, "#5a3a22", 0);
    // the smile line (a content chewing smirk)
    p.stroke(thru(Q(-0.3, 0.07), Q(-0.24, 0.05 - cj), Q(-0.16, 0.075), 6), 4.5, INK);
    // the EYES (3/4: both on the top, toward the lens): big, lashes; curious (wide) -> content (half-lidded, looking at the lens)
    for (const [x, y, s] of [[-0.06, 0.205, 1], [0.06, 0.225, 0.9]] as [number, number, number][]) local(p, x * u, -y * u, -rot, () => {
      const r = 0.042 * u * s;
      p.ell(0, 0, r, r * 1.08, WHITE, 4.5);
      const lid = Math.max(blink, 0.42 * content);
      p.dot(-0.2 * r, 0.15 * r, r * 0.52, INK); p.dot(-0.35 * r, -0.08 * r, r * 0.17, WHITE);
      if (lid > 0.02) p.poly([[-r * 1.05, -r * 1.2], [r * 1.05, -r * 1.2], [r * 1.05, -r * 1.08 + 2.16 * r * lid], [-r * 1.05, -r * 1.08 + 2.16 * r * lid]], GC, 0);
      p.ell(0, 0, r, r * 1.08, null, 4.5);
      const ly = -r * 1.08 + 2.16 * r * lid;
      p.stroke([[-r * 1.02, ly], [r * 1.02, ly]], 5, INK);
      for (let i = 0; i < 3; i++) p.stroke([[(-0.6 + 0.6 * i) * r, ly - 1], [(-0.75 + 0.6 * i) * r - 3, ly - 0.45 * r]], 4, INK);
    });
  });
  p.ol = olS;
};
type GirS = { chin: V3; rot: number; chew: number; content: number; blink: number };
const girState = (id: number, t: number, hairTop: V3, C: V3): GirS => {
  const M = memeAt(id, t), f = F(t);
  const up: V3 = at(AUCTION, GIRAFFE_L[0] - 0.78, 3.12, GIRAFFE_L[2] + 0.05);
  const v: V3 = [C[0] - hairTop[0], C[1] - hairTop[1], C[2] - hairTop[2]], vl = Math.hypot(v[0], v[1], v[2]) || 1;
  const dn: V3 = [hairTop[0] + (v[0] / vl) * 0.14, hairTop[1] + (v[1] / vl) * 0.14 - 0.004, hairTop[2] + (v[2] / vl) * 0.14];
  const u = M.neck, arc = Math.sin(Math.PI * u) * 0.28;
  const bob = f >= 1076 ? -0.022 * Math.exp(-(f - 1076) / 2.5) * Math.cos((f - 1076) * 0.9) : 0;
  const chin: V3 = [lerp(up[0], dn[0], u), lerp(up[1], dn[1], u) + arc + bob - 0.006 * M.chew, lerp(up[2], dn[2], u)];
  const idle = f < 1066 ? 0.04 * Math.sin((f - 1054) * 0.35) : 0;
  return { chin, rot: lerp(0.32, 0.04, u) + 0.35 * Math.sin(Math.PI * u) + idle, chew: M.chew, content: sm((f - 1078) / 6), blink: f >= 1057 && f < 1060 ? 1 : 0 };
};
/** THE GIRAFFE's CHIN (world, 6): up high -> ON BEAN's hair (hairTop = the top of his drawn hair, world) at 1076 */
export const giraffeChinW = (id: number, t: number, hairTop: V3, C: V3): V3 => girState(id, t, hairTop, C).chin;
const giraffeBodyDraw = (p: Pen, NJ: P2, lt: number) => {
  const olS = p.ol; p.ol = 6;
  const u = UM, Q = (x: number, y: number): P2 => mU(x + GX, y);
  // the legs (thin, knobbly knees, dark hooves): the far pair first
  for (const [x, far] of [[-0.02, 1], [0.58, 1], [-0.16, 0], [0.44, 0]] as [number, number][]) {
    const c = far ? GDK : GC, L: P2[] = [Q(x, 1.5), Q(x + 0.01, 0.72), Q(x - 0.01, 0.07)];
    p.stroke(L, 0.075 * u + 12, INK); p.stroke(L, 0.075 * u, c);
    p.ell(...Q(x + 0.005, 0.72), 0.05 * u, 0.045 * u, c, 5);
    p.poly(rrect(Q(x - 0.055, 0.1)[0], Q(0, 0.1)[1], Q(x + 0.055, 0)[0], Q(0, 0)[1], 6), "#4a2a1a", 5);
  }
  // the tail (a little tuft)
  p.stroke(thru(Q(0.72, 1.85), Q(0.8, 1.6), Q(0.78, 1.32), 8), 10, INK); p.stroke(thru(Q(0.72, 1.85), Q(0.8, 1.6), Q(0.78, 1.32), 8), 4, GC);
  p.ell(...Q(0.78, 1.28), 0.03 * u, 0.06 * u, "#4a2a1a", 4);
  // the body (chubby, the shoulders higher than the rump)
  const body = blobPts(...Q(0.22, 1.72), { a: 0.52 * u, b: 0.3 * u, nTop: 2.2, nBot: 2.4, egg: 0.05, asym: 0, rot: -0.14, noise: 0.01, seed: 71 }, 64);
  p.shadedFill(body, GC, GDK, lt, 0.5 * u, 0.35);
  p.clip(body, () => { for (const [x, y, r, s] of [[0.0, 1.8, 0.1, 1], [0.24, 1.72, 0.12, 2], [0.48, 1.7, 0.1, 3], [0.12, 1.52, 0.09, 4], [0.38, 1.5, 0.09, 5], [0.62, 1.86, 0.08, 6]] as number[][]) patchAt(p, Q(x, y)[0], Q(x, y)[1], r * u, s); });
  p.poly(body, null, 6);
  // THE NECK: a tapered band from the shoulders to the head card's neck joint (projected onto this card)
  const N0 = Q(-0.12, 1.98), ctrl: P2 = [lerp(N0[0], NJ[0], 0.35), Math.min(N0[1], NJ[1]) - 0.75 * u];
  // (QA-A2) as the head swings down in front of the body its joint projects near the shoulders: the neck then becomes a tall ARCH (up out
  // of the shoulders, over, and DOWN into the back of the head) so the long neck always reads; blended in continuously by the screen gap e
  const gap = Math.hypot(NJ[0] - N0[0], NJ[1] - N0[1]), e = sm((1.15 * u - gap) / (0.75 * u)), AH = 0.95 * u;
  // the arch's base slides back onto the withers (a wide, round arch: its two sides never merge into one thick column)
  const N0e: P2 = [lerp(N0[0], Q(0.26, 2.03)[0], e), lerp(N0[1], Q(0.26, 2.03)[1], e)], top = Math.min(N0e[1], NJ[1]) - AH;
  const P1: P2 = [N0e[0] + 0.16 * u, top], P2_: P2 = [Math.min(NJ[0], N0e[0] - 0.4 * u) - 0.12 * u, top + 0.05 * u];
  const pts: P2[] = [];
  for (let i = 0; i <= 24; i++) {
    const s = i / 24, a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
    const q0: P2 = [a * N0[0] + b * ctrl[0] + c * NJ[0], a * N0[1] + b * ctrl[1] + c * NJ[1]];
    const m = 1 - s, c0 = m * m * m, c1 = 3 * m * m * s, c2 = 3 * m * s * s, c3 = s * s * s;
    const q1: P2 = [c0 * N0e[0] + c1 * P1[0] + c2 * P2_[0] + c3 * NJ[0], c0 * N0e[1] + c1 * P1[1] + c2 * P2_[1] + c3 * NJ[1]];
    pts.push([lerp(q0[0], q1[0], e), lerp(q0[1], q1[1], e)]);
  }
  const W0 = 0.27 * u, W1 = 0.15 * u, side: P2[] = [], other: P2[] = [];
  pts.forEach((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1, w = lerp(W0, W1, i / 24) / 2;
    side.push([q[0] - (dy / dl) * w, q[1] + (dx / dl) * w]); other.push([q[0] + (dy / dl) * w, q[1] - (dx / dl) * w]);
  });
  const neck = [...side, ...other.reverse()];
  p.poly(neck, GC, 0);
  p.clip(neck, () => { for (let i = 2; i < 24; i += 3) patchAt(p, pts[i][0] + ((i * 37) % 11 - 5) * 1.5, pts[i][1], lerp(0.075, 0.05, i / 24) * u, 20 + i); });
  p.poly(neck, null, 6);
  // the mane along the back (the "other" edge), short brown tufts
  const back = [...other].reverse();
  for (let i = 1; i < back.length - 2; i += 2) p.stroke([back[i], [back[i][0] + (back[i][0] - pts[i][0]) * 0.35, back[i][1] + (back[i][1] - pts[i][1]) * 0.35]], 7, "#8a4a1a");
  // THE BIG RED BOW at the base of the neck
  const bc = pts[3];
  local(p, bc[0], bc[1], -0.4, () => {
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.16 * u, -0.1 * u], [sd * 0.19 * u, 0.02 * u], [sd * 0.14 * u, 0.1 * u]], FA_PAL.bow, 5);
    for (const sd of [-1, 1]) p.poly([[0, 0.02 * u], [sd * 0.06 * u, 0.22 * u], [sd * 0.11 * u, 0.2 * u]], mul(FA_PAL.bow, [0.85, 0.85, 0.85]), 4.5);
    p.ell(0, 0, 0.05 * u, 0.055 * u, mul(FA_PAL.bow, [0.8, 0.8, 0.8]), 5);
    p.stroke([[-0.1 * u, -0.05 * u], [-0.06 * u, -0.07 * u]], 4, rgba(WHITE, 0.6));
  });
  p.ol = olS;
};
const giraffeCards = (P: Place[], B: CamB, id: number, t: number, C: V3, lt: number, hairTop: V3) => {
  const g = girState(id, t, hairTop, C);
  const Kh: Card = cardOf(g.chin, BEAN_SC, C);
  const nj = rotAbout(mU(NECK_J[0], NECK_J[1]), mU(0, 0), g.rot), NJw = unitW(Kh, nj);
  const Kb: Card = cardOf(at(AUCTION, ...GIRAFFE_L), BEAN_SC, C), NJ = worldU(Kb, NJw, C);
  const q = (v: number) => Math.round(v * 2) / 2;
  const bb: BB = [Math.min(mU(-0.6 + GX, 0)[0], NJ[0] - 0.45 * UM), Math.min(mU(0, 3.1)[1], NJ[1] - 0.95 * UM), Math.max(mU(1.0 + GX, 0)[0], NJ[0] + 0.25 * UM), 1000];
  windowed(P, B, `giraffeB|${q(NJ[0])}|${q(NJ[1])}|${Math.round(lt * 10)}`, Kb, bb, (p) => giraffeBodyDraw(p, NJ, lt), { shadow: true, cap: 2048 });
  const hk = fkey({ r: g.rot, c: Math.round(g.chew * 6) / 6, n: Math.round(g.content * 6) / 6, b: g.blink });
  windowed(P, B, `giraffeH|${hk}`, Kh, [mU(-0.5, 0)[0], mU(0, 0.6)[1], mU(0.5, 0)[0], mU(0, -0.25)[1]], (p) => giraffeHeadDraw(p, g.rot, g.chew, g.content, g.blink), { shadow: false, cap: 1280 });
};

// ======================================================================================================================
/** the AUCTIONEER's soles (world, 6): on his hidden step behind the podium */
export const auctSoles = (): V3 => at(AUCTION, AUCT_L[0], AUCT_L[1] + AUCT_STEP, AUCT_L[2]);
export const faChars = (P: Place[], B: CamB, id: number, t: number, C: V3, lt = -2.3, hairTop?: V3) => {
  if (id === 2 || id === 4) operatorCards(P, B, id, t, C, lt);
  if (id === 6) {
    const M = memeAt(id, t), f = F(t);
    const Ka = cardOf(auctSoles(), BEAN_SC * AUCT_SC, C), Ja = projector(Ka, C);
    const G = gavelPose(id, t);
    windowed(P, B, `auctioneer|${fkey(G)}|${f < 1056 ? 0 : f < 1061 ? 1 : f < 1072 ? 2 : 3}|${Math.round(lt * 10)}`, Ka, [-40, 120, 640, 1000], (p) => auctDraw(p, Ja, id, t, lt), { shadow: true, cap: 1280 });
    for (const [r, i] of BIDDER_SEATS) {
      const s = bidderSeat(r, i);
      if (r < 2 && s[0] < -1.0 && s[0] > -1.3) continue;   // (QA-C21) the seat on C6sold's left edge stays empty: no half-cropped face
      const v = Math.floor(hash2(r * 7 + 1, i + 11) * 20);
      const lag = (v % 4) * 1.5, turn = Math.round(sm((f - 1063 - lag) / 6) * 4) / 4 * (s[0] > -0.55 ? -1 : 1) * cl01(M.meme);
      windowed(P, B, `bidder|${v % 5}|${turn}|${Math.round(lt * 10)}`, cardOf(at(AUCTION, s[0], 0, s[2] + 0.12), BEAN_SC * 0.95, C), [60, 380, 540, 800], (p) => bidderDraw(p, v, turn, lt), { shadow: false, cap: 800 });
    }
    if (hairTop) giraffeCards(P, B, id, t, C, lt, hairTop);
  }
};
void keys; void OP_L; void BRAIN; void armKey;
