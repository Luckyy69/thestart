// OWNER: agent c (cast). BEAN + PAL + PIP SEATED for "Laugh" (every shot): each ONE seated character drawn on THREE camera-exact layers of
// the same card (the plane z = story seatAt(who, id)[2], yaw 0; card units = world metres x UM about PARK: x = 300 + wx * UM, y = 975 - wy * UM,
// so every drawn point IS its world point on that plane, and contract points (the FOLLOW board) project onto it exactly for the shot camera):
//   BODY  (the card plane)        the top (BEAN's coral sweatshirt / PAL's mint tee / PIP's lilac hoodie), the head (rlHead: BEAN = messy
//                                 brown hair + his red cartoon nose; PAL = CURLY GINGER hair + a peach nose; PIP = a short dark BOB under a
//                                 soft yellow BEANIE + a peach nose) + CUTE CARTOON EYES / CLOSED CRESCENT laughing eyes
//   LAP   (nearer by LAP_DZ)      the shorts + the knee socks on the seat (BEAN: THE BENCH in shots 1 + 4, his POUF in 2 + 3; PAL + PIP:
//                                 their poufs), the legs hanging to the lawn / blanket
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (no thumb, no fingers: nothing can protrude) + THE PHONE
//                                 (BEAN: a plain rounded slab held FLAT-ish at CHEST height, screen toward him, no logo / icons / text)
//   SIGN  (behind by SIGN_DZ)     the FOLLOW sign (board + pole ONE piece about his RIGHT fist; shot 4)
// SEAT RULES: upright, hands at CHEST height and above (clamped: CHEST_MIN), mittens only (open palms / fists / mittens: never a lone digit,
// never a thumbs-up), arms short + bent + sleeved, never across a face, never at the belly / hips; every transition LIFTED (mixArm).
// FACES: laughing = CLOSED crescent eyes + a CLOSED wide grin (never an open mouth, no tongue); deadpan = half lids, eyes down at the phone,
// a flat closed mouth.
// LEAD PLACEHOLDER (the mosquito seated kit re-pointed: per-shot seats, three sitters, the phone, crescent eyes). agent c BUILDS: THE PHONE
// DEADPAN (frame 0), the tiny lone "ha" (112-128), the look up at the cloud, the group's belly laughs + bounce + mitten pats, the "JOKES?"
// shrug (open palms at chest), "The rest?" calm smiles, PIP's bye-bye wave (open mitten at shoulder height), THE BURST, BEAN's blank beat ->
// joins late, the warm "I like you" look, FOLLOW (the sign about his RIGHT fist, the phone in his LEFT mitten; gone with THE POOF on 774),
// the phone back in both mittens = frame 0.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, LG_PAL, PARK, FPS, BEAN_BENCH_X, FOLLOW_C, FOLLOW_W, FOLLOW_H, k1, cycSin, beatPh, BEAT_P, Sitter, seatAt,
  blinkAt, friendBlinkAt, phoneAt, followAt, beanMoodAt, friendMoodAt, laughBounce, jokesAt, memeAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const P = LG_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pip", "pal", "bean"];
