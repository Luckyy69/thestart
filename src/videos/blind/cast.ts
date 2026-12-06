// OWNER: agent c (cast + fx). Every CHARACTER card for "Blind Spot" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, memeAt, eyeAt, cinemaAt, painterAt, endAt + the geometry pokeTip / painterSoles / strokeUV / screenPt /
// SAMPLE_UV / PEEL_UV, body plugAt / switchGrip / HERO_SENSORS).
// THE CAST (drawings: cast_nb / cast_bsb = BEAN (front, the yaw turn, the slap, the meme, the FOLLOW sign); cast_bsc = the little beans
// (fixer, projectionist, crew, painter), their props, the sensor beans; cast_p3 = BEAN's REAL 3D POV arm):
//   BEAN       0-33 + 948-959: his RIGHT ARM only (3D capsules from his real shoulder, the index tip EXACTLY on pokeTip; the dip clips the
//              finger at the hole's rim). From the orbit on, his body card (enters / leaves through the frame edge: never drawn while the
//              lens is within 0.8 m of his axis): side view facing the hole, the TURN to the lens (yaw drawing), the "YOU" point, the
//              PIRATE SLAP (wind-up, slap, squash, grin, bob); frozen under the test card (3); THE MEME (4, shrunk 0.74 about his head so
//              head + hands fit the frame); FOLLOW sign (dip, up, bounce), wink, tuck, turn back, the reach (10).
//   FIXER      scratch, eyes on the plug, wind-up, the FLYING KICK (boot sole ON plugAt().face 433-437), hop, dusting, SHRUG, the big NO
//              SENSORS sign overhead.      SENSORS   3 hero sensor beans: dish wobble, the PEEK into the patch.
//   PROJECTIONIST  his palm ON switchGrip from the grab, leans down into the throw, nods.
//   CREW       seated, popcorn, chat -> turn to the screen, munch (2-drawing chew), nods; backs when the camera is behind them (7).
//   PAINTER    7: arm + brush dart in from the picture's right edge; 8: rolls in, the TELESCOPING EYEDROPPER (tip ON the samples, the
//              glass fills), squirt + mix on the palette, the BRUSH (tip EXACTLY on screenPt(strokeUV, 0.02)), flick, flourish + chef's
//              kiss; 9: rolls out (a wave), the LEAN-IN bust (2.6 m from the lens, in front of the picture), CAUGHT, palm ON PEEL_UV, grin.
// CARDS: each character is drawn in its own base card's units (soles O, scale S, facing the lens) and emitted as a WINDOW card (fx_cam
// zoomCard: same plane, same look) cropped to its content inside the visible frame, so close-ups stay sharp. Touch points are 3D points
// projected onto the base card along the camera ray (worldU).
import { Pen, mul as mulC } from "../bridge/toon";
import { Stage, CamInfo, lidAt, q, prepStage, Place } from "../bridge/cast";
import {
  STREET, EYE, CINEMA, V3, FPS, SHOTS, BEAN_L, FIXER_L, BOOTH_Y, PROJECTIONIST_L, CREW_X, ROW1_Z, hookAt, memeAt, eyeAt, cinemaAt, painterAt, endAt,
  inHook, inEye, inCinema, inScreen, pokeTip, painterSoles, strokeUV, screenPt, SAMPLE_UV, PEEL_UV, HOLE_UV, BS_PAL, keys, smooth,
} from "./story";
import { HERO_SENSORS, plugAt, switchGrip, HOLE_AT } from "./body";
import { POSES, Pose, ArmP, mixPose, nbBody, nbFront, nbHead, headDefaultsNB, NbBodyS, NbHeadS, NB_HEAD } from "./cast_nb";
import { yawBody, yawHead, slapArm, memeBean, MemeBS, followSign } from "./cast_bsb";
import {
  miniDraw, MiniS, MArm, mArm, restR, restL, MINI_SR, MINI_SL, MINI_HEAD, miniPt, miniInv, popcorn, eyedropper, bigBrush, palette,
  sensorBean, SensorKind, armDraw, MINI_SKIN,
} from "./cast_bsc";
import { HandPose, POINT_POSE, FIST_POSE, mixPoseH, frameOf, handParts, projFor, projectParts, orderParts, handKey, drawHandSet, tierAt, pj, Part, add, sub, mul, nrm, dot, len3 } from "./cast_p3";
import { CamB, camB, ndc, fromNdc, Card, cardOf, unitW, worldU, zoomCard, nearer, cardDist } from "./fx_cam";
import { P2, cl01, lerp, mixP, SH_SKIN } from "./cast_kit";
import { SKIN_B, TEE } from "./cast_bean";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = smooth;
const ease = (f: number, a: number, d: number) => sm((f - a) / d);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add2 = (a: P2, b: P2): P2 => [a[0] + b[0], a[1] + b[1]];
const nrm2 = (v: P2): P2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const ang = (from: P2, to: P2) => Math.atan2(to[0] - from[0], -(to[1] - from[1]));
const lookTo = (from: P2, to: P2, k = 1): P2 => { const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1; return [q((k * dx) / l, 10), q((k * dy) / l, 10)]; };

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (street shots 1-2, 4, 10): beanAt(id, t) = his SOLES on the pavement (BEAN_L); BEAN_SC his card scale */
export const BEAN_SC = 0.95;
export const beanAt = (_id: number, _t: number): V3 => at(STREET, ...BEAN_L);
export type Who = "bean" | "fixer" | "sensor" | "projectionist" | "crew" | "painter";
export const CREW_SC = 0.8;
/** THE FIXER's soles (eye) */
export const FIXER_AT: V3 = at(EYE, ...FIXER_L);
/** THE PROJECTIONIST's soles (cinema) = story PROJECTIONIST_L (x -2.5: his arm reaches the grip through the whole throw) */
export const PROJECTIONIST_AT: V3 = at(CINEMA, ...PROJECTIONIST_L); // (QA-B fix 7) story now carries x -2.0 (beside the switch plate)
/** (QA-B fix 7) the projectionist drawn 1.5x the crew's scale: he + his throw read in the booth window from the front of the hall */
const PROJ_SC = CREW_SC * 1.5;
/** crew member i's seat card soles (cinema floor + 0.1; the seated figure's hips ~0.45 m up) */
export const crewSeatAt = (i: number): V3 => at(CINEMA, CREW_X[i], 0.1, ROW1_Z);

// ---------------- camera helpers ----------------
const clampF = (id: number, f: number) => { const s = SHOTS[id - 1]; return Math.max(s.a, Math.min(s.b, f)); };
/** the shot camera basis with the ACTUAL camera position (shakes / cam-pass rides) */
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
/** the frame's 4 corner rays projected onto the card plane (units bbox), null if a corner ray misses it */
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
/** a card (facing the lens) whose unit point u sits at the world point X */
const cardAtPt = (X: V3, S: number, u: P2, C: V3): Card => { const K0 = cardOf(X, S, C), W = unitW(K0, u); return { ...K0, O: sub(K0.O, sub(W, X)) }; };

