// OWNER: agent c (cast). BEAN IN BED for "Hotel" (shots 1 + 3): ONE card in the vertical plane z = BEAN_CARD_Z (yaw 0, drawn in BED SPACE: card
// units = world metres x UM, x = 300 + wx * UM, y = 975 - wy * UM; every drawn point IS its world point on that plane). Rebuilt from the
// dreams bed card (cast_dm_bean) for the hotel: the name BEAN (rlHead: messy brown hair, red nose) + the CUTE CARTOON EYES (cast_dm_eye),
// FULL periwinkle star PYJAMAS (long sleeves, cream cuffs at both wrists), THE WHITE HOTEL DUVET (a plain puffy white panel with a folded
// turn-down band + a teal piping line, soft quilting) + a big white hotel PILLOW, all drawn IN his card.
//   THE HALF-AWAKE FACE (oneEyeAt): his RIGHT eye (screen-left) WIDE open, round + glossy, darting; his LEFT eye (screen-right) a closed
//     sleeping U-lid; THE SPLIT MOUTH (one curve: the sleeping half a content little smile, the awake half a worried wobbly line). The pop ON
//     56, the toss (head only), the DEADPAN to the lens, both eyes UP at the wall clock, THE BIG DROOPY FACE (brows sag, a long wobbly frown,
//     the hair wilts; never half-lids), the sigh (the quilt heaves at his chest, the hands ride it).
//   THE JOLT (jumpAt): lying -> BOLT UPRIGHT (a spring), hair ON END, eyes WIDE, an "o"; the hands go from resting ON the quilt to clutching
//     its edge ON TOP at his chest (they never leave the quilt's top).
//   THE NIGHT-GUARD NOD (saluteAt): frozen, both eyes huge + round + glossy, a tiny flat mouth, the hair still sticking up; the eyes slide to
//     the insert (screen-right) first, the head follows; the slow turn back to the LENS 552-566; ONE slow deadpan NOD 568-580 (the eyes keep
//     the lens: "...thanks, I guess").
//   FOLLOW (endAt): the RIGHT fist (screen-left) rises at chest height with the board + pole as ONE piece (board screen-left of his head),
//     a proud friendly grin + nod; the POOF; the flop back, his LEFT eye drifting shut = frame 0 (THE LOOP).
// HAND LAW: only FISTS on this card (resting ON TOP of the quilt / clutching its top edge at chest height / the FOLLOW grip): no fingers to
// misread; every blend re-solves the 3D arm (mixBed) and goes through safeTurn; transitions are lifted (chest height or above).
import { Pen, INK, mul, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, HT_PAL, BEAN_CARD_Z, BEAN_HEAD_BED, QUILT_EDGE_X, QUILT_Y, BED_X1, ROOM, FPS, FOLLOW_H, FOLLOW_W, FOLLOW_C, k1, keys, cycSin,
  oneEyeAt, jumpAt, saluteAt, endAt, blinkAt, smooth,
} from "./story";
import { Card } from "./fx_cam";
import { UM, handP, mixHand, PALM_C, HandP, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, hairOnEnd } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, ArmX, rotH, lerpAng, sm } from "./cast_tn_kit";
import { dmArm, Dress, safeTurn } from "./cast_dm_arm";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const DM_PAL = HT_PAL;
// ---------------- bed space ----------------
export const BED_SC = 0.98;
/** BEAN's bed card (the ROOM origin on the plane z = BEAN_CARD_Z) */
export const BED_K: Card = { O: [ROOM[0], ROOM[1], ROOM[2] + BEAN_CARD_Z], S: BED_SC, yaw: 0, roll: 0 };
/** world metres (x, y) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - ROOM[0]) * UM, 975 - (wy - ROOM[1]) * UM];
const M = (m: number) => m * UM;

/** the body frame: hip pivot (world) + the spine angle phi (0 = upright, + = the head toward the headboard / -x) */
const HIP_LIE: P2 = [-0.138, 0.597], PHI_LIE = 1.345, HIP_SIT: P2 = [-0.565, 0.575], PHI_SIT = 0.05;
/** the head's canvas tilt lying (rad; - = the crown toward the headboard) */
export const TILT_LIE = -0.85;
const HEAD_UP = 0.73;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));

export type BedArm = ArmX & { S3: V3u };
type E1 = Omit<EyeO, "sd" | "skin">;
export type Eyes2 = { R: E1; L: E1 };
/** the mouth: a CURVE (head-local points: the split / sleep / flat / droop / meme lines), the "o", or the proud grin */
export type Mouth = { kind: "curve"; pts: P2[]; w: number } | { kind: "o"; k: number } | { kind: "grin"; k: number };
export type BeanBed = {
  f: number; lt: number; sit: number; tilt: number; hc: P2; hk: number; hip: P2; phi: number;
  head: NbHeadS; eyes: Eyes2; brows: [number, number]; mouth: Mouth; blush: number; glossR: number; glossL: number; hairUp: number;
  armR: BedArm; armL: BedArm; dress: Dress;
  quilt: { x0: number; top: number; lift: number; lx: number };
  sign: { grip: P2; s: number; pf: number } | null;
};

