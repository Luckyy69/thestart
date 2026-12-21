// OWNER: agent c (cast). BEAN (STANDING in the garden the whole video: THE SNIFF (sniffAt: eyes closed BLISSFULLY, the red nose WIGGLING
// (sniffAt.wig), the nostrils FLARED as two small round dots (sniffAt.flare), the head lifting a touch with the inhale; THE BIG SNIFF 160-186
// (sniffAt.big: the chest swells too), THE PROUD SNIFF 595-626 (sniffAt.up: nose + head tilted up); NEVER a hand near the face or the nose),
// the dreamy "ahh" after the hook sniff, delighted looking up at the storm, SMUG "I KNOW" (knowAt: half-lidded, a closed side smirk, one brow
// up, head tilted back), the "huh?" round "o" on "isn't the rain", curious looking up at THE ZOOM BUBBLE, the BEAM on "better than a shark",
// the BIG BLISSFUL GRIN into the lens in the rain) + PAL THE GARDENER (STANDING: a round straw SUN HAT (its brim flutters in windAt), green
// OVERALLS (ONE flat straight-sided trouser block + a round bib over the chest), a cream long-sleeved shirt, round brown boots; deadpan, looks
// up at the sky (palMoodAt.up), SNIFFS TOO (palSniffAt: the nose alone) then a brows-up "huh", watches the bubble, impressed, amused in the
// ask; THE LOOP: scoots off to the screen-right (palAt walk 760-768)) for "Rainsmell". Each ONE character on THREE camera-exact layers of the
// same card (the plane z = the character's base z: seatK(who, id, t); card units = world metres x UM about GARDEN: x = 300 + wx * UM, y = 975 -
// wy * UM, so every drawn point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's yellow long-sleeved tee + white cuffs / PAL's cream shirt + the overall BIB), the head
//                                 (rlHead; PAL's hair under the SUN HAT), the face (one feeling per line: story beanMoodAt / palMoodAt; the
//                                 sniff on the nose: wiggle + flared nostrils)
//   LAP   (nearer by LAP_DZ)      two SHORT CHUNKY legs (ONE flat trouser block: BEAN navy shorts, PAL green overalls) + round shoes (BEAN
//                                 red sneakers, PAL brown boots)
//   HANDS (nearer by HAND_DZ)     both sleeves (short arms, cuffs) + round MITTENS (bump-free four-lobe open palms / smooth fists only)
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING (no tools); hands NEVER at the face, the nose, the belly; never a lone
// digit, never a raised lone mitten, never a fist raised; NEVER an open mouth interior or a tongue (closed smiles / smirks / a small dark "o").
// LEAD PLACEHOLDER (slowtime's mitten kit re-pointed: the faces blocked in, PAL's hat + overalls rough). agent c BUILDS + tunes every beat
// above (frame 0 = the hook's bliss sniff, loop-safe 770-804).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, RN_PAL, GARDEN, FPS, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, sniffAt, palSniffAt, windAt,
  palMove,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, ik3, L_UP, L_FORE, V3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y, NOSE_RX, NOSE_RY, NZ } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, sm, projector, camOf, F } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = RN_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** (agent c) PAL's ENTRANCE + EXIT, replacing the reveal's scale pop-in (a scale-from-zero reads as a glitch). A 2D card cannot fade (alpha
 *  test) and the pull-back glide sweeps the frame edge across his spot, so any gradual entrance would show his face cut at the edge. Both
 *  moves are therefore cartoon ZIPS timed so NO frame shows him part-way through the frame edge:
 *    THE ZIP-IN (shot 1): fully off the screen-right on 61, he lands on 62 already WHOLE in frame (head ~.79 of the width), SKIDS into his
 *      spot 62-72 (chunky steps, a landing squash, his hat brim bouncing) leaving round dust puffs at his boots (fx).
 *    THE ZIP-OFF (THE LOOP): a little wind-up 760-763 (squash, eyes to the screen-right), then on 764 he is gone (off the screen-right),
 *      a round dust puff left where his boots were (fx).
 *  dx = metres to the right of his spot (PAL_NEAR), on: drawn at all */
