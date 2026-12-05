// OWNER: cast + fx. Every EFFECT card for "Nose Shifts" (unlit Canvas2D cards, camera-facing). Drawings: fx_nc.ts (+ fx_draw / fx_port).
// Most effects are AUTHORED IN SCREEN SPACE (1080 x 1920 px) at a depth just in front of their subject: a camera-facing card placed with
// fromNdc lands exactly where it is meant to, in every camera, and is clamped INSIDE the frame, OUT of the watermark corner (top-left)
// and the caption band. Every effect is a closed frame range (or a pulse that ends) and scales / fades in and out (no pops); two-drawing
// alternations run on frame PAIRS. Shots: 1-2 the one-nostril air stream, the blocked "pff", the WHOOSH (+ the hero leaf), the WHEEZE;
// 3-5 bellows puffs, a hum note, the clock whirl, the whistle's steam + "TOOT!", the swap arrows, the pillow boings, the Zzz; 6 THE
// INTAKE STREAM; 7-8 "CLUNK!", the neon sparkle, the scent wisps (lemon / pine), sniff lines, "?"s; 9 the yawn puff, the flop puff, a
// Z; 10 slide lines, "KA-CHUNK!", the bye sparkle, shock lines, the flung time card + "CHUNK!", top bellows puffs; 11 the nose legs'
// dust, the "2 SHIFTS" card, the FOLLOW badge, the wink sparkle.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, N_SUCK, STREET, HQ, TILT, SHOTS, streetAt, memeAt, hqAt, suckAt, leafAt, bedAt, tiltAt, smooth, clamp01 } from "./story";
import { headAt, noseAt, handAt, intakeAt, BEAN_U, flingFrom, handleTilt } from "./cast";
import { NOSTRIL_DX } from "./cast_nb";
import { B_A as B_A_NB } from "./cast_bean";
import { WHISTLE_AT, CLOCK_AT, BELLOWS_AT, NEON_AT, labLeverHandle, punchOutSlot, punchInSlot, LABLEVER_AT } from "./body";
import { FLOWER_AT } from "./props";
import { drawButterfly } from "./fx_port";
import { fxPuff, fxSteam } from "./fx_draw";
import { dImpact } from "./fx_nose";
import {
  dLeaf, dSock, dFeather, dHat, dPaper, dTwinkle, dNoEntry, dPff, dBreath, dWhooshLines, dWheeze, dScent, dSniff, dNote, dWhirl, dSwap, dBoing,
  dZ, dQ, dShock, dSlide, dCard, dBurstWord, dHandWord, dTwoShifts, dFollow,
} from "./fx_nc";
import { camB, CamB, ndc, fromNdc, visH, px } from "./fx_cam";
import { CLOCK_R } from "./story";

type XY = [number, number];
const sm = (x: number) => smooth(x);
const q = (v: number, n: number) => Math.round(v * n) / n;
/** the caption band centre (fraction of the frame height) per frame (Nostril.tsx CAP_Y) */
const capY = (f: number) => (f < 189 ? 0.84 : f < 604 ? 0.88 : f < 656 ? 0.86 : f < 747 ? 0.5 : 0.86);
/** a pulse 0..1: up over [a, a + up], held, down over [b - dn, b] */
const pulse = (f: number, a: number, up: number, b: number, dn: number) => (f < a || f >= b ? 0 : Math.min(1, sm((f - a) / up), sm((b - f) / dn)));

