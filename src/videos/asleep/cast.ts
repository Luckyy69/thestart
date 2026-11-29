// OWNER: cast agent. Every CHARACTER card for "Off and On Again" (Canvas2D cards, ink outlines; drawings in cast_kit.ts,
// cast_bean.ts, cast_foot.ts, cast_folk.ts). All pure functions of (id, t) keyed off story.ts state functions (hookAt,
// lineAt, brainAt, peakAt, itAt, endAt). Expressions land 0-3 frames before their word. One feeling per line; BEAN's
// MEME face ONLY in shot 3 (the peak, peakAt.pop; fully on by 789).
// CARDS:
//   BEAN = two yaw-0 cards: a BODY card (BEAN_SC: torso, legs, arms, controller) at the seat / soles point and a sharper
//     HEAD card (HEAD_S) 1 cm in front; both draw in shared bean units (1 unit = SU * BEAN_SC m). Keys start "bean".
//   THE FOOT = its own yaw-0 card (FOOT_SC, keys "foot|..."): in shots 3 + 5 its plane is z == MASK_AT z and the mask's
//     round POWER logo is drawn centred EXACTLY on MASK_AT (shot 5). While portal 2 lands on it (shot 5, mask still on)
//     a dedicated hi-res LOGO card ("footlogo") sits 2 mm in front of the logo so it stays crisp at ~0.12 m.
//   MESSENGERS (MSG_SC; fixed 360 x 600 canvases shared by pose; the lead gets a tier while the camera rides with it),
//   OPERATORS (OP_SC, on rolling steps), the IT GUY (IT_SC, in his swivel chair) + his TV bust (TV_SC on TV_FEED_AT).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, hh, lidAt, q, prepStage, blob } from "../bridge/cast";
import { ROOM, IT, LINE, V3, FPS, WORDS, W, SHOTS, BEAT, smooth, clamp01, camAt, BEAN_SIT_L, BEAN_UP_L, FOOT_L, FOOT_UP_L, FOOT3_DX, MASK_L, MASK_D, hookAt, lineAt, brainAt, peakAt, itAt, endAt } from "./story";
import { cableAt, SQUEEZE_S, HQ_S, FOOT_DOOR_AT, CABLE_LEN } from "./line";
import { BRAIN_AT } from "./brain";
import { TV_AT, TV_YAW } from "./props";
import { P2 } from "./cast_kit";
import { BeanS, drawBeanBody, drawBeanHead, headOf } from "./cast_bean";
import { FootS, FootMode, drawFoot, powerLogo } from "./cast_foot";
import { drawMessenger, MsgS, MsgPose, drawOperator, OpS, OpPose, OP_STEP, OP_HEAD, drawItGuy, ItS, ItPose, IT_HEAD, drawItTv } from "./cast_folk";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const cl = clamp01;
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid; card yaw FIXED 0, facing +z). Shot 1: SITTING on the rug, on his tucked leg, leaning back on the sofa,
 *  gaming (seat point BEAN_SIT; head centre ~0.82). Shots 3 + 5: STANDING on his right leg (soles BEAN_UP; head centre
 *  ~1.3), the sleepy left foot held up. */
export const BEAN_SC = 0.95;
export const BEAN_SIT: V3 = at(ROOM, ...BEAN_SIT_L);
export const BEAN_UP: V3 = at(ROOM, ...BEAN_UP_L);
/** his sleepy FOOT: its OWN card (key prefix "foot", yaw FIXED 0, in front of BEAN's card): shot 1 sticking out from
 *  under him (FOOT_AT: sleep mask, snoring); shots 3 + 5 held up (FOOT_UP_AT: the pincushion; the mask with its round
 *  POWER logo drawn EXACTLY at MASK_AT, MASK_D across, in shot 5: portal 2 lands on it) */
