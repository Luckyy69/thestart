// OWNER: agent c (cast + fx). Every CHARACTER card for "Nose Hum" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (homeAt, houseAt, turnAt, coldAt, memeAt, endAt + the geometry beanNose / germSoles / letterAt, body mouthDoorAt /
// pileAt / corkAt, props pegSt / cordAt / MEGA_AT). Expressions land 0-3 frames before their word.
// THE CAST (drawings: cast_nb / cast_bsb = BEAN (front, the yaw turn, the FOLLOW sign); cast_hmb = BEAN's hum head (balloon cheeks, red
// face, the one-eye peek), THE COLD HEAD (the peak), the scarf + tissue, the 3D PINCH pose; cast_p3 = the REAL 3D arm + hand; cast_hmini =
// the little beans (the SINGER in a tux, the NOSE BEAN in a cardigan + headphones + quiff); cast_hmx = the COLD GERM, the HERO AIR BEAN,
// the PIGEON, the CAT):
//   BEAN  (balcony 1-3, 8, 9; soles beanAt, BEAN_SC; his drawn NOSE TIP lands EXACTLY on story beanNose: the card slides along its plane
//         by the drawn-vs-contract nose difference (x) and the head shifts (y)).
//         HOOK 0-32: 3/4 profile facing screen-right (yaw drawing), eyes blissfully SHUT, a closed "content" mouth, a hum sway (period 36:
//         936 = 26 x 36, so 935 flows into 0). SNAP 32: eyes POP (bulge), head recoil, nostrils pinched under the peg, "mmp" mouth; 36-50
//         cross-eyed at the peg, deadpan; 42-54 the TURN to the lens (continuous yaw). 52-244 ONE REAL 3D RIGHT ARM (cast_p3; the 2D right
//         arm is not drawn): it rises from the hanging hand to a cocked fist (52-55), THRUSTS a big foreshortened pointing hand AT THE LENS
//         (55-61: overshoot, settle; held), goes to the peg (70-77: the pinch fingertips ON pegSt().grip), PLUCKS (77), FLICKS screen-right
//         (78-83: a wrist snap), comes back and PINCHES his nose (84-90: thumb + crooked index either side of the nostrils at beanNose),
//         holds (CALM) to 226, lets go (226-232) and drops back to the hanging pose (232-244) out of the pushed-in frame.
//         "and hum" 111: eyes squeeze shut, BALLOON CHEEKS (cumulative), the RED FACE (cumulative), strain ticks; THE PAUSE: calm, one
//         sly one-eye PEEK at the viewer (146-166: "are you trying?"); "See?" 194: the screen-right eye opens at the lens (the other stays
//         shut); the exhale 226-238 ("PAH" mouth, cheeks deflate, colour back); cross-eyed on the push (238-251).
//         THE PEAK (8): THE COLD HEAD (cast_hmb coldHead) + the scarf + the tissue hand (dab 840-850) + a frame-pair shiver. Held still.
//         FOLLOW (9): the FOLLOW sign IN his left hand (dip, up, bounce), the wink, THE LOOP: the sign swings DOWN out of the frame (hand on
//         the pole), he turns back to the 3/4 profile, closes his eyes, the hum sway = frame 0 at 936.
//   PIGEON (rail): head bobs (period 26) + pecks (every 78); THE PAUSE gag: it watches BEAN and puffs itself into a BALL (140-176), "pff".
//   CAT (far): tail flick (period 104), watches the notes (hook + loop), blinks.
//   SINGER (head house, VOX_L): a little tux bean: "mmm" bliss sway (sing), SQUASHED (488-500), the strangled choke (500-516), wilted;
//         in 6-7 he sings the letters (mouth shapes as they leave).
//   HERO AIR BEAN (4): walks to the mouth door, tugs the handle (his hand ON mouthDoorAt().c, rattle 330-336), shrugs (336-350), tiptoes
//         to the nostril doors, BANGS on them (frame pairs 400-440) at the front of the pile, squashed.
//   NOSE BEAN (4-7): the studio announcer: the cord YANK (5: his hand ON cordAt().handle 538-546, anticipation dip, the whole body leans
//         into it), squints at the sun, grins + thumbs up; 6 talks into the megaphone (hand on it), points at the M + N; 7 gapes at the
//         germ, winces at the BONKs.
//   COLD GERM (7): bounces in (squash on each landing), the cork overhead (both palms ON corkAt().c until 722), rams it home, dusts its
//         hands (frame pairs), folds its arms smug, cackles at the BONKs.
// CARDS: every character is drawn in its own base card's units (soles O, scale S, facing the lens) and emitted as a WINDOW card (fx_cam
// zoomCard: same plane, same look) cropped to its content inside the visible frame, so close-ups stay sharp. Touch points are 3D points
// projected onto the card along the camera ray (worldU). Keys start "bean" for BEAN (world.ts never near-culls them).
import { Pen, mul as mulC } from "../bridge/toon";
import { Stage, CamInfo, lidAt, q, prepStage, Place, SU } from "../bridge/cast";
import {
  HOME, HEAD, V3, FPS, SHOTS, BEAN_L, BEAN_HEAD_Y, PIGEON_L, CAT_L, VOX_L, NOSEBEAN_L, homeAt, houseAt, turnAt, coldAt, memeAt, endAt,
  inHome, inHead, beanNose, germSoles, keys, smooth, LETTERS, MOUTH_PATH, NOSE_PATH, along3, NOSTRIL_L, pair,
} from "./story";
import { mouthDoorAt, pileAt, corkAt } from "./body";
import { pegSt, cordAt, MEGA_AT } from "./props";
import { POSES, Pose, ArmP, nbBody, nbFront, headDefaultsNB, NbBodyS, NB_HEAD, NOSE_Y, NZ } from "./cast_nb";
import { yawBody, yawHead, followSign } from "./cast_bsb";
import { hmHead, HmHeadS, coldHead, ColdS, scarf, tissueArm, PINCH_POSE, COLD_NOSE, COLD_NR } from "./cast_hmb";
import { miniDraw, MiniS, mArm, restR, restL, MINI_SR, MINI_SL, MINI_HEAD, miniInv } from "./cast_hmini";
import { germDraw, GermS, GERM_C, airDraw, AirS, AIR_C, pigeonDraw, PigeonS, catDraw, CatS } from "./cast_hmx";
import { HandPose, POINT_POSE, FIST_POSE, mixPoseH, frameOf, handParts, projFor, projectParts, orderParts, handKey, drawHandSet, tierAt, Part, add, sub, mul, nrm, dot, len3, rot3 } from "./cast_p3";
import { CamB, camB, fromNdc, Card, cardOf, unitW, worldU, zoomCard } from "./fx_cam";
import { P2, cl01, lerp, mixP, SH_SKIN } from "./cast_kit";
import { SKIN_B, TEE, B_A } from "./cast_bean";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = smooth;
const ease = (f: number, a: number, d: number) => sm((f - a) / d);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const lookTo = (from: P2, to: P2, k = 1): P2 => { const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1; return [q((k * dx) / l, 10), q((k * dy) / l, 10)]; };
const win = (f: number, a: number, b: number) => f >= a && f < b;

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (balcony shots 1-3, 8, 9): beanAt(id, t) = his SOLES on the deck (BEAN_L); BEAN_SC his card scale (0.98: his head centre sits at
 *  story BEAN_HEAD_Y 1.34 = (975 - 342) units x SU x 0.98) */
