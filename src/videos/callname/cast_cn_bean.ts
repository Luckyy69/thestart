// OWNER: agent c (cast). BEAN (STANDING on the boardwalk the whole video: the hook's wide-eyed glance screen-right as the gold puff pops into
// his ear, THE STROLL through the roaring crowd (walkAt; calm, half-lidded: not listening), THE EAR TWITCH on "your name" 256, he stops 312-320,
// THE SNAP (headSnapAt: the head whips round to the screen-RIGHT 328-336, the body follows half way), startled -> puzzled, the meme's curious
// look-up at THE THOUGHT BUBBLE, THE GOLD GLOW (the name gets through 637-684), the sheepish ask to the lens) + PAL (STANDING: the friend in
// a coral long-sleeved shirt + a round straw SUN HAT; THE WAVE + THE CALL far down the boardwalk (palWaveAt: ONE short bent sleeved arm, an OPEN four-lobe
// palm at SHOULDER height splayed outward; a small round "o" mouth, dark fill only), the walk in (palAt 470-636), the deadpan beside BEAN,
// amused, the exit for THE LOOP 764-784) for "Callname". Each ONE character on THREE camera-exact layers of the same card (the plane z = the
// character's live base z: seatK(who, id, t); card units = world metres x UM about BEACH: x = 300 + wx * UM, y = 975 - wy * UM, so every
// drawn point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's sunny-yellow long-sleeved summer shirt + white cuffs / PAL's coral long-sleeved shirt), the head (rlHead: BEAN = his round
//                                 cartoon ears GLOWING warm (earGlowAt.k) -> GOLD (earGlowAt.gold) + THE TWITCH (earGlowAt.wiggle); PAL =
//                                 the round straw SUN HAT), the face (one feeling per line: story beanMoodAt / palMoodAt)
//   LAP   (nearer by LAP_DZ)      two SHORT CHUNKY legs (BEAN teal knee shorts, PAL khaki) + round shoes; THE STROLL / THE WALK = short
//                                 chunky steps (the shoes lift a little on the beat)
//   HANDS (nearer by HAND_DZ)     both sleeves (short arms, white cuffs) + round MITTENS (bump-free four-lobe open palms / smooth fists only)
// RULES: rest = both arms RELAXED at the sides (smooth fists out from the body, never at the hip line, never in front of the body); BEAN's
// hands NEVER rise (no hand at an ear, no cupped ear, nothing in his hands); PAL's ONE raised palm is always OPEN with four equal lobes at
// shoulder height, splayed outward (never a lone digit, never above the head, never a fist raised); NEVER an open mouth interior or a tongue
// (closed smiles / squiggles / PAL's small dark "o" only).
// LEAD PLACEHOLDER (happytears' mitten kit re-pointed: the poses blocked in, the ear glow + hat are quick blockouts). agent c BUILDS + tunes
// every beat above (frame 0 = the hook's glance + the ear pop, loop-safe 766-797).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, CN_PAL, BEACH, FPS, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, earGlowAt, headSnapAt, palWaveAt, palAt, walkAt,
  beanBaseAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y, noseDraw } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector, camOf, F } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = CN_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** a character's live base (world) at t: BEAN = beanBaseAt (the stroll), PAL = palAt(t).p (the walk in / the exit) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => (t < 0 ? seatAt(who, id) : who === "bean" ? beanBaseAt(t) : palAt(t).p);
