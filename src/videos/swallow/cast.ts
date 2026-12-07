// OWNER: agent c (cast + fx). Every CHARACTER card for "Trapdoor Throat" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (homeAt, throatAt, blobAt, turnAt, curtainAt, memeAt, endAt, noseAir + the geometry beanNose / beanThroat, props
// glassAt / bottleAt, body pileSlot). Expressions land 0-3 frames before their word.
// Technique = hum's FINAL cast.ts: every character is drawn in its own base card's units (soles O, scale S, facing the lens) and emitted
// as a WINDOW card (fx_cam zoomCard: same plane, same look) cropped to its content inside the visible frame, so close-ups stay sharp. Touch
// points are 3D points projected onto the card along the camera ray (worldU). BEAN's card SLIDES along its plane so his drawn nose tip
// lands EXACTLY on story beanNose (the head carries the y residual). Keys start "bean" for BEAN + baby BEAN (world.ts never near-culls).
// THE CAST (drawings: cast_nb / cast_bsb / cast_hmb = BEAN (front, the yaw turn, balloon cheeks + red face, the FOLLOW sign); cast_p3 =
// the REAL 3D pointing arm; cast_swb = the full cheek, the gulp lump, the reaching arm, BABY BEAN, the squirrel, the juice blob, the air
// beans + the crossing guard + the STOP sign; cast_hmx = the cloud air bean):
//   BEAN (picnic 1-2, 7): HOOK 0-48 3/4 profile, head TIPPED BACK, the glass at his lips (his LEFT hand ON glassAt().grip), the FULL
//     CHEEK, the gulp lump bobbing ON beanThroat (period 13), eyes shut in bliss; one eye snaps open at the BONK (16-25); the big swallow
//     (28-34); "HAAH" (40-52: a huge open gasp, eyes wide); the turn to the lens (48-62); "Try it." THE POINT (67-100: ONE REAL 3D right
//     arm, foreshortened at the lens, never stretched; the 2D right arm hidden while it is up), the glass in his LEFT hand at his side.
//     TRY: the sip (102-112), eyes SQUEEZED on the stuck swallow (112-124), then open at the viewer through THE PAUSE 1 (one slow blink
//     140-146); the inhale try (nostrils flare, chest heaves, eyes squeezed 160-171) -> eyes POP (172); THE PAUSE 2 FROZEN (184-214:
//     nothing moves on him); the STRAIN (balloon cheeks + red face + bulging eyes + strain ticks: cumulative 214-246); PAH (250: a huge
//     open exhale, the colour drains back, a slump); the nervous gulp (264-277: the lump at his throat = the match).
//     NURSERY (4): back 3/4 to the camera, both hands ON the curtain edges (568-580), THE FLING (arms wide), the arms drop, the turn to the
//     lens with his eyebrows up (586-598); the JEALOUS PEEK over the crib rail (622-645: a second card behind the crib, chin ON the rail,
//     both hands gripping it).
//     FOLLOW (7): the FOLLOW sign IN his left hand (dip, up, bounce), a ONE-EYE wink (998-1008); THE LOOP: the sign swings down with his
//     hand on the pole (1010-1015) and is tossed out of the frame (bottom-left), his hand goes to the glass (ON glassAt().grip from 1017),
//     the turn back to 3/4 profile, the head tips back into the GULP = frame 0 at 1040.
//   BABY BEAN (4, 6): BEAN's tufts + red nose, chubby, a striped onesie, both hands ON the bottle, the lips round the teat (mouthAt): asleep
//     (568-578), blinks into the light, beams, drinks + breathes, side-eyes BEAN's peek, the milk gulp lump (648-660). THE PEAK (6): TINY
//     SUNGLASSES, sucking, the bicep FLEX (896-904, bump 906), the one-finger shades slide (926-932: the smug eyes over them, one brow up).
//   THE SQUIRREL (picnic), THE HOOK AIR BEANS (noseAir), THE JUICE BLOB (blobAt), THE CROSSING GUARD (+ STOP sign), THE PILE HEROES (the
//     first CAST_PILE_HEROES pile slots: squashed, frozen holding their breath + going blue, then the RUSH down the windpipe).
import { Pen, mul as mulC } from "../bridge/toon";
import { Stage, CamInfo, lidAt, q, prepStage, Place, SU } from "../bridge/cast";
import {
  HOME, THROAT, NURSERY, V3, FPS, SHOTS, TOTAL, BEAN_L, BEAN_HEAD_Y, BEANN_L, BABY_L, SQUIRREL_L, GUARD_L, MATTRESS_Y, CRIB_RAIL_Y, CRIB_L,
  AIR_PATH, AIR_STOP_U, homeAt, throatAt, blobAt, turnAt, memeAt, endAt, inHome, inPicnic, beanNose, beanThroat, noseAir, curtainAt, keys,
  smooth, along3, neckAt, NECK_M, SW_PAL,
} from "./story";
import { glassAt, bottleAt } from "./props";
import { pileSlot, pileAt } from "./body";
import { POSES, Pose, ArmP, nbBody, nbFront, headDefaultsNB, NbBodyS, NB_HEAD, NOSE_Y, NZ, NB_SL, NB_SR } from "./cast_nb";
import { yawBody, yawHead, followSign } from "./cast_bsb";
import { hmHead, HmHeadS } from "./cast_hmb";
import { AIR_C } from "./cast_hmx";
import { POINT_POSE, FIST_POSE, OPEN_POSE, RELAX_POSE, mixPoseH, frameOf, handParts, projFor, projectParts, orderParts, handKey, drawHandSet, tierAt, Part, add, sub, mul, nrm, dot, len3 } from "./cast_p3";
import { CamB, camB, fromNdc, Card, cardOf, unitW, worldU, zoomCard } from "./fx_cam";
import { P2, cl01, mixP, SH_SKIN, rrect, thru, rgba } from "./cast_kit";
import { SKIN_B, TEE, B_A } from "./cast_bean";
import {
  gulpCheek, gulpLump, reachArm, babyDraw, BabyS, BABY_HEAD, BABY_A, squirrelDraw, SquirrelS, blobDraw, BlobS, BLOB_C, airBean, AirSW, guardDraw,
} from "./cast_swb";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
/** blinks keyed on the LOOP time (frame mod TOTAL): 1039 flows into 0 */
const blinkAt = (t: number, i: number) => q(lidAt((((F(t) % TOTAL) + TOTAL) % TOTAL) / FPS, i), 2);
const sm = smooth;
const ease = (f: number, a: number, d: number) => sm((f - a) / d);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const win = (f: number, a: number, b: number) => f >= a && f < b;
const qP = (P: P2, n = 2): P2 => [Math.round(P[0] / n) * n, Math.round(P[1] / n) * n];

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (picnic BEAN_L; nursery BEANN_L); BEAN_SC his card scale on the picnic (head centre at BEAN_HEAD_Y),
 *  BEANN_SC in the nursery */
