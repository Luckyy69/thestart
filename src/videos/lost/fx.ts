// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story WALKS, as cast_lo_act really draws them) so picture = sound:
//   STEP + LANDING PUFFS: small round puffs that roll out from under a landed foot or a hop (warm dust in the sun, blue-violet in the mist).
// GUARDS: nothing in front of a person ever crosses a FACE or a BODY; nothing enters THE WATERMARK box. Round only; every card is a hard cut-out that SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, LO_PAL as P, BEAT, at, airAt, mistAt, hash2, smooth, wrapF, hookSide, Who } from "./story";
import { F } from "./cast_lo_kit";
import { LANDINGS, actAt } from "./cast_lo_act";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR } from "./cast";
/** the frames a hop lands (story poseAt): BEAN pops out of the pile at 153; the small hops of joy */
const HOPS: [number, Who, number][] = [[BEAT.popLand, "bean", 1.5], [278, "bean", 1], [305, "pal", 1.1], [317, "pal", 0.8], [379, "pal", 1], [735, "bean", 1], [737, "pal", 1], [760, "bean", 0.8], [761, "pal", 0.8]];
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const LOBES: [number, number, number][][] = [[[64, 64, 50]], [[46, 74, 33], [80, 72, 35], [62, 50, 38]]];
const puff = (g: G, mist: boolean, v: number) => {
  const L = LOBES[v], c = mist ? [P.puffMist, P.puffMistDk] : [P.puff, P.puffDk]; for (const [x, y, r] of L) disc(g, x, y, r + 3.6, INK); for (const [x, y, r] of L) disc(g, x, y, r, c[1]);
  g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 5, y - 13, r * 0.97, c[0]); g.restore();
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), mist = mistAt(f) > 0.5, w = hookSide(f) ? wrapF(f) : f; if (airAt(f) > 0.35) return out;
  const men = (["bean", "pal", "owl"] as Who[]).filter((q) => castOn(id, t, q)).map((q) => { const [x, y, r] = headScr(id, t, q); return { x, y, r, m: r / headR(q) }; });
  const pf = (Pt: V3, w0: number, v: number) => {
    const [nx, ny, d] = ndc(B, Pt); if (d < 0.3 || w0 < 0.01) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px; if (x + r < -20 || x - r > 1460 || y - r > 2580) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) r = Math.min(r, Math.hypot(x - h.x, y - h.y) - h.r * 1.34); if (r < 3) return; const q = (2 * r) / px;
    out.push({ key: `pf|${mist}|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, mist, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w: q, h: q, soft: false });
  };
  /** one ring of puffs rolling out round a landing: n puffs, size, how far they run, how long they live (frames) */
  const ring = (f0: number, c: V3, n: number, size: number, far: number, life0: number, seed: number) => { const g = w - f0; if (g < 0 || g > life0 * 1.6) return; for (let j = 0; j < n; j++) { const a = ((j + 0.35 + 0.3 * hash2(seed, j)) / n) * 6.283, life = life0 * (0.75 + 0.6 * hash2(seed, j + 5)), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3), r = size * (0.75 + 0.5 * hash2(seed, j + 9)) * (0.55 + 0.45 * Math.min(1, g / 2)) * (1 - smooth((k - 0.35) / 0.65)), run = far * (0.4 + 0.75 * e); pf([c[0] + Math.cos(a) * run, c[1] + 0.02 + r * 0.72 + 0.09 * e * (0.5 + hash2(seed, j + 3)), c[2] + Math.sin(a) * run * 0.8], r * 2, j % 3 ? 0 : 1); } };
  // every step where the shoe is DRAWN landing (cast_lo_act LANDINGS); a bouncy leap lands with a bigger ring
  LANDINGS.forEach((s, i) => { const f0 = Math.round(s.f), W = s.w; if (w < f0 || w > f0 + 14 || (w >= W.b && W.id !== "exit") || w < W.a || (f0 >= 62 && f0 < 87)) return; const big = s.big; ring(f0, s.p, big ? 7 : 4, big ? 0.075 : W.rate > 1 ? 0.045 : 0.058, big ? 0.36 : 0.22, big ? 9 : 7, i); });
  // the hops: [frame, who, size]
  for (const [f0, who, k] of HOPS) if (castOn(id, t, who) && w >= f0 && w < f0 + 15 && !(f0 < 268 && w >= 185)) { const p = actAt(who, f0 / FPS).p; ring(f0, at(p, 0, 0, 0.02), k > 1 ? 9 : 5, 0.055 * k, 0.3 * k, 8 + 2 * k, f0); }
  return out;
};
