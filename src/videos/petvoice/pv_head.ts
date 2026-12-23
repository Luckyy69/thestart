// OWNER: cast. THE HEADS of "Petvoice": the king, the enemy knight, their armies, MINI and the court scientists on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round head (W: yaw = the head turn,
// pitch = look up / down). TWO FACES carry the film: MAD (slanted lids, a shadow under the crown) and GOO (huge wet eyes, soft cheeks, a tiny cat smile). Mouths are CLOSED (curves, a small dark "o"). Square helmets, the enemy's bucket with its flat visor.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, rrect, SH_SKIN, SH_HAIR, B_A, HEAD_K } from "./pv_kit";
import { PV_PAL, MouthK, Folk } from "./story";
import { SPEC, hatCol } from "./pv_folk";

export type HeadS = {
  who: Folk; lt: number; yaw: number; pitch: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; happy: number; brow: number;
  mouth: MouthK; mk: number; blush: number; hl: number; hy: number;
  /** extra brow height per side (px), the inner ends lifted (px), cheeks full of held breath 0..1, the colour of the back rim light */
  bL: number; bR: number; worry: number; cheek: number; rim: string;
  /** the ears wiggle out 0..1; the eyes grow 0..1; the pupils' size (1 = normal) */
  ear: number; eyeK: number; pupil: number;
  /** the feared stare 0..1; MELTED 0..1; the visor 0 shut .. 1 open; the helmet has slid down 0..1; candy colours 0..1; the tuft stands (false: the crown sits on it) */
  mad: number; goo: number; visor: number; hatY: number; k: number; tuft: boolean;
};
const a = B_A, C0 = -0.1, R = 1.03;
/** skin, skin shade of the ear, eyelid, hair, hair light */
export const FOLK = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, [v.skin, v.ear, v.lid, v.hair, v.hi]])) as Record<Folk, [string, string, string, string, string]>;
const CUR = { lid: "#efb79a" };
/** a point of the FACE (head radii; 0 = centre, y down) -> the turned + nodded head (units); dep = its cos (1 = facing us) */
const W = (s: HeadS, x: number, y: number): P2 => { const u = Math.max(-1, Math.min(1, (x - C0) / R)), an = Math.max(-1.57, Math.min(1.57, Math.asin(u) + s.yaw)); return [(C0 + Math.sin(an) * R) * a, (y + 0.13 * s.pitch * Math.cos(Math.asin(u)) * Math.sqrt(Math.max(0.1, 1 - y * y))) * a]; };
const sxAt = (s: HeadS, x: number) => { const u = Math.asin(Math.max(-0.98, Math.min(0.98, (x - C0) / R))); return Math.max(0.55, Math.min(1.08, Math.cos(u + s.yaw) / Math.cos(u))); };

export const MOUTH_Y = 0.45 * a;
/** (contract) the head-local mouth centre */
export const mouthAt = (s: HeadS): P2 => W(s, 0, 0.5);

