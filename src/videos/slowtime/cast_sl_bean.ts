// OWNER: agent c (cast). BEAN (STANDING in the park the whole video: the hook's slow-mo HUGE eyes + small round "o" (the ball crawling past his
// cheek, his hair spikes floating, a sweat drop hovering), THE SNAP back to speed 44 (a jolt), shaken in the reveal, the incoming ball (eyes
// pop wide), the slow-mo stare 170-229, THE DUCK (duckAt: the WHOLE card squashes down about the feet, eyes squeezed shut, arms at the sides:
// no kneel, no hands up), the spring back up + a relieved grin, the meme's curious look-up at THE THOUGHT BUBBLE, THE WRIST LOOK (wristLookAt:
// ONE short bent arm, forearm turned in at CHEST-SIDE height, a smooth closed paddle turned away), MIND BLOWN to the lens (mindBlownAt), the
// sheepish ask) + PAL (STANDING: the friend in a lilac long-sleeved shirt + short GINGER hair, NO hat; THE TOSS (tossAt: ONE short bent arm,
// an OPEN four-lobe palm held FLAT at SHOULDER height with the ball resting ON it, the underhand flick 112, follow-through, back to rest by
// 134), a sheepish "oops" grin after the bonk, deadpan beside BEAN in shot 3, amused in the ask) for "Slowtime". Each ONE character on THREE
// camera-exact layers of the same card (the plane z = the character's base z: seatK(who, id, t); card units = world metres x UM about PARK:
// x = 300 + wx * UM, y = 975 - wy * UM, so every drawn point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's mint long-sleeved shirt + white cuffs / PAL's lilac), the head (rlHead; PAL's ginger hair), the
//                                 face (one feeling per line: story beanMoodAt / palMoodAt), THE SWEAT DROP (sweatAt)
//   LAP   (nearer by LAP_DZ)      two SHORT CHUNKY legs (ONE flat shorts block: BEAN navy, PAL grey) + round shoes (BEAN red, PAL blue)
//   HANDS (nearer by HAND_DZ)     both sleeves (short arms, white cuffs) + round MITTENS (bump-free four-lobe open palms / smooth fists only)
// RULES: rest = both arms RELAXED at the sides; BEAN's hands NEVER at his face (he DUCKS, never blocks); PAL's ONE raised palm is OPEN + FLAT
// (the ball ON it, never gripped, never at the belly); never a lone digit, never a raised lone mitten without the ball, never a fist raised;
// NEVER an open mouth interior or a tongue (closed smiles / squiggles / a small dark "o" only).
// LEAD PLACEHOLDER (callname's mitten kit re-pointed: the poses blocked in). agent c BUILDS + tunes every beat above (frame 0 = the hook's
// slow-mo stare, loop-safe 730-762).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, SL_PAL, PARK, FPS, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, palAt, tossAt, duckAt, sweatAt, slowPh,
  shotAt, k1, wob, lidEnv, slowmoAt, palPopAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y, noseDraw } from "./cast_nb";