export const FOOT_SC = 0.32;
export const FOOT_AT: V3 = at(ROOM, ...FOOT_L);
export const FOOT_UP_AT: V3 = at(ROOM, ...FOOT_UP_L);
export const MASK_AT: V3 = at(ROOM, ...MASK_L);
/** the foot's centre (its card is drawn round this point) */
export const footAt = (id: number, t: number): V3 => {
  if (id === 1) return at(FOOT_AT, 0, 0.004 * Math.sin(t * 2.6), 0); // a slow sleepy breathing bob
  const h = peakAt(id, t).hop;
  return id === 3 ? at(FOOT_UP_AT, FOOT3_DX, 0.06 * h, 0) : FOOT_UP_AT;
};
/** the MESSENGERS (shot 2): little envelope guys on roller skates riding ON TOP of the cable (line cableAt). Each one's
 *  sole point at (id,t) and its arc param s; null when not on screen. i = 0 is the LEAD (rides all the way to BRAIN HQ on
 *  "brain", then is inside); the rest skate up to just behind where the butt lands, freeze under its shadow, JAM (two
 *  climb onto the pile), cling to the thrashing cable, get flung about on "random", then STAMPEDE up into HQ. */
export const MSG_N = 8;
export const MSG_SC = 0.26;
export const MSG_TEXT = ["TOES: COLD!", "ITCHY!", "SOCK SLIPPING!", "PEBBLE?", "WIGGLE OK", "TOE #4: HI", "CARPET: SOFT", "STILL HERE!"];
const JAM0 = SQUEEZE_S - 1.3 / CABLE_LEN, GAP = 0.17; // the front of the jam: squashed against the butt's cheek; queue spacing (m)
const SLOT: [number, number][] = [[0, 0], [0, 0], [1, 0], [0.5, 1], [2, 0], [3, 0], [2.5, 1], [4, 0]]; // [queue slot, stacked row] per messenger
const JAM_POSE: MsgPose[] = ["squash", "squash", "read", "honk", "watch", "squash", "watch", "squash"];
const msgT0 = (i: number) => W.messages - 0.35 + 0.13 * i;
type MsgSt = { p: V3; s: number; pose: MsgPose; roll: number; ph: number };
const msgState = (id: number, t: number, i: number): MsgSt | null => {
  if (id !== 2) return null;
  const L = lineAt(id, t), t0 = msgT0(i), f = F(t);
  if (t < t0) return null;
  const hop = cl((t - t0) / 0.35), s0 = 0.012;
  if (i === 0) {
    if (L.ride >= 0.995) return null; // inside BRAIN HQ
    const s = Math.max(s0, HQ_S * L.ride), c = cableAt(s, id, t);
    if (hop < 1) { const d = lerp3(FOOT_DOOR_AT, c, smooth(hop)); d[1] += 0.18 * Math.sin(Math.PI * hop); return { p: d, s, pose: "skate", roll: 0, ph: 0 }; }
    return { p: c, s, pose: L.ride > 0.02 ? "zoom" : "skate", roll: 0, ph: Math.floor(f / 3) % 2 };
  }
  const [slot, row] = SLOT[i];
  const sQ = JAM0 - (slot * GAP) / CABLE_LEN, sPre = JAM0 - ((slot + (row ? 2.5 : 0)) * GAP + (row ? 0.35 : 0)) / CABLE_LEN;
  let s = s0 + (sPre - s0) * smooth((t - t0 - 0.35) / 2.6);
  s = s + (sQ - s) * (row ? L.jam : 0);
  // (qa1) the stacked row stood 0.3 m up = ~8 cm of air over the envelopes under it (floating skates in the jam 330-380);
  // 0.22 m rests the skates on their tops. Guarded: blends back to the base 0.3 over 512-538 (far lift framing), f >= 540 untouched
  let lift = row ? (0.22 + 0.08 * smooth((f - 512) / 26)) * L.jam : 0, roll = 0;
  // the stampede: everyone charges up the hill into HQ (staggered)
  const st = cl(L.stampede * 1.35 - 0.045 * i);
  if (st >= 0.985) return null;
  if (st > 0) { s = s + (HQ_S + 0.004 - s) * smooth(st); lift *= 1 - st; }
  const c = cableAt(s, id, t);
  let pose: MsgPose = "skate";
  if (st > 0.02) pose = "charge";
  else if (L.random > 0.25) {
    pose = "flung";
    // flung up off the cable into the air in front of the camera (spread across the view), looping about
    const a = hh(i, 3) * 6.28 + t * 2.4, k = smooth(L.random);
    const T: V3 = [LINE[0] - 1.45 + 0.27 * i + 0.18 * Math.cos(a), LINE[1] + 0.55 + 0.45 * hh(i, 2) + 0.25 * Math.abs(Math.sin(t * 4.5 + i)), LINE[2] + 0.25 + 0.25 * hh(i, 4) + 0.1 * Math.sin(a)];
    c[0] += (T[0] - c[0]) * k; c[1] += (T[1] - c[1]) * k; c[2] += (T[2] - c[2]) * k;
    roll = k * (hh(i, 5) > 0.5 ? 1 : -1) * (t - W.it2) * (4 + 3 * hh(i, 7));
  } else if (L.freak > 0.2) { pose = "hold"; roll = 0.25 * Math.sin(t * 9 + i); }
  else if (t >= W.then - 0.1) pose = "gulp";
  else if (L.jam > 0.3) pose = JAM_POSE[i];
  else if (t >= W.crush - 0.05) pose = i <= 2 ? "squash" : "gulp";
  else if (L.shadow > 0.25) pose = "gulp";
  const ph = pose === "honk" ? L.honk : pose === "gulp" || pose === "hold" || pose === "flung" ? Math.floor((f + i) / 3) % 2 : Math.floor((f + i) / 4) % 2;
  if (hop < 1) { const d = lerp3(at(FOOT_DOOR_AT, 0.05 * i - 0.1, 0, 0.05), c, smooth(hop)); d[1] += 0.2 * Math.sin(Math.PI * hop); return { p: d, s, pose: "skate", roll: 0, ph: 0 }; }
  return { p: [c[0], c[1] + lift, c[2] + (row ? -0.02 : 0)], s, pose, roll, ph };
};
export const msgAt = (id: number, t: number, i: number): { p: V3; s: number } | null => {
  const m = msgState(id, t, i);
  return m ? { p: m.p, s: m.s } : null;
};
/** the OPERATORS in BRAIN HQ (floor point under their rolling steps, behind the console, facing +z): [0] squints at +
 *  ERASES the body-map chalkboard from just right of it (BOARD_SIDE), then rolls back to the console for the chaos */