export { PAL_IN, PAL_GO } from "./story";
export { palMove };
/** is PAL drawn in shot id at t (cast + fx guards: overlays may keep using palPopAt) */
export const palOn = (t: number) => palMove(t).on;
/** a character's live base (world) at t: BEAN = his spot (seatAt), PAL = his spot + the zip offset (palMove) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => {
  if (t < 0 || who === "bean") return seatAt(who, id);
  const p = seatAt("pal", id), m = palMove(t);
  return [p[0] + m.dx, p[1], p[2]];
};
/** a character's card for shot id at t (GARDEN origin on that character's LIVE plane) */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  // (agent c) the card TURNS to face the shot camera about the character's own base (a 2D cut-out never seen edge-on: no squashed bodies in the
  // oblique long views); the base keeps its card-unit x (U(base)), so every drawn point stays on the live plane through the base
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C, yaw = Math.atan2(C[0] - b[0], C[2] - b[2]);
  const sc = SEAT_SC;
  const K0: Card = { O: [0, GARDEN[1], 0], S: sc, yaw, roll: 0 }, q = unitW(K0, U(b[0] - GARDEN[0], 0));
  return { O: [b[0] - q[0], GARDEN[1], b[2] - q[2]], S: sc, yaw, roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.12, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (GARDEN-local) on the card plane -> card units */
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
const MW = M(0.04), ML = M(0.05), MC = M(0.048), ARM_K = 0.8;
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  // (QA fix B7) the arms are ~20 % SHORTER than the kit's (short chunky cartoon arms with a clear elbow bend; the mittens rest at the belly side)
  const [E, W] = ik3(S3, Wt, L_UP * ARM_K, L_FORE * ARM_K, pole);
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


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; yaw: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number;
  /** a mitten scale (1 = the rest size) */
  waveBig: number;
  /** the card plane z (world) */
  pz: number;
  /** THE SNIFF on the nose: wig (-1..1 the wiggle), flare (0..1 the nostrils); PAL's hat brim flutter (0..1 x a loop-safe sign) */
  nose: { wig: number; flare: number }; brim: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Sn = sniffAt(t), Ps = palSniffAt(t), Wd = windAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  const seat = baseAt(who, id, t);
  const base: V3 = [seat[0] - GARDEN[0], seat[1] - GARDEN[1], seat[2] - GARDEN[2]];
  // PAL's exit scoot (THE LOOP): chunky steps; BEAN never walks. THE BIG SNIFF swells BEAN's card a touch (sq > 0 = stretch up)
  const Mv = palMove(t);
  const wk = bean ? 0 : Mv.walk, ph = Mv.ph;
  const step = Math.sin(2 * Math.PI * ph), bob = 0.012 * wk * Math.abs(step);
  const sq = bean ? 0.03 * Sn.big : Mv.sq;
  YO = base[1] + bob;
  const hip: P2 = [base[0], HIP_Y + YO + br * 0.4];
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  // (the red nose is drawn by the face layer so THE SNIFF can wiggle it + flare the nostrils)
  h.noseHide = true;
  if (!bean) h.hairCol = P.palHair;
  const fl = bean ? Sn.flare : Ps.k * (0.6 + 0.4 * Math.abs(cycSin(f, 3, 0.2)));
  h.noNostrils = true;
  // default look: BEAN ahead, PAL a touch toward BEAN
  const lk0: P2 = bean ? [0.1, 0.1] : [-0.3, 0.12];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.35, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0, yaw = 0;
  let hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    if (Bm.dreamy > 0.001) { const k = Bm.dreamy; setEyes({ lid: 0.45, bot: 0.12 }, k); mouth = curve(13, dSmile); blush = lerp(blush, 0.7, k); }
    // (QA fix B5) LOOKING UP at the storm / the first drops: big round eyes with the pupils high, brows up, the head lifted + tilted back
    if (Bm.up > 0.001) { const k = Bm.up; setEyes({ lid: 0, wide: 0.6, look: [0.3, -1] }, k); wide = Math.max(wide, 0.75 * k); browUp = Math.max(browUp, 10 * k); setBrows([-8, -4], k); headDy -= 0.025 * k; tilt -= 0.07 * k; }
    if (Bm.delight > 0.001) { const k = Bm.delight; browUp = Math.max(browUp, 9 * k); mouth = { kind: "grin", k: 0.55 * k }; }
    if (Bm.smug > 0.001) {
      // I KNOW: half-lidded, a closed SIDE smirk, one brow up, the head tilted back a touch
      const k = Bm.smug; setEyes({ lid: 0.5, bot: 0.15, look: [0.3, 0] }, k); browUp = Math.max(browUp, 13 * k); setBrows([4, 4], k);
      mouth = curve(12, (u) => 4 + 7 * (1 - u * u) - 4 * u); tilt += 0.05 * k; headDy -= 0.006 * k; blink = blink * (1 - k);
    }
    if (Bm.o > 0.001) { const k = Bm.o; wide = Math.max(wide, 0.5 * k); browUp = Math.max(browUp, 10 * k); mouth = { kind: "o", k: 0.5 * k }; }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0, wide: 0.6, look: [0, -0.85] }, k); setBrows([-10, -4], k); headDy -= 0.012 * k; }
    if (Bm.beam > 0.001) { const k = Bm.beam; setEyes({ lid: 0.3, bot: 0.2 }, k); browUp = Math.max(browUp, 8 * k); blush = lerp(blush, 0.85, k); mouth = { kind: "grin", k: 0.75 * k }; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.grin > 0.001) { const g = Bm.grin; setEyes({ lid: 0.25, bot: 0.22, wide: 0.5 }, g); browUp = Math.max(browUp, 8 * g); blush = lerp(blush, 0.9, g); mouth = { kind: "grin", k: 0.8 * g }; }
    if (Bm.bliss > 0.001) {
      // THE SNIFF: eyes closed BLISSFULLY (soft happy closed arcs), a dreamy smile, the head lifts a touch with the inhale (+ tilted UP for the
      // proud sniff); NO hands anywhere near it
      const k = Bm.bliss; setEyes({ lid: 1 }, cl01(k * 1.5)); mouth = curve(11, dSmile); blush = lerp(blush, 0.8, k); blink = 0;
      headDy -= 0.01 * k + 0.012 * Sn.big + 0.012 * Bm.proud; tilt -= 0.06 * Bm.proud;
    }
    sweat = 0;
  } else {
    setEyes({ look: [Pm.lookAt * 0.7, 0.1] }, 1);
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1 }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    if (Pm.up > 0.001) { const k = Pm.up; setEyes({ lid: 0, look: [-0.2, -1] }, k); wide = Math.max(wide, 0.7 * k); browUp = Math.max(browUp, 8 * k); setBrows([-8, -4], k); headDy -= 0.022 * k; tilt += 0.06 * k; }
    if (Pm.watch > 0.001) { const k = Pm.watch; setEyes({ lid: 0.35, look: [0, -0.8] }, k); headDy -= 0.008 * k; }
    if (Pm.impressed > 0.001) { const k = Pm.impressed; setEyes({ lid: 0, wide: 0.6 }, k); browUp = Math.max(browUp, 12 * k); setBrows([-10, -6], k); mouth = curve(10, dSmile); }
    if (Pm.sniff > 0.001) { const k = Pm.sniff; setEyes({ lid: 1 }, cl01(k * 1.5)); blink = 0; headDy -= 0.008 * k; }
    if (Pm.huh > 0.001) { const k = Pm.huh; browUp = Math.max(browUp, 14 * k); setBrows([-12, -8], k); mouth = { kind: "o", k: 0.35 * k }; }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [0, 0] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(10, dSmile); }
    // (agent c) the zip-off wind-up: eyes slide to the screen-right (where he is about to dash), a tiny determined flat mouth
    if (Mv.look > 0.001) { const k = Mv.look; setEyes({ lid: 0.15, look: [0.95, 0] }, k); setBrows([-4, 2], k); if (k > 0.5) mouth = curve(8, dFlat); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // REST: both arms hang RELAXED at the SIDES, short + bent + sleeved, a smooth round fist each OUT from the body, beside the waist (a small
  // counter-swing while walking)
  const ry0 = 0.8, rz = 0.1, rdx = 0.36, sw = 0.025 * wk * step;
  const restR = armTo(J, SR, Uy(hip[0] - rdx, ry0 + sw), rz, Math.PI + 0.12, [-0.3, 0.1, -0.95], 0, true);
  const restL = armTo(J, SL, Uy(hip[0] + rdx, ry0 - sw), rz, Math.PI - 0.12, [0.3, 0.1, -0.95], 0, true);
  const armL = restL, armR = restR, waveBig = 1;
  // (no gestures in Rainsmell: both arms hang relaxed at the sides in every shot; NOBODY holds anything)
  const lift = 0.035 * wk * Math.max(0, step), liftL = 0.035 * wk * Math.max(0, -step);
  return {
    who, id, f, lt, hip, phi, hc, tilt, yaw, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR, armL,
    floor: base[1] + bob, lift, liftL, shoeSq: 0, sq, waveBig,
    pz: seat[2],
    nose: { wig: bean ? Sn.wig : 0.75 * Ps.k * cycSin(f, 5), flare: fl }, brim: bean ? 0 : Wd.k * Math.sin(2 * Math.PI * Wd.ph),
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
  // a small round "o" (dark fill only: no teeth, no tongue, no interior detail)
  if (m.kind === "o") { const r = 5 + 7 * cl01(m.k); p.ell(0, MY + 8, r, r * 1.15, P.oMouth, 5); return; }
  // a CLOSED happy grin: a wide deep smile curve (never an open mouth showing inside)
  const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
  p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : [PAL_SHIRT, PAL_SHIRT_DK]);
/** the torso (body frame): a soft rounded long-sleeved shirt (BEAN: warm yellow with a round collar; PAL: cream under his overall bib) */
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, 0.17 + s.br * 0.3), RX = M(bn ? 0.225 : 0.215), RY = M(0.36);
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    // (agent c) PAL's green OVERALLS on the body: the waist part (full width, following the body outline) + a round-cornered BIB up the
    // chest with a flat pocket, two FLAT wide straps to the shoulders (short flat bands, never tubes) + round buttons
    if (!bn) {
      p.clip(pts, () => {
        p.poly(rrect(-RX - 10, M(0.05), RX + 10, RY + 10, 0), OV, 0);
        p.ell(-RX * 0.35, M(0.2), RX * 0.4, M(0.06), rgba(OV_HI, 0.35), 0);
        p.g.lineCap = "round"; p.stroke([[-RX - 10, M(0.05)], [RX + 10, M(0.05)]], 4.5);
        for (const sd of [-1, 1]) {
          const a: P2 = [sd * M(0.095), -M(0.17)], b: P2 = [sd * M(0.135), -M(0.36)], w = M(0.026), n: P2 = [w, 0];
          p.poly([[a[0] - n[0], a[1]], [a[0] + n[0], a[1]], [b[0] + n[0], b[1]], [b[0] - n[0], b[1]]], OV, 4);
        }
      });
      p.poly(rrect(-M(0.125), -M(0.2), M(0.125), M(0.08), 16), OV, 4.5);
      p.poly(rrect(-M(0.055), -M(0.13), M(0.055), -M(0.04), 8), OV_DK, 3.5);
      for (const sd of [-1, 1]) { p.dot(sd * M(0.095), -M(0.165), M(0.019), "#f4d488"); p.ell(sd * M(0.095), -M(0.165), M(0.019), M(0.019), null, 3); }
    }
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
/** (agent c) THE SNIFF NOSE (head-local at x0, y0): BEAN's round red cartoon nose. THE SNIFF = the ball WIGGLES (little side hops, a tilt +
 *  a squash, lifting a touch on each twitch) and the NOSTRILS FLARE as TWO SMALL ROUND DARK DOTS under the ball (round only: no wings, no
 *  slits, no inside detail). At rest (flare 0) no nostrils at all: the plain bean-story ball nose. */
