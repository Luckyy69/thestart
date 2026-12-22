// OWNER: agent c (cast). THE ACTING LAYER of "Escalator": actAt(who, t) = story poseAt (the lead's staged beats: the two halves, turns, faces, arms) + (yours to add here) finer performance + a
// real SPRING follow-through on hair / arms / spikes (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut; THE LOOP
// seam (791 .. 804 -> 0) runs straight through. Pure function of the frame. ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; always bent, beside the belly.
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, BEAT, CUTS, HOPS, HOP_N, hookSide, wrapF, k1, jolt, win, smooth, shotAt, lidEnv } from "./story";
export type MouthX = MouthK;
export type Act = Pose & { hl: number; hy: number; dr: number };
const base = (who: Who, t: number): Act => { const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], aR: [...q.aR], aL: [...q.aL], hl: 0, hy: 0, dr: 0 }; if (o.on) fine(who, Math.round(t * FPS * 1000) / 1000, o); return o; };
/** THE FINER PERFORMANCE on top of the staged beats (same poses, same timing) */
const fine = (who: Who, f: number, o: Act) => {
  if (who === "hog") return hogFine(f, o);
  if (who === "bean") {
    // WHOA: the whole body takes the hit
    if (f >= 134 && f < 185) o.sq += jolt(f, 143, 0.07, 3.2);
    // THE LEGS (346-386): the UPPER half is a statue: no bounce, no lean, no swinging arms; the face stays smug while the trousers already march; from 353 it looks down at them, puzzled, tilts once
    // (364) and keeps staring to the cut
    if (f >= 338 && f < 386) {
      const u = k1(f, [[338, 0], [342, 1]]), dn = smooth((f - 351) / 5), kn = 1 - smooth((f - 351) / 4); o.sq += (0.002 * Math.sin(f * 0.2) - o.sq) * u; o.hop *= 1 - u; o.aR = [o.aR[0] * (1 - u), o.aR[1] * (1 - u)]; o.aL = [o.aL[0] * (1 - u), o.aL[1] * (1 - u)]; o.shrug *= 1 - u;
      o.pitch = 0.75 * dn; o.look = [0.08 * dn, 0.03 + 0.9 * dn]; o.wide = 0.8 * win(f, 351, 390, 4, 3); o.brow = 13 * win(f, 351, 390, 4, 3); o.worry = 10 * smooth((f - 354) / 5);
      o.tilt = k1(f, [[330, 0.04], [348, 0.06], [362, 0.06], [369, -0.12], [386, -0.12]]); o.turn = 0.08 * dn;
      if (kn > 0.5) { o.mouth = "half"; o.mk = 0.85; o.lidL = Math.max(o.lidL, 0.3 * kn); o.lidR = Math.max(o.lidR, 0.26 * kn); o.bR += 8 * kn; } else { o.mouth = f < 361 ? "flat" : "wobble"; o.mk = 0.6; } o.blush = 0.6;
    }
    // THE LEAN: eyes squeeze for a blink as he snaps back
    if (f >= 526 && f < 535) { const b = lidEnv(f, 530, 1.5, 1.5, 2); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  } else {
    if (f >= 212 && f < 250) o.sq += jolt(f, 224, 0.06, 3.2);
    // THE BUMP: eyes + cheeks squeeze into the pad, a dazed look, then a small sheepish smile
    if (f >= 645 && f < 692) {
      const z = win(f, 667.2, 675, 0.8, 2); o.lidL = Math.max(o.lidL, z); o.lidR = Math.max(o.lidR, z); if (z > 0.3) o.wide *= 1 - z; o.cheek = 0.7 * win(f, 666.5, 675, 1.3, 4); o.blush = Math.max(o.blush, 0.6 + 0.4 * smooth((f - 666) / 4));
      if (f >= 668 && f < 674) { o.mouth = "purse"; o.mk = 0.5; } if (f >= 674) { const k = smooth((f - 674) / 5); o.mouth = "smile"; o.mk = 0.15 + 0.4 * k; o.wide *= 1 - 0.9 * k; o.tilt += 0.07 * Math.sin((f - 674) * 0.42) * k; o.lidL = Math.max(o.lidL, 0.26 * k); o.lidR = Math.max(o.lidR, 0.2 * k); o.worry *= 1 - 0.5 * k; }
    }
  }
};
/** THE HEDGEHOG: patient, precise, unbothered. Before each hop it fixes the next step, sinks, frowns a little with the effort; it lands, blinks once, pleased; on the top step the chest comes up */
const hogFine = (f: number, o: Act) => {
  if (shotAt(f).place !== "metro") return;
  for (const [land] of HOPS) {
    const g = f - land; if (g < -HOP_N - 8 || g > 16) continue; const aim = win(g, -HOP_N - 8, -HOP_N + 2, 4, 3), air = win(g, -HOP_N, 0.5, 2, 1), rest = win(g, 1, 14, 3, 5);
    o.brow -= 9 * aim; o.lidL = Math.max(o.lidL, 0.26 * aim, lidEnv(g, 3, 1.5, 0.5, 2.5)); o.lidR = Math.max(o.lidR, 0.26 * aim, lidEnv(g, 3, 1.5, 0.5, 2.5)); o.pitch -= 0.3 * aim + 0.15 * air; o.brow += 7 * air; o.sq += -0.02 * Math.sin(g * 1.9) * aim;
    if (aim > 0.5 || air > 0.6) { o.mouth = "flat"; o.mk = 0.5; } o.mk = Math.max(o.mk, 0.6 + 0.4 * rest);
  }
  // 768-773 PROUD: a deep breath, the chin up, eyes shut with joy (story: happy); 773 the step under it moves: it only lifts one brow; 776 -> it is carried down, eyes slide to us, a slow blink
  if (f >= BEAT.topLand + 2 && f < BEAT.wake) { const k = win(f, BEAT.topLand + 1, BEAT.wake + 1.5, 2, 1.5); o.sq += 0.05 * k; o.pitch -= 0.55 * k; o.mk = 1; o.mouth = "smile"; }
  if (f >= BEAT.wake && f < BEAT.loopCut) { const k = win(f, BEAT.wake, 786, 1.5, 5); o.bR += 9 * k; if (f < 777) o.lidL = o.lidR = 0; if (f >= 777) { o.mouth = f < 785 ? "flat" : "smile"; o.mk = 0.5; } const b = lidEnv(f, 788, 2, 1, 3); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (f >= BEAT.loopCut) { const k = win(f, BEAT.loopCut, TOTAL + 0.5, 2, 5), b = lidEnv(f, 798, 2, 1.5, 3); o.turn += (0.02 - o.turn) * k; o.look = [0, 0.03]; o.lidL = Math.max(0.34 * k, b); o.lidR = Math.max(0.34 * k, b); o.mouth = "smile"; o.mk = 0.75; o.bR += 6 * k; }
};
const HX = (o: Act) => o.p[0] + o.top + 1.28 * o.lean + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-14, ...CUTS.filter((c) => c <= w)) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS); let sx = 0, sy = 0;
    for (let i = 0; i < 9; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / 3.2) * Math.cos(i * 0.8); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
    let dr = 0; { let n = 0; for (const [i, k] of [[1, 0.2], [2, 0.3], [3, 0.3], [4, 0.2]]) { const g = w - i, a = g >= c0 ? P(g) : null; if (a && a.on) { dr += k * (a.top + 1.1 * a.lean); n += k; } } dr = n > 0 ? dr / n - (o.top + 1.1 * o.lean) : 0; }
    // (the big lean: hair hangs back against the slow fall)
    if (who === "bean" && f >= 484 && f < 535) sx += 0.05 * win(f, 492, 529, 14, 4);
    out = { ...o, dr: Math.max(-0.16, Math.min(0.16, dr)), hl: Math.max(-0.5, Math.min(0.5, -5 * sx)), hy: Math.max(-1, Math.min(1, -6 * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
