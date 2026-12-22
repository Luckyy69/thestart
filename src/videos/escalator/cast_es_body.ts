// OWNER: agent c (cast). BEAN + PAL of "Escalator": each ONE character on THREE camera-exact layers of the same card (BODY: sweater + head + face; LAP: the two short chunky trouser legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt (through cast_es_act actAt: + the hair spring).
// THE TWO HALVES: the UPPER half (sweater, arms, head) is bent along ONE curved spine (Pose.top = how far the head is ahead of / behind the hips) and the whole body leans about the feet
// (Pose.lean); the LOWER half: each shoe stands exactly on its world point (Pose.footL / footR, story FALLS), the trousers run from the leaned waist down to the planted shoes. The waist is
// always connected and covered by the sweater's hem.
//   COSTUMES: BEAN metro (sunny sweater with a cream band, cobalt trousers, coral shoes) / labcoat (white coat); PAL (violet striped sweater, orange trousers, sky shoes).
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts, mix } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, Proj, rotH, sm, projector, camOf, F } from "./cast_es_kit";
import { V3, FPS, BEAT, cycSin, seatAt, Costume, Foot, jolt, FALLS, CUTS, TOTAL, footAt, hookSide, clockOf, smooth } from "./story";
import { actAt } from "./cast_es_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_es_head";
import { Card, worldU } from "./fx_cam";

const P = { cuff: "#ffffff", sole: "#fff6e6" };
/** costume: sweater, sweater shade, trousers, trouser shade, shoe, shoe shade */
const COS: Record<Costume, [string, string, string, string, string, string]> = { metro: ["#ffd23a", "#eb9f26", "#3a56d8", "#27368f", "#ff5a4a", "#b8323c"], labcoat: ["#ffffff", "#c9cfe8", "#3a56d8", "#27368f", "#ff5a4a", "#b8323c"], pal: ["#8a5cff", "#5a34c0", "#ff8a2e", "#c9561c", "#49c2ff", "#2470cc"], hog: ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff"] };
export type Sitter = "bean" | "pal";
export const SEAT_SC = 1;
/** a character's live base (world) at t (poseAt.p; the hop is drawn on the card) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => { const o = t < 0 ? null : actAt(who, t); return o && o.on ? o.p : seatAt(who, id); };
/** a character's card for shot id at t: its origin = his LIVE base, turned to face the shot camera (a 2D cut-out never seen edge-on). Card units are metres x UM
 *  about that base (x = 300 + dx * UM, y = 975 - dy * UM). */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C;
  return { O: b, S: SEAT_SC, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs / lap, the hands in front of the chest */
export const LAP_DZ = 0.45, HAND_DZ = 0.5;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;
/** the back light per shot (the place's own warm / cool / violet edge) */
export const RIM_C: Record<number, string> = { 1: "#ffd89a", 2: "#ffd89a", 3: "#ffe2a8", 4: "#9ad0ff", 5: "#fff0a0", 6: "#ffd89a" };

/** ... and through the turn to blue: the warm window edge -> the cool edge of the covered hall */
export const rimAt = (id: number, f: number) => (id === 2 && f > BEAT.cloud0 ? mix(RIM_C[2], RIM_C[4], smooth((f - BEAT.cloud0) / (BEAT.cloud1 - BEAT.cloud0))) : RIM_C[id] ?? RIM_C[1]);

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
/** THE SPINE: ONE elastic curve of constant length (+ a little rubber stretch) from just under the hips to the head's centre: it bends most at the waist and carries the chest, the collar and the
 *  head on its own axis (so the collar can never leave the chin). top = the head's sideways offset (m). Returns [dx, y, angle] at `by` metres above the hips. */
const TB = 0.1, SPN = 28, BEND = 0.42;
const spines = new Map<number, [number, number][]>();
const spineOf = (top0: number): { q: [number, number][]; th: number } => {
  const top = Math.round(top0 * 2000) / 2000, a = Math.abs(top), L = (HEAD_UP + TB) * (1 + 0.36 * a * a), run = (th: number): [number, number][] => { const o: [number, number][] = [[0, -TB]]; let x = 0, y = -TB; for (let i = 0; i < SPN; i++) { const an = th * Math.pow((i + 0.5) / SPN, BEND); x += (Math.sin(an) * L) / SPN; y += (Math.cos(an) * L) / SPN; o.push([x, y]); } return o; };
  let lo = 0, hi = 1.45; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (run(m)[SPN][0] < a) lo = m; else hi = m; }
  const th = Math.sign(top) * lo; let q = spines.get(top); if (!q) { q = run(lo).map(([x, y]) => [Math.sign(top) * x, y]); spines.set(top, q); if (spines.size > 300) spines.delete(spines.keys().next().value as number); } return { q, th };
};
const spMemo: { top: number; s: ReturnType<typeof spineOf> } = { top: NaN, s: { q: [], th: 0 } };
const spine = (top: number, by: number): [number, number, number] => {
  if (spMemo.top !== top) { spMemo.top = top; spMemo.s = spineOf(top); }
  const { q, th } = spMemo.s, u = ((by + TB) / (HEAD_UP + TB)) * SPN; if (u <= 0) return [0, by, 0];
  const i = Math.min(SPN - 1, Math.floor(u)), k = u - i, A = q[i], B = q[i + 1]; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, th * Math.pow(Math.min(1, u / SPN), BEND) * smooth(u / 5)];
};
/** sway = the PELVIS swings under a still chest (the legs' own march): it fades out by the ribs */
const bodyU = (hip: P2, top: number, bx: number, by: number, sway = 0): P2 => { const [dx, y, a] = spine(top, by), w = Math.max(0, 1 - Math.max(0, by + 0.06) / 0.5); return U(hip[0] + dx + sway * w * w * (3 - 2 * w) + bx * Math.cos(a), hip[1] + y - bx * Math.sin(a)); };
const SH_X = 0.15, SH_Y = 0.455;
/** the lowest a mitten may ever be (world y for a hip at HIP_Y): chest height; YO = the drawn character's hip offset (floor / seat) */
const CHEST_MIN = 0.86;
let YO = 0;

// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
const MW = M(0.053), ML = M(0.056), MC = M(0.052), ARM_K = 0.66;
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  // the arms are ~20 % SHORTER than the kit's (short chunky cartoon arms with a clear elbow bend; the mittens rest at the belly side)
  const [E, W] = ik3(S3, Wt, L_UP * ARM_K, L_FORE * ARM_K, pole);
  return { S3, E3: E, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands on card point Pc at depth z (m toward the lens), mitten angle a; never below chest height */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0, low = false): MArm => {
  // (low = the relaxed REST pose only: a smooth fist hanging at the SIDE, out from the body, may sit under chest height)
  const Pq: P2 = low ? Pc : [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + YO)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};

export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; top: number; feet: { u: P2; ang: number; air: number }[]; hc: P2; tilt: number; hs: number; br: number; h: HeadS;
  armR: MArm; armL: MArm; floor: number; shoeSq: number; sq: number; lean: number; cos: Costume; rimC: string; twist: number; shrug: number;
  /** THE LOWER HALF's own life: the pelvis' swing (m), the hem's tilt (m at its edge, + = the right side up) and bounce (m) */
  sway: number; hemT: number; hemB: number;
  /** how clearly the two legs part (0 = one closed block .. 1): eased over +-3 frames, so the seam never pops */
  ap: number;
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number, C: V3): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t), K = seatK(who, id, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), top = o.top, yaw = 0.76 * o.turn, rimC = rimAt(id, f);
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, top, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)], ba = spine(top, HEAD_UP)[2];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt + 0.42 * ba, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, top, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent; they float a little out + up in a lurch (soft limits: a bent arm beside the belly, never a straight sideways one, never up at
  // the chest or the face), and they hang from the bent spine (so they never cross the body)
  const out = (bean ? 0.255 : 0.25) / Math.max(1, 1 - 0.75 * o.sq), LO = (v: number) => (v < 0.03 ? Math.max(-0.02, v) : 0.03 + 0.035 * (1 - Math.exp(-(v - 0.03) / 0.035))), LU = (v: number) => (v < 0.03 ? Math.max(-0.04, v) : 0.03 + 0.05 * (1 - Math.exp(-(v - 0.03) / 0.05)));
  // (they arrive LATE: o.dr = where the chest was 2-3 frames ago; the inner arm never slides over the belly) and stay short + bent (never pulled straight in a big lean)
  // (cam pass: the arm on the RISING side of a lean sinks along the body, so its mitten stays by the belly and never rides up beside the shoulder)
  const tipA = Math.atan(top / 0.62) + o.lean, sink = (sd: -1 | 1) => Math.min(0.16, 0.26 * Math.max(0, -sd * tipA));
  const target = (sd: -1 | 1, a: [number, number]): P2 => { const trail = bean && sd < 0 && f >= 484 && f < 535 ? sm((Math.abs(tipA) - 0.35) / 0.3) : 0, S = bodyU(hip, top, sd * SH_X, SH_Y), q = bodyU(hip, top, sd * (out + 0.075 * trail + LO(a[0]) + Math.max(-0.012, Math.min(0.05, sd * 0.5 * o.dr))) - 0.05 * o.hl, 0.24 - sink(sd) + LU(a[1]) + 0.6 * o.shrug + 0.03 * Math.max(-0.6, o.hy) + Math.min(0.03, 0.12 * Math.abs(o.dr))), dx = q[0] - S[0], dy = q[1] - S[1], d = Math.hypot(dx, dy), m = M(0.262 + 0.25 * sink(sd) + 0.05 * trail); return d > m ? [S[0] + (dx * m) / d, S[1] + (dy * m) / d] : q; };
  const arm = (sd: -1 | 1, a: [number, number]) => armTo(J, S3(sd), target(sd, a), 0.13, Math.PI - sd * (0.16 + 1.2 * a[0] + 1.1 * Math.max(0, a[1])), [sd * 0.42, 0.3, -0.85], 0, true);
  // THE SHOES: their world points as the lens sees them on his card, side by side, + the lift (the march lifts the knees a little higher than the table's path)
  // A LIFTED SHOE RISES STRAIGHT UNDER THE BODY: hardly sideways from its place under the hip, never more than a third of the leg high, the toe a touch down; the heels rise in the big lean
  const tip = Math.max(0, Math.abs(o.lean) - 0.1) * 3 * Math.sign(o.lean), side = (v: number, air: number) => { const L = 0.075 - 0.05 * air; return L * Math.tanh(v / L); }, cap = o.hop + 0.19, high = (y: number) => (y < cap - 0.04 ? y : cap - 0.04 + 0.04 * (1 - Math.exp(-(y - cap + 0.04) / 0.04)));
  const feet = ([[-1, o.footL], [1, o.footR]] as [number, Foot][]).map(([sd, q]) => { const u = o.on ? worldU(K, q.w, C) : U(0, 0), z = U(0, 0), y = high((z[1] - u[1]) / UM + q.lift + Math.max(0, o.hop - 0.022 * Math.max(o.footL.air, o.footR.air))) + 0.07 * Math.abs(Math.sin(tip)); return { u: U(side((u[0] - z[0]) / UM, q.air) + sd * 0.1, y), ang: -0.14 * q.air - (1 - q.air) * tip, air: q.air }; });
  // (the two shoes always stand side by side: never crossed, never a pointed pair of trousers, not even in passing)
  { const d = (feet[1].u[0] - feet[0].u[0]) / UM, n = d < 0.2 ? 0.17 + 0.03 * Math.exp((d - 0.2) / 0.03) : d, e = M((n - d) / 2); feet[0].u[0] -= e; feet[1].u[0] += e; }
  const da = o.footR.air - o.footL.air, both = Math.min(o.footR.air, o.footL.air), still = bean && f >= 338 && f < 386 ? 0 : 1, sway = -0.02 * da * (1 - both) * still, fc = hookSide(f) ? clockOf(f) : f;
  let hemB = 0.03 * Math.max(0, o.hop) * 4; for (const q of FALLS) { const fq = hookSide(q.f) ? clockOf(q.f) : q.f; if (q.who === who && fc >= fq && fc - fq < 14 && !q.tap && hookSide(q.f) === hookSide(f)) hemB += jolt(fc, fq, 0.022 + 0.022 * q.k, 3.4); }
  const hemT = 0.03 * da * (1 - both) * still; hemB = Math.max(-0.035, Math.min(0.03, hemB)) * still;
  // the seam between the legs: how far the feet part, averaged over the neighbouring frames of this shot
  let ap = 0; { const cw = hookSide(f) ? clockOf(f) : f, c0 = Math.max(-14, ...CUTS.filter((c) => c <= cw + 1e-6)), c1 = Math.min(TOTAL, ...CUTS.filter((c) => c > cw + 1e-6)); let n = 0; for (let i = -3; i <= 3; i++) { const g = cw + i, k = 4 - Math.abs(i); if (g < c0 || g >= c1) continue; const a = footAt(who, -1, g < 0 ? g + TOTAL : g), b = footAt(who, 1, g < 0 ? g + TOTAL : g); n += k; ap += k * sm(Math.max((Math.abs(a.air - b.air) - 0.05) / 0.5, (Math.abs(a.w[1] - b.w[1]) - 0.03) / 0.12, (Math.hypot(a.w[0] - b.w[0], a.w[2] - b.w[2]) - 0.12) / 0.25)); } ap = n ? ap / n : 0; }
  return { who, id, f, lt, hip, top, feet, hc, tilt: o.tilt, hs: 1, br, h, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, shoeSq: Math.max(0, -o.sq * 2.5), sq: o.sq, lean: o.lean, cos: o.costume, rimC, twist: o.turn, shrug: o.shrug, pz: base[2], sway, hemT, hemB, ap };
};