const ear = (p: Pen, s: HeadS, sd: number) => {
  // the ear on the near side slides in over the head, the far one tucks away behind it. THE WIGGLE: it swings out from its root, grows into a big round shell and folds back past its rest (e < 0)
  const e = s.ear, an = (sd * Math.PI) / 2 + s.yaw, x = C0 + Math.sin(an) * (1.07 + 0.09 * e), w = 0.17 * (1 - 0.25 * Math.abs(Math.sin(s.yaw))), k = 1 + 0.5 * Math.max(0, e) + 0.12 * Math.min(0, e);
  local(p, x * a, (0.08 + 0.05 * s.pitch - 0.1 * e) * a, sd * 0.42 * e, () => {
    const W0 = w * a * k * (1 + 0.12 * Math.max(0, e)), H0 = 0.23 * a * k;
    p.shadedFill(blobPts(sd * W0 * 0.12, 0, { a: W0, b: H0, nTop: 2, nBot: 2, egg: 0.1, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), FOLK[s.who][0], mul(FOLK[s.who][0], SH_SKIN), s.lt, H0, 0.35); p.ell(sd * W0 * 0.12, 0, W0, H0, null, 5);
    p.ell(sd * W0 * 0.16, H0 * 0.08, W0 * 0.52, H0 * 0.54, rgba(FOLK[s.who][1], 0.6), 0);
  });
};
/** the hair's own skull just inside the head's edge on the side the face turns to (no pale sliver of the background between forehead and hair) */
const skull = (p: Pen, s: HeadS, col: string) => { if (Math.abs(s.yaw) < 0.08) return; const o = s.yaw > 0 ? thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 16).slice(5) : thru([0.02 * a, -1.05 * a], [-0.86 * a, -0.88 * a], [-1.1 * a, -0.02 * a], 16).slice(5); p.poly([...o, ...o.slice().reverse().map(([x, y]): P2 => [C0 * a + (x - C0 * a) * 0.9, y * 0.9])], col, 0); };
const beanHair = (p: Pen, s: HeadS, tuft = true) => {
  const col = FOLK[s.who][3], hd = mul(col, SH_HAIR), q = (x: number, y: number) => W(s, x, y), nz = Math.min(1, Math.abs(s.yaw) / 0.3), sw = s.hl, up = s.hy;
  const seg = (A: P2, K: P2, B: P2, n = 8) => thru(q(...A), q(...K), q(...B), n).slice(1);
  const L0 = q(-1, 0), R0 = q(0.92, -0.03);
  const cap: P2[] = [
    ...thru([-1.1 * a, -0.02 * a], [-0.86 * a, -0.88 * a], [0.02 * a, -1.05 * a], 12), ...thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 12).slice(1),
    ...(s.yaw < 0 ? [[0.95 * a, 0.2 * a * nz] as P2, [R0[0], R0[1] + 0.2 * a * nz] as P2] : []), R0,
    ...seg([0.92, -0.03], [0.88, -0.4], [0.6, -0.56], 6), ...seg([0.6, -0.56], [0.1, -0.74], [-0.42, -0.42], 14), q(-0.5, -0.54), ...seg([-0.5, -0.54], [-0.84, -0.34], [-1, 0], 6),   // (ONE sweep, parted on the right, falling to the left)
    ...(s.yaw > 0 ? [[L0[0], L0[1] + 0.2 * a * nz] as P2, [-1.11 * a, 0.2 * a * nz] as P2] : []),
  ];
  skull(p, s, col); p.gradFill(cap, col, hd, s.lt, 0.3);
  p.clip(cap, () => { p.g.lineCap = "round"; p.stroke(thru([-0.74 * a, -0.56 * a], [-0.5 * a, -0.86 * a], [-0.08 * a, -0.92 * a], 10), 0.1 * a, rgba("#a8653c", 0.75)); });
  p.poly(cap, null, 5);
  if (!tuft) return;
  // THE TUFT: one big soft wave from the parting, falling over to screen-LEFT (it whips after the head; a wind from the left throws the whole wave over to the right)
  const X = (x: number, y: number): P2 => { const h = Math.max(0, -y - 0.95); return [(x + sw * h * 1.5) * a, (y - 0.3 * up * h) * a]; };
  const T: P2[] = [...thru(X(0.52, -0.9), X(0.27, -1.43), X(-0.3, -1.53), 14), ...thru(X(-0.3, -1.53), X(-0.86, -1.58), X(-1.1, -1.12), 14).slice(1), ...thru(X(-1.1, -1.12), X(-0.76, -1.24), X(-0.42, -0.96), 12).slice(1)];
  p.gradFill([...T, X(0.02, -0.86)], col, hd, s.lt, 0.3);
  p.stroke(thru(X(0.24, -1.12), X(-0.12, -1.38), X(-0.66, -1.37), 12), 0.085 * a, rgba("#c07a48", 0.9)); p.stroke(thru(X(0.3, -1.0), X(0.0, -1.17), X(-0.46, -1.17), 10), 0.03 * a, rgba("#3f2014", 0.55)); p.stroke(T, 5.5);
};

