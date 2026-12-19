// OWNER: agent c (cast). THE RIGS of "Pitbull": every character's pose + mood as pure functions of (id, t) keyed off story state, solved into
// CARD UNITS (cast_pb.ts paints them). Arms: a pose library in body metres (palm-centre targets, mitten angles, open-ness, elbow poles),
// blended on the SHORTEST path with a LIFTED transit (mixA), clamped to CHEST height, then solved by 2D IK at exact lengths.
// SAFETY: mittens only (open four-lobe palms / smooth paddle fists), short bent sleeved arms, every hand + transition at chest height or
// above (folded arms at the chest = the cool default), never across a face; greetings / cheers = BOTH palms; no lone digit, no thumbs-up.
import {
  V3, FPS, SHOTS, pbAt, shadesAt, dropAt, windAt, phoneAt, ticketAt, writerAt, mayorAt, keyAt, blinkAt, beatPh, k1, KEY_L, SIT_HEAD_DY,
  PB_SIT, PB_ISLE_STAND, SUIT_H, anchorAt, Pl, PB_STAGE, PB_PKG, PB_DOOR, planeAt, cycSin, wrapF,
} from "./story";
import { P2, lerp, cl01 } from "./cast_kit";
import { U, M, uY, ik2, palmOff, ArmD, PbBody, PbFace, MS_PB, MS_SM, WrFace, lerpAng, sm, MSize } from "./cast_pb";

// ---------------- the pose kit ----------------
/** an arm pose in body metres: palm-centre target W, mitten angle a (0 = fingers up, + = toward screen-right), open-ness fl, elbow pole */
export type AP = { W: P2; a: number; fl: number; pole: P2 };
const ap = (x: number, y: number, a: number, fl: number, pole: P2): AP => ({ W: [x, y], a, fl, pole });
/** mirror a pose for the other arm */
const mir = (A: AP): AP => ({ W: [-A.W[0], A.W[1]], a: -A.a, fl: A.fl, pole: [-A.pole[0], A.pole[1]] });
/** blend two poses: the target + pole lerp, the mitten angle on the shortest path, the transit LIFTED (an arm never swings low) */
export const mixA = (a: AP, b: AP, u0: number, lift = 0.05): AP => {
  const u = cl01(u0);
  if (u <= 0) return a;
  if (u >= 1) return b;
  return { W: [lerp(a.W[0], b.W[0], u), lerp(a.W[1], b.W[1], u) + lift * Math.sin(Math.PI * u)], a: lerpAng(a.a, b.a, u), fl: lerp(a.fl, b.fl, u), pole: [lerp(a.pole[0], b.pole[0], u), lerp(a.pole[1], b.pole[1], u)] };
};
/** solve an arm (units): shoulder S (units), pose A in metres relative to the body frame (x0 units, dy metres); chestMin (metres) clamp */
export const solveA = (S: P2, A: AP, x0: number, dy: number, l1: number, l2: number, ms: MSize, chestMin: number): ArmD => {
  const Pc: P2 = [x0 + M(A.W[0]), uY(Math.max(chestMin, A.W[1]) + dy)], off = palmOff(A.a, ms);
  const [E, W] = ik2(S, [Pc[0] - off[0], Pc[1] - off[1]], M(l1), M(l2), [A.pole[0], -A.pole[1]]);
  return { S, E, W, a: A.a, fl: A.fl };
};

// ======================================================================================================================
// PITBULL
// ======================================================================================================================
const PB_HIP = 0.86, PB_SH = 1.27, PB_NECK = 1.335, PB_HEAD = 1.56, PB_SX = 0.205, L1 = 0.27, L2 = 0.25, CHEST = 1.0;
const SIT_DY = 0.46 + SIT_HEAD_DY - PB_HEAD;
// the pose library (his RIGHT arm = screen-left; the left = mir)
// THE COOL POSE (replaces the folded arms): his right fist straightens the tie knot under the chin (elbow out + down), his left fist rests
// across the chest; smooth fists, cuffs along the forearm, no upright bar anywhere
const FOLD_R = ap(-0.05, 1.235, 0.85, 0, [-1, -1]), FOLD_L = ap(0.045, 1.085, -1.45, 0, [1, -1]);
const SHRUG_R = ap(-0.43, 1.21, -1.15, 1, [0, -1]);
const TADA_R = ap(-0.52, 1.27, -0.75, 1, [-0.2, -1]);
const PALMS_R = ap(-0.5, 1.33, -0.65, 1, [-0.2, -1]);
const PHONE_R = ap(-0.088, 1.13, 1.5, 0, [-1, -1]);
const TICK_L = ap(0.34, 1.11, 0.9, 1, [0.6, -1]);
const TOSS_L = ap(0.47, 1.16, 1.2, 1, [0.6, -1]);
const PUMP_L = ap(0.46, 1.32, 0.5, 1, [0.3, -1]), WOW_L = ap(0.17, 1.17, 0.3, 1, [1, -1]);