export const BEAN_SC = 0.98, BEANN_SC = 0.98;
export const beanAt = (id: number, _t: number): V3 => (SHOTS[id - 1].place === "nursery" ? at(NURSERY, ...BEANN_L) : at(HOME, ...BEAN_L));
export type Who = "bean" | "baby" | "squirrel" | "air" | "blob" | "guard";
/** baby BEAN's soles (sitting on the mattress) + card scale; the squirrel (table), the crossing guard (throat) */
export const BABY_SC = 0.42;
export const babySoles = (_id: number, _t: number): V3 => at(NURSERY, ...BABY_L);
export const SQUIRREL_AT: V3 = at(HOME, ...SQUIRREL_L);
export const GUARD_AT: V3 = at(THROAT, ...GUARD_L);
const SQUIRREL_SC = 0.2, GUARD_SC = 0.3, HERO_SC = 0.17, HOOKAIR_SC = 0.12, BLOB_SC = 0.3;
const BU = SU * BABY_SC; // metres per baby unit
/** THE PILE HEROES (contract for body.ts): cast draws the first CAST_PILE_HEROES pile slots as expressive cards (squashed, frozen,
 *  blue, the rush). body's instanced crowd must NOT draw an instance in slot i while pileHeroOn(id, t, i). */
export const CAST_PILE_HEROES = 3;
export const pileHeroOn = (id: number, t: number, i: number) => {
  if (id !== 3 || i >= CAST_PILE_HEROES) return false;
  const f = F(t), S = throatAt(id, t);
  return f < 568 && (pileAt(id, t).n > i || (f >= 500 && S.rush < 0.999));
};
/** the juice blob's CENTRE (world; its soles are blobAt().P on the tongue): fx + the cam pass (the 277 match cut frames this) */
export const blobCentre = (id: number, t: number): V3 => at(blobAt(id, t).P, 0, (975 - BLOB_C[1]) * SU * BLOB_SC, 0.02);
/** baby BEAN's milk-gulp lump (world: under his chin; the 645-660 push + the 660 match cut frame this) */
export const babyThroat = (id: number, t: number): V3 => at(babySoles(id, t), 0, (975 - BABY_HEAD[1] - 1.02 * BABY_A) * BU, 0.03);

// ---------------- camera helpers (hum) ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b - 1, f)); };
const camOf = (id: number, f: number, cam?: CamInfo): CamB => {
  const B = camB(id, clampF(id, f));
  return cam ? { ...B, C: [cam.pos.x, cam.pos.y, cam.pos.z] } : B;
};
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
type BB = [number, number, number, number];
const visUnits = (K: Card, B: CamB): BB | null => {
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const X = fromNdc(B, x, y, 1), dX = sub(X, B.C), den = dot(n, dX), num = dot(n, sub(K.O, B.C));
    if (Math.abs(den) < 1e-6 || num / den <= 0) return null;
    const u = worldU(K, X, B.C);
    x0 = Math.min(x0, u[0]); x1 = Math.max(x1, u[0]); y0 = Math.min(y0, u[1]); y1 = Math.max(y1, u[1]);
  }
  return [x0, y0, x1, y1];
};
/** push a WINDOW card of base card K: the content bbox (units) cropped to the visible frame, zoomed so its canvas stays sharp */
const windowed = (out: Place[], B: CamB, key: string, K: Card, bb: BB, draw: (p: Pen) => void, o: { shadow?: boolean; cap?: number } = {}) => {
  let [x0, y0, x1, y1] = bb;
  const v = visUnits(K, B);
  let clipped = false;
  if (v) {
    const m = 0.02 * (v[3] - v[1]);
    const c = [Math.max(x0, v[0] - m), Math.max(y0, v[1] - m), Math.min(x1, v[2] + m), Math.min(y1, v[3] + m)];
    clipped = c[0] > x0 || c[1] > y0 || c[2] < x1 || c[3] < y1;
    [x0, y0, x1, y1] = c;
  }
  if (x1 - x0 < 2 || y1 - y0 < 2) return;
  const zoom = Math.max(0.2, Math.min(4, Math.floor(Math.min(1000 / (y1 - y0), 600 / (x1 - x0)) * 20) / 20));
  const src: P2 = [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)], AT: P2 = [300, 500];
  const W = zoomCard(K, zoom, src, AT);
  const size = tierAt(B, W.S, unitW(W, AT), o.cap ?? 2048);
  out.push({
    key: `${key}|w${zoom}|${src[0]},${src[1]}${o.shadow && !clipped ? "" : "|noshadow"}`,
    draw: (p) => { const g = p.g; g.save(); g.translate(AT[0], AT[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); draw(p); g.restore(); },
    x: W.O[0], y: W.O[1], z: W.O[2], scale: W.S, yaw: W.yaw, roll: W.roll ?? 0, size,
  });
};
/** a card moved along its own plane by du units (x) */
const slide = (K: Card, du: number): Card => { const s = SU * K.S * du; return { ...K, O: [K.O[0] + Math.cos(K.yaw) * s, K.O[1], K.O[2] - Math.sin(K.yaw) * s] }; };
/** horizontal facing angle (atan2(x, z)) -> the drawing yaw (0 = facing the lens, + = profile facing screen-right) */
const yawFor = (theta: number, O: V3, C: V3) => {
  const fv: V3 = [Math.sin(theta), 0, Math.cos(theta)], c = nrm([C[0] - O[0], 0, C[2] - O[2]]), R: V3 = [c[2], 0, -c[0]];
  return Math.atan2(dot(fv, R), dot(fv, c));
};
const rot2 = (v: P2, a: number): P2 => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];

// ======================================================================================================================
// BEAN
// ======================================================================================================================
type SignSt = { c: P2; rot: number; kx: number; grip: P2; /** size factor */ k?: number; /** tossed */ fly?: boolean };
type BeanSt = {
  mode: "front" | "yaw"; yaw: number; pose: Pose; h: HmHeadS; sign?: SignSt; noR3: boolean; lt: number; ph: number; frontL: boolean;
  /** head tilt (rad; the gulp tips it back) + the full cheek 0..1 */ tilt: number; cheek: number;
  /** he holds the glass (his LEFT palm ON glassAt().grip, set in beanPlan) */ glass: boolean; glassMax: number; gL?: P2;
  /** the gulp lump (units centre, size 0..1.3, the bob squash) */ lump: number; lumpU?: P2; lumpSq: number;
  /** the head shift (units) so the drawn nose lands on beanNose */ hoff: P2; chest: number;
  /** (QA-A fix 4) the neck crane: the head lifted by neckU units on a short visible neck (the gulp lump rides IN it) */ neckU: number;
};
/** design units per metre on BEAN's picnic card */
const NECK_U = NECK_M / (SU * BEAN_SC);
const SIGN_K = 1.52;
/** (QA-B fix 6) the frame he lets go of the sign (the top of the wind-up) */
const TOSS_F = 1013;
/** the FOLLOW sign hold (hum signHold): sign 0..1 (dip, up, bounce); (QA-B fix 18) it POPS UP from beside his head: small at his
 *  shoulder (u 0, scale 0.45: clear of his face) -> full size high over his head (u 1, overshoot); cock 0..1 = the wind-up before the
 *  toss (the sign tips back, the hand dips: anticipation) */
const STICK = 220;
const signHold = (sign: number, cock = 0): { arm: ArmP; sg: SignSt } => {
  const u = sign, k = sm(cock), sc = 0.45 + 0.55 * Math.max(0, u);
  const top = 300 - 240 * u, grip: P2 = [505 + 8 * k, top + STICK * sc + 56 * k], rot = 0.14 * k; // the wind-up: a dip, tipped AWAY from his head
  const c: P2 = [grip[0] + STICK * sc * Math.sin(rot), grip[1] - STICK * sc * Math.cos(rot)];
  const el: P2 = mixP(mixP([492, 470], [470, 390], cl01(u)), [478, 440], k);
  return { arm: { el, gp: grip, hand: "fist", ex: 0 }, sg: { c, rot, kx: 1, grip, k: sc } };
};
/** (QA-B fix 6) THE TOSS (v 0..1 after he lets go at the top of the wind-up): the sign flies UP + RIGHT and AWAY (shrinking, spinning),
 *  high over the table + the squirrel, out of the frame's right edge (>= 8 frames): never through a character */
