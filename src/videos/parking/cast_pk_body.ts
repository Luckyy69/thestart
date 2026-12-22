// OWNER: agent c (cast). BEAN, PAL + the viewers ADA, BO of "Parking": each ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes, standing only; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base. EVERYTHING they do comes from ONE record (cast_pk_act actAt).
//   COSTUMES: BEAN coral sweater (cream band) / labcoat; PAL amber striped; ADA teal; BO violet. IN A CAR (pose.car): no legs, the sleeves hang down behind the door line.
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, SH_SKIN, Proj, rotH, sm, camOf, F } from "./cast_pk_kit";
import { V3, FPS, BEAT, cycSin, seatAt, Costume } from "./story";
import { actAt, Act } from "./cast_pk_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_pk_head";
import { Card } from "./fx_cam";
import { FOLK } from "./cast_pk_head";

const P = { cuff: "#ffffff" };
/** costume: top, top shade, trouser block, trouser shade, collar, shoe, shoe shade */
const COS: Record<Costume, [string, string, string, string, string, string, string]> = { bean: ["#ff5f4a", "#c93a44", "#3a3f8c", "#262a64", "#fff0d8", "#5ac8ff", "#2f86c4"], labcoat: ["#c6d5ee", "#94a6d2", "#3b4a94", "#28336c", "#8ad0ff", "#5ac8ff", "#2f86c4"], pal: ["#ffc02e", "#e0871c", "#7a3f9c", "#56286f", "#fff1dc", "#ff7a5c", "#c94a3c"], ada: ["#22b8c8", "#14808f", "#4a5ac4", "#333f94", "#fff1dc", "#ffd23a", "#d0962a"], bo: ["#8a5cf0", "#5f3ac0", "#a4502e", "#74351f", "#fff1dc", "#ff8fb8", "#c95a88"], frog: ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff"] };
export type Sitter = "bean" | "pal" | "ada" | "bo";
export const SEAT_SC = 1;
/** the size of a whole person + the half width of the torso (m) */
export const SIZE: Record<Sitter, number> = { bean: 1, pal: 1, ada: 0.92, bo: 0.9 };
const WIDE: Record<Sitter, number> = { bean: 0.218, pal: 0.21, ada: 0.192, bo: 0.238 };
/** a character's live base (world) at t (poseAt.p; the hop is drawn on the card) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => { const o = t < 0 ? null : actAt(who, t); return o && o.on ? o.p : seatAt(who, id); };
/** a character's card for shot id at t: its origin = his LIVE base, turned to face the shot camera (a 2D cut-out never seen edge-on). Card units are metres x UM
 *  about that base (x = 300 + dx * UM, y = 975 - dy * UM). */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C;
  return { O: b, S: SEAT_SC * SIZE[who], yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs, the hands in front of the chest (in the car: just in front of the body, so the car still hides them) */
export const LAP_DZ = 0.025, HAND_DZ = 0.42, HAND_CAR = 0.03;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;
/** the back light per shot (the place's own neon edge) + the soft second edge on the key side; frame-true: the party's magenta is back from 772 */
export const rimAt = (id: number, f: number): [string, string] => (id === 6 && f >= BEAT.knob ? ["#ff62d2", "#8df2ff"] : id === 2 && f >= 226 ? ["#7ac4ff", "#dff2ff"] : [RIM_C[id], RIM_2[id]]);
export const RIM_2: Record<number, string> = { 1: "#8df2ff", 2: "#8df2ff", 3: "#e8f4ff", 4: "#9af0ff", 5: "#fff2c8", 6: "#fff2c8" };
export const RIM_C: Record<number, string> = { 1: "#ff62d2", 2: "#ff62d2", 3: "#6ab8ff", 4: "#ff7ae0", 5: "#ffc88a", 6: "#ffc88a" };

// ---------------- the body frame ----------------
const WHO_PH: Record<Sitter, number> = { bean: 0, pal: 1.3, ada: 2.9, bo: 4.1 };
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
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
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number; h: HeadS;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; cos: Costume; rimC: string; rim2: string; blow: number; fl: number; elb: number; hl: number; hy: number; twist: number; shrug: number;
  /** the card plane z (world) */
  pz: number;
  /** sits in a car: no legs, sleeves hang down */
  car: boolean;
};

/** a flat projector (pictures + the little crowd: no lens) */
export const FLAT: Proj = { pr: (q) => [q[0], q[1]], k: () => 1, un: (q, z) => [q[0], q[1], z], zOf: () => 0, w3: () => [0, 0, 0], world: () => [0, 0, 0], du: 1e6 };
const soft = (v: number, m: number) => { const u = 0.7 * v; return Math.max(-0.045, u < m ? u : m + 0.02 * (1 - Math.exp(-(u - m) / 0.02))); };   // (a bent arm beside the belly, never a straight sideways one)
export const sitState = (who: Sitter, id: number, f: number, o: Act, J: Proj, lt: number, rimC: string): Sit => {
  const bean = who === "bean", br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), phi = -o.bend, yaw = 0.76 * o.turn;
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC, ear: o.ear, blow: o.blow, eyeK: o.eyeK, fl: o.blow > 0.02 ? f * 1.15 + WHO_PH[who] : 0, pupil: o.pupil, wind: o.wind };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop (never across the body)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = (WIDE[who] + 0.034) / sqx, ry = 0.8 + o.hop + 0.6 * o.shrug, lift = 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, Math.min(0.3, o.hop)), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl, pal = who === "pal" ? 0.03 : 0;
  // IN THE CAR: the sleeves hang down close to the body, the mittens are hidden behind the door line (never drawn over it)
  const arm = (sd: -1 | 1, q: [number, number]) => o.car ? armTo(J, S3(sd), U(hip[0] + sd * (WIDE[who] - 0.005) / sqx + tw, 0.6 + o.hop + 0.6 * o.shrug), 0.02, Math.PI - sd * 0.1, [sd * 0.42, 0.3, -0.4], 0, true) : armTo(J, S3(sd), U(hip[0] + sd * (out + soft(q[0], 0.02)) + tw, ry + soft(q[1] + lift, 0.05) + pal), 0.13, Math.PI - sd * (0.16 + 1.2 * q[0] + 1.1 * Math.max(0, q[1])), [sd * (0.42 + 0.3 * o.elb), 0.3 - 0.08 * o.elb, -0.85 + 0.2 * o.elb], 0, true);
  return { who, id, f, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, lift: 0, liftL: 0, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, rimC, rim2: rimAt(id, f)[1], blow: o.blow, fl: h.fl, elb: o.elb, hl: o.hl, hy: o.hy, twist: o.turn, shrug: o.shrug, pz: o.p[2], car: o.car };
};

