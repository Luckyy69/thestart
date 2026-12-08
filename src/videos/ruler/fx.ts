// OWNER: agent c (cast + fx). Every EFFECT card for "Human Ruler": camera-facing Canvas2D cards placed in SCREEN space (fx_cam: the card
// sits at a forward depth just in front of what it decorates, sized by its ON-SCREEN pixels in the 1440 x 2560 final), drawn by fx_rl_draw.
// Every card key encodes its quantised draw state. Rules: inside the frame (>= 60 px margin, clamped), never in the watermark corner
// (x < 560, y < 300), never in the caption band (y > 2050), never over a face (bubbles / callouts choose a side of the head that is clear
// of it: cast.headScr), never over the prompt slate during the pauses (PROMPT.box 140-197, 312-372, 642-692), eased pops, no strobes.
//   1 THE HOOK: twinkle TINGS at both band ends as the glint arrives (26 / 29), ZIP speed lines along the bands as they zip home (42-50).
//   2 THE WORKBENCH: toe-wiggle ticks, PINGS at the wrist (117) + elbow (130), the tape's SNAP shudder + "SNAP!" (158-166), the MATCH stamp
//     dust puff + impact ticks (201-210).
//   3 THE FENCE: strain sweat drops (330-365), ZIP! speed lines behind the zipping tape tip (375-410), corner snap tings (436-444), THE
//     "1 cm" MAGNIFIER beside his head with a leader to the gap (458-484; it closes on tiptoe), the DING twinkle (476), pencil flicks (530-585).
//   4 THE TURN: fist squeeze ticks (637-646), THE COMPARISON (706-730): equal dotted rings round the fist + the heart in the window, "=".
//   5 THE HEART ROOM: pulse rings on every lub, "BA-DUM!" (756), the sweat drop's splash (783).
//   6 THE PEAK: THE "3 WEEKS" THOUGHT BUBBLE (804+, trailing puffs to his temple), orbiting hearts (824+), the deckchair landing puff (832).
//   7 FOLLOW: the sign's pop ticks (846-854), the wink twinkle (884-890). THE LOOP (893-925): nothing (frame 0 has no fx).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, RL_PAL, HOME, ELBOW2_L, WRIST2_L, FOOT_TOE_L, FOOT_HEEL_L, BENCH_H, footAt, spanAt, turnAt, memeAt, endAt, roomAt, hookAt, tinyBeat, squareAt, PROMPTS, PROMPT } from "./story";
import { headScr, handAt, winAt, headAt, bandEndsAt, signAt } from "./cast";
import { matchAt, tapeAt, squareTapeAt, easelAt, deckAt } from "./props";
import { camB, ndc, fromNdc, visH, CamB } from "./fx_cam";
import { WHITE } from "./fx_draw";
import {
  dRlTing, dRlSpeed, dRlPing, dRlWiggle, dRlWord, dRlShudder, dRlTicks, dRlDust, dRlLeader, dRlLens, dRlDrop, dRlFlick, dRlDotRing, dRlPulse,
  dRlSplash, dRlBubble, dRlPuffDot, dRlMiniHeart, dRlMeasureBar, dRlLabel,
} from "./fx_rl_draw";

const W = 1440, H = 2560, M = 60, CAP_Y = 2050, WM: [number, number] = [560, 300];
const cl01 = (x: number) => Math.max(0, Math.min(1, x));
const qz = (v: number, n = 12) => Math.round(v * n) / n;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the pop scale: 0 -> 1.12 -> 1 over `n` frames from f0 */
const popK = (f: number, f0: number, n = 5) => (f < f0 ? 0 : f < f0 + n * 0.65 ? 1.12 * ((f - f0) / (n * 0.65)) : f < f0 + n ? 1.12 - 0.12 * ((f - f0 - n * 0.65) / (n * 0.35)) : 1);
type Box = { x: number; y: number; w: number; h: number };
const overlapsCircle = (b: Box, cx: number, cy: number, r: number) => {
  const dx = Math.max(Math.abs(cx - b.x) - b.w / 2, 0), dy = Math.max(Math.abs(cy - b.y) - b.h / 2, 0);
  return dx * dx + dy * dy < r * r;
};
const inSlate = (f: number) => PROMPTS.some((q) => f >= q.f0 && f < q.f1);

