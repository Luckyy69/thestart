// OWNER: agent c (cast + fx). Every CHARACTER card for "The Room Keeps Spinning" (Canvas2D cards, ink outlines). All pure
// functions of (id, t) keyed off story.ts state (hookAt, earAt, hqAt, peakAt, stageAt, endAt, chairYaw).
// DRAWINGS: cast_chair.ts (BEAN in the office chair: spin views, meme, earmuffs, topple), cast_ear.ts (hair-tuft guys, EYE GUY,
// receivers), cast_body.ts (the HQ operator + new poses pa / phew / listen / panic), cast_stage.ts (the ballerina with spotting,
// the dancer's operator). One feeling per line; BEAN's MEME face ONLY in shot 3 (peakAt.meme; fully on by 742).
// CARDS: BEAN = body card + a sharper head card 1 cm in front (as asleep/headrush); in the topple ONE composite card (so the
// roll is rigid). Keys start "bean" (world.ts never near-culls them). Yaw: FIXED 0 for BEAN in shots 1 + 6 (the chair spin is
// DRAWN: view drawings by chairYaw, the previous view ghosted at speed), CAMERA-FACING in shot 3 (the camera orbits him).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, blob } from "../bridge/cast";
import {
  ROOM, EAR, STAGE, V3, FPS, SHOTS, BEAT, camAt, clamp01, BEAN_SEAT_L, HEAD_L, FALL_L, HAIRS_L, OPERATOR_L, EYEGUY_L, OPCHAIR_L, DANCER_L,
  hookAt, earAt, hqAt, peakAt, stageAt, endAt, chairYaw,
} from "./story";
import { SIT_HEAD, DANGLE } from "./cast_bean";
import { ChS, ChPose, drawChairBody, drawChairHead, drawChairFall, viewsOf, FALL_PIVOT } from "./cast_chair";
import { drawHairGuy, HairS, HairPose, drawEyeGuy, EyeGuyS, EARGUY_HAND, HAIR_DRAW, hairPt } from "./cast_ear";
import { drawOp, OpS, OpPose, OPK } from "./cast_body";
import { drawDancerBody, drawDancerHead, DancerS, DancerHeadS, DancerPose, drawDop, DopS } from "./cast_stage";
import { FaceS, P2 } from "./cast_kit";
import { hairBend } from "./body";
import { chairPose } from "./props";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const smooth01 = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);

