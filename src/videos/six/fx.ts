// OWNER: agent c (cast + fx). Every EFFECT card for "Foot Six" (camera-facing cards, story state only; nothing over a face except where
// named, nothing in the watermark corner (top-left: x < 560, y 170-320 px of 1440 x 2560) and nothing in the HOOK-TEXT BAND (C1hook 0-75:
// y 300-830 px of 2560, the whole width); every show condition is a closed frame range; every colour holds >= 4 frames, never a strobe).
// THE TRAILS + THE LINK BEADS are NOT ours (props_sxtrail.ts, agent b); our cards stay off them.
// PLACEMENT: every card is placed in SCREEN px (1440 x 2560) at a chosen camera depth (fromNdc), so its size + position on screen are exact
// whatever the shot camera; cards near BEAN sit just in front of (or, for the betrayal rim, just behind) his drawn card plane.
// THE ON-SCREEN TEXT LIST: no effect carries a letter, number or text-like mark (no "!", "?", "6").
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, hookAt, footAt, memeAt, brainAt, barAt, marionetteAt, turnAt, twistAt, endAt, sixAt, smooth, clamp01, FOOT_C, FOOT_REST, WIN_C, WIN_W, BLIND_TOP } from "./story";
import { headAt, headPtAt, signAt, handAt } from "./cast";
import { lockAt, blindAt, chairAt } from "./body";
import { CamB, ndc, fromNdc, visH } from "./fx_cam";
import { camOf } from "./cast_tn_kit";
import { B_A } from "./cast_bean";
import { glow, rgba, alpha, local, starPts, puffPts, rnd, WHITE, fxPuff, P2 } from "./fx_draw";

const PI = Math.PI;
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const q = (v: number, n = 24) => Math.round(v * n) / n;
/** a 0..1 progress inside the closed range [a, b) (outside: -1) */
const prog = (f: number, a: number, b: number) => (f >= a && f < b ? (f - a) / (b - a) : -1);
/** a size envelope: pops up over the first `inn`, shrinks away over the last `out` (no alpha strobe: things grow + shrink) */
const env = (v: number, inn = 0.2, out = 0.35) => (v < 0 ? 0 : smooth(v / inn) * (1 - smooth((v - (1 - out)) / out)));

