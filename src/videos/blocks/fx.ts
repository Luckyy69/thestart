// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE BLOCK TABLE (LANDS, MEMS) so picture = sound:
//   IMPACT DUST (LANDS): round puffs that ROLL out from under a landed block, sized by its kick, gone in 10 frames.
//   (the ROW POPS, their confetti and flash are props': agent b.)
//   MEMORY PUFFS (MEMS, FORGETS): one soft tinted cloud that opens and dissolves in place.
// GUARDS: nothing in front of a person ever crosses his FACE or his BODY; nothing enters THE WATERMARK box (x < .45 W, y < .13 H).
// Round only: no streaks, no squares. Every card is a HARD cut-out that SHRINKS away (never a see-through fade: the world ink pass would draw the outlines of the
// blocks behind it straight across a transparent card).
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BX_PAL as P, LANDS, MEMS, GIANT_OUT, FORGETS, BOARDS, hookSide, wrapF, hash2, smooth, dreamAt, Who } from "./story";
import { F } from "./cast_tn_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr } from "./cast";
import { actAt } from "./cast_bx_act";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string, lw = 0) => { if (lw) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + lw, 0, 7); g.fill(); } g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
/** one round puff card (128): cream / lilac, a soft under-shade, a bright top */
const puff = (g: G, dream: boolean) => { disc(g, 64, 64, 53, dream ? "#b79cf0" : "#e6bfae", 5); g.save(); g.beginPath(); g.arc(64, 64, 53, 0, 7); g.clip(); disc(g, 58, 53, 50, dream ? "#e6d9ff" : P.puff); disc(g, 50, 42, 24, "#ffffff"); g.restore(); };
const memCloud = (g: G, k: number, v: number) => {
  const L = [[0, 6, 40], [-34, 14, 27], [35, 12, 29], [-17, -18, 28], [19, -20, 26], [2, 26, 28]], at = (e: number) => { g.beginPath(); L.forEach(([x, y, r], i) => { const o = (i * 5 + v * 2) % 6, q = r * (1 - smooth((k - 0.12 - 0.07 * o) / 0.5)) - e; if (q > 0.5) { g.moveTo(64 + x + q, 64 + y); g.arc(64 + x, 64 + y, q, 0, 7); } }); };
  const a = g.createLinearGradient(20, 10, 100, 118); a.addColorStop(0, "#ffe9b0"); a.addColorStop(0.45, "#e9c8f2"); a.addColorStop(1, "#a98cf0"); g.fillStyle = a; at(0); g.fill();
  const b = g.createRadialGradient(52, 44, 4, 60, 56, 52); b.addColorStop(0, "rgba(255,246,214,0.95)"); b.addColorStop(1, "rgba(255,226,190,0)"); g.fillStyle = b; at(5); g.fill();
};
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
      const e = 1 - Math.pow(1 - k, 2.6), r = u * [0.105, 0.055, 0.08, 0.042][j] * big * (0.5 + 0.8 * Math.min(1, g / 3)) * (1 - smooth((k - 0.35) / 0.65)), up = [0.02, 0.3, 0.14, 0.42][j] * (0.8 + 0.4 * h(5));
      pf([L.p[0] + sd * (L.w / 2 + u * ([0.1, 0.06, 0.34, 0.5][j] + [0.1, 0.2, 0.3, 0.36][j] * h(6)) * e * big), L.p[1] + r * 0.8 + u * up * (e * 1.3 - k * k * 0.9) * big, L.p[2] + BOARDS[L.board].u * ((L.board === "shelf" ? -0.6 : 0.42) + 0.04 * j)], r * 2);
    }
  });
  // ---- MEMORY PUFFS: ONE soft lilac-gold cloud opens where the memory was and dissolves in place (its lobes shrink one after the other: opaque cut-out, no outlines)
  const cloud = (P0: V3, w: number, g: number, L: number, sd: number, far = true) => { const k = g / L; if (k < 0 || k >= 1) return; const q = Math.round(k * 16) / 16; card(`mc|${sd % 3}|${q}`, (p) => memCloud(p.g, q, sd % 3), P0, w * (0.75 + 0.35 * (1 - Math.pow(1 - k, 3))), far); };
  if (id === 5) { MEMS.forEach((m, i) => { const cab = m.id === "cabinet"; cloud([m.p[0] + (cab ? 0.06 : 0), m.p[1] + (cab ? 0.5 : 0), m.p[2] + (cab ? 0.5 : 0.25)], cab ? 1.05 : 0.5, f - m.out, cab ? 11 : 9, i, !cab); }); cloud([BOARDS.wall.o[0] + 2 * BOARDS.wall.u, 2.28, BOARDS.wall.o[2] + 0.5], 1.75, f - GIANT_OUT, 12, 1); }
  if (id === 3) FORGETS.forEach((m, i) => cloud([m.p[0], m.p[1], m.p[2] + 0.16], 0.46, f - m.out, 8, i));
  return out;
};
