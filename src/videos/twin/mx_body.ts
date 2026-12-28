// OWNER: cast. EVERYBODY of "Mirrors do NOT flip left and right": each person ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base. EVERYTHING they do comes from ONE record (cast_ke_act actAt).
//   COSTUMES: mx_folk.ts.
// RULES: rest = both arms RELAXED at the sides; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips; no lone digit, no raised mitten; closed mouths only (a small dark "o").
import { Pen, INK, mul } from "../bridge/toon";
import { rrect, P2, rgba, glow, local, thru, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, SH_SKIN, Proj, rotH, sm, camOf, F } from "./mx_kit";
import { V3, FPS, cycSin, growOf, seatAt, Folk, Who, baseOf, SIZE, FOLKS, shadeOf, MX_PAL } from "./story";
import { actAt, Act } from "./mx_act";
import { drawHead, HeadS, FOLK } from "./mx_head";
import { Card } from "./mx_cam";
import { SPEC, cosOf } from "./mx_folk";

/** the bottom of the top (m from the hip): its top edge sits under the chin */
const TOP_Y = 0.535, HEM = -0.085;
const topOf = (s: { fat: number }) => TOP_Y + 0.115 * s.fat, hemOf = (s: { fat: number }) => HEM - 0.16 * s.fat, headUp = (fat: number) => HEAD_UP + 0.115 * fat;
export type Sitter = Folk;
export const SEAT_SC = 1;
/** the half width of the torso (m) */
const WIDE = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, v.wide])) as Record<Sitter, number>;
/** the half width now (a full belly pushes the sweater out) */
const wide = (s: { who: Sitter; fat: number; th: number }) => WIDE[s.who] * (1 + 1.12 * s.fat) * (1 - 0.1 * Math.abs(Math.sin(s.th)));
/** a character's live base (world) at t (poseAt.p; the hop is drawn on the card) */
export const baseAt = (who: Who, id: number, t: number): V3 => { const o = t < 0 ? null : actAt(who, t); return o && o.on ? o.p : seatAt(who, id); };
/** a character's card for shot id at t: its origin = his LIVE base, turned to face the shot camera (a 2D cut-out never seen edge-on). Card units are metres x UM
 *  about that base (x = 300 + dx * UM, y = 975 - dy * UM). */
export const seatK = (who: Who, id: number, t = -1): Card => {
  const b = baseAt(who, id, t), C = camOf(id, F(Math.max(0, t))).C;
  return { O: b, S: SEAT_SC * SIZE[baseOf(who)] * growOf(who, Math.max(0, t) * FPS), yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 };
};
/** the layers' depth offsets (m toward the lens): the legs, the hands in front of the chest (in the car: just in front of the body, so the car still hides them) */
export const LAP_DZ = 0.025, HAND_DZ = 0.16;
export const lapDz = () => LAP_DZ;
/** world metres  on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;
/** the back light per shot (the place's own edge light) + the soft second edge on the key side */
export const rimAt = (id: number, tw: boolean): [string, string] => (tw ? ["#a8b0ff", "#eef0ff"] : id === 9 || id === 10 ? ["#ff9a8a", "#ffe8d0"] : ["#ffc45a", "#fff4cc"]);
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
  who: Sitter; f: number; dim: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; hs: number; br: number; h: HeadS;
  /** how he stands to the lens (rad: 0 = facing it, + = turned to the picture's right, PI = his back); inside out; his sides glow; squeezed flat; the picture is turned over */ th: number; inv: number; hot: number; xs: number; flip: number; far: number;
  armR: MArm; armL: MArm; floor: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; rimC: string; rim2: string; blow: number; fl: number; elb: number; hl: number; hy: number; twist: number; shrug: number; fat: number; lR: P2; lL: P2; spin: number; shR: number; shL: number;
};

