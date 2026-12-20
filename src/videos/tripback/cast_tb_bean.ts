// OWNER: agent c (cast). BEAN (DRIVING the tiny round open-top car) + PAL (the passenger with his ROUND snack) for "Tripback" (every
// shot): each ONE character drawn on TWO camera-exact layers of the same card (a camera-facing card standing in the car at the seat:
// O = story carW(t, [seat x, 0, seat z]) (it rides with the car + its bounce), yaw facing the shot camera; card units = metres x UM about O:
// x = 300 + wx * UM, y = 975 - wy * UM; the seat cushion is at story SEAT_BEAN / SEAT_PAL[1]):
//   BODY  (the card plane)        the top (BEAN's TEAL knit / PAL's CORAL shirt), the head (rlHead: BEAN = messy brown hair + his red cartoon
//                                 nose; PAL = CURLY BLACK hair), the face (one feeling per line: story beanMoodAt / palMoodAt), hair blowing in
//                                 the wind (windAt), PAL's chewing cheeks (palMoodAt.chew), sweat
//   HANDS (nearer by HAND_DZ)     the sleeves + round MITTENS + PAL's ROUND SNACK
// The car's DOOR + body (car.ts, 3D) hide everything below the door line: no legs are drawn.
// RULES (channel): BEAN = ONE smooth fist on TOP of the fat round steering wheel (story steerPt) + his OTHER arm resting along the DOOR top
// (never two fists side by side at the chest, never both hands on the wheel at the chest); PAL = his ROUND SNACK in ONE fist at his SHOULDER
// side (palSnackAt) + his other arm along HIS door top. Mittens only (four-lobe open palms / smooth fists: no thumbs, no lone digit), arms short
// + bent + sleeved, never across a face, never at the belly / hips; every transition LIFTED (mixArm). No tongue, no open mouth. NEVER a hand at
// the nose, the mouth or the eye. Faces always in frame.
// LEAD PLACEHOLDER (step's seated mitten kit re-pointed into the car). agent c BUILDS + tunes: frame 0's beaming whoosh-past (+ the loop tail),
// the cheerful drive, IT FLIES BY (thrilled), the look up at the cloud (both), the curious look at the bubble, the BORED long way there, THE
// BRACE (squint + grip), the SURPRISE at home (eyes pop), thinking, the sheepish grin into the lens; PAL's calm, the DEADPAN unwrapping + the
// one bite ON 534 + chewing, the amused smile.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, TB_PAL, FPS, SNACK_R, cycSin, Sitter, seatLocal, carW, carAt, STEER_C, STEER_R, STEER_TILT, DOOR_Y, CAR_W, blinkAt, palBlinkAt, beanMoodAt, palMoodAt,
  palSnackAt, braceAt, windAt, pair,
} from "./story";
import { Card, unitW, cardOf, camB } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";
import { WHEEL_C } from "./car_dims";

const P = TB_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** BEAN sits a touch forward on his seat (an eager driver): his wheel arm stays short + bent */
export const BEAN_FWD = 0.08;
/** a character's card at t (shot id's camera): standing in the car at the seat (ground level under it, + the bounce), facing the camera */
export const seatK = (who: Sitter, id: number, t: number): Card => {
  const L = seatLocal(who), O = carW(t, [L[0], 0, L[2] + (who === "bean" ? BEAN_FWD : 0)]);
  return cardOf(O, SEAT_SC, camB(id, Math.round(t * FPS)).C, 0.5 * carAt(t).lean);
};
/** the hands layer's depth offset (m toward the lens) */
export const HAND_DZ = 0.42;
/** the hands layer's depth offset for a sitter + camera C (m toward the lens): HAND_DZ, but for BEAN pushed out just IN FRONT of the steering
 *  wheel's top whenever the camera looks from ahead (so his fist sits ON the rim, never swallowed behind it); smooth in the camera */
