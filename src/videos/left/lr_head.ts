// OWNER: cast. THE HEADS of "Left": the channel's own head blob drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round head (W: yaw = the head turn, pitch = look up / down,
// spin = the whole figure turned right round: face, side, back of the head, face). Mouths are CLOSED (curves, a small dark "o"). Extras: the explorer's wide square helmet (it can hang in the air), the square green pudding hat on top of it.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, rrect, SH_SKIN, SH_HAIR, B_A, HEAD_K } from "./lr_kit";
import { LR_PAL, MouthK, Folk } from "./story";
import { SPEC } from "./lr_folk";

export type HeadS = {
  who: Folk; lt: number; yaw: number; pitch: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; happy: number; brow: number;
  mouth: MouthK; mk: number; blush: number; hl: number; hy: number;
  /** extra brow height per side (px), the inner ends lifted (px), cheeks full of held breath 0..1, the colour of the back rim light */
  bL: number; bR: number; worry: number; cheek: number; rim: string;
  /** the ears wiggle out 0..1; the hair is blown FORWARD over the brow 0..1 (the blast) */
  ear: number; blow: number;
  /** the eyes grow 0..1; the flutter clock (rad) of blown hair; the pupils' size (1 = normal) */
  eyeK: number; fl: number; pupil: number;
  /** the wind's side: -1 screen-left, +1 right */
  wind: number;
  /** the pupils look to the nose 0..1; the tuft stands (false: a hat sits on it); the square hat of woven leaves; the big square glasses 11:11 (0 / 1), how high they still hang (head radii) */
  cross: number; tuft: boolean;
  /** the figure's own turn (rad, PI = his back); the explorer's helmet (0 / 1), how high it hangs (head radii); the pudding on it; drawn exactly symmetrical */
  spin: number; helmet: boolean; hatY: number; pud: number; sym: number;
};
const wrapA = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
const a = B_A, R = 1.03; let C0 = -0.1;
/** skin, skin shade of the ear, eyelid, hair, hair light */
export const FOLK = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, [v.skin, v.ear, v.lid, v.hair, v.hi]])) as Record<Folk, [string, string, string, string, string]>;
const CUR = { lid: "#efb79a" };
/** a point of the FACE (head radii; 0 = centre, y down) -> the turned + nodded head (units); dep = its cos (1 = facing us) */
const W = (s: HeadS, x: number, y: number): P2 => { const u = Math.max(-1, Math.min(1, (x - C0) / R)), an = s.spin ? wrapA(Math.asin(u) + s.yaw + s.spin) : Math.max(-1.57, Math.min(1.57, Math.asin(u) + s.yaw)); return [(C0 + Math.sin(an) * R) * a, (y + 0.13 * s.pitch * Math.cos(Math.asin(u)) * Math.sqrt(Math.max(0.1, 1 - y * y))) * a]; };
const sxAt = (s: HeadS, x: number) => { const u = Math.asin(Math.max(-0.98, Math.min(0.98, (x - C0) / R))); const k = Math.cos(u + s.yaw + s.spin) / Math.cos(u); return s.spin ? Math.max(0.06, Math.min(1.08, k)) : Math.max(0.55, Math.min(1.08, k)); };
/** is the point x of the face on our side of the head? */
const seen = (s: HeadS, x: number) => !s.spin || Math.cos(Math.asin(Math.max(-1, Math.min(1, (x - C0) / R))) + s.yaw + s.spin) > 0.26;

export const MOUTH_Y = 0.45 * a;
/** (contract) the head-local mouth centre */
export const mouthAt = (s: HeadS): P2 => W(s, 0, 0.5);