const signToss = (v: number): SignSt => {
  const r0 = signHold(1, 1).sg, k = 1 - 0.5 * v, rot = r0.rot + 4.6 * v;
  const c: P2 = [r0.c[0] + 720 * v, r0.c[1] - 380 * v + 430 * v * v];
  const grip: P2 = [c[0] - STICK * k * Math.sin(rot), c[1] + STICK * k * Math.cos(rot)];
  return { c, rot, kx: 1, grip, k, fly: true };
};
/** the glug bob phase (period 13 = the gulp cycle: frame 0 == frame 1040) */
const glugBob = (f: number) => (((f % 13) + 13) % 13) / 13;
/** the 3D right arm's on-span (the point "Try it."): the 2D right arm is hidden */
const ARM3: [number, number] = [67, 100];
const beanState = (id: number, t: number, C: V3, lt: number): BeanSt => {
  const f = F(t), ph = Math.floor(f / 2) % 2, O = beanAt(id, t);
  const h: HmHeadS = { ...headDefaultsNB(lt, ph), balloon: 0, red: 0, strain: 0, peek: 0 };
  h.top = blinkAt(t, 3);
  const s: BeanSt = { mode: "front", yaw: 0, pose: POSES.stand, h, noR3: false, lt, ph, frontL: false, hoff: [0, 0], tilt: 0, cheek: 0, glass: false, glassMax: 1, lump: 0, lumpSq: 0, chest: 0, neckU: 0 };
  const thC = Math.atan2(C[0] - O[0], C[2] - O[2]);
  const T3 = beanThroat(id, t);
  s.lump = q(T3.size, 30); s.lumpSq = q(T3.lump > 0 && T3.lump < 1 ? Math.sin(T3.lump * Math.PI) : 0, 10);
  s.neckU = q(NECK_U * neckAt(id, t), 1);
  if (inHome(id)) {
    const H = homeAt(id, t);
    s.yaw = q(yawFor(Math.PI / 2 + (thC - Math.PI / 2) * H.turn, O, C), 200);
    s.glass = true;
    s.tilt = q(-0.3 * H.tilt + (f < 28 ? -0.025 * Math.sin(2 * Math.PI * glugBob(f)) : 0), 200);
    s.cheek = q(H.cheeks, 30);
    // ---------------- THE HOOK ----------------
    if (f < 48) {
      h.shut = 1; h.mouth = "content"; h.brow = [2, 0];
      if (win(f, 16, 25)) { h.shut = 0; h.top = 0; h.look = [0.35, 0.45]; h.brow = [-8, -4]; h.bulge = q(0.35 * (1 - ease(f, 21, 4)), 20); }
      if (win(f, 28, 36)) { h.shut = 1; h.brow = [8, -2]; }
      if (f >= 36) { h.shut = 0; h.top = 0; h.look = [0.2, 0]; h.mouth = "smile"; }
      if (H.gasp > 0.05) { h.mouth = "yawn"; h.shut = 0; h.top = 0; h.bulge = q(0.4 * H.gasp, 20); h.brow = [-10, -8]; s.chest = q(H.gasp, 20); h.nosR = h.nosL = q(H.gasp, 10); }
    }
    // ---------------- the turn + "Try it." ----------------
    if (f >= 48 && f < 100) {
      h.top = 0; h.shut = 0;
      h.mouth = f < 54 && H.gasp > 0.3 ? "yawn" : f < 62 ? "smile" : "smirk";
      if (f >= 54) { h.brow = [-4, -2]; h.browAsym = q(-8 * ease(f, 62, 6), 4); h.look = [0, 0]; }
      if (f >= 92) h.browAsym = q(-8 * (1 - ease(f, 92, 8)), 4);
    }
    s.noR3 = f >= ARM3[0] && f < ARM3[1];
    // ---------------- TRY IT ----------------
    if (f >= 100) {
      h.top = 0; h.shut = 0; h.mouth = "content"; h.look = [0, 0];
      if (f >= 108 && f < 160) { h.mouth = "tight"; h.brow = [4, -2]; }
      if (f >= 112 && f < 124) { h.shut = 1; h.brow = [10, -4]; }
      if (f >= 124 && f < 160) { h.brow = [-6, -4]; h.top = q(H.blink, 10); }
      if (f >= 156 && f < 250) {
        h.nosR = h.nosL = q(H.inhale, 10); s.chest = q(H.inhale, 10); h.mouth = "tight";
        if (f < 171) { h.shut = f >= 160 ? 1 : 0; h.brow = [10, -6]; }
        else { h.shut = 0; h.top = 0; h.bulge = q(H.bulge, 30); h.brow = [-12, -10]; h.look = [0, 0]; }
      }
      if (f >= 214) { h.balloon = q(H.strain, 60); h.red = q(H.strain, 60); h.strain = q(H.strain, 30); h.brow = [8, -8]; }
      if (f >= 250) {
        const rel = ease(f, 250, 10);
        h.shut = 0; h.bulge = q(H.bulge, 30); h.nosR = h.nosL = q(H.inhale, 10);
        h.mouth = f < 258 ? "yawn" : "tight"; h.top = q(0.45 * rel * (1 - ease(f, 262, 4)), 10); h.brow = [q(-4 * rel, 2), q(4 * rel, 2)];
        s.pose = { ...POSES.stand, sh: q(10 * H.giveUp, 2) };
      }
      if (f >= 264) { h.mouth = "wobble"; h.look = [-0.45, 0.1]; h.brow = [-8, 6]; h.top = 0; h.bulge = q(0.25 * ease(f, 264, 4), 20); }
    }
    if (Math.abs(s.yaw) > 0.32) s.mode = "yaw";
    return s;
  }
  if (id === 7) {
    const E = endAt(id, t);
    s.yaw = q(yawFor(thC + (Math.PI / 2 - thC) * E.turnBack, O, C), 200);
    s.tilt = q(-0.3 * E.tip + (f >= 1030 ? -0.025 * Math.sin(2 * Math.PI * glugBob(f)) : 0), 200);
    s.cheek = q(E.cheeks, 30);
    h.mouth = E.tip > 0.5 ? "content" : E.wink > 0.3 ? "grin" : E.sign > 0.5 ? "smile" : "smirk";
    h.wink = q(E.wink > 0.02 ? Math.min(1, E.wink * 1.6) : 0, 10);
    if (f >= 994 && f < 1014) h.top = q(0.12 * cl01(E.wink * 1.6), 10); // the OTHER eye stays open (a slight squint): a WINK, never a blink
    if (E.wink > 0.3) h.browAsym = -8;
    h.shut = q(E.tip, 10);
    if (E.tip > 0.5) h.brow = [2, 0];
    if (f < TOSS_F) {
      const { arm, sg } = signHold(E.sign, E.down);
      s.sign = sg; s.pose = { ...POSES.stand, L: arm, sh: -4 * cl01(E.sign) }; s.frontL = true;
    } else if (E.toss < 1) {
      // (QA-B fix 6) let go: the sign sails away up-right; the empty hand follows through (1013-1015), then goes for the glass
      s.sign = signToss(E.toss);
      if (f < 1015) { const { arm } = signHold(1, 1); s.pose = { ...POSES.stand, L: { ...arm, gp: [arm.gp[0] + 20, arm.gp[1] - 30] }, sh: -4 }; s.frontL = true; }
    }
    if (f >= 1015) { s.glass = true; s.glassMax = 1.2; s.frontL = true; }
    if (Math.abs(s.yaw) > 0.32) s.mode = "yaw";
    return s;
  }
  return s;
};
/** the drawn nose tip on BEAN's card (units): yawHead's nose (X(0, a) = a sin(0.8 yaw), NOSE_Y) + the nostril tip, turned by the tilt */
const drawnNose = (s: { yaw: number; tilt: number }): P2 => {
  const v: P2 = [B_A * Math.sin(0.8 * s.yaw), NOSE_Y + NZ * 4.5], r = rot2(v, s.tilt);
  return [NB_HEAD[0] + r[0], NB_HEAD[1] + r[1]];
};
/** BEAN's card for camera C: slid along its plane so the drawn nose tip lands on beanNose (x); the head carries the y residual */
const beanPlan = (id: number, t: number, C: V3, lt: number) => {
  const s = beanState(id, t, C, lt), K0 = cardOf(beanAt(id, t), BEAN_SC, C), N = beanNose(id, t);
  const dn = drawnNose(s), u0 = worldU(K0, N, C);
  dn[1] -= s.neckU; // the craned head
  const K = slide(K0, u0[0] - dn[0]), u1 = worldU(K, N, C);
  s.hoff = [q(u1[0] - dn[0], 4), q(Math.max(-30, Math.min(30, u1[1] - dn[1])), 4)];
  if (s.glass) { const G = glassAt(id, t); if (G.on) s.gL = qP(worldU(K, G.grip, C)); else s.glass = false; }
  if (s.lump > 0.02) {
    const u = worldU(K, beanThroat(id, t).P, C);
    // in profile the card slid for the nose, so the lump rides the drawn neck's front edge; its height comes from the contract
    s.lumpU = qP([s.mode === "yaw" ? NB_HEAD[0] + s.hoff[0] + 20 * Math.sin(s.yaw) : u[0], u[1]]);
  }
  return { s, K };
};
const shoulderL = (s: BeanSt): P2 => (s.mode === "yaw" ? [300 + 86 * Math.sin(Math.PI / 2 + s.yaw), 462] : [NB_SL[0], NB_SL[1] + s.pose.sh]);
const drawBean = (p: Pen, s: BeanSt) => {
  const HN: P2 = [NB_HEAD[0] + s.hoff[0], NB_HEAD[1] + s.hoff[1] - s.neckU];
  const hs: HmHeadS = { ...s.h, tilt: s.tilt };
  // (QA-A fix 9a) the glass arm's elbow drops BELOW the glass: the forearm comes up from under it to the grip (never hidden behind the juice)
  const glassArm = () => { if (s.glass && s.gL) reachArm(p, shoulderL(s), s.gL, s.mode === "yaw" ? 1 : -1, "grip", true, s.glassMax); };
  // (QA-A fix 4) the gulp lump IN the craned neck: it slides out from under his jaw and down INTO the tee collar (clipped there)
  const lump = () => {
    if (!s.lumpU) return;
    const L = s.lumpU, cy = 430;
    p.clip([[L[0] - 80, L[1] - 120], [L[0] + 80, L[1] - 120], [L[0] + 80, cy], [L[0] - 80, cy]], () => gulpLump(p, L, 20, (Math.min(1.3, s.lump) / 1.3) * 1.15, s.lumpSq));
  };
  const neck = () => {
    if (s.neckU < 1) return;
    const w = 0.25 * B_A, x = HN[0], y0 = HN[1] + 0.45 * B_A;
    p.poly(rrect(x - w, y0, x + w, 470, 16), SKIN_B, 4.5);
    p.poly(rrect(x + w * 0.35, y0 + 6, x + w * 0.8, 466, 8), mulC(SKIN_B, [0.9, 0.84, 0.82]), 0);
  };
  if (s.mode === "yaw") {
    if (s.sign) { const c: P2 = [300 + (s.sign.c[0] - 300) * Math.cos(s.yaw), s.sign.c[1]]; followSign(p, c, s.sign.rot, s.sign.kx * Math.cos(s.yaw), null, SIGN_K * (s.sign.k ?? 1)); }
    neck();
    yawBody(p, { yaw: s.yaw, light: s.lt, ph: s.ph, reach: 0, noR: s.noR3, noL: s.glass });
    lump();
    yawHead(p, hs, s.yaw, HN);
    p.g.save(); p.g.translate(HN[0], HN[1]); p.g.rotate(s.tilt); gulpCheek(p, s.yaw, s.cheek, s.lt); p.g.restore();
    glassArm();
    return;
  }
  const bs: NbBodyS = { pose: s.pose, light: s.lt, ph: s.ph, pj: false, frontR: false, frontL: s.frontL || s.glass, walk: 0, step: 0, point: 0, chest: s.chest, noR: s.noR3 };
  const signBehind = !!s.sign && !s.sign.fly && s.sign.rot > Math.PI / 2;
  if (s.sign && signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K * (s.sign.k ?? 1));
  neck();
  nbBody(p, bs);
  lump();
  if (Math.abs(s.yaw) < 0.02) hmHead(p, hs, HN); else yawHead(p, hs, s.yaw, HN);
  if (s.sign && !signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K * (s.sign.k ?? 1));
  if (s.glass) glassArm(); else if (s.frontL) nbFront(p, bs);
};
const beanBB = (s: BeanSt): BB => (s.sign ? [Math.min(20, s.sign.c[0] - 300), Math.min(60, s.sign.c[1] - 240), Math.max(650, s.sign.c[0] + 300), Math.max(1000, s.sign.c[1] + 300)] : [20, 60, 600, 1000]);

