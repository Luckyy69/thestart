// OWNER: agent c (cast). BEAN + PAL of "Cheese": each ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt (through cast_ce_act actAt: + the hair spring). Whole-body squash / stretch / LEAN = one affine about the feet (sqT / sqWrap).
//   COSTUMES: BEAN alp (short blue alpine sweater, knit band, navy shorts) / labcoat (short white coat, square pockets); PAL day (raspberry striped sweater, slate trousers).
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, Proj, rotH, sm, projector, camOf, F } from "./cast_ce_kit";
import { V3, FPS, cycSin, seatAt, duoAt, Costume } from "./story";
import { actAt } from "./cast_ce_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_ce_head";
import { Card } from "./fx_cam";

const P = { cuff: "#ffffff", shoe: "#8ad0ff", sole: "#ffffff", palShoe: "#ff7a5c", palShoeDk: "#c94a3c" };
/** costume: top, top shade, trouser block, trouser shade */
const COS: Record<Costume, [string, string, string, string]> = { alp: ["#2f8fff", "#1f62c4", "#34407a", "#222a58"], labcoat: ["#ffffff", "#c9cfe8", "#3b4a94", "#28336c"], day: ["#ff5f6e", "#c93552", "#3c6a8c", "#274a68"], goat: ["#ffffff", "#ffffff", "#ffffff", "#ffffff"] };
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
export const LAP_DZ = 0.025, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const U0 = U;
const M = (m: number) => m * UM;
/** the back light per shot (the place's own warm / violet edge) */
export const RIM_C: Record<number, string> = { 1: "#ffd89a", 2: "#ffd8c0", 3: "#7af0ea", 4: "#e6e4ff", 5: "#c79aff", 6: "#ffe2b8", 7: "#7af0ea", 8: "#ffd89a" };

// ---------------- the body frame ----------------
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
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; cos: Costume; rimC: string; twist: number; shrug: number;
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), phi = -o.bend, yaw = 0.76 * o.turn, rimC = RIM_C[id] ?? RIM_C[1];
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC, big: o.big };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop, tuck in when snug (never across the body)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = ((bean ? 0.25 : 0.246) - 0.018 * cl01(o.tuck)) / sqx, ry = 0.8 + o.hop + 0.6 * o.shrug, lift = o.armUp + 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, o.hop), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl, duo = duoAt(f), inn = duo ? 0.05 : 0, oth = bean ? 0.015 : 0,   // (two-shots: the inner arm hugs the body, a clear gap between the two)
     lim = (v: number) => { const u = 0.6 * (v + lift); return Math.max(-0.02, u < 0.03 ? u : 0.03 + 0.02 * (1 - Math.exp(-(u - 0.03) / 0.02))); }, ot = (v: number) => (v < 0.02 ? v : 0.02 + 0.025 * (1 - Math.exp(-(v - 0.02) / 0.025))),   // (soft limits: a bent arm beside the belly, never a straight sideways one)
     aR = 0.16 + 1.2 * (o.arm + o.aR[0]) + 1.1 * Math.max(0, o.aR[1]), aL = 0.16 + 1.2 * (o.arm + o.aL[0]) + 1.1 * Math.max(0, o.aL[1]);
  const armR = armTo(J, S3(-1), U(hip[0] - out - (bean ? (id === 3 ? ot(o.aR[0] + o.arm) : Math.min(0.02, o.aR[0] + 0.3 * o.arm)) : duo ? Math.min(0, o.aR[0]) : ot(o.aR[0] + o.arm)) + tw + (bean ? oth : inn), ry + lim(o.aR[1]) + (!bean && duo ? 0.04 : 0)), 0.13, Math.PI + aR, [-0.42, 0.3, -0.85], 0, true);
  const armL = armTo(J, S3(1), U(hip[0] + out + (bean && duo ? Math.min(0, o.aL[0]) : ot(o.aL[0] + o.arm)) + tw - (bean ? inn : 0), ry + lim(o.aL[1]) - (bean && duo ? 0.02 : 0)),   // (three in one frame: the two inner mittens hang at clearly different heights)
    0.13, Math.PI - aL, [0.42, 0.3, -0.85], 0, true);
  return { who, id, f, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR, armL, floor: o.hop, lift: 0, liftL: 0, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, rimC, twist: o.turn, shrug: o.shrug, pz: base[2] };
};


