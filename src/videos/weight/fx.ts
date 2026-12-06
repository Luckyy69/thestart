// OWNER: agent c (cast + fx). Every EFFECT card of "Breathe It Out" (unlit Canvas2D cards, camera-facing). Authored in SCREEN px
// (1080 x 1920) at a chosen depth (nostril's pattern: card / span / safe / word), so sizes read at phone size whatever the lens does.
// The drawings live in fx_wt.ts (+ the copied kits fx_nc / fx_draw). The list, per shot:
//  1-2  the YOU fingertip twinkle (0-8); THE MORNING BUBBLE (bedAt.bubble 9-66, beside his head screen-right, a tiny sunny morning, tiny
//       BEAN floating up off a tiny scale + a big UP-ARROW); the display's landing twinkle on 70.0 (95-101).
//  3    the count-down tick twinkles (136-152) + the landing twinkle on 69.5 (152); BEAN's shock lines (154-162); the runner's dust
//       puffs + speed lines (166-186); dust bunnies + a lost sock in the flashlight beam under the bed (191-213); the big "?" (204-234).
//  4-6  his soft BREATH PUFFS (sleepAt.exhale) curling out to screen-left over the duvet (never over his eyes); a slow Zzz (screen-right
//       of his head, clear of the top caption band); the alarm clock's spin whirl in the time-lapse (397-441); a splash on every plop
//       into THE JAR; "DING!" + a twinkle at the jar's 0.5 kg line (437-448).
//  7    the curtain SWISH arcs off his hands (466-477); sun twinkles on the window (470-487); "pat pat" marks on his tummy (488-495).
//  8-9  the hello twinkle (512-526); THE DRYER's HOT WIND (nozzle -> the blob's side, never its face); NOPE stamps (565-586 / 594-616)
//       above the blob, never over its face or tag; campfire sparks + smoke; the orange worker's "?"; THE POOF (640-658) + "POOF!";
//       bubbles behind the rising trios in the pipe; the CO2 board's twinkles (652-663).
//  10   THE PARADE (paradeAt) riding the blown stream out of his lips to screen-right + up and off the frame: blobs MORPH into waving CO2
//       trios with a sparkle (emptying, never faded, at the hard cut 751).
//  11   pant puffs with tiny trios (sideways, gone by 846); speed streaks under the banner trios; the STOP "!" star + "BONK!" (846-857);
//       THE FOLLOW BADGE (852-950, top-centre/right, clear of the watermark + the banner); the wink twinkle (881-893).
// RULES: no pops (scale / fade in + out), pure functions of (id, t), two-drawing alternations on frame PAIRS, every card GONE before its
// shot's hard cut / the iris, inside the frame, out of the watermark corner (top-left) + the caption band (capY = Weight.tsx CAP_Y).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, SHOTS, N_DROPS, N_PARADE, N_TRIOS, bedAt, scaleAt, runnerAt, sleepAt, dropAt, turnAt, labAt, trioAt, memeAt, paradeAt, gymAt,
  smooth, clamp01, BED, SEARCH_L, WINDOW_L, WINDOW_W, WINDOW_H, JAR_L, JAR_H, JAR_R, BLOB_H,
} from "./story";
import { headAt, mouthAt, handAt, blobAt, tummyAt, runnerPos, trioPos, bannerTrioPos, matchAt } from "./cast";
import { DISPLAY_TOP, STOPBTN_AT, JAR_MOUTH, FIRE_AT, CO2SIGN_AT } from "./body";
import { ALARM_AT } from "./props";
import { fxPuff, fxSmoke, fxDustRing } from "./fx_draw";
import { dTwinkle, dZ, dQ, dShock, dSlide, dSock, dWhirl, dBurstWord } from "./fx_nc";
import { dMorningBubble, dNope, dWind, dSwish, dDustBunny, dSplash, dPat, dBang, dSparks, dBubbles, dStream, dFollowBig, dParade, dBreathPuff, dPantPuff, dMatch } from "./fx_wt";
import { camB, CamB, ndc, fromNdc, visH, px } from "./fx_cam";

