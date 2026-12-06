// OWNER: agent c (cast + fx). Every CHARACTER card for "Puppet Fingers" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (deskAt, stageAt, pupAt, crewAt, tiedAt, trickAt, memeAt, endAt + the string geometry ctrlAt / stringBot /
// leverGrip / palmString). Expressions land 0-3 frames before their word. BEAN's MEME face ONLY in shot 7 (fully on at 644, the first
// frame; it ends on the hard cut at 682: never faded).
// THE CAST:
//   BEAN (shots 1-2, 6, 7, 10): SEATED behind the kitchen table (cast_hb hSeat body card at his seat, a sharper zoomed head card 3.5 cm
//     nearer the lens); his ARMS are REAL 3D limbs (cast_p3) projected onto their own cards in front of everything they cover, so THE
//     HAND is perspective-correct in every camera: RAISED palm-to-camera beside his face (1-2: five separate countable fingers, thumb
//     screen-left .. little screen-right; THE X-RAY 15-68; the "nope" waggle 44-57; THE WIGGLE wave 74-106; THE FOREARM RIPPLE lumps
//     112-219), FLAT on the table (6-7: lay 502-516, pat 520, THE FOLD of the middle finger under 548-566 with the hand arching up onto
//     its knuckle, index + little lift free 594-608, the RING straining 606+: tip <= 4 mm, trembling on frame pairs, its shadow never
//     separates), POINTING straight UP (10: the hand travels up 900-910, the index upright, the others curled, two wiggles 944-956).
//     His right arm rests on the table (1-2, 10), hangs (6), a clenched straining fist on the table (7). The MEME head (7: cast_fgb
//     fgStrain, the outline intact, a head shudder on frame pairs).
//   THE FIVE FINGER PUPPETS (cast_pup): their soles on pupSoles, the string ring EXACTLY on stringBot (the card's vertical through the
//     soles), the ring puppet's face + arms on a FRONT card over the tangle (9).
//   THE FIVE PUPPETEERS (cast_ptr): bodies on the bridge (behind the rail), their arms + CONTROL BARS on a FRONT card at the bar's depth
//     (the bar's string end EXACTLY on ctrlAt): the dance, the wave (310-328), shielding their eyes (5), the RING one HEAVING (8, red, feet
//     braced), the MIDDLE one ASLEEP slumped on his bar (8-9), the look down (9).
//   THE PALM HELPER (3-4): a small crew bean in the balcony, his hand ON palmString[0], the tug + a little wave.
//   THE STAGEHAND (5, side-on, big): both hands on leverGrip through 459-502 (the body card behind the lever + a fists card in front of
//     it), he reaches up + forward, then HAULS it back with two steps (his soles move: stagehandAt), leaning his whole body into it.
// Keys start "bean" for BEAN (never near-culled); every key encodes ALL its draw state. "|noshadow" cards cast no sun shadow.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, Place } from "../bridge/cast";
import {
  DESK, THEATRE, V3, FPS, SHOTS, BEAN_SOLES, SEAT_Y, TABLE_Y, ELBOW_L, HANDUP_L, HAND_L, PUP_H, PTR_X, BRIDGE_Y, BRIDGE_Z, PALM_L,
  STAGEHAND_L, N_FINGERS, RING, MIDDLE, inShow, deskAt, stageAt, pupAt, crewAt, tiedAt, trickAt, memeAt, endAt, inDesk, inTheatre, inHook, inKnot,
  pupSoles, ctrlAt, leverGrip, palmString, smooth, clamp01, glide, FG_PAL, pair,
} from "./story";
import { camB, CamB, Card, cardOf, unitW, worldU, nearer, zoomCard } from "./fx_cam";
import { P2, lerp, mixP } from "./cast_kit";
import { hSeat, hHead, headDefaults, HeadS, Mouth, SEAT_SH_R, SEAT_SH_L } from "./cast_hb";
import { SKIN_B, B_A, TEE, TEE_DK, STRIPE } from "./cast_bean";
import { fgStrain, StrainS, SIT_HEAD, SKIN_SH } from "./cast_fgb";
import {
  add, sub, mul, nrm, len3, mix3, rot3, dot, HandFrame, HandPose, Part, Cap, frameOf, handParts, OPEN_POSE, FLAT_POSE, RELAX_POSE,
  FIST_POSE, POINT_POSE, mixPoseH, projFor, projectParts, orderParts, handKey, drawHandSet, tierAt, cardOfProj, HandDraw, shadowCaps,
  drawShadow, ShadowCap,
} from "./cast_p3";
import { drawPuppet, PupS, PUP_UH } from "./cast_pup";
import { ptrBody, PtrS, ptrShoulders, leanP, wristFor, arm2, controlBar, handSide, HandSideS, CREW_HEAD } from "./cast_ptr";
import { lazySign } from "./props";
import { trickHand, TrickHand, trickCaps, trickTip, drawTrickHand, trickKey } from "./cast_trick";


const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = (x: number) => smooth(x);
const pulse = (f: number, a: number, up: number, b: number, dn: number) => (f < a || f >= b ? 0 : Math.min(1, sm((f - a) / up), sm((b - f) / dn)));
const camOf = (id: number, f: number): CamB => { const s = SHOTS[id - 1]; return camB(id, Math.max(s.a, Math.min(s.b - 1, f))); };
const yawTo = (C: V3, W: V3) => Math.atan2(C[0] - W[0], C[2] - W[2]);
const placeU = (W: V3, U: P2, S: number, yaw: number): Card => { const off = unitW({ O: [0, 0, 0], S, yaw }, U); return { O: [W[0] - off[0], W[1] - off[1], W[2] - off[2]], S, yaw }; };