/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id, t), C), lt);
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
/** the torso (body frame): a SHORT soft long-sleeved top that ends at the hip (TC = its centre above the hip point, TY = its half height); its front slides a little with the head turn */
const TC = 0.297, TY = 0.24, HEM = TC - TY;
const torsoShape = (s: Sit) => ({ c: bodyU(s.hip, s.phi, 0, TC + s.br * 0.3), pts: blobPts(0, 0, { a: M(s.who === "bean" ? 0.216 : 0.209), b: M(TY), nTop: 2.35, nBot: 7, egg: 0.06, asym: 0, rot: 0, noise: 0.003, seed: 31 }, 84) });
const torso = (p: Pen, s: Sit) => {
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, TC + s.br * 0.3), RX = M(bn ? 0.216 : 0.209), RY = M(TY), tx = M(0.03) * s.twist;
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = torsoShape(s).pts;
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.3);
    p.clip(pts, () => {
      const cv = (u: number) => M(0.028) * (1 - u * u);   // (everything on the front follows the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + cv(u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + cv(u)]); } p.poly(q, col, 0); };
      if (s.cos === "alp") {   // an alpine knit: a cream band with small woven lozenges between two thin lines
        band(M(-0.035), M(0.012), "#ffc63a"); band(M(-0.012), M(0.07), "#fff0d8"); band(M(0.069), M(0.012), "#ffc63a");
        for (let i = -4; i <= 4; i++) { const x = i * M(0.056) + tx * 0.8, u = x / (RX * 1.08), y = M(0.023) + cv(u), r = M(0.021), k = Math.sqrt(Math.max(0.1, 1 - u * u)); p.poly([[x - r * k, y], [x, y - r], [x + r * k, y], [x, y + r]], i % 2 ? "#ff5f6e" : c0, 0); }
      }
      if (s.cos === "day") for (const y of [-0.165, -0.06, 0.045]) band(M(y), M(0.055), "#fff1dc");
      if (s.cos === "labcoat") {
        const L = tx * 0.9, k = 0.125; p.poly([[L - M(0.075), -M(0.37 - k)], [L, -M(0.2 - k)], [L + M(0.075), -M(0.37 - k)]], "#8ad0ff", 4.4);
        for (const sd of [-1, 1]) p.poly([[L + sd * M(0.07), -M(0.37 - k)], [L + sd * M(0.12), -M(0.25 - k)], [L + sd * M(0.012), -M(0.175 - k)], [L, -M(0.2 - k)]], "#ffffff", 4.4);
        p.stroke([[L, -M(0.05)], [L * 0.8, RY]], 4.4);
        // two flat square-cut pockets (no buttons)
        for (const sd of [-1, 1]) { const x = L * 0.9 + sd * M(0.108), y = M(0.115); p.poly(rrect(x - M(0.046), y, x + M(0.046), y + M(0.07), 6), "#f3f6ff", 3.6); p.poly(rrect(x - M(0.05), y - M(0.006), x + M(0.05), y + M(0.018), 5), "#ffffff", 3.6); }
      } else { band(M(TY - 0.062), M(0.09), c1); p.stroke(Array.from({ length: 17 }, (_, i) => { const u = (i / 16) * 2 - 1; return [u * RX * 1.08, M(TY - 0.062) + cv(u)] as P2; }), 3.6, rgba(INK, 0.75)); }   // (the ribbed hem: here the sweater ends)
      // the head's soft shadow on the chest
      const g = p.g, gr = g.createRadialGradient(0, -M(TY + 0.05), 0, 0, -M(TY + 0.05), M(0.2)); gr.addColorStop(0, rgba("#2a1a50", 0.34)); gr.addColorStop(0.6, rgba("#2a1a50", 0.16)); gr.addColorStop(1, rgba("#2a1a50", 0)); g.fillStyle = gr; g.fillRect(-M(0.3), -M(0.3), M(0.6), M(0.4));
    });
    rim(p, pts, s.lt, 9, 0.38); rim(p, pts, s.lt + Math.PI, 9, 0.7, s.rimC); p.inkRing(pts, 6, 6, 0.4);
  });
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.5 * s.shrug), col = s.cos === "alp" ? "#fff0d8" : s.cos === "labcoat" ? "#8ad0ff" : "#fff1dc";
  p.ell(cl[0] + tx * 0.6, cl[1], M(0.108), M(0.044), col, 4.8);
};
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = s.cos === "day" ? null : rgba(c1, 0.45); if (in1) p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  if (s.cos === "day") for (const i of [6, 11]) { const q = path[i], r = path[i + 1], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, m: P2 = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d], hw = SLV_W * 0.49; p.stroke([[q[0] + m[0] * hw * 0.8, q[1] + m[1] * hw * 0.8], [q[0] - m[0] * hw * 0.8, q[1] - m[1] * hw * 0.8]], (M(0.03)) / INKS.k, rgba("#fff1dc", 0.92)); }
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
/** the LEGS (LAP layer): two SHORT CHUNKY legs + ONE flat trouser block (BEAN navy knee shorts; PAL blue trousers) + ROUND
 *  shoes (BEAN sky-blue shoes; PAL coral shoes),
 *  STANDING / short chunky steps; nothing between the legs, never thin tubes */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean"; g.lineCap = "round"; g.lineJoin = "round";
  const c0 = COS[s.cos][2], c1 = COS[s.cos][3];
  const foot = s.floor, top = s.hip[1] + HEM + 0.09, hem = s.hip[1] - 0.375;
  // the light on the one flat trouser block: a soft lit side, a soft shaded side, the sweater's shadow under the hem
  const lit = (x0: number, y0: number, x1: number, y1: number, pts: P2[]) => p.clip(pts, () => { const g2 = p.g, W = x1 - x0, h = g2.createLinearGradient(x0, 0, x1, 0); h.addColorStop(0, "rgba(255,250,235,0.26)"); h.addColorStop(0.22, "rgba(255,250,235,0.05)"); h.addColorStop(0.7, rgba(c1, 0)); h.addColorStop(1, rgba(c1, 0.9)); g2.fillStyle = h; g2.fillRect(x0, y0, W, y1 - y0); const ys = U0(0, s.hip[1] + HEM)[1], v = g2.createLinearGradient(0, ys, 0, ys + M(0.07)); v.addColorStop(0, "rgba(20,12,50,0.5)"); v.addColorStop(1, "rgba(20,12,50,0)"); g2.fillStyle = v; g2.fillRect(x0, ys - 4, W, M(0.075)); });
  if (!bn) {
    // PAL's TROUSERS: ONE flat straight-sided block from the waist down to his slipper tops (no skin, no two lobes),
    // a flat cuff band along the bottom, a short centre seam up from the cuff; then the round SHOES in front
    const fy = foot + Math.min(s.lift, s.liftL), bot = fy + 0.1;
    const a = U0(hx - 0.195, top), b = U0(hx + 0.195, bot), cf = U0(hx + 0.195, bot + 0.055), nc = U0(hx, bot + 0.055), n0 = U0(hx, bot + 0.17);
    const tr = rrect(a[0], a[1], b[0], b[1], 10);
    p.poly(tr, c0, 0); lit(a[0], a[1], b[0], b[1], tr); p.poly(tr, null, 5);
    p.poly(rrect(a[0] - 2, cf[1], b[0] + 2, b[1], 8), c1, 4.5);
    p.g.lineCap = "round"; p.stroke([[nc[0], nc[1]], [nc[0], n0[1]]], 4.5);
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const x = hx + sd * 0.095, fy2 = foot + (sd < 0 ? s.lift : s.liftL), sq = s.shoeSq;
      const sc = U0(x + sd * 0.02, fy2 + 0.055), rx = M(0.115) * (1 + 0.16 * sq), ry = M(0.075) * (1 - 0.24 * sq);
      local(p, sc[0], sc[1], 0, () => {
        p.ell(0, ry * 0.5, rx * 1.03, ry * 0.4, P.palShoeDk, 4);
        p.ell(0, 0, rx, ry, P.palShoe, 5);
        p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.35), 0);
      });
    }
    return;
  }
  // the two short chunky SKIN legs first (straight sides, below the hem), then ONE straight-sided shorts block over both: a flat colour,
  // a flat hem, only a short centre seam (never two round lobes side by side at crotch height)
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, fy = foot + (sd < 0 ? s.lift : s.liftL), yb = Math.min(hem - 0.02, fy + 0.07);
    const k0 = U0(x - 0.07, hem + 0.04), k1v = U0(x + 0.07, yb);
    p.poly(rrect(k0[0], k0[1], k1v[0], k1v[1], 10), SKIN_B, 5);
  }
  {
    const a = U0(hx - 0.195, top), b = U0(hx + 0.195, hem), n0 = U0(hx, hem + 0.06), nc = U0(hx, hem);
    const pts: P2[] = [...rrect(a[0], a[1], b[0], b[1], 10)];
    p.poly(pts, c0, 0); lit(a[0], a[1], b[0], b[1], pts); p.poly(pts, null, 5);
    // a short centre seam up from the hem
    p.g.lineCap = "round"; p.stroke([[nc[0], b[1]], [nc[0], n0[1]]], 4.5);
  }
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, fy = foot + (sd < 0 ? s.lift : s.liftL);
    // the ROUND shoe (in front)
    const sq = s.shoeSq, sc = U0(x + sd * 0.025, fy + 0.05 - 0.015 * sq), rx = M(0.11) * (1 + 0.16 * sq), ry = M(0.066) * (1 - 0.24 * sq);
    local(p, sc[0], sc[1], 0, () => {
      p.ell(0, ry * 0.45, rx * 1.02, ry * 0.42, P.sole, 4);
      p.ell(0, 0, rx, ry, P.shoe, 5);
      p.ell(-rx * 0.35, -ry * 0.42, rx * 0.32, ry * 0.2, rgba(WHITE, 0.45), 0);
    });
  }
};
/** the legs layer: everything OUTSIDE the top's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol, g = p.g, T0 = torsoShape(s), T = { c: T0.c, pts: T0.pts.map((q) => rotH(q, -s.phi)) }; p.ol = 5; g.save(); g.beginPath(); g.rect(T.c[0] - 2000, T.c[1] - 2000, 4000, 4000);
  T.pts.forEach(([x, y], i) => (i ? g.lineTo(T.c[0] + x, T.c[1] + y) : g.moveTo(T.c[0] + x, T.c[1] + y))); g.closePath(); g.clip("evenodd"); legs(p, s); g.restore(); p.ol = olS;
});
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.4, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.4, s.hip[1] + 0.2 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
