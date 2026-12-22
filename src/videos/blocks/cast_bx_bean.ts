// OWNER: agent c (cast). BEAN + PAL of "Blocks": each ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short
// chunky legs + round shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt(who, t) (hop, squash, lean, turn, tilt, the two lids, look, wide, brow, mouth, tired, cap, costume).
//   whole-body squash / stretch / LEAN = one affine about the feet (xf / sqT / sqWrap): every contract point (headAt ...) goes through it.
//   COSTUMES: BEAN town (coral tee, navy shorts) / labcoat (white coat, round buttons); PAL grocer (mint top, cream apron) / day (amber striped top) /
//   pyjama (lilac dotted) + THE NIGHTCAP (a soft round dome, a fat band, a round pompom: never a point or a tube).
//   TIRED (BEAN, 0..1): soft round eye bags + round messy tufts, more every day.
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; NEVER an open
// mouth interior or a tongue (closed smiles / grins / a small dark "o").
// LEAD BLOCKOUT: agent c tunes every beat (counter-swinging arms, hair follow-through, better sleep face, per-day tired drawing).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, alpha, INKS } from "./cast_kit";
import { V3, BX_PAL, FPS, cycSin, Sitter, seatAt, Costume } from "./story";
import { actAt } from "./cast_bx_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_bx_head";
import { Card, unitW } from "./fx_cam";
import { UM, ik3, L_UP, L_FORE, V3u } from "./cast_rl_limb";
import { HEAD_K } from "./cast_rl_bean";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, sm, projector, camOf, F } from "./cast_tn_kit";