export const BEAN_SC = 0.98;
export const beanAt = (_id: number, _t: number): V3 => at(HOME, ...BEAN_L);
export type Who = "bean" | "pigeon" | "cat" | "singer" | "air" | "nosebean" | "germ";
export const CREW_SC = 0.8;
/** THE SINGER's soles (head house), THE NOSE BEAN's soles (head house), the pigeon + the cat (balcony) */
export const SINGER_AT: V3 = at(HEAD, ...VOX_L);
export const NOSEBEAN_AT: V3 = at(HEAD, ...NOSEBEAN_L);
export const PIGEON_AT: V3 = at(HOME, ...PIGEON_L);
export const CAT_AT: V3 = at(HOME, ...CAT_L);
const SINGER_SC = 0.6, NOSEB_SC = 0.56, AIR_SC = 0.26, GERM_SC = 0.55, PIGEON_SC = 0.42, CAT_SC = 0.37;

// ---------------- camera helpers ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b, f)); };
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

// ======================================================================================================================
// BEAN
// ======================================================================================================================
type SignSt = { c: P2; rot: number; kx: number; grip: P2 };
type BeanSt = {
  mode: "front" | "yaw" | "cold"; yaw: number; pose: Pose; h: HmHeadS; sign?: SignSt; noR3: boolean; cold?: ColdS; dab: number;
  lt: number; ph: number; frontL: boolean;
  /** the head shift (units) so the drawn nose lands on beanNose */ hoff: P2;
};
/** the drawn nose tip on BEAN's card (units) for a head yaw (yawHead: the nose at X(0, a) = a sin(0.8 yaw)) */
const drawnNose = (s: { mode: BeanSt["mode"]; yaw: number }): P2 =>
  s.mode === "cold" ? [NB_HEAD[0] + COLD_NOSE[0], NB_HEAD[1] + COLD_NOSE[1] + COLD_NR[1] * 0.3] : [NB_HEAD[0] + B_A * Math.sin(0.8 * s.yaw), NB_HEAD[1] + NOSE_Y + NZ * 4.5];