/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {   // (the arms use the FLAT projector: a close, low lens can never swing an elbow away from the shoulder)
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const a = actAt(who, t), s = sitState(who, id, Math.round(t * FPS * 1000) / 1000, a.on ? a : { ...a, p: seatAt(who, id) }, FLAT, lt, rimAt(id, t * FPS)[0]);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const shirt = (s: Sit) => COS[s.cos];
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = rgba(col, al); g.fill("evenodd"); g.restore();
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
const torsoShape = (s: Sit) => ({ c: bodyU(s.hip, s.phi, 0, (s.cos === "labcoat" ? 0.18 : 0.215) + s.br * 0.3), pts: blobPts(0, 0, { a: M(WIDE[s.who]), b: M(s.cos === "labcoat" ? 0.355 : 0.32), nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72) });
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const c = bodyU(s.hip, s.phi, 0, 0.18 + s.br * 0.3), RX = M(WIDE[s.who]), RY = M(0.355), tx = M(0.03) * s.twist;
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = torsoShape(s).pts;
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.25);
    p.clip(pts, () => {
      // (soft stripes that follow the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + M(0.035) * (1 - u * u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + M(0.035) * (1 - u * u)]); } p.poly(q, col, 0); };
      if (s.cos === "bean") band(M(-0.02), M(0.085), rgba("#fff0d8", 0.95));
      if (s.cos === "ada" || s.cos === "bo") { band(M(-0.02), M(0.05), rgba("#fff1dc", 0.92)); band(M(0.08), M(0.05), rgba("#fff1dc", 0.92)); }
      if (s.cos === "pal") for (const y of [-0.27, -0.12, 0.03, 0.18]) band(M(y), M(0.068), rgba("#fff1dc", 0.92));
      if (s.cos === "labcoat") {
        const L = tx * 0.9; p.poly([[L - M(0.075), -M(0.37)], [L, -M(0.2)], [L + M(0.075), -M(0.37)]], "#8ad0ff", 4.4);
        for (const sd of [-1, 1]) p.poly([[L + sd * M(0.07), -M(0.37)], [L + sd * M(0.12), -M(0.24)], [L + sd * M(0.012), -M(0.165)], [L, -M(0.2)]], "#e2ebfa", 4.4);
        p.stroke([[L, -M(0.17)], [L * 0.8, RY]], 4.4); p.poly(rrect(L - M(0.135), -M(0.13), L - M(0.06), -M(0.055), M(0.01)), "#eef2ff", 3.8); p.poly(rrect(L - M(0.139), -M(0.136), L - M(0.056), -M(0.112), M(0.006)), "#8ad0ff", 3.6); for (const y of [-0.13, -0.05]) p.poly(rrect(L + M(0.03), M(y) - M(0.014), L + M(0.058), M(y) + M(0.014), M(0.006)), "#5a7bff", 3.6);
      }
      // the knitted hem: a darker band with short soft ribs
      if (s.cos !== "labcoat") { band(M(0.262), M(0.12), rgba(c1, 0.6)); for (let i = -4; i <= 4; i++) { const u = i / 4.6, y = M(0.262 + 0.035 * (1 - u * u)); p.stroke([[u * RX, y + M(0.016)], [u * RX, y + M(0.052)]], 5, rgba(c0, 0.55)); } }
    });
    rim(p, pts, s.lt, 9, 0.5, s.rim2); rim(p, pts, s.lt + Math.PI, 11, 0.85, s.rimC); p.inkRing(pts, 5.6, 6, 0.25);
  });
  // ADA + BO: a short broad striped scarf; its flat square end lies on the shoulder and streams out sideways when the blast comes
  if (s.cos === "ada" || s.cos === "bo") {
    const c = s.cos === "ada" ? ["#ffc93a", "#ff7a4a"] : ["#5fe0b4", "#fff1dc"], o = bodyU(s.hip, s.phi, -0.085, 0.5 + s.shrug), bw = s.blow, L = M(0.15 + 0.1 * bw), an = 1.9 + 1.22 * bw, hw = M(0.04), top: P2[] = [], bot: P2[] = [], str: P2[][] = [];
    for (let i = 0; i <= 14; i++) { const u = i / 14, w = Math.sin(s.fl - u * 5.2) * bw * M(0.034) * (0.25 + 0.75 * u), x = o[0] + Math.cos(an) * L * u - Math.sin(an) * w, y = o[1] + Math.sin(an) * L * u + Math.cos(an) * w + M(0.05) * bw * u * u, h = hw * (1 + 0.3 * u) * (1 - bw * (0.12 + 0.5 * Math.pow(u, 1.6))), nx = -Math.sin(an), ny = Math.cos(an); top.push([x + nx * h, y + ny * h]); bot.push([x - nx * h, y - ny * h]); if (i === 5 || i === 10) str.push([top[i], bot[i]]); }
    const pts = [...top, ...bot.reverse()]; p.poly(pts, c[0], 5); p.clip(pts, () => { for (const q of str) p.stroke(q, M(0.02) / INKS.k, c[1]); }); p.poly(pts, null, 5);
    const n = bodyU(s.hip, s.phi, 0, 0.505 + 0.5 * s.shrug); p.ell(n[0] + tx * 0.6, n[1], M(0.12), M(0.052), c[0], 5); return;
  }
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.5 * s.shrug), col = COS[s.cos][4];
  p.ell(cl[0] + tx * 0.6, cl[1], M(0.108), M(0.044), col, 4.8);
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
  if (s.cos === "pal") for (const i of [6, 11]) { const q = path[i], r = path[i + 1], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, m: P2 = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d], hw = SLV_W * 0.49; p.stroke([[q[0] + m[0] * hw * 0.8, q[1] + m[1] * hw * 0.8], [q[0] - m[0] * hw * 0.8, q[1] - m[1] * hw * 0.8]], (M(0.03)) / INKS.k, rgba("#fff1dc", 0.92)); }
  const cw = SLV_W * 0.56 * A.hk, e0: P2 = [A.W[0] + u[0] * M(0.026), A.W[1] + u[1] * M(0.026)], e1: P2 = [A.W[0] - u[0] * M(0.012), A.W[1] - u[1] * M(0.012)];
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k + 9.5, INK);
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k, P.cuff);
};
/** THE ARM IN A CAR: a short soft sleeve BEHIND the round body: only the shoulder + the bent elbow peek out at the side, the forearm runs back behind the belly, down inside the car (no cuff, no hand, no tube).
 *  The elbow opens a little in a hop and lags behind a sway. */