import { B_A, SKIN_B, HAIR } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector, camOf, F } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = SL_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** a character's live base (world) at t: BEAN = his spot (seatAt), PAL = palAt(t).p (he stands still in every shot) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => (t < 0 || who === "bean" ? seatAt(who, id) : palAt(t).p);
/** a character's card for shot id at t (PARK origin on that character's LIVE plane: PAL's moves in z while he walks in) */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  // (agent c) the card TURNS to face the shot camera about the character's own base (a 2D cut-out never seen edge-on: no squashed bodies in the
  // oblique long views); the base keeps its card-unit x (U(base)), so every drawn point stays on the live plane through the base
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C, yaw = Math.atan2(C[0] - b[0], C[2] - b[2]);
  // (QA) PAL's reveal pop-in scales his card about his feet (palPopAt)
  const sc = SEAT_SC * (who === "pal" && t >= 0 ? Math.max(0.001, palPopAt(t)) : 1);
  const K0: Card = { O: [0, PARK[1], 0], S: sc, yaw, roll: 0 }, q = unitW(K0, U(b[0] - PARK[0], 0));
  return { O: [b[0] - q[0], PARK[1], b[2] - q[2]], S: sc, yaw, roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.12, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (PARK-local) on the card plane -> card units */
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


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; yaw: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number;
  /** PAL's tossing palm scale (the open flat palm reads at mid size) */
  waveBig: number;
  /** the card plane z (world) */
  pz: number;
  /** (BEAN) the slow-mo: hair tufts FLOATING up (0..1) on the slow-time clock ph; THE SWEAT DROP hovering off the screen-left temple */
  float: number; ph: number; drop: { k: number; u: number; fall: number };
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Pa = palAt(t), Tz = tossAt(t), Dk = duckAt(t), Sw = sweatAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  const seat = baseAt(who, id, t);
  const base: V3 = [seat[0] - PARK[0], seat[1] - PARK[1], seat[2] - PARK[2]];
  // (no walks in Slowtime: wk = 0) THE DUCK: the whole card squashes about the feet; THE SNAP / the pop-up: a little jolt
  const wk = bean ? 0 : Pa.walk, ph = Pa.ph;
  const step = Math.sin(2 * Math.PI * ph), bob = 0.012 * wk * Math.abs(step);
  const sq = bean ? Dk.sq - 0.05 * Bm.jolt : 0;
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
  let hs = 1;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    // (placeholder: Bm.float = his hair spikes floating in the slow-mo: agent c draws them on the head)
    if (Bm.scared > 0.001) { const k = Bm.scared; wide = Math.max(wide, 0.45 * k); setBrows([-8, -2], k); mouth = curve(9, dWavy); }
    if (Bm.wide > 0.001) { const k = Bm.wide; wide = Math.max(wide, k); setBrows([-14, -6], k); blink = 0; }
    if (Math.abs(Bm.look) > 0.001) setEyes({ look: [0.9 * Bm.look, 0] }, 1);
    if (Bm.o > 0.001) mouth = { kind: "o", k: Bm.o };
    if (Bm.shut > 0.001) { const k = Bm.shut; wide = lerp(wide, 0, k); setEyes({ lid: 1 }, cl01(k * 1.5)); mouth = curve(9, dWavy); blink = 0; }
    if (Bm.relief > 0.001) { const k = Bm.relief; mouth = { kind: "grin", k: 0.6 * k }; setEyes({ lid: 0.35, bot: 0.12 }, k); }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0, wide: 0.6, look: [0, -0.85] }, k); setBrows([-10, -4], k); headDy -= 0.012 * k; }
    if (Bm.wrist > 0.001) { const k = Bm.wrist; setEyes({ look: [0.55, 0.9] }, k); setBrows([-8, -2], k); headDy -= 0.01 * k; tilt += 0.08 * k; if (k > 0.5) mouth = { kind: "o", k: 0.35 }; }
    if (Bm.blown > 0.001) {
      // MIND BLOWN: eyes HUGE + a small round "o" + brows way up, the head POPS up a touch (a springy little lift; NO hands anywhere near it)
      const k = Bm.blown, pop = wob(f, 640, 1, 6) * Math.sin(Math.max(0, f - 638) * 0.6);
      wide = Math.max(wide, k); browUp = Math.max(browUp, 14 * k); setBrows([-16, -10], k); mouth = { kind: "o", k: 0.8 * k }; blink = 0;
      headDy -= 0.022 * k + 0.012 * pop; hs *= 1 + 0.04 * k + 0.03 * pop;
    }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.sheepish > 0.001) { const g = Bm.sheepish; wide = lerp(wide, 0, g); setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.9, g); mouth = g > 0.4 ? { kind: "grin", k: 0.55 * g } : curve(14, dSmile); }
    // (QA B2) shot 2's slow-mo: the head creeps round toward the ball + the eyes keep swelling (slow, never paused)
    if (id === 2) { const sk = slowmoAt(t).k, cr = sm(cl01((f - 172) / 56)) * sk; tilt -= 0.09 * cr; headDx += 0.012 * cr; hs *= 1 + 0.05 * cr; }
    // (QA B5) the meme: a WINCE on THE BOING (eyes squeezed, wobbly mouth, head ducks a touch); a big "HUH?" on NOBODY (brows way up, round "o")
    if (Bm.wince > 0.001) { const k = Bm.wince; setEyes({ lid: 1 }, cl01(k * 1.4)); mouth = curve(10, dWavy); headDy += 0.012 * k; tilt += 0.05 * k; blink = 0; }
    if (Bm.huh > 0.001) { const k = Bm.huh; wide = Math.max(wide, 0.8 * k); browUp = Math.max(browUp, 14 * k); setBrows([-14, -8], k); mouth = { kind: "o", k: 0.55 * k }; headDy -= 0.015 * k; tilt -= 0.05 * k; blink = 0; }
    // THE SNAP back to speed (44) / the spring up (243): a quick head JOLT (tilt + a little hop)
    tilt -= 0.07 * Bm.jolt; headDy -= 0.018 * Bm.jolt;
    // (the hovering slow-mo drop replaces the forehead beads: sweat = 0, THE SWEAT DROP = drop)
    sweat = 0;
  } else {
    setEyes({ look: [Pm.lookAt * 0.7, 0.1] }, 1);
    if (Pm.grin > 0.001) { mouth = { kind: "grin", k: 0.5 * Pm.grin }; }
    if (Pm.oops > 0.001) { const k = Pm.oops; mouth = curve(10, dWavy); browUp = Math.max(browUp, 10 * k); blush = lerp(blush, 0.8, k); }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1, look: [-0.7, 0.1] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    if (Pm.up > 0.001) { const k = Pm.up; setEyes({ lid: 0, wide: 0.6, look: [-0.25, -0.85] }, k); browUp = Math.max(browUp, 8 * k); if (k > 0.5) mouth = { kind: "o", k: 0.3 }; headDy -= 0.01 * k; }
    if (Pm.wince > 0.001) { const k = Pm.wince; setEyes({ lid: 1 }, cl01(k * 1.4)); mouth = curve(10, dWavy); headDy += 0.012 * k; tilt -= 0.05 * k; blink = 0; }
    if (Pm.huh > 0.001) { const k = Pm.huh; wide = Math.max(wide, 0.8 * k); setEyes({ look: [0, 0] }, k); browUp = Math.max(browUp, 14 * k); mouth = curve(11, dWavy); headDy -= 0.015 * k; tilt += 0.06 * k; blink = 0; }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  // (QA B2) ONE super-slow blink in shot 2's slow-mo (it closes + opens over ~18 frames: time crawling)
  if (bean && id === 2) { const sb = lidEnv(f, 204, 7, 2, 9) * slowmoAt(t).k; if (sb > 0.001) eyes = eyes.map((e) => ({ ...e, lid: Math.max(e.lid, sb) })) as [E1, E1]; }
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
  let armL = restL, armR = restR, waveBig = 1;
  if (bean && Dk.k > 0.001) {
    // THE DUCK: the card squashes (x 1.26, y 0.65) so the hanging arms are pulled IN + DOWN first: after the squash they still hang at the sides
    // (never a straight sideways arm)
    // (the target slides straight in + down with the SAME elbow pole as the rest pose: the elbows never swing out, never hands-on-hips)
    const u = sm(Dk.k), dx = lerp(rdx, 0.25, u), dy = lerp(ry0, 0.6, u);
    armR = armTo(J, SR, Uy(hip[0] - dx, dy), rz, Math.PI + 0.12 - 0.07 * u, [-0.3, 0.1, -0.95], 0, true);
    armL = armTo(J, SL, Uy(hip[0] + dx, dy), rz, Math.PI - 0.12 + 0.07 * u, [0.3, 0.1, -0.95], 0, true);
  }
  if (!bean) {
    // THE TOSS (ONE arm: his screen-LEFT arm, toward BEAN; the other hangs): the OPEN four-lobe palm held FLAT at SHOULDER height, fingers toward
    // BEAN, the ball resting ON top (fx draws it on handAt); a little dip back (wind), the underhand FLICK (release 112: forward + up a touch,
    // the palm tipping up), then straight back DOWN to rest 114-123 (the empty palm is never left raised; it closes late, low at his side).
    // Shot 1: the hand rises smoothly 46-52 (the ball pops onto the palm only once it is up: fx).
    const sid = shotAt(f).id, wd = Tz.wind;
    // (QA A2) the palm sits at SHOULDER height (the ball's centre ~ his shoulder line), held OUT to the side, well away from his face; the
    // flick pushes it FORWARD + OUT toward BEAN with the palm staying FLAT (fingers never curl round the ball, never tipping up at the cheek)
    // (the elbow pole points DOWN + out: a clear waiter's bend under the palm, never a straight sideways arm)
    const holdP = armTo(J, SR, Uy(hip[0] - 0.47 + 0.02 * wd, 0.86), 0.14, -1.5 + 0.05 * wd, [-0.45, -0.75, 0.5], 1);
    const flick = armTo(J, SR, Uy(hip[0] - 0.56, 0.88), 0.22, -1.45, [-0.45, -0.75, 0.5], 1);
    if (sid === 1) {
      const hold = k1(f, [[46, 0], [52, 1]]);
      if (hold > 0.001) { armR = mixArm(J, restR, holdP, sm(hold)); waveBig = 1.35; }
    } else if (sid === 2 && f < 124) {
      // 102-112 hold (+ the wind dip) | 112-114 THE FLICK (the palm tips up under the ball) | 114-123 the empty hand drops straight back down
      const fk = k1(f, [[112, 0], [114, 1]]), down = k1(f, [[114, 0], [123, 1]]);
      armR = f < 112 ? holdP : down <= 0.001 ? mixArm(J, holdP, flick, sm(fk), 0.01) : mixArm(J, flick, restR, sm(down), 0);
      waveBig = 1.35;
    }
  }
  if (bean && Bm.wrist > 0.001) {
    // THE WRIST LOOK: his screen-RIGHT arm short + bent, the forearm turned IN across his chest-SIDE (the elbow out + down at his side), a smooth
    // closed paddle pointing inward with its back to the lens (never at the centre of the chest, never raised)
    // (the in-between: the hand first rises FORWARD + up OUT at the side (never past the waist line inward), then turns in at chest height;
    // the elbow pole eases from the rest pole to DOWN: never an elbow-out hands-on-hip shape)
    const u = sm(Bm.wrist), u1 = sm(cl01(u * 2)), u2 = sm(cl01(u * 2 - 1));
    const tx = lerp(lerp(rdx, 0.31, u1), 0.15, u2), ty = lerp(lerp(ry0, 0.88, u1), 0.9, u2), tz = lerp(rz, 0.2, u1);
    const pl = nrm([lerp(0.3, 0.6, u1), lerp(0.1, 0.8, u1), lerp(-0.95, 0.15, u1)]);
    armL = armTo(J, SL, Uy(hip[0] + tx, ty), tz, lerpAng(Math.PI - 0.12, -1.3, u), pl, 0, u < 0.5);
  }
  const lift = 0.035 * wk * Math.max(0, step), liftL = 0.035 * wk * Math.max(0, -step);
  return {
    who, id, f, lt, hip, phi, hc, tilt, yaw, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR, armL,
    floor: base[1] + bob, lift, liftL, shoeSq: 0, sq, waveBig,
    pz: seat[2],
    float: bean ? Bm.float : 0, ph: bean ? slowPh(t) : 0, drop: bean ? { k: Sw.k, u: Sw.u, fall: Sw.fall } : { k: 0, u: 0, fall: 0 },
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
/** one soft hair TUFT (head-local): a tapered round-tipped lock from its root (bx, by) along angle an (0 = straight up), length L, root width w */
const tuft = (p: Pen, bx: number, by: number, an: number, L: number, w: number, bend: number, col: string) => {
  const d: P2 = [Math.sin(an), -Math.cos(an)], n: P2 = [-d[1], d[0]], N = 12, R: P2[] = [], Lf: P2[] = [];
  const at = (u: number): P2 => { const b = bend * L * Math.sin(Math.PI * u * 0.8); return [bx + d[0] * L * u + n[0] * b, by + d[1] * L * u + n[1] * b]; };
  const tipR = w * 0.55;
  for (let i = 0; i <= N; i++) {
    const u = (i / N) * (1 - tipR / Math.max(L, 1)), c = at(u), hw = lerp(w, tipR, Math.pow(u, 0.8));
    R.push([c[0] + n[0] * hw, c[1] + n[1] * hw]); Lf.push([c[0] - n[0] * hw, c[1] - n[1] * hw]);
  }
  const tc = at(1 - tipR / Math.max(L, 1)), cap: P2[] = [];
  const a0 = Math.atan2(n[1], n[0]);
  for (let i = 1; i < 10; i++) { const a = a0 - (i / 10) * Math.PI; cap.push([tc[0] + Math.cos(a) * tipR, tc[1] + Math.sin(a) * tipR]); }
  p.poly([...R, ...cap, ...Lf.reverse()], col, 4.5);
};
/** THE FLOATING HAIR (slow-mo, head-local, BEHIND the cap): five soft tufts rising off the crown as if under water, swaying slowly on the slow-
 *  time clock ph; k 0 = flat (hidden under the cap) .. 1 = afloat. Round tips only (never spikes). */
const floatHair = (p: Pen, k: number, ph: number) => {
  const a = B_A, kk = sm(k);
  const T: [number, number, number, number][] = [[-0.55, -0.55, 0.3, 0.0], [-0.18, -0.15, 0.4, 1.3], [0.2, 0.25, 0.38, 2.6], [0.58, 0.62, 0.28, 4.1]];
  T.forEach(([ra, an0, L0, s0], i) => {
    const r0 = 0.86 * a, bx = Math.sin(ra) * r0 * 1.05, by = -Math.cos(ra) * r0;
    const sway = 0.16 * Math.sin(ph * 0.09 + s0) * kk, an = an0 * (0.7 + 0.3 * kk) + sway;
    const L = a * (0.16 + L0 * kk), w = 0.2 * a;
    tuft(p, bx, by, an, L, w, 0.12 * Math.sin(ph * 0.07 + s0 * 1.7), i % 2 ? HAIR : "#7e4a2c");
  });
};
/** THE SWEAT DROP (slow-mo, head-local): ONE round light-blue drop HOVERING just off his screen-left temple, drifting slowly up + out (u) with
 *  a lazy wobble; at THE SNAP it drops away fast (fall) */
const hoverDrop = (p: Pen, k: number, u: number, fall: number, ph: number) => {
  const a = B_A, kk = sm(k) * (1 - sm(cl01(fall * 1.3)));
  if (kk < 0.02) return;
  const x = -1.08 * a - 0.18 * a * u + 0.03 * a * Math.sin(ph * 0.11), y = -0.42 * a - 0.2 * a * u + 0.03 * a * Math.cos(ph * 0.08) + 1.4 * a * fall * fall;
  const r = 15 * (0.6 + 0.4 * kk), pts: P2[] = [];
  for (let j = 0; j <= 36; j++) { const t = (j / 36) * Math.PI * 2, pull = Math.max(0, -Math.sin(t)); pts.push([r * Math.cos(t) * (1 - 0.72 * pull * pull), r * Math.sin(t) - pull * pull * r * 1.05]); }
  local(p, x, y, -0.25 + 0.08 * Math.sin(ph * 0.1), () => {
    alpha(p, cl01(kk * 1.4), () => {
      p.poly(pts, P.sweat, 4);
      p.ell(-r * 0.32, -r * 0.05, r * 0.26, r * 0.36, rgba(WHITE, 0.95), 0);
      p.dot(r * 0.3, r * 0.4, r * 0.12, rgba(WHITE, 0.8));
    });
  });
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
  // THE SNAP's head turn: the skull stays (the kit's own yawed head draws a second set of eyes), the FACE rides round it: every feature slides
  // toward the screen-right on the sphere + the eye spacing foreshortens (a real head turn, not a slide of the whole head)
  // THE FLOATING HAIR (slow-mo): soft round-tipped tufts drifting UP off his crown, BEHIND the hair cap (their roots hide under it)
  if (s.float > 0.01) local(p, s.hc[0], s.hc[1], s.tilt, () => floatHair(p, s.float, s.ph), HEAD_K * s.hs);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  const fyw = 0.8 * s.yaw, fxo = Math.sin(fyw) * 0.52 * B_A, ex = Math.cos(fyw);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(fxo + sd * 0.58 * B_A * ex, 0.3 * B_A, 0.17 * B_A * (sd > 0 ? ex : 1), 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    noseDraw(p, s.head, fxo * 1.12, NOSE_Y);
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
    if (s.drop.k > 0.01) hoverDrop(p, s.drop.k, s.drop.u, s.drop.fall, s.ph);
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