/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id, t), C), lt, C);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const shirt = (s: Sit) => COS[s.cos];
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.fillStyle = rgba(col, al); g.fill("evenodd");
});
/** the sweater, straight (metres: x across, y above the hips), then bent along the spine */
const T_A = 0.215, T_B = 0.3, T_C = 0.235;
const torsoPts = (s: Sit): P2[] => blobPts(0, 0, { a: s.who === "bean" ? T_A : T_A - 0.006, b: T_B, nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72).map(([x, y]) => { const by = T_C + s.br * 0.3 - y, w = sm((0.13 - by) / 0.17); return bodyU(s.hip, s.top, x * (1 - 0.5 * s.hemB * w), by + w * (s.hemB + (s.hemT * x) / T_A), s.sway); });
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), pts = torsoPts(s), tx = 0.03 * s.twist, B = (x: number, y: number) => bodyU(s.hip, s.top, x, T_C + y, s.sway);
  p.shadedFill(pts, c0, c1, s.lt, M(T_A), 0.25);
  p.clip(pts, () => {
    // a broad soft light on the lit side of the belly (round, not a stripe)
    { const q = B(-0.07, 0.03), g = p.g, r = M(0.17), gr = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gr.addColorStop(0, rgba("#fffbe8", s.cos === "labcoat" ? 0 : 0.42)); gr.addColorStop(1, rgba("#fffbe8", 0)); g.fillStyle = gr; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); }
    // (soft bands that follow the round belly and the bend)
    const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push(B(u * T_A * 1.12, y - 0.03 * (1 - u * u))); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push(B(u * T_A * 1.12, y - h - 0.03 * (1 - u * u))); } p.poly(q, col, 0); };
    if (s.cos === "metro") band(0.045, 0.085, rgba("#fff3d4", 0.95));
    if (s.cos === "pal") for (const y of [0.2, 0.06, -0.08, -0.22]) band(y, 0.062, rgba("#ffd9f0", 0.92));
    if (s.cos === "labcoat") {
      const L = tx * 0.9; p.poly([B(L - 0.075, 0.3), B(L, 0.14), B(L + 0.075, 0.3)], "#ffcf2e", 4.4);
      for (const sd of [-1, 1]) p.poly([B(L + sd * 0.07, 0.3), B(L + sd * 0.12, 0.18), B(L + sd * 0.012, 0.105), B(L, 0.14)], "#ffffff", 4.4);
      p.stroke([B(L, 0.105), B(L * 0.8, -0.1), B(L * 0.6, -T_B)], 4.4); for (const y of [0.07, -0.01]) { const q = B(L + 0.038, y); p.ell(q[0], q[1], M(0.016), M(0.016), "#3cbf9c", 3.6); }
    }
  });
  p.clip(pts, () => {
    // the soft shadow of the chin on the chest, and of the round belly along the hem
    const q = B(0, 0.255), g = p.g, r = M(0.19), gr = g.createRadialGradient(q[0], q[1], r * 0.35, q[0], q[1], r); gr.addColorStop(0, rgba(c1, 0.55)); gr.addColorStop(1, rgba(c1, 0)); g.fillStyle = gr; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill();
    // the ribbed hem: one flat band in the shade colour
    const h: P2[] = []; for (let i = 0; i <= 14; i++) { const u = (i / 14) * 2 - 1; h.push(B(u * T_A * 1.1, -0.262 + s.hemB + s.hemT * u)); } p.stroke(h, 3.6, rgba(INK, 0.55));
  });
  rim(p, pts, s.lt, 9, 0.38); { const cool = s.rimC === RIM_C[4]; rim(p, pts, s.lt + Math.PI, cool ? 11 : 8, cool ? 0.85 : 0.6, s.rimC); } p.inkRing(pts, 6, 6, 0.4);
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.top, tx * 0.6, 0.505 + 0.5 * s.shrug), an = spine(s.top, 0.5)[2], col = s.cos === "metro" ? "#fff3d4" : s.cos === "labcoat" ? "#ffcf2e" : "#ffd9f0";
  local(p, cl[0], cl[1], an, () => { p.ell(0, 0, M(0.11), M(0.048), col, 4.8); p.g.lineCap = "round"; p.stroke(thru([-M(0.078), M(0.012)], [0, M(0.03)], [M(0.078), M(0.012)], 10), 3, rgba(INK, 0.3)); });
};
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = s.cos === "pal" ? null : rgba(c1, 0.45); if (in1) p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  if (s.cos === "pal") for (const i of [6, 11]) { const q = path[i], r = path[i + 1], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, m: P2 = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d], hw = SLV_W * 0.49; p.stroke([[q[0] + m[0] * hw * 0.8, q[1] + m[1] * hw * 0.8], [q[0] - m[0] * hw * 0.8, q[1] - m[1] * hw * 0.8]], (M(0.03)) / INKS.k, rgba("#ffd9f0", 0.92)); }
  const cw = SLV_W * 0.56 * A.hk, e0: P2 = [A.W[0] + u[0] * M(0.026), A.W[1] + u[1] * M(0.026)], e1: P2 = [A.W[0] - u[0] * M(0.012), A.W[1] - u[1] * M(0.012)];
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k + 9.5, INK);
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k, P.cuff);
};
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 3.2 * f, lob = l * 0.17 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 3.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  const dips: P2[] = [-0.5, 0, 0.5].map((ux) => [ux * w, cy - l * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex) + lob]);
  return { pts, w, l, cy, dips };
};
/** draw one mitten (open palm / fist) at card point W, angle a, scale k */
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, SKIN_B, "#e8a888", -2.3, S.w, 0.35); p.ell(-S.w * 0.3, S.cy + S.l * 0.3, S.w * 0.34, S.l * 0.2, rgba(WHITE, 0.5), 0);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);

    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm, sc = 1) => drawMitt(p, A.W, A.a, A.hk * sc, A.flat);