// ---------------- THE 3D RIGHT ARM: "Try it." (67-100): cock, POINT at the lens (foreshortened), hold, back down ----------------
const PT3_INK = 0.0085;
const pointK = (f: number) => keys(f, [[70, 0], [72, 0.78], [73, 1.07], [75, 0.97], [77, 1], [91, 1.02], [92, 1.02]])[0];
type ArmPlan = { parts: Part[]; Fr: ReturnType<typeof frameOf>; tip: V3 };
const tipOfPart = (parts: Part[], id: string): V3 => { const c = parts.find((x) => x.id === id)!.caps[2]; return add(c.b, mul(nrm(sub(c.b, c.a)), c.rb)); };
const armPlan = (id: number, t: number, B: CamB, K: Card): ArmPlan | null => {
  const f = F(t);
  if (!inHome(id) || f < ARM3[0] || f >= ARM3[1]) return null;
  const R = B.R, U = B.U;
  const sh = unitW(K, [214, 466]), toC = nrm(sub(B.C, sh));
  // (QA-A fix 1) the 2D right arm's HANG (wrist + elbow, a hair in front of the card): the 3D arm lands EXACTLY on it (97) and holds there
  // (97-99) before the hand-off at ARM3[1] = 100 (same lengths, radii, an open resting hand): no pose pop on the seamless boundary
  const Wr = add(unitW(K, POSES.stand.R.gp), mul(toC, 0.03)), Er = add(unitW(K, POSES.stand.R.el), mul(toC, 0.03));
  const Wc = add(unitW(K, [156, 524]), mul(toC, 0.05));
  // (QA-A fix 2) THE POINT: the hand thrust toward the lens, CENTRED under his chin, the index aimed AT the lens (foreshortened, the
  // forearm visible from his shoulder)
  const dS = len3(sub(B.C, sh)), Wp = fromNdc(B, 0.04, -0.03, dS - 0.5);
  // the "finger-gun" roll (thumb up, the back of the hand to his right): the curled fingers tuck under the index, which comes AT the lens
  const d = len3(sub(B.C, Wp)), aim = add(add(B.C, mul(U, -0.04 * d)), mul(R, -0.2 * d));
  const vPt = nrm(sub(aim, Wp)), nPt = nrm(add(mul(R, -1), mul(U, 0.3)));
  const vC = nrm(add(toC, mul(U, 0.12))), nC = nPt; // (QA-A fix 2) the cocked fist already aims forward: the index never sweeps up over his face
  const vH = nrm(sub(Wr, Er)), nH0 = nrm(add(mul(toC, -1), mul(R, -0.25)));
  // kh = how much the arm sits ON the 2D hang: 1 at the take-over (67) -> 0 (the cock + point) -> 1 again on the way back (92-97, held)
  const kp = f < 70 ? 0 : f < 92 ? pointK(f) : 1, ke = cl01(kp), kh = f < 92 ? 1 - ease(f, 67, 4) : ease(f, 92, 5);
  const W0 = add(Wr, mul(sub(Wc, Wr), ease(f, 67, 3)));
  const Wpt = f < 92 ? add(W0, mul(sub(Wp, W0), kp)) : Wp;
  const vpt = f < 92 ? nrm(add(mul(vC, 1 - ke), mul(vPt, ke))) : vPt, npt = f < 92 ? nrm(add(mul(nC, 1 - ke), mul(nPt, ke))) : nPt;
  let W = add(Wpt, mul(sub(Wr, Wpt), kh));
  const v = nrm(add(mul(vpt, 1 - kh), mul(vH, kh))), nH = nrm(add(mul(npt, 1 - kh), mul(nH0, kh)));
  const HANG_POSE = mixPoseH(OPEN_POSE(), RELAX_POSE(), 0.35);
  const ptPose = f < 92 ? mixPoseH(FIST_POSE(), POINT_POSE(), cl01(kp * 1.5)) : POINT_POSE();
  const pose = { ...mixPoseH(ptPose, HANG_POSE, kh), k: 2.3 + (1.0 - 2.3) * kh };
  const L1 = 0.28 + (len3(sub(Er, sh)) - 0.28) * kh, L2 = 0.29 + (len3(sub(Wr, Er)) - 0.29) * kh;
  { const dW = sub(W, sh), lW = len3(dW), LM = L1 + L2 - 0.004; if (lW > LM) W = add(sh, mul(dW, LM / lW)); } // never stretch the arm
  const ink = PT3_INK * (1 - 0.35 * kh);
  const Fr = frameOf(W, v, nH, false), hand = handParts(Fr, pose, SKIN_B, mulC(SKIN_B, SH_SKIN), ink, "qR");
  const tip = tipOfPart(hand, "qRf1");
  const dv = sub(W, sh), d0 = len3(dv), dd = Math.min(d0, L1 + L2 - 0.002), ux = mul(dv, 1 / Math.max(1e-4, d0));
  const a = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const bdP = add(mul(U, -1), mul(R, -0.6)), bdH = sub(Er, sh), bd = add(mul(bdP, 1 - kh), mul(nrm(bdH), kh * 2));
  const bend = nrm(sub(bd, mul(ux, dot(bd, ux))));
  const el = add(add(sh, mul(ux, a)), mul(bend, hh)), sl = add(sh, mul(sub(el, sh), 0.55 - 0.1 * kh));
  const rk = 1 - 0.42 * kh;
  const arm: Part[] = [
    { id: "qRup", caps: [{ a: sl, b: el, ra: 0.046 * rk, rb: 0.043 * rk }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink, cls: "arm" },
    { id: "qRsl", caps: [{ a: sh, b: sl, ra: 0.066 * (1 - 0.3 * kh), rb: 0.062 * (1 - 0.3 * kh) }], col: TEE, shade: mulC(TEE, [0.78, 0.7, 0.7]), ink, cls: "arm" },
    { id: "qRfa", caps: [{ a: el, b: W, ra: 0.043 * rk, rb: 0.037 * rk }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink, cls: "arm" },
  ];
  return { parts: [...arm, ...hand], Fr, tip };
};
const pushArm = (out: Place[], B: CamB, P: ArmPlan, lt: number) => {
  const all = P.parts;
  const pts = all.flatMap((pp) => pp.caps.flatMap((c) => [{ P: c.a, r: c.ra }, { P: c.b, r: c.rb }])).concat(all.filter((pp) => pp.slab).flatMap((pp) => pp.slab!.top.map((Q) => ({ P: Q, r: 0.016 }))));
  const J = projFor(B, pts, 0.02);
  const items = orderParts(projectParts(J, all, B, P.Fr.n));
  const key = `beanPT|${handKey(items, `${lt}`)}`;
  out.push({ key: key + "|noshadow", x: J.O[0], y: J.O[1], z: J.O[2], scale: J.S, yaw: J.yaw, roll: 0, size: tierAt(B, J.S, mix3(J.O, J.Q, 0.5)), draw: (p) => drawHandSet(p, { items, xray: 0, light: lt, key }) });
};
/** the 3D index fingertip while the point arm is up (fx: the "you!" ticks) */
export const pointTipAt = (id: number, t: number): V3 | null => {
  const B = camOf(id, F(t)), { K } = beanPlan(id, t, B.C, -2.3), P = armPlan(id, t, B, K);
  return P ? P.tip : null;
};

// ---------------- THE NURSERY BEAN (4): the curtain fling, the turn; THE PEEK over the crib rail ----------------
type NurSt = { yaw: number; h: HmHeadS; hR: P2; hL: P2; arms: number; lt: number; ph: number; back: boolean };
/** (QA-B fix 4) the curtain grips' offset from the shut edges (world m): out from the slit + up */
const GRIP_SPREAD = 0.4, GRIP_LIFT = 0.1;
/** the hanging palm of a yaw-turned arm (= cast_bsb yawBody armOf hang) */
const hangPalm = (sd: number, yaw: number): P2 => {
  const x = 300 + 86 * Math.sin(sd * Math.PI / 2 + yaw), fw = Math.sign(Math.sin(yaw)) || 1;
  return [x + 14 * fw * Math.abs(Math.sin(yaw)) + sd * 6 * Math.cos(yaw), 668];
};
const nurPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, O = beanAt(id, t), Tn = turnAt(id, t), K = cardOf(O, BEANN_SC, C);
  const thC = Math.atan2(C[0] - O[0], C[2] - O[2]), th0 = Math.PI - 0.38;
  const yaw = q(yawFor(th0 + (thC - th0) * Tn.beanTurn, O, C), 100);
  const h: HmHeadS = { ...headDefaultsNB(lt, ph), balloon: 0, red: 0, strain: 0, peek: 0 };
  h.top = f < 586 ? 0 : blinkAt(t, 5);
  if (f >= 584) { h.brow = [-12, -10]; h.mouth = "grin"; h.bulge = q(0.25 * ease(f, 588, 6), 20); h.look = [q(0.3 * ease(f, 596, 6), 20), 0]; }
  // (QA-B fix 4) the GRIPS: on the shut curtains the fists hold the cloth BESIDE + ABOVE his head (spread out from the slit, up at the
  // curtain's upper half) so both fists + the gold slit read clear of his head; as the curtains fly open they ride the edges out
  const CU = curtainAt(id, t), sp = (1 - Math.min(1, CU.open)) * GRIP_SPREAD, lift = (1 - Math.min(1, CU.open)) * GRIP_LIFT;
  const eR = worldU(K, at(CU.edgeR, sp, lift, 0), C), eL = worldU(K, at(CU.edgeL, -sp, lift, 0), C);
  const grab = Tn.grab, rel = ease(f, 580, 9);
  const hR = qP(mixP(mixP(hangPalm(-1, yaw), eR, grab), hangPalm(-1, yaw), rel)), hL = qP(mixP(mixP(hangPalm(1, yaw), eL, grab), hangPalm(1, yaw), rel));
  const s: NurSt = { yaw, h, hR, hL, arms: q(1 - rel, 20), lt, ph, back: Math.cos(yaw) < 0 };
  return { s, K };
};
const drawNur = (p: Pen, s: NurSt) => {
  const shR: P2 = [300 + 86 * Math.sin(-Math.PI / 2 + s.yaw), 462], shL: P2 = [300 + 86 * Math.sin(Math.PI / 2 + s.yaw), 462];
  // (QA-B fix 7) in the BACK view the released arms keep being drawn (hanging, on the OUTER sides, over the torso edge) until he has
  // turned: never two palms floating beside his hips
  const mine = s.arms > 0.001 || s.back;
  // (QA-B fix 7) in the back view the elbows bend OUTWARD (the bend side mirrors with the view): never crossed arms
  const bd = s.back ? -1 : 1;
  const arms = () => { if (!mine) return; reachArm(p, shR, s.hR, bd, s.arms > 0.4 ? "fist" : "rest", false, 1.24); reachArm(p, shL, s.hL, -bd, s.arms > 0.4 ? "fist" : "rest", true, 1.24); };
  if (Math.abs(s.yaw) < 0.32 && !mine) {
    const bs: NbBodyS = { pose: POSES.stand, light: s.lt, ph: s.ph, pj: false, frontR: false, frontL: false, walk: 0, step: 0, point: 0, chest: 0 };
    nbBody(p, bs); hmHead(p, s.h, NB_HEAD); return;
  }
  const behind = s.back && s.arms > 0.4; // reaching INTO the curtains: behind his body; hanging: in front
  // (QA-B fix 4) the curtain cloth GATHERED in each fist (pleats bunching into the grip): it reads as grabbing the curtains
  if (behind) for (const h of [s.hR, s.hL]) for (const dx of [-1, 0, 1]) {
    const L = thru([h[0] + dx * 26, h[1] - 86], [h[0] + dx * 7, h[1] - 6], [h[0] + dx * 30, h[1] + 96], 8);
    p.stroke(L, 15, rgba(SW_PAL.curtainDk, 0.95)); p.stroke(L, 6, rgba("#7a9af0", 0.9));
  }
  if (behind) arms();
  yawBody(p, { yaw: s.yaw, light: s.lt, ph: s.ph, reach: 0, noR: mine, noL: mine });
  yawHead(p, s.h, s.yaw, NB_HEAD);
  if (!behind) arms();
};
/** THE PEEK (622-645): BEAN's head rises from behind the crib's far rail, chin ON it, both hands gripping it (world: his head centre) */
// (QA-B fix 5) he stands BEHIND the crib's back side (its rail at z CRIB_L - 0.31), never inside it: only his head + fists show over the
// far rail (the card is clipped at that rail's top); lightfx guards a cylinder round him
const PEEK_DX = -0.35, PEEK_Z = -1.08, BACK_RAIL_Z = CRIB_L[2] - 0.31;
const peekHead = (id: number, t: number): V3 => { const k = turnAt(id, t).peek; return at(NURSERY, CRIB_L[0] + PEEK_DX, 0.17 + (CRIB_RAIL_Y + 0.235 - 0.17) * sm(k), PEEK_Z); };
const peekPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, Hc = peekHead(id, t), O = at(Hc, 0, -BEAN_HEAD_Y, 0), K = cardOf(O, BEANN_SC, C);
  const h: HmHeadS = { ...headDefaultsNB(lt, ph), balloon: 0, red: 0, strain: 0, peek: 0 };
  // JEALOUS: heavy lids, the eyes slid toward the baby, brows down at the inner ends, a pout
  h.top = 0.48; h.look = [0.75, 0.25]; h.brow = [10, -6]; h.browAsym = 4; h.mouth = f >= 630 && f < 640 ? "wobble" : "tight"; h.blush = 0.4;
  const rail = (dx: number) => worldU(K, at(NURSERY, CRIB_L[0] + PEEK_DX + dx, CRIB_RAIL_Y + 0.03, BACK_RAIL_Z), C);
  const clipY = worldU(K, at(NURSERY, CRIB_L[0] + PEEK_DX, CRIB_RAIL_Y - 0.01, BACK_RAIL_Z), C)[1];
  void MATTRESS_Y;
  return { h, K, hR: qP(rail(-0.2)), hL: qP(rail(0.2)), clipY: Math.round(clipY), lt, ph };
};

