// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft clouds only, where something heavy or soft comes down.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, BOX, BX, HALL, STG, OFF, HATCH, SLOT, CT, inShot, hash2, smooth, LAB, at } from "./story";
import { F } from "./ck_kit";
import { camB, ndc, visH } from "./ck_cam";
import { castOn, headAt, headScr } from "./ck_cast";
type G = CanvasRenderingContext2D;
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
/** one cloud of dust: two or three FLAT layered sheets with square ends and a gently wavy upper edge (no balls, no lobes) */
const cloud = (g: G, v: number, c: Tint) => {
  const [hi, md, dk] = TINT[c], sheet = (x0: number, x1: number, y0: number, y1: number, ph: number, top: string, foot: string) => { g.beginPath(); const r = 9; g.moveTo(x0, y1 - r); g.lineTo(x0, y0 + r + 3); for (let i = 0; i <= 24; i++) { const u = i / 24; g.lineTo(x0 + (x1 - x0) * u, y0 + 4 * Math.sin(u * 7.5 + ph) + (i === 0 || i === 24 ? r : i === 1 || i === 23 ? 3 : 0)); } g.lineTo(x1, y1 - r); g.quadraticCurveTo(x1, y1, x1 - r, y1); g.lineTo(x0 + r, y1); g.quadraticCurveTo(x0, y1, x0, y1 - r); g.closePath(); const q = g.createLinearGradient(0, y0 - 4, 0, y1); q.addColorStop(0, top); q.addColorStop(1, foot); g.fillStyle = q; g.fill(); };
  const L: [number, number, number, number][][] = [[[48, 190, 92, 136], [20, 236, 118, 172]], [[86, 226, 88, 134], [24, 212, 116, 172]], [[54, 202, 96, 172]], [[78, 236, 98, 140], [22, 180, 122, 172]]];
  L[v].forEach(([x0, x1, y0, y1], i) => sheet(x0, x1, y0, y1, v * 1.7 + i * 2.1, i || L[v].length < 2 ? hi : md, i || L[v].length < 2 ? md : dk));
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), tint: Tint = "white"; 
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.03, up0 = 1, tn: Tint = tint, side = 0) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) if (sd !== -side) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86, tn);
    }
  };
  // ---- PHONE lands on the lid, the lid claps, the box flies open: small soft puffs to both sides
  const LY = BX.h + 0.07; if (id === 1) { roll([BOX[0], LY, 0.1], 0.46, 0.1, f - BEAT.land0 + 1, 5, 3, 0.03, 1, "white"); roll([BOX[0], BX.h, 0.16], 0.54, 0.12, f - BEAT.lidShut1 + 1, 7, 3, 0.03, 1, "white"); }
  if (id === 4) { roll([BOX[0], BX.h, 0.12], 0.5, 0.14, f - BEAT.lidBang + 1, 9, 4, 0.03, 1.3, "white"); roll([BOX[0], LY, 0.12], 0.46, 0.11, f - BEAT.land1 + 1, 11, 3, 0.03, 1, "white"); }
  // ---- PHONE's sigh: two soft puffs that drift off to the free side
  if (id === 24) for (let j = 0; j < 2; j++) { const g = f - BEAT.sigh - j * 2, k = g / 10; if (g >= 0 && k < 1) pf([BOX[0] + 0.24 + 0.012 * g, BX.h + 0.14 + 0.012 * g + 0.03 * j, 0.28], 0.07 + 0.09 * smooth(k * 1.6), 2 + j, 1 - smooth((k - 0.4) / 0.6), 0.8, "white"); }
  // ---- the golden parcel lands on the red carpet; the helpers breathe on it
  if (id === 6) roll([HALL[0], STG.y + 0.01, 0.28], 0.6, 0.2, f - BEAT.parcelLand + 1, 13, 5, 0.05, 1.1, "gold");
  if (id === 7) for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) { const g = f - BEAT.breath - j * 1.5, k = g / 9; if (g >= 0 && k < 1) pf([HALL[0] + sd * (0.46 - 0.016 * g), STG.y + 0.17 + 0.05 * j + 0.004 * g, 0.36], 0.06 + 0.1 * smooth(k * 1.6), 2 + (j % 2), 1 - smooth((k - 0.35) / 0.65), 0.8, "white"); }
  // ---- down in the hatch
  const hx = OFF[0] + (HATCH.x0 + HATCH.x1) / 2; if (id === 9) { roll([hx, HATCH.y0 - 0.02, 0.62], 0.9, 0.42, f - BEAT.trash + 1, 17, 6, 0.1, 1.5, "dust"); roll([hx, HATCH.y0 - 0.02, 0.12], 1.0, 0.16, f - BEAT.slam + 1, 19, 4, 0.06, 1, "dust"); }
  if (id === 13) roll([OFF[0] + SLOT[0], CT + 0.02, SLOT[2] + 0.3], 0.62, 0.14, f - BEAT.noStamp + 1, 23, 4, 0.05, 1, "white");
  if (id === 14) { for (const d of BEAT.drops) roll([hx, HATCH.y0 - 0.02, 0.6], 0.9, 0.2, f - d - 8 + 1, 29 + d, 3, 0.08, 1.2, "dust"); roll([hx, HATCH.y0 - 0.02, 0.12], 1.0, 0.24, f - BEAT.bye + 1, 31, 5, 0.06, 1.1, "dust"); }
  // ---- K arrives
  if (id === 16) roll(at(LAB, 0.63, 1.16, -0.12), 0.46, 0.1, f - BEAT.kIn + 1, 37, 3, 0.02, 1, "gold");
  return out;
};
