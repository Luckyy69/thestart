// OWNER: agent c (cast). BEAN + PAL of "Lost": each ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt (through cast_lo_act actAt: + the hair spring). Whole-body squash / stretch / LEAN = one affine about the feet (sqT / sqWrap).
//   COSTUMES: BEAN forest (blue tee, navy shorts) / labcoat (white coat, round buttons); PAL day (teal + cream striped top, blue trousers, a small round BACKPACK without hanging straps: props_pack.ts drawPack, agent b).
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, Proj, rotH, sm, projector, camOf, F } from "./cast_lo_kit";
import { V3, FPS, cycSin, seatAt, layK, Costume, LO_PAL } from "./story";
import { drawPack } from "./props_pack";
import { actAt, Act } from "./cast_lo_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_lo_head";
import { Card } from "./fx_cam";

const P = { cuff: "#ffffff", shoe: "#8ad0ff", shoeDk: "#4a9fe0", sole: "#ffffff", palShoe: "#ff7a5c", palShoeDk: "#d04a40", palSole: "#fff1dc" };
/** costume: top, top shade, trouser block, trouser shade */
const COS: Record<Costume, [string, string, string, string]> = { forest: ["#3aa0ff", "#2470cc", "#34407a", "#222a58"], labcoat: ["#ffffff", "#c9cfe8", "#3b4a94", "#28336c"], day: ["#22b8b0", "#12808a", "#3f6fc4", "#2a4f98"], owl: ["#ffffff", "#ffffff", "#ffffff", "#ffffff"] };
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
/** the back light per shot (the place's own warm / cool / violet edge) */
export const RIM_C: Record<number, string> = { 1: "#ffd89a", 2: "#ffd89a", 3: "#ffe2a8", 4: "#d8d0ff", 5: "#ffd89a" };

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

export type Shoe = { x: number; y: number; z: number; dir: number; pt: number };
export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number; h: HeadS;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; leaves: number; sq: number; lean: number; cos: Costume; rimC: string; twist: number; shrug: number;
  /** the two shoes where they REALLY stand (card units about the base; screen-left, screen-right): x, y (up), z (toward the lens), the way they point on screen (-1..1), toe pitch */
  ft: [Shoe, Shoe]; hipX: number;
  /** vertical stretch that undoes the squeeze of a card seen from high above */
  vy: number;
  /** the card plane z (world) */
  pz: number;
};