const P = {
  ...BX_PAL, cuff: "#ffffff", collar: "#ffd0c4", shorts: "#34407a", shoe: "#8ad0ff", sole: "#ffffff", palHair: "#5a3a2a",
  pj: "#a894e8", pjDk: "#7a62b8", pjDot: "#fff4dc", pjButton: "#fff4dc", palShoe: "#ffc8d8", palShoeDk: "#d890a8", apron: "#fff1dc", cap: "#ff6f91", capDk: "#d04a74", capBand: "#fff4dc",
};
/** costume: top, top shade, trouser block, trouser shade */
const COS: Record<Costume, [string, string, string, string]> = {
  town: ["#ff7a62", "#d0503e", "#34407a", "#222a58"], labcoat: ["#ffffff", "#c9cfe8", "#3b4a94", "#28336c"],
  grocer: ["#28b894", "#178a6e", "#5a4a9a", "#40347a"], day: ["#ffb02e", "#d9801c", "#3f6fc4", "#2a4f98"], pyjama: ["#b8a4f0", "#8a72c8", "#a894e8", "#7a62b8"],
};
export type { Sitter };
export const SITTERS: Sitter[] = ["pal", "bean"];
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
  // (QA fix B7) the arms are ~20 % SHORTER than the kit's (short chunky cartoon arms with a clear elbow bend; the mittens rest at the belly side)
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
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; cos: Costume; twist: number; shrug: number;
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), phi = 0, yaw = 0.76 * o.turn;
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, tired: o.tired, cap: o.cap, hl: o.hl, hy: o.hy };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop, tuck in when snug (never across the body, never
  // over the ribs). The grocer's rest just above his counter.
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = ((bean ? 0.232 : 0.226) + o.arm - 0.018 * cl01(o.tuck) + (o.costume === "grocer" && id === 2 ? 0.05 : 0)) / sqx, ry = (o.costume === "grocer" && id === 2 ? 0.86 : 0.83) + o.hop + o.armUp + 0.6 * o.shrug, tw = 0.018 * o.turn, inn = id === 3 || id === 6 ? 0.026 : 0,   // (two-shots: the inner arm hugs the body, a clear gap between the two)
     a0 = 0.16 + 1.2 * o.arm;
  const armR = armTo(J, S3(-1), U(hip[0] - out + tw + (bean ? 0 : inn), ry), 0.13, Math.PI + a0, [-0.42, 0.3, -0.85], 0, true);
  const armL = armTo(J, S3(1), U(hip[0] + out + tw - (bean ? inn : 0), ry), 0.13, Math.PI - a0, [0.42, 0.3, -0.85], 0, true);
  return { who, id, f, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR, armL, floor: o.hop, lift: 0, liftL: 0, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, twist: o.turn, shrug: o.shrug, pz: base[2] };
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
const BIB = "#ffae3d";
const shirt = (s: Sit) => COS[s.cos];
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number) => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.fillStyle = `rgba(255,250,235,${al})`; g.fill("evenodd");
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
const torsoShape = (s: Sit) => ({ c: bodyU(s.hip, s.phi, 0, 0.18 + s.br * 0.3), pts: blobPts(0, 0, { a: M(s.who === "bean" ? 0.218 : 0.21), b: M(0.355), nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72) });
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, 0.18 + s.br * 0.3), RX = M(bn ? 0.218 : 0.21), RY = M(0.355), tx = M(0.03) * s.twist, ink = "#241726";
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = torsoShape(s).pts, btn = (x: number, y: number, r: number, col: string) => { p.ell(x, y, r, r, col, 3.6); p.dot(x - r * 0.3, y - r * 0.3, r * 0.3, rgba(WHITE, 0.8)); };
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.25);
    p.clip(pts, () => {
      // (soft stripes that follow the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + M(0.035) * (1 - u * u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + M(0.035) * (1 - u * u)]); } p.poly(q, col, 0); };
      if (s.cos === "town") band(M(-0.06), M(0.075), rgba("#fff0d8", 0.92));
      if (s.cos === "day") for (const y of [-0.27, -0.12, 0.03, 0.18]) band(M(y), M(0.068), rgba("#fff1dc", 0.92));
      if (s.cos === "grocer") {
        for (const sd of [-1, 1]) p.stroke([[tx + sd * RX * 0.44, -M(0.36)], [tx + sd * RX * 0.44, -M(0.12)]], M(0.04), BIB);
        // (one WIDE square bib over the whole front, a flat stripe across: no buttons, no column)
        const ap = rrect(tx * 0.5 - RX * 0.97, -M(0.15), tx * 0.5 + RX * 0.97, RY * 1.2, 10); p.poly(ap, BIB, 4.8); band(M(-0.04), M(0.07), rgba("#fff1dc", 0.92));
      }
      if (s.cos === "labcoat") {
        const L = tx * 0.9; p.poly([[L - M(0.075), -M(0.37)], [L, -M(0.2)], [L + M(0.075), -M(0.37)]], "#8ad0ff", 4.4);
        for (const sd of [-1, 1]) p.poly([[L + sd * M(0.07), -M(0.37)], [L + sd * M(0.12), -M(0.24)], [L + sd * M(0.012), -M(0.165)], [L, -M(0.2)]], "#ffffff", 4.4);
        p.stroke([[L, -M(0.17)], [L * 0.8, RY]], 4.4); for (const y of [-0.13, -0.05]) btn(L + M(0.038), M(y), M(0.017), "#5a7bff");
      }
      if (s.cos === "pyjama") { for (const [x, y] of [[-0.13, -0.18], [0.13, -0.16], [-0.16, -0.02], [0.15, 0.0], [-0.12, 0.13], [0.14, 0.16], [-0.07, -0.08], [0.07, 0.09]]) p.dot(M(x), M(y), M(0.013), rgba(P.pjDot, 0.9)); p.stroke([[tx, -M(0.3)], [tx, -M(0.02)]], 3.8, rgba(ink, 0.75)); p.poly([[-RX * 1.1, M(0.3)], [RX * 1.1, M(0.3)], [RX * 1.1, RY * 1.1], [-RX * 1.1, RY * 1.1]], "#8f78d8", 0); for (const y of [-0.21, -0.1]) btn(tx, M(y), M(0.019), P.pjButton); }
    });
    rim(p, pts, s.lt, 9, 0.38); p.inkRing(pts, 6, 6, 0.4);
  });
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.5 * s.shrug), col = s.cos === "town" ? "#fff0d8" : s.cos === "labcoat" ? "#8ad0ff" : s.cos === "grocer" ? "#d8fff0" : s.cos === "day" ? "#fff1dc" : "#d8caff";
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
/** draw one mitten (open palm / fist) at card point W, angle a, scale k (cast_et_barista uses it too: ONE mitten design) */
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
/** the LEGS (LAP layer): two SHORT CHUNKY legs + ONE flat trouser block (BEAN navy knee shorts; PAL dotted lilac pyjama trousers) + ROUND
 *  shoes (BEAN sky-blue slippers; PAL fuzzy pink slippers),
 *  STANDING / short chunky steps; nothing between the legs, never thin tubes */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean"; g.lineCap = "round"; g.lineJoin = "round";
  const c0 = COS[s.cos][2], c1 = COS[s.cos][3];
  const foot = s.floor, top = s.hip[1] - 0.06, hem = top - 0.29;
  if (!bn) {
    // PAL's PYJAMA TROUSERS: ONE flat straight-sided block from the waist down to his slipper tops (no skin, no two lobes), round cream dots,
    // a flat cuff band along the bottom, a short centre seam up from the cuff; then the round fuzzy SLIPPERS in front
    const fy = foot + Math.min(s.lift, s.liftL), bot = fy + 0.1;
    const a = U0(hx - 0.19, top), b = U0(hx + 0.19, bot), cf = U0(hx + 0.19, bot + 0.055), nc = U0(hx, bot + 0.055), n0 = U0(hx, bot + 0.17);
    const tr = rrect(a[0], a[1], b[0], b[1], 10);
    p.poly(tr, c0, 5);
    if (s.cos === "pyjama") p.clip(tr, () => { for (let i = 0; i < 12; i++) { const q = U0(hx - 0.15 + 0.1 * (i % 4) + 0.05 * (Math.floor(i / 4) % 2), top - 0.07 - 0.1 * Math.floor(i / 4)); p.dot(q[0], q[1], M(0.012), P.pjDot); } });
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
  // (QA A1) the two short chunky SKIN legs first (straight sides, below the hem), then ONE straight-sided shorts block over both: a flat colour,
  // a flat hem, only a short centre seam (never two round lobes side by side at crotch height)
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.092, fy = foot + (sd < 0 ? s.lift : s.liftL), yb = Math.min(hem - 0.02, fy + 0.07);
    const k0 = U0(x - 0.07, hem + 0.04), k1v = U0(x + 0.07, yb);
    p.poly(rrect(k0[0], k0[1], k1v[0], k1v[1], 10), SKIN_B, 5);
  }
  {
    const a = U0(hx - 0.19, top), b = U0(hx + 0.19, hem), n0 = U0(hx, hem + 0.06), nc = U0(hx, hem);
    const pts: P2[] = [...rrect(a[0], a[1], b[0], b[1], 10)];
    p.poly(pts, c0, 5);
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
  const olS = p.ol, g = p.g, T = torsoShape(s); p.ol = 5; g.save(); g.beginPath(); g.rect(T.c[0] - 2000, T.c[1] - 2000, 4000, 4000);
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
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.4, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.4, s.hip[1] + 0.12 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, t: number, P2u: P2): V3 => unitW(seatK(who, id, t), P2u);