const ear = (p: Pen, s: HeadS, sd: number) => {
  // the ear on the near side slides in over the head, the far one tucks away behind it. THE WIGGLE: it swings out from its root, grows into a big round shell and folds back past its rest (e < 0)
  const e = s.ear, an = (sd * Math.PI) / 2 + s.yaw + s.spin, x = C0 + Math.sin(an) * (1.07 + 0.09 * e), w = 0.17 * (1 - 0.25 * Math.abs(Math.sin(s.yaw))), k = 1 + 0.5 * Math.max(0, e) + 0.12 * Math.min(0, e);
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
  const tk = 1;
  const bw = s.blow, wd = s.wind, wr = wd > 0 ? 1 : 0, fl = Math.sin(s.fl) * bw, bl = wd < 0 ? bw : 0;
  const X = (x: number, y: number): P2 => { const h = Math.max(0, -y - 0.95), t = cl01((0.5 - x) / 1.6), x1 = x + sw * h * 1.5 - bl * (0.4 * h + 0.42 * t * t), x2 = 0.1 - (x - 0.1) * 0.98; return [(x1 + (x2 - x1) * wr) * a, (-0.86 + (y + 0.86) * tk - 0.3 * up * h - 0.42 * Math.sin(wr * Math.PI) * t + bl * (0.24 * h + (0.1 + 0.16 * fl) * t * t) + wr * t * t * (0.06 + 0.14 * fl)) * a]; };
  // (the blast: two more locks fly out behind the tuft, all to the same side)
  if (bw > 0.04) for (const [y0, y1, L0, ph] of [[-0.98, -0.62, 0.42, 0.9], [-0.7, -0.32, 0.3, 2]] as [number, number, number, number][]) { const L = L0 * (wd < 0 ? 1 : 0.55), q0 = Math.sin(s.fl + ph) * 0.09 * bw, W1 = (x: number, y: number): P2 => [(wd < 0 ? -x : x - 0.13) * a, y * a], tip = W1(0.95 + L * bw, (y0 + y1) / 2 - 0.02 + q0), lock: P2[] = [...thru(W1(0.55, y0), W1(0.82 + L * 0.4 * bw, y0 - 0.06 + q0 * 0.5), tip, 9), ...thru(tip, W1(0.86 + L * 0.3 * bw, y1 - 0.02 + q0 * 0.4), W1(0.7, y1), 9).slice(1)]; p.gradFill(lock, col, hd, s.lt, 0.3); p.poly(lock, null, 5); }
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
/** the hair BEHIND the head (drawn first) */
const hairBack = (p: Pen, s: HeadS) => {
  const st = SPEC[s.who].style, c = FOLK[s.who][3], dk = mul(c, SH_HAIR), sw = s.hl * a * 0.5, sh = -Math.sin(s.yaw) * 0.12 * a;
  if (st === "bob" || st === "long") { const L = st === "bob" ? 0.78 : 1.22, wd = st === "bob" ? 1.28 : 1.2, q: P2[] = [...thru([sh - 1.05 * a, -0.5 * a], [sh - wd * a * 1.03, 0.1 * a], [sh + sw - wd * a, L * a], 10), ...thru([sh + sw - wd * a, L * a], [sh + sw, (L + 0.12) * a], [sh + sw + (wd - 0.1) * a, L * a], 14).slice(1), ...thru([sh + sw + (wd - 0.1) * a, L * a], [sh + (wd - 0.08) * a, 0.1 * a], [sh + 0.95 * a, -0.5 * a], 10).slice(1), [0, -0.95 * a]]; p.gradFill(q, c, dk, s.lt, 0.3); p.poly(q, null, 5); }
  if (st === "afro") { const R0: P2[] = Array.from({ length: 60 }, (_, i) => { const t = (i / 60) * Math.PI * 2, r = 1 + 0.035 * Math.sin(t * 9); return [-0.05 * a + sh * 0.6 + 0.3 * sw + Math.cos(t) * 1.42 * a * r, -0.42 * a - 0.05 * s.hy * a + Math.sin(t) * 1.12 * a * r]; }); p.gradFill(R0, c, dk, s.lt, 0.35); p.clip(R0, () => glow(p, -0.6 * a, -1.05 * a, 0.8 * a, FOLK[s.who][4], 0.75)); p.poly(R0, null, 5); }
};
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
  if (st === "bob") { paintCap(p, s, capOf(s, (u) => -0.42 - 0.14 * u + 0.4 * Math.pow(Math.abs(u), 4))); return; }
  if (st === "long") { paintCap(p, s, capOf(s, (u) => -0.62 + 0.6 * Math.pow(Math.abs(u), 1.7))); return; }
  if (st === "afro") { paintCap(p, s, capOf(s, (u) => -0.56 + 0.5 * Math.pow(Math.abs(u), 3) + 0.02 * Math.sin(u * 20))); const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push(W(s, 0.98 * u, -0.7 + 0.4 * Math.pow(Math.abs(u), 2.2))); } p.g.lineCap = "round"; p.stroke(q, 0.2 * a, INK); p.stroke(q, 0.13 * a, "#ffd23c"); return; }
  if (st === "flat") { const y1 = (-1.46 - 0.1 * s.hy) * a, x = -0.06 * a, wd = 0.92 * a, T: P2[] = rrect(x - wd + sw, y1, x + wd + sw, -0.62 * a, 0.16 * a); const q: P2[] = [...T.slice(0, 7), [x + wd, -0.5 * a], [x - wd, -0.5 * a], ...T.slice(21)]; void q; const c = FOLK[s.who][3]; p.gradFill(T, c, mul(c, SH_HAIR), s.lt, 0.3); p.clip(T, () => { p.g.lineCap = "round"; p.stroke([[x - wd * 0.7 + sw, y1 + 0.17 * a], [x + wd * 0.1 + sw, y1 + 0.17 * a]], 0.1 * a, rgba(FOLK[s.who][4], 0.8)); }); p.poly(T, null, 5); const cap = capOf(s, (u) => -0.52 + 0.44 * Math.pow(Math.abs(u), 5)); skull(p, s, c); p.gradFill(cap, c, mul(c, SH_HAIR), s.lt, 0.3); p.g.lineCap = "round"; p.stroke(cap.slice(-18), 5); return; }
  if (st === "side") { const cap = capOf(s, (u) => -0.5 + 0.2 * u + 0.36 * Math.pow(Math.abs(u), 5)); paintCap(p, s, cap); const w0 = (x: number, y: number): P2 => [(x + s.hl * 0.4) * a, (y - 0.12 * s.hy) * a], Q: P2[] = [...thru(w0(-0.86, -0.72), w0(-0.5, -1.36), w0(0.3, -1.3), 14), ...thru(w0(0.3, -1.3), w0(0.86, -1.22), w0(0.82, -0.74), 12).slice(1), ...thru(w0(0.82, -0.74), w0(0.1, -0.92), w0(-0.86, -0.72), 12).slice(1)]; const c = FOLK[s.who][3]; p.gradFill(Q, c, mul(c, SH_HAIR), s.lt, 0.3); p.stroke(thru(w0(-0.5, -1.0), w0(-0.1, -1.18), w0(0.44, -1.1), 10), 0.08 * a, rgba(FOLK[s.who][4], 0.9)); p.poly(Q, null, 5); return; }
  if (st === "bald") { for (const sd of [-1, 1]) { const b = W(s, sd * 0.98, -0.12); lump(p, s, b[0] + sd * 0.06 * a, b[1], 0.21 * a, 0.27 * a); } p.ell(-0.42 * a, -0.74 * a, 0.2 * a, 0.09 * a, rgba(WHITE, 0.55), 0, 0, 360, -28); return; }
  if (st === "bun") { const x = (-0.05 + 0.4 * s.hl) * a, y = (-1.14 - 0.1 * s.hy) * a; lump(p, s, x, y, 0.5 * a, 0.27 * a); paintCap(p, s, capOf(s, (u) => -0.5 + 0.42 * Math.pow(Math.abs(u), 2.2))); return; }
  if (st === "cap") { // a flat square cap, its peak to the back
    paintCap(p, s, capOf(s, (u) => -0.42 + 0.36 * Math.pow(Math.abs(u), 4))); const c = P0.hatC, q: P2[] = [...thru([-1.12 * a, -0.44 * a], [-1.0 * a, -1.2 * a], [-0.05 * a, -1.24 * a], 12), ...thru([-0.05 * a, -1.24 * a], [0.88 * a, -1.2 * a], [0.98 * a, -0.44 * a], 12).slice(1), ...thru([0.98 * a, -0.44 * a], [-0.05 * a, -0.72 * a], [-1.12 * a, -0.44 * a], 14).slice(1)]; p.shadedFill(q, c, P0.hatB, s.lt, a, 0.35); p.poly(q, null, 5); const bd = [...thru([-1.14 * a, -0.4 * a], [-0.05 * a, -0.7 * a], [1.0 * a, -0.4 * a], 14)]; p.g.lineCap = "round"; p.stroke(bd, 0.19 * a, INK); p.stroke(bd, 0.12 * a, P0.hatB); return;
  }
  // band: short dark hair under one wide headband
  paintCap(p, s, capOf(s, (u) => -0.52 + 0.46 * Math.pow(Math.abs(u), 3.4), 1.08)); const q: P2[] = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * 2 - 1; q.push(W(s, 0.99 * u, -0.6 + 0.34 * Math.pow(Math.abs(u), 2.4))); } p.g.lineCap = "round"; p.stroke(q, 0.27 * a, INK); p.stroke(q, 0.2 * a, P0.hatC);
};
/** round glasses made of two soft SQUARES */
const glasses = (p: Pen, s: HeadS, col: string) => { const g = p.g; g.lineJoin = "round"; for (const sd of [-1, 1]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), q = rrect(c[0] - 37 * k, c[1] - 34, c[0] + 37 * k, c[1] + 36, 14); p.path(q, true); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); p.path(q, true); g.lineWidth = 5; g.strokeStyle = col; g.stroke(); } const b0 = W(s, -0.07, -0.08), b1 = W(s, 0.07, -0.08); p.stroke([b0, b1], 11); p.stroke([b0, b1], 5, col); };
/** a neat wide moustache */
const moust = (p: Pen, s: HeadS, col: string) => { const m = W(s, 0, 0.345), k = Math.max(0.8, sxAt(s, 0)); local(p, m[0], m[1], 0, () => { const q: P2[] = [...thru([0, -9], [-22, -16], [-44, 6], 10), ...thru([-44, 6], [-22, 12], [0, 6], 10).slice(1), ...thru([0, 6], [22, 12], [44, 6], 10).slice(1), ...thru([44, 6], [22, -16], [0, -9], 10).slice(1)]; p.poly(q, col, 4.8); }, k, 1); };
/** the hair of a head that turns right round: everything that is not the face, row by row (the face = 74 deg to both sides of the nose, above the brow all hair) */
const spinHair = (p: Pen, s: HeadS) => {
  const c = FOLK[s.who][3], A = wrapA(s.yaw + s.spin), hx = (y: number) => 1.04 * Math.sqrt(Math.max(0.02, 1 - y * y * 0.8)), N = 14, y0 = -0.98, yb = (l: number) => { const d = Math.abs(l); return d < 1.1 ? -0.5 + 0.08 * d : -0.4 + 1.0 * Math.sin(1.571 * cl01((d - 1.1) / 0.75)); };   // (the hair line: how far down it reaches at the angle l from the nose)
  const q: P2[] = [], M = 40; for (let i = 0; i <= N; i++) { const t = -Math.PI / 2 + (i / N) * Math.PI; q.push([(C0 * 0.4 + 1.06 * Math.sin(t)) * a, (y0 + 0.62 * (1 - Math.cos(t))) * a * 1.02]); }
  for (let i = M; i >= 0; i--) { const t = -Math.PI / 2 + (i / M) * Math.PI, y = yb(wrapA(t - A)); q.push([(C0 * 0.4 + Math.sin(t) * hx(Math.max(-0.9, y))) * a, y * a]); }
  p.gradFill(q, c, mul(c, SH_HAIR), s.lt, 0.3); p.clip(q, () => { p.g.lineCap = "round"; if (Math.cos(A) < 0.2) for (const x of [-0.45, 0, 0.45]) p.stroke(thru([x * a, -0.5 * a], [(x * 1.1 + 0.05) * a, -0.1 * a], [x * 1.05 * a, 0.2 * a], 8), 0.05 * a, rgba("#a8653c", 0.7)); }); p.poly(q, null, 5);
};
/** THE EXPLORER'S HELMET: a wide, low, SQUARE white crown with a broad red band and one square red badge, a wide flat square brim with a red edge */
const helmet = (p: Pen, s: HeadS) => {
  const A = wrapA(s.yaw + s.spin), sh = s.sym ? 0 : Math.max(-1, Math.min(1, s.yaw)) * 0.12 * a, dy = -0.05 * a - 0.07 * a * Math.max(-0.5, s.hy) - 0.05 * a * s.pitch - s.hatY * a, cx = s.sym ? 0 : -0.05 * a + sh, sw = 0.1 * s.hl * a, yb = -0.6 * a, t = -1.34 * a, w0 = 1.02 * a, w1 = 0.9 * a, bow = 0.1 * a, up = s.hatY > 0.05 ? 1 : 0;
  local(p, 0, dy, 0.12 * s.hl + (up ? 0.05 * Math.sin(s.hatY * 9) : 0), () => {
    if (up) p.ell(cx, yb + 0.02 * a, w0 * 0.98, 0.16 * a, "#7c1a34", 5);   // (its dark red inside, only while it floats)
    const cr: P2[] = [...thru([cx - w0, yb], [cx - w0 * 1.0 + sw * 0.4, (yb + t) / 2], [cx - w1 + sw, t + 0.13 * a], 8), ...thru([cx - w1 + sw, t + 0.13 * a], [cx - w1 + sw + 0.02 * a, t + 0.02 * a], [cx - w1 + sw + 0.14 * a, t], 6).slice(1), ...thru([cx - w1 + sw + 0.14 * a, t], [cx + sw, t - 0.045 * a], [cx + w1 + sw - 0.14 * a, t], 14).slice(1), ...thru([cx + w1 + sw - 0.14 * a, t], [cx + w1 + sw - 0.02 * a, t + 0.02 * a], [cx + w1 + sw, t + 0.13 * a], 6).slice(1), ...thru([cx + w1 + sw, t + 0.13 * a], [cx + w0 + sw * 0.4, (yb + t) / 2], [cx + w0, yb], 8).slice(1), ...thru([cx + w0, yb], [cx, yb + bow * 1.3], [cx - w0, yb], 14).slice(1)];
    p.shadedFill(cr, "#ffffff", "#c9cdf2", s.lt, a, 0.3); p.clip(cr, () => {
      glow(p, cx - 0.55 * a, t + 0.16 * a, 0.62 * a, "#fff6d8", 0.8); glow(p, cx + 0.95 * a, yb - 0.1 * a, 0.7 * a, "#8a86d8", 0.4);
      const b0 = yb - 0.27 * a, bd: P2[] = [...thru([cx - w0 * 1.1, b0], [cx, b0 + bow * 1.25], [cx + w0 * 1.1, b0], 14), ...thru([cx + w0 * 1.1, yb + 0.1 * a], [cx, yb + 0.1 * a + bow * 1.3], [cx - w0 * 1.1, yb + 0.1 * a], 14)]; p.shadedFill(bd, "#ff3d4a", "#b3163f", s.lt, a, 0.3); p.poly(bd, null, 4.6);
      // the square badge turns with the head
      for (const l of [0]) { const an = wrapA(l + A), k = Math.cos(an); if (k > 0.12) { const x = cx + Math.sin(an) * w0 * 0.98 + sw * 0.8, h = 0.17 * a; p.poly(rrect(x - h * k, t + 0.14 * a, x + h * k, t + 0.14 * a + 1.9 * h, 5), "#ff3d4a", 4.6); p.poly(rrect(x - h * 0.42 * k, t + 0.14 * a + 0.54 * h, x + h * 0.42 * k, t + 0.14 * a + 1.36 * h, 3), "#ffd23c", 0); } }
    }); p.poly(cr, null, 5.4);
    const X0 = cx - 1.46 * a, X1 = cx + 1.46 * a, r = 0.07 * a, top = (u: number) => yb - 0.045 * a + bow * 1.15 * (1 - u * u), bot = (u: number) => yb + 0.13 * a + bow * 1.35 * (1 - u * u), br: P2[] = [];
    for (let i = 0; i <= 24; i++) { const u = (i / 24) * 2 - 1; br.push([X0 + r + ((X1 - X0 - 2 * r) * i) / 24, top(u)]); } br.push([X1, top(1) + r * 0.7], [X1, bot(1) - r * 0.7]); for (let i = 24; i >= 0; i--) { const u = (i / 24) * 2 - 1; br.push([X0 + r + ((X1 - X0 - 2 * r) * i) / 24, bot(u)]); } br.push([X0, bot(-1) - r * 0.7], [X0, top(-1) + r * 0.7]);
    p.shadedFill(br, "#ffffff", "#cfd2f4", s.lt, a * 1.4, 0.3); p.clip(br, () => { const e: P2[] = []; for (let i = 0; i <= 24; i++) { const u = (i / 24) * 2 - 1; e.push([X0 - 4 + ((X1 - X0 + 8) * i) / 24, bot(u)]); } p.stroke(e, 0.13 * a, "#ff3d4a"); }); p.poly(br, null, 5.4);
    if (s.pud > 0) pudHat(p, s, cx + sw, t);
  });
};
/** THE PUDDING HAT: a broad square slab of green pudding that sits on the flat top of the helmet and wobbles as a whole; its soft edge ends high on the white crown */
const pudHat = (p: Pen, s: HeadS, x: number, t: number) => {
  const w = 0.98 * a, h = 0.52 * a, wo = (0.1 * s.hl + 0.06 * Math.sin(s.fl)) * a, q: P2[] = [], sq = 1 - 0.12 * s.hy, T0 = t - h * sq, B0 = t + 0.1 * a;
  q.push(...thru([x - w, B0], [x - w * 1.06 + wo * 0.4, (T0 + B0) / 2], [x - w * 0.9 + wo, T0 + 0.13 * a], 8), ...thru([x - w * 0.9 + wo, T0 + 0.13 * a], [x - w * 0.86 + wo, T0 + 0.02 * a], [x - w * 0.72 + wo, T0], 6).slice(1), ...thru([x - w * 0.72 + wo, T0], [x + wo, T0 - 0.05 * a], [x + w * 0.72 + wo, T0], 12).slice(1), ...thru([x + w * 0.72 + wo, T0], [x + w * 0.86 + wo, T0 + 0.02 * a], [x + w * 0.9 + wo, T0 + 0.13 * a], 6).slice(1), ...thru([x + w * 0.9 + wo, T0 + 0.13 * a], [x + w * 1.06 + wo * 0.4, (T0 + B0) / 2], [x + w, B0], 8).slice(1));
  for (let i = 1; i <= 20; i++) { const u = 1 - i / 10; q.push([x + w * u, B0 + 0.05 * a * Math.sin(i * 0.95) + 0.05 * a * (1 - u * u)]); }
  p.shadedFill(q, "#7fe03a", "#2f9a2c", s.lt, a, 0.3); p.clip(q, () => { glow(p, x - w * 0.4 + wo, T0 + 0.14 * a, 0.5 * a, "#e8ffa0", 0.85); p.g.lineCap = "round"; p.stroke([[x - w * 0.62 + wo, T0 + 0.12 * a], [x - w * 0.15 + wo, T0 + 0.1 * a]], 0.07 * a, rgba("#ffffff", 0.75)); }); p.poly(q, null, 5.4);
};
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look">, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, LR_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, LR_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); });
  } else { p.poly(E, LR_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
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
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, LR_PAL.oMouth, 5.5); return; }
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
    if (!seen(s, sd * 0.37)) continue; const bv = s.brow + (sd < 0 ? s.bL : s.bR), c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), y = c[1] - lerp(37, 43, wk) - bv * 0.95 - 11 * Math.min(1.35, s.eyeK), cr = (bv < -2 ? -bv * 0.7 : 0) - wy * 0.55;   // (cross: the inner ends dip)
    const A: P2 = [c[0] - sd * 18 * k, y + cr], B: P2 = [c[0] + sd * 23 * k, y + 5 + wy * 0.5], M: P2 = [c[0] + sd * 3 * k, (A[1] + B[1]) / 2 - 5];
    const q = thru(A, M, B, 12); p.g.lineCap = "round"; p.stroke(q, 9 + 7, hc); p.stroke(q, 9.5);
  }
};

