// OWNER: agent c (cast). BEAN + PAL SEATED at THE ROUND TABLE for "Eyetwitch" (every shot): each ONE seated character drawn on THREE
// camera-exact layers of the same card (the plane z = story seatAt(who, id)[2], yaw 0; card units = world metres x UM about CAFE: x = 300 +
// wx * UM, y = 975 - wy * UM, so every drawn point IS its world point on that plane, and contract points project onto it exactly):
//   BODY  (the card plane)        the top (BEAN's mustard KNIT SWEATER / PAL's teal shirt), the head (rlHead: BEAN = messy brown hair + his
//                                 red cartoon nose; PAL = CURLY GINGER hair), the face (soft dot eyes; the "wait... what?", the squint, the
//                                 sus, the alarm, the awkward side-eye, the baffled, the frantic, the sigh, the knowing look into the lens;
//                                 PAL: the friendly watch, THE INTENSE STARE, the deadpan "nothing"), THE TWITCH on BEAN's face (below)
//   LAP   (nearer by LAP_DZ)      the trousers on the drum chair (half behind THE TABLE)
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (no thumb, no fingers) + the HELD THINGS: BEAN's CUP (both
//                                 mittens round it at CHEST height; sipAt.lift raises it to just under his chin = "mid-sip": NEVER covering
//                                 the mouth), BEAN's HAND MIRROR (shot 4: his RIGHT (screen-left) mitten at FACE height BESIDE his face, the
//                                 glass shows his eye PERFECTLY STILL; never covering his face), PAL's MAGNIFIER (shot 4: his RIGHT (screen-
//                                 left, toward BEAN) mitten at FACE height beside his own face, the round lens at his near eye showing it HUGE
//                                 + cute; a SHORT FAT handle; never hiding his face)
// THE TWITCH (BEAN only; story flutterAt): a small curved LOWER-LID band (lidBand / lidBandDk) just under his LEFT eye (screen-right,
// TWITCH_SD) that jiggles fast (jig: up / down a few units, its curve wobbling), tiny round motion TICKS (2-3 short soft dots / arcs beside
// the eye: ticks) and a little dashed WOBBLE RING round the eye (ring) in the close-ups; FEELS HUGE (flap): the band flaps BIG like a flag
// (3x amplitude, a wavy edge), the ticks fly wide. The eye itself stays a cute dot (never bloodshot, never creepy). NEVER a hand at the eye.
// SEAT RULES: upright, hands at CHEST height and above (clamped: CHEST_MIN), mittens only (open palms / fists: never a lone digit), arms short
// + bent + sleeved, never across a face, never at the belly; every transition LIFTED (mixArm). NEVER a hand at the nose or the eye.
// LEAD PLACEHOLDER (the fearsmell seated kit re-pointed). agent c BUILDS + tunes: the frame-0 "wait... what?" freeze mid-sip with the wild
// flutter, the squint, the sus at the cup, THE TWITCH (all its levels), FEELS HUGE, PAL's lean + THE MAGNIFIER + THE STARE, the mirror, the
// shrug vs the frantic, the sigh, the look into the lens, THE LOOP (the cup back up, the snap = frame 0).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, ET_PAL, CAFE, FPS, CUP_R, CUP_H, TWITCH_SD, cycSin, FLUTTER_MULT, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, flutterAt, sipAt,
  stareAt, magnifierAt, mirrorAt, shrugAt, sighAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y, NOSE_RX, NZ } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = ET_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** a sitter's seated card for shot id (CAFE origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [CAFE[0], CAFE[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the lap on the chair, the hands in front of the chest */
export const LAP_DZ = 0.18, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (CAFE-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y): chest height */
const CHEST_MIN = 0.86;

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
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN)[1])];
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

// ---------------- held items ----------------
/** BEAN's CUP (card units centre, depth scale k): drawn CUP_DRAW x its contract size (a readable cartoon cup) */
export type Cup = { c: P2; k: number; steam: number } | null;
const CUP_DRAW = 1.5;
/** THE MIRROR (BEAN, shot 4): grip = the mitten's palm, c = the glass centre, s = its scale (pop-in), still eye inside */
export type Mirror = { grip: P2; c: P2; s: number; k: number } | null;
const MIRROR_R = 0.11; // (QA B8) 1.3x: the still eye reads at phone size
/** THE MAGNIFIER (PAL, shot 4): grip = the palm, c = the lens centre, s = its scale, zoom = the eye magnification */
export type Mag = { grip: P2; c: P2; s: number; k: number; zoom: number } | null;
const MAG_R = 0.068;

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "grin"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
const dWavy = (u: number) => 6 + 3 * Math.sin(u * 5);

