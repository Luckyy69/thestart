// OWNER: cast. THE HEADS of "Keys": BEAN (= MINI), PAL, ADA on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same round
// head (W: yaw = the head turn, pitch = look up / down). The hair swings with hl / hy (cast_ke_act's spring). Mouths are CLOSED (curves, a small dark "o").
// BEAN = a red woolly hat (flat top, folded brim, snowflake patch) with HIS KEYS dangling on its side (drawKeys; strap = how far the loop has slipped); MINI = no hat, the tuft, square reading glasses; PAL = round curls; ADA = a dark cap with two buns.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, rrect, SH_SKIN, SH_HAIR, B_A, SKIN_B, HAIR, HEAD_K } from "./cast_ke_kit";
import { KE_PAL, MouthK, Folk } from "./story";
import { drawKeys, miniKey } from "./cast_ke_keys";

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
  /** the hat is on; the keys hang on it: strap 0 .. 1.1, glow 0..1; the pupils = little keys; dizzy pupils; the frame clock (glints) */
  hat: boolean; keys: boolean; strap: number; kglow: number; keyEye: number; spin: number; fk: number;
};
const a = B_A, C0 = -0.1, R = 1.03;
/** skin, skin shade of the ear, eyelid, hair, hair light */
export const FOLK: Record<HeadS["who"], [string, string, string, string, string]> = { bean: [SKIN_B, "#e8907a", "#efb79a", HAIR, "#a8653c"], mini: [SKIN_B, "#e8907a", "#efb79a", HAIR, "#a8653c"], pal: [SKIN_B, "#e8907a", "#efb79a", "#a4532a", "#c9773f"], ada: ["#b9754e", "#8a4a38", "#9a5c3e", "#3a2434", "#6a4460"] };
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
const palHair = (p: Pen, s: HeadS) => {
  const q = (x: number, y: number) => W(s, x, y), c = CUR.hair, seg: P2[] = [];
  for (let i = 0; i <= 14; i++) seg.push(q(0.92 - (1.92 * i) / 14, -0.52 + 0.46 * Math.pow(Math.abs((i / 14) * 2 - 1), 3)));
  const cap: P2[] = [...thru([-1.1 * a, -0.02 * a], [-0.86 * a, -0.88 * a], [0.02 * a, -1.05 * a], 12), ...thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 12).slice(1), ...(s.yaw < 0 ? [[0.95 * a, 0.12 * a] as P2] : []), ...seg, ...(s.yaw > 0 ? [[-1.11 * a, 0.12 * a] as P2] : [])];
  p.gradFill(cap, c, mul(c, SH_HAIR), s.lt, 0.3); p.poly(cap, null, 5);
  // round curls: the crown row on the silhouette, then the fringe row; each bobs with the spring, the top ones most
  const bob = (x: number, y: number, r: number, on: boolean) => {
    const h = Math.max(0, -y - 0.35), b = on ? [x * a, y * a] : q(x, y), wv = Math.sin(s.fl - x * 1.6 + y), dx = s.hl * h * 0.5 * a - s.blow * (on ? 0.34 * h + 0.06 + 0.05 * wv : 0.12) * a, dy = -s.hy * 0.14 * h * a + s.blow * (on ? 0.1 * h + 0.05 * wv : 0.02) * a;
    p.ell(b[0] + dx, b[1] + dy, r * a * (1 - 0.1 * s.hy * h), r * a * (0.92 + 0.14 * s.hy * h), c, 4.8); p.ell(b[0] + dx - r * 0.28 * a, b[1] + dy - r * 0.34 * a, r * 0.3 * a, r * 0.17 * a, rgba(CUR.hi, 0.95), 0, 0, 360, -25);
  };
  if (s.blow > 0.04) for (const [x, y, r] of [[-1.42, -0.52, 0.13], [-1.24, -0.72, 0.18], [-1.2, -0.38, 0.17]] as [number, number, number][]) { const k = s.blow, wv = Math.sin(s.fl + x * 3) * 0.07 * k; p.ell((-0.85 + (x + 0.85) * k) * a, (y + wv) * a, r * a * (0.4 + 0.6 * k), r * a * (0.38 + 0.56 * k), c, 4.8); p.ell((-0.85 + (x + 0.85) * k - r * 0.28) * a, (y + wv - r * 0.34) * a, r * 0.3 * k * a, r * 0.17 * k * a, rgba(CUR.hi, 0.95), 0); }   // (the blast: loose curls stream out on the lee side)
  for (const [x, y, r] of [[-0.93, -0.42, 0.2], [0.83, -0.44, 0.19], [-0.72, -0.78, 0.25], [0.62, -0.82, 0.25], [-0.32, -1.02, 0.28], [0.22, -1.05, 0.29]] as [number, number, number][]) bob(x, y, r, true);
  for (const [x, y, r] of [[-0.66, -0.5, 0.19], [0.55, -0.52, 0.19], [-0.28, -0.64, 0.23], [0.18, -0.66, 0.22]] as [number, number, number][]) bob(x, y, r, false);
};
/** ADA: a dark cap with two big round buns, yellow bands */
const adaHair = (p: Pen, s: HeadS) => {
  const q = (x: number, y: number) => W(s, x, y), c = FOLK.ada[3], hi = FOLK.ada[4], dk = mul(c, SH_HAIR), seg: P2[] = [];
  for (const sd of [-1, 1]) { const x = (sd * 0.72 + 0.4 * s.hl) * a, y = (-1.0 - 0.1 * s.hy) * a; p.ell(x, y, 0.33 * a, 0.32 * a, c, 5); p.ell(x - 0.12 * a, y - 0.14 * a, 0.16 * a, 0.09 * a, rgba(hi, 0.9), 0); local(p, x - sd * 0.24 * a, y + 0.24 * a, sd * 0.75, () => p.poly(rrect(-0.2 * a, -0.07 * a, 0.2 * a, 0.07 * a, 0.06 * a), "#ffd23a", 4.5)); }
  for (let i = 0; i <= 14; i++) { const u = (i / 14) * 2 - 1; seg.push(q(0.92 - (1.92 * i) / 14, -0.5 + 0.44 * Math.pow(Math.abs(u), 2.4) - 0.16 * Math.exp(-u * u * 30))); }
  const cap: P2[] = [...thru([-1.11 * a, -0.02 * a], [-0.88 * a, -0.9 * a], [0.02 * a, -1.08 * a], 12), ...thru([0.02 * a, -1.08 * a], [0.81 * a, -0.92 * a], [0.94 * a, -0.08 * a], 12).slice(1), ...seg];
  skull(p, s, c); p.gradFill(cap, c, dk, s.lt, 0.3); p.clip(cap, () => p.stroke(thru([-0.72 * a, -0.6 * a], [-0.48 * a, -0.88 * a], [-0.06 * a, -0.94 * a], 10), 0.1 * a, rgba(hi, 0.8))); p.poly(cap, null, 5);
};
/** THE HAT: a thick red woolly hat with a wide flat top and a folded brim ABOVE the brows; a square cream snowflake patch on its side (it turns with the head) */
const drawHat = (p: Pen, s: HeadS) => {
  const C = KE_PAL.hat, D = KE_PAL.hatDk, H = KE_PAL.hatHi, sh = s.yaw * 0.1 * a, lift = -0.05 * a * Math.max(-0.4, s.hy) - 0.03 * a * s.pitch;
  local(p, 0, lift, 0.1 * s.hl, () => {
    const cx = sh * 0.7 - 0.05 * a, sw = 0.16 * s.hl * a, t = -1.52 * a, w0 = 1.0 * a, w1 = 0.86 * a, crown: P2[] = [[cx - w0, -0.62 * a], ...thru([cx - w0 * 1.0, -0.8 * a], [cx - w1 * 1.02 + sw * 0.6, -1.3 * a], [cx - w1 * 0.74 + sw, t], 9), ...thru([cx - w1 * 0.4 + sw, t - 0.025 * a], [cx + sw, t - 0.0 * a], [cx + w1 * 0.4 + sw, t - 0.025 * a], 8), ...thru([cx + w1 * 0.74 + sw, t], [cx + w1 * 1.02 + sw * 0.6, -1.3 * a], [cx + w0 * 1.0, -0.8 * a], 9), [cx + w0, -0.62 * a]];
    p.shadedFill(crown, C, D, -2.2, a * 1.05, 0.35); p.clip(crown, () => { for (let i = -4; i <= 4; i++) { const x = i * 0.23 * a + sh; p.stroke(thru([cx + x * 0.86 + sw, t - 0.1 * a], [cx + x * 1.02 + sw * 0.5, -1.15 * a], [cx + x * 1.06, -0.7 * a], 10), 0.05 * a, rgba(D, 0.42)); p.stroke(thru([cx + x * 0.86 + sw - 0.06 * a, t - 0.1 * a], [cx + x * 1.02 + sw * 0.5 - 0.06 * a, -1.15 * a], [cx + x * 1.06 - 0.06 * a, -0.7 * a], 10), 0.03 * a, rgba(H, 0.5)); } p.ell(cx - 0.42 * a + sw, -1.32 * a, 0.24 * a, 0.09 * a, rgba("#ffd0b8", 0.6), 0, 0, 360, -12); }); p.poly(crown, null, 5.4);
    const n = 24, lo: P2[] = [], up: P2[] = []; for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1, x = cx + 0.02 * a + u * 1.12 * a, e = Math.pow(Math.abs(u), 2.2); lo.push([x * (1 - 0.0 * e), (-0.63 + 0.2 * e) * a - 0.035 * a * s.pitch]); up.push([x * 0.985, (-1.0 + 0.16 * e) * a - 0.05 * a * s.pitch]); }
    const b: P2[] = [...up, ...thru([up[n][0] + 0.05 * a, up[n][1] + 0.08 * a], [up[n][0] + 0.08 * a, (up[n][1] + lo[n][1]) / 2], [lo[n][0] + 0.03 * a, lo[n][1] - 0.06 * a], 5), ...lo.slice().reverse(), ...thru([lo[0][0] - 0.03 * a, lo[0][1] - 0.06 * a], [up[0][0] - 0.08 * a, (up[0][1] + lo[0][1]) / 2], [up[0][0] - 0.05 * a, up[0][1] + 0.08 * a], 5)];
    p.shadedFill(b, mul(C, [1.06, 1.12, 1.1]), D, -2.2, a * 1.25, 0.35); p.clip(b, () => { for (let i = 1; i < 16; i++) { const u = (i / 16) * 2 - 1, A = up[Math.round((i / 16) * n)], Z = lo[Math.round((i / 16) * n)]; p.stroke([[A[0] + sh * 0.4, A[1]], [Z[0] + sh * 0.4, Z[1]]], 0.04 * a, rgba(D, 0.5)); void u; } p.stroke(up.map(([x, y]): P2 => [x, y + 0.07 * a]), 0.05 * a, rgba("#ffc0a8", 0.65)); }); p.poly(b, null, 5.4);
    // the snowflake patch (square), on the hat's right side
    const an = Math.max(0.25, Math.min(0.95, 0.62 + 0.55 * s.yaw)), px = cx + Math.sin(an) * 1.0 * a, kx = Math.max(0.6, Math.cos(an)); local(p, px, -0.76 * a, 0.1, () => { const r = 0.155 * a, q = rrect(-r, -r, r, r, 0.04 * a); p.poly(q, "#fff4e0", 4.8); for (let i = 0; i < 3; i++) { const t2 = (i * Math.PI) / 3 + 0.26, c = Math.cos(t2) * r * 0.66, z = Math.sin(t2) * r * 0.66; p.stroke([[-c, -z], [c, z]], 0.042 * a, "#3a8fe0"); } }, kx, 1);
  });
};
/** where the loop is sewn on (head units), on the brim's side under the patch */
export const hangAt = (s: Pick<HeadS, "yaw" | "pitch" | "hy">): P2 => { const an = Math.max(0.95, Math.min(1.35, 1.12 + 0.35 * s.yaw)); return [Math.sin(an) * 1.1 * a - 0.03 * a, (-0.66 - 0.05 * Math.max(-0.4, s.hy)) * a]; };
/** HIS KEYS on the hat: strap 0 = the short red loop, 1 = it has slipped: they dangle beside his nose, off the face */
const hatKeys = (p: Pen, s: HeadS) => {
  const H = hangAt(s), k = Math.max(0, s.strap), sw = 1.7 * s.hl + 0.05 * Math.sin(s.fk * 0.4854), an = -0.44 - s.tilt * 0.9 + sw * (1 - 0.35 * k), L = (0.1 + 0.42 * k) * a, dir: P2 = [Math.sin(-an), Math.cos(an)], x0 = H[0] + 0.1 * k * a, R: P2 = [x0 + dir[0] * L * (1 + 0.5 * k), H[1] + dir[1] * L];
  p.stroke([H, R], 0.085 * a + 9, INK); p.stroke([H, R], 0.085 * a, KE_PAL.tag); p.ell(H[0], H[1], 0.075 * a, 0.065 * a, "#ffd23a", 4.6);
  if (s.kglow > 0.02) glow(p, R[0] + dir[0] * 0.4 * a, R[1] + 0.4 * a, 0.95 * a, "#ffd76a", 0.7 * s.kglow);
  local(p, R[0], R[1], an, () => drawKeys(p, { L: (0.86 + 0.2 * k) * a, face: 0, tagA: 0.62 + 0.8 * s.hl, glint: (s.fk % 26) / 26, happy: 0 }));
};
/** MINI's reading glasses on the hair: one wide bar with two SQUARE panes */
const miniGlasses = (p: Pen, s: HeadS) => {
  const col = "#ffb52e", y = -0.72 - 0.06 * s.hy; const P4 = (x0: number, x1: number, y0: number, y1: number): P2[] => [W(s, x0, y0), W(s, x1, y0), W(s, x1, y1), W(s, x0, y1)]; const g = p.g; g.lineJoin = "round"; g.lineCap = "round";
  for (const sd of [-1, 1]) { const x0 = sd * 0.08 - 0.02, x1 = sd * 0.52 - 0.02, q = P4(Math.min(x0, x1), Math.max(x0, x1), y - 0.13, y + 0.15); p.poly(q, "#bfeaff", 17); g.save(); p.path(q, true); g.lineWidth = 9; g.strokeStyle = col; g.stroke(); g.restore(); p.stroke([[q[0][0] + 0.07 * a, q[0][1] + 0.15 * a], [q[0][0] + 0.16 * a, q[0][1] + 0.06 * a]], 6, rgba(WHITE, 0.95)); }
  const b0 = W(s, -0.1, y - 0.02), b1 = W(s, 0.06, y - 0.02); p.stroke([b0, b1], 15); p.stroke([b0, b1], 7, col);
};
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look">, lid0: number, cute: number, lidCol = CUR.lid, pupil = 1, kx = 0, spin = 0) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, KE_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk) * pupil, px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    if (kx) p.clip(E, () => { glow(p, cx, cy, rx * 1.1, "#ffe9a0", 1); local(p, cx, cy, kx * 0.52, () => miniKey(p, ry * 1.5)); });
    else if (spin > 0.5) p.clip(E, () => { const q: P2[] = []; for (let i = 0; i <= 40; i++) { const an = i * 0.36 + lk[0] * 5, r = 2 + i * 0.52; q.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r]); } p.stroke(q, 5, KE_PAL.pupil); });
    else p.clip(E, () => { p.dot(px, py, pr, KE_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.38, WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); });
  } else { p.poly(E, KE_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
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
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, KE_PAL.oMouth, 5.5); return; }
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
  const wk = cl01(s.wide), hc = s.who === "bean" || s.who === "mini" ? "#9a6a48" : FOLK[s.who][4], wy = s.worry;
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
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff7a8a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff7d90", 0.25 + 0.4 * s.blush), 0); }
      // cheeks full of air: two round soft bulges with their inner fold
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      // a soft rim of light on the key side
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.6)"; g.fill("evenodd");
      // the back light of the place, on the far edge (it lifts the head off the picture)
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    if (s.who === "ada") adaHair(p, s); else if (s.who === "pal") palHair(p, s); else beanHair(p, s, !s.hat);
    if (s.who === "mini") miniGlasses(p, s);
    if (near) ear(p, s, near);
    if (s.hat) drawHat(p, s);
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); const ek = 1 + 0.27 * Math.min(1, s.eyeK) + 0.25 * Math.max(0, s.eyeK - 1); const rw = lerp(16.5, 25, cl01(s.wide)) * k * ek + 5, lim = a * 0.985 - rw, ex = Math.max(-a * 1.02 + rw - 4, Math.min(lim * 0.96, c[0] + sd * 3 * s.eyeK)); local(p, ex, c[1] - 4 * s.eyeK, 0, () => eye(p, s, lid, cute, FOLK[s.who][2], s.pupil, s.keyEye > 0.5 ? sd : 0, s.spin), k * ek, ek); }
    brows(p, s);
    // ADA: two lashes per eye
    if (s.who === "ada") for (const sd of [-1, 1]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); for (const [x, y] of [[12, -22], [20, -14]]) p.stroke([[c[0] + sd * x * k, c[1] + y], [c[0] + sd * (x + 6) * k, c[1] + y - 9]], 5); }
    // the round red ball nose rides a little in front of the face
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { p.shadedFill(blobPts(0, 0, { a: 19, b: 15.5, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), "#ff5a4a", "#d2342e", s.lt, 18, 0.4); p.ell(0, 0, 19, 15.5, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    const m = W(s, 0, 0.5), mk = sxAt(s, 0); local(p, m[0] + s.wind * 9 * s.blow, m[1] + 2 * s.blow * Math.sin(s.fl), -s.wind * 0.12 * s.blow, () => mouth(p, s.mouth, s.mk), Math.max(0.8, mk), 1);
    if (s.keys) hatKeys(p, s);
  }, HEAD_K * hk);
  p.ol = olS;
};
