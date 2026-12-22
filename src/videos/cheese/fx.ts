// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story LANDS, GOAT_BEATS, BITES) so picture = sound:
//   DUST: soft round puffs rolling out from under landing letters / nonsense shapes (sized by kick; soft, flat, no ink); CRUMBS: small golden round-cornered bits by the chewing goat + THE one last crumb (800-831);
//   SPARKLES: small round gold dots round the word (260, 388, 694). GUARDS: nothing in front of a person ever crosses a FACE or a BODY; nothing enters THE WATERMARK box. Every card SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, CE_PAL as P, LANDS, BEAT, GOAT_BEATS, WORD_C, DAIS, shotAt, clockOf, cutAt, hash2, smooth, poseAt, at, cloudAt, Who, WF } from "./story";
import { F } from "./cast_ce_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR, headAt } from "./cast";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const SK = { gold: ["#ffeccb", "#e2b487", "#fff8e6"], mist: [P.puffMist, "#b4b6de", "#ffffff"], cave: [P.puffCave, "#a98cdc", "#f4ecff"] } as const;
const LOBES: [number, number, number][][] = [[[46, 74, 33], [80, 72, 35], [62, 50, 38]], [[42, 68, 30], [66, 56, 38], [90, 76, 27], [62, 82, 30]]];
const puff = (g: G, k: keyof typeof SK, v: number) => { const L = LOBES[v]; for (const [x, y, r] of L) disc(g, x, y, r, SK[k][1]); g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 5, y - 13, r * 0.97, SK[k][0]); for (const [x, y, r] of L) disc(g, x - 11, y - 27, r * 0.9, SK[k][2]); g.restore(); };
const crumb = (g: G) => { g.lineJoin = "round"; g.beginPath(); g.moveTo(20, 86); g.lineTo(30, 38); g.lineTo(74, 22); g.lineTo(108, 52); g.lineTo(104, 96); g.closePath(); g.fillStyle = P.cheese; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.fillStyle = P.cheeseDk; g.beginPath(); g.roundRect(62, 58, 22, 17, 5); g.fill(); g.fillStyle = P.cheeseHi; g.beginPath(); g.ellipse(54, 44, 14, 6, -0.3, 0, 7); g.fill(); };
const spark = (g: G) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 60); r.addColorStop(0, "#ffffff"); r.addColorStop(0.4, "#ffe88a"); r.addColorStop(0.62, "rgba(255,190,60,0.35)"); r.addColorStop(1, "rgba(255,190,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), place = shotAt(f).place, sk: keyof typeof SK = place === "cave" ? "cave" : id === 4 ? "mist" : "gold";
  const men = (["bean", "pal", "goat"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / headR(w), z: headAt(id, t, w)[2], w }; });
  /** one round card; near a face, a body or the watermark corner it SHRINKS smoothly to the free room */
  const card = (key: string, draw: (g: G) => void, Pt: V3, w0: number, soft = false, rot = 0, free = false) => {
    if (w0 < 0.01 || out.length >= 120) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px; if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); if (!free) for (const h of men) { if (h.w === "goat") continue; r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.3)); if (Pt[2] > h.z - 0.12) r = Math.min(r, Math.hypot(Math.max(0, Math.abs(x - h.x) - 0.36 * h.m), Math.max(0, h.y - y, y - h.y - 1.34 * h.m))); }
    if (r < 3) return; const w = (2 * r) / px; out.push({ key, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); draw(p.g); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft, rot });
  };
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number) => {
    if (g < 0 || g > 17) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 12 : 8) + 5 * h(3), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3.2), r = u * (big ? 0.27 : 0.16) * (0.85 + 0.35 * h(4)) * (0.55 + 0.45 * Math.min(1, g / 2.5)) * (1 - smooth((k - 0.4) / 0.6)), v = (seed + j) % 2; card(`pf|${sk}|${v}`, (g2) => puff(g2, sk, v), [c[0] + sd * (w * (0.5 - 0.35 * h(7)) + u * (0.3 + 0.5 * h(5)) * e), c[1] + r * 0.75 + u * (big ? 0.08 : 0.4) * 4 * k * (1 - k), c[2] + dz + 0.05 * j], r * 2); }
  };
  LANDS.forEach((L, i) => { const g = clockOf(f) - L.f; if (g < 0 || g > 17 || shotAt(L.f).id !== shotAt(clockOf(f) < 0 ? 0 : clockOf(f)).id || L.kind === "bump" || L.kind === "cells") return; if (L.kind === "letters") for (let q = 0; q < 3; q++) roll([L.p[0] + (q - 1) * 1.35, L.p[1], L.p[2]], 0.9, 0.34 + 0.4 * L.kick, g, i * 3 + q, 2, 0.35); else roll(L.p, L.w, L.kind === "goat" ? 0.3 : 0.45 + 0.75 * L.kick, g, i, L.kind === "goat" ? 2 : 3, 0.2); });
  // crumbs: two or three tiny golden bits hop off the chewing cheeks and vanish behind the boulder's edge
  const goat = poseAt("goat", t), fw = clockOf(f);
  if (goat.on && !(f >= BEAT.laugh && f < BEAT.loopCut)) for (const [a, b] of GOAT_BEATS.chew) if (fw >= a && fw < b) for (let j = 0; j < 3; j++) { const c0 = Math.max(a, cutAt(f)[0]), T = 19, g = fw - c0 - 5 - j * 6; if (g < 0 || fw > b - 6) continue; const n = Math.floor(g / T), k = (g % T) / 13; if (k > 1) continue; const s = hash2(n, j) > 0.5 ? 1 : -1; card("crumb", crumb, at(goat.p, s * (0.16 + 0.2 * k), 0.42 + 0.35 * k - 0.95 * k * k, 0.2), 0.055 * (1 - smooth((k - 0.7) / 0.3)), false, k * 4 + j, true); }
  // THE LAST CRUMB: it lies beside the ball of a goat
  if (f >= BEAT.laugh && f < BEAT.loopCut) card("crumb", crumb, at(goat.p, 0.4, 0.05 + 0.05 * Math.max(0, Math.sin(((f - BEAT.hiccup - 1) / 5) * Math.PI)) * (f < BEAT.hiccup + 6 ? 1 : 0), 0.24), 0.12, false, 0.2, true);
  // sparkles: small round gold dots bursting off the word
  const burst = (c: V3, f0: number, R: number, n: number) => { const g = f - f0; if (g < 0 || g > 16) return; for (let j = 0; j < n; j++) { const a = (j / n) * 6.283 + hash2(j, 3), k = Math.min(1, g / (10 + 6 * hash2(j, 4))), e = 1 - (1 - k) * (1 - k); card("spark", spark, [c[0] + Math.cos(a) * R * (0.55 + 0.6 * e), c[1] + Math.sin(a) * R * 0.75 * (0.55 + 0.6 * e), c[2] + 0.1], 0.17 * (0.6 + 0.6 * hash2(j, 5)) * (1 - k * k), true); } };
  if (id === 3) { burst(at(DAIS, 0, 0.45, 0.2), BEAT.shine, 0.55, 12); burst(at(WORD_C, 0, 0.2, 0.1), BEAT.hit1, 1.0, 16); } if (id === 7) burst(at(WORD_C, 0, 0.2, 0.1), 709, 1.0, 14); if (id === 6) { const c = cloudAt(BEAT.back + 2); burst(c.c, BEAT.back, 0.62 * c.w * 0.8, 14); } if (id === 8) burst(at([0, 0, 0], -0.5, 1.4, -4.9), WF.again3 + 8, 1.5, 12);
  return out;
};
