// OWNER: agent c (cast + fx). Every CHARACTER card for "Catch This Yawn" (Canvas2D cards, ink outlines; drawings in
// cast_kit.ts, cast_bean.ts (BEAN: the seated "seat" poses + the MEME head), cast_yawn.ts (THE YAWN FACE every bean shares +
// the meme mega-yawn), cast_folk.ts (Mom, the friend, commuters A-D, extras, the courier), cast_dog.ts (the dog) and
// cast_body.ts (the operator + the jaw crew)). All pure functions of (id, t) keyed off story.ts state (yawnAt / YAWNS,
// hookAt, chainAt, busAt, coolAt, peakAt, socialAt, dogAt, endAt). Expressions land 0-3 frames before their word. One
// feeling per line; BEAN's MEME face ONLY at the peak (peakAt.meme; fully on by 529).
// CARDS: BEAN = body card + a sharper head card 2 cm in front (+ at the peak a bigger MEME head card: the jaw drops to his
// belly). Keys start "bean" (world.ts never near-culls them: portal 1 pushes into the x-ray on his forehead). Side-by-side
// cards (BEAN + MOM) are >= 3 cm apart in z.
import { Pen, INK } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, blob } from "../bridge/cast";
import {
  ROOM, BUS, HEAD, V3, FPS, SHOTS, camAt, BEAN_SEAT_L, HEAD_L, MOM_SEAT_L, FRIEND_SEAT_L, COMM_L, EXTRAS_L, STRANGER_STOP_L, STRANGER_WIN_L,
  OPERATOR_L, CREW_L, BEAN_SOFA_L, DOG_L, LEVER_L, Who, yawnAt, hookAt, chainAt, peakAt, endAt, busAt, coolAt, socialAt, dogAt, smooth,
} from "./story";
import { BeanS, SeatPose, drawBeanBody, drawBeanSeatHead, drawBeanMemeHead, SIT_HEAD, DANGLE, B_A } from "./cast_bean";
import { drawOp, OpS, OpPose, OPK, drawWorker, WorkerS, WorkerPose, WORKER_HEAD } from "./cast_body";
import { FolkDef, FolkS, FolkProp, FolkArms, drawFolk, MOM_D, FRIEND_D, COMM_D, EXTRA_D, EXTRA_PROP, COURIER_D, FOLK_SEAT_Y } from "./cast_folk";
import { DogS, drawDog, dogHead } from "./cast_dog";
import { FaceS, Expr, local } from "./cast_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const qz = (v: number, n = 12) => Math.round(v * n) / n;

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid). Shots 1 + 3: SITTING in the bus (row 0 right window: seat == BUS + story BEAN_SEAT_L; head centre 0.83 above
 *  == story HEAD_L: the forehead x-ray XRAY_L sits ON his forehead, centred); shot 4: sitting on the sofa (seat == ROOM +
 *  story BEAN_SOFA_L), leaning toward the lens in the button (endAt.lean: his cards ride +z up to 0.25 m). beanAt = his
 *  seat point now. */
export const BEAN_SC = 0.95;
export const BEAN_BUS: V3 = at(BUS, ...BEAN_SEAT_L);
export const BEAN_SOFA: V3 = at(ROOM, ...BEAN_SOFA_L);
export const beanAt = (id: number, t: number): V3 => (id === 4 ? at(BEAN_SOFA, 0, 0, 0.25 * endAt(id, t).lean) : BEAN_BUS);
/** the rest of the cast: MOM (bus row 0 right aisle, seated), the FRIEND (bus row 0 left aisle, seated), commuters A-D +
 *  EXTRAS (seated), the STRANGER (the parcel courier: standing at the bus stop outside BEAN's window in shot 3, riding
 *  busAt.out; standing outside the room window in shot 4: he walks up behind the wall into the window 928-946 and away
 *  1004-1030), the OPERATOR (BRAIN HQ, standing behind the desk; she shuffles 0.35 m right to the YAWN lever 354-366: opAt),
 *  the JAW CREW worker (the mouth garage, at the winch), the DOG (on its bed in the room, lying, head up) */
