// OWNER: cast. EVERYBODY of "Petvoice": each person ONE character on TWO camera-exact layers of the same card (BODY: cloak + top + head + face; HANDS: sleeves + round mittens + the flat square shoulder plates), on the plane through his base (seatK).
// Card units = metres x UM about his live base. EVERYTHING they do comes from ONE record (pv_act actAt). Everybody stands behind a wall, a desk or the balustrade: no legs are ever drawn, because none are ever seen.
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { P2, rgba, glow, local, thru, rrect, WHITE, lerp, cl01, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, SH_SKIN, Proj, rotH, sm, camOf, F } from "./pv_kit";
import { V3, FPS, cycSin, growOf, seatAt, hookSide, Folk, SIZE, SHOTS, FOLKS, isSol, flipK, crownAt } from "./story";
import { actAt, Act } from "./pv_act";
import { drawHead, HeadS, MOUTH_Y } from "./pv_head";
import { Card } from "./pv_cam";
import { FOLK } from "./pv_head";
import { SPEC, Cos, cosOf } from "./pv_folk";

/** the bottom of the top (m from the hip): its top edge sits under the chin */
const TOP_Y = 0.535, HEM = -0.085;
export type Sitter = Folk;
export const SEAT_SC = 1;
/** the size of a whole person (story SIZE) + the half width of the torso (m) */
const WIDE = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, v.wide])) as Record<Sitter, number>;
/** the half width now (a full belly pushes the sweater out) */
const wide = (s: { who: Sitter }) => WIDE[s.who];
/** a character's live base (world) at t (poseAt.p; the hop is drawn on the card) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => { const o = t < 0 ? null : actAt(who, t); return o && o.on ? o.p : seatAt(who, id); };
/** a character's card for shot id at t: its origin = his LIVE base, turned to face the shot camera (a 2D cut-out never seen edge-on). Card units are metres x UM
 *  about that base (x = 300 + dx * UM, y = 975 - dy * UM). */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C;
  return { O: b, S: SEAT_SC * SIZE[who] * growOf(who, Math.max(0, t) * FPS), yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 };
};
/** the depth offset of the hands (m toward the lens) */
export const HAND_DZ = 0.12;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;
/** the back light per shot (the place's own edge light) + the soft second edge on the key side */
export const rimAt = (id: number, f: number, p: V3 = [0, 1.3, 0]): [string, string] => { const s = hookSide(f) ? SHOTS[0] : SHOTS[id - 1]; if (s.place === "brain") return ["#7ff0e0", "#fff0d0"]; if (s.place === "yard" || s.place === "bench") return ["#ffe28a", "#fffbe8"]; if (s.look === "gold" || (id === 5 && f > 176)) return ["#ffc050", "#ffe8b0"]; return flipK(p, f) > 0.5 ? ["#ffd0f0", "#ffffff"] : ["#8a9cff", "#c8d8ff"]; };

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

export type Sit = { who: Sitter; id: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number; h: HeadS; armR: MArm; armL: MArm; floor: number; sq: number; lean: number; cos: Cos; rimC: string; rim2: string; hl: number; hy: number; twist: number; shrug: number };

/** a flat projector (pictures + the little crowd: no lens) */
export const FLAT: Proj = { pr: (q) => [q[0], q[1]], k: () => 1, un: (q, z) => [q[0], q[1], z], zOf: () => 0, w3: () => [0, 0, 0], world: () => [0, 0, 0], du: 1e6 };
const soft = (v: number, m: number) => { const u = 0.7 * v; return Math.max(-0.045, u < m ? u : m + 0.02 * (1 - Math.exp(-(u - m) / 0.02))); };   // (a bent arm beside the belly, never a straight sideways one)
export const sitState = (who: Sitter, id: number, f: number, o: Act, J: Proj, lt: number, rimC: string): Sit => {
 const br = 0.005 * cycSin(f, 1, FOLKS.indexOf(who) * 0.37) * (id === 4 ? 0 : 1), phi = -o.bend, yaw = 0.76 * o.turn, sol = isSol(who);
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP + 0.1 * (o.hs - 1)), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC, ear: o.ear, eyeK: o.eyeK, pupil: o.pupil, mad: o.mad, goo: o.goo, visor: o.visor, hatY: o.hatY, k: o.k, tuft: who === "bean" ? crownAt(f).up > 0.12 : false };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5 + o.shrug), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop (never across the body)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = (WIDE[who] + 0.034) / sqx, ry = (sol ? 0.6 : 0.8) + o.hop + 0.6 * o.shrug, lift = 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, Math.min(0.3, o.hop)), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl, pal = 0;
  const arm = (sd: -1 | 1, q: [number, number]) => armTo(J, S3(sd), U(hip[0] + sd * (out + soft(q[0], 0.02)) + tw, ry + soft(q[1] + lift, 0.05) + pal), 0.13, Math.PI - sd * (0.16 + 1.2 * q[0] + 1.1 * Math.max(0, q[1])), [sd * (0.42 + 0.3 * o.elb), 0.3 - 0.08 * o.elb, -0.85 + 0.2 * o.elb], 0, true);
  return { who, id, lt, hip, phi, hc, tilt: o.tilt, hs: o.hs, br, h, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, sq: o.sq, lean: o.lean, cos: cosOf(who, o.k), rimC, rim2: rimAt(id, f, o.p)[1], hl: o.hl, hy: o.hy, twist: o.turn, shrug: o.shrug };
};

