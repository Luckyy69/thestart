// OWNER: cast agent. Every CHARACTER card for "Bubble Pop" (Canvas2D cards, ink outlines; drawings in cast_kit.ts,
// cast_bean.ts, cast_folk.ts, cast_doc.ts). All pure functions of (id, t) keyed off story.ts state functions (hookAt,
// jointAt, peakAt, refillAt, studyAt, stageAt). Expressions land 0-3 frames before their word (the story ramps already
// lead). One feeling per line; BEAN's MEME face ONLY in shot 3 (the peak).
// CONTRACTS (world metres):
//   BEAN: BEAN_SC 0.62 = his body scale (1 bean unit = SU * 0.62 m; seated head centre ~1.12 m). His card is drawn on a
//         WIDER canvas (card scale BEAN_CARD 0.8, BEAN centred) so his elbows, the blown hair and the pop fit.
//         Shots 1 + 3: soles at BEAN_LIB (a chair under him, the table in front hides his legs); from the windup on his
//         interlaced hands' KNUCKLE ROW is drawn exactly at KNUCKLE_AT (== story KNUCKLE_L; the card is 7 cm behind it).
//         Shot 6: BEAN_STAGE, front row, seen from BEHIND (clapping overhead), turns round for the tag crack (1078+).
//   READERS: moved to z -2.4 (BEHIND the back table, facing +z; at -1.95 the table top sliced through their cards).
//   LIFEGUARD: card origin 0.3 m below LIFEGUARD_AT (his seat line is on the seat, legs dangle), 0.12 m in front.
//   BABY BUBBLE: a disc of radius bubbleR centred on BUBBLE_AT, pushed TOWARD THE CAMERA by bubbleR + 2 cm (scaled to
//         compensate), so it always sits in front of joint.ts's optional 3D shell (no z-fight, no half-buried face).
//   DOCTOR: DOC_AT, his forearms reach down to the hand cards; LEFT_HAND / RIGHT_HAND cards stand on the desk / the
//         case floor (card soles 5 mm above the desk top); the right hand's drawn content stays inside a 0.2 m disc so
//         it never pokes out of the glass case (CASE_SIZE 0.32 x 0.26 x 0.26) at any yaw.
//   STAGE: the doctor + presenter cards use DS_CARD 0.9 (body at DOC_SC inside); handAt(id,t,"trophy") is the
//         trophy's grip point (presenter -> doctor's LEFT hand -> raised high -> cradled in his right arm for the
//         thumbs up). props.trophyAt should follow it.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, blob, prepStage, lidAt, q } from "../bridge/cast";
import { LIB, STUDY, STAGE, V3, KNUCKLE_L, FPS, LEAD, SHOTS, BEAT, LEFT_POPS, W, camAt, smooth, clamp01, hookAt, jointAt, peakAt, refillAt, studyAt, stageAt } from "./story";
import { LIFEGUARD_AT, BUBBLE_AT, bubbleR } from "./joint";
import { STAGE_Y, SEAT_ROWS } from "./sets";
import { CASE_AT } from "./props";
import { P2, spring, FaceS } from "./cast_kit";
import { BeanS, BeanArms, drawBean, B_HEAD } from "./cast_bean";
import { drawReader, READER_HEAD, drawLibrarian, LIB_HEAD, drawLifeguard, GUARD_HEAD, GUARD_SEAT, drawBubble, drawMom, MOM_HEAD, BubbleS, GuardS, MomS } from "./cast_folk";
import { drawDoc, DOC_HEAD, drawHandCard, HandS, drawDocStage, DS_HEAD, drawPresenter, PR_HEAD } from "./cast_doc";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's body scale (kid; SEATED in shots 1 / 3 / 6: head centre ~1.12 m); his card itself is BEAN_CARD (wider) */
export const BEAN_SC = 0.62;
const BEAN_CARD = 0.8, BK = BEAN_SC / BEAN_CARD, U = SU * BEAN_SC;
/** BEAN in the library: soles (seated on a chair behind the reading table), facing +z (shots 1 + 3) */
export const BEAN_LIB: V3 = at(LIB, 0, 0, -0.85);
/** BEAN's interlaced knuckles in the library: EXACTLY story.ts KNUCKLE_L (the magnifier lens + dive target) */
export const KNUCKLE_AT: V3 = at(LIB, ...KNUCKLE_L);
/** the two readers BEHIND the back table (z -1.65..-2.15) + the librarian behind her desk (library background) */
export const READERS: V3[] = [at(LIB, -0.7, 0, -2.4), at(LIB, 0.75, 0, -2.4)];
export const LIBRARIAN_AT: V3 = at(LIB, -1.3, 0, -2.95);
/** the joint folk: the LIFEGUARD (his seat line on his chair seat) + the BABY BUBBLE (centre + radius from joint.ts) */
export { LIFEGUARD_AT, BUBBLE_AT, bubbleR };
export const FOLK_SC = 0.5;
/** study: MOM walks in from the doorway to MOM_AT (soles) and wags into the lens; the DOCTOR sits behind the desk */
export const MOM_FROM: V3 = at(STUDY, -2.9, 0, 0.95), MOM_AT: V3 = at(STUDY, -0.9, 0, 0.9);
export const DOC_AT: V3 = at(STUDY, 0, 0, -1.25);
export const DOC_SC = 0.72;
/** the doctor's hands are SEPARATE small cards on the desk: his LEFT hand (screen right, happy) and his RIGHT hand
 *  (screen left, inside the glass case, sulking) */
