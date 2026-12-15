// OWNER: agent c (cast + fx). Every EFFECT card for "Ears" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, earAt, handAt, appleAtW, rulerTipAt, signAt, signHomeAt) + body contracts (cakeTopAt, puckTopAt,
// tallyPtAt):
//   THE STARTLE TICKS (hookAt.startle, frame 0 + 716-729): 4 short ink ticks BESIDE BEAN's head (screen-left temple, never over his face,
//     below the hook band; equal at 0 and 729: THE LOOP).
//   THE BOING (earScaleAt "refl" 6-18): two tiny curved "boing" lines beside the REFLECTION's screen-right ear (inside the mirror area).
//   THE CANDLE "+1" (candlesAt.plus at each CANDLES frame 143..196): a small yellow round chip "+1" (plusBg / plusInk) popping up off the cake
//     top with an overshoot and fading (the only fx text), alternating left / right so they never stack.
//   THE LAMP CLICK (lampAt.click 226): ticks round the switch puck (puckTopAt).
//   THE MEASURE TICKS (measureAt.tick at MEASURES): tiny ticks at the ruler top (rulerTipAt), on the side away from the faces.
//   THE TALLY CLICK (tallyAt.click 272 / 282 / 291): small ticks round the tally counter (tallyPtAt).
//   THE BREEZE (flapAt.breeze 508-566): soft short white swoosh ARCS (open arcs, never a tube / worm) + 4 little green leaves drifting across,
//     beside / behind grandpa, never over his face.
//   THE LIFT (flapAt.lift 530-552): 2 tiny soft dust puffs under the rocker seat as he lifts.
//   THE APPLE CATCH (appleAt.catch 598): 2 small sparkles at his mittens (no bonk, no stars round the head).
//   THE FOLLOW SPARKLE (followAt.sparkle 634): sparkles at the board's rim as the apple becomes the sign; THE POOF (followAt.poof 686-694): a
//     FILLED white cloud over the WHOLE sign (board AND pole, lobes down the pole beside his head, never over his face): fully opaque while
//     the sign shrinks away inside it (cast), then the lobes swell + fade.
// Every fx card sits a little IN FRONT of what it decorates. Rules: nothing pops on one frame; no words except the "+1" chips; nothing in the
// watermark corner; nothing over a face; nothing in the hook band (0-75 above HOOK_CLEAR_Y); no tube / worm shapes; never a cable.
import { CamInfo, FxPlace } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { V3, FPS, EA_PAL, HOOK_CLEAR_Y, HOOK_OUT, inBath, inClinic, inPorch, hookAt, candlesAt, lampAt, measureAt, tallyAt, appleAt, followAt, flapAt, earScaleAt, k1, grandpaSeatAt, hash2 } from "./story";
import { headAt, earAt, handAt, rulerTipAt, signAt, signHomeAt } from "./cast";
import { drawTicks, drawSparkle, cloudPath } from "./glyph";
import { cakeTopAt, puckTopAt, tallyPtAt } from "./body";
import { camB, ndc } from "./fx_cam";

const P = EA_PAL;
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const ticks = (out: FxPlace[], key: string, c: V3, w: number, k: number, a0?: number, a1?: number, n = 5) => {
  if (k < 0.03) return;
  const kk = q8(k);
  out.push({ key: `eaTick|${key}|${kk}`, cw: 256, ch: 256, draw: (p: Pen) => drawTicks(p.g, 128, 128, 52, 50, kk / 8, 0, a0, a1, n), x: c[0], y: c[1], z: c[2], w, h: w });
};
/** true when a world point sits in the hook band (frames < HOOK_OUT, above HOOK_CLEAR_Y on screen) */
const inHookBand = (id: number, f: number, X: V3) => { if (f >= HOOK_OUT || !inBath(id)) return false; const [, y] = ndc(camB(id, f), X); return (1 - y) / 2 < HOOK_CLEAR_Y + 0.01; };