export const handDz = (who: Sitter, t: number, C: V3, K: Card): number => {
  if (who !== "bean") return HAND_DZ;
  const top = carW(t, [WHEEL_C[0], WHEEL_C[1] + STEER_R, WHEEL_C[2] + 0.08]), v: V3 = [C[0] - K.O[0], 0, C[2] - K.O[2]], l = Math.hypot(v[0], v[2]) || 1;
  const d = ((top[0] - K.O[0]) * v[0] + (top[2] - K.O[2]) * v[2]) / l;
  return Math.max(HAND_DZ, d + 0.14);
};
/** metres (card-local about O) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y for a hip at HIP_Y): chest height; YO = the drawn character's hip offset (floor / seat) */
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
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0, low = false): MArm => {
  // (low = the relaxed REST pose only: a smooth fist hanging at the SIDE, out from the body, may sit under chest height)
  const Pq: P2 = low ? Pc : [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + YO - CHEST_PAL)[1])];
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
  // (safety) a hand OPENS early on its way up + closes late on its way down: a raised hand is always an open four-lobe palm, never a half fist
  const fu = b.flat > a.flat ? cl01(u * 2.5) : cl01(u * 2.5 - 1.5);
  return solve(J, S, [W[0], W[1] - up, W[2]], [pl[0], pl[1], pl[2] + fz], lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, sm(fu)));
};

