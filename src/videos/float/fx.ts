// OWNER: agent c (cast + fx). Every EFFECT card for "Floating Arm" (camera-facing cards, story state only; nothing over a face, nothing in the
// watermark corner (top-left); every show condition is a closed frame range; nothing pops: things scale / fade in + out).
//   THE FLOAT (1 0-36 + 7 1164-1186 = frame 0 / THE LOOP, 3 664-778, 5 844-940): soft RISE ARCS drifting up under the floating hand + little
//     twinkle SPARKLES round it, all on the loop-safe cyc() phase (frame 1186 == frame 0).
//   THE HOOK (1): the BOING (40: bounce arcs + a spring squiggle under the hand), the shove strain ticks (48-62), the phew puff (62-76), the
//     hop dust (118 + 612), the jamb THUNK star at the back of his hand (149), the push STRAIN ticks at the jamb contact (150-302 + 509-522:
//     faded out before THE HOLD), the flying SWEAT drops (200-302, 509-589: slow, two drawings), the DING twinkle by the timer's bell (588),
//     the relief puff (589).
//   THE CONTROL ROOM (2, 4): the yank WHOOSH arcs (318-332), the pulse SPARKLE trails (on cablePt(u)), the shoulder impact flash (358), the
//     goo bubbles (397-466) + the "stuck" splat (466), the kick motion lines (shot 4).
//   THE BENCH (5): crumbs on the bites, the BUMP spark + CLICK ticks at CHAIN_L (899-904), THE TAGS (cream luggage tags on strings: ARM from his
//     wrist, MUSCLES from his shoulder, BRAIN from the glowing brain above his hair; >= 6 % of the frame height, popping in with an overshoot,
//     then a gentle sway), the SHOULDER GLOW + flex ticks, THE BRAIN GLOW (a soft pink cartoon brain above his hair, never over his eyes).
//   THE MEME (6): the BANG star on the block (1061), "SOLD!" (a red speech bubble from the auctioneer, 1062+, held), the twitch ticks by his
//     twitching eye, the "boop" landing ticks where the giraffe's chin meets his hair (1076).
//   FOLLOW (7): the sign pop sparkles (1101-1113, on the board's outer corners); then only what frame 0 has (the float arcs).
// THE ON-SCREEN TEXT LIST (exhaustive): "ARM", "MUSCLES", "BRAIN" (the tags), "SOLD!" (the bubble). Nothing else here carries letters.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, FA_PAL, AUCTION, BLOCK_L, HOME, BRAIN, CHAIN_L, JAMB_PUSH_L, TIMER_L, TIMER_R, AUCT_L, snackAt, memeAt, hookAt, doorAt, brainAt, pulsesAt, cablePt,
  leverKnob, LEVER_L, SHOULDER_L, cyc, cycSin, BEAN_L, popAt,
} from "./story";
import { headAt, wristAt, beanShoulderAt, handAt, mouthAt, giraffeHeadAt, signAt, beanAt } from "./cast";
import { glow, rgba, thru, local, P2 } from "./cast_kit";
import { fxImpact, fxLines, fxSpark, fxPuff, fxDustRing, letter, starPts, puffPts, rnd, WHITE } from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const q8 = (v: number) => Math.round(v * 8) / 8;
/** the ARM / MUSCLES tag offsets from their anchors (m: x right, y up): ARM under the wrist, MUSCLES out on the clear wainscot */
const TAG_ARM_OFF: [number, number] = [0.0, -0.22], TAG_MUS_OFF: [number, number] = [0.36, -0.5];

