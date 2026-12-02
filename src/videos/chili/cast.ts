// OWNER: agent c (cast + fx). Every CHARACTER card for "Fake Fire" (Canvas2D cards, ink outlines). All pure functions of (id, t)
// keyed off story.ts state (hookAt, tongueAt, hqAt, memeAt, reactAt, beanJAt, birdAt, motherAt). Expressions land 0-3 frames
// before their word; mouths CROSS-FADE (2 frames, the outgoing one fading first), lids / brows / pupils / arms are continuous
// numbers (no snaps) EXCEPT the designed steps (the hard cuts, the chili's bite at 70 under the chomp burst).
//   BEAN (cast_chili.ts): a BODY card + a sharper HEAD card 3.5 cm in front + a FRONT card 7.5 cm in front (the arm that crosses
//     his face: the CHOMP, the SIP; in front of fx's MOUTHPORT card too) + in shot 4 THE MEME head card (1.3x). Keys start
//     "bean" (world.ts never near-culls them: portal 1 pushes into his mouth). His OPEN MOUTH (the AAH, 74-) is portal 1's out
//     face: centred EXACTLY on MOUTHPORT_AT(1) (story MOUTHP_L), MOUTH_D wide (fx_port drawMouthFace; self-checked below); from
//     68 no blink / tilt / move, and the chili hand is off the mouth by 74.
//   THE THERMOMETER (cast_thermo.ts), THE RUNAWAY NOSE (cast_chili cNose: its own card), THE BURGLAR (cast_burglar.ts), THE
//   OFFICER (cast_officer.ts: a body card + the slam arm on a FRONT card in front of the FIRE button, shifted so it never
//   clips), THE BIRD (cast_bird.ts), THE MOTHER PEPPER (cast_mother.ts: a body card + her leaf arms on a FRONT card at the
//   sign stake's plane).
// NO character card receives sun shadows (world.ts).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  STREET, MOUTH, HQ, JUNGLE, V3, FPS, SHOTS, camAt, BEAN_L, HEADP_L, MOUTHP_L, MOUTH_D, EYEP_L, THERMO_L, READ_L, BURGLAR_L, OFFICER_L, BEANJ_L, beanJL, MOTHER_L, BACK_DX, TEMP_C,
  FIRE_L, FIRE_Y, PERCH_L, SIGN_L, SIGN_Y, SIGN_TIP, PICKS, GULPS, PEPPER_L,
  hookAt, tongueAt, hqAt, memeAt, reactAt, beanJAt, birdAt, motherAt, inJungle, smooth, keys,
} from "./story";
import { LOCK_AT } from "./body";
import { POSES, Pose, mixPose, mixPoseArc, jitter, cBody, cFront, cHead, cMeme, cNose, CBodyS, CHeadS, CMouth, MemeS, Held, headDefaults, setAah, AAH, C_HEAD, EYE_X, EYE_Y, IRIS_N, MEME_MOUTH, MEME_EAR, MEME_HEAD } from "./cast_chili";
import { drawThermo, ThermoS } from "./cast_thermo";
import { drawBurglar, BurglarS, B_X0 } from "./cast_burglar";
import { drawOfficer, OfS, OfArm, ofWrist, OF_SR, OF_SL, OF_HEAD } from "./cast_officer";
import { drawBird, BirdS } from "./cast_bird";
import { drawMother, MotherS, M_FACE } from "./cast_mother";
import { P2, Expr } from "./cast_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const mix2 = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const mix3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const pulse = (f: number, f0: number, up: number, hold: number, down: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, down));
/** eased piecewise paths through [frame, point] keys */
const path3 = (f: number, K: [number, V3][]): V3 => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mix3(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
const path2 = (f: number, K: [number, P2][]): P2 => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mix2(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
/** a mouth timeline: [frame, mouth] keys; each change is a 2-frame cross-fade, the outgoing mouth fading first (no double mouth) */
const mouthTL = (f: number, K: [number, CMouth][], d = 2): { mouth: CMouth; mouthB?: CMouth; mouthK?: number } => {
  let i = 0;
  while (i < K.length - 1 && f >= K[i + 1][0]) i++;
  if (i > 0 && f < K[i][0] + d) return { mouth: K[i - 1][1], mouthB: K[i][1], mouthK: q(smooth((f - K[i][0] + 1) / (d + 1)), 8) };
  return { mouth: K[i][1] };
};

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (standing, facing +z): soles == beanAt(id, t): STREET + BEAN_L (shots 1, 4, 5), JUNGLE + BEANJ_L (shots 6-8; + the
 *  back-away BACK_DX * beanJAt.back at the end). His OPEN MOUTH (shot 1, hookAt.aah) is portal 1's out face: the mouth centre
 *  == MOUTHPORT_AT(1) (story MOUTHP_L), MOUTH_D = its width (fx_port drawMouthFace); from 68 his head never tilts or moves and
 *  no hand / chili crosses the mouth after 74; fx lays the crisp MOUTHPORT card (the same picture) over it. */
export const BEAN_SC = 0.95;
export const BEAN_AT: V3 = at(STREET, ...BEAN_L);
export const beanAt = (id: number, t: number): V3 => (inJungle(id) ? ((J) => at(JUNGLE, J[0] + BACK_DX * beanJAt(id, t).back, J[1], J[2]))(beanJL(F(t))) : at(STREET, ...BEAN_L));
/** BEAN's open mouth centre (world): portal 1's out face (shot 1) */
export const MOUTHPORT_AT = (_id: number): V3 => at(STREET, ...MOUTHP_L);
const BU = SU * BEAN_SC;
const HEAD_S = 0.5, HEAD_CY = 640, FRONT_S = 0.75, FRONT_CY = 490, MEME_S = 0.75;
/** the open AAH mouth in shot 1 (0..1: 1 = exactly MOUTH_D wide on MOUTHP_L): fx's MOUTHPORT card draws the same state */
export const aahAt = (id: number, t: number) => (id === 1 ? hookAt(id, t).aah : 0);
/** the mouth (world): shot 1 = the portal mouth; shot 4 = the MEME's roaring mouth = THE FLAMETHROWER's ORIGIN */
export const mouthAt = (id: number, t: number): V3 => {
  const b = beanAt(id, t);
  if (id === 4) return [b[0] + (MEME_MOUTH[0] - 300) * BU, b[1] + (975 - MEME_MOUTH[1]) * BU, b[2] + 0.05];
  return [b[0] + MOUTHP_L[0] - BEAN_L[0], b[1] + MOUTHP_L[1] - BEAN_L[1], b[2] + MOUTHP_L[2] - BEAN_L[2]];
};
/** the meme's ear vents (world; sd -1 screen-left, +1 screen-right): the ear STEAM jets start here */
export const earAt = (id: number, t: number, sd: number): V3 => { const b = beanAt(id, t), e = MEME_EAR(sd); return [b[0] + (e[0] - 300) * BU, b[1] + (975 - e[1]) * BU, b[2] + 0.05]; };
/** BEAN's eye centres (world; sd -1 screen-left, +1 screen-right): the tear fountains start here */
export const eyeAt = (id: number, t: number, sd: number): V3 => { const h = headAt(id, t); return [h[0] + sd * EYE_X * BU, h[1] - EYE_Y * BU, h[2] + 0.03]; };
/** THE THERMOMETER (shots 1, 4, 5): base on the cobbles at THERMO_L, 1.6 m tall; its "21°C" badge centred on story READ_L */
export const THERMO_SC = 0.82;
export const THERMO_AT: V3 = at(STREET, ...THERMO_L);
const TU = SU * THERMO_SC;
/** THE BURGLAR (shot 2): soles at burglarAt (tiptoes in from screen-left on tongueAt.sneak to BURGLAR_L, kneels at the padlock,
 *  picks it; after the CLICK he moonwalks back out, grinning, 194-216) */
export const BURGLAR_SC = 0.6;
const GU = SU * BURGLAR_SC;
export const burglarAt = (id: number, t: number): V3 => {
  const k = tongueAt(id, t).sneak, back = id === 2 ? rmp(F(t), 194, 22) : 0;
  return at(MOUTH, BURGLAR_L[0] - 1.15 * (1 - k) - 0.7 * back, BURGLAR_L[1], BURGLAR_L[2] + 0.3 * (1 - k) + 0.1 * back);
};
/** THE OFFICER (shot 3): soles at OFFICER_L facing +z; his screen-right palm lands ON props FIRE_AT (the cap top) on hqAt.press */
export const OFFICER_SC = 1.3;
export const OFFICER_AT: V3 = at(HQ, ...OFFICER_L);
const OU = SU * OFFICER_SC;
/** THE BIRD (shots 6-8): a round cartoon songbird ~0.4 m tall; its FEET at story birdAt(id, t).pos (+ a little sidestep along
 *  the perch toward each pepper, <= 8 cm) */
export const BIRD_SC = 0.52;   // (qa B7) bigger: the gulps + the candy read at phone size
const RU = SU * BIRD_SC;
/** THE MOTHER PEPPER (shots 6-8): a big glossy red pepper on the bush front, her face centre at MOTHER_L */
export const MOTHER_SC = 0.8;   // (qa B16) bigger: her smug face + the nod read
export const MOTHER_AT: V3 = at(JUNGLE, ...MOTHER_L);
const MU = SU * MOTHER_SC;

/** the head centre of a character at (id, t) (fx / lightfx): "bean" | "thermo" | "burglar" | "officer" | "bird" | "mother" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "thermo") return at(THERMO_AT, 0, (975 - 714) * TU, 0.05);
  if (who === "burglar") { const b = burglarAt(id, t), k = tongueAt(id, t).kneel; return at(b, 0.1, 0.62 - 0.16 * k, 0.02); }
  if (who === "officer") return at(OFFICER_AT, 0, (975 - OF_HEAD[1]) * OU, 0.02);
  if (who === "bird") { const O = birdFrame(id, t).O; return at(O, 0, (975 - 640) * RU, 0.02); }
  if (who === "mother") return MOTHER_AT;
  const b = beanAt(id, t);
  if (id === 4) return [b[0], b[1] + (975 - MEME_HEAD[1]) * BU, b[2] + 0.035];
  return [b[0] + (HEADP_L[0] - BEAN_L[0]), b[1] + (HEADP_L[1] - BEAN_L[1]), b[2] + (HEADP_L[2] - BEAN_L[2])];
};
/** a hand point for fx / props: "bean" (the chili / the milk glass hand), "officer" (the slam palm), "burglar" (the lockpick) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "officer") return [HQ[0] + FIRE_L[0], FIRE_Y, HQ[2] + FIRE_L[2]];
  if (who === "burglar") return [LOCK_AT[0], LOCK_AT[1] - 0.025, LOCK_AT[2] + 0.06];
  const b = beanAt(id, t), Bf = beanFrame(id, t, 0), gp = inJungle(id) ? Bf.body.pose.R.gp : Bf.body.pose.L.gp;
  return [b[0] + (gp[0] - 300) * BU, b[1] + (975 - gp[1]) * BU, b[2] + 0.08];
};
/** the runaway nose's ball centre (world) in shot 5 (null when it is not its own card) */
export const noseAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const R = reactAt(id, t), f = F(t);
  if (R.legs <= 0.001 || f >= 452) return null;
  const h = headAt(id, t), n0: V3 = [h[0], h[1] - 0.17 * 114 * BU, h[2] + 0.025];
  // the scamper: off the face, down his chest + tummy, a leap to the cobbles, then a dash off screen-right past the
  // thermometer's feet (in front of it); little hop arcs on frame pairs
  const P = path3(f, [[425, n0], [429, [0.07, 1.02, 0.12]], [432, [0.11, 0.8, 0.14]], [435, [0.2, 0.46, 0.22]], [438, [0.27, 0.06, 0.34]], [452, [1.15, 0.06, 0.36]]]);
  const hop = f >= 425 ? (Math.floor(f / 2) % 2 ? 0.035 : 0) * (f >= 438 ? 1 : 0.5) : 0;
  return [P[0], P[1] + hop, P[2]];
};

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.2, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** map a drawing made in another card's units (unit k0 m, origin A0) onto this card (scale S, origin O) */
const view = (k0: number, A0: V3, S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = k0 / s1, X0 = 300 + (A0[0] - O[0]) / s1, Y0 = 975 - (A0[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
/** world point -> design units of a card at origin O, scale S */
const toUnits = (P: V3, O: V3, S: number): P2 => [300 + (P[0] - O[0]) / (SU * S), 975 - (P[1] - O[1]) / (SU * S)];
/** the point where the ray camera -> P meets the plane z = zPlane (a thing drawn there covers P from the lens) */
const onPlane = (cam: CamInfo, P: V3, zPlane: number): V3 => {
  const c: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], dz = P[2] - c[2];
  if (Math.abs(dz) < 1e-6) return P;
  const u = (zPlane - c[2]) / dz;
  return [c[0] + (P[0] - c[0]) * u, c[1] + (P[1] - c[1]) * u, zPlane];
};
/** the FRONT projection of a card (origin O, scale S) onto the plane z = zF (exact: a central projection between parallel planes:
 *  a drawing in the card's own units drawn on the projected card covers the very same pixels) */
const project = (cam: CamInfo, O: V3, S: number, zF: number): { O: V3; S: number } | null => {
  const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  if (C[2] - O[2] < 0.3 || C[2] - zF < 0.25) return null;
  const k = (zF - C[2]) / (O[2] - C[2]);
  return { O: [C[0] + (O[0] - C[0]) * k, C[1] + (O[1] - C[1]) * k, zF], S: S * k };
};

// ---------------- BEAN ----------------
type BeanFrame = { body: CBodyS; head: CHeadS; front: boolean; meme?: MemeS };
const P0 = POSES;
const chili = (rot: number, bite: number): Held => ({ kind: "chili", rot, bite });
const glassH = (tilt: number, level: number, slosh: number): Held => ({ kind: "glass", tilt, level, slosh });
const beanFrame = (id: number, t: number, lt: number): BeanFrame => {
  const f = F(t), ph = Math.floor(f / 2) % 2;
  const head = headDefaults(lt, ph);
  const body: CBodyS = { pose: P0.stand, light: lt, ph, frontR: false, frontL: false, walk: 0, step: Math.floor(f / 2) % 4, lean: 0, soot: 0, squash: 0 };
  const blink = (i: number) => q(lidAt(t, i), 2);
  if (id === 1) {
    const H = hookAt(id, t);
    // ---- arms: the proud HOLD -> "fine then" shrug -> the CHOMP (the chili to his mouth) -> the hand drops to his side ----
    const fine = pulse(f, 51, 4, 3, 4), toM = rmp(f, 59, 7), away = rmp(f, 70, 6);
    let P: Pose = mixPose(P0.hold, P0.fine, fine);
    P = mixPose(P, P0.bite, toM); P = mixPose(P, P0.drop, away);
    body.pose = P;
    const rot = lerp(lerp(Math.PI + 0.1, Math.PI / 2 + 0.05, toM), 0.12, away);
    body.heldL = chili(rot, H.bitten);
    body.frontL = f >= 59 && f < 75;
    // ---- face: proud smirk -> a skeptical side-eye at the thermometer -> "fine" -> the CHOMP -> chew -> "AAH... wait" ----
    head.top = (0.22 + 0.08 * rmp(f, 44, 4) + 0.12 * fine) * (1 - rmp(f, 57, 4));
    const bw = keys(f, [[0, -6, -9], [44, -6, -9], [49, -8, -4], [53, -12, -2], [57, -12, -2], [61, -4, -2]]);
    head.brow = [bw[0], bw[1]];
    head.asym = 9 * rmp(f, 44, 5) * (1 - rmp(f, 52, 5));
    head.look = f >= 44 && f < 60 ? [0.85 * rmp(f, 44, 4) * (1 - rmp(f, 54, 5)), 0] : [0, 0];
    Object.assign(head, mouthTL(f, [[0, "smirk"], [45, "flat"], [52, "meh"], [61, "ooh"], [66, "chomp"], [71, "chew"]]));
    // the chomp: eyes squeezed, cheeks puffed (65-73)
    const ch = pulse(f, 65, 2, 5, 3);
    head.cheeks = pulse(f, 65, 2, 3, 2); head.top = Math.max(head.top, 0.75 * ch); head.bot = 0.35 * ch;
    // AAH (74-80: the mouth hangs open to exactly MOUTH_D; the nose scrunches up out of its way); eyes wide, brows up: "...wait"
    head.aah = H.aah; head.noseLift = H.aah;
    head.R = IRIS_N * (1 - 0.12 * H.aah); head.brow = [lerp(head.brow[0], -16, H.aah), lerp(head.brow[1], -12, H.aah)];
    head.bulge = 0.35 * H.aah;
    if (f < 44) head.top = Math.max(head.top, blink(3));
  } else if (id === 4) {
    const M = memeAt(id, t);
    body.pose = jitter(P0.meme, M.buzz, 6); body.soot = 0.6;
    return { body, head, front: false, meme: { light: lt, buzz: M.buzz, fire: M.fire } };
  } else if (id === 5) {
    const R = reactAt(id, t), shake = ph ? 1 : -1;
    body.soot = 1; head.singe = 1;
    // arms: stiff (the sprinkler) -> fists shaking (the bawl) -> "eek" hands up (the nose) -> palms-up "huh?" -> limp deadpan
    const kC = rmp(f, 372, 5), kN = rmp(f, 410, 5), kH = rmp(f, 432, 6), kD = rmp(f, 453, 11);   // (qa) the drop: 11 frames on an arc
    let P: Pose = jitter(P0.stiff, ph, 3 * R.sweat);
    P = mixPose(P, jitter(P0.bawl, ph, 5), kC); P = mixPose(P, P0.eek, kN); P = mixPose(P, P0.huh, kH); P = mixPoseArc(P, P0.limp, kD);
    body.pose = P;
    Object.assign(head, mouthTL(f, [[334, "wobble"], [374, "wail"], [411, "ooh"], [436, "squiggle"], [456, "flat"]]));
    const sw = 1 - kC, cr = kC * (1 - kN);
    head.top = 0.5 * sw + 0.86 * cr; head.bot = 0.32 * sw + 0.55 * cr;
    head.brow = [lerp(lerp(-14, -18, kC), -20, kN), lerp(lerp(8, 10, kC), -14, kN)];
    head.flush = 0.45 * sw + 0.7 * cr; head.sweat = sw;
    head.tilt = 0.02 * shake * cr;
    // the nose: cross-eyed at it (411-425); it is its own card from R.legs on; the eyes follow it off; then deadpan
    head.cross = kN * (1 - rmp(f, 425, 4));
    head.nose = R.legs > 0.001 ? 0 : 1;
    const nz = noseAt(id, t), hc = headAt(id, t);
    if (nz && f >= 425) head.look = [Math.max(-0.8, Math.min(0.8, (nz[0] - hc[0]) * 3)), Math.max(-0.5, Math.min(0.6, (hc[1] - nz[1]) * 1.5))];
    if (f >= 452) head.look = [lerp(0.8, 0, rmp(f, 452, 6)), lerp(0.6, 0, rmp(f, 452, 6))];
    head.asym = 10 * kH * (1 - kD);
    head.top = Math.max(head.top, 0.46 * kD); head.brow = [lerp(head.brow[0], 3, kD), lerp(head.brow[1], 3, kD)];
    if (f > 440) head.top = Math.max(head.top, blink(5));
  } else if (inJungle(id)) {
    const J = beanJAt(id, t), B = birdAt(id, t);
    head.bandaid = 1;
    // ---- arms: the milk glass (sip) -> horror (the glass trembling, a hand to his cheek) -> the sneaky REACH -> BONK -> daze ----
    // (qa B3) the bonk flinch over 4 frames (940-944), the reach fading under it (no hard cut), every blend on an ARC
    const hor = J.horror, bonk = rmp(f, 940, 4) * (1 - rmp(f, 948, 8));
    let P: Pose = mixPoseArc(P0.glass, P0.sip, J.sip, 0.5);   // (qa) on an arc: the glass stays IN the hand, up in front of his chest
    // (qa B1) the horror arms do NOT jitter (that flipped the glass arm every frame pair): only the glass trembles (heldR)
    P = mixPoseArc(P, P0.horror, hor, 0.5);
    P = mixPoseArc(P, P0.reach, J.reach);
    P = mixPoseArc(P, P0.bonk, bonk, 0.5); P = mixPoseArc(P, P0.daze, rmp(f, 946, 6), 0.5);
    body.pose = P;
    body.frontR = J.sip > 0.04;
    body.frontL = hor > 0.5;   // (qa B4) the cheek palm sits over his head card
    const slosh = hor > 0.05 ? (ph ? 1 : 0.4) * hor : bonk > 0.05 ? bonk : 0;
    body.heldR = glassH(lerp(0.12, 1.0, J.sip) + 0.08 * (ph ? 1 : -1) * hor, lerp(0.82, 0.62, rmp(f, 515, 25)), slosh);
    body.lean = 0.1 * J.reach - 0.05 * bonk + 0.04 * Math.sin((f - 944) * 0.3) * J.daze;
    body.squash = J.bonk;
    body.walk = J.back > 0.001 && J.back < 0.999 ? 1 : 0;
    // ---- face ----
    const watch = B.mode === "perch" || (f >= 520 && f < 700);
    Object.assign(head, mouthTL(f, [[497, "flat"], [506, "sip"], [538, "flat"], [586, "ooh"], [600, "drop"], [690, "wobble"], [784, "flat"], [848, "ooh"], [868, "wobble"], [925, "grin"], [940, "squish"], [946, "goofy"]]));
    const sipK = smooth((J.sip - 0.3) / 0.4);
    head.top = Math.max(0.45 * (1 - rmp(f, 545, 8)) * (1 - hor), 0.53 * sipK); head.bot = 0.5 * sipK;
    head.brow = f < 586 ? [-10, 8] : [lerp(-8, -16, hor), lerp(6, 10, hor)];
    head.milk = rmp(f, 534, 6);
    head.bulge = hor;
    if (watch) head.look = [0.75, -0.25];
    if (f >= 784) head.look = path2(f, [[784, [0.7, 0.1]], [846, [0.7, 0.1]], [852, [0.45, -0.95]], [920, [0.45, -0.95]], [926, [0.95, 0.35]], [938, [0.95, 0.35]], [942, [0, 0]]]);
    head.flush = J.read * (1 - rmp(f, 926, 6));
    head.sweat = hor;
    if (f >= 784) head.brow = f < 846 ? [-10, 8] : f < 925 ? [-16, -4] : [10, 2];
    if (f >= 922 && f < 942) { const sl = rmp(f, 922, 4) * (1 - rmp(f, 939, 2)); head.top = Math.max(head.top, 0.35 * sl); head.bot = 0.15 * sl; }
    head.squash = J.bonk; head.bump = rmp(f, 941, 8); head.spiral = f >= 941 ? 1 : 0;
    head.tilt = 0.08 * Math.sin((f - 944) * 0.25) * J.daze;
    if (J.sip < 0.3 && f < 925 && hor < 0.05) head.top = Math.max(head.top, blink(7));
  }
  return { body, head, front: body.frontR || body.frontL };
};

// ---------------- THE THERMOMETER ----------------
const thermoFrame = (id: number, t: number, lt: number): ThermoS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, H = hookAt(id, t), M = memeAt(id, t), R = reactAt(id, t);
  const settle = id === 1 ? H.settle : 1;
  const c = TEMP_C + (1 - settle) * 7 * Math.sin(f * 0.55) * (id === 1 ? 1 : 0);
  const badge: P2 = [300 + (READ_L[0] - THERMO_L[0]) / TU, 975 - (READ_L[1] - THERMO_L[1]) / TU];
  const ping = id === 1 ? H.ping : id === 4 ? pulse(f, 284, 3, 3, 4) : 0;
  const shrug = Math.max(H.shrug, R.shrug);
  // half-lidded deadpan; the meme's one slow blink (304-312); natural slow blinks elsewhere (4-frame)
  const lid = Math.max(0.42, id === 4 ? M.blink : q(lidAt(t, 17), 2));
  return { light: lt, ph, c, badge, badgeR: 54, shows: TEMP_C, ping, shrug, lid, tea: id === 4 ? 1 : 0 };
};

// ---------------- THE BURGLAR ----------------
const burglarFrame = (id: number, t: number, lt: number, cam: CamInfo): { s: BurglarS; O: V3 } => {
  const f = F(t), T = tongueAt(id, t), soles = burglarAt(id, t);
  const O: V3 = [soles[0] + (300 - B_X0) * GU, soles[1], soles[2]];
  const key = toUnits(onPlane(cam, [LOCK_AT[0], LOCK_AT[1] - 0.025, LOCK_AT[2]], O[2]), O, BURGLAR_SC);
  const walking = f < 194 ? 1 - rmp(f, 163, 4) : rmp(f, 194, 3);
  const s: BurglarS = {
    light: lt, ph: Math.floor(f / 2) % 2, walk: walking, step: Math.floor(f / 3) % 2, kneel: T.kneel * (1 - rmp(f, 192, 5)), key,
    pick: rmp(f, 172, 4) * (1 - rmp(f, 189, 4)), jig: T.jig, pop: pulse(f, 187, 1, 4, 3), grin: T.grin, back: rmp(f, 194, 2),
  };
  return { s, O };
};

// ---------------- THE OFFICER ----------------
const ofExpr = (f: number): { e: Expr; lid: number } => {
  const K: [number, Expr][] = [[0, "deadpan"], [220, "pop"], [235, "scream"]];
  let e = K[0][1], lid = 0;
  for (let i = 0; i < K.length; i++) { if (f >= K[i][0]) e = K[i][1]; if (i > 0) { const d = f - K[i][0]; if (d >= -2 && d <= 1) lid = Math.max(lid, [0.5, 1, 1, 0.5][d + 2]); } }
  return { e, lid };
};
const officerFrame = (id: number, t: number, lt: number, cam: CamInfo, Pj: { O: V3; S: number } | null, zF: number): OfS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, H = hqAt(id, t), O = OFFICER_AT;
  const see = H.see, scr = H.scream;
  // the screen-left arm: the MUG at his chest -> it jumps on the jolt (coffee splash) -> flung up on the scream
  // (qa) AUTHORED elbows (no IK: a palm target near the shoulder flipped the elbow up past his cap = a handless sleeve): the
  // elbow stays out at his side; on the scream the mug is FLUNG up + out, well clear of his face, coffee spilling
  const shR = 22 * pulse(f, 220, 2, 3, 6) + 26 * scr;
  const mugRest: P2 = [252, 640], mugJolt: P2 = [246, 604], mugUp: P2 = [124, 414];
  const mp = mix2(mix2(mugRest, mugJolt, see * (1 - scr)), mugUp, scr);
  const elR0 = mix2(mix2([133, 594], [138, 584], see * (1 - scr)), [138, 524], scr), elR: P2 = [elR0[0], elR0[1] - 0.6 * shR];
  const fd = Math.hypot(mp[0] - elR[0], mp[1] - elR[1]) || 1, OFP = 34;
  const wrR: P2 = [mp[0] - ((mp[0] - elR[0]) / fd) * OFP, mp[1] - ((mp[1] - elR[1]) / fd) * OFP];
  const R: OfArm = { el: elR, wr: wrR, hand: "grip", ex: 0.3, mug: { tilt: -0.55 * scr + (ph ? 0.06 : -0.06) * scr, slosh: pulse(f, 220, 2, 3, 5) + pulse(f, 236, 2, 8, 6) } };
  // the screen-right arm: THE SLAM. palm targets (world) -> card units (projected from the lens onto the front plane)
  const cap: V3 = [HQ[0] + FIRE_L[0], FIRE_Y + 0.01 - 0.04 * H.press, HQ[2] + FIRE_L[2] + 0.02];
  const raised: V3 = [cap[0] - 0.08, FIRE_Y + 0.5, cap[2]];
  const U = (P: V3) => (Pj ? toUnits(onPlane(cam, P, zF), Pj.O, Pj.S) : toUnits(onPlane(cam, P, O[2]), O, OFFICER_SC));
  const restL: P2 = [356, 700];
  let palm: P2 = restL, hand: OfArm["hand"] = "rest";
  if (f >= 230) {
    palm = path2(f, [[230, restL], [237, U(raised)], [241, U(cap)], [246, U(cap)], [252, U([cap[0] - 0.02, cap[1] + 0.12, cap[2]])]]);
    hand = f >= 236 ? "open" : "rest";
  } else if (f >= 220) palm = mix2(restL, [366, 640], pulse(f, 220, 3, 4, 4));
  const L: OfArm = { ...ofWrist([OF_SL[0], OF_SL[1]], palm, 1), hand, ex: f >= 238 ? 0.25 : -0.2, front: f >= 232 && Pj !== null };
  const X = ofExpr(f);
  return {
    R, L, face: { e: X.e, look: X.e === "scream" ? [0, 0] : [0, -0.9], shake: ph, k: 1 }, lid: Math.max(f < 218 ? q(lidAt(t, 11), 2) : 0, X.lid),
    light: lt, ph, sh: shR, tilt: (ph ? 0.03 : -0.03) * scr, capUp: pulse(f, 220, 2, 2, 5) + 0.7 * scr, askew: 0.18 * scr, sweat: Math.max(see * 0.6, scr), yell: scr,
  };
};

// ---------------- THE BIRD ----------------
const PEP_LEN = 0.11;
/** the bird's card origin (its feet, + the sidestep along the perch) + its drawing state */
const birdFrame = (id: number, t: number, cam?: CamInfo): { s: BirdS; O: V3 } => {
  const f = F(t), B = birdAt(id, t), ph = Math.floor(f / 2) % 2;
  let O: V3 = B.pos;
  const s: BirdS = {
    light: -2.3, ph, flap: B.flap, mode: B.mode === "away" ? "fly" : B.mode, turn: 0, land: B.land, head: [300, 640], neck: 0, tilt: 0,
    pepper: null, bulge: -1, chill: B.chill, candy: B.candy, step: Math.floor(f / 3) % 2, open: 0, wing: 0,
  };
  // the turn + the wings are continuous across the landing (552) and the take-off (690): the wings fold in over 6 frames after
  // the landing and spread (a flap on the perch) from 682 before it lifts off
  s.turn = B.mode === "walk" ? 1 : f < 600 ? -0.8 * (1 - rmp(f, 538, 12)) : 0.85 * rmp(f, 684, 8);
  s.wing = B.mode === "fly" ? 1 : B.mode === "perch" ? Math.max(1 - rmp(f, 552, 6), rmp(f, 682, 6)) : 0;
  if (B.mode === "perch" && f >= 682) s.flap = B.flap;
  if (B.mode === "perch") {
    // the sidestep toward the next pepper (eased hops), the dip onto it at PICKS[i], the pepper in the beak, the gulp
    let i = 0; while (i < 3 && f >= GULPS[i] + 1) i++;
    const pep = (j: number): V3 => { const p = PEPPER_L(j); return [JUNGLE[0] + p[0], JUNGLE[1] + p[1], JUNGLE[2] + p[2]]; };
    const dxOf = (j: number) => Math.max(-0.08, Math.min(0.08, PEPPER_L(j)[0] - PERCH_L[0]));
    let dx = 0;
    for (let j = 0; j < 4; j++) dx = lerp(dx, dxOf(j), rmp(f, PICKS[j] - 13, 5));
    dx = lerp(dx, 0, rmp(f, GULPS[3] + 6, 8));
    const hopUp = [0, 1, 2, 3].reduce((a, j) => Math.max(a, pulse(f, PICKS[j] - 13, 2, 0, 3)), 0);
    O = [B.pos[0] + dx, B.pos[1] + 0.03 * hopUp, B.pos[2]];
    // the dip: the beak reaches pepper i's stem exactly AT PICKS[i], back up over 4 frames
    const dip = rmp(f, PICKS[i] - 6, 6) * (1 - rmp(f, PICKS[i] + 1, 4));
    if (dip > 0.001 && cam) {
      const P = pep(i), stem: V3 = [P[0], P[1] + PEP_LEN / 2, P[2]];
      s.neck = dip; s.reach = toUnits(onPlane(cam, stem, O[2]), O, BIRD_SC);
    }
    // the pepper in the beak from PICKS[i] (props' pepper vanishes that frame) until it is slurped down (GULPS[i])
    if (f >= PICKS[i] && f < GULPS[i]) s.pepper = { len: (1.6 * PEP_LEN) / RU, k: 1 - rmp(f, GULPS[i] - 3, 3) };   // (qa B7) a big, readable pod in the beak
    // the gulp bulge rolling down the throat (0..1)
    for (let j = 0; j < 4; j++) { const gk = (f - (GULPS[j] - 1)) / 7; if (gk >= 0 && gk <= 1) s.bulge = gk; }
    s.open = pulse(f, PICKS[i] - 4, 2, 3, 2);
  }
  return { s, O };
};

// ---------------- THE MOTHER PEPPER ----------------
const motherFrame = (id: number, t: number, lt: number): MotherS => {
  const f = F(t), M = motherAt(id, t), ph = Math.floor(f / 2) % 2;
  return { light: lt, ph, wink: M.wink, nod: M.nod, hoist: M.hoist, tip: M.tip, lid: q(lidAt(t, 23), 2), grip: null, arms: "fold", armK: 0, f: 0 };
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  // ---------------- BEAN (street shots 1, 4, 5 + the jungle 6-8) ----------------
  if (place === "street" || place === "jungle") {
    const Bf = beanFrame(id, t, lt), O = beanAt(id, t);
    const HW: V3 = [O[0] + (C_HEAD[0] - 300) * BU, O[1] + (975 - C_HEAD[1]) * BU, O[2]];
    const bk = fkey({ ...Bf.body, pose: { R: [Bf.body.pose.R.el, Bf.body.pose.R.gp, Bf.body.pose.R.hand, Bf.body.pose.R.ex], L: [Bf.body.pose.L.el, Bf.body.pose.L.gp, Bf.body.pose.L.hand, Bf.body.pose.L.ex], sh: Bf.body.pose.sh } });
    push(`beanB|${bk}`, (p) => cBody(p, Bf.body), O, BEAN_SC, { yaw: 0 });
    if (Bf.meme) {
      // THE MEME head (1.3x) on its own card, 3.5 cm in front of the body
      const MO: V3 = [HW[0], O[1] + 265.4 * BU, O[2] + 0.035], ms = Bf.meme;
      push(`beanM|${fkey(ms)}`, view(BU, O, MEME_S, MO, (p) => cMeme(p, ms)), MO, MEME_S, { yaw: 0, size: tierOf(id, t, cam, [HW[0], HW[1] + 0.1, HW[2]], 2.16 * MEME_S) });
    } else {
      const HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(Bf.head)}`, view(BU, O, HEAD_S, HO, (p) => cHead(p, Bf.head)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * HEAD_S) });
    }
    if (Bf.front) {
      const FO: V3 = [HW[0], HW[1] - (975 - FRONT_CY) * SU * FRONT_S, O[2] + 0.075];
      push(`beanF|${bk}`, view(BU, O, FRONT_S, FO, (p) => cFront(p, Bf.body)), FO, FRONT_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * FRONT_S) });
    }
  }
  if (place === "street") {
    // ---------------- THE THERMOMETER (always 21 C) ----------------
    const ts = thermoFrame(id, t, lt);
    push(`thermo|${fkey(ts)}`, (p) => drawThermo(p, ts), THERMO_AT, THERMO_SC, { yaw: 0 });
    // ---------------- THE RUNAWAY NOSE (shot 5) ----------------
    const nz = noseAt(id, t);
    if (nz) {
      const R = reactAt(id, t), NS = 0.25, NU = SU * NS, k = (BU / NU) * (1 + 0.6 * rmp(f, 416, 9)), step = f >= 423 ? Math.floor(f / 2) % 2 : 0;
      const NO: V3 = [nz[0], nz[1] - (975 - 700) * NU, nz[2]];
      push(`nose|${q(R.legs, 10)}|${step}|${q(k, 20)}`, (p) => cNose(p, 300, 700, R.legs, step, k, 1), NO, NS, { yaw: 0, cap: 800 });
    }
  }
  if (place === "mouth") {
    const { s, O } = burglarFrame(id, t, lt, cam);
    if (tongueAt(id, t).sneak > 0.001) push(`burglar|${fkey(s)}`, (p) => drawBurglar(p, s), O, BURGLAR_SC, { yaw: 0 });
  }
  if (place === "hq") {
    // ---------------- THE OFFICER: body card + the SLAM arm projected onto a plane in front of the FIRE button ----------------
    const O = OFFICER_AT, zF = HQ[2] + FIRE_L[2] + 0.24, Pj = project(cam, O, OFFICER_SC, zF);
    const s = officerFrame(id, t, lt, cam, Pj, zF), ek = fkey(s);
    const size = tierOf(id, t, cam, at(O, 0, 1.4, 0), 1.8);
    push(`officer|${ek}`, (p) => drawOfficer(p, s, "body"), O, OFFICER_SC, { yaw: 0, size });
    if (Pj && s.L.front) {
      // the front card is SHIFTED 200 units to screen-right (its own origin) so the reaching hand never meets its edge
      const SHIFT = 200, FO: V3 = [Pj.O[0] + SHIFT * SU * Pj.S, Pj.O[1], Pj.O[2]];
      push(`ofFront|${ek}`, (p) => { p.g.save(); p.g.translate(-SHIFT, 0); drawOfficer(p, s, "front"); p.g.restore(); }, FO, Pj.S, { yaw: 0, size });
    }
  }
  if (place === "jungle") {
    // ---------------- THE BIRD ----------------
    const B = birdAt(id, t);
    if (B.mode !== "away") {
      const { s, O } = birdFrame(id, t, cam);
      s.light = lt;
      push(`bird|${fkey(s)}`, (p) => drawBird(p, s), O, BIRD_SC, { yaw: 0, cap: 1280 });
    }
    // ---------------- THE MOTHER PEPPER (+ her leaf arms on a front card at the sign stake's plane) ----------------
    const ms = motherFrame(id, t, lt), M = motherAt(id, t);
    const MO: V3 = [MOTHER_AT[0] - (M_FACE[0] - 300) * MU, MOTHER_AT[1] - (975 - M_FACE[1]) * MU, MOTHER_AT[2]];
    const zF = JUNGLE[2] + SIGN_L[2] + 0.035, Pj = project(cam, MO, MOTHER_SC, zF);
    push(`mother|${fkey(ms)}`, (p) => drawMother(p, ms, "body"), MO, MOTHER_SC, { yaw: 0, cap: 1280 });
    if (Pj) {
      // her grip on the stake (world -> her own card units via the front projection): the hoist (838-868) + the nudge (924-942)
      const stakeAt = (h: number): V3 => { const a = SIGN_TIP * M.tip, base: V3 = [JUNGLE[0] + SIGN_L[0], JUNGLE[1] - SIGN_Y * (1 - M.hoist), JUNGLE[2] + SIGN_L[2]]; return [base[0] - Math.sin(a) * h, base[1] + Math.cos(a) * h, base[2]]; };
      const Ufr = (P: V3) => toUnits(onPlane(cam, P, zF), Pj.O, Pj.S);
      const fs: MotherS = { ...ms };
      if (f >= 838 && f < 868) {
        // she grips the rising stake at a point that passes through her leaves, heaving it up
        const yW = MOTHER_AT[1] - 0.14 + 0.22 * rmp(f, 846, 10) - 0.06 * rmp(f, 858, 4), base = JUNGLE[1] - SIGN_Y * (1 - M.hoist);
        fs.grip = [Ufr(stakeAt(yW - base)), Ufr(stakeAt(yW - base + 0.13))]; fs.arms = "hoist"; fs.armK = rmp(f, 838, 6) * (1 - rmp(f, 862, 6));
      } else if (f >= 922 && f < 944) {
        fs.grip = [Ufr(stakeAt(0.98)), Ufr(stakeAt(0.98))]; fs.arms = "nudge"; fs.armK = rmp(f, 922, 6) * (1 - rmp(f, 935, 6));
      }
      push(`motherF|${fkey(fs)}`, (p) => drawMother(p, fs, "front"), Pj.O, Pj.S, { yaw: 0, cap: 1280 });
    }
  }
  return out;
};

// ---------------- contract self-checks ----------------
// BEAN's AAH mouth == the portal face (centre + width); his eye == story EYEP_L
const near = (a: number, b: number, e: number) => Math.abs(a - b) <= e;
setAah((HEADP_L[1] - MOUTHP_L[1]) / BU, MOUTH_D / BU);
if (!near(AAH.y * BU, HEADP_L[1] - MOUTHP_L[1], 1e-6) || !near(AAH.w * BU, MOUTH_D, 1e-6) || !near((975 - C_HEAD[1]) * BU, HEADP_L[1] - BEAN_L[1], 0.0015) || !near(MOUTHP_L[0], HEADP_L[0], 1e-6))
  console.warn("cast: BEAN's AAH mouth is off the MOUTHP_L / MOUTH_D contract");
if (!near(EYE_X * BU, EYEP_L[0] - BEAN_L[0], 0.0015) || !near((975 - (C_HEAD[1] + EYE_Y)) * BU, EYEP_L[1] - BEAN_L[1], 0.0015)) console.warn("cast: BEAN's eye is off EYEP_L");
