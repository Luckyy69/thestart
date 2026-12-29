// OWNER: cast. THE ACTING LAYER of "That cloud weighs as much as 300 cars": actAt(who, t) = story poseAt (every staged beat lives there) + weight (squash + lean arrive over two frames) + a damped SPRING follow-through on hair and
// ears (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut, (the memory clock runs on through frame 0). Pure function of the frame.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, beside the belly, below the shoulders.
import { Pose, Who, poseAt, FPS, CUTS, FOLKS, hookSide, wrapF, frameOf, C0 } from "./story";
/** the last cut before f as this actor lives it */
const lastCut = (_who: Who, f: number) => Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
export type Act = Pose & { hl: number; hy: number; elb: number; wind: number };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, elb: 0.25, aR: [...q.aR], aL: [...q.aL], lR: [...q.lR], lL: [...q.lL], wind: -1 });
const isF = (w: Who) => (FOLKS as Who[]).includes(w);
const heavy = (who: Who, o: Act, f: number) => { if (!isF(who)) return; const hk = hookSide(f), g = wrapF(f); if (hk ? g - 1 < C0 : f - 1 < lastCut(who, f)) return; const q = poseAt(who, (hk ? frameOf(g - 1) : f - 1) / FPS); if (q.on) { o.sq = 0.6 * o.sq + 0.4 * q.sq; o.lean = 0.6 * o.lean + 0.4 * q.lean; } };
const base = (who: Who, t: number): Act => {
  const o = still(poseAt(who, t)); if (!o.on) return o; heavy(who, o, Math.round(t * FPS * 1000) / 1000); if (!isF(who)) return o;
  // the SAME round white eyes in every shot; the far eye never slides off the head; the leading shoulder comes up with the turn
  o.wide = Math.max(0.62, o.wide); const T = Math.abs(o.turn); if (T > 0.5) o.turn = Math.sign(o.turn) * (0.5 + 0.45 * (T - 0.5));
  o.bend = Math.max(-0.17, Math.min(0.17, o.bend)); o.aR[1] += 0.02 * Math.max(0, o.turn); o.aL[1] += 0.02 * Math.max(0, -o.turn); return o;
};
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const spring = (get: (i: number) => Act | null): [number, number] => {
  let sx = 0, sy = 0; const A: Act[] = []; for (let i = 0; i < 16; i++) { const a = get(i); if (!a) break; A.push(a); }
  for (let i = 0; i + 2 < A.length; i++) { const [a, b, c] = [A[i], A[i + 1], A[i + 2]], e = Math.exp(-i / 4) * Math.cos(i * 0.78); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
  return [Math.max(-0.5, Math.min(0.5, -7 * sx)), Math.max(-1, Math.min(1, -5 * sy))];
};
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = Math.round(t * FPS * 1000) / 1000, hk = hookSide(f), g = hk ? wrapF(f) : f, c0 = hk ? C0 : lastCut(who, f);
    const [hl, hy] = spring((i) => { if (g - i < c0) return null; const a = base(who, (hk ? frameOf(g - i) : g - i) / FPS); return a.on ? a : null; });
    out = { ...o, hl, hy: Math.max(-1, Math.min(1.4, hy * (1 - o.fly) + 1.25 * o.fly)) };
  }
  memo.set(key, out); if (memo.size > 600) memo.delete(memo.keys().next().value as string); return out;
};
