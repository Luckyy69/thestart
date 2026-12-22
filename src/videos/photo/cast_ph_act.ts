// OWNER: agent c (cast). THE ACTING LAYER of "Photo": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (`perform`: elbows, shoulders, one-sided faces, the raccoon's
// quick pose switches, blinks between two looks) + a real SPRING follow-through on hair / ears (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own
// acceleration. History stops at a hard cut. Pure function of the frame. still(pose) = the same record for a PICTURE; picSpring adds the follow-through to a LIVE mirror image.
// perform never adds a hop (the sound reads the hops off poseAt) and never moves anybody more than 7 cm.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; elb 0..1 = the elbows turn outward (proud). Always bent, below the shoulders, beside the body.
import { Pose, Who, poseAt, FPS, CUTS, win, k1, mv, jolt, lidEnv, smooth, cycSin } from "./story";
export type Act = Pose & { hl: number; hy: number; cheek: number; elb: number; aR: [number, number]; aL: [number, number] };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, cheek: 0, elb: Math.min(1, Math.max(0, 16 * q.arm)), aR: [q.arm, q.armUp], aL: [q.arm, q.armUp] });
const lids = (o: Act, l: number, r = l) => { o.lidL = Math.max(o.lidL, l); o.lidR = Math.max(o.lidR, r); };
/** a nod: n soft dips of the head from f0, each d frames */
const nod = (f: number, f0: number, d: number, n: number, a = 0.5) => (f < f0 || f > f0 + d * n ? 0 : a * Math.pow(Math.sin(((f - f0) / d) * Math.PI), 2));