// ======================================================================================================================
// BABY BEAN
// ======================================================================================================================
/** a breath puff's life 0..1 within a cycle of `per` frames from f0 (0 = no puff: the first 45 % of each cycle is the inhale) */
const puffLife = (f: number, f0: number, per: number) => { const u = ((((f - f0) % per) + per) % per) / per; return u < 0.4 ? 0 : (u - 0.4) / 0.6; };
const babyState = (id: number, t: number, K: Card, C: V3, lt: number, mouthW: V3, gripW: V3): BabyS => {
  const f = F(t), ph = Math.floor(f / 2) % 2;
  const m = worldU(K, mouthW, C), g = worldU(K, gripW, C);
  const s: BabyS = {
    light: lt, ph, eyes: "open", lid: 0, look: [0, 0], brow: [0, 0], browAsym: 0, mouth: qP([m[0] - BABY_HEAD[0], m[1] - BABY_HEAD[1]]), suck: 0, tilt: 0,
    hR: null, hL: null, handR: "grip", handL: "grip", flex: 0, bump: 0, shades: 0, slide: 0, finger: 0, lump: 0,
  };
  if (id === 4) {
    const Tn = turnAt(id, t);
    s.hR = qP([g[0] - 64, g[1] + 26]); s.hL = qP([g[0] + 6, g[1] + 6]);
    s.suck = q(Tn.drink ? 0.5 - 0.5 * Math.cos(((f - 604) / 10) * Math.PI * 2) : 0.25 - 0.25 * Math.cos((f / 20) * Math.PI * 2), 10);
    if (f < 578) { s.eyes = "sleep"; s.tilt = 0.12; }
    else if (f < 590) { s.eyes = "squint"; s.tilt = q(0.12 * (1 - ease(f, 578, 8)), 50); s.brow = [6, 0]; s.lid = f >= 583 && f < 586 ? 1 : 0; }
    else { s.eyes = "happy"; s.brow = [-8, -8]; }
    if (f >= 618 && f < 646) { s.eyes = "open"; s.look = [-0.7, -0.15]; s.lid = 0.3; s.browAsym = -6; }
    s.lump = q(Tn.gulp, 20);
    if (f >= 646) { s.eyes = "happy"; s.lid = 0; s.look = [0, 0]; s.browAsym = 0; }
    // (QA-B fix 2) the nose puffs (612-646: a 15-frame cycle, drawn in the card, out of the nostrils away from the bottle)
    if (f >= 612 && f < 646) s.puff = q(puffLife(f, 612, 15), 10);
    // (QA-B fix 10) the screen-left arm lets go of the bottle neck and drops to his tummy while the milk gulp lump shows (the 660 match
    // cut): the lump reads IN the chin crease, never on the sleeve
    if (Tn.gulp > 0) { s.hR = qP(mixP(s.hR!, [236, 846], sm(Tn.gulp))); if (Tn.gulp > 0.5) s.handR = "rest"; }
    return s;
  }
  // THE PEAK (6): the shades, the suck, the flex, the one-finger slide
  const M = memeAt(id, t);
  s.hL = qP([g[0] + 4, g[1] + 6]); s.handL = "grip";
  s.shades = 1; s.suck = q(M.suck, 10); s.tilt = -0.05;
  // (QA-B fix 1) the flex fist goes STRAIGHT on into the cool shades push (918-924: fist up beside his head, one finger onto the lens
  // rim), then pushes them down his nose (926-932); never a finger near the nostrils
  s.flex = q(M.flex, 20); s.bump = q(M.bump, 20);
  s.finger = q(f >= 918 ? ease(f, 918, 6) : 0, 20); s.slide = q(M.slide, 20);
  if (s.finger > 0.01) s.flex = 0;
  s.eyes = "smug"; s.look = [0.05, 0.1]; s.brow = [2, 4]; s.browAsym = q(-12 * M.slide, 2);
  // (QA-B fix 2) the breath puff out of his nose (drinking AND breathing): the 20-frame cycle, out on the up-swing
  s.puff = q(puffLife(f, 884, 20), 10);
  return s;
};