/** the plain cap of hair every other style starts from: the crown's outline + a fringe line y(u), u = -1 .. 1 */
const capOf = (s: HeadS, fr: (u: number) => number, top = 1): P2[] => {
  const seg: P2[] = []; for (let i = 0; i <= 16; i++) { const u = 1 - (2 * i) / 16; seg.push(W(s, 0.92 * u + (u < 0 ? 0.08 * u : 0), fr(u))); }
  return [...thru([-1.1 * a, -0.02 * a], [-0.87 * a, -0.89 * a * top], [0.02 * a, -1.06 * a * top], 12), ...thru([0.02 * a, -1.06 * a * top], [0.8 * a, -0.91 * a * top], [0.94 * a, -0.08 * a], 12).slice(1), ...(s.yaw < 0 ? [[0.95 * a, 0.1 * a] as P2] : []), ...seg, ...(s.yaw > 0 ? [[-1.11 * a, 0.1 * a] as P2] : [])];
};
const paintCap = (p: Pen, s: HeadS, cap: P2[], shine = true) => { const c = FOLK[s.who][3]; skull(p, s, c); p.gradFill(cap, c, mul(c, SH_HAIR), s.lt, 0.3); if (shine) p.clip(cap, () => { p.g.lineCap = "round"; p.stroke(thru([-0.74 * a, -0.56 * a], [-0.5 * a, -0.86 * a], [-0.08 * a, -0.93 * a], 10), 0.1 * a, rgba(FOLK[s.who][4], 0.8)); }); p.poly(cap, null, 5); };
const lump = (p: Pen, s: HeadS, x: number, y: number, r: number, ry = r * 0.92) => { const c = FOLK[s.who][3]; p.ell(x, y, r, ry, c, 4.8); p.ell(x - r * 0.28, y - ry * 0.36, r * 0.32, ry * 0.18, rgba(FOLK[s.who][4], 0.95), 0, 0, 360, -25); };
/** two round buns (they sit at the sides of the crown, far apart) */
const buns = (p: Pen, s: HeadS, band: string) => { for (const sd of [-1, 1]) { const x = (sd * 0.76 + 0.4 * s.hl) * a, y = (-0.98 - 0.1 * s.hy) * a; lump(p, s, x, y, 0.31 * a, 0.29 * a); local(p, x - sd * 0.23 * a, y + 0.22 * a, sd * 0.75, () => p.poly(rrect(-0.2 * a, -0.07 * a, 0.2 * a, 0.07 * a, 0.06 * a), band, 4.5)); } };
const hairFront = (p: Pen, s: HeadS) => {
  const P0 = SPEC[s.who], st = P0.style, sw = s.hl * a * 0.5;
  if (st === "bean") { beanHair(p, s, s.tuft); return; }
  if (st === "curls") {
    paintCap(p, s, capOf(s, (u) => -0.52 + 0.46 * Math.pow(Math.abs(u), 3)), false);
    const bob = (x: number, y: number, r: number, on: boolean) => { const h = Math.max(0, -y - 0.35), b = on ? [x * a, y * a] : W(s, x, y); lump(p, s, b[0] + s.hl * h * 0.5 * a, b[1] - s.hy * 0.14 * h * a, r * a * (1 - 0.1 * s.hy * h), r * a * (0.92 + 0.14 * s.hy * h)); };
    for (const [x, y, r] of [[-0.93, -0.42, 0.2], [0.83, -0.44, 0.19], [-0.72, -0.78, 0.25], [0.62, -0.82, 0.25], [-0.32, -1.02, 0.28], [0.22, -1.05, 0.29]] as [number, number, number][]) bob(x, y, r, true);
    for (const [x, y, r] of [[-0.66, -0.5, 0.19], [0.55, -0.52, 0.19], [-0.28, -0.64, 0.23], [0.18, -0.66, 0.22]] as [number, number, number][]) bob(x, y, r, false); return;
  }
  if (st === "buns") { buns(p, s, "#ffd23a"); paintCap(p, s, capOf(s, (u) => -0.5 + 0.44 * Math.pow(Math.abs(u), 2.4) - 0.16 * Math.exp(-u * u * 30))); return; }
  if (st === "flat") { const y1 = (-1.46 - 0.1 * s.hy) * a, x = -0.06 * a, wd = 0.92 * a, T: P2[] = rrect(x - wd + sw, y1, x + wd + sw, -0.62 * a, 0.16 * a); const q: P2[] = [...T.slice(0, 7), [x + wd, -0.5 * a], [x - wd, -0.5 * a], ...T.slice(21)]; void q; const c = FOLK[s.who][3]; p.gradFill(T, c, mul(c, SH_HAIR), s.lt, 0.3); p.clip(T, () => { p.g.lineCap = "round"; p.stroke([[x - wd * 0.7 + sw, y1 + 0.17 * a], [x + wd * 0.1 + sw, y1 + 0.17 * a]], 0.1 * a, rgba(FOLK[s.who][4], 0.8)); }); p.poly(T, null, 5); const cap = capOf(s, (u) => -0.52 + 0.44 * Math.pow(Math.abs(u), 5)); skull(p, s, c); p.gradFill(cap, c, mul(c, SH_HAIR), s.lt, 0.3); p.g.lineCap = "round"; p.stroke(cap.slice(-18), 5); return; }
  if (st === "side") { const cap = capOf(s, (u) => -0.5 + 0.2 * u + 0.36 * Math.pow(Math.abs(u), 5)); paintCap(p, s, cap); const w0 = (x: number, y: number): P2 => [(x + s.hl * 0.4) * a, (y - 0.12 * s.hy) * a], Q: P2[] = [...thru(w0(-0.86, -0.72), w0(-0.5, -1.36), w0(0.3, -1.3), 14), ...thru(w0(0.3, -1.3), w0(0.86, -1.22), w0(0.82, -0.74), 12).slice(1), ...thru(w0(0.82, -0.74), w0(0.1, -0.92), w0(-0.86, -0.72), 12).slice(1)]; const c = FOLK[s.who][3]; p.gradFill(Q, c, mul(c, SH_HAIR), s.lt, 0.3); p.stroke(thru(w0(-0.5, -1.0), w0(-0.1, -1.18), w0(0.44, -1.1), 10), 0.08 * a, rgba(FOLK[s.who][4], 0.9)); p.poly(Q, null, 5); return; }
  if (st === "bald") { for (const sd of [-1, 1]) { const b = W(s, sd * 0.98, -0.12); lump(p, s, b[0] + sd * 0.06 * a, b[1], 0.21 * a, 0.27 * a); } p.ell(-0.42 * a, -0.74 * a, 0.2 * a, 0.09 * a, rgba(WHITE, 0.55), 0, 0, 360, -28); return; }
  // band: short dark hair under one wide headband
  paintCap(p, s, capOf(s, (u) => -0.52 + 0.46 * Math.pow(Math.abs(u), 3.4), 1.08)); const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push(W(s, 0.99 * u, -0.6 + 0.34 * Math.pow(Math.abs(u), 2.4))); } p.g.lineCap = "round"; p.stroke(q, 0.27 * a, INK); p.stroke(q, 0.2 * a, "#ffd23a");
};
/** A SQUARE HELMET: one flat-topped block over the crown, its two cheek plates, one flat square on the brow. s.hatY 0 .. 1 = it has slid down over the eyes */
const helmet = (p: Pen, s: HeadS, foe: boolean) => {
  const [c, d] = hatCol(s.who, s.k), hi = mul(c, [1.28, 1.26, 1.2]), dy = 0.62 * a * s.hatY - 0.05 * a * Math.max(-0.4, s.hy) - 0.03 * a * s.pitch, sh = Math.sin(s.yaw) * 0.1 * a, cx = C0 * a + sh * 0.5;
  local(p, 0, dy, 0.07 * s.hl + 0.1 * s.hatY, () => {
    const w0 = 1.17 * a, t = -1.3 * a, b = -0.4 * a, sq = rrect(cx - w0, t, cx + w0, b, 0.2 * a);
    for (const sd of [-1, 1]) { const x = cx + sd * 1.03 * a, q = rrect(x - 0.17 * a, b - 0.2 * a, x + 0.17 * a, 0.36 * a, 0.09 * a); p.shadedFill(q, c, d, s.lt, 0.5 * a, 0.35); p.poly(q, null, 5); }
    p.shadedFill(sq, c, d, s.lt, a, 0.35); p.clip(sq, () => { glow(p, cx - 0.55 * a, t + 0.2 * a, 0.6 * a, hi, 0.75); p.poly(rrect(cx - w0, b - 0.24 * a, cx + w0, b + 4, 2), mul(c, [0.8, 0.8, 0.88]), 0); }); p.poly(sq, null, 5.4);
    const f0 = W(s, 0, 0)[0]; if (foe) { const q = rrect(f0 - 0.62 * a, t - 0.13 * a, f0 + 0.62 * a, t + 0.17 * a, 0.08 * a); p.poly(q, mul(c, [1.5, 1.4, 1.4]), 5); } const q2 = rrect(f0 - 0.23 * a, -1.02 * a, f0 + 0.23 * a, -0.6 * a, 0.08 * a); p.poly(q2, foe ? "#d8344a" : "#ffc23a", 4.8); p.poly(rrect(f0 - 0.1 * a, -0.91 * a, f0 + 0.1 * a, -0.71 * a, 0.04 * a), foe ? mul("#d8344a", [0.6, 0.6, 0.7]) : "#c87a1e", 0);
  });
};
/** THE ENEMY'S BUCKET: a giant flat-topped iron block, the face framed by a square opening; the VISOR = one flat plate with one long slit; it slaps up over the brow */
const bucketBack = (p: Pen, s: HeadS) => { const [c, d] = hatCol(s.who), q = rrect(-1.42 * a, -1.5 * a, 1.24 * a, 1.0 * a, 0.2 * a); p.shadedFill(q, mul(c, [0.8, 0.8, 0.85]), d, s.lt, a * 1.3, 0.35); p.poly(q, null, 6); };
const bucketFront = (p: Pen, s: HeadS) => {
  const [c, d] = hatCol(s.who), v = Math.max(0, Math.min(1.12, s.visor)), g = p.g, X0 = -1.42 * a, X1 = 1.24 * a, sh = Math.sin(s.yaw) * 0.1 * a, ix0 = -0.99 * a + sh, ix1 = 0.81 * a + sh, iy0 = -0.62 * a, iy1 = 0.9 * a, red = "#e0364a";
  // the front plate with its opening (even-odd)
  const O = rrect(X0, -1.5 * a, X1, 1.0 * a, 0.2 * a), I = rrect(ix0, iy0, ix1, iy1, 0.2 * a), ring = () => { g.beginPath(); for (const q of [O, I]) { q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); } };
  g.save(); ring(); g.clip("evenodd"); p.shadedFill(O, c, d, s.lt, a * 1.3, 0.35); glow(p, X0 + 0.6 * a, -1.3 * a, 0.9 * a, "#8a90b8", 0.6); p.poly(rrect(X0, -1.5 * a, X1, -1.3 * a, 2), red, 0); p.stroke([[X0, -1.3 * a], [X1, -1.3 * a]], 5); g.restore(); p.poly(O, null, 6); p.poly(I, null, 5.4);
  for (const x of [X0 + 0.21 * a, X1 - 0.21 * a]) p.poly(rrect(x - 0.1 * a, -0.18 * a, x + 0.1 * a, 0.02 * a, 0.04 * a), red, 4.8);
  // the visor: shut = over the whole opening; open = a flat plate standing over the brow (foreshortened)
  const u = v, H = lerp(1.62 * a, 0.62 * a, Math.min(1, u)) * (1 - 0.35 * Math.sin(Math.min(1, u) * Math.PI)), yb = lerp(0.96 * a, -0.62 * a, u), w = 0.1 * a + 0.05 * a * u, q = rrect(ix0 - w, yb - H, ix1 + w, yb, 0.14 * a);
  p.shadedFill(q, mul(c, [1.3, 1.28, 1.25]), mul(c, [0.72, 0.7, 0.8]), s.lt, a, 0.35); p.clip(q, () => glow(p, ix0 + 0.3 * a, yb - H, 0.8 * a, "#a8b0dc", 0.55)); p.poly(q, null, 6);
  const sy = yb - H * 0.62, sh2 = 0.31 * a * (H / (1.62 * a)), sl = rrect(ix0 + 0.12 * a, sy - sh2 / 2, ix1 - 0.12 * a, sy + sh2 / 2, sh2 * 0.3); p.poly(sl, "#120c1c", 5);
  if (u < 0.35) p.clip(sl, () => { for (const sd of [-1, 1]) { const e = W(s, sd * 0.37, 0), x = e[0], lx = s.look[0] * 13, ly = s.look[1] * 7; p.poly([[x - 0.25 * a, sy - sh2 * (sd < 0 ? 0.6 : 0.15)], [x + 0.25 * a, sy - sh2 * (sd < 0 ? 0.15 : 0.6)], [x + 0.25 * a, sy + sh2 * 0.6], [x - 0.25 * a, sy + sh2 * 0.6]], "#fff4e0", 0); p.dot(x + lx, sy + sh2 * 0.12 + ly, 0.085 * a, "#c01838"); p.dot(x + lx - 3, sy + ly, 3, WHITE); } });
  const f1 = H / (1.62 * a); for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { const x = (ix0 + ix1) / 2 + (i - 2) * 0.27 * a, y = yb - (0.2 + 0.24 * j) * a * f1 - 2; p.poly(rrect(x - 0.075 * a, y - 0.075 * a * f1, x + 0.075 * a, y + 0.075 * a * f1, 3), "#2a2f54", 3.4); }
  p.poly(rrect(ix0 - w, yb - 0.09 * a, ix1 + w, yb, 5), red, 4.6); p.poly(rrect(ix0 - w, yb - H, ix1 + w, yb - H + 0.12 * a * f1, 5), red, 4.6);
};
/** MINI's flat square postman's cap */
const postCap = (p: Pen, s: HeadS) => { const [c, d] = hatCol(s.who), sh = Math.sin(s.yaw) * 0.12 * a, y = -0.04 * a * s.hy, q = rrect(-1.06 * a + sh, -1.34 * a + y, 0.86 * a + sh, -0.72 * a + y, 0.15 * a); p.shadedFill(q, c, d, s.lt, a, 0.35); p.clip(q, () => p.poly(rrect(-1.1 * a + sh, -0.93 * a + y, 0.9 * a + sh, -0.7 * a + y, 2), "#ffd23c", 4.6)); p.poly(q, null, 5.4); const pk = rrect(-0.86 * a + sh * 1.6, -0.79 * a + y, 0.66 * a + sh * 1.6, -0.6 * a + y, 0.09 * a); p.poly(pk, d, 5); p.poly(rrect(-0.27 * a + sh * 1.5, -1.2 * a + y, 0.07 * a + sh * 1.5, -0.96 * a + y, 0.05 * a), "#fff4e0", 4.4); };
/** round glasses made of two soft SQUARES */
const glasses = (p: Pen, s: HeadS, col: string) => { const g = p.g; g.lineJoin = "round"; for (const sd of [-1, 1]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), q = rrect(c[0] - 37 * k, c[1] - 34, c[0] + 37 * k, c[1] + 36, 14); p.path(q, true); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); p.path(q, true); g.lineWidth = 5; g.strokeStyle = col; g.stroke(); } const b0 = W(s, -0.07, -0.08), b1 = W(s, 0.07, -0.08); p.stroke([b0, b1], 11); p.stroke([b0, b1], 5, col); };
/** a neat wide moustache */
const moust = (p: Pen, s: HeadS, col: string) => { const m = W(s, 0, 0.345), k = Math.max(0.8, sxAt(s, 0)); local(p, m[0], m[1], 0, () => { const q: P2[] = [...thru([0, -9], [-22, -16], [-44, 6], 10), ...thru([-44, 6], [-22, 12], [0, 6], 10).slice(1), ...thru([0, 6], [22, 12], [44, 6], 10).slice(1), ...thru([44, 6], [22, -16], [0, -9], 10).slice(1)]; p.poly(q, col, 4.8); }, k, 1); };
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look"> & { goo?: number; mad?: number }, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1, sd = 1) => {
  const goo = Math.max(0, s.goo ?? 0), mad = cl01(s.mad ?? 0);
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk) + 4 * goo, ry = (lerp(22, 28, wk) + 6 * goo) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, PV_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil + 9.5 * goo, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, PV_PAL.pupil); if (goo > 0.05) { const g0 = g.createLinearGradient(0, py, 0, py + pr); g0.addColorStop(0, rgba("#8a3a5a", 0)); g0.addColorStop(1, rgba("#c8608a", 0.95 * cl01(goo))); g.fillStyle = g0; g.beginPath(); g.arc(px, py, pr * 0.92, 0, 7); g.fill(); } p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.38, py + pr * 0.36, pr * (0.2 + 0.04 * goo), rgba(WHITE, 0.92)); });
    if (mad > 0.05) { const m = 0.62 * ry * mad, L: P2[] = [[cx - rx - 6, cy - ry - 8], [cx + rx + 6, cy - ry - 8], [cx + rx + 6, cy - ry * 0.86 + (sd < 0 ? m * 1.45 : m * 0.25)], [cx - rx - 6, cy - ry * 0.86 + (sd < 0 ? m * 0.25 : m * 1.45)]], q: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; q.push([cx + (rx + 3) * Math.cos(an), cy + (ry + 3) * Math.sin(an)]); } p.clip(q, () => { p.poly(L, lidCol, 0); p.stroke([L[3], L[2]], 8); }); }
  } else { p.poly(E, PV_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
  if (lid > 0.05) {
    // the lid: skin over the eye from the top, a fat ink lash line, a soft crease above
    const X = rx + 4, Y = ry + 5, yl = cy - ry + 2 * ry * lid * 0.94, u = Math.max(-1, Math.min(1, (yl - cy) / Y)), hw = X * Math.sqrt(1 - u * u), a1 = Math.asin(u), top: P2[] = [];
    for (let i = 0; i <= 24; i++) { const an = Math.PI - a1 + ((Math.PI + 2 * a1) * i) / 24; top.push([cx + X * Math.cos(an), cy + Y * Math.sin(an)]); }
    p.poly(top, lidCol, 0); p.stroke(top, 3.4, rgba(INK, 0.55)); p.stroke(thru([cx - hw - 2, yl], [cx, yl + 3.5 * lid], [cx + hw + 2, yl], 10), 7);
  }
};
export const mouth = (p: Pen, m: MouthK, k0: number) => {
  const k = cl01(k0), g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const cv = (w: number, d: (u: number) => number, lw: number, n = 28) => { const q: P2[] = []; for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1; q.push([u * w, d(u)]); } p.stroke(q, lw); };
  if (m === "goo") { const w = 13 + 4 * k; p.stroke([...thru([-2 * w, -5], [-w, 9 * k + 3], [0, -2], 10), ...thru([0, -2], [w, 9 * k + 3], [2 * w, -5], 10).slice(1)], 7.5); return; }   // (a tiny cat smile)
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, PV_PAL.oMouth, 5.5); return; }
  if (m === "grin") { const w = 24 + 14 * k, d = 13 + 13 * k; cv(w, (u) => -4 + d * (1 - u * u), 8.5); for (const sd of [-1, 1]) p.stroke(thru([sd * (w - 5), -9], [sd * (w + 3), -6], [sd * (w + 4), 2], 6), 6); return; }
  if (m === "half") { const w = 24 + 6 * k; cv(w, (u) => 5 - (u > -0.2 ? 13 * k * Math.pow((u + 0.2) / 1.2, 1.7) : 0) + 2 * (1 - u * u), 8); p.stroke(thru([w - 4, -14 * k - 1], [w + 5, -11 * k], [w + 6, -2 * k], 6), 6); return; }   // (half a smile: one corner only)
  if (m === "crook") { cv(27, (u) => 7 - 9 * k * (u + 0.28) * (u + 0.28) + 2.8 * k * Math.sin(u * 5.2 + 0.4) * (1 - u * u), 8); p.stroke(thru([22, -9 * k + 1], [29, -9 * k - 1], [32, -5 * k], 6), 6); return; }   // (the photo grin: pulled up on one side, almost flat on the other)
  if (m === "purse") { const x0 = -7 * k, w = 13 + 3 * k; p.stroke(thru([x0 - w, 5 + 2 * k], [x0, 3], [x0 + w, 3 - 4 * k], 10), 8); return; }   // (pressed lips, pulled to one side)
  if (m === "frown") { cv(15 + 7 * k, (u) => 9 - (4 + 9 * k) * (1 - u * u), 8); return; }
  if (m === "flat") { cv(13 + 4 * k, (u) => 2 + 2.5 * u * u, 7.5); return; }
  if (m === "wobble") { cv(21, (u) => 3 + 4.2 * Math.sin(u * 5.6 + 0.7) + 5 * u * u, 7.5); return; }
  cv(13 + 14 * k, (u) => -1 + (4 + 12 * k) * (1 - u * u), 7.5);
};
const brows = (p: Pen, s: HeadS) => {
  const wk = cl01(s.wide), hc = SPEC[s.who].brow, wy = s.worry;
  for (const sd of [-1, 1]) {
    const bv = s.brow + (sd < 0 ? s.bL : s.bR), c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), y = c[1] - lerp(37, 43, wk) - bv * 0.95 - 11 * Math.min(1.35, s.eyeK), cr = (bv < -2 ? -bv * 0.7 : 0) - wy * 0.55;   // (cross: the inner ends dip)
    const A: P2 = [c[0] - sd * 18 * k, y + cr], B: P2 = [c[0] + sd * 23 * k, y + 5 + wy * 0.5], M: P2 = [c[0] + sd * 3 * k, (A[1] + B[1]) / 2 - 5];
    const q = thru(A, M, B, 12); p.g.lineCap = "round"; p.stroke(q, 9 + 7, hc); p.stroke(q, 9.5);
  }
};