export const PJ_DRESS: Dress = { skin: SKIN_B, cloth: DM_PAL.pj, clothDk: DM_PAL.pjDk, cuff: DM_PAL.pjCuff, sleeve: 1, fat: 18 };

// ---------------- arms (3D IK at exact lengths, projected; the alarm FINAL bed arms) ----------------
const arm3z = (J: Proj, S: V3u, Wt: V3u, pole: V3u, H: HandP, ha: number): BedArm => {
  const [E, W] = solveArm(S, Wt, pole);
  const pS = J.pr(S), pE = J.pr(E), pW = J.pr(W);
  return { S: [pS[0], pS[1], S[2]], E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, hk: J.k(W[2]), W3: Wt, pole, J, S3: S };
};
/** the wrist target that puts hand-local point q exactly ON card point P at depth z (hand angle ha) */
const ontoW = (J: Proj, P: P2, z: number, q: P2, ha: number): V3u => { const hk = J.k(z), r = rotH(q, ha); return J.un([P[0] - hk * r[0], P[1] - hk * r[1]], z); };
/** blend two arms: shoulder + WRIST TARGET + pole + hand per joint + the hand angle on the shortest path, then RE-SOLVED (never a flip);
 *  `lift` raises the wrist mid-way (metres: the transit stays at chest height or above) */
const mixBed = (J: Proj, a: BedArm, b: BedArm, u: number, lift = 0): BedArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3!, b.W3!, u), up = lift * Math.sin(Math.PI * u) * UM;
  return arm3z(J, mix3u(a.S3, b.S3, u), [W[0], W[1] - up, W[2]], mix3u(a.pole!, b.pole!, u), mixHand(a.H, b.H, u), lerpAng(a.ha ?? 0, b.ha ?? 0, u));
};
/** LYING: both fists hold the quilt's top edge ON TOP of it at his chest (world, the palm centres; z toward the lens) */
const REST: Record<"R" | "L", V3> = { R: [-0.6, 0.705, 0.05], L: [-0.47, 0.712, 0.02] };
const SH_LIE: Record<"R" | "L", V3> = { R: [-0.5, 0.42, 0.02], L: [-0.42, 0.43, 0.0] };
const restArm = (J: Proj, sd: "R" | "L", br: number): BedArm => {
  const P = REST[sd], Sh = SH_LIE[sd], ha = sd === "R" ? -0.9 : -0.7;
  return arm3z(J, J.un(U(Sh[0], Sh[1]), M(Sh[2])), ontoW(J, U(P[0], P[1] + br), M(P[2]), [0, -PALM_C], ha), [1, 0.7, 0.25], handP("grip", sd === "R" ? -1 : 1, false), ha);
};
/** SITTING: both fists CLUTCH the quilt's edge pulled up in front of his chest (body frame: bx across, by up the spine, metres) */
const CLUTCH: Record<"R" | "L", [number, number, number]> = { R: [-0.1, 0.36, 0.12], L: [0.085, 0.35, 0.12] };
const clutchArm = (J: Proj, sd: "R" | "L", hip: P2, phi: number, dy = 0): BedArm => {
  const s = sd === "R" ? -1 : 1, c = CLUTCH[sd], S = J.un(bodyU(hip, phi, s * 0.15, 0.46), M(0.02));
  const ha = s * 0.35, P = bodyU(hip, phi, c[0], c[1] + dy);
  // (fix) the elbow bends TOWARD THE LENS (not down + out): short bent arms, never long V sleeves
  return arm3z(J, S, ontoW(J, P, M(c[2]), [0, -PALM_C], ha), [s * 0.45, 0.25, 1], handP("grip", s as -1 | 1, false), ha);
};

// ---------------- the mouth curves (head-local, B_A units; u -1 (screen-left = the AWAKE side) .. 1 (screen-right = the SLEEPING side)) ----
const MY = 0.45 * B_A, MN = 13;
/** THE SPLIT: the sleeping half a content little smile (its corner up), the awake half a worried wobbly line (its corner down) */
const dSplit = (u: number) => (u < 0 ? 7 + 4 * u * u - 2.6 * Math.sin(3 * Math.PI * u) * -u : 7 - 10 * u * u);
const dMeh = (u: number) => 6 + 3 * u * u;
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dDroop = (u: number, ph: number) => 2 + 17 * u * u + 2.6 * Math.sin(4 * Math.PI * u + ph) * (0.4 + 0.6 * Math.abs(u));
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts, w };
};

