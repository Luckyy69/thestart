// OWNER: agent c (cast + fx). Every EFFECT card of "Phantom Buzz" (flat Canvas2D cards in the world, camera-facing), pure functions of (id, t).
//   THE BUZZ LINES (glyph.ts drawBuzz, a two-drawing jitter with pair(f)): per story buzzSites: "pocket" (a half fan OUT off his chest pocket,
//     away from his face), "arm" (his LEFT upper arm), "chest", "burger", "all" (bursts round his torso, both upper arms, the burger + the
//     phone hand: never on his face), "board" (small) + "button" (the slam: BIG). THE QUEUE's wave: a half fan at each bean's own pocket
//     (queueAt.rattle), BEAN's own queue hit 158 included. Frame 0: the pocket burst is on (the loop hit 693 rattles across the seam).
//   THE TWITCH SPARK (TWITCH_F 312 board spot / 481 + 688 his LEFT upper arm): a small 4-point star + a ring, 6 frames. The bell "tink"
//     (312-320): a sparkle star + two little arc marks.
//   THE SLAM (330): a wide comic burst BEHIND the button (the cap + his fists draw over it) + 4 short speed ticks.
//   THE PHANTOM BUBBLES (4, buzzAt.phantom 526-640): 12 chat bubbles on fixed SCREEN slots round BEAN (skipped where they would touch his
//     head, the burger, the watermark corner or the caption band), blooming in one after another with an overshoot, bobbing (loop-safe
//     cyc), drifting up + out and fading 605-640; a "…" bubble over each perched pigeon.
//   THE POOF (656-664): round white puffs where the FOLLOW sign was.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, PIGEON_L, QUEUE_N, BZ_PAL, buzzSites, buzzAt, queueAt, ctrlAt, endAt, pair, cyc } from "./story";
import { pocketAt, armSpotAt, burgerAt, headAt, headScr, signAt, pigeonAt, phoneAtW } from "./cast";
import { qPocketAt } from "./cast_bz_chars";
import { boardAt, buttonAt } from "./body";
import { glow, starPts, rgba, WHITE } from "./cast_kit";
import { drawBuzz, drawBubble, BubbleKind } from "./glyph";
import { camB, ndc, fromNdc, visH } from "./fx_cam";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** an overshoot pop-in 0 -> 1 over d frames (peak ~1.12) */
const popIn = (f: number, f0: number, d = 6) => { const u = (f - f0) / d; if (u <= 0) return 0; if (u >= 1.6) return 1; return u < 1 ? sm(u) * 1.12 : 1.12 - 0.12 * sm((u - 1) / 0.6); };

