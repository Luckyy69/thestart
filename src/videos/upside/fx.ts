// OWNER: agent c (cast + fx). Every EFFECT card for "Upside Down" (camera-facing canvas cards, ink outlines), pure functions of (id, t)
// keyed off story state (puffAt, buttonAt, brainyAt, screenAt, sciAt, endAt, flipAt) + cast contracts (headAt, handAt, signAt, spoutAt,
// saucerAt). BUILT (agent c). FX cards copy the camera quaternion, so they stay SCREEN-UPRIGHT through THE ROLL (= upright
// next to the upright characters); only their POSITIONS need the flip: compute every spot UNFLIPPED (cast contracts are unflipped) and pass
// it through `F3` (story flipPt) at the end. The spec:
//   THE "?" PUFF (shots 1 + 4; puffAt + story puffPt / PUFF_R; glyph drawPuff): a small white thought puff (ink rim) with a bold ink "?",
//     beside BEAN's head SCREEN-RIGHT, never over his face, below the hook text; bobs gently (puffAt.bob); pops away 56-62 (round FILLED
//     puffs, glyph drawPoof), returns 664-672 in shot 4 = frame 0 (THE LOOP).
//   THE FLIP CLICK (shot 2, 182-190; buttonAt.press + glow): little ink impact ticks (glyph drawTicks) round the dome ON 182, a few warm
//     sparkles as the button lights.
//   THE TA-DA SPARKLES (shot 2, 195-214; brainyAt.taDa): 3-5 gold sparkles (drawSparkle) popping by Brainy's open palms at chest height,
//     never over his face; + a soft happy twinkle on the righted screen picture 192-200 (screenAt.glow) at its frame corners.
//   THE WOBBLE MARKS (shot 3, 344-450; sciAt.dizzy): 2-3 short curved ink "wobble" arcs (drawWobble) either side of the scientist's head
//     (outside his face), NEVER spirals, never stars before the bonk.
//   THE BONK (shot 3, ON 392; sciAt.bump): a small ring of 3 cartoon stars (drawStars) circling ABOVE his head 392-404 (never on his face), a
//     tiny ink impact tick where his RIGHT shoulder meets the hat stand.
//   THE TEA MISS (shot 3, 432-446; sciAt.miss): ROUND amber tea droplets (drawDroplet: little round drops, never streams or tubes) arcing from
//     the spout into the SAUCER beside the cup, tiny splash dots; nothing lands on anyone.
//   THE POOF (shot 4, 636-644; endAt.poof: drawPoof, FILLED puffs at the FOLLOW board's centre).
// Rules: nothing pops on one frame (scale / ease); no words except "?"; nothing in the watermark corner (top-left); nothing over a face; no
// tube / worm shapes.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, PUFF_R, SCREEN_W, SCREEN_H, puffAt, puffPt, buttonAt, flipBtnPt, brainyAt, screenAt, screenPt, sciAt, endAt, flipPt, cycSin,
} from "./story";
import { signAt, headAt, handAt } from "./cast";
import { spoutAt, saucerAt } from "./cast_ud_chars";
import { drawPuff, drawTicks, drawSparkle, drawStars, drawDroplet, drawPoof } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
/** SHORT woozy wobble ticks: two little curved ink arcs (a "))" / "((" pair) on one side of a head, side sd (+1 screen-right), ph 0..1 */
const drawWobTicks = (g: CanvasRenderingContext2D, sd: number, ph: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 16;
  for (let i = 0; i < 2; i++) {
    const r = 120 + 70 * i, cx = 256 - sd * (90 + 60 * i), wig = 0.18 * Math.sin((ph + i * 0.3) * Math.PI * 2);
    const a0 = (sd > 0 ? -0.55 : Math.PI - 0.55) + wig, a1 = a0 + 1.1;
    g.beginPath(); g.arc(cx, 256 + 20 * Math.sin((ph + i * 0.5) * Math.PI * 2), r, a0, a1); g.stroke();
  }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  /** THE FLIP: an unflipped spot -> where it is drawn */
  const F3 = (P: V3): V3 => flipPt(id, t, P);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const Q = F3(P);
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Q[0], y: Q[1], z: Q[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 4: THE "?" PUFF (bobbing, loop-safe), its pop (FILLED puffs), THE POOF of the FOLLOW sign ----
  if (id === 1 || id === 4) {
    const Pu = puffAt(id, t), P0 = at(puffPt(), 0, 0.02 * Pu.bob, 0);
    const tw = 0.06 * cycSin(f, 1, 0.25);
    if (Pu.on > 0.01) card(`puff|${q8(Pu.on)}|${Math.round(tw * 50)}`, (p) => { const g = p.g; g.save(); g.translate(256, 256); g.rotate(tw); g.translate(-256, -256); drawPuff(g, 256, 256, 200, 1); g.restore(); }, P0, PUFF_R * 2.4 * Pu.on);
    if (id === 1 && f >= 56 && f < 64) { const k = (f - 56) / 8; card(`puffpoof|${q8(k)}`, (p) => drawPoof(p.g, 256, 256, 200, k), puffPt(), PUFF_R * 2.6); }
    if (id === 4) {
      const E = endAt(id, t), Sg = signAt(id, t);
      if (Sg && E.poof > 0.01 && E.poof < 0.999) card(`poof|${q8(E.poof)}`, (p) => { const g = p.g; g.save(); g.translate(384, 256); g.scale(1.4, 1); g.translate(-256, -256); drawPoof(g, 256, 256, 210, E.poof, 7); g.restore(); }, at(Sg, 0, 0, 0.05), 1.3, 0.87, { cw: 768, ch: 512 });   // (fix B2) bigger: covers the board
    }
  }
  // ---- shot 2: THE FLIP CLICK + THE TA-DA SPARKLES + the righted picture's twinkles ----
  if (id === 2) {
    const Bt = buttonAt(id, t), Bp = flipBtnPt();
    if (f >= 181 && f < 191) { const k = (f - 181) / 10, a = Math.sin(Math.min(1, k * 1.4) * Math.PI * 0.5) * (1 - sm((k - 0.6) / 0.4)); card(`click|${q8(k)}`, (p) => drawTicks(p.g, 256, 330, 120, 90, a, 0), at(Bp, 0, 0.04, 0.12), 0.42); }
    if (Bt.glow > 0.05 && f < 204) {
      const tw = (f - 181) / 23;
      card(`btnspark|${q8(Bt.glow)}|${q8(tw)}`, (p) => { drawSparkle(p.g, 120, 230 - 60 * tw, 52, Bt.glow * (1 - tw)); drawSparkle(p.g, 400, 180 - 70 * tw, 44, Bt.glow * (1 - tw)); }, at(Bp, 0.02, 0.16, 0.1), 0.36);
    }
    const Td = Math.min(1, brainyAt(id, t).taDa);
    if (Td > 0.05) {
      // gold sparkles popping just OUTSIDE each open palm (chest height, never over his face)
      for (const sd of ["R", "L"] as const) {
        const Hp = handAt(id, t, sd, "brainy"), dx = sd === "R" ? -0.11 : 0.11, ph = (f - 194) / 20;
        card(`tada${sd}|${q8(Td)}|${q8(ph)}`, (p) => { drawSparkle(p.g, 256 + (sd === "R" ? -60 : 60), 300 - 80 * ph, 70, Td * (1 - 0.4 * ph)); drawSparkle(p.g, 256 + (sd === "R" ? 80 : -80), 160 - 50 * ph, 46, Td); }, at(Hp, dx, 0.08, 0.12), 0.32);
      }
    }
    const Sg = screenAt(id, t).glow;
    if (Sg > 0.05 && f < 214) {
      const S = screenPt();
      for (let i = 0; i < 4; i++) {
        const sx = i % 2 ? 1 : -1, sy = i < 2 ? 1 : -1, k = Sg * (0.6 + 0.4 * Math.sin(f * 0.5 + i * 1.7));
        card(`scrTw${i}|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 150, k), at(S, sx * SCREEN_W * 0.46, sy * SCREEN_H * 0.42, 0.12), 0.22);
      }
    }
  }
  // ---- shot 3: WOBBLE TICKS, THE BONK STARS, THE TEA MISS ----
  if (id === 3) {
    const S = sciAt(id, t), H = headAt(id, t, "sci");
    // the woozy ticks either side of his head (outside his face), from the end of THE ROLL until he steadies; off during the bonk stars
    const kW = f < 368 ? 0 : f < 389 ? S.dizzy * (1 - sm((f - 386) / 3)) : f < 404 ? 0 : S.dizzy * sm((f - 404) / 4);
    if (kW > 0.02) for (const sd of [-1, 1]) { const ph = ((f / 18) % 1 + 1) % 1; card(`wob${sd}|${q8(kW)}|${Math.round(ph * 12)}`, (p) => drawWobTicks(p.g, sd, ph, kW), at(H, sd * 0.42, 0.04, 0.06), 0.36); }
    // THE BONK (392-406): a small ring of 3 cartoon stars circling ABOVE his head (never on his face) + an impact tick at his RIGHT shoulder
    if (f >= 391 && f < 408) {
      const k = Math.min(sm((f - 391) / 2), 1 - sm((f - 402) / 6));
      card(`bonk|${Math.floor(f)}`, (p) => drawStars(p.g, 256, 300, 170, f / 4, k), at(H, 0, 0.36, 0.05), 0.5);
      if (f < 398) { const kk = 1 - sm((f - 392) / 6); const Sh = handAt(id, t, "R", "sci"); card(`bonkTick|${q8(kk)}`, (p) => drawTicks(p.g, 256, 256, 90, 80, kk, 1, Math.PI * 0.7, Math.PI * 1.3, 4), at([Sh[0], H[1] - 0.26, Sh[2]], -0.12, 0, 0.08), 0.36); }
    }
    // THE TEA MISS (432-447): ROUND amber droplets arcing from the spout tip into the SAUCER beside the cup, little splash dots
    const Sp = spoutAt(id, t), Sc = saucerAt(id, t);
    if (S.miss > 0.05 && Sp && Sc) {
      for (let i = 0; i < 4; i++) {
        const u = ((f / 7 + i * 0.25) % 1 + 1) % 1, k = S.miss * Math.sin(u * Math.PI) ** 0.4;
        const P: V3 = [Sp[0] + (Sc[0] - Sp[0]) * u, Sp[1] + (Sc[1] - Sp[1]) * u + 0.05 * Math.sin(u * Math.PI) - 0.0, Sp[2] + (Sc[2] - Sp[2]) * u];
        card(`drop${i}|${q8(k)}`, (p) => drawDroplet(p.g, 256, 256, 150, k), P, 0.05);
      }
      const sk = S.miss * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.8)));
      card(`splash|${q8(sk)}`, (p) => { for (let i = 0; i < 3; i++) drawDroplet(p.g, 150 + i * 105, 300 - 60 * Math.abs(Math.sin(f * 0.8 + i)), 34, sk); }, at(Sc, 0, 0.03, 0.04), 0.12);
    }
  }
  void cam;
  return out;
};