/** THE TWITCH as drawn (head-local): jig (-1..1 x amount), k (amount), ticks, ring, flap (FEELS HUGE) */
type Twitch = { jig: number; k: number; ticks: number; ring: number; flap: number } | null;

export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  twitch: Twitch; armR: MArm; armL: MArm; cup: Cup; mirror: Mirror; mag: Mag;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), St = stareAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  let phi = 0;
  const seat = seatAt(who, id);
  const sigh = bean ? sighAt(t) : 0;
  const hip: P2 = [seat[0] - CAFE[0], HIP_Y + br * 0.4 - 0.02 * sm(sigh)];
  const Uy = (x: number, y: number): P2 => U(x, y);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  h.noNostrils = true; // (QA B2) one shine dot, no nostrils
  // default look: at the other sitter across the table
  const lk0: P2 = bean ? [0.35, 0] : [-0.45, 0];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    // "WAIT... WHAT?" (frame 0 / THE LOOP): frozen mid-sip, one brow WAY up, eyes darting screen-left, a tiny flat mouth
    // (QA B13) a STRONG "wait... what?": big white eyes darting sideways, ONE brow WAY up (the other flat), a tiny squiggle, a tiny head shiver
    if (Bm.what > 0.001) { const k = Bm.what; setEyes({ lid: 0, wide: 0.75, look: [-0.75, 0.05] }, k); setBrows([7, 5], k); browUp = 32 * k; mouth = curve(7, dWavy); tilt += 0.07 * k; wide = Math.max(wide, 0.6 * k); headDx += 0.004 * k * cycSin(f, FLUTTER_MULT); }
    // THE SQUINT: both eyes scrunched into tight arcs, brows down, a tight line (the lid band keeps going)
    if (Bm.squint > 0.001) { const k = Bm.squint; setEyes({ lid: 0.95, bot: 0.3 }, k); setBrows([10, 4], k); if (k > 0.3) mouth = curve(10, dFlat); headDy += 0.01 * k; blink = 0; }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0.05, wide: 0.5, look: [-0.6, -0.4] }, k); setBrows([-7, -1], k); browUp = 8 * k; }
    if (Bm.sus > 0.001) { const k = Bm.sus; setEyes({ lid: 0.45, bot: 0.2, look: [0.1, 0.75] }, k); setBrows([6, -2], k); mouth = curve(8, dFlat); }
    // (QA B6) the look up at the lamps READS: big white eyes rolled up, brows up, the head tipped back
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.6, look: [0.3, -0.85] }, k); setBrows([-11, -5], k); wide = Math.max(wide, 0.7 * k); headDy -= 0.015 * k; tilt += 0.05 * k; blink = 0; }
    if (Bm.huge > 0.001) { const k = Bm.huge; wide = Math.max(wide, k); setBrows([-14, -6], k); mouth = curve(7, dWavy); sweat = Math.max(sweat, k); blink = 0; }
    if (Bm.awkward > 0.001) { const k = Bm.awkward; headDx -= 0.03 * k; tilt -= 0.05 * k; setEyes({ lid: 0.1, wide: 0.55, look: [0.85, 0] }, k); setBrows([-5, 3], k); mouth = curve(9, dWavy); sweat = Math.max(sweat, 0.5 * k); }
    // (QA C8) baffled, not angry: one brow up, a squiggle mouth
    if (Bm.baffled > 0.001) { const k = Bm.baffled; setEyes({ lid: 0.05, wide: 0.55, look: [-0.75, 0] }, k); setBrows([-2, 2], k); browUp = Math.max(browUp, 18 * k); mouth = curve(8, dWavy); }
    if (Bm.frantic > 0.001) { const k = Bm.frantic; wide = Math.max(wide, k); setBrows([-14, -8], k); mouth = curve(9, dWavy); sweat = Math.max(sweat, k); blink = 0; }
    if (sigh > 0.001) { const k = sm(sigh); setEyes({ lid: 0.95, bot: 0.12, look: [0, 0.2] }, k); setBrows([-3, 2], k); mouth = curve(10, dSmile); headDy += 0.015 * k; blink = 0; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.smile > 0.001) { const g = Bm.smile; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.6, g); mouth = g > 0.4 ? { kind: "grin", k: 0.6 * g } : curve(14, dSmile); }
  } else {
    // PAL: the LEAN across the table toward BEAN (shot 4: his face close to BEAN's, never touching)
    // (QA B8) a REAL lean across the table: the whole upper body tipped toward BEAN, the face turned to his eye (never touching)
    if (St.lean > 0.001) { const k = sm(St.lean); headDx -= 0.09 * k; headDy -= 0.02 * k; tilt -= 0.17 * k; phi += 0.24 * k; }
    if (Pm.stare > 0.001) { const k = Pm.stare; setEyes({ lid: 0.38, bot: 0.25, look: [-0.9, 0.05] }, k); setBrows([9, -2], k); mouth = curve(7, dFlat); blink = 0; }
    if (Pm.nothing > 0.001) { const k = Pm.nothing; setEyes({ lid: 0.5, bot: 0.1, look: [0, 0] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); tilt += 0.06 * k; }
    if (Pm.lookUp > 0.001) { const k = Pm.lookUp; setEyes({ lid: 0, wide: 0.55, look: [-0.2, -0.85] }, k); setBrows([-10, -4], k); wide = Math.max(wide, 0.65 * k); headDy -= 0.012 * k; blink = 0; }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];
  // THE TWITCH (BEAN; drawn on his face)
  let twitch: Twitch = null;
  if (bean) { const Fl = flutterAt(t); if (Fl.k > 0.001) twitch = { jig: Fl.jig, k: Fl.k, ticks: Fl.ticks, ring: Fl.ring, flap: Fl.flap }; }

  // ---------------- THE ARMS ----------------
  const shDrop = 0.03 * sm(sigh);
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y - shDrop + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  const PR: V3u = [-0.4, 0.85, 0.3], PL: V3u = [0.4, 0.85, 0.3];
  // FREE REST (QA B10): ONE merged clasp at MID-CHEST (well under the chin): the two smooth round mittens meet side by side, tips inward
  const restR = armTo(J, SR, Uy(hip[0] - 0.035, 0.9), 0.24, 1.45, PR), restL = armTo(J, SL, Uy(hip[0] + 0.035, 0.9), 0.25, -1.45, PL);
  let armR = restR, armL = restL;
  // ---- BEAN's CUP: both mittens round it at CHEST height; lift raises it to just under his chin ----
  let cup: Cup = null;
  if (bean) {
    const Sp = sipAt(t);
    if (Sp.held > 0.5) {
      const z = 0.2, kk = J.k(M(z)), c = Uy(hip[0] + 0.01, 0.93 + 0.13 * sm(Sp.lift));
      cup = { c, k: kk, steam: Sp.steam };
      const hw = M(CUP_R * CUP_DRAW) * kk + M(0.012);
      const BP: V3u = [0.42, 0.8, 0.35];
      armR = armTo(J, SR, [c[0] - hw, c[1]], z + 0.01, 0.75, [-BP[0], BP[1], BP[2]]); armL = armTo(J, SL, [c[0] + hw, c[1]], z + 0.01, -0.75, BP);
    }
  }
  // ---- THE MIRROR (BEAN, shot 4; QA B9 / A3): his RIGHT (screen-left) mitten holds it BESIDE his face (outside his cheek, never over it):
  //      a short bent arm, the elbow OUT to the side, the fist right at the SHORT FAT handle under the glass. It shrinks away first (584-588),
  //      THEN the fist lowers to the chest (586-592): never a raised lone mitten, never the glass swept across his face.
  const HEAD_RU = 0.22, RIMU = 10;
  let mirror: Mirror = null;
  if (bean) {
    const Mi = mirrorAt(t);
    if (Mi.held > 0.001 || Mi.raise > 0.001) {
      const R = M(MIRROR_R), c: P2 = [hc[0] - M(HEAD_RU + MIRROR_R + 0.035) - RIMU, hc[1] + M(0.005)], gp: P2 = [c[0] + M(0.01), c[1] + R + RIMU + M(0.05)];
      const up = sm(Mi.raise);
      const chest = armTo(J, SR, Uy(hip[0] - 0.25, 0.92), 0.22, 0.2, [-0.7, 0.7, 0.3], 0);
      const mA = armTo(J, SR, gp, 0.18, 0.1, [-0.8, 0.55, 0.3], 0);
      armR = mixArm(J, mixArm(J, armR, chest, sm(cl01(Mi.raise * 3)), 0.02), mA, up, 0.02);
      const g = palmOf(armR), ps = Math.min(1.1, Mi.held) * sm(cl01((up - 0.3) / 0.35)); // (the fist is already outside his cheek line when the glass grows)
      if (ps > 0.02) mirror = { grip: g, c: [g[0] + (c[0] - gp[0]), g[1] + (c[1] - gp[1])], s: ps, k: armR.hk };
    }
  }
  // ---- THE MAGNIFIER (PAL, shot 4; QA A2): his RIGHT (screen-left, toward BEAN) fist holds it BESIDE his own face on BEAN's side, the lens
  //      at eye height between the two faces (never over his own eye, never over BEAN's face), a SHORT FAT handle (no longer than the lens
  //      radius) straight down into his fist; the forearm comes UP from below (the elbow dropped), never across his face. Out: the lens
  //      shrinks away first, then the fist returns to the clasp.
  let mag: Mag = null;
  if (!bean) {
    const Mg = magnifierAt(t);
    if (Mg.held > 0.001 || Mg.arm > 0.001) {
      const R = M(MAG_R), c: P2 = [hc[0] - M(HEAD_RU + MAG_R + 0.03) - RIMU, hc[1] + M(0.0)], gp: P2 = [c[0] + M(0.005), c[1] + R + RIMU + M(0.045)];
      const gA = armTo(J, SR, gp, 0.2, 0.05, [-0.35, 0.9, 0.35], 0);
      // the fist travels at CHEST height to below the lens spot, then straight UP beside the face (and back the same way): never past his chin
      const wp = armTo(J, SR, [gp[0], Uy(0, 0.92)[1]], 0.22, 0.05, [-0.35, 0.9, 0.35], 0);
      const ak = Mg.arm;
      armR = ak < 0.5 ? mixArm(J, armR, wp, sm(ak * 2), 0) : mixArm(J, wp, gA, sm((ak - 0.5) * 2), 0);
      const g = palmOf(armR);
      const ps = Math.min(1.1, Mg.held) * sm(cl01((Mg.held - 0.2) / 0.5)) * sm(cl01((ak - 0.4) / 0.3));
      if (ps > 0.02) mag = { grip: g, c: [g[0] + (c[0] - gp[0]), g[1] + (c[1] - gp[1])], s: ps, k: armR.hk, zoom: Mg.zoom };
    }
  }
  // ---- THE SHRUGS (shot 4's punchline; QA A3): short bent sleeves, the elbows DOWN + tucked, OPEN four-lobe palms. Each mitten first OPENS
  //      in front of the chest (fists -> open palms, still at chest height), then slides OUT along the chest line, then rises to just
  //      under SHOULDER height outside the shoulders (never above the shoulder, never below the chest, never over the face).
  const sh = shrugAt(t, who);
  if (sh > 0.001) {
    const bob = bean ? 0.02 * Math.abs(cycSin(f, 4)) * sm(cl01((sh - 0.8) / 0.2)) : 0, PRs: V3u = [-0.75, 0.75, 0.25], PLs: V3u = [0.75, 0.75, 0.25];
    const xo = bean ? 0.36 : 0.34;
    const oR = armTo(J, SR, Uy(hip[0] - 0.16, 0.93), 0.24, -0.5, PRs, 1), oL = armTo(J, SL, Uy(hip[0] + 0.16, 0.93), 0.24, 0.5, PLs, 1);
    const wR = armTo(J, SR, Uy(hip[0] - xo + 0.03, 0.93), 0.22, -0.45, PRs, 1), wL = armTo(J, SL, Uy(hip[0] + xo - 0.03, 0.93), 0.22, 0.45, PLs, 1);
    const uR = armTo(J, SR, Uy(hip[0] - xo, 0.985 + bob), 0.2, -0.7, PRs, 1), uL = armTo(J, SL, Uy(hip[0] + xo, 0.985 + bob), 0.2, 0.7, PLs, 1);
    const ph = (a: number, b: number) => sm(cl01((sh - a) / (b - a)));
    const p1 = ph(0, 0.34), p2 = ph(0.34, 0.66), p3 = ph(0.66, 1);
    if (p2 <= 0) { armR = mixArm(J, armR, oR, p1, 0); armL = mixArm(J, armL, oL, p1, 0); armR.flat = armL.flat = sm(cl01((p1 - 0.1) / 0.45)); }
    else if (p3 <= 0) { armR = mixArm(J, oR, wR, p2, 0); armL = mixArm(J, oL, wL, p2, 0); }
    else { armR = mixArm(J, wR, uR, p3, 0); armL = mixArm(J, wL, uL, p3, 0); }
  }
  return { who, id, f, lt, hip, phi, hc, tilt, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, twitch, armR, armL, cup, mirror, mag };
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
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (m.kind === "curve") { p.stroke(m.pts, 6.5); return; }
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
  if (s.who === "bean") { const cl = bodyU(s.hip, s.phi, 0, 0.5); p.poly(rrect(cl[0] - M(0.08), cl[1] - M(0.02), cl[0] + M(0.08), cl[1] + M(0.025), 12), P.collar, 4.5); }
};
/** the lap: ONE wide soft trouser mass on the drum chair (nothing tall, thin or knob-like at the hips) */
const lap = (p: Pen, s: Sit) => {
  const tr = s.who === "bean" ? P.shorts : P.palShorts;
  const hx = s.hip[0], sdk = s.who === "bean" ? P.shortsDk : "#2a2a3a";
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
/** THE TWITCH (head-local, centred on the twitching eye; eyeBot = the eye's lower edge): a SHORT soft CRESCENT lower-lid line (thick in the
 *  middle, tapering to round tips, exactly the width of the eye: a LID, never a worm / tube: no wave along it) that JIGGLES (a small up /
 *  down hop + a squash + a little tilt on the flutter grid), tiny ROUND motion ticks (short vibration arcs + dots hugging its two tips) and the
 *  dashed WOBBLE RING (close-ups). FEELS HUGE (flap): the same crescent hops + tilts BIG (a flag snapping in the wind) with bigger ticks. */
const LID_FILL = "#ffc6b0", LID_EDGE = "#ff8f9c";
/** (QA A4 / B3 / C1) the crescent is PINNED to the eye at every level: concentric with the eye's lower curve, its span capped at the eye's
 *  width (+-46 deg), a hop of at most ~1.5 units; the flutter shows as the crescent thickening / thinning + a small tilt about the eye centre
 *  (<= 0.07 rad; FEELS HUGE <= 0.26 rad = 15 deg) + bigger ticks + the ring. A skin-pink fill, ONE ink line + a pink edge (never a dark bag,
 *  never a worm / sausage / tongue, never reaching the nose). */
const drawTwitch = (p: Pen, tw: NonNullable<Twitch>, E: { cx: number; cy: number; rx: number; ry: number }) => {
  const fl = cl01(tw.flap), j = tw.jig, kk = cl01(tw.k);
  const dy = 1.2 * j, th = (4.2 + 5 * fl) * (1 + 0.38 * j) * (0.6 + 0.4 * kk), rot = (0.07 + 0.19 * fl) * j * Math.min(1, kk + 0.3), gap = 1.5;
  const N = 18, up: P2[] = [], lo: P2[] = [], sp = 0.17 + 0.05 * kk, a0 = (0.5 - sp) * Math.PI, a1 = (0.5 + sp) * Math.PI;
  for (let i = 0; i <= N; i++) {
    const a = a0 + (a1 - a0) * (i / N), taper = Math.pow(Math.sin(Math.PI * (i / N)), 0.8), c = Math.cos(a), sn = Math.sin(a);
    up.push([E.cx + (E.rx + gap) * c, E.cy + dy + (E.ry + gap) * sn]);
    lo.push([E.cx + (E.rx + gap + th * taper * 0.5) * c, E.cy + dy + (E.ry + gap + th * taper) * sn]);
  }
  const w = E.rx, y0 = E.cy + E.ry;
  local(p, E.cx, E.cy, rot, () => {
    local(p, -E.cx, -E.cy, 0, () => {
      p.poly(up.concat(lo.slice().reverse()), LID_FILL, 0);
      p.g.lineCap = "round"; p.g.lineJoin = "round";
      p.stroke(up.slice(2, N - 1), 2.2, rgba(LID_EDGE, 0.9));
      p.stroke(lo.slice(1, N), 2.2 + 1.2 * kk, INK);
    });
  });
  // the motion TICKS: short ROUND vibration arcs at the lid's OUTER corner (away from the nose; no dots: never a mole / a semicolon)
  if (tw.ticks > 0.02) alpha(p, cl01(tw.ticks), () => {
    p.g.lineCap = "round";
    const o = TWITCH_SD, cx = E.cx + o * (w * 0.8 + 4 + 1.5 * Math.abs(j)), cy = y0 - 4 + dy;
    for (let r = 0; r < (fl > 0.3 ? 3 : 2); r++) {
      const R = 9 + r * (6.5 + 3 * fl), q: P2[] = [];
      for (let i = 0; i <= 6; i++) { const a = -0.7 + (i / 6) * 1.4; q.push([cx + o * Math.cos(a) * R, cy + Math.sin(a) * R]); }
      p.stroke(q, 4.2 + 1.5 * fl, P.tick);
    }
  });
  // the WOBBLE RING: a soft dashed white ring round the eye (close-ups), OPEN on the nose side (it never runs over the nose)
  if (tw.ring > 0.02) alpha(p, 0.8 * cl01(tw.ring), () => {
    const R = 33 + 2 * j + 5 * fl, cy = 4, noseX = -(EYE_X - NOSE_RX * NZ - 4);
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2 + 0.15, a1 = a0 + 0.3;
      // (x toward the nose is -TWITCH_SD) skip every dash that reaches the nose side
      if (Math.min(...[a0, (a0 + a1) / 2, a1].map((a) => TWITCH_SD * Math.cos(a) * R)) < noseX) continue;
      p.stroke(thru([Math.cos(a0) * R, cy + Math.sin(a0) * R], [Math.cos((a0 + a1) / 2) * R, cy + Math.sin((a0 + a1) / 2) * R], [Math.cos(a1) * R, cy + Math.sin(a1) * R], 4), 4, P.ring);
    }
  });
};
/** BODY layer: the torso + the head + the face (+ PAL's ginger curls, sweat, THE TWITCH) */
export const drawSitBody = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const wk = sm(s.wide);
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
        const lk = e.look ?? [0, 0], ew = cl01(e.wide ?? 0), rw = lerp(16.5, 21, wk) * (1 + 0.15 * wk);
        const sq = sm(cl01((e.lid - 0.55) / 0.35)), EG = wk <= 0.02 ? { cx: lk[0] * 7, cy: 2 + lk[1] * 6 - 2 * 15 * 1.33 * cl01(e.bot ?? 0) * 0.35 * (1 - sq) + 4 * sq, rx: (15 + 3 * ew) * (1 + 0.2 * sq), ry: (15 * 1.33 + 3 * ew) * (1 - 0.6 * sq) } : { cx: lk[0] * 4, cy: lk[1] * 4, rx: rw, ry: rw * 1.12 };
        if (s.twitch && sd === TWITCH_SD) drawTwitch(p, s.twitch, EG);
      });
    }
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
  }, HEAD_K);
  p.ol = olS;
};
export const drawSitLap = (p: Pen, s: Sit) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** BEAN's CUP: a round cream cup (a soft coffee top, a round handle screen-right), held in both mittens */
const drawCup = (p: Pen, c: NonNullable<Cup>) => {
  const w = M(CUP_R * CUP_DRAW), h = M(CUP_H * CUP_DRAW);
  local(p, c.c[0], c.c[1], 0, () => {
    p.ell(w * 1.05, -h * 0.05, w * 0.32, h * 0.26, null, 4.5);
    const pts: P2[] = [[-w, -h / 2]];
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); pts.push([-Math.cos(a) * w * 0.98, -h / 2 + h * 0.15 + Math.sin(a) * h * 0.85]); }
    pts.push([w, -h / 2]);
    p.poly(pts, P.cup, 4.5);
    p.ell(0, -h / 2, w, h * 0.16, P.coffee, 4.5);
    p.ell(-w * 0.4, -h * 0.1, w * 0.15, h * 0.25, rgba(WHITE, 0.5), 0);
  }, c.k);
};
/** THE MIRROR: a round pink-rimmed hand mirror (a SHORT FAT handle down to the mitten), the glass = his eye PERFECTLY STILL (a dot eye + a calm
 *  lower lid, no band, no ticks) */
