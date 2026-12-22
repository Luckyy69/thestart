// OWNER: agent c (cast). BEAN + PAL of "Escalator": each ONE character on THREE camera-exact layers of the same card (BODY: sweater + head + face; LAP: the two short chunky trouser legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt (through cast_es_act actAt: + the hair spring).
// THE TWO HALVES: the UPPER half (sweater, arms, head) is bent along ONE curved spine (Pose.top = how far the head is ahead of / behind the hips) and the whole body leans about the feet
// (Pose.lean); the LOWER half: each shoe stands exactly on its world point (Pose.footL / footR, story FALLS), the trousers run from the leaned waist down to the planted shoes. The waist is
// always connected and covered by the sweater's hem.
//   COSTUMES: BEAN metro (sunny sweater with a cream band, cobalt trousers, coral shoes) / labcoat (white coat); PAL (violet striped sweater, orange trousers, sky shoes).
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, Proj, rotH, sm, projector, camOf, F } from "./cast_es_kit";
import { V3, FPS, cycSin, seatAt, Costume, Foot } from "./story";
import { actAt } from "./cast_es_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_es_head";
import { Card, worldU } from "./fx_cam";

const P = { cuff: "#ffffff", sole: "#fff6e6" };
/** costume: sweater, sweater shade, trousers, trouser shade, shoe, shoe shade */
const COS: Record<Costume, [string, string, string, string, string, string]> = { metro: ["#ffcf2e", "#e0901c", "#3a56d8", "#27368f", "#ff5a4a", "#b8323c"], labcoat: ["#ffffff", "#c9cfe8", "#3a56d8", "#27368f", "#ff5a4a", "#b8323c"], pal: ["#8a5cff", "#5a34c0", "#ff8a2e", "#c9561c", "#49c2ff", "#2470cc"], hog: ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff"] };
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

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
/** THE SPINE: how far the body has moved sideways (m) `by` metres above the hips + the angle there. top = the head's offset */
const TB = 0.1, spine = (top: number, by: number): [number, number] => { const u = Math.max(0, (by + TB) / (HEAD_UP + TB)), e = 1.55; return [top * Math.pow(u, e), Math.atan((top * e * Math.pow(u, e - 1)) / (HEAD_UP + TB))]; };
const bodyU = (hip: P2, top: number, bx: number, by: number): P2 => { const [dx, a] = spine(top, by); return U(hip[0] + dx + bx * Math.cos(a), hip[1] + by - bx * Math.sin(a) - 0.18 * Math.abs(top) * Math.abs(top) * Math.max(0, by) / HEAD_UP); };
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
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number, C: V3): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t), K = seatK(who, id, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), top = o.top, yaw = 0.76 * o.turn, rimC = RIM_C[id] ?? RIM_C[1];
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, top, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)], ba = spine(top, HEAD_UP)[1];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt + 0.45 * ba, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, top, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent; they float a little out + up in a lurch (soft limits: a bent arm beside the belly, never a straight sideways one, never up at
  // the chest or the face), and they hang from the bent spine (so they never cross the body)
  const out = (bean ? 0.255 : 0.25) / Math.max(1, 1 - 0.75 * o.sq), LO = (v: number) => (v < 0.03 ? Math.max(-0.02, v) : 0.03 + 0.035 * (1 - Math.exp(-(v - 0.03) / 0.035))), LU = (v: number) => (v < 0.03 ? Math.max(-0.04, v) : 0.03 + 0.05 * (1 - Math.exp(-(v - 0.03) / 0.05)));
  const arm = (sd: -1 | 1, a: [number, number]) => armTo(J, S3(sd), bodyU(hip, top, sd * (out + LO(a[0])) - 0.05 * o.hl, 0.24 + LU(a[1]) + 0.6 * o.shrug + 0.03 * Math.max(-0.6, o.hy)), 0.13, Math.PI - sd * (0.16 + 1.2 * a[0] + 1.1 * Math.max(0, a[1])), [sd * 0.42, 0.3, -0.85], 0, true);
  // THE SHOES: their world points as the lens sees them on his card, side by side, + the lift
  const feet = ([[-1, o.footL], [1, o.footR]] as [number, Foot][]).map(([sd, q]) => { const u = o.on ? worldU(K, q.w, C) : U(0, 0); return { u: [u[0] + M(sd * 0.1), u[1] - M(q.lift + Math.max(0, o.hop - 0.022 * Math.max(o.footL.air, o.footR.air)))] as P2, ang: q.ang, air: q.air }; });
  return { who, id, f, lt, hip, top, feet, hc, tilt: o.tilt, hs: 1, br, h, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, shoeSq: Math.max(0, -o.sq * 2.5), sq: o.sq, lean: o.lean, cos: o.costume, rimC, twist: o.turn, shrug: o.shrug, pz: base[2] };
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
const torsoPts = (s: Sit): P2[] => blobPts(0, 0, { a: s.who === "bean" ? T_A : T_A - 0.006, b: T_B, nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72).map(([x, y]) => bodyU(s.hip, s.top, x, T_C + s.br * 0.3 - y));
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), pts = torsoPts(s), tx = 0.03 * s.twist, B = (x: number, y: number) => bodyU(s.hip, s.top, x, T_C + y);
  p.shadedFill(pts, c0, c1, s.lt, M(T_A), 0.25);
  p.clip(pts, () => {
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
  rim(p, pts, s.lt, 9, 0.38); rim(p, pts, s.lt + Math.PI, 8, 0.6, s.rimC); p.inkRing(pts, 6, 6, 0.4);
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.top, tx * 0.6, 0.5 + 0.5 * s.shrug), an = spine(s.top, 0.5)[1], col = s.cos === "metro" ? "#fff3d4" : s.cos === "labcoat" ? "#ffcf2e" : "#ffd9f0";
  local(p, cl[0], cl[1], an, () => p.ell(0, 0, M(0.108), M(0.044), col, 4.8));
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
/** the LEGS (LAP layer): from the (leaned) waist to the two planted shoes. Standing = ONE flat straight-sided trouser block with a short centre seam; stepping = two short chunky straight legs.
 *  Nothing between the legs, never thin tubes. The lifted leg is drawn in front. */
const legs = (p: Pen, s: Sit) => {
  const [, , c0, c1, sh0, sh1] = COS[s.cos], g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const W = (x: number, y = 0): P2 => sqT(s, U(s.hip[0] + x, s.hip[1] + y)), HW = 0.092, order = s.feet[0].air > s.feet[1].air ? [1, 0] : [0, 1];
  const quad = (i: number): P2[] => {
    const sd = i ? 1 : -1, F0 = s.feet[i], ax = F0.u[0] - sd * M(0.008), ay = F0.u[1] - M(0.075), a = W(sd > 0 ? -0.004 : -0.192), b = W(sd > 0 ? 0.192 : 0.004), hw = M(HW);
    // (the knee pushes a little forward + out as the shoe comes up)
    const kn = M(0.05) * F0.air, L: P2 = [ax - hw, ay], R: P2 = [ax + hw, ay], mL: P2 = [(a[0] + L[0]) / 2 + kn, (a[1] + L[1]) / 2], mR: P2 = [(b[0] + R[0]) / 2 + kn, (b[1] + R[1]) / 2]; return [...thru(a, mL, L, 8), ...thru(R, mR, b, 8)];
  };
  const shoe = (i: number) => {
    const sd = i ? 1 : -1, F0 = s.feet[i], q = s.shoeSq * (1 - F0.air), rx = M(0.12) * (1 + 0.16 * q), ry = M(0.07) * (1 - 0.24 * q);
    local(p, F0.u[0] + M(0.014 * sd + 0.02 * s.twist), F0.u[1] - M(0.058), -F0.ang * (s.twist < -0.05 ? -1 : 1), () => { p.ell(0, ry * 0.5, rx * 1.03, ry * 0.42, P.sole, 4.5); p.shadedFill(blobPts(0, 0, { a: rx, b: ry, nTop: 2.1, nBot: 2.6, egg: 0, asym: 0, rot: 0, noise: 0, seed: 5 }, 40), sh0, sh1, s.lt, rx, 0.35); p.ell(0, 0, rx, ry, null, 5); p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.5), 0); });
  };
  const Q = [quad(0), quad(1)], cuff = (i: number) => { const F0 = s.feet[i], sd = i ? 1 : -1, x = F0.u[0] - sd * M(0.008), y = F0.u[1] - M(0.075), w = M(HW) + 2, h = M(0.05); p.poly([[x - w, y - h], [x + w, y - h], [x + w, y], [x - w, y]], c1, 4.5); };
  for (const i of order) p.stroke([...Q[i], Q[i][0]], 10, INK);
  for (const i of order) { const m = s.feet[i].air > 0.05; if (m) p.stroke([...Q[i], Q[i][0]], 9, INK); g.fillStyle = c0; g.beginPath(); Q[i].forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); p.clip(Q[i], () => { p.stroke(i ? Q[i].slice(9) : Q[i].slice(0, 9), M(0.05), rgba(i ? c1 : "#ffffff", i ? 0.55 : 0.16)); }); cuff(i); shoe(i); }
  // the short centre seam up from the hem
  const c = W(0, -0.3), d = W(0, -0.2); if (s.feet[0].air < 0.05 && s.feet[1].air < 0.05) p.stroke([c, d], 4.5);
};
/** the legs layer: everything OUTSIDE the sweater's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => {
  const olS = p.ol, g = p.g, T = torsoPts(s).map((q) => sqT(s, q)), c = sqT(s, U(0, s.hip[1])); p.ol = 5; g.save(); g.beginPath(); g.rect(c[0] - 3000, c[1] - 3000, 6000, 6000);
  T.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd"); legs(p, s); g.restore(); p.ol = olS;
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
