// OWNER: agent c (cast). THE ACTING LAYER of "Queue": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (`perform`: agent c adds shoulders, one-sided faces, small weight shifts here)
// + a real SPRING follow-through on the hair (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut, EXCEPT the loop cut (834 =
// the hook run-up). Pure function of the frame. perform never adds a hop (the sound reads HOPS) and never moves anybody more than 7 cm.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; elb 0..1 = the elbows turn outward. Always bent, below the shoulders, beside the body.
import { Pose, Who, poseAt, placeOf, FPS, CUTS, ROUNDS, GATE_BEAN, TURTLE_BEATS, PASSES, FOLKS, Folk, hookSide, clockOf, wrapF, loopF, k1, win, smooth, clamp01, lidEnv } from "./story";
export type Act = Pose & { hl: number; hy: number; elb: number; aR: [number, number]; aL: [number, number]; wind: number };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, elb: Math.min(1, Math.max(0, 16 * q.arm)), aR: [q.arm, q.armUp], aL: [q.arm, q.armUp], wind: -1 });
/** a damped wobble after f0: a at the start, swinging out over ~d frames (follow-through) */
const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** BEAN's body per beat. bend = the waist (+ = screen-right), it always comes a little LATER than the lean: hips, chest, head, hair */
const beanBody = (o: Act, f: number, hk: boolean) => {
  if (hk) {                       // HOPE: on tiptoe toward the other line ... they run: a start back ... he sinks ... he bends after the turtle
    o.bend += k1(f, [[-12, 0.02], [14, -0.03], [24, 0.05], [35, 0.05], [38, 0.065], [44, 0.02], [54, 0.045], [62, 0.0], [72, 0.05], [84, 0.1], [89, 0.1]]);
    o.sq += k1(f, [[-12, 0.02], [30, 0.028], [36, 0.03], [40, -0.045], [46, -0.02], [62, -0.02], [76, -0.035], [82, 0.0]]); o.shrug += k1(f, [[-12, 0.012], [36, 0.014], [41, 0.034], [50, 0.012], [62, -0.012], [78, -0.022], [83, 0.02], [89, 0.014]]); o.cheek = Math.max(o.cheek, 0.35 * win(f, 40, 58, 4, 6)); return;
  }
  if (f < 123) {                  // THE SWITCH: he winds up backwards, the chest goes first, on landing it settles late; then a chest full of pride
    o.bend += k1(f, [[89, 0.02], [96, -0.07], [100, -0.09], [104, 0.12], [110, 0.05], [113, 0.0], [116, -0.05], [120, 0.015], [123, 0]]); o.shrug += k1(f, [[89, 0], [98, -0.024], [103, 0.03], [110, 0.016], [113, -0.02], [118, 0.022], [123, 0.02]]); o.neck += 0.012 * smooth((f - 115) / 4); o.sq += 0.02 * smooth((f - 117) / 4); return;
  }
  if (f < 160) {                  // THE STOP: whipped forward; the smile stays, the chest empties
    o.bend += f < 152 ? 0.035 * Math.sin((f - 123) * 0.32 - 0.9) : ring(f, 153, -0.1, 3.6, 0.8); const d = smooth((f - 155) / 5); o.shrug += 0.02 * (1 - smooth((f - 151) / 2)) + ring(f, 152, 0.03, 3, 0.7) - 0.02 * d; o.sq += 0.015 * (1 - smooth((f - 151) / 2)) - 0.022 * d; return;
  }
  if (f < 202) { const e = smooth((f - 178) / 10), a = win(f, 172, 201, 8, 3); o.p[0] += 0.04 * a; o.aR[0] -= 0.05 * a; o.shrug += -0.02 + 0.03 * win(f, 183, 190, 3, 4); o.bend += 0.015 * a - 0.03 * e + 0.012 * Math.sin((f - 160) * 0.11); o.sq += -0.022 - 0.012 * e; return; }   // SILENCE: empty; he slowly bends after his old line
  if (f < 233) { o.bend += k1(f, [[202, 0], [206, 0], [214, 0.06], [226, -0.055], [232, 0]]); o.shrug += k1(f, [[202, -0.01], [212, 0.016], [230, 0.004]]); return; }                          // the hall turns: feet braced, the body lags behind
  if (f < 269) {                  // SULK (shoulders up, chin down) ... a sigh 246: all falls ... 252 oh? he leans in
    const h = smooth((f - 246) / 5); o.shrug += 0.03 * (1 - h) - 0.012 * h; o.neck -= 0.014 * (1 - h); o.pitch += 0.3 * (1 - h); o.bend += k1(f, [[233, 0.03], [245, 0.045], [249, 0.06], [257, -0.035], [263, -0.02], [269, -0.02]]); o.lidL = Math.max(o.lidL, 0.26 * (1 - h)); o.lidR = Math.max(o.lidR, 0.26 * (1 - h)); o.neck += 0.018 * smooth((f - 251) / 6); o.wide = 0.6 + 0.35 * h; o.eyeK += 0.25 * smooth((f - 250) / 4); return;
  }
  if (f < 376) return;            // (gateBody)
  if (f < 430) {                  // THE BRAIN: the neck grows with the eyes; a start when they find her
    o.bend += k1(f, [[376, 0], [388, 0.012], [393, 0], [399, 0.05], [403, 0.045], [408, -0.045], [430, -0.055]]); o.shrug += 0.014 * smooth((f - 388) / 5) + ring(f, 407, 0.026, 6, 0.55); o.eyeK += 0.4 * smooth((f - 392) / 4) + ring(f, 407, 0.35, 4, 0.7); o.sq += ring(f, 407, 0.03, 4, 0.8); return;
  }
  if (f < 455) { o.bend += k1(f, [[430, -0.03], [434, -0.04], [440, 0.055], [446, 0.04], [451, -0.015], [455, 0]]); o.shrug += 0.012 + 0.012 * win(f, 434, 450, 4, 5); o.sq += 0.02 * smooth((f - 446) / 5); return; }   // THE PROFESSOR: he presents with the whole body
  if (f < 688) { const ph = (f - 631) * 0.17; o.lean += 0.012 * Math.sin(ph); o.bend += -0.055 * Math.sin(ph - 0.9); o.tilt += 0.045 * Math.sin(ph - 1.5); o.shrug += 0.012 + 0.008 * Math.sin(ph * 2); o.sq += 0.016 * Math.sin(ph * 2 + 0.6); o.cheek = Math.max(o.cheek, 0.3 * win(f, 636, 676, 5, 6)); return; }   // DREAMY: a slow snake through hips, chest, head
  if (f < 747) {                  // she passes HIM: he shrinks away, holds his breath ... YOU!
    const a = smooth((f - 690) / 8) * (1 - 0.75 * smooth((f - 699) / 7)), y = f >= 716 ? 1 : 0;
    if (!y) { o.p[0] += 0.06 * a; o.bend += 0.06 * a; o.shrug += 0.026 * smooth((f - 698) / 12); o.aR[0] -= 0.05 * a; o.cheek = Math.max(o.cheek, 0.4 * smooth((f - 700) / 10)); o.eyeK += 0.25 * smooth((f - 702) / 10); return; }
    o.eyeK = k1(f, [[716, 0.9], [718, 2.35], [721, 1.8], [724, 1.98], [747, 1.92]]); o.pupil = k1(f, [[716, 0.8], [719, 0.46], [724, 0.54]]); o.shrug += k1(f, [[716, 0], [720, 0.036], [725, 0.026], [732, 0.03]]); o.neck += k1(f, [[716, -0.012], [720, 0.012], [724, 0.004]]); o.sq += k1(f, [[716, -0.04], [720, 0.0], [723, -0.012], [727, 0]]); o.bend += ring(f, 718, 0.05, 4, 0.7); o.aR[0] += 0.02; o.aL[0] += 0.02; return;
  }
  if (f < 806) { o.bend += k1(f, [[747, 0.03], [757, 0.03], [763, -0.04], [775, 0.025], [785, 0.025], [791, -0.035], [802, 0.02]]); o.aL[0] += 0.012 * win(f, 757, 772, 4, 6); return; }
  // THE LAST LAUGH: chest out, on tiptoe ... the glass: he jumps back in his skin ... the turtle: everything sinks
  o.p[0] -= 0.05; o.lean -= 0.07 * (1 - smooth((f - 807) / 5)); o.bend += k1(f, [[806, -0.04], [809, 0.02], [812, -0.035], [815, -0.04]]) * (f < 815 ? 1 : 0) + ring(f, 815, -0.09, 4, 0.75); o.shrug += f < 815 ? 0.022 : k1(f, [[815, 0.03], [818, 0.045], [822, 0.012], [829, -0.022]]); o.sq += f < 815 ? 0.02 : -0.03 * smooth((f - 822) / 6); o.eyeK += 0.45 * smooth((f - 815) / 3); o.neck -= 0.012 * smooth((f - 822) / 6);
};
/** 1 OF 3: the three BEANs: hope swells one after the other; the winner dances out with a loose waist, the losers sink in three steps (eyes, shoulders, belly) */
const gateBody = (w: Folk, o: Act, f: number) => {
  const l = GATE_BEAN.indexOf(w), r = ROUNDS.find((q) => f >= q.a && f < q.b);
  if (!r) {
    if (f < 299) { const wk = [271, 277, 284][l]; o.shrug += 0.022 * win(f, wk, wk + 16, 3, 8) + 0.006; o.bend += ring(f, wk, 0.05 * (l === 1 ? 1 : l - 1), 5, 0.6); o.neck += 0.016 * win(f, wk, wk + 14, 2, 6); return; }
    o.bend += k1(f, [[299, 0], [305, -0.06], [309, -0.055], [312, 0], [316, 0.06], [320, 0.055], [323, 0.02]]); o.lean += k1(f, [[299, 0], [304, -0.025], [310, -0.01], [315, 0.025], [322, 0.01]]); o.shrug += 0.018; o.eyeK += 0.3; o.tilt += k1(f, [[299, 0], [306, 0.04], [314, -0.04], [322, 0]]); return;
  }
  if (r.lane === l) { const g = smooth((f - r.f) / 4), ph = (f - r.f) * 0.45; o.bend += (-0.065 * Math.sin(ph - 0.9) + (l === 0 ? 0.045 : l === 2 ? -0.045 : 0)) * g; o.hop *= smooth((o.p[2] - 0.3) / 0.4);   // (up only when he is through the arch)
    o.tilt += 0.05 * Math.sin(ph - 1.5) * g; o.shrug += 0.024 * g; o.sq += 0.02 * Math.sin(ph * 2) * g; o.cheek = Math.max(o.cheek, 0.35 * g); return; }
  const lag = l === 0 ? 0 : l === 2 ? 2 : 1, d = smooth((f - r.f - 3 - lag) / 5), sd = Math.sign(r.lane - l); o.shrug += ring(f, r.f + 1, 0.02, 3, 0.8) - 0.032 * d; o.bend += -0.045 * sd * d; o.neck -= 0.014 * d; o.tilt += 0.07 * sd * d * (l === 1 ? 1 : 0.7); o.lidL = Math.max(o.lidL, 0.24 * d); o.lidR = Math.max(o.lidR, 0.24 * d); o.eyeK += 0.15 * d;
};
/** THE VIEWERS: suspicious (one eye narrows) ... jealous (cheeks, shoulders up) ... 588 a wind-up the other way ... 595 everybody goes over at once, a little different in time and depth */
const viewerBody = (w: Folk, o: Act, f: number) => {
  if (f < 502) { const i = ["pal", "ada", "kid"].indexOf(w); o.bend += 0.02 * Math.sin((f - 455) * 0.13 + i - 0.8); o.neck += w === "kid" ? 0.02 : 0; o.shrug += w === "pal" ? -0.01 : 0; return; }
  const [d, bd, sg] = w === "pal" ? [0, 0.04, -1] : w === "ada" ? [1.5, 0.035, 1] : [3, 0.08, -1], g = f - d, s1 = smooth((g - 562) / 4), s2 = smooth((g - 577) / 4), s3 = smooth((g - 594) / 4), up = win(g, 588, 596.5, 4, 2.5) * (w === "kid" ? 1 : 0.6);
  o.bend += 0.075 * up - bd * (0.25 * s1 + 0.35 * s2 + 0.4 * s3) + ring(g, 598, -0.03, 4, 0.8); o.lean += 0.03 * up + (w === "ada" ? 0.055 * s2 + 0.02 * s3 : w === "pal" ? 0.04 * s2 + 0.015 * s3 : 0); o.shrug += 0.012 * s1 + 0.016 * s2 - 0.03 * up + 0.012 * s3; o.sq += -0.02 * up; o.neck += 0.012 * s1 + 0.012 * s3;
  const sq = 0.42 * s1 * (1 - s3) * (1 - 0.4 * s2); if (sg < 0) o.lidL = Math.max(o.lidL, sq); else o.lidR = Math.max(o.lidR, sq); if (sg < 0) o.bR += 9 * s1 * (1 - s3); else o.bL += 9 * s1 * (1 - s3);
  o.eyeK += 0.15 * s2 + 0.55 * s3; o.cheek = Math.max(o.cheek, 0.25 * s1 + 0.35 * s2); if (w === "ada") o.p[0] += 0.015 * s1; if (w === "kid") { o.p[0] += 0.03; o.p[1] += 0.065; }   // (his feet are hidden: he stands clear over her hair)
};
const PF: Partial<Record<Who, number>> = Object.fromEntries(PASSES().map((q) => [q.w, q.f]));
const perform = (who: Who, o: Act, f0: number) => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0;
  if (who === "turtle") {         // THE TURTLE: heavy wise lids, a truly slow blink with a tiny nod; she looks back only once (~712), else straight ahead
    let lid = 0; for (const e of TURTLE_BEATS) if (e.kind === "blink" && hk === e.f < 89) lid = Math.max(lid, lidEnv(f, e.f, 6, 3, 6)); o.lidL = Math.max(o.lidL, 0.3); o.lidR = Math.max(o.lidR, 0.3); o.wide = 1;
    if (!hk && f >= 688 && f < 716) { const b = placeOf("bean", f0), k = smooth((f - 705) / 6); if (b) { o.turn += (0.85 - o.turn) * k; o.look = [o.look[0] + (0.95 - o.look[0]) * k, o.look[1] + (-0.3 - o.look[1]) * k]; } o.lidL -= 0.1 * k; o.lidR -= 0.1 * k; }
    o.lidL = Math.max(o.lidL, lid); o.lidR = Math.max(o.lidR, lid); o.pitch += 0.6 * lid; o.sq -= 0.018 * lid; o.mk = 0.55 + 0.45 * lid; return;
  }
  if (!(FOLKS as Who[]).includes(who)) { if (who === "al1" && !hk && f >= 89 && f < 123) o.p[0] -= 0.06; if (f >= 631 && f < 747) { const u = PF[who] ?? 0; o.sq += -0.02 + ring(f, u, 0.03, 5, 0.6); } return; }
  const w = who as Folk;
  if (w === "bean" && !(f >= 269 && f < 376)) beanBody(o, f, hk); else if (w.startsWith("bean")) gateBody(w, o, f);
  else if (w === "pal" && f < 233) { o.bend += k1(f, [[202, 0], [208, 0], [216, 0.05], [228, -0.045], [233, 0]]); }
  else if (w === "pal" && f < 269) { o.shrug += 0.034 * win(f, 238, 247, 4, 5); o.bend += k1(f, [[233, 0], [237, -0.025], [243, 0.035], [256, 0.03], [264, 0]]); o.sq += -0.012 * win(f, 245, 251, 2, 4); }
  else if (f >= 502 && f < 631 || f >= 455 && f < 502) viewerBody(w, o, f);
  else if (w === "pal") { o.bend += k1(f, [[747, -0.02], [764, -0.02], [771, 0.0], [784, 0.01], [792, -0.03], [802, 0.02]]); o.p[0] -= 0.035 * win(f, 762, 784, 5, 5); o.shrug += 0.024 * win(f, 765, 776, 4, 5); }
  else {                          // THE TIRED FAMILY: shoulders hang, one weight shift after the other; the sad ones follow him with head, then waist
    const i = w === "ada" ? 0 : w === "bo" ? 1 : 2, u = PF[w]; o.shrug -= 0.018; o.neck -= 0.008; if (f >= 631 && f < 747) { o.aR[0] -= 0.05; o.aL[0] -= 0.05; } o.bend += 0.028 * Math.sin(f * 0.13 + i * 2 - 0.9); o.lidL = Math.max(o.lidL, 0.26); o.lidR = Math.max(o.lidR, 0.26);
    if (u !== undefined && f >= 631 && f < 747) { const s = win(f, u - 3, u + 30, 8, 8); o.bend -= 0.06 * s; o.shrug += 0.022 * win(f, u - 5, u + 8, 4, 6); o.lidL -= 0.2 * s; o.lidR -= 0.2 * s; o.wide = 0.6 + 0.3 * s; }
  }
  // the SAME round white eyes in every shot; the far eye never slides off the head (the pupils do the looking); the leading shoulder comes up with the turn
  o.wide = Math.max(0.62, o.wide); const T = Math.abs(o.turn); if (T > 0.5) o.turn = Math.sign(o.turn) * (0.5 + 0.38 * (T - 0.5));
  o.bend = Math.max(-0.17, Math.min(0.17, o.bend)); o.aR[1] += 0.02 * Math.max(0, o.turn); o.aL[1] += 0.02 * Math.max(0, -o.turn);
};
/** weight: squash + lean of the people arrive over two frames, never as a one-frame snap (not across a cut) */
const heavy = (who: Who, o: Act, f: number) => { if (hookSide(f) || !(FOLKS as Who[]).includes(who) || CUTS.some((c) => c <= f && c > f - 1)) return; const q = poseAt(who, (f - 1) / FPS); if (q.on) { o.sq = 0.55 * o.sq + 0.45 * q.sq; o.lean = 0.55 * o.lean + 0.45 * q.lean; } };
const base = (who: Who, t: number): Act => { const o = still(poseAt(who, t)); if (o.on) heavy(who, o, t * FPS); if (o.on) perform(who, o, t * FPS); return o; };
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
/** the damped swing of the hair after the head: get(i) = the pose i frames ago (null = before the cut) */
const spring = (get: (i: number) => Act | null): [number, number] => {
  let sx = 0, sy = 0; const A: (Act | null)[] = []; for (let i = 0; i < 16; i++) { const a = get(i); if (!a) break; A.push(a); }
  for (let i = 0; i + 2 < A.length; i++) { const a = A[i]!, b = A[i + 1]!, c = A[i + 2]!, e = Math.exp(-i / 4) * Math.cos(i * 0.78); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
  return [Math.max(-0.5, Math.min(0.5, -7 * sx)), Math.max(-1, Math.min(1, -5 * sy))];
};
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, hk = hookSide(f), c0 = hk ? (wrapF(f) >= 62 ? 62 : -12) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6)), g = hk ? wrapF(f) : f;
    const [hl, hy] = spring((i) => { if (g - i < c0) return null; const a = base(who, loopF(g - i) / FPS); return a.on ? a : null; });
    out = { ...o, hl: hl + o.hl, hy: Math.max(-1, Math.min(1, hy + o.hy)) };
  }
  memo.set(key, out); if (memo.size > 600) memo.delete(memo.keys().next().value as string); return out;
};