/** the hum SWAY (period 36: 936 = 26 x 36) */
const swayAt = (f: number) => Math.sin((2 * Math.PI * f) / 36);
const SIGN_K = 1.52;
/** the FOLLOW sign hold (blind signHold): sign 0..1 (dip, up, bounce); tuck = the swing down out of the frame (hand ON the pole) */
const signHold = (sign: number, tuck: number): { arm: ArmP; sg: SignSt } => {
  const u = sign, STICK = 220;
  let c: P2 = [505, 120 - 60 * u], grip: P2 = [c[0], c[1] + STICK], rot = 0;
  let el: P2 = mixP([492, 452], [470, 390], cl01(u));
  const k = sm(tuck);
  if (k > 0) {
    const th = Math.PI * k;
    grip = mixP(grip, [452, 700], k);
    c = [grip[0] + STICK * Math.sin(th), grip[1] - STICK * Math.cos(th)];
    rot = th; el = mixP(el, [440, 585], k);
  }
  return { arm: { el, gp: grip, hand: "fist", ex: 0 }, sg: { c, rot, kx: 1, grip } };
};
/** the 3D right arm's on-span (52 .. 244): the 2D right arm is hidden */
const ARM3: [number, number] = [52, 244];
const beanState = (id: number, t: number, C: V3, lt: number): BeanSt => {
  const f = F(t), ph = Math.floor(f / 2) % 2, O = beanAt(id, t), h: HmHeadS = { ...headDefaultsNB(lt, ph), balloon: 0, red: 0, strain: 0, peek: 0 };
  h.top = blinkAt(t, 3);
  const s: BeanSt = { mode: "front", yaw: 0, pose: POSES.stand, h, noR3: false, dab: 0, lt, ph, frontL: false, hoff: [0, 0] };
  const thC = Math.atan2(C[0] - O[0], C[2] - O[2]);
  if (inHome(id)) {
    const H = homeAt(id, t);
    s.yaw = yawFor(Math.PI / 2 + (thC - Math.PI / 2) * H.turn, O, C);
    // ---- the hook: the hum, the SNAP, cross-eyed deadpan, the turn ----
    const humK = f < 32 ? 1 : 0;
    h.tilt = q(0.035 * swayAt(f) * humK - 0.1 * H.snap, 200);
    h.shut = H.eyes;
    h.mouth = f < 32 ? "content" : f < 37 ? "ooh" : "tight";
    if (f >= 32 && f < 77) { h.nosR = h.nosL = -1; }
    if (f >= 32 && f < 56) { h.bulge = q(Math.max(H.snap, 0.55 * (1 - ease(f, 36, 8))), 20); h.top = 0; h.brow = [-8, -6]; }
    if (H.cross > 0.01 && f < 60) { h.cross = q(H.cross, 20); h.brow = [4, 4]; }
    if (f >= 46 && f < 56) { h.look = [0, 0]; h.brow = [4, 4]; }
    // ---- "Try it." the point (55-70) ----
    if (f >= 52 && f < 77) { h.top = 0; h.mouth = f < 55 ? "tight" : "smirk"; h.browAsym = -6 * ease(f, 54, 4); h.brow = [-4, -2]; }
    // ---- the pluck, the flick, the pinch ----
    if (f >= 77 && f < 111) { h.top = 0; h.mouth = f < 84 ? "smile" : "tight"; h.look = f < 84 ? [0.4, -0.1] : [0, 0]; h.brow = [-2, -2]; h.nosR = h.nosL = H.pinch > 0.5 ? -1 : 0; }
    if (H.pinch > 0.5) { h.nosR = h.nosL = -1; h.press = 0; }
    // ---- "and hum": squeeze shut, balloon cheeks, the red face, strain; THE PAUSE (calm) + the sly one-eye peek; "See?" ----
    if (f >= 108 && f < 226) {
      h.shut = 1; h.mouth = "tight"; h.brow = [8, -4]; h.top = 0;
      h.balloon = q(H.puff, 60); h.red = q(H.red, 60); h.strain = q(sm((f - 130) / 40) * H.puff, 20);
      const peek = f < 194 ? 0.5 * ease(f, 146, 5) * (1 - ease(f, 161, 5)) : H.see;
      h.peek = q(peek, 20); if (peek > 0.3) { h.look = [-0.15, -0.05]; h.browAsym = -10 * peek; }
    }
    if (f >= 194 && f < 226) { h.peek = q(H.see, 20); h.look = [-0.1, -0.05]; h.browAsym = -12; h.brow = [2, -6]; }
    // ---- the exhale (PAH) + the push (cross-eyed at the camera diving into his nose) ----
    if (f >= 226) {
      const rel = ease(f, 226, 12);
      h.balloon = q(H.puff, 60); h.red = q(H.red, 60); h.shut = 0; h.peek = 0; h.strain = 0;
      h.mouth = H.exhale > 0.25 ? "ooh" : "smile"; h.brow = [-6 * rel, -6 * rel];
      if (H.cross > 0.01) { h.cross = q(H.cross, 20); h.mouth = "ooh"; h.brow = [-8, -6]; }
    }
    s.noR3 = f >= ARM3[0] && f < ARM3[1];
    // the idle left arm (QA C25): a relaxed half-fist with a slow sway; a little strain tremble (frame pairs) while he holds the pinched hum
    if (s.noR3) {
      const sw = Math.sin((2 * Math.PI * f) / 36), tr = f >= 140 && f < 226 ? (ph ? 1.5 : -1.5) * H.puff : 0, L0 = POSES.stand.L;
      s.pose = { ...POSES.stand, L: { ...L0, el: [L0.el[0] + 2 * sw, L0.el[1]], gp: [L0.gp[0] + 5 * sw + tr, L0.gp[1] - 3 * Math.abs(sw)], hand: "fist" } };
    }
    if (Math.abs(s.yaw) > 0.32) s.mode = "yaw";
    return s;
  }
  if (id === 8) {
    const M = memeAt(id, t);
    s.mode = "cold"; s.cold = { light: lt, ph, drip: q(M.drip, 40), sniff: q(M.sniff, 20), blink: q(M.blink, 20), tear: q(M.tear, 20), shiver: M.shiver };
    s.dab = q(sm(M.tissue) * (1 - ease(f, 849, 3)), 30);
    return s;
  }
  if (id === 9) {
    const E = endAt(id, t);
    s.yaw = yawFor(thC + (Math.PI / 2 - thC) * E.turnBack, O, C);
    const hk = ease(f, 906, 12);
    h.tilt = q(0.035 * swayAt(f) * hk, 200);
    h.mouth = E.eyes > 0.5 ? "content" : E.wink > 0.3 ? "grin" : E.sign > 0.5 ? "smile" : "smirk";
    h.wink = q(E.wink > 0.02 ? Math.min(1, E.wink * 1.6) : 0, 10);
    if (f >= 874 && f < 900) h.top = q(0.12 * cl01(E.wink * 1.6), 10); // (QA-B B14) the OTHER eye stays open (a slight squint): no blink inside the wink
    h.shut = q(E.eyes, 10);
    const { arm, sg } = signHold(E.sign, E.down);
    if (Math.abs(s.yaw) > 0.32) { s.mode = "yaw"; if (E.down > 0.5 && E.down < 0.999) s.sign = sg; return s; }
    s.pose = { ...POSES.stand, L: arm, sh: -4 * cl01(E.sign) };
    s.frontL = true; s.sign = sg;
    return s;
  }
  return s;
};
/** BEAN's card for camera C: slid along its plane so the drawn nose tip lands on beanNose (x); the head carries the y residual */
const beanPlan = (id: number, t: number, C: V3, lt: number) => {
  const s = beanState(id, t, C, lt), K0 = cardOf(beanAt(id, t), BEAN_SC, C), N = beanNose(id, t);
  const dn = drawnNose(s), u0 = worldU(K0, N, C);
  const K = slide(K0, u0[0] - dn[0]), u1 = worldU(K, N, C);
  s.hoff = [q(u1[0] - dn[0], 4), q(Math.max(-30, Math.min(30, u1[1] - dn[1])), 4)];
  return { s, K };
};
const drawBean = (p: Pen, s: BeanSt) => {
  const HN: P2 = [NB_HEAD[0] + s.hoff[0], NB_HEAD[1] + s.hoff[1]];
  if (s.mode === "cold" && s.cold) {
    const bs: NbBodyS = { pose: POSES.stand, light: s.lt, ph: s.ph, pj: false, frontR: false, frontL: true, walk: 0, step: 0, point: 0, chest: 0 };
    nbBody(p, bs);
    scarf(p, s.ph);
    coldHead(p, s.cold, HN);
    tissueArm(p, s.dab, s.ph);
    return;
  }
  if (s.mode === "yaw") {
    if (s.sign) { const c: P2 = [300 + (s.sign.c[0] - 300) * Math.cos(s.yaw), s.sign.c[1]]; followSign(p, c, s.sign.rot, s.sign.kx * Math.cos(s.yaw), null, SIGN_K); }
    yawBody(p, { yaw: s.yaw, light: s.lt, ph: s.ph, reach: 0, noR: s.noR3 }); yawHead(p, s.h, s.yaw, HN); return;
  }
  const bs: NbBodyS = { pose: s.pose, light: s.lt, ph: s.ph, pj: false, frontR: false, frontL: s.frontL, walk: 0, step: 0, point: 0, chest: 0, noR: s.noR3 };
  const signBehind = !!s.sign && s.sign.rot > Math.PI / 2;
  if (s.sign && signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K);
  nbBody(p, bs);
  if (Math.abs(s.yaw) < 0.02) hmHead(p, s.h, HN); else yawHead(p, s.h, s.yaw, HN);
  if (s.sign && !signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K);
  if (s.frontL) nbFront(p, bs);
};
const beanBB = (s: BeanSt): BB => (s.sign ? [40, Math.min(80, s.sign.c[1] - 240), Math.max(650, s.sign.c[0] + 240), Math.max(1000, s.sign.c[1] + 240)] : [20, 100, 580, 1000]);