export const SEAT_SC = 1;
/** a sitter's seated card for shot id (PARK origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [PARK[0], PARK[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the lap on the seat, the hands in front of the chest */
export const LAP_DZ = 0.18, HAND_DZ = 0.42;
/** the lap layer's depth: on THE BENCH it tucks behind the seat front (0.18); on a LOW FLOOR CUSHION it sits in front of the cushion's bulge */
export const lapDz = (who: Sitter, id: number) => (onCushion(who, id) ? 0.36 : LAP_DZ);
/** (QA fix A3) a sitter on a LOW floor cushion (sits cross-legged, the whole body lower by the seat drop) vs on THE BENCH */
export const onCushion = (who: Sitter, id: number) => seatAt(who, id)[1] < 0.4;
/** world metres (PARK-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y): chest height */
const CHEST_MIN = 0.86;
/** the current sitter's seat drop (m: 0 on THE BENCH; < 0 on a low cushion): every body height in sitState is shifted by it */
let SY = 0;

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
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + SY)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
const nrm = (v: V3u): V3u => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const FWD = 0.6;
/** blend a -> b through the way-point m (u 0..1) */
const viaArm = (J: Proj, a: MArm, m: MArm, b: MArm, u: number) => (u <= 0 ? a : u >= 1 ? b : u < 0.5 ? mixArm(J, a, m, sm(u * 2), 0.02) : mixArm(J, m, b, sm(u * 2 - 1), 0.02));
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
/** THE PHONE (world m): a plain rounded slab (no logo, no icons, no text), seen from its back with a thin glowing screen edge on top */
export const PHONE_W = 0.12, PHONE_H = 0.19;
export type Phone = { c: P2; k: number; glow: number; one: number } | null;
/** the FOLLOW sign: grip = the fist's palm (card units), s = its scale about the grip */
export type Sign = { grip: P2; s: number } | null;
/** the FOLLOW grip (PARK-local world, card plane; chest height, BEAN's RIGHT = screen-left) + the board offset from the grip (m) */
const GRIP_W: P2 = [BEAN_BENCH_X - 0.38, 1.0], BOARD_D: P2 = [FOLLOW_C[0] - GRIP_W[0], FOLLOW_C[1] - GRIP_W[1]];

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