export type PbKey = { c: P2; th: number; L: number; k: number; a: number; shine: number };
export type PbRig = {
  id: number; f: number; sit: number; sq: number; B: PbBody; F: PbFace; arms: [ArmD, ArmD]; legs: { hip: P2[]; knee: P2[]; ankle: P2[] }; lap: boolean;
  phone: { c: P2; k: number; glow: number; tilt: number } | null; mic: { c: P2; a: number } | null; key: PbKey | null; ticketPalm: P2;
};
/** where Pitbull stands in shot id (world: his soles / the card origin) */
export const pbOrigin = (id: number, t: number): V3 => {
  const f = t * FPS, pl = SHOTS[id - 1].place;
  if (pl === "isle") {
    const st = id === 1 ? k1(f, [[128, 0], [146, 1]]) : 0, A = Pl("isle", PB_SIT[0], 0, PB_SIT[2]), Bp = Pl("isle", PB_ISLE_STAND[0], 0, PB_ISLE_STAND[2]);
    return [lerp(A[0], Bp[0], st), dropAt(t).hop, lerp(A[2], Bp[2], st)];
  }
  if (pl === "hangar") { const u = k1(f, [[1352, 0], [1366, 1]]); return Pl("hangar", lerp(PB_STAGE[0], PB_PKG[0], u), PB_STAGE[1] + 0.025 * Math.abs(Math.sin(Math.PI * 3 * cl01((f - 1352) / 14))), lerp(PB_STAGE[2], PB_PKG[2], u)); }
  if (pl === "kodiak") { const u = k1(f, [[1279, 0], [1289, 1]]); return Pl("kodiak", PB_DOOR[0], PB_DOOR[1] + 0.03 * Math.sin(Math.PI * u), lerp(PB_DOOR[2] - 0.22, PB_DOOR[2], u)); } // in the doorway as the leaf swings open (it wipes him into view), then one step out onto the landing }
  return anchorAt("pb", id);
};
/** Pitbull's rig (units on his card). kp: world -> his HANDS-card units (shot 10: the key grips handed over in world space) */
export const pbRig = (id: number, t: number, keyGrips?: (who: "pb" | "mayor") => { g: [P2, P2]; w: number; a: [number, number] } | null): PbRig => {
  const f = Math.round(t * FPS * 100) / 100, A = pbAt(t), Sh = shadesAt(t), D = dropAt(t), pl = SHOTS[id - 1].place;
  const sit = pl === "isle" ? A.sit : 0, dy0 = SIT_DY * sm(sit);
  // the body bounce: performing on the beat (shot 9), the ta-da pop
  const beat = id === 9 ? Math.pow(1 - beatPh(f), 3) * A.perform : 0;
  const dy = dy0 - 0.018 * beat + 0.012 * A.tada * Math.max(0, Math.sin(Math.PI * cl01((f - 148) / 10)));
  const shrugUp = 0.035 * A.shrug;
  const x0 = 300;
  const B: PbBody = {
    hip: uY(PB_HIP + dy), sh: uY(PB_SH + dy + shrugUp), sx: PB_SX, neck: uY(PB_NECK + dy + shrugUp * 0.5), hc: [x0, uY(PB_HEAD + dy - 0.015 * A.shrug)], tilt: 0, hs: 1,
    tie: windAt(t).flap * windAt(t).gust, lean: 0, x0,
  };
  // ---- the face ----
  const reading = id === 6 ? k1(f, [[986, 0], [992, 1], [1003, 1], [1009, 0]]) : 0;
  let tilt = 0.07 * A.shrug - 0.04 * A.tada + A.shakeAng * 0.9 - 0.05 * A.perform * (id === 9 ? 1 : 0) + 0.03 * Math.sin(f * 0.0) ;
  let lookX = (id === 10 ? 0.55 : 0) + A.shakeAng * -3 + (id === 9 && f > 1360 ? 0.4 : 0);
  if (id === 9 && f <= 1360) lookX += -0.25 * A.perform;
  tilt += id === 10 ? 0.04 : 0;
  const up = A.lookUp - 0.5 * reading;
  const peekLook: P2 = id === 6 ? [0, lerp(0.8, 0, k1(f, [[1003, 0], [1009, 1]]))] : id === 9 ? [0.7, 0.2] : [0, 0];
  const Fc: PbFace = { grin: A.grin, cool: 1, wow: A.wow, down: Sh.down, glint: Sh.glint, look: peekLook, blink: blinkAt(t, "pb"), up, lookX: id === 10 ? -0.55 : lookX };
  B.tilt = tilt; B.hc = [B.hc[0] + M(0.012) * Math.sin(tilt * 4), B.hc[1] + M(0.012) * reading];
  // ---- the arms ----
  const SR: P2 = [x0 - M(PB_SX), uY(PB_SH + dy + shrugUp)], SL: P2 = [x0 + M(PB_SX), uY(PB_SH + dy + shrugUp)];
  let R: AP = FOLD_R, L: AP = FOLD_L;
  const blend = (r: AP, l: AP, w: number, lift = 0.05) => { if (w > 0.001) { R = mixA(R, r, w, lift); L = mixA(L, l, w, lift); } };
  let phone: PbRig["phone"] = null, mic: PbRig["mic"] = null, key: PbKey | null = null;
  if (id === 1) { blend(SHRUG_R, mir(SHRUG_R), sm(A.shrug)); blend(TADA_R, mir(TADA_R), sm(A.tada)); }
  if (id === 6) {
    blend(PHONE_R, mir(PHONE_R), sm(A.phone), 0.03);
    blend(PALMS_R, mir(PALMS_R), sm(A.palms));
    // the ticket pops into his LEFT palm while BOTH palms are still up (1116-1121); both arms come down together, the left one holding the
    // ticket at chest height (1120-1127); a chest-height push-toss 1128-1134 (release 1134), the arm drops to the cool pose by 1139
    const tk = k1(f, [[1120, 0], [1127, 1], [1135, 1], [1139, 0]]);
    if (tk > 0.001) L = mixA(L, TICK_L, sm(tk), 0.02);
    if (A.toss > 0.001) L = mixA(L, TOSS_L, sm(A.toss), 0.02);
  }
  if (id === 8) blend(TADA_R, mir(TADA_R), sm(A.greet));
  if (id === 9) {
    const pump = Math.pow(1 - beatPh(f), 2) * 0.045;
    // performing = BOTH open palms pumping at shoulder height on the beat (no mic: story perform)
    L = { ...PUMP_L, W: [PUMP_L.W[0], PUMP_L.W[1] + pump] }; R = mir(L);
    const post = k1(f, [[1350, 0], [1362, 1]]);
    R = mixA(R, FOLD_R, post, 0.02); L = mixA(L, FOLD_L, post, 0.02);
    L = mixA(L, WOW_L, sm(A.wow), 0.02); R = mixA(R, mir(WOW_L), sm(A.wow), 0.02);
  }
  const KR = (w: number, gR: P2, gL: P2, aR: number, aL: number) => {
    // grips given in body metres (standing frame, before dy)
    blend({ W: gR, a: aR, fl: 0, pole: [-1, -1] }, { W: gL, a: aL, fl: 0, pole: [1, -1] }, w, 0.02);
  };
  if (id === 10 && keyGrips) {
    const G = keyGrips("pb");
    if (G && G.w > 0.001) KR(sm(G.w), G.g[0], G.g[1], G.a[0], G.a[1]);
  }
  if (id === 11) {
    // THE KEY over his RIGHT shoulder (screen-left): the bow low at his chest in both fists, the shaft up past the shoulder (never across
    // the face), the bit up behind the shoulder
    const Kk = keyAt(t), ks = A.keyShoulder, gone = Kk.gone;
    const th = 0.62, L0 = KEY_L, dir: P2 = [Math.cos(th), -Math.sin(th)];
    const bow: P2 = [0.13, 1.1], cM: P2 = [bow[0] - dir[0] * (L0 / 2 - 0.12), bow[1] - dir[1] * (L0 / 2 - 0.12)];
    const gp = (s: number): P2 => [cM[0] + dir[0] * s, cM[1] + dir[1] * s];
    const g1 = gp(0.13), g2 = gp(0.035);
    KR(ks > 0.999 ? 1 : sm(ks), g2, g1, th, th);
    const kOn = 1 - gone;
    if (kOn > 0.01) key = { c: [x0 + M(cM[0]), uY(cM[1] + dy)], th, L: M(L0), k: 1 - 0.3 * gone, a: kOn, shine: 0 };
  }
  const arms: [ArmD, ArmD] = [solveA(SR, R, x0, dy, L1, L2, MS_PB, CHEST), solveA(SL, L, x0, dy, L1, L2, MS_PB, CHEST)];
  // held items
  if (id === 6) {
    const Ph = phoneAt(t);
    if (Ph.k > 0.01) {
      const pR = palmPt(arms[0], MS_PB), pL = palmPt(arms[1], MS_PB), buzz = Ph.buzz * Math.sin(f * 3.1) * M(0.006);
      phone = { c: [(pR[0] + pL[0]) / 2 + buzz, (pR[1] + pL[1]) / 2 - M(0.01)], k: Ph.k, glow: Ph.glow, tilt: buzz * 0.002 };
    }
  }
  // (no mic: the story performs with both open palms)
  // ---- the legs ----
  const lap = sit > 0.5, su = sm(sit);
  const lg = (sd: number) => ({
    hip: [x0 + sd * M(lerp(0.095, 0.1, su)), uY(lerp(PB_HIP - 0.02, SUIT_H + 0.2, su) + (dy - dy0))] as P2,
    knee: [x0 + sd * M(lerp(0.1, 0.165, su)), uY(lerp(0.46, SUIT_H + 0.1, su))] as P2,
    ankle: [x0 + sd * M(lerp(0.11, 0.17, su)), uY(0.085)] as P2,
  });
  const lr = lg(-1), ll = lg(1);
  return {
    id, f, sit, sq: D.squash, B, F: Fc, arms, legs: { hip: [lr.hip, ll.hip], knee: [lr.knee, ll.knee], ankle: [lr.ankle, ll.ankle] }, lap, phone, mic, key,
    ticketPalm: palmPt(arms[1], MS_PB),
  };
};
export const palmPt = (A: ArmD, s: MSize): P2 => { const o = palmOff(A.a, s); return [A.W[0] + o[0], A.W[1] + o[1]]; };
/** the standing-frame body numbers (contracts) */
export const PB_BODY = { PB_HIP, PB_SH, PB_HEAD, SIT_DY };

