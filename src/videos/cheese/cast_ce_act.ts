// OWNER: agent c (cast). THE ACTING LAYER of "Cheese": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (agent c adds it here: one arm / one brow at a time, extra mouths, slow
// blinks) + a real SPRING follow-through on hair / ears / arms (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut; THE LOOP
// seam (831 .. 839 -> 0) runs straight through. Pure function of the frame. ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, below the shoulders, beside the body.
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, CUTS, hookSide, wrapF, hash2, win } from "./story";
export type MouthX = MouthK | "half" | "purse" | "frown";
export type Act = Omit<Pose, "mouth"> & {
  mouth: MouthX; hl: number; hy: number;
  /** extra brow height per side (px; screen left / right eye); worry = the inner brow ends lifted (px) */
  bL: number; bR: number; worry: number; aR: [number, number]; aL: [number, number];
};
const base = (who: Who, t: number): Act => {
  const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, aR: [0, 0], aL: [0, 0] }; if (!o.on) return o; const f = t * FPS;
  // (first pass) one arm answers each head turn, one brow up in doubt; agent c replaces this with beat-by-beat acting
  const s = o.turn, h = hash2(Math.floor(f / 40), who === "bean" ? 1 : 2); o.aR = [0.02 * Math.max(0, -s), 0.05 * Math.max(0, -s) + 0.02 * h]; o.aL = [0.02 * Math.max(0, s), 0.05 * Math.max(0, s)];
  if (who === "bean" && o.mouth === "wobble") { o.worry = 10; o.bR = 8 * win(f, 60, 72, 3, 2) + 10 * win(f, 168, 182, 3, 2); } if (o.mouth === "flat") o.bL = 8 * h; return o;
};
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-9, ...CUTS.filter((c) => c <= w)) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS); let sx = 0, sy = 0;
    for (let i = 0; i < 9; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / 3.2) * Math.cos(i * 0.8); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
    out = { ...o, hl: Math.max(-0.5, Math.min(0.5, -9 * sx)), hy: Math.max(-1, Math.min(1, -7 * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