const carArm = (p: Pen, s: Sit, sd: -1 | 1) => {
  const [c0, c1] = shirt(s), w = WIDE[s.who], b = (x: number, y: number) => bodyU(s.hip, s.phi, x, y), out = 0.002 + 0.016 * s.elb + 0.05 * Math.max(0, Math.min(0.3, s.floor)) - 0.03 * sd * s.hl, up = 0.012 * Math.max(-1, Math.min(1, s.hy));
  const S = b(sd * (w - 0.08), 0.405 + s.shrug), E = b(sd * (w + out), 0.285 + 0.6 * s.shrug + up), W0 = b(sd * (w - 0.07), 0.1), path = [...thru(S, [(S[0] + E[0]) / 2 + sd * M(0.016), (S[1] + E[1]) / 2 - M(0.012)], E, 10), ...thru(E, [(E[0] + W0[0]) / 2 + sd * M(0.02), (E[1] + W0[1]) / 2], W0, 10).slice(1)], SW = M(0.1) / INKS.k;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round"; p.stroke(path, SW + 11, INK); p.stroke(path, SW, c0);
  p.stroke(path.map(([x, y]) => [x + SW * INKS.k * 0.3, y + 4] as P2), SW * 0.3, rgba(c1, 0.6)); p.stroke(path.slice(2, 12).map(([x, y]) => [x - SW * INKS.k * 0.3, y - 2] as P2), SW * 0.12, rgba("#fff6dc", 0.45)); p.stroke(path.slice(3, 13).map(([x, y]) => [x + SW * INKS.k * 0.42, y] as P2), SW * 0.1, rgba(s.rimC, 0.75));
  if (s.cos === "pal") { const q = path[9], r = path[11], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, n: P2 = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d], h = SW * INKS.k * 0.5 - M(0.017) - 1; p.stroke([[q[0] + n[0] * h, q[1] + n[1] * h], [q[0] - n[0] * h, q[1] - n[1] * h]], M(0.034) / INKS.k, rgba("#fff1dc", 0.95)); }
  // one soft fold in the bend of the elbow
  const f0 = b(sd * (w + out + 0.034), 0.262 + up), f1 = b(sd * (w + out - 0.004), 0.288 + up); p.stroke(thru(f0, [(f0[0] + f1[0]) / 2, f0[1] - M(0.004)], f1, 6), 4.6, rgba(INK, 0.6));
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
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC, skin = SKIN_B) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, skin, mul(skin, SH_SKIN), -2.3, S.w, 0.35); p.ell(-S.w * 0.3, S.cy + S.l * 0.3, S.w * 0.34, S.l * 0.2, rgba(WHITE, 0.5), 0);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);

    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm, s: Sit) => drawMitt(p, A.W, A.a, A.hk, A.flat, MW, ML, MC, FOLK[s.who][0]);
