// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story BEAT, HOPS, crashD): round soft clouds only: under his boots, under every landing, at the press and beside the speakers.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, hash2, smooth, SHOTS, HOPS, placeOf, cutAt, PUP, BRAIN, PIC, speakersAt, BLASTS } from "./story";
import { F, rgba } from "./pv_kit";
import { camB, ndc, visH } from "./pv_cam";
import { castOn, headAt, headScr } from "./pv_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "rasp" | "turq" | "lemon" | "dust" | "white" | "brain" | "storm";
const TINT: Record<Tint, [string, string, string]> = { rasp: ["#ff9ac0", "#f04a86", "#b01a60"], turq: ["#a8f8ee", "#3fd0c8", "#0f8a9a"], lemon: ["#fff4a8", "#ffd84a", "#f09a30"], dust: ["#fff2c8", "#ffd8a4", "#d8906a"], white: ["#ffffff", "#e0ecff", "#8aa8e8"], storm: ["#c8d0ff", "#8a94d8", "#4a5098"], brain: ["#fff0d8", "#ffc890", "#c86a8a"] };
/** one cloud: a clean flat silhouette painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, F(t)), hk = hookSide(f), pl = SHOTS[id - 1].place, lk = SHOTS[id - 1].look, tint: Tint = pl === "brain" ? "brain" : lk === "pastel" ? "rasp" : pl === "hall" || pl === "gate" ? (lk === "gold" ? "dust" : "storm") : "white";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.03, up0 = 1, tn: Tint = tint) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86, tn);
    }
  };
  /** a round burst of n puffs from p: sideways reach rx, height ry, life L */
  const burst = (p: V3, g: number, n: number, rx: number, ry: number, u: number, L: number, seed: number, tn: Tint = tint, dirx = 0) => { if (g < 0 || g >= L) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 11 + j, q), k = Math.min(1, g / (L * (0.7 + 0.3 * h(1)))), e = 1 - Math.pow(1 - k, 2.4), a = (j / n) * 6.283 + h(2); pf([p[0] + (Math.cos(a) * rx + dirx) * e, p[1] + (Math.sin(a) * 0.5 + 0.4) * ry * e - 0.1 * k * k, p[2] + 0.1 * Math.sin(a)], u * (0.7 + 0.6 * h(3)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.3) / 0.7)), 0.8, tn); } };
  // ---- landings
  if (!hk) for (const h of HOPS) { const L = f - h.f - h.n, [a, b] = cutAt(h.f + h.n); if (L < 0 || L > 20 || f < a || f >= b || h.h < 0.05) continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.02, p[2] + 0.1], 0.34, 0.12, L, h.f, 3); }
  // ---- his boots: soft banks roll out low behind the balustrade
  if (id === 1) for (const q of [BEAT.stomp1, BEAT.stomp2]) roll([0, 0.84, 0.2], 0.9, q === BEAT.stomp2 ? 0.34 : 0.22, f - q, q, 4, 0.02, 0.7);
  if (id === 19) roll([-0.1, 0.84, 0.2], 1.1, 0.4, f - BEAT.knightLand, 31, 5, 0.02, 0.7);
  if (id === 18) for (const q of [BEAT.thud1, BEAT.thud2, BEAT.thud3]) { const p = placeOf("knight", q); if (p) roll([p[0], p[1], p[2] + 0.2], 0.7, 0.42, f - q, q, 4, 0.05, 1); }
  // ---- the press lands on the picture
  if (id === 15) burst([BRAIN[0], PIC.y - 0.3, PIC.z + 0.02], f - BEAT.baby, 12, 0.85, 0.5, 0.26, 16, 81, "white");
  if (id === 6) { const s = speakersAt(6, 230)[0]; roll([s.p[0], s.p[1] - 0.66, s.p[2] + 0.1], 0.9, 0.3, f - BEAT.spkLand, 61, 5, 0.03, 1); }
  if (id === 17) burst([0.1, 0.86, 0.98], f - BEAT.frameLand, 10, 0.8, 0.12, 0.2, 14, 91, "rasp");
  // ---- the speaker breathes out soft dust to both sides
  if (pl === "yard" || pl === "bench") for (const b of BLASTS) if (b.id === id && f >= b.f && f < b.f + 14) for (const s of speakersAt(id, f)) if (s.silly === b.silly) for (const sd of [-1, 1]) burst([s.p[0] + sd * 0.72 * s.s, s.p[1] - 0.55 * s.s, s.p[2] + 0.2], f - b.f, 4, 0.22, 0.2, 0.2 * s.s, 13, b.f + sd, b.silly ? "lemon" : "white", sd * 0.18);
  void PUP; return out;
};