/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {   // (the arms use the FLAT projector: a close, low lens can never swing an elbow away from the shoulder)
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const a = actAt(who, t), s = sitState(who, id, Math.round(t * FPS * 1000) / 1000, a.on ? a : { ...a, p: seatAt(who, id) }, FLAT, lt, rimAt(id, t * FPS, a.on ? a.p : undefined)[0]);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const shirt = (s: Sit): [string, string] => { return [s.cos.top, s.cos.dk]; };
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = rgba(col, al); g.fill("evenodd"); g.restore();
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
const torsoShape = (s: Sit) => { const h = HEM; return { c: bodyU(s.hip, s.phi, 0, (TOP_Y + h) / 2 + s.br * 0.3), pts: blobPts(0, 0, { a: M(wide(s)), b: M((TOP_Y - h) / 2), nTop: 2.0, nBot: 6, egg: 0.1, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72) }; };
const torso = (p: Pen, s: Sit) => {
  const T0 = torsoShape(s), c = T0.c, RX = M(wide(s)), RY = M((TOP_Y - HEM) / 2), tx = M(0.03) * s.twist;
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = T0.pts;
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.25);
    p.clip(pts, () => {
      // soft wool light: a lit shoulder, a warm bounce low on the far side, the chin's shadow
      glow(p, Math.cos(s.lt) * RX * 0.5, -RY * 0.42, RX * 0.85, "#fff2d8", 0.4); glow(p, -Math.cos(s.lt) * RX * 0.9, RY * 0.7, RX * 0.9, s.rimC, 0.3);
      // (soft stripes that follow the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + M(0.035) * (1 - u * u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + M(0.035) * (1 - u * u)]); } p.poly(q, col, 0); };
      const K = s.cos, F0 = K.f, ink = 4.6;
      if (F0 === "stripe") band(M(-0.004), M(0.062), K.c2);
      if (F0 === "armour") {   // a broad square breastplate: a gold frame, one flat square crest
        const q = rrect(tx - M(0.168), -M(0.2), tx + M(0.168), M(0.16), M(0.03)); p.poly(q, K.c2, 5); const q2 = rrect(tx - M(0.138), -M(0.17), tx + M(0.138), M(0.13), M(0.02)); p.shadedFill(q2, mul(c0, [1.5, 1.45, 1.4]), c0, s.lt, M(0.16), 0.3); p.poly(q2, null, ink); const e = M(0.062); local(p, tx, -M(0.035), Math.PI / 4, () => { p.poly(rrect(-e, -e, e, e, M(0.012)), K.em, ink); p.poly(rrect(-e * 0.45, -e * 0.45, e * 0.45, e * 0.45, M(0.006)), K.c2, 0); }); p.poly(rrect(-RX * 1.1, M(0.2), RX * 1.1, M(0.255), 2), K.c2, ink);
      }
      if (F0 === "tabard") { const q = rrect(tx * 0.6 - M(0.125), -RY * 1.1, tx * 0.6 + M(0.125), RY * 1.1, 4); p.poly(q, K.c2, ink); p.poly(rrect(tx * 0.6 - M(0.052), -M(0.075), tx * 0.6 + M(0.052), M(0.029), M(0.014)), K.em, ink); }
      if (F0 === "robe") { for (const sd of [-1, 1]) p.poly(rrect(tx * 0.5 + sd * M(0.115) - M(0.022), -RY * 1.1, tx * 0.5 + sd * M(0.115) + M(0.022), RY * 1.1, 4), K.c2, 3.6); }
      band(M(0.25), M(0.12), rgba(c1, 0.5));
    });
    p.clip(pts, () => { const g = p.g; g.save(); g.scale(1, 0.55); glow(p, tx * 0.6, -RY / 0.55, RX * 0.95, "#3a1450", 0.42); g.restore(); });
    rim(p, pts, s.lt, 9, 0.5, s.rim2); rim(p, pts, s.lt + Math.PI, 11, 0.85, s.rimC); p.inkRing(pts, 5.6, 6, 0.25);
  });
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.5 * s.shrug), K = s.cos, col = K.col;
  if (K.f === "robe") { const y = cl[1] + M(0.012), w = M(0.2), q: P2[] = [...rrect(cl[0] + tx * 0.6 - w, y - M(0.05), cl[0] + tx * 0.6 + w, y + M(0.062), M(0.03))]; p.shadedFill(q, "#ffffff", "#c8d4f4", s.lt, w, 0.3); p.poly(q, null, 5); for (const i of [-2, -1, 0, 1, 2]) p.stroke([[cl[0] + tx * 0.6 + i * w * 0.36, y - M(0.02)], [cl[0] + tx * 0.6 + i * w * 0.38, y + M(0.05)]], 3, rgba("#8a9ad0", 0.8)); return; }
  p.ell(cl[0] + tx * 0.6, cl[1], M(0.108), M(0.044), col, 4.8);
};
/** THE CLOAK behind the body: one broad square sheet with a stiff square collar standing up behind the head; it swings after him (hl) */
const cloak = (p: Pen, s: Sit) => {
  const [c, d] = SPEC[s.who].cloak!, o = bodyU(s.hip, s.phi, 0, 0), g = p.g, sw = M(0.25) * s.hl, up = M(0.08) * Math.max(-0.6, s.hy), X = (x: number, y: number): P2 => [o[0] + M(x) + sw * (0.5 - y), o[1] - M(y) + (y > 0.4 ? -M(0.7) * s.shrug : up * 0.2)];
  const col: P2[] = [X(-0.27, 0.44), X(-0.33, 0.76), X(-0.3, 0.795), X(-0.1, 0.7), X(0.1, 0.7), X(0.3, 0.795), X(0.33, 0.76), X(0.27, 0.44)];
  const Q: P2[] = [X(-0.26, 0.54), ...thru(X(-0.31, 0.5), X(-0.4, 0.2), X(-0.45, -0.28), 10), ...thru(X(-0.45, -0.28), X(0, -0.33), X(0.45, -0.28), 12), ...thru(X(0.45, -0.28), X(0.4, 0.2), X(0.31, 0.5), 10), X(0.26, 0.54)];
  p.shadedFill(Q, c, d, s.lt, M(0.42), 0.35); p.clip(Q, () => { g.lineCap = "round"; for (const sd of [-1, 1]) p.stroke(thru(X(sd * 0.3, 0.44), X(sd * 0.34, 0.15), X(sd * 0.37, -0.3), 10), M(0.02), rgba(d, 0.75)); }); rim(p, Q, s.lt, 8, 0.4, s.rim2); rim(p, Q, s.lt + Math.PI, 10, 0.8, s.rimC); p.poly(Q, null, 5.6);
  p.shadedFill(col, d, mul(d, [0.6, 0.6, 0.7]), s.lt, M(0.3), 0.35); p.poly(col, null, 5.6); g.lineJoin = "round"; p.stroke(col.slice(0, 3), 11 + M(0.012), INK); p.stroke(col.slice(-3), 11 + M(0.012), INK); p.stroke(col.slice(0, 3), M(0.018), s.cos.c2); p.stroke(col.slice(-3), M(0.018), s.cos.c2);
};
/** the flat square shoulder plates (king + knight), tilted outward, well away from the head */
const plates = (p: Pen, s: Sit) => { if (!s.cos.pad) return; for (const sd of [-1, 1]) { const c = bodyU(s.hip, s.phi, sd * (WIDE[s.who] - 0.018), 0.435 + s.shrug * 0.9); local(p, c[0], c[1], sd * 0.2 - s.phi, () => { const q = rrect(-M(0.083), -M(0.062), M(0.083), M(0.066), M(0.02)); p.poly(q, s.cos.c2, 5.4); const q2 = rrect(-M(0.06), -M(0.04), M(0.06), M(0.044), M(0.012)); p.shadedFill(q2, mul(s.cos.sl, [1.45, 1.4, 1.35]), s.cos.sl, s.lt, M(0.07), 0.3); p.poly(q2, null, 4); }); } };
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const K = s.cos, c0 = K.sl, c1 = K.slDk, cuff = K.cuff, S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = rgba(c1, 0.45); if (in1) p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  const cw = SLV_W * 0.56 * A.hk, e0: P2 = [A.W[0] + u[0] * M(0.026), A.W[1] + u[1] * M(0.026)], e1: P2 = [A.W[0] - u[0] * M(0.012), A.W[1] - u[1] * M(0.012)];
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k + 9.5, INK);
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k, cuff);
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
export const drawSitBody = (p: Pen, s: Sit) => sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; if (SPEC[s.who].cloak) cloak(p, s); if (isSol(s.who)) { sleeve(p, s.armL, s); sleeve(p, s.armR, s); mitten(p, s.armL, s); mitten(p, s.armR, s); } torso(p, s); drawHead(p, s.h, s.hc, s.hs); p.ol = olS; });
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => { sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s); mitten(p, s.armL, s); mitten(p, s.armR, s); plates(p, s);
  p.ol = olS;
}); };
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * (s.who === "knight" ? 2.0 : 1.75), w = SPEC[s.who].cloak ? 0.56 : 0.36;
  return [bodyU(s.hip, s.phi, -w, -0.3), bodyU(s.hip, s.phi, w, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.05], [s.hc[0] + a, s.hc[1] + a * 0.8]].map((q) => sqT(s, q as P2));
};
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push([A.S[0], A.S[1] - M(0.12)], A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