// ---------------- CONTRACTS (world metres) ----------------
export const BEAN_SC = 0.95;
export const BEAN_SEAT: V3 = at(ROOM, ...BEAN_SEAT_L);
export const BEAN_FALL: V3 = at(ROOM, ...FALL_L);
const BU = SU * BEAN_SC;
/** BEAN's card yaw at (id, t): undefined = face the camera (shot 3), else 0 */
export const BEAN_YAW = (id: number): number | undefined => (id === 3 ? undefined : 0);
/** the topple's card pivot (the roll axis, 100 bean units below his hip) and the roll angle */
const FALL_END: V3 = [BEAN_FALL[0] + 0.55, BEAN_FALL[1] + 0.2, BEAN_FALL[2]];
const fallPose = (id: number, t: number) => {
  const E = endAt(id, t), s = chairPose(id, BEAT.topple / FPS).seat, k = E.topple, p0: V3 = [s[0], s[1] - FALL_PIVOT * BU, s[2] + 0.1 * Math.min(1, k * 4)]; // (qa) pivot on the seat as it was when he tipped (the chair rolls away), a little in front of it
  const pv: V3 = [p0[0] + (FALL_END[0] - p0[0]) * k, p0[1] + (FALL_END[1] - p0[1]) * k, p0[2] + (FALL_END[2] - p0[2]) * k], roll = 1.5 * k;
  return { pv, roll };
};
/** where BEAN's hip is (his seat while he sits; the rolled hip after) */
export const beanAt = (id: number, t: number): V3 => {
  if (id === 6) {
    const E = endAt(id, t);
    if (E.topple > 0.02) { const { pv, roll } = fallPose(id, t), h = FALL_PIVOT * BU; return [pv[0] - Math.sin(roll) * h, pv[1] + Math.cos(roll) * h, pv[2]]; }
    return chairPose(id, t).seat;
  }
  return BEAN_SEAT;
};
/** is BEAN sitting (the seated drawings) at (id, t)? (false once he topples in shot 6) */
export const beanSits = (id: number, t: number) => !(id === 6 && endAt(id, t).topple > 0.3);
export const HAIR_SC = 0.28; // (cam) 0.19 read as specks in the ampulla shots
export const HAIRS_AT: V3[] = HAIRS_L.map((p) => at(EAR, ...p));
/** (qa) the hair-guy lean the card is drawn with at (id, t) (quantised like the drawing key) */
const hairLean = (id: number, t: number) => (id === 2 ? Math.round(hairBend(id, t) * 10) / 10 : 0);
/** a hair-tuft guy's design point -> world (follows his lean) */
const hairW = (i: number, P: P2, id: number, t: number, dz: number): V3 => { const c = hairPt(P, hairLean(id, t)); return at(HAIRS_AT[i], (c[0] - 300) * SU * HAIR_SC / HAIR_DRAW, (975 - c[1]) * SU * HAIR_SC / HAIR_DRAW, dz); };
export const EARGUY = 2;
export const OP_SC = 0.8, EYEGUY_SC = 0.75, DOP_SC = 0.8;
export const OP_AT: V3 = at(EAR, ...OPERATOR_L);
export const EYEGUY_AT: V3 = at(EAR, ...EYEGUY_L);
export const DOP_SEAT: V3 = at(EAR, OPCHAIR_L[0], OPCHAIR_L[1] + 0.48, OPCHAIR_L[2]);
export const DANCER_SC = 0.85;
export const DANCER_AT: V3 = at(STAGE, ...DANCER_L);
/** head centre heights (design y 175 for the dancer, 170 for the EYE GUY) */
const DANCER_HEAD_Y = 238, EYEGUY_HEAD_Y = 170;

/** the head centre of a character at (id, t) (for fx placement): "bean" | "earguy" | "hair0".."hair4" | "op" | "eyeguy" | "dop" | "dancer" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "earguy" || who.startsWith("hair")) { const i = who === "earguy" ? EARGUY : Number(who.slice(4)) || 0; return hairW(i, [300, 395], id, t, 0.02); }
  if (who === "op") return at(OP_AT, 0, 405 * OPK * SU * OP_SC, 0.02);
  if (who === "eyeguy") return at(EYEGUY_AT, 0, (975 - EYEGUY_HEAD_Y) * SU * EYEGUY_SC, 0.02);
  if (who === "dop") return at(DOP_SEAT, 0, 0.72, 0.02);
  if (who === "dancer") return at(DANCER_AT, 0, (975 - DANCER_HEAD_Y + 46 * stageAt(id, t).rise) * SU * DANCER_SC, 0.02);
  const b = beanAt(id, t);
  if (beanSits(id, t)) return [b[0] + (HEAD_L[0] - BEAN_SEAT_L[0]), b[1] + (HEAD_L[1] - BEAN_SEAT_L[1]), b[2] + (HEAD_L[2] - BEAN_SEAT_L[2])];
  const { pv, roll } = fallPose(id, t), h = (FALL_PIVOT + 404.5) * BU;
  return [pv[0] - Math.sin(roll) * h, pv[1] + Math.cos(roll) * h, pv[2] + 0.02];
};
/** a hand point for fx / props: "bean" | "earguy" (the receiver) | "op" | "eyeguy" (his receiver) | "dop" (the teacup) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "earguy") return hairW(EARGUY, [EARGUY_HAND[0] - 60 + 76 * Math.cos(1.1) * 0.9, EARGUY_HAND[1] - 5 + 76 * Math.sin(1.1) * 0.9], id, t, -0.012); // (qa) the drawn handset's LOWER end, just behind the card: the cord runs down beside his head, not across his face
  if (who === "op") return at(OP_AT, 0.3, 1.1, 0.2);
  if (who === "eyeguy") return at(headAt(id, t, "eyeguy"), 0.2, -0.05, 0.08);
  if (who === "dop") { const s = hqAt(id, t).sip; return at(DOP_SEAT, 0.25 - 0.15 * s, 0.35 + 0.4 * s, 0.15); }
  const b = beanAt(id, t);
  return at(b, 0.05, 0.5, 0.08);
};

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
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
const beanW = (O: V3, P: [number, number]): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];
/** how fast the chair turns now (0..1; 1 = 0.05 turns per frame) */
const chairSpeed = (id: number, t: number) => Math.min(1, Math.abs(chairYaw(id, t) - chairYaw(id, t - 1 / FPS)) / (2 * Math.PI) / 0.05);