// ======================================================================================================================
// THE PICNIC EXTRAS + THE THROAT CAST
// ======================================================================================================================
const squirrelSt = (id: number, t: number, lt: number): SquirrelS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, fl = ((f % TOTAL) + TOTAL) % TOTAL;
  const s: SquirrelS = { light: lt, ph, nib: 0, cheeks: 0, lump: 0, eyes: "open", lid: blinkAt(t, 11), acorn: 1 };
  const idle = () => { s.nib = q(0.5 - 0.5 * Math.cos((2 * Math.PI * fl) / 13), 10); };
  if (!inHome(id) || f < 122) { idle(); return s; }
  s.lid = 0;
  if (f < 140) { s.cheeks = q(ease(f, 128, 10), 20); s.acorn = q(1 - ease(f, 128, 9), 20); s.eyes = f < 128 ? "open" : "happy"; s.nib = f < 128 ? q(ease(f, 122, 6), 10) : 1; return s; }
  s.acorn = 0;
  if (f < 214) { s.cheeks = q(1 - 0.55 * ease(f, 140, 8), 20); s.lump = q(ease(f, 140, 6), 20); s.eyes = f < 150 ? "squeeze" : "wide"; return s; }
  if (f < 232) { s.cheeks = q(0.45 * (1 - ease(f, 214, 10)), 20); s.lump = q(1 - ease(f, 216, 10), 20); s.eyes = f < 224 ? "squeeze" : "happy"; return s; }
  s.eyes = "happy"; return s;
};
const blobSt = (id: number, t: number, lt: number): BlobS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, B = blobAt(id, t);
  const s: BlobS = { light: lt, ph, squash: q(B.squash, 20), face: { e: "curious" }, lid: blinkAt(t, 13), arms: 0, tap: 0, tilt: 0 };
  if (f < 388) {
    const lk = Math.sin(((f - 277) / 52) * Math.PI * 2);
    s.face = { e: "curious", look: [q(0.7 * lk, 10), -0.1] }; s.tap = (f >> 3) % 2; s.tilt = q(0.06 * lk, 50);
  } else if (f < 444) { s.face = { e: "wheee" }; s.arms = q(ease(f, 388, 6), 20); s.lid = 0; }
  else if (f < 455) { s.face = { e: "uhoh", look: [-0.6, 0.3] }; s.arms = q(1 - ease(f, 444, 5), 20); s.lid = 0; }
  else if (f < 462) { s.face = { e: "wince" }; s.lid = 0; }
  else { s.face = { e: "wheee" }; s.arms = q(ease(f, 462, 4), 20); s.lid = 0; }
  return s;
};
const airSt = (lt: number, ph: number, lid: number, o: Partial<AirSW>): AirSW => ({ light: lt, ph, lid, face: { e: "sneaky" }, squash: 0, hR: null, hL: null, hand: "rest", shrug: 0, step: 0, tilt: 0, blue: 0, cheeks: 0, ...o });
/** a pile hero's soles (world): slot i, then the rush down the windpipe */
const heroSoles = (id: number, t: number, i: number): V3 => {
  // (QA-A fix 7, QA-B B9) the rush: one solid bean each, each capped at its own slot so the file never bunches at the end, in single file down the windpipe (constant spacing: never a stacked totem)
  const S = throatAt(id, t), u0 = Math.max(0, AIR_STOP_U - 0.08 * i), P = S.rush > 0 ? mix3(pileSlot(i), along3(AIR_PATH, Math.min(1 - 0.09 * i, u0 + 0.6 * sm(S.rush))), sm(Math.min(1, S.rush * 3))) : pileSlot(i);
  return [P[0], P[1] - (975 - AIR_C[1]) * SU * HERO_SC, P[2] + 0.06 + 0.02 * i + (i % 2 ? 0.03 : -0.02)];
};
const heroSt = (id: number, t: number, i: number, lt: number): AirSW => {
  const f = F(t), ph = Math.floor(f / 2) % 2, S = throatAt(id, t);
  const s = airSt(lt, ph, 0, { face: { e: i === 0 ? "smushed" : i === 1 ? "uhoh" : "worry" }, squash: q(i === 0 ? 0.35 : 0.15 * S.pile, 20) });
  if (f >= 503 && f < 510) s.face = { e: "startle", look: [0.6, -0.4] };
  if (S.hold > 0.02) { s.face = { e: "puff" }; s.cheeks = q(S.hold, 20); s.blue = q(S.blue, 30); s.squash = q(0.12 * S.hold, 20); }
  if (f >= 540 && f < 548) { s.face = { e: "startle" }; s.cheeks = q(S.hold, 20); }
  if (S.rush > 0) { s.face = { e: "wheee" }; s.blue = q(S.blue, 30); s.squash = -0.2; s.cheeks = 0; s.step = ph ? 1 : -1; }
  return s;
};