// ======================================================================================================================
// CONTRACTS (world metres)
// ======================================================================================================================
export const BEAN_SC = 0.95;
/** BEAN's soles (under the table) */
export const beanAt = (_id: number, _t: number): V3 => at(DESK, ...BEAN_SOLES);
/** BEAN's SEAT point (his body card's origin: the hSeat drawing's seat line y 975) */
const SEAT_W: V3 = at(DESK, BEAN_SOLES[0], SEAT_Y, BEAN_SOLES[2] - 0.02);
export type Who = "bean" | "puppet" | "puppeteer" | "helper" | "stagehand";
/** THE CREW: the puppeteers' card scale (CONTRACT NOTE: 1.0, was 0.8: bean crew need ~1.0 to show head + shoulders over the 0.95 m
 *  rail); the helper is smaller (HELPER_SC), the stagehand bigger (STAGEHAND_SC: an adult stagehand who can reach the 1.05 m lever) */
export const CREW_SC = 1.1, HELPER_SC = 0.8, STAGEHAND_SC = 1.4;
/** each puppeteer stands on a little wooden STEP-STOOL (drawn on his card) so his face clears the control bar */
export const STOOL_H = 0.27;
const STOOL_U = STOOL_H / (SU * CREW_SC);
const stool = (p: Pen, lt: number) => {
  const y0 = 975 - STOOL_U, olS = p.ol; p.ol = 5;
  p.shadedFill([[178, y0], [422, y0], [422, y0 + 26], [178, y0 + 26]], "#c8884a", "#8a5428", lt, 140, 0.4); p.poly([[178, y0], [422, y0], [422, y0 + 26], [178, y0 + 26]], null, 5);
  for (const x of [196, 384]) { p.poly([[x, y0 + 26], [x + 22, y0 + 26], [x + 26, 975], [x - 4, 975]], "#a86a34", 5); }
  p.stroke([[204, y0 + 70], [396, y0 + 70]], 12, "#a86a34"); p.stroke([[204, y0 + 64], [396, y0 + 64]], 3, "rgba(20,10,20,0.6)");
  p.ol = olS;
};
const up = (fn: (p: Pen) => void) => (p: Pen) => { p.g.save(); p.g.translate(0, -STOOL_U); fn(p); p.g.restore(); };
export const puppeteerAt = (i: number, _id: number, _t: number): V3 => at(THEATRE, PTR_X[i], BRIDGE_Y, BRIDGE_Z);
export const HELPER_AT: V3 = at(THEATRE, ...PALM_L);
export const STAGEHAND_AT: V3 = at(THEATRE, ...STAGEHAND_L);
/** (NEW) the stagehand's soles at (id, t): in THE TURN he starts close to the lever box (reaching the up-tilted grip) and hauls it back
 *  in two steps to STAGEHAND_L (459-469); his card stands 0.25 m BEHIND the lever plane (the lever passes in front of him) */
export const stagehandAt = (id: number, t: number): V3 => {
  const f = F(t);
  void f; // (QA fix A9) PLANTED: his feet never slide; the lean + the arms do the haul
  return at(THEATRE, STAGEHAND_L[0], 0, STAGEHAND_L[2] - 0.25);
};

