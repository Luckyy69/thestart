// OWNER: agent c (cast). BEAN (on his drum stool at THE STALL) + PAL (the vendor BEHIND THE STALL) for "Lemon" (every shot): each ONE
// character drawn on THREE camera-exact layers of the same card (the plane z = story seatAt(who, id)[2], yaw 0; card units = world metres x UM
// about MARKET: x = 300 + wx * UM, y = 975 - wy * UM, so every drawn point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's coral shirt / PAL's teal shirt + cream APRON), the head (rlHead: BEAN = messy brown hair + his
//                                 red cartoon nose; PAL = CURLY GINGER hair), the face (one feeling per line: story beanMoodAt / palMoodAt;
//                                 THE SOUR FACE = sourAt: eyes squeezed shut as happy arcs, cheeks sucked in, a tiny CLOSED squiggle-knot mouth,
//                                 the shiver + the head shrink / pop), THE DROOL-DROP (droolAt: ONE round drop + a glint at the mouth corner,
//                                 screen-right: never a stream / string), sweat
//   LAP   (nearer by LAP_DZ)      the trousers on the drum stool (PAL's is hidden behind THE STALL counter)
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (no thumb, no fingers) + THE LEMON (lemonAt: whole between
//                                 both mittens at chest height (rise), the two HALVES one per mitten (open; the RIGHT half (screen-left) lifted
//                                 to just under the chin for the bite = lift: NEVER over the mouth), the bite-notch, the dotted-outline FLICKER,
//                                 gone (EMPTY OPEN palms: stare / pat / peek under THE CRATE), THE HOLOGRAM lemon floating over his palms)
// SEAT RULES: upright, hands at CHEST height and above (clamped: CHEST_MIN above the hip), mittens only (open four-lobe palms / round fists:
// never a lone digit), arms short + bent + sleeved, never across a face, never at the belly; every transition LIFTED (mixArm). MIND-BLOWN:
// open palms BESIDE the head at shoulder height (outside the cheeks, never touching). NEVER a hand at the nose, the mouth or the eye.
// LEAD PLACEHOLDER (the eyetwitch seated kit re-pointed). agent c BUILDS + tunes: the hook's rising lemon + the wide eyes, the shine, the cut
// halves, the bite + THE SOUR FACE (the comedy core), the knowing look, the flicker, the startled poof + look up, the empty palms / the pat /
// the peek, the dreamy drool, the hologram, MIND-BLOWN, the embarrassed blush, the grin + THE GULP, PAL's watch / deadpan head-shake / smirk,
// THE LOOP (the lemon springs back = frame 0).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, LM_PAL, MARKET, FPS, LEMON_R, LEMON_RY, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, lemonAt, sourAt, droolAt,
  shakeAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = LM_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** a character's card for shot id (MARKET origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [MARKET[0], MARKET[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the lap on the stool, the hands in front of the chest */
export const LAP_DZ = 0.18, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (MARKET-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y for BEAN's hip HIP_Y): chest height; YO = the drawn character's hip offset (PAL stands higher) */
const CHEST_MIN = 0.86;
let YO = 0, CHEST_PAL = 0;

// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
const MW = M(0.04), ML = M(0.05), MC = M(0.048);
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  const [E, W] = solveArm(S3, Wt, pole);
  return { S3, E3: E, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands on card point Pc at depth z (m toward the lens), mitten angle a; never below chest height */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0): MArm => {
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + YO - CHEST_PAL)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
const nrm = (v: V3u): V3u => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const FWD = 0.6;
/** blend two arm poses (IK re-solved, the mitten angle on the SHORTEST path, the transit LIFTED, the elbow swinging toward the lens) */
const mixArm = (J: Proj, a: MArm, b: MArm, u: number, lift = 0.03): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u) * UM, S = mix3u(a.S3, b.S3, u);
  const ea = nrm([a.E3[0] - a.S3[0], a.E3[1] - a.S3[1], a.E3[2] - a.S3[2]]), eb = nrm([b.E3[0] - b.S3[0], b.E3[1] - b.S3[1], b.E3[2] - b.S3[2]]);
  const pl = mix3u(ea, eb, u), fz = FWD * Math.sin(Math.PI * u);
  return solve(J, S, [W[0], W[1] - up, W[2]], [pl[0], pl[1], pl[2] + fz], lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, u));
};

// ---------------- THE LEMON (held item) ----------------
/** THE LEMON as drawn (card units): c = the whole lemon's centre / the halves' midpoint / the hologram centre, cR / cL = the two halves (on the
 *  mittens), k = depth scale, s = the pop scale (show), open / notch / flicker / holo / shine = story lemonAt */
