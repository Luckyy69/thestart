// OWNER: agent c (cast + fx). Every CHARACTER card for "Human Ruler" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, footAt, spanAt, turnAt, roomAt, memeAt, endAt, heartAt, beanSoles, spanTips, chestWin) + props (easelAt, deckAt).
// Expressions land 0-3 frames before their word.
// ===================== THE LIMB LAW (this short is ALL about arms, hands, feet and fists) =====================
//   BEAN has ONE limb design drawn by ONE renderer (cast_rl_limb: rlArm / rlHand / rlLeg / rlSock / rlShoe) in EVERY shot + frame, at the
//   BODY CONTRACT lengths (UPPER_M, FOREARM_M == FOOT_M, HAND_M, FIST_D == HEART_D) converted ONCE to card units. Every pose is solved by 2-bone
//   IK in 3D (ik3: limbs never stretch) ONTO the contract points projected along the camera ray onto his card (fx_cam worldU):
//     the hook: the star arm + the kicked leg carry the RULER BANDS (drawn ON his card); the point at the lens = the SAME arm foreshortened
//       (3D wrist toward the lens, the hand drawn bigger by the perspective factor, the index finger a fat round tip + nail);
//     the workbench: the sock foot heel -> toe EXACTLY on FOOT_HEEL_L -> FOOT_TOE_L (its own card at the stack's depth, BEHIND props' tape),
//       the elbow EXACTLY on ELBOW2_L and the wrist on WRIST2_L (his lean is SOLVED so the shoulder sits UPPER_M from the elbow);
//     the fence: the fingertips EXACTLY on spanTips (arms dead straight: shoulder + UPPER + FOREARM + HAND);
//     the turn: the fist (FIST_D wide, knuckles to the lens) centred on FIST_L, the peek window (CHEST_WIN_D) centred on chestWin;
//     the meme: the back of the fist to his forehead, the other hand flat on his heart, the swoon into deckAt().seat;
//     FOLLOW: the sign's pole IN his left fist; THE LOOP back into the star pose = frame 0.
//   Both forearms are drawn on every frame (continuous from the sleeve to the hand); no 2D/3D hybrids (cast_p3 unused).
// CARDS: eigengrau's WINDOW cards (fx_cam zoomCard: the content bbox cropped to the visible frame, so close-ups + THE PORTAL stay sharp).
// Keys start "bean" for BEAN (world.ts never near-culls them) and encode ALL their draw state. NO character card receives sun shadows.
// THE ARTIST (cast_rl_artist) and THE HEART (cast_rl_heart) are generic + cute; see their headers.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, lidAt, q, prepStage, Place, SU } from "../bridge/cast";
import {
  HOME, CHEST, V3, FPS, SHOTS, camAt, ARTIST_IN_L, ARTIST_L, HEART_L, HEART_H, FIST_L, hookAt, footAt, spanAt, turnAt, memeAt, endAt, roomAt,
  inRoom, beanSoles, spanTips, chestWin, loopF, heartAt, GLINT_P, FOOT_HEEL_L, FOOT_TOE_L, ELBOW2_L, WRIST2_L, CHEST_WIN_L, keys, smooth, clamp01,
  BEAN2_L, BEAN3_L, BEAN_L, PORTAL_SPANS,
} from "./story";
import { easelAt, deckAt } from "./props";
import { CamB, camB, fromNdc, Card, cardOf, unitW, worldU, zoomCard, nearer, ndc, visH, cardDist } from "./fx_cam";
import { P2, lerp, cl01, mixP } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_OFF } from "./cast_nb";
import {
  BEAN_SC as BEAN_SC_L, UM, mU, V3u, ArmS, LegS, HandP, handP, mixHand, solveArm, solveLeg, PALM_C, L_HAND, L_UP, L_FORE, tipOf, palmOf, angOf, mix3u,
  SHOE_DY, rlArm, handAng,
} from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD0, HEAD_K, tapeCase, followSignRl, SIGN_HU, SIGN_WU, rotP, Layer } from "./cast_rl_bean";
import { heartChar, HEART_TIP } from "./cast_rl_heart";
import { artistDraw, ArtistS, ART_SH_R, ART_SH_L, ART_HEAD, ART_SKIN, pencilIn } from "./cast_rl_artist";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
/** blinks keyed on the LOOP time (frame mod TOTAL): 924 flows into 0 */
/** blinks keyed on loopF; faded out 902-908 + held open to 925 so THE LOOP's last frame (924) matches frame 0 (no blink across the wrap) */
const blinkAt = (f: number, i: number) => { const lf = loopF(f), w = lf < 902 ? 1 : 1 - Math.min(1, (lf - 902) / 6); return q(lidAt(lf / FPS, i) * w, 2); };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sm = smooth;
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const env = (f: number, f0: number, dec: number) => (f < f0 ? 0 : Math.exp(-(f - f0) / dec));
/** (QA fix A2) unwrap b next to a (shortest path): an angle blend NEVER swings a limb the long way round */
const unwrap = (a: number, b: number) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d; };
const lerpAng = (a: number, b: number, u: number) => lerp(a, unwrap(a, b), u);

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "artist" | "heart";
/** the artist's soles (shot 3: walks in ARTIST_IN_L -> ARTIST_L on spanAt.artist; steps back a little for the thumbs-up) + card scale */
export const ARTIST_SC = 0.98;
export const artistAt = (id: number, t: number): V3 => at(lerp3(at(HOME, ...ARTIST_IN_L), at(HOME, ...ARTIST_L), spanAt(id, t).artist), -0.06 * spanAt(id, t).thumbs, 0, 0);
/** the heart character's soles + card scale in THE HEART ROOM (HEART_H tall: the drawing's top sits HEART_H above its soles) */
export const HEART_AT: V3 = at(CHEST, ...HEART_L);
export const HEART_SC = 1.0;
/** heart drawing units: local heart units -> card units, the body centre in card units */
const HK = (HEART_H / (SU * HEART_SC)) / (100 + 41.5), HEART_C: P2 = [300, 975 - 100 * HK];