// ======================================================================================================================
// THE WRITER (seated; his hip line WRITER_SEAT; head SIT_HEAD_DY above it)
// ======================================================================================================================
const WR_SEAT = 0.5, WR_HEAD = WR_SEAT + SIT_HEAD_DY, WR_SH = WR_HEAD - 0.29, WR_SX = 0.19;
const DESK_R = ap(-0.16, 0.87, 1.25, 0, [-1, -1]), LEAN_R = ap(-0.13, 0.875, 1.3, 0, [-1, -1]), CATCH_R = ap(-0.085, 0.96, 1.4, 0, [-1, -1]);
export type WrRig = { f: number; hc: P2; tilt: number; hs: number; sh: number; F: WrFace; arms: [ArmD, ArmD]; catchPt: P2 };
export const wrRig = (id: number, t: number): WrRig => {
  const f = Math.round(t * FPS * 100) / 100, W = writerAt(t), x0 = 300;
  const bounce = W.delighted * 0.012 * Math.abs(Math.sin(((f - 1176) / 9) * Math.PI));
  const lean = sm(W.lean), sur = sm(W.surprised);
  const dy = -0.035 * lean + bounce + 0.012 * sur;
  const sh = uY(WR_SH + dy * 0.6);
  const hc: P2 = [x0 - M(0.03) * W.lookWin, uY(WR_HEAD + dy)];
  const blink = blinkAt(t, "writer");
  const narrow = sm(W.narrow), wig = W.wiggle;
  let lid = Math.max(blink, 0.42 * narrow);
  if (W.delighted > 0.5) lid = 0.95;
  const F: WrFace = {
    lidL: lid, lidR: lid, look: [lerp(0.15 * narrow, -0.9, W.lookWin), lerp(0.25 * lean, -0.25, W.lookWin)], wide: sur > 0.3 && W.delighted < 0.5 ? sur : 0,
    browL: 0.55 * sur + 0.5 * Math.max(0, wig) + 0.15 * narrow, browR: 0.55 * sur + 0.5 * Math.max(0, -wig) - 0.25 * narrow + 0.35 * narrow * (1 - Math.abs(wig)),
    mouth: sur > 0.5 && W.delighted < 0.5 ? "wavy" : W.delighted > 0.3 ? "grin" : W.grin > 0.05 ? "smirk" : "smile", mk: Math.max(W.grin, W.delighted), blush: 0.2 + 0.5 * W.delighted + 0.3 * W.grin,
  };
  const SR: P2 = [x0 - M(WR_SX), uY(WR_SH + dy * 0.6)], SL: P2 = [x0 + M(WR_SX), uY(WR_SH + dy * 0.6)];
  let R = DESK_R, L = mir(DESK_R);
  R = mixA(R, LEAN_R, lean, 0.02); L = mixA(L, mir(LEAN_R), lean, 0.02);
  const ck = sm(W.catch);
  R = mixA(R, CATCH_R, ck, 0.03); L = mixA(L, mir(CATCH_R), ck, 0.03);
  const cy = W.delighted * 0.012 * Math.abs(Math.sin(((f - 1176) / 9) * Math.PI));
  if (cy) { R = { ...R, W: [R.W[0], R.W[1] + cy] }; L = { ...L, W: [L.W[0], L.W[1] + cy] }; }
  const arms: [ArmD, ArmD] = [solveA(SR, R, x0, 0, 0.16, 0.14, MS_SM, 0.82), solveA(SL, L, x0, 0, 0.16, 0.14, MS_SM, 0.82)];
  const pR = palmPt(arms[0], MS_SM), pL = palmPt(arms[1], MS_SM);
  void id;
  return { f, hc, tilt: -0.07 * W.lookWin + 0.03 * narrow + 0.04 * W.delighted * Math.sin(((f - 1176) / 9) * Math.PI), hs: 1 + 0.04 * lean, sh, F, arms, catchPt: [(pR[0] + pL[0]) / 2, (pR[1] + pL[1]) / 2] };
};
/** the writer's catch point (body metres: where the ticket lands between his mittens) */
export const WR_CATCH: P2 = [0, CATCH_R.W[1]];