export const MOM_SC = 1.05, FRIEND_SC = 0.92, COMM_SC = 1.0, STRANGER_SC = 1.05, OP_SC = 0.8, CREW_SC = 0.9, DOG_SC = 0.7;
export const MOM_AT: V3 = at(BUS, ...MOM_SEAT_L);
/** (qa) Mom now: at the PEAK she recoils 10 cm away from BEAN's mega-yawn (clear of his raised arm), settling back 548-562 */
export const momAt = (id: number, t: number): V3 => at(MOM_AT, id === 3 ? -0.1 * (1 - smooth((F(t) - 548) / 14)) : 0, 0, 0);
export const FRIEND_AT: V3 = at(BUS, ...FRIEND_SEAT_L);
// (qa) C + D sit 4 cm forward of B + A: neighbouring cards never z-fight (a raised arm passes BEHIND the neighbour's head)
export const COMM_AT: Record<"A" | "B" | "C" | "D", V3> = { A: at(BUS, COMM_L.A[0], COMM_L.A[1], COMM_L.A[2]), B: at(BUS, ...COMM_L.B), C: at(BUS, COMM_L.C[0], COMM_L.C[1], COMM_L.C[2] + 0.04), D: at(BUS, COMM_L.D[0], COMM_L.D[1], COMM_L.D[2] + 0.04) };
export const EXTRAS_AT: V3[] = EXTRAS_L.map((p) => at(BUS, ...p));
const winX = (f: number) => (f < 928 ? -1.7 : f < 946 ? -1.7 + 1.1 * smooth((f - 928) / 18) : f < 1004 ? -0.6 : -0.6 + 1.3 * smooth((f - 1004) / 26));
export const strangerAt = (id: number, t: number): V3 => (id === 4 ? at(ROOM, STRANGER_WIN_L[0] + (winX(F(t)) + 0.6), STRANGER_WIN_L[1], STRANGER_WIN_L[2]) : at(BUS, STRANGER_STOP_L[0], STRANGER_STOP_L[1], STRANGER_STOP_L[2] + Math.min(60, busAt(id, t).out)));
export const OP_AT: V3 = at(HEAD, ...OPERATOR_L);
/** the operator now: she shuffles to the lever (x + 0.35) 354-366 and stays there */
export const opAt = (id: number, t: number): V3 => at(OP_AT, id === 2 ? 0.42 * smooth((F(t) - 354) / 12) : 0, 0, 0);
export const CREW_AT: V3 = at(HEAD, ...CREW_L);
export const DOG_AT: V3 = at(ROOM, ...DOG_L);
const LEVER_AT_W: V3 = at(HEAD, ...LEVER_L);
const OP_PAD = 1.4;