// ---------------- the camera + window cards ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b - 1, f)); };
const camOf = (id: number, f: number, cam?: CamInfo): CamB => {
  const B = camB(id, clampF(id, f));
  return cam ? { ...B, C: [cam.pos.x, cam.pos.y, cam.pos.z] } : B;
};
const lightOf = (cam?: CamInfo) => {
  const sun = cam?.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam!.right.x + sun.z * cam!.right.z, sy = -sun.y;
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
const tierAt = (B: CamB, S: number, M: V3, cap = 2048): [number, number, number] => {
  const d = Math.max(0.15, ndc(B, M)[2]), pxH = ((1000 * SU * S) / visH(B, d)) * 2560;
  let h = 2048;
  for (const T of [400, 800, 1280, 2048]) if (pxH * 0.92 <= T) { h = T; break; }
  h = Math.min(cap, h);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** push a WINDOW card of base card K: the content bbox (units) cropped to the visible frame, zoomed so its canvas stays sharp */
const windowed = (out: Place[], B: CamB, key: string, K: Card, bb: BB, draw: (p: Pen) => void, o: { shadow?: boolean; cap?: number } = {}) => {
  let [x0, y0, x1, y1] = bb;
  const v = visUnits(K, B);
  let clipped = false;
  if (v) {
    const m = 0.03 * (v[3] - v[1]);
    const c = [Math.max(x0, v[0] - m), Math.max(y0, v[1] - m), Math.min(x1, v[2] + m), Math.min(y1, v[3] + m)];
    clipped = c[0] > x0 || c[1] > y0 || c[2] < x1 || c[3] < y1;
    [x0, y0, x1, y1] = c;
  }
  if (x1 - x0 < 1 || y1 - y0 < 1) return;
  const zoom = Math.max(0.2, Math.min(40, Math.floor(Math.min(1000 / (y1 - y0), 600 / (x1 - x0)) * 20) / 20));
  const src: P2 = [Math.round((x0 + x1) / 2 * 4) / 4, Math.round((y0 + y1) / 2 * 4) / 4], AT: P2 = [300, 500];
  const W = zoomCard(K, zoom, src, AT);
  const size = tierAt(B, W.S, unitW(W, AT), o.cap ?? 2048);
  out.push({
    key: `${key}|w${zoom}|${src[0]},${src[1]}${o.shadow && !clipped ? "" : "|noshadow"}`,
    draw: (p) => { const g = p.g; g.save(); g.translate(AT[0], AT[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); draw(p); g.restore(); },
    x: W.O[0], y: W.O[1], z: W.O[2], scale: W.S, yaw: W.yaw, roll: W.roll ?? 0, size,
  });
};
const bbOf = (pts: P2[], m: number): BB => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return [x0 - m, y0 - m, x1 + m, y1 + m];
};

// ======================================================================================================================
// BEAN's PLAN: the card (K = the virtual card at the contract depth; Kp = where it physically sits) + the solved pose
// ======================================================================================================================
type Plan = { K: Card; Kp: Card; s: RlBeanS; foot?: { heel: P2; toe: P2; wiggle: number; squash: number }; sign?: { c: P2; grip: P2; arm: ArmS; on: number; k: number }; bb: BB };
/** the perspective projection of a card-local 3D point (units, z toward the lens) onto the card plane (the camera's central projection) */
const projector = (K: Card, C: V3) => {
  const dist = cardDist(K, C), n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], foot: V3 = [C[0] - n[0] * dist, C[1], C[2] - n[2] * dist];
  const Fu = worldU(K, foot, C), du = dist / (SU * K.S);
  return { pr: (P: V3u): P2 => { const k = du / Math.max(1, du - P[2]); return [Fu[0] + (P[0] - Fu[0]) * k, Fu[1] + (P[1] - Fu[1]) * k]; }, k: (z: number) => du / Math.max(1, du - z) };
};
type Proj = ReturnType<typeof projector>;
/** an arm solved in 3D: shoulder S (2D, z 0) -> wrist target Wt (3D) at the exact lengths; projected */
type ArmX = ArmS & { W3?: V3u; pole?: V3u; J?: Proj };
const arm3 = (J: Proj, S2: P2, Wt: V3u, pole: V3u, H: HandP, o: { ha?: number; ex?: number; under?: (p: Pen) => void; over?: (p: Pen) => void } = {}): ArmX => {
  const S: V3u = [S2[0], S2[1], 0], [E, W] = solveArm(S, Wt, pole), pE = J.pr(E), pW = J.pr(W);
  return { S, E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha: o.ha, ex: o.ex, hk: J.k(W[2]), under: o.under, over: o.over, W3: Wt, pole, J };
};
/** the wrist for a hand whose point at local (0, -dist) (palm / fist centre) lands on `c` with the hand axis `ha` */
const wristFor = (c: P2, ha: number, dist: number, z = 0): V3u => [c[0] - Math.sin(ha) * dist, c[1] + Math.cos(ha) * dist, z];
/** the visual centre of a FIST from the wrist (local units along the axis) */
const FIST_C = 23;
const standLegs = (pelvis: P2, spread = 0.11, heel = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd, heel } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: number, sway = 0): ArmS =>
  arm3(J, S, [S[0] + sd * 0.07 * UM + sway, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd as -1 | 1, false), { ex: -sd * 0.12 });
const hipFist = (J: Proj, S: P2, pelvis: P2, sd: number, holdCase: boolean, caseK = 1): ArmS => {
  const ha = sd > 0 ? -2.25 : 2.25, c: P2 = [pelvis[0] + sd * 0.185 * UM, pelvis[1] - 0.04 * UM];
  return arm3(J, S, wristFor(c, ha, FIST_C, 0.01 * UM), [sd, -0.1, -0.5], handP("fist", sd as -1 | 1, false), { ha, under: holdCase ? (p) => tapeCase(p, sd > 0 ? 1 : -1, caseK) : undefined });
};
const head0 = (lt: number, f: number, i = 3): NbHeadS => { const h = headDefaultsNB(lt, Math.floor(f / 2) % 2); h.top = blinkAt(f, i); h.mouth = "grin"; return h; };

/** THE STAR POSE (k: -0.1 the anticipation dip .. 1 .. 1.06 the overshoot) on the hook spot: his RIGHT arm up + out on a 40 deg diagonal,
 *  hand splayed; his LEFT fist on his hip holding the tape case; his RIGHT leg kicked out sideways; a huge proud grin. Pure function of
 *  (k, f) so endAt(925) == hookAt(0). */