export const LEFT_HAND: V3 = at(STUDY, 0.34, 0.8, -0.95);
export const RIGHT_HAND: V3 = [CASE_AT[0], CASE_AT[1] + 0.04, CASE_AT[2]];
/** stage: the old doctor (tux) + the presenter on the deck, BEAN in the front row (seated, soles on the house floor) */
export const DOC_STAGE: V3 = at(STAGE, 0.25, STAGE_Y, -0.7), PRESENTER_AT: V3 = at(STAGE, -0.55, STAGE_Y, -0.7);
export const BEAN_STAGE: V3 = at(STAGE, 0.75, 0, SEAT_ROWS[0] + 0.2);
/** MOM's soles at time t of shot 5 (walk in, stop, huff out the way she came) */
export const momAt = (id: number, t: number): V3 => {
  const s = studyAt(id, t), u = s.momOut > 0 ? 1 - s.momOut : s.mom;
  return [MOM_FROM[0] + (MOM_AT[0] - MOM_FROM[0]) * u, 0, MOM_FROM[2] + (MOM_AT[2] - MOM_FROM[2]) * u];
};

// ---------------- helpers ----------------
const F = (t: number) => Math.round(t * FPS);
const T = (f: number) => f / FPS;
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 10) / 10 : v));
const blinkAt = (t: number, i: number, swaps: number[] = []) => q(lidAt(t, i, swaps), 2);
/** a bean-unit point on BEAN's card (soles A) -> world */
const beanW = (A: V3, P: P2, fwd = 0.04): V3 => [A[0] + (P[0] - 300) * U, A[1] + (975 - P[1]) * U, A[2] + fwd];
/** the knuckle row in bean units, solved from KNUCKLE_L (so the drawing hits the contract point exactly) */
const K_B: P2 = [300 + (KNUCKLE_AT[0] - BEAN_LIB[0]) / U, 975 - (KNUCKLE_AT[1] - BEAN_LIB[1]) / U];
const LIBR_SC = 0.85, READ_SC = 0.55, MOM_SC = 0.85, HAND_LSC = 0.2, HAND_RSC = 0.16;
const DS_CARD = 0.9, DSK = DOC_SC / DS_CARD, DU = SU * DOC_SC;
const GUARD_Y = LIFEGUARD_AT[1] - (975 - GUARD_SEAT) * SU * FOLK_SC;
const GUARD_A: V3 = [LIFEGUARD_AT[0], GUARD_Y, LIFEGUARD_AT[2] + 0.12];
/** the hand cards' bump targets (fist-bump through the glass case's right wall, x = CASE_AT - 0.16) */
const BUMP_L = STUDY[0] - 0.112, BUMP_R = CASE_AT[0] + 0.06;