// ======================================================================================================================
// BEAN
// ======================================================================================================================
/** his RIGHT shoulder (street-local, facing -z) for the 3D POV arm */
const SH_R: V3 = [0.17, 1.07, 0.02];
const POV_INK = 0.0042;
/** horizontal facing angle (atan2(x, z)) -> the drawing yaw (0 = facing the lens, + = profile facing screen-right) */
const yawFor = (theta: number, O: V3, C: V3) => {
  const fv: V3 = [Math.sin(theta), 0, Math.cos(theta)], c = nrm([C[0] - O[0], 0, C[2] - O[2]]), R: V3 = [c[2], 0, -c[0]];
  return Math.atan2(dot(fv, R), dot(fv, c));
};
/** BEAN's base card for camera C: the meme close-up is shrunk MEME_K about his head (head + both hands fit the frame) */
const MEME_K = 1; // (cam pass) C4meme moved back to 1.48 m: the drawing at its true scale
const beanCard = (id: number, C: V3): Card => {
  const K = cardOf(beanAt(id, 0), BEAN_SC, C);
  return id === 4 ? zoomCard(K, 1 / MEME_K, NB_HEAD, NB_HEAD) : K;
};
type SignSt = { c: P2; rot: number; kx: number; grip: P2 };
type BeanSt = {
  mode: "front" | "yaw" | "meme"; yaw: number; pose: Pose; point: number; frontL: boolean; frontR: boolean; h: NbHeadS;
  slapUp: number; slap: number; squash: number; bob: number; sign?: SignSt; noR: boolean; meme?: MemeBS; lt: number; ph: number;
  /** the 2D right arm hidden (the 3D point arm is on) */ noR3?: boolean;
};
const drawBean = (p: Pen, s: BeanSt) => {
  const g = p.g;
  if (s.mode === "meme" && s.meme) {
    const bs: NbBodyS = { pose: POSES.stand, light: s.lt, ph: s.ph, pj: false, frontR: true, frontL: true, walk: 0, step: 0, point: 0, chest: 0 };
    memeBean(p, s.meme, (pp) => nbBody(pp, bs));
    return;
  }
  if (s.mode === "yaw") {
    // the tucked FOLLOW sign stays under his far arm as he turns away (drawn behind the body, sliding round with the yaw)
    if (s.sign && Math.abs(s.yaw) < 1.3) { const c: P2 = [300 + (s.sign.c[0] - 300) * Math.cos(s.yaw), s.sign.c[1]]; followSign(p, c, s.sign.rot, s.sign.kx * Math.cos(s.yaw), null, SIGN_K); }
    yawBody(p, { yaw: s.yaw, light: s.lt, ph: s.ph, reach: 0, noR: s.noR }); yawHead(p, s.h, s.yaw); return;
  }
  const bs: NbBodyS = { pose: s.pose, light: s.lt, ph: s.ph, pj: false, frontR: s.frontR, frontL: s.frontL, walk: 0, step: 0, point: s.point, chest: 0, noR: s.noR3 };
  // (QA-B fix 15) swung down past horizontal (the tuck), the sign hangs BEHIND his legs (its pole still in his fist)
  const signBehind = !!s.sign && s.sign.rot > Math.PI / 2;
  if (s.sign && signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K);
  nbBody(p, bs);
  // the head: the slap's cheek squash (about the neck) + the follow-through bob
  g.save(); g.translate(300, 470 + s.bob); g.scale(1 + 0.06 * s.squash, 1 - 0.05 * s.squash); g.translate(-300, -470);
  if (Math.abs(s.yaw) < 0.02) nbHead(p, s.h); else yawHead(p, s.h, s.yaw);
  g.restore();
  if (s.sign && !signBehind) followSign(p, s.sign.c, s.sign.rot, s.sign.kx, s.sign.grip, SIGN_K);
  if (s.frontR || (s.frontL && s.slapUp < 0.001 && s.slap < 0.001)) nbFront(p, bs);
  if (s.slapUp > 0.001 || s.slap > 0.001) slapArm(p, s.slapUp, s.slap, s.bob + 4 * s.squash);
};
/** the FOLLOW sign hold (shot 10): sign 0 = held low at his chest, 1 = up beside his head (bounce > 1); tuck -> under his arm */
/** (QA-B fixes 14 + 15) the low (dip) hold: his hand grips the POLE low, out to the side of his hip, the board up + out to the right of
 *  his shoulder (never behind his arm or over his face); the lift brings it up beside his head (u 1). The TUCK swings the sign down like a
 *  pendulum round his fist (the hand stays ON the pole, constant scale) until the board hangs below his hand, out of the frame bottom. */
const SIGN_K = 1.52; // (QA-B fix 19) FOLLOW >= 6 % of the frame height in the wider C10follow
const signHold = (sign: number, tuck: number): { arm: ArmP; sg: SignSt } => {
  // the board stays ABOVE his head (its bottom clear of his hair), his fist on the pole right of his head: never over his face, never
  // behind his arm; u 0 = the cut frame (a touch low), the dip (-0.08), up (1), the bounce (1.06)
  const u = sign, STICK = 220;
  let c: P2 = [505, 120 - 60 * u], grip: P2 = [c[0], c[1] + STICK], rot = 0;
  let el: P2 = mixP([492, 452], [470, 390], cl01(u));
  const k = sm(tuck);
  if (k > 0) {
    // THE TUCK: a pendulum swing down round his fist (constant scale, the hand ON the pole) until the board hangs below the frame
    const th = Math.PI * k;
    grip = mixP(grip, [452, 700], k);
    c = [grip[0] + STICK * Math.sin(th), grip[1] - STICK * Math.cos(th)];
    rot = th; el = mixP(el, [440, 585], k);
  }
  return { arm: { el, gp: grip, hand: "fist", ex: 0 }, sg: { c, rot, kx: 1, grip } };
};

