// OWNER: agent c (cast + fx). Every EFFECT card for "Bones" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state (puffAt, aliveAt, munchAt, buildAt, crewAt, endAt, memeAt, buddyAt) + cast contracts (headAt, handAt, signAt, hatAt, badgeAt) +
// body contracts (brickBodyAt, biteBrickAt, layBrickAt). LEAD PLACEHOLDER (rough cards at the right spots). The spec:
//   THE "?" PUFF (shots 1 + 4; puffAt + story puffPt / PUFF_R; glyph drawPuff): a small white thought puff (ink rim) with a bold ink "?",
//     beside BEAN's head SCREEN-RIGHT, never over a face, below the hook text; bobs gently (puffAt.bob); pops away 64-70 (round FILLED puffs,
//     glyph drawPoof), returns 648-656 in shot 4 = frame 0 (THE LOOP).
//   THE ALIVE SPARKLES (shot 1, 130-144; aliveAt.spark): 3 small warm sparkles (drawSparkle) popping round the waking bone brick (never over
//     the "DEAD ROCK" plate).
//   THE CRUMBS (shot 2; munchAt.crumb after each bite): 4-6 tiny cream crumb dots + one sparkle (drawDot + drawSparkle) puffing off the bitten
//     brick at chest height, falling a little and fading (6 frames): cute, clean, never gritty.
//   THE GLEAMS (shot 2; buildAt.gleam after each lay): one bright sparkle on the freshly laid white brick.
//   THE HELLO TICKS (shot 2, 151-167; crewAt.pop): little pop ticks (drawTicks) as each worker pops up.
//   THE CONFETTI (shot 4, 505-522; endAt.confetti): a burst of round + square confetti (drawConfetti) from the party hat, drifting down round
//     BEAN + the buddy (never covering a face or the "30" badge on 505).
//   THE TEAR GLINT (shot 4, 552-574; memeAt.tear / roll): ONE tiny white sparkle riding on BEAN's cartoon tear (the tear itself is cast's).
//   THE POOF (shot 4, 626-634; endAt.poof: drawPoof, FILLED puffs at the FOLLOW board, the party hat, the "30" badge + the buddy's "10" badge).
// Rules: nothing pops on one frame (scale / ease); no words except "?"; nothing in the watermark corner (top-left); nothing over a face; no
// tube / worm shapes; no bone shapes.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, PUFF_R, puffAt, puffPt, aliveAt, brickPt, munchAt, buildAt, endAt, memeAt, buddyAt, MUNCH_BITES, BUILD_LAYS, oldBrickPt, newBrickPt } from "./story";
import { signAt, headAt, hatAt, badgeAt, handAt } from "./cast";
import { drawPuff, drawSparkle, drawDot, drawPoof, drawConfetti } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 4: THE "?" PUFF ----
  if (id === 1 || id === 4) {
    const Pu = puffAt(id, t);
    if (Pu.on > 0.01) card(`puff|${q8(Pu.on)}`, (p) => drawPuff(p.g, 256, 256, 200, 1), at(puffPt(), 0, 0.02 * Pu.bob, 0), PUFF_R * 2.4 * Pu.on);
    if (id === 1 && f >= 64 && f < 72) { const k = (f - 64) / 8; card(`puffpoof|${q8(k)}`, (p) => drawPoof(p.g, 256, 256, 200, k), puffPt(), PUFF_R * 2.6); }
  }
  // ---- shot 1: THE ALIVE SPARKLES ----
  if (id === 1) {
    const A = aliveAt(id, t);
    if (A.spark > 0.02) card(`alive|${q8(A.spark)}`, (p) => { drawSparkle(p.g, 120, 200, 60, A.spark); drawSparkle(p.g, 400, 150, 70, A.spark); drawSparkle(p.g, 300, 420, 45, A.spark); },
      at(brickPt(), 0, 0.08, 0.2), 0.5);
  }
  // ---- shot 2: CRUMBS + GLEAMS ----
  if (id === 2) {
    const M = munchAt(t), Bu = buildAt(t);
    if (M.crumb > 0.02) {
      const k = MUNCH_BITES.filter((b) => f >= b).length - 1, P = oldBrickPt(Math.max(0, k));
      card(`crumb|${q8(M.crumb)}`, (p) => { for (let i = 0; i < 5; i++) drawDot(p.g, 140 + 55 * i, 200 + ((i * 97) % 120) + (1 - M.crumb) * 120, 18, M.crumb, "#fff4dc"); drawSparkle(p.g, 256, 160, 50, M.crumb); },
        at(P, 0, 0.08, 0.15), 0.3);
    }
    if (Bu.gleam > 0.02) {
      const k = BUILD_LAYS.filter((b) => f >= b).length - 1, P = newBrickPt(Math.max(0, k));
      card(`gleam|${q8(Bu.gleam)}`, (p) => drawSparkle(p.g, 256, 256, 120, Bu.gleam), at(P, 0.05, 0.06, 0.15), 0.22);
    }
  }
  // ---- shot 4: CONFETTI, THE TEAR GLINT, THE POOF ----
  if (id === 4) {
    const E = endAt(id, t), Me = memeAt(id, t), Bd = buddyAt(id, t);
    if (E.confetti > 0) card(`confetti|${Math.floor(f)}`, (p) => drawConfetti(p.g, 256, 256, 240, E.confetti, 18), at(headAt(id, t), 0, 0.15, 0.25), 1.1);
    if (Me.tear > 0.05) card(`tear|${q8(Me.tear)}|${q8(Me.roll)}`, (p) => drawSparkle(p.g, 256, 256, 110, Me.tear), at(headAt(id, t), -0.09, 0.02 - 0.12 * Me.roll, 0.24), 0.06);
    if (E.poof > 0.01 && E.poof < 0.999) {
      for (const [k, P] of [["sign", signAt(id, 626 / FPS)], ["hat", hatAt(id, 626 / FPS)], ["badge", badgeAt(id, 626 / FPS)]] as [string, V3 | null][])
        if (P) card(`poof${k}|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(P, 0, 0, 0.05), k === "sign" ? 0.5 : 0.28);
      if (Bd.poof > 0.01) card(`poof10|${q8(Bd.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, Bd.poof), at(handAt(id, t, "R", "buddy"), 0.1, 0.05, 0.08), 0.3);
    }
  }
  void cam;
  return out;
};