// ======================================================================================================================
// THE MAYOR (standing at MAYOR_PT; presents THE KEY at chest, hands it over, claps with palms at chest)
// ======================================================================================================================
const MY_HIP = 0.82, MY_SH = 1.22, MY_HEAD = 1.5, MY_SX = 0.21;
export type MyRig = { f: number; hc: P2; tilt: number; sh: number; hip: number; lookX: number; lid: number; smile: number; arms: [ArmD, ArmD] };
export const myRig = (t: number, keyGrips?: (who: "pb" | "mayor") => { g: [P2, P2]; w: number; a: [number, number] } | null): MyRig => {
  const f = Math.round(t * FPS * 100) / 100, Mo = mayorAt(t), x0 = 300;
  const clap = sm(Mo.clap), cph = Mo.clapPh, gap = 0.03 + 0.065 * Math.abs(Math.cos(Math.PI * cph));
  const bob = 0.006 * clap * Math.abs(Math.sin(Math.PI * cph));
  const SR: P2 = [x0 - M(MY_SX), uY(MY_SH + bob)], SL: P2 = [x0 + M(MY_SX), uY(MY_SH + bob)];
  // rest: open palms at chest (proud, ready to clap); the clap: palms meet at the chest centre on the beat
  let R = ap(-0.16, 1.08, -0.4, 1, [-1, -1]), L = mir(R);
  const CL_R = ap(-gap, 1.1, 1.25, 1, [-1, -1]);
  R = mixA(R, CL_R, clap, 0.02); L = mixA(L, mir(CL_R), clap, 0.02);
  const G = keyGrips ? keyGrips("mayor") : null;
  if (G && G.w > 0.001) { const w = sm(G.w); R = mixA(R, { W: G.g[0], a: G.a[0], fl: 0, pole: [-1, -1] }, w, 0.02); L = mixA(L, { W: G.g[1], a: G.a[1], fl: 0, pole: [1, -1] }, w, 0.02); }
  const arms: [ArmD, ArmD] = [solveA(SR, R, x0, 0, 0.25, 0.24, MS_SM, 0.98), solveA(SL, L, x0, 0, 0.25, 0.24, MS_SM, 0.98)];
  return { f, hc: [x0, uY(MY_HEAD + bob)], tilt: -0.04 + 0.03 * Math.sin(f * 0.05), sh: uY(MY_SH + bob), hip: uY(MY_HIP), lookX: 0.6, lid: blinkAt(t, "mayor"), smile: 0.7 + 0.3 * clap, arms };
};
export const MY_BODY = { MY_HIP, MY_SH, MY_HEAD };
void cycSin; void wrapF; void planeAt; void MS_SM;
