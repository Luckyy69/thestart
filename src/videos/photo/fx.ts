// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story LANDS, SPARKS): round soft DUST puffs that roll out from under a landing; the real raccoon's and
// the hook rim's SPARKLE. GUARDS: nothing crosses a FACE, nothing enters THE WATERMARK box. Puffs have NO ink and SHRINK away (never a fade, never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, LANDS, WALK, M_HOOK, CUTS, hopsAll, shotAt, sparkK, hash2, smooth, Who } from "./story";
import { F } from "./cast_ph_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headAt, racSc } from "./cast";
import { actAt } from "./cast_ph_act";
import { drawSpark } from "./cast_pic";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const BO_ = (id: number) => id === 2 || id === 3 || id === 7;
const cutIn = (a: number, b: number) => CUTS.some((c) => c > a && c <= b);
const LOBES: [number, number, number][][] = [[[46, 74, 33], [80, 72, 35], [62, 50, 38]], [[42, 68, 30], [66, 56, 38], [90, 76, 27], [62, 82, 30]]];
const puff = (g: G, v: number) => { const L = LOBES[v]; for (const [x, y, r] of L) disc(g, x, y, r, "#e8b0a8"); g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 4, y - 11, r * 0.98, "#fff0de"); g.restore(); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t)));
  const men = (["bean", "pal", "rac", "ada", "bo"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => headScr(id, t, w));
  const bean = castOn(id, t, "bean") && BO_(id) ? men[0] : null;   // (behind the counter: the dust stays off his belly)
  const pf = (Pt: V3, w0: number, v: number) => {
    if (w0 < 0.01) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) r = Math.min(r, Math.hypot(x - h[0], y - h[1]) - h[2] * 1.3);
    if (bean) r = Math.min(r, Math.hypot(x - bean[0], y - bean[1] - bean[2] * 3) - bean[2] * 1.35); if (r < 3) return; const w = (2 * r) / px; out.push({ key: `pf|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * 0.86, soft: false });
  };
  LANDS.forEach((L, i) => {
    const g = f - L.f; if (shotAt(L.f).id !== id || g < 0 || g > 16) return; const u = 0.28 + 0.4 * L.kick * (L.id === "friends" ? 0.5 : L.id === "crowd" ? 0.55 : L.id === "printStand" ? 0.45 : 0.7), n = L.id === "friends" ? 7 : L.id === "crowd" ? 6 : 3;
    for (const sd of L.id === "printStand" ? [1] : [-1, 1]) for (let j = 0; j < n; j++) { const h = (q: number) => hash2(i * 7 + j * 3 + sd, q), k = g / (9 + 6 * h(3)); if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3), r = u * (j % 3 ? 0.17 : 0.28) * (0.8 + 0.4 * h(4)) * Math.min(1, 0.55 + g / 5) * (1 - smooth((k - 0.4) / 0.6)); pf([L.p[0] + sd * ((L.id === "print" || L.id === "printStand" ? 0.4 : L.w * ((L.id === "crowd" ? 0.38 : 0.5) - 0.3 * h(7))) + u * (0.25 + 1.05 * h(5)) * e), L.p[1] + r * 0.7 + u * 0.12 * e, L.p[2] + 0.22 + 0.04 * j], r * 2, j % 2); }
  });
  // every bigger HOP of a real person on a visible floor: two pairs of small round puffs that roll away from the feet
  hopsAll().forEach((L, i) => {
    const g = f - L.f; if (g < 0 || g > 11 || L.h < 0.045 || shotAt(L.f).id !== id || id === 1 || (L.who !== "rac" && BO_(id)) || LANDS.some((q) => q.f === L.f) || cutIn(L.f, f)) return;
    const o = actAt(L.who, L.f / FPS), rac = L.who === "rac", K = Math.min(1.3, 0.5 + 5 * L.h) * (rac ? 0.7 : 1); if (!o.on) return;
    for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) { const h = (q: number) => hash2(i * 5 + j * 3 + sd, q), k = g / (7 + 4 * h(1)); if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3), r = K * (j ? 0.045 : 0.07) * (0.85 + 0.3 * h(2)) * Math.min(1, 0.6 + g / 4) * (1 - smooth((k - 0.35) / 0.65)); pf([o.p[0] + sd * ((rac ? 0.14 : 0.24) + K * (0.08 + 0.16 * h(3) + 0.1 * j) * e), o.p[1] + r * 0.7, o.p[2] + 0.1 + 0.03 * j], r * 2, j); }
  });
  const star = (Pt: V3, w: number, k: number) => { if (k > 0.03) out.push({ key: `spk|${Math.round(k * 12)}`, cw: 256, ch: 256, draw: (p) => drawSpark(p.g, 110, 110, 84, k), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft: false }); };
  if (castOn(id, t, "rac")) { const H = headAt(id, t, "rac"), k = racSc(f); star([H[0] + 0.24 * k, H[1] + 0.24 * k, H[2] + 0.2], 0.27, sparkK(f, "rac")); }
  if (id === 1 || id === 8) star([WALK[0] + M_HOOK.c[0] + 0.62, M_HOOK.c[1] + 0.62, M_HOOK.c[2] + 0.18], 0.42, sparkK(f, "rim"));
  return out;
};
