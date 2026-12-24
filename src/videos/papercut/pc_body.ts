// OWNER: cast. EVERYBODY of "Papercut": each person ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base. EVERYTHING they do comes from ONE record (cast_ke_act actAt).
//   COSTUMES: el_folk.ts.
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { P2, rgba, glow, local, thru, rrect, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, SH_SKIN, Proj, rotH, sm, camOf, F } from "./pc_kit";
import { V3, FPS, cycSin, growOf, seatAt, Costume, Folk, SIZE, SHOTS, FOLKS, shadeOf, magAt } from "./story";
import { actAt, Act } from "./pc_act";
import { drawHead, HeadS, MOUTH_Y } from "./pc_head";
import { Card } from "./pc_cam";
import { FOLK } from "./pc_head";
import { SPEC, cosOf } from "./pc_folk";

/** the bottom of the top (m from the hip): its top edge sits under the chin */
const TOP_Y = 0.535, HEM = -0.085;
const topOf = (s: { fat: number }) => TOP_Y + 0.115 * s.fat, hemOf = (s: { fat: number }) => HEM - 0.16 * s.fat, headUp = (fat: number) => HEAD_UP + 0.115 * fat;
export type Sitter = Folk;
export const SEAT_SC = 1;
/** the size of a whole person (story SIZE) + the half width of the torso (m) */
const WIDE = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, v.wide])) as Record<Sitter, number>;
/** the half width now (a full belly pushes the sweater out) */
const wide = (s: { who: Sitter; fat: number }) => WIDE[s.who] * (1 + 1.12 * s.fat);
/** a character's live base (world) at t (poseAt.p; the hop is drawn on the card) */
export const baseAt = (who: Sitter, id: number, t: number): V3 => { const o = t < 0 ? null : actAt(who, t); return o && o.on ? o.p : seatAt(who, id); };
/** a character's card for shot id at t: its origin = his LIVE base, turned to face the shot camera (a 2D cut-out never seen edge-on). Card units are metres x UM
 *  about that base (x = 300 + dx * UM, y = 975 - dy * UM). */
