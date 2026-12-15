// OWNER: agent c (cast + fx). Every EFFECT card for "Upside Down" (camera-facing canvas cards, ink outlines), pure functions of (id, t)
// keyed off story state (puffAt, buttonAt, brainyAt, screenAt, sciAt, endAt, flipAt) + cast contracts (headAt, handAt, signAt). LEAD
// PLACEHOLDER (rough cards at the right spots). FX cards copy the camera quaternion, so they stay SCREEN-UPRIGHT through THE ROLL (= upright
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
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, PUFF_R, puffAt, puffPt, buttonAt, flipBtnPt, brainyAt, sciAt, endAt, flipPt } from "./story";
import { signAt, headAt, handAt } from "./cast";
import { drawPuff, drawTicks, drawSparkle, drawWobble, drawStars, drawDroplet, drawPoof } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  /** THE FLIP: an unflipped spot -> where it is drawn */
  const F3 = (P: V3): V3 => flipPt(id, t, P);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const Q = F3(P);
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Q[0], y: Q[1], z: Q[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 4: THE "?" PUFF, THE POOF ----
  if (id === 1 || id === 4) {
    const Pu = puffAt(id, t);
    if (Pu.on > 0.01) card(`puff|${q8(Pu.on)}`, (p) => drawPuff(p.g, 256, 256, 200, 1), at(puffPt(), 0, 0.02 * Pu.bob, 0), PUFF_R * 2.4 * Pu.on);
    if (id === 1 && f >= 56 && f < 64) { const k = (f - 56) / 8; card(`puffpoof|${q8(k)}`, (p) => drawPoof(p.g, 256, 256, 200, k), puffPt(), PUFF_R * 2.6); }
    if (id === 4) {
      const E = endAt(id, t), Sg = signAt(id, t) ?? at(headAt(id, t), -0.42, 0.24, 0.05);
      if (E.poof > 0.01 && E.poof < 0.999) card(`poof|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(Sg, 0, 0, 0.05), 0.5);
    }
  }
  // ---- shot 2: THE FLIP CLICK + THE TA-DA SPARKLES ----
  if (id === 2) {
    const Bt = buttonAt(id, t);
    if (f >= 181 && f < 192) { const k = (f - 181) / 11; card(`click|${q8(k)}`, (p) => drawTicks(p.g, 256, 300, 90, 70, Math.sin(k * Math.PI), k), at(flipBtnPt(), 0, 0.06, 0.05), 0.3); }
    if (Bt.glow > 0.05 && f < 200) card(`btnspark|${q8(Bt.glow)}`, (p) => { drawSparkle(p.g, 150, 200, 50, Bt.glow); drawSparkle(p.g, 380, 160, 40, Bt.glow); }, at(flipBtnPt(), 0, 0.12, 0.05), 0.3);
    const Td = brainyAt(id, t).taDa;
    if (Td > 0.05) card(`tada|${q8(Td)}`, (p) => { drawSparkle(p.g, 110, 220, 60, Td); drawSparkle(p.g, 400, 180, 70, Td); drawSparkle(p.g, 256, 90, 45, Td); },
      at(headAt(id, t, "brainy"), 0, -0.25, 0.15), 0.7);
  }
  // ---- shot 3: WOBBLE MARKS, THE BONK, THE TEA MISS ----
  if (id === 3) {
    const S = sciAt(id, t), H = headAt(id, t, "sci");
    if (S.dizzy > 0.05 && S.bump < 0.05) card(`wob|${q8(S.dizzy)}|${Math.floor(f / 3) % 4}`, (p) => drawWobble(p.g, 256, 256, 150, (f / 3) % 4, S.dizzy), at(H, 0, 0.05, 0.05), 0.75);
    if (f >= 392 && f < 406) { const k = Math.min(1, (406 - f) / 4); card(`bonk|${Math.floor(f)}`, (p) => drawStars(p.g, 256, 256, 140, f / 8, k), at(H, 0, 0.32, 0.05), 0.45); }
    if (S.miss > 0.05) {
      const ph = Math.floor(f / 2) % 4;
      card(`tea|${q8(S.miss)}|${ph}`, (p) => { for (let i = 0; i < 3; i++) drawDroplet(p.g, 180 + 60 * i, 120 + ((i * 70 + ph * 40) % 260), 22, S.miss); },
        at(handAt(id, t, "L", "sci"), 0.06, 0.12, 0.08), 0.22);
    }
  }
  void cam;
  return out;
};