const NOSE_C = "#ff5a4a", NOSE_SH = "#d83a30", NOSTRIL_C = "#6a1420";
const sniffNose = (p: Pen, wig: number, flare: number, x0: number, y0: number) => {
  const aw = Math.abs(wig), fl = cl01(flare);
  local(p, x0 + 3.6 * wig, y0 - 2.2 * aw, 0.12 * wig, () => {
    const rx = NOSE_RX * (1 + 0.06 * aw + 0.06 * fl), ry = NOSE_RY * (1 - 0.07 * aw + 0.03 * fl);
    p.ell(0, 0, rx, ry, NOSE_C, 4.5);
    p.ell(1.5, ry * 0.42, rx * 0.72, ry * 0.32, rgba(NOSE_SH, 0.55), 0);
    p.ell(-4.5, -4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
    if (fl > 0.02) for (const sd of [-1, 1]) {
      const r = (1.9 + 2.1 * fl) * (sd > 0 ? 1 - 0.12 * wig : 1 + 0.12 * wig);
      p.dot(sd * (5.4 + 1.2 * fl), ry * 0.56, r, NOSTRIL_C);
    }
  }, NZ);
};
/** PAL's own colours (agent c: a LILAC long-sleeved shirt under the green overalls; RN_PAL keeps the cream as a fallback) */
const PAL_SHIRT = "#b8a4f0", PAL_SHIRT_DK = "#8a72c8", OV = P.overall, OV_DK = P.overallDk, OV_HI = "#86c876";
/** THE SQUASH / STRETCH (THE BIG SNIFF's chest swell): the whole drawing scaled about the feet (sq < 0 = squash: wider + shorter) */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { if (Math.abs(s.sq) < 1e-4) return q; const [sx, sy] = sqS(s), o = sqFoot(s); return [o[0] + (q[0] - o[0]) * sx, o[1] + (q[1] - o[1]) * sy]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  if (Math.abs(s.sq) < 1e-4) { fn(); return; }
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head + the face (+ PAL's overall bib + sun hat) */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => drawSitBody0(p, s));
const drawSitBody0 = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  // PAL's overall BIB (a round-cornered green panel over the chest, two round buttons: never straps that read as tubes)
  if (s.who === "pal") { const b0 = bodyU(s.hip, s.phi, -0.13, 0.36), b1 = bodyU(s.hip, s.phi, 0.13, 0.0); p.poly(rrect(b0[0], b0[1], b1[0], b1[1], 14), P.overall, 4.5); for (const sd of [-1, 1]) { const q = bodyU(s.hip, s.phi, sd * 0.08, 0.31); p.dot(q[0], q[1], M(0.016), P.overallDk); } }
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  const fyw = 0.8 * s.yaw, fxo = Math.sin(fyw) * 0.52 * B_A, ex = Math.cos(fyw);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(fxo + sd * 0.58 * B_A * ex, 0.3 * B_A, 0.17 * B_A * (sd > 0 ? ex : 1), 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    // THE SNIFF: the nose WIGGLES (little side + up twitches); the nostrils flare via head.nosR / nosL
    sniffNose(p, s.nose.wig, s.nose.flare, fxo * 1.12, NOSE_Y);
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
  // PAL's round straw SUN HAT: a wide round brim (a soft shade under its front rim, a woven ring), a round crown dome with a band + a shine;
  // the brim flutters + tips a touch in the wind (brim) and bounces on his zip landing (sq)
  if (s.who === "pal") local(p, s.hc[0], s.hc[1], s.tilt + 0.035 * s.brim, () => {
    const bw = 1.5 * B_A, bh = 0.3 * B_A * (1 + 0.1 * s.brim - 0.6 * s.sq), by = -0.6 * B_A;
    p.ell(0, by, bw, bh, P.hat, 5);
    p.ell(0, by + bh * 0.35, bw * 0.9, bh * 0.45, rgba(P.hatDk, 0.45), 0);
    p.ell(0, by - bh * 0.05, bw * 0.74, bh * 0.62, null, 2.2);
    const cpts: P2[] = [];
    for (let i = 0; i <= 32; i++) { const a = Math.PI + (i / 32) * Math.PI; cpts.push([Math.cos(a) * 0.76 * B_A, by - 0.06 * B_A + Math.sin(a) * 0.62 * B_A]); }
    p.poly(cpts, P.hat, 5);
    p.poly(rrect(-0.75 * B_A, by - 0.24 * B_A, 0.75 * B_A, by - 0.06 * B_A, 6), P.hatBand, 4);
    p.ell(-0.3 * B_A, by - 0.48 * B_A, 0.2 * B_A, 0.08 * B_A, rgba(WHITE, 0.5), 0, 0, 360, -0.4);
  }, HEAD_K * s.hs);
  p.ol = olS;
};
/** the LEGS (LAP layer): two SHORT CHUNKY legs + ONE flat trouser block (BEAN navy knee shorts; PAL green overalls) + ROUND shoes (BEAN red
 *  sneakers; PAL brown boots),
 *  STANDING / short chunky steps; nothing between the legs, never thin tubes */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean"; g.lineCap = "round"; g.lineJoin = "round";
  const c0 = bn ? P.shorts : OV;
  const foot = s.floor, top = s.hip[1] - 0.06, hem = top - 0.29;
  if (!bn) {
    // (agent c) PAL's OVERALL TROUSERS: ONE flat straight-sided block from the waist down to his boot tops (no skin, no two lobes), a flat
    // rolled cuff band along the bottom, a short centre seam up from the cuff; then the round brown BOOTS in front
    const fy = foot + Math.min(s.lift, s.liftL), bot = fy + 0.1;
    const a = U0(hx - 0.19, top), b = U0(hx + 0.19, bot), cf = U0(hx + 0.19, bot + 0.055), nc = U0(hx, bot + 0.055), n0 = U0(hx, bot + 0.17);
    p.poly(rrect(a[0], a[1], b[0], b[1], 10), OV, 5);
    p.poly(rrect(a[0] - 2, cf[1], b[0] + 2, b[1], 8), OV_DK, 4.5);
    p.g.lineCap = "round"; p.stroke([[nc[0], nc[1]], [nc[0], n0[1]]], 4.5);
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const x = hx + sd * 0.095, fy2 = foot + (sd < 0 ? s.lift : s.liftL), sq = s.shoeSq;
      const sc = U0(x + sd * 0.02, fy2 + 0.055), rx = M(0.115) * (1 + 0.16 * sq), ry = M(0.075) * (1 - 0.24 * sq);
      local(p, sc[0], sc[1], 0, () => {
        p.ell(0, ry * 0.5, rx * 1.03, ry * 0.4, "#5a3a24", 4);
        p.ell(0, 0, rx, ry, P.palShoe, 5);
        p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.35), 0);
      });
    }
    const hy1 = U0(0, s.hip[1] - 0.04)[1];
    p.clip(rrect(U0(hx - 0.6, 0)[0], hy1, U0(hx + 0.6, 0)[0], hy1 + M(1.5), 0), () => torso(p, s));
    return;
  }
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
  mitten(p, s.armL); mitten(p, s.armR, s.waveBig);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 1.9;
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