// ---------------- PAL's ROUND SNACK (held item) ----------------
/** THE SNACK as drawn (card units): c = its centre between PAL's mittens at chest height, k = depth scale, bite = the crunch envelope */
export type Snack = { c: P2; k: number; bite: number; unwrap: number; crinkle: number } | null;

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


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; behindR: boolean; behindL: boolean; door: "R" | "L"; snack: Snack; puff: number; floor: number; sq: number; wind: number; wdir: P2; joy: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Sn = palSnackAt(t), Br = braceAt(t), wind = windAt(t), snackOn = !bean && id === 4;
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  // the seat cushion height (card-local y; the card's O is the ground under the seat)
  const base: V3 = [0, seatLocal(who)[1], 0];
  const sq = 0;
  YO = base[1] + 0.06 - HIP_Y; CHEST_PAL = 0.05;
  const hip: P2 = [base[0] + (bean ? 0.004 * Br.shake * (pair(f)) : 0), HIP_Y + YO + br * 0.4];
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  h.noNostrils = true;
  // default look: BEAN ahead down the road, PAL at BEAN
  const lk0: P2 = bean ? [0.1, 0.1] : [-0.55, 0.15];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0, puff = 0, joy = 0;
  const hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    if (Bm.beam > 0.001) { const k = Bm.beam; setEyes({ lid: 1, bot: 0.25 }, cl01(k * 2)); joy = k; setBrows([-8, -6], k); blush = lerp(blush, 0.85, k); mouth = { kind: "grin", k: 0.6 + 0.4 * k }; blink = 0; }
    if (Bm.happy > 0.001) { const k = Bm.happy; setEyes({ lid: 0.15, bot: 0.15 }, k); mouth = curve(13, dSmile); }
    if (Bm.zip > 0.001) { const k = Bm.zip; wide = Math.max(wide, 0.6 * k); browUp = Math.max(browUp, 10 * k); mouth = { kind: "grin", k: 0.7 * k }; }
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.6, look: [-0.3, -0.85] }, k); setBrows([-11, -5], k); wide = Math.max(wide, 0.5 * k); headDy -= 0.015 * k; blink = 0; }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0.05, wide: 0.5, look: [0.3, -0.85] }, k); setBrows([-7, -1], k); browUp = Math.max(browUp, 8 * k); }
    if (Bm.bored > 0.001) { const k = Bm.bored; setEyes({ lid: 0.55, bot: 0.1, look: [0, 0.2] }, k); setBrows([4, 2], k); mouth = curve(9, dFlat); headDy += 0.01 * k; }
    if (Bm.brace > 0.001) { const k = Bm.brace; setEyes({ lid: 0.9, bot: 0.3 }, k); setBrows([8, -4], k); mouth = curve(10, dWavy); sweat = Math.max(sweat, 0.5 * k); blink = 0; }
    if (Bm.surprised > 0.001) { const k = Bm.surprised; wide = Math.max(wide, k); setEyes({ look: [0, 0] }, k); setBrows([-16, -10], k); mouth = curve(7, dWavy); blink = 0; }
    if (Bm.think > 0.001) { const k = Bm.think; setEyes({ lid: 0.05, bot: 0.05, look: [0.55, -0.7] }, k); setBrows([-10, -5], k); browUp = Math.max(browUp, 11 * k); mouth = curve(7, (u) => 6 + 3 * u); tilt -= 0.06 * k; blush = lerp(blush, 0.5, k); }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.sheepish > 0.001) { const g = Bm.sheepish; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.9, g); mouth = g > 0.4 ? { kind: "grin", k: 0.55 * g } : curve(14, dSmile); }
  } else {
    if (Pm.calm > 0.001) { const k = Pm.calm; setEyes({ lid: 0.1, bot: 0.14 }, k); mouth = curve(11, dSmile); }
    if (Pm.lookUp > 0.001) { const k = Pm.lookUp; setEyes({ lid: 0, wide: 0.55, look: [-0.3, -0.85] }, k); setBrows([-10, -4], k); wide = Math.max(wide, 0.5 * k); headDy -= 0.012 * k; blink = 0; }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1, look: [-0.6, 0.1] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    if (Math.abs(Pm.chew) > 0.001) puff = Math.max(puff, 0.3 * (0.5 + 0.5 * Pm.chew));
    if (Sn.bite > 0.05) { puff = Math.max(puff, 0.6 * Sn.bite); headDy += 0.03 * Sn.bite; }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  // the wind (driving): the head leans back a touch at speed
  // (the wind's card-space direction: the car's BACKWARD as this camera sees it, lifted a little; hair streams + the head leans along it)
  const back0 = J.pr(J.w3(carW(t, [seatLocal(who)[0], 1.2, seatLocal(who)[2]]))), back1 = J.pr(J.w3(carW(t, [seatLocal(who)[0], 1.2, seatLocal(who)[2] - 0.5])));
  const bl = Math.hypot(back1[0] - back0[0], back1[1] - back0[1]), bs = cl01(bl / M(0.3));
  const wdir: P2 = (() => { const x = bl > 1e-3 ? ((back1[0] - back0[0]) / bl) * bs : 0, y = -0.45 - 0.55 * (1 - bs), l = Math.hypot(x, y); return [x / l, y / l]; })();
  headDx += 0.012 * wind * wdir[0] * bs;
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + (bean ? 0.02 * Br.k : 0)), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // world targets (car-local -> world -> card-local 3D units, exact)
  const L = seatLocal(who), at = (q: V3): V3u => J.w3(carW(t, q));
  /** the card-space unit direction of a car-local step d from car-local point q (which way "outward" / "forward" reads for this camera) */
  const dirOf = (q: V3, d: V3): P2 => { const a = J.pr(at(q)), b = J.pr(at([q[0] + d[0], q[1] + d[1], q[2] + d[2]])), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  /** the mitten angle whose fingers point along card direction v */
  const angOf2 = (v: P2) => Math.atan2(v[0], -v[1]);
  // the DOOR arm (the character's outer arm: BEAN's LEFT, PAL's RIGHT): (QA A3) it RESTS BENT ON THE DOOR TOP: the elbow out + back on the
  // round rim, the forearm lying FORWARD ALONG the rim and the open relaxed four-lobe palm resting ON the rim (its fingers forward, drooping a
  // touch over the outer edge), at rim / chest height: never hanging down the outside of the door, never a long tube
  const side = bean ? -1 : 1, rimX = side * (CAR_W / 2 - 0.13);
  // which card side is OUTWARD for this camera (1 = card +x): a continuous blend through the side-on views (no shoulder swap pop)
  const kOut = (() => { const q: V3 = [L[0], 0.95, L[2]], a = J.pr(at(q)), b = J.pr(at([q[0] + side * 0.3, q[1], q[2]])); return sm(cl01(0.5 + (b[0] - a[0]) / M(0.3) / 0.7)); })();
  const oxs = 2 * kOut - 1, Sout = mix3u(SR, SL, kOut), Sin = mix3u(SL, SR, kOut);
  const doorArm = (S: V3u) => {
    const q: V3 = [rimX, DOOR_Y + 0.08, L[2] + 0.17], Wq = at(q);
    const e0 = at([L[0], 0.95, L[2]]), e1 = at([L[0] + side * 0.5, 0.6, L[2] - 0.45]), pole = nrm([e1[0] - e0[0], e1[1] - e0[1], e1[2] - e0[2]]);
    // the fingers: forward along the rim + a little out / down over its edge; never up (no raised mitten), the side-out fallback when the
    // forward step points into the lens
    const a0 = J.pr(Wq), a1 = J.pr(at([q[0] + side * 0.02, q[1] - 0.02, q[2] + 0.16])), ov = dirOf(q, [side * 0.2, -0.03, 0]);
    let vx = a1[0] - a0[0], vy = a1[1] - a0[1];
    const l = Math.hypot(vx, vy), ko = cl01(l / M(0.08));
    vx = l > 1e-6 ? (vx / l) * ko + ov[0] * (1 - ko) : ov[0]; vy = l > 1e-6 ? (vy / l) * ko + ov[1] * (1 - ko) : ov[1];
    let n = Math.hypot(vx, vy) || 1; vx /= n; vy /= n;
    if (vy < 0.12) { vy = 0.12; vx = Math.abs(vx) < 1e-3 ? oxs : vx; n = Math.hypot(vx, vy); vx /= n; vy /= n; }
    return solve(J, S, Wq, pole, angOf2([vx, vy]), 0.75);
  };
  let armR: MArm, armL: MArm, snack: Snack = null;
  if (bean) {
    // BEAN's RIGHT fist ON TOP of the fat steering wheel's rim (gripping a touch tighter + lower in THE BRACE). The fist's paddle follows the
    // forearm, the wrist sits just behind the rim top, so the elbow stays BENT (low + out), never a long straight tube
    const topL: V3 = [WHEEL_C[0] + 0.03, WHEEL_C[1] + STEER_R * Math.cos(STEER_TILT) + 0.035 - 0.015 * Br.k, WHEEL_C[2] + STEER_R * Math.sin(STEER_TILT) - 0.02];
    // the elbow hangs BACK + DOWN + a little out to his right (a world direction seen through this camera): the forearm angles forward
    const sh0 = at([L[0] + 0.12, 0.95, L[2]]), sh1 = at([L[0] + 0.12 + 0.6, 0.95 - 0.5, L[2] - 0.4]);
    const top = at(topL), pole: V3u = nrm([sh1[0] - sh0[0], sh1[1] - sh0[1], sh1[2] - sh0[2]]);
    // the fist curls OVER the rim: its paddle points FORWARD (as this camera sees the car's forward) + DOWN, never up (no raised mitten)
    const f0 = J.pr(top), f1 = J.pr(at([topL[0], topL[1], topL[2] + 0.25])), fl = Math.hypot(f1[0] - f0[0], f1[1] - f0[1]) || 1;
    const fwk = cl01(fl / M(0.2)), a = angOf2([((f1[0] - f0[0]) / fl) * 0.8 * fwk, 0.75]);
    const r = rotH([0, -MC * 0.8], a), hk = J.k(top[2]), Tp = J.pr(top);
    armR = solve(J, Sin, J.un([Tp[0] - hk * r[0], Tp[1] - hk * r[1]], top[2]), pole, a, 0);
    armL = doorArm(Sout);
  } else {
    // (QA A-watch) PAL's ROUND SNACK in his OUTER (door-side) fist, held up at his OUTER SHOULDER (the elbow out on the door rim, the fist just
    // outside + under the shoulder, below the chin): far from BEAN's wheel fist, never two round shapes side by side mid-chest. ON the bite
    // (534) his head dips to it, the snack rises only a little (the hand never reaches the face). The inner arm rests at his side, hidden.
    const z = 0.16, kk = J.k(M(z));
    const fc = Uy(hip[0] + oxs * 0.27, 0.93 + 0.03 * Sn.bite);
    const snackArm = armTo(J, Sout, fc, z, oxs * 0.3, [oxs * 0.6, 0.75, 0.3]);
    const restL = armTo(J, Sin, Uy(hip[0] - oxs * 0.3, 0.55), 0.0, Math.PI + oxs * 0.12, [-oxs * 0.6, 0.2, -0.6], 0, true);
    // PAL HOLDS the snack through the WHOLE of shot 4 (from the hard cut 284 to the cut 615: never seen lifting it); everywhere else his
    // door arm rests on the rim
    armR = snackOn ? snackArm : doorArm(Sout);
    armL = restL;
    if (snackOn) { const pc = palmOf(armR); snack = { c: [pc[0] + oxs * M(0.005) * kk, pc[1] - M(0.06) * kk], k: kk, bite: Sn.bite, unwrap: Sn.unwrap, crinkle: Sn.crinkle }; }
  }
  // (layering) an arm whose hand lies well BEHIND the body plane (a far door, the wheel seen from behind) is drawn UNDER the torso
  // (the DOOR arm has its own card at the door's true depth: never "behind"-swapped)
  const door: "R" | "L" = bean ? "L" : "R";
  const behindR = door !== "R" && armR.W3[2] < -M(0.12), behindL = door !== "L" && (armL.W3[2] < -M(0.12) || !bean);
  return { who, id, f, lt, hip, phi, hc, tilt, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR, armL, behindR, behindL, door, snack, puff, floor: base[1], sq, wind, wdir, joy };
};