const starPose = (J: Proj, k: number, f: number, lt: number, bands: number, shine: number): RlBeanS => {
  const ks = Math.max(0, k), dip = Math.max(0, -k) / 0.1;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.035 * UM * dip], lean = 0.07 * ks;
  const B = bodyPts(pelvis, lean);
  // the raised arm: a 40 deg diagonal (the overshoot lifts it), nearly straight (a soft elbow), the hand splayed palm-forward
  const an = (-38 - 6 * Math.max(0, ks - 1) / 0.06) * Math.PI / 180, reach = (L_UP + L_FORE) * lerp(0.62, 0.985, Math.min(1, ks));
  const aDir: P2 = [Math.sin(lerpAng(-2.6, an, Math.min(1, ks))), -Math.cos(lerpAng(-2.6, an, Math.min(1, ks)))];
  const armR = arm3(J, B.shR, [B.shR[0] + aDir[0] * reach, B.shR[1] + aDir[1] * reach, 0], [-aDir[1] * -1, aDir[0] * -1 + 0.4, -0.3], mixHand(handP("rest", -1, true), handP("splay", -1, true), Math.min(1, ks)));
  const armL = hipFist(J, B.shL, pelvis, 1, true);
  // the legs: the left one planted, the right KICKED OUT (48 deg) with the sneaker tipped
  const [lr, ll] = standLegs(pelvis, 0.11);
  const kick = Math.min(1.05, ks), ka = kick * 50 * Math.PI / 180;
  const HR: P2 = [pelvis[0] - 0.1 * UM, pelvis[1]], AR: P2 = [HR[0] - Math.sin(ka) * 0.475 * UM - (1 - kick) * 0.01 * UM, HR[1] + Math.cos(ka) * 0.475 * UM + (1 - kick) * 0.012 * UM];
  const [KR, AR2] = solveLeg(HR, kick > 0.02 ? AR : lr.A, [-0.4, -0.3, 1]);
  const legR: LegS = kick > 0.02 ? { H: HR, K: KR, A: AR2, foot: { kind: "shoe", sd: -1, rot: 0.62 * kick } } : lr;
  const h = head0(lt, f);
  h.mouth = "grin"; h.brow = [-7 * Math.min(1, ks), -9 * Math.min(1, ks)]; h.look = [0, 0];
  return {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL: ll, armR, armL, layerR: "front", layerL: "front",
    head: h, headYaw: 0, headTilt: -0.05 * ks, glow: 0, beat: 0, window: 0, winC: B.torso,
    bands: { arm: bands, leg: bands * cl01(kick / 0.6), shine },
  };
};
/** blend two arm poses: the WRIST TARGETS + poles + hands blend and the arm is RE-SOLVED at the exact lengths (never shrinks mid-blend) */
const mixArmS = (a: ArmX, b: ArmX, u: number): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const ha = a.ha !== undefined || b.ha !== undefined ? lerpAng(a.ha ?? handAng(a), b.ha ?? handAng(b), u) : undefined;
  const o = { ha, ex: ha === undefined ? lerp(a.ex ?? 0, b.ex ?? 0, u) : undefined, under: u < 0.5 ? a.under : b.under, over: u < 0.5 ? a.over : b.over };
  if (a.W3 && b.W3 && a.pole && b.pole && b.J) return { ...arm3(b.J, mixP([a.S[0], a.S[1]], [b.S[0], b.S[1]], u), mix3u(a.W3, b.W3, u), mix3u(a.pole, b.pole, u), mixHand(a.H, b.H, u), o), skin: b.skin, cloth: b.cloth, stripe: b.stripe, sleeveK: b.sleeveK };
  return { ...b, S: mix3u(a.S, b.S, u), E: mix3u(a.E, b.E, u), W: mix3u(a.W, b.W, u), H: mixHand(a.H, b.H, u), ...o, hk: lerp(a.hk ?? 1, b.hk ?? 1, u) };
};