// ---------------- the state ----------------
/** the FOLLOW grip (world) + the board's offset from the grip (metres): the pole straight up beside his head, the board at FOLLOW_C */
/** (fix A3) the open eye's rest size (frame 0 == the loop's end) */
const OPEN_W = 0.85;
const GRIP_W: P2 = [-0.92, 0.95], BOARD_D: P2 = [FOLLOW_C[0] - -0.95, FOLLOW_C[1] - 0.985];
/** the wall clock's direction from his lying head (world, normalised): both eyes look UP at it 160-176 */
const CLOCK_DIR: P2 = (() => { const x = -0.95 - BEAN_HEAD_BED[0], y = 1.88 - BEAN_HEAD_BED[1], l = Math.hypot(x, y); return [x / l, -y / l]; })();
export const beanBedState = (id: number, t: number, J: Proj, lt: number): BeanBed => {
  const f = Math.round(t * FPS * 1000) / 1000, ph = id === 3 && f >= 474 && f < 500 ? Math.floor(f / 2) % 2 : 0;
  const O = oneEyeAt(id, t), Bl = blinkAt(t);
  let br = 0.004 * cycSin(f, 1);
  const h = headDefaultsNB(lt, ph);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  const eyes: Eyes2 = { R: { lid: 0, bot: 0.05, look: [0, 0], wide: 0.35 }, L: { lid: 1, bot: 0.05, look: [0, 0], wide: 0.35 } };
  let mouth: Mouth = curve(20, dSplit), sit = 0, jolt = 0, blush = 0.25, tiltX = 0, dx = 0, dy = 0, hk = 1, glossR = 0.5, glossL = 0, hairUp = 0, tiltTo = NaN, tiltK = 0;
  let sign: BeanBed["sign"] = null, followK = 0, signK = 0;
  if (id === 1) {
    // ---- THE HALF-AWAKE FACE: the open eye (R) darts + pops; the other (L) sleeps (a U-lid) until 156 ----
    const look: P2 = [0.85 * O.dart, 0.05];
    // (fix A3) the ONE open eye is BIG, round + glossy at rest (wide 0.85: clearly bigger than the shut U-lid), popping a bit wider on "half"
    eyes.R = { lid: Math.max(1 - O.open, Bl.any), bot: 0.05, look, wide: OPEN_W + 0.15 * O.pop };
    eyes.L = { lid: 1 - O.other * (1 - Bl.any), bot: 0.05, look, wide: lerp(0.35, OPEN_W, O.other) };
    glossR = 0.95; glossL = 0.95 * O.other;
    // the toss (80-118): the HEAD turns on the pillow only
    tiltX += 0.24 * O.toss; dx += 0.022 * O.toss;
    // "Seriously." DEADPAN: the head rolls to the lens, the open eye level + unimpressed, a flat mouth
    const dp = O.deadpan;
    if (dp > 0.001) {
      tiltTo = -0.42; tiltK = sm(dp); hk = 1 + 0.06 * dp;
      eyes.R.look = mixP(eyes.R.look!, [0, 0], dp); eyes.R.wide = lerp(eyes.R.wide!, 0.6, dp); eyes.R.bot = lerp(0.05, 0.14, dp); 
      h.brow = [6 * dp, 4 * dp];
    }
    // both eyes UP at the wall clock (160-176)
    const ck = O.clock;
    if (ck > 0.001) {
      const tl = TILT_LIE + tiltX, c = Math.cos(-tl), s = Math.sin(-tl), q: P2 = [CLOCK_DIR[0] * c - CLOCK_DIR[1] * s, CLOCK_DIR[0] * s + CLOCK_DIR[1] * c];
      for (const e of [eyes.R, eyes.L]) e.look = mixP(e.look!, [0.95 * q[0], 0.95 * q[1]], sm(ck));
      h.brow = [-6 * ck, -8 * ck];
    }
    // THE BIG DROOPY FACE (169-214): brows sag steeply, a long wobbly frown, the hair wilts flat, the head sinks into the pillow; a long sigh
    const dr = O.droop;
    if (dr > 0.001) {
      h.brow = [lerp(h.brow[0], -15, dr), lerp(h.brow[1], 16, dr)]; h.wiltH = dr; dy -= 0.014 * dr;
      for (const e of [eyes.R, eyes.L]) { e.wide = lerp(e.wide!, 0.55, dr); e.look = mixP(e.look!, [0, 0.18], dr * (1 - ck)); }
      glossR = Math.max(glossR, 0.9 * dr); glossL = Math.max(glossL, 0.9 * dr); blush = lerp(blush, 0.1, dr);
    }
    br += 0.014 * Math.sin(Math.PI * k1(f, [[193, 0], [211, 1]]));
    // the mouth: split (one eye open) / meh (both open) -> flat (deadpan) -> the droop frown
    const sp = O.split, ph2 = 2 * Math.PI * (f / 26);
    const w = lerp(lerp(20, 18, dp), 31, dr);
    mouth = curve(w, (u) => lerp(lerp(lerp(dMeh(u), dSplit(u), sp), 6, dp), dDroop(u, ph2), dr));
  } else if (id === 3) {
    const Jm = jumpAt(t), Sa = saluteAt(f), E = endAt(id, t);
    sit = Jm.sit; jolt = Jm.jolt; hairUp = Jm.hair;
    if (f < 474) {
      // asleep, both eyes shut for once: a peaceful smile
      eyes.R = { lid: 1, bot: 0.05, look: [0, 0], wide: 0 }; eyes.L = { lid: 1, bot: 0.05, look: [0, 0], wide: 0 }; glossR = 0;
      mouth = curve(18, dSmile); blush = 0.4;
    } else {
      // THE JOLT: both eyes POP wide, an "o"
      const pop = sm((f - 474) / 2), st = Sa.stare;
      const wd = lerp(lerp(0.35, 0.95, pop), 1.05, st);
      eyes.R = { lid: 0, bot: 0, look: [0, 0], wide: wd }; eyes.L = { lid: 0, bot: 0, look: [0, 0], wide: wd };
      glossR = glossL = Math.max(0.6 * pop, st);
      h.brow = [-14 * pop, -12 * pop];
      const ok = k1(f, [[474, 0], [476, 1], [494, 1], [503, 0]]);
      mouth = ok > 0.15 ? { kind: "o", k: ok } : curve(lerp(14, 9, st), (u) => lerp(dMeh(u), 6, st));
      // THE NIGHT-GUARD NOD: the eyes slide to the insert first, the head follows; the slow turn back to the LENS; ONE slow nod (eyes on us)
      const eyeSide = k1(f, [[527, 0], [531, 1]]) * (1 - Sa.turn), headSide = k1(f, [[529, 0], [538, 1]]) * (1 - Sa.turn);
      for (const e of [eyes.R, eyes.L]) e.look = [0.9 * eyeSide, -0.32 * eyeSide - 0.3 * Sa.nod];
      tiltX += 0.17 * headSide; dx += 0.03 * headSide;
      dy -= 0.045 * Sa.nod; tiltX -= 0.03 * Sa.nod; hk = 1 + 0.02 * Sa.nod;
      h.brow = [lerp(h.brow[0], -9, st), lerp(h.brow[1], -9, st)];
      // FOLLOW: a proud friendly grin (brows UP, a happy squint) + a nod
      const g = E.grin2;
      if (g > 0.001) {
        mouth = g > 0.12 || f < 640 ? { kind: "grin", k: g } : curve(20, dSmile);
        for (const e of [eyes.R, eyes.L]) { e.wide = lerp(e.wide!, 0.5, g); e.bot = 0.12 * g; e.look = mixP(e.look!, [0, 0], g); }
        h.brow = [lerp(h.brow[0], -10, g), lerp(h.brow[1], -14, g)]; blush = lerp(0.25, 0.65, g); glossR = glossL = lerp(glossR, 0.4, g);
        dy += 0.018 * E.nod; tiltX += 0.03 * E.nod;
      }
      followK = f >= 578 && f < 655 ? 1 : 0;
      signK = E.sign;
      // idle blinks while both eyes are open (none in THE MEME)
      for (const e of [eyes.R, eyes.L]) e.lid = Math.max(e.lid, f > 594 ? Bl.any : 0);
      // THE FLOP + THE LOOP: back on the pillow, the open eye (R) settles to frame 0's look, the LEFT eye drifts shut, the split mouth returns
      const fl = E.flop;
      if (fl > 0.001 || f >= 644) {
        const back = sm(fl);
        eyes.R.wide = lerp(eyes.R.wide!, OPEN_W, back); eyes.R.bot = lerp(eyes.R.bot!, 0.05, back); eyes.R.look = mixP(eyes.R.look!, [0.85 * O.dart, 0.05], back);
        eyes.L = { lid: 1 - O.other, bot: lerp(eyes.L.bot!, 0.05, back), look: eyes.R.look, wide: lerp(eyes.L.wide!, O.other > 0.5 ? OPEN_W : 0.35, back) };
        glossR = lerp(glossR, 0.95, back); glossL = lerp(glossL, 0, sm(E.sleep));
        h.brow = [lerp(h.brow[0], 0, back), lerp(h.brow[1], 0, back)]; blush = lerp(blush, 0.25, back);
        if (f >= 640 && g <= 0.12) mouth = curve(20, (u) => lerp(dSmile(u) * 0.6 + 2, dSplit(u), O.split));
      }
    }
    // the snuggle into the pillow (a transient nuzzle: 0 at its plateau, so 676 == frame 0)
    const sn = Math.sin(Math.PI * E.snug);
    tiltX -= 0.06 * sn; dx -= 0.01 * sn;
  }
  // ---- the body frame (lying -> sitting; the jolt's spring overshoots a hair forward) ----
  const hip = mixP(HIP_LIE, HIP_SIT, sit), phi = lerp(PHI_LIE, PHI_SIT, id === 3 && f < 600 ? Math.min(1.06, Math.max(sit, jolt * (sit > 0.5 ? 1 : sit))) : sit);
  const hcLie = U(BEAN_HEAD_BED[0], BEAN_HEAD_BED[1] + br * 0.6), hcBody = bodyU(hip, phi, 0, HEAD_UP);
  const hc0 = sit > 0.001 ? mixP(hcLie, hcBody, cl01(sit)) : hcLie;
  const hc: P2 = [hc0[0] + M(dx), hc0[1] - M(dy)];
  let tilt = lerp(TILT_LIE, 0, sit) + tiltX;
  if (tiltK > 0) tilt = lerp(tilt, tiltTo, tiltK);
  // ---- the arms (fists only) ----
  let armR = restArm(J, "R", br), armL = restArm(J, "L", br);
  if (sit > 0.001) {
    const cR = clutchArm(J, "R", hip, phi), cL = clutchArm(J, "L", hip, phi);
    armR = safeTurn(mixBed(J, armR, cR, sm(sit), 0.04), 1) as BedArm;
    armL = safeTurn(mixBed(J, armL, cL, sm(sit), 0.04), -1) as BedArm;
    // FOLLOW: his RIGHT fist leaves the clutch at chest height and rises to GRIP_W beside him, back to the clutch after the poof
    if (followK > 0) {
      const E = endAt(id, t), up = k1(f, [[578, 0], [586, 1], [638, 1], [644, 0]]);
      if (up > 0.001) {
        const S = J.un(bodyU(hip, phi, -0.15, 0.46), M(0.02)), ha = 0.05;
        const G = arm3z(J, S, ontoW(J, U(GRIP_W[0], GRIP_W[1] + 0.006 * E.nod), M(0.06), [0, -PALM_C], ha), [-0.4, 0.2, 1], handP("grip", -1, false), ha);
        armR = safeTurn(mixBed(J, armR, G, sm(up), 0.03), 1) as BedArm;
      }
      const sgS = signK > 0.001 ? Math.min(signK, 1.08) : 0;
      // (fix B1) the sign stays whole in the fist until the POOF cloud covers it (poof 0.3), then it is simply gone
      // (fix 2) board + pole vanish TOGETHER on the poof's first frame, behind the cloud; the fist is then empty
      if (sgS > 0.02 && E.poof <= 0) sign = { grip: palmOfB(armR), s: sgS, pf: 0 };
    }
  }
  // ---- the duvet: flat lying (breathing); sitting, its edge pulled up to his chest fists ----
  const clutchY = sit > 0.001 ? 975 - (palmOfB(armL)[1] + palmOfB(armR)[1]) / 2 : 0;
  const lift = sit > 0.001 ? Math.max(0, (clutchY / UM - 0.02) - QUILT_Y) * Math.min(1, sit * 4) : 0;
  const quilt = { x0: lerp(QUILT_EDGE_X, -0.86, sm(sit)), top: QUILT_Y + br, lift, lx: (hc[0] - 300) / UM };
  void keys; void smooth;
  return { f, lt, sit, tilt, hc, hk, hip, phi, head: h, eyes, brows: [h.brow[0], h.brow[1]], mouth, blush, glossR, glossL, hairUp, armR, armL, dress: PJ_DRESS, quilt, sign };
};
/** the palm centre of an arm (card units) */
export const palmOfB = (A: ArmX): P2 => { const an = A.ha ?? 0, k = A.hk ?? 1, r = rotH([0, -PALM_C], an); return [A.W[0] + k * r[0], A.W[1] + k * r[1]]; };
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
/** the board centre of a sign state (rising: scales about the grip; the POOF: shrinks uniformly about its own centre) */
export const signC = (sg: { grip: P2; s: number; pf: number }): P2 => signCenter(sg.grip, sg.pf > 0 ? 1 : sg.s);

