// OWNER: fx. The soft round PUFFS of "Crunch": plaster dust that comes down from the ceiling and the chandelier after every crunch, a warm bank that rolls out along the balustrade, landings; and the square star label FRESH.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink). Round only.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, clockOf, hookSide, hash2, smooth, SHOTS, viewsAt, HOPS, RAIL, HOG_A, HOG_B, CRUNCHES, HERO, starAt, CHAND, BRAIN, SPK_X } from "./story";
import { F, rgba, rrect, local } from "./cp_kit";
import { Pen } from "../bridge/toon";
import { camB, ndc, visH } from "./cp_cam";
import { castOn, headAt, headScr } from "./cp_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
/** [light, body, shade] */
type Tint = "dust" | "plaster" | "lab" | "brain";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff0c8", "#ffc890", "#c0584a"], plaster: ["#fff6e4", "#f4d4b8", "#a8586a"], lab: ["#ffffff", "#fff0d8", "#e8a890"], brain: ["#fff4e0", "#ffd0a8", "#c85a8a"] };
/** one cloud: a clean flat silhouette painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
/** THE STAR LABEL: two flat squares, one turned: "FRESH" */
const star = (p: Pen) => { const g = p.g; g.save(); g.translate(256, 256); g.rotate(-0.12); g.lineJoin = "round"; for (const r of [0, Math.PI / 4]) local(p, 6, 14, r, () => p.poly(rrect(-150, -150, 150, 150, 22), "#8a1030", 14)); for (const r of [0, Math.PI / 4]) local(p, 0, 0, r, () => p.poly(rrect(-150, -150, 150, 150, 22), "#ff3a4a", 14)); for (const r of [0, Math.PI / 4]) local(p, 0, 0, r, () => p.poly(rrect(-140, -140, 140, 140, 18), "#ff3a4a", 0)); p.poly(rrect(-206, -58, 206, 58, 20), "#ffe24a", 13); g.fillStyle = "#241736"; g.font = "900 104px 'Inter Display', 'Inter', 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FRESH", 0, 6, 372); g.restore(); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), sid = viewsAt(f)[0].id, pl = SHOTS[sid - 1].place, hk = hookSide(f), c = hk ? clockOf(f) : f, tint: Tint = pl === "opera" ? "dust" : pl === "brain" ? "brain" : "lab";
  const men = inShot(sid).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 120) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  const burst = (p: V3, g: number, n: number, rx: number, ry: number, u: number, L: number, seed: number, tn: Tint = tint, dirx = 0) => { if (g < 0 || g >= L) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 11 + j, q), k = Math.min(1, g / (L * (0.7 + 0.3 * h(1)))), e = 1 - Math.pow(1 - k, 2.4), a = (j / n) * 6.283 + h(2); pf([p[0] + (Math.cos(a) * rx + dirx) * e, p[1] + (Math.sin(a) * 0.5 + 0.4) * ry * e - 0.1 * k * k, p[2] + 0.1 * Math.sin(a)], u * (0.7 + 0.6 * h(3)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.3) / 0.7)), 0.8, tn); } };
  // ---- small landings
  for (const h of HOPS) { const L = c - h.f - h.n; if (h.w !== "hog" || L < 0 || L > 14 || (h.f < 103) !== hk) continue; const q = hk ? HOG_A : HOG_B; for (const sd of [-1, 1]) burst([q[0] + sd * 0.17, q[1] + 0.03, q[2] + 0.1], L, 3, 0.08, 0.05, 0.08, 12, h.f + sd, "dust", sd * 0.08); }
  // ---- THE CRUNCH: a warm bank rolls out from behind him; then the plaster comes down
  CRUNCHES.forEach((k, ci) => { if (k.p < 0.5 || !k.in.includes(sid) || c < k.f || (hk && k.f < 65 && c >= 65)) return; const g = c - k.f, hog = k.who === "hog", u = hog ? 0.5 : 1;
    for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) burst([k.at[0] + sd * (0.3 + 0.1 * j) * u, (hog ? HOG_B[1] : RAIL.top) + (0.12 + 0.2 * j) * u, k.at[2] - 0.6], g - j, 4, 0.5 * u * k.p, 0.3 * u, 0.3 * u, 17, 300 + 10 * ci + j + sd, "dust", sd * 0.5 * u * k.p);
    for (let j = 0; j < 16; j++) { const h = (q: number) => hash2(j + 70 * ci, q), T0 = 4 + 9 * h(1), L = 34 + 14 * h(2), v = (g - T0) / L; if (v <= 0 || v >= 1) continue; const z = -4 - 6 * h(3), x = 0.3 + (h(4) - 0.5) * 0.44 * (3 - z), y = 1.4 + 0.32 * (3 - z) - 1.7 * v * (0.7 + 0.6 * h(5)); pf([x + 0.1 * v, y, z], (0.55 + 0.5 * h(6)) * (0.6 + 0.7 * v), j, Math.min(1, v * 6) * (1 - smooth((v - 0.45) / 0.55)), 0.8, "plaster"); }
    burst([CHAND[0], 2.4, CHAND[2] + 1.4], g - 4, 6, 1.0, 0.5, 0.5, 22, 500 + ci, "plaster"); });
  if (pl === "brain") for (const s of [-1, 1]) burst([BRAIN[0] + s * SPK_X * 1.1, 0.95, -0.2], f - BEAT.loud, 4, 0.25, 0.2, 0.2, 14, 560 + s, "brain", s * 0.1);
  if (pl === "opera" && f >= 690 && f < 729) for (const s of [-1, 1]) burst([s * 0.36, 0.95, -0.1], f - BEAT.medal, 4, 0.2, 0.2, 0.18, 14, 600 + s, "dust", s * 0.2);
  const k = pl === "lab" ? starAt(f) : 0; if (k > 0.01 && f >= 438) out.push({ key: "cpStar", cw: 512, ch: 512, draw: star, x: HERO[0] + 0.2, y: HERO[1] + 0.15, z: HERO[2] + 0.1, w: 0.27 * k, h: 0.27 * k, soft: true });
  return out;
};
