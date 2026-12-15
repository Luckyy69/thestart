// OWNER: agent c (cast + fx). Every EFFECT card for "Stomach Eats Itself" (camera-facing canvas cards, ink outlines), pure functions of
// (id, t) keyed off story state (thoughtAt, tummyAt, chomperAt, crewAt, monAt, endAt, tileAt) + cast contracts (headAt, mouthAt, signAt,
// burgerPt). BUILT (agent c): everything below + THE FIZZ sparkles (shot 2 72-90 at the splash), THE BOING ticks (shot 3 ON 296 at
// slimeAt.hitPt), a startled "!" BADGE above Tummy on "Now" (332-346: a drawn bar + dot shape, not a text glyph), Tummy's brow-wipe sweat
// flick (570-578), BEAN's horror sweat drop in shots 1 + 5 (equal at 0 / 687). The spec:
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
import {
  V3, FPS, SM_PAL, THOUGHT_R, thoughtAt, thoughtPt, tummyAt, chomperAt, crewAt, CREW_N, crewSoles, endAt, hookAt, tilePt, burgerAt, splashAt,
  slimeAt, monAt, MON_YAW, CRUMBLES, TILE_COLS, TILE_ROWS, TILE_X0, TILE_W, TILE_S, rebuildF, cycSin, hash2, GROUND_Y, k1,
} from "./story";
import { signAt, headAt, mouthAt } from "./cast";
import { drawThought, drawQuestion, drawChomper, drawSpeedLines, drawPoof, drawSparkle, drawSweat, drawTicks } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const INK = SM_PAL.ink;
const C128 = { cw: 128, ch: 128 };
/** a round ink-rimmed CRUMB (tile pink / bun gold) */
const crumb = (g: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = Math.max(2, r * 0.22); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.25, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill(); g.restore();
};
/** THE MINI TUMMY in the thought bubble: a lime pool with round bubbles, the WIDE round pink kidney-bean tummy waist-deep in it (hard hat + a hi-vis collar), one eye
 *  WINKING (a happy closed arc) by wink 0..1, a cheeky closed smile (no tongue), rosy cheeks */