/** soft rising arcs (512 x 512): k = the loop phase 0..1, three arcs drifting UP + fading at the top */
const riseArcs = (p: Pen, k: number, a: number) => {
  for (let i = 0; i < 3; i++) {
    const u = (k + i / 3) % 1, y = 430 - 330 * u, al = a * Math.sin(Math.PI * u), w = 150 - 40 * u;
    if (al < 0.02) continue;
    p.stroke(thru([256 - w, y + 26], [256, y - 10], [256 + w, y + 26], 12), 22, rgba(WHITE, 0.55 * al));
    p.stroke(thru([256 - w, y + 26], [256, y - 10], [256 + w, y + 26], 12), 10, rgba("#bfe8ff", 0.95 * al));
  }
};
/** a twinkle (256 x 256) of size k */
const twinkle = (p: Pen, k: number, col = "#fff6c0") => { if (k < 0.03) return; local(p, 128, 128, 0, () => { p.poly(starPts(0, 0, 112, 4, 0.22), col, 8); p.dot(0, 0, 14, WHITE); }, k); };
/** a teardrop (256 x 256) */
const drop = (p: Pen, rot = 0) => local(p, 128, 128, rot, () => { p.poly([[0, -100], [52, 20], [40, 70], [0, 90], [-40, 70], [-52, 20]], "#bfe8ff", 12); p.ell(-16, 22, 14, 22, rgba(WHITE, 0.9), 0); });
/** paired strain ticks (512 x 256): two short bold ticks each side, wobbling on frame pairs */
const strainTicks = (p: Pen, ph: number, a: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const an = (-0.6 + 0.6 * i) + sd * 0.0, c = Math.cos(an), s = Math.sin(an), x = 256 + sd * (110 + 10 * ph), y = 128 + s * 70;
    p.stroke([[x + sd * c * 20, y], [x + sd * c * 90, y + s * 30]], 22, rgba(INK, a)); p.stroke([[x + sd * c * 20, y], [x + sd * c * 90, y + s * 30]], 9, rgba("#fff4c8", a));
  }
};
/** (QA A2) the push CONTACT burst (512 x 512, the contact at the card centre): bold cream-and-ink pressure lines fanning OUT onto the wood
 *  (screen-right of the contact) + a little wood-creak crack; ph = the two-drawing wobble */