/** the shoes on the card: a walker's planted foot stays on its spot of GROUND while the body rolls over it (the path runs across AND into the picture: the nearer foot draws lower + in front) */
const shoesOf = (o: Act, base: V3, yawK: number, C: V3): [Shoe, Shoe] => {
  const mk = (i: 0 | 1): Shoe => {
    const sd = i ? 1 : -1; if (!o.feet) return { x: sd * 0.108, y: o.hop + (i ? o.liftL : o.liftR), z: 0, dir: 0, pt: 0 };
    const q = o.feet[i], d = (o.head * Math.PI) / 180 - yawK, s = Math.sin(d), c = Math.cos(d), D = Math.max(1, Math.hypot(C[0] - base[0], C[2] - base[2])), x = q.along * s, z = q.along * c - sd * 0.1 * s, X = 0.185 * Math.tanh(x / 0.185);
    return { x: X + sd * 0.108 * (0.45 + 0.55 * Math.abs(c)) * (c < 0 ? 1 : 1), y: q.y - Math.min(0.09, Math.max(-0.09, (0.8 * z * (C[1] - base[1])) / D)), z, dir: s, pt: q.pt };
  };
  return [mk(0), mk(1)];
};
export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number, C: V3 = [0, 1, 5]): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), phi = -o.bend, yaw = 0.76 * o.turn, rimC = RIM_C[id] ?? RIM_C[1];
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [o.hip, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop, tuck in when snug (never across the body)
  // THE MARCH: the arms swing against the legs (short, bent, beside the body; the mittens stay at the OUTER edge, y .74 - .86, never up on the chest)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), hug = (sd: number) => (sd < 0 ? o.hugR : o.hugL),   // (two-shots: the inner arms hug the body and hang at clearly different heights: two mittens never look like one pair)
     out = 0.252 / sqx, lim = (v: number) => Math.max(-0.05, v < 0.03 ? v : 0.03 + 0.03 * (1 - Math.exp(-(v - 0.03) / 0.03))), ry = 0.795 + o.hop + 0.6 * o.shrug, lift = 0.6 * o.armUp + 0.03 * Math.max(-0.6, o.hy), sw = 0.05 * o.swing, tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl;
  const arm = (sd: -1 | 1, a: [number, number]) => { const hu = hug(sd), x = (out + Math.min(0.055, 0.6 * (o.arm + a[0]))) * (1 - hu) + hu * (0.205 / sqx), y = ry + lim(lift + a[1] + sd * sw) + hu * (bean ? 0.045 : -0.04), an = (0.16 + 1.2 * (o.arm + a[0]) + 1.1 * Math.max(0, a[1])) * (1 - 0.7 * hu) - 0.8 * sd * sw; return armTo(J, S3(sd), U(hip[0] + sd * x + tw, y), 0.13 + 0.08 * sd * o.swing, Math.PI - sd * an, [sd * (0.42 - 0.3 * hu), 0.3, -0.85], 0, true); };
  const armR = arm(-1, o.aR), armL = arm(1, o.aL);
  return { who, id, f, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR, armL, floor: o.hop, lift: o.liftR, liftL: o.liftL, leaves: o.leaves, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, rimC, twist: o.turn, shrug: o.shrug, pz: base[2], ft: shoesOf(o, base, seatK(who, id, t).yaw, C), hipX: o.hip, vy: vyOf(base, C, f) };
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

/** a card seen from high above is squeezed: the stretch that gives him his own proportions back */
export const vyOf = (b: V3, C: V3, f: number) => { const pt = Math.atan2(C[1] - b[1] - 0.8, Math.hypot(C[0] - b[0], C[2] - b[2])); return pt < 0.2 ? 1 : 1 / Math.pow(Math.cos(pt), 0.95 * sm((pt - 0.2) / 0.3) * (1 - layK(f, pt))); };
// ---------------- drawing ----------------
const shirt = (s: Sit) => COS[s.cos];
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.fillStyle = rgba(col, al); g.fill("evenodd");
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
const torsoShape = (s: Sit) => ({ c: bodyU(s.hip, s.phi, 0, 0.18 + s.br * 0.3), pts: blobPts(0, 0, { a: M(s.who === "bean" ? 0.218 : 0.21), b: M(0.355), nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72) });
const torso = (p: Pen, s: Sit) => {
  // a long chunky bean body down under the hip line (so the trouser legs stay SHORT)
  const bn = s.who === "bean", c = bodyU(s.hip, s.phi, 0, 0.18 + s.br * 0.3), RX = M(bn ? 0.218 : 0.21), RY = M(0.355), tx = M(0.03) * s.twist;
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = torsoShape(s).pts, btn = (x: number, y: number, r: number, col: string) => { p.ell(x, y, r, r, col, 3.6); p.dot(x - r * 0.3, y - r * 0.3, r * 0.3, rgba(WHITE, 0.8)); };
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.25);
    p.clip(pts, () => {
      // (soft stripes that follow the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + M(0.035) * (1 - u * u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + M(0.035) * (1 - u * u)]); } p.poly(q, col, 0); };
      if (s.cos === "forest") band(M(-0.06), M(0.075), rgba("#fff0d8", 0.92));
      if (s.cos === "day") for (const y of [-0.27, -0.12, 0.03, 0.18]) band(M(y), M(0.068), rgba("#fff1dc", 0.92));
      if (s.cos === "labcoat") {
        const L = tx * 0.9; p.poly([[L - M(0.075), -M(0.37)], [L, -M(0.2)], [L + M(0.075), -M(0.37)]], "#8ad0ff", 4.4);
        for (const sd of [-1, 1]) p.poly([[L + sd * M(0.07), -M(0.37)], [L + sd * M(0.12), -M(0.24)], [L + sd * M(0.012), -M(0.165)], [L, -M(0.2)]], "#ffffff", 4.4);
        p.stroke([[L, -M(0.17)], [L * 0.8, RY]], 4.4); for (const y of [-0.13, -0.05]) btn(L + M(0.038), M(y), M(0.017), "#5a7bff");
      }
    });
    rim(p, pts, s.lt, 9, 0.38); rim(p, pts, s.lt + Math.PI, 8, 0.6, s.rimC); p.inkRing(pts, 6, 6, 0.4);
  });
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.5 * s.shrug), col = s.cos === "forest" ? "#fff0d8" : s.cos === "labcoat" ? "#8ad0ff" : "#fff1dc";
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
const sqS = (s: Sit): [number, number] => [1 - 0.75 * s.sq, (1 + s.sq) * s.vy];
const sqFoot = (s: Sit): P2 => U(0, s.floor);
/** a card point of the REAL ground -> the leaned + squashed space it is drawn in (a planted shoe never tips with the body) */
const unSq = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), c = Math.cos(s.lean), n = Math.sin(s.lean), x = q[0] - o[0], y = q[1] - o[1]; return [o[0] + (x * c + y * n) / sx, o[1] + (-x * n + y * c) / sy]; };
export const sqT = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), x = (q[0] - o[0]) * sx, y = (q[1] - o[1]) * sy, c = Math.cos(s.lean), n = Math.sin(s.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.rotate(s.lean); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** a few round-tipped autumn leaves stuck in the hair (after the piles); they swing with it */
const hairLeaves = (p: Pen, s: Sit) => local(p, s.hc[0], s.hc[1], s.tilt, () => {
  [[-0.66, -0.74, -0.9, 0, 0.24], [0.34, -1.03, 0.75, 1, 0.26], [0.74, -0.68, 1.5, 2, 0.19], [-0.28, -1.04, -0.35, 3, 0.2], [0.14, -0.76, 2.2, 4, 0.17], [-0.4, -0.7, 0.8, 2, 0.15]].slice(0, Math.round(6 * s.leaves)).forEach(([x, y, r, c, z]) => local(p, (x + 0.12 * Math.sin(s.h.yaw)) * B_A, y * B_A, r + s.h.hl, () => {
    const L = z * B_A, q: P2[] = [...thru([0, L], [-L * 0.92, L * 0.15], [0, -L], 10), ...thru([0, -L], [L * 0.92, L * 0.15], [0, L], 10).slice(1)]; p.gradFill(q, LO_PAL.leaves[c], LO_PAL.leaves[c === 3 || c === 1 ? 4 : 2], s.lt, 0.35); p.poly(q, null, 4.4); p.stroke(thru([0, L * 1.1], [L * 0.08, 0], [0, -L * 0.55], 8), 3.2, rgba(INK, 0.5)); for (const d of [-1, 1]) p.stroke([[0, L * 0.3], [d * L * 0.36, -L * 0.02]], 2.6, rgba(INK, 0.38));
  }));
}, HEAD_K);
/** BODY layer: the torso + the head */
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; if (s.cos === "day") { const b = bodyU(s.hip, s.phi, 0, 0.3); drawPack(p, b[0], b[1], M(1), -s.phi, s.twist, s.lt); } torso(p, s); drawHead(p, s.h, s.hc, s.hs); if (s.leaves > 0) hairLeaves(p, s); p.ol = olS; });
/** one round SHOE at its real place on the ground: from the front a short round cap, from the side longer, its toe ahead; it peels off heel first and lands heel first */
const shoe = (p: Pen, s: Sit, i: 0 | 1, c: [string, string, string]) => {
  const f = s.ft[i], sd = i ? 1 : -1, a = Math.abs(f.dir), low = Math.max(0, 1 - f.y / 0.05), sq = s.shoeSq * low, bn = s.who === "bean", rx = M(bn ? 0.106 : 0.112) * (1 + 0.16 * a) * (1 + 0.14 * sq), ry = M(bn ? 0.066 : 0.072) * (1 - 0.2 * sq);
  const q = unSq(s, U0(f.x + sd * 0.012 * (1 - a) + 0.035 * f.dir, f.y + 0.055 + 0.03 * Math.abs(f.pt) * a)), [sx, sy] = sqS(s);
  const g = p.g; g.save(); g.translate(q[0], q[1]); g.scale(1 / sx, 1 / sy * (1 + 0.6 * (s.vy - 1))); g.rotate(-s.lean - f.pt * f.dir * 0.85); g.translate(0, -M(0.02) * f.pt * (1 - a));
  p.ell(0, ry * 0.46, rx * 1.03, ry * 0.46, c[2], 4.4);   // (the sole)
  const up: P2[] = Array.from({ length: 48 }, (_, k) => { const an = (k / 48) * Math.PI * 2, x = Math.cos(an), y = Math.sin(an); return [x * rx * (1 - 0.1 * Math.max(0, -y) * (x * f.dir > 0 ? 1 : 0)), (y > 0 ? y * 0.62 : y * (1 + 0.16 * a * -Math.max(-0.7, x * f.dir))) * ry]; });
  p.shadedFill(up, c[0], c[1], s.lt, rx, 0.35); p.poly(up, null, 5); p.ell(-rx * 0.34, -ry * 0.44, rx * 0.3, ry * 0.18, rgba(WHITE, 0.55), 0); p.stroke(thru([-rx * 0.86, ry * 0.3], [0, ry * 0.5], [rx * 0.86, ry * 0.3], 10), 3.4, rgba(WHITE, 0.45)); g.restore();
};
/** the LEGS (LAP layer): two SHORT CHUNKY legs + ONE flat trouser block (BEAN navy knee shorts; PAL blue trousers) + ROUND shoes. Every leg runs from the hips down to where its shoe really
 *  stands; the block keeps its straight sides, only its hem follows the stride a little. Never thin tubes, nothing between the legs */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, bn = s.who === "bean", c0 = COS[s.cos][2], c1 = COS[s.cos][3]; g.lineCap = "round"; g.lineJoin = "round";
  const top = s.hip[1] - 0.06, hem = top - (bn ? 0.29 : 0.36), F2 = s.ft, order: (0 | 1)[] = F2[0].z > F2[1].z ? [1, 0] : [0, 1], sway = 0.35 * ((F2[0].x + F2[1].x) / 2 - hx), wide = Math.min(0.03, 0.25 * Math.max(0, Math.abs(F2[1].x - F2[0].x) - 0.216));
  const kick = (i: 0 | 1) => (i ? F2[1] : F2[0]).y;
  for (const i of order) {
    const sd = i ? 1 : -1, x = hx + sd * 0.094 + sway, a = unSq(s, U0(F2[i].x + 0.01 * F2[i].dir, F2[i].y + 0.07)), h = U0(x, hem + 0.1), hw = M(bn ? 0.071 : 0.088);
    const kn: P2 = [(h[0] + a[0]) / 2 + (F2[i].y > 0.02 ? M(0.03) * F2[i].dir : 0), Math.min(h[1], a[1]) + Math.abs(a[1] - h[1]) * 0.5], L = thru([h[0] - hw, h[1]], [kn[0] - hw, kn[1]], [a[0] - hw * 0.94, a[1]], 8), R = thru([a[0] + hw * 0.94, a[1]], [kn[0] + hw, kn[1]], [h[0] + hw, h[1]], 8), pts: P2[] = [...L, ...R];
    if (a[1] > h[1] - 2) { p.gradFill(pts, bn ? SKIN_B : c0, bn ? "#efb79a" : c1, s.lt, 0.35); p.poly(pts, null, 5); if (!bn) { const n: P2[] = [[a[0] - hw * 1.02, a[1] - M(0.045)], [a[0] + hw * 1.02, a[1] - M(0.045)], [a[0] + hw * 1.0, a[1]], [a[0] - hw * 1.0, a[1]]]; p.poly(n, c1, 4.4); } }
    // (the lifted foot passes in FRONT of the block's hem only when it is the nearer one)
    if (F2[i].z <= 0.02 && kick(i) > 0.03) shoe(p, s, i, bn ? [P.shoe, P.shoeDk, P.sole] : [P.palShoe, P.palShoeDk, P.palSole]);
  }
  { const a = U0(hx - 0.19, top), b = U0(hx + 0.19, hem), k = M(sway), w = M(wide), r = 9, pts: P2[] = [[a[0], a[1]], [b[0], a[1]], [b[0] + k + w, b[1] - r], [b[0] + k + w - r, b[1]], [a[0] + k - w + r, b[1]], [a[0] + k - w, b[1] - r]];
    p.gradFill(pts, c0, c1, s.lt, 0.3); p.clip(pts, () => p.poly([[a[0] + k - w - 9, b[1] - M(0.034)], [b[0] + k + w + 9, b[1] - M(0.034)], [b[0] + k + w + 9, b[1] + 9], [a[0] + k - w - 9, b[1] + 9]], rgba(c1, 0.9), 3.6)); p.poly(pts, null, 5); p.stroke([[U0(hx, 0)[0] + k, b[1]], [U0(hx, 0)[0] + k * 0.8, b[1] - M(0.075)]], 4.4); }
  for (const i of order) if (!(F2[i].z <= 0.02 && kick(i) > 0.03)) shoe(p, s, i, bn ? [P.shoe, P.shoeDk, P.sole] : [P.palShoe, P.palShoeDk, P.palSole]);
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
  return [bodyU(s.hip, s.phi, -0.42, -0.25), bodyU(s.hip, s.phi, 0.42, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => { const q: P2[] = [U(s.hip[0] - 0.36, s.hip[1] + 0.12), U(s.hip[0] + 0.36, s.hip[1] + 0.12)].map((v) => sqT(s, v)); for (const f of s.ft) q.push(U(f.x - 0.2, f.y - 0.05), U(f.x + 0.2, f.y + 0.16)); return q; };
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