/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id, t), C), lt);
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
/** the torso (body frame): a soft rounded long-sleeved top (BEAN: a chunky teal knit with a ribbed neck; PAL: a coral shirt) */
const torso = (p: Pen, s: Sit) => {
  // BEAN: a long chunky knit bean body down to TORSO_LO under the hip line (so his trouser legs stay SHORT); PAL: the seated shirt
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, bn ? 0.17 + s.br * 0.3 : 0.25 + s.br * 0.3), RX = M(bn ? 0.225 : 0.205), RY = M(bn ? 0.36 : 0.27);
  const [c0, c1] = shirt(s);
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
const SLV_W = M(0.09);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const path = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
  const k = (A.hk + 1) / 2;
  p.stroke(path, SLV_W * k + 10, INK); p.stroke(path, SLV_W * k, c0);
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), SLV_W * 0.26, rgba(c1, 0.4));
  // (QA A1 / A3) the cuff follows the MITTEN's own axis (the wrist bends inside the sleeve), a short band tucked right under the heel and no
  // wider than it: never a separate upright bar beside the hand, never a side bump that could read as a thumb
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], cw = Math.min(SLV_W * 0.5, MW * 0.95) * A.hk, L = M(0.024) * A.hk;
  const W2: P2 = [W[0] - u[0] * M(0.004) * A.hk, W[1] - u[1] * M(0.004) * A.hk], c: P2 = [W2[0] + u[0] * L, W2[1] + u[1] * L];
  p.stroke([W, c], SLV_W * k * 0.9 + 10, INK); p.stroke([W, c], SLV_W * k * 0.9, c0);
  p.poly([[c[0] + n[0] * cw, c[1] + n[1] * cw], [W2[0] + n[0] * cw, W2[1] + n[1] * cw], [W2[0] - n[0] * cw, W2[1] - n[1] * cw], [c[0] - n[0] * cw, c[1] - n[1] * cw]], P.cuff, 4);
};
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 3.2 * f, lob = l * 0.17 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 3.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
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
/** THE SQUASH / STRETCH (spare: agent c may use it for the surprise): the whole drawing scaled about the seat (sq < 0 = squash) */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { if (Math.abs(s.sq) < 1e-4) return q; const [sx, sy] = sqS(s), o = sqFoot(s); return [o[0] + (q[0] - o[0]) * sx, o[1] + (q[1] - o[1]) * sy]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  if (Math.abs(s.sq) < 1e-4) { fn(); return; }
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** THE WIND TUFTS (card units): 3 soft round hair locks behind the head along the wind direction, fluttering on the loop-safe beat (round
 *  teardrop lobes: never spikes); BEAN's brown, PAL's black curls (smaller) */
const windTufts = (p: Pen, s: Sit) => {
  const k = sm(s.wind), hr = B_A * HEAD_K * s.hs, d = s.wdir, n: P2 = [-d[1], d[0]], col = s.who === "bean" ? "#5e3824" : P.palHair;
  const lk = s.who === "bean" ? 1 : 0.6;
  for (let i = 0; i < 3; i++) {
    const off = (i - 1) * 0.42 * hr, fl = 0.08 * hr * cycSin(s.f, 4, i * 0.31), L = hr * (0.55 + 0.25 * (1 - Math.abs(i - 1))) * k * lk;
    const base: P2 = [s.hc[0] + n[0] * off + d[0] * hr * 0.55, s.hc[1] + n[1] * off + d[1] * hr * 0.55 - hr * 0.25];
    const tip: P2 = [base[0] + d[0] * L + n[0] * fl, base[1] + d[1] * L + n[1] * fl], w = hr * 0.24 * lk;
    const pts: P2[] = [];
    for (let j = 0; j <= 28; j++) {
      const a = (j / 28) * Math.PI * 2, u = 0.5 - 0.5 * Math.cos(a), r = w * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7);
      const c: P2 = [base[0] + (tip[0] - base[0]) * u, base[1] + (tip[1] - base[1]) * u], sd = Math.sin(a) >= 0 ? 1 : -1;
      pts.push([c[0] + n[0] * sd * r, c[1] + n[1] * sd * r]);
    }
    p.poly(pts, col, 4.5);
  }
};
/** BODY layer: the torso + the head + the face (+ PAL's curly black hair, the puffing cheeks, sweat) */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => drawSitBody0(p, s));
const drawSitBody0 = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  // (QA A1) an arm resting BEHIND the back: its sleeve drawn under the torso (only the elbow peeks out at the side), no mitten
  if (s.behindR) { sleeve(p, s.armR, s); mitten(p, s.armR); }
  if (s.behindL) { sleeve(p, s.armL, s); mitten(p, s.armL); }
  torso(p, s);
  // THE WIND in the hair (driving): soft round tufts streaming back behind the head (drawn under it: only their rounded tips show)
  if (s.wind > 0.05) windTufts(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    // THE PUFF: both cheeks PUFF out round (a closed mouth: BEAN catching his breath, PAL munching his snack)
    if (s.puff > 0.02) for (const sd of [-1, 1]) {
      const cx = sd * 0.74 * B_A, cy = 0.34 * B_A, rx = 0.27 * B_A * s.puff, ry = 0.25 * B_A * s.puff;
      p.ell(cx, cy, rx, ry, SKIN_B, 0);
      const arc: P2[] = []; for (let i = 0; i <= 14; i++) { const a = -1.15 + (2.3 * i) / 14; arc.push([cx + sd * Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
      p.g.lineCap = "round"; p.stroke(arc, 5.5);
    }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const wk = sm(s.wide);
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (wk <= 0.02 && s.joy > 0.5) { p.g.lineCap = "round"; p.stroke(thru([-17, 6], [0, -11], [17, 6], 12), 7.5); }
        else if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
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
  }, HEAD_K * s.hs);
  p.ol = olS;
};
/** PAL's ROUND SNACK (local): a round golden bun disc with a few round crumbs dotted on (never a stick) */
const drawSnack = (p: Pen, S: NonNullable<Snack>) => {
  local(p, S.c[0], S.c[1], 0, () => {
    const r = M(SNACK_R) * 1.15;
    p.ell(0, 0, r, r * 0.92, P.snack, 4.5); p.ell(-r * 0.3, -r * 0.3, r * 0.35, r * 0.2, rgba(WHITE, 0.4), 0);
    for (const [x, y] of [[0.3, 0.1], [-0.2, 0.35], [0.05, -0.25]]) p.dot(x * r, y * r, r * 0.09, P.snackDk);
    // THE WRAPPER: a soft pink-white paper cup round the lower part, its top a ROUND scalloped edge, peeling lower step by step (UNWRAPS)
    // with a little crinkle wobble; never spiky
    const top = r * (-0.55 + 1.15 * S.unwrap), cr = 0.05 * r * S.crinkle;
    if (top < r * 0.92) p.clip(rrect(-r * 1.3, top - r * 0.2, r * 1.3, r * 1.5, 1), () => {
      const pts: P2[] = [];
      for (let i = 0; i <= 40; i++) { const u = i / 40, x = -r * 1.08 + 2.16 * r * u; pts.push([x, top + r * 0.1 * Math.abs(Math.sin(u * Math.PI * 5)) + cr * Math.sin(u * 23)]); }
      for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push([Math.cos(a) * r * 1.08, Math.max(top, Math.sin(a) * r * 1.02)]); }
      p.poly(pts, P.wrap, 4);
      for (const x of [-0.5, 0, 0.5]) p.stroke([[x * r, top + r * 0.25], [x * r * 1.1, r * 0.85]], 3, rgba(P.wrapDk, 0.8));
    });
    if (S.bite > 0.05) for (let i = 0; i < 4; i++) { const a = -0.6 + i * 0.5, d = r * (1.2 + 0.6 * (1 - S.bite)); p.dot(Math.cos(a) * d, -Math.abs(Math.sin(a)) * d, r * 0.1 * S.bite, P.crumb); }
  }, S.k);
};
/** HANDS layer: the sleeves, PAL's snack (under the mittens), the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  const dL = !s.behindL && s.door !== "L", dR = !s.behindR && s.door !== "R";
  if (dL) sleeve(p, s.armL, s); if (dR) sleeve(p, s.armR, s);
  if (dL) mitten(p, s.armL); if (dR) mitten(p, s.armR);
  if (s.snack) drawSnack(p, s.snack);
  p.ol = olS;
});
/** DOOR layer (its own card at the door's depth: doorDz): the door arm's sleeve + its open palm hanging over the outside of the door. The 3D
 *  car body then hides the hand on a FAR door below the rim (no second hand floating beside the wheel fist in the front 3/4 views) */
