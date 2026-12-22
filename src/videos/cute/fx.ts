// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off story's tables (LANDS, STEAM, ACTS) so picture = sound:
//   SNOW PUFFS: round puffs that roll out from under a landing chick / snow letter; STEAM: round puffs from BEAN's ears (never a jet, never a tube); SPARKLES: small round gleams beside the
//   chick's eyes. GUARDS: nothing crosses a FACE; nothing enters THE WATERMARK box. Round only; every card is a hard cut-out that SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, LANDS, STEAM, BEAT, shotAt, hash2, smooth, Who, CUTS, HILL_K } from "./story";
import { F } from "./cast_cu_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR, headAt, earAt } from "./cast";
type G = CanvasRenderingContext2D;
type Kind = "snow" | "steam" | "night" | "cream";
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
/** [light, shade, deep shade, ink] */
const SK: Record<Kind, [string, string, string, string]> = { snow: ["#ffffff", "#dfe0fb", "#b6bdf0", INK], steam: ["#ffffff", "#ffe3e2", "#ffb9c0", "#5a2740"], night: ["#f4fbff", "#b9d2ff", "#8aa6ee", INK], cream: ["#fffaf0", "#ffdfc4", "#f2b48e", INK] };
/** four puff clouds, each a few fused ROUND lobes with one clean thin outline and a soft two-step shade */
const LOBES: [number, number, number][][] = [[[64, 64, 48]], [[46, 72, 32], [82, 70, 34], [62, 50, 36]], [[40, 68, 28], [66, 54, 36], [92, 74, 26], [64, 80, 30]], [[44, 58, 30], [80, 52, 32], [90, 78, 26], [56, 82, 30], [68, 66, 34]]];
const puff = (g: G, k: Kind, v: number) => {
  const L = LOBES[v], [hi, lo, dp, ink] = SK[k]; for (const [x, y, r] of L) disc(g, x, y, r + 2.6, ink);
  g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); g.fillStyle = dp; g.fillRect(0, 0, 128, 128);
  for (const [x, y, r] of L) disc(g, x - 2, y - 0.12 * r, r * 0.98, lo); for (const [x, y, r] of L) disc(g, x - 4, y - 0.3 * r, r * 0.84, hi); g.restore();
};
/** a soft round gleam: a bright core in a wide halo (see-through, never an ink disc) */
const gleam = (g: G, c: string) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.22, "rgba(255,255,255,0.98)"); gr.addColorStop(0.34, c + "b0"); gr.addColorStop(1, c + "00"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), cut = Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
  const men = (["bean", "pal", "chick"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / headR(w), z: headAt(id, t, w)[2], w }; });
  /** one puff; near a face or the watermark corner it SHRINKS smoothly to the free room. own = the face it is born beside (steam) */
  const pf = (Pt: V3, w0: number, k: Kind, v = 0, own: Who | "" = "") => {
    if (w0 < 0.01 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560)));
    for (const h of men) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * (h.w === "chick" ? 1.02 : own === h.w ? 1.1 : 1.3)));
    if (r < 3) return; const w = (2 * r) / px;
    out.push({ key: `cupf2|${k}|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, k, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft: false });
  };
  /** the bank of a landing: rolls out from under the edge, big clouds first, small round ones thrown ahead. c = the foot centre, w = its width, u = the puff size (m), n = puffs per side,
   *  low (0..1) = how much of the throw is kept flat on the ground */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number, k: Kind, low = 0) => {
    if (g < 0 || g > 19) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      if (k === "snow" && sd > 0 && j > 0) continue;   // (on BEAN's side only one low puff)
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 13 : 9) + 6 * h(3), e0 = g / life; if (e0 >= 1) continue; const e = 1 - Math.pow(1 - e0, 3.2);
      const r = u * (big ? 0.27 : j % 3 === 1 ? 0.17 : 0.1) * (0.85 + 0.35 * h(4)) * (0.5 + 0.6 * smooth(g / 3)) * (1 - smooth((e0 - 0.42) / 0.58)), run = u * (big ? 0.35 + 0.35 * h(5) : 0.7 + 0.8 * h(5)) * (k === "snow" && sd > 0 ? 0.35 : 1), up = u * (big ? 0.1 : 0.55 + 0.6 * h(6)) * (1 - 0.75 * low);
      pf([c[0] + sd * (w * (0.5 - (big ? 0.2 * h(7) : 0)) + run * e), c[1] + r * 0.75 + up * (big ? e : 4 * e0 * (1 - e0) * 0.8), c[2] + dz + 0.05 * j], r * 2, k, 1 + ((seed + j) % 3));
    }
  };
  LANDS.forEach((L, i) => {
    if (shotAt(L.f).id !== id || L.f < cut) return; const g = f - L.f;
    if (L.kind === "snow") roll(L.p, L.w, 0.2 + 0.2 * L.kick, g, i, 6, 0.06, "snow", 0.75);
    // (letters: one small low bank on the thud of each word, at their feet: the letters stay readable)
    else if (L.kind === "letter") { if (L.kick > 1) roll([L.p[0], L.p[1] - 0.05 * HILL_K, L.p[2]], L.w * 1.2, 0.15 * L.kick * HILL_K, g, i, 3, 0.45 * HILL_K, "night", 1); }
    else if (L.kind === "button") roll([L.p[0], 0.17, L.p[2]], L.w * 1.2, 0.27, g, i, 4, 0.32, "cream", 0.7);
  });
  // THE STEAM: born small at the ear, swells, drifts out + up on its own path (a fan of separate round clouds, never a chain), shrinks away
  if (castOn(id, t, "bean")) STEAM.forEach(([f0, sd, k0], i) => {
    const big = k0 > 1, life = big ? 19 : 16, g = f - f0; if (f0 < cut || g < 0 || g > life) return;
    const u = g / life, e = 1 - (1 - u) ** 2.2, E = earAt(id, t, sd), n = big ? Math.floor((f0 - 214) / 2) : i, fan = big ? [0.15, 0.95, 0.5, 1.15, 0.3, 0.75, 0.05][n % 7] + (sd > 0 ? 0.35 : 0) : 0.35 + 0.5 * hash2(i, 1), an = 0.15 + 1.05 * fan, D = (big ? 0.42 : 0.3) * (0.85 + 0.3 * hash2(i, 2)) * e, k = big ? 0.92 + 0.25 * hash2(i, 5) : k0;
    pf([E[0] + sd * (0.05 + 0.06 * k + Math.cos(an) * D), E[1] + 0.02 + Math.sin(an) * D + 0.05 * u * u, E[2] + 0.02 + 0.012 * (i % 5)], 0.24 * k * (0.3 + 0.7 * smooth(u * 3)) * (1 - smooth((u - 0.5) / 0.5)), "steam", 1 + (i % 3), "bean");
  });
  // THE LAST LAUGH: two tiny puffs beside the chick's own cheeks, like BEAN's
  if (castOn(id, t, "chick")) for (const [f0, sd] of [[766, -1], [766, 1], [771, -1], [771, 1]]) { const g = f - f0, u = g / 13; if (g < 0 || u > 1 || shotAt(f0).id !== id || f0 < cut) continue; const H = headAt(id, t, "chick"); pf([H[0] + sd * (0.27 + 0.07 * u), H[1] + 0.16 + 0.12 * u, H[2] + 0.02], 0.1 * (0.4 + 0.6 * smooth(u * 3)) * (1 - smooth((u - 0.5) / 0.5)), "steam", 1, "chick"); }
  // GLEAMS beside the chick (the slow blink 33, the sparkling eyes 757): soft round glints that swell and go, never on a face
  for (const [f0, s] of [[BEAT.blink + 5, 1], [BEAT.chickUp + 3, 1.15]] as [number, number][]) if (shotAt(f0).id === id && f >= f0 && f < f0 + 18) {
    const H = headAt(id, t, "chick"); [[-0.3, 0.2, 0], [-0.17, 0.33, 3], [0.03, 0.39, 6], [-0.35, 0.05, 8]].forEach(([dx, dy, d], i) => {
      const u = (f - f0 - d) / 10; if (u <= 0 || u >= 1) return; const w = 0.17 * s * Math.sin(u * Math.PI) * (i % 2 ? 0.7 : 1), Q: V3 = [H[0] + dx, H[1] + dy + 0.03 * u, H[2] + 0.03], [nx, ny, dd] = ndc(B, Q), x = (nx + 1) * 720, y = (1 - ny) * 1280, r = 0.3 * w * (2560 / visH(B, dd));
      if (men.some((h) => h.w !== "chick" && Math.hypot(x - h.x, y - h.y) < h.r * 1.12 + r) || (x - r < 0.46 * 1440 && y - r < 0.135 * 2560)) return;
      out.push({ key: `cuGleam2|${i % 2}`, cw: 128, ch: 128, draw: (p) => gleam(p.g, i % 2 ? "#ffd0e4" : "#fff0b0"), x: Q[0], y: Q[1], z: Q[2], w, h: w, soft: true });
    });
  }
  return out;
};