// ---------------- THE 3D RIGHT ARM (52-244): cock, POINT at the lens, the peg, the flick, THE PINCH, the release ----------------
const PT3_INK = 0.0085;
const pointK = (f: number) => keys(f, [[55, 0], [57, 0.78], [58, 1.07], [60, 0.97], [62, 1], [69, 1.02], [70, 1.02]])[0];
type ArmPlan = { parts: Part[]; Fr: ReturnType<typeof frameOf>; tip: V3 };
/** the fingertip of a hand part (id) */
const tipOfPart = (parts: Part[], id: string): V3 => { const c = parts.find((x) => x.id === id)!.caps[2]; return add(c.b, mul(nrm(sub(c.b, c.a)), c.rb)); };
/** the open pinch (thumb + index apart: around the nose / the peg) */
const PINCH_OPEN = (): HandPose => ({ ...PINCH_POSE(), flex: [[0.3, 0.45, 0.25], [1.25, 1.5, 0.9], [1.4, 1.6, 0.9], [1.45, 1.6, 0.9]], thumb: [0.75, 0.15, 0.1, 0.1] });
/** THE NOSE PINCH (QA A4): a pincer: the thumb out on one side of the nose, the hooked index on the other, the other fingers curled into
 *  the palm (below the nose); cl 0 open .. 1 squeezed */
