// OWNER: agent c (cast + fx). Every EFFECT card for "Stomach Eats Itself" (camera-facing canvas cards, ink outlines), pure functions of
// (id, t) keyed off story state (thoughtAt, tummyAt, chomperAt, crewAt, monAt, endAt, tileAt) + cast contracts (headAt, mouthAt, signAt,
// burgerPt). LEAD PLACEHOLDER (rough cards at the right spots). The spec:
//   THE THOUGHT BUBBLE (shots 1 + 5; thoughtAt + story THOUGHT_C / THOUGHT_R; glyph drawThought): a soft white lobed cloud (ink rim, a lilac
//     shade at the bottom) above BEAN's head SCREEN-RIGHT, three shrinking round puffs trailing down toward his head (never touching his
//     face); INSIDE it a tiny TUMMY (the pink bean in his yellow hard hat + vest, waist-up) relaxing in a little lime ACID POOL with round
//     bubbles, WINKING at the lens (thoughtAt.wink: one eye a happy closed arc; the other round + open) and a cheeky smile (no tongue). Its
//     screen spot must match THOUGHT_SCR (the cloud wipe starts there): the cam pass + you align it. Shot 1 it swells (thoughtAt.grow) as the
//     camera pushes in; THE CLOUD WIPE (ov_cloud.tsx) takes over from 9. Shot 5: it POPS 595-600 (thoughtAt.pop: round puffs, filled), returns
//     676-684, the wink closes 681-686 = frame 0 (THE LOOP).
//   THE "?" POP (shot 3, 198-230; tummyAt.shrug): a big chunky "?" (glyph drawQuestion, cream with an ink rim) beside Tummy's head SCREEN-
//     RIGHT (away from the wall), SETTLED ON "eat itself" 208, shrinking away 222-230.
//   THE CHOMPER BUBBLES (shot 3 384-400 + shot 4 574-584; chomperAt + tilePt): tiny round lime bubbles with two dot eyes + a toothy grin (NO
//     tongue: glyph drawChomper) that pop up at a tile's corner, CHOMP ON the frame (the tile's bite notch appears the same frame: body) and
//     bob away; a few round crumbs (pink, tile-coloured) fall from each bite. Never worms, never tubes.
//   THE CRUMBLE DUST (shot 3 434-452; tileAt.fall): a small puff of round pink crumbs where each tile drops.
//   THE TIME-LAPSE (shot 4 512-542; crewAt.zip): speed lines (glyph drawSpeedLines) behind each zipping crew member, little sparkles as each
//     fresh tile lands (tileAt.fresh); THE GLEAM sparkles on the slime coat 536-546 (slimeAt.gloss).
//   THE MONITOR SWEAT DROP (shot 2 152-187; monAt.sweat): glyph drawSweat beside monitor-BEAN's head (inside the screen rect).
//   SHOT 5: THE POOF (endAt.poof 650-658: glyph drawPoof, FILLED puffs at the FOLLOW board's centre), THE BITE CRUMBS ON 666 (round bun
//     crumbs from the burger), a tiny worried sweat drop 676-687 beside BEAN's head (screen-left, never on his face).
// Rules: nothing pops on one frame (scale / ease); no words except "?" ; nothing in the watermark corner; nothing over a face.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, SM_PAL, THOUGHT_R, thoughtAt, thoughtPt, tummyAt, chomperAt, crewAt, CREW_N, crewSoles, endAt, tilePt } from "./story";
import { signAt, headAt, mouthAt } from "./cast";
import { drawThought, drawQuestion, drawChomper, drawSpeedLines, drawPoof, drawDot } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 5: THE THOUGHT BUBBLE (+ mini Tummy), THE POOF, THE BITE CRUMBS ----
  if (id === 1 || id === 5) {
    const Th = thoughtAt(id, t), sc = Th.on * Th.grow;
    if (sc > 0.01) {
      const wink = Th.wink;
      card(`thought|${q8(wink)}`, (p) => drawThought(p.g, 300, 220, 180, 120, 470, (g) => {
        g.fillStyle = SM_PAL.acid; g.beginPath(); g.ellipse(300, 290, 120, 36, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = SM_PAL.tummy; g.beginPath(); g.arc(300, 220, 52, 0, Math.PI * 2); g.fill();
        g.fillStyle = SM_PAL.hat; g.fillRect(250, 160, 100, 26);
        g.fillStyle = SM_PAL.ink; g.beginPath(); g.arc(282, 215, 7, 0, Math.PI * 2); g.fill();
        if (wink < 0.5) { g.beginPath(); g.arc(318, 215, 7, 0, Math.PI * 2); g.fill(); } else g.fillRect(310, 214, 16, 4);
      }), at(thoughtPt(), 0, 0.03 * Th.bob, 0), THOUGHT_R * 2.4 * sc);
    }
    if (id === 5) {
      const E = endAt(id, t), Sg = signAt(id, t);
      if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(Sg, 0, 0, 0.05), 0.5);
      if (E.chomp > 0.02) card(`crumbs|${q8(E.chomp)}`, (p) => { for (let i = 0; i < 5; i++) drawDot(p.g, 140 + 55 * i, 200 + 40 * ((i * 7) % 3), 30, E.chomp, SM_PAL.bun); }, at(mouthAt(id, t), 0.04, -0.06, 0.08), 0.16);
    }
  }
  // ---- shot 3: THE "?" POP ----
  if (id === 3) {
    const sh = tummyAt(id, t).shrug;
    if (sh > 0.02) card(`q|${q8(sh)}`, (p) => drawQuestion(p.g, 256, 256, 200, sh), at(headAt(id, t, "tummy"), 0.32, 0.18, 0.05), 0.3);
  }
  // ---- shots 3 + 4: THE CHOMPER BUBBLES ----
  if (id === 3 || id === 4) {
    for (const Ch of chomperAt(id, t)) {
      const P = at(tilePt(Ch.c, Ch.r), 0.15 + Ch.dx, 0.15 + Ch.dy, 0.06), chomp = Math.max(0, 1 - Math.abs(f - Ch.f) / 3);
      card(`chomp|${q8(Ch.k)}|${q8(chomp)}`, (p) => drawChomper(p.g, 256, 256, 200, Ch.k, chomp), P, 0.14);
    }
  }
  // ---- shot 4: THE TIME-LAPSE SPEED LINES ----
  if (id === 4) {
    for (let i = 0; i < CREW_N; i++) {
      const z = crewAt(id, t, i).zip;
      if (z > 0.05) card(`speed|${q8(z)}`, (p) => drawSpeedLines(p.g, 256, 256, 0, 220, 30, z), at(crewSoles(id, t, i), -0.35, 0.6, 0.05), 0.4);
    }
  }
  void cam;
  return out;
};