const miniTummy = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, wink: number, f: number) => {
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  const lw = Math.max(2.5, s * 0.06), py = cy + s * 0.75;
  // the pool back
  g.beginPath(); g.ellipse(cx, py, s * 1.55, s * 0.42, 0, 0, Math.PI * 2); g.fillStyle = SM_PAL.acidDk; g.fill(); g.lineWidth = lw; g.stroke();
  g.beginPath(); g.ellipse(cx, py + s * 0.04, s * 1.42, s * 0.33, 0, 0, Math.PI * 2); g.fillStyle = SM_PAL.acid; g.fill();
  // the bean body (waist-deep) + the vest collar
  g.save(); g.beginPath(); g.rect(cx - 3 * s, cy - 3 * s, 6 * s, 3 * s + py - cy + s * 0.05); g.clip();
  g.beginPath(); g.ellipse(cx, cy + s * 0.32, s * 0.98, s * 0.7, 0, 0, Math.PI * 2); g.fillStyle = SM_PAL.tummy; g.fill(); g.lineWidth = lw; g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy + s * 0.32, s * 0.98, s * 0.7, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = SM_PAL.vest; g.beginPath(); g.moveTo(cx - s, cy + s * 0.5); g.lineTo(cx - s * 0.22, cy + s * 0.5); g.lineTo(cx, cy + s * 0.78); g.lineTo(cx + s * 0.22, cy + s * 0.5); g.lineTo(cx + s, cy + s * 0.5); g.lineTo(cx + s, cy + 2 * s); g.lineTo(cx - s, cy + 2 * s); g.closePath(); g.fill(); g.lineWidth = lw * 0.8; g.stroke();
  g.restore(); g.restore();
  // the face
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(cx + sx * s * 0.36, cy + s * 0.18, s * 0.12, s * 0.07, 0, 0, Math.PI * 2); g.fillStyle = "rgba(255,120,140,0.55)"; g.fill(); }
  const ey = cy - s * 0.02;
  // his RIGHT eye (screen-left): round + open with a glint
  g.beginPath(); g.ellipse(cx - s * 0.22, ey, s * 0.1, s * 0.13, 0, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(cx - s * 0.25, ey - s * 0.05, s * 0.035, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  // his LEFT eye (screen-right): open -> THE WINK (a happy closed arc)
  const w = cl(wink);
  if (w < 0.5) { g.beginPath(); g.ellipse(cx + s * 0.22, ey, s * 0.1, s * 0.13 * (1 - 1.6 * w), 0, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  else { g.beginPath(); g.arc(cx + s * 0.22, ey + s * 0.04, s * 0.1, Math.PI * 1.1, Math.PI * 1.9); g.lineWidth = lw * 1.1; g.stroke(); }
  g.beginPath(); g.arc(cx + s * 0.03, cy + s * 0.2, s * 0.17, 0.25, Math.PI - 0.55); g.lineWidth = lw; g.stroke();
  // the hard hat (seated on the broad round crown)
  g.save(); g.translate(0, s * 0.04);
  g.beginPath(); g.moveTo(cx - s * 0.55, cy - s * 0.42); g.quadraticCurveTo(cx - s * 0.5, cy - s * 0.98, cx, cy - s * 0.98); g.quadraticCurveTo(cx + s * 0.5, cy - s * 0.98, cx + s * 0.55, cy - s * 0.42); g.closePath();
  g.fillStyle = SM_PAL.hat; g.fill(); g.lineWidth = lw; g.stroke();
  g.beginPath(); g.ellipse(cx, cy - s * 0.42, s * 0.72, s * 0.08, 0, 0, Math.PI * 2); g.fillStyle = SM_PAL.hat; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(cx - s * 0.32, cy - s * 0.6); g.quadraticCurveTo(cx - s * 0.3, cy - s * 0.82, cx - s * 0.12, cy - s * 0.88); g.lineWidth = lw * 0.9; g.strokeStyle = "rgba(255,255,255,0.7)"; g.stroke(); g.strokeStyle = INK; g.restore();
  // the pool front lip + round bubbles (loop-safe drift)
  g.beginPath(); g.ellipse(cx, py + s * 0.12, s * 1.42, s * 0.22, 0, 0, Math.PI); g.fillStyle = SM_PAL.acid; g.fill();
  g.beginPath(); g.ellipse(cx - s * 0.6, py + s * 0.12, s * 0.35, s * 0.05, 0, 0, Math.PI * 2); g.fillStyle = "rgba(232,255,160,0.8)"; g.fill();
  for (let i = 0; i < 5; i++) {
    const ph = (((f / 23 + i * 0.37) % 1) + 1) % 1, bx = cx + (i - 2) * s * 0.55 + s * 0.12 * Math.sin(i * 2.1), by = py + s * 0.1 - ph * s * 0.35, r = s * (0.06 + 0.03 * (i % 2));
    g.globalAlpha = Math.sin(ph * Math.PI);
    g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.acidHi; g.fill(); g.lineWidth = lw * 0.6; g.stroke();
  }
  g.restore();
};
/** a startled "!" BADGE: a sunny round badge with a drawn ink bar + dot (a shape, not a font glyph), k 0..1 */
const drawBang = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.hazard; g.fill(); g.lineWidth = r * 0.1; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(cx - r * 0.16, cy - r * 0.62); g.lineTo(cx + r * 0.16, cy - r * 0.62); g.lineTo(cx + r * 0.09, cy + r * 0.18); g.lineTo(cx - r * 0.09, cy + r * 0.18); g.closePath(); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(cx, cy + r * 0.45, r * 0.13, 0, Math.PI * 2); g.fill();
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 5: THE THOUGHT BUBBLE (+ mini Tummy), BEAN's horror sweat, THE POOF, THE BITE CRUMBS ----
  if (id === 1 || id === 5) {
    const Th = thoughtAt(id, t), sc = Th.on * Th.grow;
    if (sc > 0.01) {
      const wink = Th.wink, fb = Math.round(f) % 23;
      card(`thought|${q8(wink)}|${fb}`, (p) => drawThought(p.g, 300, 220, 180, 120, 470, (g) => miniTummy(g, 300, 205, 90, wink, fb)), (id === 5 && f < 610 ? at(thoughtPt(), -0.5, 0.3 + 0.03 * Th.bob, 0) : at(thoughtPt(), 0, 0.03 * Th.bob, 0)), THOUGHT_R * 2.4 * sc * (id === 5 && f < 610 ? 0.8 : 1));   // (qa) the 595 pop sits fully inside C5follow (above-right of his head)
    }
    const hor = id === 1 ? hookAt(id, t).horror : endAt(id, t).horror;
    if (hor > 0.02) {
      const H = headAt(id, t), d = 0.01 * cycSin(f, 2);
      card(`bsweat|${q8(hor)}`, (p) => drawSweat(p.g, 64, 64, 100, hor), at(H, -0.25, 0.12 - d, 0.05), 0.09 * Math.min(1, hor * 1.3), 0.09 * Math.min(1, hor * 1.3), C128);
    }
    if (id === 5) {
      const E = endAt(id, t), Sg = signAt(id, t);
      if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof, 7), at(Sg, 0, 0, 0.05), 0.6);
      if (f >= 666 && f < 680) {
        const u = (f - 666) / 14;
        card(`bcrumbs|${Math.round(f)}`, (p) => { const S0 = [[120, 60, 140, 0.9], [230, 20, 210, 1.2], [330, 90, 170, 1.0], [190, 150, 260, 0.8]]; for (const [x0, y0, vx, g] of S0) crumb(p.g, x0 + vx * u * 0.6, y0 + 380 * g * u * u + 40 * u, 26, SM_PAL.bun, 1 - u * u); }, at(mouthAt(id, t), 0.17, -0.14, 0.32), 0.26);
      }
    }
  }
  // ---- shot 2: THE FIZZ at the splash + THE MONITOR SWEAT DROP ----
  if (id === 2) {
    const Bg = burgerAt(id, t);
    if (Bg.fizz > 0.02) card(`fizz|${Math.round(f) % 8}|${q8(Bg.fizz)}`, (p) => { for (let i = 0; i < 6; i++) { const tw = 0.5 + 0.5 * Math.sin(f * 1.3 + i * 2.2), a = i * 1.05 + 0.3; drawSparkle(p.g, 256 + Math.cos(a) * 170, 256 + Math.sin(a) * 120, 34 * tw, Bg.fizz); } }, at(Bg.pos, 0, 0.18, 0.1), 0.7);
    const Mo = monAt(id, t);
    if (Mo.sweat > 0.02) {
      const H = headAt(id, t, "monBean"), rt: V3 = [Math.cos(MON_YAW), 0, -Math.sin(MON_YAW)], n: V3 = [Math.sin(MON_YAW), 0, Math.cos(MON_YAW)], dy = 0.02 * sm((f - 158) / 29);
      card(`msweat|${q8(Mo.sweat)}`, (p) => drawSweat(p.g, 64, 64, 100, Mo.sweat), [H[0] + rt[0] * 0.13 + n[0] * 0.09, H[1] + 0.06 - dy, H[2] + rt[2] * 0.13 + n[2] * 0.09], 0.045, 0.045, C128);
    }
  }
  // ---- shot 3: THE "?" POP, THE BOING, THE "!" BADGE, THE CRUMBLE DUST ----
  if (id === 3) {
    const T = tummyAt(id, t), sh = T.shrug;
    if (sh > 0.02) card(`q|${q8(sh)}`, (p) => drawQuestion(p.g, 256, 256, 200, sh), at(headAt(id, t, "tummy"), -0.62, 0.62, 0.05), 0.72 * Math.min(1, sh * 1.15));   // (qa A2) >= 6 % of the frame in the wide C3wall, up-left clear of the face
    const al = Math.max(T.alarm, k1(f, [[329, 0], [332, 1], [346, 1]])) * (1 - T.worry);   // (qa A2) settled ON "Now" 332
    if (al > 0.02) card(`bang|${q8(al)}`, (p) => drawBang(p.g, 256, 256, 200, al), at(headAt(id, t, "tummy"), -0.62, 0.62, 0.05), 0.68 * Math.min(1, al * 1.2));   // (qa A2)
    const Sp = splashAt(id, t);
    if (Sp.boing > 0.03) card(`boing|${q8(Sp.boing)}`, (p) => drawTicks(p.g, 256, 256, 110, 90, Sp.boing, 0, 0, Math.PI * 2 * 7 / 8, 8), at(slimeAt(id, t).hitPt, 0, 0, 0.1), 0.55);
    for (const [c, r, f0] of CRUMBLES) {
      const u = (f - (f0 + 12)) / 12;
      if (u < 0 || u >= 1) continue;
      const P: V3 = [tilePt(c, r)[0], GROUND_Y + 0.1, tilePt(c, r)[2] + 0.22];
      card(`dust|${c}|${r}|${q8(u)}`, (p) => { drawPoof(p.g, 256, 256, 170, 0.1 + 0.85 * u, 5); for (let i = 0; i < 4; i++) crumb(p.g, 256 + (i - 1.5) * 90 * (0.5 + u), 300 - 120 * Math.sin(Math.PI * u) * (0.6 + 0.2 * i), 18, SM_PAL.tile, 1 - u); }, P, 0.42);
    }
  }
  // ---- shots 3 + 4: THE CHOMPER BUBBLES (+ the round crumbs from each bite) ----
  if (id === 3 || id === 4) {
    for (const Ch of chomperAt(id, t)) {
      const P = at(tilePt(Ch.c, Ch.r), 0.15 + Ch.dx, 0.15 + Ch.dy, 0.06), chomp = Math.max(0, 1 - Math.abs(f - Ch.f) / 3);
      card(`chomp|${q8(Ch.k)}|${q8(chomp)}`, (p) => drawChomper(p.g, 256, 256, 200, Ch.k, chomp), P, 0.28);   // (qa B7) a readable eater
      if (f >= Ch.f && f < Ch.f + 9) {
        const u = (f - Ch.f) / 9;
        card(`ccrumb|${Ch.c}|${Ch.r}|${q8(u)}`, (p) => { for (let i = 0; i < 3; i++) crumb(p.g, 200 + i * 60 + 40 * u * (i - 1), 120 + 300 * u * u + 30 * i, 22 - 3 * i, SM_PAL.tile, 1 - u * u); }, at(tilePt(Ch.c, Ch.r), 0.12, 0.02, 0.07), 0.2);
      }
    }
  }
  // ---- shot 4: THE TIME-LAPSE (speed lines, fresh-tile sparkles, the gleam), Tummy's brow-wipe sweat flick ----
  if (id === 4) {
    for (let i = 0; i < CREW_N; i++) {
      const z = crewAt(id, t, i).zip;
      if (z < 0.05) continue;
      const v = crewAt(id, t + 1 / FPS, i).x - crewAt(id, t - 1 / FPS, i).x, dir = v >= 0 ? 0 : Math.PI, k = z * Math.max(0.55, cl(Math.abs(v) / 0.03));
      if (k > 0.05) card(`speed|${i}|${q8(k)}|${dir ? 1 : 0}`, (p) => drawSpeedLines(p.g, 256, 256, dir, 200, 160, k, 4), at(crewSoles(id, t, i), 0, 0.75, -0.06), 0.62);
    }
    for (let c = 0; c < TILE_COLS; c++) for (let r = 0; r < TILE_ROWS; r++) {
      const u = (f - (rebuildF(c, r) + 3)) / 7;
      if (u < 0 || u >= 1 || hash2(c, r) > 0.5) continue;
      card(`fresh|${q8(u)}`, (p) => drawSparkle(p.g, 64, 64, 56 * Math.sin(Math.PI * u), 1), at(tilePt(c, r), TILE_S * 0.32, TILE_S * 0.32, 0.05), 0.14, 0.14, C128);
    }
    const gl = slimeAt(id, t).gloss;
    if (gl >= 0) for (let j = 0; j < 3; j++) {
      const x = TILE_X0 + cl(gl - 0.1 * j) * TILE_W, k = Math.sin(Math.PI * cl(gl * 1.2 - 0.1 * j));
      card(`gleam|${j}|${q8(k)}`, (p) => drawSparkle(p.g, 64, 64, 58, k), [tilePt(0, 0)[0] - TILE_X0 - TILE_S / 2 + x, tilePt(0, 2 + j)[1] + 0.05, tilePt(0, 0)[2] + 0.06], 0.11, 0.11, C128);
    }
    if (f >= 570 && f < 580) {
      const u = (f - 570) / 10, H = headAt(id, t, "tummy");
      card(`tflick|${q8(u)}`, (p) => { drawSweat(p.g, 120 - 60 * u, 120 + 40 * u * u, 70, 1 - u * u); drawSweat(p.g, 190 - 40 * u, 90 + 60 * u * u, 50, 1 - u * u); }, at(H, -0.36 - 0.1 * u, 0.14 - 0.1 * u * u, 0.06), 0.16);
    }
  }
  void cam;
  return out;
};