// ---------------- drawing ----------------
const DUV = DM_PAL.duvet, DUV_DK = DM_PAL.duvetDk;
/** the duvet's top edge y (card units) at card x (the clutch fold lifts it round his fists) */
const quiltTopAt = (q: BeanBed["quilt"], x: number): number => {
  const base = U(0, q.top)[1];
  if (q.lift < 0.001) return base;
  const cx = U(q.lx, 0)[0], d = (x - cx) / M(x < cx ? 0.2 : 0.5), k = Math.exp(-d * d * 2.2);
  return base - M(q.lift) * k;
};
/** THE WHITE HOTEL DUVET: a puffy white panel (rounded top corners, a straight hem), a folded TURN-DOWN band along its top with a teal piping
 *  line, soft quilting puffs, a soft lilac shade toward the hem */
const duvet = (p: Pen, q: BeanBed["quilt"], x0: number, x1: number, yBot: number, rl: number, rr: number) => {
  const top: P2[] = [];
  for (let i = 0; i <= 40; i++) { const x = x0 + rl + ((x1 - rr - x0 - rl) * i) / 40; top.push([x, quiltTopAt(q, x)]); }
  const yl = top[0][1], yr = top[top.length - 1][1];
  const pts: P2[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * (Math.PI / 2); pts.push([x0 + rl + Math.cos(a) * rl, yl + rl + Math.sin(a) * rl]); }
  pts.push(...top.slice(1, -1));
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); pts.push([x1 - rr + Math.cos(a) * rr, yr + rr + Math.sin(a) * rr]); }
  pts.push([x1, yBot], [x0, yBot]);
  p.poly(pts, DUV, 0);
  const g = p.g, band = M(0.075);
  p.clip(pts, () => {
    const yTop = Math.min(...top.map((v) => v[1]));
    // soft quilting: gentle wavy seams across the body of the duvet (below the turn-down band)
    for (let j = 1; j <= 4; j++) {
      const ln: P2[] = top.map(([x, y]) => [x, y + band + j * M(0.07) + 5 * Math.sin((x - 300) / M(0.16))] as P2);
      p.stroke(ln, 3, rgba(DUV_DK, 0.55));
    }
    for (let i = Math.floor((x0 - 300) / M(0.2)); i <= Math.ceil((x1 - 300) / M(0.2)); i++) {
      const X = 300 + i * M(0.2);
      p.stroke(thru([X, yTop + band + 6], [X + 6, (yTop + yBot) / 2], [X - 2, yBot + 10], 8), 2.6, rgba(DUV_DK, 0.4));
    }
    // the turn-down band: a soft shade under its fold + the teal piping line
    p.stroke(top.map(([x, y]) => [x, y + band + 4] as P2), 9, rgba(DUV_DK, 0.75));
    p.stroke(top.map(([x, y]) => [x, y + band - 8] as P2), 7, DM_PAL.runner);
    p.stroke(top.map(([x, y]) => [x, y + 12] as P2), 14, rgba(WHITE, 0.7));
    const gr = g.createLinearGradient(0, yTop, 0, yBot); gr.addColorStop(0, "rgba(60,40,90,0)"); gr.addColorStop(1, "rgba(60,40,90,0.22)");
    g.fillStyle = gr; g.fillRect(x0 - 10, yTop - 10, x1 - x0 + 20, yBot - yTop + 20);
  });
  p.poly(pts, null, 5);
};
/** the big white hotel pillow under his head (card units) */
const pillow = (p: Pen, lt: number) => {
  const c = U(-0.97, 0.585), rx = M(0.35), ry = M(0.115);
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.6, nBot: 3.2, egg: 0, asym: 0, rot: 0, noise: 0.012, seed: 7 }, 60);
  p.shadedFill(pts, DM_PAL.pillow, DM_PAL.pillowDk, lt, rx, 0.35);
  p.clip(pts, () => {
    p.stroke(thru([c[0] - rx * 0.8, c[1] + ry * 0.2], [c[0], c[1] + ry * 0.45], [c[0] + rx * 0.8, c[1] + ry * 0.2], 10), 3, rgba(DM_PAL.pillowDk, 0.8));
    p.ell(c[0] - rx * 0.4, c[1] - ry * 0.45, rx * 0.35, ry * 0.18, rgba(WHITE, 0.7), 0);
  });
  p.inkRing(pts, 5, 6, 0.4);
  for (const sd of [-1, 1]) p.stroke(thru([c[0] + sd * rx * 0.97, c[1] - ry * 0.5], [c[0] + sd * rx * 1.06, c[1]], [c[0] + sd * rx * 0.97, c[1] + ry * 0.55], 6), 4, INK);
};
/** little cream stars scattered on the pyjama cloth (clipped by the caller) */
const pjStars = (p: Pen, x0: number, y0: number, x1: number, y1: number) => {
  const st = M(0.085);
  for (let i = Math.floor(x0 / st) - 1; i <= Math.ceil(x1 / st) + 1; i++) for (let j = Math.floor(y0 / st) - 1; j <= Math.ceil(y1 / st) + 1; j++) {
    const x = i * st + (j % 2 ? st * 0.5 : 0), y = j * st;
    local(p, x, y, 0.3 * ((i + j) % 3), () => { const s: P2[] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 4.5 : 10.5; s.push([Math.cos(a) * r, Math.sin(a) * r]); } p.poly(s, DM_PAL.pjStar, 0); });
  }
};
/** the periwinkle STAR PYJAMA TORSO (body frame): cream-piped collar, cream buttons */
const pjTorso = (p: Pen, s: BeanBed) => {
  const c = bodyU(s.hip, s.phi, 0, 0.25), RX = M(0.19), RY = M(0.255);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
    p.shadedFill(pts, DM_PAL.pj, DM_PAL.pjDk, s.lt, RX, 0.4);
    p.clip(pts, () => {
      pjStars(p, -RX, -RY, RX, RY);
      p.stroke([[-6, -RY], [-6, RY]], 5, DM_PAL.pjCuff);
      for (let i = 0; i < 4; i++) p.ell(8, -RY * 0.55 + i * RY * 0.36, 7.5, 7.5, DM_PAL.pjCuff, 2.6);
    });
    p.inkRing(pts, 5, 6, 0.4);
    for (const sd of [-1, 1]) { p.poly([[sd * 6, -RY * 0.98], [sd * 56, -RY * 1.04], [sd * 40, -RY * 0.68]], DM_PAL.pj, 4); p.stroke([[sd * 56, -RY * 1.04], [sd * 40, -RY * 0.68]], 4, DM_PAL.pjCuff); }
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.52);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.055), -M(0.05), M(0.055), M(0.06), 12), SKIN_B, 4.5));
};
/** the pyjama collar + shoulder peeking above the quilt under his chin (lying) */
const pjCollar = (p: Pen, k: number) => {
  if (k < 0.01) return;
  alpha(p, k, () => {
    const c = U(-0.6, 0.66);
    const pts = blobPts(c[0], c[1], { a: M(0.1), b: M(0.075), nTop: 2.2, nBot: 2.4, egg: 0, asym: 0, rot: 0.3, noise: 0.01, seed: 12 }, 40);
    p.poly(pts, DM_PAL.pj, 0); p.clip(pts, () => pjStars(p, c[0] - M(0.12), c[1] - M(0.1), c[0] + M(0.12), c[1] + M(0.1))); p.poly(pts, null, 5);
    p.stroke(thru([c[0] - M(0.08), c[1] - M(0.045)], [c[0] - M(0.04), c[1] - M(0.066)], [c[0] + M(0.01), c[1] - M(0.07)], 6), 4.4, DM_PAL.pjCuff);
  });
};


