// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story LANDS, GOAT_BEATS, BITES) so picture = sound:
//   DUST: soft flat feathered puffs, sized by kick (no ink, never in a row: letters = one roll off each END of the word + a few low wisps at its foot; the avalanche = the biggest, with a slow bank of dust under it); CRUMBS: small golden round-cornered bits by the chewing goat + THE one last crumb (800-831);
//   SPARKLES: small round gold dots round the word (260, 388, 694). GUARDS: nothing in front of a person ever crosses a FACE or a BODY; nothing enters THE WATERMARK box. Every card SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, CE_PAL as P, LANDS, BEAT, GOAT_BEATS, WORD_C, DAIS, shotAt, clockOf, cutAt, hash2, smooth, terrAt, at, cloudAt, Who, WF } from "./story";
import { F } from "./cast_ce_kit";
import { camB, ndc, visH } from "./fx_cam";
import { actAt } from "./cast_ce_act";
import { castOn, headScr, headR, headAt } from "./cast";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const SK = { gold: ["#ffeccb", "#e2b487", "#fff8e6"], mist: [P.puffMist, "#b4b6de", "#ffffff"], cave: [P.puffCave, "#a98cdc", "#f4ecff"] } as const;
const LOBES: [number, number, number][][] = [[[60, 92, 30], [104, 76, 42], [156, 82, 38], [198, 96, 25]], [[54, 96, 25], [94, 84, 36], [142, 72, 44], [194, 92, 30]], [[70, 88, 34], [128, 82, 40], [184, 94, 28]]];
/** a low soft cloud (256 x 136): lit on top, tinted below, a feathered edge */
const puff = (g: G, k: keyof typeof SK, v: number) => { const L = LOBES[v]; g.save(); g.filter = "blur(10px)"; g.globalAlpha = 0.72; for (const [x, y, r] of L) disc(g, x, y, r, SK[k][1]); g.filter = "blur(13px)"; for (const [x, y, r] of L) disc(g, x - 4, y - 10, r * 0.88, SK[k][0]); g.filter = "blur(16px)"; for (const [x, y, r] of L) disc(g, x - 9, y - 20, r * 0.62, SK[k][2]); g.restore(); };
/** THE AVALANCHE'S DUST: a hard cut-out bank (512 x 272, no blur, no ink): it writes depth, so the ink of everything behind it is covered too */
const bank = (g: G, k: keyof typeof SK, v: number) => { const L = LOBES[v]; g.save(); g.scale(2, 2); for (const [x, y, r] of L) disc(g, x, y, r, "#a9a8d6"); g.beginPath(); g.fillStyle = "#a9a8d6"; g.roundRect(L[0][0] - 14, 92, L[L.length - 1][0] - L[0][0] + 28, 30, 15); g.fill(); g.globalCompositeOperation = "source-atop"; g.filter = "blur(1.5px)"; for (const [x, y, r] of L) disc(g, x - 3, y - 7, r * 0.95, "#d5d6f2"); for (const [x, y, r] of L) disc(g, x - 7, y - 14, r * 0.78, SK[k][2]); g.restore(); };
const crumb = (g: G) => { g.lineJoin = "round"; g.beginPath(); g.moveTo(20, 86); g.lineTo(30, 38); g.lineTo(74, 22); g.lineTo(108, 52); g.lineTo(104, 96); g.closePath(); g.fillStyle = P.cheese; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.fillStyle = P.cheeseDk; g.beginPath(); g.roundRect(62, 58, 22, 17, 5); g.fill(); g.fillStyle = P.cheeseHi; g.beginPath(); g.ellipse(54, 44, 14, 6, -0.3, 0, 7); g.fill(); };
const spark = (g: G) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 60); r.addColorStop(0, "#ffffff"); r.addColorStop(0.3, "#fff0a8"); r.addColorStop(0.42, "rgba(255,206,84,0.55)"); r.addColorStop(0.7, "rgba(255,190,60,0.16)"); r.addColorStop(1, "rgba(255,190,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), place = shotAt(f).place, sk: keyof typeof SK = place === "cave" ? "cave" : id === 4 ? "mist" : "gold";
  const men = (["bean", "pal", "goat"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / headR(w), z: headAt(id, t, w)[2], w }; });
  /** one round card; near a face, a body or the watermark corner it SHRINKS smoothly to the free room */
  const card = (key: string, draw: (g: G) => void, Pt: V3, w0: number, soft = false, rot = 0, free = false, ar = 1, goatToo = false, hard = false) => {
    if (w0 < 0.01 || out.length >= 120) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px; if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); if (!free) for (const h of men) { if (h.w === "goat") { if (goatToo) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.25)); continue; } r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.3)); if (Pt[2] > h.z - 0.12) r = Math.min(r, Math.hypot(Math.max(0, Math.abs(x - h.x) - 0.36 * h.m), Math.max(0, h.y - y, y - h.y - 1.34 * h.m))); }
    if (r < 3) return; const w = (2 * r) / px; out.push(hard ? { key, cw: 512, ch: 272, draw: (p) => draw(p.g), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * ar, soft: false, rot } : ar < 1 ? { key, cw: 256, ch: 136, draw: (p) => draw(p.g), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * ar, soft, rot } : { key, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); draw(p.g); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft, rot });
  };
  /** ONE puff of a landing: born small at c, rolls out by dx, swells, settles low and shrinks into the ground */
  const wisp = (c: V3, dx: number, w: number, g: number, life: number, v: number, lift = 0.2, hard = false) => { const k = g / life; if (k < 0 || k >= 1) return; const e = 1 - Math.pow(1 - k, 3), q = w * (0.35 + 0.65 * smooth(k / 0.3)) * (1 - smooth((k - 0.5) / 0.5)); card(hard ? `bk|${v % 3}` : `pw|${sk}|${v % 3}`, (g2) => (hard ? bank : puff)(g2, sk, v % 3), [c[0] + dx * e, c[1] + 0.17 * q + lift * w * k * (1 - k), c[2]], q, !hard, 0, false, 0.53, false, hard); };
  LANDS.forEach((L, i) => {
    const g = clockOf(f) - L.f; if (g < 0 || g > 24 || shotAt(L.f).id !== shotAt(clockOf(f) < 0 ? 0 : clockOf(f)).id || cutAt(L.f)[0] !== cutAt(Math.max(0, clockOf(f)))[0] || L.kind === "bump" || L.kind === "cells") return; const h = (q: number) => hash2(i * 5 + 1, q);
    if (L.kind === "letters") {   // off both ends of the word, plus three low wisps on the slope before it (never over the letters' faces)
      const u = 0.3 + 0.95 * L.kick; for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) wisp([sd * (L.w / 2 + 0.02 + 0.05 * j), L.p[1] - 0.05, L.p[2] + 0.12 + 0.12 * j], sd * u * (0.35 + 0.5 * h(j + sd)), u * [0.9, 0.6, 0.42][j], g - 1.2 * j, 15 + 6 * h(j + 4), j + i);
      for (let j = 0; j < 3; j++) wisp([(-0.34 + 0.33 * j + 0.2 * (h(j + 9) - 0.5)) * L.w, L.p[1] - 0.13, L.p[2] + 0.62], (h(j + 11) - 0.5) * 0.3, u * (0.3 + 0.24 * h(j + 13)), g - 1.6 * j - 1, 11 + 5 * h(j + 15), j + i, 0.05);
    } else { const big = L.kind === "noise"; if (big && L.f > BEAT.avalanche && i % 2) return; const u = big ? 0.62 + 1.0 * L.kick : 0.22; for (const sd of [-1, 1]) for (let j = 0; j < (big ? 2 : 1); j++) wisp([L.p[0] + sd * L.w * 0.3, L.p[1], L.p[2] + 0.12 + 0.1 * j], sd * u * (0.4 + 0.4 * h(j + sd)), u * (j ? 0.55 : 0.9) * (0.8 + 0.4 * h(j + 3)), g - 1.5 * j, (big ? 15 : 10) + 6 * h(j + 5), i + j, 0.2, big); }
  });
  // THE AVALANCHE'S DUST: a low slow bank that rolls along under the shapes, always behind the letters' slope
  if (f >= BEAT.avalanche && f < 601) for (let j = 0; j < 13; j++) { const g = f - BEAT.avalanche + 3 - 1.1 * j, z = j % 3 === 2 ? -5.3 : -7.4 - 0.5 * hash2(j, 1), x = 3.9 - 0.62 * j + 0.5 * hash2(j, 2) - 0.035 * g; if (g < 0) continue; const w = (j % 3 === 2 ? 1.1 : 2.3) * (0.75 + 0.5 * hash2(j, 3)) * smooth(g / 11); card(`bk|${j % 3}`, (g2) => bank(g2, "mist", j % 3), [x, terrAt(x, z) + 0.17 * w + 0.03 * Math.sin(f * 0.3 + j), z], w, false, 0, false, 0.53, false, true); }
  // crumbs: two or three tiny golden bits hop off the chewing cheeks and vanish behind the boulder's edge
  const goat = actAt("goat", t), fw = clockOf(f);
  if (goat.on && !(f >= BEAT.laugh && f < BEAT.loopCut)) for (const [a, b] of GOAT_BEATS.chew) if (fw >= a && fw < b) for (let j = 0; j < 3; j++) { const c0 = Math.max(a, cutAt(f)[0]), T = 19, g = fw - c0 - 5 - j * 6; if (g < 0 || fw > b - 6) continue; const n = Math.floor(g / T), k = (g % T) / 13; if (k > 1) continue; const s = hash2(n, j) > 0.5 ? 1 : -1; card("crumb", crumb, at(goat.p, s * (0.22 + 0.16 * k), 0.3 + 0.3 * k - 0.62 * k * k, 0.22), 0.05 * (1 - smooth((k - 0.7) / 0.3)), false, k * 4 + j, true); }
  // THE LAST CRUMB: it lies in front of the ball of a goat, all by itself; it hops with the hiccup
  if (f >= BEAT.laugh && f < BEAT.loopCut) { const g = f - BEAT.hiccup - 1; card("crumb", crumb, at(goat.p, 0.235, 0.055 + (g > 0 && g < 6 ? 0.07 * Math.sin((g / 6) * Math.PI) : 0), 0.32), 0.14, false, g > 0 && g < 6 ? 0.2 - 0.5 * Math.sin((g / 6) * Math.PI) : 0.2, true); }
  // sparkles: small round gold dots bursting off the word
  const burst = (c: V3, f0: number, R: number, n: number) => { const g = f - f0; if (g < 0 || g > 16) return; for (let j = 0; j < n; j++) { const a = (j / n) * 6.283 + hash2(j, 3), k = Math.min(1, g / (10 + 6 * hash2(j, 4))), e = 1 - (1 - k) * (1 - k); card("spark", spark, [c[0] + Math.cos(a) * R * (0.55 + 0.6 * e), c[1] + Math.sin(a) * R * 0.75 * (0.55 + 0.6 * e), c[2] + 0.1], 0.2 * (0.35 + 0.75 * hash2(j, 5)) * (1 - k * k), true, 0, false, 1, true); } };
  if (id === 3) { burst(at(DAIS, 0, 0.45, 0.2), BEAT.shine, 0.55, 12); burst(at(WORD_C, 0, 0.2, 0.1), BEAT.hit1, 1.0, 16); } if (id === 7) burst(at(WORD_C, 0, 0.2, 0.1), 709, 1.0, 14); if (id === 6) { const c = cloudAt(BEAT.back + 2); burst(c.c, BEAT.back, 0.62 * c.w * 0.8, 14); } if (id === 8) burst(at([0, 0, 0], -0.5, 1.4, -4.9), WF.again3 + 8, 1.5, 12);
  return out;
};