const contactBurst = (p: Pen, ph: number, a: number) => {
  for (let i = 0; i < 4; i++) {
    const an = -0.95 + 0.63 * i, c = Math.cos(an), s2 = Math.sin(an), r0 = 70 + 8 * ph, r1 = 190 + 12 * ph;
    const L: P2[] = [[256 + c * r0, 256 + s2 * r0], [256 + c * r1, 256 + s2 * r1]];
    p.stroke(L, 30, rgba(INK, a)); p.stroke(L, 13, rgba("#fff4c8", a));
  }
  p.stroke([[262, 120], [280, 150], [268, 172], [286, 200]], 9, rgba(INK, 0.8 * a));
};
/** (QA A2) strain ticks either side of his head (1024 x 512): thinner than the body ticks */
const faceTicks = (p: Pen, ph: number, a: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const an = -0.55 + 0.55 * i, c = Math.cos(an), s2 = Math.sin(an), x = 512 + sd * (330 + 12 * ph), y = 256 + s2 * 120;
    const L: P2[] = [[x + sd * c * 10, y], [x + sd * c * 120, y + s2 * 40]];
    p.stroke(L, 24, rgba(INK, a)); p.stroke(L, 10, rgba("#fff4c8", a));
  }
};
/** a cream luggage tag on its string (512 x 256 board): text, ink */
const tagCard = (p: Pen, s: string) => {
  const g = p.g, w = 480, h = 220, x0 = 16, y0 = 18;
  const shape: P2[] = [[x0 + 70, y0], [x0 + w - 18, y0], [x0 + w, y0 + 18], [x0 + w, y0 + h - 18], [x0 + w - 18, y0 + h], [x0 + 70, y0 + h], [x0, y0 + h / 2]];
  p.poly(shape.map(([x, y]) => [x + 6, y + 8] as P2), rgba(INK, 0.25), 0);
  p.poly(shape, FA_PAL.tag, 9);
  p.ell(x0 + 52, y0 + h / 2, 15, 15, "#d8c8a0", 6);
  g.save(); g.font = `900 ${s.length > 5 ? 112 : 140}px 'Arial Black', 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = FA_PAL.tagInk; g.fillText(s, x0 + 76 + (w - 76) / 2, y0 + h / 2 + 6, w - 88); g.restore();
};
/** the soft pink cartoon brain (512 x 384) glowing */
const brainGlow = (p: Pen, a: number) => {
  glow(p, 256, 200, 250, FA_PAL.glowBrain, 0.8 * a);
  const B = puffPts(256, 200, 170, 120, 9, 41, 1.12);
  p.poly(B, "#ffb0d0", 10);
  p.stroke([[256, 92], [256, 300]], 8, rgba("#d86a9a", 0.9));
  for (const [x, y, r] of [[180, 160, 40], [320, 150, 44], [200, 240, 38], [320, 250, 36]] as number[][]) p.arc(x, y, r, r * 0.7, 200, 340, 7, rgba("#d86a9a", 0.85));
  glow(p, 200, 140, 90, "#ffffff", 0.7 * a);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean; flat?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** a point moved d metres toward the lens (so an effect sits IN FRONT of the card it belongs to) */
  const fwd = (P: V3, d: number): V3 => { const v: V3 = [C[0] - P[0], C[1] - P[1], C[2] - P[2]], l = Math.hypot(v[0], v[1], v[2]) || 1; return [P[0] + (v[0] / l) * d, P[1] + (v[1] / l) * d, P[2] + (v[2] / l) * d]; };
  /** the float: rise arcs under the floating hand + twinkles round it (loop-safe phases) */
  const floatFx = (a: number, tag: string) => {
    if (a < 0.02) return;
    const Hd = handAt(id, t, "L"), k = Math.round(cyc(f, 1) * 24) / 24;
    card(`rise|${k}|${q8(a)}`, (p) => riseArcs(p, k, a), fwd(at(Hd, 0, -0.17, 0), 0.06), 0.22, 0.22, { soft: true });
    for (let i = 0; i < 3; i++) {
      const ph = cyc(f, 1 + (i % 2)), s = Math.round(Math.max(0, Math.sin(Math.PI * ((ph + i * 0.37) % 1))) * a * 6) / 6;
      if (s < 0.05) continue;
      const o: [number, number][] = [[0.13, 0.06], [-0.04, 0.14], [0.16, -0.1]];
      card(`spk${tag}|${s}`, (p) => twinkle(p, s), fwd(at(Hd, o[i][0], o[i][1], 0), 0.07), 0.07, 0.07);
    }
  };

  /** (QA A2) the push reads at the CONTACT (a pressure burst fanning onto the wood) + on his FACE (strain ticks), never on his hip */
  const pushFx = (a: number, ph: number, J: V3) => {
    card(`jburst|${q8(a)}|${ph}`, (p) => contactBurst(p, ph, a), fwd(at(J, 0.035, 0.0, 0), 0.22), 0.24, 0.24);   // forward past the casing (same screen spot)
    card(`fstrain|${q8(a)}|${ph}`, (p) => faceTicks(p, ph, a), fwd(at(headAt(id, t), 0, 0.06, 0), 0.08), 0.9, 0.45, { cw: 1024 });
  };
  // ---------------- 1 THE HOOK + THE PUSH ----------------
  if (id === 1) {
    const Hk = hookAt(id, t);
    floatFx(1 - sm((f - 30) / 8), "h");
    if (f >= 40 && f < 50) {
      const k = Hk.boing, Hd = handAt(id, t, "L");
      // (QA C2) cream springs with an ink edge (read on the blue wainscot), bigger
      const bo = (p: Pen) => { for (const [w, col] of [[30, rgba(INK, k)], [14, rgba("#fff6d8", k)]] as [number, string][]) { for (let i = 0; i < 3; i++) p.arc(256, 280 + i * 55, 210 - i * 45, 70 - i * 12, 20, 160, w, col); p.stroke([[256, 300], [224, 335], [288, 370], [224, 405], [288, 440]], w, col); } };
      card(`boing|${q8(k)}`, bo, fwd(at(Hd, 0, -0.24, 0), 0.06), 0.4, 0.4);
    }
    if (Hk.strainDn > 0.05) { const Hd = handAt(id, t, "R"); card(`shove|${q8(Hk.strainDn)}|${Math.floor(f / 2) % 2}`, (p) => strainTicks(p, Math.floor(f / 2) % 2, Hk.strainDn), fwd(at(Hd, 0, 0.06, 0), 0.08), 0.34, 0.17, { ch: 256 }); }
    if (Hk.phew > 0.02) { const M = mouthAt(id, t), u = (f - 62) / 14; card(`phew|${q8(Hk.phew)}`, (p) => fxPuff(p, Hk.phew, 7), fwd(at(M, -0.22 - 0.12 * u, -0.04 + 0.03 * u, 0), 0.1), 0.16 + 0.06 * u, 0.12 + 0.04 * u, { soft: true }); }
    if (f >= 118 && f < 132) { const a = 1 - sm((f - 118) / 14), O = beanAt(id, t); card(`dust|${q8(a)}`, (p) => fxDustRing(p, a, 3), at(O, 0, 0.03, 0.05), 0.6 + 0.3 * sm((f - 118) / 14), 0.6, { flat: true, soft: true }); }
    if (f >= 149 && f < 157) {
      const k = popAt(f, 149, 157, 2, 4), J = at(HOME, ...JAMB_PUSH_L);
      card(`thunk|${q8(k)}`, (p) => { fxLines(p, 5, INK, 120); p.poly(starPts(256, 256, 110, 8, 0.5), "#fff6c0", 10); }, fwd(at(J, 0.06, 0.02, 0), 0.22), 0.28 * k, 0.28 * k);
    }
    if (Hk.push > 0.05) {
      const a = sm(Hk.push * 3), J = at(HOME, ...JAMB_PUSH_L), ph = Math.floor(f / 2) % 2;
      pushFx(a, ph, J);
    }
    if (f >= 200) sweat(id, t, f, 0.6, card, fwd);
    // (QA B9) the jamb creaks: a little dust trickle from the casing over his hand on "hard" (184) + the nod (250)
    for (const d0 of [186, 252]) if (f >= d0 && f < d0 + 26) {
      const u = (f - d0) / 26;
      for (let i = 0; i < 5; i++) {
        const v = u * (1 + 0.15 * i) - 0.06 * i; if (v <= 0 || v >= 1) continue;
        const P: V3 = at(HOME, JAMB_PUSH_L[0] + 0.03 + 0.025 * Math.sin(i * 2.1), 2.03 - 1.1 * v * v, JAMB_PUSH_L[2] + 0.1);
        card(`dust${i}|${Math.round(v * 8)}`, (p) => p.ell(128, 128, 70, 70, rgba("#f4e6c8", 0.95 * (1 - v)), 6), fwd(P, 0.12), 0.022, 0.022);
      }
    }
  }
  // ---------------- 3 THE HOLD + THE RELEASE + THE FLOAT ----------------
  if (id === 3) {
    const D = doorAt(id, t);
    if (f < 530) {
      const a = 1 - sm((f - 520) / 10), J = at(HOME, ...JAMB_PUSH_L), ph = Math.floor(f / 2) % 2;
      if (a > 0.02) pushFx(a, ph, J);
    }
    if (f < 596) sweat(id, t, f, 1, card, fwd);
    if (f >= 586 && f < 600) {
      const k = popAt(f, 586, 600, 3, 6), B: V3 = at(HOME, TIMER_L[0] + TIMER_R * 0.95, TIMER_L[1] + TIMER_R * 1.05, TIMER_L[2] + 0.05);
      card(`ding|${q8(k)}`, (p) => { twinkle(p, 1); }, B, 0.16 * k, 0.16 * k);
      card(`ding2|${q8(k)}`, (p) => { twinkle(p, 0.7, "#ffffff"); }, at(B, 0.1, 0.08, 0), 0.09 * k, 0.09 * k);
    }
    if (D.relief > 0.02) { const M = mouthAt(id, t), u = (f - 589) / 16; card(`phew|${q8(D.relief)}`, (p) => fxPuff(p, D.relief, 9), fwd(at(M, -0.23 - 0.1 * u, -0.04 + 0.03 * u, 0), 0.1), 0.17, 0.13, { soft: true }); }
    if (f >= 612 && f < 626) { const a = 1 - sm((f - 612) / 14), O = beanAt(id, t); card(`dust|${q8(a)}`, (p) => fxDustRing(p, a, 4), at(O, 0, 0.03, 0.05), 0.6 + 0.3 * sm((f - 612) / 14), 0.6, { flat: true, soft: true }); }
    if (D.shake > 0.05) for (const sd of ["L", "R"] as const) { const Hd = handAt(id, t, sd), ph = Math.floor(f / 2) % 2; card(`shk${sd}|${ph}|${q8(D.shake)}`, (p) => { for (let i = 0; i < 3; i++) p.arc(256, 256, 120 + 40 * i, 80 + 30 * i, ph ? 200 : 20, ph ? 250 : 70, 12, rgba(INK, 0.8 * D.shake)); }, fwd(Hd, 0.06), 0.26, 0.26); }
    if (f >= 664) floatFx(sm((f - 664) / 10), "f");
    if (D.twitch > 0.1) { const Hd = handAt(id, t, "L"); card(`tik|${q8(D.twitch)}`, (p) => { for (const a of [-0.5, 0, 0.5]) p.stroke([[256 + Math.sin(a) * 90, 256 - Math.cos(a) * 90], [256 + Math.sin(a) * 170, 256 - Math.cos(a) * 170]], 16, rgba(INK, D.twitch)); }, fwd(at(Hd, 0.02, 0.02, 0), 0.06), 0.2, 0.2); }
  }
  // ---------------- 2 + 4 THE CONTROL ROOM ----------------
  if (id === 2 || id === 4) {
    const Br = brainAt(id, t);
    if (id === 2 && f >= 318 && f < 336) {
      const a = sm((f - 318) / 3) * (1 - sm((f - 330) / 6)), kn = at(BRAIN, ...leverKnob(Br.lever)), pv = at(BRAIN, LEVER_L[0], 0.42, LEVER_L[2] + 0.1);
      const v: V3 = [kn[0] - pv[0], kn[1] - pv[1], 0], an = Math.atan2(-v[0], v[1]);
      card(`whoosh|${q8(a)}|${Math.round(an * 10)}`, (p) => { for (let i = 0; i < 3; i++) p.arc(256, 256, 200 - 30 * i, 200 - 30 * i, 230, 300, 14 - 3 * i, rgba(WHITE, 0.9 * a)); }, fwd(at(pv, 0, 0, 0), 0.05), 1.3, 1.3, { rot: an, soft: true });
    }
    pulsesAt(id, t).forEach((u, i) => {
      for (let j = 1; j <= 3; j++) {
        const uu = u - j * 0.025;
        if (uu < 0) continue;
        const P = at(BRAIN, ...cablePt(uu)), s = 1 - j * 0.25;
        card(`ptrail|${j}`, (p) => twinkle(p, 1, j === 1 ? "#fffbe0" : "#ffe23a"), fwd(P, 0.08), 0.07 * s, 0.07 * s, { soft: true });
      }
      void i;
    });
    if (id === 2 && f >= 358 && f < 370) { const k = popAt(f, 358, 370, 2, 8); card(`hit|${q8(k)}`, (p) => { fxLines(p, 9, "#fff6c0", 140); glow(p, 256, 256, 200, "#fff0a0", 0.8); }, fwd(at(BRAIN, ...SHOULDER_L), 0.6), 1.2 * k, 1.2 * k, { soft: true }); }
    if (id === 2 && f >= 397 && f < 470) {
      for (let i = 0; i < 3; i++) {
        const per = 22 + i * 5, u = (((f - 397 + i * 9) % per) + per) % per / per, s = Math.round(Math.sin(Math.PI * u) * 5) / 5;
        if (s < 0.1) continue;
        const B = at(BRAIN, LEVER_L[0] - 0.12 + i * 0.12, 0.25 + 0.25 * u * Br.goo, LEVER_L[2] + 0.22);
        card(`gooB|${s}`, (p) => { p.ell(128, 128, 90, 90, rgba(FA_PAL.gooHi, 0.85), 9); p.ell(100, 100, 24, 18, rgba(WHITE, 0.9), 0); }, B, 0.07 * s, 0.07 * s);
      }
    }
    if (id === 2 && f >= 464 && f < 476) {
      const k = popAt(f, 464, 476, 2, 6), B = at(BRAIN, LEVER_L[0], 0.55, LEVER_L[2] + 0.25);
      card(`splat|${q8(k)}`, (p) => { for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2, r = 150 + 60 * rnd(3, i); p.ell(256 + Math.cos(an) * r, 256 + Math.sin(an) * r, 26 + 14 * rnd(4, i), 22 + 10 * rnd(5, i), FA_PAL.goo, 8); } p.poly(starPts(256, 256, 120, 9, 0.6), rgba(FA_PAL.gooHi, 0.9), 0); }, B, 0.6 * k, 0.6 * k);
    }
    if (id === 4) {
      const kn = at(BRAIN, ...leverKnob(1)), ph = Math.floor(f / 3) % 2, a = Math.abs(Br.kick);
      if (a > 0.3) card(`kick|${ph}|${Br.kick > 0 ? 1 : 0}`, (p) => { for (let i = 0; i < 3; i++) p.arc(256, 256, 110 + 40 * i, 60 + 20 * i, Br.kick > 0 ? 300 : 120, Br.kick > 0 ? 360 : 180, 12, rgba(INK, 0.7)); }, fwd(at(kn, -0.22, -0.6, 0.1), 0.1), 0.3, 0.3);
    }
  }
  // ---------------- 5 THE BENCH + THE TURN + THE THREE BEATS ----------------
  if (id === 5) {
    const S = snackAt(id, t);
    if (f < 944) floatFx(1 - sm((f - 932) / 10), "b");
    for (const b of [850, 866, 882]) if (f >= b && f < b + 12) {
      const u = (f - b) / 12, M = mouthAt(id, t);
      for (let i = 0; i < 4; i++) {
        const P = fwd(at(M, -0.05 + 0.04 * i - 0.03 * u, -0.04 - 0.35 * u * u - 0.02 * i, 0), 0.12);
        card(`crumb|${i}`, (p) => p.poly(starPts(128, 128, 90, 5, 0.7, 0.3 * i), "#e8c070", 10), P, 0.025, 0.025, { rot: u * 3 + i });
      }
    }
    if (f >= 897 && f < 906) {
      const k = popAt(f, 897, 906, 2, 5), P = fwd(at(HOME, ...CHAIN_L), 0.08);
      card(`bump|${q8(k)}`, (p) => { twinkle(p, 1, "#fff6c0"); }, P, 0.12 * k, 0.12 * k);
    }
    if (S.click > 0.08) {
      const P = fwd(at(HOME, CHAIN_L[0], CHAIN_L[1] + 0.12, CHAIN_L[2]), 0.08), k = S.click;
      card(`click|${q8(k)}`, (p) => { for (const a of [-0.9, -0.3, 0.3, 0.9]) p.stroke([[256 + Math.sin(a) * 100, 256 - Math.cos(a) * 100], [256 + Math.sin(a) * 210, 256 - Math.cos(a) * 210]], 18, rgba(INK, k)); }, P, 0.32, 0.32);
    }
    // THE TAGS (pop in with an overshoot, then a gentle sway on the string). (QA-B9) the string runs from its anchor to the tag's HOLE (the
    // tag's left end) and the tag sits a touch NEARER the lens than its string: the string never crosses the letters. (QA-A1) once popped a
    // tag only GROWS: all three hang on to the cut (1054). (QA-B10) bigger tags: the letters ~6 % of the frame height.
    const tag = (key: string, s: string, anchor: V3, off: [number, number], w: number, k: number, f0: number) => {
      if (k < 0.01) return;
      const sway = 0.05 * Math.sin((f - f0) * 0.18) * Math.exp(-Math.max(0, f - f0 - 8) / 40);
      const A = fwd(anchor, 0.1), ox = off[0] + sway * 0.6, T: V3 = fwd(at(A, ox, off[1], 0), 0.02);
      const E: [number, number] = [ox - 0.367 * w * k, off[1]], L = Math.hypot(E[0], E[1]);
      card(`${key}str|${q8(k)}|${Math.round(E[0] * 300)}`, (p) => { p.stroke([[256, 256], [256 + (E[0] / L) * 256, 256 - (E[1] / L) * 256]], 6, "#8a6a40"); }, A, 2 * L, 2 * L);
      card(`${key}|${s}|${q8(k)}`, (p) => tagCard(p, s), T, w * k, (w / 2) * k, { ch: 256, rot: sway });
    };
    if (S.tagArm > 0.01) tag("tagArm", "ARM", wristAt(id, t), TAG_ARM_OFF, 0.5, S.tagArm, 952);
    if (S.muscle > 0.01) {
      const P = fwd(at(beanShoulderAt(id, t), 0.05, 0.01, 0), 0.08), k = S.muscle, ph = f < 992 ? Math.floor(f / 2) % 2 : 0;
      card(`musGlow|${q8(k)}`, (p) => glow(p, 256, 256, 250, FA_PAL.glowMus, 0.85 * k), P, 0.32, 0.32, { soft: true });
      card(`flex|${q8(k)}|${ph}`, (p) => { for (const a of [0.35, 0.95, 1.55]) p.stroke([[256 + Math.sin(a) * (150 + 10 * ph), 256 - Math.cos(a) * (150 + 10 * ph)], [256 + Math.sin(a) * 230, 256 - Math.cos(a) * 230]], 16, rgba(INK, 0.85 * k)); }, P, 0.36, 0.36);
    }
    if (S.tagMus > 0.01) tag("tagMus", "MUSCLES", beanShoulderAt(id, t), TAG_MUS_OFF, 0.62, S.tagMus, 984);
    if (S.brain > 0.01) {
      // (QA-B16) the brain grows from nothing with an overshoot + fades in (never a pop)
      const P = fwd(at(headAt(id, t), 0, 0.39, 0), 0.05), k = S.brain, sc = Math.min(1.1, k * 1.25) - Math.max(0, k - 0.8) * 0.5;
      card(`brain|${q8(k)}`, (p) => { p.g.globalAlpha = Math.min(1, k * 2); brainGlow(p, k); p.g.globalAlpha = 1; }, P, 0.36 * sc, 0.27 * sc, { ch: 384 });
    }
    if (S.tagBrain > 0.01) tag("tagBrain", "BRAIN", at(headAt(id, t), 0.08, 0.42, 0), [0.2, 0.17], 0.42, S.tagBrain, 1016);
  }
  // ---------------- 6 THE MEME ----------------
  if (id === 6) {
    const M = memeAt(id, t);
    if (f >= 1061 && f < 1070) {
      // (QA-B11) a smaller star down + right of the block: never over the auctioneer's face
      const k = popAt(f, 1061, 1070, 2, 5), B = fwd(at(AUCTION, BLOCK_L[0] + 0.14, BLOCK_L[1] - 0.04, BLOCK_L[2]), 0.25);
      card(`bang|${q8(k)}`, (p) => { fxLines(p, 11, INK, 150); fxImpact(p, "#fff6c0", "#ffffff", "", "#ff3a4a", 3); }, B, 0.42 * k, 0.42 * k);
    }
    if (M.sold > 0.01) {
      // "SOLD!": a big red speech bubble from the auctioneer (up + screen-left of his head: over nobody's face), its tail to his mouth
      const k = M.sold, P: V3 = at(AUCTION, AUCT_L[0] - 0.42, 3.1, AUCT_L[2] + 0.4);
      card(`sold|${q8(k)}`, (p) => {
        const g = p.g;
        p.poly([[300, 300], [370, 300], [400, 400]], FA_PAL.sold, 10);
        p.poly(puffPts(256, 160, 236, 132, 11, 17, 1.08), FA_PAL.sold, 12);
        p.poly([[312, 290], [358, 290], [392, 384]], FA_PAL.sold, 0);
        g.save(); g.translate(256, 166); g.rotate(-0.06);
        letter(p, "SOLD!", 0, 0, 150, FA_PAL.soldText, 18, 0, 430);
        g.restore();
      }, P, 1.25 * k, 1.0 * k, { ch: 410 });
    }
    if (M.twitch > 0 && M.face > 0) {
      const H = headAt(id, t), P = fwd(at(H, 0.21, 0.03, 0), 0.06);
      card(`twitch`, (p) => { for (const a of [0.9, 1.5, 2.1]) p.stroke([[256 + Math.sin(a) * 120, 256 - Math.cos(a) * 120], [256 + Math.sin(a) * 220, 256 - Math.cos(a) * 220]], 18, INK); }, P, 0.16, 0.16);
    }
    if (f >= 1076 && f < 1086) {
      const k = popAt(f, 1076, 1086, 2, 5), G = giraffeHeadAt(id, t);
      card(`boop|${q8(k)}`, (p) => { for (const a of [-1.3, -0.8, 0.8, 1.3]) p.stroke([[256 + Math.sin(a) * 120, 256 - Math.cos(a) * 60], [256 + Math.sin(a) * 230, 256 - Math.cos(a) * 110]], 16, rgba(INK, k)); }, fwd(G, 0.05), 0.5, 0.5);
    }
  }
  // ---------------- 7 FOLLOW + THE LOOP ----------------
  if (id === 7) {
    if (f >= 1101 && f < 1118) {
      const S = signAt(id, t);
      if (S) for (let i = 0; i < 3; i++) {
        const k = popAt(f, 1103 + i * 3, 1118, 3, 4);
        if (k < 0.02) continue;
        const o: [number, number][] = [[0.46, 0.2], [0.44, -0.18], [-0.1, 0.27]];
        card(`fspk${i}|${q8(k)}`, (p) => twinkle(p, 1), fwd(at(S, o[i][0], o[i][1], 0), 0.06), 0.1 * k, 0.1 * k);
      }
    }
    floatFx(sm((f - 1164) / 10), "h");
  }
  return out;
};

/** the flying sweat drops (two drawings: they arc off the sides of his head, slowly) */
const sweat = (id: number, t: number, f: number, a: number, card: (key: string, draw: (p: Pen) => void, P: V3, w: number, h?: number, o?: { rot?: number }) => void, fwd: (P: V3, d: number) => V3) => {
  const H = headAt(id, t), ph = Math.floor(f / 6) % 2;
  for (const [sd, i] of [[-1, 0], [1, 1]] as [number, number][]) {
    const u = ((f / 24 + i * 0.5) % 1), P = fwd(at(H, sd * (0.27 + 0.07 * u), 0.1 + 0.04 * Math.sin(Math.PI * u) - 0.1 * u * u, 0), 0.08);
    if (Math.sin(Math.PI * u) < 0.15) continue;
    card(`sweat|${sd}|${ph}`, (p) => drop(p, sd * 0.5), P, 0.05 * a, 0.05 * a, { rot: sd * 0.4 });
  }
};
void BEAN_L; void cycSin;