// ---- the mouths (head-local, B_A units; NEVER a tongue: open mouths are dark plum with a white top-teeth band) ----
const MOUTH_C = "#5a1424";
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m.kind) {
    case "curve": p.stroke(m.pts, 6.5); break;
    case "o": { const k = cl01(m.k); p.ell(0, MY + 8, 5 + 8 * k, 6 + 10 * k, MOUTH_C, 5); break; }
    case "grin": {
      const k = cl01(m.k), w = 24 + 8 * k, lo = 6 + 16 * k;
      if (k < 0.12) { p.stroke(thru([-w, MY + 2], [0, MY + 13], [w, MY + 2], 10), 6.5); break; }
      const m2: P2[] = [...thru([-w, MY - 2], [0, MY + 5], [w, MY - 2], 12), ...thru([w, MY - 2], [0, MY + lo + 8], [-w, MY - 2], 12).slice(1)];
      p.poly(m2, MOUTH_C, 0); p.clip(m2, () => p.poly(rrect(-w - 4, MY - 8, w + 4, MY + 6 + 2 * k, 3), WHITE, 0)); p.poly(m2, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
    }
  }
};

/** draw BEAN in bed (card units) */
export const drawBeanBed = (p: Pen, s: BeanBed) => {
  const olS = p.ol; p.ol = 5;
  pillow(p, s.lt);
  // the pyjama torso (sitting): it fades as he lies down / sits up so it never shows as a loose blob beside the head mid-move
  // (fix B10) fully opaque as soon as he sits (the duvet hides the lower part; no ghost body)
  if (s.sit > 0.06) pjTorso(p, s);
  pjCollar(p, 1 - cl01(s.sit * 3));
  // the sleeves go BEFORE the duvet (they tuck behind its edge); the fists are drawn OVER it
  dmArm(p, s.armL, s.dress, "arm"); dmArm(p, s.armR, s.dress, "arm");
  const yBot = U(0, 0.4)[1], x0 = U(s.quilt.x0, 0)[0], x1 = U(BED_X1 - 0.02, 0)[0];
  duvet(p, s.quilt, x0, x1, yBot, M(0.07), M(0.05));
  // a sleeve that rises ABOVE the duvet edge (the FOLLOW arm) is drawn again over it
  if (s.sign || (s.armR.W[1] < quiltTopAt(s.quilt, s.armR.W[0]) - M(0.12))) dmArm(p, s.armR, s.dress, "arm");
  // THE JOLT's hair ON END (behind the head)
  if (s.hairUp > 0.02) local(p, s.hc[0], s.hc[1], s.tilt, () => hairOnEnd(p, B_A, Math.min(1.1, s.hairUp), s.head.ph), HEAD_K * s.hk);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hk);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    // rosy cheeks
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const eye = (sd: -1 | 1, e: E1, gl: number) => {
      const w = cl01((e.wide ?? 0) - 0.35) / 0.7;
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (e.lid >= 0.92) {
          // ASLEEP: a clean closed happy U-lid (one smooth ink arc + two little lashes at the outer end)
          const rx = 26, ry = 30;
          p.ell(0, 0, rx * 1.18, ry * 1.18, SKIN_B, 0);
          p.stroke(thru([-0.82 * rx, 0.34 * ry], [0, 0.78 * ry], [0.82 * rx, 0.34 * ry], 12), 6.5);
          for (let k = 0; k < 2; k++) { const x0 = sd * (0.8 - 0.16 * k) * rx, y0 = (0.33 + 0.1 * k) * ry; p.stroke([[x0, y0], [x0 + sd * 9, y0 + 7 - 5 * k]], 4); }
        } else cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin: SKIN_B, iris: "#3a2214" });
        // the GLOSS: two extra round highlights on an OPEN eye (round + glossy, never a pinprick)
        const k = gl * cl01(1 - e.lid * 1.6);
        if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
      }, (1 + 0.22 * w) * (sd < 0 && s.eyes.L.lid >= 0.92 && e.lid < 0.5 ? 1.12 : 1)); // (fix A3) the ONE open eye a touch bigger still
    };
    eye(-1, s.eyes.R, s.glossR);
    eye(1, s.eyes.L, s.glossL);
    // THE BROWS (drawn here, over the fringe: the face's feeling reads through them): [inner, outer] dy (- = up)
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const e = sd < 0 ? s.eyes.R : s.eyes.L, w = 1 + 0.22 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 12 + (e.lid >= 0.92 ? 5 : 0);
      const b = s.brows, a: P2 = [sd * (EYE_X - 21), by + b[0]], c: P2 = [sd * (EYE_X + 21), by + b[1]], m: P2 = [sd * EYE_X, (a[1] + c[1]) / 2 - 4];
      p.g.lineCap = "round"; p.stroke(thru(a, m, c, 10), 8.5);
    }
    drawMouth(p, s.mouth);
  }, HEAD_K * s.hk);
  if (s.sign) drawSignAt(p, s.sign.grip, s.sign.s, s.sign.pf);
  dmArm(p, s.armL, s.dress, "hand"); dmArm(p, s.armR, s.dress, "hand");
  p.ol = olS;
};
/** THE FOLLOW SIGN: the pink pill board ("FOLLOW") on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSignAt = (p: Pen, grip: P2, s: number, pf: number) => {
  const c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H), o: P2 = pf > 0 ? c : grip;
  // board + pole ONE piece: rising it scales about the grip; in the poof it shrinks uniformly about the board centre
  local(p, o[0], o[1], 0, () => { p.g.translate(grip[0] - o[0], grip[1] - o[1]);
    // (cam pass) the pole stays STRAIGHT UP from the fist (beside his head, never slanting across it), meeting the board's left third
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    p.stroke([[b0[0] - M(0.006), b0[1]], [top[0] - M(0.006), top[1]]], 3, rgba(WHITE, 0.8));
    p.poly(rrect(c[0] - grip[0] - w / 2 + 6, c[1] - grip[1] - h / 2 + 8, c[0] - grip[0] + w / 2 + 6, c[1] - grip[1] + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, DM_PAL.follow, DM_PAL.followText);
  }, s);
};
/** the card-unit bbox points of BEAN in bed */
export const bedPts = (s: BeanBed): P2[] => {
  const a = HEAD_K * B_A * 1.75 * s.hk, pts: P2[] = [U(-1.34, 0.45), U(BED_X1, 0.38), U(BED_X1, s.quilt.top + s.quilt.lift + 0.04), [s.hc[0] - a, s.hc[1] - a], [s.hc[0] + a, s.hc[1] + a], [s.hc[0] - a, s.hc[1] + a], [s.hc[0] + a, s.hc[1] - a]];
  if (s.hairUp > 0.02) pts.push([s.hc[0] - a * 1.3, s.hc[1] - a * 1.45], [s.hc[0] + a * 1.3, s.hc[1] - a * 1.45]);
  for (const A of [s.armR, s.armL]) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0] - M(0.16), A.W[1] - M(0.16)], [A.W[0] + M(0.16), A.W[1] + M(0.16)]);
  if (s.sign) { const c = signC(s.sign); pts.push([c[0] - M(FOLLOW_W / 2 + 0.08), c[1] - M(FOLLOW_H / 2 + 0.08)], [c[0] + M(FOLLOW_W / 2 + 0.08), c[1] + M(FOLLOW_H / 2 + 0.08)]); }
  return pts;
};
