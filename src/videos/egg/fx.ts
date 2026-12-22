// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story LANDS, fallNow().bounces) so picture = sound:
//   IMPACT DUST: round puffs that roll out from under a landed letter / egg, sized by its kick; CHALK puffs behind a stamped word; THE FALL's dust; the last egg's soft pop ring of puffs.
// GUARDS: nothing in front of a person ever crosses a FACE or a BODY; nothing enters THE WATERMARK box. Round only; every card is a hard cut-out that SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, EG_PAL as P, LANDS, BEAT, SHOTS, shotAt, hookSide, wrapF, hash2, smooth, Who } from "./story";
import { fallNow } from "./props_fall";
import { F } from "./cast_eg_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR, headAt } from "./cast";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string, lw = 0) => { if (lw) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + lw, 0, 7); g.fill(); } g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const at3 = (p: V3): V3 => [p[0], p[1], p[2] - 0.1];
const SK = { farm: ["#ffecc8", "#e0ac78", "#fff8e6"], hill: [P.puffVio, "#a98cdc", "#f4ecff"], school: [P.puffChalk, "#a8d8c0", "#ffffff"] } as const;
/** three puff clouds, each a few fused ROUND lobes with one clean outline, a soft shade and a bright top */
const LOBES: [number, number, number][][] = [[[64, 64, 50]], [[46, 74, 33], [80, 72, 35], [62, 50, 38]], [[42, 68, 30], [66, 56, 38], [90, 76, 27], [62, 82, 30]]];
const puff = (g: G, k: keyof typeof SK, v: number) => {
  const L = LOBES[v]; for (const [x, y, r] of L) disc(g, x, y, r + 3.6, INK); for (const [x, y, r] of L) disc(g, x, y, r, SK[k][1]);
  // (one soft cloud: the lit side is a single shape with a round scalloped lower edge, no loose balls)
  g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 5, y - 13, r * 0.97, SK[k][0]); for (const [x, y, r] of L) disc(g, x - 11, y - 27, r * 0.9, SK[k][2]); g.restore();
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), place = shotAt(f).place;
  const men = (["bean", "pal", "hen"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / headR(w), z: headAt(id, t, w)[2] }; });
  /** one puff; near a face, a body or the watermark corner it SHRINKS smoothly to the free room (never a blink, never an overlap) */
  const pf = (Pt: V3, w0: number, v = 0) => {
    if (w0 < 0.01 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560)));
    for (const h of men) { r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.3)); if (Pt[2] > h.z - 0.12) r = Math.min(r, Math.hypot(x - h.x, y - h.y) - h.r * 1.34, Math.hypot(Math.max(0, Math.abs(x - h.x) - 0.36 * h.m), Math.max(0, h.y - y, y - h.y - 1.34 * h.m))); }   // (behind a head too: no white caps)
    if (r < 3) return; const w = (2 * r) / px;
    out.push({ key: `pf|${place}|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, place, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft: false });
  };
  /** the DUST of a landing: a low bank that bursts out from under the edge, rolls outward and settles, big clouds first, small round ones thrown ahead. c = the foot centre, w = its width,
   *  u = the puff size (m), n = puffs per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number, out1 = false) => {
    if (g < 0 || g > 17) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 12 : 8) + 5 * h(3), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3.2);
      const r = u * (big ? 0.27 : j % 3 === 1 ? 0.17 : 0.1) * (0.85 + 0.35 * h(4)) * (0.55 + 0.55 * Math.min(1, g / 2.5)) * (1 - smooth((k - 0.4) / 0.6)), run = u * (big ? 0.35 + 0.35 * h(5) : 0.7 + 0.8 * h(5)), up = u * (big ? 0.1 : 0.55 + 0.6 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.28 * h(7) * (big && !out1 ? 1 : 0)) + (out1 ? 0.03 : 0) + run * e), c[1] + r * 0.75 + up * (big ? e : 4 * k * (1 - k) * 0.8), c[2] + dz + 0.05 * j], r * 2, 1 + ((seed + j) % 2));
    }
  };
  LANDS.forEach((L, i) => {
    if (shotAt(L.f).id !== id && !(L.f < 93 && hookSide(f))) return; const g = (L.f < 93 ? (hookSide(f) ? wrapF(f) : -1) : f) - L.f;
    const K = Math.min(1.6, L.kick);
    if (L.id === "theH") { roll(L.p, L.w * 2.9, 2.1, g, i, 9, 0.7); roll(L.p, L.w * 1.6, 1.3, g - 2, i + 40, 4, 1.1); }   // THE SLAM: one wide double bank under the whole word
    else if (L.id === "theT" || L.id === "theE") return;
    else if (L.kind === "letter") roll(L.p, L.w, 0.85 + 0.45 * K, g, i, Math.round(4 + 2 * K), 0.55);
    else if (L.id === "lastEgg") roll(at3(L.p), 0.34, 0.7, g, i, 5, 0);
    else if (L.kind === "egg") roll(L.p, L.w * 0.8, 0.36 + 0.1 * K, g, i, 4, 0.3);
    else if (L.kind === "chalk") roll([L.p[0], L.p[1] + 0.02, L.p[2]], L.w, 0.24, g, i, K > 0.3 ? 3 : 0, 0.04, true);
    else roll([L.p[0], L.p[1], L.p[2]], L.w * 0.9, 0.42, g, i, 1, 0.3);
  });
  // THE FALL: the biggest dust of the film: two deep banks when it all lets go, a huge roll under each giant, a round cloud under the heavy small ones
  if (id === 4 && f >= BEAT.fall && f < SHOTS[3].b) {
    const T = LANDS.find((L) => L.id === "theH") as (typeof LANDS)[number]; roll(T.p, 3.4, 1.9, f - 705, 310, 6, 0.5);
    const bs = fallNow().bounces; bs.filter((b) => b.h > 1 && b.v > 2.5).slice(0, 9).forEach((b, i) => roll(b.p, b.h * 0.8, b.v < 5 ? 0.4 : b.h > 2 ? 1.05 : 0.6, f - b.f, 330 + i, b.v < 5 ? 2 : b.h > 2 ? 4 : 3, 0.3));
    bs.filter((b) => b.h <= 1 && b.v > 5).slice(0, 44).forEach((b, i) => { if (i % 2 === 0) roll(b.p, b.h * 0.6, 0.8, f - b.f, 200 + i, 2, 0.1); });
  }
  return out;
};
