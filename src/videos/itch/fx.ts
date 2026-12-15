// OWNER: agent c (cast + fx). Every EFFECT card of "Contagious Itch" (flat Canvas2D cards in the world), pure functions of (id, t):
//   THE ITCH LINES (shots 1 + 4): blunt zigzag ticks in a ring OUTSIDE BEAN's head (two drawings on cyc phases: loop-safe), spiking on each
//     twitch; in C1hook (0-75) and the loop landing (704+) the upper arc is left empty (the hook band + the frozen reaching hand).
//   THE ITCH RIPPLES (shot 1): round ring clusters hopping on a soft arc from the stranger's claw (strangerSpotAt) to BEAN's head (headAt),
//     growing as they come; a burst of ticks where each lands. THE ROW RIPPLES (shot 2): head -> head, landing ON each DOMINO_F.
//   THE SCRITCH MARKS: short curved scratch ticks beside each scratching claw (stranger + row), two drawings with the stroke, off the faces.
//   THE SWEAT: BEAN's strain (169-208, screen-left temple), the operator's frantic pull, Brainy's guilty drop.
//   THE YAWN PUFFS (shot 2): round soft puffs rising ABOVE the yawner's head (never over his face).
//   THE STAMP BURSTS (shot 3): ticks round each stamp spot ON 496 / 518 / 541.
//   THE WHISTLE NOTES, THE CLAP TICKS, THE POOF + THE HOP-IN PUFF (shot 4).
// Every card near BEAN is pulled IN FRONT of his drawn card plane along the camera ray (the same screen spot + size: front()).
// No text anywhere (the on-screen words are HookText, body plates, stamps, the FOLLOW sign and the captions).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, IT_PAL, ROW_N, DOMINO_F, STAMP_F, itchAt, rippleAt, hookAt, leverAt, memeAt, brainyAt, endAt, dominoAt, operatorAt, scratchAt, cyc } from "./story";
import { signAt, headAt, clapAt, beanFrontZ } from "./cast";
import { brainyMouthAt, strangerSpotAt, itCharHead } from "./cast_it_chars";
import { scanBodyAt } from "./body";
import { glow } from "./cast_kit";
import { drawItchLines, drawRipple, drawNotes, drawClapTicks, drawSweat } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));