export const OPS: V3[] = [at(BRAIN_AT, -0.95, 0, -1.1), at(BRAIN_AT, 1.1, 0, -1.1)];
export const OP_SC = 0.8;
const BOARD_SIDE: V3 = at(BRAIN_AT, -0.62, 0, -1.25);
export const opAt = (id: number, t: number, i: number): V3 => {
  const b = brainAt(id, t);
  if (i === 0) return lerp3(lerp3(OPS[0], BOARD_SIDE, b.squint), OPS[0], b.chaos);
  return OPS[i];
};
/** the IT GUY (shot 4, the floor under his swivel chair by the help desk, facing +z; and on the room TV in shot 5 as a
 *  flat bust card on the screen, TV_FEED_AT = the screen's bottom centre, yaw TV_YAW, scale TV_SC) */
export const IT_SC = 0.7;
export const TV_SC = 0.19;
export const IT_GUY_AT: V3 = at(IT, 0.5, 0, -0.55);
export const TV_FEED_AT: V3 = [TV_AT[0] + 0.012 * Math.sin(TV_YAW), TV_AT[1] - 0.17, TV_AT[2] + 0.012 * Math.cos(TV_YAW)];
/** 0/1: the IT guy's mouth is open (a word of "Have you tried turning it off and on again?" is being spoken) */
export const talkAt = (t: number) => (t >= W.have2 && WORDS.some((w) => t >= w.s && t < w.e && w.s >= W.have2) ? 1 : 0);