// ======================================================================================================================
// BEAN
// ======================================================================================================================
const HEAD_DZ = 0.035, HZ = 2, HTO: P2 = [300, 470];
const bodyCard = (B: CamB): Card => cardOf(SEAT_W, BEAN_SC, B.C);
/** the head card's drawn centre (units) + the head shudder (meme) */
const headSrc = (id: number, f: number): P2 => {
  const t = f / FPS;
  if (inHook(id)) { const D = deskAt(id, t); return [SIT_HEAD[0], SIT_HEAD[1] - 8 * D.stare + 3 * D.gulp]; }
  return SIT_HEAD;
};
type ArmG = { sh: V3; el: V3; Fr: HandFrame; pose: HandPose; left: boolean; ripple: number; rph: number; flatY?: number; trick?: TrickHand };
const PL = 0.098, PT = 0.034;
/** the left arm (world) at (id, f) */
const leftArm = (id: number, f: number, K: Card): ArmG => {
  const t = f / FPS, sh = unitW(K, SEAT_SH_L);
  if (inHook(id)) {
    const D = deskAt(id, t), E: V3 = at(DESK, ELBOW_L[0], TABLE_Y + 0.044, ELBOW_L[2]), Pc: V3 = at(DESK, ...HANDUP_L);
    let v = nrm(add(nrm(sub(Pc, E)), [0.1, 0, 0])), n: V3 = nrm([0.12, 0.0, -1]);
    // the "nope, none" waggle (44-57): the hand wags side to side about the wrist (two wags)
    const wag = D.shrugH * 0.26 * Math.sin(((f - 44) / 6.5) * Math.PI * 2);
    v = nrm(rot3(v, [0, 0, 1], -wag)); n = nrm(rot3(n, [0, 0, 1], -wag));
    const W = sub(Pc, mul(v, PL * 0.5));
    const Fr = frameOf(W, v, n, true);
    const pose = OPEN_POSE();
    // THE WIGGLE: a wave thumb -> little, every finger curling toward the lens + back
    if (D.wiggle > 0.001) {
      for (let i = 0; i < 4; i++) { const w = D.wiggle * (0.5 - 0.5 * Math.cos(Math.PI * 2 * (D.wph - (i + 1) / 5))); pose.flex[i] = [pose.flex[i][0] + 0.85 * w, pose.flex[i][1] + 1.0 * w, pose.flex[i][2] + 0.55 * w]; }
      const w0 = D.wiggle * (0.5 - 0.5 * Math.cos(Math.PI * 2 * D.wph));
      pose.thumb = [pose.thumb[0] - 0.25 * w0, pose.thumb[1] + 0.5 * w0, pose.thumb[2] + 0.5 * w0, 0.15 * w0];
    }
    return { sh, el: E, Fr, pose, left: true, ripple: D.ripple, rph: D.rph };
  }
  if (id === 6 || id === 7) {
    const Tr = trickAt(id, t), M = memeAt(id, t);
    const lay = id === 7 ? 1 : glide(Tr.lay), fold = id === 7 ? 1 : sm(Tr.fold);
    const E: V3 = id === 7 ? at(DESK, 0.38, TABLE_Y + 0.042, -1.26) : at(DESK, 0.37, TABLE_Y + 0.042, -1.38);
    const Pf: V3 = id === 7 ? at(DESK, 0.25, TABLE_Y + 0.0135, -0.88) : at(DESK, HAND_L[0], TABLE_Y + 0.0135, HAND_L[2]), vf = nrm([Pf[0] - E[0], 0, Pf[2] - E[2]]), nf: V3 = [0, 1, 0];
    const P0: V3 = at(DESK, 0.34, 1.02, -1.1), v0 = nrm([-0.15, 0.75, 0.65]), n0 = nrm([0, 0.65, -0.75]);
    let Pc = mix3(P0, Pf, lay), v = nrm(mix3(v0, vf, lay)), n = nrm(mix3(n0, nf, lay));
    Pc = add(Pc, [0, 0.06 * Math.sin(Math.PI * lay) * (1 - lay), 0]);
    // the pat on "flat" (520): a quick lift + slap
    if (id === 6) Pc = add(Pc, [0, 0.024 * Tr.pat, 0]);
    // (QA-B fix A1-A4) THE TRICK HAND: a dedicated drawing (cast_trick) posed from trickAt / memeAt; the 3D limb keeps the upper arm +
    // the forearm, ending at the drawing's wrist
    const T = trickHand(id, f, Pc, v, n, lay);
    const Fr = frameOf(T.W, v, n, true);
    const pose = FLAT_POSE();
    void fold; void M;
    return { sh, el: E, Fr, pose, left: true, ripple: 0, rph: 0, trick: T };
  }
  // shot 10: from resting on the table up to POINTING straight UP (900-910), two little wiggles (944-956)
  const Ed = endAt(id, t), e = glide(Ed.point);
  const E = mix3(at(DESK, 0.4, TABLE_Y + 0.044, -1.34), at(DESK, 0.46, 0.9, -1.4), e);
  const Pc = mix3(at(DESK, 0.36, TABLE_Y + 0.05, -1.08), at(DESK, 0.47, 1.36, -1.34), e);
  const v = nrm(mix3(nrm([-0.2, 0.1, 1]), nrm([0.05, 1, 0.02]), e)), n = nrm(mix3([0, 1, 0.1], nrm([0.1, 0, -1]), e));
  const W = sub(Pc, mul(v, PL * 0.5));
  const Fr = frameOf(W, v, n, true);
  const pose = mixPoseH(RELAX_POSE(), POINT_POSE(), sm(Ed.point * 1.3));
  if (Ed.wiggle > 0.001) pose.flex[0][0] += 0.42 * Ed.wiggle * Math.sin(((f - 944) / 6) * Math.PI * 2);
  return { sh, el: E, Fr, pose, left: true, ripple: 0, rph: 0, flatY: e < 0.5 ? TABLE_Y : undefined };
};
/** the right arm (world) */
const rightArm = (id: number, f: number, K: Card): ArmG => {
  const sh = unitW(K, SEAT_SH_R);
  if (id === 6) {
    const E: V3 = at(DESK, -0.14, TABLE_Y + 0.05, -1.42), W: V3 = at(DESK, -0.04, TABLE_Y + 0.035, -1.2); // (QA-B fix B10) resting ON the table top
    return { sh, el: E, Fr: frameOf(W, nrm([W[0] - E[0], 0, W[2] - E[2]]), [0, 1, 0], false), pose: RELAX_POSE(), left: false, ripple: 0, rph: 0, flatY: TABLE_Y };
  }
  if (id === 7) {
    const j = 0.002 * pair(f);
    const E: V3 = at(DESK, -0.2, TABLE_Y + 0.044, -1.38), W: V3 = at(DESK, -0.07 + j, TABLE_Y + 0.036, -1.17);
    // (QA-B risk) the clenched fist lies back-UP, knuckles to the lens (the curled fingers' row reads as a FIST, never half-open)
    return { sh, el: E, Fr: frameOf(W, nrm([0.3, 0.05, 1]), [0, 1, 0.15], false), pose: FIST_POSE(), left: false, ripple: 0, rph: 0, flatY: TABLE_Y };
  }
  const E: V3 = at(DESK, -0.17, TABLE_Y + 0.044, -1.37), W: V3 = at(DESK, -0.02, TABLE_Y + 0.034, -1.17);
  return { sh, el: E, Fr: frameOf(W, nrm([W[0] - E[0], 0, W[2] - E[2]]), [0, 1, 0], false), pose: RELAX_POSE(), left: false, ripple: 0, rph: 0, flatY: TABLE_Y };
};
/** the arm's parts: upper arm (skin) + the tee SLEEVE (stripe), the forearm (ripple lumps), the hand */
const armParts = (A: ArmG, tag: string): Part[] => {
  const ink = 0.0105, out: Part[] = [];
  let hp = A.trick ? [] : handParts(A.Fr, A.pose, SKIN_B, SKIN_SH, ink, tag);
  // keep the hand ON the table: lift it (with the wrist) if any capsule dips below the top
  if (A.flatY !== undefined && !A.trick) {
    let pen = 0;
    for (const P of hp) { for (const c of P.caps) for (const [Q, r] of [[c.a, c.ra], [c.b, c.rb]] as [V3, number][]) pen = Math.max(pen, A.flatY + r - Q[1]); if (P.slab) for (const Q of P.slab.bot) pen = Math.max(pen, A.flatY - Q[1]); }
    if (pen > 0.0005) hp = handParts({ ...A.Fr, W: add(A.Fr.W, [0, pen, 0]) }, A.pose, SKIN_B, SKIN_SH, ink, tag);
  }
  const W = hp.length ? hp[0].slab!.top[0] : A.Fr.W; void W;
  const wr = add(A.Fr.W, [0, 0, 0]);
  const wrist = hp[0] && A.flatY !== undefined ? add(wr, [0, Math.max(0, hp[0].slab!.bot.reduce((m, Q) => Math.min(m, Q[1]), 9) - (A.flatY ?? 0)) * 0, 0]) : wr;
  // upper arm (skin) + sleeve
  out.push({ id: `${tag}up`, caps: [{ a: A.sh, b: A.el, ra: 0.046, rb: 0.04 }], col: SKIN_B, shade: SKIN_SH, ink, cls: "arm" });
  const sl = mix3(A.sh, A.el, 0.42), d = nrm(sub(A.el, A.sh));
  out.push({ id: `${tag}sl`, caps: [{ a: add(A.sh, mul(d, -0.01)), b: sl, ra: 0.06, rb: 0.058 }], col: TEE, shade: TEE_DK, ink, cls: "arm", stripe: { P: mix3(A.sh, sl, 0.62), d, r: 0.056, col: STRIPE } });
  // the forearm: elbow -> wrist, in 8 sub-capsules (the ripple lumps swell them)
  // (QA fix A1) BIG lumps (~2.3x the old swell, 16 sub-capsules so each bulge is a smooth round hump with its own ink silhouette)
  const N = A.ripple > 0.001 ? 16 : 8, caps: Cap[] = [], lumps: Part["lumps"] = [], fd = nrm(sub(wrist, A.el));
  const rAt = (s: number) => {
    let r = lerp(0.041, 0.03, s);
    if (A.ripple > 0.001) for (let j = 0; j < 2; j++) {
      const c = 1 - (((A.rph * 0.55 + j / 2) % 1) + 1) % 1;   // the lumps travel from the wrist toward the elbow
      const x = (s - (0.12 + 0.76 * c)) / 0.075;
      r += 0.04 * A.ripple * Math.exp(-x * x) * Math.sin(Math.PI * clamp01(0.06 + 0.88 * c));
    }
    return r;
  };
  for (let k = 0; k < N; k++) { const s0 = k / N, s1 = (k + 1) / N; caps.push({ a: mix3(A.el, wrist, s0), b: mix3(A.el, wrist, s1), ra: rAt(s0), rb: rAt(s1) }); }
  if (A.ripple > 0.001) for (let j = 0; j < 2; j++) { const c = 1 - (((A.rph * 0.55 + j / 2) % 1) + 1) % 1, s = 0.12 + 0.76 * c; lumps.push({ P: mix3(A.el, wrist, s), d: fd, r: rAt(s), k: A.ripple * Math.sin(Math.PI * clamp01(0.06 + 0.88 * c)) }); }
  const up: V3 = nrm(sub(A.Fr.n, mul(fd, dot(A.Fr.n, fd))));
  const side = nrm(rot3(up, fd, Math.PI / 2));
  out.push({
    id: `${tag}fa`, caps, col: SKIN_B, shade: SKIN_SH, ink, cls: "arm", lumps,
    bones: [{ a: add(A.el, mul(side, 0.012)), b: add(wrist, mul(side, 0.01)), ra: 0.007, rb: 0.006 }, { a: add(A.el, mul(side, -0.012)), b: add(wrist, mul(side, -0.008)), ra: 0.006, rb: 0.007 }],
    tendon: [mix3(A.el, wrist, 0.3), wrist],
  });
  return [...out, ...hp];
};
/** project an arm for the camera: its card + its drawable set */
const armDraw = (B: CamB, A: ArmG, tag: string, light: number, xray: number) => {
  const refD = len3(sub(SEAT_W, B.C));
  const parts = armParts(A, tag), pts: { P: V3; r: number }[] = [];
  for (const P of parts) { for (const c of P.caps) { pts.push({ P: c.a, r: c.ra }); pts.push({ P: c.b, r: c.rb }); } if (P.slab) for (const Q of [...P.slab.top, ...P.slab.bot]) pts.push({ P: Q, r: 0 }); }
  const J = projFor(B, pts, 0.015);
  const items = orderParts(projectParts(J, parts, B, A.Fr.n, refD));
  const H: HandDraw = { items, xray, light, key: "" };
  H.key = handKey(items, `${q(xray, 30)}|${q(light, 8)}`);
  let mid: V3 = [0, 0, 0]; for (const p of pts) mid = add(mid, mul(p.P, 1 / pts.length));
  return { J, H, parts, mid };
};
/** BEAN's head state per shot */
const beanHead = (id: number, f: number, lt: number, ph: number): HeadS => {
  const t = f / FPS, h = headDefaults(lt, ph), blink = blinkAt(t, 3);
  // (QA fix B22, GLOBAL) mouth swaps SNAP at the half-way point: a two-drawing cross-fade read as a moustache / a dark blob
  const mouthMix = (a: Mouth, b: Mouth, k: number) => { h.mouthB = undefined; h.mouthK = undefined; h.mouth = k < 0.5 ? a : b; };
  let noBlink = false;
  if (inHook(id)) {
    const D = deskAt(id, t);
    // the hook: a sly look to the lens + smirk; a glance at his hand on "fingers"; the wiggle: a pleased grin at it
    h.mouth = "smirk"; h.brow = [-4, 2]; h.asym = 6; h.look = [0.05, 0.05];
    const gl = pulse(f, 40, 5, 62, 6);
    if (gl > 0.01) h.look = [lerp(0.05, 0.75, gl), lerp(0.05, -0.2, gl)];
    const wg = pulse(f, 72, 5, 104, 5);
    if (wg > 0.01) { h.look = [lerp(h.look[0], 0.8, wg), lerp(h.look[1], -0.15, wg)]; mouthMix("smirk", "grin", wg); h.brow = [-8 * wg, -6 * wg]; }
    // his eyes go DOWN his arm to the forearm (104-112) ... the STARE (150+): eyes wide, a wobbly mouth, the GULP (180-189)
    // (QA fix B13) the forearm is BELOW + screen-RIGHT of his face in every 1-2 camera: the pupils go down-right
    if (D.lookArm > 0.01) { const k = D.lookArm; h.look = [lerp(h.look[0], 1.0, k), lerp(h.look[1], 0.75, k)]; h.top = Math.max(h.top, 0.15 * k); if (f < 150) mouthMix(f < 104 ? "grin" : "smirk", "ooh", k * (1 - D.stare)); }
    if (D.stare > 0.01) { h.bulge = 0.75 * D.stare; h.brow = [-14 * D.stare, -10 * D.stare]; h.asym = 0; h.top = 0; mouthMix("ooh", "wobble", D.stare); h.sweat = D.stare; noBlink = true; }
    if (D.gulp > 0.01) { mouthMix("wobble", "tight", D.gulp); h.bulge = Math.max(h.bulge, 0.9 * D.gulp); }
    if (f >= 196) { const k = sm((f - 196) / 6); h.look = [lerp(h.look[0], 0.75, k), lerp(h.look[1], 0.9, k)]; }
  }
  if (id === 6) {
    const Tr = trickAt(id, t);
    // "lay your hand flat": a confident look to the lens ("try it"), then he looks DOWN at his hand (540-548); the effort (606+)
    h.mouth = "smirk"; h.brow = [-4, 0]; h.asym = 8; h.look = [0.05, 0.1];
    if (Tr.lookDown > 0.01) { h.look = [lerp(0.05, 0.25, Tr.lookDown), lerp(0.1, 0.95, Tr.lookDown)]; h.top = 0.2 * Tr.lookDown; h.asym = 8 * (1 - Tr.lookDown); mouthMix("smirk", "tight", Tr.lookDown * 0.6); }
    if (Tr.others > 0.01) mouthMix("tight", "smirk", Tr.others);
    if (Tr.strain > 0.01) { const k = Tr.strain; mouthMix("tight", "grit", k); h.brow = [12 * k, -6 * k]; h.flush = 0.35 * k; h.top = Math.max(0.1, 0.35 * k); h.cross = 0; h.sweat = k > 0.7 ? 1 : 0; noBlink = true; }
  }
  if (id === 10) {
    const E = endAt(id, t);
    h.mouth = "smile"; h.look = [0.05, 0.05]; h.brow = [-6, -4];
    if (E.point > 0.01) { const up = E.point * (1 - sm((f - 920) / 6)); h.look = [lerp(0.05, 0.45, up), lerp(0.05, -0.85, up)]; mouthMix("smile", "grin", E.point); h.brow = [-12 * E.point, -8 * E.point]; }
    if (E.wink > 0.01) { h.wink = E.wink; mouthMix("grin", "grin", 1); h.asym = 6 * E.wink; noBlink = true; }
  }
  if (!noBlink) h.top = Math.max(h.top, blink);
  return h;
};