// ---------------- BEAN ----------------
type BeanRig = { A: V3; s: BeanS; sq: number };
const ELB_REST: [P2, P2] = [[128, 452], [472, 452]], ELB_PUSH: [P2, P2] = [[112, 392], [488, 392]];
const mixP2 = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const beanShot1 = (t: number, light: number): BeanRig => {
  const H = hookAt(1, t), f = F(t), w = H.windup;
  let arms: BeanArms;
  if (w < 0.35) { // the hands come off the table toward each other
    const u = smooth(w / 0.35);
    arms = { kind: "free", el: [mixP2(ELB_REST[0], ELB_PUSH[0], u), mixP2(ELB_REST[1], ELB_PUSH[1], u)], wr: [mixP2([226, 452], [K_B[0] - 70, K_B[1] + 70], u), mixP2([374, 452], [K_B[0] + 70, K_B[1] + 70], u)],
      hand: [u > 0.4 ? "open" : "rest", u > 0.4 ? "open" : "rest"], ang: [0.9 * u + 1.2 * (1 - u), -0.9 * u - 1.2 * (1 - u)] };
  } else {
    const u = smooth((w - 0.35) / 0.65), k: P2 = mixP2([K_B[0], K_B[1] + 60], K_B, u);
    const palms = f < BEAT.crack1 + 8;
    arms = { kind: "clasp", k, view: palms ? "palms" : "knuckles", el: [mixP2(ELB_REST[0], ELB_PUSH[0], 0.6 + 0.4 * u), mixP2(ELB_REST[1], ELB_PUSH[1], 0.6 + 0.4 * u)], size: palms ? 70 + 16 * u : 80 };
  }
  let fe: FaceS = { e: "strain" }, tilt = 0, lean: P2 = [0, 0], lid = 0;
  // (qa1) after the crack, any frame that is not smug is curious: smug fades out (W.its - 0.075) ~3 frames before curious
  // crosses 0.5, which used to flash the windup "strain" face (eyes squeezed, tongue out) at f 77-80
  if (H.curious > 0.5 || (f > BEAT.crack1 + 8 && H.smug <= 0.5 && H.crack <= 0.5)) { fe = { e: "curious", look: [0.1, 1] }; tilt = 0.07 * H.curious; lean = [0, 16 * H.curious]; }
  else if (H.smug > 0.5) { fe = { e: "smug" }; tilt = -0.06; lean = [0, -4]; }
  else if (H.crack > 0.5) { fe = { e: "crackSq" }; lean = [0, 14]; }
  const sq = 0.07 * H.crack;
  return { A: BEAN_LIB, s: { face: fe, lid, tilt, light, arms, lean, chair: true }, sq };
};
const beanShot3 = (t: number, light: number): BeanRig => {
  const f = F(t), P = peakAt(3, t), b = f % 2, amp = 1 - 0.6 * P.settle;
  const k = Math.min(1.25, Math.max(0, spring(t - T(BEAT.peak) + 0.05, 18, 6)));
  const arms: BeanArms = { kind: "clasp", k: [K_B[0] + (b ? 2 : -2) * amp, K_B[1]], view: "knuckles", el: [[104 + (b ? 6 : -6) * amp, 380], [496 - (b ? 6 : -6) * amp, 380]], size: 82, pop: 1 - 0.5 * P.settle };
  const s: BeanS = { face: { e: "meme", k: q(k, 20), shake: b }, lid: 0, tilt: (b ? 0.025 : -0.025) * amp, light, arms, meme: true, buzz: b, lean: [(b ? 3 : -3) * amp, -24 + 4 * P.settle], chair: true };
  return { A: [BEAN_LIB[0] + (b ? 0.003 : -0.003) * amp, BEAN_LIB[1], BEAN_LIB[2]], s, sq: -0.03 * amp };
};
const T6_TURN = T(BEAT.tagCrack) - 0.4;
const beanShot6 = (t: number, light: number): BeanRig => {
  const S = stageAt(6, t), f = F(t), turn = smooth((t - T6_TURN) / 0.22);
  if (turn < 0.33) { // from behind: clapping overhead
    const on = S.applause > 0.3 && f < BEAT.tagCrack - 16;
    const s: BeanS = { face: { e: "happy" }, lid: 0, tilt: 0, light, arms: { kind: "clap", up: on ? 1 : 0.2, shut: on ? Math.floor(f / 4) % 2 : 0 }, view: 2 };
    return { A: BEAN_STAGE, s, sq: on && Math.floor(f / 4) % 2 ? 0.02 : 0 };
  }
  const front = turn >= 0.75, crk = S.tagCrack;
  const arms: BeanArms = { kind: "clasp", k: [K_B[0] - 15, K_B[1] + (front ? 0 : 50)], view: "palms", el: [ELB_PUSH[0], ELB_PUSH[1]], size: front ? 84 : 70, pop: front ? q(crk, 4) : 0 };
  const s: BeanS = { face: { e: "smug" }, lid: 0, tilt: front ? -0.06 : -0.12, light, arms, view: front ? 0 : 1 };
  const d = f - BEAT.tagCrack, sq = d >= 0 && d < 10 ? 0.07 * Math.exp(-d / 3) * Math.cos(d * 0.9) : 0;
  return { A: BEAN_STAGE, s, sq };
};
const beanRig = (id: number, t: number, light = -2.3): BeanRig | null =>
  id === 1 ? beanShot1(t, light) : id === 3 ? beanShot3(t, light) : id === 6 ? beanShot6(t, light) : null;

