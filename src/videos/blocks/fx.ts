// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE BLOCK TABLE (LANDS, MEMS) so picture = sound:
//   IMPACT DUST (LANDS): round puffs that ROLL out from under a landed block, sized by its kick, gone in 10 frames.
//   (the ROW POPS, their confetti and flash are props': agent b.)
//   MEMORY PUFFS (MEMS): a soft round cloud that opens and shrinks away.
// GUARDS: nothing in front of a person ever crosses his FACE or his BODY; nothing enters THE WATERMARK box (x < .45 W, y < .13 H).
// Round only: no streaks, no squares. Every card is a HARD cut-out that SHRINKS away (never a see-through fade: the world ink pass would draw the outlines of the
// blocks behind it straight across a transparent card).
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BX_PAL as P, LANDS, MEMS, GIANT_OUT, BOARDS, hookSide, wrapF, hash2, smooth, dreamAt, Who } from "./story";
import { F } from "./cast_tn_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr } from "./cast";
import { actAt } from "./cast_bx_act";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string, lw = 0) => { if (lw) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + lw, 0, 7); g.fill(); } g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
/** one round puff card (128): cream / lilac, a soft under-shade, a bright top */
const puff = (g: G, dream: boolean) => { disc(g, 64, 64, 53, dream ? "#b79cf0" : "#e6bfae", 5); g.save(); g.beginPath(); g.arc(64, 64, 53, 0, 7); g.clip(); disc(g, 58, 53, 50, dream ? "#e6d9ff" : P.puff); disc(g, 50, 42, 24, "#ffffff"); g.restore(); };
const SHOT_OF: Record<string, number[]> = { hook: [1, 6], shelf: [2], houses: [2], clouds: [2], wall: [4, 5], end: [6] };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t)));
  // ---- the guards (screen px, 1440 x 2560): m = px per metre at the person
  const men = (["bean", "pal"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / 0.22, z: actAt(w, t).p[2] }; });
  const scr = (Pt: V3, w: number): [number, number, number] => { const [x, y, d] = ndc(B, Pt); return [(x + 1) * 720, (1 - y) * 1280, (w / 2 / visH(B, d)) * 2560]; };
  const blocked = (Pt: V3, w: number, far = false) => {
    const [x, y, r] = scr(Pt, w); if (x - r < 0.46 * 1440 && y - r < 0.135 * 2560) return true;
    return men.some((h) => (far || Pt[2] > h.z - 0.12) && (Math.hypot(x - h.x, y - h.y) < h.r * 1.32 + r || (Math.abs(x - h.x) < 0.36 * h.m + r && y + r > h.y && y - r < h.y + 1.34 * h.m)));
  };
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, far = false) => {
    if (w < 0.004 || blocked(Pt, w, far)) return;
    out.push({ key, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); draw(p); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft: false });
  };
  const dream = dreamAt(t) > 0.5, pf = (Pt: V3, w: number) => card(`pf|${dream}`, (p) => puff(p.g, dream), Pt, w, id !== 2);
  // ---- IMPACT DUST
  LANDS.forEach((L, i) => {
    if (!SHOT_OF[L.board].includes(id)) return;
    const hook = L.board === "hook"; if (hook && !hookSide(f)) return;
    const g = (hook ? wrapF(f) : f) - L.f; if (g < 0 || g > 10) return;
    // (a far house / cloud cell is metres wide: its dust stays a crisp small rim along the foot)
    const u = BOARDS[L.board].u * (L.kind === "crate" ? 1 : 0.42), big = 0.62 + 0.42 * Math.min(1.6, L.kick), n = L.kick > 0.45 ? 4 : 3;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      // (each side: one fat puff low, small ones hopping off it at uneven heights: a little cloud, never a row of beads)
      const h = (q: number) => hash2(i * 7 + j * 3 + sd, q), life = 7 + 3 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 2.6), r = u * [0.14, 0.065, 0.095, 0.05][j] * big * (0.5 + 0.8 * Math.min(1, g / 3)) * (1 - smooth((k - 0.35) / 0.65)), up = [0.02, 0.3, 0.14, 0.42][j] * (0.8 + 0.4 * h(5));
      pf([L.p[0] + sd * (L.w / 2 + u * ([0.1, 0.06, 0.34, 0.5][j] + [0.1, 0.2, 0.3, 0.36][j] * h(6)) * e * big), L.p[1] + r * 0.8 + u * up * (e * 1.3 - k * k * 0.9) * big, L.p[2] + BOARDS[L.board].u * (0.42 + 0.04 * j)], r * 2);
    }
  });
  // ---- MEMORY PUFFS: a soft cloud opens where the memory was
  if (id === 5) [...MEMS, { id: "giant", p: [BOARDS.wall.o[0], 2.3, BOARDS.wall.o[2] + 0.45] as V3, s: 0.95, out: GIANT_OUT }].forEach((m, i) => {
    const g = f - m.out - (m.id === "giant" ? 3 : 0); if (g < 0 || g > 15) return;
    // one soft cloud: uneven puffs piled over the spot, drifting apart + up as they shrink (never a ring of beads)
    const cab = m.id === "cabinet" || m.id === "giant", n = cab ? 18 : 8, e = 1 - Math.pow(1 - g / 15, 2.2), y0 = m.p[1] + (m.id === "cabinet" ? 0.45 : 0);
    for (let j = 0; j < n; j++) { const h = (q: number) => hash2(i * 19 + j, q), a = j * 2.4 + i, d0 = j === 0 ? 0 : 0.35 + 0.65 * h(1), r = m.s * (cab ? 0.2 : 0.6) * (j === 0 ? 1.25 : 0.5 + 0.6 * h(2)) * Math.min(1, 0.7 + 0.2 * g) * (1 - smooth((g - 1.5 - 3 * h(3)) / 9)), d = m.s * d0 * (0.6 + 0.75 * e); pf([m.p[0] + Math.cos(a) * d, y0 + Math.sin(a) * d * (cab ? 1.2 : 0.8) + m.s * (0.35 + 0.5 * h(4)) * e, m.p[2] + 0.06 + 0.012 * j], r * 2); }
  });
  return out;
};