/** a character's card for shot id at t (BEACH origin on that character's LIVE plane: PAL's moves in z while he walks in) */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  // (agent c) the card TURNS to face the shot camera about the character's own base (a 2D cut-out never seen edge-on: no squashed bodies in the
  // oblique long views); the base keeps its card-unit x (U(base)), so every drawn point stays on the live plane through the base
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C, yaw = Math.atan2(C[0] - b[0], C[2] - b[2]);
  const K0: Card = { O: [0, BEACH[1], 0], S: SEAT_SC, yaw, roll: 0 }, q = unitW(K0, U(b[0] - BEACH[0], 0));
  return { O: [b[0] - q[0], BEACH[1], b[2] - q[2]], S: SEAT_SC, yaw, roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.12, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (BEACH-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y for a hip at HIP_Y): chest height; YO = the drawn character's hip offset (floor / seat) */
const CHEST_MIN = 0.86;
let YO = 0;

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
  const Pq: P2 = low ? Pc : [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + YO)[1])];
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

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "grin"; k: number } | { kind: "o"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
const dWavy = (u: number) => 6 + 3 * Math.sin(u * 5);
/** (QA B2) the calm, content little smile (blissfully not listening) */
const dCalm = (u: number) => 4 + 6 * (1 - u * u);


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; yaw: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number;
  /** BEAN's EARS: ear = the warm glow 0..1, gold = the gold glow 0..1, wig = THE TWITCH (-1..1); PAL's sun hat */
  ear: number; gold: number; wig: number; hat: boolean;
  /** PAL's waving palm scale (QA A2: the open four-lobe palm reads at far size) */
  waveBig: number;
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Eg = earGlowAt(t), Hs = headSnapAt(t), Wv = palWaveAt(t), Pa = palAt(t), Wk = walkAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  const seat = baseAt(who, id, t);
  const base: V3 = [seat[0] - BEACH[0], seat[1] - BEACH[1], seat[2] - BEACH[2]];
  // THE STROLL / THE WALK: short chunky steps (one per beat), a small bob; THE SNAP: a little jolt
  const wk = bean ? Wk.k : Pa.walk, ph = bean ? Wk.ph : Pa.ph;
  const step = Math.sin(2 * Math.PI * ph), bob = 0.012 * wk * Math.abs(step);
  const sq = bean ? -0.05 * Hs.snap : 0;
  YO = base[1] + bob;
  const hip: P2 = [base[0], HIP_Y + YO + br * 0.4];
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  // (BEAN's red nose is drawn by the face layer so THE SNAP can turn it with the eyes)
  h.noseHide = true;
  if (!bean) h.hairCol = P.palHair;
  h.noNostrils = true;
  // default look: BEAN ahead (a touch screen-right), PAL at BEAN (screen-left)
  const lk0: P2 = bean ? [0.2, 0.1] : [-0.55, 0.15];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.35, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0, yaw = 0;
  const hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    if (Bm.calm > 0.001) { const k = Bm.calm; setEyes({ lid: 0.95, bot: 0.12, look: [0, 0.1] }, cl01((k - 0.5) / 0.12)); if (k > 0.4) mouth = curve(11, dCalm); tilt += 0.035 * k * Wk.k * Math.sin(Math.PI * Wk.ph * 2); }
    if (Bm.twitch > 0.001) { const k = Bm.twitch; setBrows([-6, -2], k); }
    if (Bm.look > 0.001) { const k = Bm.look; setEyes({ lid: 0, look: [0.85, 0] }, k); }
    if (Bm.wide > 0.001) { const k = Bm.wide; wide = Math.max(wide, 0.8 * k); setBrows([-12, -6], k); blink = 0; }
    if (Bm.startle > 0.001) { const k = Bm.startle; wide = Math.max(wide, k); setBrows([-16, -8], k); mouth = curve(8, dFlat); blink = 0; }
    if (Bm.puzzled > 0.001) { const k = Bm.puzzled; wide = lerp(wide, 0.3, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dWavy); }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0, wide: 0.6, look: [0, -0.85] }, k); setBrows([-10, -4], k); headDy -= 0.012 * k; }
    if (Bm.glow > 0.001) { const k = Bm.glow; wide = Math.max(wide, 0.7 * k); mouth = { kind: "grin", k: 0.6 * k }; blush = lerp(blush, 0.8, k); blink = 0; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.sheepish > 0.001) { const g = Bm.sheepish; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.9, g); mouth = g > 0.4 ? { kind: "grin", k: 0.55 * g } : curve(14, dSmile); }
    // THE SNAP: the head card TURNS to the screen-right (yaw) + a tiny jolt
    yaw = 1.0 * Hs.k; headDx += 0.035 * Hs.k; tilt -= 0.1 * Hs.snap + 0.04 * Hs.k;
    if (Hs.k > 0.001) setEyes({ look: [0.9, 0] }, cl01(Hs.k));
    if (Hs.k > 0.05) blink = 0;
  } else {
    setEyes({ look: [Pm.lookAt * 0.7, 0.1] }, 1);
    if (Pm.call > 0.001) { mouth = { kind: "o", k: Pm.call }; browUp = Math.max(browUp, 8 * Pm.call); }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1, look: [-0.7, 0.1] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // REST: both arms hang RELAXED at the SIDES, short + bent + sleeved, a smooth round fist each OUT from the body, beside the waist (a small
  // counter-swing while walking)
  const ry0 = 0.68, rz = 0.06, rdx = 0.33, sw = 0.025 * wk * step;
  const restR = armTo(J, SR, Uy(hip[0] - rdx, ry0 + sw), rz, Math.PI + 0.12, [-0.3, 0.1, -0.95], 0, true);
  const restL = armTo(J, SL, Uy(hip[0] + rdx, ry0 - sw), rz, Math.PI - 0.12, [0.3, 0.1, -0.95], 0, true);
  let armL = restL, waveBig = 1;
  if (!bean && Wv.k > 0.001) {
    // THE WAVE: his screen-right arm short + bent, an OPEN four-lobe palm at SHOULDER height splayed outward, rocking gently
    // (QA A2) the wrist stays CLOSE to the shoulder (a clearly bent elbow out + down, never a straight sideways tube), the palm centre at
    // shoulder height (below the hat brim), splayed ~35 deg outward, rocking side to side; the hand is open from the first frame of the blend
    const wave = armTo(J, SL, Uy(hip[0] + 0.3 + 0.025 * Wv.rock, 1.0), 0.12, 0.6 + 0.28 * Wv.rock, [0.9, 0.7, 0.3], 1);
    // (QA A2) the arm POPS between rest and the wave (no in-between: a blended frame showed a sideways arm with the hand pointing outward)
    if (Wv.k >= 0.5) { armL = wave; waveBig = 1.6; }
  }
  const lift = 0.035 * wk * Math.max(0, step), liftL = 0.035 * wk * Math.max(0, -step);
  return {
    who, id, f, lt, hip, phi, hc, tilt, yaw, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR: restR, armL,
    floor: base[1] + bob, lift, liftL, shoeSq: 0, sq, waveBig,
    ear: bean ? Eg.k : 0, gold: bean ? Eg.gold : 0, wig: bean ? Eg.wiggle : 0, hat: !bean, pz: seat[2],
  };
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
  // PAL's CALL: a small round "o" (dark fill only: no teeth, no tongue, no interior detail)
  if (m.kind === "o") { const r = 5 + 7 * cl01(m.k); p.ell(0, MY + 8, r, r * 1.15, P.oMouth, 5); return; }
  // a CLOSED happy grin: a wide deep smile curve (never an open mouth showing inside)
  const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
  p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : [P.palShirt, P.palShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved summer shirt (BEAN: sunny yellow with a round collar; PAL: coral) */
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, 0.17 + s.br * 0.3), RX = M(bn ? 0.225 : 0.215), RY = M(0.36);
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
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
const mitten = (p: Pen, A: MArm, sc = 1) => drawMitt(p, A.W, A.a, A.hk * sc, A.flat);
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
/** THE SQUASH / STRETCH (THE CATCH): the whole drawing scaled about the feet (sq < 0 = squash: wider + shorter) */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { if (Math.abs(s.sq) < 1e-4) return q; const [sx, sy] = sqS(s), o = sqFoot(s); return [o[0] + (q[0] - o[0]) * sx, o[1] + (q[1] - o[1]) * sy]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  if (Math.abs(s.sq) < 1e-4) { fn(); return; }
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head + the face (+ PAL's short dark curls, THE TEARS, THE CHIN WOBBLE) */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => drawSitBody0(p, s));
const drawSitBody0 = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  // BEAN's EARS GLOW (behind the head: a warm round glow -> gold, THE TWITCH bobs it)
  if (s.ear > 0.02) local(p, s.hc[0], s.hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) { const x = sd * 1.02 * B_A, y = 0.05 * B_A + (sd > 0 ? 6 * s.wig : 0); p.ell(x, y, 34, 40, rgba(s.gold > 0.5 ? P.earGold : P.earGlow, 0.35 * s.ear + 0.3 * s.gold), 0); }
  }, HEAD_K * s.hs);
  // THE SNAP's head turn: the skull stays (the kit's own yawed head draws a second set of eyes), the FACE rides round it: every feature slides
  // toward the screen-right on the sphere + the eye spacing foreshortens (a real head turn, not a slide of the whole head)
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  const fyw = 0.8 * s.yaw, fxo = Math.sin(fyw) * 0.52 * B_A, ex = Math.cos(fyw);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.hat) {
      // PAL's round straw SUN HAT: a wide round brim + a round crown + a blue band (no logo)
      p.ell(0, -0.78 * B_A, 1.45 * B_A, 0.26 * B_A, P.hat, 5);
      p.poly(rrect(-0.72 * B_A, -1.35 * B_A, 0.72 * B_A, -0.8 * B_A, 0.4 * B_A), P.hat, 5);
      p.poly(rrect(-0.72 * B_A, -0.98 * B_A, 0.72 * B_A, -0.84 * B_A, 6), P.hatBand, 3);
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    for (const sd of [-1, 1]) p.ell(fxo + sd * 0.58 * B_A * ex, 0.3 * B_A, 0.17 * B_A * (sd > 0 ? ex : 1), 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    if (!s.hat) noseDraw(p, s.head, fxo * 1.12, NOSE_Y);
    const wk = sm(s.wide);
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, fxo + sd * EYE_X * ex, EYE_Y, 0, () => {
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
      });
    }
    // the BROWS: brows = [inner, outer] offsets (negative = up), browUp lifts the screen-right brow
    {
      const wd = cl01(s.eyes[0].wide ?? 0), topDot = EYE_Y + 2 - (20 + 3 * wd), topWide = EYE_Y - 21 * 1.12, by = lerp(topDot, topWide, wk) - 13;
      for (const sd of [-1, 1] as (-1 | 1)[]) {
        const b = s.brows, up = sd > 0 ? s.browUp : 0, a: P2 = [fxo + sd * (EYE_X - 19) * ex, by + b[0] - up], c: P2 = [fxo + sd * (EYE_X + 22) * ex, by + b[1] + 3 - up], m: P2 = [fxo + sd * (EYE_X + 1) * ex, (a[1] + c[1]) / 2 - 4];
        const pts = thru(a, m, c, 10);
        p.g.lineCap = "round"; p.stroke(pts, 8.5 + 6, s.who === "bean" ? "#9a6a48" : rgba(SKIN_B, 0.9)); p.stroke(pts, 8.5);
      }
    }
    local(p, fxo, 0, 0, () => drawMouth(p, s.mouth));
    sweatDrops(p, s.sweat);
  }, HEAD_K * s.hs);
  p.ol = olS;
};
/** the LEGS (LAP layer): two SHORT CHUNKY legs in knee shorts + ROUND shoes (BEAN teal + white sneakers; PAL khaki + brown shoes),
 *  STANDING / short chunky steps; nothing between the legs, never thin tubes */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean"; g.lineCap = "round"; g.lineJoin = "round";
  const c0 = bn ? P.shorts : P.palShorts;
  const foot = s.floor, top = s.hip[1] - 0.06, hem = top - 0.29;
  // (QA A1) the two short chunky SKIN legs first (straight sides, below the hem), then ONE straight-sided shorts block over both: a flat colour,
  // a flat hem, only a short centre seam (never two round lobes side by side at crotch height)
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, fy = foot + (sd < 0 ? s.lift : s.liftL), yb = Math.min(hem - 0.02, fy + 0.07);
    const k0 = U0(x - 0.07, hem + 0.04), k1v = U0(x + 0.07, yb);
    p.poly(rrect(k0[0], k0[1], k1v[0], k1v[1], 10), SKIN_B, 5);
  }
  {
    const a = U0(hx - 0.19, top), b = U0(hx + 0.19, hem), n0 = U0(hx, hem + 0.06), nc = U0(hx, hem);
    const pts: P2[] = [...rrect(a[0], a[1], b[0], b[1], 10)];
    p.poly(pts, c0, 5);
    // a short centre seam up from the hem
    p.g.lineCap = "round"; p.stroke([[nc[0], b[1]], [nc[0], n0[1]]], 4.5);
  }
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, fy = foot + (sd < 0 ? s.lift : s.liftL);
    // the ROUND shoe (in front)
    const sq = s.shoeSq, sc = U0(x + sd * 0.025, fy + 0.05 - 0.015 * sq), rx = M(0.11) * (1 + 0.16 * sq), ry = M(0.066) * (1 - 0.24 * sq);
    local(p, sc[0], sc[1], 0, () => {
      p.ell(0, ry * 0.45, rx * 1.02, ry * 0.42, bn ? P.sole : P.palShoe, 4);
      p.ell(0, 0, rx, ry, bn ? P.shoe : P.palShoe, 5);
      p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.45), 0);
    });
  }
  // the top's hem over the leg tops (clip: the torso below its own hip-line band)
  const hy0 = U0(0, s.hip[1] - 0.04)[1];
  p.clip(rrect(U0(hx - 0.6, 0)[0], hy0, U0(hx + 0.6, 0)[0], hy0 + M(1.5), 0), () => torso(p, s));
};
export const drawSitLap = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; legs(p, s); p.ol = olS; });
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  mitten(p, s.armL, s.waveBig); mitten(p, s.armR);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * (s.hat ? 2.9 : 1.9);
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.4, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.4, s.hip[1] + 0.12 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose (head-local) */
export const NOSE_HY = NOSE_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, t: number, P2u: P2): V3 => unitW(seatK(who, id, t), P2u);