const PINCH_NOSE = (cl: number): HandPose => {
  const ab = 0.95, ix = 1;
  return {
    flex: [[0.3 * ix + 0.1 * cl, 0.55 * ix + 0.15 * cl, 0.35 * ix], [1.4, 1.6, 0.9], [1.45, 1.6, 0.9], [1.45, 1.6, 0.9]], spread: [0.1 - 0.06 * cl, 0, 0.04, 0.08],
    thumb: [ab - 0.25 * cl, 0.12 + 0.1 * cl, 0.12, 0], k: 1.3,
  };
};
const armPlan = (id: number, t: number, B: CamB, K: Card): ArmPlan | null => {
  const f = F(t);
  if (!inHome(id) || f < ARM3[0] || f >= ARM3[1]) return null;
  const R = B.R, U = B.U;
  const sh = unitW(K, [214, 466]), toC = nrm(sub(B.C, sh));
  const nose = beanNose(id, t), peg = pegSt(id, t);
  // ---- the point keys (blind pointAtViewer) ----
  const Wr = add(unitW(K, POSES.stand.R.gp), mul(toC, 0.02)), Wc = add(unitW(K, [156, 524]), mul(toC, 0.05));
  // the point (QA B8): the arm thrust toward the lens, the hand under his face near the frame centre, the index aimed just off the lens axis
  // (so its length still reads, foreshortened: a dead-on finger reads as a fist)
  const Wp = add(add(add(sh, mul(toC, 0.5)), mul(R, 0.07)), mul(U, -0.03));
  const d = len3(sub(B.C, Wp)), aim = add(add(B.C, mul(R, 0.2 * d)), mul(U, 0.1 * d));
  const vPt = nrm(sub(aim, Wp)), nPt = nrm(add(add(U, mul(R, -0.45)), mul(toC, -0.2)));
  // ---- the pinch frame: fingers UP (a touch toward his face), the BACK of the hand to the lens: the thumb screen-left, index screen-right
  const pa = (15 * Math.PI) / 180; // the pincer turned a little across the nose: thumb tip on his right side, the index on his left
  const vPi = nrm(add(rot3(U, toC, -pa), mul(toC, -0.2))), nPi = toC;
  let pose: HandPose, v: V3, nH: V3, W: V3;
  if (f < 70) {
    const kp = f < 55 ? 0 : pointK(f), ke = cl01(kp);
    const W0 = f < 55 ? add(Wr, mul(sub(Wc, Wr), ease(f, 52, 3))) : Wc;
    W = add(W0, mul(sub(Wp, W0), kp));
    const vC = nrm(add(mul(toC, 0.35), U));
    v = nrm(add(mul(vC, 1 - ke), mul(vPt, ke))); nH = nrm(add(mul(nrm(add(U, mul(R, -0.45))), 1 - ke), mul(nPt, ke)));
    pose = { ...mixPoseH(FIST_POSE(), POINT_POSE(), cl01(kp * 1.5)), k: 1.85 };
  } else {
    // pinch-shape phases: the target of the thumb/index midpoint + the closure (0 open .. 1 closed)
    // the pluck grips the peg low (near its jaws: the hand stays under his eye line, QA B9); the flick is a short wrist snap from where the
    // peg was plucked (it never chases the flying peg: QA A3)
    const p79 = pegSt(id, 79 / FPS), grip0 = mix3(p79.P, p79.grip, 0.35);
    const grip = f < 79 ? mix3(peg.P, peg.grip, 0.35) : grip0, flickTo = add(add(grip0, mul(R, 0.06)), add(mul(U, -0.02), mul(toC, 0.1)));
    const noseP = add(nose, add(mul(U, 0.02), mul(toC, 0.012))), relTo = add(add(noseP, mul(U, -0.16)), add(mul(R, -0.06), mul(toC, 0.05)));
    let tgt: V3, cl = 0, wk = 1;
    if (f < 77) { wk = ease(f, 70, 7); tgt = grip; }
    else if (f < 79) { tgt = grip; cl = ease(f, 77, 1); }
    else if (f < 84) { tgt = mix3(grip, flickTo, ease(f, 79, 4)); cl = 1 - ease(f, 80, 2); }
    else if (f < 90) { const u = ease(f, 84, 5); tgt = mix3(flickTo, noseP, u); cl = 0.6 * u; }
    else if (f < 226) { tgt = noseP; cl = 0.6 + 0.4 * ease(f, 111, 20); }
    else if (f < 232) { const u = ease(f, 226, 6); tgt = mix3(noseP, relTo, u); cl = 1 - u; }
    else tgt = relTo;
    const pk: HandPose = f < 84 ? { ...mixPoseH(PINCH_OPEN(), PINCH_POSE(), cl), k: 1.3 } : f < 90 ? mixPoseH({ ...mixPoseH(PINCH_OPEN(), PINCH_POSE(), cl), k: 1.3 }, PINCH_NOSE(cl), ease(f, 84, 5)) : PINCH_NOSE(cl);
    pose = wk < 1 ? { ...mixPoseH({ ...POINT_POSE(), k: 1.85 }, pk, wk), k: lerp(1.85, 1.3, wk) } : pk;
    // 70-84 (the peg): fingers up, the back of the hand to the lens; 84-90 rolls into the pinch frame (rotated across the nose)
    const vPg = nrm(add(add(U, mul(toC, -0.35)), mul(R, 0.18))), nPg = nrm(add(toC, mul(R, -0.25))), rk = f < 84 ? 0 : ease(f, 84, 5);
    const vA = nrm(add(mul(vPg, 1 - rk), mul(vPi, rk))), nA = nrm(add(mul(nPg, 1 - rk), mul(nPi, rk)));
    v = nrm(add(mul(vPt, 1 - wk), mul(vA, wk))); nH = nrm(add(mul(nPt, 1 - wk), mul(nA, wk)));
    // the flick: a wrist snap (the fingers flip up-out 79-83)
    if (f >= 79 && f < 84) { const k = Math.sin(Math.PI * (f - 79) / 5); v = nrm(add(v, add(mul(R, 0.5 * k), mul(toC, 0.4 * k)))); }
    // the wrist from the pinch midpoint (build at the origin, measure, place); blend from the held point
    const Fr0 = frameOf([0, 0, 0], v, nH, false), hp0 = handParts(Fr0, pose, SKIN_B, SKIN_B, PT3_INK, "q");
    const mid = mix3(tipOfPart(hp0, "qf1"), tipOfPart(hp0, "qf0"), 0.5), Wt = sub(tgt, mid);
    W = f < 77 ? mix3(Wp, Wt, wk) : Wt;
    // the drop to the hanging hand after the release (232-244)
    if (f >= 232) W = mix3(W, Wr, ease(f, 232, 12));
  }
  { const dW = sub(W, sh), lW = len3(dW), LM = 0.566; if (lW > LM) W = add(sh, mul(dW, LM / lW)); } // never stretch the arm (QA A3)
  const Fr = frameOf(W, v, nH, false), hand = handParts(Fr, pose, SKIN_B, mulC(SKIN_B, SH_SKIN), PT3_INK, "qR");
  const tip = tipOfPart(hand, "qRf1");
  // the arm: shoulder -> elbow -> wrist (2-bone, bent down + out to screen-left); the short TEE sleeve over the shoulder
  const L1 = 0.28, L2 = 0.29, dv = sub(W, sh), d0 = len3(dv), dd = Math.min(d0, L1 + L2 - 0.004), ux = mul(dv, 1 / Math.max(1e-4, d0));
  const a = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const bd = add(mul(U, -1), mul(R, -0.6)), bend = nrm(sub(bd, mul(ux, dot(bd, ux))));
  const el = add(add(sh, mul(ux, a)), mul(bend, hh)), sl = add(sh, mul(sub(el, sh), 0.55));
  const arm: Part[] = [
    { id: "qRup", caps: [{ a: sl, b: el, ra: 0.046, rb: 0.043 }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink: PT3_INK, cls: "arm" },
    { id: "qRsl", caps: [{ a: sh, b: sl, ra: 0.066, rb: 0.062 }], col: TEE, shade: mulC(TEE, [0.78, 0.7, 0.7]), ink: PT3_INK, cls: "arm" },
    { id: "qRfa", caps: [{ a: el, b: W, ra: 0.043, rb: 0.037 }], col: SKIN_B, shade: mulC(SKIN_B, SH_SKIN), ink: PT3_INK, cls: "arm" },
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
/** the 3D index fingertip while the point / pinch arm is on (fx: the "you!" ticks; the pinch) */
export const pointTipAt = (id: number, t: number): V3 | null => {
  const B = camOf(id, F(t)), { K } = beanPlan(id, t, B.C, -2.3), P = armPlan(id, t, B, K);
  return P ? P.tip : null;
};

// ======================================================================================================================
// THE BALCONY EXTRAS: the pigeon + the cat
// ======================================================================================================================
const pigeonSt = (id: number, t: number, lt: number): PigeonS => {
  const f = F(t), H = homeAt(id, t), bobP = (f % 26) / 26, pk = (f % 78) - 40;
  const puff = H.pigeon, idleK = 1 - cl01(puff * 3);
  return {
    light: lt, ph: Math.floor(f / 2) % 2, puff: q(puff, 30), bob: q(Math.sin(bobP * Math.PI * 2) * idleK, 10),
    peck: q(pk >= 0 && pk < 8 ? Math.sin((pk / 8) * Math.PI) * idleK : 0, 10), lid: blinkAt(t, 17), look: 0,
    pff: q(inHome(id) ? Math.sin(cl01((f - 183) / 8) * Math.PI) : 0, 10),
  };
};
const catSt = (id: number, t: number, lt: number): CatS => {
  const f = F(t), tail = Math.sin((2 * Math.PI * f) / 104);
  const look = id === 1 ? 0.7 * (1 - ease(f, 34, 10)) : id === 9 ? 0.7 * ease(f, 906, 20) : 0;
  return { light: lt, ph: Math.floor(f / 2) % 2, tail: q(tail, 20), look: q(look, 20), lid: blinkAt(t, 19) };
};

// ======================================================================================================================
// THE HEAD HOUSE: the singer, the hero air bean, the nose bean, the germ
// ======================================================================================================================
const mini = (lt: number, ph: number, lid: number, o: Partial<MiniS>): MiniS => ({
  light: lt, ph, lid, face: { e: "calm" }, hat: "none", hatCol: "#3a5ab8", hatDk: "#24307a", outfit: "cardigan", col: "#2aa8a0", dk: "#1a7a74",
  lean: 0, bob: 0, squash: 0, tilt: 0, turn: 0, back: 0, legs: "stand", legK: 0, R: restR(), L: restL(), sweat: 0, ...o,
});
const SINGER_LOOK: Partial<MiniS> = { outfit: "tux", col: "#2a2a4a", dk: "#14142a", hair: "#3a2a22", skin: "#ffd2b8" };
const NOSEB_LOOK: Partial<MiniS> = { outfit: "cardigan", col: "#2aa8a0", dk: "#1a7a74", hair: "#6a3b22", quiff: 1, phones: 1 };
/** which letter (index) is leaving the voice box at f (the singer's mouth shape) */
const singing = (f: number) => LETTERS.findIndex((L) => f >= L.f0 - 3 && f < Math.min(L.f1, L.f0 + 8));
const singerSt = (id: number, t: number, K: Card, C: V3, lt: number): MiniS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, Hh = houseAt(id, t);
  const s = mini(lt, ph, blinkAt(t, 23), { ...SINGER_LOOK });
  // opera hands clasped at the chest; the sway with the hum
  s.R = mArm(MINI_SR, [272, 690], 0.9, -1, "rest"); s.L = mArm(MINI_SL, [328, 690], -0.9, 1, "rest");
  if (id === 4) {
    if (Hh.sing) { s.face = { e: "bliss" }; s.tilt = q(0.06 * Math.sin((2 * Math.PI * f) / 26), 100); s.lean = q(0.03 * Math.sin((2 * Math.PI * f) / 26), 100); }
    if (f >= 365 && f < 488) { s.face = { e: f < 380 ? "startle" : "worry", look: lookTo(MINI_HEAD, worldU(K, at(HEAD, 1.6, 3.2, -0.3), C)) }; s.tilt = 0; s.lean = 0; s.sweat = q(ease(f, 400, 20), 4); }
    if (Hh.squash > 0.01) {
      s.squash = q(Hh.squash * 0.9, 20); s.face = { e: "smushed" };
      s.R = mArm(MINI_SR, [170, 640], -1.2, -1, "splay"); s.L = mArm(MINI_SL, [430, 640], 1.2, 1, "splay");
    }
    if (Hh.choke > 0.01) {
      s.face = { e: f < 512 ? "strain2" : "ko" }; s.skin = "#ffb0a0";
      s.R = mArm(MINI_SR, [262, 600], 0.4, -1, "grip"); s.L = mArm(MINI_SL, [338, 600], -0.4, 1, "grip");
      if (f >= 516) { s.squash = q(Hh.squash * 0.9 + 0.1 * ease(f, 516, 8), 20); s.face = { e: "ko" }; s.R = mArm(MINI_SR, [176, 760], 0.2, -1, "rest"); s.L = mArm(MINI_SL, [424, 760], -0.2, 1, "rest"); }
    }
    return s;
  }
  // 6-7: he sings the letters
  const i = singing(f);
  if (i >= 0) {
    const L = LETTERS[i], nas = L.ch === "M" || L.ch === "N";
    s.face = { e: nas ? "hum" : L.ch === "O" ? "curious" : L.ch === "S" ? "grin" : "talk" };
    s.R = mArm(MINI_SR, [150, 560], -1.6, -1, "open"); s.L = mArm(MINI_SL, [450, 560], 1.6, 1, "open");
  } else s.face = { e: f >= 758 && f < 800 ? "startle" : "jolly" };
  s.tilt = q(0.04 * Math.sin((2 * Math.PI * f) / 26), 100);
  return s;
};
/** THE HERO AIR BEAN's soles (world) at (id, t) in shot 4 */
const airRoute = (f: number): { P: V3; walk: number } => {
  const mp = MOUTH_PATH.slice(1), back = [...mp].reverse(), np = NOSE_PATH.slice(1);
  const floor = (P: V3): V3 => [P[0], P[1] - 0.28, P[2] + 0.05];
  if (f < 296) return { P: floor(mp[0]), walk: 0 };
  if (f < 322) return { P: floor(along3(mp, ease(f, 296, 26))), walk: 1 };
  if (f < 352) return { P: floor(mp[mp.length - 1]), walk: 0 };
  if (f < 372) return { P: floor(along3(back, ease(f, 352, 20))), walk: 1 };
  if (f < 396) { const P = along3([...np.slice(0, -1), pileAt(4, f / FPS).front], ease(f, 372, 24)); return { P: [P[0], P[1] - 0.2, P[2] + 0.05], walk: 1 }; }
  const P = pileAt(4, f / FPS).front; return { P: [P[0], P[1] - 0.2, P[2] + 0.05], walk: 0 };
};
const airPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), Hh = houseAt(id, t), r = airRoute(f), K = cardOf(r.P, AIR_SC, C);
  const s: AirS = { light: lt, ph: Math.floor(f / 2) % 2, lid: blinkAt(t, 29), face: { e: "sneaky" }, squash: 0, hR: null, hL: null, hand: "grip", shrug: 0, step: r.walk ? (Math.floor(f / 4) % 2 ? 1 : -1) : 0, tilt: 0 };
  if (f >= 318 && f < 340) {
    // tugging the mouth-door handle (his screen-right hand ON mouthDoorAt().c, rattling on frame pairs)
    const D = mouthDoorAt(id, t), u = worldU(K, D.c, C), ra = Hh.rattle;
    s.hL = [u[0] - 14 * ra, u[1] + 6 * ra]; s.face = { e: f < 330 ? "determined" : "strain" }; s.tilt = q(-0.08 + 0.05 * ra, 50);
  }
  if (f >= 336 && f < 352) { s.shrug = q(ease(f, 336, 4) * (1 - ease(f, 348, 4)), 20); s.face = { e: "shrug" }; }
  if (f >= 396) {
    s.face = { e: f < 400 ? "determined" : f < 440 ? "furious" : "smushed" };
    if (Hh.bang) { const up = Hh.bang > 0; s.hR = [AIR_C[0] - 110, AIR_C[1] - (up ? 160 : 90)]; s.hL = [AIR_C[0] + 110, AIR_C[1] - (up ? 90 : 160)]; s.hand = "fist"; s.tilt = q(0.04 * Hh.bang, 50); }
    s.squash = q(0.25 * Hh.pile, 20);
  }
  return { s, K };
};
const noseBeanSt = (id: number, t: number, K: Card, C: V3, lt: number): MiniS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, s = mini(lt, ph, blinkAt(t, 31), { ...NOSEB_LOOK });
  if (id === 4) {
    s.face = f >= 365 && f < 372 ? { e: "startle" } : f >= 372 ? { e: "worry", look: [-0.6, 0.3] } : { e: "jolly" };
    if (f < 365) s.tilt = q(0.04 * Math.sin((2 * Math.PI * f) / 26), 100);
    return s;
  }
  if (id === 5) {
    const Tn = turnAt(id, t), hU = worldU(K, cordAt(id, t).handle, C);
    const hold = f < 547 ? 1 : 1 - ease(f, 547, 5);
    const y = Math.max(0, Tn.yank), dip = Math.min(0, Tn.yank);
    s.lean = q(0.1 - 0.08 * y - 0.12 * dip, 50); s.bob = q(62 * y + 14 * -dip, 2); s.squash = q(0.25 * y * (1 - ease(f, 546, 6)), 20); // (QA-B A4) the whole body drops + hauls on the cord
    const palm = miniInv(s, hU), rest: P2 = [404, 780];
    s.L = mArm(MINI_SL, mixP(rest, palm, hold), 0.5, 1, hold > 0.5 ? "grip" : "rest");
    s.face = f < 541 ? { e: "determined", look: lookTo(MINI_HEAD, palm) } : f < 544 ? { e: "strain" } : f < 550 ? { e: "laugh" } : { e: "happy" };
    if (f >= 554) { s.R = mArm(MINI_SR, [180, 520], -0.3, -1, "thumbup"); s.lean = q(0.1 * (1 - ease(f, 548, 6)), 50); }
    return s;
  }
  // 6-7
  const C7 = coldAt(id, t);
  s.face = { e: "jolly" };
  if (C7.speak > 0.05) {
    const mU = miniInv(s, worldU(K, MEGA_AT, C));
    s.L = mArm(MINI_SL, mixP([404, 780], mU, sm(C7.speak)), 0.3, 1, "grip"); s.lean = q(0.08 * C7.speak, 50);
    s.face = { e: ph ? "talk" : "jolly" };
  }
  for (const fm of [628, 649]) if (win(f, fm - 2, fm + 14)) { const nU = miniInv(s, worldU(K, at(HEAD, NOSTRIL_L[0] + 0.3, NOSTRIL_L[1] - 0.1, NOSTRIL_L[2]), C)); s.L = mArm(MINI_SL, mixP([430, 600], nU, 0.35), 2.2, 1, "point"); s.face = { e: "eureka" }; }
  if (id === 7) {
    if (C7.germIn > 0.05 && f < 758) s.face = { e: f < 716 ? "uhoh" : f < 724 ? "gasp" : "worry", look: [0.8, 0.4] };
    if (win(f, 758, 768) || win(f, 770, 780)) s.face = { e: "wince" };
    if (f >= 780) s.face = { e: "puzzled", look: [-0.4, 0.6] };
  }
  return s;
};
const germPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), Cd = coldAt(id, t), G = germSoles(id, t), K = cardOf(G, GERM_SC, C), ph = Math.floor(f / 2) % 2;
  const s: GermS = { light: lt, ph, lid: blinkAt(t, 37), face: { e: "sneaky" }, squash: 0, hR: null, hL: null, fold: 0, hand: "grip", tilt: 0 };
  // hop squash / stretch (landings 704, 709, 714)
  if (f >= 699 && f < 720) {
    const lands = [704, 709, 714].map((L) => (f >= L && f - L < 6 ? Math.exp(-(f - L) / 2) : 0)), air = f < 714 ? Math.abs(Math.sin(((f - 699) / 5) * Math.PI)) : 0;
    s.squash = q(Math.max(...lands) * 0.6 - 0.25 * air, 20);
  }
  // the cork in both palms until 722
  if (f < 724) {
    const c = worldU(K, corkAt(id, t).c, C);
    if (f < 722) { s.hR = [c[0] - 46, c[1] + 26]; s.hL = [c[0] + 46, c[1] + 26]; }
    s.face = { e: f < 714 ? "sneaky" : "determined" };
    s.tilt = q(f >= 714 ? -0.12 * Cd.plug : 0.05 * Math.sin(f * 0.6), 50);
  } else {
    if (f < 734) { const up = ph ? 1 : -1; s.hR = [GERM_C[0] - 30, GERM_C[1] + 90 + 12 * up]; s.hL = [GERM_C[0] + 30, GERM_C[1] + 90 - 12 * up]; s.hand = "open"; s.face = { e: "smug" }; }
    else { s.fold = q(ease(f, 734, 6), 20); s.face = { e: "smug" }; }
    if (win(f, 758, 790)) { s.face = { e: "laugh" }; s.tilt = q(0.06 * pair(f), 50); }
  }
  return { s, K };
};