type XY = [number, number];
const sm = smooth;
const q = (v: number, n: number) => Math.round(v * n) / n;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the caption band centre (fraction of the frame height) per frame (Weight.tsx CAP_Y) */
const capY = (f: number) => (f < 76 ? 0.86 : f < 235 ? 0.9 : f < 272 ? 0.2 : f < 464 ? 0.152 : f < 509 ? 0.88 : f < 628 ? 0.9 : f < 689 ? 0.2 : f < 751 ? 0.88 : 0.93);
/** a pulse 0..1: up over [a, a + up], held, down over [b - dn, b] */
const pulse = (f: number, a: number, up: number, b: number, dn: number) => (f < a || f >= b ? 0 : Math.min(1, sm((f - a) / up), sm((b - f) / dn)));

export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), s0 = SHOTS[id - 1], B: CamB = camB(id, Math.max(s0.a, Math.min(s0.b - 1, f))), ph = Math.floor(f / 2) % 2;
  const mpp = (d: number) => visH(B, d) / 1920;
  const depth = (W: V3) => Math.max(0.7, ndc(B, W)[2]);
  const P = (W: V3): XY => px(B, W);
  /** a card centred on screen px c at depth d, sized in px (w, h) */
  const card = (key: string, draw: (p: Pen) => void, c: XY, d: number, w: number, h: number, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 2 || h < 2) return;
    d = Math.max(0.7, d);
    const W = fromNdc(B, c[0] / 540 - 1, 1 - c[1] / 960, d), k = mpp(d);
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: W[0], y: W[1], z: W[2], w: w * k, h: h * k, rot: o.rot, soft: o.soft });
  };
  /** a card spanning screen A (canvas left end + pad) -> T (canvas right end - pad) */
  const span = (key: string, draw: (p: Pen) => void, A: XY, T: XY, d: number, cw: number, ch: number, pad: number, o: { soft?: boolean } = {}) => {
    const L = Math.hypot(T[0] - A[0], T[1] - A[1]); if (L < 4) return;
    const w = (L * cw) / (cw - 2 * pad), rot = -Math.atan2(T[1] - A[1], T[0] - A[0]);
    card(key, draw, [(A[0] + T[0]) / 2, (A[1] + T[1]) / 2], d, w, (w * ch) / cw, { cw, ch, rot, soft: o.soft });
  };
  /** keep a px rect inside the frame, out of the watermark corner + the caption band */
  const safe = (c: XY, w: number, h: number): XY => {
    let [x, y] = c;
    x = Math.max(w / 2 + 12, Math.min(1068 - w / 2, x)); y = Math.max(h / 2 + 24, Math.min(1896 - h / 2, y));
    const cy = capY(f) * 1920, b0 = cy - 115, b1 = cy + 115;
    if (y + h / 2 > b0 && y - h / 2 < b1) y = y < cy ? b0 - h / 2 : b1 + h / 2;
    if (x - w / 2 < 440 && y - h / 2 < 235 && y + h / 2 > 130) y = 235 + h / 2;
    return [x, y];
  };
  /** a sound word on a burst (1024 x 512): letters >= 6 % of the frame height at sc = 1 */
  const word = (key: string, w: string, c: XY, d: number, k: number, burst: [string, string], txt: [string, string], tilt = -0.08, sc = 1) => {
    if (k <= 0.01) return;
    const h = 300 * sc * (0.6 + 0.4 * sm(k)), W = 2 * h;
    card(`w|${key}|${w}|${ph}|${q(k, 8)}`, (p) => { p.g.globalAlpha = Math.min(1, k * 1.6); dBurstWord(p, w, ph, burst, txt, tilt); }, safe(c, 600 * sc, 300 * sc), d, W, h, { cw: 1024, ch: 512 });
  };
  const twinkle = (key: string, c: XY, d: number, s: number, col = "#fff6a0") => { if (s > 2) card(`tw|${key}|${ph}|${col}`, (p) => dTwinkle(p, col), c, d, s, s, { cw: 256, ch: 256, rot: ph ? 0.2 : 0 }); };

  // ================= shots 1-2: BEDTIME =================
  if (id === 1 || id === 2) {
    const Bd = bedAt(id, t), H = headAt(id, t), dH = depth(H) - 0.05, hp = P(H), ppm = 1 / mpp(dH);
    // the YOU fingertip twinkle (0-8)
    const tw = pulse(f, 0, 2, 9, 4);
    if (tw > 0.01) { const hd = P(handAt(id, t)); twinkle("you", [hd[0] + 30, hd[1] - 40], dH, 120 * tw); }
    // THE MORNING BUBBLE: beside his head, screen-right (the trailing puffs at its bottom-left point at his head)
    if (Bd.bubble > 0.01) {
      const k = Bd.bubble, s = 560 * (0.55 + 0.45 * sm(k)), bob = 0.5 + 0.5 * Math.sin(f * 0.18);
      const c = safe([hp[0] + 0.3 * ppm + s * 0.42, hp[1] - 0.2 * ppm - s * 0.42], s, s);
      card(`bub|${q(bob, 12)}|${ph}|${q(k, 10)}`, (p) => { p.g.globalAlpha = Math.min(1, k * 1.4); dMorningBubble(p, bob, ph); }, c, dH, s, s, { cw: 1024, ch: 1024 });
    }
    // the display's landing twinkle on 70.0
    const S = scaleAt(id, t);
    if (S.land > 0.02) { const dp = P(DISPLAY_TOP), dD = depth(DISPLAY_TOP) - 0.05; twinkle("land", [dp[0] - 0.16 / mpp(dD), dp[1] - 20], dD, 150 * S.land, "#ffd27a"); }
  }

  // ================= shot 3: TOMORROW =================
  if (id === 3) {
    const Bd = bedAt(id, t), S = scaleAt(id, t), R = runnerAt(id, t);
    const dp = P(DISPLAY_TOP), dD = depth(DISPLAY_TOP) - 0.05, ppD = 1 / mpp(dD);
    // the count-down tick twinkles (one per tick, 3 frames each) + the landing twinkle
    if (f >= 140 && f < 152) { const u = ((f - 140) % 3) / 3; twinkle(`tick${Math.floor((f - 140) / 3) % 2}`, [dp[0] + 0.28 * ppD, dp[1] + 0.04 * ppD], dD, 110 * Math.sin(Math.PI * Math.min(0.9, u + 0.34))); }
    if (S.land > 0.02) twinkle("land3", [dp[0] - 0.3 * ppD, dp[1] - 6], dD, 150 * S.land, "#ffd27a");
    // shock lines round his head at the eye-pop (154-162)
    const H = headAt(id, t), hp = P(H), dH = depth(H) - 0.06, ppH = 1 / mpp(dH), pk = pulse(f, 154, 2, 163, 3);
    if (pk > 0.01) card(`shock|${ph}|${q(pk, 8)}`, (p) => { p.g.globalAlpha = pk; dShock(p, ph); }, [hp[0], hp[1] - 0.03 * ppH], dH, 0.62 * ppH * (0.8 + 0.2 * pk), 0.62 * ppH * (0.8 + 0.2 * pk));
    // the runner's dust puffs + speed lines as it dashes off (166-186)
    // (QA fix A3) only once it is DOWN on the rug (after the drop beside the column): never over the display face
    if (R.on && R.run > 0.32 && R.run < 1) {
      const rp = runnerPos(id, t), rc = P(rp), dR = depth(rp) - 0.02, ppR = 1 / mpp(dR), kk = 1 - sm((f - 182) / 4);
      card(`slide|${ph}|${q(kk, 8)}`, (p) => { p.g.globalAlpha = kk; dSlide(p, ph); }, [rc[0] - 0.24 * ppR, rc[1] - 0.02 * ppR], dR + 0.03, 0.34 * ppR, 0.17 * ppR, { cw: 512, ch: 256 });
      for (let j = 0; j < 3; j++) {
        const age = ((f - 166 + j * 3) % 9) / 9, a = 0.85 * (1 - age) * Math.min(1, age * 5) * kk;
        if (a > 0.02) card(`dust${j}|${q(age, 9)}|${q(a, 10)}`, (p) => fxPuff(p, a, 4 + j, "#efe2cc", "#fff6e8"), [rc[0] - (0.12 + 0.25 * age) * ppR, rc[1] + (0.1 - 0.04 * age) * ppR], dR + 0.04, (0.08 + 0.1 * age) * ppR, (0.08 + 0.1 * age) * ppR, { soft: true });
      }
    }
    // dust bunnies + a lost sock in the flashlight beam under the bed's foot (191-213)
    const pk2 = pulse(f, 191, 5, 213, 5);
    if (pk2 > 0.01) {
      // (QA fix A5) UNDER the bed, in the flashlight's spot (lightfx: the beam lands at x 0.25 +- 0.3, z BED_C - 0.2 ... the gap's front)
      const D1 = at(BED, -0.05, 0.07, -1.48), D2 = at(BED, 0.32, 0.07, -1.55), Sk = at(BED, 0.15, 0.05, -1.44);
      const bl = Math.floor(f / 10) % 3 === 0 ? 1 : 0;
      for (const [k, W, s] of [["db1", D1, 0.2], ["db2", D2, 0.16]] as const) { const d = depth(W), pp = 1 / mpp(d), sz = s * pp * pk2; card(`${k}|${bl}|${q(pk2, 8)}`, (p) => dDustBunny(p, bl), P(W), d, sz, sz, { cw: 256, ch: 256 }); }
      const d = depth(Sk), pp = 1 / mpp(d); card(`sock|${q(pk2, 8)}`, dSock, P(Sk), d, 0.2 * pp * pk2, 0.2 * pp * pk2, { cw: 256, ch: 256, rot: 0.3 });
    }
    // the big "?" over his head (204-234): >= 6 % (a 300 px card), clear of the watermark + the frame edge
    if (Bd.q > 0.01) { const s = 300 * (0.6 + 0.4 * sm(Bd.q)); card(`q|${ph}|${q(Bd.q, 8)}`, (p) => { p.g.globalAlpha = Math.min(1, Bd.q * 1.5); dQ(p, ph); }, safe([hp[0] + 0.12 * ppH, hp[1] - 0.36 * ppH], 220, 330), dH, s * 0.67, s, { cw: 256, ch: 384 }); }
  }

  // ================= shots 4-6: THE SLEEP =================
  if (id >= 4 && id <= 6) {
    const S = sleepAt(id, t), M = mouthAt(id, t), mp = P(M), dM = depth(M) - 0.05, ppM = 1 / mpp(dM), H = headAt(id, t), hp = P(H);
    // the breath PUFF on each exhale: a pale curl out of his mouth to screen-left + down (over the duvet, never over his eyes)
    if (S.breath >= 0.5) {
      const u = (S.breath - 0.5) * 2, a = Math.min(1, u * 4) * (1 - sm((u - 0.55) / 0.45)) * (1 - sm((f - 458) / 5)), sz = (0.12 + 0.12 * u) * ppM;
      if (a > 0.02) card(`breath|${q(u, 16)}|${q(a, 10)}`, (p) => dBreathPuff(p, a, 3), [mp[0] - (0.13 + 0.16 * u) * ppM, mp[1] + (0.04 + 0.02 * u) * ppM], dM, sz, sz, { soft: true });
    }
    // a slow Zzz: screen-right of his head, rising (paused through the time-lapse)
    for (let j = 0; j < 2; j++) {
      const u = ((((f - 236 + j * 24) % 48) + 48) % 48) / 48, gate = (1 - pulse(f, 390, 5, 448, 5)) * (1 - sm((f - 452) / 6)) * Math.min(1, (f - 235) / 6);
      const a = Math.min(1, u * 5) * (1 - sm((u - 0.6) / 0.4)) * gate, s = 110 + 70 * u;
      if (a > 0.02) card(`z${j}|${q(u, 12)}|${q(a, 10)}`, (p) => { p.g.globalAlpha = a; dZ(p, u); }, safe([hp[0] + 0.2 * ppM + 0.1 * ppM * u, hp[1] - 0.12 * ppM - 0.22 * ppM * u], s, s), dM, s, s, { cw: 256, ch: 256 });
    }
    // the alarm clock's spin whirl through the time-lapse
    const wk = pulse(f, 397, 5, 441, 5);
    if (wk > 0.01) { const d = depth(ALARM_AT) - 0.04, s = 0.24 / mpp(d), ang = (f - 397) * 0.5; card(`whirl|${q(ang % (Math.PI * 2), 8)}|${q(wk, 8)}`, (p) => { p.g.globalAlpha = wk; dWhirl(p, ang); }, P(ALARM_AT), d, s, s); }
    // a little splash on every plop into the jar
    const jm = P(JAR_MOUTH), dJ = depth(JAR_MOUTH) - 0.04, ppJ = 1 / mpp(dJ);
    let best = 99;
    for (let i = 0; i < N_DROPS; i++) { if (dropAt(i, f).u < 1) continue; for (let k = 1; k <= 8; k++) if (dropAt(i, f - k).u < 1) { best = Math.min(best, k - 1); break; } }
    if (best < 8 && f < 458) { const v = best / 8; card(`splash|${best}`, (p) => dSplash(p, v), [jm[0], jm[1] - 0.06 * ppJ], dJ, 0.26 * ppJ, 0.26 * ppJ, { cw: 256, ch: 256 }); }
    // DING! + a twinkle at the jar's 0.5 kg line (437-448)
    const dg = pulse(f, 437, 2, 448, 4);
    if (dg > 0.01) {
      const L = at(BED, JAR_L[0] + JAR_R * 0.9, JAR_H * 0.82, JAR_L[2] + JAR_R), lp = P(L);
      twinkle("ding", lp, dJ - 0.02, 150 * dg, "#bff0ff");
      word("ding", "DING!", [lp[0] - 170, lp[1] - 400], dJ - 0.05, dg, ["#ffffff", "#bff0ff"], ["#5ab8ff", "#2a6ad8"], -0.08, 0.8);
    }
  }

  // ================= shot 7: THE TURN =================
  if (id === 7) {
    const T = turnAt(id, t);
    // SWISH arcs trailing each hand as he flings the curtains (466-477): the two curtain edges = his two hands
    const sw = pulse(f, 466, 2, 477, 4);
    if (sw > 0.01) for (const side of [-1, 1] as const) {
      const hw = handAt(id, t), W = side < 0 ? hw : ([2 * (BED[0] + WINDOW_L[0]) - hw[0], hw[1], hw[2]] as V3);
      const hp = P(W), d = depth(W) - 0.08, pp = 1 / mpp(d), L = 0.42 * pp;
      span(`swish${side}|${q(sw, 8)}`, (p) => { if (side < 0) { p.g.translate(512, 0); p.g.scale(-1, 1); } dSwish(p, sw); }, side > 0 ? [hp[0] - L, hp[1] + 0.05 * pp] : [hp[0], hp[1]], side > 0 ? [hp[0], hp[1]] : [hp[0] + L, hp[1] + 0.05 * pp], d, 512, 256, 20);
    }
    // sun twinkles on the window panes (470-487)
    const su = pulse(f, 470, 3, 487, 5);
    if (su > 0.01) {
      const pts: V3[] = [at(BED, WINDOW_L[0] - WINDOW_W * 0.36, WINDOW_L[1] + WINDOW_H * 0.34, WINDOW_L[2] + 0.05), at(BED, WINDOW_L[0] + WINDOW_W * 0.4, WINDOW_L[1] + WINDOW_H * 0.22, WINDOW_L[2] + 0.05)];
      pts.forEach((W, j) => { const d = depth(W) - 0.05, s = (j ? 120 : 160) * su * (0.85 + 0.15 * ((ph + j) % 2)); twinkle(`sun${j}`, P(W), d, s); });
    }
    // pat pat marks on his tummy (488-495)
    const pt = pulse(f, 488, 2, 495, 2);
    if (pt > 0.01) { const Tm = tummyAt(id, t), tp = P(Tm), d = depth(Tm) - 0.1, pp = 1 / mpp(d); for (const sd of [-1, 1]) card(`pat${sd}|${T.pat}|${q(pt, 8)}`, (p) => { p.g.globalAlpha = pt; if (sd > 0) { p.g.translate(256, 0); p.g.scale(-1, 1); } dPat(p, T.pat); }, [tp[0] + sd * 0.3 * pp, tp[1] - 0.08 * pp], d, 0.24 * pp, 0.24 * pp, { cw: 256, ch: 256 }); }
  }

  // ================= shots 8-9: THE FAT LAB =================
  if (id === 8 || id === 9) {
    const L = labAt(id, t), Bb = blobAt(id, t), bc = at(Bb, 0, BLOB_H * 0.42, 0.05), bp = P(bc), dB = depth(bc) - 0.1, ppB = 1 / mpp(dB);
    const bTop = P(at(Bb, 0, BLOB_H * 1.0, 0))[1];
    // the hello twinkle beside its waving arm (512-526)
    if (L.hello > 0.01) twinkle("hello", [bp[0] + 0.42 * ppB, bp[1] - 0.42 * ppB], dB, 150 * L.hello);
    // THE HAIR DRYER's HOT WIND: from the nozzle to the blob's screen-left side (never its face)
    if (L.dryer > 0.02 && f < 582) {
      const N = handAt(id, t, "teal"), nz = P(N), dN = depth(N) - 0.05, T: XY = [bp[0] - 0.3 * ppB, bp[1] + 0.06 * ppB];
      span(`wind|${q(L.blast, 12)}|${q(L.dryer, 8)}`, (p) => dWind(p, L.blast, L.dryer), nz, T, Math.min(dN, dB), 1024, 512, 20);
    }
    // NOPE stamps: above the blob (#1 a little screen-left, #2 a little screen-right), never over its face or tag
    const stamp = (key: string, k: number, a0: number, cx: number) => {
      if (k <= 0.01) return;
      const v = clamp01((f - a0) / 6), w = 720 * (1.25 - 0.25 * sm(v * 1.5)), h = w / 2;
      card(`nope|${key}|${q(v, 6)}|${q(k, 8)}`, (p) => { p.g.globalAlpha = Math.min(1, k * 1.5); dNope(p, v); }, safe([cx, bTop - 210], 720, 360), dB - 0.2, w, h, { cw: 1024, ch: 512 });
    };
    stamp("1", L.nope1, 565, bp[0] - 60); stamp("2", L.nope2, 594, bp[0] + 60);
    // (QA-B fix A2) THE MATCH: from the orange worker's fist to the campfire (it lights the fire on the tray), out + lowered, then gone
    const Mt = matchAt(id, t);
    if (Mt.k > 0.01 && f < 616) {
      const a0 = P(Mt.A), t0 = P(Mt.T), d = Math.min(depth(Mt.A), depth(Mt.T)) - 0.4;   // in front of the table's front edge
      span(`match|${ph}|${q(Mt.lit, 8)}|${q(Mt.k, 8)}`, (p) => { p.g.globalAlpha = Math.min(1, Mt.k * 1.3); dMatch(p, Mt.lit, ph); }, a0, t0, d, 1024, 512, 20);
    }
    // campfire sparks + a smoke curl (582-616)
    if (L.fire > 0.02) {
      const fp = P(FIRE_AT), dF = depth(FIRE_AT) - 0.04, pp = 1 / mpp(dF), sp = (f * 0.12) % 6.283;
      card(`sparks|${ph}|${q(L.fire, 8)}`, (p) => dSparks(p, ph, L.fire), [fp[0], fp[1] - 0.3 * pp], dF, 0.24 * pp, 0.36 * pp, { cw: 256, ch: 384 });
      card(`smoke|${q(sp, 10)}|${q(L.fire, 8)}`, (p) => fxSmoke(p, 0.6 * L.fire, sp), [fp[0] + 0.12 * pp, fp[1] - 0.62 * pp], dF + 0.02, 0.2 * pp, 0.3 * pp, { cw: 256, ch: 384, soft: true });
    }
    // (QA-B fix B8) a delighted sparkle by the blob's head while it roasts the marshmallow (590-614)
    const yum = pulse(f, 590, 4, 614, 4);
    if (yum > 0.01) twinkle("yum", [bp[0] - 0.3 * ppB, bp[1] - 0.52 * ppB], dB, 140 * yum * (ph ? 1 : 0.85));
    // the orange worker's baffled "?" (600-621)
    const oq = pulse(f, 600, 4, 621, 5);
    if (oq > 0.01) { const Ho = headAt(id, t, "orange"), ho = P(Ho), d = depth(Ho) - 0.08, pp = 1 / mpp(d), s = 260 * (0.7 + 0.3 * sm(oq)); card(`oq|${ph}|${q(oq, 8)}`, (p) => { p.g.globalAlpha = oq; dQ(p, ph); }, safe([ho[0] + 0.12 * pp, ho[1] - 0.42 * pp], 180, 270), d, s * 0.67, s, { cw: 256, ch: 384 }); }
    // THE POOF (640-658): a big soft cloud + "POOF!"
    if (f >= 640 && f < 658) {
      const u = (f - 640) / 18, a = Math.min(1, u * 8) * (1 - sm((u - 0.4) / 0.6)), s = (0.85 + 0.5 * sm(u * 2)) * ppB;
      card(`poof|${q(u, 18)}`, (p) => fxPuff(p, a, 7, "#fff8f0", "#ffeedd"), [bp[0], bp[1] - 0.05 * ppB], dB - 0.05, s, s * 0.9, { soft: true });
      card(`poofring|${q(u, 18)}`, (p) => fxDustRing(p, a * 0.9, 9), [bp[0], bp[1] - 0.05 * ppB], dB - 0.04, s * 1.15, s * 1.0, { soft: true });
      word("poof", "POOF!", [bp[0] + 40, bTop - 230], dB - 0.25, pulse(f, 640, 2, 652, 4), ["#fff8e0", "#ffd8f0"], ["#ff7ab0", "#d83a8a"], -0.1);
    }
    // little bubbles trailing the trios rising in the pipe
    for (let i = 0; i < N_TRIOS; i++) {
      const Tr = trioAt(i, f); if (Tr.water || Tr.on < 0.02 || Tr.u < 0.47 || Tr.u >= 1) continue;
      const W = trioPos(i, f), d = depth(W) + 0.01, pp = 1 / mpp(d), a = sm((Tr.u - 0.47) / 0.06) * (1 - sm((f - 682) / 6)), c = P(W), bph = f * 0.2 + i;
      if (a > 0.02) card(`bbl${i}|${q(bph % 6.283, 8)}|${q(a, 8)}`, (p) => { p.g.globalAlpha = a; dBubbles(p, bph); }, [c[0], c[1] + 0.3 * pp], d, 0.12 * pp, 0.24 * pp, { cw: 256, ch: 512 });
    }
    // the CO2 board's twinkles as it lights (652-663)
    const co = pulse(f, 652, 3, 663, 5);
    if (co > 0.01) { const d = depth(CO2SIGN_AT) - 0.05, pp = 1 / mpp(d), cp = P(CO2SIGN_AT); twinkle("co2a", [cp[0] + 0.3 * pp, cp[1] - 0.12 * pp], d, 150 * co); twinkle("co2b", [cp[0] - 0.28 * pp, cp[1] + 0.1 * pp], d, 100 * co); }
  }

  // ================= shot 10: THE PEAK (THE PARADE) =================
  if (id === 10) {
    const Mm = memeAt(id, t), M = mouthAt(id, t), mp = P(M), dM = depth(M) - 0.06;
    // (meme QA) the stream's path (1080 x 1920 px): out of the centred "O" lips, ACROSS the screen-right cheek, a climb up BESIDE his
    // head (clear of the eyes), the blob -> trio morph above-right of his hair, then a drift up + out through the TOP edge (fully off)
    const K: XY[] = [[mp[0] + 30, mp[1] + 6], [Math.max(mp[0] + 330, 820), mp[1] + 10], [870, mp[1] - 220], [860, 640], [800, 330], [760, -320]];
    const path = (u: number, lane: number): XY => {
      const x = clamp01(u) * (K.length - 1), i = Math.min(K.length - 2, Math.floor(x)), v = x - i;
      const p0 = K[Math.max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[Math.min(K.length - 1, i + 2)];
      const cr = (a0: number, a1: number, a2: number, a3: number) => 0.5 * (2 * a1 + (a2 - a0) * v + (2 * a0 - 5 * a1 + 4 * a2 - a3) * v * v + (3 * a1 - a0 - 3 * a2 + a3) * v * v * v);
      const w = Math.sin(Math.PI * clamp01(u));
      return [cr(p0[0], p1[0], p2[0], p3[0]) + 40 * lane * w, cr(p0[1], p1[1], p2[1], p3[1]) - 50 * lane * w];
    };
    if (Mm.blow > 0.01) {
      const ph2 = (f % 20) / 20;
      span(`stream|${q(ph2, 20)}|${q(Mm.blow, 8)}`, (p) => dStream(p, ph2, Mm.blow), [mp[0] + 10, mp[1]], path(0.24, 0), dM + 0.02, 1024, 512, 20, { soft: true });
    }
    for (let i = 0; i < N_PARADE; i++) {
      const Pa = paradeAt(i, f); if (Pa.on <= 0.01) continue;
      // BIG: the blob ~150 px tall (~8 % of the frame), the trio ~270 px wide (morph shrinks the drawing inside the card)
      const c = path(Pa.u, Pa.lane), s = (150 + 350 * sm(Pa.u * 4)) * (0.6 + 0.4 * Pa.on);
      card(`par${i}|${q(Pa.morph, 12)}|${Pa.wave}|${ph}`, (p) => dParade(p, Pa.morph, Pa.wave, ph), c, dM - 0.01 * (i % 3), s, s, { rot: 0.1 * Pa.lane });
    }
  }

  // ================= shot 11: THE BUTTON (the gym) =================
  if (id === 11) {
    const G = gymAt(id, t), M = mouthAt(id, t), mp = P(M), dM = depth(M) - 0.06, ppM = 1 / mpp(dM);
    // a pant puff (with a tiny CO2 trio) every 16 frames, sideways off his face (screen-right), all gone by 846
    for (let j = 0; j < 2; j++) {
      const born = 751 + 16 * (Math.floor((f - 751) / 16) - j) + 2, age = f - born;
      if (born < 751 || age < 0 || age >= 14 || born + 14 > 846 || (born >= 788 && born < 812)) continue;
      // (QA-B fix C21) 1.6x bigger + more opaque (the trio inside reads), pushed further out sideways so his face stays clear
      const u = age / 14, a = Math.min(1, u * 5) * (1 - sm((u - 0.55) / 0.45)), s = (0.26 + 0.16 * u) * ppM;
      card(`pant|${q(u, 14)}|${ph}|${born % 3}`, (p) => dPantPuff(p, a, 5 + (born % 3), ph), [mp[0] + (0.3 + 0.26 * u) * ppM, mp[1] - (0.04 + 0.12 * u) * ppM], dM, s, s, { soft: true });
    }
    // speed streaks under the two banner trios as they zoom up (793-806) and float away (837-851)
    for (const side of [-1, 1] as const) {
      const Bt = bannerTrioPos(side, f), k = Math.max(pulse(f, 793, 2, 806, 3), pulse(f, 837, 2, 851, 2)) * Bt.on;
      if (k > 0.02) { const d = depth(Bt.P) + 0.02, pp = 1 / mpp(d), c = P(Bt.P); card(`spd${side}|${ph}|${q(k, 8)}`, (p) => { p.g.globalAlpha = k; p.g.translate(256, 256); p.g.rotate(Math.PI / 2); p.g.translate(-256, -128); dSlide(p, ph); }, [c[0], c[1] + 0.32 * pp], d, 0.3 * pp, 0.3 * pp); }
    }
    // the STOP slap: a "!" star + "BONK!" (846-857)
    const st = pulse(f, 846, 2, 857, 4);
    if (st > 0.01) {
      const sp = P(STOPBTN_AT), d = depth(STOPBTN_AT) - 0.08, pp = 1 / mpp(d), v = clamp01((f - 846) / 10);
      // (QA-B fix A5) the "!" star pops out ABOVE the button (over the console screen: his slapping hand + the button stay seen);
      // "BONK!" sits BELOW-right of the button, clear of his face
      card(`bang|${q(v, 10)}|${q(st, 8)}`, (p) => { p.g.globalAlpha = st; dBang(p, v); }, [sp[0] + 0.12 * pp, sp[1] - 0.3 * pp], d, 0.26 * pp, 0.26 * pp);
      word("bonk", "BONK!", [sp[0] + 0.12 * pp, sp[1] + 0.42 * pp], d - 0.05, st, ["#fff6a0", "#ffc830"], ["#ff3a3a", "#c8102a"], 0.08, 0.6);
    }
    // THE FOLLOW BADGE (852-950): top-centre/right, clear of the watermark corner; scale-in then a slow gentle pulse + a shine
    if (G.badge > 0.01) {
      const H = headAt(id, t), dH = depth(H) - 0.15, k = sm(G.badge), puls = 1 + 0.025 * Math.sin(((f - 860) / 30) * Math.PI * 2) * sm((f - 860) / 10);
      const w = 740 * (0.7 + 0.3 * k) * puls, h = (w * 320) / 1024, shine = f >= 864 && f < 884 ? (f - 864) / 20 : f >= 914 && f < 934 ? (f - 914) / 20 : 0;
      card(`follow|${q(shine, 20)}|${q(k * puls, 60)}`, (p) => { p.g.globalAlpha = Math.min(1, G.badge * 1.5); dFollowBig(p, shine); }, [640, 370], dH, w, h, { cw: 1024, ch: 320 });
    }
    // the wink twinkle (881-893), beside his winking eye (outside the face)
    const wk = pulse(f, 881, 3, 893, 4);
    if (wk > 0.01) { const H = headAt(id, t), hp = P(H), d = depth(H) - 0.1, pp = 1 / mpp(d); twinkle("wink", [hp[0] + 0.21 * pp, hp[1] - 0.1 * pp], d, 120 * wk); }
  }
  return out;
};