const drawMirror = (p: Pen, m: NonNullable<Mirror>) => {
  // pops in scaling about its GLASS (beside the face): never swept across the face from the mitten
  local(p, m.grip[0], m.grip[1], 0, () => local(p, m.c[0] - m.grip[0], m.c[1] - m.grip[1], 0, () => {
    const g: P2 = [m.grip[0] - m.c[0], m.grip[1] - m.c[1]], R = M(MIRROR_R);
    p.g.lineCap = "round"; p.stroke([[g[0], g[1]], [0, R * 0.9]], M(0.035) + 9, INK); p.stroke([[g[0], g[1]], [0, R * 0.9]], M(0.035), P.mirrorRimDk);
    p.ell(0, 0, R + 10, R + 10, P.mirrorRim, 5);
    p.ell(0, 0, R, R, P.mirrorGlass, 3);
    p.ell(0, 2, 13, 17, "#2a1a20", 0); p.dot(-4, -5, 4.5, rgba(WHITE, 0.95));
    p.g.lineCap = "round"; p.stroke(thru([-20, 24], [0, 29], [20, 24], 8), 5, rgba(P.lidBandDk, 0.8));
    p.ell(-R * 0.45, -R * 0.45, R * 0.18, R * 0.1, rgba(WHITE, 0.7), 0);
  }), m.s);
};
/** THE MAGNIFIER: a big round brass-rimmed lens (a SHORT FAT wooden handle down to the mitten), PAL's near eye HUGE + cute inside */
const drawMag = (p: Pen, m: NonNullable<Mag>) => {
  // pops in scaling about its LENS (at his own eye): never swept across his face from the mitten
  local(p, m.grip[0], m.grip[1], 0, () => local(p, m.c[0] - m.grip[0], m.c[1] - m.grip[1], 0, () => {
    const g: P2 = [m.grip[0] - m.c[0], m.grip[1] - m.c[1]], R = M(MAG_R), gl = Math.hypot(g[0], g[1]) || 1, e: P2 = [(g[0] / gl) * R, (g[1] / gl) * R];
    p.g.lineCap = "round"; p.stroke([[g[0], g[1]], e], M(0.04) + 9, INK); p.stroke([[g[0], g[1]], e], M(0.04), P.magHandle);
    p.ell(0, 0, R + 9, R + 9, P.magRim, 5);
    // (QA A2) the lens sits BESIDE his face aimed at BEAN: clear glass + a big curved glint (no floating eye)
    p.ell(0, 0, R, R, rgba(P.magGlass, 0.7), 3);
    p.g.lineCap = "round"; p.arc(0, 0, R * 0.72, R * 0.72, 200, 250, 6, rgba(WHITE, 0.9));
    p.dot(R * 0.42, R * 0.4, 5, rgba(WHITE, 0.8));
  }), m.s);
};
/** HANDS layer: the sleeves, the held things (the cup under the mittens; the mirror / magnifier from the mitten), the mittens */
export const drawSitHands = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  if (s.cup) drawCup(p, s.cup);
  if (s.mirror) drawMirror(p, s.mirror);
  if (s.mag) drawMag(p, s.mag);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.28, 0), bodyU(s.hip, s.phi, 0.28, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.34, -0.03), U(s.hip[0] + 0.34, 0.7)];
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.cup) pts.push([s.cup.c[0] - M(0.14), s.cup.c[1] - M(0.12)], [s.cup.c[0] + M(0.16), s.cup.c[1] + M(0.1)]);
  if (s.mirror) pts.push([s.mirror.c[0] - M(0.14), s.mirror.c[1] - M(0.14)], [s.mirror.c[0] + M(0.14), s.mirror.c[1] + M(0.14)]);
  if (s.mag) pts.push([s.mag.c[0] - M(0.14), s.mag.c[1] - M(0.14)], [s.mag.c[0] + M(0.14), s.mag.c[1] + M(0.14)]);
  return pts;
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose + the twitching eye (head-local) */
export const NOSE_HY = NOSE_Y;
export const TWITCH_EYE_H: P2 = [TWITCH_SD * EYE_X, EYE_Y];
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