/** the 3D POV arm (his right arm from his real shoulder; the index tip EXACTLY at `tip`); dip clips the finger at the hole's rim */
const povArm = (out: Place[], B: CamB, tip: V3, dip: number, lt: number, aimTip?: V3) => {
  const sh = at(STREET, ...SH_R);
  const [tx, ty, td] = ndc(B, tip);
  if (td < 0.2 || Math.abs(tx) > 1.5 || ty < -1.6 || ty > 1.5) return; // the hand is out of the frame
  const pose: HandPose = { ...POINT_POSE(), k: 1.18 };
  // (QA-B fix A2) aimTip: the finger keeps THE pointing direction it has at that tip (the loop's reach: frame 0's angle all the way up)
  const v = nrm(sub(aimTip ?? tip, add(sh, [0.05, -0.16, 0])));
  const nHint: V3 = [0.35, 1, 0.15];
  const shade = mulC(SKIN_B, SH_SKIN);
  const build = (W: V3) => { const Fr = frameOf(W, v, nHint, false); return { Fr, parts: handParts(Fr, pose, SKIN_B, shade, POV_INK, "pR") }; };
  const tipOf = (parts: Part[]) => { const c = parts.find((x) => x.id === "pRf1")!.caps[2]; return add(c.b, mul(nrm(sub(c.b, c.a)), c.rb)); };
  const b0 = build([0, 0, 0]), W = sub(tip, tipOf(b0.parts)), { Fr, parts } = build(W);
  // the elbow: 2-bone IK (upper 0.31, fore 0.30), bent down + out
  const L1 = 0.31, L2 = 0.3, dv = sub(W, sh), d0 = len3(dv), d = Math.min(d0, L1 + L2 - 0.005), ux = mul(dv, 1 / d0);
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const bd: V3 = [0.45, -1, 0.1], bend = nrm(sub(bd, mul(ux, dot(bd, ux))));
  const el = add(add(sh, mul(ux, a)), mul(bend, hh));
  // clip the chain W <- el <- sh where it leaves the view (depth < 0.18 m or far outside the frame): the arm comes in from the edge
  const inside = (P: V3) => { const [x, y, dd] = ndc(B, P); return dd > 0.18 && Math.abs(x) < 1.6 && Math.abs(y) < 1.6; };
  const cut = (A: V3, Bp: V3): V3 => { let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (inside(add(A, mul(sub(Bp, A), m)))) lo = m; else hi = m; } return add(A, mul(sub(Bp, A), lo)); };
  let elE = el, shE = sh, upper = true;
  if (!inside(el)) { elE = cut(W, el); upper = false; } else if (!inside(sh)) shE = cut(el, sh);
  const arm: Part[] = [];
  if (upper) arm.push({ id: "pRup", caps: [{ a: shE, b: elE, ra: 0.058, rb: 0.05 }], col: TEE, shade: mulC(TEE, [0.78, 0.7, 0.7]), ink: POV_INK, cls: "arm" });
  arm.push({ id: "pRfa", caps: [{ a: elE, b: W, ra: upper ? 0.045 : 0.043, rb: 0.037 }], col: SKIN_B, shade, ink: POV_INK, cls: "arm" });
  const all = [...arm, ...parts];
  const pts = all.flatMap((pp) => pp.caps.flatMap((c) => [{ P: c.a, r: c.ra }, { P: c.b, r: c.rb }])).concat(parts.filter((pp) => pp.slab).flatMap((pp) => pp.slab!.top.map((P) => ({ P, r: 0.016 }))));
  const J = projFor(B, pts, 0.02);
  const items = orderParts(projectParts(J, all, B, Fr.n));
  // the hole's rim (projected) for the dip clip: the finger is cut where it enters the black
  const rc = dip > 0.01 ? 0.15 * (0.55 + 0.32 * dip) : 0;
  const ring: P2[] = rc > 0 ? Array.from({ length: 28 }, (_, i) => { const a2 = (i / 28) * Math.PI * 2, Pq = pj(J, at(HOLE_AT, rc * Math.cos(a2), rc * Math.sin(a2), 0)); return [Pq[0], Pq[1]] as P2; }) : [];
  const key = `beanPOV|${handKey(items, `${lt}`)}|${Math.round(rc * 400)}`;
  out.push({
    key: key + "|noshadow", x: J.O[0], y: J.O[1], z: J.O[2], scale: J.S, yaw: J.yaw, roll: 0, size: tierAt(B, J.S, mix3(J.O, J.Q, 0.5)),
    draw: (p) => {
      const g = p.g;
      g.save();
      if (ring.length) { g.beginPath(); g.rect(-5000, -5000, 10600, 11000); g.moveTo(ring[0][0], ring[0][1]); for (const r of ring) g.lineTo(r[0], r[1]); g.closePath(); g.clip("evenodd"); }
      drawHandSet(p, { items, xray: 0, light: lt, key });
      g.restore();
    },
  });
};

/** (QA fix A1 + A2) THE POINT AT THE VIEWER ("right NOW", hook 56-84): no 2D fist blob, no cross-faded ghost arm. ONE right arm at a
 *  time: the 2D arm COCKS a fist up by his shoulder (56-58: anticipation; COCK_POSE), then a REAL 3D arm + pointing hand (cast_p3, like
 *  the POV arm) THRUSTS from his shoulder straight at the lens (58-61: the index lands on "now" 61, a small overshoot, settled 65: the
 *  impact + follow-through), held with a tiny forward drift, pulls back to the cocked fist (76-80) and the 2D arm drops it (80-84). The
 *  swaps (58, 80) happen at the cocked fist (same place, same size, mid-motion). The finger aims ~15 deg off the lens axis so its length
 *  + nail read at phone size; the hand sits screen-left of his face (never over it). */