type Slot = { x: number; y: number; kind: BubbleKind; tail: -1 | 1 };
/** the phantom bubbles' screen slots (ndc, y up): round BEAN, off the centre column */
const SLOTS: Slot[] = [
  { x: -0.66, y: 0.42, kind: "dots", tail: 1 }, { x: 0.66, y: 0.5, kind: "heart", tail: -1 }, { x: -0.74, y: 0.02, kind: "smile", tail: 1 },
  { x: 0.74, y: 0.1, kind: "bang", tail: -1 }, { x: -0.62, y: -0.34, kind: "ask", tail: 1 }, { x: 0.68, y: -0.3, kind: "dots", tail: -1 },
  { x: -0.3, y: 0.66, kind: "heart", tail: 1 }, { x: 0.32, y: 0.7, kind: "smile", tail: -1 }, { x: -0.84, y: 0.62, kind: "bang", tail: 1 },
  { x: 0.86, y: -0.06, kind: "ask", tail: -1 }, { x: -0.86, y: -0.16, kind: "dots", tail: 1 }, { x: 0.5, y: 0.3, kind: "dots", tail: -1 },
];

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, jit = pair(f) > 0 ? 1 : 0;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, soft: o.soft });
  };
  /** a buzz burst (card w metres; the strokes fill r 0.27..0.86 of the half-width); a0/arc: a fan (0 = right, clockwise) */
  const burst = (key: string, P: V3, w: number, k: number, o: { n?: number; a0?: number; arc?: number } = {}) =>
    card(`${key}|${q8(k)}|${jit}|${o.a0 ?? 0}|${o.arc ?? 0}`, (p) => drawBuzz(p.g, 256, 256, 70, 150, { n: o.n ?? 6, k, jit, a0: o.a0, arc: o.arc }), P, w);
  const POCKET_FAN = { n: 5, a0: 0.18, arc: 0.8 * Math.PI };
  const isBean = id === 1 || id === 3 || id === 4;
  let pocketOn = false;
  // ---- THE BUZZ LINES at every active site ----
  for (const S of buzzSites(id, t)) {
    if (S.src === "pocket" && isBean) { burst("bzPocket", at(pocketAt(id, t), 0.04, 0, 0.06), 0.56, S.rattle, POCKET_FAN); pocketOn = true; }
    else if (S.src === "arm" && isBean) burst("bzArm", at(armSpotAt(id, t, "L"), 0.03, 0, 0.06), 0.36, S.rattle, { n: 5, a0: 0, arc: 0.9 * Math.PI });
    else if (S.src === "chest" && isBean) burst("bzChest", at(pocketAt(id, t), -0.04, -0.02, 0.06), 0.4, S.rattle, { n: 6, a0: Math.PI / 2, arc: 1.1 * Math.PI });
    else if (S.src === "burger" && isBean) burst("bzBurger", at(burgerAt(id, t), 0, 0, 0.06), 0.3, S.rattle, { n: 5, a0: 0.6 * Math.PI, arc: 0.8 * Math.PI }); // (QA B8) fanned OUT (screen-left), never over his eye
    else if (S.src === "board") burst("bzBoard", at(boardAt(id, t).spot, 0, 0, 0.03), 0.22, S.rattle, { n: 5 });
    else if (S.src === "button") burst("bzButton", at(buttonAt(id, t).C, 0, -0.02, 0.1), 0.62, S.rattle, { n: 7, a0: Math.PI / 2, arc: 1.05 * Math.PI });
    else if (S.src === "all" && isBean) {
      const ph = phoneAtW(id, t), sites: [string, V3, number, number, number][] = [
        ["p", at(pocketAt(id, t), 0.03, 0, 0.06), 0.3, 0.18, 0.8 * Math.PI],
        ["c", at(pocketAt(id, t), -0.17, 0, 0.06), 0.28, Math.PI - 0.18, 0.8 * Math.PI],
        ["aL", at(armSpotAt(id, t, "L"), 0.03, 0, 0.06), 0.28, 0, 0.9 * Math.PI],
        ["aR", at(armSpotAt(id, t, "R"), -0.03, 0, 0.06), 0.28, Math.PI, 0.9 * Math.PI],
        ["b", at(burgerAt(id, t), 0, 0, 0.06), 0.26, 0, 2 * Math.PI],
      ];
      if (ph) sites.push(["h", at(ph, 0.02, 0.02, 0.06), 0.26, -0.4, 0.9 * Math.PI]);
      for (const [k, P, w, a0, arc] of sites) burst(`bzAll${k}`, P, w, S.rattle, { n: 5, a0, arc });
    }
  }
  // ---- THE QUEUE's bursts (the wave), BEAN's own queue hit included ----
  if (id === 1) {
    const q0 = queueAt(id, t, 0);
    if (q0.rattle > 0.02 && !pocketOn) burst("bzPocket", at(pocketAt(id, t), 0.04, 0, 0.06), 0.56, q0.rattle, POCKET_FAN);
    for (let i = 1; i < QUEUE_N; i++) { const Q = queueAt(id, t, i); if (Q.rattle > 0.02) burst(`bzQ${i}`, at(qPocketAt(id, t, i), 0.03, 0, 0.06), 0.42, Q.rattle, POCKET_FAN); }
  }
  // ---- THE TWITCH SPARK: a 4-point star + a ring ----
  const Bz = buzzAt(id, t);
  if (Bz.twitch > 0.05) {
    const P = id === 2 ? boardAt(id, t).spot : at(armSpotAt(id, t, "L"), 0.02, 0.02, 0.07), k = Bz.twitch;
    card(`spark|${q8(k)}`, (p) => {
      glow(p, 256, 256, 200, BZ_PAL.spark, 0.7 * k);
      p.arc(256, 256, 110 + 100 * (1 - k), 110 + 100 * (1 - k), 0, 360, 10 * k, rgba(BZ_PAL.buzz, k));
      p.poly(starPts(256, 256, 150 * k, 4, 0.28, -Math.PI / 2), BZ_PAL.buzzHi, 7);
    }, P, id === 2 ? 0.26 : 0.22);
  }
  // ---- THE BELL "TINK" (2, 312-320) ----
  if (id === 2 && f >= 312 && f < 321) {
    const u = (f - 312) / 9, k = 1 - u, P = at(boardAt(id, t).bell, 0.08, 0.1, 0.05);
    card(`tink|${Math.round(u * 9)}`, (p) => {
      p.poly(starPts(200, 300, 90 * k, 4, 0.3, -Math.PI / 2 + u), BZ_PAL.buzzHi, 6);
      for (const r of [150, 210]) p.arc(200, 300, r, r, -70, -20, 12, rgba(INK, k));
    }, P, 0.2);
  }
  // ---- THE SLAM (2, 330): a wide comic burst behind the cap + 4 short speed ticks ----
  if (id === 2) {
    const K = ctrlAt(id, t);
    if (K.slam > 0.03) {
      const k = K.slam, C = buttonAt(id, t).C;
      card(`slam|${q8(k)}`, (p) => {
        const g = p.g; g.save(); g.translate(512, 256); g.scale(1, 0.55);
        p.poly(starPts(0, 0, 480 * (0.7 + 0.3 * k), 12, 0.62, 0.1), BZ_PAL.buzz, 12);
        p.poly(starPts(0, 0, 330 * (0.7 + 0.3 * k), 12, 0.6, 0.35), BZ_PAL.buzzHi, 0);
        g.restore();
      }, at(C, 0, 0.04, -0.08), 0.7 * (0.75 + 0.25 * k), 0.35 * (0.75 + 0.25 * k), { cw: 1024, ch: 512 });
      card(`ticks|${q8(k)}`, (p) => {
        for (const [a, r] of [[-2.6, 1], [-2.2, 1], [-0.95, 1], [-0.55, 1]] as [number, number][]) {
          const r0 = 300 * r, r1 = r0 + 120 * k, c = Math.cos(a), s = Math.sin(a);
          p.stroke([[512 + c * r0, 512 + s * r0 * 0.7], [512 + c * r1, 512 + s * r1 * 0.7]], 30, INK);
          p.stroke([[512 + c * r0, 512 + s * r0 * 0.7], [512 + c * r1, 512 + s * r1 * 0.7]], 14, WHITE);
        }
      }, at(C, 0, 0.04, 0.1), 0.9, 0.9, { cw: 1024, ch: 1024 });
    }
  }
  // ---- THE PHANTOM BUBBLES (4) on screen slots round BEAN ----
  if (id === 4 && Bz.phantom > 0.01) {
    const B = camB(id, Math.round(f)), [hx, hy, hr] = headScr(id, t), Hd = ndc(B, headAt(id, t))[2];
    const d = Math.max(1, (Hd || 3) - 0.3), bw = 0.105 * visH(B, d);
    const bg = ndc(B, burgerAt(id, t)), bgx = (bg[0] + 1) * 720, bgy = (1 - bg[1]) * 1280;
    const drift = sm((f - 605) / 35);
    // (cam pass) keep the bubbles OFF the FOLLOW sign: the slots that would sit on the sign's board at 614 (C4follow, the sign up) fade out
    // 598-606, BEFORE it rises (a per-slot constant: no pops)
    const B6 = camB(id, 614), SgC = signAt(id, 614 / FPS), dr6 = sm((614 - 605) / 35);
    let sgR: [number, number, number, number] | null = null;
    if (SgC) {
      const a = ndc(B6, [SgC[0] - 0.5, SgC[1] - 0.26, SgC[2]]), b2 = ndc(B6, [SgC[0] + 0.5, SgC[1] + 0.26, SgC[2]]);
      sgR = [Math.min(a[0], b2[0]), Math.min(a[1], b2[1]), Math.max(a[0], b2[0]), Math.max(a[1], b2[1])];
    }
    const onSign = (S: Slot) => { if (!sgR) return false; const x = S.x * (1 + 0.15 * dr6), y = S.y + 0.35 * dr6, r = 0.16; return x + r > sgR[0] && x - r < sgR[2] && y + r * 0.6 > sgR[1] && y - r * 0.6 < sgR[3]; };
    const signFade = 1 - sm((f - 598) / 8);
    SLOTS.forEach((S, j) => {
      const k = popIn(f, 527 + j * 1.6) * (1 - drift) * (onSign(S) ? signFade : 1);
      if (k < 0.02) return;
      const bob = 0.012 * Math.sin(2 * Math.PI * cyc(f, 2) + j * 1.3);
      const x = S.x * (1 + 0.15 * drift), y = S.y + bob + 0.35 * drift;
      const px = (x + 1) * 720, py = (1 - y) * 1280, rpx = (bw / visH(B, d)) * 2560 * 0.6;
      // (cam pass) soft clearances (no 1-frame pops while the burger travels to the ear): fade out over a margin instead of a hard skip
      const cH = hr * 1.25 + rpx, cB = 0.07 * 2560 + rpx;
      const clr = Math.min(1, Math.max(0, (Math.hypot(px - hx, py - hy) - cH) / (0.35 * cH))) * Math.min(1, Math.max(0, (Math.hypot(px - bgx, py - bgy) - cB) / (0.35 * cB)));
      if (clr < 0.02) return;
      if (px - rpx < 600 && py + rpx > 150 && py - rpx < 340) return;
      if (py + rpx > 0.8 * 2560 || py - rpx < 40 || px - rpx < 20 || px + rpx > 1420) return;
      const dots = 1 + (Math.floor(f / 4 + j) % 3);
      const kc = k * clr;
      card(`bub|${S.kind}|${S.tail}|${S.kind === "dots" ? dots : 0}|${q8(kc)}`, (p) => drawBubble(p.g, S.kind, 256, 236, 400, { tail: S.tail, dots, alpha: Math.min(1, kc * 1.5) }), fromNdc(B, x, y, d), bw * kc);
    });
    // a "…" bubble over each perched pigeon
    PIGEON_L.forEach((_, j) => {
      const k = popIn(f, 534 + j * 3) * (1 - drift);
      if (k < 0.02) return;
      const P = pigeonAt(id, t, j);
      card(`pbub|${j}|${1 + (Math.floor(f / 4 + j) % 3)}|${q8(k)}`, (p) => drawBubble(p.g, "dots", 256, 236, 400, { tail: -1, dots: 1 + (Math.floor(f / 4 + j) % 3), alpha: Math.min(1, k * 1.5) }), at(P, 0.1, 0.24 + 0.25 * drift, 0.05), 0.2 * k);
    });
  }
  // ---- THE POOF (4): white puffs where the FOLLOW sign was ----
  if (id === 4 && f >= 656 && f < 665) {
    const Sg = signAt(id, 655 / FPS), u = (f - 656) / 9;
    if (Sg) card(`poof|${Math.round(u * 18)}`, (p) => {
      const g = p.g; g.save(); g.globalAlpha = 1 - u * u;
      const R: [number, number, number][] = [[0, 0, 1.15], [-1.1, 0.25, 0.85], [1.1, 0.2, 0.9], [-0.55, -0.75, 0.8], [0.6, -0.7, 0.85], [-0.4, 0.85, 0.75], [0.5, 0.8, 0.7]];
      const r = 70 * (0.6 + 0.9 * sm(u * 1.6));
      for (const [dx, dy, s] of R) p.ell(256 + dx * r * (1 + u), 256 + dy * r * (1 + u), r * s, r * s * 0.9, "#fbf6ee", 9);
      g.restore();
    }, at(Sg, 0, 0, 0.08), 0.62);
  }
  void cam;
  return out;
};