// ======================================================================================================================
// THE THEATRE CAST
// ======================================================================================================================
const pupState = (i: number, id: number, f: number, lt: number): PupS => {
  const t = f / FPS, P = pupAt(i, id, t), ph = Math.floor(f / 2) % 2, s: PupS = {
    i, light: lt, ph, lift: q(P.lift, 200), arms: q(P.arms, 20), tilt: q(P.tilt, 100), bow: q(P.bow, 20), fold: P.fold, strain: q(P.strain, 20), tremble: P.tremble,
    look: [0, 0.1], blink: 0, squint: 0, shrug: q(P.shrug, 20), mouth: "smile", blush: i === 4 ? 0.6 : 0, part: "all",
  };
  s.blink = blinkAt(t, 11 + i) > 0.5 ? 1 : 0;
  if (inTheatre(id) && id <= 4) {
    if (P.bow > 0.3) s.mouth = "grin";
    const d = stageAt(id, t).dance;
    if (d > 0.2) { s.mouth = Math.floor((f - 371) / 14 + i * 0.37) % 2 ? "grin" : "smile"; s.look = [0.2 * Math.sin(f * 0.2 + i), -0.2]; }
    // they glance up at the puppeteers + wave back (310-328)
    const w = pulse(f, 306, 6, 330, 6);
    if (w > 0.01) s.look = [0, -0.8 * w];
  }
  if (id === 5) {
    const S = stageAt(id, t);
    if (S.lookUp > 0.01) { s.look = [-0.3 * S.lookUp, -0.9 * S.lookUp]; s.mouth = "ooh"; }
    if (i === RING && P.spotFace > 0.01) { s.squint = 0.5 * P.spotFace; s.blink = (Math.floor(f / 3) % 4 === 0 && f > 478) ? 1 : 0; s.look = [-0.4, -0.9]; s.mouth = "ooh"; }
  }
  if (inKnot(id)) {
    const K = tiedAt(id, t);
    if (i === MIDDLE) { s.mouth = "sleep"; s.blink = 1; }
    else if (i === RING) {
      s.mouth = K.strain > 0.3 ? "grit" : "flat"; s.look = [0, -0.6];
      if (K.sign > 0.3) { s.mouth = "wobble"; s.look = [0, -0.9]; }
      if (K.tangle > 0.3) { s.mouth = "wobble"; s.look = [0.1, -0.2]; }
      if (K.shrug > 0.3) { s.mouth = "flat"; s.look = [0.5, 0]; }
    } else { s.look = [i < RING ? 0.6 : -0.6, -0.2]; s.mouth = K.tug > 0.5 ? "ooh" : "smile"; }
  }
  return s;
};
type PtrRig = { s: PtrS; K: Card; Kf: Card; G: P2; E: P2; wave: number; shield: number; sleep: number; i: number };
const ptrRig = (i: number, id: number, f: number, B: CamB, lt: number): PtrRig => {
  const t = f / FPS, C = crewAt(i, id, t), ph = Math.floor(f / 2) % 2;
  // (QA fix B15) the puppeteers' heads at 0.84x: side by side on the 0.5 m spacing, never a stacked collage
  const s: PtrS = { col: FG_PAL.crew[i], light: lt, ph, lid: blinkAt(t, 21 + i), face: { e: "calm" }, lean: 0, slump: 0, tilt: 0, red: 0, sweat: 0, bob: -10 * C.pull, brace: 0, hk: 0.84 };
  if (C.pull > 0.05) s.face = { e: inShow(id) && stageAt(id, t).dance < 0.05 ? "jolly" : "determined" };
  if (C.wave > 0.01) s.face = { e: "jolly" };
  if (C.spotUp > 0.01) { s.face = { e: "wince" }; s.tilt = -0.05 * C.spotUp; }
  if (C.strain > 0.01) {
    const K = tiedAt(id, t);
    s.face = { e: "strain" }; s.red = C.strain; s.sweat = C.strain; s.lean = -0.07 * C.strain - 0.07 * K.tug; s.brace = C.strain; s.bob = -6 * K.tug;
  }
  if (C.sleep > 0.01) { s.face = { e: "snore" }; s.slump = 0.75; s.tilt = -0.24; s.lid = 1; } // (QA-B fix A8) he slumps to the LEFT, clear of the ring puppeteer
  if (C.look > 0.01 && C.strain < 0.5) { s.face = { e: inKnot(id) && tiedAt(id, t).tangle > 0.5 ? "puzzled" : "curious", look: [0, 0.9] }; s.tilt = 0.06 * C.look; }
  const O = puppeteerAt(i, id, t), K: Card = cardOf(O, CREW_SC, B.C);
  const ctrl = ctrlAt(i, id, t), nK: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], dz = dot(sub(ctrl, K.O), nK);
  const Kf = nearer(K, B.C, dz);
  const E = worldU(Kf, ctrl, B.C);
  const Gw: V3 = C.sleep > 0.5 ? add(ctrl, [0, 0.02, -0.18]) : add(ctrl, [0, -0.13, -0.3]);
  const G = worldU(Kf, Gw, B.C);
  return { s, K, Kf, G, E, wave: C.wave, shield: C.spotUp, sleep: C.sleep, i };
};
/** draw a puppeteer's arms + bar (front card, the body card's units) */
const ptrArmsDraw = (p: Pen, r: PtrRig) => {
  const [shR0, shL0] = ptrShoulders(r.s), sU = (q: P2): P2 => [q[0], q[1] - STOOL_U], shR = sU(leanP(shR0, r.s.lean)), shL = sU(leanP(shL0, r.s.lean)), ph = r.s.ph;
  const olS = p.ol; p.ol = 5;
  const k = 1;
  // the bar first (the hands wrap it)
  controlBar(p, r.G, r.E, 1);
  // the R arm (screen-left): on the bar, or shielding his eyes (5)
  const gR: P2 = [r.G[0] - 16, r.G[1] + 4], gL: P2 = [r.G[0] + 16, r.G[1] - 4];
  if (r.shield > 0.01) {
    const tgt = mixP(gR, [CREW_HEAD[0] - 20, CREW_HEAD[1] - 70 - STOOL_U], r.shield), A = wristFor(shR, tgt, 1, k);
    arm2(p, shR, A.el, A.wr, r.shield > 0.5 ? "open" : "fist", r.shield > 0.5 ? 1.3 : 0, false, k);
  } else { const A = wristFor(shR, gR, 1, k); arm2(p, shR, A.el, A.wr, "fist", 0.4, false, k); }
  // the L arm (screen-right): on the bar, or WAVING down at the puppets (frame pairs)
  if (r.wave > 0.01) {
    // (QA fix B15) the wave stays BELOW the chin line (down at the puppets, over the rail): it never crosses a neighbour's face
    const tgt = mixP(gL, [445 + (ph ? 14 : -8), 600 - STOOL_U], r.wave), A = wristFor(shL, tgt, -1, k);
    arm2(p, shL, A.el, A.wr, r.wave > 0.5 ? "open" : "fist", r.wave > 0.5 ? (ph ? 0.35 : -0.15) : 0, true, k);
  } else { const A = wristFor(shL, gL, -1, k); arm2(p, shL, A.el, A.wr, "fist", -0.4, true, k); }
  p.ol = olS;
};