export const COCK_POSE: Pose = { ...POSES.stand, R: { el: [118, 604], gp: [156, 524], hand: "fist", ex: 0.1 }, sh: -4 };
const PT3_ON: [number, number] = [56, 81]; // (80: the 3D fist sits AT the 2D cock, the swap is at 81)
const pointK = (f: number) => keys(f, [[58, 0], [60, 0.78], [61, 1.07], [63, 0.97], [65, 1], [76, 1.02], [78, 0.55], [80, 0]])[0];
type PointPlan = { parts: Part[]; Fr: ReturnType<typeof frameOf>; tip: V3 };
const pointPlan = (id: number, t: number, B: CamB): PointPlan | null => {
  const f = F(t);
  if (!inHook(id) || f < PT3_ON[0] || f >= PT3_ON[1]) return null;
  const K = beanCard(id, B.C), k = pointK(f), ke = cl01(k);
  const sh = unitW(K, [214, 466]), toC = nrm(sub(B.C, sh)), R = B.R, U = B.U;
  const W0 = add(unitW(K, COCK_POSE.R.gp), mul(toC, 0.05));
  const W1 = add(add(add(sh, mul(toC, 0.55)), mul(R, -0.13)), mul(U, -0.11));
  // 56-58: the 3D arm takes over AT the hanging hand + swings the fist up to the cock (no 2D swap mid-air)
  const Wr = add(unitW(K, POSES.stand.R.gp), mul(toC, 0.02)), W0p = f < 58 ? add(Wr, mul(sub(W0, Wr), sm((f - 56) / 2))) : W0;
  const W = add(W0p, mul(sub(W1, W0p), k));
  const d = len3(sub(B.C, W1)), aim = add(add(B.C, mul(R, 0.09 * d)), mul(U, 0.05 * d));
  const v0 = nrm(add(mul(toC, 0.35), U)), v1 = nrm(sub(aim, W1)), v = nrm(add(mul(v0, 1 - ke), mul(v1, ke)));
  const nHint = nrm(add(add(U, mul(R, -0.45)), mul(toC, -0.2 * ke)));
  const pose: HandPose = { ...mixPoseH(FIST_POSE(), POINT_POSE(), cl01(k * 1.5)), k: 1.85 };
  const Fr = frameOf(W, v, nHint, false), hand = handParts(Fr, pose, SKIN_B, mulC(SKIN_B, SH_SKIN), PT3_INK, "qR");
  const c = hand.find((x) => x.id === "qRf1")!.caps[2], tip = add(c.b, mul(nrm(sub(c.b, c.a)), c.rb));
  // the arm: shoulder -> elbow -> wrist (2-bone, bent down + out to screen-left); the short TEE sleeve over the 2D shoulder
  const L1 = 0.28, L2 = 0.29, dv = sub(W, sh), d0 = len3(dv), dd = Math.min(d0, L1 + L2 - 0.004), ux = mul(dv, 1 / d0);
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
/** the 3D point's ink width (m): BEAN's 2D outline weight at his distance */
const PT3_INK = 0.0085;
const pointArm = (out: Place[], B: CamB, P: PointPlan, lt: number) => {
  const all = P.parts;
  const pts = all.flatMap((pp) => pp.caps.flatMap((c) => [{ P: c.a, r: c.ra }, { P: c.b, r: c.rb }])).concat(all.filter((pp) => pp.slab).flatMap((pp) => pp.slab!.top.map((Q) => ({ P: Q, r: 0.016 }))));
  const J = projFor(B, pts, 0.02);
  const items = orderParts(projectParts(J, all, B, P.Fr.n));
  const key = `beanPT|${handKey(items, `${lt}`)}`;
  out.push({ key: key + "|noshadow", x: J.O[0], y: J.O[1], z: J.O[2], scale: J.S, yaw: J.yaw, roll: 0, size: tierAt(B, J.S, mix3(J.O, J.Q, 0.5)), draw: (p) => drawHandSet(p, { items, xray: 0, light: lt, key }) });
};
/** the 3D point's index fingertip (world) while it is on (fx: the "you!" twinkle) */
export const pointTipAt = (id: number, t: number): V3 | null => { const P = pointPlan(id, t, camOf(id, F(t))); return P ? P.tip : null; };

/** BEAN's body state at (id, t) (shot 3 = frozen at frame 125 of shot 2) */
const beanState = (id: number, t: number, C: V3, lt: number): BeanSt => {
  if (id === 3) { id = 2; t = 125 / FPS; }
  const f = F(t), ph = Math.floor(f / 2) % 2, O = beanAt(id, t), h = headDefaultsNB(lt, ph);
  h.top = inHook(id) && f >= 50 && f < 72 ? 0 : blinkAt(t, 3); // (QA fix A1) no blink through the turn + the point
  const s: BeanSt = { mode: "front", yaw: 0, pose: POSES.stand, point: 0, frontL: false, frontR: false, h, slapUp: 0, slap: 0, squash: 0, bob: 0, noR: false, lt, ph };
  if (id === 4) {
    const M = memeAt(id, t);
    s.mode = "meme"; s.meme = { light: lt, ph, bulge: q(M.bulge, 40), jaw: q(M.jaw, 40), shake: M.shake, sweat: M.sweat };
    return s;
  }
  if (inHook(id)) {
    const H = hookAt(id, t);
    // (QA fix B7) he turns to face THE LENS exactly (the side camera sits at ~75 deg, not at +x): yaw 0 at turn 1
    const thC = Math.atan2(C[0] - O[0], C[2] - O[2]);
    s.yaw = yawFor(Math.PI - (Math.PI - thC) * H.turn, O, C);
    h.mouth = H.grin > 0.4 ? "grin" : H.point > 0.3 ? "smirk" : H.turn > 0.5 ? "smile" : "content";
    if (H.turn < 0.99) h.look = [q(0.25 * (1 - H.look), 20), q(-0.15 * (1 - H.look), 20)];
    if (Math.abs(s.yaw) > 0.32) { s.mode = "yaw"; return s; }
    // (QA fix A1/A2) the 2D right arm only cocks + drops the fist (56-58, 80-84); the 3D point arm (pointPlan) replaces it 58-80
    const kc = f < 70 ? 0 : 1 - sm((f - 80) / 4);
    s.pose = kc > 0.001 ? mixPose(POSES.stand, COCK_POSE, kc) : POSES.stand; s.noR3 = f >= PT3_ON[0] && f < PT3_ON[1];
    if (H.point > 0.5) { h.browAsym = -6; h.brow = [-4, -2]; }
    if (H.slapUp > 0.001) {
      s.frontL = true; s.slapUp = H.slapUp; s.slap = H.slap; s.squash = H.squash; s.bob = q(6 * H.bob, 4);
      if (H.slap) { h.bulge = 0.25; h.brow = [-8, -4]; h.mouth = H.grin > 0.12 ? "grin" : "ooh"; h.top = 0; } else { h.mouth = "smirk"; h.look = [0.2, -0.1]; }
    }
    return s;
  }
  if (id === 10) {
    const E = endAt(id, t);
    s.yaw = yawFor(Math.PI / 2 + (Math.PI / 2) * E.turnBack, O, C);
    h.mouth = E.wink > 0.3 ? "grin" : E.sign > 0.5 ? "smile" : "smirk";
    h.wink = q(E.wink > 0.02 ? Math.min(1, E.wink * 1.6) * (1 - ease(f, 926, 4)) : 0, 10);
    if (E.reach > 0.001) s.noR = true;
    const { arm, sg } = signHold(E.sign, E.tuck);
    if (Math.abs(s.yaw) > 0.32) { s.mode = "yaw"; h.look = [0.2, -0.05]; if (E.tuck > 0.5) s.sign = sg; return s; }
    s.pose = { ...POSES.stand, L: arm, sh: -4 * cl01(E.sign) };
    s.frontL = true; s.sign = sg;
    return s;
  }
  return s;
};
/** the bbox (units) of BEAN's drawing */
const beanBB = (s: BeanSt): BB => (s.sign ? [40, Math.min(80, s.sign.c[1] - 240), Math.max(650, s.sign.c[0] + 240), Math.max(1000, s.sign.c[1] + 240)] : s.mode === "meme" ? [10, 40, 590, 1000] : [30, 100, 570, 1000]);

// ======================================================================================================================
// THE LITTLE BEANS
// ======================================================================================================================
const mini = (lt: number, ph: number, lid: number, o: Partial<MiniS>): MiniS => ({
  light: lt, ph, lid, face: { e: "calm" }, hat: "none", hatCol: "#000", hatDk: "#000", outfit: "overalls", col: "#3a6ac8", dk: "#24489a",
  lean: 0, bob: 0, squash: 0, tilt: 0, turn: 0, back: 0, legs: "stand", legK: 0, R: restR(), L: restL(), sweat: 0, ...o,
});
const FIXER_LOOK = { hat: "hard" as const, hatCol: BS_PAL.fixer, hatDk: "#c07a10", outfit: "overalls" as const, col: "#3a6ac8", dk: "#24489a", belt: true };
const PROJ_LOOK = { hat: "visor" as const, hatCol: "#3ac87a", hatDk: "#1a7a4a", outfit: "cardigan" as const, col: "#7a9a5a", dk: "#4a6a3a", hair: "#5a4a3a" };
const PAINTER_LOOK = { hat: "beret" as const, hatCol: BS_PAL.beret, hatDk: "#14143a", outfit: "smock" as const, col: BS_PAL.smock, dk: "#c8c0b0", hair: "#3a2a22" };
const CREW_LOOK = [
  { hat: "none" as const, hatCol: "#000", hatDk: "#000", outfit: "cardigan" as const, col: "#2aa8a0", dk: "#1a7a72", hair: "#e07a2a" },
  { hat: "none" as const, hatCol: "#000", hatDk: "#000", outfit: "cardigan" as const, col: "#f08a3a", dk: "#b85a1a", hair: "#3a2a22" },
];
/** a mini drawn with a whole-figure offset (units) */
const drawMini = (s: MiniS, off: P2) => (p: Pen) => { const g = p.g; g.save(); g.translate(off[0], off[1]); miniDraw(p, s); g.restore(); };
/** (QA fix B5) the fixer + his JUMP-KICK read: a contact shadow stays on the catwalk under him while he is airborne (shrinking with the
 *  height) */
const fixerDraw = (s: MiniS, off: P2, f: number) => (p: Pen) => {
  const h = cl01(-off[1] / 420);
  p.ell(300 + off[0] * 0.85, 972, 120 * (1 - 0.45 * h), 20 * (1 - 0.35 * h), `rgba(40,16,40,${(0.38 * (1 - 0.4 * h)).toFixed(2)})`, 0);
  drawMini(s, off)(p);
};
const mixArm = (a: MArm, b: MArm, u: number): MArm => ({ el: mixP(a.el, b.el, u), wr: mixP(a.wr, b.wr, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u), prop: u < 0.5 ? a.prop : b.prop, k: lerp(a.k ?? 1, b.k ?? 1, u) });

// ---------------- THE FIXER ----------------
/** the kicking boot's sole (figure units, legs "kick" legK 1) */
const KICK_FOOT: P2 = [532, 712];
const fixerPlan = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), E = eyeAt(id, t), ph = Math.floor(f / 2) % 2, K0 = cardOf(FIXER_AT, CREW_SC, C);
  // around the kick his card moves 0.3 m nearer the lens (an exact homothety: he looks identical) so his boot is IN FRONT of the plug face
  // (QA fix A3) side-on, the plug's face is nearer the lens than his spot: the card goes 0.25 m IN FRONT of the face's plane
  const nk = Math.sin(K0.yaw) * (C[0] - plugAt(id, t).face[0]) + Math.cos(K0.yaw) * (C[2] - plugAt(id, t).face[2]);
  const K = nearer(K0, C, Math.max(0.3, cardDist(K0, C) - nk + 0.25)); // the whole eye shot: no depth pop
  const s = mini(lt, ph, blinkAt(t, 5), { ...FIXER_LOOK });
  let off: P2 = [0, 0];
  const plugLook: P2 = [0.8, -0.55];
  if (f < 400) {
    // idle: a slow scratch under the hat, eyeing the plug now and then
    s.face = { e: "ponder", look: f % 60 < 30 ? plugLook : [0.2, -0.2] };
    s.L = mArm(MINI_SL, [398 + 12 * Math.sin(f * 0.45), 392 + 24 * Math.sin(f * 0.9)], 0.5 + 0.25 * Math.sin(f * 0.45), -1, "pat"); // (QA fix B15) a livelier scratch
    s.turn = 0.25;
  } else if (f < 427) {
    s.face = { e: "suspect", look: plugLook }; s.turn = 0.5;
    s.R = mArm(MINI_SR, [214, 760], -2.6, 1, "fist"); s.L = mArm(MINI_SL, [386, 760], 2.6, -1, "fist"); // fists on his hips
  }
  const kk = keys(f, [[430, 0], [432, 0.55], [433, 1], [437, 1], [441, 0]])[0];
  if (f >= 427 && f < 445) {
    const wind = E.windUp;
    s.turn = 0.5; s.face = { e: kk > 0.3 ? "furious" : "determined", look: plugLook };
    // (QA fix A4) the fists stay LOW + OUT (never across his face): the wind-up crouch, then the flying kick with the arms flung back + down
    if (kk < 0.05) { s.legs = "wind"; s.legK = wind; s.lean = -0.16 * wind; s.squash = 0.35 * wind; s.R = mArm(MINI_SR, [150, 770], -2.4, 1, "fist", undefined, 1.2); s.L = mArm(MINI_SL, [452, 760], 2.4, -1, "fist", undefined, 1.2); }
    else {
      s.legs = "kick"; s.legK = 1; s.lean = -0.42 * kk;
      s.R = mArm(MINI_SR, [86, 700], -2.0, 1, "fist", undefined, 1.25); s.L = mArm(MINI_SL, [470, 740], 2.2, -1, "fist", undefined, 1.25);
      const tU = worldU(K, plugAt(id, t).face, C), foot = miniPt(s, KICK_FOOT);
      off = [(tU[0] - foot[0]) * kk, (tU[1] - foot[1]) * kk];
    }
    // (QA fix B5) no extra float: the leap IS the kick (kk carries him up to the plug face + back down to his spot); a landing squash
    if (f >= 441) s.squash = 0.3 * Math.exp(-(f - 441) / 2);
  }
  if (f >= 445 && f < 470) {
    // dusting his hands: palms rub in front of his chest, smug
    const d = E.dust, w = Math.sin(f * 1.7) * 14 * d;
    s.face = { e: d > 0.3 ? "smug" : "proud" };
    if (d > 0.05) { s.R = mArm(MINI_SR, [282 + w, 650], 1.3, 1, "open"); s.L = mArm(MINI_SL, [318 + w, 640], -1.3, -1, "open"); }
  } else if (f >= 441 && f < 445) {
    const w = Math.sin(f * 1.7) * 14 * E.dust;
    s.R = mArm(MINI_SR, [282 + w, 650], 1.3, 1, "open"); s.L = mArm(MINI_SL, [318 + w, 640], -1.3, -1, "open");
  }
  if (f >= 470) {
    const sh = sm(E.shrug), sg = sm(E.sign2);
    s.face = { e: sg > 0.5 ? "deadpan" : sh > 0.3 ? "shrug" : "calm" };
    s.bob = -14 * sh * (1 - sg);
    // (QA fix B12) the sign comes up IN FRONT of his chest (top edge under his chin): it reads from 484, never behind his head and never
    // up against the BLIND SPOT sign above him
    // (QA-B fix 4) a bigger board (780 x 360, lettering >= 6 %), a touch right of his centre so it stays inside the frame; his hands on
    // its top edge either side of his chest
    const w = 780, hS = 360, c: P2 = [380, lerp(960, 790, sg)];
    if (sg > 0.001) s.over = { c, k: 1, w, h: hS, front: true };
    const gR: P2 = [c[0] - 210, c[1] - hS / 2 + 34], gL: P2 = [c[0] + 190, c[1] - hS / 2 + 34];
    const shR = mArm(MINI_SR, [150, 600], -1.3, 1, "open"), shL = mArm(MINI_SL, [450, 600], 1.3, -1, "open");
    if (sg < 0.001) { s.R = sh > 0.01 ? mixArm(restR(), shR, sh) : restR(); s.L = sh > 0.01 ? mixArm(restL(), shL, sh) : restL(); }
    else { s.R = mArm(MINI_SR, mixP([150, 600], gR, sg), lerp(-1.3, -0.1, sg), 1, sg > 0.5 ? "grip" : "open"); s.L = mArm(MINI_SL, mixP([450, 600], gL, sg), lerp(1.3, 0.1, sg), -1, sg > 0.5 ? "grip" : "open"); }
  }
  return { s, off, K, kk };
};

