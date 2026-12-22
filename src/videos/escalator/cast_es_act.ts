// OWNER: agent c (cast). THE ACTING LAYER of "Escalator": actAt(who, t) = story poseAt (the lead's staged beats: the two halves, turns, faces, arms) + (yours to add here) finer performance + a
// real SPRING follow-through on hair / arms / spikes (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut; THE LOOP
// seam (791 .. 804 -> 0) runs straight through. Pure function of the frame. ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; always bent, beside the belly.
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, CUTS, hookSide, wrapF } from "./story";
export type MouthX = MouthK;
export type Act = Pose & { hl: number; hy: number };
const base = (who: Who, t: number): Act => { const q = poseAt(who, t); return { ...q, p: [...q.p], look: [...q.look], aR: [...q.aR], aL: [...q.aL], hl: 0, hy: 0 }; };
const HX = (o: Act) => o.p[0] + o.top + 1.28 * o.lean + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-14, ...CUTS.filter((c) => c <= w)) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS); let sx = 0, sy = 0;
    for (let i = 0; i < 9; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / 3.2) * Math.cos(i * 0.8); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
    out = { ...o, hl: Math.max(-0.5, Math.min(0.5, -5 * sx)), hy: Math.max(-1, Math.min(1, -6 * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