export type Lem = { c: P2; cR: P2; cL: P2; k: number; s: number; open: number; notch: number; flicker: number; holo: number; shine: number; hk: number } | null;
/** the lemon is drawn LEMON_DRAW x its contract size (a readable cartoon lemon at phone size) */
export const LEMON_DRAW = 1.35;

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "grin"; k: number } | { kind: "knot"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
const dWavy = (u: number) => 6 + 3 * Math.sin(u * 5);


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  drool: number; glint: number; armR: MArm; armL: MArm; lemon: Lem; sour: number; shiv: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), So = sourAt(t), L = lemonAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  let phi = 0;
  const seat = seatAt(who, id);
  YO = seat[1] + 0.06 - HIP_Y; CHEST_PAL = bean ? 0 : 0.05;
  const hip: P2 = [seat[0] - MARKET[0], HIP_Y + YO + br * 0.4];
  /** a card point at world x, at height y ABOVE BEAN's hip line (shifted by YO for PAL) */
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  h.noNostrils = true;
  // default look: BEAN at his lemon (down, a little screen-right), PAL at BEAN (screen-left)
  const lk0: P2 = bean ? [0.1, 0.45] : [-0.55, 0.15];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0, hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  let drool = 0, glint = 0;
  if (bean) {
    if (Bm.wide > 0.001) { const k = Bm.wide; wide = Math.max(wide, 0.8 * k); setEyes({ look: [0.05, 0.55] }, k); setBrows([-10, -4], k); mouth = curve(8, dWavy); blink = 0; }
    if (Bm.wow > 0.001) { const k = Bm.wow; setEyes({ bot: 0.16, wide: 0.6, look: [0.05, 0.5] }, k); browUp = Math.max(browUp, 12 * k); blush = lerp(blush, 0.6, k); mouth = k > 0.4 ? { kind: "grin", k: 0.6 * k } : curve(14, dSmile); }
    if (Bm.eager > 0.001) { const k = Bm.eager; setEyes({ lid: 0.95, bot: 0.12 }, k); setBrows([-4, -2], k); mouth = curve(12, dSmile); blink = 0; }
    if (Bm.chew > 0.001) { const k = Bm.chew; blush = lerp(blush, 0.7, k); mouth = curve(10 + 3 * k * Math.abs(cycSin(f, 8)), dWavy); setEyes({ lid: 0.6 }, k); }
    // THE SOUR FACE: eyes squeezed shut as happy arcs, cheeks sucked in, a tiny CLOSED squiggle-knot mouth, brows scrunched, the shiver
    if (Bm.sour > 0.001) { const k = Bm.sour; setEyes({ lid: 0.6 * k, bot: 0.2 }, k); setBrows([14, 4], k); if (k > 0.3) mouth = { kind: "knot", k }; blush = lerp(blush, 1, k); blink = 0; }
    hs = So.headSc; headDx += 0.014 * So.shiver * So.jit; tilt += 0.035 * So.shiver * So.jit;
    if (Bm.feel > 0.001) { const k = Bm.feel; setEyes({ lid: 0.3, bot: 0.15 }, k); browUp = Math.max(browUp, 14 * k); mouth = curve(12, dSmile); }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0.05, wide: 0.5, look: [-0.8, -0.2] }, k); setBrows([-7, -1], k); browUp = 8 * k; }
    if (Bm.sus > 0.001) { const k = Bm.sus; setEyes({ lid: 0.45, bot: 0.2, look: [0.1, 0.75] }, k); setBrows([6, -2], k); mouth = curve(8, dFlat); }
    if (Bm.startled > 0.001) { const k = Bm.startled; wide = Math.max(wide, k); setBrows([-14, -8], k); mouth = curve(7, dWavy); headDy -= 0.01 * k; blink = 0; }
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.6, look: [0.3, -0.85] }, k); setBrows([-11, -5], k); wide = Math.max(wide, 0.7 * k); headDy -= 0.015 * k; tilt += 0.05 * k; blink = 0; }
    if (Bm.stare > 0.001) { const k = Bm.stare; setEyes({ lid: 0.05, wide: 0.55, look: [0, 0.85] }, k); setBrows([-2, 2], k); browUp = Math.max(browUp, 18 * k); mouth = curve(8, dWavy); }
    if (Bm.pat > 0.001) { const k = Bm.pat; setEyes({ look: [0, 0.8] }, k); sweat = Math.max(sweat, 0.4 * k); }
    if (Bm.under > 0.001) { const k = Bm.under; setEyes({ look: [-0.85, 0.85], wide: 0.5 }, k); setBrows([-6, -2], k); headDx -= 0.07 * k; headDy -= 0.045 * k; tilt -= 0.24 * k; }
    if (Bm.dreamy > 0.001) { const k = Bm.dreamy; setEyes({ lid: 0.55, look: [-0.2, -0.6] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(12, dSmile); blush = lerp(blush, 0.7, k); }
    if (Bm.amazed > 0.001) { const k = Bm.amazed; wide = Math.max(wide, 0.9 * k); setEyes({ look: [0, 0.6] }, k); setBrows([-12, -6], k); mouth = { kind: "grin", k: 0.5 * k }; blink = 0; }
    if (Bm.mindblown > 0.001) { const k = Bm.mindblown; wide = Math.max(wide, k); setBrows([-16, -8], k); mouth = curve(7, dWavy); headDy -= 0.01 * k; blink = 0; }
    if (Bm.embarrassed > 0.001) { const k = Bm.embarrassed; setEyes({ lid: 0.2, bot: 0.15, look: [0.85, 0.1] }, k); blush = lerp(blush, 1, k); mouth = curve(10, dWavy); sweat = Math.max(sweat, 0.5 * k); tilt -= 0.05 * k; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.grin > 0.001) { const g = Bm.grin; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.6, g); mouth = g > 0.4 ? { kind: "grin", k: 0.6 * g } : curve(14, dSmile); }
    if (Bm.gulp > 0.001) { const k = Bm.gulp; setEyes({ lid: 0.95, bot: 0.15 }, k); mouth = { kind: "grin", k: 0.7 * k }; hs *= 1 - 0.05 * k; headDy -= 0.01 * k; blink = 0; }
    const D = droolAt(t); drool = D.k; glint = D.glint;
  } else {
    // PAL behind THE STALL: the friendly watch (default), the look up at the bulbs, the DEADPAN slow head-shake, the small smirk
    if (Pm.lookUp > 0.001) { const k = Pm.lookUp; setEyes({ lid: 0, wide: 0.55, look: [-0.2, -0.85] }, k); setBrows([-10, -4], k); wide = Math.max(wide, 0.65 * k); headDy -= 0.012 * k; blink = 0; }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1, look: [-0.4, 0.2] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); tilt += shakeAt(t).ang; headDx += 0.08 * shakeAt(t).ang; }
    if (Pm.smirk > 0.001) { const k = Pm.smirk; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  const PR: V3u = [-0.4, 0.85, 0.3], PL: V3u = [0.4, 0.85, 0.3];
  // FREE REST: ONE merged clasp at MID-CHEST (well under the chin): the two smooth round mittens side by side, tips inward
  // (PAL: lower, just above the counter top, the hands only a little forward so the sleeves hang DOWN from the shoulders into the clasp)
  const ry0 = bean ? 0.9 : 0.895, rz = bean ? 0.24 : 0.2, rdx = 0.026;
  const PRr: V3u = bean ? PR : [-0.5, 1, 0.15], PLr: V3u = bean ? PL : [0.5, 1, 0.15];
  const restR = armTo(J, SR, Uy(hip[0] - rdx, ry0), rz, 1.5, PRr), restL = armTo(J, SL, Uy(hip[0] + rdx, ry0), rz + 0.01, -1.5, PLr);
  let armR = restR, armL = restL;
  let lemon: Lem = null;
  if (bean) {
    const z = 0.2, kk = J.k(M(z)), rx = M(LEMON_R * LEMON_DRAW) * kk;
    const BP: V3u = [0.42, 0.8, 0.35], BPR: V3u = [-0.42, 0.8, 0.35];
    // (a) the WHOLE lemon between both mittens at chest height (rise lifts it toward the upper chest)
    const c0 = Uy(hip[0] + 0.01, 0.9 + 0.1 * sm(L.rise));
    const holdR = armTo(J, SR, [c0[0] - rx - M(0.012), c0[1]], z + 0.01, 0.75, BPR), holdL = armTo(J, SL, [c0[0] + rx + M(0.012), c0[1]], z + 0.01, -0.75, BP);
    // (b) the two HALVES, one cradled on each open-ish mitten; lift raises the RIGHT (screen-left) half to just under the chin, to the side
    // (shot 2's close-up: the halves lower + wider apart, the bite half lifted only to the SIDE of the chin, never over the mouth)
    const lu = sm(L.lift), c2 = id === 2, hx = c2 ? 0.2 : 0.16, hy = c2 ? 0.87 : 0.9, ly = c2 ? 0.07 : 0.12, lx = c2 ? -0.02 : 0.05;
    const hR = armTo(J, SR, Uy(hip[0] - hx + lx * lu, hy + ly * lu), z, 0.35, [-0.6, 0.75, 0.3], 0);
    const hL = armTo(J, SL, Uy(hip[0] + hx, hy), z, -0.35, [0.6, 0.75, 0.3], 0);
    // (c) EMPTY OPEN palms at chest height (stare / pat: a little bob / the hologram floats over them)
    // (palms open to the lens, tipped OUTWARD: the "where did it go?" shrug at chest height, never raised; the pat bobs them a little)
    const pb = 0.022 * Math.abs(cycSin(f, 4)) * Bm.pat;
    const eR = armTo(J, SR, Uy(hip[0] - 0.17, 0.86 + pb), z, -0.62, [-0.6, 0.75, 0.3], 1), eL = armTo(J, SL, Uy(hip[0] + 0.17, 0.86 + pb), z, 0.62, [0.6, 0.75, 0.3], 1);
    // (d) MIND-BLOWN: open palms BESIDE the head at shoulder height (outside the cheeks, never touching the head)
    const mR = armTo(J, SR, Uy(hip[0] - 0.34, 1.04), 0.18, -0.7, [-0.75, 0.75, 0.25], 1), mL = armTo(J, SL, Uy(hip[0] + 0.34, 1.04), 0.18, 0.7, [0.75, 0.75, 0.25], 1);
    if (L.mode === "held" || L.mode === "cut" || L.mode === "bitten") {
      const ou = sm(L.open);
      armR = mixArm(J, holdR, hR, ou); armL = mixArm(J, holdL, hL, ou);
      // THE LOOP: the resting clasp opens round the whole lemon again as it springs back (628-636 ->)
      if (f >= 553) { const u = sm(cl01((f - 628) / 8)); armR = mixArm(J, restR, armR, u); armL = mixArm(J, restL, armL, u); }
    } else if (id === 5) {
      // THE ASK: the mittens rest in ONE merged clasp at mid-chest (calm, nothing raised), opening for the lemon at 628 (above)
      armR = restR; armL = restL;
      if (f < 562) { const u = sm(cl01((f - 553) / 9)); armR = mixArm(J, eR, restR, u); armL = mixArm(J, eL, restL, u); }
    } else {
      armR = eR; armL = eL;
      // THE POOF (359-366): the cradling mittens open out into the empty palms UNDER the cloud (never a snap)
      if (id === 3) { const u = sm(cl01((f - 359) / 7)); armR = mixArm(J, hR, eR, u); armL = mixArm(J, hL, eL, u); }
      const mk = sm(Bm.mindblown);
      if (mk > 0) { armR = mixArm(J, armR, mR, mk, 0.02); armL = mixArm(J, armL, mL, mk, 0.02); }
    }
    const pR = palmOf(armR), pL = palmOf(armL), ry = M(LEMON_RY * LEMON_DRAW) * kk * (id === 2 ? 0.8 : 1);
    const cR: P2 = [pR[0], pR[1] - ry * 0.75], cL: P2 = [pL[0], pL[1] - ry * 0.75];
    const ou = sm(L.open), mid: P2 = [(cR[0] + cL[0]) / 2, (cR[1] + cL[1]) / 2];
    // (the hologram floats over the EMPTY-palm spot at chest height and STAYS there while the palms go up for MIND-BLOWN: never at the face)
    const eRp = palmOf(eR), eLp = palmOf(eL);
    const c: P2 = L.holo > 0.001 ? [(eRp[0] + eLp[0]) / 2, (eRp[1] + eLp[1]) / 2 - M(0.03) * kk] : ou > 0.5 ? mid : c0;
    if (L.show > 0.01 || L.holo > 0.01) lemon = { c, cR, cL, k: kk, s: L.show, open: L.open, notch: L.notch, flicker: L.flicker, holo: L.holo, shine: L.shine, hk: id === 2 ? 0.8 : 1 };
  } else {
    // PAL's mittens rest clasped at his chest above the counter top (never below it)
    armR = restR; armL = restL;
  }
  return { who, id, f, lt, hip, phi, hc, tilt, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, drool, glint, armR, armL, lemon, sour: bean ? Bm.sour : 0, shiv: bean ? So.shiver * So.jit : 0 };
};