/** soft round puff cluster (yawn / poof / hop-in) */
const puffs = (p: Pen, k: number, col = "#ffffff", n = 5, seed = 1) => {
  const g = p.g;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + seed, r = 120 + 60 * k, x = 256 + Math.cos(a) * r * 0.8, y = 256 + Math.sin(a) * r * 0.6, rr = (70 + 20 * Math.sin(i * 2.3 + seed)) * (1 - 0.4 * k);
    g.save(); g.globalAlpha = 0.85 * (1 - k * 0.85);
    g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = IT_PAL.ink; g.globalAlpha *= 0.55; g.stroke();
    g.restore();
  }
};
/** THE SCRITCH marks: three short curved ticks fanning AWAY from the claw (d: two drawings), k strength */
const scritch = (p: Pen, k: number, d: number, dir: number) => {
  const g = p.g;
  g.save(); g.lineCap = "round"; g.globalAlpha = cl(k * 1.3);
  for (let i = 0; i < 3; i++) {
    const a = dir + (i - 1) * 0.55 + (d ? 0.14 : -0.14), r0 = 120 + (d ? 18 : 0), r1 = r0 + 90 - 18 * Math.abs(i - 1);
    const x0 = 256 + Math.cos(a) * r0, y0 = 256 + Math.sin(a) * r0, x1 = 256 + Math.cos(a) * r1, y1 = 256 + Math.sin(a) * r1;
    const mx = (x0 + x1) / 2 - Math.sin(a) * 16, my = (y0 + y1) / 2 + Math.cos(a) * 16;
    for (const [w, c] of [[20, IT_PAL.ink], [9, IT_PAL.itchHi]] as [number, string][]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  }
  g.restore();
};
/** a stamp burst: 8 blunt ticks in a ring (k: the slam envelope) */
const burst = (p: Pen, k: number, wide = false) => {
  const g = p.g, ey = wide ? 0.55 : 1;
  g.save(); g.lineCap = "round"; g.globalAlpha = cl(k);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2, r0 = (wide ? 196 : 150) + (wide ? 14 : 50) * (1 - k), r1 = r0 + (wide ? 42 : 70);
    for (const [w, c] of [[22, IT_PAL.ink], [10, IT_PAL.spark]] as [number, string][]) { g.beginPath(); g.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0 * ey); g.lineTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1 * ey); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  /** pull a card near BEAN in front of his drawn plane along the camera ray (screen spot + size unchanged) */
  const zF = beanFrontZ() + 0.11;
  const front = (P: V3, w: number): [V3, number] => {
    if (!(id === 1 || id === 4) || P[2] >= zF || P[0] < -1.0 || P[0] > 1.3 || C[2] <= zF) return [P, w];
    const s = (zF - C[2]) / (P[2] - C[2]);
    return [[C[0] + (P[0] - C[0]) * s, C[1] + (P[1] - C[1]) * s, zF], w * s];
  };
  const card = (key: string, draw: (p: Pen) => void, P0: V3, w0: number, o: { flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    const [P, w] = front(P0, w0);
    if (w < 0.004) return;
    out.push({ key, cw: 512, ch: 512, draw, x: P[0], y: P[1], z: P[2], w, h: w, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- THE ITCH LINES (shots 1 + 4) ----
  if (id === 1 || id === 4) {
    const I = itchAt(t), k = Math.min(1, I.lines + 0.6 * I.twitch);
    if (k > 0.03) {
      const d = cyc(f, 18) < 0.5 ? 0 : 1, hook = (id === 1 && f < 76) || (id === 4 && f >= 700);
      const skip: [number, number] | undefined = hook ? [-2.75, 0.2] : id === 4 && f >= 638 && f < 700 ? [-3.3, -1.6] : undefined;
      const n = hook ? 9 : 8;
      card(`itch|${d}|${q8(k)}|${hook ? 1 : 0}|${skip ? 1 : 0}`, (p) => drawItchLines(p.g, 256, 256, 150, k, d, n, 64, skip), at(headAt(id, t), 0, 0, 0.02), 0.78);
    }
  }
  // ---- THE ITCH RIPPLES (shot 1) ----
  if (id === 1) {
    rippleAt(id, t).forEach((R, i) => {
      const from = strangerSpotAt(id, t), to = headAt(id, t), u = R.u;
      const P: V3 = [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u + 0.3 * Math.sin(Math.PI * u), from[2] + (to[2] - from[2]) * u];
      card(`rip|${i}|${q8(u)}|${q8(R.k)}`, (p) => drawRipple(p.g, 256, 256, 220, u, Math.min(1, 0.6 + R.k * 0.4)), P, 0.16 + 0.16 * R.k * (0.5 + 0.5 * u));
    });
    // THE SCRITCH marks beside the stranger's claw
    const S = scratchAt(id, t);
    if (S.part !== "none" && S.k > 0.6) {
      const P = strangerSpotAt(id, t), d = S.stroke > 0 ? 1 : 0;
      const dir = (S.part === "head" ? -0.6 : S.part === "elbow" ? 0.2 : -2.6);
      card(`scr|s|${d}|${S.part}`, (p) => scritch(p, S.k, d, dir), at(P, S.part === "head" ? 0.05 : S.part === "back" ? -0.06 : 0.04, 0.02, 0.05), 0.3);
    }
    // THE STRAIN SWEAT (screen-left temple, sliding)
    const Hk = hookAt(id, t);
    if (Hk.resist > 0.05) {
      const H = headAt(id, t), sl = cl((f - 168) / 40);
      card(`sweat|${q8(Hk.resist)}|${Math.round(sl * 12)}`, (p) => drawSweat(p.g, 256, 256, 300, Hk.resist), at(H, -0.27, 0.1 - 0.08 * sl, 0.02), 0.1);
      if (f >= 186) card(`sweat2|${Math.round(cl((f - 186) / 20) * 12)}`, (p) => drawSweat(p.g, 256, 256, 300, Hk.resist), at(H, 0.27, 0.14 - 0.06 * cl((f - 186) / 20), 0.02), 0.08);
    }
  }
  // ---- THE ROW (shot 2): ripples head -> head, scritch marks, the yawn puffs ----
  if (id === 2) {
    for (let i = 0; i < ROW_N - 1; i++) {
      const u = (f - (DOMINO_F[i + 1] - 5)) / 5;
      if (u < 0 || u > 1) continue;
      const A = itCharHead(id, t, `row${i}`), B = itCharHead(id, t, `row${i + 1}`);
      const P: V3 = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + 0.32 + 0.2 * Math.sin(Math.PI * u), A[2] + (B[2] - A[2]) * u];
      card(`rrip|${i}|${q8(u)}`, (p) => drawRipple(p.g, 256, 256, 220, u, 0.9), P, 0.26);
    }
    for (let i = 0; i < ROW_N; i++) {
      const D = dominoAt(i, t);
      if (D.part !== "yawn" && D.scratch > 0.5) {
        const H = itCharHead(id, t, `row${i}`), d = D.stroke > 0 ? 1 : 0;
        const off: V3 = D.part === "head" ? [-0.33, 0.12, 0] : D.part === "neck" ? [-0.3, -0.32, 0] : [0.34, -0.52, 0];
        const dir = D.part === "head" ? -2.6 : D.part === "neck" ? 3.0 : 0.3;
        card(`rscr|${i}|${d}|${q8(D.scratch)}`, (p) => scritch(p, D.scratch, d, dir), at(H, off[0], off[1], 0.05), 0.26);
      }
      if (D.yawn > 0.2) {
        const H = itCharHead(id, t, `row${i}`), u = cl((f - (i === 4 ? 252 : 270)) / 22);
        card(`yawn|${i}|${q8(u)}`, (p) => puffs(p, u, "#ffffff", 4, i), at(H, 0.12 + 0.1 * u, 0.36 + 0.2 * u, 0.03), 0.32);
      }
    }
  }
  // ---- shot 3: THE OPERATOR's SWEAT + THE STAMP BURSTS ----
  if (id === 3) {
    const L = leverAt(id, t);
    if (L.frantic > 0.05) {
      const d = cyc(f, 36) < 0.5 ? 0 : 1, H = headAt(id, t, "operator");
      card(`opsw|${d}|${q8(L.frantic)}`, (p) => drawSweat(p.g, 256, 256, 300, L.frantic), at(H, d ? 0.17 : -0.17, 0.1 + (d ? 0.02 : 0), 0.04), 0.07);
    }
    const O = operatorAt(id, t);
    if (O.frozen > 0.3) { const H = headAt(id, t, "operator"); card(`opfz`, (p) => drawClapTicks(p.g, 256, 300, 200, O.frozen, 0), at(H, 0, 0.2, 0.04), 0.3); }
    const Sb = scanBodyAt(id, t);
    (["bug", "rash", "nothing"] as const).forEach((k) => {
      const e = f >= STAMP_F[k] && f < STAMP_F[k] + 8 ? 1 - (f - STAMP_F[k]) / 8 : 0;   // (QA A4) a wider ring: the ticks stay OUTSIDE the imprint
      if (e > 0.02) card(`stb|${k}|${q8(e)}`, (p) => burst(p, e, k !== "nothing"), at(Sb.stampPt[k], 0, 0, 0.06), k === "nothing" ? 1.0 : 1.0);
    });
  }
  // ---- shot 4: THE WHISTLE NOTES, BRAINY's SWEAT, THE CLAP TICKS, THE POOF + THE HOP-IN PUFF ----
  if (id === 4) {
    const Bz = brainyAt(id, t), M = memeAt(id, t), E = endAt(id, t), Sg = signAt(id, t);
    if (Bz.whistle > 0.02) card(`notes|${Math.round(Bz.notePh * 24)}|${q8(Bz.whistle)}`, (p) => { p.g.globalAlpha = Bz.whistle; drawNotes(p.g, 170, 400, 340, Bz.notePh); }, at(brainyMouthAt(id, t), 0.08, 0.1, 0.02), 0.26);
    if (Bz.sweat > 0.02) { const H = headAt(id, t, "brainy"), sl = cl((f - 621) / 18); card(`bsw|${q8(Bz.sweat)}|${Math.round(sl * 10)}`, (p) => drawSweat(p.g, 256, 256, 300, Bz.sweat), at(H, 0.15, 0.1 - 0.04 * sl, 0.02), 0.06); }
    if (M.clapK > 0.03) { const d = cyc(f, 36) < 0.5 ? 0 : 1; card(`clap|${d}|${q8(M.clapK)}`, (p) => drawClapTicks(p.g, 256, 300, 200, M.clapK, d), at(clapAt(id, t), 0, 0.03, 0), 0.32); }
    if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => puffs(p, E.poof, "#ffffff", 6, 2), Sg, 0.55);
    if (Bz.sink > 0.01 && Bz.sink < 0.999) card(`hop|${q8(Bz.sink)}`, (p) => { glow(p, 256, 256, 200, IT_PAL.itchHi, 0.6 * (1 - Bz.sink)); puffs(p, Bz.sink, IT_PAL.itchHi, 5, 3); }, at(headAt(id, t), 0, 0.26, 0.02), 0.32);
  }
  return out;
};