// ---------------- THE PAINTER ----------------
const DROP_MIN = 330, DROP_MAX = 700, BRUSH_L = 380;
type PainterPlan = { s: MiniS; K: Card; tip?: V3; bb: BB };
const PAINTER_BB: BB = [-700, -700, 900, 1000];
const painterPlan = (id: number, t: number, C: V3, lt: number): PainterPlan | null => {
  const P = painterAt(id, t), Cn = cinemaAt(id, t), f = F(t);
  if (P.roll < 0.002) return null;
  const So = painterSoles(id, t), K = cardOf(So, CREW_SC, C), ph = Math.floor(f / 2) % 2;
  const s = mini(lt, ph, blinkAt(t, 7), { ...PAINTER_LOOK, face: { e: "jolly" } });
  const dRoll = (painterAt(id, t + 1 / FPS).roll - painterAt(id, t - 1 / FPS).roll) / 2;
  s.lean = q(Math.max(-0.2, Math.min(0.2, dRoll * 3.2)), 50);
  s.bob = P.roll < 0.98 || f >= 773 ? q(4 * Math.sin(f * 1.3), 2) : 0;
  s.turn = -0.45;
  // the palette on his LEFT thumb (screen-right)
  const mixK = q(cl01((f - 710) / 6), 10), palPalm: P2 = P.mix > 0.01 ? mixP([440, 650], [405, 690], sm(P.mix)) /* QA-B #12: mix up, clear of the caption */ : [440, 650];
  const fl: P2 = [30 * P.flick, -40 * P.flick];
  s.L = mArm(MINI_SL, [palPalm[0] + fl[0], palPalm[1] + fl[1]], 0.35 - 0.6 * P.flick, -1, "thumb", { draw: (pp) => palette(pp, mixK, ph), front: false, id: `pal${mixK}` });
  const palC = miniPt(s, [palPalm[0] - 30, palPalm[1] - 70]);
  let tip: V3 | undefined;
  const toolArm = (tipU: P2, L: number, hd: P2, prop: (len: number) => MArm["prop"]) => {
    const tipF = miniInv(s, tipU), dir = nrm2([hd[0] - tipF[0], hd[1] - tipF[1]]), palm: P2 = [tipF[0] + dir[0] * L, tipF[1] + dir[1] * L];
    s.R = mArm(MINI_SR, palm, ang(palm, tipF), 1, "grip", prop(L));
    s.face = { e: s.face.e, look: lookTo(MINI_HEAD, tipF) };
  };
  if (f >= 680 && f < 728 && P.dropper > 0.01) {
    // the tip: stripes (686-694), up to the sky (694-699), sky (699-708), the palette (708-720: squirt + mix), down
    const tS = worldU(K, screenPt(...SAMPLE_UV.stripes, 0.01), C), tK = worldU(K, screenPt(...SAMPLE_UV.sky, 0.01), C);
    const swirl: P2 = [palC[0] + 26 * Math.cos(f * 0.9), palC[1] + 10 * Math.sin(f * 0.9)];
    const up: P2 = mixP(miniPt(s, [120, 640]), tS, sm(P.dropper));
    const tipU: P2 = f < 686 ? up : f < 694 ? tS : f < 699 ? mixP(tS, tK, ease(f, 694, 5)) : f < 708 ? tK : f < 712 ? mixP(tK, palC, ease(f, 708, 4)) : f < 720 ? (f < 714 ? palC : swirl) : mixP(swirl, miniPt(s, [250, 640]), ease(f, 720, 6));
    if (f >= 686 && f < 708) tip = f < 697 ? screenPt(...SAMPLE_UV.stripes, 0.01) : screenPt(...SAMPLE_UV.sky, 0.01);
    const sky = f >= 694 && f < 712 ? (f < 699 ? ease(f, 694, 5) : f < 708 ? 1 : 1 - ease(f, 708, 4)) : 0;
    const onPal = f >= 708 ? sm((f - 708) / 3) : 0;
    const L = lerp(DROP_MIN, DROP_MAX, sky), hd: P2 = mixP(mixP([150, 560], [96, 330], sky), [200, 560], onPal);
    const fillS = f < 686 ? 0 : f < 697 ? ease(f, 686, 9) : f < 712 ? 1 : 1 - ease(f, 712, 8);
    const fillK = f < 699 ? 0 : f < 710 ? ease(f, 699, 9) : f < 712 ? 1 : 1 - ease(f, 712, 8);
    const squeeze = q(Math.min(1, P.suck + (f >= 712 && f < 716 ? 1 : 0)), 10);
    s.face = { e: f >= 686 && f < 712 ? "curious" : "jolly" };
    s.legs = sky > 0.3 ? "tiptoe" : "stand";
    s.lean = q(-0.12 * sky, 50);
    toolArm(tipU, L, hd, (len) => ({ draw: (pp) => eyedropper(pp, len, q(fillS, 20), q(fillK, 20), squeeze, ph), id: `drop${Math.round(len)}|${q(fillS, 20)}|${q(fillK, 20)}|${squeeze}` }));
  } else if (f >= 726 && f < 773) {
    const st = strokeUV(id, t);
    let tipU: P2;
    if (st) { tip = screenPt(st[0], st[1], 0.02); tipU = worldU(K, tip, C); }
    else if (f < 734) { const first = worldU(K, screenPt(HOLE_UV[0] - 0.09 * 1.35, HOLE_UV[1] - (0.75 * 0.09 * 3) / 5.3333, 0.02), C); tipU = mixP(miniPt(s, [170, 520]), first, ease(f, 727, 6)); }
    else if (f < 765) { const a2 = (f - 760) * 0.9; tipU = miniPt(s, [120 + 60 * Math.cos(a2), 190 + 40 * Math.sin(a2)]); }
    else {
      // the chef's kiss (765-769: fingertips to his lips, brush tucked), the fling out (769-772)
      const kiss: P2 = [236, 552], outP: P2 = [110, 470];
      const palm = f < 769 ? mixP([150, 440], kiss, ease(f, 765, 2)) : mixP(kiss, outP, ease(f, 769, 3));
      s.R = mArm(MINI_SR, palm, f < 769 ? 1.35 : -1.0, 1, f < 769 ? "fist" : "open", undefined, 0.9);
      s.face = { e: f < 769 ? "puff" : "proudPt" };
      return { s, K, tip: unitW(K, miniPt(s, palm)), bb: PAINTER_BB };
    }
    s.face = { e: st ? "intent" : f >= 760 ? "proudPt" : "jolly" };
    const bend = st ? q(0.4 * Math.sin((st[0] - HOLE_UV[0]) * 30), 10) : 0;
    toolArm(tipU, BRUSH_L, [160, 560], (len) => ({ draw: (pp) => bigBrush(pp, len, BS_PAL.sky, 1, bend), id: `brush${bend}` }));
  } else if (f >= 773) {
    s.face = { e: "jolly" }; s.R = mArm(MINI_SR, [150, 470 + 12 * Math.sin(f * 0.5)], -0.4, 1, "open"); // a cheery wave as he rolls out
  }
  if (Cn.drip > 0.4 && P.flick > 0.1) s.face = { e: "tsk", look: [0.6, 0.2] };
  return { s, K, tip, bb: PAINTER_BB };
};