// ---------------- BEAN rig ----------------
const BU = SU * BEAN_SC;
const HEAD_S = 0.5, HEAD_CY = 640; // the head card: scale + the design y its head centre lands on
const beanO = (id: number, t: number): V3 => (id === 1 ? BEAN_SIT : at(BEAN_UP, 0, id === 3 ? 0.06 * peakAt(id, t).hop : 0, 0));
const beanW = (O: V3, P: P2): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];
/** the held foot projected onto BEAN's card through the shot's camera (fixed per shot: the drawings stay cached) */
const FOOT_ON: Record<number, P2> = {};
const footOn = (id: number): P2 => {
  if (FOOT_ON[id]) return FOOT_ON[id];
  const c = camAt(id, id === 3 ? 800 : 1040).pos, P: V3 = [FOOT_UP_AT[0] + (id === 3 ? FOOT3_DX : 0), FOOT_UP_AT[1], MASK_AT[2]], A = BEAN_UP;
  const k = (A[2] - c[2]) / (P[2] - c[2]);
  const r: P2 = [Math.round(300 + (c[0] + (P[0] - c[0]) * k - A[0]) / BU), Math.round(975 - (c[1] + (P[1] - c[1]) * k - A[1]) / BU)];
  FOOT_ON[id] = r;
  return r;
};
const beanRig = (id: number, t: number, light: number): BeanS | null => {
  const f = F(t);
  if (id === 1) {
    const H = hookAt(id, t);
    if (H.glance > 0.5) return { mode: "glance", face: { e: "puzzled", look: [0.55, 0.9] }, lid: blinkAt(t, 3), light, ph: 0, foot: [0, 0] };
    return { mode: "game", face: { e: "gamer", look: [1, 0.1] }, lid: 0, light, ph: Math.floor(f / 3) % 2, foot: [0, 0] };
  }
  if (id === 3) {
    const K = peakAt(id, t), foot = footOn(3), jit = Math.floor(f / 2) % 2;
    if (K.turn > 0.5) return { mode: "freeze", face: { e: "freeze", look: [0, 0] }, lid: 0, light, ph: 0, foot };
    if (K.settle > 0.5) return { mode: "ow", face: { e: "owow", shake: Math.floor(f / 4) % 2 }, lid: 0, light, ph: Math.floor(f / 4) % 2, foot };
    if (f >= BEAT.hop && f < 840) return { mode: "hop", face: { e: "eeee", k: 1, shake: jit }, lid: 0, light, ph: K.hop > 0.5 ? 1 : 0, foot };
    return { mode: "meme", face: { e: "eeee", k: 1, shake: jit }, lid: 0, light, ph: jit, foot };
  }
  if (id === 5) {
    const E = endAt(id, t), foot = footOn(5);
    if (E.thumbs > 0.5) return { mode: "thumbs", face: { e: "relieved", look: [0.8, -0.1] }, lid: blinkAt(t, 5), light, ph: 0, foot };
    if (E.stare > 0.5) return { mode: "stare", face: { e: "stareUp", look: [0.5, 1] }, lid: 0, light, ph: 0, foot };
    return { mode: "listen", face: { e: "listen", look: [1, 0] }, lid: blinkAt(t, 5), light, ph: 0, foot };
  }
  return null;
};
/** the foot drawing's scale (held up: big + readable; tucked in the hook: a little smaller so its toes stay clear of the
 *  TV corner x > 0.25) */
const FOOT_K = 1.35, FOOT_K1 = 1.15;
const footRig = (id: number, t: number, light: number): FootS => {
  const f = F(t);
  if (id === 1) { const H = hookAt(id, t); return H.snore > 0.15 ? { mode: "snore", ph: 0, k: q(H.snore, 4), light, sc: FOOT_K1, tuck: 1 } : { mode: "sleep", ph: 0, k: 0, light, sc: FOOT_K1, tuck: 1 }; }
  if (id === 3) { const K = peakAt(id, t); return { mode: "pins", ph: K.turn > 0.5 ? 0 : Math.floor(f / 2) % 2, k: 1, light, sc: FOOT_K, tuck: 0 }; }
  const E = endAt(id, t);
  let mode: FootMode = "offline";
  if (E.wiggle > 0.5) mode = "wiggle"; else if (E.boot > 0.02) mode = "boot";
  return { mode, ph: mode === "wiggle" ? Math.floor(f / 4) % 2 : 0, k: mode === "boot" ? q(E.boot, 8) : 0, light, sc: FOOT_K, tuck: 0 };
};
/** the head centre of a character at (id, t) (for fx placement): "bean" | "foot" | "msg0".."msg7" | "op0" | "op1" | "it" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "foot") return footAt(id, t);
  if (who.startsWith("msg")) { const m = msgAt(id, t, Number(who.slice(3)) || 0); return m ? at(m.p, 0, 0.21, 0) : FOOT_DOOR_AT; }
  if (who.startsWith("op")) return at(opAt(id, t, Number(who.slice(2)) || 0), 0, (OP_STEP + OP_HEAD) * SU * OP_SC, 0);
  if (who === "it") return at(IT_GUY_AT, 0, IT_HEAD * SU * IT_SC, 0);
  return beanW(beanO(id === 1 ? 1 : id === 3 ? 3 : 5, t), id === 1 ? [300, 575] : [300, 342]);
};
/** a hand point for fx / props (BEAN's controller in shot 1, his foot-holding hands in shots 3 + 5 (the thumbs-up hand
 *  on endAt.thumbs), the IT guy's free hand (reaching toward the power button on itAt.reach)) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "it") return itAt(id, t).reach > 0.5 ? at(IT_GUY_AT, 0.48, 1.2, 0.02) : at(IT_GUY_AT, 0.25, 0.55, 0.02);
  if (id === 1) return beanW(BEAN_SIT, hookAt(id, t).glance > 0.5 ? [322, 800] : [318, 742]);
  if (id === 5 && endAt(id, t).thumbs > 0.5) return beanW(BEAN_UP, [550, 420]);
  return at(footAt(id, t), -0.08, -0.02, 0.01);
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
/** draw in a local frame centred at design (cx, cy) */
const centred = (cx: number, cy: number, fn: (p: Pen) => void) => (p: Pen) => { const g = p.g; g.save(); g.translate(cx, cy); fn(p); g.restore(); };

const FOOT_CY = 640; // the foot card: design y of the foot centre
const LOGO_S = MASK_D / 2 / (250 * SU); // the hi-res logo card: the logo (r 250 design units) == MASK_D across

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) => {
    const size = o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048);
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size });
  };
  if (id === 1 || id === 3 || id === 5) {
    // ---- BEAN: body + head ----
    const s = beanRig(id, t, lt)!, O = beanO(id, t), bk = fkey(s), H = headOf(s);
    push(`beanB|${bk}`, (p) => drawBeanBody(p, s), O, BEAN_SC, { yaw: 0 });
    const HW = beanW(O, H), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.01];
    push(`beanH|${bk}`, view(BU, O, HEAD_S, HO, (p) => drawBeanHead(p, s)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    if (id !== 1) blob(out, BEAN_UP[0] - 0.03, 0, BEAN_UP[2], 0.6 * (1 - (0.4 * (O[1] - BEAN_UP[1])) / 0.06), 1);
    else blob(out, BEAN_SIT[0] + 0.05, 0, BEAN_SIT[2] + 0.05, 1.1, 1);
    // ---- the FOOT (roll about its centre: the card origin is shifted so the foot centre stays put) ----
    const fs = footRig(id, t, lt), FC = footAt(id, t), fz = id === 1 ? FOOT_AT[2] + 0.02 : MASK_AT[2];
    const roll = id === 5 && fs.mode === "wiggle" ? 0.06 * Math.sin((f - BEAT.wiggle) * 0.35) : id === 3 && peakAt(id, t).turn < 0.5 ? (Math.floor(f / 2) % 2 ? 0.03 : -0.03) : 0;
    const dy = (975 - FOOT_CY) * SU * FOOT_SC;
    push(`foot|${fkey(fs)}`, centred(300, FOOT_CY, (p) => drawFoot(p, fs)), [FC[0] + Math.sin(roll) * dy, FC[1] - Math.cos(roll) * dy, fz], FOOT_SC, { yaw: 0, roll });
    // ---- the hi-res mask logo while portal 2 lands on it ----
    if (id === 5 && fs.mode === "offline" && f < 1016) {
      const LA: V3 = [MASK_AT[0], MASK_AT[1] - (975 - 500) * SU * LOGO_S, MASK_AT[2] + 0.002];
      push("footlogo", centred(300, 500, (p) => powerLogo(p, 250)), LA, LOGO_S, { yaw: 0, size: [1200, 2000, 2] });
    }
    // ---- the IT guy on the room TV (video call) ----
    if (id === 5) {
      const E = endAt(id, t);
      if (E.call > 0.5 && E.off < 0.5) {
        const ts = { talk: talkAt(t), mug: E.thumbs > 0.5 ? 1 : 0, light: lt, lid: blinkAt(t, 9) };
        push(`ittv|${fkey(ts)}`, centred(300, 975, (p) => drawItTv(p, ts)), TV_FEED_AT, TV_SC, { yaw: TV_YAW, cap: 1280 });
      }
    }
  } else if (id === 2) {
    // ---- the messengers ----
    for (let i = 0; i < MSG_N; i++) {
      const m = msgState(id, t, i);
      if (!m) continue;
      const lead = i === 0, ms: MsgS = { pose: m.pose, text: MSG_TEXT[i], lead, ph: m.ph, light: lt, lid: m.pose === "skate" || m.pose === "read" ? blinkAt(t, 20 + i) : 0 };
      // roll about the envelope's middle (0.2 m up), not the wheels
      const r = m.roll, cy = 0.2, P: V3 = r ? [m.p[0] + Math.sin(r) * cy, m.p[1] + cy - Math.cos(r) * cy, m.p[2]] : m.p;
      push(`msg${lead ? "L" : i}|${fkey(ms)}`, centred(300, 975, (p) => drawMessenger(p, ms)), P, MSG_SC, { size: lead ? undefined : [360, 600, 0.6], roll: r, cap: 1280 });
    }
    // ---- the operators ----
    const b = brainAt(id, t);
    if (t > W.gets - 1.2) for (let i = 0; i < 2; i++) {
      let pose: OpPose = "idle";
      if (b.chaos > 0.3) pose = "chaos";
      else if (b.lurch > 0.3) pose = "lurch";
      else if (i === 0 && b.erase > 0.97 && t > W.foot3 + 0.35) pose = "shrug";
      else if (i === 0 && b.erase > 0.03) pose = "erase";
      else if (i === 0 && b.squint > 0.3) pose = "squint";
      else if (b.wait > 0.3 || (i === 1 && b.squint > 0.3)) pose = "wait";
      const ph = pose === "chaos" ? Math.floor((f + i * 2) / 3) % 2 : pose === "erase" ? Math.floor(f / 4) % 2 : pose === "wait" ? Math.floor((f + 5 * i) / 6) % 2 : pose === "lurch" ? Math.floor(f / 3) % 2 : 0;
      const os: OpS = { i, pose, ph, light: lt, lid: pose === "idle" || pose === "wait" ? blinkAt(t, 30 + i) : 0 };
      push(`op${i}|${fkey(os)}`, centred(300, 975, (p) => drawOperator(p, os)), opAt(id, t, i), OP_SC, { cap: 1280 });
    }
  } else if (id === 4) {
    const s = itAt(id, t);
    let pose: ItPose = "meh";
    if (s.reach > 0.2) pose = "reach";
    else if (s.sip > 0.3) pose = "sip";
    else if (s.diag > 0.5 && t < W.damage + 1.1) pose = "thumb";
    const is: ItS = { pose, ph: 0, light: lt, lid: pose === "meh" ? blinkAt(t, 40) : 0 };
    push(`it|${fkey(is)}`, centred(300, 975, (p) => drawItGuy(p, is)), IT_GUY_AT, IT_SC);
    blob(out, IT_GUY_AT[0], 0, IT_GUY_AT[2], 0.9, 1);
  }
  return out;
};