// ======================================================================================================================
// fx / lightfx / props helpers
// ======================================================================================================================
/** the head centre of a character at (id, t) (world) */
export const headAt = (id: number, t: number, who: Who = "bean", i = 0): V3 => {
  const f = F(t);
  switch (who) {
    case "puppeteer": { const r = crewAt(i, id, t); return at(puppeteerAt(i, id, t), 0, (975 - CREW_HEAD[1] + 10 * r.pull) * SU * CREW_SC + STOOL_H, 0.04); }
    case "helper": return at(HELPER_AT, 0, (975 - CREW_HEAD[1]) * SU * HELPER_SC, 0.04);
    case "stagehand": return at(stagehandAt(id, t), 0.02, (975 - CREW_HEAD[1] - 20) * SU * STAGEHAND_SC, 0.04);
    case "puppet": { const P = pupAt(i, id, t); return at(pupSoles(i, id, t), 0, PUP_H[i] * (0.66 - 0.3 * P.fold), 0.03); }
    default: { const B = camOf(id, f), K = bodyCard(B); return unitW(nearer(K, B.C, HEAD_DZ), headSrc(id, f)); }
  }
};
/** BEAN's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => { const f = F(t), B = camOf(id, f), K = bodyCard(B), H = headSrc(id, f); return unitW(nearer(K, B.C, HEAD_DZ), [H[0], H[1] + 0.47 * B_A]); };
/** BEAN's working (LEFT) arm geometry at (id, t) (world): the parts (for fx placement) */
const leftAt = (id: number, t: number) => { const f = F(t), B = camOf(id, f); return armParts(leftArm(id, f, bodyCard(B)), "L"); };
/** BEAN's hand (world): the palm centre of his left hand (1-2 raised, 6-7 flat, 10 the hand) */
export const handAt = (id: number, t: number): V3 => {
  if (!inDesk(id)) return at(DESK, ...HANDUP_L);
  if (id === 6 || id === 7) { const f = F(t), A = leftArm(id, f, bodyCard(camOf(id, f))); if (A.trick) return A.trick.Pc; } // (QA-B) the lamp pool + cone aim at the trick hand
  const P = leftAt(id, t).find((p) => p.slab);
  if (!P) return at(DESK, ...HANDUP_L);
  let s: V3 = [0, 0, 0]; for (const Q of P.slab!.top) s = add(s, Q); for (const Q of P.slab!.bot) s = add(s, Q);
  return mul(s, 1 / (2 * P.slab!.top.length));
};
/** BEAN's fingertip i (world: 0 thumb .. 4 little) at (id, t): the tip of the real 3D finger */
export const fingerTipAt = (id: number, t: number, i: number): V3 => {
  if (!inDesk(id)) return at(DESK, ...HANDUP_L);
  if (id === 6 || id === 7) { const f = F(t), B = camOf(id, f), A = leftArm(id, f, bodyCard(B)); if (A.trick) return trickTip(A.trick, i); }
  const P = leftAt(id, t).find((p) => p.id === `Lf${i}`);
  if (!P) return at(DESK, ...HANDUP_L);
  const c = P.caps[P.caps.length - 1], d = nrm(sub(c.b, c.a));
  return add(c.b, mul(d, c.rb));
};
/** (QA-B) the top of the trick hand above finger i's knuckle (world; 6-7): the guide arrows sit ABOVE the hand, never over a finger */
export const handTopAt = (id: number, t: number, i: number): V3 => {
  const f = F(t), B = camOf(id, f), A = leftArm(id, f, bodyCard(B));
  if (!A.trick) return fingerTipAt(id, t, i);
  return add(A.trick.knuck[Math.max(0, i - 1)], mul(A.trick.n, 0.012));
};
/** BEAN's rippling forearm centre (world; 1-2): THE IRIS centre */
export const forearmAt = (id: number, t: number): V3 => {
  if (!inHook(id)) return at(DESK, 0.43, 0.92, -1.31);
  const P = leftAt(id, t).find((p) => p.id === "Lfa");
  if (!P) return at(DESK, 0.43, 0.92, -1.31);
  return mix3(P.caps[0].a, P.caps[P.caps.length - 1].b, 0.5);
};
/** BEAN's hand SHADOW on the table (shots 6-7: a soft flat decal under the lamp): its centre + size + the projected capsules */
export const LAMP_LIGHT: V3 = at(DESK, -0.32, 1.12, -1.02);
export const handShadow = (id: number, t: number): { c: V3; w: number; h: number; caps: ShadowCap[] } | null => {
  if (id !== 6 && id !== 7) return null;
  const f = F(t), B = camOf(id, f), LA = leftArm(id, f, bodyCard(B)), parts = [...armParts(LA, "L")];
  const caps: Cap[] = LA.trick ? trickCaps(LA.trick) : [];
  for (const P of parts) { if (P.id.endsWith("up") || P.id.endsWith("sl")) continue; caps.push(...P.caps); if (P.slab) { const T = P.slab.bot; for (let k = 0; k < T.length; k += 2) caps.push({ a: T[k], b: T[(k + T.length / 2) % T.length], ra: 0.012, rb: 0.012 }); } }
  const S = shadowCaps(caps, LAMP_LIGHT, TABLE_Y);
  return { c: at(DESK, HAND_L[0] + 0.03, TABLE_Y + 0.004, HAND_L[2] - 0.1), w: 0.5, h: 0.6, caps: S };
};