// ---------------- the painter's LEAN-IN bust (shot 9, C9full) ----------------
const leanBust = (id: number, t: number, B: CamB, lt: number) => {
  const P = painterAt(id, t), f = F(t), ph = Math.floor(f / 2) % 2;
  const s = mini(lt, ph, P.caught > 0.5 ? 0 : blinkAt(t, 7), { ...PAINTER_LOOK, lean: -0.5, tilt: 0.32, turn: -0.2 });
  const D = 2.1, inK = sm(P.lean);
  const headU = miniPt(s, MINI_HEAD);
  // (QA-B fix 13) the bust lands where the PEEL corner is a NORMAL arm's length (~205 units) up-left of his shoulder (beside his head at
  // eye level): no rubber arm; his arms are drawn BEHIND the head layer (never across his face) and the palm path never crosses his eyes
  const peelW = screenPt(PEEL_UV[0], PEEL_UV[1], 0.005), K0 = cardAtPt(fromNdc(B, 0.8, -0.24, D), CREW_SC, headU, B.C);
  const pU = worldU(K0, peelW, B.C), shU = miniPt(s, MINI_SR), want: P2 = [shU[0] - 150, shU[1] - 140];
  const Hf = unitW(K0, [headU[0] + pU[0] - want[0], headU[1] + pU[1] - want[1]]), [xf, yf] = ndc(B, Hf);
  const head = fromNdc(B, lerp(1.95, xf, inK), yf, D);
  const K = cardAtPt(head, CREW_SC, headU, B.C);
  s.armsBehind = true;
  const peel = worldU(K, screenPt(PEEL_UV[0], PEEL_UV[1], 0.005), B.C), peelF = miniInv(s, peel);
  const reach = ease(f, 844, 4) * (1 - ease(f, 858, 3));
  const sw = P.smooth > 0 ? 16 * Math.sin(P.smooth * Math.PI * 2) : 0;
  const palm: P2 = mixP([220, 700], [peelF[0] + sw * 0.7, peelF[1] - sw * 0.7], reach);
  s.R = mArm(MINI_SR, palm, -0.7, -1, "open");
  s.face = P.caught > 0.3 ? { e: P.caught > 0.7 ? "frozen" : "gulp", look: [0, 0] } : P.grin > 0.2 ? { e: "sheepish", look: [0, 0] } : { e: "sneaky", look: lookTo([300, 466], peelF) };
  s.sweat = q(P.caught, 4);
  return { s, K, head: unitW(K, headU), palm: unitW(K, miniPt(s, palm)) };
};

// ======================================================================================================================
// HEAD / HAND CONTRACTS (world; story camera)
// ======================================================================================================================
/** the head centre of a character at (id, t) (for fx / lightfx placement + guards); i = the hero sensor / crew index */
export const headAt = (id: number, t: number, who: Who = "bean", i = 0): V3 => {
  const f = F(t), C = camOf(id, f).C;
  switch (who) {
    case "fixer": { const pl = fixerPlan(id, t, C, -2.3); return unitW(pl.K, add2(miniPt(pl.s, MINI_HEAD), pl.off)); }
    case "sensor": return at(HERO_SENSORS[i], 0, 0.21, 0.03);
    case "projectionist": return unitW(cardOf(PROJECTIONIST_AT, PROJ_SC, C), MINI_HEAD);
    case "crew": return unitW(cardOf(crewSeatAt(i), CREW_SC, C), [300, 426]);
    case "painter": {
      if (id === 9 && painterAt(id, t).lean > 0.001) return leanBust(id, t, camOf(id, f), -2.3).head;
      const pl = painterPlan(id, t, C, -2.3);
      return pl ? unitW(pl.K, miniPt(pl.s, MINI_HEAD)) : at(painterSoles(id, t), 0, 0.9, 0);
    }
    default: return unitW(beanCard(id, C), NB_HEAD);
  }
};
/** BEAN's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => { const C = camOf(id, F(t)).C; return unitW(beanCard(id, C), [NB_HEAD[0], NB_HEAD[1] + 70]); };
/** BEAN's working hand (world): the POV fingertip (pokeTip), the slap palm on his LEFT eye (2), the FOLLOW sign's grip (10) */
export const handAt = (id: number, t: number): V3 => {
  if (inHook(id) && hookAt(id, t).pov > 0.5) return pokeTip(id, t);
  const C = camOf(id, F(t)).C, K = beanCard(id, C);
  if (id === 10) { const E = endAt(id, t); return E.reach > 0.001 ? pokeTip(id, t) : unitW(K, signHold(E.sign, E.tuck).sg.grip); }
  return unitW(K, [NB_HEAD[0] + 42, NB_HEAD[1] - 10]);
};
/** THE PAINTER's tool tip (world) at (id, t): the brush on the stroke, the dropper on its sample, the kiss at his lips; else his hand */
export const brushTipAt = (id: number, t: number): V3 => {
  const st = strokeUV(id, t);
  if (st) return screenPt(st[0], st[1], 0.02);
  const f = F(t);
  if (id === 9 && painterAt(id, t).lean > 0.001) return leanBust(id, t, camOf(id, f), -2.3).palm;
  const C = camOf(id, f).C, pl = painterPlan(id, t, C, -2.3);
  if (pl?.tip) return pl.tip;
  return pl ? unitW(pl.K, miniPt(pl.s, [150, 440])) : at(painterSoles(id, t), -0.3, 1.0, 0.1);
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  // ---------------- BEAN (the street) ----------------
  if (SHOTS[id - 1].place === "street") {
    const O = beanAt(id, t);
    // the 3D POV arm: the hook's poke (0-33) + the loop's reach (948-959)
    if (inHook(id) && f < 34) { const H = hookAt(id, t); if (H.poke * (1 - H.handDown) > 0.001) povArm(P, B, pokeTip(id, t), H.dip, lt); }
    if (id === 10 && endAt(id, t).reach > 0.001) povArm(P, B, pokeTip(id, t), 0, lt, pokeTip(1, 0));
    // the body card: only when the lens is >= 0.8 m from his axis (he is then outside the frame): he enters / leaves through the frame edge
    const camAxis = Math.hypot(C[0] - O[0], C[2] - O[2]);
    const povOn = inHook(id) ? hookAt(id, t).pov > 0.5 : id === 10 ? endAt(id, t).pov > 0.5 : false;
    if (camAxis > 0.8 && !povOn) {
      const s = beanState(id, t, C, lt), K = beanCard(id, C);
      windowed(P, B, `beanB|${fkey({ ...s, lt: 0 })}|${lt}`, K, beanBB(s), (p) => drawBean(p, s), { shadow: true });
      const PP = pointPlan(id, t, B);
      if (PP) pointArm(P, B, PP, lt);
    }
  }
  // ---------------- the eye: the fixer + the hero sensors ----------------
  if (inEye(id)) {
    const E = eyeAt(id, t), pl = fixerPlan(id, t, C, lt);
    windowed(P, B, `fixer|${fkey(pl.s)}|${fkey(pl.off)}`, pl.K, [-240, -120, 980, 1160], fixerDraw(pl.s, pl.off, f), { shadow: false });
    const kinds: SensorKind[] = ["coneR", "rod", "coneB"], dirs = [1, -1, -1]; // (QA-B fix 5) each leans toward the patch centre
    HERO_SENSORS.forEach((S, i) => {
      const K = cardOf(S, 0.4, C), st = { kind: kinds[i], light: lt, ph: Math.floor(f / 2) % 2, wob: q(Math.sin(E.dph * Math.PI * 2 + i * 2.1), 12), peek: q(E.peek, 20), dir: dirs[i], lid: blinkAt(t, 11 + i) };
      windowed(P, B, `sensor${i}|${fkey(st)}`, K, [60, 220, 540, 1000], (p) => sensorBean(p, st), { shadow: true, cap: 1280 });
    });
  }
  // ---------------- the cinema: the projectionist, the crew, the painter ----------------
  if (inCinema(id)) {
    const Cn = cinemaAt(id, t), ph = Math.floor(f / 2) % 2;
    // THE PROJECTIONIST (shot 6)
    if (id === 6) {
      const K = cardOf(PROJECTIONIST_AT, PROJ_SC, C), s = mini(lt, ph, blinkAt(t, 9), { ...PROJ_LOOK });
      const sw = Cn.sw, gripU = worldU(K, switchGrip(id, t), C), side = gripU[0] >= 300 ? 1 : -1;
      s.lean = q(0.22 * side * cl01(sw), 50); s.turn = 0.55 * side; s.bob = q(18 * cl01(sw), 1);
      const gF = miniInv(s, gripU), sh = side > 0 ? MINI_SL : MINI_SR, restP: P2 = side > 0 ? [404, 780] : [196, 780];
      const palm: P2 = mixP(restP, gF, sm(Cn.grab));
      const A = mArm(sh, palm, side * (0.3 + 0.5 * sw), -side, Cn.grab > 0.5 ? "grip" : "open");
      if (side > 0) s.L = A; else s.R = A;
      const nod = f >= 544 && f < 558 ? Math.sin(((f - 544) / 14) * Math.PI * 2) * (1 - (f - 544) / 14) : 0;
      s.tilt = q(0.12 * nod, 50); s.face = { e: f < 538 ? "determined" : f < 543 ? "strain" : "proud", look: f < 541 ? lookTo([300, 466], gF) : [0, 0] };
      windowed(P, B, `proj|${fkey(s)}`, K, [-300, -100, 900, 1000], (p) => miniDraw(p, s), { shadow: true, cap: 1280 });
    }
    // THE CREW (front row): 6 faces (the camera is between them + the screen), 7 backs
    if (id === 6 || id === 7) {
      for (let i = 0; i < 2; i++) {
        // (QA-B fix 10) in 7 (seen from behind) they sit on BOOSTER cushions: heads, ears + popcorn clear the seat backs
        const K = cardOf(id === 7 ? at(crewSeatAt(i), 0, 0.3, 0) : crewSeatAt(i), CREW_SC, C), back = id === 7 ? 1 : 0;
        const s = mini(lt, ph, blinkAt(t, 13 + i), { ...CREW_LOOK[i], legs: "seat", back });
        const other = worldU(K, crewSeatAt(1 - i), C)[0] > 300 ? 1 : -1; // the partner's side on screen
        const chat = 1 - sm(Cn.crewTurn), chew = Math.floor(Cn.munch * 2) % 2;
        s.turn = q(0.75 * other * chat * (1 - back), 20);
        const talking = Math.floor(f / 5 + i) % 2;
        const nod = f >= 637 && f < 658 ? Math.sin(((f - 637) / 7) * Math.PI) : 0;
        s.tilt = q(0.05 * other * chat + 0.04 * Math.sin(Cn.munch + i), 50); s.bob = q(nod * 10 + (f >= 570 ? chew * 3 : 0), 2);
        const popSide = i === 0 ? -1 : 1;
        const eat = f >= 570 ? q(Math.max(0, Math.sin(Cn.munch * 0.7 + i * 1.3)), 10) : 0;
        // (QA-B fix 10) on "never SEEN it" the teal one lifts the popcorn up over his head (a convinced little cheer), clear of the seats
        const lift = i === 0 && id === 7 ? q(sm((f - 639) / 5) * (1 - sm((f - 656) / 6)), 20) : 0;
        const popA = mArm(popSide < 0 ? MINI_SR : MINI_SL, [300 + popSide * (70 - 100 * lift), 570 - 120 * eat * (1 - lift) - 300 * lift], popSide * 0.2, -popSide, "grip", { draw: (pp) => popcorn(pp, Math.max(eat, lift)), id: `pop${Math.max(eat, lift)}` });
        const otherArm = mArm(popSide < 0 ? MINI_SL : MINI_SR, [300 - popSide * 60, 690], -popSide * 2.2, popSide, "rest");
        if (popSide < 0) { s.R = popA; s.L = otherArm; } else { s.L = popA; s.R = otherArm; }
        if (back) s.armsBehind = true;
        s.face = f < 546 ? { e: talking ? "talk" : "laugh", look: [other * 0.8, 0] } : f < 570 ? { e: "curious", look: [0, -0.4] } : nod > 0.1 ? { e: "calm" } : { e: chew ? "snack" : "calm" };
        windowed(P, B, `crew${i}|${fkey(s)}`, K, [80, 250, 520, 1000], (p) => miniDraw(p, s), { shadow: false, cap: 1280 });
      }
    }
    // THE PAINTER
    if (inScreen(id)) {
      const Pt = painterAt(id, t);
      // 7: the arm + brush dart in from the picture's right edge (the patch slapped onto the blinking hole)
      if (id === 7 && Pt.hand > 0.001) {
        // (QA-B fix 11) drawn 1.8x bigger: a real gloved hand + brush that reads at phone size (not a beige stick)
        const Pa = screenPt(0.85, HOLE_UV[1], 0.05), K = cardOf(Pa, CREW_SC * 1.8, C);
        const tip = worldU(K, screenPt(HOLE_UV[0] + 0.02, HOLE_UV[1], 0.04), C), edgeX = worldU(K, screenPt(1, HOLE_UV[1], 0.05), C)[0];
        const h = sm(Pt.hand), tipU: P2 = [lerp(edgeX + 260, tip[0], h), tip[1] - 10 * (1 - h)];
        const an = -1.45 + 0.15 * (1 - h), L = 260;
        const palm: P2 = [tipU[0] - L * Math.sin(an), tipU[1] + L * Math.cos(an)];
        const shP: P2 = [edgeX + 900, tipU[1] + 120];
        const A = mArm(shP, palm, an, -1, "grip", { draw: (pp) => bigBrush(pp, L, BS_PAL.patch, 1, 0) });
        windowed(P, B, `pArm|${Math.round(tipU[0])}|${Math.round(tipU[1])}|${lt}`, K, [Math.min(tipU[0], palm[0]) - 80, tipU[1] - 160, edgeX + 40, tipU[1] + 260], (p) => {
          const g = p.g; g.save(); g.beginPath(); g.rect(-9000, -9000, 9000 + edgeX, 20000); g.clip();
          const olS = p.ol; p.ol = 5; armDraw(p, shP, A, true, MINI_SKIN, PAINTER_LOOK.col, 0.92); p.ol = olS; g.restore();
        }, { shadow: false });
      }
      // 7-9: the painter on his scaffold
      const pl = painterPlan(id, t, C, lt);
      if (pl) windowed(P, B, `painter|${fkey(pl.s)}`, pl.K, pl.bb, (p) => miniDraw(p, pl.s), { shadow: true });
      // 9: the lean-in bust
      if (id === 9 && Pt.lean > 0.001) {
        const L = leanBust(id, t, B, lt);
        windowed(P, B, `pLean|${fkey(L.s)}`, L.K, [-500, -300, 900, 1100], (p) => miniDraw(p, L.s), { shadow: false });
      }
    }
  }
  return out;
};
