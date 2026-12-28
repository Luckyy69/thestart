// OWNER: cast. THE HEADS of "Mirrors do NOT flip left and right" on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round head (W: yaw = the head turn, pitch = look
// up / down). The hair swings with hl / hy (mx_act's spring). Mouths are CLOSED (curves, a small dark "o"). wet = the huge shining dessert eyes.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, rrect, SH_SKIN, SH_HAIR, B_A, HEAD_K } from "./mx_kit";
import { MX_PAL, MouthK, Folk } from "./story";
import { SPEC } from "./mx_folk";
import { seamAt, stitch, label } from "./mx_body";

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
  /** the hat: lifted, pushed aside (m), turned (rad); the clothes inside out; the antlers squeezed 0..1 */
  hatY: number; hatX: number; hatR: number; inv: number; sqz: number;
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
const beanHair = (p: Pen, s: HeadS, tuft = true) => {
  const col = FOLK[s.who][3], hd = mul(col, SH_HAIR), q = (x: number, y: number) => W(s, x, y), nz = Math.min(1, Math.abs(s.yaw) / 0.3), sw = s.hl, up = s.hy;
  const seg = (A: P2, K: P2, B: P2, n = 8) => thru(q(...A), q(...K), q(...B), n).slice(1);
  const L0 = q(-1, 0), R0 = q(0.92, -0.03);
  const cap0: P2[] = [
    ...thru([-1.1 * a, -0.02 * a], [-0.86 * a, -0.88 * a], [0.02 * a, -1.05 * a], 12), ...thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 12).slice(1),
    ...(s.yaw < 0 ? [[0.95 * a, 0.2 * a * nz] as P2, [R0[0], R0[1] + 0.2 * a * nz] as P2] : []), R0,
    ...seg([0.92, -0.03], [0.88, -0.4], [0.6, -0.56], 6), ...seg([0.6, -0.56], [0.1, -0.74], [-0.42, -0.42], 14), q(-0.5, -0.54), ...seg([-0.5, -0.54], [-0.84, -0.34], [-1, 0], 6),   // (ONE sweep, parted on the right, falling to the left)
    ...(s.yaw > 0 ? [[L0[0], L0[1] + 0.2 * a * nz] as P2, [-1.11 * a, 0.2 * a * nz] as P2] : []),
  ]; const cap = flat(s, cap0);
  skull(p, s, col); p.gradFill(cap, col, hd, s.lt, 0.3);
  p.clip(cap, () => { p.g.lineCap = "round"; p.stroke(thru([-0.74 * a, -0.56 * a], [-0.5 * a, -0.86 * a], [-0.08 * a, -0.92 * a], 10), 0.1 * a, rgba("#a8653c", 0.75)); });
  p.poly(cap, null, 5);
  if (!tuft) return;
  // THE TUFT: one big soft wave from the parting, falling over to screen-LEFT (it whips after the head; a wind from the left throws the whole wave over to the right)
  const tk = 1;
  const bw = s.blow, wd = s.wind, wr = wd > 0 ? 1 : 0, fl = Math.sin(s.fl) * bw, bl = wd < 0 ? bw : 0;
  const X = (x: number, y: number): P2 => { const h = Math.max(0, -y - 0.95), t = cl01((0.5 - x) / 1.6), x1 = x + sw * h * 1.5 - bl * (0.4 * h + 0.42 * t * t), x2 = 0.1 - (x - 0.1) * 0.98; return [(x1 + (x2 - x1) * wr) * a, (-0.86 + (y + 0.86) * tk - 0.3 * up * h - 0.42 * Math.sin(wr * Math.PI) * t + bl * (0.24 * h + (0.1 + 0.16 * fl) * t * t) + wr * t * t * (0.06 + 0.14 * fl)) * a]; };
  const T: P2[] = [...thru(X(0.52, -0.9), X(0.27, -1.43), X(-0.3, -1.53), 14), ...thru(X(-0.3, -1.53), X(-0.86, -1.58), X(-1.1, -1.12), 14).slice(1), ...thru(X(-1.1, -1.12), X(-0.76, -1.24), X(-0.42, -0.96), 12).slice(1)];
  p.gradFill([...T, X(0.02, -0.86)], col, hd, s.lt, 0.3);
  p.stroke(thru(X(0.24, -1.12), X(-0.12, -1.38), X(-0.66, -1.37), 12), 0.085 * a, rgba("#c07a48", 0.9)); p.stroke(thru(X(0.3, -1.0), X(0.0, -1.17), X(-0.46, -1.17), 10), 0.03 * a, rgba("#3f2014", 0.55)); p.stroke(T, 5.5);
};