/** a flat projector (pictures + the little crowd: no lens) */
export const FLAT: Proj = { pr: (q) => [q[0], q[1]], k: () => 1, un: (q, z) => [q[0], q[1], z], zOf: () => 0, w3: () => [0, 0, 0], world: () => [0, 0, 0], du: 1e6 };
const soft = (v: number, m: number) => { const u = 0.7 * v; return Math.max(-0.045, u < m ? u : m + 0.02 * (1 - Math.exp(-(u - m) / 0.02))); };   // (a bent arm beside the belly, never a straight sideways one)
export const sitState = (who: Sitter, f: number, o: Act, J: Proj, lt: number, rims: [string, string], dim = 0): Sit => {
  const br = 0.005 * cycSin(f, 1, FOLKS.indexOf(who) * 0.37), th = o.spin, ct = Math.cos(th), st = Math.sin(th), phi = -o.bend, yaw = 0.76 * o.turn, fat = o.fat, spread = 0.155 * fat;
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, headUp(fat)), hc: P2 = [hb[0] + M(0.03 * o.turn + 0.035 * st), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch * (0.35 + 0.65 * Math.max(0, ct)), tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rims[0], ear: o.ear, blow: o.blow, spin: th, eyeK: o.eyeK, fl: o.fl, pupil: o.pupil, wind: o.wind, cross: o.cross, tuft: true, wet: o.wet, press: 0, hatY: o.hatY, hatX: o.hatX, hatR: o.hatR, inv: o.inv, sqz: o.sqz };
  // sd = -1: his RIGHT arm (screen-left when he faces us). Turned to the side the near arm rests at the back edge, the far one behind the belly
  const near = -Math.sign(st) || -1, S1 = Math.abs(st), W0 = WIDE[who];
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * (SH_X + spread) * ct - (sd === near ? 0.05 : -0.03) * st, SH_Y + 0.05 * fat + br * 0.5 + o.shrug + (sd < 0 ? o.shR : o.shL)), M(0.03));
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = ((SPEC[who].out ?? W0) * 0.94 * (1 + 1.12 * fat) + 0.034 - 0.03 * fat) / sqx, ry = 0.8 + 0.075 * fat + o.hop + 0.6 * o.shrug, lift = 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, Math.min(0.3, o.hop)), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl;
  /* (seen from behind the near hand hangs at the OUTER edge of his back, never across it) */ const BK = cl01((-ct - 0.22) / 0.16) ** 2 * (3 - 2 * cl01((-ct - 0.22) / 0.16));
  const arm = (sd: -1 | 1, q: [number, number]) => { const x0 = sd * (out + soft(q[0], 0.02)) * ct + (sd === near ? -0.92 * W0 : 0.5 * W0) * st - (sd === near ? 0 : (0.34 * out * ct * sd + 0.12 * W0 * st) * cl01(Math.abs(st) * 1.6 - 0.6)), x = x0 + (sd === near ? BK * ((Math.sign(st) || 1) * out - x0) : 0) + tw, e = x < 0 ? -1 : 1; return armTo(J, S3(sd), U(hip[0] + x, ry + soft(q[1] + lift, 0.05) + 0.7 * (sd < 0 ? o.shR : o.shL)), 0.13, Math.PI - e * (0.16 + 1.2 * q[0] + 1.1 * Math.max(0, q[1])), [e * (0.42 + 0.3 * o.elb), 0.3 - 0.08 * o.elb, -0.85 + 0.2 * o.elb], 0, true); };
  return { who, f, dim: Math.round(20 * dim) / 20, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, th, inv: o.inv, hot: o.hot, xs: o.xs, flip: o.flip, far: S1 > 0.3 ? -near : 0, armR: arm(-1, o.aR), armL: arm(1, o.aL), floor: o.hop, lift: 0, liftL: 0, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, rimC: rims[0], rim2: rims[1], blow: o.blow, fl: h.fl, elb: o.elb, hl: o.hl, hy: o.hy, twist: o.turn, shrug: o.shrug, fat: o.fat, lR: o.lR, lL: o.lL, spin: 0, shR: o.shR, shL: o.shL };
};