export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  if (inBath(id)) {
    const h = hookAt(t);
    // THE STARTLE TICKS: beside his screen-left temple (pointing out-left), never above the head (the hook band)
    const hd = headAt(id, t, "bean"), st = h.startle * (1 - h.check);
    const tc = at(hd, -0.3, 0.02, 0.06);
    if (!inHookBand(id, f, at(tc, 0, 0.1, 0))) ticks(out, "startle", tc, 0.28, st, -Math.PI * 1.15, -Math.PI * 0.8, 4);
    // THE BOING: two curved lines beside the reflection's screen-right ear (6-18)
    const bo = cl((earScaleAt(t, "refl") - 1.18) / 0.08);
    if (bo > 0.05 && f < 216) {
      const e = earAt(id, t, 1, "refl"), kk = q8(bo);
      out.push({ key: `eaBoing|${kk}|${f % 2}`, cw: 192, ch: 192, draw: (p: Pen) => {
        const g = p.g; g.save(); g.globalAlpha = kk / 8; g.lineCap = "round";
        for (let i = 0; i < 2; i++) { const r = 34 + i * 26; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(40, 96, r, -0.7 + (f % 2) * 0.05, 0.7); g.stroke(); }
        g.restore();
      }, x: e[0] + 0.07, y: e[1], z: e[2] + 0.05, w: 0.16, h: 0.16 });
    }
    // THE CANDLE "+1" chips: pop with an overshoot, rise, fade
    const c = candlesAt(t);
    if (c.plus > 0.05 && c.n > 0) {
      const k = q8(c.plus), side = c.n % 2 ? -1 : 1, top = cakeTopAt(), age = 1 - c.plus, sc = age < 0.25 ? 0.6 + 0.6 * (age / 0.25) : 1.2 - 0.2 * cl((age - 0.25) / 0.2);
      out.push({ key: `eaPlus|${k}`, cw: 192, ch: 128, draw: (p: Pen) => {
        const g = p.g; g.globalAlpha = Math.min(1, (k / 8) * 2.2);
        p.ell(96, 64, 80, 52, P.plusBg, 8); g.fillStyle = P.plusInk; g.font = "900 64px 'Inter Display', 'Inter', 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("+1", 96, 68);
      }, x: top[0] + side * 0.16, y: top[1] + 0.12 + 0.07 * age, z: top[2] + 0.12, w: 0.13 * sc, h: 0.087 * sc });
    }
  } else if (inClinic(id)) {
    ticks(out, "lamp", at(puckTopAt(t), 0, 0.05, 0.06), 0.22, lampAt(t).click);
    ticks(out, "measure", at(rulerTipAt(id, t), 0, 0.04, 0.05), 0.16, measureAt(t).tick, -Math.PI * 0.75, -Math.PI * 0.25, 3);
    ticks(out, "tally", at(tallyPtAt(), 0, 0.2, 0.05), 0.5, tallyAt(t).click);
  } else if (inPorch(id)) {
    const Fl = flapAt(t), hd = headAt(id, t, "bean");
    // THE BREEZE: short open swoosh arcs + leaves drifting screen-right -> left, beside / above grandpa (never over his face)
    if (Fl.breeze > 0.02) {
      const bz = Fl.breeze;
      for (let i = 0; i < 4; i++) {
        const u = (((f - 508) / 26 + i * 0.27) % 1 + 1) % 1, side = i % 2 ? 1 : -1;
        const x = hd[0] + side * (0.5 + 0.12 * hash2(i, 3)) - 0.25 * u * side * 0, y = hd[1] + (i < 2 ? 0.32 : -0.22) + 0.06 * hash2(i, 5);
        const a = bz * Math.sin(Math.PI * u), kk = q8(a);
        if (kk < 1) continue;
        out.push({ key: `eaSwoosh|${i % 2}|${kk}`, cw: 256, ch: 128, draw: (p: Pen) => {
          const g = p.g; g.save(); g.globalAlpha = kk / 8; g.lineCap = "round";
          for (const [w, col] of [[16, INK], [9, "#ffffff"]] as [number, string][]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(30, 80); g.quadraticCurveTo(128, 30, 226, 64); g.stroke(); }
          g.restore();
        }, x: x - 0.12 * u, y: y + 0.02 * Math.sin(u * 6), z: hd[2] - 0.05, w: 0.3, h: 0.15 });
      }
      for (let i = 0; i < 4; i++) {
        const u = (((f - 508) / 40 + i * 0.25) % 1 + 1) % 1, a = bz * Math.sin(Math.PI * u), kk = q8(a);
        if (kk < 1) continue;
        const x = hd[0] + 0.85 - 1.7 * u, y = hd[1] + 0.45 + 0.25 * hash2(i, 9) - 0.15 * u + 0.05 * Math.sin(u * 9 + i);
        if (Math.abs(x - hd[0]) < 0.42 && y < hd[1] + 0.34) continue; // never over his face / ears
        const rot = Math.round((u * 10 + i) * 4) / 4;
        out.push({ key: `eaLeaf|${kk}|${rot}`, cw: 96, ch: 96, draw: (p: Pen) => {
          const g = p.g; g.save(); g.globalAlpha = Math.min(1, (kk / 8) * 1.6); g.translate(48, 48); g.rotate(rot);
          g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(0, -22, 30, 0); g.quadraticCurveTo(0, 22, -30, 0); g.closePath();
          g.fillStyle = P.leafLit; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
          g.beginPath(); g.moveTo(-24, 0); g.lineTo(24, 0); g.lineWidth = 3; g.strokeStyle = P.leafDk; g.stroke(); g.restore();
        }, x, y, z: hd[2] - 0.08, w: 0.1, h: 0.1 });
      }
    }
    // THE LIFT: two tiny soft dust puffs under the seat (530-544)
    const lp = k1(f, [[530, 0], [544, 1]]);
    if (lp > 0.02 && lp < 0.98) {
      const s = grandpaSeatAt(id, t), kk = q8(lp);
      for (const sd of [-1, 1]) out.push({ key: `eaDust|${kk}`, cw: 128, ch: 128, draw: (p: Pen) => {
        const g = p.g, u = kk / 8; g.save(); g.globalAlpha = 0.9 * (1 - u * u);
        for (const [dx, dy, r] of [[-20, 6, 22], [6, -4, 26], [28, 8, 18]]) { g.beginPath(); g.arc(64 + dx * (0.7 + 0.5 * u), 70 + dy, r * (0.6 + 0.5 * u), 0, Math.PI * 2); g.fillStyle = "#fff6ec"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
        g.restore();
      }, x: s[0] + sd * 0.27, y: s[1] - 0.05, z: s[2] + 0.36, w: 0.13, h: 0.13 });
    }
    // THE APPLE CATCH: two small sparkles beside his mittens
    const a = appleAt(t);
    if (a.catch > 0.05) {
      const kk = q8(a.catch), hl = handAt(id, t, "L");
      out.push({ key: `eaCatch|${kk}`, cw: 128, ch: 128, draw: (p: Pen) => { drawSparkle(p.g, 44, 52, 34, kk / 8); drawSparkle(p.g, 92, 88, 22, kk / 8); }, x: hl[0] + 0.07, y: hl[1] + 0.07, z: hl[2] + 0.05, w: 0.14, h: 0.14 });
    }
    // THE FOLLOW SPARKLE: at the board's rim as it appears
    const fo = followAt(t), sg = signAt(id, t);
    if (fo.sparkle > 0.05 && sg) {
      const kk = q8(fo.sparkle);
      // three separate small sparkles on the board's upper rim; any that would land near grandpa's head is skipped (never over a face)
      const hd = headAt(id, t, "bean"), gr = handAt(id, t, "R"), hm = signHomeAt(id, t);
      // the board grows out of the fist: scale the rim offsets with it
      const ks = Math.min(1, Math.hypot(sg[0] - gr[0], sg[1] - gr[1]) / Math.max(0.05, Math.hypot(hm[0] - gr[0], hm[1] - gr[1])));
      ([[-0.36, 0.2, 0.15], [0.36, 0.22, 0.13], [0.0, 0.3, 0.1]] as const).forEach(([dx, dy, w], i) => {
        const x = sg[0] + dx * Math.max(0.35, ks), y = sg[1] + dy * Math.max(0.35, ks);
        if (Math.hypot(x - hd[0], y - hd[1]) < 0.42) return;
        out.push({ key: `eaSpark|${kk}`, cw: 128, ch: 128, draw: (p: Pen) => { drawSparkle(p.g, 64, 64, 44, kk / 8); }, x, y, z: sg[2] + 0.06 + 0.001 * i, w, h: w });
      });
    }
    // THE POOF: one filled cloud over the whole sign (board + the pole down to the fist), opaque while the sign shrinks inside it
    if (fo.poof > 0.001 && fo.poof < 0.999) {
      const bw = signHomeAt(id, t), gw = handAt(id, 685 / FPS, "R"), k = fo.poof, kk = Math.round(k * 16);
      const cx = bw[0], cy = (bw[1] + gw[1]) / 2 + 0.05, W = 1.3, H = 1.5;
      const lobes: [number, number, number][] = [
        [bw[0] - 0.3, bw[1] + 0.02, 0.2], [bw[0] - 0.05, bw[1] + 0.08, 0.22], [bw[0] + 0.22, bw[1] + 0.03, 0.19], [bw[0] - 0.12, bw[1] - 0.1, 0.2], [bw[0] + 0.14, bw[1] - 0.1, 0.17],
        [gw[0] - 0.06, (bw[1] * 0.65 + gw[1] * 0.35), 0.15], [gw[0] - 0.07, (bw[1] * 0.35 + gw[1] * 0.65), 0.14], [gw[0] - 0.05, gw[1] + 0.06, 0.12],
      ];
      out.push({ key: `eaPoof|${kk}`, cw: 520, ch: 600, draw: (p: Pen) => {
        const g = p.g, u = kk / 16, sw = 1 + 0.35 * cl((u - 0.4) / 0.6), al = 1 - cl((u - 0.45) / 0.55) ** 1.5;
        const toPx = (x: number, y: number): [number, number] => [260 + ((x - cx) / W) * 520, 300 - ((y - cy) / H) * 600];
        const grow = cl(u / 0.12) * 0.25 + 0.75;
        g.save(); g.globalAlpha = al; g.lineJoin = "round";
        const path = () => { g.beginPath(); for (const [x, y, r] of lobes) { const [px, py] = toPx(x, y), rr = (r / W) * 520 * sw * grow; g.moveTo(px + rr, py); g.arc(px, py, rr, 0, Math.PI * 2); } };
        path(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
        path(); g.fillStyle = P.poof; g.fill();
        for (const [x, y, r] of lobes) { const [px, py] = toPx(x, y); g.beginPath(); g.arc(px - r * 60, py - r * 70, r * 90 * sw, 0, Math.PI * 2); g.fillStyle = "rgba(230,232,244,0.5)"; g.fill(); }
        g.restore();
        void cloudPath;
      }, x: cx, y: cy, z: bw[2] + 0.1, w: W, h: H });
    }
  }
  return out;
};