// ======================================================================================================================
// HEAD / HAND CONTRACTS (world; story camera)
// ======================================================================================================================
/** the head centre of a character at (id, t) (for fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean", _i = 0): V3 => {
  const f = F(t), C = camOf(id, f).C;
  switch (who) {
    case "pigeon": return at(PIGEON_AT, 0.05, 0.22, 0.0);
    case "cat": return at(CAT_AT, 0, 0.32, 0.0);
    case "singer": return unitW(cardOf(SINGER_AT, SINGER_SC, C), MINI_HEAD);
    case "air": { const r = airRoute(f); return unitW(cardOf(r.P, AIR_SC, C), AIR_C); }
    case "nosebean": return unitW(cardOf(NOSEBEAN_AT, NOSEB_SC, C), MINI_HEAD);
    case "germ": return unitW(cardOf(germSoles(id, t), GERM_SC, C), GERM_C);
    default: {
      if (SHOTS[id - 1].place !== "home") return at(beanAt(id, t), 0, BEAN_HEAD_Y, 0);
      const { s, K } = beanPlan(id, t, C, -2.3);
      return unitW(K, [NB_HEAD[0] + s.hoff[0], NB_HEAD[1] + s.hoff[1]]);
    }
  }
};
/** BEAN's drawn NOSE TIP (world) = story beanNose (the contract every module shares) */
export const noseAt = (id: number, t: number): V3 => beanNose(id, t);
/** BEAN's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  const C = camOf(id, F(t)).C;
  if (SHOTS[id - 1].place !== "home") return at(beanAt(id, t), 0, BEAN_HEAD_Y - 0.12, 0.08);
  const { s, K } = beanPlan(id, t, C, -2.3);
  return unitW(K, [NB_HEAD[0] + s.hoff[0], NB_HEAD[1] + s.hoff[1] + (id === 8 ? 0.58 : 0.45) * B_A]);
};
/** BEAN's working hand (world): the 3D fingertip (point / peg / pinch 52-244), the tissue (8), the FOLLOW sign grip (9) */
export const handAt = (id: number, t: number): V3 => {
  const f = F(t);
  if (inHome(id) && f >= ARM3[0] && f < ARM3[1]) { const P = pointTipAt(id, t); if (P) return P; }
  const C = camOf(id, f).C;
  if (SHOTS[id - 1].place !== "home") return at(beanAt(id, t), 0.25, 1.2, 0.25);
  const { K } = beanPlan(id, t, C, -2.3);
  if (id === 9) { const E = endAt(id, t); return unitW(K, signHold(E.sign, E.down).sg.grip); }
  return unitW(K, [352, 560]);
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  // ---------------- BEAN + the balcony gags ----------------
  if (SHOTS[id - 1].place === "home") {
    const { s, K } = beanPlan(id, t, C, lt);
    windowed(P, B, `beanB|${fkey({ ...s, lt: 0 })}|${lt}`, K, beanBB(s), (p) => drawBean(p, s), { shadow: true });
    const AP = armPlan(id, t, B, K);
    if (AP) pushArm(P, B, AP, lt);
    if (id !== 8) {
      const ps = pigeonSt(id, t, lt);
      windowed(P, B, `pigeon|${fkey(ps)}`, cardOf(PIGEON_AT, PIGEON_SC, C), [60, 560, 540, 1000], (p) => pigeonDraw(p, ps), { shadow: true, cap: 1280 });
      const cs = catSt(id, t, lt);
      windowed(P, B, `cat|${fkey(cs)}`, cardOf(CAT_AT, CAT_SC, C), [120, 380, 560, 1000], (p) => catDraw(p, cs), { shadow: true, cap: 800 });
    }
  }
  // ---------------- the head house ----------------
  if (inHead(id) && !(id === 4 && f < 257)) { // (251-256: the match cut looks up at the nostrils from outside: no interior cards, whose ink bled through the plate)
    const Ks = cardOf(SINGER_AT, SINGER_SC, C), ss = singerSt(id, t, Ks, C, lt);
    windowed(P, B, `singer|${fkey(ss)}`, Ks, [80, 250, 520, 1000], (p) => miniDraw(p, ss), { shadow: false, cap: 1280 });
    const Kn = cardOf(NOSEBEAN_AT, NOSEB_SC, C), ns = noseBeanSt(id, t, Kn, C, lt);
    windowed(P, B, `noseb|${fkey(ns)}`, Kn, [-200, -300, 900, 1000], (p) => miniDraw(p, ns), { shadow: false, cap: 1280 });
    if (id === 4) {
      const A = airPlan(id, t, C, lt);
      windowed(P, B, `airb|${fkey(A.s)}`, A.K, [60, 320, 540, 1000], (p) => airDraw(p, A.s), { shadow: false, cap: 1280 });
    }
    if (id === 7 && coldAt(id, t).germIn > 0.001) {
      const G = germPlan(id, t, C, lt);
      windowed(P, B, `germ|${fkey(G.s)}`, G.K, [-100, 100, 700, 1000], (p) => germDraw(p, G.s), { shadow: false, cap: 1280 });
    }
  }
  return out;
};