/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Who, id: number, t: number, C: V3, lt0 = -2.3) => {   // (the arms use the FLAT projector: a close, low lens can never swing an elbow away from the shoulder)
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt0}`, hit = memo.get(key); if (hit) return hit;
  // (a twin's picture is turned over at the end: his painted light is turned over first, so that it comes out right)
  const a = actAt(who, t), lt = a.flip ? Math.PI - lt0 : lt0, s = sitState(baseOf(who), Math.round(t * FPS * 1000) / 1000, a.on ? a : { ...a, p: seatAt(who, id) }, FLAT, lt, rimAt(id, a.flip > 0.5), shadeOf(who, t * FPS));
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string); return s;
};
/** a drawing in card units, turned over for a twin */
export const over = (p: Pen, s: { flip: number }, fn: () => void) => { const g = p.g; if (s.flip < 0.5) { fn(); return; } g.save(); g.translate(600, 0); g.scale(-1, 1); fn(); g.restore(); };
export const overU = (s: { flip: number }, q: P2): P2 => (s.flip > 0.5 ? [600 - q[0], q[1]] : q);

// ---------------- drawing ----------------
/** where the coat's two halves meet (x at half width W) + the colour index on the left of it: 0 = his right half (turquoise) */
export const seamAt = (th: number, W: number): [number, 0 | 1] => { const c = Math.cos(th), n = Math.sin(th); return c >= 0 ? [n * W, 0] : [-n * W, 1]; };
/** a checked lining over the clipped shape */
const checks = (p: Pen, x0: number, y0: number, x1: number, y1: number, d: number) => { const g = p.g; g.fillStyle = "rgba(255,255,255,0.3)"; for (let x = x0; x < x1; x += 2 * d) g.fillRect(x, y0, d, y1 - y0); for (let y = y0; y < y1; y += 2 * d) g.fillRect(x0, y, x1 - x0, d); };
/** a seam: broad red stitches */
export const stitch = (p: Pen, q: P2[], w = 6, col = MX_PAL.thread, d = 17) => { const g = p.g; g.save(); g.setLineDash([d, d * 0.8]); g.lineCap = "butt"; p.path(q, false); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.restore(); };
/** THE WASHING LABEL: a flat white flap with two small square signs, no letters */
export const label = (p: Pen, x: number, y: number, a: number, k = 1) => local(p, x, y, a, () => { const w = M(0.062), h = M(0.082), Q = [[-w, 0], [w, 0], [w, h], [-w, h]] as P2[]; p.poly(Q, "#ffffff", 5); p.poly([[-w, 0], [w, 0], [w, h * 0.16], [-w, h * 0.16]], MX_PAL.thread, 0); const b = h * 0.28; p.g.lineJoin = "round"; for (const [cx, k0] of [[-w * 0.48, 0], [w * 0.48, 1]] as [number, number][]) { const y0 = h * 0.6; p.poly([[cx - b * 0.85, y0 - b * 0.7], [cx + b * 0.85, y0 - b * 0.7], [cx + b * 0.6, y0 + b * 0.75], [cx - b * 0.6, y0 + b * 0.75]], k0 ? "#ffffff" : "#9adcf4", 4); if (k0) p.stroke([[cx - b * 0.95, y0 + b * 0.85], [cx + b * 0.95, y0 - b * 0.85]], 4); } p.poly(Q, null, 5); }, k);
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = rgba(col, al); g.fill("evenodd"); g.restore();
});
/** the torso (body frame): one soft rounded long-sleeved top; its front (buttons, apron, neckline) slides a little with the head turn */
/** the wide top: soft shoulders, straight sides, its hem ONE straight line */
const widePts = (w0: number, y0: number, y1: number): P2[] => { const w = M(w0), n = M(0.1), r = M(0.016), h = y1 - y0, R: P2[] = [[n, y0], ...thru([n, y0], [w * 0.79, y0 + h * 0.055], [w * 0.955, y0 + h * 0.3], 14).slice(1), ...thru([w * 0.955, y0 + h * 0.3], [w * 0.985, y0 + h * 0.6], [w, y1 - r], 8).slice(1), [w - r, y1]]; return [...R, ...R.slice().reverse().map(([x, y]): P2 => [-x, y])]; };
const torsoShape = (s: Sit) => { const h = hemOf(s), H = M((topOf(s) - h) / 2); return { c: bodyU(s.hip, s.phi, 0, (topOf(s) + h) / 2 + s.br * 0.3), pts: widePts(wide(s) * 1.05, -H, H + M(LONG)) }; };
/** how much lower the wide tops hang (m) */
const LONG = 0.03;
const torso = (p: Pen, s: Sit) => {
  const T0 = torsoShape(s), c = T0.c, RX = M(wide(s)), RY = M((topOf(s) - hemOf(s)) / 2), tx = M(0.03) * s.twist, K = cosOf(s.who, s.inv), par = K.f === "parade", iv = s.inv > 0.5;
  if (s.far) sleeve(p, s.far < 0 ? s.armR : s.armL, s, s.far);   // (the far arm: behind the belly)
  if (s.far) mitten(p, s.far < 0 ? s.armR : s.armL, s);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = T0.pts, [sx, L0] = seamAt(s.th, RX * 1.05), C2: [string, string][] = [[K.top, K.dk], [K.topL, K.dkL]], y1 = RY + M(LONG), B = RX * 2;
    p.clip(pts, () => {
      if (sx > -RX * 1.04) { p.poly([[-B, -RY * 2], [sx, -RY * 2], [sx, y1 * 2], [-B, y1 * 2]], C2[L0][0], 0); } if (sx < RX * 1.04) p.poly([[sx, -RY * 2], [B, -RY * 2], [B, y1 * 2], [sx, y1 * 2]], C2[1 - L0][0], 0);
      if (s.hot > 0.02) { p.g.save(); p.g.globalCompositeOperation = "screen"; p.g.fillStyle = rgba("#fff0a8", 0.42 * s.hot); p.g.fillRect(-B, -RY * 2, 2 * B, RY * 5); p.g.restore(); }
      if (iv) checks(p, -B, -RY * 1.5, B, y1 + 20, M(0.034));
      glow(p, Math.cos(s.lt) * RX * 0.5, -RY * 0.42, RX * 0.85, "#fff2d8", 0.2); glow(p, -Math.cos(s.lt) * RX * 0.9, RY * 0.7, RX * 0.9, s.rimC, 0.25);
      // broad bands straight across, one along the hem: they break the line where the two colours meet
      const n = 5, h = (y1 + RY) / n; for (const i of par ? [0, 2] : [0, 3]) { const y = y1 - (i + 1) * h, y2 = y + h * (i && par ? 1.1 : 1) + (i ? 0 : 9); p.poly([[-B, y], [B, y], [B, y2], [-B, y2]], K.c2, iv ? 0 : 4); if (!iv) p.poly([[-B, y2 - h * 0.24], [B, y2 - h * 0.24], [B, y2], [-B, y2]], K.c2Dk, 0); else { stitch(p, [[-B, y + 9], [B, y + 9]], 5); if (i) stitch(p, [[-B, y2 - 9], [B, y2 - 9]], 5); } }
      glow(p, -Math.cos(s.lt) * RX * 0.95, 0, RX * 0.7, "#5a1a5a", 0.26);
      if (iv) { // the raw seams down both sides and round the shoulders
        for (const sd of [-1, 1]) { const q: P2[] = [[sd * RX * 0.8, -RY * 0.8], [sd * RX * 0.86, -RY * 0.2], [sd * RX * 0.87, y1]]; p.stroke(q, 17, "#fff6dc"); stitch(p, q, 6); } }
    });
    p.clip(pts, () => { const g = p.g; g.save(); g.scale(1, 0.55); glow(p, tx * 0.6, -RY / 0.55, RX * 0.95, "#3a1450", 0.24); g.restore(); });
    rim(p, pts, s.lt, 9, 0.5, s.rim2); rim(p, pts, s.lt + Math.PI, 11, 0.85, s.rimC); p.inkRing(pts, 5.6, 6, 0.25);
    if (par && !iv) for (const sd of [-1, 1]) { const x = sd * RX * 0.72 * Math.max(0.35, Math.abs(Math.cos(s.th))), y = -RY + M(0.055); local(p, x, y, sd * 0.2, () => { const Q = rrect(-M(0.062), -M(0.024), M(0.062), M(0.026), M(0.008)); p.poly(Q, MX_PAL.gold, 5); p.poly(rrect(-M(0.052), M(0.004), M(0.052), M(0.018), M(0.003)), MX_PAL.goldDk, 0); }); }   // (square gold shoulder boards)
    if (iv && Math.cos(s.th) > -0.2) label(p, (Math.sin(s.th) * 0.5 + 0.42) * RX * (s.th > 0.9 ? 0.2 : 1), -RY * 0.36, 0.12 + 0.5 * s.hl, 1.12);
  });
  const cl = bodyU(s.hip, s.phi, 0, 0.515 + 0.112 * s.fat + 0.5 * s.shrug);
  if (par) { p.ell(cl[0] + tx * 0.6, cl[1], M(0.108), M(0.044), K.col, 4.8); return; }
  // the silk scarf: one flat broad band with big squares, no ends
  { const w = M(0.25), y = cl[1] - M(0.02), Q: P2[] = [...thru([cl[0] - w, y - M(0.02)], [cl[0], y + M(0.012)], [cl[0] + w, y - M(0.02)], 12), ...thru([cl[0] + w * 1.03, y + M(0.05)], [cl[0], y + M(0.095)], [cl[0] - w * 1.03, y + M(0.05)], 12)]; p.poly(Q, K.col, 5); p.clip(Q, () => { for (let i = -3; i <= 3; i++) { const x = cl[0] + i * M(0.084) + M(0.05) * Math.sin(s.th), yy = y + M(0.052) - M(0.028) * (i / 3) ** 2; p.poly([[x - M(0.02), yy - M(0.02)], [x + M(0.02), yy - M(0.02)], [x + M(0.02), yy + M(0.02)], [x - M(0.02), yy + M(0.02)]], iv ? "#ffffff" : "#ffe27a", 0); } p.poly([[cl[0] - w * 1.2, y + M(0.078)], [cl[0] + w * 1.2, y + M(0.078)], [cl[0] + w * 1.2, y + M(0.2)], [cl[0] - w * 1.2, y + M(0.2)]], iv ? "#7ab0e0" : MX_PAL.silkDk, 0); if (iv) stitch(p, thru([cl[0] - w, y + M(0.0)], [cl[0], y + M(0.03)], [cl[0] + w, y + M(0.0)], 12), 5); }); p.poly(Q, null, 5); }
};
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit, sd: number) => {
  const K = cosOf(s.who, s.inv), c0 = sd < 0 ? K.top : K.topL, c1 = sd < 0 ? K.dk : K.dkL, cuff = K.cuff, S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = rgba(c1, 0.45); if (in1) p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  if (s.inv > 0.5) stitch(p, path.slice(3, 16).map(([x, y]) => [x + SW * INKS.k * 0.12, y] as P2), 5.5 / INKS.k);
  if (s.hot > 0.02) p.stroke(path, SW, rgba("#fff0a8", 0.4 * s.hot));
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
const sqS = (s: Sit): [number, number] => [(1 - 0.75 * s.sq) * s.xs, 1 + s.sq];   // (a boxy body: never thin, even side-on)
const sqFoot = (s: Sit): P2 => U(s.hip[0], s.floor);
export const sqT = (s: Sit, q: P2): P2 => { const [sx, sy] = sqS(s), o = sqFoot(s), x = (q[0] - o[0]) * sx, y = (q[1] - o[1]) * sy, c = Math.cos(s.lean), n = Math.sin(s.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sqWrap = (p: Pen, s: Sit, fn: () => void) => {
  const g = p.g, [sx, sy] = sqS(s), o = sqFoot(s);
  g.save(); g.translate(o[0], o[1]); g.rotate(s.lean); g.scale(sx, sy); g.translate(-o[0], -o[1]); fn(); g.restore();
};
/** BODY layer: the torso + the head */
export const drawSitBody = (p: Pen, s: Sit) => { sqWrap(p, s, () => { const olS = p.ol; p.ol = 5; torso(p, s); drawHead(p, s.h, s.hc, s.hs); p.ol = olS; }); dimmed(p, s); };
/** behind the glass: a cool violet veil on what is already drawn */
export const dimmed = (p: Pen, s: { dim: number }) => { const g = p.g; if (s.dim > 0.02) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#5a50d8", s.dim); g.fillRect(0, 0, 5000, 5000); g.restore(); } };
/** THE FEET STAY PLANTED: below the hip the lean fades to nothing (the trousers bend like one soft block, the shoes never tilt off the floor); in the air the whole figure turns. (x, h) = metres from the foot point */
const legU = (s: Sit, x: number, h: number): P2 => {
  const [sx, sy] = sqS(s), o = sqFoot(s), pl = 1 - sm(s.floor / 0.07), an = s.lean * (1 - pl + pl * sm(h / 0.44)), X = x * sx, Y = h * sy, c = Math.cos(an), n = Math.sin(an); return [o[0] + M(X * c + Y * n), o[1] - M(Y * c - X * n)];
};
/** the LEGS (LAP layer): each leg = one straight block from the waist to its own shoe (s.lR / s.lL = foot out, foot up); above the split both melt into one plain pair of trousers (no middle line); then the ROUND shoes with a
 *  pale sole. The ringmaster's square coat tails hang BEHIND the legs as one broad block. */
const legs = (p: Pen, s: Sit) => {
  const K = cosOf(s.who, s.inv), ct = Math.cos(s.th), st = Math.sin(s.th), W = WIDE[s.who] * (1 + 0.8 * s.fat) * (1 - 0.1 * Math.abs(st)), FX = W * 0.52, top = HIP_Y + 0.02, yb = 0.036, Q = (x: number, y: number) => legU(s, x, y);
  p.g.lineCap = "round"; p.g.lineJoin = "round"; const mv = Math.min(1, Math.max(Math.abs(s.lR[0]), Math.abs(s.lL[0]), s.lR[1] * 1.4, s.lL[1] * 1.4) / 0.09), split = 0.15 + 0.06 * mv, hemY = HIP_Y + hemOf(s) - LONG;
  // broad flat trousers: as wide as the garment over them, every leg a straight block with a broad turn-up in a second colour
  const L: { sd: number; f: P2; pts: P2[]; cuff: P2[] }[] = ([[-1, s.lR], [1, s.lL]] as [number, P2][]).map(([sd, f]) => { const x = sd * FX + f[0], y = f[1] + yb, a = W - FX, b = FX - 0.012, n = 9, o: P2[] = [], i: P2[] = []; for (let k = 0; k <= n; k++) { const u = k / n, e = sm(u); o.push(Q(sd * W + (x + sd * a - sd * W) * e, top + (y - top) * u)); i.push(Q((x - sd * b) * e, split + (y - split) * u)); } const c = 0.066; return { sd, f, pts: [Q(-sd * 0.02, top), ...o, ...i.reverse(), Q(0, split)], cuff: [Q(x - sd * (b + 0.004), y), Q(x + sd * (a + 0.012), y), Q(x + sd * (a + 0.012), y + c), Q(x - sd * (b + 0.004), y + c)] }; });
  const far = s.lR[1] > s.lL[1] ? 0 : 1, order = s.lR[0] - s.lL[0] > 0.24 ? [1, 0] : [far, 1 - far];
  const paint = (pts: P2[]) => p.clip(pts, () => { const a0 = Q(0, hemY); p.g.fillStyle = K.trDk; p.g.fillRect(a0[0] - 900, a0[1] - 900, 1800, 900 + M(0.03)); });   // (one flat colour, one flat shadow under the hem)
  // the shoes: long, low and flat, turned a little outwards
  const foot = (q: { sd: number; f: P2 }) => { const tu = Math.max(-1, Math.min(1, 1.5 * st)), dir = Math.abs(st) > 0.3 ? tu : q.sd * (1 - Math.abs(tu)) + tu, fs = 0.55 + 0.45 * Math.abs(dir), dr = dir < 0 ? -1 : 1, air = Math.max(sm(s.floor / 0.1), sm(q.f[1] / 0.12)), c = Q(q.sd * FX + q.f[0], q.f[1] + 0.004), X = (x: number) => dr * M(x) * fs, S: P2[] = [[X(-0.085), 0], [X(-0.085), -M(0.05)], [X(0.13), -M(0.052)], [X(0.158), -M(0.044)], [X(0.168), -M(0.026)], [X(0.17), 0]]; local(p, c[0], c[1], s.lean * air + q.sd * 0.12 * air, () => { p.poly(S, K.sh, 5); p.clip(S, () => p.poly([[-M(0.3), -M(0.016)], [M(0.3), -M(0.016)], [M(0.3), M(0.02)], [-M(0.3), M(0.02)]], K.shDk, 0)); p.poly(S, null, 5); }); };
  void ct; for (const i of order) { foot(L[i]); p.poly(L[i].pts, K.tr, 5); paint(L[i].pts); p.poly(L[i].cuff, K.up, 5); if (s.inv > 0.5) { const q = L[i].cuff, h = (a: P2, b: P2): P2 => [a[0], (a[1] * 0.45 + b[1] * 0.55)]; stitch(p, [h(q[0], q[3]), h(q[1], q[2])], 5.5); } }
  const mid: P2[] = [Q(-W * 0.8, top), Q(W * 0.8, top), Q(W * 0.8, HIP_Y - 0.1), Q(0.03, split + 0.016), Q(0, split + 0.006), Q(-0.03, split + 0.016), Q(-W * 0.8, HIP_Y - 0.1)]; p.poly(mid, K.tr, 0); paint(mid);
};
/** the legs layer: everything OUTSIDE the top's own outline (the hem of the BODY layer shows through: the two layers meet on its ink line, no seam across the belly) */
export const drawSitLap = (p: Pen, s: Sit) => {
  const olS = p.ol, g = p.g, T0 = torsoShape(s), T = T0.pts.map((q) => { const r = rotH(q, -s.phi); return sqT(s, [T0.c[0] + r[0], T0.c[1] + r[1]]); }); p.ol = 5; g.save(); g.beginPath(); g.rect(T0.c[0] - 2000, T0.c[1] - 2000, 4000, 4000);
  T.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd"); legs(p, s); g.restore(); p.ol = olS; dimmed(p, s);
};
/** HANDS layer: the sleeves + the mittens */
export const drawSitHands = (p: Pen, s: Sit) => { sqWrap(p, s, () => {
  const olS = p.ol; p.ol = 5;
  for (const sd of [1, -1]) if (sd !== s.far) sleeve(p, sd < 0 ? s.armR : s.armL, s, sd); for (const sd of [1, -1]) if (sd !== s.far) mitten(p, sd < 0 ? s.armR : s.armL, s);
  p.ol = olS;
}); dimmed(p, s); };
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  const X = (s.who === "moose" ? a * 1.5 : a) + Math.abs(M(s.h.hatX)); return [bodyU(s.hip, s.phi, -0.54, -0.34), bodyU(s.hip, s.phi, 0.54, 0.74), [s.hc[0] - X, s.hc[1] - a * 1.1 - M(Math.max(0, s.h.hatY))], [s.hc[0] + X, s.hc[1] + a * 0.8]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.7, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.7, s.hip[1] + 0.12 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** THE WHOLE PERSON on one canvas (cast_pic.ts, the little crowd) */
export const drawFigure = (p: Pen, s: Sit) => { drawSitLap(p, s); drawSitBody(p, s); drawSitHands(p, s); };
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };

