// OWNER: agent c (cast + fx). Every EFFECT card for "Baby Memory" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state (thoughtAt, cakeAt, dreamAt, memFlight, workerAt, cellsAt, wipeAt, shelfAt, endAt) + cast contracts (headAt, signAt,
// photoPt). BUILT (agent c). THE HOOK-BAND GUARD: in the garden shots every card (the "?" puff, the static bubble, the shrug lines) is
// pushed DOWN on screen so its top stays below HOOK_CLEAR_Y + a margin (0.385) while the hook text can show (0-84, 680-718), and kept
// inside the frame x 0.06..0.94 (fxGuard). The spec:
//   THE "?" PUFF (shots 1 + 5; thoughtAt.q, story QPUFF_C / QPUFF_R): a round soft white cloud puff (glyph cloudPts / drawThought, ink rim) with
//     a bold ink "?" (glyph drawQuestion in its centre) floating above BEAN's head SCREEN-LEFT (never over his face, never in the hook band
//     0-75: its top below HOOK_CLEAR_Y in C1hook), a gentle loop-safe bob (thoughtAt.bob). 1 at frame 0 / 718; pops back 704-712 (THE LOOP).
//   THE STATIC THOUGHT BUBBLE (shot 1 72-104; thoughtAt.on / static / pop, THOUGHT_C / THOUGHT_R): on "You can't" the "?" puff SWELLS into a
//     full thought bubble (drawThought: two tiny trailing puffs toward his head) filled with grey TV STATIC + FOG (glyph drawStatic: the snow
//     changes on 2-frame steps (thoughtAt.static), never a per-frame strobe) and 2-3 BLANK white polaroid frames drifting in the fog (glyph
//     drawPolaroid "blank"); SETTLED ON 77; pops away as filled round puffs 98-104 (thoughtAt.pop: glyph drawPoof).
//   THE BIRTHDAY MEMORY BUBBLE (shot 2; cakeAt, CAKE_C / CAKE_R): a round memory bubble (drawThought, its trailing puffs down toward the AGE 3
//     board) with a BIRTHDAY CAKE inside (glyph drawCake: three candles (flicker), a tiny party hat beside it), SETTLED ON "three" 210
//     (cakeAt.on), round confetti dots (drawDot) drifting 210-226 (cakeAt.confetti). Never over the "AGE 3" letters.
//   THE DREAM BUBBLE (shot 3; dreamAt, DREAM_C / DREAM_R): baby BEAN's dream: the same cloud floating up beside his head SCREEN-RIGHT
//     (dreamAt.on, bob), trailing puffs toward his head, inside: a tiny cosy LIBRARY (three little shelf units of colourful polaroids, a gold
//     star: dreamAt.lib); it swells with the push (dreamAt.grow); its screen spot must match DREAM_SCR (THE CLOUD WIPE starts there: the cam
//     pass + you align it). A few tiny "z" puffs are NOT used (no letters): two tiny gold stars twinkle instead.
//   THE MOMENT SPARKLES (shot 3; memFlight.flash): small sparkles (drawSparkle) round each polaroid's birth + pop TICKS (drawTicks) on the
//     duck's squeak (toyAt.duck) and the drawer slam (memAt.slam 272).
//   THE "SO FAST" FX (shot 4; workerAt.zip, cellsAt, cellPop.ring): speed lines (drawSpeedLines) behind each zipping worker 488-507, pop ticks
//     round the newest cells (cellPop.ring > 0.3), the rewire CLACK ticks at the row ends ON 528 (shelfAt.lock); the bot's SWISH streaks
//     (wipeAt.swish: short soft white arcs along the blade, never lines across the frame) + a sparkle on each wiped row.
//   SHOT 5: THE POOF (endAt.poof 682-690: glyph drawPoof, FILLED puffs at the FOLLOW board's centre); a tiny "!"-free sweat drop is NOT used in
//     the meme (deadpan); two little sparkles on the photo when photo-baby starts waving (600-604).
// Rules: nothing pops on one frame (scale / ease); no words except "?"; nothing in the watermark corner; nothing over a face.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, BM_PAL, QPUFF_R, THOUGHT_R, CAKE_R, DREAM_R, NEURON_N, ROW_N, CELL_N, SHELF_ROWS, SHELF_W, SHELF_X, SHELF_Y0, SHELF_ROW_H, SHELF_Z,
  LIBRARY, thoughtAt, qpuffPt, thoughtPt, cakeAt, cakePt, dreamAt, dreamPt, memFlight, MEM_FLIGHTS, memAt, cabSlotPt, toyAt, DUCK_C, NURSERY,
  workerAt, workerSoles, cellPop, shelfAt, wipeAt, hookAt, rowAt, memeAt, endAt, HOOK_CLEAR_Y,
} from "./story";
import { signAt, headAt, photoPt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawThought, drawQuestion, drawStatic, drawCake, drawSpeedLines, drawPoof, drawSparkle, drawDot, drawTicks } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
/** the top of the frame that stays clear in the garden while the hook can show (HOOK_CLEAR_Y + a margin) */
const HOOK_GUARD = HOOK_CLEAR_Y + 0.015;
/** (THE HOOK-BAND GUARD) move a camera-facing card centre P (world, half-height r m) DOWN on screen until its top is below `top` (a fraction
 *  of the frame height) and inside x 0.06..0.94 (shot camera at frame f) */
export const fxGuard = (id: number, f: number, P: V3, r: number, top: number): V3 => {
  const B = camB(id, Math.max(0, f)), [x, y, d] = ndc(B, P);
  if (d <= 0.05) return P;
  const vh = visH(B, d), rf = r / vh, yTop = (1 - y) / 2 - rf;
  let dyW = 0, dxW = 0;
  if (yTop < top) dyW = -(top - yTop) * vh;
  const xf = (x + 1) / 2, vw = vh * (1080 / 1920), rx = r / vw;
  if (xf - rx < 0.06) dxW = (0.06 - (xf - rx)) * vw; else if (xf + rx > 0.94) dxW = -((xf + rx) - 0.94) * vw;
  return [P[0] + B.U[0] * dyW + B.R[0] * dxW, P[1] + B.U[1] * dyW + B.R[1] * dxW, P[2] + B.U[2] * dyW + B.R[2] * dxW];
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 5: THE "?" PUFF, THE STATIC BUBBLE, THE SHRUG LINES, THE PHOTO SPARKLES, THE POOF ----
  if (id === 1 || id === 5) {
    const Th = thoughtAt(id, t), hookUp = id === 1 ? f < 86 : f > 676;
    const guard = (P: V3, r: number) => (hookUp ? fxGuard(id, f, P, r, HOOK_GUARD) : fxGuard(id, f, P, r, 0.08));
    if (Th.q > 0.01) {
      const w = QPUFF_R * 2.6 * Th.q, P = guard(at(qpuffPt(), 0, 0.02 * Th.bob, 0), QPUFF_R * 1.3);
      card(`qpuff|${q8(Th.q)}`, (p) => { drawThought(p.g, 256, 240, 170, 330, 470); drawQuestion(p.g, 256, 240, 110); }, P, w);
    }
    if (Th.on > 0.01) {
      const P = fxGuard(id, f, at(thoughtPt(), -0.1, 0.02 * Th.bob, 0), THOUGHT_R * 1.2, 0.08);   // cam pass: the hook is out by 75, so the static bubble floats ABOVE-left of his head (never over his face), 0.1 m further screen-left
      card(`static|${q8(Th.on)}|${Th.static}`, (p) => drawThought(p.g, 256, 230, 190, 330, 480, (g) => drawStatic(g, 256, 230, 200, Th.static)), P, THOUGHT_R * 2.4 * Th.on);
    }
    if (Th.pop > 0.01 && Th.pop < 0.999) card(`tpop|${q8(Th.pop)}`, (p) => drawPoof(p.g, 256, 256, 220, Th.pop), fxGuard(id, f, at(thoughtPt(), -0.1, 0, 0), THOUGHT_R * 1.2, 0.08), THOUGHT_R * 2.4);
    if (id === 1) {
      // THE SHRUG LINES: little ink ticks fanning up off the top of every shrugging head 105-118 (above the hair: never over a face)
      const k = Math.min(1, hookAt(id, t).shrug) * (f < 112 ? 1 : Math.max(0, 1 - (f - 112) / 8));
      if (k > 0.02 && f >= 104) {
        const heads: V3[] = [headAt(id, t), ...Array.from({ length: ROW_N }, (_, i) => (rowAt(id, t, i).on ? headAt(id, t, `f${i}` as "f0") : null)).filter((v): v is V3 => !!v)];
        heads.forEach((H, i) => card(`shrugT|${q8(k)}|${i % 2}`, (p) => drawTicks(p.g, 256, 300, 120, 60, k, i % 2, -Math.PI * 0.82, -Math.PI * 0.18, 3), at(H, 0, 0.3, 0.04), 0.5));
      }
    }
    if (id === 5) {
      const E = endAt(id, t), Sg = signAt(id, t), M = memeAt(id, t), Ph = photoPt(id, t);
      // photo-baby starts waving (600-606): two little sparkles at the photo's top corners
      const sp = f >= 599 && f < 610 ? Math.sin(Math.PI * (f - 599) / 11) : 0;
      if (sp > 0.02 && Ph && M.wave > 0) for (const sd of [-1, 1]) card(`phSpk|${q8(sp)}|${sd}`, (p) => drawSparkle(p.g, 256, 256, 180, sp, BM_PAL.spark), at(Ph.C, sd * 0.13, 0.15, 0.06), 0.09);
      if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(Sg, 0, 0, 0.05), 0.62);
    }
  }
  // ---- shot 2: THE BIRTHDAY MEMORY BUBBLE ----
  if (id === 2) {
    const Ck = cakeAt(id, t);
    if (Ck.on > 0.01) card(`cake|${q8(Ck.on)}|${Math.floor(Ck.flicker / 3)}`, (p) => drawThought(p.g, 256, 220, 180, 256, 480, (g) => drawCake(g, 256, 240, 200, Ck.flicker)), cakePt(), CAKE_R * 2.4 * Ck.on);
    if (Ck.confetti > 0.01 && Ck.confetti < 1) card(`confetti|${q8(Ck.confetti)}`, (p) => { for (let i = 0; i < 9; i++) drawDot(p.g, 50 + 52 * i, 110 + 300 * Ck.confetti + 40 * Math.sin(i * 2.1), 20, 1 - Ck.confetti, [BM_PAL.cellA, BM_PAL.cellB, BM_PAL.cellC, BM_PAL.cellD][i % 4]); }, at(cakePt(), 0, -0.1, 0.05), 0.7);
  }
  // ---- shot 3: THE MOMENT SPARKLES, THE SQUEAK + SLAM TICKS, THE DREAM BUBBLE ----
  if (id === 3) {
    for (let k = 0; k < MEM_FLIGHTS.length; k++) {
      const Fm = memFlight(k, id, t);
      if (Fm.flash > 0.05) card(`flash|${q8(Fm.flash)}|${k % 2}`, (p) => { drawSparkle(p.g, 256, 256, 170, Fm.flash); drawSparkle(p.g, 120, 150, 70, Fm.flash, BM_PAL.sparkGold); drawSparkle(p.g, 400, 170, 60, Fm.flash, BM_PAL.cellB); }, at(Fm.pos, 0, 0, 0.05), 0.3);
    }
    const dk = toyAt(id, t).duck;
    if (dk > 0.05) card(`squeak|${q8(dk)}`, (p) => drawTicks(p.g, 256, 300, 120, 80, dk, 0, -Math.PI * 0.9, -Math.PI * 0.1, 5), at(NURSERY, DUCK_C[0], 0.2, DUCK_C[2] + 0.05), 0.35);
    const sl = memAt(id, t).slam;
    if (sl > 0.05) card(`slam|${q8(sl)}`, (p) => drawTicks(p.g, 256, 256, 150, 90, sl, 1, -Math.PI, 0, 7), at(cabSlotPt(), 0, 0.05, 0.08), 0.75);
    const D = dreamAt(id, t);
    if (D.on > 0.01) card(`dream|${q8(D.on * D.grow)}|${q8(D.lib)}|${Math.floor(f / 3) % 4}`, (p) => drawThought(p.g, 256, 220, 180, 120, 470, (g) => {
      g.globalAlpha = D.lib;
      [BM_PAL.folderA, BM_PAL.folderC, BM_PAL.folderD].forEach((c, i) => {
        g.fillStyle = BM_PAL.shelf; g.fillRect(150 + i * 75, 160, 60, 125); g.strokeStyle = BM_PAL.ink; g.lineWidth = 3; g.strokeRect(150 + i * 75, 160, 60, 125);
        g.fillStyle = c; g.fillRect(157 + i * 75, 168, 46, 48); g.fillStyle = BM_PAL.polaroid; g.fillRect(160 + i * 75, 226, 40, 50);
      });
      drawSparkle(g, 256, 128, 26, 0.6 + 0.4 * Math.sin(f * 0.3), BM_PAL.sparkGold);
      drawSparkle(g, 140, 140, 14, 0.5 + 0.5 * Math.sin(f * 0.3 + 2), BM_PAL.spark); drawSparkle(g, 372, 150, 14, 0.5 + 0.5 * Math.sin(f * 0.3 + 4), BM_PAL.spark);
    }), at(dreamPt(), 0, 0.02 * D.bob, 0), DREAM_R * 2.4 * D.on * D.grow);
  }
  // ---- shot 4: SPEED LINES, MARCH DUST, CELL POP STARS, CLACK TICKS, SQUEEGEE SHINE ----
  if (id === 4) {
    for (let i = 0; i < NEURON_N; i++) {
      const W = workerAt(id, t, i);
      if (!W.on) continue;
      const S = workerSoles(id, t, i);
      if (W.zip > 0.05) card(`speed|${q8(W.zip)}|${i % 2}`, (p) => drawSpeedLines(p.g, 256, 256, i % 2 ? Math.PI : 0, 200, 150, W.zip), at(S, (i % 2 ? 0.28 : -0.28), 0.42, 0.05), 0.42);
      // little round dust puffs at the feet on each march step (417-445)
      if (!Number.isNaN(W.walk)) { const ph = ((W.walk + 3 * i) % 10) / 10; if (ph < 0.6) card(`dust|${q8(ph / 0.6)}`, (p) => drawPoof(p.g, 256, 300, 160, 0.15 + 0.8 * (ph / 0.6), 4), at(S, (i < 2 ? -0.12 : 0.12), 0.04, 0.06), 0.24); }
    }
    // POP STARS round each fresh cell (cellPop.ring): ticks + a little sparkle (never strands)
    for (let i = 0; i < CELL_N; i++) {
      const c = cellPop(i, id, t);
      if (!c.on || c.ring < 0.3) continue;
      card(`cpop|${q8(c.ring)}|${i % 2}`, (p) => { drawTicks(p.g, 256, 256, 120, 70, c.ring, i % 2, -Math.PI, Math.PI, 7); drawSparkle(p.g, 380, 140, 50, c.ring, [BM_PAL.cellA, BM_PAL.cellB, BM_PAL.cellC, BM_PAL.cellD][c.hue]); }, at(c.pos, 0, 0, 0.06), 0.32);
    }
    // THE REWIRE CLACK (528): ticks + dust puffs at both ends of every middle-unit row
    const lk = shelfAt(id, t, 1, 0).lock;
    if (lk > 0.05) for (let r = 0; r < SHELF_ROWS; r++) for (const sd of [-1, 1]) {
      const P = at(LIBRARY, SHELF_X[1] + sd * (SHELF_W / 2 + 0.05), SHELF_Y0 + r * SHELF_ROW_H + 0.22, SHELF_Z + 0.12);
      card(`clack|${q8(lk)}|${sd}`, (p) => { drawTicks(p.g, 256, 256, 90, 80, lk, r % 2, sd > 0 ? -Math.PI * 0.45 : Math.PI * 0.55, sd > 0 ? Math.PI * 0.45 : Math.PI * 1.45, 4); drawPoof(p.g, 256, 330, 90, Math.min(0.98, 1 - lk * 0.9), 3); }, P, 0.34);
    }
    // THE SQUEEGEE SHINE: a sparkle + a short soft white arc trailing the blade on each swish (never a line across the frame)
    const Wp = wipeAt(id, t);
    if (Wp.on && Wp.row >= 0) {
      const sw = Math.max(0.35, Wp.swish), dir = Wp.blade > 0 ? 1 : -1;
      card(`shine|${q8(sw)}|${dir}`, (p) => {
        const g = p.g; g.save(); g.lineCap = "round"; g.globalAlpha = 0.8 * sw; g.strokeStyle = "#ffffff"; g.lineWidth = 16;
        for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(256 - dir * 60, 300 + k * 26, 150 - k * 20, dir > 0 ? Math.PI * 1.05 : Math.PI * 1.55, dir > 0 ? Math.PI * 1.45 : Math.PI * 1.95); g.stroke(); }
        g.restore(); drawSparkle(g, 256 - dir * 170, 220, 60, sw);
      }, at(Wp.bot, -dir * 0.35, -0.02, 0.1), 0.5);
    }
  }
  void cam;
  return out;
};
