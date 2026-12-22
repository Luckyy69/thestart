// OWNER: agent c (cast). BEAN + PAL of "Cute": each ONE character on THREE camera-exact layers of the same card (BODY: top + head + face; LAP: the short chunky legs + round
// shoes; HANDS: sleeves + round mittens), on the plane through his base (seatK). Card units = metres x UM about his live base.
// EVERYTHING they do comes from ONE record: story poseAt (through cast_cu_act actAt: + the hair spring). Whole-body squash / stretch / LEAN = one affine about the feet (sqT / sqWrap).
//   COSTUMES: winter (a SHORT chunky knitted sweater with a snow pattern + ribbed hem, a snug scarf and matching mittens; BEAN coral + mint, PAL sunny yellow + violet; clear dark trousers, round
//   boots) / crew (the brain room's two identical short teal uniforms with round gold shoulders, blue trousers, plum boots).
// RULES: rest = both arms RELAXED at the sides, mittens beside the belly at the OUTER edge, y ~.80 m, never up onto the chest; NOBODY HOLDS ANYTHING; hands NEVER at the face, belly, hips.
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { P2, rgba, local, glow, thru, rrect, WHITE, cl01, lerp, alpha, INKS, UM, ik3, L_UP, L_FORE, V3u, HEAD_K, B_A, SKIN_B, Proj, rotH, sm, projector, camOf, F } from "./cast_cu_kit";
import { V3, FPS, cycSin, seatAt, inShot, Costume } from "./story";
import { actAt } from "./cast_cu_act";
import { drawHead, HeadS, MOUTH_Y } from "./cast_cu_head";
import { Card } from "./fx_cam";