/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id), C), lt);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
/** THE SOUR FACE extras (head-local): eyes SQUEEZED shut as tight happy arcs tilted in (+ crinkle lines at the outer corners) and SUCKED-IN
 *  cheeks ") (" framing the knot mouth (the mouth itself = the "knot" Mouth) */
const sourFace = (p: Pen, s: Sit) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    local(p, sd * (EYE_X - 2), EYE_Y + 4, sd * 0.32, () => {
      p.stroke(thru([-21, 7], [0, -11], [21, 7], 12), 8.5);
      for (const [a, l] of [[-0.45, 13], [0.15, 14], [0.7, 12]] as [number, number][]) {
        const x0 = sd * 27, y0 = 3, dx = sd * Math.cos(a), dy = Math.sin(a);
        p.stroke([[x0 + dx * 3, y0 + dy * 3], [x0 + dx * (3 + l), y0 + dy * (3 + l)]], 4.5);
      }
    });
    // the sucked-in cheek: a hollow ") (" line beside the mouth, bowing in toward it
    const cx = sd * 0.47 * B_A;
    p.stroke(thru([cx, MY - 20], [cx - sd * 9, MY + 2], [cx, MY + 22], 10), 5.5);
  }
  void s;
};
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (m.kind === "curve") { p.stroke(m.pts, 6.5); return; }
  if (m.kind === "knot") {
    // a tiny CLOSED knot of a mouth: a tight little squiggle + four pucker creases round it (never open, nothing inside)
    const y = MY + 6, w = 9, pts: P2[] = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([-w + 2 * w * u, y + 3.5 * Math.sin(u * Math.PI * 3)]); }
    p.stroke(pts, 6);
    for (const [x, y0, x1, y1] of [[-6, -9, -8, -15], [6, -9, 8, -15], [-6, 10, -8, 16], [6, 10, 8, 16]]) p.stroke([[x, y + y0], [x1, y + y1]], 3.5);
    return;
  }
  // a CLOSED happy grin: a wide deep smile curve (never an open mouth showing inside)
  const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
  p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : [P.palShirt, P.palShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved top (BEAN: a chunky knit sweater with a ribbed neck) */
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), c = bodyU(s.hip, s.phi, 0, 0.25 + s.br * 0.3), RX = M(0.205), RY = M(0.27);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    if (s.who === "bean") p.clip(pts, () => { for (let i = -4; i <= 4; i++) p.stroke([[i * M(0.045), -RY], [i * M(0.045), RY]], 3, rgba(c1, 0.35)); });
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
  // PAL's cream APRON bib (plain: no logo, no text)
  if (s.who === "pal") { const a = bodyU(s.hip, s.phi, 0, 0.3); local(p, a[0], a[1], -s.phi, () => p.poly(rrect(-M(0.11), -M(0.15), M(0.11), M(0.2), 18), P.apron, 4)); }
  if (s.who === "bean") { const cl = bodyU(s.hip, s.phi, 0, 0.5); p.poly(rrect(cl[0] - M(0.08), cl[1] - M(0.02), cl[0] + M(0.08), cl[1] + M(0.025), 12), P.collar, 4.5); }
};
/** the lap: ONE wide soft trouser mass on the drum stool (nothing tall, thin or knob-like at the hips) */
const lap = (p: Pen, s: Sit) => {
  const tr = s.who === "bean" ? P.shorts : P.palShorts;
  const hx = s.hip[0], sdk = s.who === "bean" ? P.shortsDk : "#2a2a3a", yo = s.hip[1] - HIP_Y, U = (x: number, y: number) => U0(x, y + yo);
  const pts: P2[] = thru(U(hx - 0.16, 0.6), U(hx - 0.215, 0.52), U(hx - 0.2, 0.45), 10)
    .concat(thru(U(hx - 0.19, 0.43), U(hx, 0.445), U(hx + 0.19, 0.43), 12))
    .concat(thru(U(hx + 0.2, 0.45), U(hx + 0.215, 0.52), U(hx + 0.16, 0.6), 10));
  p.shadedFill(pts, tr, sdk, s.lt, M(0.2), 0.35); p.inkRing(pts, 5, 6, 0.4);
};
const SLV_W = M(0.09);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const path = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
  const k = (A.hk + 1) / 2;
  p.stroke(path, SLV_W * k + 10, INK); p.stroke(path, SLV_W * k, c0);
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), SLV_W * 0.26, rgba(c1, 0.4));
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]], cw = SLV_W * A.hk * 0.56;
  const c: P2 = [W[0] - u[0] * M(0.035) * A.hk, W[1] - u[1] * M(0.035) * A.hk];
  p.poly([[c[0] + n[0] * cw, c[1] + n[1] * cw], [W[0] + n[0] * cw, W[1] + n[1] * cw], [W[0] - n[0] * cw, W[1] - n[1] * cw], [c[0] - n[0] * cw, c[1] - n[1] * cw]], P.cuff, 4);
};
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 4.5 * f, lob = l * 0.34 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 2.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  const dips: P2[] = [-0.5, 0, 0.5].map((ux) => [ux * w, cy - l * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex) + lob]);
  return { pts, w, l, cy, dips };
};
/** draw one mitten (open palm / fist) at card point W, angle a, scale k (cast_et_barista uses it too: ONE mitten design) */
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, SKIN_B, "#e8a888", -2.3, S.w, 0.35);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);
      for (const d of S.dips) p.stroke([[d[0], d[1] + 2], [d[0] * 0.94, d[1] + S.l * 0.22]], 3.2, rgba("#b8705e", 0.7));
    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm) => drawMitt(p, A.W, A.a, A.hk, A.flat);
/** a soft DOT EYE (head-local, centred on the eye): lid 0 open .. 1 shut, look shifts the dot, bot a small lower squint */
const dotEye = (p: Pen, e: E1, gloss: number, r0 = 15) => {
  const lid = cl01(e.lid), rx = r0 + 3 * cl01(e.wide ?? 0), ry = r0 * 1.33 + 3 * cl01(e.wide ?? 0), lk = e.look ?? [0, 0];
  const cx = lk[0] * 7, cy = 2 + lk[1] * 6;
  if (lid > 0.88) { p.g.lineCap = "round"; p.stroke(thru([cx - rx - 3, cy - 1], [cx, cy + 7], [cx + rx + 3, cy - 1], 10), 6.5); return; }
  const yl = cy - ry + 2 * ry * lid * 0.9, yb = cy + ry - 2 * ry * cl01(e.bot ?? 0) * 0.35;
  const pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([cx + rx * Math.cos(a), Math.min(yb, Math.max(yl, cy + ry * Math.sin(a)))]); }
  p.poly(pts, "#2a1a20", 0);
  const k = gloss * cl01(1 - lid * 1.4);
  if (k > 0.02) alpha(p, k, () => { p.clip(pts, () => { p.dot(cx - 5, cy - 7, 5.5, rgba(WHITE, 0.95)); p.dot(cx + 5, cy + 7, 2.6, rgba(WHITE, 0.85)); }); });
  if (lid > 0.04) { const w = rx * Math.sqrt(Math.max(0, 1 - ((yl - cy) / ry) ** 2)) + 4; p.g.lineCap = "round"; p.stroke([[cx - w, yl], [cx + w, yl]], 6); }
};
/** cute WIDE eye (head-local): a big round WHITE (ink ring) + a dark round pupil + two shines (the alarm / the frantic) */
export const wideEye = (p: Pen, look: P2, k: number, lid = 0, r0 = 21, pr0 = 9.5) => {
  const rx = r0 * (1 + 0.15 * k), ry = rx * 1.12, cx = look[0] * 4, cy = look[1] * 4;
  p.ell(cx, cy, rx, ry, P.eyeWhite, 4.5);
  const pr = pr0, px = cx + look[0] * rx * 0.35, py = cy + look[1] * ry * 0.35;
  p.dot(px, py, pr, P.pupil); p.dot(px - pr * 0.4, py - pr * 0.45, pr * 0.42, rgba(WHITE, 0.95)); p.dot(px + pr * 0.35, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.8));
  if (lid > 0.04) { const yl = cy - ry + 2 * ry * cl01(lid) * 0.9; p.clip(rrect(cx - rx - 2, cy - ry - 6, cx + rx + 2, yl, 4), () => p.ell(cx, cy, rx + 1, ry + 1, SKIN_B, 0)); p.g.lineCap = "round"; p.stroke([[cx - rx, yl], [cx + rx, yl]], 5); }
};
/** cute light-blue SWEAT TEARDROPS on the forehead (1-3 by amount; head-local) */
export const sweatDrops = (p: Pen, amt: number, top = -0.5 * B_A) => {
  const n = amt > 0.85 ? 3 : amt > 0.45 ? 2 : amt > 0.05 ? 1 : 0;
  const at: P2[] = [[-0.42 * B_A, top], [0.5 * B_A, top + 10], [-0.12 * B_A, top - 14]];
  for (let i = 0; i < n; i++) {
    const [x, y] = at[i], r = 9;
    const pts: P2[] = [];
    for (let j = 0; j <= 24; j++) { const a = (j / 24) * Math.PI * 2; const pull = Math.max(0, -Math.sin(a)); pts.push([x + r * Math.cos(a) * (1 - 0.75 * pull), y + r * Math.sin(a) - pull * r * 0.9]); }
    p.poly(pts, P.sweat, 3.5); p.dot(x - 3, y - 1, 2.6, P.sweatHi);
  }
};
/** BODY layer: the torso + the head + the face (+ PAL's ginger curls + apron bib, sweat, THE DROOL-DROP) */
export const drawSitBody = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const wk = sm(s.wide), sq = sm(cl01((s.sour - 0.3) / 0.35));
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, sd * EYE_X, EYE_Y, 0, () => alpha(p, 1 - sq, () => {
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
      }));
    }
    if (sq > 0.01) alpha(p, sq, () => sourFace(p, s));
    // the BROWS: brows = [inner, outer] offsets (negative = up), browUp lifts the screen-right brow
    {
      const wd = cl01(s.eyes[0].wide ?? 0), topDot = EYE_Y + 2 - (20 + 3 * wd), topWide = EYE_Y - 21 * 1.12, by = lerp(topDot, topWide, wk) - 13;
      for (const sd of [-1, 1] as (-1 | 1)[]) {
        const b = s.brows, up = sd > 0 ? s.browUp : 0, a: P2 = [sd * (EYE_X - 19), by + b[0] - up], c: P2 = [sd * (EYE_X + 22), by + b[1] + 3 - up], m: P2 = [sd * (EYE_X + 1), (a[1] + c[1]) / 2 - 4];
        const pts = thru(a, m, c, 10);
        p.g.lineCap = "round"; p.stroke(pts, 8.5 + 6, s.who === "bean" ? "#9a6a48" : rgba(SKIN_B, 0.9)); p.stroke(pts, 8.5);
      }
    }
    drawMouth(p, s.mouth);
    sweatDrops(p, s.sweat);
    if (s.drool > 0.02) droolDrop(p, s.drool, s.glint);
  }, HEAD_K * s.hs);
  p.ol = olS;
};
export const drawSitLap = (p: Pen, s: Sit) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** THE DROOL-DROP (head-local): ONE round teardrop at the mouth corner (screen-right), k = its size, glint = a tiny sparkle ping. Never a
 *  stream, never a string, never inside the mouth. */