const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t);
  let K: Card = cardOf(O, BEAN_SC, C), Kp = K;
  // ---------------- 1 THE HOOK (+ 7 FOLLOW: the loop's star) ----------------
  if (id === 1) {
    const J = projector(K, C), H = hookAt(id, t), star = H.star, pt = keys(f, [[45, 0], [49, 1.08], [51, 1]])[0];
    K = { ...K, roll: H.wobble }; Kp = K;
    const s = starPose(J, star, f, lt, H.bands, H.shine);
    if (pt > 0.001 || star < 0.999) {
      // THE POINT AT THE LENS: the same right arm, the wrist coming AT the camera (foreshortened), the index finger at us
      const B = bodyPts(s.pelvis, s.lean), u = cl01(pt);
      // (QA fix A1) the wrist comes forward + down to mid-chest (below his chin, screen-left of his centre line), the elbow out to the
      // side: the whole arm reads (sleeve -> elbow -> foreshortened forearm -> the fat index tip at the lens), drawn OVER the head layer
      const Wp: V3u = [B.shR[0] + 0.05 * UM, B.shR[1] + 0.2 * UM, (0.33 + 0.05 * (pt - u) / 0.08) * UM];
      const armP = arm3(J, B.shR, Wp, [-1, 0.35, -0.3], handP("you", -1, false), { ha: -0.12 });
      s.armR = mixArmS(s.armR, armP, sm(u));
      if (u > 0.3) s.layerR = "top";
      s.head.mouth = u > 0.5 ? "smirk" : "grin"; s.head.browAsym = 7 * u; s.head.brow = [lerp(s.head.brow[0], -3, u), lerp(s.head.brow[1], -4, u)];
    }
    return finish(id, f, K, Kp, s);
  }
  if (id === 7) {
    const J = projector(K, C), E = endAt(id, t), f9 = f;
    const wob = 0.03 * Math.max(0, Math.min(1, E.star)) * Math.sin((loopF(f) / GLINT_P) * Math.PI * 2);
    K = { ...K, roll: wob }; Kp = K;
    const pelvis = PELVIS0, B = bodyPts(pelvis, 0);
    // FOLLOW: standing proud, his RIGHT fist on his hip, the sign in his LEFT fist beside him (screen-right, the board OUTSIDE his head)
    const [lr, ll] = standLegs(pelvis);
    const h = head0(lt, f); h.mouth = "grin"; h.wink = E.wink; h.brow = [-3, -4]; h.browAsym = 4 * E.wink;
    // (QA-B fix A1/A2/B12) the sign IN his left fist the whole time: it pops up from LOW (839: the board beside his belly, a dip to 841,
    // up with an overshoot 847, settle 851) to beside his head (screen-right, the board's left edge clear of his ear); THE LOOP: he lowers
    // it (893-898), then it REELS into his fist like a tape (897-902: the board shrinks + slides down the pole into the grip); the empty
    // fist goes to his hip for the case (902-907). It never leaves his hand and never crosses his face.
    const sg = E.sign, lowK = ramp(f9, 893, 5), reel = clamp01((f9 - 897) / 5), kB = 1 - Math.pow(reel, 1.4);
    const gx = lerp(lerp(0.42, 0.5, clamp01(sg)), 0.46, lowK), gy = lerp(0.66 + 0.26 * sg, 0.64, lowK);
    const grip = mU(gx, gy), c = mU(gx + 0.2 * kB, gy + (0.08 + 0.175) * kB), held = 1;
    const signHand = handP("grip", 1, false);
    const caseK = ramp(f9, 902, 5);
    const handFollow = arm3(J, B.shL, wristFor(grip, 0, FIST_C - 4), [1, 0.4, -0.4], signHand, { ha: 0 });
    const handHip = hipFist(J, B.shL, pelvis, 1, true, cl01(E.caseUp));
    const armL = caseK > 0 ? mixArmS(handFollow, handHip, caseK) : handFollow;
    const armR0 = hipFist(J, B.shR, pelvis, -1, false);
    let s: RlBeanS = {
      light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: lr, legL: ll, armR: armR0, armL, layerR: "front", layerL: "front",
      head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso, beltCase: 1 - cl01(E.caseUp),
    };
    if (f9 >= 903) {
      // THE LOOP: spring into THE STAR POSE (dip 907, overshoot 913, settle 915), the bands unspool 911-921 = frame 0 at 925
      const st = starPose(J, E.star, f, lt, E.bands, -1), k = cl01((f9 - 903) / 6);
      st.armL = mixArmS(armL, st.armL, cl01(E.caseUp));
      st.armR = mixArmS(armR0, st.armR, sm(k));
      st.beltCase = 0;
      s = st;
    }
    const sign = f9 < 902 ? { c, grip, arm: s.armL, on: held, k: kB } : undefined;
    return finish(id, f, K, Kp, s, undefined, sign);
  }
  // ---------------- 2 THE WORKBENCH (seated on the crate; the foot + forearm stack) ----------------
  if (id === 2) {
    const Fo = footAt(id, t);
    // the virtual card sits at the STACK's depth (so the elbow / wrist / heel / toe project EXACTLY at contract lengths); the body card
    // is the same drawing moved (exact homothety) to his real depth in front of the crate
    // (QA fix C-gag) the card plane is FIXED facing +z (yaw 0, never turning with the camera): the elbow / wrist / heel / toe lie IN it,
    // so the forearm + the sock keep their exact contract lengths + stay on their contract points in the close C2ins insert too
    K = { ...cardOf([O[0], O[1], ELBOW2_L[2]], BEAN_SC, C), yaw: 0 }; Kp = nearer(K, C, BEAN2_L[2] - ELBOW2_L[2] + 0.02);
    const J = projector(K, C), U = (X: V3) => worldU(K, at(HOME, ...X), C);
    const heelU = U(FOOT_HEEL_L), toeU = U(FOOT_TOE_L), elU = U(ELBOW2_L), wrU = U(WRIST2_L);
    const pelvis = mU(0, 0.47);
    // THE LEAN is solved so his RIGHT shoulder sits EXACTLY UPPER_M from the elbow point when the forearm lies on the foot
    const solveLean = () => { let lo = -0.9, hi = 0; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, d = Math.hypot(bodyPts(pelvis, m).shR[0] - elU[0], bodyPts(pelvis, m).shR[1] - elU[1]); if (d > L_UP) hi = m; else lo = m; } return (lo + hi) / 2; };
    const leanA = solveLean(), arm = Fo.arm, lean = lerp(-0.08, leanA, sm(arm)) + 0.015 * Math.sin(f / 9) * (1 - arm);
    const B = bodyPts(pelvis, lean);
    // the RIGHT foot: swings up from the grass (67) onto the bench (84) in profile; heel + toe EXACTLY on the contract from the landing
    const lift = Fo.lift, A0 = mU(-0.15, 0.075), th = lerp(0.55, 0, lift);
    const ankleOff: P2 = [0.035 * UM, 0.062 * UM];
    const A1: P2 = [heelU[0] - ankleOff[0], heelU[1] - ankleOff[1]];
    const Ac: P2 = [lerp(A0[0], A1[0], lift), lerp(A0[1], A1[1], lift) - 0.14 * UM * Math.sin(Math.PI * Math.min(1, lift))];
    const rotA = (v: P2): P2 => [v[0] * Math.cos(th) - v[1] * Math.sin(th), v[0] * Math.sin(th) + v[1] * Math.cos(th)];
    const ho = rotA(ankleOff), heel: P2 = [Ac[0] + ho[0], Ac[1] + ho[1]], tv = rotA([toeU[0] - heelU[0], toeU[1] - heelU[1]]);
    const toe: P2 = lift >= 1 ? toeU : [heel[0] + tv[0], heel[1] + tv[1]];
    const heelX: P2 = lift >= 1 ? heelU : heel;
    const HR: P2 = [pelvis[0] - 0.1 * UM, pelvis[1]], [KR, AR] = solveLeg(HR, Ac, [-0.2, -1, lerp(0.8, 0.2, lift)]);
    const landed = f >= 84;
    const legR: LegS = { H: HR, K: KR, A: AR, foot: landed ? { kind: "none" } : { kind: "sock", heel: heelX, toe, wiggle: Fo.wiggle, squash: 0 } };
    // the LEFT leg: knee forward, foot (sneaker) on the grass
    const HL: P2 = [pelvis[0] + 0.1 * UM, pelvis[1]], [KL, AL] = solveLeg(HL, mU(0.15, 0.06), [0.2, -0.2, 1]);
    const legL: LegS = { H: HL, K: KL, A: AL, foot: { kind: "shoe", sd: 1 } };
    // the RIGHT arm: resting on his raised knee -> the forearm laid along the foot (elbow ON the heel end, wrist ON the toe end)
    const restW: V3u = [KR[0] - 0.02 * UM, KR[1] + 0.06 * UM, 0.06 * UM];
    const Wt: V3u = [lerp(restW[0], wrU[0], sm(arm)), lerp(restW[1], wrU[1], sm(arm)) - 0.05 * UM * Math.sin(Math.PI * arm), lerp(restW[2], 0, sm(arm))];
    const poleOn: V3u = [elU[0] - (B.shR[0] + wrU[0]) / 2, elU[1] - (B.shR[1] + wrU[1]) / 2, 0];
    const J2 = J;
    const poleK = sm(cl01((arm - 0.3) / 0.5)), poleA: V3u = [lerp(0.3 * L_UP, poleOn[0], poleK), lerp(1 * L_UP, poleOn[1], poleK), lerp(0.2 * L_UP, poleOn[2], poleK)];
    const armR = arm3(J2, B.shR, Wt, poleA, mixHand(handP("rest", -1, false), handP("flat", -1, false), sm(arm)));
    armR.ha = lerp(handAng(armR), -Math.PI / 2 - 0.04, sm(arm));
    // the LEFT hand on his left knee
    const armL = arm3(J, B.shL, [KL[0] + 0.03 * UM, KL[1] - 0.02 * UM, 0.1 * UM], [1, 0.3, -0.3], handP("flat", 1, false), { ha: 2.6 });
    // the face: the foot (lift), the thump, the pings (a proud nod), THE PAUSE (the eye dart), "Same length" (delight), "Right?" (smug)
    const h = head0(lt, f); h.mouth = "smile";
    const dart = Fo.dart, nod = 5 * (env(f, 117, 3) - env(f, 119, 3)) + 5 * (env(f, 130, 3) - env(f, 132, 3));
    h.look = f < 93 ? [-0.75, 0.65] : f < 148 ? [-0.6, 0.7] : f < 196 ? [lerp(-0.95, -0.25, (dart + 1) / 2), 0.7] : f < 228 ? [0, 0.1] : [0.15, -0.05];
    if (f >= 84 && f < 93) { h.mouth = "grin"; h.brow = [-6, -7]; }
    if (f >= 197) { h.mouth = "grin"; h.brow = [-9 * ramp(f, 197, 4), -10 * ramp(f, 197, 4)]; }
    if (Fo.smug > 0.01) { h.mouth = "smirk"; h.browAsym = 12 * Fo.smug * Math.sin(((f - 233) / 10) * Math.PI * 2); h.brow = [-4, -6]; }
    const s: RlBeanS = {
      light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, armR, armL, layerR: "front", layerL: "front",
      head: h, headYaw: 0, headTilt: lean * 0.45, headDy: nod, glow: 0, beat: 0, window: 0, winC: B.torso,
    };
    if (landed) s.sock = { heel: heelU, toe: toeU, wiggle: Fo.wiggle, squash: env(f, 84, 3) };
    return finish(id, f, K, Kp, s);
  }
  // ---------------- 3 THE FENCE (the T-pose; fingertips EXACTLY on spanTips) ----------------
  if (id === 3) {
    const S = spanAt(id, t), tips = spanTips(id, t);
    K = cardOf([O[0], O[1], tips.L[2]], BEAN_SC, C); Kp = K;
    const J = projector(K, C), pelvis = PELVIS0, B = bodyPts(pelvis, 0);
    const tR = worldU(K, tips.L, C), tL = worldU(K, tips.R, C);
    const arms = S.arms, tremble = 0.022 * S.wobble * Math.sin((f / 13) * Math.PI * 2) + 0.004 * S.strain * Math.sin((f / 40) * Math.PI * 2);
    const mkArm = (Sh: P2, tip: P2, sd: -1 | 1): ArmS => {
      const full = Math.atan2(tip[1] - Sh[1], tip[0] - Sh[0]), down = Math.atan2(1, sd * 0.2), a1 = full - sd * 0.06 * Math.max(0, arms - 1) / 0.06 - sd * tremble;
      const ang = arms >= 1 ? a1 : lerpAng(down, full, Math.max(0, arms)), dir: P2 = [Math.cos(ang), Math.sin(ang)];
      const reach = (L_UP + L_FORE) * (1 - 0.035 * Math.sin(Math.PI * cl01(arms))), W: V3u = [Sh[0] + dir[0] * reach, Sh[1] + dir[1] * reach, 0];
      const Hd = mixHand(handP("rest", sd, true), handP(S.strain > 0.01 ? "splay" : "open", sd, true), cl01(arms));
      if (S.strain > 0.01) Hd.spread = lerp(1, 1.45, S.strain);
      return arm3(J, Sh, W, [0, 1, -0.2], Hd, { ha: Math.atan2(dir[0], -dir[1]) });
    };
    const armR = mkArm(B.shR, tR, -1), armL = mkArm(B.shL, tL, 1);
    const [lr, ll] = standLegs(pelvis, 0.11, S.tiptoe);
    const h = head0(lt, f); h.mouth = "grin";
    if (f < 279) { h.mouth = "smile"; }
    if (arms > 0.3 && f < 322) { h.mouth = "grin"; h.brow = [-6, -8]; }
    if (S.strain > 0.01) { h.mouth = S.strain > 0.5 ? "tight" : "grin"; h.top = Math.max(h.top, 0.5 * S.strain); h.bot = 0.35 * S.strain; h.brow = [5 * S.strain, -2 * S.strain]; }
    if (f >= 372 && f < 418) { h.look = [lerp(-0.95, 0.95, S.zip), 0.15]; h.mouth = "ooh"; }
    if (f >= 418 && f < 448) { h.look = [0, lerp(0.8, -0.3, S.sides)]; h.mouth = "ooh"; h.brow = [-8, -9]; }
    if (f >= 448 && f < 500) { h.look = [0.05, -0.95]; h.mouth = S.tiptoe > 0.5 ? "smirk" : "flat"; h.brow = [-10, -6]; if (S.tiptoe > 0.5) { h.browAsym = 8; h.look = [0.2, 0]; } }
    if (f >= 500) { h.look = [lerp(0.2, -0.95, ramp(f, 502, 8)), 0.1]; h.mouth = f >= 576 ? "grin" : "smile"; h.blush = 0.6 * ramp(f, 520, 20); h.sweat = ramp(f, 545, 10); h.brow = [-5, -3]; }
    const s: RlBeanS = {
      light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: lr, legL: ll, armR, armL, layerR: "front", layerL: "front",
      head: h, headYaw: 0, headTilt: 0.02 * Math.sin(f / 23) * (1 - S.strain), glow: 0, beat: 0, window: 0, winC: B.torso, strain: S.strain,
    };
    return finish(id, f, K, Kp, s);
  }
  // ---------------- 4 THE TURN + 6 THE PEAK (the fist, the glow, the peek window, the meme swoon) ----------------
  const Tn = turnAt(id, t), M = memeAt(id, t), hb = heartAt(f).beat;
  let pelvis = PELVIS0, lean = 0, roll = 0;
  const sw = M.swoon;
  // (QA-B fix A3) THE SOAP-OPERA SWOON: anticipation (819-823: up on his toes, a tiny lean forward-left), then he FALLS back (823-832,
  // ease-in) onto the deckchair canvas: the pelvis drops onto the seat, the upper body flops back + over 26 deg (head lolling onto the
  // sling's top corner), the LANDING on 832 (a pelvis bounce + the legs KICK up in a V, 832-835, then flop down to a lounge 838)
  const pre = id === 6 ? ramp(f, 819, 4) * (1 - sw) : 0;
  const bnc = id === 6 && f >= 832 ? Math.exp(-(f - 832) / 3.2) * Math.cos((f - 832) * 1.05) : 0;
  const kickK = id === 6 ? keys(f, [[830, 0], [834, 1], [839, 0.45]])[0] : 0;
  if (id === 6 && (sw > 0 || pre > 0)) {
    const seatC = deckAt(id, t).seat;
    K = cardOf([lerp(O[0], seatC[0] - 0.08, sw), 0, lerp(O[2], seatC[2] + 0.42, sw)], BEAN_SC, C); // in FRONT of the chair's front bar
    const Ju = worldU(K, at(seatC, -0.08, 0.05, 0), C);
    pelvis = [lerp(PELVIS0[0], Ju[0], sw), lerp(PELVIS0[1], Ju[1], sw) - 0.025 * UM * pre + 0.05 * UM * bnc];
    lean = -0.06 * pre + 0.46 * sm(sw) + 0.05 * bnc;
    roll = lean;
  }
  Kp = K;
  const J = projector(K, C), B = bodyPts(pelvis, lean);
  const winBody = worldU(cardOf(O, BEAN_SC, C), chestWin(id, t), C);
  const winC = rotP([winBody[0] + pelvis[0] - PELVIS0[0], winBody[1] + pelvis[1] - PELVIS0[1]], pelvis, lean);
  const fistU = worldU(K, at(HOME, ...FIST_L), C);
  // legs: standing; in the swoon -> seated in the deckchair (knees up, feet on the lawn), a single kick on the landing
  let [lr, ll] = standLegs(pelvis);
  if (id === 6 && sw > 0) {
    const mk = (sd: number, sl: LegS): LegS => {
      // seated: the feet forward on the lawn below the seat (knees up); the KICK flings both feet up + out in a V (rotated with the lean)
      const H: P2 = rotP([pelvis[0] + sd * 0.1 * UM, pelvis[1]], pelvis, lean * 0.5);
      const Aseat: P2 = [pelvis[0] + sd * 0.2 * UM, pelvis[1] + 0.34 * UM];
      const Akick: P2 = rotP([pelvis[0] + sd * 0.42 * UM, pelvis[1] - (sd < 0 ? 0.16 : 0.2) * UM], pelvis, lean * 0.6);
      const A: P2 = mixP(mixP(sl.A, Aseat, sm(sw)), Akick, kickK), [Kn, A2] = solveLeg(H, A, [sd * 0.5, -1, 0.6]);
      return { H, K: Kn, A: A2, foot: { kind: "shoe", sd, rot: -sd * (0.15 * sw + 1.1 * kickK) } };
    };
    lr = mk(-1, lr); ll = mk(1, ll);
  }
  // RIGHT arm: hanging -> up beside his chest, open (629-640) -> the FIST on FIST_L (636-642) -> (6) the back of the fist to his forehead
  const fistHand = mixHand(handP("splay", -1, true), handP("fist", -1, true), Tn.fist);
  const fu = Tn.fistUp, shake = 2.2 * Math.sin(((f - 640) / 3) * Math.PI * 2) * env(f, 640, 3) * (f >= 640 ? 1 : 0);
  const fistC: P2 = [fistU[0] + shake, fistU[1] + 0.06 * UM * (1 - fu)];
  const Wfist = wristFor(fistC, 0.08 * (1 - Tn.fist), lerp(PALM_C, FIST_C, Tn.fist));
  let armR = fu > 0.001 ? arm3(J, B.shR, [lerp(B.shR[0] - 0.04 * UM, Wfist[0], fu), lerp(B.shR[1] + 0.47 * UM, Wfist[1], fu), lerp(0.03 * UM, 0, fu)], [-1, 0.6, -0.4], mixHand(handP("rest", -1, false), fistHand, sm(fu)), { ha: lerp(0.1, 0.08 * (1 - Tn.fist), sm(fu)) }) : restArm(J, B.shR, -1);
  let armL = restArm(J, B.shL, 1);
  let layerR: Layer = "front";
  const h = head0(lt, f, 3);
  let headYaw = 0, headTilt = 0, headDy = 0, glisten = 0, flush = 0;
  if (id === 4) {
    h.mouth = "flat"; headYaw = -1.95 * sm(Tn.lookBack); lean = -0.03 * Tn.lookBack;
    if (f >= 605) { h.mouth = "ooh"; h.brow = [-9 * ramp(f, 605, 5), -11 * ramp(f, 605, 5)]; }
    if (f >= 629) { h.look = [-0.65, 0.35]; h.mouth = Tn.fist > 0.5 ? "tight" : "ooh"; h.brow = [-3, -5]; }
    if (f >= 650 && f < 686) { const d = (Tn.dart + 1) / 2; h.look = [lerp(-0.8, 0.0, d), lerp(0.3, 0.95, d)]; h.mouth = "flat"; }
    if (f >= 686) { h.look = f < 704 ? [0.0, 0.95] : [lerp(0, -0.05, 1), lerp(0.95, 0, ramp(f, 704, 6))]; h.mouth = "ooh"; h.brow = [-10, -12]; }
  }
  if (id === 6) {
    // THE MEME: the stare (fist, then chest), wonder, lip wobble, flutter, THE SWOON
    h.R = 14.5; glisten = lerp(0.35, 1, ramp(f, 803, 12)); h.brow = [-12, -6]; h.mouth = "ooh";
    h.look = f < 803 ? [-0.8, 0.35] : [lerp(-0.8, 0.0, ramp(f, 803, 5)), lerp(0.35, 0.95, ramp(f, 803, 5))];
    headDy = 6 * ramp(f, 803, 8) * (1 - sw); headTilt = 0.05 * ramp(f, 803, 8) * (1 - sw);
    if (f >= 814) { h.mouth = "wobble"; h.brow = [-16, 2]; h.look = [0.05, -0.2]; flush = ramp(f, 814, 8); }
    if (M.flutter !== 0) { h.top = M.flutter > 0 ? 0.78 : 0.42; h.look = [0.1, -0.5]; }
    // (QA-B A3) the head flops back with the body (+ a little extra loll), lids heavy, mouth an "ooh" on the landing
    if (sw > 0 || pre > 0) { headTilt = lerp(headTilt, lean + 0.16 * sm(sw), Math.max(sw, pre)) + 0.04 * bnc; h.top = Math.max(h.top, lerp(h.top, 0.9, sw)); h.mouth = sw > 0.6 ? "ooh" : "wobble"; }
    // the BACK of the right fist to his forehead (812-818: an arc OUT round his face, never across it; QA-B B13: on the hairline by 819),
    // the left hand flat on his heart (816-824)
    const up = ramp(f, 812, 6), hand = ramp(f, 816, 8);
    if (up > 0) {
      const hcU = bodyPts(pelvis, lean).head, fh0: P2 = rotP([hcU[0] - 0.11 * UM, hcU[1] - 0.16 * UM + headDy], hcU, headTilt);
      const fh: P2 = [fh0[0] - 0.16 * UM * Math.sin(Math.PI * sm(up)), fh0[1]];
      const ha = 1.75 + headTilt, armF = arm3(J, B.shR, wristFor(fh, ha, FIST_C), [-1, -0.3, -0.5], handP("fist", -1, false), { ha });
      armR = mixArmS(armR, armF, sm(up)); if (up > 0.5) layerR = "top";
    }
    if (hand > 0) {
      const pc: P2 = [winC[0] + 0.055 * UM, winC[1] + 0.045 * UM], ha = -0.7 + lean;
      const armH = arm3(J, B.shL, wristFor(pc, ha, PALM_C), [1, 0.5, -0.2], handP("flat", 1, false), { ha });
      armL = mixArmS(armL, armH, sm(hand));
    }
  }
  const s: RlBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: lr, legL: ll, armR, armL, layerR, layerL: "front",
    head: h, headYaw, headTilt, headDy, glow: Tn.glow, beat: hb, window: Tn.window, winC, glisten, flush, winHeart: id === 4 ? 1 - ramp(f, 726, 9) : 1,
  };
  return finish(id, f, K, Kp, s);
};
/** bbox + plan packaging */
const finish = (id: number, f: number, K: Card, Kp: Card, s: RlBeanS, foot?: Plan["foot"], sign?: Plan["sign"]): Plan => {
  const B = bodyPts(s.pelvis, s.lean), pts: P2[] = [B.head, [B.head[0], B.head[1] - 0.36 * UM], s.legR.A, s.legL.A, s.legR.K, s.legL.K, [300, 975]];
  if (s.sock) pts.push(s.sock.heel, s.sock.toe, [s.sock.heel[0], s.sock.heel[1] - 0.18 * UM]);
  for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], tipOf(A));
  void id; void f;
  return { K, Kp, s, foot, sign, bb: bbOf(pts, 0.17 * UM) };
};