export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), s0 = SHOTS[id - 1], B: CamB = camB(id, Math.max(s0.a, Math.min(s0.b - 1, f))), ph = Math.floor(f / 2) % 2;
  const mpp = (d: number) => visH(B, d) / 1920;   // metres per screen px at depth d
  const depth = (P: V3) => ndc(B, P)[2];
  /** a card centred on screen px (x, y) at depth d, sized in px (w, h), rotated rot (rad, counter-clockwise) */
  const card = (key: string, draw: (p: Pen) => void, c: XY, d: number, w: number, h: number, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 2 || h < 2) return;
    const P = fromNdc(B, c[0] / 540 - 1, 1 - c[1] / 960, d), k = mpp(d);
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w: w * k, h: h * k, rot: o.rot, soft: o.soft });
  };
  /** a card spanning screen A (canvas left end) -> T (the canvas' right end at x = cw - pad): streams, ribbons, sniff lines */
  const span = (key: string, draw: (p: Pen) => void, A: XY, T: XY, d: number, cw: number, ch: number, pad: number) => {
    const L = Math.hypot(T[0] - A[0], T[1] - A[1]), w = (L * cw) / (cw - 2 * pad), rot = -Math.atan2(T[1] - A[1], T[0] - A[0]);
    card(key, draw, [(A[0] + T[0]) / 2, (A[1] + T[1]) / 2], d, w, (w * ch) / cw, { cw, ch, rot });
  };
  /** keep a px rect inside the frame, out of the watermark corner + the caption band */
  const safe = (c: XY, w: number, h: number): XY => {
    let [x, y] = c;
    x = Math.max(w / 2 + 10, Math.min(1070 - w / 2, x)); y = Math.max(h / 2 + 20, Math.min(1900 - h / 2, y));
    const cy = capY(f) * 1920, b0 = cy - 115, b1 = cy + 115;
    if (y + h / 2 > b0 && y - h / 2 < b1) y = y < cy ? b0 - h / 2 : b1 + h / 2;
    if (x - w / 2 < 440 && y - h / 2 < 235 && y + h / 2 > 130) y = 235 + h / 2;
    return [x, y];
  };
  const P = (W: V3): XY => px(B, W);
  /** a sound word (dBurstWord on 1024 x 512): letters >= 6 % of the frame height (h = 300 px) */
  const word = (key: string, w: string, c: XY, d: number, k: number, burst: [string, string], txt: [string, string], tilt = -0.08, sc = 1) => {
    if (k <= 0.01) return;
    const h = 300 * sc * (0.6 + 0.4 * sm(k)), W = 2 * h;
    card(`w|${key}|${w}|${ph}`, (p) => dBurstWord(p, w, ph, burst, txt, tilt), safe(c, 600 * sc, 300 * sc), d, W, h, { cw: 1024, ch: 512 });
  };
  const puff = (key: string, W: V3, sz: number, a: number, seed: number) => { if (a > 0.02) { const c = P(W), d = depth(W); card(`pf|${key}|${q(a, 10)}`, (p) => fxPuff(p, a, seed), c, d, sz / mpp(d), sz / mpp(d), { soft: true }); } };

  // ================= shots 1-2: THE STREET (one nostril works) =================
  if (id === 1 || id === 2) {
    const S = streetAt(id, t), N = noseAt(id, t), dN = depth(N) - 0.03, ppu = BEAN_U / mpp(dN), nc = P(N);
    const nR: XY = [nc[0] - NOSTRIL_DX * ppu, nc[1]], nL: XY = [nc[0] + NOSTRIL_DX * ppu, nc[1]];
    // the one-nostril AIR STREAM (40-76) into his RIGHT nostril (screen-left) + the blocked LEFT one ("pff" + the no-entry mark)
    if (S.flow > 0.02) {
      const k = S.flow, phs = (f % 24) / 24;
      span(`breath|${q(phs, 24)}|${q(k, 10)}`, (p) => dBreath(p, phs, k), [nR[0] - 120 * ppu, nR[1] + 34 * ppu], nR, dN, 1024, 256, 24);
      // (QA fix C#22) the blocked side reads: a bigger "pff" + no-entry mark beside the left nostril (outside the nose, under the eye line)
      card(`pff|${ph}|${q(k, 10)}`, (p) => dPff(p, ph * 0.5), [nL[0] + 16 * ppu, nL[1] + 6 * ppu], dN, 34 * ppu * k, 34 * ppu * k);
      card(`noentry`, dNoEntry, [nL[0] + 40 * ppu, nL[1] + 22 * ppu], dN, 24 * ppu * sm(k * 1.5), 24 * ppu * sm(k * 1.5), { cw: 256, ch: 256 });
    }
    // "Try it.": a little twinkle at his raised fingertip
    const tw = pulse(f, 87, 4, 100, 5);
    if (tw > 0.01) { const h = P(handAt(id, t)); card(`twk`, (p) => dTwinkle(p), [h[0] + 6 * ppu, h[1] - 44 * ppu], dN, 70 * tw, 70 * tw, { cw: 256, ch: 256 }); }
    // THE WHOOSH (129-150): fat lines rushing into the right nostril + the word + the hero leaf sucked in
    if (S.whoosh > 0.02) {
      span(`whoosh|${ph}|${q(S.whoosh, 10)}`, (p) => dWhooshLines(p, ph, S.whoosh), [nR[0] - 180 * ppu, nR[1] + 14 * ppu], [nR[0] - 3 * ppu, nR[1]], dN, 1024, 512, 24);
      word("whoosh", "WHOOSH!", [290, 1250], dN, pulse(f, 130, 3, 152, 4), ["#ffffff", "#bff0ff"], ["#ffffff", "#5ab8ff"], -0.1);
    }
    for (let i = 0; i < 2; i++) {
      const L = leafAt(i, f);
      if (L.on > 0.02) { const W: V3 = [STREET[0] + L.p[0], STREET[1] + L.p[1], STREET[2] + L.p[2]], d = depth(W), s = 0.07 * L.on; card(`leaf${i}`, (p) => dLeaf(p, 128, 128, 200, 0, i ? "#d8a028" : "#e88a2a", i), P(W), d, s / mpp(d), s / mpp(d), { cw: 256, ch: 256, rot: L.spin }); }
    }
    // THE WHEEZE (163-185): one thin squeaky line into the LEFT nostril (screen-right) + a small hand-lettered word
    if (S.wheeze > 0.02) {
      span(`wheeze|${ph}|${q(S.wheeze, 10)}`, (p) => dWheeze(p, ph, S.wheeze), [nL[0] + 150 * ppu, nL[1] + 22 * ppu], [nL[0] + 2 * ppu, nL[1]], dN, 512, 256, 20);
      const k = pulse(f, 165, 4, 187, 4);
      if (k > 0.01) card(`wz|${ph}|${q(k, 8)}`, (p) => dHandWord(p, "wheeze...", ph, "#e8f4ff"), safe([700, 1320], 700, 175), dN, 700 * (0.7 + 0.3 * k), 175 * (0.7 + 0.3 * k), { cw: 1024, ch: 256 });
    }
  }

  // ================= shots 3-5: NOSE HQ =================
  if (id >= 3 && id <= 5) {
    const H = hqAt(id, t);
    // the bellows' air puffs streaming into the tunnel (one per stroke of the WORKING side)
    for (const side of ["L", "R"] as const) {
      const w = side === "L" ? H.work : 1 - H.work;
      if (w < 0.05) continue;
      const age = (H.pump + 0.5) % 1, Bw = BELLOWS_AT(side), a = w * 0.85 * Math.min(1, age * 6) * (1 - age);
      puff(`bel${side}|${q(age, 16)}`, [Bw[0], Bw[1] + 0.5, Bw[2] - 0.5 - 0.7 * age], 0.32 + 0.4 * age, a, 3);   // (QA fix A#3) bigger
    }
    // the LEFT lounger hums (a note rising over his hammock, 30-frame loops, ends before the hop)
    if (f >= 192 && f < 280) {
      const u = ((f - 192) % 30) / 30, hd = headAt(id, t, "left"), W: V3 = [hd[0] + 0.12 + 0.08 * u, hd[1] + 0.25 + 0.3 * u, hd[2] + 0.08], d = depth(W), a = Math.min(1, u * 5) * (1 - u) * (1 - sm((f - 272) / 8));
      if (a > 0.02) card(`note|${ph}|${q(a, 8)}`, (p) => { p.g.globalAlpha = a; dNote(p, ph); }, P(W), d, 0.16 / mpp(d), 0.16 / mpp(d), { cw: 256, ch: 256 });
    }
    // the clock whirl ("every few hours", 246-276)
    const wk = pulse(f, 246, 5, 277, 6);
    if (wk > 0.02) { const W: V3 = [CLOCK_AT[0], CLOCK_AT[1], CLOCK_AT[2] + 0.08], d = depth(W), s = 2 * CLOCK_R * 1.28; card(`whirl|${q(((f - 246) * 0.35) % (Math.PI * 2), 8)}|${q(wk, 8)}`, (p) => { p.g.globalAlpha = wk; dWhirl(p, (f - 246) * 0.35); }, P(W), d, s / mpp(d), s / mpp(d)); }
    // the shift WHISTLE: steam + "TOOT!" above-right of the whistle (never over the clock or the boards)
    if (H.whistle > 0.02) {
      const Wp: V3 = [WHISTLE_AT[0], WHISTLE_AT[1] + 0.2, WHISTLE_AT[2] + 0.05], d = depth(Wp);
      card(`steam|${ph}|${q(H.whistle, 8)}`, (p) => fxSteam(p, H.whistle, ph * 2), P(Wp), d, 0.3 / mpp(d), 0.45 / mpp(d), { cw: 256, ch: 384, soft: true });
      const wp = P(WHISTLE_AT), cp = P(CLOCK_AT), cr = CLOCK_R / mpp(depth(CLOCK_AT));
      // (QA fix C#19) right of the whistle, under the lamp: clear of the NOSE SHIFT plate + the top caption band (224-309)
      word("toot", "TOOT!", [wp[0] + 200, wp[1] - 180], d - 0.1, H.whistle, ["#fff6a0", "#ffc830"], ["#ff6a3a", "#e0242a"], -0.12, 0.75);
    }
    // the swap: two curved arrows between the gates (286-300)
    const sw = pulse(f, 285, 4, 301, 5);
    if (sw > 0.02) { const W: V3 = [1000, 1.62, -2.6], d = depth(W); card(`swap|${ph}`, (p) => { p.g.globalAlpha = sw; dSwap(p, ph); }, P(W), d, 0.62 * sw / mpp(d), 0.31 * sw / mpp(d), { cw: 512, ch: 256 }); }
    // the pillows' boing lines (342-358)
    const bo = pulse(f, 342, 3, 360, 5);
    if (bo > 0.02) { const W: V3 = [1001.15, 1.15, -3.2], d = depth(W); card(`boing|${ph}|${q(bo, 8)}`, (p) => { p.g.globalAlpha = bo; dBoing(p, ph); }, P(W), d, 1.7 / mpp(d), 1.7 / mpp(d)); }
    // the napper's Zzz (372-402): three soft Z's rising, all gone before the hard cut
    if (H.zzz > 0.02) {
      const hd = headAt(id, t, "right");
      for (let i = 0; i < 3; i++) {
        const u = (f - 374 - i * 7) / 20;
        if (u <= 0 || u >= 1) continue;
        // (cam pass) they drift sideways toward the room's centre, UNDER the BREAK + ON SHIFT signs (never over their words)
        // (QA fix B#9/B#15) the C5right close: they rise toward the lens on the screen-left of his head, under the BREAK board, bigger
        const W: V3 = [hd[0] - 0.22 - 0.05 * u - 0.02 * i, hd[1] + 0.06 + 0.16 * u, hd[2] + 0.3 + 0.15 * u], d = depth(W), a = Math.min(1, u * 5) * (1 - u * u), s = (0.2 + 0.03 * i) * (0.6 + 0.4 * u);
        card(`z${i}|${q(a, 8)}`, (p) => { p.g.globalAlpha = a; dZ(p, i % 2); }, P(W), d, s / mpp(d), s / mpp(d), { cw: 256, ch: 256 });
      }
    }
  }

  // ================= shot 6: THE PEAK: the intake stream =================
  if (id === 6) {
    const M = memeAt(id, t), I = intakeAt(t), dI = depth(I) - 0.04, ic = P(I), R0 = 660;
    for (let i = 0; i < N_SUCK; i++) {
      const s = suckAt(i, f);
      if (s.on < 0.02) continue;
      // (QA fix B#12) born at the frame EDGES (right, bottom, left: 60..200 deg, screen y down), one ANTI-clockwise vortex in (the
      // paths sweep under the intake, never up past his eyes); big: ~8 % of the frame height at birth, ~6 % half-way, shrinking in
      const a0 = ((60 + (s.ang / (Math.PI * 2)) * 140) * Math.PI) / 180, th = a0 - 1.5 * s.u, r = R0 * 1.4 * (1 - s.u) ** 1.25;
      const c: XY = [ic[0] + Math.cos(th) * r, ic[1] + Math.sin(th) * r * 0.78], sz = 210 * (1 - s.u) ** 0.5 + 10, a = s.on;   // (squashed: clear of the caption)
      const flap = Math.floor(f / 2) % 2;
      const draw = (p: Pen) => {
        p.g.globalAlpha = a;
        if (s.kind === "butterfly") drawButterfly(p.g, 128, 128, 170, 0, flap ? 1 : 0.35, i);
        else if (s.kind === "leaf") dLeaf(p, 128, 128, 200, 0, i % 3 ? "#e88a2a" : "#7ac04a", i);
        else if (s.kind === "sock") dSock(p);
        else if (s.kind === "feather") dFeather(p);
        else if (s.kind === "hat") dHat(p);
        else dPaper(p);
      };
      card(`sk|${s.kind}|${i % 3}|${s.kind === "butterfly" ? flap : 0}|${q(a, 8)}`, draw, c, dI, sz, sz, { cw: 256, ch: 256, rot: s.kind === "butterfly" ? 0.3 * Math.sin(s.spin) : -s.spin });
    }
    void M;
  }

  // ================= shots 7-8: THE TURN + THE SMELL LAB =================
  if (id === 7 || id === 8) {
    const H = hqAt(id, t);
    // CLUNK! as the lever lands (483), above-right of it (never over the neon or a face) + an impact star at the contact
    const ck = pulse(f, 483, 2, 492, 4);
    if (ck > 0.01) {
      const hd = labLeverHandle(id, 484 / FPS), hp = P(hd), d = depth(hd) - 0.3;
      // up-right of the clock, in the gap between the (still unlit) neon above and the RIGHT board below: never over a label
      const cp = P(CLOCK_AT), cr = CLOCK_R / mpp(depth(CLOCK_AT));
      void cp; void cr;   // (QA fix C#18) anchored at the lever's landing (right of + under the contact), clear of the clock + the plates
      // (QA-B fix B9) on the switch plate's lower half, left of the landed blade (never over the foreman, a board or a face)
      const cw = P([HQ[0] + 0.0, 0.68, LABLEVER_AT[2] + 0.1]);
      word("clunk", "CLUNK!", [cw[0], cw[1]], depth(hd) - 1.2, ck, ["#ffffff", "#ffe08a"], ["#ffd23a", "#ff6a2a"], -0.06, 0.52);
      const v = clamp01((f - 483) / 8);
      if (v < 1) card(`imp|${q(v, 12)}`, (p) => dImpact(p, v, 4), [hp[0] + 55, hp[1] + 45], d, 190, 190);
    }
    // the neon's warm-up sparkles (486-494) at its two ends
    const ns = pulse(f, 486, 3, 496, 4);
    if (ns > 0.02) for (const sd of [-1, 1]) { const W: V3 = [NEON_AT[0] + sd * 1.02, NEON_AT[1] + 0.18 * sd, NEON_AT[2] + 0.1], d = depth(W), s = (0.26 + 0.06 * ((ph + (sd > 0 ? 1 : 0)) % 2)) * ns; card(`nsp|${ph}|${sd}`, (p) => dTwinkle(p, "#bff6ff"), P(W), d, s / mpp(d), s / mpp(d), { cw: 256, ch: 256 }); }
    // the scent: TWO different wisps from the ONE flower (lemon into the left taster's nose, pine into the right one's) + sniff lines
    const fl = P(FLOWER_AT), dF = depth(FLOWER_AT) - 0.05;
    for (const side of ["L", "R"] as const) {
      const hd = headAt(id, t, side === "L" ? "left" : "right"), nz = P([hd[0], hd[1] - 0.1, hd[2]]);   // (QA-B fix B4) the nostrils, under the goggles
      const wk = pulse(f, side === "L" ? 532 : 536, 6, side === "L" ? 560 : 564, 6), phs = (f % 24) / 24;
      if (wk > 0.02) span(`scent${side}|${q(phs, 24)}|${q(wk, 8)}`, (p) => dScent(p, side === "L" ? "lemon" : "pine", phs, wk), [fl[0], fl[1] + 10], [nz[0] + (side === "L" ? 36 : -36), nz[1] + 30], dF, 1024, 256, 20);
      const sn = side === "L" ? H.sniffL : H.sniffR;
      if (sn > 0.02) span(`sniff${side}|${ph}|${q(sn, 8)}`, (p) => { p.g.globalAlpha = sn; dSniff(p, ph * 0.5); }, [nz[0] + (side === "L" ? 150 : -150), nz[1] + 40], [nz[0] + (side === "L" ? 30 : -30), nz[1] + 10], dF, 512, 256, 30);
      // a "?" above each verdict board as they stare (578-600)
      const qk = pulse(f, 578, 5, 600, 6);
      if (qk > 0.02) { const hh = headAt(id, t, side === "L" ? "left" : "right"), W: V3 = [hh[0] + (side === "L" ? -0.27 : 0.27), hh[1] + 0.02, hh[2] + 0.05], d = depth(W), s = 0.2 * (0.7 + 0.3 * qk); card(`q${side}|${q(qk, 8)}`, (p) => { p.g.globalAlpha = qk; dQ(p, side === "L" ? 0 : 1); }, P(W), d, s / mpp(d), 1.5 * s / mpp(d), { cw: 256, ch: 384 }); }
    }
  }

  // ================= shot 9: THE BEDROOM =================
  if (id === 9) {
    const Bd = bedAt(id, t), hd = headAt(id, t);
    const fk = pulse(f, 626, 2, 638, 6);
    if (fk > 0.02) { const u = (f - 626) / 12, N = noseAt(id, t); for (const sd of [-1, 1]) puff(`flop${sd}`, [N[0] - 0.62 + sd * 0.24 + sd * 0.08 * u, N[1] - 0.17 + 0.03 * u, N[2] + 0.14], 0.12 + 0.07 * u, 0.6 * fk, 5 + sd); }   // (QA-B fix C5) along the mattress line under his body, off his chin
    const zk = pulse(f, 633, 3, 642, 3);
    if (zk > 0.02 && Bd.snug > 0.1) { const u = (f - 633) / 9, W: V3 = [hd[0] - 0.02, hd[1] + 0.18 + 0.05 * u, hd[2] + 0.06], d = depth(W); card(`bz|${q(zk, 8)}`, (p) => { p.g.globalAlpha = zk; dZ(p, 0); }, P(W), d, 0.08 / mpp(d), 0.08 / mpp(d), { cw: 256, ch: 256 }); }
  }

  // ================= shot 10: THE TILT =================
  if (id === 10) {
    const T = tiltAt(id, t);
    const sl = pulse(f, 656, 2, 670, 6);
    if (sl > 0.02) for (const [x, y] of [[0.35, 0.3], [-0.2, 4.25]] as XY[]) { const W: V3 = [TILT[0] + x, y, -2.5], d = depth(W); card(`slide|${ph}|${x}`, (p) => { p.g.globalAlpha = sl; dSlide(p, ph); }, P(W), d, 0.7 / mpp(d), 0.35 / mpp(d), { cw: 512, ch: 256 }); }
    // KA-CHUNK! at the OUT clock (682), above-right of it, never over "OUT" or a face
    const kc = pulse(f, 681, 2, 693, 5);
    if (kc > 0.01) { const sp = P(punchOutSlot); word("kachunk", "KA-CHUNK!", [sp[0] + 400, sp[1] - 150], depth(punchOutSlot) - 0.3, kc, ["#ffffff", "#ffe08a"], ["#5ae0d0", "#1a7a74"], -0.08); }
    // the bye: two twinkles by his waving hand
    const by = pulse(f, 690, 3, 700, 4);
    if (by > 0.02) { const hd = headAt(id, t, "left"); for (let i = 0; i < 2; i++) { const W: V3 = [hd[0] - 0.32 - 0.1 * i, hd[1] + 0.12 + 0.14 * i, hd[2] + 0.1], d = depth(W), s = 0.12 * by * (i ? 0.7 : 1); card(`bye${i}|${ph}`, (p) => dTwinkle(p), P(W), d, s / mpp(d), s / mpp(d), { cw: 256, ch: 256 }); } }
    // the top worker's shock lines (696-704)
    const sk = pulse(f, 696, 2, 706, 4);
    if (sk > 0.02) { const hd = headAt(id, t, "right"), d = depth(hd) - 0.05; card(`shock|${ph}`, (p) => { p.g.globalAlpha = sk; dShock(p, ph); }, P(hd), d, 0.7 / mpp(d), 0.7 / mpp(d)); }
    // the flung time card (712-716) into the IN clock + "CHUNK!" (716)
    if (f >= 712 && f < 716) {
      const u = (f - 711) / 5, A = flingFrom(), Bp = punchInSlot, W: V3 = [A[0] + (Bp[0] - A[0]) * u, A[1] + (Bp[1] - A[1]) * u + 0.25 * Math.sin(Math.PI * u), A[2] + (Bp[2] - A[2]) * u + 0.1], d = depth(W);
      card(`fling`, dCard, P(W), d, 0.2 / mpp(d), 0.2 / mpp(d), { cw: 256, ch: 256, rot: 0.4 * u });
    }
    const ic = pulse(f, 715, 2, 727, 5);
    if (ic > 0.01) word("chunk", "CHUNK!", [300, 700], depth(punchInSlot) - 0.9, ic, ["#ffffff", "#ffe08a"], ["#ffb04a", "#c85a1a"], -0.08);
    // the top bellows' puffs (from 717): the tipped RIGHT bellows still blows into its (now top) tunnel
    // (QA-B fix B11) opaque enough to read, IN FRONT of the top tunnel's mouth (drifting from the nozzle toward the mouth's centre)
    if (f >= 719) {
      const age = (T.pump + 0.5) % 1, a = 0.85 * Math.min(1, age * 6) * (1 - age) * Math.min(1, (f - 719) / 4), Hh = handleTilt(id, t);
      const M: V3 = [TILT[0] + 0.12, 5.7, -2.95], S0: V3 = [TILT[0] + 0.38, 5.58, -2.55]; void Hh;
      puff(`tb|${q(age, 16)}`, [S0[0] + (M[0] - S0[0]) * age, S0[1] + (M[1] - S0[1]) * age, S0[2] + (M[2] - S0[2]) * age], 0.16 + 0.22 * age, a, 7);
    }
  }

  // ================= shot 11: THE BUTTON =================
  if (id === 11) {
    const S = streetAt(id, t), N = noseAt(id, t), dN = depth(N) - 0.04, ppu = BEAN_U / mpp(dN), hd = P(headAt(id, t)), hr = B_A_NB * ppu;
    // the nose legs' dust (802-832): a little puff under the foot that lands, frame pairs
    if (false && f >= 802 && f < 834 && S.legs > 0.3) {   // (QA-B fix B7) dropped: it hid his mouth + read as a drip
      const nc = P(N), sd = S.jog ? -1 : 1, a = 0.7 * S.legs;
      card(`dust|${ph}`, (p) => fxPuff(p, a, 13 + ph), [nc[0] + sd * 14 * ppu, nc[1] + 52 * ppu], dN, 30 * ppu, 22 * ppu, { soft: true });   // (QA-B fix B7) at the sneaker soles on his lip
    }
    // "2 SHIFTS" (834-878): a card above his head (beside his raised V), scale-in, never over his face
    if (S.two > 0.02) {
      const k = S.two, ov = 1 + 0.06 * Math.sin(Math.PI * clamp01((f - 834) / 10)), w = 760 * (0.7 + 0.3 * k) * ov, h = w / 2;   // (QA-B fix B1) >= 6 %
      card(`two|${ph}`, (p) => { p.g.globalAlpha = k; dTwoShifts(p, ph); }, safe([Math.max(400, hd[0] - 40), hd[1] - 1.45 * hr - 170], 760, 380), dN, w, h, { cw: 1024, ch: 512 });
    }
    // THE FOLLOW BADGE (876-975): a generic pink pill above his raised finger, a scale-in then a slow gentle pulse (never a pop)
    if (S.badge > 0.01) {
      const k = S.badge, ov = 1 + 0.08 * Math.sin(Math.PI * clamp01((f - 878) / 8)), pl = f > 886 ? 1 + 0.025 * Math.sin(((f - 886) / 36) * Math.PI * 2) : 1;
      const w = 800 * (0.55 + 0.45 * sm(k)) * ov * pl, h = (w * 384) / 1024, sh = f >= 888 && f < 904 ? (f - 888) / 16 : 0;
      card(`follow|${q(sh, 16)}`, (p) => { p.g.globalAlpha = sm(k); dFollow(p, sh); }, safe([660, 392], 800, 300), dN - 0.02, w, h, { cw: 1024, ch: 384 });
    }
    // the wink sparkle (904-916) beside his winking eye (screen-right), off his face
    const wk = pulse(f, 904, 3, 917, 5);
    if (wk > 0.02) card(`wink|${ph}`, (p) => dTwinkle(p), [hd[0] + 1.12 * hr, hd[1] - 0.3 * hr], dN, 90 * wk, 90 * wk, { cw: 256, ch: 256 });
  }
  return out;
};