const DROOL_H: P2 = [0.36 * B_A, MY + 10];
const droolDrop = (p: Pen, k: number, gl: number) => {
  const r = 8.5 * cl01(k), x = DROOL_H[0], y = DROOL_H[1] + r * 0.9, pts: P2[] = [];
  for (let j = 0; j <= 24; j++) { const a = (j / 24) * Math.PI * 2, pull = Math.max(0, -Math.sin(a)); pts.push([x + r * Math.cos(a) * (1 - 0.75 * pull), y + r * Math.sin(a) - pull * r * 0.9]); }
  p.poly(pts, P.drool, 3);
  p.dot(x - r * 0.3, y - r * 0.15, Math.max(1, r * 0.3), P.droolHi);
  if (gl > 0.03) alpha(p, cl01(gl), () => { p.g.lineCap = "round"; const R = 8 + 6 * gl; p.stroke([[x + 12, y - 10 - R], [x + 12, y - 10 + R]], 3, WHITE); p.stroke([[x + 12 - R, y - 10], [x + 12 + R, y - 10]], 3, WHITE); });
};
/** a lemon-shaped outline (local, centred): a fat oval with two little round tips */
const lemonPts = (rx: number, ry: number, n = 56): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), tip = Math.pow(Math.abs(c), 12) * 0.16; pts.push([c * rx * (1 + tip), s * ry * (1 - 0.5 * tip)]); }
  return pts;
};
/** the WHOLE lemon (local): peel, shade, a little leaf on top, the shine SWEEP (shine 0..1 a soft white band crossing the peel) */
const wholeLemon = (p: Pen, rx: number, ry: number, shine: number) => {
  const pts = lemonPts(rx, ry);
  p.shadedFill(pts, P.lemon, P.lemonDk, -2.3, rx, 0.4);
  p.ell(-rx * 0.38, -ry * 0.42, rx * 0.22, ry * 0.13, rgba(P.lemonHi, 0.9), 0);
  if (shine > 0.01 && shine < 0.99) p.clip(pts, () => { const x = -rx * 1.4 + 2.8 * rx * shine; p.poly([[x - 10, -ry * 1.2], [x + 14, -ry * 1.2], [x + 2, ry * 1.2], [x - 22, ry * 1.2]], rgba(WHITE, 0.75), 0); });
  p.inkRing(pts, 4.5, 5, 0.4);
  local(p, rx * 0.15, -ry * 0.98, 0.5, () => p.ell(0, -9, 9, 16, P.leaf, 3.5));
};
/** one HALF (local): the round cut face toward the lens (peel rim, pith, 8 segment wedges); notch = a round BITE-NOTCH out of its top-left */
const halfLemon = (p: Pen, r: number, notch: number) => {
  const nc: P2 = [-r * 0.55, -r * 0.75], nr = r * 0.48, pts: P2[] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2; let q: P2 = [Math.cos(a) * r, Math.sin(a) * r];
    if (notch > 0.5) { const dx = q[0] - nc[0], dy = q[1] - nc[1], d = Math.hypot(dx, dy); if (d < nr) q = [nc[0] + (dx / (d || 1)) * nr, nc[1] + (dy / (d || 1)) * nr]; }
    pts.push(q);
  }
  p.poly(pts, P.lemon, 4.5);
  p.clip(pts, () => {
    p.ell(0, 0, r * 0.86, r * 0.86, P.pith, 0);
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2 + 0.06, a1 = ((i + 1) / 8) * Math.PI * 2 - 0.06, R = r * 0.76, w: P2[] = [[0, 0]];
      for (let j = 0; j <= 6; j++) { const a = a0 + (a1 - a0) * (j / 6); w.push([Math.cos(a) * R, Math.sin(a) * R]); }
      p.poly(w, P.seg, 0);
    }
    p.dot(0, 0, r * 0.08, P.pith);
    p.ell(-r * 0.35, -r * 0.4, r * 0.2, r * 0.1, rgba(WHITE, 0.6), 0);
  });
};
/** a DOTTED outline (the phantom flicker / the hologram's edge) */
const dotted = (p: Pen, pts: P2[], col: string, lw: number) => { p.g.lineCap = "round"; for (let i = 0; i < pts.length; i += 4) p.stroke([pts[i], pts[(i + 1) % pts.length]], lw, col); };
/** THE LEMON (HANDS layer, under the mittens) */
const drawLemon = (p: Pen, L: NonNullable<Lem>) => {
  const rx = M(LEMON_R * LEMON_DRAW), ry = M(LEMON_RY * LEMON_DRAW), solid = 1 - cl01(L.flicker);
  if (L.s > 0.01) {
    if (L.open < 0.5) {
      const sc = L.s * (1 - 0.3 * L.open);
      local(p, L.c[0], L.c[1], 0, () => alpha(p, solid, () => wholeLemon(p, rx, ry, L.shine)), L.k * sc);
    } else {
      for (const [c, n] of [[L.cR, L.notch], [L.cL, 0]] as [P2, number][]) {
        local(p, c[0], c[1], 0, () => {
          if (solid > 0.01) alpha(p, solid, () => halfLemon(p, ry, n));
          // THE PHANTOM FLICKER: a see-through ghost disc + a ring of fat ROUND ink dots (reads at phone size in the wide shot)
          if (L.flicker > 0.01) alpha(p, cl01(L.flicker), () => {
            p.ell(0, 0, ry, ry, rgba(P.lemonHi, 0.35), 0);
            for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; p.dot(Math.cos(a) * ry, Math.sin(a) * ry, 6.5, INK); p.dot(Math.cos(a) * ry, Math.sin(a) * ry, 3.2, P.lemon); }
          });
        }, L.k * L.s * L.hk);
      }
    }
  }
  // THE HOLOGRAM: a translucent cyan whole lemon floating over the open palms, scan lines + a dotted glowing edge (no hard light shaft)
  if (L.holo > 0.01) local(p, L.c[0], L.c[1] + M(0.008) * Math.sin(L.holo * 6), 0, () => alpha(p, 0.9 * cl01(L.holo), () => {
    const pts = lemonPts(rx, ry);
    p.ell(0, 0, rx * 1.35, ry * 1.45, rgba(P.holo, 0.22), 0);
    p.poly(pts, rgba(P.holo, 0.5), 0);
    p.poly(pts, rgba(P.lemonHi, 0.18), 0);
    p.clip(pts, () => { for (let y = -ry; y < ry; y += 10) p.stroke([[-rx * 1.2, y], [rx * 1.2, y]], 3, rgba(P.holoHi, 0.55)); });
    p.ell(-rx * 0.38, -ry * 0.42, rx * 0.2, ry * 0.12, rgba(WHITE, 0.8), 0);
    p.g.lineCap = "round"; p.stroke(pts.concat([pts[0]]), 6, rgba(P.holo, 0.95)); dotted(p, pts, WHITE, 3);
  }), L.k * (0.6 + 0.4 * cl01(L.holo)));
};
/** HANDS layer: the sleeves, THE LEMON (under the mittens), the mittens */
export const drawSitHands = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  if (s.lemon) drawLemon(p, s.lemon);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.28, 0), bodyU(s.hip, s.phi, 0.28, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (s: Sit): P2[] => { const yo = s.hip[1] - HIP_Y; return [U(s.hip[0] - 0.34, -0.03 + yo), U(s.hip[0] + 0.34, 0.7 + yo)]; };
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.lemon) for (const c of [s.lemon.c, s.lemon.cR, s.lemon.cL]) pts.push([c[0] - M(0.2), c[1] - M(0.2)], [c[0] + M(0.2), c[1] + M(0.2)]);
  return pts;
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose + the drool-drop (head-local) */
export const NOSE_HY = NOSE_Y;
export const DROOL_HP = DROOL_H;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