export const seatK = (who: Sitter, id: number, t = -1): Card => {
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C;
  return { O: b, S: SEAT_SC * SIZE[who] * growOf(who, Math.max(0, t) * FPS), yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs, the hands in front of the chest (in the car: just in front of the body, so the car still hides them) */
export const LAP_DZ = 0.025, HAND_DZ = 0.16;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;
/** the back light per shot (the place's own edge light) + the soft second edge on the key side */
export const rimAt = (id: number, f: number): [string, string] => { const s = SHOTS[id - 1]; if (s.place === "lab") return ["#d0e4ff", "#fffbe8"]; if (id === 9) return magAt(f).glow > 0.5 ? ["#ffc060", "#fff0c8"] : ["#8ab0ff", "#dfe8ff"]; if (id >= 23) return ["#ff8a4a", "#ffe0a0"]; return ["#ffc23a", "#fff0b0"]; };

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
  who: Sitter; id: number; f: number; dim: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number; h: HeadS;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; cos: Costume; rimC: string; rim2: string; blow: number; fl: number; elb: number; hl: number; hy: number; twist: number; shrug: number; fat: number; lR: P2; lL: P2; spin: number; shR: number; shL: number; plaster: number;
  /** the card plane z (world) */
  pz: number;
};

/** a flat projector (pictures + the little crowd: no lens) */
export const FLAT: Proj = { pr: (q) => [q[0], q[1]], k: () => 1, un: (q, z) => [q[0], q[1], z], zOf: () => 0, w3: () => [0, 0, 0], world: () => [0, 0, 0], du: 1e6 };
const soft = (v: number, m: number) => { const u = 0.7 * v; return Math.max(-0.045, u < m ? u : m + 0.02 * (1 - Math.exp(-(u - m) / 0.02))); };   // (a bent arm beside the belly, never a straight sideways one)
export const sitState = (who: Sitter, id: number, f: number, o: Act, J: Proj, lt: number, rimC: string): Sit => {
  const br = 0.005 * cycSin(f, 1, FOLKS.indexOf(who) * 0.37), phi = -o.bend, yaw = 0.76 * o.turn, fat = o.fat, spread = 0.155 * fat;
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, headUp(fat)), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC, ear: o.ear, blow: 0, spin: o.spin, eyeK: o.eyeK, fl: 0, pupil: o.pupil, wind: -1, cross: o.cross, tuft: true, wet: o.wet, press: o.press, hatY: o.hatY, hatX: o.hatX, hatR: o.hatR };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * (SH_X + spread), SH_Y + 0.05 * fat + br * 0.5 + o.shrug + (sd < 0 ? o.shR : o.shL)), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop (never across the body)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = ((SPEC[who].out ?? WIDE[who]) * (1 + 1.12 * o.fat) + 0.034 - 0.03 * o.fat) / sqx, ry = 0.8 + 0.075 * o.fat + o.hop + 0.6 * o.shrug, lift = 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, Math.min(0.3, o.hop)), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl, pal = 0;
  const arm = (sd: -1 | 1, q: [number, number]) => armTo(J, S3(sd), U(hip[0] + sd * (out + soft(q[0], 0.02)) + tw, ry + soft(q[1] + lift, 0.05) + pal + 0.7 * (sd < 0 ? o.shR : o.shL)), 0.13, Math.PI - sd * (0.16 + 1.2 * q[0] + 1.1 * Math.max(0, q[1])), [sd * (0.42 + 0.3 * o.elb), 0.3 - 0.08 * o.elb, -0.85 + 0.2 * o.elb], 0, true);
  return { who, id, f, dim: Math.round(20 * shadeOf(who, f)) / 20, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, lift: 0, liftL: 0, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, rimC, rim2: rimAt(id, f)[1], blow: o.blow, fl: h.fl, elb: o.elb, hl: o.hl, hy: o.hy, twist: o.turn, shrug: o.shrug, fat: o.fat, lR: o.lR, lL: o.lL, spin: o.spin, shR: o.shR, shL: o.shL, plaster: o.plaster, pz: o.p[2] };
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
const shirt = (s: Sit): [string, string] => { const c = cosOf(s.who, s.cos); return [c.top, c.dk]; };
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = rgba(col, al); g.fill("evenodd"); g.restore();
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
/** THE PONCHO: one broad flat piece: narrow at the neck, wide at the bottom, its hem ONE straight line */
const ponchoPts = (): P2[] => { const y0 = -M(0.31), y1 = M(0.31), w = M(0.292), n = M(0.105), sh = M(0.2), r = M(0.012), R: P2[] = [[n, y0], ...thru([n, y0], [sh, y0 + M(0.072)], [w * 0.94, y0 + M(0.27)], 14).slice(1), [w, y1 - r], [w - r, y1]]; return [...R, ...R.slice().reverse().map(([x, y]): P2 => [-x, y])]; };
const torsoShape = (s: Sit) => { const h = hemOf(s); if (cosOf(s.who, s.cos).f === "poncho") return { c: bodyU(s.hip, s.phi, 0, (topOf(s) + h) / 2 + s.br * 0.3), pts: ponchoPts() }; return { c: bodyU(s.hip, s.phi, 0, (topOf(s) + h) / 2 + s.br * 0.3), pts: blobPts(0, 0, { a: M(wide(s)), b: M((topOf(s) - h) / 2), nTop: 2.0 + 0.16 * s.fat, nBot: 6 - 3.4 * Math.min(1, s.fat), egg: 0.1 - 0.06 * s.fat, asym: 0, rot: 0, noise: 0.004, seed: 31 }, 72) }; };
const torso = (p: Pen, s: Sit) => {
  const T0 = torsoShape(s), c = T0.c, RX = M(wide(s)), RY = M((topOf(s) - hemOf(s)) / 2), tx = M(0.03) * s.twist;
  const [c0, c1] = shirt(s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = T0.pts;
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.25);
    p.clip(pts, () => {
      // soft wool light: a lit shoulder, a warm bounce low on the far side, the chin's shadow
      glow(p, Math.cos(s.lt) * RX * 0.5, -RY * 0.42, RX * 0.85, "#fff2d8", 0.4); if (cosOf(s.who, s.cos).f !== "poncho") glow(p, -Math.cos(s.lt) * RX * 0.9, RY * 0.7, RX * 0.9, s.rimC, 0.3);
      // (soft stripes that follow the round belly)
      const band = (y: number, h: number, col: string) => { const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + M(0.035) * (1 - u * u)]); } for (let i = 16; i >= 0; i--) { const u = (i / 16) * 2 - 1; q.push([u * RX * 1.08, y + h + M(0.035) * (1 - u * u)]); } p.poly(q, col, 0); };
      const K = cosOf(s.who, s.cos), F0 = K.f, ink = 4.4;
      if (F0 === "poncho") {   // two dark bands and between them ONE row of big squares; everything as straight as the hem
        const sq = M(0.088), yb = RY - M(0.35), dx = tx * 0.9; p.poly([[-RX * 2, yb - M(0.034)], [RX * 2, yb - M(0.034)], [RX * 2, yb + sq + M(0.034)], [-RX * 2, yb + sq + M(0.034)]], "#0a4a72", 0); for (let i = -3; i <= 3; i++) { const x = i * sq * 1.62 + dx; p.poly(rrect(x - sq / 2, yb, x + sq / 2, yb + sq, 4), i % 2 ? "#ff7a4a" : K.c2, 4); } p.poly([[-RX * 2, RY - M(0.014)], [RX * 2, RY - M(0.014)], [RX * 2, RY + 9], [-RX * 2, RY + 9]], K.c2, 0);
        for (const sd of [-1, 1]) p.stroke(thru([sd * M(0.075) + dx, -RY + M(0.09)], [sd * M(0.09) + dx, -RY + M(0.14)], [sd * M(0.1) + dx, yb - M(0.055)], 10), 5, rgba(c1, 0.55));
      }
      if (F0 === "stripe") band(M(-0.004), M(0.062), K.c2);
      if (F0 === "stripes") for (let i = 0; i < 4; i++) band(M(-0.16 + 0.105 * i), M(0.045), K.c2);
      if (F0 === "yoke") { band(-RY - 4, RY * 0.82, K.c2); band(-RY + RY * 0.8, M(0.014), rgba(c1, 0.8)); }
      if (F0 === "check") { for (let i = -3; i <= 3; i++) p.stroke([[(i / 3.2) * RX, -RY], [(i / 3.2) * RX * 1.04, RY]], 9, rgba(K.c2, 0.55)); for (let i = 0; i < 6; i++) band(M(-0.24 + 0.09 * i), 9, rgba(K.c2, 0.55)); }
      if (F0 === "square") { const q = rrect(tx - M(0.088), -M(0.1), tx + M(0.088), M(0.07), M(0.022)); p.poly(q, K.c2, 5); p.poly(rrect(tx - M(0.04), -M(0.053), tx + M(0.04), M(0.024), M(0.012)), c0, 0); }
      if (F0 === "vest" || F0 === "jacket") {   // a plain waistcoat; the jacket stays open at both sides, its flat square lapels
        const V: P2[] = [[tx * 0.4 - M(0.13), -RY], [tx * 0.4 + M(0.13), -RY], [tx * 0.4 + M(0.128), RY], [tx * 0.4 - M(0.128), RY]]; p.poly(V, K.c2, ink); const n: P2[] = [[tx * 0.4 - M(0.085), -RY], [tx * 0.4 + M(0.085), -RY], [tx * 0.6, -M(0.1)]]; p.poly(n, "#fff0d0", ink); glow(p, tx * 0.4 - M(0.05), M(0.02), M(0.12), "#fff2b0", 0.45);
        for (const sd of [-1, 1]) { const e = tx * 0.4 + sd * M(0.128); if (F0 === "jacket") p.poly([[e - sd * M(0.045), -RY], [e + sd * M(0.06), -RY], [e + sd * M(0.06), -M(0.1)], [e - sd * M(0.002), -M(0.045)]], mul(c0, [1.12, 1.1, 1.06]), ink); }
      }
      if (F0 === "coat") { band(-RY - 4, RY * 0.62, K.c2); for (const sd of [-1, 1]) p.poly([[tx - sd * M(0.004), -RY], [tx + sd * M(0.118), -RY], [tx + sd * M(0.1), -RY + M(0.13)], [tx + sd * M(0.012), -RY + M(0.21)]], "#f0f4ff", ink); p.stroke([[tx, -RY + M(0.21)], [tx, RY]], 3.6, rgba("#7a8ad0", 0.8)); p.poly(rrect(tx + M(0.09), M(0.0), tx + M(0.17), M(0.085), M(0.012)), "#dfe6ff", 3.8); }
      if (F0 === "dinner") {   // two broad satin lapels under the napkin, a plain stretched front; when he is round two soft folds follow the barrel
        const k = 1 + 1.0 * s.fat; for (const sd of [-1, 1]) { p.poly([[tx * 0.5 + sd * M(0.05), -RY - 6], [tx * 0.5 + sd * M(0.15 + 0.04 * s.fat), -RY - 6], [tx * 0.5 + sd * M(0.176 * (1 + 0.55 * s.fat)), -RY + M(0.17)], [tx * 0.5 + sd * M(0.128 * k), -RY + M(0.2)], [tx * 0.5 + sd * M(0.146 * k), -RY + M(0.25)], [tx * 0.5, RY * (0.16 - 0.02 * s.fat)]], K.c2, ink); }
        if (s.fat > 0.25) for (const sd of [-1, 1]) { const al = Math.min(1, (s.fat - 0.25) * 1.6); p.stroke(thru([sd * RX * 0.9, -RY * 0.12], [sd * RX * 0.74, RY * 0.02], [sd * RX * 0.56, RY * 0.02], 12), 5, rgba(c1, 0.75 * al)); p.stroke(thru([sd * RX * 0.97, RY * 0.22], [sd * RX * 0.8, RY * 0.32], [sd * RX * 0.6, RY * 0.3], 12), 5, rgba(c1, 0.75 * al)); }
      }
      if (F0 === "belt") {   // THE SEAT BELT painted on his travel sweater: one broad flat band over the shoulder, one round the belly, one square plate
        band(M(0.12), M(0.075), K.c2); const w = M(0.052), A: P2 = [RX * 0.72, -RY * 1.02], Z: P2 = [-RX * 0.62, M(0.16)], d = Math.hypot(Z[0] - A[0], Z[1] - A[1]), nx = (-(Z[1] - A[1]) / d) * w, ny = ((Z[0] - A[0]) / d) * w; p.poly([[A[0] + nx, A[1] + ny], [A[0] - nx, A[1] - ny], [Z[0] - nx, Z[1] - ny], [Z[0] + nx, Z[1] + ny]], K.c2, ink);
      }
      if (F0 === "pyjama") { for (let i = -2; i <= 2; i++) { const x = tx * 0.6 + (i / 2.3) * RX, w = M(0.024); p.poly([[x - w, -RY - 5], [x + w, -RY - 5], [x * 1.05 + w, RY + 5], [x * 1.05 - w, RY + 5]], K.c2, 0); } }
      if (F0 === "ring") {   // the ringmaster's coat: a broad gold edge on both sides of a plain dark front; from behind one plain back with a gold hem
        if (Math.cos(s.spin) > 0.25) { const q = tx * 0.5, y0 = -RY - 6, y1 = RY + 6; p.poly([[q - M(0.115), y0], [q + M(0.115), y0], [q + M(0.13), y1], [q - M(0.13), y1]], K.c2, 0); glow(p, q - M(0.06), -M(0.05), M(0.16), "#c86af0", 0.45); for (const sd of [-1, 1]) p.poly([[q + sd * M(0.07), y0], [q + sd * M(0.135), y0], [q + sd * M(0.158), y1], [q + sd * M(0.105), y1]], K.cuff, ink); }
        else band(M(0.2), M(0.05), K.cuff);
      }
      if (F0 !== "poncho") band(M(0.25), M(0.12), rgba(c1, 0.5));
    });
    p.clip(pts, () => { const g = p.g; g.save(); g.scale(1, 0.55); glow(p, tx * 0.6, -RY / 0.55, RX * 0.95, "#3a1450", 0.42); g.restore(); });
    rim(p, pts, s.lt, 9, 0.5, s.rim2); rim(p, pts, s.lt + Math.PI, 11, 0.85, s.rimC); p.inkRing(pts, 5.6, 6, 0.25);
  });
  // the collar: one soft curved band that sits right under the chin (no bare tube of a neck)
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.112 * s.fat + 0.5 * s.shrug), K = cosOf(s.who, s.cos), col = K.col;
  p.ell(cl[0] + tx * 0.6, cl[1], M(0.108), M(0.044), col, 4.8);
  if (K.f === "dinner") {   // THE NAPKIN: one big square yellow cloth tucked in at the neck, slightly askew, a soft shadow fold
    const n = M(0.142 + 0.022 * s.fat), y0 = cl[1] + M(0.012); local(p, cl[0] + tx * 0.9, y0, -s.phi + 0.05 + 0.25 * s.hl, () => { const q: P2[] = [[-n * 0.8, -M(0.006)], [n * 0.8, -M(0.006)], ...thru([n * 1.0, n * 0.4], [n * 1.05, n * 1.1], [n * 0.99, n * 1.62], 6), ...thru([n * 0.94, n * 1.7], [0, n * 1.78], [-n * 0.94, n * 1.7], 10), ...thru([-n * 0.99, n * 1.62], [-n * 1.05, n * 1.1], [-n * 1.0, n * 0.4], 6)]; p.shadedFill(q, "#ffd62e", "#e8952a", s.lt, n * 1.3, 0.3); p.clip(q, () => { p.poly([[-n * 0.55, 0], [-n * 0.2, 0], [-n * 0.5, n * 2], [-n * 0.95, n * 2]], rgba("#fff3a0", 0.55), 0); p.poly([[n * 0.3, 0], [n * 0.5, 0], [n * 0.72, n * 2], [n * 0.5, n * 2]], rgba("#e08a1e", 0.35), 0); }); p.poly(q, null, 5); });
    p.ell(cl[0] + tx * 0.6, cl[1] - M(0.004), M(0.1), M(0.034), "#ffe878", 4.8);
  }
  if (K.bow) local(p, cl[0] + tx * 0.6, cl[1] + M(0.044), -s.phi, () => { p.poly(rrect(-M(0.078), -M(0.03), M(0.078), M(0.03), M(0.014)), K.bow!, 4.8); p.poly(rrect(-M(0.02), -M(0.026), M(0.02), M(0.026), M(0.009)), mul(K.bow!, [0.72, 0.72, 0.8]), 4); });   // (one flat square bow tie)
};
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const K = cosOf(s.who, s.cos), c0 = K.sl, c1 = K.slDk, cuff = K.cuff, S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = rgba(c1, 0.45); if (in1) p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  if (K.f === "poncho" && s.plaster && A === s.armL) {   // THE PLASTER: a crumb, square, on his sleeve
    const [q0, q1] = [path[10], path[11]], an = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]), z = M(0.021); local(p, q0[0], q0[1], an, () => { p.poly(rrect(-z, -z, z, z, z * 0.3), "#fff0dc", 5.5); p.poly(rrect(-z * 0.42, -z * 0.42, z * 0.42, z * 0.42, 2), "#ffb0a0", 0); });
  }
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
const mitten = (p: Pen, A: MArm, s: Sit) => drawMitt(p, A.W, A.a, A.hk, A.flat, MW, ML, MC, SPEC[s.who].glove ?? FOLK[s.who][0]);
/** THE WHOLE-BODY AFFINE: squash / stretch (sq < 0 = squash: wider + shorter) + the LEAN (a rotation), both about the feet on the ground */
const sqS = (s: Sit): [number, number] => [(1 - 0.75 * s.sq) * (0.66 + 0.34 * Math.abs(Math.cos(s.spin))), 1 + s.sq];   // (a boxy body: never thin, even side-on)
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), x = (q[0] - o[0]) * sx, y = (q[1] - o[1]) * sy, c = Math.cos(s.lean), n = Math.sin(s.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.rotate(s.lean); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** THE SHELL: a boxy stack of broad plates behind him; it stands out on both sides */
const shell = (p: Pen, s: Sit) => { const c = bodyU(s.hip, s.phi, 0, 0.235), w = M(0.385), y0 = -M(0.4), y1 = M(0.36), sh = -M(0.02) * s.twist, Q = rrect(-w + sh, y0, w + sh, y1, M(0.12), 8); local(p, c[0], c[1], -s.phi, () => { p.shadedFill(Q, "#9a80c8", "#54408e", s.lt, w * 1.3, 0.3); p.clip(Q, () => { const n = 5, h = (y1 - y0) / n; for (let i = 0; i < n; i++) { const y = y0 + i * h; p.poly([[-w * 1.2 + sh, y], [w * 1.2 + sh, y], [w * 1.2 + sh, y + h * 0.3], [-w * 1.2 + sh, y + h * 0.3]], rgba("#c8b4ec", 0.75), 0); if (i) p.stroke([[-w * 1.2 + sh, y], [w * 1.2 + sh, y]], 5); } }); p.poly(Q, null, 5.4); }); };
/** BODY layer: the torso + the head */
export const drawSitBody = (p: Pen, s: Sit) => { sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; if (SPEC[s.who].style === "doc") shell(p, s); torso(p, s); drawHead(p, s.h, s.hc, s.hs); p.ol = olS; }); dimmed(p, s); };
/** only the head (in bed: the quilt has the rest) */
export const drawHeadOnly = (p: Pen, s: Sit) => { sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; drawHead(p, s.h, s.hc, s.hs); p.ol = olS; }); dimmed(p, s); };
/** outside the pool of light: a cool violet veil on what is already drawn */
export const dimmed = (p: Pen, s: { dim: number }) => { if (s.dim < 0.02) return; const g = p.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#1d1560", s.dim); g.fillRect(0, 0, 5000, 5000); g.restore(); };
/** THE FEET STAY PLANTED: below the hip the lean fades to nothing (the trousers bend like one soft block, the shoes never tilt off the floor); in the air the whole figure turns. (x, h) = metres from the foot point */
const legU = (s: Sit, x: number, h: number): P2 => {
  const [sx, sy] = sqS(s), o = sqFoot(s), pl = 1 - sm(s.floor / 0.07), an = s.lean * (1 - pl + pl * sm(h / 0.44)), X = x * sx, Y = h * sy, c = Math.cos(an), n = Math.sin(an); return [o[0] + M(X * c + Y * n), o[1] - M(Y * c - X * n)];
};
/** the LEGS (LAP layer): each leg = one straight block from the waist to its own shoe (s.lR / s.lL = foot out, foot up); above the split both melt into one plain pair of trousers (no middle line); then the ROUND shoes with a
 *  pale sole. The ringmaster's square coat tails hang BEHIND the legs as one broad block. */
const legs = (p: Pen, s: Sit) => {
  const K = cosOf(s.who, s.cos), C = [K.top, K.dk, K.tr, K.trDk, K.col, K.sh, K.shDk], W = WIDE[s.who] * 0.88 * (1 + 0.8 * s.fat), top = HIP_Y + 0.02, yb = 0.05, Q = (x: number, y: number) => legU(s, x, y), lit = Math.cos(s.lt) < 0 ? -1 : 1;
  p.g.lineCap = "round"; p.g.lineJoin = "round"; const mv = Math.min(1, Math.max(Math.abs(s.lR[0]), Math.abs(s.lL[0]), s.lR[1] * 1.4, s.lL[1] * 1.4) / 0.09), split = 0.142 + 0.13 * mv;
  if (K.f === "ring") { const w0 = W * 1.12, w1 = W * 1.24, T0: P2[] = [Q(-w0, 0.5), Q(w0, 0.5), Q(w1, 0.215), Q(-w1, 0.215)]; p.poly(T0, C[1], 5); p.poly([Q(w1 * 0.985, 0.25), Q(w1, 0.215), Q(-w1, 0.215), Q(-w1 * 0.985, 0.25)], K.cuff, 4.4); }
  const L: { sd: number; f: P2; pts: P2[] }[] = ([[-1, s.lR], [1, s.lL]] as [number, P2][]).map(([sd, f]) => { const x = sd * 0.112 + f[0], y = f[1] + yb, a = W - 0.112 + 0.004, b = 0.112 - 0.033, n = 9, o: P2[] = [], i: P2[] = []; for (let k = 0; k <= n; k++) { const u = k / n, e = sm(u); o.push(Q(sd * W + (x + sd * a - sd * W) * e, top + (y - top) * u)); i.push(Q((x - sd * b) * e, split + (y - split) * u)); } return { sd, f, pts: [Q(-sd * 0.02, top), ...o, ...i.reverse(), Q(0, split)] }; });
  const far = s.lR[1] > s.lL[1] ? 0 : 1, order = s.lR[0] - s.lL[0] > 0.24 ? [1, 0] : [far, 1 - far];
  const paint = (pts: P2[]) => p.clip(pts, () => {
    const g = p.g, A = Q(lit * W, 0.3), Z = Q(-lit * W, 0.3), q = g.createLinearGradient(A[0], A[1], Z[0], Z[1]); q.addColorStop(0, rgba("#fff6e0", 0.42)); q.addColorStop(0.26, rgba("#fff6e0", 0.04)); q.addColorStop(0.5, rgba(C[3], 0)); q.addColorStop(1, rgba(C[3], 1)); g.fillStyle = q; g.fillRect(A[0] - 900, A[1] - 900, 1800, 1800);
    const y = HIP_Y + hemOf(s); { const a0 = Q(0, y), a1 = Q(0, y - 0.09), h = g.createLinearGradient(a0[0], a0[1], a1[0], a1[1]); h.addColorStop(0, rgba("#1c0c40", 0.55)); h.addColorStop(1, rgba("#1c0c40", 0)); g.fillStyle = h; g.fillRect(a0[0] - 900, a0[1] - 60, 1800, M(0.09) + 60); }
  });
  const foot = (q: { sd: number; f: P2 }) => {
    const sd = q.sd, sq = s.shoeSq, up = q.f[1], air = Math.max(sm(s.floor / 0.1), sm(up / 0.12)), x = sd * 0.112 + q.f[0]; p.poly([Q(x - 0.084, up + 0.112), Q(x + 0.084, up + 0.112), Q(x + 0.084, up + yb - 0.004), Q(x - 0.084, up + yb - 0.004)], mul(C[2], [1.16, 1.14, 1.06]), 4.4);
    const sc = Q(x, up + 0.055 - 0.012 * air), rx = M(0.115) * (1 + 0.16 * sq), ry = M(0.075) * (1 - 0.24 * sq);
    local(p, sc[0], sc[1], s.lean * air + sd * 0.16 * air, () => { p.ell(0, ry * 0.42, rx * 1.04, ry * 0.5, C[6], 4.4); p.ell(0, 0, rx, ry, C[5], 5); p.clip(blobPts(0, 0, { a: rx, b: ry, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), () => { p.ell(0, ry * 0.95, rx * 1.1, ry * 0.7, rgba(C[6], 0.75), 0); }); p.ell(-rx * 0.38, -ry * 0.22, rx * 0.3, ry * 0.18, rgba(WHITE, 0.6), 0); p.ell(0, 0, rx, ry, null, 5); });
  };
  for (const i of order) { p.poly(L[i].pts, C[2], 5); paint(L[i].pts); foot(L[i]); }
  // (above the split: one plain front, no line down the middle)
  const mid: P2[] = [Q(-W * 0.8, top), Q(W * 0.8, top), Q(W * 0.8, HIP_Y - 0.1), Q(0.03, split + 0.016), Q(0, split + 0.006), Q(-0.03, split + 0.016), Q(-W * 0.8, HIP_Y - 0.1)]; p.poly(mid, C[2], 0); paint(mid);
};
/** the legs layer: everything OUTSIDE the top's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => {
  const olS = p.ol, g = p.g, T0 = torsoShape(s), T = T0.pts.map((q) => { const r = rotH(q, -s.phi); return sqT(s, [T0.c[0] + r[0], T0.c[1] + r[1]]); }); p.ol = 5; g.save(); g.beginPath(); g.rect(T0.c[0] - 2000, T0.c[1] - 2000, 4000, 4000);
  T.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd"); legs(p, s); g.restore(); p.ol = olS; dimmed(p, s);
};
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => { sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s); mitten(p, s.armL, s); mitten(p, s.armR, s);
  p.ol = olS;
}); dimmed(p, s); };
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  return [bodyU(s.hip, s.phi, -0.42, -0.34), bodyU(s.hip, s.phi, 0.42, 0.74), [s.hc[0] - a - Math.abs(M(s.h.hatX)), s.hc[1] - a * 1.1 - M(Math.max(0, s.h.hatY))], [s.hc[0] + a * 1.05 + Math.abs(M(s.h.hatX)), s.hc[1] + a * 0.8]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.5, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.5, s.hip[1] + 0.12 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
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