// ---------------- the contract helpers other modules read ----------------
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  switch (who) {
    case "artist": return unitW(cardOf(artistAt(id, t), ARTIST_SC, camOf(id, F(t)).C), ART_HEAD);
    case "heart": return unitW(cardOf(HEART_AT, HEART_SC, camOf(id, F(t)).C), HEART_C);
    default: {
      if (!inRoom(id)) return at(HOME, 0, 1.28, 0);
      const P = planAt(id, t), B = bodyPts(P.s.pelvis, P.s.lean);
      return unitW(P.Kp, [B.head[0], B.head[1] + (P.s.headDy ?? 0)]);
    }
  }
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "bean" && inRoom(id)) {
    const P = planAt(id, t), B = bodyPts(P.s.pelvis, P.s.lean), hc: P2 = [B.head[0], B.head[1] + (P.s.headDy ?? 0)];
    return unitW(P.Kp, rotP([hc[0], hc[1] + 0.45 * 114 * HEAD_K], hc, P.s.headTilt));
  }
  return at(headAt(id, t, who), 0, -0.1, 0.02);
};
/** BEAN's hands (world, the palm / fist centre): R = his RIGHT (screen-left) hand, L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!inRoom(id)) return at(HOME, 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  if (id === 3 && spanAt(id, t).arms > 0.5) return spanTips(id, t)[side === "R" ? "L" : "R"];
  if (id === 4 && side === "R" && turnAt(id, t).fist > 0.5) return at(HOME, ...FIST_L);
  return unitW(P.Kp, palmOf(A));
};
/** BEAN's peek window centre (world) = story chestWin (cast draws the ring centre EXACTLY on its projection) */
export const winAt = (id: number, t: number): V3 => chestWin(id, t);
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, clampF(id, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the star pose's band ends (world): the raised RIGHT arm's fingertip + the kicked RIGHT leg's ankle */
export const bandEndsAt = (id: number, t: number): { hand: V3; foot: V3 } | null => {
  if (!inRoom(id)) return null;
  const P = planAt(id, t);
  return { hand: unitW(P.Kp, tipOf(P.s.armR)), foot: unitW(P.Kp, [P.s.legR.A[0], P.s.legR.A[1]]) };
};
/** (fx) the FOLLOW sign board centre (world, as seen: the near card is an exact homothety), null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 7) return null;
  const P = planAt(id, t);
  return P.sign ? unitW(P.Kp, P.sign.c) : null;
};

// ======================================================================================================================
// THE ARTIST's plan
// ======================================================================================================================
const artistPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), S = spanAt(id, t), E = easelAt(id, t), O = artistAt(id, t);
  const K0 = cardOf(O, ARTIST_SC, C), K = nearer(K0, C, Math.max(0, (E.parch[2] + 0.2) - O[2])); // (cam pass) +0.2: the WHOLE card in front of the yawed board (its edge was inked through his face in C3parch)
  const J = projector(K, C), U = (X: V3) => worldU(K, X, C);
  const walking = S.artist < 1 ? 1 : 0, step = (f - 500) / 14, bob = walking * 5 * Math.abs(Math.sin(step * Math.PI * 2));
  const shR: P2 = [ART_SH_R[0], ART_SH_R[1] + bob], shL: P2 = [ART_SH_L[0], ART_SH_L[1] + bob];
  const sk = { skin: ART_SKIN, cloth: "#e8e0d0", stripe: "#e8e0d0", sleeveK: 0.85 };
  const mk = (Sh: P2, W: V3u, pole: V3u, H: HandP, o: Parameters<typeof arm3>[5] = {}): ArmS => ({ ...arm3(J, Sh, W, pole, H, o), ...sk });
  let armL: ArmS, armR: ArmS, look: P2 = [1, 0], squint = 0, mouth: ArtistS["mouth"] = "o", pencil = 0, ear = 1, brow = 0;
  const gripU = U(E.grip);
  if (S.setup < 1 && f < 530) {
    // carrying the easel: his left hand ON its grip, the right arm swinging with the bustle
    armL = mk(shL, wristFor(gripU, 0.3, PALM_C), [1, 0.6, -0.3], handP("grip", 1, false), { ha: 0.3 });
    armR = mk(shR, [shR[0] - 0.05 * UM + walking * 0.05 * UM * Math.sin(step * Math.PI * 2), shR[1] + 0.44 * UM, 0.04 * UM], [-1, 0.2, -0.3], handP("rest", -1, false));
    mouth = "o"; look = [0.9, 0];
    if (S.setup > 0) { armL = mixArmS(armL, mk(shL, [shL[0] + 0.05 * UM, shL[1] + 0.45 * UM, 0.04 * UM], [1, 0.2, -0.3], handP("rest", 1, false)), S.setup); }
  } else {
    // the MEASURE (530-536: pencil at arm's length, one eye squinting), the fast SKETCH (530-585: the pencil ON the parchment), the
    // step back + the pencil THUMBS-UP (578-590)
    const meas = ramp(f, 526, 4) * (1 - ramp(f, 534, 4)), sketch = ramp(f, 534, 3) * (1 - ramp(f, 577, 4)), thumbs = S.thumbs;
    const pc = U(E.parch), pw = (E.w / (SU * K.S)) * 0.5, ph = (E.h / (SU * K.S)) * 0.5;
    // (QA-B fix B17) the pencil scribbles well INTO the sheet (its middle), with a bigger, faster stroke: he visibly DRAWS (never a temple
    // "ponder" read in the two-shot)
    const sc = f * 2.3, tipP: P2 = [pc[0] - pw * 0.3 + pw * 0.32 * Math.sin(sc) + pw * 0.3 * ((f - 534) / 50), pc[1] - ph * 0.05 + ph * 0.32 * Math.cos(sc * 1.3)];
    const haS = -0.9;
    // the pencil tip sits 58 units (hand-local, rotated) from the palm along the thumb side; place the palm so the tip lands on the sheet
    const tipOff = 58 + 24, pcP: P2 = [tipP[0] - Math.sin(haS + 1.35) * tipOff * 0.5, tipP[1] + Math.cos(haS + 1.35) * tipOff * 0.5];
    const aSk = mk(shL, wristFor(pcP, haS, PALM_C), [1, 0.8, -0.2], handP("grip", 1, false), { ha: haS, over: (p) => pencilIn(p, 1) });
    const aMe = mk(shL, [shL[0] + 0.46 * UM, shL[1] - 0.04 * UM, 0.05 * UM], [0.2, 1, -0.2], handP("grip", 1, false), { ha: 0, over: (p) => pencilIn(p, 1, true) });
    const aTh = mk(shL, [shL[0] + 0.2 * UM, shL[1] - 0.02 * UM, 0.08 * UM], [1, 0.8, -0.2], { ...handP("fist", 1, false), tup: 1 }, { ha: -Math.PI / 2, over: (p) => pencilIn(p, 1) });
    const aRest = mk(shL, [shL[0] + 0.05 * UM, shL[1] + 0.45 * UM, 0.04 * UM], [1, 0.2, -0.3], handP("rest", 1, false));
    armL = mixArmS(mixArmS(mixArmS(aRest, aMe, meas), aSk, sketch), aTh, thumbs);
    armR = mk(shR, [shR[0] - 0.03 * UM, shR[1] + 0.3 * UM, 0.12 * UM], [-1, 0.6, -0.3], handP("rest", -1, false));
    pencil = 1; ear = f < 527 ? 1 : 0; squint = meas;
    const flick = Math.floor((f - 534) / 7) % 2;
    look = meas > 0.3 ? [1, -0.2] : sketch > 0.3 ? (flick ? [1, -0.3] : [0.6, 0.6]) : [1, -0.1];
    mouth = meas > 0.3 ? "hmm" : sketch > 0.3 ? (flick ? "o" : "hmm") : thumbs > 0.3 ? "grin" : "smile";
    brow = sketch > 0.3 ? 3 : -4;
  }
  const s: ArtistS = { light: lt, ph: Math.floor(f / 2) % 2, step, walk: walking, lean: 0.05 * walking + 0.04 * (f >= 534 && f < 577 ? 1 : 0), bob, armR, armL, look, squint, mouth, pencil, ear, brow };
  const pts: P2[] = [[300, 975], [ART_HEAD[0], ART_HEAD[1] - 0.32 * UM], [armL.W[0], armL.W[1]], tipOf(armL), [armR.W[0], armR.W[1]], [140, 600], [460, 600]];
  return { K, s, bb: bbOf(pts, 0.2 * UM) };
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  // ---------------- THE GARDEN: BEAN ----------------
  if (inRoom(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: { ...s.armR, u: !!s.armR.under, o: !!s.armR.over }, armL: { ...s.armL, u: !!s.armL.under, o: !!s.armL.over } };
    const portal = PORTAL_SPANS.some((r) => r.out === id && f >= r.f0 - 12);
    windowed(P, B, `beanB|${id}|${fkey(st)}`, Pl.Kp, Pl.bb, (p) => rlBean(p, s), { shadow: id !== 6 && !portal });
    // (QA fix A3) the workbench sock is drawn ON his card (rlBean s.sock), over the jogger hem, so the whole foot profile reads
    // the FOLLOW sign + the hand on its pole: a card moved (exact homothety) halfway to the lens, so it can leave the frame bottom straight
    // down without meeting the lawn; drawn beside him (screen-right), never over his face
    if (Pl.sign) {
      const sg = Pl.sign, Kn = nearer(Pl.Kp, C, cardDist(Pl.Kp, C) * 0.5), A = sg.arm;
      const box = bbOf([[sg.c[0] - SIGN_WU / 2 - 0.12 * UM, sg.c[1] - SIGN_HU / 2 - 0.12 * UM], [sg.c[0] + SIGN_WU / 2 + 0.02 * UM, sg.grip[1] + 0.12 * UM], [sg.grip[0] - 0.1 * UM, sg.grip[1]]], 20);
      windowed(P, B, `beanSign|${fkey({ c: sg.c, g: sg.grip, on: sg.on, k: sg.k, W: A.W, ha: A.ha, H: A.H })}`, Kn, box, (p) => {
        followSignRl(p, sg.c, sg.grip, sg.k);
        if (sg.on > 0.5 && A.H.curl > 0.5) rlArm(p, A, "hand");
      }, { shadow: false });
    }
  }
  // ---------------- THE FENCE: the artist ----------------
  if (id === 3 && spanAt(id, t).artist > 0.001) {
    const A = artistPlan(id, t, C, lt);
    windowed(P, B, `artist|${fkey({ ...A.s, armR: { ...A.s.armR, o: !!A.s.armR.over }, armL: { ...A.s.armL, o: !!A.s.armL.over } })}`, A.K, A.bb, (p) => artistDraw(p, A.s), { shadow: true });
  }
  // ---------------- THE HEART ROOM: the heart ----------------
  if (id === 5) {
    const R = roomAt(id, t), Kh = cardOf(HEART_AT, HEART_SC, C);
    const hs = { beat: R.beat, kind: 0 as const, sweat: R.sweat, thumbs: R.thumbs, lid: blinkAt(f, 7), ph: Math.floor(f / 2) % 2, glowK: 1, look: [0, 0.1] as P2 };
    windowed(P, B, `heart|${fkey(hs)}`, Kh, [HEART_C[0] - 110 * HK, HEART_C[1] - 70 * HK, HEART_C[0] + 110 * HK, 990], (p) => {
      const g = p.g; g.save(); g.translate(HEART_C[0], HEART_C[1]); g.scale(HK, HK); heartChar(p, hs); g.restore();
    }, { shadow: false });
  }
  void HEART_TIP; void NOSE_OFF; void BEAN3_L; void BEAN_L; void CHEST_WIN_L; void HEAD0; void L_HAND; void clamp01;
  return out;
};