/** the back of the head: hair all over; turned a little, a slice of cheek with the ear, further round the nose and the eye too */
const backHead = (p: Pen, s: HeadS, hp: P2[]) => {
  const c = FOLK[s.who][3], g = p.g, sg = Math.sign(s.yaw) || 1, T = Math.abs(s.yaw), al = T - 1.62;   // (al = where the hair ends, seen from above: PI / 2 = nothing of the cheek shows)
  p.gradFill(hp, c, mul(c, SH_HAIR), s.lt, 0.35); p.clip(hp, () => { g.lineCap = "round"; p.stroke(thru([-0.82 * a, -0.1 * a], [-0.72 * a, -0.6 * a], [-0.24 * a, -0.86 * a], 10), 0.1 * a, rgba(FOLK[s.who][4], 0.7)); });
  if (al < 1.35) { const e = Math.sin(al), skin = SPEC[s.who].skin, X = (x: number) => (C0 + sg * x * R) * a, Q: P2[] = [[X(e + 0.1), -0.46 * a], ...thru([X(e + 0.02), -0.4 * a], [X(e - 0.02), 0.0], [X(e - 0.02), 0.3 * a], 8), ...thru([X(e - 0.02), 0.3 * a], [X(e - 0.12), 0.62 * a], [X(e - 0.34), 1.1 * a], 8).slice(1), [X(2), 1.2 * a], [X(2), -0.46 * a]];
    p.clip(hp, () => { p.poly(Q, skin, 5); const ck = Math.min(0.97, Math.sin(Math.min(1.57, T - 0.62))); glow(p, X(Math.max(e + 0.12, ck)), 0.33 * a, 0.24 * a, "#ff5a7a", 0.5); });
    if (T < 1.93) { const x = X(0.86), y = -0.05 * a; g.lineCap = "round"; p.ell(x, y, 11, 21, "#ffffff", 5); p.dot(x + sg * 3, y, 8, INK); p.stroke([[x - sg * 14, y - 40], [x + sg * 10, y - 44]], 9.5); }
    if (T < 2.1) p.ell(X(1.0 + 0.06 * (2.1 - T)), 0.17 * a, 15, 14, "#ff5a4a", 5);
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4); local(p, X(Math.sin(al - 0.1)), 0.09 * a, 0, () => { p.ell(0, 0, 0.15 * a, 0.22 * a, skin, 5); p.ell(sg * 0.03 * a, 0.02 * a, 0.075 * a, 0.12 * a, rgba(FOLK[s.who][1], 0.6), 0); }); }
  else { p.inkRing(hp, 6, thickAngle(s.lt), 0.4); }
};
/** THE FLAT SQUARE PARADE HAT: a low navy band under a broad flat square lid, one half turquoise, one half orange; a square gold badge in front. Inside out: the checked lining, the seams, the label */
const beanCap = (p: Pen, s: HeadS, th: number) => {
  const m = a / 0.22, P = MX_PAL, iv = s.inv > 0.5, ct = Math.cos(th), st = Math.sin(th); local(p, (-0.09 + 0.05 * Math.sin(s.yaw) + s.hl * 0.18) * a + s.hatX * m, (-0.76 + 0.05 * s.pitch - 0.05 * s.hy) * a - s.hatY * m, s.hatR + s.hl * 0.25, () => {
    const X = (x: number, y: number): P2 => [x * a, y * a], C: [string, string][] = iv ? [[P.linT, P.linTDk], [P.linO, P.linODk]] : [[P.turq, P.turqDk], [P.orange, P.orangeDk]];
    const B = [X(-0.84, 0.06), X(-0.84, -0.3), X(0.84, -0.3), X(0.84, 0.06)]; p.poly(B, iv ? "#8d94cc" : P.navy, 5); p.clip(B, () => { p.poly([X(-1, -0.06), X(1, -0.06), X(1, 0.1), X(-1, 0.1)], iv ? "#ffe9a0" : P.gold, 5); if (iv) stitch(p, [X(-1, -0.18), X(1, -0.18)], 5); }); p.poly(B, null, 5);
    // the lid: a broad flat slab, seen a little from above
    const L = [X(-1.03, -0.27), X(-1.05, -0.5), X(-0.9, -0.66), X(0.9, -0.66), X(1.05, -0.5), X(1.03, -0.27)], [sx, i0] = seamAt(th, 1.05 * a);
    p.clip(L, () => { p.poly([[-2 * a, -2 * a], [sx, -2 * a], [sx, a], [-2 * a, a]], C[i0][0], 0); p.poly([[sx, -2 * a], [2 * a, -2 * a], [2 * a, a], [sx, a]], C[1 - i0][0], 0); if (iv) { p.g.fillStyle = "rgba(255,255,255,0.42)"; for (let x = -1.2; x < 1.2; x += 0.3) p.g.fillRect(x * a, -a, 0.15 * a, a); } p.poly([X(-1.2, -0.5), X(1.2, -0.5), X(1.2, -0.9), X(-1.2, -0.9)], "rgba(255,255,240,0.38)", 0); p.poly([X(-1.2, -0.34), X(1.2, -0.34), X(1.2, -0.2), X(-1.2, -0.2)], "rgba(40,20,80,0.25)", 0); if (iv) stitch(p, [X(-1.2, -0.42), X(1.2, -0.42)], 5.5); }); p.poly(L, null, 5); p.stroke([X(-1.05, -0.5), X(1.05, -0.5)], 4);
    if (ct > 0.05 && !iv) { const x = 0.84 * st * a, w = 0.13 * a * Math.max(0.45, ct); p.poly(rrect(x - w, -0.25 * a, x + w, 0.01 * a, 0.03 * a), P.gold, 5); p.poly(rrect(x - w * 0.45, -0.18 * a, x + w * 0.45, -0.06 * a, 0.01 * a), "#e23a5e", 0); }
    if (iv) label(p, (0.62 + 0.1 * st) * a, -0.3 * a, -0.16 + 0.6 * s.hl, 0.8);
  });
};
const hairFront = (p: Pen, s: HeadS, th: number) => { beanHair(p, s, false); beanCap(p, s, th); };
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look" | "wet">, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, MX_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, MX_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); if (s.wet > 0.02) { p.ell(px, py + pr * 0.56, pr * 0.62, pr * 0.3, rgba("#ffb84a", 0.75 * s.wet), 0); p.dot(px - pr * 0.3, py - pr * 0.36, pr * 0.42 * (0.6 + 0.4 * s.wet), WHITE); p.dot(px + pr * 0.4, py + pr * 0.3, pr * 0.24, WHITE); p.ell(cx, cy + ry * 0.86, rx * 0.8, ry * 0.2, rgba("#a8ecff", 0.9 * s.wet), 0); } });
  } else { p.poly(E, MX_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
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
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, MX_PAL.oMouth, 5.5); return; }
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
    if (Math.abs(sd * 0.38 + s.yaw) > 1.46) continue;
    const bv = s.brow + (sd < 0 ? s.bL : s.bR), c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), y = c[1] - lerp(37, 43, wk) - bv * 0.95 - 11 * Math.min(1.35, s.eyeK), cr = (bv < -2 ? -bv * 0.7 : 0) - wy * 0.55;   // (cross: the inner ends dip)
    const A: P2 = [c[0] - sd * 18 * k, y + cr], B: P2 = [c[0] + sd * 23 * k, y + 5 + wy * 0.5], M: P2 = [c[0] + sd * 3 * k, (A[1] + B[1]) / 2 - 5];
    const q = thru(A, M, B, 12); p.g.lineCap = "round"; p.stroke(q, 9 + 7, hc); p.stroke(q, 9.5);
  }
};

