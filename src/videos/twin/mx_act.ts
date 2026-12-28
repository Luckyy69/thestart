// OWNER: cast. THE ACTING LAYER of "Mirrors do NOT flip left and right": actAt(who, t) = story poseAt (every staged beat lives there) + weight (squash + lean arrive over two frames) + a damped SPRING follow-through on hair and
// ears (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a hard cut, (the memory clock runs on through frame 0). Pure function of the frame.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, beside the belly, below the shoulders.
import { Pose, Who, poseAt, FPS, CUTS, TOTAL } from "./story";
/** the last cut before f (the first shot remembers the last one: the film is a loop) */
const lastCut = (f: number) => (f < CUTS[0] ? CUTS[CUTS.length - 1] - TOTAL : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6)));
const raw = (who: Who, f: number) => poseAt(who, (f < 0 ? f + TOTAL : f) / FPS);
export type Act = Pose & { hl: number; hy: number; elb: number; wind: number };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, elb: 0.25, aR: [...q.aR], aL: [...q.aL], lR: [...q.lR], lL: [...q.lL], lw: [...q.lw], wind: -1 });
const base = (who: Who, f: number): Act => {
  const o = still(raw(who, f)); if (!o.on) return o;
  if (f - 1 >= lastCut(f)) { const q = raw(who, f - 1); if (q.on) { o.sq = 0.6 * o.sq + 0.4 * q.sq; o.lean = 0.6 * o.lean + 0.4 * q.lean; } }
  o.wide = Math.max(0.62, o.wide); const T = Math.abs(o.turn); if (T > 0.5) o.turn = Math.sign(o.turn) * (0.5 + 0.45 * (T - 0.5));
  o.bend = Math.max(-0.17, Math.min(0.17, o.bend)); return o;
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
  const f = Math.round(t * FPS * 1000) / 1000, o = base(who, f); let out = o;
  if (o.on) { const c0 = lastCut(f), [hl, hy] = spring((i) => { if (f - i < c0) return null; const a = base(who, f - i); return a.on ? a : null; }); out = { ...o, hl, hy }; }
  memo.set(key, out); if (memo.size > 600) memo.delete(memo.keys().next().value as string); return out;
};