export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; crescent: [number, number]; brows: [number, number]; mouth: Mouth; blush: number; gloss: number; heavy: number;
  armR: MArm; armL: MArm; phone: Phone; sign: Sign;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Fm = who === "bean" ? null : friendMoodAt(t, who), Ph = phoneAt(t), Fo = followAt(t), Me = memeAt(t);
  const blink = bean ? blinkAt(t).any : friendBlinkAt(t, who);
  const bounce = laughBounce(t, who);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : who === "pal" ? 0.37 : 0.71) + 0.012 * bounce;
  const phi = 0;
  const seat = seatAt(who, id);
  SY = seat[1] - 0.45;
  const hip: P2 = [seat[0] - PARK[0], HIP_Y + SY + br * 0.4];
  /** a body-relative card point: world x, the height as on THE BENCH (shifted by the seat drop) */
  const Uy = (x: number, y: number): P2 => U(x, y + SY);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (who === "pal") { h.hairCol = P.palHair; h.noseHide = true; }
  if (who === "pip") { h.hairCol = P.pipHair; h.noseHide = true; }
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }];
  let crescent: [number, number] = [0, 0];
  let brows: [number, number] = [0, 0], blush = 0.3, gloss = 0.45, heavy = 0, mouth: Mouth = curve(16, dSmile);
  let headDy = 0, tilt = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k), glassy: lerp(e.glassy ?? 0, o.glassy ?? e.glassy ?? 0, k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  const laughFace = (k: number) => {
    // THE LAUGH: closed crescent eyes, brows up, a wide CLOSED grin, rosy cheeks, the head tipped back a touch + bouncing
    if (k <= 0.001) return;
    crescent = [Math.max(crescent[0], sm((k - 0.25) / 0.3)), Math.max(crescent[1], sm((k - 0.25) / 0.3))];
    setBrows([-12, -12], k); blush = lerp(blush, 0.75, k); heavy *= 1 - k;
    mouth = k > 0.12 ? { kind: "grin", k } : curve(18, dSmile);
    headDy += 0.02 * bounce; tilt += 0.04 * k * (who === "pip" ? -1 : 1);
  };
  if (bean) {
    brows = [-14, -12];
    // THE PHONE DEADPAN (frame 0): half lids, eyes down at the phone, a flat closed mouth
    if (Bm.deadpan > 0.001) { const k = Bm.deadpan; setEyes({ lid: 0.44, bot: 0.1, wide: 0.3, look: [0.05, 0.45] }, k); setBrows([-26, -20], k); heavy = 0; if (k > 0.4) mouth = curve(11, dFlat); }
    // the look up at the sky as the cloud covers the sun
    if (Bm.look > 0.001) { const k = Bm.look; setEyes({ lid: 0.05, wide: 0.5, look: [0.25, -0.75] }, k); setBrows([-26, -22], k); heavy *= 1 - k; }
    // the tiny lone "ha": a small closed smile, ONE squinty eye (his LEFT)
    if (Bm.tiny > 0.001) { const k = Bm.tiny; crescent = [0, sm(k)]; setEyes({ lid: 0.12, bot: 0.15, look: [0.3, 0.1] }, sm(k)); setBrows([-14, -11], sm(k)); mouth = curve(10, (u) => 4 + 5 * (1 - u * u)); blush = lerp(blush, 0.45, k); }
    // the blank beat: round eyes looking from one friend to the other, a closed mouth
    if (Bm.blank > 0.001) { const k = Bm.blank; setEyes({ lid: 0, wide: 0.7, look: [0.7 * Math.sin((f - 564) * 0.35), 0] }, k); setBrows([-10, -10], k); mouth = curve(7, dFlat); }
    laughFace(Bm.laugh);
    if (Bm.grin > 0.001) { const g = Bm.grin; setEyes({ bot: 0.14, wide: 0.5, look: [0, 0] }, g); setBrows([-13, -11], g); blush = lerp(blush, 0.65, g); heavy *= 1 - g; mouth = g > 0.12 ? { kind: "grin", k: g } : curve(18, dSmile); headDy += 0.016 * Fo.nod; tilt += 0.03 * Fo.nod; }
  } else if (Fm) {
    if (Fm.rest > 0.001) { const k = Fm.rest; setEyes({ lid: 0.1, bot: 0.2, wide: 0.35, look: [who === "pal" ? 0.4 : -0.4, 0] }, k); }
    if (Fm.warm > 0.001) { const k = Fm.warm; setEyes({ lid: 0.25, bot: 0.25, wide: 0.3, look: [who === "pal" ? -0.4 : -0.6, 0] }, k); blush = lerp(blush, 0.7, k); }
    laughFace(Fm.laugh);
    // the "JOKES?" shrug: eyes open again, glancing at each other, brows up
    if (Fm.shrug > 0.001) { const k = Fm.shrug; crescent = [crescent[0] * (1 - k), crescent[1] * (1 - k)]; setEyes({ wide: 0.55, look: [who === "pal" ? 0.7 : -0.7, 0] }, k); setBrows([-15, -9], k); }
    if (Fm.wave > 0.001) { const k = Fm.wave; setEyes({ bot: 0.2, wide: 0.5, look: [0, 0] }, k); mouth = curve(16, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: Math.max(e.lid, blink) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0], hb[1] - M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  const PR: V3u = [-0.4, 0.85, 0.3], PL: V3u = [0.4, 0.85, 0.3];
  const MIDL: V3u = [0.5, 1, 0.2], WAVE_P: V3u = [1, 0.15, 0.25];
  // FREE REST: both mittens loosely together in front of the CHEST (never lower)
  const restR = armTo(J, SR, Uy(hip[0] - 0.085, 0.93), 0.18, 1.0, PR), restL = armTo(J, SL, Uy(hip[0] + 0.085, 0.93), 0.18, -1.0, PL);
  let armR = restR, armL = restL;
  // ---- LAUGHING: OPEN mittens patting together in front of the CHEST, one soft pat per beat ----
  const lk = bean ? Bm.laugh : Fm!.laugh;
  const pw = Ph.bean > 0 && bean ? 0 : sm((lk - 0.3) / 0.4);
  if (pw > 0.001) {
    const bp = beatPh(f) * BEAT_P, d = Math.min(bp, BEAT_P - bp), shut = Math.exp(-((d / 2.4) ** 2));
    const gap = 0.055 + 0.08 * (1 - shut), y = 0.885;
    const cR = armTo(J, SR, Uy(hip[0] - gap, y), 0.3, 0.8, PR, 1), cL = armTo(J, SL, Uy(hip[0] + gap, y), 0.3, -0.8, PL, 1);
    armR = mixArm(J, armR, cR, pw, -0.03); armL = mixArm(J, armL, cL, pw, 0.04);
  }
  // ---- the "JOKES?" SHRUG (friends): SHORT bent sleeves, both OPEN four-lobe palms at SHOULDER height just outside the shoulders, splayed
  // outward (QA fix A2: the palms stay inside the sitter's own half-width, so no sleeve ever reaches a neighbour; the elbows tuck forward) ----
  if (Fm && Fm.shrug > 0.001) {
    const k = Fm.shrug, y = 1.06, SP: V3u = [0.3, 0.75, 0.75];
    // the INNER palm (toward the neighbour) stays tucked by the shoulder, the outer one splays a little wider
    const pR = who === "pip" ? 0.15 : 0.23, pL = who === "pal" ? 0.15 : 0.23;
    const sR = armTo(J, SR, Uy(hip[0] - pR, y), 0.16, -0.5, [-SP[0], SP[1], SP[2]], 1), sL = armTo(J, SL, Uy(hip[0] + pL, y), 0.16, 0.5, SP, 1);
    // blended in TARGET space (the palm slides sideways at chest height, ONE IK solve per frame): no elbow flip, no upright tube in-between
    const tb = (a: MArm, b: MArm, Pc: P2, ang: number, pole: V3u) => {
      const pa = palmOf(a), q: P2 = [lerp(pa[0], Pc[0], k), lerp(pa[1], Pc[1], k)];
      const pl = nrm([lerp(a.pole[0], pole[0], k), lerp(a.pole[1], pole[1], k), lerp(a.pole[2], pole[2], k)]);
      return k >= 1 ? b : armTo(J, a.S3, q, lerp(a.W3[2] / UM, 0.16, k), lerpAng(a.a, ang, k), pl, lerp(a.flat, 1, k));
    };
    armR = tb(armR, sR, palmOf(sR), -0.5, [-SP[0], SP[1], SP[2]]); armL = tb(armL, sL, palmOf(sL), 0.5, SP);
  }
  // ---- PIP's BYE-BYE WAVE (his LEFT = screen-right): a short bent sleeve, the OPEN mitten at SHOULDER height, a side wiggle ----
  if (who === "pip" && Me.wave > 0.001) {
    const sw = Math.sin((f - 540) * 0.6), wv = armTo(J, SL, Uy(hip[0] + 0.38 + 0.015 * sw, 1.05), 0.14, 0.45 + 0.3 * sw, WAVE_P, 1);
    const md = armTo(J, SL, Uy(hip[0] + 0.38, 0.95), 0.12, 0.25, MIDL, 0.5);
    armL = viaArm(J, armL, md, wv, Me.wave);
  }
  // ---- THE PHONE (BEAN, shots 1 + 4): in both mittens at chest (shot 4: the LEFT mitten alone while the RIGHT holds FOLLOW) ----
  let phone: Phone = null;
  if (bean && Ph.bean > 0) {
    const one = Ph.one, c: P2 = Uy(hip[0] + 0.04 * one, 1.0), z = 0.16, kk = J.k(M(z));
    phone = { c, k: kk, glow: Ph.glow, one };
    const hw = M(PHONE_W / 2) * kk + M(0.02);
    const tap = 0.025 * Ph.tap;
    const lo = M(PHONE_H) * 0.42 * kk * 0.55;
    const gR = armTo(J, SR, [c[0] - hw + M(tap * 1.4), c[1] + lo - M(tap * 2.2)], z + 0.01, 0.45, PR), gL = armTo(J, SL, [c[0] + hw, c[1] + lo], z + 0.01, -0.45, PL);
    armR = gR; armL = gL;
  }
  // ---- FOLLOW (shot 4): the sign in BEAN's RIGHT fist at chest height (board + pole ONE piece scaling about the fist); gone with THE POOF ----
  let sign: Sign = null;
  if (bean && id === 4) {
    const toGrip = f < 778 ? 1 : 1 - k1(f, [[778, 0], [792, 1]]);
    if (toGrip > 0.001) {
      // the empty hand OPENS into a palm as the sign poofs (774-777: never an empty raised fist), then returns to the phone
      const gripA = armTo(J, SR, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), 0.12, 0.05, PR, Math.max(1 - k1(f, [[708.5, 0], [711, 1]]), k1(f, [[774, 0], [777, 1]])));
      armR = mixArm(J, armR, gripA, toGrip, 0.03);
      if (Fo.sign > 0.02) sign = { grip: palmOf(armR), s: Math.min(Fo.sign, 1.08) };
    }
  }
  void jokesAt;
  return { who, id, f, lt, hip, phi, hc, tilt, br, head: h, eyes, crescent, brows, mouth, blush, gloss, heavy, armR, armL, phone, sign };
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
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : s.who === "pal" ? [P.palShirt, P.palShirtDk] : [P.pipShirt, P.pipShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved top, a cream neckline (PIP: a hood roll behind the neck) */
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), c = bodyU(s.hip, s.phi, 0, 0.25 + s.br * 0.3), RX = M(0.205), RY = M(0.27);
  if (s.who === "pip") { const hd = bodyU(s.hip, s.phi, 0, 0.5); p.ell(hd[0], hd[1], M(0.15), M(0.06), c1, 5); }
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    p.clip(pts, () => p.stroke(thru([-M(0.07), -RY * 0.9], [0, -RY * 0.74], [M(0.07), -RY * 0.9], 10), 10, P.cuff));
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
};
/** the lap: on THE BENCH the shorts (thighs on the seat) + the knee socks down to the ground (hidden behind the seat front); on a LOW
 *  FLOOR CUSHION (QA fix A3) the legs FOLD cross-legged: one wide low shorts mass from the hips out to two round knees resting on the
 *  blanket, the two short sock shins lying crossed ON THE BLANKET in front (ground height, far below the hips) with the feet tucked by the
 *  knees: nothing tall, thin or tube-like anywhere near the hips */
const lap = (p: Pen, s: Sit) => {
  const shorts = s.who === "bean" ? P.shorts : s.who === "pal" ? P.palShorts : P.pipShorts;
  if (onCushion(s.who, s.id)) {
    const hx = s.hip[0], hy = s.hip[1] - s.br * 0.4, sdk = s.who === "bean" ? P.shortsDk : "#2a2a3a";
    p.g.lineCap = "round"; p.g.lineJoin = "round";
    // the crossed shins ON the blanket (behind the shorts' lower edge): short, thick, low; each foot a soft round toe-cap by the far knee
    for (const sd of [-1, 1]) {
      const a0 = U(hx + sd * 0.2, 0.085), a1 = U(hx - sd * 0.14, 0.05);
      p.stroke([a0, a1], M(0.1) + 10, INK); p.stroke([a0, a1], M(0.1), P.sock);
    }
    for (const sd of [-1, 1]) {
      const ft = U(hx - sd * 0.17, 0.05);
      const foot = blobPts(ft[0], ft[1], { a: M(0.06), b: M(0.045), nTop: 2.2, nBot: 2.6, egg: 0, asym: 0, rot: -sd * 0.2, noise: 0.02, seed: 9 + sd }, 40);
      p.shadedFill(foot, P.sock, "#d8c0a8", s.lt, M(0.06), 0.4); p.inkRing(foot, 4.5, 5, 0.4);
    }
    // the shorts: ONE wide low rounded mass (waist -> the two knees on the blanket); a soft crease between the legs
    const pts: P2[] = thru(U(hx - 0.15, hy + 0.03), U(hx - 0.25, hy - 0.1), U(hx - 0.27, 0.12), 10)
      .concat(thru(U(hx - 0.26, 0.07), U(hx - 0.12, 0.1), U(hx, 0.13), 8))
      .concat(thru(U(hx + 0.12, 0.1), U(hx + 0.26, 0.07), U(hx + 0.27, 0.12), 8))
      .concat(thru(U(hx + 0.25, hy - 0.1), U(hx + 0.15, hy + 0.03), U(hx, hy + 0.045), 10));
    p.shadedFill(pts, shorts, sdk, s.lt, M(0.26), 0.35); p.inkRing(pts, 5, 6, 0.4);
    // the two round knees (soft highlights, no knob: they sit IN the outline) + the crease
    for (const sd of [-1, 1]) { const kc = U(hx + sd * 0.19, 0.13); p.ell(kc[0], kc[1] - M(0.02), M(0.045), M(0.022), rgba(WHITE, 0.16), 0); }
    p.stroke(thru(U(hx, hy - 0.05), U(hx + 0.005, 0.2), U(hx, 0.15), 8), 3.5, rgba(INK, 0.45));
    return;
  }
  // ON THE BENCH: the lap = ONE wide soft shorts mass on the seat (the thighs come toward the lens), its front edge resting on the seat
  // cushion; the shins hang hidden behind the seat front (nothing tall, thin or knob-like at the hips)
  const hx = s.hip[0], sdk = s.who === "bean" ? P.shortsDk : "#2a2a3a";
  const pts: P2[] = thru(U(hx - 0.16, 0.6), U(hx - 0.215, 0.52), U(hx - 0.2, 0.45), 10)
    .concat(thru(U(hx - 0.19, 0.43), U(hx, 0.445), U(hx + 0.19, 0.43), 12))
    .concat(thru(U(hx + 0.2, 0.45), U(hx + 0.215, 0.52), U(hx + 0.16, 0.6), 10));
  p.shadedFill(pts, shorts, sdk, s.lt, M(0.2), 0.35); p.inkRing(pts, 5, 6, 0.4);
  p.g.lineCap = "round"; p.stroke(thru(U(hx, 0.56), U(hx + 0.004, 0.5), U(hx, 0.455), 8), 3.5, rgba(INK, 0.4));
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
/** the MITTEN: one round paddle (no thumb, no fingers); flat 1 = the OPEN PALM (one smooth convex outline + soft lobes) */
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 4.5 * f, lob = l * 0.34 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  // the top (fingers), right -> left: a flat-topped super-ellipse minus three equal V-soft dips (= four equal lobes)
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 2.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  // the bottom (the heel of the hand, toward the wrist): a soft half-ellipse, left -> right
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  const dips: P2[] = [-0.5, 0, 0.5].map((ux) => [ux * w, cy - l * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex) + lob]);
  return { pts, w, l, cy, dips };
};
/** draw one mitten (open palm / fist) at card point W, angle a, scale k (cast_lg_sci uses it too: ONE mitten design) */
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
/** THE PHONE: a plain rounded dark slab seen from the back, tipped toward him (a thin glowing screen edge along its top), no logo */
const drawPhone = (p: Pen, ph: NonNullable<Phone>) => {
  const w = M(PHONE_W) / 2, h = M(PHONE_H) * 0.42;
  local(p, ph.c[0], ph.c[1], -0.08, () => {
    p.poly(rrect(-w, -h, w, h, 14), P.phone, 4.6);
    p.poly(rrect(-w * 0.86, -h - 7, w * 0.86, -h + 3, 5), rgba(P.phoneGlow, 0.5 + 0.5 * ph.glow), 0);
    p.ell(0, -h * 0.2, w * 0.5, h * 0.25, rgba(WHITE, 0.08), 0);
    p.stroke([[-w * 0.8, h * 0.55], [w * 0.8, h * 0.55]], 4, P.phoneDk);
  }, ph.k);
};
/** THE FOLLOW SIGN: the pink pill board on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const grip = sg.grip, c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H);
  local(p, grip[0], grip[1], 0, () => {
    // the pole goes STRAIGHT UP out of the fist (screen-left of his ear) into the board's left part: never behind his head
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, P.follow, P.followText);
  }, sg.s);
};
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
export const signC = (sg: NonNullable<Sign>): P2 => signCenter(sg.grip, sg.s);
/** a soft DOT EYE (head-local, centred on the eye): lid 0 open .. 1 shut, look shifts the dot, bot a small lower squint */
const dotEye = (p: Pen, e: E1, gloss: number) => {
  const lid = cl01(e.lid), rx = 15 + 3 * cl01(e.wide ?? 0), ry = 20 + 3 * cl01(e.wide ?? 0), lk = e.look ?? [0, 0];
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
/** BODY layer: the torso + the head + the face (+ PAL's ginger curls, PIP's bob + beanie) */
export const drawSitBody = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      // PAL's CURLY GINGER hair: a ring of round curls over the cap + a soft peach nose
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
    }
    if (s.who === "pip") {
      // PIP's short dark BOB (two soft side lobes to the jaw) under a soft YELLOW BEANIE (a dome + a ribbed cuff + a pom)
      for (const sd of [-1, 1]) p.ell(sd * B_A * 0.9, -0.05 * B_A, 0.26 * B_A, 0.55 * B_A, P.pipHair, 4.5);
      const hat: P2[] = [];
      for (let i = 0; i <= 24; i++) { const a = Math.PI * (1 + i / 24); hat.push([Math.cos(a) * B_A * 1.02, -0.42 * B_A + Math.sin(a) * B_A * 0.72]); }
      p.poly(hat, P.pipHat, 4.6);
      p.poly(rrect(-B_A * 1.06, -0.5 * B_A, B_A * 1.06, -0.3 * B_A, 14), P.pipHatDk, 4.2);
      p.ell(0, -1.18 * B_A, 0.17 * B_A, 0.15 * B_A, P.pipHat, 4.2);
    }
    if (s.who !== "bean") { p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0); }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const eye = (sd: -1 | 1, e: E1, cr: number) => {
      const w = cl01((e.wide ?? 0) - 0.35) / 0.7;
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (cr > 0.5) {
          // THE LAUGHING EYE: a CLOSED happy crescent (an arch, ink)
          p.g.lineCap = "round"; p.stroke(thru([-19, 8], [0, -12], [19, 8], 12), 8.5);
          return;
        }
        // (QA fix B7 + C1) SOFT DOT EYES: a dark rounded oval + two shines (no white ring, no lashes, no under-eye lines); the lid cuts
        // its top FLAT (one clean lid line), a shut eye is one soft arc
        dotEye(p, e, s.gloss);
      }, 1 + 0.06 * w);
    };
    eye(-1, s.eyes[0], s.crescent[0]); eye(1, s.eyes[1], s.crescent[1]);
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const e = sd < 0 ? s.eyes[0] : s.eyes[1], w = 1 + 0.22 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 12 - (s.who === "pip" ? 0 : 0);
      const b = s.brows, a: P2 = [sd * (EYE_X - 21), by + b[0]], c: P2 = [sd * (EYE_X + 21), by + b[1]], m: P2 = [sd * EYE_X, (a[1] + c[1]) / 2 - 4];
      p.g.lineCap = "round"; p.stroke(thru(a, m, c, 10), 8.5);
    }
    drawMouth(p, s.mouth);
  }, HEAD_K);
  p.ol = olS;
};
export const drawSitLap = (p: Pen, s: Sit) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** HANDS layer: the sleeves, the phone, the mittens (over the phone's sides) */
export const drawSitHands = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  if (s.phone) drawPhone(p, s.phone);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.25, 0), bodyU(s.hip, s.phi, 0.25, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.34, -0.03), U(s.hip[0] + 0.34, 0.7)];
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.phone) pts.push([s.phone.c[0] - M(0.1) * s.phone.k, s.phone.c[1] - M(0.1) * s.phone.k], [s.phone.c[0] + M(0.1) * s.phone.k, s.phone.c[1] + M(0.1) * s.phone.k]);
  return pts;
};
/** THE SIGN layer (a card BEHIND BEAN's body plane by SIGN_DZ; THE POOF lives between this layer and his body) */
export const SIGN_DZ = 0.14;
export const drawSitSign = (p: Pen, s: Sit) => { if (s.sign) { const olS = p.ol; p.ol = 5; drawSign(p, s.sign); p.ol = olS; } };
export const signPts = (s: Sit): P2[] => {
  if (!s.sign) return [];
  const c = signC(s.sign), k = s.sign.s;
  return [[c[0] - M(FOLLOW_W / 2 + 0.06) * k, c[1] - M(FOLLOW_H / 2 + 0.06) * k], [c[0] + M(FOLLOW_W / 2 + 0.06) * k, c[1] + M(FOLLOW_H / 2 + 0.06) * k], [s.sign.grip[0] - M(0.05), s.sign.grip[1] + M(0.06)]];
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
