// OWNER: cast. THE HEADS of "Never annoy a crow" on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round head (W: yaw = the head turn, pitch = look
// up / down). The hair swings with hl / hy (kr_act's spring). Mouths are CLOSED (curves, a small dark "o"). wet = the huge shining dessert eyes.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, SH_SKIN, SH_HAIR, B_A, HEAD_K } from "./kr_kit";
import { KR_PAL, MouthK, Folk } from "./story";
import { SPEC } from "./kr_folk";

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
  /** the pupils look to the nose 0..1; the tuft stands; big wet shining eyes 0..1 */
  cross: number; tuft: boolean; wet: number;
  /** turning round himself (rad): the face slides round the side, then the back of the head */
  spin: number;
  /** the screen-left cheek squashed flat against the window frame 0..1 */
  press: number;
  hatY: number; hatX: number; hatR: number;
  /** his hair stands up in broad flat planes 0..1 (static!) */
  zap: number;
  /** the paper mask: -1 = none, else metres above its place on the face */
  mask: number;
  /** the hair has flown off; the brows too */
  bald: number; nob: number;
};
const a = B_A, C0 = -0.1, R = 1.03;
/** skin, skin shade of the ear, eyelid, hair, hair light */
export const FOLK = Object.fromEntries(Object.entries(SPEC).map(([k, v]) => [k, [v.skin, v.ear, v.lid, v.hair, v.hi]])) as Record<Folk, [string, string, string, string, string]>;
const CUR = { lid: "#efb79a" };
/** a point of the FACE (head radii; 0 = centre, y down) -> the turned + nodded head (units); dep = its cos (1 = facing us) */
const W = (s: HeadS, x: number, y: number): P2 => { const u = Math.max(-1, Math.min(1, (x - C0) / R)), an = Math.max(-1.57, Math.min(1.57, Math.asin(u) + s.yaw)); return [(C0 + Math.sin(an) * R + (s.press ? s.press * (0.07 - 0.1 * Math.max(0, 0.3 - x) + 0) : 0)) * a, (y - (s.press ? 0.05 * s.press * Math.max(0, y) * (x < 0 ? 1 : 0.4) : 0) + 0.13 * s.pitch * Math.cos(Math.asin(u)) * Math.sqrt(Math.max(0.1, 1 - y * y))) * a]; };
/** THE SQUASH: everything beyond the flat side (vertical on the screen, whatever the tilt) is pushed back and swells out above and below */
const PF = 0.8;
const flat = (s: HeadS, q: P2[]): P2[] => { if (s.press < 0.02) return q; const c = Math.cos(s.tilt), n = Math.sin(s.tilt); return q.map(([x, y]): P2 => { let u = x * c - y * n, v = x * n + y * c; const d = -u - PF * a; if (d > 0) { u += d * 0.9 * s.press; v *= 1 + 0.07 * s.press; } return [u * c + v * n, -u * n + v * c]; }); };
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
/** THE HAIR: one broad flat slab with a square-cut fringe of four strands. blow = the wind lifts the fringe and drags the slab to the lee side; wave / ph = it flaps like a rug (the flying hair of kr_cards.ts draws exactly this) */
export const beanHair = (p: Pen, s: HeadS, wave = 0, ph = 0) => {
  const col = FOLK[s.who][3], hd = mul(col, SH_HAIR), b = s.blow, wd = s.wind, sw = s.hl, up = s.hy, fl = Math.sin(s.fl) * b;
  const w = ([x, y]: P2): P2 => { const h = Math.max(0, -y - 0.5), t = cl01((x * wd + 1) / 2); return [x + (sw * 1.1 + wd * b * 0.34) * h, y - 0.16 * up * h + b * (0.1 * h - 0.05 * fl * t * h) + wave * 0.13 * Math.sin(x * 2.6 - ph)]; };
  const O = (q: P2[]) => q.map((v) => { const r = w(v); return [r[0] * a, r[1] * a] as P2; }), I = (q: P2[]) => q.map((v) => W(s, ...w(v)));
  const L = b * 0.2, S1 = (x0: number, x1: number, y: number, k: number): P2[] => { const g = L * (0.7 + 0.3 * Math.sin(s.fl * 1.1 + k)), d = wd * b * 0.1; return [[x0 + d, y - g], [x1 + d, y - g]]; };
  const top: P2[] = [...thru([-1.1, 0.0], [-1.17, -0.42], [-1.1, -0.84], 8), ...thru([-1.08, -0.92], [-1.0, -1.1], [-0.76, -1.15], 6), ...thru([-0.7, -1.16], [0.02, -1.235], [0.66, -1.17], 10), ...thru([0.72, -1.16], [0.92, -1.08], [0.96, -0.86], 6), ...thru([0.97, -0.78], [0.99, -0.42], [0.93, -0.04], 8)];
  const low: P2[] = [[0.9, -0.03], [0.86, -0.34], ...S1(0.8, 0.42, -0.5, 0), ...S1(0.42, 0.0, -0.57, 1), ...S1(0.0, -0.44, -0.5, 2), ...S1(-0.44, -0.8, -0.42, 3), [-0.88, -0.24], [-1.0, 0.0]];
  const Q = [...O(top), ...I(low)]; skull(p, s, col); p.gradFill(Q, col, hd, s.lt, 0.3);
  p.clip(Q, () => { p.g.lineCap = "butt"; p.stroke(O([[-0.86, -0.98], [-0.2, -1.09], [0.5, -1.05]]), 0.085 * a, rgba(FOLK[s.who][4], 0.9)); p.stroke(O([[-0.94, -0.74], [-0.5, -0.8]]), 0.06 * a, rgba(FOLK[s.who][4], 0.6)); for (const [x, y] of [[0.42, -0.57], [0.0, -0.57], [-0.44, -0.5]] as P2[]) p.stroke(I([[x, y - 0.03], [x + 0.05, y - 0.3]]), 0.035 * a, rgba(INK, 0.35)); });
  p.poly(Q, null, 5.5);
};

