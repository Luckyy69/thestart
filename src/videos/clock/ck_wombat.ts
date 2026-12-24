// OWNER: cast. THE WOMBAT: low, broad, square, a tiny cap, heavy lids: it chews and NEVER looks up. And the two EYE HELPERS: square pillows with huge eyes and flat crimson caps, very proud of their work.
// Window cards like the people (ck_kit windowed), posed by story wombAt / eyerAt. Nobody touches anybody.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { P2, rgba, glow, local, thru, rrect, WHITE, UM, windowed, fkey, bbOf } from "./ck_kit";
import { CamB, Card, nearer } from "./ck_cam";
import { WOM, OFF, V3, wombAt, WomS, eyerAt, EyeS, quakeAt, shotAt } from "./story";
export const WOMB_IN = [6, 7, 8, 9, 10, 11, 12, 13, 14, 20, 21];
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** a soft square: half sizes a, b, exponent n */
const sq = (cx: number, cy: number, a: number, b: number, n = 4, k = 64): P2[] => Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cy + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]; });
const F0 = "#a58a80", F1 = "#625064", FL = "#cdb4a4", CAP = "#c8283e", CAPD = "#8a1638";
const head = (p: Pen, s: WomS, lt: number) => {
  const a = M(0.31), b = M(0.225), dr = s.drop, y0 = -M(0.56 - 0.2 * dr);
  local(p, 0, y0, s.tilt, () => {
    const kx = 1 + 0.06 * dr - 0.4 * s.sq * dr + 0.05 * s.puff, ky = 1 - 0.1 * dr + s.sq * dr; p.g.scale(kx, ky);
    for (const sd of [-1, 1]) { const E = sq(sd * a * 0.6, -b * 0.98, M(0.056), M(0.058), 3.2); p.shadedFill(E, F0, F1, lt, M(0.07), 0.3); p.poly(E, null, 5.2); p.poly(sq(sd * a * 0.6, -b * 0.95, M(0.028), M(0.03), 3), "#e0a0a4", 0); }
    const H = sq(0, 0, a, b, 4.2); p.shadedFill(H, F0, F1, lt, a, 0.34); p.clip(H, () => { glow(p, Math.cos(lt) * a * 0.45, -b * 0.6, a * 0.9, "#d8c0b0", 0.5); p.poly(sq(s.chew * M(0.006), b * 0.78, a * 0.9, b * 0.6, 3.6), FL, 0); }); p.inkRing(H, 6, 6, 0.3);
    // the jaw: a short flat line that slides sideways while it chews
    { const jx = s.chew * M(0.02), y = b * 0.68, w = M(0.085) * (1 - 0.45 * s.puff); p.stroke(thru([jx - w, y], [jx, y + M(0.012)], [jx + w, y - M(0.004) * s.chew], 10), 6.5); if (s.puff > 0.05) for (const sd of [-1, 1]) p.stroke(thru([sd * M(0.15), y - M(0.045)], [sd * M(0.172), y], [sd * M(0.15), y + M(0.04)], 8), 5 * s.puff, rgba(INK, 0.8)); }
    // the nose: broad, flat, dark
    { const N = rrect(-M(0.108), -M(0.004), M(0.108), M(0.094), M(0.04)); p.poly(N, "#33203a", 5); p.clip(N, () => p.ell(-M(0.045), M(0.016), M(0.04), M(0.01), rgba("#c8a8d0", 0.8), 0)); }
    // the eyes under heavy lids: always on the desk, never on you
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const x = sd * M(0.176), y = -M(0.05), r = M(0.056), E = sq(x, y, r * 1.12, r, 3); if (lid > 0.93) { p.stroke(thru([x - r * 1.1, y + r * 0.25], [x, y + r * 0.62], [x + r * 1.1, y + r * 0.25], 12), 9.5); p.stroke([[x - r * 1.05, y - r * 1.5 - s.brow], [x + r * 1.05, y - r * 1.5 - s.brow]], 12, "#4a3a4a"); continue; } p.poly(E, WHITE, 0); p.clip(E, () => { const q = r * 0.46, ex = x + s.look[0] * r * 0.55, ey = y + s.look[1] * r * 0.55; p.dot(ex, ey, q, "#2a1a3a"); p.dot(ex - q * 0.3, ey - q * 0.35, q * 0.3, WHITE); const yl = y - r + 2 * r * Math.min(1, lid); p.poly([[x - r * 1.4, y - r * 1.4], [x + r * 1.4, y - r * 1.4], [x + r * 1.4, yl], [x - r * 1.4, yl]], "#8a6e6a", 0); p.stroke([[x - r * 1.4, yl], [x + r * 1.4, yl]], 7.5); }); p.poly(E, null, 5); p.stroke([[x - r * 1.05, y - r * 1.5 - s.brow], [x + r * 1.05, y - r * 1.5 - s.brow]], 12, "#4a3a4a"); }
    // the tiny cap
    local(p, M(s.cap[0]), -b * 0.97 - M(s.cap[1]) + 0, s.cap[2] + 0.04, () => { const C = rrect(-M(0.1), -M(0.105), M(0.1), M(0.012), M(0.028)); p.shadedFill(C, CAP, CAPD, lt, M(0.1), 0.35); p.clip(C, () => p.poly([[-M(0.12), -M(0.035)], [M(0.12), -M(0.035)], [M(0.12), M(0.02)], [-M(0.12), M(0.02)]], "#ffd23a", 4.5)); p.poly(C, null, 5.2); const K = rrect(-M(0.122), -M(0.004), M(0.122), M(0.03), M(0.014)); p.shadedFill(K, "#3a2050", "#241436", lt, M(0.1), 0.3); p.poly(K, null, 5); });
  });
};
const body = (p: Pen, _s: WomS, lt: number) => { const B = sq(0, -M(0.2), M(0.34), M(0.24), 4.4); p.shadedFill(B, "#7a8a3a", "#4a5a2e", lt, M(0.34), 0.35); p.poly(B, null, 5.6); p.clip(B, () => { p.poly(rrect(-M(0.13), -M(0.5), M(0.13), M(0.1), M(0.03)), "#fff0cc", 5); }); };
const paws = (p: Pen, s: WomS, lt: number) => { for (const sd of [-1, 1]) { const up = sd < 0 ? s.paw : 0, x = sd * M(0.385), y = -M(0.262 + Math.max(-0.01, up)); const A = rrect(x - M(0.082), y - M(0.045), x + M(0.082), y + M(0.045), M(0.034)); p.shadedFill(A, F0, F1, lt, M(0.08), 0.3); p.poly(A, null, 5.2); for (const q of [-0.027, 0.027]) p.stroke([[x + M(q), y + M(0.018)], [x + M(q), y + M(0.04)]], 4.5); } };
/** the whole head and shoulders (feet of the card = the counter); alone = without paws (the plane's window) */
export const drawWombat = (p: Pen, s: WomS, lt: number, alone = false, part: "all" | "back" | "front" = "all") => {
  const g = p.g, o = U(0, 0); p.ol = 5; g.save(); g.translate(o[0], o[1]); g.lineJoin = "round"; g.lineCap = "round"; if (part !== "front") { g.save(); if (!s.drop) g.scale(1 - 0.6 * s.sq, 1 + s.sq); body(p, s, lt); if (!s.drop) head(p, s, lt); g.restore(); } if (part !== "back") { if (s.drop) head(p, s, lt); if (!alone) paws(p, s, lt); } g.restore();
};
const COL: [string, string, string][] = [["#4fb8ff", "#2a6ad0", "#a8e0ff"], ["#ff7a5a", "#c83a52", "#ffc0a0"]];
const eyer = (p: Pen, s: EyeS, i: 0 | 1, lt: number) => {
  const g = p.g, o = U(0, 0), [c0, c1, c2] = COL[i], a = M(0.24), b = M(0.235); p.ol = 5; g.save(); g.translate(o[0], o[1]); g.lineJoin = "round"; g.lineCap = "round"; g.rotate(s.r); g.scale(1 - 0.6 * s.sq, 1 + s.sq);
  for (const sd of [-1, 1]) p.poly(rrect(sd * M(0.1) - M(0.07), -M(0.05), sd * M(0.1) + M(0.07), 0, M(0.02)), "#3a2070", 5);
  const B = sq(0, -M(0.03) - b, a, b, 4.6), cy = -M(0.03) - b; p.shadedFill(B, c0, c1, lt, a, 0.34); p.clip(B, () => glow(p, Math.cos(lt) * a * 0.4, cy - b * 0.5, a * 0.9, c2, 0.55)); p.inkRing(B, 6, 6, 0.3);
  const px = Math.sin(s.yaw) * M(0.03);
  for (const sd of [-1, 1]) { const x = sd * M(0.108) + px, y = cy - M(0.035), r = M(0.096);
    if (s.happy > 0.5) { p.stroke(thru([x - r * 0.72, y + r * 0.3], [x, y - r * 0.55], [x + r * 0.72, y + r * 0.3], 14), 13); continue; }
    const E = sq(x, y, r * 1.04, r * (1 - 0.3 * s.happy), 2.8); p.poly(E, WHITE, 0); p.clip(E, () => { const q = r * 0.5, ex = x + s.look[0] * r * 0.46, ey = y + s.look[1] * r * 0.46; p.dot(ex, ey, q, i ? "#7a2a4a" : "#1f3a9a"); p.dot(ex, ey, q * 0.62, "#1c1433"); p.dot(ex - q * 0.34, ey - q * 0.4, q * 0.34, WHITE); if (s.lid > 0.03) { const yl = y - r + 2 * r * Math.min(1, s.lid); p.poly([[x - r * 1.4, y - r * 1.4], [x + r * 1.4, y - r * 1.4], [x + r * 1.4, yl], [x - r * 1.4, yl]], c1, 0); p.stroke([[x - r * 1.4, yl], [x + r * 1.4, yl]], 7); } }); p.poly(E, null, 5.2); }
  { const y = cy + M(0.115), k = 1 - s.o; if (s.o > 0.25) { p.poly(sq(px, y, M(0.026) * (0.6 + 0.4 * s.o), M(0.026) * (0.6 + 0.4 * s.o), 2.6), "#4a1a3a", 4.5); } else { const w = M(0.062), h = M(0.03) * s.mouth * k; p.stroke(thru([px - w, y - h * 0.5], [px, y + h], [px + w, y - h * 0.5], 14), 7.5); } }
  for (const sd of [-1, 1]) p.ell(sd * M(0.185) + px, cy + M(0.085), M(0.026), M(0.016), rgba("#ff6a8a", 0.55), 0);
  // the flat square cap
  local(p, px * 0.5, cy - b * 0.96 - M(s.cap[0]), s.cap[1], () => { const C = rrect(-M(0.125), -M(0.088), M(0.125), M(0.012), M(0.024)); p.shadedFill(C, "#d8203e", "#8a1238", lt, M(0.12), 0.35); p.clip(C, () => p.poly([[-M(0.14), -M(0.026)], [M(0.14), -M(0.026)], [M(0.14), M(0.02)], [-M(0.14), M(0.02)]], "#ffd23a", 4.5)); p.poly(C, null, 5.2); });
  g.restore();
};
export const wombatCard = (out: Place[], B: CamB, C: V3, id: number, f: number, lt: number) => {
  if (shotAt(f).place === "office") { const w = wombAt(f), O: V3 = [OFF[0] + WOM[0], OFF[1] + WOM[1] + quakeAt(f) * 0.8, OFF[2] + WOM[2]], K: Card = { O, S: 0.98, yaw: Math.atan2(C[0] - O[0], C[2] - O[2]), roll: 0 }, bb = bbOf([U(-0.5, -0.06), U(0.5, 1.08)], 6), k = `womb|${id}|${lt}|${fkey(w)}`;
    windowed(out, B, k + "|b", K, bb, (p) => drawWombat(p, w, lt, false, "back"), { cap: 2048 }); windowed(out, B, k + "|f", nearer(K, C, 0.36), bb, (p) => drawWombat(p, w, lt, false, "front"), { cap: 2048 }); }
  for (const i of [0, 1] as const) { const e = eyerAt(f, i); if (!e.on) continue; const O = e.p, K: Card = { O, S: 0.98, yaw: Math.atan2(C[0] - O[0], C[2] - O[2]), roll: 0 }; windowed(out, B, `wombE${i}|${id}|${lt}|${fkey({ ...e, p: 0 })}`, K, bbOf([U(-0.36, -0.03), U(0.36, 0.86)], 6), (p) => eyer(p, e, i, lt), { cap: 2048 }); }
};