/** THE WHOLE-BODY AFFINE: squash / stretch (sq < 0 = squash: wider + shorter) + the LEAN (a rotation), both about the feet on the ground */
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, 1 + s.sq];
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), x = (q[0] - o[0]) * sx, y = (q[1] - o[1]) * sy, c = Math.cos(s.lean), n = Math.sin(s.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.rotate(s.lean); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; if (s.car) for (const sd of [-1, 1] as const) carArm(p, s, sd); torso(p, s); drawHead(p, s.h, s.hc, s.hs); p.ol = olS; });
/** the LEGS (LAP layer): TROUSERS = ONE flat straight-sided block from the waist down to the shoe tops (no skin, no two lobes), a flat cuff band, a short centre seam; ROUND shoes in front */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], C = COS[s.cos], foot = s.floor, top = s.hip[1] - 0.06, bot = foot + 0.1; p.g.lineCap = "round"; p.g.lineJoin = "round";
  const a = U0(hx - 0.19, top), b = U0(hx + 0.19, bot), cf = U0(hx + 0.19, bot + 0.055), nc = U0(hx, bot + 0.055), n0 = U0(hx, bot + 0.17);
  p.gradFill(rrect(a[0], a[1], b[0], b[1], 10), C[2], C[3], s.lt, 0.45); p.poly(rrect(a[0], a[1], b[0], b[1], 10), null, 5); p.poly(rrect(a[0] - 2, cf[1], b[0] + 2, b[1], 8), C[3], 4.5); p.stroke([[nc[0], nc[1]], [nc[0], n0[1]]], 4.5);
  for (const sd of [-1, 1]) { const sq = s.shoeSq, sc = U0(hx + sd * 0.115, foot + 0.055), rx = M(0.115) * (1 + 0.16 * sq), ry = M(0.075) * (1 - 0.24 * sq);
    local(p, sc[0], sc[1], 0, () => { p.ell(0, ry * 0.5, rx * 1.03, ry * 0.4, C[6], 4); p.ell(0, 0, rx, ry, C[5], 5); p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.35), 0); }); }
};
/** the legs layer: everything OUTSIDE the top's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol, g = p.g, T0 = torsoShape(s), T = { c: T0.c, pts: T0.pts.map((q) => rotH(q, -s.phi)) }; p.ol = 5; g.save(); g.beginPath(); g.rect(T.c[0] - 2000, T.c[1] - 2000, 4000, 4000);
  T.pts.forEach(([x, y], i) => (i ? g.lineTo(T.c[0] + x, T.c[1] + y) : g.moveTo(T.c[0] + x, T.c[1] + y))); g.closePath(); g.clip("evenodd"); legs(p, s); g.restore(); p.ol = olS;
});
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  if (!s.car) { sleeve(p, s.armL, s); sleeve(p, s.armR, s); mitten(p, s.armL, s); mitten(p, s.armR, s); }   // (in a car the hands are down inside it: carArm)
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.4, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.4, s.hip[1] + 0.12 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** THE WHOLE PERSON on one canvas (cast_pic.ts, the little crowd) */
export const drawFigure = (p: Pen, s: Sit) => { drawSitBody(p, s); drawSitLap(p, s); drawSitHands(p, s); };
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
