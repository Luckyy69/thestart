// OWNER: cast. THE HEADS of "Mint": BEAN and MINI on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round head (W: yaw = the head turn, pitch = look
// up / down). The hair swings with hl / hy (my_act's spring). Mouths are CLOSED (curves, a small dark "o"). BEAN = a flat straw hat (snow on it when frozen), sweat at the brow, the green foam moustache in the bathroom; MINI = square glasses in the hair.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, SH_SKIN, SH_HAIR, B_A, SKIN_B, HAIR, HEAD_K } from "./my_kit";
import { MY_PAL, MouthK, Folk, LOOP_N, TOTAL } from "./story";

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
  /** the hat is on; sweat 0..1; frost 0..1; the foam moustache 0..1 + its wobble; the frame clock */
  hat: boolean; sweat: number; frost: number; foam: number; foamW: number; fk: number;
};
const a = B_A, C0 = -0.1, R = 1.03;
/** skin, skin shade of the ear, eyelid, hair, hair light */
export const FOLK: Record<HeadS["who"], [string, string, string, string, string]> = { bean: [SKIN_B, "#e8907a", "#efb79a", HAIR, "#a8653c"], mini: [SKIN_B, "#e8907a", "#efb79a", HAIR, "#a8653c"] };
const CUR = { hair: "#a4532a", hi: "#c9773f", lid: "#efb79a" };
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
  const col = HAIR, hd = mul(col, SH_HAIR), q = (x: number, y: number) => W(s, x, y), nz = Math.min(1, Math.abs(s.yaw) / 0.3), sw = s.hl, up = s.hy;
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
/** THE STRAW HAT: a wide flat brim seen a little from above, a low flat crown, a plain cobalt band; frost 0..1 = snow lies on the crown and all along the brim */
const drawHat = (p: Pen, s: HeadS) => {
  const C = MY_PAL.straw, D = MY_PAL.strawDk, H = MY_PAL.strawHi, g = p.g, sh = s.yaw * 0.12 * a, lift = -0.06 * a * Math.max(-0.4, s.hy) - 0.04 * a * s.pitch, z = cl01(s.frost);
  // its shadow on the forehead
  local(p, 0, lift, 0.12 * s.hl, () => {
    const cx = C0 * a * 0.6 + sh, cy = -0.86 * a, rx = 1.62 * a, ry = (0.27 - 0.07 * s.pitch) * a, br: P2[] = Array.from({ length: 72 }, (_, i) => { const t = (i / 72) * Math.PI * 2, w = 1 + 0.008 * Math.sin(t * 11) + 0.006 * Math.sin(t * 17 + 1); return [cx + Math.cos(t) * rx * w, cy + (0.03 * a * Math.cos(2 * t)) + Math.sin(t) * ry * w]; });
    p.poly(br.map(([x, y]): P2 => [x, y + 0.055 * a]), D, 5.4); p.shadedFill(br, C, mul(C, [0.92, 0.8, 0.72]), s.lt, a * 1.5, 0.3);
    p.clip(br, () => { g.lineCap = "butt"; for (let k = 1; k < 6; k++) { const q = 1 - k * 0.085; g.beginPath(); g.ellipse(cx, cy, rx * q, ry * q, 0, 0, 7); g.lineWidth = 0.022 * a; g.strokeStyle = rgba(k % 2 ? D : H, k % 2 ? 0.55 : 0.8); g.stroke(); } for (let k = 0; k < 40; k++) { const t = (k / 40) * 6.283, c = Math.cos(t), n = Math.sin(t); p.stroke([[cx + c * rx * 0.6, cy + n * ry * 0.6], [cx + c * rx * 0.99, cy + n * ry * 0.99]], 0.014 * a, rgba(D, 0.42)); } glow(p, cx - 0.9 * a, cy, 0.7 * a, "#fff6d0", 0.55); });
    p.poly(br, null, 5.4);
    // the crown
    const w0 = 0.9 * a, w1 = 0.8 * a, yb = cy + 0.03 * a, t = -1.5 * a, sw = 0.1 * s.hl * a, bow = 0.13 * a, crown: P2[] = [[cx - w0, yb], ...thru([cx - w0, yb - 0.05 * a], [cx - w0 * 0.98 + sw * 0.5, yb - 0.36 * a], [cx - w1 + sw, t + 0.06 * a], 7), ...thru([cx - w1 + sw, t + 0.05 * a], [cx + sw, t - 0.07 * a], [cx + w1 + sw, t + 0.05 * a], 16), ...thru([cx + w1 + sw, t + 0.06 * a], [cx + w0 * 0.98 + sw * 0.5, yb - 0.36 * a], [cx + w0, yb - 0.05 * a], 7), ...thru([cx + w0, yb], [cx, yb + bow * 1.15], [cx - w0, yb], 16)];
    p.shadedFill(crown, C, D, s.lt, a * 1.0, 0.35); p.clip(crown, () => {
      for (let k = 0; k < 6; k++) { const y = yb - (0.06 + 0.1 * k) * a; p.stroke(thru([cx - w0 * 1.1, y], [cx, y + bow * 1.1], [cx + w0 * 1.1, y], 14), 0.02 * a, rgba(k % 2 ? H : D, 0.5)); } for (let k = -9; k <= 9; k++) { const x = cx + Math.sin((k / 9.5) * 1.5) * w0; p.stroke([[x, yb + bow], [cx + (x - cx) * 0.9 + sw, t]], 0.013 * a, rgba(D, 0.4)); }
      const bd: P2[] = [...thru([cx - w0 * 1.1, yb - 0.24 * a], [cx, yb - 0.24 * a + bow * 1.1], [cx + w0 * 1.1, yb - 0.24 * a], 14), ...thru([cx + w0 * 1.1, yb + 0.0 * a], [cx, yb + bow * 1.2], [cx - w0 * 1.1, yb + 0.0 * a], 14)]; p.poly(bd, MY_PAL.band, 4.4); p.stroke(thru([cx - w0, yb - 0.17 * a], [cx, yb - 0.17 * a + bow], [cx + w0, yb - 0.17 * a], 14), 0.035 * a, rgba("#9fc0ff", 0.75)); glow(p, cx - 0.45 * a, t + 0.16 * a, 0.5 * a, "#fff8dc", 0.7);
    }); p.poly(crown, null, 5.4);
    if (z > 0.02) {   // SNOW: a thick soft blanket on the crown, a ring of it along the front of the brim
      const top: P2[] = [], n = 20; for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1; top.push([cx + sw + u * w1 * 1.09, t + 0.08 * a * u * u - (0.05 + 0.17 * z * Math.sqrt(1 - u * u * 0.96)) * a]); } for (let i = n; i >= 0; i--) { const u = (i / n) * 2 - 1; top.push([cx + sw + u * w1 * 1.09, t + (0.05 + 0.15 * z * (0.6 + 0.4 * Math.sin(i * 1.35))) * a]); }
      const Sn = (q: P2[], R: number) => { p.shadedFill(q, "#ffffff", "#b4d8fa", s.lt, a * R, 0.35); p.poly(q, null, 5); }; Sn(top, 1.1); const lo: P2[] = [], up: P2[] = []; for (let i = 0; i <= 26; i++) { const th = Math.PI * (1.03 - 1.06 * (i / 26)), c = Math.cos(th), q = Math.max(0, Math.sin(th)); lo.push([cx + c * rx * 1.035, cy + 0.03 * a * Math.cos(2 * th) + q * ry + (0.045 + 0.1 * z * (0.55 + 0.45 * Math.sin(i * 1.5))) * a]); up.push([cx + c * rx * 0.97, cy + 0.03 * a * Math.cos(2 * th) + q * ry * 0.8 - 0.13 * z * a]); } Sn([...up, ...lo.reverse()], 2.0);
    }
  });
};
/** THE FOAM MOUSTACHE: strongly mint-green, neat, only on the upper lip: two leaf-like halves with a turned-up point, a soft scalloped foam edge, a few round bubbles; it never drips */
const foamMo = (p: Pen, s: HeadS) => {
  const m = W(s, 0, 0.325), k = s.foam, nz = Math.sin(s.yaw) * 6, kx = Math.max(0.86, sxAt(s, 0)); local(p, m[0] + nz, m[1] + 1.5 * s.pitch, 0, () => {
    for (const sd of [-1, 1]) local(p, 0, 0, sd * s.foamW, () => {
      const L = 0.64 * a, H = 0.165 * a, top = thru([0, -H * 0.42], [sd * L * 0.42, -H * 0.98], [sd * L, H * 0.02], 18), bot = thru([sd * L, H * 0.02], [sd * L * 0.52, H * 0.98], [0, H * 0.66], 18), bump = (q: P2[], am: number) => q.map(([x, y], i): P2 => [x, y + am * Math.abs(Math.sin(i * 0.52)) * Math.sin((Math.PI * i) / (q.length - 1)) ** 0.5]), q: P2[] = [...bump(top, -4), ...bump(bot, 5).slice(1)];
      p.shadedFill(q, "#35e092", "#0fa565", s.lt, L * 0.75, 0.3); p.clip(q, () => { p.stroke(thru([sd * 8, H * 0.1], [sd * L * 0.45, H * 0.02], [sd * L * 0.92, H * 0.06], 10), 4.5, rgba("#b4ffd8", 0.95)); p.stroke(thru([sd * 12, -H * 0.42], [sd * L * 0.4, -H * 0.72], [sd * L * 0.74, -H * 0.36], 10), 6, rgba("#c8ffe2", 0.7)); for (const [u, y, r] of [[0.3, 0.5, 4.5], [0.56, 0.42, 3.4]]) p.ell(sd * L * u, H * y, r, r, rgba("#c8ffe2", 0.9), 0); }); p.poly(q, null, 5);
    });
  }, k * kx, k);
};
/** sweat: three round drops that slide down the temples and are gone before the cheek */
const sweatDrops = (p: Pen, s: HeadS) => { for (let i = 0; i < 4; i++) { const sd = i % 2 ? 1 : -1, u = (((s.fk * LOOP_N) / 4 / TOTAL + i * 0.29) % 1 + 1) % 1, c = W(s, sd * (0.78 + 0.05 * (i >> 1)), -0.42 + 0.62 * u * u), k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4) * s.sweat; if (k < 0.05) continue; const r = (8.5 + 2 * (i >> 1)) * k; p.ell(c[0], c[1], r, r * 1.14, "#aeeaff", 4); p.ell(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.32, r * 0.26, "#ffffff", 0); } };
/** MINI's reading glasses on the hair: one wide bar with two SQUARE panes */
const miniGlasses = (p: Pen, s: HeadS) => {
  const col = "#ffb52e", y = -0.72 - 0.06 * s.hy; const P4 = (x0: number, x1: number, y0: number, y1: number): P2[] => [W(s, x0, y0), W(s, x1, y0), W(s, x1, y1), W(s, x0, y1)]; const g = p.g; g.lineJoin = "round"; g.lineCap = "round";
  for (const sd of [-1, 1]) { const x0 = sd * 0.08 - 0.02, x1 = sd * 0.52 - 0.02, q = P4(Math.min(x0, x1), Math.max(x0, x1), y - 0.13, y + 0.15); p.poly(q, "#bfeaff", 17); g.save(); p.path(q, true); g.lineWidth = 9; g.strokeStyle = col; g.stroke(); g.restore(); p.stroke([[q[0][0] + 0.07 * a, q[0][1] + 0.15 * a], [q[0][0] + 0.16 * a, q[0][1] + 0.06 * a]], 6, rgba(WHITE, 0.95)); }
  const b0 = W(s, -0.1, y - 0.02), b1 = W(s, 0.06, y - 0.02); p.stroke([b0, b1], 15); p.stroke([b0, b1], 7, col);
};
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look">, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, MY_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, MY_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); });
  } else { p.poly(E, MY_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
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
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, MY_PAL.oMouth, 5.5); return; }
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
  const wk = cl01(s.wide), hc = "#9a6a48", wy = s.worry;
  for (const sd of [-1, 1]) {
    const bv = s.brow + (sd < 0 ? s.bL : s.bR), c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), y = c[1] - lerp(37, 43, wk) - bv * 0.95 - 11 * Math.min(1.35, s.eyeK), cr = (bv < -2 ? -bv * 0.7 : 0) - wy * 0.55;   // (cross: the inner ends dip)
    const A: P2 = [c[0] - sd * 18 * k, y + cr], B: P2 = [c[0] + sd * 23 * k, y + 5 + wy * 0.5], M: P2 = [c[0] + sd * 3 * k, (A[1] + B[1]) / 2 - 5];
    const q = thru(A, M, B, 12); p.g.lineCap = "round"; p.stroke(q, 9 + 7, hc); p.stroke(q, 9.5);
  }
};
/** THE HEAD at card point hc: hk = extra scale */
export const drawHead = (p: Pen, s: HeadS, hc: P2, hk = 1) => {
  const olS = p.ol; p.ol = 5;
  local(p, hc[0], hc[1], s.tilt, () => {
    const near = s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.4) / 0.36, k = 1 + 0.24 * s.cheek * Math.exp(-u * u); return [x * k + s.wind * 0.075 * a * s.blow * Math.exp(-u * u) * (1 + 0.35 * Math.sin(s.fl + y * 0.05)) , y + 0.02 * a * s.cheek * Math.exp(-u * u)]; });
    for (const sd of [-1, 1]) if (sd !== near) ear(p, s, sd);
    p.shadedFill(hp, FOLK[s.who][0], mul(FOLK[s.who][0], SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, s.frost > 0.5 ? "#7ab8ff" : "#ff7a8a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba(s.frost > 0.5 ? "#8ac4ff" : "#ff7d90", 0.25 + 0.4 * s.blush), 0); }
      // cheeks full of air: two round soft bulges with their inner fold
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      // (frozen: a cold blue veil from the chin up)
      if (s.frost > 0.02) glow(p, 0, 1.1 * a, 1.5 * a, "#6fb6ff", 0.42 * s.frost);
      // a soft rim of light on the key side
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.6)"; g.fill("evenodd");
      // the back light of the place, on the far edge (it lifts the head off the picture)
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    if (s.hat) p.clip(hp, () => { const q = W(s, 0, -0.62); p.ell(q[0], q[1] - 0.02 * a, 1.3 * a, 0.3 * a, rgba(s.frost > 0.5 ? "#3a6ac8" : "#8a2a4a", 0.32), 0); });
    beanHair(p, s, !s.hat);
    if (s.who === "mini") miniGlasses(p, s);
    if (near) ear(p, s, near);
    if (s.hat) drawHat(p, s);
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)); local(p, ex, c[1] - 4 * s.eyeK, 0, () => eye(p, s, lid, cute, FOLK[s.who][2], s.pupil), k * ek, ek); }
    brows(p, s);
    // the round red ball nose rides a little in front of the face
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { p.shadedFill(blobPts(0, 0, { a: 19, b: 15.5, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), s.frost > 0.5 ? "#6f9cff" : "#ff5a4a", s.frost > 0.5 ? "#3a62d8" : "#d2342e", s.lt, 18, 0.4); p.ell(0, 0, 19, 15.5, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    const m = W(s, 0, 0.5), mk = sxAt(s, 0); local(p, m[0] + s.wind * 9 * s.blow, m[1] + 2 * s.blow * Math.sin(s.fl), -s.wind * 0.12 * s.blow, () => mouth(p, s.mouth, s.mk), Math.max(0.8, mk), 1);
    if (s.foam > 0.02) foamMo(p, s); if (s.sweat > 0.03) sweatDrops(p, s);
  }, HEAD_K * hk);
  p.ol = olS;
};