/** THE MOOSE: one broad square of fur, a short broad square snout, antlers = two flat square planks with square steps, far wider than any door; the heaviest eyelids of the court */
const boxFace = (wd: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, c = Math.cos(t), n = Math.sin(t), q = 4; o.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / q) * wd * a, (0.03 + Math.sign(n) * Math.pow(Math.abs(n), 2 / q) * 0.97) * a]); } return o; };
const antlers = (p: Pen, s: HeadS, th: number) => { const cw = 0.62 + 0.38 * Math.abs(Math.cos(th)), z = s.sqz, w = cw * (1 - 0.34 * z), up = 0.34 * z; for (const sd of [-1, 1]) local(p, sd * 0.5 * a, (-0.72 - 0.06 * s.hy) * a, sd * (-0.05 + s.hl * 0.12 * sd) - sd * 0.62 * z, () => { const q = ([[0.0, 0.1], [0.42, 0.02], [0.62, 0.06], [2.02, 0.0], [2.02, -0.62], [1.72, -0.62], [1.72, -0.34], [1.38, -0.34], [1.38, -0.7], [1.04, -0.7], [1.04, -0.36], [0.72, -0.36], [0.72, -0.56], [0.44, -0.56], [0.36, -0.22], [0.0, -0.18]] as P2[]).map(([x, y]): P2 => [sd * x * w * a, y * (1 + up * 0.2) * a]); p.shadedFill(q, MX_PAL.antler, MX_PAL.antlerDk, s.lt, a * 1.2, 0.3); p.clip(q, () => p.poly(q.map(([x, y]): P2 => [x, y + 0.17 * a]), "rgba(150,80,40,0.28)", 0)); p.poly(q, null, 5.5); }); };
const drawMoose = (p: Pen, s: HeadS, hc: P2, hk: number, T: number) => local(p, hc[0], hc[1], s.tilt, () => {
  const S0 = SPEC.moose, back = Math.abs(T) > 1.62, sg = Math.sign(T) || 1, n1 = Math.sin(T), hp = boxFace(1.12 - 0.1 * Math.abs(n1)).map(([x, y]): P2 => [x + 0.05 * n1 * a, y + 0.03 * s.pitch * a]);
  antlers(p, s, T); const ears = [-1, 1].filter((sd) => Math.abs(n1) < 0.75 || sd !== sg);
  for (const sd of ears) { const x = (sd * 1.12 * (1 - 0.35 * Math.abs(n1)) - 0.1 * n1) * a, y = -0.4 * a, k = 0.26 * a; local(p, x, y, sd * 0.24, () => { p.poly(rrect(-k * 1.25, -k * 0.62, k * 1.25, k * 0.62, 0.07 * a), S0.skin, 5); if (!back) p.poly(rrect(-k * 0.8, -k * 0.24, k * 0.8, k * 0.36, 0.04 * a), S0.ear, 0); }); }
  const snout = (sh: boolean) => { // short, broad, square; turned to the side it stands out a little over the edge of the head
    const x = back ? sg * 1.02 * a : (0.05 * n1 + Math.sin(T) * 0.86) * a, y = 0.42 * a + 0.05 * s.pitch * a, w = (0.8 - 0.34 * Math.abs(n1)) * a, Q = rrect(x - w, y - 0.33 * a, x + w, y + 0.42 * a, 0.17 * a, 8); if (!sh) return; p.shadedFill(Q, MX_PAL.muzzle, "#b87a4c", s.lt, a * 0.8, 0.35); p.poly(Q, null, 5.5); if (back) return; for (const sd of [-1, 1]) if (Math.abs(n1) < 0.8 || sd === sg) p.poly(rrect(x + sd * w * 0.48 - 0.07 * a, y - 0.18 * a, x + sd * w * 0.48 + 0.07 * a, y - 0.08 * a, 0.03 * a), "#5a2c28", 0); local(p, x + 0.12 * n1 * a, y + 0.17 * a, 0, () => mouth(p, s.mouth, s.mk), 1.3 - 0.3 * Math.abs(n1), 1.1); };
  if (back && Math.abs(T) < 2.2) snout(true);
  p.shadedFill(hp, S0.skin, MX_PAL.furDk, s.lt, a * 1.1, 0.4);
  p.clip(hp, () => { // the flat brush of hair on his brow (and all over the back)
    if (back) { p.g.lineCap = "round"; p.stroke(thru([-0.7 * a, -0.5 * a], [-0.3 * a, -0.78 * a], [0.3 * a, -0.78 * a], 10), 0.09 * a, rgba("#c08450", 0.8)); p.poly(rrect(-0.6 * a, 0.62 * a, 0.6 * a, 1.2 * a, 0.05 * a), rgba(S0.hair, 0.6), 0); }
    else { const x = 0.45 * n1 * a; p.poly([[x - 0.62 * a, -1.2 * a], [x + 0.62 * a, -1.2 * a], [x + 0.56 * a, -0.62 * a], [x + 0.2 * a, -0.62 * a], [x + 0.2 * a, -0.54 * a], [x - 0.24 * a, -0.54 * a], [x - 0.24 * a, -0.62 * a], [x - 0.56 * a, -0.62 * a]], S0.hair, 5); }
    const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,226,170,0.5)"; g.fill("evenodd"); });
  p.inkRing(hp, 6, thickAngle(s.lt), 0.4); if (back) return; snout(true);
  const gap = 0.44; for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { if (Math.abs(sd * gap + T) > 1.42) continue; const c = W(s, sd * gap, -0.2), k = Math.max(0.6, sxAt(s, sd * gap)), ek = 1.05 + 0.27 * Math.min(1, s.eyeK), x = Math.max(-0.86 * a, Math.min(0.86 * a, c[0])); local(p, x, c[1], 0, () => eye(p, s, lid, 0, S0.lid, s.pupil), k * ek, ek);
    const bv = s.brow + (sd < 0 ? s.bL : s.bR), y = c[1] - 41 - bv * 0.95 - 8 * s.eyeK, A: P2 = [x - sd * 24 * k, y + (bv < 0 ? 8 : 0)], Bq: P2 = [x + sd * 30 * k, y - 1]; p.g.lineCap = "butt"; p.stroke([A, Bq], 24); p.stroke([[A[0] + sd * 4, A[1]], [Bq[0] - sd * 4, Bq[1]]], 14, S0.brow); p.g.lineCap = "round"; }
}, HEAD_K * hk);

/** THE HEAD at card point hc: hk = extra scale */
export const drawHead = (p: Pen, s0: HeadS, hc: P2, hk = 1) => {
  const T0 = s0.yaw + s0.spin, T = Math.atan2(Math.sin(T0), Math.cos(T0)), back = Math.abs(T) > 1.62, s = { ...s0, yaw: back ? T : Math.max(-1.5, Math.min(1.5, T)) }, prof = back ? 0 : cl01((Math.abs(T) - 0.75) / 0.6), sg = Math.sign(T) || 1;
  const olS = p.ol, S0 = SPEC[s.who]; p.ol = 5;
  if (S0.style === "moose") { drawMoose(p, s, hc, hk, T); p.ol = olS; return; }
  local(p, hc[0], hc[1], s.tilt, () => {
    const near = s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = flat(s, blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.4) / 0.36, k = 1 + 0.24 * s.cheek * Math.exp(-u * u); return [x * k, y + 0.02 * a * s.cheek * Math.exp(-u * u)]; }));
    if (back) { for (const sd of [-1, 1]) if (Math.abs(T) > 2.95 || sd !== sg) ear(p, { ...s, yaw: 0 }, sd); backHead(p, s, hp); beanCap(p, { ...s, yaw: 0 }, T); return; }
    for (const sd of [-1, 1]) if (sd !== near && !(sd < 0 && s.press > 0.25)) ear(p, s, sd);
    p.shadedFill(hp, S0.skin, mul(S0.skin, SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff5a7a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff6a84", 0.25 + 0.4 * s.blush), 0); }
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.5)"; g.fill("evenodd");
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    hairFront(p, s, T);
    if (near && !(near < 0 && s.press > 0.25)) ear(p, s, near);
    if (s.press > 0.05) { // the swollen cheek, a soft fold beside the mouth
      const c = W(s, -0.5, 0.4), k = s.press; p.clip(hp, () => { glow(p, c[0], c[1], 0.36 * a, "#ff5f7c", 0.5 * k); p.ell(c[0] - 6, c[1], 0.25 * a, 0.2 * a, rgba("#ff9aa4", 0.55 * k), 0); p.ell(c[0] - 2, c[1] - 0.1 * a, 0.12 * a, 0.045 * a, rgba(WHITE, 0.6 * k), 0); }); p.g.lineCap = "round"; p.stroke(thru([c[0] + 0.24 * a, c[1] - 0.12 * a], [c[0] + 0.3 * a, c[1] + 0.02 * a], [c[0] + 0.22 * a, c[1] + 0.14 * a], 8), 5 * k); }
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { if (Math.abs(sd * 0.38 + s.yaw) > 1.46) continue; const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)), lk: P2 = [lerp(s.look[0], -sd * 0.95, s.cross), s.look[1]]; local(p, ex, c[1] - 4 * s.eyeK, 0, () => { eye(p, { ...s, look: lk }, lid, cute, S0.lid, s.pupil); if (S0.lash && s.happy < 0.5 && lid < 0.8) for (const q of [0, 1]) { const an = -0.75 + q * 0.42, r0 = lerp(20, 27, cl01(s.wide)); p.stroke([[sd * Math.cos(an) * r0, Math.sin(an) * (r0 + 2)], [sd * Math.cos(an) * (r0 + 11), Math.sin(an) * (r0 + 11) - 2]], 5.5); } }, k * ek, ek); }
    brows(p, s);
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9 + sg * prof * 13, n[1] + 3 * s.pitch, 0, () => { const c = S0.skin === "#ffdcc0" ? ["#ff5a4a", "#d2342e"] : [mul(S0.skin, [1.02, 0.72, 0.66]), mul(S0.skin, [0.82, 0.5, 0.5])], q = 1; p.shadedFill(blobPts(0, 0, { a: 19 * q, b: 15.5 * q, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), c[0], c[1], s.lt, 18, 0.4); p.ell(0, 0, 19 * q, 15.5 * q, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    const m = W(s, 0, S0.mo ? 0.6 : 0.5), mk = sxAt(s, 0); local(p, m[0] - sg * (prof * 34 + 26 * cl01((Math.abs(T) - 0.45) / 0.4)), m[1], 0, () => mouth(p, s.mouth, s.mk), Math.max(0.62, Math.max(0.8, mk) - 0.2 * prof), 1);
  }, HEAD_K * hk);
  p.ol = olS;
};
