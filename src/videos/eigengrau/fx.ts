// OWNER: agent c (cast + fx). Every EFFECT card for "Own Grey" (camera-facing Canvas2D cards; flat=true lies on the ground), pure
// functions of (id, t). Technique: swallow's FINAL fx.ts + fx_draw (glow, starPts, puffPts, letter: chunky hand-lettered SFX words with ink
// + a pop), fx_pop (dPoof), fx_cam (camB / ndc / visH: size SFX by their on-screen height), fx_port (drawIris: BEAN's eye for the optional
// EYEPORT card). Copy under fx_eg*.ts. Every SFX word spelled right, >= 6 % of the frame height on its key frame, BESIDE (never over) a
// face, never in the watermark corner (top-left), never a strobe (two-drawing pairs at most), every pop eased (0 -> 1.12 -> 1). THE FX:
//   THE BEDROOM:
//     THE FIZZ (frame 0 + THE LOOP; hookAt.fizz / endAt.fizz, story fizzPh period 16): tiny grey-white eigengrau SPARKLES + fizz dots
//       puffing out from the gaps between his clamped fingers (4-6 little 4-point stars drifting up + out, fading), like a shaken soda:
//       BRIGHT enough to read at phone size against the dusk; identical at 1168 and 0. Never over his grin.
//     THE HOURGLASS (hookAt.glass / sand, 158-200): a small cartoon hourglass (wooden caps, glass bulbs, sand running: top drains, bottom
//       fills, a thin falling stream: continuous, never a strobe) BESIDE HIS HEAD screen-left (>= 8 % of the frame height; never on his
//       face, hands or belly; clear of the slate band above + the caption band below); a soft "ding" sparkle when empty (194), pops out.
//     the stamp's DUST PUFF + "THUNK" ticks round the GREY swatch (hookAt.stampHit 205-212); a small "?" curl over his head when he peeks?
//       NO: the peek reads on its own (no fx 160-197 except the hourglass + the fizz: THE PAUSE is CALM).
//     THE TURN: a "WHOOSH" swoosh along the curtain edges (746-752, beside, never over BEAN), the squint "glare" star by the window (752-760).
//     THE SHIRT: "BLACKER!" (turnAt.blacker 915-922: a chalk-white arrow + chunky word stamped beside the tee, pointing AT it, >= 6 %; a
//       tick of impact lines on blackerHit), never over the tee itself or his face; a tiny "?!" curl as he realises (968-983)?: optional.
//   THE EYELID VIEW: a few faint sparkles (lidsAt.spark 66-86: drifting soft 4-point glints on the fuzz, sparse, held >= 6 frames each,
//     never over the chip).
//   INSIDE THE EYE: the twinkle glints over the mitts (eyeAt.twinkle: sparse, seeded, held >= 6 frames; a starfield on "own light"), the
//     HEAT SHIMMER (eyeAt.heat: a wavy translucent warm ribbon drifting in to the hero, soft, never over his face), sweat drops on the hero
//     (warm), "FLIP!"? no: the backflip reads on its own (a curved motion arc behind him 464-476 + landing dust 476); "POP!" (535-546: a
//     chunky starburst word beside the mitt) + THE SPARK (story sparkAt: a bright white-gold ball of light with a star glint, a short comet
//     tail while it zips 548-588; it MUST read along the whole RIDE), the blip ring on the monitor (588-596), "LIGHT!" (eyeAt.yell
//     594-612: a big speech bubble from the brain bean's mouth: its TAIL ON cast mouthAt(id, t, "brain"); bubble fully in frame), the
//     siren's spin lines (594-622), the label-slap impact ticks (665), a happy sparkle on "OWN GREY" (708).
//   THE PEAK (7): KA-BOOM (memeAt.boom 1000-1008: a round puff ring + "BOOM!"? (optional: the picture should carry it) beside his head),
//     THE BLACK HOLE (memeAt.galaxy / gph / ring: a tiny swirling disc of PURE BLACK ringed with a bright GOLDEN LIGHT ring (accretion
//     swirl, EG_PAL hole / ringGold / ringHot) rising out of his open skull 1002-1016 and hovering above it (>= 15 % of the frame width);
//     on "next to light" (1043-1058) the golden ring BLAZES brighter + wider: the black looks even blacker next to it), STAR CONFETTI
//     (memeAt.confetti 1000-1020: little gold + white stars bursting up + out, falling slowly), never over his eyes. The FLASH at 983 is
//     Eigengrau.tsx's (FLASHES).
//   FOLLOW (8): the sign's pop ticks (1089-1093), a wink sparkle (1126-1132); THE LOOP: no fx 1136-1155; from 1156 only THE FIZZ
//     (identical to frame 0 at 1168).
// The FOLLOW sign is held IN BEAN's hand (cast), not an fx bubble.
// BUILT (agent c): every card is placed in SCREEN space (atScr: 1080 x 1920 px + a depth) so the sizes read at phone size, clamped clear
// of the watermark (WM) + the caption band (CAP_Y) + THE PROMPT slate while it is up; drawings in fx_eg.ts (+ the shared kits).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, SHOTS, EG_PAL, PROMPT, ROD_H, hookAt, lidsAt, turnAt, eyeAt, memeAt, endAt, inHook, sparkAt, heroMitt, fizzPh, curtainAt } from "./story";
import { headAt, mouthAt, handAt, fizzSrc, HERO_AT } from "./cast";
import { standAt, shirtAt, lidsChipAt } from "./props";
import { rodSlot, ROD_N, monitorAt, sirenAt, canAt, CAN_S } from "./body";
import { CamB, camB, ndc, fromNdc, visH } from "./fx_cam";
import { rnd } from "./fx_draw";
import { dSound } from "./fx_nose";
import { dPoof, dDust } from "./fx_pop";
import { dTwinkle } from "./fx_nc";
import { dFizz, dHourglass, dSwoosh, dGlare, dChalkWordTall, dFlipArc, dHeatUp, dSpark, dBubble, TAIL_X, TAIL_Y, dSirenLines, dHole, dStar, dTicks, dPuffRing, dGlow, dGlint } from "./fx_eg";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** the eased pop: 0.62 -> 1.16 -> 0.95 -> 1 ... 0.78 on the last frame */
const popK = (f: number, f0: number, f1: number) => { const k = f - f0, n = f1 - f0; return k <= 0 ? 0.62 : k === 1 ? 1.16 : k === 2 ? 0.95 : k >= n - 1 ? 0.78 : 1; };
/** the safe frame (1080 x 1920 px): the watermark box (top-left) + the caption band's top */
const WM = { x1: 440, y0: 130, y1: 236 }, CAP_Y = 1590;
const B_A = 114;

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  const sh = SHOTS[id - 1], B0 = camB(id, Math.max(sh.a, Math.min(sh.b - 1, f))), B: CamB = { ...B0, C: [cam.pos.x, cam.pos.y, cam.pos.z] };
  const ph = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; soft?: boolean; rot?: number } = {}) => {
    if (w < 0.002 || h < 0.002) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, soft: o.soft, rot: o.rot });
  };
  const scr = (P: V3): [number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 540, (1 - y) * 960, d]; };
  const slate = (): [number, number, number, number] | null => (id === 3 && f >= PROMPT.f0 && f < PROMPT.f1 ? (PROMPT.box.map((v) => v * 0.75) as [number, number, number, number]) : null);
  /** a card centred at screen px (x, y), depth d, height frac of the frame (width = asp x height), clamped into the safe frame */
  const atScr = (key: string, draw: (p: Pen) => void, x: number, y: number, d: number, frac: number, asp: number, o: { cw?: number; ch?: number; soft?: boolean; rot?: number; clamp?: boolean } = {}) => {
    const hPx = frac * 1920, wPx = hPx * asp;
    if (o.clamp !== false) {
      x = cl(x, wPx / 2 + 16, 1080 - wPx / 2 - 16); y = cl(y, hPx / 2 + 16, CAP_Y - hPx / 2);
      if (x - wPx / 2 < WM.x1 && y - hPx / 2 < WM.y1 && y + hPx / 2 > WM.y0) y = WM.y1 + hPx / 2;
      const S = slate();
      if (S && x + wPx / 2 > S[0] && x - wPx / 2 < S[2] && y - hPx / 2 < S[3] && y + hPx / 2 > S[1]) y = S[3] + hPx / 2 + 8;
    }
    if (d < 0.05) return;
    const P = fromNdc(B, x / 540 - 1, 1 - y / 960, d), hM = frac * visH(B, d);
    card(key, draw, P, hM * asp, hM, o);
  };
  /** BEAN's drawing unit in px (headAt -> mouthAt = 0.48 head radii) */
  const unitPx = () => { const a = scr(headAt(id, t)), b = scr(mouthAt(id, t)); return Math.hypot(a[0] - b[0], a[1] - b[1]) / (0.48 * B_A) || 1; };

  // ================= THE BEDROOM: THE FIZZ (frame 0 + the pause + THE LOOP) =================
  if (inHook(id) || id === 8) {
    const fz = id === 8 ? endAt(id, t).fizz : hookAt(id, t).fizz;
    if (fz > 0.02 && !(id === 8 && f < 1156)) {
      const src = fizzSrc(id, t), hd = scr(headAt(id, t)), u0 = unitPx(), q = Math.round(fz * 8) / 8;
      src.forEach((P, si) => {
        const [sx, sy, sd] = scr(P), side = sx < hd[0] ? -1 : 1;
        for (let k = 0; k < 2; k++) {
          // each sparkle: born at the gap, drifts up + OUT (away from the face), grows then fades; the loop is the fizz period (16)
          const u = (fizzPh(f) + k / 2 + si * 0.23) % 1, dx = side * (8 + 70 * u) * u0, dy = -(14 + 90 * u) * u0;
          const a = q * Math.sin(Math.PI * Math.min(1, u * 1.15)), fr = (0.034 + 0.026 * Math.sin(Math.PI * u)) * (0.6 + 0.4 * q);
          if (a < 0.04) continue;
          const ka = Math.round(a * 10) / 10;
          atScr(`fizz|${ka}`, (p) => dFizz(p, ka), sx + dx, sy + dy, sd - 0.06, fr, 1, { clamp: false, soft: true });
        }
      });
    }
  }
  if (id === 3) {
    const H = hookAt(id, t), hd = scr(headAt(id, t)), u0 = unitPx();
    // THE HOURGLASS beside his head, screen-left (pops in 158-164 via glass; sand runs 164-194; out 194-200)
    if (H.glass > 0.2) {
      const sq = Math.round(H.sand * 30);
      atScr(`glass|${sq}`, (p) => dHourglass(p, sq / 30, 0), hd[0] - 205 * u0 + 45, hd[1] + 30 * u0, hd[2] - 0.05, 0.13 * H.glass, 0.5, { cw: 256, ch: 512 });
      if (f >= 194 && f < 200) atScr(`ding|${f}`, (p) => dTwinkle(p, "#fff6a0"), hd[0] - 205 * u0 + 115, hd[1] + 30 * u0 - 150, hd[2] - 0.1, 0.07 * popK(f, 194, 200), 1, { cw: 256, ch: 256 });
    }
    // the stamp: a dust puff + THUNK ticks round the GREY swatch (205-212)
    if (f >= 205 && f < 212) {
      const g = scr(standAt(id, t).grey), v = (f - 205) / 7;
      atScr(`stampPuff|${f}`, (p) => dPoof(p, v, 5), g[0], g[1], g[2] - 0.08, 0.1, 1, { clamp: false });
      atScr(`stampTick|${f}`, (p) => dTicks(p, 6, -Math.PI * 0.95, -Math.PI * 0.05, v), g[0], g[1], g[2] - 0.1, 0.16, 1, { clamp: false });
    }
  }
  // ================= THE EYELID VIEW: a few soft sparkles on the fuzz (66-86; never over the chip) =================
  if (id === 2) {
    const L = lidsAt(id, t), c = scr(lidsChipAt(id, t).P);
    if (L.spark > 0.01) for (let i = 0; i < 6; i++) {
      const f0 = 66 + i * 3, k = f - f0;
      if (k < 0 || k >= 12) continue;
      const x = 140 + 800 * rnd(31, i), y = 360 + 900 * rnd(32, i);
      if (Math.hypot(x - c[0], y - c[1]) < 330) continue;
      const a = Math.round(Math.sin((Math.PI * (k + 1)) / 13) * 6) / 6;
      atScr(`lidSpark|${a}`, (p) => dFizz(p, a * 0.8), x, y - 2 * k, c[2] * 0.8, 0.035, 1, { soft: true });
    }
  }
  // ================= THE TURN + THE SHIRT =================
  if (id === 5) {
    if (f >= 746 && f < 753) {
      const C = curtainAt(id, t), v = (f - 746) / 7, l = scr(C.edgeL), r = scr(C.edgeR), d = Math.min(l[2], r[2]) - 0.1;
      atScr(`whooshL|${f}`, (p) => dSwoosh(p, v, -1), l[0] - 150, l[1] - 60, d, 0.16, 1, { clamp: false });
      atScr(`whooshR|${f}`, (p) => dSwoosh(p, v, 1), r[0] + 150, r[1] - 60, d, 0.16, 1, { clamp: false });
    }
    if (f >= 752 && f < 761) {
      const C = curtainAt(id, t), r = scr(C.edgeR), a = Math.round(Math.sin((Math.PI * (f - 751)) / 10) * 6) / 6;
      atScr(`glare|${a}`, (p) => dGlare(p, a), r[0] + 40, r[1] - 330, r[2] - 0.05, 0.13, 1, { soft: true });
    }
  }
  if (id === 6) {
    const Tn = turnAt(id, t);
    if (Tn.blacker > 0.01) {
      // (QA-B 12) the word up in the clear wall band ABOVE his head (well below the watermark), its long chalk arrow coming down LEFT of
      // his head + fist and ending ON the tee's sun-side shoulder (the tip in card px follows the tee)
      const S0 = shirtAt(id, t).P, T = scr(S0), Ch = scr([S0[0] - 0.12, S0[1] - 0.17, S0[2] + 0.05]), sc = Math.min(1.12, Tn.blacker), fr = 0.34 * sc, hPx = fr * 1920, s1 = hPx / 1024;
      const cx = 385, cy = 390 + (512 - 130) * s1, tip: [number, number] = [Math.round(512 + (Ch[0] - cx) / s1), Math.round(512 + (Ch[1] - cy) / s1)];
      atScr(`blacker|${ph}|${tip[0]},${tip[1]}`, (p) => dChalkWordTall(p, "BLACKER!", ph, tip), cx, cy, T[2] - 0.15, fr, 1, { cw: 1024, ch: 1024, clamp: false });
      if (f >= 917 && f < 923) atScr(`blackerTick|${f}`, (p) => dTicks(p, 5, -Math.PI * 0.9, -Math.PI * 0.1, (f - 917) / 6), cx, cy + ((130 - 512) / 1024) * hPx + 70, T[2] - 0.12, 0.2, 1, { clamp: false });
    }
  }
  // ================= INSIDE THE EYE =================
  if (id === 4) {
    const E = eyeAt(id, t), Sp = sparkAt(id, t);
    // the twinkle glints over the mitts: sparse, seeded, each held 10 frames; a starfield on "own light" (306-326)
    if (E.twinkle > 0.02) {
      const n = Math.round(4 + 22 * E.twinkle);
      for (let j = 0; j < n; j++) {
        const cyc = Math.floor((f + j * 3) / 10), k = (f + j * 3) % 10, i = Math.floor(rnd(cyc * 13 + 1, j) * Math.min(ROD_N, 120));
        const P = at(rodSlot(i), 0.09, ROD_H * 0.95, 0.03), [x, y, d] = scr(P);
        if (d < 0.4 || x < 20 || x > 1060 || y < 250 || y > CAP_Y) continue;
        const a = Math.round(Math.sin((Math.PI * (k + 1)) / 11) * 5) / 5;
        if (a < 0.1) continue;
        atScr(`tw|${a}`, (p) => dFizz(p, a), x, y - 20, d - 0.05, 0.038, 1, { clamp: false, soft: true });
      }
    }
    // (QA B11) THE BODY HEAT centred ON the hero (behind him: never over his face): a warm floor glow + heat lines rising round him,
    // growing with the thermometer line (447-462)
    if (E.heat > 0.02) {
      const s0 = scr(HERO_AT), s1 = scr(headAt(id, t, "hero")), hgt = Math.max(60, s0[1] - s1[1]) * 1.75, ka = Math.round(Math.min(1, E.heat * 1.3) * (0.7 + 0.3 * E.tline) * 8) / 8, pq = f % 24;
      atScr(`heat2|${ka}|${pq}`, (p) => dHeatUp(p, (pq / 24) * Math.PI * 2, ka), s0[0], s0[1] - hgt * 316 / 700, s0[2] + 0.06, (hgt * 768 / 700) / 1920, 512 / 768, { cw: 512, ch: 768, clamp: false, soft: true });
    }
    // the backflip's motion arc (behind him) + the landing dust (476)
    if (f >= 464 && f < 477) { const h = scr(HERO_AT), v = (f - 464) / 12; atScr(`flipArc|${f}`, (p) => dFlipArc(p, v), h[0], h[1] - 220, h[2] + 0.04, 0.2, 1, { clamp: false }); }
    if (f >= 476 && f < 484) { const h = scr(HERO_AT), v = (f - 476) / 8; atScr(`land|${f}`, (p) => dDust(p, v), h[0], h[1] - 10, h[2] - 0.03, 0.08, 1.6, { clamp: false }); }
    // POP! beside the mitt (535-546)
    if (f >= 535 && f < 546) {
      const m = scr(heroMitt(id, t));
      // (QA B12) a BIG event: full size ON the key frame (1.0 -> 1.16 -> 0.97 -> 1), up + right of the mitt over the far rows (off the
      // hero's + the neighbour's faces), 18 % of the frame height; a white flash ring bursts round the mitt (535-541)
      const k = f - 535, pk = k === 0 ? 1 : k === 1 ? 1.16 : k === 2 ? 0.97 : f >= 545 ? 0.8 : 1;
      atScr(`pop|${ph}`, (p) => dSound(p, "POP!", ph, ["#fff27a", "#ffb02a"], ["#ffffff", "#ff8a3a", "#e0242a"]), m[0] + 330, m[1] - 330, m[2] - 0.1, 0.18 * pk, 2, { cw: 1024, ch: 512 });
      if (k < 7) atScr(`popRing|${k}`, (p) => dTicks(p, 8, -Math.PI * 1.05, 0.05, k / 7, "#fffbe0"), m[0], m[1] - 40, m[2] - 0.06, 0.2 + 0.02 * k, 1, { clamp: false, soft: true });
    }
    // THE SPARK + its comet tail along the ride
    if (Sp.on) {
      const [x, y, d] = scr(Sp.P), fr0 = Math.max(0.05, Math.min(0.09, (0.1 * Sp.s) / visH(B, Math.max(0.3, d)))) * Math.max(0.3, Sp.s);
      // (QA B12) THE SPARK is born BIG in the mitt (a bright ball 535-541), settling to its hover size by 548
      const fr = f < 548 ? Math.max(fr0, 0.1 - 0.04 * Math.min(1, Math.max(0, f - 537) / 8)) : fr0;
      if (f >= 548) for (let k = 5; k >= 1; k--) {
        const Q = sparkAt(id, t - (k * 1.5) / FPS);
        if (!Q.on) continue;
        const [qx, qy, qd] = scr(Q.P), a = Math.round((1 - k / 6) * 5) / 5;
        atScr(`tail|${a}`, (p) => dGlow(p, EG_PAL.sparkGlow, a), qx, qy, qd + 0.01, fr * (1 - k * 0.12), 1, { clamp: false, soft: true });
      }
      atScr(`spark|${ph}`, (p) => dSpark(p, ph), x, y, d - 0.02, fr, 1, { clamp: false, soft: true });
    }
    // the blip ring on the monitor (588-596)
    if (f >= 588 && f < 597) { const M = monitorAt(id, t), c = scr(at(M.c, 0, 0, 0.08)), v = (f - 588) / 9; atScr(`blip|${f}`, (p) => dTicks(p, 10, 0, Math.PI * 2, v, "#fffbe0"), c[0], c[1], c[2], 0.16, 1, { clamp: false, soft: true }); }
    // "LIGHT!": a big speech bubble, its tail ON the brain bean's mouth (594-612)
    if (E.yell > 0.01) {
      // (QA A1) sized so the whole bubble (its tail ON the mouth) stays >= 64 px inside the right edge: fully in frame, off faces + the WM
      const m = scr(mouthAt(id, t, "brain")), fit = Math.max(0.16, (1080 - 64 - m[0] - 34) / ((1024 - TAIL_X) * 1920 / 768));
      const fr = Math.min(0.3, fit / 1.1) * Math.min(1.1, E.yell), sc = (fr * 1920) / 768;
      const cx = m[0] + 34 + (512 - TAIL_X) * sc, cy = m[1] - 6 + (384 - TAIL_Y) * sc, ky = Math.round(E.yell * 10);
      atScr(`light|${ph}|${ky}|${Math.round(fr * 200)}`, (p) => dBubble(p, "LIGHT!", ph), cx, cy, m[2] - 0.12, fr, 4 / 3, { cw: 1024, ch: 768, clamp: false });
    }
    // the siren's spin lines (594-622)
    if (E.siren > 0.02) { const S = sirenAt(id, t), c = scr(S.P); atScr(`siren|${ph}`, (p) => dSirenLines(p, ph), c[0], c[1], c[2] - 0.05, 0.14 * Math.min(1, E.siren), 1, { clamp: false }); }
    // the label slap ticks (665) + the happy sparkle on "OWN GREY" (706-716)
    if (f >= 665 && f < 671) { const c = scr(at(canAt(id, t).P, -0.36 * CAN_S, 0.335 * CAN_S, 0.13 * CAN_S)); atScr(`slapTick|${f}`, (p) => dTicks(p, 7, -Math.PI, 0, (f - 665) / 6), c[0], c[1], c[2] - 0.05, 0.14, 1, { clamp: false }); }
    if (f >= 706 && f < 717) { const c = scr(at(canAt(id, t).P, 0.42 * CAN_S, 0.2 * CAN_S, 0.15 * CAN_S)), a = Math.round(Math.sin((Math.PI * (f - 705)) / 12) * 5) / 5; atScr(`own|${a}`, (p) => dGlint(p, "#fff6a0"), c[0] + 40, c[1] - 40, c[2] - 0.05, 0.05 * Math.max(0.3, a), 1, { cw: 256, ch: 256 }); }
  }
  // ================= THE PEAK =================
  if (id === 7) {
    const M = memeAt(id, t), hd = scr(headAt(id, t)), u0 = unitPx(), R = B_A * u0;
    const top: [number, number] = [hd[0], hd[1] - 0.7 * R];
    // KA-BOOM: a puff ring round the top of his head (1000-1008), behind him
    if (f >= 1000 && f < 1009) atScr(`boom|${f}`, (p) => dPuffRing(p, (f - 1000) / 8), top[0], top[1], hd[2] + 0.06, (3.4 * R) / 1920 * (0.85 + 0.45 * ((f - 1000) / 8)), 1, { clamp: false });
    // THE BLACK HOLE + its golden ring: rises out of the open skull + hovers in the gap under the lifted lid; blazes on "next to light"
    if (M.galaxy > 0.01) {
      const g = M.galaxy, y = top[1] - (0.08 + 0.3 * g) * R, fr = Math.max(0.03, (1.3 * R * (0.35 + 0.65 * g)) / 1920), sw = Math.round(M.gph * 90) % 360, rq = Math.round(M.ring * 10) / 10;
      atScr(`hole|${sw}|${rq}`, (p) => dHole(p, sw / 2, rq), top[0], y, hd[2] - 0.1, fr, 1, { clamp: false });
    }
    // STAR CONFETTI bursting up + out (1000-1020), never over his eyes (they start above the cut + fly OUT)
    if (M.confetti > 0) {
      const v = M.confetti;
      for (let i = 0; i < 14; i++) {
        const side = i % 2 ? 1 : -1, vx = side * (0.9 + 1.4 * rnd(41, i)) * R, vy = -(1.6 + 1.2 * rnd(42, i)) * R;
        const x = top[0] + side * 0.4 * R + vx * v, y = top[1] + vy * v + 2.6 * R * v * v, a = 1 - Math.max(0, (v - 0.7) / 0.3);
        if (Math.abs(x - hd[0]) < 1.25 * R && y > top[1] - 0.2 * R) continue;
        const col = i % 3 === 0 ? "#ffffff" : EG_PAL.confetti, rot = Math.round((rnd(43, i) * 6 + v * 8 * side) * 4) / 4;
        atScr(`conf|${col}|${rot}|${Math.round(a * 4)}`, (p) => { p.g.globalAlpha = a; dStar(p, col, rot); }, x, y, hd[2] - 0.15, 0.045 + 0.02 * rnd(44, i), 1, { clamp: false });
      }
    }
  }
  // ================= FOLLOW =================
  if (id === 8) {
    const hd = scr(headAt(id, t)), u0 = unitPx();
    if (f >= 1089 && f < 1094) { const hL = scr(handAt(id, t, "L")); atScr(`signTick|${f}`, (p) => dTicks(p, 8, -Math.PI * 0.95, -Math.PI * 0.05, (f - 1089) / 5, "#fff6a0"), hL[0] - 90 * u0, hL[1] - 250 * u0, hL[2] - 0.1, 0.3, 1, { clamp: false }); }
    if (f >= 1126 && f < 1133) {
      const E = endAt(id, t);
      if (E.wink > 0.05) atScr(`wink|${f}`, (p) => dGlint(p, "#fff4c0"), hd[0] + 1.25 * B_A * u0, hd[1] - 0.5 * B_A * u0, hd[2] - 0.1, 0.05 * popK(f, 1126, 1133), 1, { cw: 256, ch: 256 });
    }
  }
  return out;
};