const bean = (o: Act, f: number) => {
  const W = (a: number, b: number, i = 3, u = 3) => win(f, a, b, i, u);
  if (f < 117) { o.lean += 0.03 * W(92, 101, 4, 3) - 0.032 * W(102, 114, 4, 2); o.shrug += 0.03 * W(102, 115, 5, 1); o.elb = 0.55 * W(92, 116, 4, 3); o.neck += 0.012 * W(102, 114, 4, 1); }   // (he can hardly wait: up on his toes while it falls)
  else if (f < 148) { o.elb = 0.4 * W(118, 131); o.aR[1] += 0.03 * W(119, 131); o.lean -= 0.02 * W(118, 131, 5, 2); }
  else if (f < 168) {
    // THE TWO LOOKS: the photo (oh dear) | the mirror (there I am! chest out) | the photo again (sinks)
    const M = W(156, 163, 3, 2); if (f >= 157 && f < 163) { o.mouth = "smile"; o.mk = 1; o.worry = 0; } if (f >= 163) { o.mouth = "wobble"; o.mk = 1; }
    o.elb = 0.9 * M; o.shrug += 0.028 * M - 0.02 * smooth((f - 163) / 4); o.blush += 0.3 * M; o.brow += 7 * M; o.sq += 0.03 * M - 0.035 * smooth((f - 163) / 4) - 0.03 * (1 - smooth((f - 148) / 7)); o.bL += 12 * W(149, 156, 2, 2); o.neck += 0.012 * M;
    const b = Math.max(lidEnv(f, 156), lidEnv(f, 163)); lids(o, b); o.wide *= 1 - 0.6 * M;
  } else if (f < 230) { const w = W(204, 229, 6, 2); o.elb = 0.35 * w; o.aL[1] += 0.03 * W(214, 229); o.aR[1] += 0.03 * W(200, 214); o.lean += 0.035 * mv(f, 0, [[191, 7, -1], [207, 7, 0], [215, 7, 1]]); o.blush = Math.min(1, o.blush + 0.3 * w); o.neck += 0.01 * w; if (f >= 219) { o.mouth = "smile"; o.mk = 1; } }
  else if (f < 270) { o.lean += -0.05 * W(236, 251, 5, 3) + 0.03 * W(256, 270, 4, 1); o.shrug += 0.02 * W(238, 252, 5, 2); o.pitch += nod(f, 260, 5, 2, 0.4); if (f >= 256) { o.mouth = "half"; o.mk = 0.75; o.bL += 9 * W(256, 270, 3, 1); } }   // (hm, that really is me)
  else if (f < 311) { o.elb = 0.6 * W(272, 286) + 0.7 * W(290, 300, 1, 5); const c = W(303, 311, 2, 1); o.sq += 0.016 * c * Math.sin((f - 303) * 1.5); o.tilt += 0.09 * smooth((f - 302) / 5); o.shrug += 0.022 * smooth((f - 303) / 5); o.blush = Math.min(1, o.blush + 0.35 * smooth((f - 302) / 5)); if (f >= 303) { o.mk = 1; o.wide = Math.min(o.wide, 0.45); o.bL += 8 * smooth((f - 303) / 4); } }
  else if (f < 371) { o.elb = 0.2; o.shrug += 0.012 * W(352, 368, 5, 5); o.lean += 0.02 * mv(f, 0, [[348, 9, -1], [359, 9, 1]]); }
  else if (f < 395) { o.elb = 0.9 * W(373, 393, 3, 4); o.shrug += 0.018 * W(374, 390, 3, 4); o.p[0] += 0.05; o.lean += 0.03 * mv(f, 0, [[373, 6, -0.4], [384, 6, 1]]); }
  else if (f < 442) { o.elb = 0.35 + 0.65 * W(428, 442, 3, 1); o.lean += 0.03 * mv(f, 0, [[404, 6, -1], [417, 6, 1], [430, 5, 0]]); o.shrug += 0.02 * W(430, 442, 3, 1); o.bR += 12 * W(434, 442, 3, 1); }
  else if (f < 524) { o.elb = 0.6; o.lean += 0.05 * mv(f, 0, [[448, 5, -1], [460, 5, 1], [474, 6, 0]]); o.pitch += nod(f, 476, 5, 2, 0.35); }
  else if (f < 642) { const g = smooth((f - 612) / 8); o.shrug += 0.022 * W(601, 612, 5, 3) - 0.014 * g; o.sq += 0.014 * W(601, 612, 5, 3) - 0.016 * g; o.lean += -0.035 * W(604, 636, 6, 6); lids(o, 0.2 * W(610, 640, 5, 2)); o.pitch += 0.16 * W(612, 640, 6, 4); o.bL += 8 * W(618, 636); }   // (a sigh: in, and out)
  else if (f < 693) {
    // the tenderest acting: a soft blink at every tilt, a held breath, and the smile lets go
    lids(o, 0.06 * W(646, 678, 5, 5)); o.worry += 9 * W(645, 674, 5, 6); o.wide = Math.max(o.wide, 0.3 * W(645, 680, 5, 4)); lids(o, Math.max(lidEnv(f, 652, 2, 1, 3), lidEnv(f, 666, 2, 1, 3))); const b = W(668, 681, 7, 3); o.shrug += 0.022 * b; o.sq += 0.012 * b; o.brow += 6 * W(650, 676); o.elb = 0.4 * smooth((f - 681) / 4); o.p[0] += 0.03; o.lean += 0.02 * mv(f, 0, [[645, 8, -0.3], [658, 8, 1], [675, 7, 0.9]]);
  } else if (f < 731) { o.elb = 0.8 * W(704, 716); o.lean += 0.035 * mv(f, 0, [[704, 6, 1], [717, 6, -0.6]]); }
  else if (f < 752) { o.elb = 0.6 * W(731, 741); o.lean += 0.03 * mv(f, 0, [[732, 6, -1], [742, 5, 0.6]]); }
  else if (f < 763) { const c = smooth((f - 756) / 2); o.elb = 0.7 * (1 - c); o.tilt += 0.1 * c; o.p[0] += 0.03; o.sq += jolt(f, 757, 0.05); }
  else { const d = smooth((f - 772) / 5); o.elb = 0; o.shrug += 0.02 * win(f, 768, 773, 1, 2) - 0.02 * d; o.sq -= 0.018 * d; o.bL += 10 * d; o.neck -= 0.006 * d; }   // (blank. nothing else moves)
};
const pal = (o: Act, f: number) => {
  const W = (a: number, b: number, i = 3, u = 3) => win(f, a, b, i, u);
  if (f < 90) { o.elb = 0.7 * W(58, 76) + 0.3 * W(77, 90, 3, 1); o.lean += 0.045 * mv(f, 0, [[62, 6, -1], [74, 6, 0.7]]); o.shrug += 0.024 * W(78, 88, 5, 1); }
  else if (f < 148) { o.elb = 0.35 * W(118, 131); o.lean += 0.035 * W(118, 131, 5, 2); }
  else if (f < 189) {
    // THE CAREFUL COMPARE: nose to the print, one eye half shut | over to BEAN | a sure happy nod to us
    o.p[0] += 0.035; o.lean += 0.035 * mv(f, 0, [[169, 6, 1], [178, 4, 0.3], [184, 4, 0.6]]); const c = W(171, 183, 3, 2); lids(o, 0.12 * c, 0.42 * c); o.neck += 0.01 * c; o.elb = 0.8 * W(184, 200, 2, 1); o.pitch += nod(f, 184, 4, 2, 0.65); o.shrug += 0.02 * W(184, 200, 3, 1); if (f >= 184) o.brow += 4;
  } else if (f < 339) { o.elb = 0.35 * W(318, 339, 5, 1); o.lean += 0.035 * mv(f, 0, [[318, 7, 1], [329, 6, -0.4]]); o.blush = 1; o.pitch += nod(f, 330, 7, 1, 0.3); }
  else if (f < 556) { const q = W(533, 546); o.lean += 0.045 * mv(f, 0, [[529, 5, -1], [538, 5, 1], [547, 5, 0]]); o.aR[1] += 0.05 * q; o.aL[1] += 0.02 * q; if (f < 546) { o.mouth = "wobble"; o.mk = 0.9; } }
  else if (f < 598) { o.elb = 0.5 * W(577, 598, 3, 1); }
  else if (f < 731) { o.elb = 0.8 * W(705, 718); o.lean += 0.035 * mv(f, 0, [[706, 6, -1], [718, 6, 0.6]]); }
  else if (f < 752) { o.elb = 0.6 * W(733, 743); o.lean += 0.03 * mv(f, 0, [[733, 6, 1], [743, 5, -0.6]]); }
  else { o.tilt -= 0.09 * smooth((f - 756) / 2); o.sq += jolt(f, 757, 0.05); }
};
/** ADA = calm and sure (one brow up, half a smile); BO = big wide amazement */
const friend = (who: "ada" | "bo", o: Act, f: number) => {
  const W = (a: number, b: number, i = 3, u = 3) => win(f, a, b, i, u);
  if (who === "ada") { if (f < 546) { o.mouth = f < 536 ? "smile" : "purse"; o.wide = 0.2; } else if (f < 575) { o.mouth = "half"; o.mk = 1; } else { o.mouth = "grin"; o.wide = 0.35; o.blush = 1; } o.bR += 9 * W(530, 556, 3, 1) + 5 * W(577, 598); o.brow += 4; o.elb = 0.7 * W(544, 556, 3, 1) + 0.6 * W(578, 598, 3, 1); o.lean -= 0.03 * W(533, 547); }
  else { if (f < 546) { o.mouth = "o"; o.mk = 0.6; o.wide = 0.85; o.brow += 5; } o.wide = Math.max(o.wide, 0.5); o.elb = 0.4 * W(545, 556, 3, 1); o.shrug += 0.018 * W(533, 546); o.lean += 0.035 * W(533, 547); }
};
/** THE STAR: he holds each pose like a statue, then snaps to the next in 3 frames: [frame, tilt, lean, turn] */
const snapTo = (f: number, K: [number, number, number, number][], i: 1 | 2 | 3) => mv(f, 0, K.map((k) => [k[0], 4, k[i], 0.2, 0.22]));
const rac = (o: Act, f: number) => {
  const P = (K: [number, number, number, number][]) => { o.tilt += snapTo(f, K, 1); o.lean += snapTo(f, K, 2); o.turn = Math.max(-1, Math.min(1, o.turn + snapTo(f, K, 3))); for (const k of K) o.sq += jolt(f, k[0] + 3, 0.06, 2.6); };
  if (f < 97) { o.mouth = "o"; o.star = 0; o.look = [0.3, -0.85]; o.brow += 12; }   // (who, me?)
  else if (f < 148) { if (f >= 133) P([[141, -0.24, 0.05, 0.25]]); }
  else if (f < 230) { o.brow += 8 * win(f, 204, 230, 4, 1); o.lean += 0.05 * mv(f, 0, [[194, 6, -1], [210, 6, 0], [219, 6, 1]]); }
  else if (f < 395) { if (f >= 371) P([[384, -0.26, -0.05, -0.3]]); }
  else if (f < 487) P([[440, -0.24, 0.05, 0.3], [451, 0.02, -0.05, -0.1], [463, -0.26, 0.06, 0.1], [474, 0, 0, 0]]);
  else if (f < 752) { o.p[0] -= 0.005; o.lean += 0.05 * mv(f, 0, [[707, 6, 1], [720, 6, -0.6], [735, 6, 0.8]]); if (f > 741) { o.look = [0.5, -0.2]; o.brow += 8; } }
  else if (f < 763) { o.star = 1; o.tilt = 0.1 * smooth((f - 752) / 3); }
  else { if (f < 771) { o.star = 0; o.mouth = "o"; o.look = [0.35, -0.85]; o.brow += 12; } else { o.star = smooth((f - 771) / 3); o.brow = 6; } lids(o, 0, lidEnv(f, 777, 1, 1, 1)); }   // (innocent | US! | a wink)
};
const perform = (who: Who, o: Act, f: number) => {
  o.aR[1] += 0.02 * Math.max(0, o.turn); o.aL[1] += 0.02 * Math.max(0, -o.turn);
  if (who === "bean") bean(o, f); else if (who === "pal") pal(o, f); else if (who === "rac") rac(o, f); else friend(who, o, f);
  // (mittens never touch a neighbour or a print: the arms tuck in beside the belly)
  const tuck = who === "bean" && ((f >= 148 && f < 168) || f >= 763) ? [0.01, 0.06, -0.03] : (who === "bean" || who === "pal") && ((f >= 117 && f < 148) || (f >= 693 && f < 752)) ? (who === "bean" ? [0.01, 0.06, -0.035] : [0.06, 0, 0]) : null;
  if (tuck) { o.aR[0] -= tuck[0]; o.aL[0] -= tuck[1]; o.p[0] += tuck[2]; }
  if (f >= 524 && f < 598) { const s = { ada: -1, pal: 0, bo: 1 }[who as "ada" | "pal" | "bo"] ?? 0; o.p = [o.p[0] + (f < 556 ? 0 : 0.045) * s, o.p[1], o.p[2]]; o.aR[0] -= 0.02; o.aL[0] -= 0.02; }   // (each friend has his own clear space)
};
const base = (who: Who, t: number): Act => { const o = still(poseAt(who, t)); if (o.on) perform(who, o, t * FPS); return o; };
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
/** the damped swing of the hair after the head: get(i) = the pose i frames ago (null = before the cut) */
const spring = (get: (i: number) => Act | null): [number, number] => {
  let sx = 0, sy = 0; const A: (Act | null)[] = []; for (let i = 0; i < 16; i++) { const a = get(i); if (!a) break; A.push(a); }
  for (let i = 0; i + 2 < A.length; i++) { const a = A[i]!, b = A[i + 1]!, c = A[i + 2]!, e = Math.exp(-i / 4) * Math.cos(i * 0.78); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
  return [Math.max(-0.6, Math.min(0.6, -10 * sx)), Math.max(-1, Math.min(1, -7 * sy))];
};
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, c0 = Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6)), [hl, hy] = spring((i) => { if (f - i < c0) return null; const a = base(who, (f - i) / FPS); return a.on ? a : null; });
    out = { ...o, hl: hl + o.hl, hy: hy + o.hy };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
/** a LIVE mirror image: the pose + its own follow-through; get(i) = the picture's pose i frames ago */
export const picSpring = (o: Act, get: (i: number) => Pose | null): Act => { const [hl, hy] = spring((i) => { const q = get(i); return q ? still(q) : null; }); return { ...o, hl, hy }; };
void k1; void cycSin;