/** costume per character: top, top shade, trouser block, trouser shade, trim (pattern / gold), scarf (collar), scarf shade, mitten, mitten shade, boot, boot trim */
type Cos = { c0: string; c1: string; t0: string; t1: string; trim: string; sc: string; sc1: string; m0: string; m1: string; b0: string; bt: string };
const CREW: Cos = { c0: "#1fbdb4", c1: "#0f7f86", t0: "#3c4fae", t1: "#2a3682", trim: "#ffc23a", sc: "#ffc23a", sc1: "#d98a22", m0: "#fff4e2", m1: "#d9c2c4", b0: "#7a2f86", bt: "#ffc23a" };
const COS: Record<Sitter, Record<Costume, Cos>> = {
  bean: { winter: { c0: "#ff6f4a", c1: "#d63f45", t0: "#3b478c", t1: "#28306a", trim: "#fff3e6", sc: "#5fe0c4", sc1: "#25a596", m0: "#5fe0c4", m1: "#25a596", b0: "#7a4bb8", bt: "#fff3e6" }, crew: CREW, chick: CREW },
  pal: { winter: { c0: "#ffc42e", c1: "#e68f1f", t0: "#4a5fc0", t1: "#33438f", trim: "#fff8ea", sc: "#a98bff", sc1: "#7350d6", m0: "#a98bff", m1: "#7350d6", b0: "#e0566a", bt: "#fff8ea" }, crew: CREW, chick: CREW },
};
/** the top per costume: hem height, half height (m above the ground, standing) */
const TOP: Record<Costume, [number, number]> = { winter: [0.7, 0.205], crew: [0.47, 0.32], chick: [0.47, 0.32] };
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
export const RIM_C: Record<number, string> = { 1: "#ffc4dc", 2: "#ffc4dc", 3: "#ffd8a0", 4: "#ffb48a", 5: "#ffd8a0", 6: "#7dffd8", 7: "#ffc4dc" };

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
  armR: MArm; armL: MArm; floor: number; tuck: number; lift: number; liftL: number; shoeSq: number; sq: number; lean: number; cos: Costume; rimC: string; twist: number; shrug: number;
  /** the card plane z (world) */
  pz: number;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", o = actAt(who, t);
  const base: V3 = o.on ? o.p : seatAt(who, id), br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37), phi = -o.bend, yaw = 0.76 * o.turn, rimC = RIM_C[id] ?? RIM_C[1];
  YO = 0;   // (card units run from the base's own height: seatK.O.y)
  const hip: P2 = [0, HIP_Y + o.hop + br * 0.4], hb = bodyU(hip, phi, 0, HEAD_UP), hc: P2 = [hb[0] + M(0.03 * o.turn), hb[1] - M(o.neck) + M(0.008 * o.pitch)];
  const h: HeadS = { who, lt, yaw, pitch: o.pitch, tilt: o.tilt, lidL: o.lidL, lidR: o.lidR, look: o.look, wide: o.wide, happy: o.happy, brow: o.brow, mouth: o.mouth, mk: o.mk, blush: o.blush, hl: o.hl, hy: o.hy, bL: o.bL, bR: o.bR, worry: o.worry, cheek: o.cheek, rim: rimC, press: o.press, squint: o.squint };
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y - 0.012 + br * 0.5 + 0.025 * Math.tanh(o.shrug / 0.035)), M(0.03));
  // REST: both arms relaxed at the belly SIDES, short + softly bent, mittens above the waistband; they float a little out + up in a hop, tuck in when snug (never across the body)
  const sqx = Math.max(1, 1 - 0.75 * o.sq), out = 0.24 / sqx, ry = 0.8 + o.hop + 0.6 * o.shrug, lift = o.armUp + 0.03 * Math.max(-0.6, o.hy) + 0.2 * Math.max(0, o.hop), tw = 0.018 * o.turn + 0.27 * Math.sin(o.bend) - 0.04 * o.hl,
     lim = (v: number) => { const u = 0.6 * (v + lift); return Math.max(-0.02, u < 0.03 ? u : 0.03 + 0.02 * (1 - Math.exp(-(u - 0.03) / 0.02))); }, ot = (v: number) => (v < 0.02 ? v : 0.02 + 0.025 * (1 - Math.exp(-(v - 0.02) / 0.025))),   // (soft limits: a bent arm beside the belly, never a straight sideways one)
     two = inShot(id).includes("pal"), inR = bean ? Math.min(0, o.aR[0]) : ot(o.aR[0] + o.arm), inL = two && !bean ? Math.min(0, o.aL[0]) : ot(o.aL[0] + o.arm),   // (two people: the inner arm hugs the body; BEAN stands right, PAL left)
     aR = 0.16 + 1.2 * (bean ? inR : o.arm + o.aR[0]) + 1.1 * Math.max(0, o.aR[1]), aL = 0.16 + 1.2 * (two && !bean ? inL : o.arm + o.aL[0]) + 1.1 * Math.max(0, o.aL[1]);
  const armR = armTo(J, S3(-1), U(hip[0] - out - inR + tw, ry + lim(o.aR[1])), 0.13, Math.PI + aR, [-0.42, 0.3, -0.85], 0, true);
  const armL = armTo(J, S3(1), U(hip[0] + out + inL + tw, ry + lim(o.aL[1])), 0.13, Math.PI - aL, [0.42, 0.3, -0.85], 0, true);
  return { who, id, f, lt, hip, phi, hc, tilt: o.tilt, hs: 1, br, h, armR, armL, floor: o.hop, lift: 0.05 * o.tuck, liftL: 0.05 * o.tuck, tuck: o.tuck, shoeSq: Math.max(0, -o.sq * 3), sq: o.sq, lean: o.lean, cos: o.costume, rimC, twist: o.turn, shrug: o.shrug, pz: base[2] };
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
const shirt = (s: Sit) => COS[s.who][s.cos];
/** a soft light rim just inside a closed shape on the key side */
const rim = (p: Pen, pts: P2[], lt: number, w: number, al: number, col = "#fffaeb") => p.clip(pts, () => {
  const g = p.g, dx = -Math.cos(lt) * w, dy = -Math.sin(lt) * w; g.beginPath();
  for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); }
  g.fillStyle = rgba(col, al); g.fill("evenodd");
});
/** the torso (body frame): one SHORT chunky round top (barrel, rounded shoulders, a tucked hem) */
const torsoShape = (s: Sit) => { const [hem, b] = TOP[s.cos], by = hem + b - HIP_Y; return { b, c: bodyU(s.hip, s.phi, 0, by + s.br * 0.3), pts: blobPts(0, 0, { a: M(s.who === "bean" ? 0.212 : 0.206), b: M(b), nTop: 2.15, nBot: s.cos === "winter" ? 3.1 : 4.2, egg: 0.06, asym: 0, rot: 0, noise: 0.003, seed: 31 }, 84) }; };
const torso = (p: Pen, s: Sit) => {
  const bn = s.who === "bean", { b, c, pts } = torsoShape(s), RX = M(bn ? 0.212 : 0.206), tx = M(0.045) * s.twist, C = shirt(s), g = p.g, winter = s.cos === "winter";
  local(p, c[0], c[1], -s.phi, () => {
    p.shadedFill(pts, C.c0, C.c1, s.lt, RX, 0.3);
    p.clip(pts, () => {
      const cy = (u: number, k = 0.03) => M(k) * (1 - u * u);   // (everything follows the round belly)
      const band = (y: number, h: number, col: string, k = 0.03) => { const q: P2[] = []; for (let i = 0; i <= 18; i++) { const u = (i / 18) * 2 - 1; q.push([u * RX * 1.1, y + cy(u, k)]); } for (let i = 18; i >= 0; i--) { const u = (i / 18) * 2 - 1; q.push([u * RX * 1.1, y + h + cy(u, k)]); } p.poly(q, col, 0); };
      const X = (i: number, n: number) => { const an = (i / n) * 1.45 + 0.25 * s.twist; return Math.abs(an) > 1.45 ? null : { x: Math.sin(an) * RX, k: Math.cos(an), u: Math.sin(an) }; };
      glow(p, -RX * 0.3, -M(b * 0.3), RX * 0.9, "#ffffff", 0.16);
      if (winter) {
        // rows of knitted stitches: small soft v's
        g.lineCap = "round"; for (let r = 0; r < 11; r++) for (let i = -8; i <= 8; i++) { const e = X(i, 8); if (!e) continue; const w = M(0.0095) * e.k, y = M(-b + 0.045 + r * 0.034) + cy(e.u); p.stroke([[e.x - w, y - M(0.008)], [e.x, y + M(0.004)], [e.x + w, y - M(0.008)]], 3.4, rgba(C.c1, 0.42)); }
        // the snow pattern: a pale band with round dots between two wavy rows
        const y0 = M(-0.052); band(y0, M(0.088), C.trim); for (const [dy, sd] of [[0.012, 1], [0.076, -1]]) { const q: P2[] = []; for (let i = -40; i <= 40; i++) { const e = X(i, 40); if (e) q.push([e.x, y0 + M(dy) + cy(e.u) + sd * M(0.008) * Math.sin(i * 1.25)]); } p.stroke(q, 6.5, C.c1); }
        for (let i = -4; i <= 4; i++) { const e = X(i, 4.3); if (!e) continue; const y = y0 + M(0.044) + cy(e.u); for (const [ox, oy] of [[0, 0], [-0.011, 0], [0.011, 0], [0, -0.011], [0, 0.011]]) p.ell(e.x + M(ox) * e.k, y + M(oy), M(0.0052) * e.k + 0.5, M(0.0052), C.sc1, 0); }
        // the ribbed hem
        band(M(b - 0.066), M(0.09), C.c0, 0.018); for (let i = -9; i <= 9; i++) { const e = X(i, 9); if (e) p.stroke([[e.x, M(b - 0.055) + cy(e.u, 0.018)], [e.x * 0.98, M(b - 0.004) + cy(e.u, 0.018)]], 4.2, rgba(C.c1, 0.7)); }
        const q: P2[] = []; for (let i = 0; i <= 18; i++) { const u = (i / 18) * 2 - 1; q.push([u * RX * 1.1, M(b - 0.066) + cy(u, 0.018)]); } p.stroke(q, 4.6);
      } else {
        // the uniform: a gold band above the hem, one soft seam, a small square star patch
        band(M(b - 0.115), M(0.052), C.trim, 0.024); for (const dy of [0.115, 0.063]) { const q: P2[] = []; for (let i = 0; i <= 18; i++) { const u = (i / 18) * 2 - 1; q.push([u * RX * 1.1, M(b - dy) + cy(u, 0.024)]); } p.stroke(q, 4); }
        local(p, tx + RX * 0.5, M(-0.165), -0.06, () => { const w = M(0.031); p.poly(rrect(-w, -w, w, w, 7), C.trim, 4.6); p.poly(Array.from({ length: 10 }, (_, i): P2 => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = w * (i % 2 ? 0.34 : 0.72); return [Math.cos(a) * r, Math.sin(a) * r]; }), "#2a3682", 0); });   // (a flat square gold patch with a tiny navy star, high at the shoulder)
      }
    });
    rim(p, pts, s.lt, 9, 0.38); rim(p, pts, s.lt + Math.PI, 9, 0.7, s.rimC); p.inkRing(pts, 6, 6, 0.4);
  });
  const cl = bodyU(s.hip, s.phi, 0, 0.522 + 0.5 * s.shrug), x0 = cl[0] + tx * 0.6;
  if (winter) {
    // the scarf: two snug soft wraps right under the chin (no hanging end)
    for (const [dx, dy, rx, ry, an] of [[0.004, 0.026, 0.148, 0.047, 0.05], [-0.002, -0.006, 0.139, 0.047, -0.06]] as [number, number, number, number, number][]) local(p, x0 + M(dx), cl[1] + M(dy), an, () => {
      const q: P2[] = Array.from({ length: 56 }, (_, i): P2 => { const a = (i / 56) * Math.PI * 2, e = 2 / 2.7, c = Math.cos(a), n = Math.sin(a); return [M(rx) * Math.sign(c) * Math.pow(Math.abs(c), e), M(ry) * Math.sign(n) * Math.pow(Math.abs(n), e) + M(0.012) * (1 - c * c)]; });
      p.shadedFill(q, C.sc, C.sc1, s.lt, M(rx), 0.25); p.clip(q, () => { for (let i = -6; i <= 6; i++) { const ax = (i / 6) * 1.35 + 0.3 * s.twist, x = Math.sin(ax) * M(rx); if (i % 2) p.stroke(thru([x, -M(ry)], [x * 1.04, M(0.01)], [x, M(ry) + M(0.012)], 6), M(0.016) * Math.max(0.3, Math.cos(ax)), rgba(WHITE, 0.55)); } }); rim(p, q, s.lt, 7, 0.4); p.inkRing(q, 5.2, 6, 0.3);
    });
  } else p.ell(x0, cl[1] + M(0.004), M(0.115), M(0.046), C.sc, 5);
};
const SLV_W = M(0.098);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const { c0, c1, m1 } = shirt(s), S = A.S, E = A.E, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // the sleeve ends in ONE soft cuff band on the mitten's own axis, tucked right over its heel; the round mitten covers the rest (drawn after)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], L = M(0.02) * A.hk, W: P2 = [A.W[0] + u[0] * L, A.W[1] + u[1] * L], path = thru(S, [lerp(E[0], (S[0] + W[0]) / 2, 0.12), lerp(E[1], (S[1] + W[1]) / 2, 0.12)], W, 18);
  const SW = (SLV_W * (A.hk + 1)) / 2 / INKS.k;   // (a sleeve is a fat stroke: undo the close-up ink scale)
  p.stroke(path, SW + 10.5, INK); p.stroke(path, SW, c0);
  const in1 = rgba(c1, 0.45); p.stroke(path.slice(4).map(([x, y]) => [x + 5, y + 6] as P2), SW * 0.3, in1);
  p.stroke(path.slice(1, 15).map(([x, y]) => [x - SW * INKS.k * 0.27, y - 3] as P2), SW * 0.12, rgba("#fffaeb", 0.4));
  const cw = SLV_W * 0.56 * A.hk, e0: P2 = [A.W[0] + u[0] * M(0.026), A.W[1] + u[1] * M(0.026)], e1: P2 = [A.W[0] - u[0] * M(0.012), A.W[1] - u[1] * M(0.012)];
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k + 9.5, INK);
  p.stroke([[(e0[0] + e1[0]) / 2 + n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 + n[1] * cw * 0.72], [(e0[0] + e1[0]) / 2 - n[0] * cw * 0.72, (e0[1] + e1[1]) / 2 - n[1] * cw * 0.72]], M(0.036) / INKS.k, s.cos === "winter" ? shirt(s).trim : shirt(s).trim); void m1;
  // the uniform's round gold shoulder sits on the sleeve top
  if (s.cos === "crew") { const x = S[0] + (E[0] - S[0]) * 0.14, y = S[1] + (E[1] - S[1]) * 0.14 - M(0.012); p.ell(x, y, M(0.06), M(0.04), INK, 5, 0, 360, E[0] < S[0] ? -24 : 24); p.ell(x, y, M(0.06), M(0.04), shirt(s).trim, 0, 0, 360, E[0] < S[0] ? -24 : 24); p.ell(x - M(0.014), y - M(0.013), M(0.022), M(0.009), rgba(WHITE, 0.7), 0); }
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
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC, col: string = SKIN_B, col1 = "#e8a888") => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, col, col1, -2.3, S.w, 0.35); p.ell(-S.w * 0.3, S.cy + S.l * 0.3, S.w * 0.34, S.l * 0.2, rgba(WHITE, 0.5), 0);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);

    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm, s: Sit) => { const C = shirt(s); drawMitt(p, A.W, A.a, A.hk, A.flat, MW, s.cos === "winter" ? ML * 1.08 : ML, MC, C.m0, C.m1); };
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
/** the LEGS (LAP layer): ONE flat straight-sided trouser block from under the hem down to the boot tops (never two lobes) + two ROUND boots; nothing between the legs */
const legs = (p: Pen, s: Sit) => {
  const hx = s.hip[0], g = p.g, C = shirt(s); g.lineCap = "round"; g.lineJoin = "round";
  const foot = s.floor, top = s.hip[1] - HIP_Y + TOP[s.cos][0] + 0.09, bot = foot + Math.min(s.lift, s.liftL) + 0.1, W = 0.175;
  const a = U0(hx - W, top), b = U0(hx + W, bot), nc = U0(hx, bot + 0.02), n0 = U0(hx, bot + 0.13), block = rrect(a[0], a[1], b[0], b[1], 10);
  p.gradFill(block, C.t0, C.t1, s.lt, 0.35); p.poly(block, null, 5); p.stroke([[nc[0], nc[1]], [nc[0], n0[1]]], 4.5, rgba(INK, 0.8));
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const x = hx + sd * 0.09, fy = foot + (sd < 0 ? s.lift : s.liftL), sq = s.shoeSq, o = U0(x, fy);
    local(p, o[0], o[1], 0, () => {
      const X = (u: number, v: number): P2 => [sd * M(u) * (1 + 0.14 * sq), -M(v) * (1 - 0.2 * sq)];
      const q: P2[] = [X(-0.072, 0.13), ...thru(X(0.07, 0.13), X(0.082, 0.1), X(0.108, 0.082), 6), ...thru(X(0.108, 0.082), X(0.142, 0.05), X(0.128, 0.012), 8).slice(1), ...thru(X(0.128, 0.012), X(0.03, 0), X(-0.066, 0.01), 6).slice(1), ...thru(X(-0.066, 0.01), X(-0.082, 0.06), X(-0.072, 0.13), 6).slice(1)];
      p.shadedFill(q, C.b0, mul(C.b0, [0.68, 0.66, 0.78]), s.lt, M(0.12), 0.3); p.clip(q, () => p.ell(...X(0.06, 0.082), M(0.032), M(0.012), rgba(WHITE, 0.45), 0)); p.poly(q, null, 5);
      const cf = rrect(Math.min(X(-0.082, 0)[0], X(0.08, 0)[0]), X(0, 0.158)[1], Math.max(X(-0.082, 0)[0], X(0.08, 0)[0]), X(0, 0.112)[1], M(0.02)); p.poly(cf, C.bt, 4.8);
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
  mitten(p, s.armL, s); mitten(p, s.armR, s);
  p.ol = olS;
});
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * s.hs * B_A * 2.2;
  return [bodyU(s.hip, s.phi, -0.3, -0.25), bodyU(s.hip, s.phi, 0.3, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]].map((q) => sqT(s, q as P2));
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.4, s.floor - 0.05 + Math.min(0, s.lift, s.liftL) - 0), U(s.hip[0] + 0.4, s.hip[1] + 0.3 + Math.max(0, s.lift, s.liftL))].map((q) => sqT(s, q));
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  return pts.map((q) => sqT(s, q));
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const k = HEAD_K * s.hs, x = v[0] * k, y = v[1] * k, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return sqT(s, [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]); };
export const MOUTH_HY = MOUTH_Y;