// ---------------- the stage trophy path ----------------
// (qa2) the trophy never crosses the doctor's face: received at the middle of his chest (0.02, 0.76; was -0.13, 1.0: its knob covered his chin and his two hands bunched up),
// raised OUT to his left (screen right) and THEN up, clear of his head (x 0.3, was 0.17: it sat on his ear), lowered
// down that side and THEN across into the cradle at belly height (0.72, was 0.92). props.trophyAt mirrors this path.
const P_PRES: V3 = at(PRESENTER_AT, 0.13, 1.0, 0.06), P_RECV: V3 = at(DOC_STAGE, 0.02, 0.76, 0.06), P_RAISE: V3 = at(DOC_STAGE, 0.3, 1.55, 0.06), P_CRADLE: V3 = at(DOC_STAGE, -0.1, 0.72, 0.08);
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const cradleAt = (t: number) => smooth((t - (T(BEAT.thumbs) - 0.4)) / 0.3);
const trophyGrip = (id: number, t: number): V3 => {
  const S = stageAt(id, t);
  const A = lerp3(P_PRES, P_RECV, S.hand), ux = smooth(S.raise / 0.45), uy = smooth((S.raise - 0.35) / 0.65);
  const B: V3 = [A[0] + (P_RAISE[0] - A[0]) * ux, A[1] + (P_RAISE[1] - A[1]) * uy, A[2] + (P_RAISE[2] - A[2]) * ux];
  const c = cradleAt(t), cy = smooth(c / 0.45), cx = smooth((c - 0.35) / 0.65);
  return [B[0] + (P_CRADLE[0] - B[0]) * cx, B[1] + (P_CRADLE[1] - B[1]) * cy, B[2] + (P_CRADLE[2] - B[2]) * cx];
};
/** world -> the stage doctor's inner design units */
const dsUnits = (P: V3): P2 => [300 + (P[0] - DOC_STAGE[0]) / DU, 975 - (P[1] - DOC_STAGE[1]) / DU];

// ---------------- exported contracts ----------------
const NOWHERE: V3 = [0, -999, 0];
/** the head centre of a character at (id, t) (for fx placement): "bean" | "reader0" | "reader1" | "librarian" |
 *  "lifeguard" | "bubble" | "mom" | "doctor" | "presenter" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "lifeguard") return [GUARD_A[0], GUARD_A[1] + (975 - GUARD_HEAD[1]) * SU * FOLK_SC, GUARD_A[2] + 0.04];
  if (who === "bubble") return BUBBLE_AT;
  if (who === "mom") { const m = momAt(id, t); return [m[0], (975 - MOM_HEAD[1]) * SU * MOM_SC, m[2] + 0.04]; }
  if (who === "doctor") return id === 6 ? [DOC_STAGE[0], DOC_STAGE[1] + (975 - DS_HEAD[1]) * DU, DOC_STAGE[2] + 0.04] : [DOC_AT[0], DOC_AT[1] + (975 - DOC_HEAD[1]) * SU * DOC_SC, DOC_AT[2] + 0.04];
  if (who === "presenter") return [PRESENTER_AT[0], PRESENTER_AT[1] + (975 - PR_HEAD[1]) * DU, PRESENTER_AT[2] + 0.04];
  if (who === "reader0" || who === "reader1") { const r = READERS[who === "reader0" ? 0 : 1]; return [r[0], (975 - READER_HEAD[1]) * SU * READ_SC, r[2] + 0.04]; }
  if (who === "librarian") return [LIBRARIAN_AT[0], (975 - LIB_HEAD[1]) * SU * LIBR_SC, LIBRARIAN_AT[2] + 0.04];
  const R = beanRig(id, t);
  if (!R) return NOWHERE;
  const ln = R.s.lean ?? [0, 0];
  return beanW(R.A, [B_HEAD[0] + ln[0], B_HEAD[1] + ln[1]]);
};
/** a hand point for fx / props: "docLeft" (the happy left hand; on stage the left hand), "docRight", "trophy" (the
 *  trophy's grip point on stage), "presenter", "bean" (= the knuckles) */
