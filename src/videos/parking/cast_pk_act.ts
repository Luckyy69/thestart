// OWNER: agent c (cast). THE ACTING LAYER of "Parking": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (`perform`: agent c adds shoulders, one-sided faces, small
// weight shifts here) + a real SPRING follow-through on hair / ears / the frog's eye domes (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration.
// History stops at a hard cut, EXCEPT the loop cut (800 = the hook run-up): frame 0 keeps the swing of frame 817. Pure function of the frame.
// perform never adds a hop (the sound reads the hops off poseAt) and never moves anybody more than 7 cm.
// ARMS (standing BEAN only): aR / aL = [out, up] (m) on top of the rest pose, R = screen-left; elb 0..1 = the elbows turn outward. Always bent, below the shoulders, beside the body.
import { Pose, Who, poseAt, FPS, CUTS, hookSide, wrapF, loopF, win, k1 } from "./story";
export type Act = Pose & { hl: number; hy: number; cheek: number; elb: number; aR: [number, number]; aL: [number, number] };
export const still = (q: Pose): Act => ({ ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, cheek: 0, elb: Math.min(1, Math.max(0, 16 * q.arm)), aR: [q.arm, q.armUp], aL: [q.arm, q.armUp] });
const perform = (who: Who, o: Act, f: number) => {
  o.aR[1] += 0.02 * Math.max(0, o.turn); o.aL[1] += 0.02 * Math.max(0, -o.turn);
  if (who === "frog") { o.cheek = Math.max(o.cheek, o.sulk); if (f >= 505 && f < 514) o.cheek = k1(f, [[505, 0], [512, 1]]); return; }
  if (o.blow > 0) { o.hy -= 0.5 * o.blow; o.hl += 0.12 * o.blow * Math.sin(f * 1.3 + (who === "pal" ? 1 : who === "ada" ? 2 : 0)); }   // (the blast blows the hair forward over the brow)
  if (who === "bean" && f >= 160 && f < 172) o.lean += 0.012 * win(f, 160, 172) * Math.sin(f * 0.8);
};
const base = (who: Who, t: number): Act => { const o = still(poseAt(who, t)); if (o.on) perform(who, o, t * FPS); return o; };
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
    const f = t * FPS, hk = hookSide(f), c0 = hk ? -18 : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6)), g = hk ? wrapF(f) : f;
    const [hl, hy] = spring((i) => { if (g - i < c0) return null; const a = base(who, loopF(g - i) / FPS); return a.on ? a : null; });
    out = { ...o, hl: hl + o.hl, hy: Math.max(-1, Math.min(1, hy + o.hy)) };
  }
  memo.set(key, out); if (memo.size > 600) memo.delete(memo.keys().next().value as string); return out;
};