export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), B: CamB = camB(id, t * FPS), ph = Math.floor(f / 2) % 2;
  /** world -> [x, y] px (1440 x 2560) + forward depth */
  const pxd = (P: V3): [number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 720, (1 - y) * 1280, d]; };
  /** clamp a box inside the frame margins, out of the watermark corner + the caption band (+ the slate in a pause) */
  const clampBox = (b: Box): Box => {
    let { x, y } = b;
    x = Math.max(M + b.w / 2, Math.min(W - M - b.w / 2, x));
    y = Math.max(M + b.h / 2, Math.min(CAP_Y - b.h / 2, y));
    if (x - b.w / 2 < WM[0] && y - b.h / 2 < WM[1]) y = WM[1] + b.h / 2;
    if (inSlate(f)) { const [x0, y0, x1, y1] = PROMPT.box; if (x + b.w / 2 > x0 && x - b.w / 2 < x1 && y - b.h / 2 < y1 && y + b.h / 2 > y0) y = y1 + b.h / 2 + 10; }
    return { ...b, x, y };
  };
  /** a card at screen px (cx, cy), wPx x hPx on screen, at forward depth d (m) */
  const put = (key: string, draw: (p: Pen) => void, cx: number, cy: number, wPx: number, hPx: number, d: number, o: { cw?: number; ch?: number; rot?: number; soft?: boolean; clamp?: boolean } = {}) => {
    if (wPx < 4 || hPx < 4) return;
    const b = o.clamp ? clampBox({ x: cx, y: cy, w: wPx, h: hPx }) : { x: cx, y: cy, w: wPx, h: hPx };
    const dd = Math.max(0.25, d), P = fromNdc(B, b.x / 720 - 1, 1 - b.y / 1280, dd), k = visH(B, dd) / H;
    out.push({ key: `rlfx|${key}`, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w: b.w * k, h: b.h * k, rot: o.rot, soft: o.soft });
  };
  /** px per metre at depth d */
  const ppm = (d: number) => H / visH(B, d);
  /** a straight segment card between two screen points (leader lines, speed streaks) */
  const seg = (key: string, draw: (p: Pen) => void, a: [number, number], b: [number, number], thick: number, d: number, ch = 48) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    if (L < 8) return;
    put(key, draw, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L, thick, d, { cw: 512, ch, rot: -Math.atan2(dy, dx) });
  };

  // ======================= 1 THE HOOK =======================
  if (id === 1) {
    const Hk = hookAt(id, t), E = bandEndsAt(id, t);
    if (E) {
      const [hx, hy, hd] = pxd(E.hand), [fx, fy, fd] = pxd(E.foot);
      // the glint arrives at the band ends: a TING at the fingertip (26) then at the ankle (29)
      for (const [k, f0, x, y, d, s] of [["tingH", 26, hx - 30, hy - 40, hd, 1], ["tingF", 29, fx - 50, fy + 10, fd, 2]] as const) {
        const v = (f - f0) / 9;
        if (v >= 0 && v < 1) { const vq = qz(v, 18); put(`${k}|${vq}`, (p) => dRlTing(p, vq, s), x, y, 230, 230, d - 0.1, { cw: 256, ch: 256, clamp: true }); }
      }
      // the bands ZIP home into the case on his hip (42-50): speed streaks along each band
      const v = (f - 42) / 8;
      if (v >= 0 && v < 1 && Hk.bands < 0.98) {
        const [cx, cy, cd] = pxd(handAt(id, t, "L")), vq = qz(v, 8);
        for (const [k, x, y, s] of [["zipA", hx, hy, 3], ["zipL", fx, fy, 5]] as const) {
          const a: [number, number] = [x + (cx - x) * (0.1 + 0.5 * v), y + (cy - y) * (0.1 + 0.5 * v)], b: [number, number] = [x + (cx - x) * (0.55 + 0.4 * v), y + (cy - y) * (0.55 + 0.4 * v)];
          seg(`${k}|${vq}`, (p) => dRlSpeed(p, vq, s), a, b, 130, cd - 0.15, 256);
        }
      }
    }
  }

  // ======================= 2 THE WORKBENCH =======================
  if (id === 2) {
    const Fo = footAt(id, t), M2 = matchAt(id, t), [tx, ty, td] = pxd(at(HOME, ...FOOT_TOE_L));
    if (Math.abs(Fo.wiggle) > 0.12 && Fo.lift >= 1) {
      const s = Fo.wiggle > 0 ? 1 : -1;
      const ww = Math.max(0.2 * ppm(td), 300); // (QA fix C-gag) never tiny: the wiggle reads in C2foot too
      put(`wig|${s}`, (p) => dRlWiggle(p, s), tx, ty - Math.max(0.06 * ppm(td), 70), ww, ww / 2, td - 0.12, { cw: 512, ch: 256, clamp: true });
    }
    for (const [k, f0, L] of [["pingW", 117, WRIST2_L], ["pingE", 130, ELBOW2_L]] as const) {
      const v = (f - f0) / 10;
      if (v >= 0 && v < 1) { const vq = qz(v, 20), [x, y, d] = pxd(at(HOME, ...L)); put(`${k}|${vq}`, (p) => dRlPing(p, vq), x, y, 0.16 * ppm(d), 0.16 * ppm(d), d - 0.12, { soft: true }); }
    }
    // the tape SNAPS out: shudder at its tip + "SNAP!" (below the slate)
    const Tp = tapeAt(id, t), vs = (f - 158) / 8;
    if (Tp.on && vs >= 0 && vs < 1) {
      const [x, y, d] = pxd(Tp.tip), vq = qz(vs, 16);
      put(`shud|${vq}|${ph}`, (p) => dRlShudder(p, vq, ph), x, y, 0.12 * ppm(d), 0.12 * ppm(d), d - 0.1, { cw: 256, ch: 256 });
      const k = qz(popK(f, 158, 4) * (1 - cl01((vs - 0.7) / 0.3)), 20);
      // (QA fix C13) high above the tape's tip (over the tulips, clear of his hand + fingertips), in front of his card
      const hd2 = pxd(handAt(id, t, "R"))[2];
      // (QA fix C-gag) LEFT of the tip at the tape's level (the C2ins insert): clear of the toes, the hand and the slate
      put(`snap|${k}`, (p) => dRlWord(p, "SNAP!", k, ["#fffbd0", RL_PAL.tape], -0.12), x - 300, y - 110, 420, 210, Math.min(d, hd2) - 0.25, { cw: 512, ch: 256, clamp: true });
    }
    // (QA fix C-gag) THE "24 cm" BARS: two matching cyan bars grow heel -> toes (the foot's, under the tape) and elbow -> wrist (the
    // forearm's, just above it) as the end markers flag (165-175); a "24 cm" pill pops at the toe / wrist end of each (172+), held to the cut
    if (Fo.read > 0.01) {
      const BAR = "#2ec4e8", rows: [string, V3, V3][] = [
        ["fa", [ELBOW2_L[0], ELBOW2_L[1] + 0.062, ELBOW2_L[2]], [WRIST2_L[0], WRIST2_L[1] + 0.062, WRIST2_L[2]]],
        ["ft", [FOOT_HEEL_L[0], BENCH_H + 0.002, 0.175], [FOOT_TOE_L[0], BENCH_H + 0.002, 0.175]],
      ];
      for (const [k, A0, B0] of rows) {
        const [ax, ay, ad] = pxd(at(HOME, ...A0)), [bx, by] = pxd(at(HOME, ...B0)), kq = qz(Fo.read, 12), u = ppm(ad);
        const th = Math.max(30, 0.016 * u), bl = Math.hypot(bx - ax, by - ay);
        // the bar card spans heel -> toe exactly (its end ticks sit ON the two ends)
        put(`bar|${k}|${kq}`, (p) => dRlMeasureBar(p, kq, BAR), (ax + bx) / 2, (ay + by) / 2, bl + th * 0.6, th * 3.4, ad - 0.1, { cw: 1024, ch: 96, rot: -Math.atan2(by - ay, bx - ax) + Math.PI });
        const lk = qz(popK(f, 172, 5), 20), lh = Math.min(240, Math.max(150, 0.07 * u)), lw = lh * 2;
        // the forearm's pill never sits on his hand: lifted so its bottom stays ~3.5 cm (world) under the bar in the wider C2foot
        const ly = k === "fa" ? by - Math.max(0, lh / 2 - 0.035 * u) : by;
        if (lk > 0) put(`lab|${lk}`, (p) => dRlLabel(p, "24 cm", lk, BAR), bx - lw / 2 - th * 0.4, ly, lw, lh, ad - 0.12, { cw: 512, ch: 256, clamp: true });
      }
    }
    // the MATCH stamp: a warm dust puff + impact ticks round the tag
    const vm = (f - 201) / 10;
    if (M2.on && vm >= 0 && vm < 1) {
      // (QA fix B5) the puff blooms at the STAKE's foot (where it thunks into the bench), behind the tag; the impact ticks ring the tag
      // OUTSIDE its box (inner radius > the tag's half-diagonal), never across the word
      const [x, y, d] = pxd(M2.P), [sx, sy, sd] = pxd(M2.stake), vq = qz(vm, 20), s = 0.12 * ppm(sd), tw = 0.3 * ppm(d);
      put(`mpuff|${vq}`, (p) => dRlDust(p, vq), sx, sy - 0.05 * ppm(sd), s * 1.3, s * 1.3, sd + 0.05, { soft: true });
      put(`mtick|${vq}`, (p) => dRlTicks(p, vq, 12, WHITE, 165, 5, false, (an) => Math.sin(an) > 0.3 || (Math.cos(an) < -0.2 && Math.sin(an) < -0.2)), x, y, tw * 1.5, tw * 1.5, d - 0.08);
    }
  }

  // ======================= 3 THE FENCE =======================
  if (id === 3) {
    const S = spanAt(id, t), [hx, hy, hr] = headScr(id, t), hd = pxd(headAt(id, t))[2];
    // strain sweat: three slow drops beside his head (330-365), alternating sides
    for (let i = 0; i < 3; i++) {
      const f0 = 330 + i * 11, v = (f - f0) / 16;
      if (v < 0 || v >= 1) continue;
      const sd = i % 2 ? 1 : -1, x = hx + sd * (hr * 1.08 + 20 + 50 * v), y = hy - hr * 0.35 + 140 * v * v - 40 * Math.sin(v * Math.PI), vq = qz(v, 16);
      put(`sweat|${i}|${vq}`, (p) => { p.g.globalAlpha = 1 - cl01((vq - 0.75) / 0.25); dRlDrop(p); }, x, y, 70, 88, hd - 0.1, { cw: 128, ch: 160 });
    }
    // ZIP!: speed lines trailing the tape tip as it zips fingertip -> fingertip
    const Q = squareTapeAt(id, t);
    if (S.zip > 0.02 && S.zip < 0.99 && S.drop <= 0 && Q.segs.length) {
      const [a, b] = Q.segs[0], [x1, y1, d] = pxd(b), [x0] = pxd(a), L = Math.min(520, Math.max(120, Math.abs(x1 - x0))), dir = x1 >= x0 ? 1 : -1, vq = qz((f % 6) / 6, 6);
      seg(`zipT|${vq}`, (p) => dRlSpeed(p, 0.2, 11 + Math.round(vq * 6)), [x1 - dir * L, y1], [x1 - dir * 20, y1], 120, d - 0.12, 256);
      const k = qz(popK(f, 376, 5) * (1 - cl01((f - 404) / 6)), 20);
      // the word holds still beside his head on the zip's destination side (never over his head, never jumping sides)
      const wb: Box = { x: hx + dir * (hr * 1.1 + 200), y: y1 - 190, w: 360, h: 180 };
      if (k > 0.01) put(`zipW|${k}`, (p) => dRlWord(p, "ZIP!", k, ["#ffffff", "#8ad8ff"], -0.1), wb.x, wb.y, wb.w, wb.h, d - 0.15, { cw: 512, ch: 256, clamp: true });
    }
    // the square closes: a ting at each corner as it snaps shut
    const Sq = squareAt(id, t), corners: [V3, number][] = [[Sq.BL, 436], [[Sq.TR[0], Sq.BL[1], Sq.BL[2]], 436], [[Sq.BL[0], Sq.TR[1], Sq.BL[2]], 440], [Sq.TR, 441]];
    corners.forEach(([C, f0], i) => {
      const v = (f - f0) / 8;
      if (v < 0 || v >= 1) return;
      const [x, y, d] = pxd(C), vq = qz(v, 16);
      put(`corner|${i}|${vq}`, (p) => dRlTing(p, vq, i + 1), x, y, 170, 170, d - 0.1, { cw: 256, ch: 256, clamp: true });
    });
    // THE "1 cm" MAGNIFIER: beside his head (screen-right, clear of his face), a leader to the gap over his hair
    if (S.gap > 0.01) {
      const gapP: V3 = [(Sq.BL[0] + Sq.TR[0]) / 2, Sq.TR[1] - 0.005, Sq.TR[2]], [gx, gy, gd] = pxd(gapP);
      // (QA fix B6) ALWAYS up + right of the gap (above the square's top-right, never over his face or the watermark), the leader in
      // front of the tape running down-left to the gap, a big "1 cm" (>= 6 % of the frame height)
      const k = qz(Math.min(1.08, S.gap * (S.gap < 1 ? 1.1 : 1)), 20), close = qz(cl01((f - 468) / 8), 8), D = 500;
      const b = clampBox({ x: gx + D * 0.5 + 70, y: gy - D * 0.5 - 50, w: D, h: D });
      const ang = Math.atan2(gy - b.y, gx - b.x), ex = b.x + Math.cos(ang) * D * 0.44, ey = b.y + Math.sin(ang) * D * 0.44, fd = Math.min(gd, hd);
      if (k > 0.5) seg(`lead`, dRlLeader, [ex, ey], [gx, gy], 26, fd - 0.2, 48);
      put(`lens|${k}|${close}`, (p) => dRlLens(p, k, close), b.x, b.y, D, D, fd - 0.22, { cw: 640, ch: 640 });
    }
    // the DING where his hair meets the tape (476)
    const vd = (f - 476) / 9;
    if (vd >= 0 && vd < 1) {
      const [x, y, d] = pxd([(Sq.BL[0] + Sq.TR[0]) / 2, Sq.TR[1], Sq.TR[2]]), vq = qz(vd, 18);
      put(`ding|${vq}`, (p) => dRlTing(p, vq, 4), x - 60, y - 40, 200, 200, d - 0.12, { cw: 256, ch: 256 });
    }
    // the artist's pencil flicks at the parchment's outer edge
    const E = easelAt(id, t);
    if (E.on && f >= 532 && f < 584 && (f - 532) % 12 < 7) {
      const [x, y, d] = pxd(at(E.parch, E.w * 0.55, E.h * 0.25, 0.02)), s = 0.16 * ppm(d);
      put(`flick|${ph}`, (p) => dRlFlick(p, ph), x, y, s, s, d - 0.06, { cw: 256, ch: 256, clamp: true });
    }
  }

  // ======================= 4 THE TURN =======================
  if (id === 4) {
    const Tn = turnAt(id, t);
    const vf = (f - 637) / 9;
    if (vf >= 0 && vf < 1) {
      const [x, y, d] = pxd(handAt(id, t, "R")), vq = qz(vf, 18), s = 0.24 * ppm(d);
      put(`squeeze|${vq}`, (p) => dRlTicks(p, vq, 7, WHITE, 150, 12), x, y, s, s, d - 0.08);
    }
    if (Tn.compare > 0.01) {
      const [fx, fy, fd] = pxd(handAt(id, t, "R")), [wx, wy, wd] = pxd(winAt(id, t)), k = qz(cl01(Tn.compare * 1.15), 16), a = qz(1 - cl01((f - 724) / 6), 8);
      const R = 0.13 * ppm(wd) * (512 / 440);
      put(`ringF|${k}|${a}`, (p) => { p.g.globalAlpha = a; dRlDotRing(p, k); }, fx, fy, R, R, fd - 0.06);
      put(`ringH|${k}|${a}`, (p) => { p.g.globalAlpha = a; dRlDotRing(p, k); }, wx, wy, R, R, wd - 0.03);
      const eq = qz(popK(f, 709, 5) * a, 20);
      if (eq > 0.01) put(`eq|${eq}`, (p) => dRlWord(p, "=", eq, ["#ffffff", "#ffe08a"], 0, 250), (fx + wx) / 2, (fy + wy) / 2, 440, 220, Math.min(fd, wd) - 0.08, { cw: 512, ch: 256 });
    }
  }

  // ======================= 5 THE HEART ROOM =======================
  if (id === 5) {
    const R5 = roomAt(id, t), [x, y, d] = pxd(headAt(id, t, "heart")), hw = 0.78 * ppm(d);
    const k = f >= 612 ? (f - 612) % 24 : 99;
    if (k < 12) { const vq = qz(k / 12, 12); put(`pulse|${vq}`, (p) => dRlPulse(p, vq), x, y + 0.05 * hw, hw * 1.6, hw * 1.6, d + 0.15, { soft: true }); }
    const kb = qz(popK(f, 756, 5) * (1 - cl01((f - 768) / 5)), 20);
    // (QA-B B16) kept (spelled right, readable), now low-left beside the heart's body: off the pipes, the counter, his face + the captions
    if (kb > 0.01) put(`badum|${kb}`, (p) => dRlWord(p, "BA-DUM!", kb, ["#ffffff", RL_PAL.heartHi], -0.1, 120), x - hw * 0.78, y - hw * 0.05, 520, 260, d - 0.1, { cw: 512, ch: 256, clamp: true });
    const vs = (f - 783) / 8;
    if (R5.sweat > 0 && vs >= 0 && vs < 1) { const vq = qz(vs, 16); put(`splash|${vq}`, (p) => dRlSplash(p, vq), x + hw * 0.78, y + hw * 0.1, 0.25 * hw, 0.25 * hw, d - 0.05, { cw: 256, ch: 256 }); }
  }

  // ======================= 6 THE PEAK =======================
  if (id === 6) {
    const Mm = memeAt(id, t), [hx, hy, hr] = headScr(id, t), hd = pxd(headAt(id, t))[2];
    if (Mm.bubble > 0.01) {
      // (QA-B B14) the bubble is BIG (800 px: "3 WEEKS" >= 6 %) and FIXED on screen for the whole shot (placed against his head as it
      // stands at 812, so it never jumps sides while he swoons); the trailing puffs still run to his temple
      const [hx, hy, hr] = headScr(id, 812 / FPS);
      // candidates: beside the head, above it, then the top corners; the first clear of the whole head wins, else the first clear of
      // the FACE (eyes / nose / mouth: a circle round the lower head), else the one that overlaps the face least
      const D = 700, cand: Box[] = [
        { x: hx + hr * 1.1 + D / 2, y: hy - hr * 0.55, w: D, h: D }, { x: hx - hr * 1.1 - D / 2, y: hy - hr * 0.55, w: D, h: D },
        { x: hx + hr * 0.75 + D * 0.3, y: hy - hr * 1.3 - D / 2, w: D, h: D }, { x: W - M - D / 2, y: M + D / 2, w: D, h: D }, { x: hx - hr * 0.75 - D * 0.3, y: hy - hr * 1.3 - D / 2, w: D, h: D }, // (cam pass) 1.05 -> 1.3: the tag clears his hair
        { x: W, y: 0, w: D, h: D }, { x: 0, y: 0, w: D, h: D },
      ].map(clampBox);
      const fcx = hx, fcy = hy + 0.2 * hr, fr = 0.62 * hr;
      const miss = (b: Box) => { const dx = Math.max(Math.abs(fcx - b.x) - b.w / 2, 0), dy = Math.max(Math.abs(fcy - b.y) - b.h / 2, 0); return Math.hypot(dx, dy) - fr; };
      const pick = cand.find((b) => !overlapsCircle(b, hx, hy, hr)) ?? cand.find((b) => miss(b) > 20) ?? cand.reduce((m, b) => (miss(b) > miss(m) ? b : m));
      const k = qz(Mm.bubble, 20), beat = qz(tinyBeat(f), 8), tph = Math.floor((f - 806) / 16) % 2 ? 1 : 0;
      const sx = pick.x > hx ? 1 : -1;
      put(`bubble|${k}|${beat}|${tph}|${sx}`, (p) => { const g = p.g; g.save(); g.translate(320, 320); g.scale(k, k); g.translate(-320, -320); dRlBubble(p, beat, tph, sx); g.restore(); }, pick.x, pick.y, D, D, hd - 0.12, { cw: 640, ch: 640 });
      // three trailing puffs from his temple (NOW) to the cloud's near SIDE, popping in one after another, clear of the tag
      const [hxN, hyN, hrN] = headScr(id, t), tx = hxN + sx * hrN * 0.92, ty = hyN - hrN * 0.45, bx = pick.x - sx * D * 0.36, by = pick.y - D * 0.2;
      for (let i = 0; i < 3; i++) {
        const u = (i + 1) / 4, kk = qz(cl01((f - 804 - i * 1.5) / 3), 6), s = (34 + 18 * i) * kk;
        if (kk > 0.05) put(`tpuff|${kk}`, dRlPuffDot, tx + (bx - tx) * u, ty + (by - ty) * u, s, s, hd - 0.12, { cw: 128, ch: 128 });
      }
    }
    // the swoon: tiny drawn hearts orbiting above his brow (never crossing his eyes)
    if (Mm.hearts > 0.01) {
      for (let i = 0; i < 5; i++) {
        const a = Mm.hph * Math.PI * 2 + (i / 5) * Math.PI * 2, front = Math.sin(a), s = hr * (0.2 + 0.07 * front) * Mm.hearts;
        put(`mh${i}`, dRlMiniHeart, hx + Math.cos(a) * hr * 1.0, hy - hr * 0.95 + front * hr * 0.2, s, s, hd - (front > 0 ? 0.15 : -0.05), { cw: 128, ch: 128 });
      }
    }
    // the landing puff at the deckchair (832)
    // (QA-B C21) two quick canvas-dust puffs at the SEAT's sides (low, by his hips + legs), 832-837 only: gone before the cut
    const vl = (f - 832) / 6;
    if (vl >= 0 && vl < 1) {
      const S = deckAt(id, t).seat, vq = qz(vl, 12);
      for (const sd of [-1, 1]) {
        const [x, y, d] = pxd(at(S, sd * 0.36, -0.02, 0.35)), s = 0.42 * ppm(d);
        put(`land${sd}|${vq}`, (p) => dRlDust(p, vq, 13), x, y, s, s, d - 0.1, { soft: true });
      }
    }
  }

  // ======================= 7 FOLLOW (+ THE LOOP: nothing from 893) =======================
  if (id === 7 && f < 893) {
    const vs = (f - 846) / 8, Sg = signAt(id, t);
    if (Sg && vs >= 0 && vs < 1) {
      const [x, y, d] = pxd(Sg), vq = qz(vs, 16), s = 1.2 * ppm(d); // (QA-B A2) round the BIG board
      // ticks round the board, none on the side facing his head
      put(`signpop|${vq}`, (p) => dRlTicks(p, vq, 12, "#ffe8f0", 175, 21, true), x, y, s, s, d - 0.1);
    }
    const Ew = endAt(id, t), vw = (f - 884) / 7;
    if (Ew.wink > 0.5 && vw >= 0 && vw < 1) {
      const [hx, hy, hr] = headScr(id, t), hd = pxd(headAt(id, t))[2], vq = qz(vw, 14);
      put(`wink|${vq}`, (p) => dRlTing(p, vq, 6), hx + hr * 1.05, hy - hr * 0.6, 190, 190, hd - 0.1, { cw: 256, ch: 256, clamp: true });
    }
  }
  return out;
};
