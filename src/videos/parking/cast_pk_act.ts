// OWNER: agent c (cast). THE ACTING LAYER of "Parking": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (`perform`: agent c adds shoulders, one-sided faces, small
// weight shifts here) + a real SPRING follow-through on hair / ears / the frog's eye domes (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration.
// History stops at a hard cut, EXCEPT the loop cut (800 = the hook run-up): frame 0 keeps the swing of frame 817. Pure function of the frame.
// perform never adds a hop (the sound reads the hops off poseAt; ONE exception: the frog's rebound off his own stomp 772-781, in step with the car's hop) and never moves anybody more than 7 cm.
// ARMS (standing BEAN only): aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; elb 0..1 = the elbows turn outward. Always bent, below the shoulders, beside the body.
// THE FROG'S EXTRAS: eyeK = the eyes grow, pupil = their size, spark = hopeful sparkles, slant = cross lids, peek = only the left eye opens, smirk = one mouth corner up, sway = the round body
// swings between feet and head (m), wind = where a blast blows the hair (-1 screen-left .. +1 right), ft = the tapping foot (-1 left .. +1 right), fl = the flippers swing out [L, R] 0..1.
// FROG_X = the frog's place ON THE BOX per shot (m, cheated across hard cuts): he looks through the free gap between the two heads instead of hiding behind BEAN's hair.
import { Pose, Who, poseAt, FPS, CUTS, BEAT, CREEPS, hookSide, wrapF, loopF, win, k1, smooth, cycSin, beatHop, volAt } from "./story";
export type Act = Pose & { hl: number; hy: number; cheek: number; elb: number; aR: [number, number]; aL: [number, number]; eyeK: number; pupil: number; spark: number; slant: number; peek: number; smirk: number; sway: number; ft: number; fl: [number, number]; wind: number };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, cheek: 0, elb: Math.min(1, Math.max(0, 16 * q.arm)), aR: [q.arm, q.armUp], aL: [q.arm, q.armUp], eyeK: 0, pupil: 1, spark: 0, slant: 0, peek: 0, smirk: 0, sway: 0, ft: 0, fl: [0, 0], wind: -1 });
/** [from, to, x (m, screen-right), lift by stretching (sq)] */
export const FROG_X: [number, number, number, number][] = [[57, 92, -0.13, 0.15], [118, 153, -0.305, 0.07], [153, 172, -0.02, 0.12], [215, 256, -0.17, 0.16], [256, 291, -0.1, 0.13], [351, 385, -0.25, 0.1], [617, 657, -0.06, 0.16], [681, 698, -0.02, 0], [698, 780, -0.1, 0.12], [780, 800, -0.1, 0.22]];
/** the whole-body dance: feet tap in turn, the belly swings the other way, the flippers fly (a = size) */
const dance = (o: Act, f: number, a: number) => { const s = cycSin(f, 0.5), h = beatHop(f); o.sway += -0.055 * a * s; o.ft = a * Math.max(-1, Math.min(1, 1.5 * s)) * (0.35 + 0.65 * h); o.fl = [a * (0.35 + 0.65 * Math.max(0, s)) * h, a * (0.35 + 0.65 * Math.max(0, -s)) * h]; o.smirk = 0; };
const frogPlay = (o: Act, f: number) => {
  for (const [a, b, x, q] of FROG_X) if (f >= a && f < b) { o.p[0] += x; o.sq += q; }
  if (hookSide(f)) { o.p[0] -= 0.07; o.sq += 0.15; }   // (his whole face above the two hairdos, on the cover frame too)
  if (hookSide(f) || f < BEAT.down) dance(o, f, hookSide(f) ? 1 : 1 - smooth((f - 87) / 4));
  else if (f < 118) {            // SHOCK: frozen in mid-step (one foot still up); only the eyes follow the leaves; the foot sinks; he swells with insult, turns away, looks back at us from the corner of his eye
    const off = smooth((f - 109) / 5); o.ft = k1(f, [[92, 0.9], [105, 0.9], [108, 0]]); o.fl = [0.9 * (1 - smooth((f - 105) / 4)), 0.6 * (1 - smooth((f - 105) / 4))]; o.lean += 0.1 * (1 - smooth((f - 104) / 5)); o.sq += 0.13 * win(f, 92, 109, 1.5, 4); o.eyeK = k1(f, [[92, 0.7], [94, 1.25], [97, 1], [108, 0.9], [112, 0]]); o.pupil = 1 - 0.42 * (1 - off);
    o.mk = f < 110 ? 1 : o.mk; o.slant = 0.9 * off; o.cheek = off; o.turn += 0.42 * off; o.look[0] = (1 - off) * o.look[0] - 0.75 * off; o.pitch = -0.6 * off; o.sq -= 0.04 * off;
  } else if (f < 194) {          // SULKING: nose up, one side-long look; a huff on the creeps
    o.slant = 0.9; o.pitch = -0.5; o.look[0] = f < 153 ? k1(f, [[118, -0.6], [133, -0.6], [136, 0.7], [150, 0.7]]) : f < 172 ? 0.65 : o.look[0]; o.look[1] = f < 172 ? 0.35 : 0.05; if (f < 153) o.turn = k1(f, [[118, -0.3], [133, -0.3], [138, 0.25]]); if (f >= 153 && f < 172) o.turn = 0.25; for (const [c] of CREEPS) o.sq -= 0.05 * win(f, c + 1, c + 6, 1.5, 3);
  } else if (f < 215) {          // HOPE: he grows on tiptoe toward his one tiny note, eyes full of stars ... BEAN's look: pop: flat as a pancake
    const h = smooth((f - 195) / 5) * (f < 205 ? 1 : 0), d = f >= 205 ? smooth((f - 206) / 5) : 0; o.happy = 0;
    if (f < 205) { o.lean *= 0.55; o.spark = h; o.eyeK = 0.85 * h; o.wide = Math.max(o.wide, h); o.turn = 0.42 * h - 0.1 * (1 - h); o.look = [0.55 * h, 0.05 - 0.6 * h]; o.pitch = -0.7 * h; o.sq += 0.12 * h; o.slant = 0.9 * (1 - h); o.mouth = h > 0.3 ? "smile" : "frown"; o.mk = 1; o.cheek = 1 - h; o.brow = 12 * h; o.tilt += 0.1 * h * Math.sin((f - 196) * 0.55); o.fl = [0.5 * h, 0.5 * h]; }
    else { const w = 1 - smooth((f - 208) / 4); o.eyeK = 0.7 * w; o.pupil = 1 - 0.4 * w; o.wide = Math.max(o.wide, w); o.mouth = f < 210 ? "o" : "wobble"; o.mk = 0.8; o.cheek = 0; o.sulk = 0; o.sq -= 0.16 * d; o.slant = -0.75 * d; o.lidL = o.lidR = Math.max(0.36 * d, o.lidL > 0.8 ? 1 : 0); o.brow = 10; o.turn = 0.3 * w; o.look = [0.4 * w, -0.4 * w + 0.35 * d]; }
  } else if (f < 291) { if (f < 256) o.wide = 0.6 + 0.2 * smooth((f - 216) / 5); o.cheek = 0; o.sulk = 0; o.brow = 8; o.eyeK = 0.35 + (f >= 256 ? 0.4 * win(f, 263, 291, 2, 10) : 0); o.spark = 0.8; o.lidL = o.lidL > 0.8 ? o.lidL : 0; o.lidR = o.lidR > 0.8 ? o.lidR : 0; o.mouth = f < 256 ? "o" : "smile"; o.mk = f < 256 ? 0.2 : 0.8; if (f >= 256) { o.turn = k1(f, [[263, 0], [267, -0.35], [278, -0.35], [282, 0.35]]); o.look[0] = o.turn * 1.5; } }
  else if (f < BEAT.mute) { o.spark = 0.5; if (f >= 385 && f < 409) o.on = false; else if (f >= 351) { o.eyeK = 0.5; o.look = [0.3, -0.8]; o.mouth = "o"; o.mk = 0.2; } }   // (BEAN's big close-up between two hard cuts: the frog would only be a green speck behind his hair)
  else if (f < 477) {            // THE SILENT CONCERT: twice the dance; one eye opens; he freezes with the grin still on; a look down at the box; a stamp; us
    if (f < 452) { dance(o, f, 1.15); o.lean *= 1.35; o.brow = 0; }
    else if (f < 457) { o.happy = 1; o.peek = 1; o.lidL = f < 453 ? 0.7 : 0; o.lidR = 0; o.mouth = "grin"; o.mk = 1; o.wide = 0.9; o.look = [0.1, 0.1]; o.hop = 0; o.sq = 0.02; o.lean = -0.22; o.ft = -0.9; o.fl = [0.4, 0.7]; o.tilt = -0.1; o.sway = 0.055; }
    else { const u = smooth((f - 457) / 3), us = smooth((f - 468) / 3); o.lean -= 0.22 * (1 - u); o.sway = 0.055 * (1 - u); o.tilt -= 0.1 * (1 - u); o.ft = -0.9 * (1 - u) + (f >= 460 && f < 463 ? 0.9 : 0); o.fl = [0.4 * (1 - u), 0.7 * (1 - u)]; o.eyeK = 0.7 * u * (1 - 0.5 * us); o.pupil = 1 - 0.3 * us; o.mouth = f < 468 ? "o" : f < 472 ? "flat" : "wobble"; o.mk = 0.5; o.tilt += 0.2 * win(f, 463, 469, 2, 2); o.slant = -0.6 * us; o.brow = 12; if (f < 468) o.lidL = o.lidR = 0; else o.lidL = o.lidR = lid(f, 472); o.sq -= 0.05 * us; }
  } else if (f < BEAT.blast) { const k = smooth((f - 502) / 5); o.cheek = 1.25 * k; o.sq += 0.12 * k; o.look = [0, 0.03]; o.eyeK = 0.35 * k; o.brow = 8; o.bR = 10 * k; o.fl = [0.5 * k, 0.5 * k]; }   // (he swells up like a ball)
  else if (f < 589) {
    if (f < 562) dance(o, f, 1.2); else { const c = f - 566, k = smooth(c / 5); if (k <= 0) dance(o, f, 1); else { o.hop *= 1 - k; o.lean *= 1 - k; o.tilt *= 1 - k; o.sq *= 1 - 0.7 * k; o.wide = 0.6 + 0.3 * k; o.eyeK = 0.8 * k; o.turn = k1(f, [[570, 0], [574, -0.6], [580, -0.6], [584, 0.2]]); o.look = [o.turn, 0.6]; } }
  } else if (f < 617) {          // he cannot believe it: down at them on the left, on the right ... at us; all the air goes out
    const d = smooth((f - 603) / 5); o.eyeK = 0.9 * (1 - d); o.pupil = 1 - 0.3 * (1 - d); o.pitch = 0.7 * win(f, 590, 604, 3, 3); o.ft = -0.8 * win(f, 588, 594, 2, 2); o.slant = -0.35 * d; o.cheek = 0; o.sq -= 0.07 * d; o.mk = f < 603 ? 0.8 : 0.4; o.brow = f < 603 ? 12 : 0; o.mouth = f < 604 ? "o" : f < 610 ? "flat" : "wobble"; o.sulk = 0;
  } else if (f < BEAT.laugh) {   // peeping over the two heads: still a little offended, curious during the glide, proud when they stand, then plotting
    if (f < 657) { o.slant = 0.7; o.cheek = 0.5; } else if (f < 681) { o.cheek = 0; o.slant = 0; o.eyeK = 0.5; o.mouth = "o"; o.mk = 0.1; o.lean += 0.12 * win(f, 658, 681, 6, 7); o.brow = 8; o.lidL = o.lidR = 0; }
    else if (f < 698) { o.mouth = "smile"; o.mk = 0.7 + 0.3 * win(f, 684, 698, 4, 1); o.eyeK = 0.3; o.spark = 0.6; o.slant = 0; o.cheek = 0; o.lidL = o.lidR = 0; o.happy = win(f, 687, 697, 1.5, 1.5); }
    else { o.slant = 0.55; o.cheek = 0.2; o.mouth = f < 716 ? "flat" : "smile"; o.mk = 0.3; o.smirk = 0.8 * smooth((f - 716) / 6); }
  } else if (f < BEAT.knob) {    // THE LAST LAUGH: silence. The eyes slide to us first, then the face; one brow; the grin grows out of one corner; he sinks into his crouch
    const k = smooth((f - 760) / 4), dn = smooth((f - 767.5) / 2.5); o.look = [k1(f, [[757, -0.7], [758, -0.7], [760, 0.12], [765, 0]]), 0.05]; o.slant = 0.75; o.lidL = Math.max(o.lidL, 0.36) * (1 - 0.4 * dn); o.lidR = 0.36 * (1 - 0.75 * k); o.mouth = k > 0.05 ? "grin" : "flat"; o.mk = 0.05 + 0.95 * k; o.smirk = k * (1 - 0.7 * dn); o.bR = 15 * k; o.cheek = 0.45 * k; o.eyeK = 0.25 * k; o.tilt += 0.09 * k * (1 - dn); o.lidL = Math.max(o.lidL > 0.8 ? 0.36 : o.lidL, f >= 762 && f < 766 ? 1 : 0); if (f >= 761 && f < 767) o.lidR = Math.min(o.lidR, 0.3 * (1 - k));   // (763 one slow wink at us)
    o.fl = [0.3 * dn, 0.3 * dn];
  } else { const k = smooth((f - 773) / 4); if (f < 781) o.hop += f < 774 ? 0 : 0.2 * Math.sin((Math.PI * (f - 773.4)) / 7.6); dance(o, f, 1.25 * k); if (f < 774) o.sq = -0.2; if (f < 776) { o.sq += f < 774 ? 0 : 0.12 * (1 - k); o.fl = [1 - 0.4 * k, 1 - 0.4 * k]; } }
};
const lid = (f: number, p: number) => (f < p - 1 ? 0 : f < p ? smooth(f - p + 1) : f < p + 2 ? 1 : Math.max(0, 1 - (f - p - 2) / 2));
const perform = (who: Who, o: Act, f: number) => {
  o.aR[1] += 0.02 * Math.max(0, o.turn); o.aL[1] += 0.02 * Math.max(0, -o.turn);
  if (who === "frog") { o.cheek = Math.max(o.cheek, 0.9 * o.sulk); frogPlay(o, f); return; }
  if (f >= 562 && f < 589 && o.blow > 0) o.blow = 0.78 + 0.22 * Math.sin(f * 0.8 + (who === "pal" ? 0 : 2));   // (a steady gale, fluttering)
  if (o.blow > 0) o.hy -= 0.25 * o.blow; if (f >= BEAT.knob && f < BEAT.loopCut && who === "bean") o.wind = 1;   // (the last laugh blows both partings OUTWARD: the frog between them stays in view)
  if (who === "bean") {
    // THE EAR WIGGLE: head, hair, eyes, breath stand still; only the ears swing out, big + round, three times, folding back in between (peaks = the sound's three blips)
    if (f >= 153 && f < 172) { o.lidL = o.lidR = 0; o.lean = 0; o.sq = 0; o.neck = 0; o.look = [0, 0.02]; o.turn = 0; o.tilt = 0; o.brow = 4; o.mouth = "flat"; o.mk = 0.7; o.hl = 0; if (f >= 154 && f < 170.5) { const u = (f - 154) / 16, e = Math.abs(Math.sin(u * Math.PI * 3)); o.ear = (1.18 * Math.pow(e, 0.8) - 0.18 * win(f, 154, 170.5, 1, 1)) * (1 - 0.22 * u); } else o.ear = 0; }
    if (f >= 118 && f < 153) { o.eyeK = 0.5 * smooth((f - 119) / 6); o.turn *= 0.8; o.lean *= 0.4; }
    if (f >= 351 && f < 409) { const k = k1(f, [[354, 0.1], [362, 0.1], [365, 0.34], [370, 0.34], [373, 0.5], [377, 0.5], [381, 0.74], [385, 0.74], [389, 1], [409, 1]]); o.eyeK = k; o.pupil = 1 - 0.22 * k; o.cheek = 0.9 * k; o.neck -= 0.012 * k; o.tilt += 0.02 * k * Math.sin(f * 1.9 + 1); o.blush = Math.min(1, o.blush);
      if (f >= 385) { const tw = Math.max(win(f, 394, 399, 1.5, 2), 0.8 * win(f, 401, 406, 1.5, 2)); o.eyeK = 2.2; o.mouth = "wobble"; o.mk = 1; o.pupil = 0.62 - 0.08 * smooth((f - 392) / 10); o.cheek = 1.1; o.lean *= 0.55; o.bL = 15 * tw; o.bR = -5 * tw; o.look = [0.05 * Math.sin(f * 1.7), 0.04]; o.blush = 1; o.lidL = o.lidR = 0; } }   // (the extreme close-up: pinprick pupils, cheeks like balloons, one brow twitches on its own)
    if (f >= 198 && f < 214) o.wide = 1 - 0.7 * win(f, 198, 214, 3.5, 4);
    if (f >= 200 && f < 210) { o.eyeK = -0.15; o.lidL = Math.max(o.lidL, 0.28); o.lidR = Math.max(o.lidR, 0.28); }
  }
  if (who === "pal" && f >= 118 && f < 153) {   // three clear beats: HIS EARS? (nose to nose with them, one brow up) ... THE CAR? (down at the bonnet) ... US (dead still, one brow, crooked mouth)
    const A = 1 - smooth((f - 130) / 3), D = win(f, 130, 143, 4, 4), Z = smooth((f - 141) / 5);
    o.lean -= 0.03 * smooth((f - 119) / 5) * A; o.look = [(1.1 * A) * (1 - Z), -0.12 * A + 0.95 * D]; o.pitch = 0.95 * D - 0.12 * A; o.wide = 0.75 * A + 0.55 * D + 0.35 * Z; o.bL = 16 * Z; o.bR = 15 * A * smooth((f - 121) / 3); o.brow = 4 + 5 * D - 3 * Z; o.mouth = f < 131 ? "o" : f < 142 ? "flat" : "crook"; o.mk = f < 131 ? 0.15 : f < 142 ? 0.6 : 0.8; o.tilt = -0.1 * A + 0.17 * Z; o.shrug += 0.03 * Z;
  }
  if (f >= 68 && f < 92) o.p[0] += (who === "bean" ? 0.055 : -0.035) * smooth((f - 69) / 6);   // (he turns round to the frog: room between the two faces)
  if (f >= 57 && f < 68) { o.eyeK = 0.4 * win(f, 57, 72, 3, 4); }
  if (f >= 263 && f < 291) o.eyeK = 0.45 * (win(f, 263, 278, 2, 8) + 0.5 * win(f, 278, 291, 2, 6));
  if (f >= 477 && f < 617) { if (who !== "bean") { o.eyeK = 0.55; o.look = [o.look[0] * 0.5, o.look[1] * 0.5]; } }
  if (f >= 772 && f < 784) o.eyeK = 0.6 * win(f, 772, 785, 1, 5);
};
const base = (who: Who, t: number): Act => { const o = still(poseAt(who, t)); if (o.on) perform(who, o, t * FPS); return o; };
const HX = (o: Act) => o.p[0] + 1.2 * o.sway + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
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
    const f = t * FPS, hk = hookSide(f), c0 = hk ? -18 : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6)), g = hk ? wrapF(f) : f;
    const [hl, hy] = spring((i) => { if (g - i < c0) return null; const a = base(who, loopF(g - i) / FPS); return a.on ? a : null; });
    out = { ...o, hl: hl + o.hl, hy: Math.max(-1, Math.min(1, hy + o.hy)) };
  }
  memo.set(key, out); if (memo.size > 600) memo.delete(memo.keys().next().value as string); return out;
};