// ======================================================================================================================
// THE DRAWINGS (canvas px; every one centred on its card)
// ======================================================================================================================
const SUN = "#ffe14a", GOLD = "#ffd23a", SKY = "#a8e0ff";
/** a 4-point twinkle with an ink rim + a white core */
const twinkle = (p: Pen, x: number, y: number, r: number, col: string, rot = 0) => {
  if (r < 1) return;
  p.poly(starPts(x, y, r, 4, 0.3, rot - PI / 2), col, Math.max(2.5, r * 0.11));
  p.dot(x, y, r * 0.17, WHITE);
};
/** a ring of twinkles bursting outward (512): rIn -> rOut, each one grows then shrinks */
const ringSparkle = (p: Pen, v: number, seed: number, n: number, rIn: number, rOut: number, s0 = 26, cols = [SUN, WHITE]) => {
  for (let i = 0; i < n; i++) {
    const an = (i / n) * 2 * PI + 0.5 * rnd(seed, i), lag = 0.12 * rnd(seed, i + 7), u = Math.max(0, Math.min(1, (v - lag) / (1 - lag)));
    const r = rIn + (rOut - rIn) * (1 - (1 - u) * (1 - u)) * (0.85 + 0.15 * rnd(seed, i + 9)), s = s0 * (0.7 + 0.5 * rnd(seed, i + 3)) * env(u, 0.18, 0.45);
    twinkle(p, 256 + Math.cos(an) * r, 256 + Math.sin(an) * r, s, cols[i % cols.length], 0.25 * rnd(seed, i + 5));
  }
};
/** the nod ticks (512 x 256, head centred, card = 3 head radii wide): a pair of little curved motion arcs each side */
const nodTicks = (p: Pen, v: number) => alpha(p, env(v, 0.15, 0.4) * 0.95, () => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 256 + sd * (196 + i * 22), y = 118 + 10 * v;
    p.arc(x, y, 18 + i * 8, 34 + i * 10, sd < 0 ? 150 : -30, sd < 0 ? 210 : 30, 7, INK);
  }
});
/** the lift lines (256): two short vertical motion strokes, shrinking as they trail off */
const liftLines = (p: Pen, v: number) => {
  const k = env(v, 0.15, 0.5);
  for (const [x, l] of [[104, 1], [152, 0.8]] as [number, number][]) {
    const y0 = 70 + 40 * v, y1 = y0 + 120 * l * k;
    if (y1 - y0 > 4) p.stroke([[x, y0], [x, y1]], 9, INK);
  }
};
/** a sweat drop (256): a teardrop, tip up, sky blue, ink rim, white glint; `fat` swells the round end */
const drop = (p: Pen, fat = 1) => {
  const r = 62 * fat, cy = 150, tip: P2 = [128, cy - r * 2.05], pts: P2[] = [tip];
  for (let i = 0; i <= 20; i++) { const a = -PI * 0.16 + (i / 20) * PI * 1.32; pts.push([128 + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  const fix = pts.map(([x, y]) => [x, y] as P2);
  fix.push(tip);
  p.poly(fix, SKY, 9);
  p.ell(128 - r * 0.32, cy - r * 0.18, r * 0.2, r * 0.32, rgba(WHITE, 0.95), 0, 0, 360, -0.4);
  p.dot(128 + r * 0.35, cy + r * 0.38, r * 0.09, rgba(WHITE, 0.8));
};
/** the judder ticks (256): two short curved strokes, like a stuck motor's rattle */
const judder = (p: Pen, ph: number) => {
  for (let i = 0; i < 2; i++) p.arc(92 + i * 34 + ph * 6, 128, 26 + i * 10, 48 + i * 14, 140, 220, 8, INK);
};
/** THE SWITCH starburst (512): a jagged yellow star, a white core */
const starburst = (p: Pen, v: number) => {
  const k = smooth(v / 0.25) * (1 - smooth((v - 0.6) / 0.4)); // (QA fix C18) grows in + shrinks away (no pop)
  if (k <= 0.02) return;
  p.poly(starPts(256, 256, 230 * k, 11, 0.55, -PI / 2, 29, 0.35), SUN, 11);
  p.poly(starPts(256, 256, 130 * k, 11, 0.6, -PI / 2 + 0.15, 31, 0.3), WHITE, 0);
};
/** the shock lines (512, head centred, card = 2.9 head radii): radial ink strokes round the upper half of the head */
const shock = (p: Pen, v: number) => {
  const k = env(v, 0.3, 0.4); // (QA fix C18) the shock lines grow in over ~4 frames (never a 1-frame pop)
  if (k <= 0.02) return;
  for (let i = 0; i < 9; i++) {
    const an = PI + 0.2 + (i / 8) * (PI - 0.4), r0 = 188 + 18 * v, r1 = r0 + (34 + (i % 2) * 16) * k;
    p.stroke([[256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1]], 11, INK);
  }
};
/** the chin tremble (256 x 128): two pairs of tiny arcs */
const tremble = (p: Pen, dx: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 128 + sd * (70 + i * 18) + dx;
    p.arc(x, 64, 12 + i * 5, 22 + i * 7, sd < 0 ? 140 : -40, sd < 0 ? 220 : 40, 6, INK);
  }
};
/** the lock's click spark (512): a little orange burst + radial ink ticks */
const clickSpark = (p: Pen, v: number) => {
  const k = env(v, 0.12, 0.45);
  if (k <= 0.02) return;
  p.poly(starPts(256, 256, 120 * k, 8, 0.42, -PI / 2, 5, 0.4), "#ffb02e", 8);
  p.poly(starPts(256, 256, 60 * k, 8, 0.5, -PI / 2 + 0.2, 6, 0.3), "#fff6b0", 0);
  for (let i = 0; i < 10; i++) {
    const an = (i / 10) * 2 * PI + 0.2, r0 = 140 + 60 * v, r1 = r0 + 50 * k;
    p.stroke([[256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1]], 9, INK);
  }
};
/** a glowing string bead (soft 256) */
const bead = (p: Pen, k: number) => { glow(p, 128, 128, 120, GOLD, 0.75 * k, 0.35); p.dot(128, 128, 22 * k, "#fff8d0"); };
/** the bar's shudder lines (512 x 256): three short strokes beside each end */
const shudder = (p: Pen, ph: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const x = 256 + sd * (186 + i * 22) + ph * 7, y = 128 + (i - 1) * 34;
    p.stroke([[x, y - 22], [x + sd * 6, y + 22]], 7, INK);
  }
};
/** speed streaks (256 x 512): upward motion lines, shorter at the outside */
const streaks = (p: Pen, v: number) => {
  const k = env(v, 0.15, 0.5);
  for (let i = 0; i < 3; i++) {
    const x = 70 + i * 58, l = (300 - Math.abs(i - 1) * 80) * k, y0 = 80 + 140 * v;
    if (l > 6) p.stroke([[x, y0], [x, y0 + l]], 9, rgba(INK, 0.85));
  }
};
/** a little 5-point star (256) */
const star5 = (p: Pen, r: number, rot: number) => { if (r > 1) { p.poly(starPts(128, 128, r, 5, 0.46, -PI / 2 + rot), SUN, Math.max(3, r * 0.1)); p.dot(128 - r * 0.15, 128 - r * 0.2, r * 0.12, WHITE); } };
/** the cold betrayal rim (soft 512): a blue radial glow, brightest at the rim (its centre is hidden behind the head card) */
const coldRim = (p: Pen, a: number) => { glow(p, 256, 256, 250, "#6fb4ff", 0.7 * a, 0.75); };

// ======================================================================================================================
// fxAt
// ======================================================================================================================
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [];
  const f = t * FPS, fr = Math.round(f), B: CamB = camOf(id, fr, cam);
  /** world -> [sx, sy, depth] (1440 x 2560 px) */
  const S = (P: V3): [number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 720, (1 - y) * 1280, d]; };
  const pxM = (d: number) => visH(B, d) / 2560;
  /** a card at screen (sx, sy) px, depth d, w x h px on screen */
  const put = (key: string, draw: (p: Pen) => void, sx: number, sy: number, d: number, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 3 || h < 3) return;
    const P = fromNdc(B, sx / 720 - 1, 1 - sy / 1280, d), k = pxM(d);
    out.push({ key, cw: o.cw ?? 256, ch: o.ch ?? o.cw ?? 256, draw, x: P[0], y: P[1], z: P[2], w: w * k, h: h * k, rot: o.rot, soft: o.soft });
  };
  /** BEAN's head on screen + the depths just in front of / behind his drawn card */
  const head = () => {
    const H = S(headAt(id, t)), E = S(headPtAt(id, t, [B_A, 0]));
    return { x: H[0], y: H[1], r: Math.hypot(E[0] - H[0], E[1] - H[1]), front: H[2] - 0.08, back: H[2] + 0.06 };
  };
  const hpt = (v: P2) => S(headPtAt(id, t, [v[0] * B_A, v[1] * B_A]));

  if (id === 1) {
    const Hd = head(), Ft = footAt(id, t), M = memeAt(id, t), tip = S(Ft.tip);
    // "this" 26: a burst of twinkles round the circling foot, outside the circle's line
    const vF = prog(f, 24, 40);
    if (vF >= 0) {
      const c = S(mix(FOOT_REST, FOOT_C, Math.min(1, Ft.lift))), rr = Math.hypot(tip[0] - c[0], tip[1] - c[1]) || 60;
      put(`sx|flare|${q(vF)}`, (p) => ringSparkle(p, q(vF), 3, 7, 190, 236, 24), c[0], c[1], Hd.front, rr * 2.9, rr * 2.9, { cw: 512 });
    }
    // "Try it" 54: the nod ticks
    const vN = prog(f, 52, 64);
    if (vN >= 0) put(`sx|nod|${q(vN)}`, (p) => nodTicks(p, q(vN)), Hd.x, Hd.y, Hd.front, Hd.r * 3, Hd.r * 1.5, { cw: 512, ch: 256 });
    // "Lift" 71: two lift lines under the rising foot
    const vL = prog(f, 72, 86);
    if (vL >= 0) put(`sx|lift|${q(vL)}`, (p) => liftLines(p, q(vL)), tip[0] + 10, tip[1] + 95, Hd.front, 150);
    // "clockwise" 137: a proud twinkle off his cheek (screen-right, clear of the face)
    const vP = prog(f, 135, 151);
    if (vP >= 0) put(`sx|proud|${q(vP)}`, (p) => twinkle(p, 128, 128, 104 * env(q(vP), 0.2, 0.4), SUN, 0.6 * q(vP)), Hd.x + Hd.r * 1.32, Hd.y - Hd.r * 0.15, Hd.front, Hd.r * 0.55);
    // the struggle: effort drops flicking off his temple (screen-right), three of them
    for (const [i, a] of [[0, 260], [1, 272], [2, 283]] as [number, number][]) {
      const v = prog(f, a, a + 11);
      if (v < 0) continue;
      const T = hpt([0.78, -0.55]), dx = Hd.r * (0.15 + 0.55 * v), dy = Hd.r * (-0.15 * Math.sin(PI * v) + 0.45 * v * v), s = Hd.r * 0.26 * env(v, 0.2, 0.35);
      put(`sx|flick|${q(env(v, 0.2, 0.35), 16)}`, (p) => drop(p, 0.8), T[0] + dx, T[1] + dy, Hd.front, s, s, { rot: 0.9 + 0.5 * v + 0.3 * i });
    }
    // the stall: judder ticks beside the sock (both sides, a slow 4-frame hold on the rattle phase)
    if (fr >= 240 && fr < 288 && Ft.stall > 0.35) {
      const ph = Math.floor((fr - 240) / 4) % 2, s = 120 * Math.min(1, (Ft.stall - 0.35) / 0.3);
      put(`sx|judL|${ph}`, (p) => judder(p, ph), tip[0] - 95, tip[1] - 10, Hd.front, s);
      put(`sx|judR|${ph}`, (p) => local(p, 256, 0, 0, () => judder(p, ph), -1, 1), tip[0] + 95, tip[1] - 10, Hd.front, s);
    }
    // "switched" 293: a starburst up by his head + shock lines round its top
    const vS = prog(f, 293, 305);
    if (vS >= 0) {
      put(`sx|burst|${q(vS)}`, (p) => starburst(p, q(vS)), Hd.x + Hd.r * 1.25, Hd.y - Hd.r * 0.95, Hd.back, Hd.r * 1.05, Hd.r * 1.05, { cw: 512 });
      put(`sx|shock|${q(vS)}`, (p) => shock(p, q(vS)), Hd.x, Hd.y, Hd.front, Hd.r * 2.9, Hd.r * 2.9, { cw: 512 });
    }
    // THE MEME: the cold betrayal rim on the foot side (behind the head card), the fat sweat bead, the chin tremble
    if (fr >= 300 && fr <= 346 && M.side > 0.01) {
      const a = q(M.side, 12);
      put(`sx|cold|${a}`, (p) => coldRim(p, a), Hd.x - Hd.r * 0.42, Hd.y + Hd.r * 0.05, Hd.back, Hd.r * 2.7, Hd.r * 2.9, { cw: 512, soft: true });
    }
    if (fr >= 322 && fr <= 346) {
      const s = M.sweat, well = smooth(s / 0.3), slide = smooth((s - 0.3) / 0.7);
      const an = -0.75 + 1.25 * slide, rr = 0.9, P = hpt([Math.cos(an) * rr, Math.sin(an) * rr]);
      const size = Hd.r * 0.34 * (0.45 + 0.55 * well);
      put(`sx|bead|${q(well, 12)}`, (p) => drop(p, 1.05), P[0], P[1] - size * 0.15, Hd.front, size, size, { rot: -0.15 + 0.25 * slide });
    }
    if (fr >= 318 && fr <= 346) {
      const dx = Math.round(M.quiver * 2) * 2, P = hpt([0, 1.02]);
      put(`sx|trem|${dx}`, (p) => tremble(p, dx), P[0], P[1], Hd.front, Hd.r * 1.25, Hd.r * 0.62, { ch: 128 });
    }
  }

  if (id === 2) {
    const Bn = brainAt(id, t), Lk = lockAt(id, t), L = S(Lk.C);
    // "locks" 361: the click spark + the glint
    const vC = prog(f, 360, 373);
    if (vC >= 0) put(`sx|click|${q(vC)}`, (p) => clickSpark(p, q(vC)), L[0], L[1], L[2] - 0.12, 300, 300, { cw: 512 });
    const vG = prog(f, 362, 378);
    if (vG >= 0) put(`sx|glint|${q(vG)}`, (p) => twinkle(p, 128, 128, 110 * env(q(vG), 0.2, 0.5), WHITE, 0.8 * q(vG)), L[0] + 50, L[1] - 70, L[2] - 0.14, 150);
    // the strings' glow beads: hand 371-386, foot 381-396 (a bright bead travelling down from the bar to the marionette)
    const R = barAt(id, t, "R"), Mr = marionetteAt(id, t);
    for (const [nm, a, A, Bp] of [["h", 371, R.hand, Mr.handR], ["f", 381, R.foot, Mr.footR]] as [string, number, V3, V3][]) {
      const v = prog(f, a, a + 15);
      if (v < 0) continue;
      const P = S(mix(A, Bp, smooth(v))), k = q(env(v, 0.15, 0.25), 12);
      put(`sx|bead${nm}|${k}`, (p) => bead(p, k), P[0], P[1], P[2] - 0.06, 120, 120, { soft: true });
    }
    // the strain 395-424: shudder lines round the R bar
    if (fr >= 397 && fr < 422 && Bn.strain > 0.3) {
      const C = S(R.C), E = S(R.hand), half = Math.abs(E[0] - C[0]) || 140, ph = Math.round(Bn.strainPh * 2) / 2;
      put(`sx|shud|${ph}`, (p) => shudder(p, ph), C[0], C[1], C[2] - 0.08, half * 2.4, half * 1.2, { cw: 512, ch: 256 });
    }
    // the puppeteer's sweat: three drops flicking off his brow 412-440
    const Pu = headAt(id, t, "puppeteer"), PH = S(Pu), PE = S([Pu[0] + 0.2, Pu[1], Pu[2]]), pr = Math.abs(PE[0] - PH[0]) || 120;
    for (const [i, a] of [[0, 412], [1, 423], [2, 433]] as [number, number][]) {
      const v = prog(f, a, a + 11);
      if (v < 0) continue;
      const sd = i === 1 ? -1 : 1, s = pr * 0.32 * env(v, 0.2, 0.35);
      put(`sx|psw|${q(env(v, 0.2, 0.35), 16)}`, (p) => drop(p, 0.8), PH[0] + sd * pr * (0.8 + 0.5 * v), PH[1] - pr * (0.55 - 0.7 * v * v), PH[2] - 0.15, s, s, { rot: sd * (0.8 + 0.4 * v) });
    }
    // the pause: a tiny sheepish twinkle off the L bar's free wiggle
    const vW = prog(f, 430, 448);
    if (vW >= 0) {
      const Lb = S(barAt(id, t, "L").hand), k = env(vW, 0.25, 0.4);
      put(`sx|wig|${q(vW)}`, (p) => { twinkle(p, 96, 140, 70 * k, SUN, vW); twinkle(p, 176, 84, 44 * env(Math.max(0, (vW - 0.15) / 0.85), 0.25, 0.4), WHITE, -vW); }, Lb[0] + 60, Lb[1] - 60, Lb[2] - 0.1, 150);
    }
  }

  if (id === 3) {
    const Hd = head(), Tn = turnAt(id, t), Tw = twistAt(id, t);
    // the yank: upward speed streaks at both lower corners of the snapping blind + dust puffs off the roller box
    const vY = prog(f, 466, 478);
    if (vY >= 0) {
      const Bl = blindAt(id, t);
      for (const sd of [-1, 1]) {
        const Cn = S([Bl.ring[0], Bl.bar, WIN_C[2] + sd * WIN_W * 0.44]);
        put(`sx|yank|${q(vY)}`, (p) => streaks(p, q(vY)), Cn[0], Cn[1] + 150, Cn[2] - 0.1, 110, 220, { ch: 512 });
      }
    }
    const vD = prog(f, 470, 486);
    if (vD >= 0) {
      const Bl = blindAt(id, t), k = q(env(vD, 0.25, 0.5), 12);
      for (const sd of [-1, 1]) {
        const Cn = S([Bl.ring[0], BLIND_TOP + 0.02, WIN_C[2] + sd * WIN_W * 0.5]);
        put(`sx|dust${sd}|${k}|${q(vD, 8)}`, (p) => fxPuff(p, 0.9 * k, 11 + sd, "#efe6da", "#fbf6ee"), Cn[0] + sd * 30 * vD, Cn[1] - 40 * vD, Cn[2] - 0.12, 150 * (0.6 + 0.6 * vD), 120 * (0.6 + 0.6 * vD), { cw: 512, soft: true });
      }
    }
    // the squint: sun glints at the outer corners of his eyes 468-480
    if (fr >= 468 && fr <= 482 && Tn.squint > 0.05) {
      const k = q(Tn.squint, 8);
      for (const sd of [-1, 1]) {
        const E = hpt([sd * 0.74, -0.32]);
        put(`sx|sq${sd}|${k}`, (p) => twinkle(p, 128, 128, 90 * k, WHITE, 0.4 * sd), E[0] + sd * Hd.r * 0.12, E[1] - Hd.r * 0.12, Hd.front, Hd.r * 0.32);
      }
    }
    // "easy" 555: a big happy burst round his head, little stars circling over it, twinkles off both trails' heads, the seat bounce puffs
    const vE = prog(f, 553, 577);
    if (vE >= 0) put(`sx|easy|${q(vE)}`, (p) => ringSparkle(p, q(vE), 17, 10, 175, 238, 30), Hd.x, Hd.y, Hd.front, Hd.r * 3.3, Hd.r * 3.3, { cw: 512 });
    const vT = prog(f, 556, 590);
    if (vT >= 0) {
      const k = env(vT, 0.12, 0.3);
      for (let i = 0; i < 3; i++) {
        const an = 2 * PI * (i / 3 + vT * 0.9), x = Hd.x + Math.cos(an) * Hd.r * 1.05, y = Hd.y - Hd.r * 1.22 + Math.sin(an) * Hd.r * 0.2;
        const s = Hd.r * 0.3 * k * (0.85 + 0.15 * Math.sin(an)), rot = q(vT * 3 + i, 8);
        put(`sx|orb|${q(s / Hd.r, 30)}|${rot}`, (p) => star5(p, 110, rot), x, y, Math.sin(an) < 0 ? Hd.back : Hd.front, s);
      }
    }
    const vH = prog(f, 554, 572);
    if (vH >= 0) {
      for (const [nm, P] of [["ft", footAt(id, t).tip], ["six", sixAt(id, t).tip]] as [string, V3][]) {
        const s = S(P);
        put(`sx|th${nm}|${q(vH)}`, (p) => ringSparkle(p, q(vH), nm === "ft" ? 41 : 43, 6, 150, 220, 34), s[0], s[1], Hd.front, 300, 300, { cw: 512 });
      }
    }
    const vB = prog(f, 555, 570);
    if (vB >= 0) {
      const Ch = chairAt(id, t), k = q(env(vB, 0.2, 0.5), 12);
      for (const sd of [-1, 1]) {
        const g = S(sd < 0 ? Ch.gripR : Ch.gripL);
        put(`sx|bnc${sd}|${k}|${q(vB, 8)}`, (p) => fxPuff(p, 0.85 * k, 21 + sd, "#ffffff", "#f3eef6"), g[0] + sd * (40 + 50 * vB), g[1] + 10 - 20 * vB, Hd.front, 130 * (0.6 + 0.5 * vB), 100 * (0.6 + 0.5 * vB), { cw: 512, soft: true });
      }
    }
    // the free LEFT hand 603-630: two twinkles hovering just outside it
    if (fr >= 603 && fr <= 636 && Tw.free > 0.05) {
      const Hn = S(handAt(id, t, "L")), k = q(Tw.free, 8), ph = (fr - 603) / 33;
      put(`sx|free|${k}|${q(ph, 16)}`, (p) => { twinkle(p, 92, 150, 66 * k, SUN, ph * 2); twinkle(p, 180, 80, 44 * k, WHITE, -ph * 2); }, Hn[0] + Hd.r * 0.55, Hn[1] - Hd.r * 0.5, Hd.front, Hd.r * 0.7);
    }
  }

  if (id === 4) {
    const Hd = head(), E = endAt(id, t);
    // the sign pop 664-674
    const vP = prog(f, 664, 676), Sg = signAt(id, t) ?? signAt(id, 723 / FPS);
    if (vP >= 0 && Sg) { const s = S(Sg); put(`sx|pop|${q(vP)}`, (p) => ringSparkle(p, q(vP), 61, 8, 170, 236, 28), s[0], s[1], Hd.front, Hd.r * 2.6, Hd.r * 2.6, { cw: 512 }); }
    // THE POOF 718-734: soft white puffs where the sign was (it shrinks to 0 inside them)
    // (QA fix C17) the puffs stay where the sign WAS (high, above his hair line), grow from small as the sign shrinks inside them
    const vQ = prog(f, 718, 735), Sq = signAt(id, 717 / FPS);
    if (vQ >= 0 && Sq) {
      const s = S(Sq), a = q(clamp01(vQ < 0.2 ? vQ / 0.2 : 1 - (vQ - 0.2) / 0.8), 12), gq = smooth(vQ / 0.3);
      for (let i = 0; i < 4; i++) {
        const an = (i / 4) * 2 * PI + 0.6, rr = Hd.r * (0.2 + 0.4 * vQ), sz = Hd.r * (0.35 + 0.45 * gq + 0.3 * vQ) * (0.8 + 0.3 * rnd(5, i));
        put(`sx|poof${i}|${a}|${q(vQ, 8)}`, (p) => fxPuff(p, a, 70 + i), s[0] + Math.cos(an) * rr, s[1] + Math.sin(an) * rr * 0.8, Hd.front - 0.01 * i, sz, sz * 0.8, { cw: 512, soft: true });
      }
    }
    void E;
  }
  return out;
};