/** THE STORM IN THE HAIR: three broad flat locks stream out behind the head, all to the lee side (wind + 1 = to screen-right) */
const locks = (p: Pen, s: HeadS) => {
  const k = Math.min(1, s.blow); if (k < 0.05) return; const c = FOLK[s.who][3], dk = mul(c, SH_HAIR), sd = s.wind, big = 1;
  for (const [y0, y1, L0, ph] of [[-0.4, -0.04, 0.42, 2], [-0.76, -0.34, 0.6, 0.9], [-1.14, -0.7, 0.72, 0]] as [number, number, number, number][]) { const L = L0 * big * k, q = Math.sin(s.fl + ph) * 0.085 * k, W1 = (x: number, y: number): P2 => [(C0 + sd * x) * a, y * a], tip = W1(0.94 + L, (y0 + y1) / 2 + 0.02 + q), t2 = W1(0.92 + L, (y0 + y1) / 2 + 0.13 + q), Q: P2[] = [W1(0.4, y0), ...thru(W1(0.6, y0), W1(0.9 + L * 0.42, y0 + 0.0 - q * 0.6), tip, 10), ...thru(t2, W1(0.86 + L * 0.4, y1 + 0.05 - q * 0.5), W1(0.7, y1), 10), W1(0.4, y1)]; p.gradFill(Q, c, dk, s.lt, 0.35); p.poly(Q, null, 5); }
};
/** BEAN's broad flat square picnic hat: a wide straight brim, a low square crown, a checked band (hatX / hatY in metres off the head, hatR = its tilt) */
const beanHat = (p: Pen, s: HeadS) => {
  const m = a / 0.22, X = (x: number, y: number): P2 => [x * a, y * a], yw = Math.sin(s.yaw), P = KR_PAL, q = 0.05 * yw;
  local(p, (-0.09 + 0.05 * yw + s.hl * 0.18) * a + s.hatX * m, (-0.86 + 0.05 * s.pitch - 0.05 * s.hy) * a - s.hatY * m, s.hatR + s.hl * 0.25, () => {
    const C: P2[] = [X(-0.9 + q, 0.02), X(-0.86 + q, -0.4), X(-0.8 + q, -0.44), X(0.8 + q, -0.44), X(0.86 + q, -0.4), X(0.9 + q, 0.02)]; p.gradFill(C, P.hat, P.hatDk, s.lt, 0.4);
    p.clip(C, () => { p.poly([X(-1, -0.4), X(1, -0.4), X(1, -0.33), X(-1, -0.33)], rgba(P.hatHi, 0.9), 0); p.poly([X(-1, -0.22), X(1, -0.22), X(1, 0.03), X(-1, 0.03)], "#fff2d0", 4.5); for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) p.poly([X(-0.99 + i * 0.22 + q * 3, -0.22 + j * 0.11), X(-0.77 + i * 0.22 + q * 3, -0.22 + j * 0.11), X(-0.77 + i * 0.22 + q * 3, -0.11 + j * 0.11), X(-0.99 + i * 0.22 + q * 3, -0.11 + j * 0.11)], "#e8483c", 0); }); p.poly(C, null, 5);
    const B: P2[] = [X(-1.24 + q * 2, -0.02), X(1.24 + q * 2, -0.02), X(1.28 + q * 2, 0.05), X(1.24 + q * 2, 0.13), X(-1.24 + q * 2, 0.13), X(-1.28 + q * 2, 0.05)]; p.gradFill(B, P.hat, P.hatDk, s.lt, 0.5); p.clip(B, () => p.poly([X(-1.4, -0.02), X(1.4, -0.02), X(1.4, 0.03), X(-1.4, 0.03)], rgba(P.hatHi, 0.9), 0)); p.poly(B, null, 5);
  });
};
/** hair + hat */
const hairFront = (p: Pen, s: HeadS) => { beanHair(p, s); if (s.who === "bean") beanHat(p, s); if (s.who === "sa") goggles(p, s); };
const R4 = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0 * a, y0 * a], [x1 * a, y0 * a], [x1 * a, y1 * a], [x0 * a, y1 * a]];
/** square goggles pushed up into the hair */
const goggles = (p: Pen, s: HeadS) => { const q = 0.25 * Math.sin(s.yaw); p.poly(R4(-1.13, -0.86, 0.97, -0.72), "#ffb52e", 5); for (const x of [-0.4, 0.3]) { p.poly(R4(x - 0.31 + q, -1.0, x + 0.31 + q, -0.6), "#ffb52e", 5); p.poly(R4(x - 0.22 + q, -0.92, x + 0.22 + q, -0.68), "#7ce0e8", 4); p.poly(R4(x - 0.16 + q, -0.88, x + 0.0 + q, -0.82), "#ffffff", 0); } };
/** square glasses on the nose */
const glasses = (p: Pen, s: HeadS) => { const c = [W(s, -0.4, -0.05), W(s, 0.4, -0.05)]; p.g.lineJoin = "round"; for (const [x, y] of c) p.poly([[x - 42, y - 40], [x + 42, y - 40], [x + 42, y + 38], [x - 42, y + 38]], null, 9); p.stroke([[c[0][0] + 42, c[0][1] - 6], [c[1][0] - 42, c[1][1] - 6]], 9); };
/** THE MASK: a broad flat square of green paper with huge painted brows; two square holes, his own eyes in them */
const paperMask = (p: Pen, s: HeadS) => { const t = W(s, 0, 0.1)[0], up = (s.mask * a) / 0.22, E = (x: number, y: number): P2 => [x * a + t, y * a - up], Q = (v: number[][]) => v.map(([x, y]) => E(x, y));
  const M0 = Q([[-1.2, -0.9], [1.2, -0.94], [1.23, 0.92], [0.98, 1.04], [-1.18, 1.0]]); p.gradFill(M0, "#62cc60", "#1f9a5c", s.lt, 0.4); p.clip(M0, () => { p.poly(Q([[-1.3, -0.96], [1.3, -0.96], [1.3, -0.84], [-1.3, -0.84]]), "#b4f08c", 0); p.poly(Q([[-1.3, 0.72], [1.3, 0.78], [1.3, 1.2], [-1.3, 1.2]]), rgba("#0c6848", 0.35), 0); }); p.poly(M0, null, 6); p.poly(Q([[1.23, 0.92], [0.98, 1.04], [0.96, 0.86]]), "#d4ffb0", 4.5);
  const j = s.brow > 10 ? -0.06 : 0; p.poly(Q([[-1.06, -0.76 + j], [-0.1, -0.44 + j], [-0.1, -0.24 + j], [-1.06, -0.52 + j]]), "#20183c", 0); p.poly(Q([[1.06, -0.76 + j], [0.1, -0.44 + j], [0.1, -0.24 + j], [1.06, -0.52 + j]]), "#20183c", 0);
  for (const sd of [-1, 1]) { p.poly(Q([[sd * 0.42 - 0.36, -0.28], [sd * 0.42 + 0.36, -0.28], [sd * 0.42 + 0.36, 0.28], [sd * 0.42 - 0.36, 0.28]]), SPEC[s.who].skin, 6); p.poly(Q([[sd * 0.82 - 0.15, 0.4], [sd * 0.82 + 0.15, 0.4], [sd * 0.82 + 0.15, 0.54], [sd * 0.82 - 0.15, 0.54]]), "#ff8a5c", 0); }
  p.poly(Q([[-0.2, 0.3], [0.2, 0.3], [0.26, 0.48], [-0.26, 0.48]]), "#ffd23a", 5); p.stroke(Q([[-0.5, 0.74], [-0.3, 0.68], [0, 0.72], [0.3, 0.68], [0.5, 0.74]]), 9);
  if (s.mask < 0.02) for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = E(sd * 0.42, 0); local(p, c[0], c[1], 0, () => eye(p, s, lid, 0, SPEC[s.who].lid, s.pupil), 1.08); } };
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look" | "wet">, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, KR_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, KR_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); if (s.wet > 0.02) { p.ell(px, py + pr * 0.56, pr * 0.62, pr * 0.3, rgba("#ffb84a", 0.75 * s.wet), 0); p.dot(px - pr * 0.3, py - pr * 0.36, pr * 0.42 * (0.6 + 0.4 * s.wet), WHITE); p.dot(px + pr * 0.4, py + pr * 0.3, pr * 0.24, WHITE); p.ell(cx, cy + ry * 0.86, rx * 0.8, ry * 0.2, rgba("#a8ecff", 0.9 * s.wet), 0); } });
  } else { p.poly(E, KR_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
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
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, KR_PAL.oMouth, 5.5); return; }
  if (m === "grin") { const e = Math.max(k, Math.min(1.6, k0)), w = 24 + 14 * e, d = 13 + 13 * e; cv(w, (u) => -4 + d * (1 - u * u), 8.5); for (const sd of [-1, 1]) p.stroke(thru([sd * (w - 5), -9], [sd * (w + 3), -6], [sd * (w + 4), 2], 6), 6); return; }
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
export const drawHead = (p: Pen, s0: HeadS, hc: P2, hk = 1) => {
  const sp = Math.atan2(Math.sin(s0.spin), Math.cos(s0.spin)), s = s0.spin ? { ...s0, yaw: Math.max(-1.05, Math.min(1.05, s0.yaw + sp)) } : s0;
  const olS = p.ol, S0 = SPEC[s.who]; p.ol = 5;
  local(p, hc[0], hc[1], s.tilt, () => {
    const near = s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = flat(s, blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.4) / 0.36, k = 1 + 0.24 * s.cheek * Math.exp(-u * u); return [x * k, y + 0.02 * a * s.cheek * Math.exp(-u * u)]; }));
    if (!s.bald) locks(p, s); for (const sd of [-1, 1]) if (sd !== near && !(sd < 0 && s.press > 0.25)) ear(p, s, sd);
    p.shadedFill(hp, S0.skin, mul(S0.skin, SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff5a7a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff6a84", 0.25 + 0.4 * s.blush), 0); }
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.5)"; g.fill("evenodd");
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    hairFront(p, s);
    if (near && !(near < 0 && s.press > 0.25)) ear(p, s, near);
    if (s.press > 0.05) { // the swollen cheek, a soft fold beside the mouth
      const c = W(s, -0.5, 0.4), k = s.press; p.clip(hp, () => { glow(p, c[0], c[1], 0.36 * a, "#ff5f7c", 0.5 * k); p.ell(c[0] - 6, c[1], 0.25 * a, 0.2 * a, rgba("#ff9aa4", 0.55 * k), 0); p.ell(c[0] - 2, c[1] - 0.1 * a, 0.12 * a, 0.045 * a, rgba(WHITE, 0.6 * k), 0); }); p.g.lineCap = "round"; p.stroke(thru([c[0] + 0.24 * a, c[1] - 0.12 * a], [c[0] + 0.3 * a, c[1] + 0.02 * a], [c[0] + 0.22 * a, c[1] + 0.14 * a], 8), 5 * k); }
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)), lk: P2 = [lerp(s.look[0], -sd * 0.95, s.cross), s.look[1]]; local(p, ex, c[1] - 4 * s.eyeK, 0, () => { eye(p, { ...s, look: lk }, lid, cute, S0.lid, s.pupil); if (S0.lash && s.happy < 0.5 && lid < 0.8) for (const q of [0, 1]) { const an = -0.75 + q * 0.42, r0 = lerp(20, 27, cl01(s.wide)); p.stroke([[sd * Math.cos(an) * r0, Math.sin(an) * (r0 + 2)], [sd * Math.cos(an) * (r0 + 11), Math.sin(an) * (r0 + 11) - 2]], 5.5); } }, k * ek, ek); }
    if (!s.nob) brows(p, s);
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { const c = S0.skin === "#ffdcc0" ? ["#ff5a4a", "#d2342e"] : [mul(S0.skin, [1.02, 0.72, 0.66]), mul(S0.skin, [0.82, 0.5, 0.5])], q = 1; p.shadedFill(blobPts(0, 0, { a: 19 * q, b: 15.5 * q, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), c[0], c[1], s.lt, 18, 0.4); p.ell(0, 0, 19 * q, 15.5 * q, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    const m = W(s, 0, 0.5), mk = sxAt(s, 0); local(p, m[0], m[1], 0, () => mouth(p, s.mouth, s.mk), Math.max(0.8, mk), 1); if (s.who === "sc") glasses(p, s); if (s.mask >= 0) paperMask(p, s);
  }, HEAD_K * hk);
  p.ol = olS;
};

/** a face for the archive's pictures (drawn with the very same head) */
export const faceS = (o: Partial<HeadS> = {}): HeadS => ({ who: "bean", lt: -2.3, yaw: 0.1, pitch: 0, tilt: -0.04, lidL: 0, lidR: 0, look: [0.3, -0.3], wide: 0.9, happy: 0, brow: 15, mouth: "wobble", mk: 1.3, blush: 1, hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, cheek: 0, rim: "#ffd890", ear: 0, blow: 0, eyeK: 1.1, fl: 0, pupil: 0.65, wind: -1, cross: 0, tuft: true, wet: 0, spin: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, mask: -1, bald: 0, nob: 0, ...o });