// ---- drawing units ----
const BU = SU * BEAN_SC;
const HEAD_S = 0.5, HEAD_CY = 640, MEME_S = 0.55, MEME_CY = 300;
const folkU = (sc: number) => SU * sc;
/** a seated folk card's origin (soles line) from the seat point */
const folkOrigin = (seat: V3, sc: number): V3 => [seat[0], seat[1] - (975 - FOLK_SEAT_Y) * folkU(sc), seat[2]];
const folkHeadW = (seat: V3, d: FolkDef, sc: number, seated = true): V3 => (seated ? [seat[0], seat[1] + (FOLK_SEAT_Y - d.hy) * folkU(sc), seat[2] + 0.02] : [seat[0], seat[1] + (975 - 300) * folkU(sc), seat[2] + 0.02]);
/** the head centre of a character at (id, t) (for fx placement): "bean" | "mom" | "friend" | "commA".."commD" | "stranger" |
 *  "op" | "crew" | "dog" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "mom") return folkHeadW(momAt(id, t), MOM_D, MOM_SC);
  if (who === "friend") return folkHeadW(FRIEND_AT, FRIEND_D, FRIEND_SC);
  if (who.startsWith("comm")) { const k = who.slice(4) as "A" | "B" | "C" | "D"; return folkHeadW(COMM_AT[k] ?? COMM_AT.A, COMM_D[k] ?? COMM_D.A, COMM_SC); }
  if (who === "stranger") return folkHeadW(strangerAt(id, t), COURIER_D, STRANGER_SC, false);
  if (who === "op") return at(opAt(id, t), 0, 405 * OPK * SU * OP_SC, 0.02);
  if (who === "crew") return at(CREW_AT, 0, (975 - WORKER_HEAD[1]) * SU * CREW_SC, 0.02);
  if (who === "dog") { const H = dogHead(dogState(id, t)); return at(DOG_AT, (H[0] - 300) * SU * DOG_SC, (975 - H[1]) * SU * DOG_SC, 0.02); }
  const b = beanAt(id, t);
  return [b[0] + (HEAD_L[0] - BEAN_SEAT_L[0]), b[1] + (HEAD_L[1] - BEAN_SEAT_L[1]), b[2] + (HEAD_L[2] - BEAN_SEAT_L[2])];
};
/** BEAN's ear (side -1 screen-left / +1 screen-right) at the head: the peak's steam jets */
export const beanEarAt = (id: number, t: number, side: number): V3 => at(headAt(id, t), side * 1.02 * B_A * BU, 0.0, 0.03);
/** BEAN's mouth centre (the peak: the middle of the dropped jaw; else just under the nose) */
export const beanMouthAt = (id: number, t: number): V3 => { const h = headAt(id, t), mm = id === 3 && F(t) < 548; return at(h, 0, -(mm ? 1.6 : 0.6) * B_A * BU, 0.04); };
/** a hand point for fx / props: "bean" (his sign / pointing hand) | "mom" | "stranger" (the parcel) | "op" (the lever hand) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "mom") return at(momAt(id, t), -0.15, 0.4, 0.08);
  if (who === "stranger") return at(strangerAt(id, t), 0.25, 1.0, 0.08);
  if (who === "op") return at(LEVER_AT_W, 0, 0.44, 0);
  return at(beanAt(id, t), 0.05, 0.5, 0.08);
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
const beanW = (O: V3, P: [number, number]): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];

// ======================================================================================================================
// BEAN
// ======================================================================================================================
type BeanPlan = { s: BeanS; meme: boolean };
const beanPlan = (id: number, t: number, lt: number): BeanPlan => {
  const f = F(t), Y = yawnAt("bean", f), ph = Math.floor(f / 2) % 2, lid = blinkAt(t, 3);
  const S = (pose: SeatPose, e: Expr, o: Partial<BeanS> & { look?: [number, number] } = {}): BeanPlan => {
    const { look, ...rest } = o;
    return { s: { mode: "seat", pose, face: { e, look }, lid, light: lt, ph: 0, k: 0, ...rest }, meme: false };
  };
  // every yawn (YAWNS.bean): big ones stretch both arms, the medium one stretches one arm, the mini one none
  const yawning = (shift = 0, tilt?: number): BeanPlan | null => {
    if (Y.open <= 0.02) return null;
    // (qa) on the bus (shot 3) Mom sits screen-left of him: only the window-side arm goes up
    const y = q(Y.open, 24), pose: SeatPose = id === 3 && Y.amp >= 0.5 ? "stretch1r" : Y.amp >= 0.8 ? "stretch" : Y.amp >= 0.5 ? "stretch1" : "lap";
    return S(pose, "yawn", { yawn: y, ph, shift, tilt, lid: 0 });
  };
  if (id === 1) {
    const H = hookAt(id, t);
    if (f >= 279) { const yy = yawning(0, 0); if (yy) return yy; return S("lap", "fine", { tilt: 0, lid: 0 }); } // keeps his head centre EXACTLY on HEAD_L (the x-ray)
    if (H.warn > 0.01 && f < 100) return S(H.point > 0.5 ? "point" : "sign", f < 34 ? "talk" : H.point > 0.5 ? "smirk" : "sly", { sign: q(H.warn, 24), ph: Math.floor(f / 3) % 2 });
    if (H.lean > 0.3) return S("fold", "stern", { lid: 0 });
    const yy = yawning(); if (yy) return yy;
    if (f < 140) return S("lap", "talk");
    if (f < 180) return S("lap", "relieved");
    return S("lap", "fine");
  }
  if (id === 3) {
    const P = peakAt(id, t), So = socialAt(id, t);
    if (f < 548) return { s: { mode: "seat", pose: "meme", face: { e: "yawn" }, lid: 0, light: lt, ph, k: 0 }, meme: true };
    if (f < 556 && P.open > 0.02) return S("memeDown", "yawn", { yawn: q(P.open, 12), ph, lid: 0 });   // (qa) the arms come down WITH the closing jaw (no drop from the meme pose straight to his lap at 548)
    if (f < 572) return S("lap", "bliss");
    const yy = yawning(So.look === "stranger" ? 0.5 : -0.4); if (yy) return yy;
    if (f >= 784) return S("slump", f >= 793 ? "sleep" : "relieved");
    if (f >= 773) return S("lap", "fine", { shift: 0.3, look: [0.6, 0] });
    if (So.look === "stranger") return S("lap", f < 760 ? "curious" : "intent", { shift: 0.55, look: [1, 0] });
    if (So.look === "friend") return S("lap", "curious", { shift: -0.55, look: [-1, 0] });
    if (f >= 594 && f < 662) return S("lap", "beam", { shift: -0.4, look: [-1, 0], tilt: q(0.04 + 0.04 * Math.sin((f - 594) * 0.21 + 1.3), 25) }); // mirroring Mom's smile ("copies faces"); (qa) a gentle head bob, not a frozen still
    if (f >= 724) return S("lap", "happy", { shift: -0.3, look: [-0.8, 0] });
    return S("lap", "curious", { shift: -0.45, look: [-1, 0] });
  }
  // id 4: the sofa
  const E = endAt(id, t), G = dogAt(id, t);
  const yy = yawning(f < 1000 ? -0.35 : 0); if (yy && !(f < 1046 && E.fight > 0.3 && Y.open < 0.3)) return yy;
  if (E.fight > 0.3 && f < 1046) return S("fists", "strain2", { ph, lid: 0 });
  if (f >= 1070) return S("lap", "bliss");   // (qa) defeated + content (eyes shut, blush): not a flat neutral face at the end
  if (E.smug > 0.3) return S("hips", "sly");   // (qa) fists on hips (folded arms read as a plank in the close-up)
  if (E.turn > 0.02) return S("lap", "smirk");   // (qa) a sly half-smile, one brow up (the toothy grin read villainous)
  if (G.tag === "HUMAN") return S("tap", "proudPt", { ph: Math.floor(f / 4) % 2, tilt: -0.06 });
  if (f >= 962 && f < 987) return S("lap", "smug", { shift: -0.4 });
  if (f >= 944 && f < 962) return S("lap", "curious", { shift: -0.5, look: [-1, -0.4] });
  if (f >= 854 && f < 884) return S("lap", "beam", { shift: -0.4, look: [-1, 0.3] });
  if (f >= 938 && f < 944) return S("lap", "beam", { shift: -0.4, look: [-1, 0.3] });
  if (f < 832) return S("lap", "sly");
  return S("lap", "happy", { shift: -0.35, look: [-1, 0.3] });
};

// ======================================================================================================================
// THE FOLK (Mom, the friend, the commuters, the extras, the courier)
// ======================================================================================================================
const folkYawn = (who: Who, f: number) => {
  const Y = yawnAt(who, f);
  return { y: Y.open > 0.02 ? q(Y.open, 20) : 0, big: Y.amp >= 0.75 };
};
const mk = (d: FolkDef, seated: boolean, prop: FolkProp, arms: FolkArms, e: Expr, o: Partial<FolkS> & { look?: [number, number] } = {}): FolkS => {
  const { look, ...rest } = o;
  return { d, seated, prop, arms, face: { e, look } as FaceS, yawn: 0, ph: 0, lid: 0, light: -2.3, shift: 0, tilt: 0, suck: 0, perk: 0, ...rest };
};
const momState = (id: number, t: number): FolkS => {
  const f = F(t), Y = folkYawn("mom", f), lid = blinkAt(t, 5), ph = Math.floor(f / 2) % 2;
  if (Y.y) return mk(MOM_D, true, "book", id === 3 ? "hold" : "stretch1", "yawn", { yawn: Y.y, ph });   // (qa) shot 3: no fist up into the watermark corner
  if (id === 1) return f >= 276 ? mk(MOM_D, true, "book", "hold", "curious", { lid }) : mk(MOM_D, true, "book", "hold", "read", { lid: f >= 166 && f < 186 ? 0 : lid });   // (qa) no blink while the crane passes her
  const P = peakAt(id, t);
  if (f < 553) return mk(MOM_D, true, "book", "hold", "startle", { suck: q(P.suck, 10), shift: 0.25, look: [1, 0], ph });
  if (f < 560) return mk(MOM_D, true, "book", "hold", "calm", { shift: 0.28, look: [1, 0], lid });   // (qa) a beat between the shock and the laugh (no 2-frame snap)
  // (qa) 560-662: a laugh that settles into a warm smile at 594, with a gentle head bob + blinks (not one frozen face)
  if (f < 594) return mk(MOM_D, true, "book", "hold", "laugh", { shift: 0.3, lid, tilt: q(0.05 * Math.sin((f - 560) * 0.45), 25) });
  if (f < 662) return mk(MOM_D, true, "book", "hold", "calm", { shift: 0.4, look: [1, 0], lid, tilt: q(0.035 * Math.sin((f - 594) * 0.19), 25) });
  if (f < 686) return mk(MOM_D, true, "book", "hold", "calm", { shift: 0.3, lid });
  return mk(MOM_D, true, "book", "hold", "proudPt", { shift: 0.35, lid });
};
const friendState = (id: number, t: number): FolkS => {
  const f = F(t), Y = folkYawn("friend", f), lid = blinkAt(t, 7), ph = Math.floor(f / 2) % 2;
  const capOff = id === 3 && f >= 534;
  if (Y.y) return mk(FRIEND_D, true, "game", Y.big ? "stretch" : "stretch1", "yawn", { yawn: Y.y, ph, capOff });
  if (id === 1) return f >= 276 ? mk(FRIEND_D, true, "game", "hold", "curious", { lid }) : mk(FRIEND_D, true, "game", "hold", "gamer", { ph: Math.floor(f / 3) % 2, lid });
  const P = peakAt(id, t);
  if (f < 556) return mk(FRIEND_D, true, "game", "hold", "gasp", { suck: q(P.suck, 10), shift: 0.3, capOff, ph });
  if (f < 600) return mk(FRIEND_D, true, "game", "hold", "puzzled", { capOff, lid, look: [0, -1] });
  return mk(FRIEND_D, true, "game", "hold", "gamer", { capOff, ph: Math.floor(f / 3) % 2, lid });
};
const commState = (id: number, t: number, k: "A" | "B" | "C" | "D"): FolkS => {
  const f = F(t), who = `comm${k}` as Who, Y = folkYawn(who, f), lid = blinkAt(t, 9 + k.charCodeAt(0)), ph = Math.floor(f / 2) % 2;
  const C = chainAt(id, t), d = COMM_D[k], turn = C.turn > 0.5;
  const prop: FolkProp = k === "D" ? "paper" : "";
  if (Y.y) return mk(d, true, prop, k === "D" ? "hold" : k === "A" ? "stretch1" : k === "C" ? "stretch1r" : Y.big ? "stretch" : "stretch1", "yawn", { yawn: Y.y, ph, paperUp: 1, perk: k === "C" ? q(C.hear, 6) : 0 });   // (qa) D yawns over his paper (no fist up at the watermark), A + C stretch only the aisle-side arm (never over a neighbour's face)
  if (turn) return mk(d, true, prop, k === "D" ? "hold" : "lap", "curious", { lid, paperUp: 1 });
  switch (k) {
    case "B": return f < 184 ? mk(d, true, "", "fold", "sleep") : mk(d, true, "", "lap", "relieved", { lid });
    case "A": return C.see > 0.05 ? mk(d, true, "", "lap", "intent", { shift: -0.6, look: [-1, 0] }) : f < 190 ? mk(d, true, "", "lap", "fine", { lid, look: [0.4, 0.6] }) : mk(d, true, "", "lap", "sheepish", { lid });
    case "C": return C.hear > 0.05 ? mk(d, true, "", "lap", "startle", { perk: q(C.hear, 6), shift: -0.3, look: [-0.8, -0.3] }) : mk(d, true, "", "fold", "fine", { lid });
    default: return mk(d, true, "paper", "hold", "read", { look: [0.1, 0.9], lid: C.read > 0.05 ? 0 : lid, paperUp: 1, glow: q(C.read, 6) });
  }
};
const extraState = (_id: number, t: number, i: number): FolkS => {
  const f = F(t), Y = folkYawn("extras", f + (i % 2)), d = EXTRA_D[i], prop = EXTRA_PROP[i], ph = Math.floor(f / 2) % 2;
  if (Y.y) return mk(d, true, prop, i === 3 ? "stretch1" : "stretch", "yawn", { yawn: Y.y, ph });
  const e: Expr = i === 3 ? "snore" : i === 0 ? "fine" : i === 1 ? "happy" : "calm";
  return mk(d, true, prop, i === 0 ? "fold" : "lap", e, { lid: i === 3 ? 0 : blinkAt(t, 20 + i) });
};
const strangerState = (id: number, t: number): FolkS => {
  const f = F(t), Y = folkYawn("stranger", f), ph = Math.floor(f / 2) % 2, lid = blinkAt(t, 31);
  if (Y.y) return mk(COURIER_D, false, "parcel", "stretch1", "yawn", { yawn: Y.y, ph });
  if (id === 3) return f >= 772 ? mk(COURIER_D, false, "parcel", "shrug", "shrug", { lid }) : mk(COURIER_D, false, "parcel", "lap", "fine", { shift: -0.4, look: [-1, 0], lid });
  if (f >= 970 && f < 994) return mk(COURIER_D, false, "parcel", "lap", "puzzled", { shift: 0.2, look: [0.4, 0.8] });
  if (f >= 994) return mk(COURIER_D, false, "parcel", "shrug", "shrug", { lid });
  return mk(COURIER_D, false, "parcel", "lap", "curious", { shift: 0.2, look: [0.3, 0.8], lid });
};

// ======================================================================================================================
// THE DOG
// ======================================================================================================================
export const dogState = (id: number, t: number): DogS => {
  const f = F(t), G = dogAt(id, t), Y = yawnAt("dog", f), ph = Math.floor(f / 2) % 2;
  return { awake: q(G.awake, 12), look: q(G.look, 8), yawn: q(Y.open, 20), stare: q(G.stare, 6), wag: q(G.wag, 6), ph: G.wag > 0.05 || Y.open > 0.02 ? ph : 0, lid: f >= 1076 ? 1 : G.awake > 0.9 ? blinkAt(t, 41) : 0,   /* (qa) after the last yawn: eyes shut, content (with BEAN) */ light: -2.3, happy: G.wag > 0.3 ? 1 : 0 };
};

// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  const folk = (key: string, s: FolkS, seat: V3, sc: number, o: { yaw?: number; seated?: boolean } = {}) => {
    const st = { ...s, light: lt }, O = o.seated === false ? seat : folkOrigin(seat, sc);
    const H = folkHeadW(seat, s.d, sc, o.seated !== false);
    push(`${key}|${fkey(st)}`, (p) => drawFolk(p, st), O, sc, { yaw: o.yaw ?? 0, size: tierOf(id, t, cam, H, 1.1 * sc) });
  };
  // ---------------- BEAN (shots 1, 3, 4) ----------------
  if (id === 1 || id === 3 || id === 4) {
    const B = beanPlan(id, t, lt), s = B.s, O = beanAt(id, t), bk = fkey(s);
    const OB: V3 = [O[0], O[1] - DANGLE * BU, O[2]];
    push(`beanB|${bk}`, (p) => drawBeanBody(p, s), OB, BEAN_SC, { yaw: 0 });
    const HW = beanW(O, SIT_HEAD);
    if (B.meme) {
      const HO: V3 = [HW[0], HW[1] - (975 - MEME_CY) * SU * MEME_S, O[2] + 0.02];
      push(`beanM|${bk}`, view(BU, O, MEME_S, HO, (p) => drawBeanMemeHead(p, s)), HO, MEME_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    } else {
      const HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.02];
      push(`beanH|${bk}`, view(BU, O, HEAD_S, HO, (p) => drawBeanSeatHead(p, s)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.0) });
    }
  }
  if (id === 1 || id === 3) {
    // ---------------- the bus: Mom, the friend, commuters, extras, the stranger at the stop ----------------
    folk("mom", momState(id, t), momAt(id, t), MOM_SC);
    folk("friend", friendState(id, t), FRIEND_AT, FRIEND_SC);
    (["A", "B", "C", "D"] as const).forEach((k) => folk(`comm${k}`, commState(id, t, k), COMM_AT[k], COMM_SC));
    EXTRAS_AT.forEach((P, i) => folk(`extra${i}`, extraState(id, t, i), P, COMM_SC));
    if (id === 3 && busAt(id, t).out < 40) folk("stranger", strangerState(id, t), strangerAt(id, t), STRANGER_SC, { seated: false, yaw: -Math.PI / 2 + 0.35 });
  } else if (id === 2) {
    // ---------------- inside the head: the operator (HQ) + the jaw crew (the mouth) ----------------
    const C = coolAt(id, t), OP = opAt(id, t);
    const pose: OpPose = f < 322 ? "hot" : f < 330 ? "wait" : f < 368 ? "read" : f < 380 ? "yank" : f < 498 ? "wait" : C.bliss > 0.3 ? "bliss" : "phew";
    const leverHand = (): [number, number] => { const a = 1.1 * C.lever, kx = (LEVER_AT_W[0] - OP[0]) / (SU * OP_SC), ky = (LEVER_AT_W[1] + 0.44 * Math.cos(a) - OP[1]) / (SU * OP_SC); return [300 + kx * 1.1, 975 - ky * 1.08]; };
    const os: OpS = { pose, ph: Math.floor(f / 3) % 2, hand: pose === "yank" ? leverHand() : [0, 0], light: lt, lid: pose === "bliss" ? 0 : blinkAt(t, 11), look: [0, 0.2], k: pose === "read" ? (f >= 360 ? 1 : 0) : 0, sweat: q(C.sweat, 4), fog: f < 330 ? 1 : f < 368 ? 0.5 : q(C.heat, 4) * 0.4 };
    if (pose === "read" || pose === "wait") os.ph = 0;
    push(`op|${fkey(os)}`, view(SU * OP_SC, OP, OP_SC * OP_PAD, OP, (p) => drawOp(p, os)), OP, OP_SC * OP_PAD, { yaw: 0, cap: 2048 });   // (qa) drawn on a 1.4x card: the fanning clipboard + the yank fist never hit the card edges
    blob(out, OP[0], OP[1], OP[2], 0.8, 1);
    // the jaw crew at the winch: cranks 398-417 (turbo near the end), thumbs-up after the CLANG, hangs on in the blast (hat off 440)
    const cp: WorkerPose = f < 410 ? "crank" : f < 418 ? "turbo" : f < 434 ? "thumbs" : f < 476 ? "crank" : "huh";
    const ang = f < 398 ? 0 : f < 418 ? (f - 398) * 0.9 : f >= 434 && f < 476 ? (f % 2) * 0.3 : 0, ph = Math.floor(f / 2) % 2;
    const hand: [number, number] = [470 + 70 * Math.cos(ang), 560 + 70 * Math.sin(ang)];
    const ws: WorkerS = { pose: cp, ph, hand, ghosts: cp === "turbo" ? [[470 + 70 * Math.cos(ang - 1), 560 + 70 * Math.sin(ang - 1)], [470 + 70 * Math.cos(ang - 2), 560 + 70 * Math.sin(ang - 2)]] : [], light: lt, lid: blinkAt(t, 13), look: [0.6, 0], crew: true, hatOff: f >= 440 ? 1 : 0 };
    const wkey = fkey({ ...ws, ghosts: ws.ghosts.length, ang: qz(ang) });
    push(`crew|${wkey}`, (p) => { crankWheel(p, ang); drawWorker(p, ws); }, CREW_AT, CREW_SC, { yaw: 0, cap: 1280 });
    blob(out, CREW_AT[0], CREW_AT[1], CREW_AT[2], 0.8, 1);
  }
  if (id === 4) {
    // ---------------- the room: the dog on its bed, the stranger at the window ----------------
    const ds = dogState(id, t), dsl = { ...ds, light: lt };
    push(`dog|${fkey(dsl)}`, (p) => drawDog(p, dsl), DOG_AT, DOG_SC, { yaw: 0, size: tierOf(id, t, cam, headAt(id, t, "dog"), 0.6) });
    if (f >= 926 && f < 1032) folk("strangerW", strangerState(id, t), strangerAt(id, t), STRANGER_SC, { seated: false, yaw: 0 });
  }
  return out;
};
/** the winch crank on the crew's card (behind his hands): a spoked wheel + a handle at angle ang */
const crankWheel = (p: Pen, ang: number) => {
  p.ell(470, 560, 92, 92, "#9aa4b8", 5); p.ell(470, 560, 70, 70, "#c8d0dc", 4);
  for (let k = 0; k < 6; k++) { const a = ang + (k * Math.PI) / 3; p.stroke([[470, 560], [470 + 70 * Math.cos(a), 560 + 70 * Math.sin(a)]], 8, INK); }
  p.ell(470, 560, 18, 18, "#ffd23a", 4);
  local(p, 470 + 70 * Math.cos(ang), 560 + 70 * Math.sin(ang), 0, () => p.ell(0, 0, 16, 16, "#e8302a", 4));
};