// ======================================================================================================================
// HEAD / HAND CONTRACTS (world; story camera)
// ======================================================================================================================
/** the head centre of a character at (id, t) (for fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean", i = 0): V3 => {
  const f = F(t), C = camOf(id, f).C;
  switch (who) {
    case "baby": return at(babySoles(id, t), 0, (975 - BABY_HEAD[1]) * BU, 0.0);
    case "squirrel": return at(SQUIRREL_AT, -0.004, (975 - 600) * SU * SQUIRREL_SC, 0);
    case "air": return noseAir(id, t, i).P;
    case "blob": return blobCentre(id, t);
    case "guard": return at(GUARD_AT, 0, (975 - AIR_C[1]) * SU * GUARD_SC, 0.02);
    default: {
      if (id === 4) return f >= 618 ? peekHead(id, t) : at(beanAt(id, t), 0, BEAN_HEAD_Y, 0);
      if (SHOTS[id - 1].place !== "home") return at(beanAt(id, t), 0, BEAN_HEAD_Y, 0);
      const { s, K } = beanPlan(id, t, C, -2.3);
      return unitW(K, [NB_HEAD[0] + s.hoff[0], NB_HEAD[1] + s.hoff[1] - s.neckU]);
    }
  }
};
/** BEAN's drawn NOSE TIP (world) = story beanNose (the contract every module shares) */
export const noseAt = (id: number, t: number): V3 => beanNose(id, t);
/** BEAN's drawn MOUTH (world; the glass rim sits here on the sips); baby BEAN's in 4 / 6 (the bottle teat sits here) */
export const mouthAt = (id: number, t: number): V3 =>
  SHOTS[id - 1].place === "nursery" ? at(headAt(id, t, "baby"), 0.03, -0.07, 0.07) : at(beanNose(id, t), -0.02, -0.1, -0.01);
