// OWNER: agent c (cast). BEAN (KNEELING in the shelter yard: the hook beam through the tears, standing -> kneeling for THE CATCH, the hold +
// pat, the well-up, THE CHIN WOBBLE, the look-up at the bulbs, THE HAPPY FLAIL, the giggle, THE HAPPY SOB, the sheepish ask) + PAL (STANDING:
// the shelter keeper in his ROUND GREEN APRON: the warm smile, THE CLAP-ON, the look-up, the deadpan, THE SLOW CLAP, amused) for "Happytears"
// (every shot): each ONE character drawn on THREE camera-exact layers of the same card (the plane z = story seatAt(who, id)[2], yaw 0; card
// units = world metres x UM about YARD: x = 300 + wx * UM, y = 975 - wy * UM, so every drawn point IS its world point on that plane):
//   BODY  (the card plane)        the top (BEAN's CORAL knit / PAL's cream shirt under THE ROUND GREEN APRON), the head (rlHead: BEAN = messy
//                                 brown hair + his red cartoon nose; PAL = short dark curls), the face (one feeling per line: story beanMoodAt /
//                                 palMoodAt), THE TEARS (glassy eyes + round blue POOLS brimming on the lower lids (teaAt), round drops rolling
//                                 down the cheeks (tearDrops), THE PLIP drop (sobAt.plip 577-580 on the lid)), THE CHIN WOBBLE (wobbleAt)
//   LAP   (nearer by LAP_DZ)      BEAN: SHORT CHUNKY denim legs: KNEELING (kneelAt: the shins tucked under, the round soles peeking out behind)
//                                 / standing (91-104); PAL: two short standing legs + round boots
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (bump-free four-lobe open palms / smooth fists only)
// THE PUPPY is its own card (cast_hy_pup.ts), drawn NEARER than BEAN's hands while held (his wrapped mitten hides under its round body).
// RULES: hands at CHEST height and above (clamped: CHEST_MIN above the hip), mittens only (open four-lobe palms / round fists: never a lone
// digit, no thumbs, no bumps), arms short + bent + sleeved, never across a face, never at the belly; every transition LIFTED (mixArm).
// THE WELCOME (catchAt.open) + THE FLAIL (flailAt) = short bent sleeved arms with OPEN palms at SHOULDER height, splayed OUTWARD (never long
// upright tubes); THE FLAIL STOPS DEAD ON 577. THE HOLD (holdAt.k) = his screen-right arm wrapped under the puppy; THE PAT (holdAt.pat) = an
// OPEN palm on the puppy's head. PAL's CLAP = two open palms at shoulder height swinging in + out (never overlapping, never fists). NEVER a
// hand at the nose, the mouth or the eye; NEVER an open mouth or a tongue (closed smiles / squiggles only).
// LEAD PLACEHOLDER (step's mitten kit re-pointed: the poses blocked in, the tears + apron + kneel are quick blockouts). agent c BUILDS + tunes
// every beat above (frame 0 = the beam + the ear-pop loop 690-708).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, HY_PAL, YARD, FPS, cycSin, Sitter, seatAt, blinkAt, palBlinkAt, beanMoodAt, palMoodAt, catchAt, teaAt,
  tearDrops, wobbleAt, sobAt, palNodAt, beanHopAt, PUP_R, PUP_HELD_D, shotAt, k1,
} from "./story";
import { pupPose } from "./cast_hy_pup";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";

const P = HY_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
export const SEAT_SC = 1;
/** a character's card for shot id (YARD origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [YARD[0], YARD[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.12, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres (YARD-local) on the card plane -> card units */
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
/** (QA fix B4) THE CHIN WOBBLE = ONE trembling wavy mouth line (its wave shivers with the tremble phase); no second line */
const dTremble = (tr: number) => (u: number) => 7 + 3.2 * Math.sin(u * 6 + 1.6 * tr) * (1 - 0.35 * u * u);