export const handAt = (id: number, t: number, who = "docLeft"): V3 => {
  if (id === 6) {
    if (who === "trophy") return trophyGrip(id, t);
    if (who === "presenter") return P_PRES;
    if (who === "docLeft") { const S = stageAt(id, t); return S.thumbs > 0.5 ? at(DOC_STAGE, 0.2, 1.22, 0.06) : S.hand > 0.02 ? trophyGrip(id, t) : at(DOC_STAGE, 0.18, 0.66, 0.06); }
    if (who === "bean") return beanW(BEAN_STAGE, K_B);
  }
  if (who === "docLeft") return id === 5 ? leftHandPos(t) : LEFT_HAND;
  if (who === "docRight") return RIGHT_HAND;
  return KNUCKLE_AT;
};
/** the LEFT hand card position (shot 5): raised at the lens for the self-crack, slides over for the fist-bump */
const selfRaise = (t: number) => smooth((F(t) - (BEAT.selfCrack - 12)) / 8) * (1 - smooth((F(t) - (BEAT.selfCrack + 16)) / 10));
const leftHandPos = (t: number): V3 => {
  const s = studyAt(5, t), r = selfRaise(t);
  return [LEFT_HAND[0] + (BUMP_L - LEFT_HAND[0]) * s.bump, LEFT_HAND[1] + 0.1 * r, LEFT_HAND[2] + 0.1 * r];
};