// ---------------- BEAN's drawing state ----------------
const chairState = (id: number, t: number, lt: number): ChS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, base = { light: lt, ph, k: ph, muffs: false, meme: false, tilt: 0, tuck: false };
  if (id === 3) {
    const k = peakAt(id, t), look: P2 = [k.nyst * 2 - 1, 0.35 * Math.sin(f * 0.5)];
    return { ...base, v: 0, gv: -1, ghost: 0, pose: "grip", face: { e: "headrush", look, shake: ph, k: ph ? 1.2 : 0.95 }, lid: 0, speed: 0, meme: true, tilt: 0.04 * Math.sin(f * 0.21) };
  }
  const sp = chairSpeed(id, t), V = viewsOf(chairYaw(id, t), sp);
  if (id === 1) {
    const H = hookAt(id, t), tada = f >= BEAT.stopped - 2 && f < BEAT.stopped + 30;
    let pose: ChPose = "wheee", face: FaceS = { e: "wheee", look: [0, 0] };
    if (f >= BEAT.stop) {
      pose = tada ? "tada" : f < BEAT.stop + 6 ? "wheee" : "calm";
      face = tada ? { e: "smug" } : f < BEAT.stopped - 4 ? { e: "grin", shake: H.jolt > 0.1 ? ph : 0, k: 1 + 0.2 * H.jolt } : f < BEAT.xray ? { e: "smug" } : { e: "calm", look: [0.3 * Math.sin(f * 0.04), 0] };
    }
    return { ...base, ...V, pose, face, lid: sp > 0.1 ? 0 : blinkAt(t, 3), speed: sp, tilt: 0.05 * H.jolt * (ph ? 1 : -1) };
  }
  const E = endAt(id, t);
  let pose: ChPose = "wheee", face: FaceS = { e: "wheee" };
  if (f >= BEAT.stop3) { // (qa) smug -> a 3-frame "uh-oh" -> flailing scream -> the spiral eyes only on the landing
    const tip = f >= BEAT.topple + 3;
    pose = tip ? "flail" : "fold"; face = f >= BEAT.thud ? { e: "tumble", shake: ph } : tip ? { e: "scream", shake: ph } : f >= BEAT.topple ? { e: "uhoh" } : { e: "smug" };
  }
  return { ...base, ...V, pose, face, lid: sp > 0.1 || E.topple > 0 ? 0 : blinkAt(t, 3), speed: sp, muffs: true, tuck: E.topple > 0.02, tilt: 0 };
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  // ---------------- BEAN (shots 1, 3, 6) ----------------
  if (id === 1 || id === 3 || id === 6) {
    const s = chairState(id, t, lt), yaw = BEAN_YAW(id), bk = fkey(s);
    if (id === 6 && endAt(id, t).topple > 0.02) {
      const { pv, roll } = fallPose(id, t), E = endAt(id, t);
      push(`beanF|${bk}`, (p) => drawChairFall(p, s), pv, BEAN_SC, { yaw, roll });
      blob(out, pv[0] - 0.4 * Math.min(1, E.topple * 2), ROOM[1], pv[2] + 0.1, 0.7 + 0.5 * E.topple, 1);
    } else {
      const O = beanAt(id, t), OB: V3 = [O[0], O[1] - DANGLE * BU, O[2]];
      push(`beanB|${bk}`, (p) => drawChairBody(p, s), OB, BEAN_SC, { yaw });
      const HW = beanW(O, SIT_HEAD), HS = 0.5, HO: V3 = [HW[0], HW[1] - (975 - 640) * SU * HS, O[2] + 0.02];
      push(`beanH|${bk}`, view(BU, O, HS, HO, (p) => drawChairHead(p, s)), HO, HS, { yaw, size: tierOf(id, t, cam, HW, 1.0) });
      blob(out, O[0] + 0.05, ROOM[1], O[2] + 0.18, 0.7, 1);
    }
  } else if (id === 2) {
    // ---------------- the ear: the hair-tuft guys; BRAIN HQ: the operator + the EYE GUY ----------------
    const lean = hairLean(id, t), E = earAt(id, t), Hq = hqAt(id, t), ph = Math.floor(f / 3) % 2;
    HAIRS_AT.forEach((P, i) => {
      let pose: HairPose = "idle";
      if (E.dizzy > 0.5) pose = "dizzy"; else if (Math.abs(E.bend) > 0.25) pose = "bend"; else if (E.wave > 0.1) pose = "wave";
      let k = 0;
      if (i === EARGUY && f >= BEAT.phone) { pose = E.yell > 0.3 ? "yell" : "phone"; k = Math.round(E.phone * 5) / 5; }
      const hs: HairS = { who: i, pose, lean, ph: pose === "idle" ? Math.floor(f / 10) % 2 : ph, k, light: lt, lid: pose === "dizzy" || pose === "yell" ? 0 : blinkAt(t, 10 + i), ear: i === EARGUY };
      push(`hair${i}|${fkey(hs)}`, (p) => drawHairGuy(p, hs), P, HAIR_SC / HAIR_DRAW, { yaw: 0, cap: 1280 });
    });
    if (f >= 318) {
      let pose: OpPose = "listen";
      if (Hq.panic > 0.5) pose = "panic"; else if (Hq.phew > 0.3) pose = "phew"; else if (Hq.pa > 0.3) pose = "pa"; else if (f < BEAT.brain + 2) pose = "bored";
      const dart = Math.floor(f / 6) % 2, os: OpS = { pose, ph: pose === "panic" || pose === "pa" ? ph : 0, hand: [0, 0], light: lt, lid: pose === "listen" || pose === "bored" ? blinkAt(t, 61) : 0, look: dart ? [-0.9, 0.2] : [0.9, 0.2], k: 0 };
      push(`op|${fkey(os)}`, (p) => drawOp(p, os), OP_AT, OP_SC, { yaw: 0, cap: 1280 });
      blob(out, OP_AT[0], OP_AT[1], OP_AT[2], 0.8, 1);
      const yell = Hq.eyeYell > 0.3, es: EyeGuyS = { pose: yell ? "yell" : "calm", ph, light: lt, lid: yell ? 0 : blinkAt(t, 71) >= 1 ? 1 : 0, look: yell ? [-0.8, -0.6] : [0.3 * Math.sin(f * 0.05), 0.1] };
      push(`eyeguy|${fkey(es)}`, (p) => drawEyeGuy(p, es), EYEGUY_AT, EYEGUY_SC, { yaw: 0, cap: 1280 });
      blob(out, EYEGUY_AT[0], EYEGUY_AT[1], EYEGUY_AT[2], 0.8, 1);
    }
  } else if (id === 4) {
    // ---------------- the dancer ----------------
    const S = stageAt(id, t), spd = Math.abs(S.twirl - stageAt(id, t - 1 / FPS).twirl);
    const u = ((S.twirl % 1) + 1) % 1, twirling = f >= BEAT.twirl && f <= 919 && spd > 0.002;
    let pose: DancerPose = S.rise < 0.02 ? "idle" : "pointe", face: FaceS = { e: "calm" };
    if (twirling) { pose = "twirl"; face = { e: "bliss" }; }
    else if (f >= 918) { pose = "finish"; face = { e: "fine" }; }
    if (f >= 944 && f < 953) { pose = "flick"; face = { e: "deadpan" }; }
    else if (f >= 960 && f < 998) { pose = "finish"; face = { e: "intent", look: [0.15, -0.95] }; }
    else if (f >= 998 && f < 1018) { pose = "shrug"; face = { e: "proud" }; }
    else if (f >= 1018) { pose = "finish"; face = { e: "intent", look: [0.15, -0.95] }; }
    const blur = clamp01((spd - 0.045) / 0.09);
    // (qa) at full speed the body views still cycle (held 2 frames each) so the pirouettes read as turns, not a front pose
    const twq = blur >= 1 ? stageAt(id, (Math.floor(f / 2) * 2) / FPS).twirl : S.twirl;
    const V = twirling ? viewsOf(twq * 2 * Math.PI, spd > 0.045 ? 1 : 0) : { v: 0, gv: -1, ghost: 0 };
    const rise = pose === "idle" ? 0 : S.rise, ph = Math.floor(f / 3) % 2;
    const ds: DancerS = { pose, rise, v: V.v, blur: twirling ? blur : 0, ghostV: V.gv, light: lt, ph };
    const whip = twirling && u > 0.48 && u < 0.7 ? 1 : 0;
    const hs: DancerHeadS = { face, lid: twirling ? 0 : blinkAt(t, 41), light: lt, ph, v: 0, whip, rise: 0, tilt: twirling ? 0.04 * Math.sin(u * 6.28) : pose === "shrug" ? -0.1 : pose === "finish" ? 0.03 : 0, ghostHead: false };
    const P = DANCER_AT, HS = 0.5, HSC = DANCER_SC * HS;
    push(`dancerB|${fkey(ds)}`, (p) => drawDancerBody(p, ds), P, DANCER_SC, { yaw: 0, cap: 1280 });
    const HW: V3 = [P[0], P[1] + (975 - DANCER_HEAD_Y + 46 * rise) * SU * DANCER_SC, P[2] + 0.02];
    const HC: V3 = [HW[0], HW[1] - (975 - 640) * SU * HSC, HW[2]];
    push(`dancerH|${fkey(hs)}`, (p) => {
      const g = p.g, r = 1 / HS; g.save(); g.translate(300, 640); g.scale(r, r);
      drawDancerHead(p, hs, [0, 0]); g.restore();
    }, HC, HSC, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0 * DANCER_SC) });
    blob(out, P[0], P[1], P[2], 0.8, 1);
  } else if (id === 5) {
    // ---------------- the dancer's operator (earmuffs, tea) ----------------
    const Hq = hqAt(id, t), turning = f >= BEAT.wipe2, spinning = turning && Hq.tap < 0.2, sp = turning ? Math.min(1, Math.abs(Hq.chair - hqAt(id, t - 1 / FPS).chair) / 0.05) : 0;
    const V = turning ? viewsOf(Hq.chair * 2 * Math.PI, sp) : { v: 0, gv: -1, ghost: 0 };
    const pose = Hq.tap > 0.2 ? "tap" : spinning ? "spin" : Hq.sip > 0.05 ? "sip" : "chill";
    const face: FaceS = pose === "tap" ? { e: "smug" } : spinning ? { e: "wheee" } : pose === "sip" ? { e: "sip" } : { e: "bliss" };
    const ds: DopS = { pose: pose as DopS["pose"], ...V, light: lt, lid: pose === "chill" ? blinkAt(t, 5) : 0, ph: Math.floor(f / 2) % 2, sip: Math.round(Hq.sip * 10) / 10, face };
    push(`dop|${fkey(ds)}`, (p) => drawDop(p, ds), at(DOP_SEAT, 0, -0.48, turning ? 0.45 * smooth01((f - BEAT.wipe2) / 6) : 0), DOP_SC, { yaw: 0, cap: 1280 }); // (qa) spinning, her card rides in front of the 3D chair (its back swung between the lens and her)
  }
  void EAR;
  return out;
};
/** is the dancer's head WHIPPING round to find her spot (shot 4: ~1-2 frames per pirouette)? fx draws a swish then */
export const whipAt = (id: number, t: number) => {
  if (id !== 4) return false;
  const f = F(t), S = stageAt(id, t), spd = Math.abs(S.twirl - stageAt(id, t - 1 / FPS).twirl), u = ((S.twirl % 1) + 1) % 1;
  return f >= BEAT.twirl && f <= 919 && spd > 0.002 && u > 0.48 && u < 0.7;
};