/** THE WHOLE-BODY AFFINE: squash / stretch (sq < 0 = squash: wider + shorter) + the LEAN (a rotation), both about the feet on the ground */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), x = (q[0] - o[0]) * sx, y = (q[1] - o[1]) * sy, c = Math.cos(s.lean), n = Math.sin(s.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.rotate(s.lean); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; torso(p, s); drawHead(p, s.h, s.hc, s.hs); p.ol = olS; });
/** the LEGS (LAP layer): from the (leaned) waist straight down to the two shoes. ALWAYS one flat straight-sided trouser block with a clear hem over two shoes side by side; a raised shoe only shortens
 *  its own half of the block (the knee stays inside the trousers' width); the seam between the halves eases in and out (s.ap), it never pops. */
const legs = (p: Pen, s: Sit, hem: P2[]) => {
  const [, , c0, c1, sh0, sh1] = COS[s.cos], g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const W = (x: number, y = 0): P2 => sqT(s, U(s.hip[0] + s.sway + x, s.hip[1] + y)), hw = M(0.092), FF = s.feet, order = FF[0].air > FF[1].air ? [1, 0] : [0, 1], front = order[1], ap = s.ap;
  const AX = [0, 1].map((i) => FF[i].u[0] - (i ? 1 : -1) * M(0.008)), AY = [0, 1].map((i) => FF[i].u[1] - M(0.082)), mid = (AX[0] + AX[1]) / 2, lap = M(0.012);
  // the hem's two ends per leg: [left, right]; the inner ends lie a hair past the middle until the shoes really part (one closed block)
  const E = [0, 1].map((i): [number, number] => { const o = sm((AX[1] - AX[0] - 2 * hw) / M(0.03)); return i ? [Math.min(mid - lap, AX[1] - hw) * (1 - o) + (AX[1] - hw) * o, AX[1] + hw] : [AX[0] - hw, Math.max(mid + lap, AX[0] + hw) * (1 - o) + (AX[0] + hw) * o]; });
  const wm = W(0), cr: P2 = [(wm[0] + mid) / 2, lerp(wm[1], Math.min(AY[0], AY[1]), 0.42)];
  const inner = (i: number): P2[] => { const o = i ? -lap : lap; return [[wm[0] + o, wm[1]], [cr[0] + o, cr[1]], [i ? E[1][0] : E[0][1], AY[i]]]; };
  const quad = (i: number): P2[] => { const a = W(i ? 0.192 : -0.192), h: P2 = [i ? E[1][1] : E[0][0], AY[i]]; return [a, [(a[0] + h[0]) / 2, (a[1] + h[1]) / 2], h, ...inner(i).reverse()]; };
  const shoe = (i: number) => {
    const sd = i ? 1 : -1, F0 = FF[i], q = s.shoeSq * (1 - F0.air), k = 1 + 0.1 * F0.air, rx = M(0.102) * (1 + 0.14 * q) * k, ry = M(0.07) * (1 - 0.24 * q) * k;
    local(p, F0.u[0] + M(0.018 * sd + 0.012 * s.twist), F0.u[1] - M(0.06), -F0.ang * (s.twist < -0.25 ? -1 : 1), () => {
      const up = blobPts(0, 0, { a: rx, b: ry, nTop: 2.0, nBot: 3.4, egg: 0, asym: 0, rot: 0, noise: 0, seed: 5 }, 48); p.shadedFill(up, sh0, sh1, s.lt, rx, 0.4);
      p.clip(up, () => { g.fillStyle = P.sole; g.fillRect(-rx * 1.2, ry * 0.5, rx * 2.4, ry); p.stroke([[-rx * 1.1, ry * 0.5], [rx * 1.1, ry * 0.5]], 4); p.ell(sd * rx * 0.1, ry * 0.5, rx * 0.6, ry * 0.62, rgba("#fff6e6", 0.28), 0, 180, 360); p.ell(-rx * 0.34, -ry * 0.44, rx * 0.34, ry * 0.2, rgba(WHITE, 0.75), 0); });
      p.poly(up, null, 5.4);
    });
  };
  const Q = [quad(0), quad(1)], ch = M(0.046);
  for (const i of order) p.stroke([...Q[i], Q[i][0]], 10.5, INK);
  for (const i of order) {
    const lead = i === front, out = Q[i].slice(0, 3), inn = Q[i].slice(3);
    if (lead && ap > 0.02) p.stroke(inn, 10.5 * ap, INK);
    g.fillStyle = c0; g.beginPath(); Q[i].forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
    p.clip(Q[i], () => {
      p.stroke(out, M(i ? 0.062 : 0.05), i ? rgba(c1, 0.6) : rgba("#ffffff", 0.2)); if (ap > 0.02) p.stroke(inn, M(i ? 0.034 : 0.05), i ? rgba("#ffffff", 0.18 * ap) : rgba(c1, 0.55 * ap));
      if (!lead && ap > 0.02) { g.fillStyle = rgba(c1, 0.3 * ap * FF[front].air); g.fillRect(E[i][0] - 60, AY[i] - 600, 1200, 1200); }
      p.stroke(hem.map(([x, y]) => [x, y + M(0.012)] as P2), M(0.06), rgba("#120a38", 0.3));   // the sweater's soft shadow
    });
    // the hem: one straight band across the whole block, open toward the middle as long as the legs stand together
    const [x0, x1] = [E[i][0] - 2, E[i][1] + 2], y1 = AY[i], y0 = y1 - ch; g.fillStyle = mix(c0, c1, 0.75); g.fillRect(x0, y0, x1 - x0, ch); p.stroke([[x0, y0], [x1, y0]], 4.2); p.stroke([[x0, y1], [x1, y1]], 5);
    const ii = i ? x0 : x1, oo = i ? x1 : x0; p.stroke([[oo, y0], [oo, y1]], 5); if (ap > 0.02) p.stroke([[ii, y0], [ii, y1]], 5 * ap);
    if (!lead) shoe(i);
  }
  shoe(front);
};
/** the legs layer: everything OUTSIDE the sweater's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => {
  const olS = p.ol, g = p.g, T = torsoPts(s).map((q) => sqT(s, q)), c = sqT(s, U(0, s.hip[1])); p.ol = 5; g.save(); g.beginPath(); g.rect(c[0] - 3000, c[1] - 3000, 6000, 6000);
  T.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd"); legs(p, s, T.filter((_, i) => i > T.length * 0.02 && i < T.length * 0.48)); g.restore(); p.ol = olS;
};
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  return [...torsoPts(s), [s.hc[0] - a, s.hc[1] - a * 1.4] as P2, [s.hc[0] + a, s.hc[1] - a * 1.4] as P2, [s.hc[0] + a, s.hc[1] + a] as P2].map((q) => sqT(s, q));
};
export const lapPts = (s: Sit): P2[] => [sqT(s, U(-0.24, s.hip[1] + 0.1)), sqT(s, U(0.24, s.hip[1] + 0.1)), ...s.feet.flatMap((q): P2[] => [[q.u[0] - M(0.22), q.u[1] - M(0.2)], [q.u[0] + M(0.22), q.u[1] + M(0.06)]])];
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.h.tilt), sn = Math.sin(s.h.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