/** THE HEAD at card point hc: hk = extra scale */
export const drawHead = (p: Pen, s: HeadS, hc: P2, hk = 1) => {
  const olS = p.ol, S0 = SPEC[s.who]; p.ol = 5;
  local(p, hc[0], hc[1], s.tilt, () => {
    const near = s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.4) / 0.36, k = 1 + 0.24 * s.cheek * Math.exp(-u * u); return [x * k, y + 0.02 * a * s.cheek * Math.exp(-u * u)]; });
    if (S0.hat === "bucket") bucketBack(p, s); const open = S0.hat !== "helm" && S0.hat !== "foe" && S0.hat !== "bucket"; if (open) for (const sd of [-1, 1]) if (sd !== near) ear(p, s, sd);
    p.shadedFill(hp, S0.skin, mul(S0.skin, SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff5a7a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff6a84", 0.25 + 0.4 * s.blush), 0); }
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.5)"; g.fill("evenodd");
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    if (s.mad > 0.03) p.clip(hp, () => { const g = p.g, q = g.createLinearGradient(0, -0.9 * a, 0, 0.35 * a); q.addColorStop(0, rgba("#3a1450", 0.62 * s.mad)); q.addColorStop(0.62, rgba("#4a1a50", 0.34 * s.mad)); q.addColorStop(1, rgba("#4a1a50", 0)); g.fillStyle = q; g.fillRect(-2 * a, -2 * a, 4 * a, 4 * a); });
    if (S0.hat !== "bucket") hairFront(p, s);
    if (near && open) ear(p, s, near);
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)), lk: P2 = [s.look[0], s.look[1]]; local(p, ex, c[1] - 4 * s.eyeK, 0, () => { eye(p, { ...s, look: lk }, lid, cute, S0.lid, s.pupil, sd); if (S0.lash && s.happy < 0.5 && lid < 0.8) for (const q of [0, 1]) { const an = -0.75 + q * 0.42, r0 = lerp(20, 27, cl01(s.wide)); p.stroke([[sd * Math.cos(an) * r0, Math.sin(an) * (r0 + 2)], [sd * Math.cos(an) * (r0 + 11), Math.sin(an) * (r0 + 11) - 2]], 5.5); } }, k * ek, ek); }
    brows(p, s); if (S0.glass) glasses(p, s, S0.glass);
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { const c = S0.skin === "#ffdcc0" ? ["#ff5a4a", "#d2342e"] : [mul(S0.skin, [1.02, 0.72, 0.66]), mul(S0.skin, [0.82, 0.5, 0.5])], q = 1; p.shadedFill(blobPts(0, 0, { a: 19 * q, b: 15.5 * q, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), c[0], c[1], s.lt, 18, 0.4); p.ell(0, 0, 19 * q, 15.5 * q, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    if (S0.mo) moust(p, s, S0.mo);
    const m = W(s, 0, S0.mo ? 0.56 : 0.5), mk = sxAt(s, 0); local(p, m[0], m[1], 0, () => mouth(p, s.mouth, s.mk), Math.max(0.8, mk), 1);
    if (S0.hat === "helm" || S0.hat === "foe") helmet(p, s, S0.hat === "foe"); if (S0.hat === "bucket") bucketFront(p, s); if (S0.hat === "cap") postCap(p, s);
  }, HEAD_K * hk);
  p.ol = olS;
};