// ======================================================================================================================
// THE STAGE
// ======================================================================================================================
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
const tierFor = (B: CamB, K: Card, cap = 2048): [number, number, number] => tierAt(B, K.S, unitW(K, [300, 500]), cap);
const zd = (zoom: number, src: P2, to: P2, fn: (p: Pen) => void) => (p: Pen) => { const g = p.g; g.save(); g.translate(to[0], to[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); fn(p); g.restore(); };

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = q(lightOf(cam), 8), f = F(t), ph = Math.floor(f / 2) % 2;
  const B = camOf(id, f);
  const put = (key: string, draw: (p: Pen) => void, K: Card, cap = 2048, size?: [number, number, number]) => {
    const pl: Place = { key, draw, x: K.O[0], y: K.O[1], z: K.O[2], scale: K.S, yaw: K.yaw, roll: K.roll ?? 0, size: size ?? tierFor(B, K, cap) };
    out.places.push(pl);
  };
  // ---------------- BEAN (the kitchen) ----------------
  if (inDesk(id)) {
    const K = bodyCard(B);
    put(`beanB|${q(lt, 8)}`, (p) => hSeat(p, lt, 0), K);
    // the head (or THE MEME head) on a sharper zoomed card nearer the lens
    const Kh = nearer(K, B.C, HEAD_DZ), src = headSrc(id, f);
    if (id === 7) {
      const M = memeAt(id, t), qk = M.quake * 3.5;
      const ss: StrainS = { light: lt, quake: M.quake, red: q(M.red, 20), vein: M.vein, sweat: M.sweat, bulge: M.bulge, look: [0.2, 0.85] };
      const to: P2 = [HTO[0] + qk, HTO[1] + (M.quake > 0 ? -1.5 : 1.5)];
      put(`beanM|${fkey(ss)}|${to[0]}|noshadow`, zd(HZ, src, to, (p) => fgStrain(p, ss, src)), zoomCard(Kh, HZ, src, to));
    } else {
      const h = beanHead(id, f, lt, ph);
      put(`beanH|${fkey(h)}|${fkey(src)}|noshadow`, zd(HZ, src, HTO, (p) => hHead(p, h, src)), zoomCard(Kh, HZ, src, HTO));
    }
    // the ARMS: real 3D limbs on their own cards (left = the hero hand)
    const xray = inHook(id) ? deskAt(id, t).xray : 0;
    for (const side of ["R", "L"] as const) {
      const A = side === "L" ? leftArm(id, f, K) : rightArm(id, f, K);
      const { J, H, mid } = armDraw(B, A, side, lt, side === "L" ? xray : 0);
      const Kc = cardOfProj(J);
      put(`beanArm${side}|${H.key}|noshadow`, (p) => drawHandSet(p, H), Kc, 2048, tierAt(B, J.S, mid));
      // (QA-B fix A1-A4) THE TRICK HAND card: in front of every hand point (+ the arm card), facing the lens
      if (A.trick) {
        const T = A.trick, pts = [...trickCaps(T).flatMap((c) => [c.a, c.b]), ...T.top];
        const nh = nrm([B.C[0] - T.Pc[0], 0, B.C[2] - T.Pc[2]]);
        let off = -1e9; for (const P of pts) off = Math.max(off, dot(sub(P, T.Pc), nh));
        const S = 0.2, Kt0 = cardOf(at(DESK, 0, 0, 0), S, B.C), Kt: Card = { ...Kt0, O: [T.Pc[0] + nh[0] * (off + 0.02), TABLE_Y - 0.03, T.Pc[2] + nh[2] * (off + 0.02)], yaw: Math.atan2(nh[0], nh[2]) };
        const R = { T, K: Kt, C: B.C, F: B.F };
        put(`beanTrick|${trickKey(R)}|noshadow`, (p) => drawTrickHand(p, R), Kt, 2048, tierAt(B, S, T.Pc));
      }
    }
  }
  // ---------------- the theatre ----------------
  if (inTheatre(id)) {
    // THE FIVE FINGER PUPPETS
    for (let i = 0; i < N_FINGERS; i++) {
      const s = pupState(i, id, f, lt), O = pupSoles(i, id, t), S = PUP_H[i] / (PUP_UH * SU), K: Card = cardOf(O, S, B.C);
      put(`pup${i}|${fkey(s)}`, (p) => drawPuppet(p, s), K, 1280);
      // the RING puppet's face + arms over the TANGLE (a front card: exact homothety nearer the lens)
      if (i === RING && inKnot(id) && tiedAt(id, t).tangle > 0.02) {
        const sf: PupS = { ...s, part: "front" };
        put(`pupF${i}|${fkey(sf)}|noshadow`, (p) => drawPuppet(p, sf), nearer(K, B.C, 0.36), 1280);
      }
    }
    // THE FIVE PUPPETEERS (bodies behind the rail + arms/bars on the front card at the bar's depth)
    for (let i = 0; i < N_FINGERS; i++) {
      const r = ptrRig(i, id, f, B, lt);
      put(`ptr${i}|${fkey(r.s)}`, (p) => { stool(p, lt); up((pp) => ptrBody(pp, r.s))(p); }, r.K, 1280);
      const ak = `${fkey(r.s)}|${q(r.G[0], 2)},${q(r.G[1], 2)}|${q(r.E[0], 2)},${q(r.E[1], 2)}|${q(r.wave, 10)}|${q(r.shield, 10)}`;
      put(`ptrA${i}|${ak}|noshadow`, (p) => ptrArmsDraw(p, r), r.Kf, 1280);
    }
    // THE PALM HELPER (3-4): his hand ON the short string (projected), the tug + a little wave
    if (id <= 4) {
      const C = crewAt(4, id, t), K = cardOf(HELPER_AT, HELPER_SC, B.C), hs = palmString(id, t)[0], hp = worldU(K, hs, B.C);
      const s: PtrS = { col: "#ff6a9a", light: lt, ph, lid: blinkAt(t, 31), face: { e: C.pullP > 0.2 ? "determined" : "jolly" }, lean: -0.04 * C.pullP, slump: 0, tilt: 0, red: 0, sweat: 0, bob: 0, brace: 0 };
      const wave = pulse(f, 334, 5, 352, 6);
      put(`helper|${fkey(s)}|${q(hp[0], 2)},${q(hp[1], 2)}|${q(wave, 10)}`, (p) => {
        ptrBody(p, s);
        const [shR0, shL0] = ptrShoulders(s), shR = leanP(shR0, s.lean), shL = leanP(shL0, s.lean);
        const A = wristFor(shR, hp, 1); arm2(p, shR, A.el, A.wr, "fist", 0.3, false);
        const tgt = mixP([404, 792], [470 + (ph ? 14 : -8), 470], wave), A2 = wristFor(shL, tgt, -1);
        arm2(p, shL, A2.el, A2.wr, wave > 0.5 ? "open" : "rest", wave > 0.5 ? (ph ? 0.3 : -0.15) : -0.25, true);
      }, K, 1280);
    }
    // THE STAGEHAND (side-on, both hands ON the lever grip)
    {
      const O = stagehandAt(id, t), K: Card = { O, S: STAGEHAND_SC, yaw: 0 };
      const S5 = stageAt(id, t), lev = id === 5 ? S5.lever : inKnot(id) ? 1 : 0;
      const grip = worldU(K, leverGrip(id, t), B.C);
      // lean: forward reaching up (459-462), the haul back (462-469), braced back after; at rest (3-4, 8-9) upright
      const lean = id === 5 ? lerp(0.28, -0.08, sm((f - 461) / 9)) + 0.04 * Math.sin(Math.PI * clamp01((f - 469) / 6)) : 0;
      const walk = 0;
      const hs: HandSideS = { light: lt, ph, lid: blinkAt(t, 41), lean: q(lean, 100), grip: [q(grip[0], 2), q(grip[1], 2)], walk, step: Math.floor((f - 462) / 2) % 2, effort: id === 5 ? q(pulse(f, 459, 2, 476, 8), 10) : 0, phew: id === 5 ? q(sm((f - 478) / 6), 10) : 0 };
      if (id === 5 || lev > 0) {
        put(`stageB|${fkey(hs)}`, (p) => handSide(p, hs, "body"), K, 2048);
        put(`stageF|${fkey(hs)}|noshadow`, (p) => handSide(p, hs, "fists"), nearer(K, B.C, 0.4), 2048);
      }
    }
  }
  void lazySign; void ctrlAt; void TABLE_Y; void ELBOW_L; void HANDUP_L;
  return out;
};
void FIST_POSE; void glide;