/** BEAN's working hand (world): the pointing fingertip (67-100), the curtain grip (4), the FOLLOW sign grip (7), else at his side */
export const handAt = (id: number, t: number): V3 => {
  const f = F(t);
  if (inHome(id) && f >= ARM3[0] && f < ARM3[1]) { const P = pointTipAt(id, t); if (P) return P; }
  if (id === 4) return curtainAt(id, t).edgeR;
  if (SHOTS[id - 1].place !== "home") return at(beanAt(id, t), 0.25, 1.2, 0.25);
  const C = camOf(id, f).C, { K } = beanPlan(id, t, C, -2.3);
  if (id === 7) { const E = endAt(id, t); return unitW(K, signHold(E.sign, E.down).sg.grip); } // (the hand on the pole until the toss)
  return unitW(K, NB_SR);
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places, ph = Math.floor(f / 2) % 2;
  const place = SHOTS[id - 1].place;
  // ---------------- THE PICNIC: BEAN, the 3D point, the squirrel, the hook air beans ----------------
  if (inPicnic(id)) {
    const { s, K } = beanPlan(id, t, C, lt);
    windowed(P, B, `beanB|${fkey({ ...s, lt: 0 })}|${lt}`, K, beanBB(s), (p) => drawBean(p, s), { shadow: true });
    const AP = armPlan(id, t, B, K);
    if (AP) pushArm(P, B, AP, lt);
    const ss = squirrelSt(id, t, lt);
    windowed(P, B, `squirrel|${fkey(ss)}`, cardOf(SQUIRREL_AT, SQUIRREL_SC, C), [100, 260, 640, 1000], (p) => squirrelDraw(p, ss), { shadow: true, cap: 1280 });
    for (const i of [0, 1]) {
      const A = noseAir(id, t, i);
      if (A.s < 0.02) continue;
      const H = homeAt(id, t), rushing = inHome(id) && H.airIn > 0.02 && H.airIn < 0.99;
      const a = airSt(lt, ph, i ? blinkAt(t, 17) : blinkAt(t, 19), {
        face: { e: rushing ? "wheee" : i ? "sneaky" : "determined", look: rushing ? [-0.8, 0] : [-0.5, 0] }, step: rushing ? 0 : ((f >> 3) + i) % 2 ? 1 : -1,
      });
      if (A.bonk > 0.05) { a.face = { e: "ouch" }; a.squash = q(-0.35 * A.bonk, 20); a.tilt = q(0.25 * A.bonk, 20); }
      const sc = q(HOOKAIR_SC * A.s, 400), O = at(A.P, 0, -(975 - AIR_C[1]) * SU * sc, 0);
      windowed(P, B, `air${i}|${fkey(a)}`, cardOf(O, sc, C), [60, 380, 540, 1000], (p) => airBean(p, a), { shadow: false, cap: 800 });
    }
  }
  // ---------------- THE THROAT: the juice blob, the crossing guard, the pile heroes ----------------
  if (id === 3) {
    const S = throatAt(id, t), Bl = blobAt(id, t);
    if (Bl.on) { const bs = blobSt(id, t, lt); windowed(P, B, `blob|${fkey(bs)}`, cardOf(Bl.P, BLOB_SC, C), [60, 520, 540, 1000], (p) => blobDraw(p, bs), { shadow: false }); }
    // the guard: stern, the STOP sign up (503-510, overshoot), holding his breath + blue (510-540), relief (546+)
    const up = q(f < 546 ? keys(f, [[503, 0], [508, 1.12], [512, 1]])[0] : S.stop, 50);
    const gs = airSt(lt, ph, blinkAt(t, 23), { face: { e: f >= 503 && f < 512 ? "determined" : "stern" } });
    if (S.hold > 0.02) { gs.face = { e: "puff" }; gs.cheeks = q(S.hold, 20); gs.blue = q(S.blue, 30); gs.lid = 0; }
    if (f >= 546) { gs.face = { e: "relieved" }; gs.blue = q(S.blue, 30); }
    windowed(P, B, `guard|${fkey(gs)}|${up}`, cardOf(GUARD_AT, GUARD_SC, C), [-160, -260, 560, 1000], (p) => guardDraw(p, gs, up), { shadow: false, cap: 1280 });
    for (let i = 0; i < CAST_PILE_HEROES; i++) {
      if (!pileHeroOn(id, t, i)) continue;
      const hs = heroSt(id, t, i, lt), O = heroSoles(id, t, i);
      windowed(P, B, `hero${i}|${fkey(hs)}`, cardOf(O, HERO_SC, C), [60, 380, 540, 1000], (p) => airBean(p, hs), { shadow: false, cap: 1280 });
    }
  }
  // ---------------- THE NURSERY: BEAN (4: the fling, the turn, the peek), baby BEAN (4, 6) ----------------
  if (place === "nursery") {
    if (id === 4 && f < 620) {
      const { s, K } = nurPlan(id, t, C, lt);
      windowed(P, B, `beanN|${fkey({ ...s, lt: 0 })}|${lt}`, K, [-200, 60, 800, 1000], (p) => drawNur(p, s), { shadow: false });
    }
    if (id === 4 && f >= 618 && f < 650 && turnAt(id, t).peek > 0.002) {
      const pk = peekPlan(id, t, C, lt);
      windowed(P, B, `beanPk|${fkey({ h: pk.h, hR: pk.hR, hL: pk.hL, c: pk.clipY })}|${lt}`, pk.K, [40, 150, 560, Math.min(700, pk.clipY)], (p) => {
        const g = p.g; g.save(); g.beginPath(); g.rect(-2000, -2000, 4000, 2000 + pk.clipY); g.clip();
        const bs: NbBodyS = { pose: POSES.stand, light: pk.lt, ph: pk.ph, pj: false, frontR: true, frontL: true, walk: 0, step: 0, point: 0, chest: 0 };
        nbBody(p, bs);
        hmHead(p, pk.h, NB_HEAD);
        reachArm(p, NB_SR, pk.hR, 1, "grip", false, 1.1); reachArm(p, NB_SL, pk.hL, -1, "grip", true, 1.1);
        g.restore();
      }, { shadow: false });
    }
    const Kb = cardOf(babySoles(id, t), BABY_SC, C), bs = babyState(id, t, Kb, C, lt, mouthAt(id, t), bottleAt(id, t).grip);
    windowed(P, B, `beanBaby|${fkey(bs)}`, Kb, [-40, 180, 640, 1000], (p) => babyDraw(p, bs), { shadow: false });
  }
  return out;
};