// ---------------- drawing ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.3, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048;
  return [Math.round(h * 0.6), h, h / 1000];
};
/** draw at an inner scale k (and a squash sq) about the soles (300, 975) */
const inner = (k: number, sq: number, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(300, 975); g.scale(k * (1 + 0.5 * sq), k * (1 - sq)); g.translate(-300, -975); fn(p); g.restore();
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, yaw?: number) => {
    const size = tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale);
    out.places.push({ key: `kn|${key}`, draw, x: P[0], y: P[1], z: P[2], scale, yaw, size });
  };
  // ---- BEAN ----
  const R = beanRig(id, t, lt);
  if (R) push(`bean|${fkey(R.s)}|${q(R.sq, 100)}`, inner(BK, R.sq, (p) => drawBean(p, R.s)), R.A, BEAN_CARD);
  if (id === 1 || id === 3) { // the readers + the librarian
    const H = hookAt(id, t), peak = id === 3, b = f % 2;
    READERS.forEach((r, i) => {
      const mode = peak ? "jump" : H.look > 0.5 ? "look" : "read";
      const rs = { i: i as 0 | 1, mode, lid: blinkAt(t, 20 + i), light: lt, buzz: peak ? (b + i) % 2 : 0 } as const;
      push(`reader${i}|${fkey(rs)}`, (p) => drawReader(p, rs), [r[0], r[1] + (peak ? 0.07 + 0.01 * rs.buzz : 0), r[2]], READ_SC);
    });
    const ls = { mode: peak ? "jump" : H.glare > 0.5 ? "glare" : "stamp", lid: blinkAt(t, 24), light: lt, buzz: peak ? b : 0, stamp: q(Math.max(0, Math.sin(t * 7)), 4) } as const;
    push(`librarian|${fkey(ls)}`, (p) => drawLibrarian(p, ls), [LIBRARIAN_AT[0], LIBRARIAN_AT[1] + (peak ? 0.06 + 0.01 * b : 0), LIBRARIAN_AT[2]], LIBR_SC);
  } else if (id === 2 || id === 4) { // the lifeguard + the baby bubble
    const J = jointAt(id, t), Rf = refillAt(id, t);
    let gs: GuardS;
    if (id === 2) gs = { mode: J.gasp > 0.5 ? "gasp" : "chill", lid: J.gasp > 0.5 ? 0 : blinkAt(t, 30), light: lt, ph: q((t * 0.5) % 1, 12), glasses: q(1 - J.gasp, 10), sip: q(Math.max(0, Math.sin(t * 1.6)), 6) };
    else {
      const mode = Rf.sleep > 0.3 ? "shush" : Rf.clap > 0.5 ? "clap" : Rf.sign > 0.4 ? "point" : "clap";
      gs = { mode, lid: blinkAt(t, 31), light: lt, ph: mode === "clap" ? (Rf.clap > 0.5 ? (Math.floor(f / 4) % 2) * 0.5 + 0.25 : 0.75) : q((t * 0.5) % 1, 12), glasses: 0, sip: 0 };
    }
    push(`guard|${fkey(gs)}`, (p) => drawLifeguard(p, gs), GUARD_A, FOLK_SC);
    const Rw = bubbleR(id, t);
    if (Rw > 0.01) {
      let mood: BubbleS["mood"] = "new";
      if (id === 2) mood = J.wake > 0.5 ? "hi" : "new";
      else mood = Rf.sleep > 0.5 ? "sleep" : Rf.yawn > 0.5 ? "yawn" : Rf.proud > 0.5 ? "proud" : "hi";
      const bs: BubbleS = { mood, lid: mood === "hi" || mood === "proud" ? blinkAt(t, 33, [T(350) + LEAD]) : 0, wave: mood === "hi" ? q((Math.sin(t * 11) + 1) / 2, 3) : 0, shimmer: id === 2 ? q(J.birth * (1 - J.grow), 6) : 0, cap: id === 4 ? Math.round(smooth((t - (W.it2 - 0.25)) / 0.5) * 8) / 8 : 0 }; // (qa1) the nightcap drops on over 15 frames round the sleep switch
      // push the disc toward the camera so it sits in front of the 3D shell; compensate the perspective growth
      const dx = cam.pos.x - BUBBLE_AT[0], dy = cam.pos.y - BUBBLE_AT[1], dz = cam.pos.z - BUBBLE_AT[2], dl = Math.hypot(dx, dy, dz) || 1, off = Math.min(Rw + 0.02, dl * 0.5);
      const kc = (dl - off) / dl, sc = (2 * Rw * kc) / (540 * SU);
      const C: V3 = [BUBBLE_AT[0] + (dx / dl) * off, BUBBLE_AT[1] + (dy / dl) * off, BUBBLE_AT[2] + (dz / dl) * off];
      push(`bubble|${fkey(bs)}`, (p) => drawBubble(p, bs), [C[0], C[1] - 475 * SU * sc, C[2]], sc);
    }
  } else if (id === 5) { // MOM, the DOCTOR, his two hands
    const s = studyAt(id, t);
    if (s.mom > 0.01 && s.momOut < 0.99) {
      const moving = (s.mom > 0.02 && s.mom < 0.98 && s.momOut < 0.02) || (s.momOut > 0.02 && s.momOut < 0.98);
      const ms: MomS = { mode: s.momOut > 0.05 ? "huff" : s.wag > 0.5 ? "wag" : "hips", wag: [0, 1, 2, 1][Math.floor(t * 16) % 4], lid: blinkAt(t, 40), light: lt, lean: q(s.wag, 10), walk: moving ? q((t * 1.8) % 1, 8) : 0 };
      const M = momAt(id, t);
      push(`mom|${fkey(ms)}`, (p) => drawMom(p, ms), M, MOM_SC);
      blob(out, M[0], 0, M[2], 0.7, 1);
    }
    // the doctor's face: one feeling per line
    let fe: FaceS = { e: "read", look: [0, 1] };
    if (s.check2 > 0.5) fe = { e: "laugh", shake: Math.floor(f / 3) };
    else if (s.check1 > 0.5) fe = { e: "happy" };
    else if (s.lightbox > 0.5) fe = { e: "intent", look: [0, -1] };
    else if (s.right > 0.5) fe = { e: "proud" };
    else if (s.leftPop > 0.5) fe = { e: "happy" };
    else if (s.years > 0.01 && s.sly < 0.5) fe = { e: "smug" };
    else if (s.sly > 0.5) fe = { e: "sly" };
    else if (s.doc > 0.5) fe = { e: "intent", look: [0, 0] };
    const age = q(s.years, 24), lp = leftHandPos(t);
    const ds = { age, face: fe, lid: ["read", "intent", "proud"].includes(fe.e) ? blinkAt(t, 41) : 0, light: lt, lx: 300 + (lp[0] - DOC_AT[0]) / (SU * DOC_SC), rx: 300 + (RIGHT_HAND[0] + (BUMP_R - RIGHT_HAND[0]) * s.bump - DOC_AT[0]) / (SU * DOC_SC) };
    push(`doc|${fkey(ds)}`, (p) => drawDoc(p, ds), DOC_AT, DOC_SC);
    // LEFT hand: happy; cracks at the lens (700), pops on LEFT_POPS, fist-bumps on bump
    let pose: HandS["pose"] = "rest", sq = 0;
    for (const pf of LEFT_POPS) { const d = f - pf; if (d >= -1 && d < 7) { pose = "pop"; sq = d < 0 ? -0.25 : 0.6 * Math.exp(-d / 2) * Math.cos(d * 1.3); } }
    if (s.selfCrack > 0.5) { pose = "crack"; sq = 0.15; }
    if (s.bump > 0.05) { pose = "bump"; sq = 0; }
    const lfe: FaceS = s.doc < 0.5 ? { e: "calm" } : pose === "crack" ? { e: "crackSq" } : { e: "happy" };
    const ls: HandS = { side: "L", pose, sq: q(sq, 20), face: lfe, lid: lfe.e === "calm" ? blinkAt(t, 42) : 0, light: lt, dx: 0 };
    push(`lhand|${fkey(ls)}`, (p) => drawHandCard(p, ls), [lp[0], lp[1] - 0.035, lp[2]], HAND_LSC);
    // RIGHT hand: bored -> sulking in the case -> the fist-bump (it's happy too: no arthritis!)
    const rpose: HandS["pose"] = s.bump > 0.05 ? "bump" : s.right > 0.5 ? "sulk" : "bored";
    const rs: HandS = { side: "R", pose: rpose, sq: 0, face: rpose === "bump" ? { e: "happy" } : rpose === "sulk" ? { e: "sulk" } : { e: "fine" }, lid: rpose === "bump" ? 0 : blinkAt(t, 43), light: lt, dx: 0 };
    push(`rhand|${fkey(rs)}`, (p) => drawHandCard(p, rs), [RIGHT_HAND[0] + (BUMP_R - RIGHT_HAND[0]) * s.bump, CASE_AT[1] + 0.006, RIGHT_HAND[2]], HAND_RSC);
  } else if (id === 6) { // the stage: the old doctor + the presenter
    const S = stageAt(id, t), cr = cradleAt(t), tg = trophyGrip(id, t);
    const grip: P2 | null = cr > 0.5 || S.hand < 0.02 ? null : dsUnits(S.hand < 0.5 ? lerp3(at(DOC_STAGE, 0.18, 0.66, 0), tg, smooth(S.hand * 2)) : tg);
    const fe: FaceS = S.thumbs > 0.5 ? { e: "happy" } : S.hand > 0.3 ? { e: "tears" } : { e: "beam" };
    const ds = { face: fe, lid: 0, light: lt, grip: grip ? [q(grip[0], 0.25), q(grip[1], 0.25)] as P2 : null, raise: q(S.raise, 10), thumbs: S.thumbs > 0.5 ? 1 : 0, cradle: cr > 0.5 ? 1 : 0, bow: 0 };
    push(`docst|${fkey(ds)}`, inner(DSK, 0, (p) => drawDocStage(p, ds)), DOC_STAGE, DS_CARD);
    blob(out, DOC_STAGE[0], DOC_STAGE[1], DOC_STAGE[2], 0.8, 1);
    const offer = S.hand < 0.5;
    const po = offer ? [300 + (tg[0] - PRESENTER_AT[0]) / DU, 975 - (tg[1] - PRESENTER_AT[1]) / DU] as P2 : ([0, 0] as P2);
    const ps = { mode: offer ? "offer" : "clap", ph: offer ? 0 : (Math.floor(f / 4) % 2) * 0.5 + 0.25, lid: blinkAt(t, 51), light: lt, offer: [q(po[0], 0.25), q(po[1], 0.25)] as P2 } as const;
    push(`pres|${fkey(ps)}`, inner(DSK, 0, (p) => drawPresenter(p, ps)), PRESENTER_AT, DS_CARD);
    blob(out, PRESENTER_AT[0], PRESENTER_AT[1], PRESENTER_AT[2], 0.8, 1);
  }
  void clamp01;
  return out;
};