export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; wide: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number; sweat: number;
  armR: MArm; armL: MArm; behindR: boolean; puff: number; floor: number; lift: number; liftL: number; shoeA: number; shoeSq: number; stride: number; sq: number;
  /** (kept for the cache keys) always 0: BEAN stands the whole video */
  kneel: number;
  /** PAL holds the round treat jar in his screen-right fist */
  jar: boolean;
  /** THE TEARS: tear = the glassy pools 0..1, well = the well-up shimmer, drops = the rolling cheek drops, plip = THE PLIP drop on the lid
   *  (0..1 swelling 577-580; -1 none), chin = THE CHIN WOBBLE 0..1, tremble = its fast phase */
  tear: number; well: number; drops: { side: number; u: number; a: number }[]; plip: number; chin: number; tremble: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Ca = catchAt(t), Te = teaAt(t), Wo = wobbleAt(t), Sb = sobAt(t), nod = bean ? 0 : palNodAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  const seat = seatAt(who, id);
  const base: V3 = [seat[0] - YARD[0], seat[1] - YARD[1], seat[2] - YARD[2]];
  const kneel = 0;
  // THE CATCH: a little squash of the whole bean ON 124; THE HIC: a tiny bob; THE HAPPY HOP (shot 4: the whole body + the hugged puppy)
  const sq = bean ? -0.12 * Ca.impact : 0, hop = bean ? beanHopAt(t).dy : 0;
  YO = base[1] + hop + (bean ? 0.01 * Sb.hic : 0);
  const hip: P2 = [base[0], HIP_Y + YO + br * 0.4];
  const Uy = (x: number, y: number): P2 => U(x, y + YO);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  h.noNostrils = true;
  // default look: BEAN at the puppy (screen-right, a touch down), PAL at BEAN (screen-left)
  const lk0: P2 = bean ? [0.45, 0.25] : [-0.55, 0.15];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: lk0, wide: 0.4 }, { lid: 0, bot: 0.06, look: lk0, wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.35, gloss = 0.45, mouth: Mouth = curve(12, dSmile), wide = 0, sweat = 0;
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0;
  const hs = 1, puff = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  let blink = bean ? blinkAt(t).any : palBlinkAt(t);
  if (bean) {
    // the tears make the eyes GLASSY (bigger shines) + the brows soft
    gloss = lerp(0.45, 1, Te.k);
    if (Bm.beam > 0.001) { const k = Bm.beam; mouth = k > 0.35 ? { kind: "grin", k: 0.7 * k } : curve(12, dSmile); setEyes({ bot: 0.22 }, k); setBrows([-6, 0], k); }
    if (Bm.joy > 0.001) { const k = Bm.joy; wide = Math.max(wide, 0.85 * k); setEyes({ look: [0.6, 0.15] }, k); setBrows([-14, -6], k); mouth = { kind: "grin", k: 0.6 * k }; blink = 0; }
    if (Bm.squeeze > 0.001) { const k = Bm.squeeze; setEyes({ lid: 0.95, bot: 0.25 }, k); mouth = { kind: "grin", k: 0.8 * k }; blush = lerp(blush, 0.9, k); }
    if (Bm.wobble > 0.001) { const k = Bm.wobble; setBrows([-14, 2], k); mouth = curve(11, dTremble(Wo.tremble)); headDx += 0.012 * k * Wo.tremble; tilt += 0.035 * k * Wo.tremble; blink = 0; }
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.6, look: [-0.25, -0.85] }, k); setBrows([-11, -5], k); wide = Math.max(wide, 0.5 * k); headDy -= 0.015 * k; blink = 0; }
    if (Bm.overjoy > 0.001) { const k = Bm.overjoy; wide = Math.max(wide, k); setBrows([-16, -8], k); mouth = { kind: "grin", k }; blink = 0; }
    if (Bm.giggle > 0.001) { const k = Bm.giggle; wide = lerp(wide, 0, k); setEyes({ lid: 0.95, bot: 0.25 }, k); mouth = { kind: "grin", k: 0.9 * k }; tilt += 0.08 * k; blush = lerp(blush, 1, k); }
    if (Bm.sob > 0.001) { const k = Bm.sob; wide = lerp(wide, 0, k); setEyes({ lid: 0.95, bot: 0.2 }, k); setBrows([-14, 2], k); mouth = curve(11, dWavy); headDy -= 0.006 * Sb.hic; }
    if (Bm.lookCam > 0.001) { const k = Bm.lookCam; setEyes({ look: [0, 0] }, k); }
    if (Bm.sheepish > 0.001) { const g = Bm.sheepish; setEyes({ bot: 0.14, wide: 0.5 }, g); browUp = Math.max(browUp, 9 * g); blush = lerp(blush, 0.9, g); mouth = g > 0.4 ? { kind: "grin", k: 0.55 * g } : curve(14, dSmile); }
  } else {
    // PAL standing: the warm smile (default), the look up at the bulbs, the deadpan, amused
    if (Pm.lookUp > 0.001) { const k = Pm.lookUp; setEyes({ lid: 0, wide: 0.55, look: [-0.3, -0.85] }, k); setBrows([-10, -4], k); wide = Math.max(wide, 0.5 * k); headDy -= 0.012 * k; blink = 0; }
    // THE SLOW DEADPAN NOD (palNodAt): the head dips + comes back, the lids heavy
    if (nod > 0.001) { headDy += 0.024 * nod; setEyes({ lid: 0.55, bot: 0.1 }, nod); }
    if (Pm.deadpan > 0.001) { const k = Pm.deadpan; setEyes({ lid: 0.5, bot: 0.1, look: [-0.7, 0.1] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    if (Pm.amused > 0.001) { const k = Pm.amused; setEyes({ lid: 0.3, bot: 0.15, look: [-0.6, 0.2] }, k); browUp = Math.max(browUp, 10 * k); mouth = curve(9, dSmile); }
  }
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(wide)) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // REST: both arms hang RELAXED at the SIDES, short + bent + sleeved, a smooth round fist each OUT from the body, beside the waist (never at
  // the hip line, never in front of the body)
  const ry0 = 0.68, rz = 0.06, rdx = 0.33;
  const restR = armTo(J, SR, Uy(hip[0] - rdx, ry0), rz, Math.PI + 0.12, [-0.3, 0.1, -0.95], 0, true);
  const restL = armTo(J, SL, Uy(hip[0] + rdx, ry0), rz, Math.PI - 0.12, [0.3, 0.1, -0.95], 0, true);
  let armR = restR, armL = restL, behindR = false, jar = false;
  if (bean) {
    // (QA fixes A2 / A3 / A4 / B1) THE HUG, nothing else: his screen-right (LEFT) arm wraps UNDER the puppy held against his upper chest (the
    // open mitten hidden under its round body); his other arm always hangs relaxed at his side (no welcome, no pat, no flail). Shot 2: the
    // arm rises LOW + OUT from his side to the hold spot (chest height, under the shoulder: never near his face) as THE LEAP lands ON 124.
    const pp = pupPose(t).p, px = pp[0] - YARD[0], py = pp[1] - YARD[1], sid = shotAt(f).id;
    const hold = sid === 2 ? seatAt("bean", 2) : null;
    const [hx, hy] = hold ? [hold[0] - YARD[0] + PUP_HELD_D[0], hold[1] - YARD[1] + PUP_HELD_D[1]] : [px, py];
    const wrapK = sid === 2 ? k1(f, [[120, 0], [124, 1]]) : 1;
    if (wrapK > 0) {
      // (card y points DOWN: a +y pole = the elbow hangs low + out at his side; the fist rests behind the puppy's round body, hidden). THE
      // CATCH (A3): the fist rises straight UP his side from the rest spot (outside the torso, the elbow kept low), never past the shoulder
      const u = sm(wrapK), r0: P2 = [hip[0] + rdx, ry0], r1: P2 = [hx - 0.02, hy - 0.03 - YO];
      armL = armTo(J, SL, Uy(lerp(r0[0], r1[0], u), lerp(r0[1], r1[1], u)), lerp(rz, 0.3, u), lerpAng(Math.PI - 0.12, Math.PI / 2 + 0.35, u), [0.45, 0.85, 0.3], 0, true);
    }
  } else {
    // (QA fix A5) PAL: no claps. His screen-right fist holds a round TREAT JAR up at his shoulder side (the jar in front of the fist's top),
    // his other arm relaxed BEHIND his back (only the sleeve's elbow peeks out at his side)
    armL = armTo(J, SL, Uy(hip[0] + 0.33, 0.93), 0.16, 0.05, [0.8, 0.55, 0.2], 0);
    armR = armTo(J, SR, Uy(hip[0] - 0.08, 0.66), 0.0, Math.PI, [-0.9, -0.25, -0.35], 0, true);
    behindR = true; jar = true;
  }
  const tremble = Wo.tremble;
  return {
    who, id, f, lt, hip, phi, hc, tilt, hs, br, head: h, eyes, wide, brows, browUp, mouth, blush, gloss, sweat, armR, armL, behindR, puff,
    floor: base[1] + hop, lift: 0, liftL: 0, shoeA: 0, shoeSq: bean ? 0.3 * Ca.impact : 0, stride: 0, sq, kneel, jar,
    tear: bean ? Te.k : 0, well: bean ? Te.well : 0, drops: bean ? tearDrops(t) : [], plip: bean && Sb.plip >= 0 && Sb.plip < 0.2 ? Sb.plip / 0.2 : -1,
    chin: 0, tremble,
  };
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
/** the torso (body frame): a soft rounded long-sleeved top (BEAN: a chunky coral knit with a ribbed neck; PAL: a cream shirt under THE ROUND
 *  GREEN APRON (a round bib + a round belly panel + a round pocket, no words, no logo)) */
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, 0.17 + s.br * 0.3), RX = M(bn ? 0.225 : 0.215), RY = M(0.36);
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    if (s.who === "bean") p.clip(pts, () => { for (let i = -4; i <= 4; i++) p.stroke([[i * M(0.045), -RY], [i * M(0.045), RY]], 3, rgba(c1, 0.35)); });
    p.inkRing(pts, 5, 6, 0.4);
    if (!bn) {
      // THE GREEN APRON: a rounded bib over the chest on two soft neck straps, a wide skirt with ROUNDED corners down over the belly, a waist
      // tie band, a rounded pocket with stitching (no words, no logo; never an oval "seed")
      const bib = rrect(-M(0.095), -M(0.27), M(0.095), M(0.02), M(0.035));
      const skirt = rrect(-M(0.185), -M(0.03), M(0.185), M(0.36), M(0.07));
      p.clip(pts, () => {
        p.g.lineCap = "round";
        for (const sd of [-1, 1]) { const st = thru([sd * M(0.08), -M(0.26)], [sd * M(0.07), -M(0.31)], [sd * M(0.05), -M(0.36)], 8); p.stroke(st, 13, INK); p.stroke(st, 7, P.apronDk); }
        for (const A of [bib, skirt]) { p.g.lineJoin = "round"; p.stroke([...A, A[0]], 10, INK); }
        p.shadedFill(bib, P.apron, P.apronDk, s.lt, RX, 0.4); p.shadedFill(skirt, P.apron, P.apronDk, s.lt, RX, 0.4);
        p.stroke([[-M(0.18), -M(0.0)], [M(0.18), -M(0.0)]], 9, P.apronDk);
        p.stroke([[-M(0.18), -M(0.0)], [M(0.18), -M(0.0)]], 2.5, rgba(INK, 0.5));
      });
      const pk = rrect(-M(0.08), M(0.08), M(0.08), M(0.19), M(0.03));
      p.poly(pk, P.apronPocket, 4);
      p.g.setLineDash([6, 6]); p.stroke([[-M(0.065), M(0.1)], [M(0.065), M(0.1)]], 2.5, rgba(P.apronDk, 0.9)); p.g.setLineDash([]);
    }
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
/** THE BRIMMING TEAR on one eye (eye-local; cx, cy, rx, ry = the eye's own oval): k = how full, well = the well-up shimmer, shut = the eye is a
 *  closed happy arc (then only the round corner beads show, squeezed out at both ends). Round shapes only: never a streak, never a ring. */
const tearPool = (p: Pen, cx: number, cy: number, rx: number, ry: number, k: number, well: number, f: number, sd: number, shut: boolean) => {
  const sh = 0.5 + 0.5 * Math.sin(f * 1.3 + sd * 1.7);
  const bead = (x: number, y: number, r: number) => { p.ell(x, y, r, r * 1.05, P.tear, 3); p.dot(x - r * 0.3, y - r * 0.35, r * 0.32, P.tearHi); };
  if (shut) { bead(cx + sd * (rx + 8), cy + 4, 4 + 3.5 * k); bead(cx - sd * (rx + 6), cy + 5, 2.5 + 2.5 * k); return; }
  // GLASSY: two extra bright round shines high in the eye (the dot stays dark: never a blue lens)
  p.dot(cx + rx * 0.38, cy - ry * 0.28, 2.2 + 2.2 * k, rgba(WHITE, 0.9));
  p.dot(cx - rx * 0.25, cy + ry * 0.38, 1.6 + 1.4 * k + 0.6 * well * sh, rgba(WHITE, 0.75));
  // the brim: a thin light-blue round meniscus resting on the lower lid (no ink ring) + one round bead swelling at the outer corner
  const cr: P2[] = [], th = 1.5 + 3 * k;
  for (let i = 0; i <= 20; i++) { const a = 0.35 + (Math.PI - 0.7) * (i / 20); cr.push([cx + (rx + 1.5) * Math.cos(a), cy + (ry + th) * Math.sin(a) + 1]); }
  for (let i = 20; i >= 0; i--) { const a = 0.35 + (Math.PI - 0.7) * (i / 20); cr.push([cx + rx * 0.92 * Math.cos(a), cy + ry * 0.96 * Math.sin(a) + 1]); }
  p.poly(cr, rgba(P.tear, 0.9), 0);
  if (k > 0.2) bead(cx + sd * rx * 0.82, cy + ry * 0.72 + th * 0.5, 3.5 + 4.5 * cl01((k - 0.2) / 0.8) * (1 + 0.1 * well * sh));
};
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
  // (QA A1) an arm resting BEHIND the back: its sleeve drawn under the torso (only the elbow peeks out at the side), no mitten
  if (s.behindR) sleeve(p, s.armR, s);
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hs);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    // THE PUFF: both cheeks PUFF out round (a closed mouth)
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
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], wk, e.lid, lerp(16.5, 21, wk), lerp(16, 9.5, wk));
        // THE TEARS: the eye brims (a wet blue band inside its lower half + a thin round blue meniscus hugging the lower lid + one round
        // bead at the outer corner): glassy, never a separate ring (no "glasses")
        if (s.tear > 0.02) {
          const lk = e.look ?? [0, 0], lid = cl01(e.lid);
          const g = wk <= 0.02
            ? { cx: lk[0] * 7, cy: 2 + lk[1] * 6, rx: 15 + 3 * cl01(e.wide ?? 0), ry: 15 * 1.33 + 3 * cl01(e.wide ?? 0) }
            : (() => { const r0 = lerp(16.5, 21, wk), rx = r0 * (1 + 0.15 * wk); return { cx: lk[0] * 4, cy: lk[1] * 4, rx, ry: rx * 1.12 }; })();
          tearPool(p, g.cx, g.cy, g.rx, g.ry, cl01(s.tear), s.well, s.f, sd, wk <= 0.02 && lid > 0.88);
        }
      });
    }
    const drop = (x: number, y: number, r: number, a: number) => alpha(p, a, () => {
      const pts: P2[] = [];
      for (let j = 0; j <= 24; j++) { const t2 = (j / 24) * Math.PI * 2, pull = Math.max(0, -Math.sin(t2)); pts.push([x + r * Math.cos(t2) * (1 - 0.7 * pull), y + r * Math.sin(t2) - pull * r * 0.9]); }
      p.poly(pts, P.tear, 3.5); p.dot(x - r * 0.3, y - r * 0.1, r * 0.28, P.tearHi);
    });
    for (const d of s.drops) drop(d.side * (EYE_X + 6), EYE_Y + 30 + d.u * 0.9 * B_A, 9, d.a);
    if (s.plip >= 0) drop(-(EYE_X + 4), EYE_Y + 30, 8 + 10 * s.plip, 1);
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
/** the LEGS (LAP layer): two SHORT CHUNKY trouser legs + ROUND shoes (BEAN denim + white-teal sneakers; PAL brown + round boots), STANDING
 *  (QA fix A1: BEAN never kneels, so there are no knee shapes at all); nothing between the legs, never thin tubes */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean"; g.lineCap = "round"; g.lineJoin = "round";
  const [c0, c1] = bn ? [P.shorts, P.shortsDk] : [P.palShorts, "#4a3020"];
  const foot = s.floor;
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, top = s.hip[1] - 0.06;
    // the standing leg: a SHORT CHUNKY trouser block
    const yb = Math.min(top - 0.06, foot + 0.07);
    const k0 = U0(x - 0.088, top), k1v = U0(x + 0.088, yb);
    p.shadedFill(rrect(k0[0], k0[1], k1v[0], k1v[1], 28), c0, c1, s.lt, M(0.09), 0.35); p.poly(rrect(k0[0], k0[1], k1v[0], k1v[1], 28), null, 5);
    // the ROUND shoe (in front)
    const sq = s.shoeSq, sc = U0(x + sd * 0.025, foot + 0.05 - 0.015 * sq), rx = M(0.11) * (1 + 0.16 * sq), ry = M(0.066) * (1 - 0.24 * sq);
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
/** PAL's round TREAT JAR (a squat round glass jar, a round red lid, three round biscuits inside; no words) standing on his fist */
const treatJar = (p: Pen, A: MArm) => {
  const k = A.hk, c = palmOf(A), R = M(0.085) * k, cy = c[1] - R * 0.75;
  local(p, c[0], cy, 0, () => {
    const body = rrect(-R, -R * 0.9, R, R, R * 0.55);
    p.poly(body, rgba("#dff4ff", 0.95), 5);
    for (const [x, y, r] of [[-0.42, 0.45, 0.36], [0.36, 0.5, 0.34], [-0.02, 0.05, 0.34]] as [number, number, number][]) { p.ell(x * R, y * R, r * R, r * R * 0.9, "#c8843a", 3.5); p.dot(x * R - r * R * 0.3, y * R - r * R * 0.3, r * R * 0.22, "#ecb46a"); }
    p.ell(-R * 0.55, -R * 0.25, R * 0.14, R * 0.38, rgba(WHITE, 0.75), 0);
    p.poly(rrect(-R * 0.82, -R * 1.22, R * 0.82, -R * 0.78, R * 0.2), "#e8484a", 5);
    p.ell(-R * 0.3, -R * 1.06, R * 0.22, R * 0.07, rgba(WHITE, 0.5), 0);
  });
};
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); if (!s.behindR) sleeve(p, s.armR, s);
  // PAL's round TREAT JAR: drawn first, so his fist sits in FRONT of the jar's lower half (gripping it)
  if (s.jar) treatJar(p, s.armL);
  mitten(p, s.armL); if (!s.behindR) mitten(p, s.armR);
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
  if (s.jar) { const c = palmOf(s.armL); pts.push([c[0] - M(0.16), c[1] - M(0.26)], [c[0] + M(0.16), c[1] + M(0.06)]); }
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose (head-local) */
export const NOSE_HY = NOSE_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