/** THE HEAD at card point hc: hk = extra scale */
export const drawHead = (p: Pen, s: HeadS, hc: P2, hk = 1) => {
  const olS = p.ol, S0 = SPEC[s.who]; p.ol = 5; C0 = s.sym ? 0 : -0.1; const full = !!s.spin, back = full && Math.cos(s.yaw + s.spin) < 0;
  local(p, hc[0], hc[1], s.tilt, () => {
    const A0 = wrapA(s.yaw + s.spin), near = full ? (Math.abs(Math.sin(A0)) < 0.12 ? 0 : Math.sin(A0) > 0 === (Math.cos(A0) > 0 || true) ? -1 : 1) : s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.4) / 0.36, k = 1 + 0.24 * s.cheek * Math.exp(-u * u); return [x * k, y + 0.02 * a * s.cheek * Math.exp(-u * u)]; });
    hairBack(p, s); for (const sd of [-1, 1]) if (sd !== near) ear(p, s, sd);
    p.shadedFill(hp, S0.skin, mul(S0.skin, SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) if (seen(s, sd * 0.6)) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff5a7a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff6a84", 0.25 + 0.4 * s.blush), 0); }
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.5)"; g.fill("evenodd");
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    if (full) spinHair(p, s); else hairFront(p, s);
    if (near) ear(p, s, near);
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { if (!seen(s, sd * 0.37)) continue; const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = full ? c[0] : Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)), lk: P2 = [s.cross < 0 ? lerp(s.look[0], sd * 0.95, -s.cross) : lerp(s.look[0], -sd * 0.95, s.cross), s.look[1]]; local(p, ex, c[1] - 4 * s.eyeK, 0, () => { eye(p, { ...s, look: lk }, lid, cute, S0.lid, s.pupil); if (S0.lash && s.happy < 0.5 && lid < 0.8) for (const q of [0, 1]) { const an = -0.75 + q * 0.42, r0 = lerp(20, 27, cl01(s.wide)); p.stroke([[sd * Math.cos(an) * r0, Math.sin(an) * (r0 + 2)], [sd * Math.cos(an) * (r0 + 11), Math.sin(an) * (r0 + 11) - 2]], 5.5); } }, k * ek, ek); }
    brows(p, s); if (S0.glass) glasses(p, s, S0.glass);
    if (!back) { const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { const c = S0.skin === "#ffdcc0" ? ["#ff5a4a", "#d2342e"] : [mul(S0.skin, [1.02, 0.72, 0.66]), mul(S0.skin, [0.82, 0.5, 0.5])], q = 1; p.shadedFill(blobPts(0, 0, { a: 19 * q, b: 15.5 * q, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), c[0], c[1], s.lt, 18, 0.4); p.ell(0, 0, 19 * q, 15.5 * q, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); }); }
    if (S0.mo) moust(p, s, S0.mo);
    const m = W(s, 0, S0.mo ? 0.56 : 0.5), mk = sxAt(s, 0); if (!full || Math.cos(s.yaw + s.spin) > 0.52) local(p, m[0], m[1], 0, () => mouth(p, s.mouth, s.mk), full ? mk : Math.max(0.8, mk), 1);
    if (s.helmet) helmet(p, s);
  }, HEAD_K * hk);
  p.ol = olS;
};