export const drawSitDoor = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  const A = s.door === "L" ? s.armL : s.armR;
  sleeve(p, A, s); mitten(p, A);
  p.ol = olS;
});
export const doorPts = (s: Sit): P2[] => {
  const A = s.door === "L" ? s.armL : s.armR;
  return [A.S, A.E, [A.W[0] - M(0.16), A.W[1] - M(0.16)], [A.W[0] + M(0.16), A.W[1] + M(0.2)]].map((q) => sqT(s, q as P2));
};
/** the door card's depth offset (m toward the lens): the door point's depth relative to the seat card + a hair in front of the rim */
export const doorDz = (who: Sitter, t: number, C: V3, K: Card): number => {
  const L = seatLocal(who), side = who === "bean" ? -1 : 1, D = carW(t, [side * (CAR_W / 2 + 0.01), DOOR_Y, L[2] + 0.04]);
  const v: V3 = [C[0] - K.O[0], 0, C[2] - K.O[2]], l = Math.hypot(v[0], v[2]) || 1;
  return ((D[0] - K.O[0]) * v[0] + (D[2] - K.O[2]) * v[2]) / l + 0.04;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 1.9;
  const w = s.wind > 0.05 ? a * 1.1 : 0, tl: P2 = [s.hc[0] + s.wdir[0] * w * 1.4, s.hc[1] + s.wdir[1] * w * 1.4];
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a], [tl[0] - a, tl[1] - a], [tl[0] + a, tl[1] + a]].map((q) => sqT(s, q as P2));
};
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of s.door === "L" ? [s.armR] : [s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.snack) pts.push([s.snack.c[0] - M(0.12), s.snack.c[1] - M(0.12)], [s.snack.c[0] + M(0.12), s.snack.c[1] + M(0.12)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose (head-local) */
export const NOSE_HY = NOSE_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, t: number, P2u: P2): V3 => unitW(seatK(who, id, t), P2u);
