// OWNER: agent c (cast + fx). Every EFFECT card of "Right Ear" (flat Canvas2D cards in the world), pure functions of (id, t). BUILT (agent c):
// the psst = 3 short SWISH ARCS fanning from BEAN's cupped hand toward the friend's right ear + travelling sparkle-dots (never a stream);
// the friend's "?" puff (shot 1 skeptic, beside his head away from BEAN); the ear tags; the favor bubble; the ding; A's little "YES!" pop
// (295-330); THE SAD-TROMBONE DROOP LINES beside the LEFT EAR bar's sad face (333-389); round music notes drifting up the club's side walls;
// the sparkle path (separate dots + tiny 4-point sparkles, gaps) + the request card + "YES!" + the stamp ticks; the friend's "YES!" bubble +
// its pop sparkles; THE MEME's "boing" ticks above BEAN's brows on each wiggle peak; the poof. The spec:
//   THE PSST (shots 1 + 4; hookAt.psst / endAt.psst; cast mouthAt + handAt(L) + cast_re_chars earAt("friend")): 4-6 small round SPARKLE-DOTS
//     (glyph drawDot, + a tiny drawSparkle or two) drifting from BEAN's cupped hand across the hand's-width gap INTO the friend's RIGHT ear
//     (separate dots with gaps, travelling on their phase: NEVER a line, a stream, a tube or a breath cloud); 0.6 at frame 0 == 709.
//   THE EAR TAGS (shot 2; earTagAt; earAt("a") / earAt("b")): glyph drawTag: a mint "R" beside STRANGER A's RIGHT ear (pointer toward the
//     ear), a coral "L" beside STRANGER B's LEFT ear; >= 6 % in C2board, SETTLED on 255 / 323, never over a face (beside / just above the ear,
//     on the far side from the scientist's head).
//   THE FAVOR BUBBLE (shot 2; scientistAt.favor; cast headAt("sci")): glyph drawBubble "charger?" (the charger icon + "?") above the scientist's
//     head, SETTLED ON 204, shrinks away 214-222.
//   THE DING (shot 2 ON 295; yesAt.ding; body boardBodyAt.rTop): a burst of 3-5 gold sparkles + short ticks at the RIGHT EAR bar's top
//     (they must not hide the bar top or the label).
//   THE SPARKLE PATH + THE REQUEST CARD (shot 3; pathAt; story pathPt / PATH_PTS / REQ_END / REQ_W / REQ_H): THE CARD = a white speech-bubble
//     card (glyph drawBubble "charger?", REQ_W x REQ_H, camera-facing), scale pathAt.card, at pathPt(pathAt.u) (squeezing in through the ear
//     window 440-446, flying 452-493, settled at REQ_END from 493). THE TRAIL = a DOTTED PATH of glowing round sparkle-dots (drawDot, ~0.05 m
//     apart, 0.03-0.04 m wide) + a few tiny 4-point sparkles, from the ear window up to the card (pathAt.trail), the dots TRAVELLING along it
//     (pathAt.flow: ear -> left), staying lit to 545: NEVER a continuous line, cable, tube or hose. THE CROSSING burst (pathAt.cross): a small
//     ring of sparkles at the bridge as the card passes over the partition. "YES!" (pathAt.stamp): glyph drawStamp "YES!" in red printed ON
//     the card's face (SETTLED ON 506, >= 6 % in C3left) + short stamp ticks round it that are GONE by 506.
//   THE FRIEND'S "YES!" (shot 4; friendAt.bubble; cast headAt("friend")): glyph drawBubble "YES!" (big red capitals) above-right of his head
//     (never over a face, never in the watermark corner), SETTLED ON 591, held to 640, shrinks 640-648.
//   THE POOF (shot 4 676-684; endAt.poof; cast signAt): glyph drawPoof round the shrinking FOLLOW board.
//   THE MEME's tiny extras (optional, shot 4 596-612): two short "boing" ticks above BEAN's brows on each wiggle peak (drawTicks), never over
//     his eyes.
//   ON-SCREEN TEXT (exhaustive list for the whole short): the hook "ASK INTO / THEIR RIGHT / EAR" (HookText), "RIGHT" (body: the arrow sign),
//     "R" / "L" (fx: the ear tags), "LEFT EAR" / "RIGHT EAR" (body: the scoreboard), "YES" (body: the neon), "LEFT" / "RIGHT" (body: the room
//     plates), "YES!" (fx: the stamp on the card; fx: the friend's bubble), "FOLLOW" (cast: the sign), the captions. Nothing else (the "?" in
//     the favor bubble + the card is an icon; the battery, the charger, the sad face, the sparkles are glyphs). Correct spelling, no brands.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, RE_PAL, REQ_W, hookAt, endAt, earTagAt, scientistAt, yesAt, pathAt, pathPt, friendAt, strangerAt, memeAt, CROSS_C, HEAD, CLUB, beatPh } from "./story";
import { signAt, headAt, handAt } from "./cast";
import { earAt } from "./cast_re_chars";
import { boardBodyAt } from "./body";
import { drawDot, drawSparkle, drawTicks, drawPoof, drawTag, drawBubble, drawStamp } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const cl = (x: number) => Math.max(0, Math.min(1, x));
const INK = RE_PAL.ink;
/** a round cartoon MUSIC NOTE (head + stem + flag; one or two heads), ink rim */
const drawNote = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, col: string, two: boolean, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = r * 0.2;
  const heads: [number, number][] = two ? [[cx - r * 1.1, cy + r * 0.3], [cx + r * 1.1, cy]] : [[cx, cy]];
  for (const [x, y] of heads) { g.beginPath(); g.ellipse(x, y, r * 0.62, r * 0.48, -0.4, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.stroke(); }
  g.beginPath();
  if (two) { g.moveTo(heads[0][0] + r * 0.55, heads[0][1] - r * 0.1); g.lineTo(heads[0][0] + r * 0.55, cy - r * 2.2); g.lineTo(heads[1][0] + r * 0.55, cy - r * 2.5); g.lineTo(heads[1][0] + r * 0.55, heads[1][1] - r * 0.1); }
  else { g.moveTo(cx + r * 0.55, cy - r * 0.1); g.lineTo(cx + r * 0.55, cy - r * 2.3); g.quadraticCurveTo(cx + r * 1.5, cy - r * 1.8, cx + r * 1.3, cy - r * 1.1); }
  g.lineWidth = r * 0.42; g.stroke(); g.strokeStyle = col; g.lineWidth = r * 0.18; g.stroke();
  g.restore();
};
/** THE PSST SWISH: 3 short arcs (")))") opening toward dir, k 0..1, phase ph (the arcs travel outward) */
const drawSwish = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, ph: number, dir: 1 | -1) => {
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const u = (i / 3 + ph) % 1, rr = r * (0.3 + 0.7 * u), a = cl(k) * Math.sin(u * Math.PI);
    if (a < 0.03) continue;
    const a0 = dir > 0 ? -0.55 : Math.PI - 0.55, a1 = a0 + 1.1;
    g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = r * 0.11; g.beginPath(); g.arc(cx - dir * r * 0.3, cy, rr, a0, a1); g.stroke();
    g.strokeStyle = "#ffffff"; g.lineWidth = r * 0.055; g.beginPath(); g.arc(cx - dir * r * 0.3, cy, rr, a0, a1); g.stroke();
  }
  g.restore();
};
/** a "?" THOUGHT PUFF: a small white cloud puff with a bold "?" */
const drawQPuff = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineWidth = r * 0.08; g.strokeStyle = INK; g.fillStyle = "#ffffff";
  const B: [number, number, number][] = [[0, 0, 0.62], [-0.48, 0.12, 0.42], [0.48, 0.12, 0.42], [-0.25, -0.38, 0.4], [0.28, -0.36, 0.42]];
  for (const [x, y, q] of B) { g.beginPath(); g.arc(cx + x * r, cy + y * r, q * r, 0, Math.PI * 2); g.fill(); g.stroke(); }
  for (const [x, y, q] of B) { g.beginPath(); g.arc(cx + x * r, cy + y * r, q * r - g.lineWidth * 0.6, 0, Math.PI * 2); g.fill(); }
  g.beginPath(); g.arc(cx - r * 0.75, cy + r * 0.72, r * 0.14, 0, Math.PI * 2); g.fill(); g.stroke();
  g.font = `900 ${r * 1.0}px 'Inter Display', 'Inter', Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = RE_PAL.boardInk; g.fillText("?", cx, cy + r * 0.02);
  g.restore();
};
/** THE SAD-TROMBONE DROOP: 3 wobbly drooping lines hanging down-out from a point (k strength, sigh 0..1 droops them further) */
const drawDroop = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, sigh: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = r * 0.09;
  for (let i = 0; i < 3; i++) {
    const x0 = cx + (i - 1) * r * 0.55, y0 = cy, L = r * (0.75 + 0.15 * (i === 1 ? 1 : 0)) * (1 + 0.25 * sigh);
    g.beginPath(); g.moveTo(x0, y0);
    g.bezierCurveTo(x0 + (i - 1) * r * 0.25, y0 + L * 0.35, x0 + (i - 1) * r * 0.05 - r * 0.12, y0 + L * 0.7, x0 + (i - 1) * r * 0.35, y0 + L); g.stroke();
  }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 4: THE PSST, the "?" puff, THE FRIEND'S "YES!", THE MEME ticks, THE POOF ----
  if (id === 1 || id === 4) {
    const ps = id === 1 ? hookAt(id, t).psst : endAt(id, t).psst;
    if (ps > 0.02) {
      // the swish arcs just in front of the cupped hand (between it and the ear), then the dots drifting INTO the ear
      const A = at(handAt(id, t, "L"), 0.02, 0.03, 0.06), Bp = at(earAt(id, t, "friend"), 0, 0, 0.06), M = lerp3(A, Bp, 0.45);
      const ph = ((f / 14) % 1 + 1) % 1;
      card(`swish|${q8(ps)}|${Math.round(ph * 12)}`, (p) => drawSwish(p.g, 256, 256, 200, ps, ph, 1), at(M, 0, 0.01, 0.02), 0.1);
      for (let i = 0; i < 4; i++) {
        const u = ((i / 4 + f / 26) % 1 + 1) % 1, P = lerp3(A, Bp, u), y = 0.025 * Math.sin(u * Math.PI);
        const k = ps * Math.sin(u * Math.PI);
        card(`psst|${q8(k)}|${i % 2}`, (p) => { drawDot(p.g, 256, 256, 200, k); if (i % 2) drawSparkle(p.g, 256, 256, 120, k); }, at(P, 0, y + 0.012 * (i % 2 ? 1 : -1), 0), 0.04, 0.04, { soft: true });
      }
    }
    const Fr = friendAt(id, t);
    if (id === 1 && Fr.skeptic > 0.01) {
      const H = headAt(id, t, "friend"), k = Fr.skeptic, s = k > 0.9 ? 1 : k * 1.08;
      card(`qpuff|${q8(k)}`, (p) => drawQPuff(p.g, 256, 256, 180, k), at(H, 0.33, 0.22, 0.05), 0.22 * Math.min(1.05, s));
    }
    if (id === 4) {
      if (Fr.bubble > 0.01) {
        const H = headAt(id, t, "friend");
        card("yesBubble", (p) => drawBubble(p.g, 256, 120, 480, 210, "YES!", -1), at(H, -0.08, 0.48, 0.05), 0.6 * Fr.bubble, 0.3 * Fr.bubble, { ch: 256 });   // cam pass: >= 6 % in C4close
        const pk = f >= 585 && f < 596 ? Math.sin(((f - 585) / 11) * Math.PI) : 0;
        if (pk > 0.02) card(`yesPop|${q8(pk)}`, (p) => { drawTicks(p.g, 256, 256, 150, 80, pk, 0, -Math.PI * 0.95, -Math.PI * 0.05, 6); drawSparkle(p.g, 90, 150, 40, pk, RE_PAL.sparkGold); drawSparkle(p.g, 430, 140, 34, pk, RE_PAL.sparkGold); }, at(H, -0.04, 0.5, 0.04), 0.9);
      }
      // THE MEME: two little "boing" tick fans above his brows on each wiggle peak (above his hair line, never over his eyes)
      const M = memeAt(id, t);
      if (M.on > 0.01 && f >= 596 && f < 614) {
        const pk = Math.max(0, M.wiggle);
        if (pk > 0.05) { const H = headAt(id, t); card(`boing|${q8(pk)}`, (p) => { drawTicks(p.g, 140, 300, 60, 70, pk, 0, -Math.PI * 0.95, -Math.PI * 0.55, 3); drawTicks(p.g, 372, 300, 60, 70, pk, 1, -Math.PI * 0.45, -Math.PI * 0.05, 3); }, at(H, 0, 0.2, 0.06), 0.5); }
      }
      const pk = endAt(id, t).poof, Sg = signAt(id, t);
      if (pk > 0.01 && pk < 0.999 && Sg) card(`poof|${q8(pk)}`, (p) => drawPoof(p.g, 256, 256, 220, pk), at(Sg, 0, 0, 0.05), 0.55);
    }
  }
  // ---- shot 2: THE EAR TAGS, THE FAVOR BUBBLE, THE DING, A's "YES!", THE DROOP, THE MUSIC NOTES ----
  if (id === 2) {
    const T = earTagAt(id, t);
    if (T.r > 0.01) card("tagR", (p) => drawTag(p.g, 300, 256, 150, "R", RE_PAL.tagR, -1), at(earAt(id, t, "a"), -0.12, 0.3, 0.05), 0.26 * T.r);
    if (T.l > 0.01) card("tagL", (p) => drawTag(p.g, 212, 256, 150, "L", RE_PAL.tagL, 1), at(earAt(id, t, "b"), 0.12, 0.3, 0.05), 0.26 * T.l);
    const S = scientistAt(id, t);
    if (S.favor > 0.01) card("favor", (p) => drawBubble(p.g, 256, 128, 480, 220, "charger?", 1), at(headAt(id, t, "sci"), 0, 0.42, 0.05), 0.42 * S.favor, 0.21 * S.favor, { ch: 256 });
    const Y = yesAt(id, t), Bd = boardBodyAt(id, t);
    if (Y.ding > 0.05) card(`ding|${q8(Y.ding)}`, (p) => { drawTicks(p.g, 256, 256, 120, 70, Y.ding, 0, -Math.PI, 0, 5); drawSparkle(p.g, 150, 170, 40, Y.ding, RE_PAL.sparkGold); drawSparkle(p.g, 370, 150, 32, Y.ding, RE_PAL.sparkGold); }, at(Bd.rTop, 0, 0.14, 0.03), 0.5);
    const St = strangerAt(id, t), ay = f >= 290 && f < 336 ? Math.min(f < 296 ? (f - 290) / 5 * 1.1 : 1, 1) * (f > 328 ? 1 - (f - 328) / 8 : 1) : 0;
    if (ay > 0.01 && St.aYes > 0.5) card("aYes", (p) => drawBubble(p.g, 256, 120, 440, 200, "YES!", -1), at(headAt(id, t, "a"), 0.17, 0.26, 0.05), 0.22 * Math.min(1, ay), 0.11 * Math.min(1, ay), { ch: 256 });
    if (Y.sad > 0.05) { const k = Y.sad > 0.98 ? 1 : Y.sad; card(`droop|${q8(k)}|${q8(Y.sigh)}`, (p) => drawDroop(p.g, 256, 120, 220, k, Y.sigh), at(Bd.lTop, 0.3, -0.05, 0.03), 0.4); }
    // round music notes drifting up the side walls (beside the neon signs; never over a face or the board)
    for (let i = 0; i < 4; i++) {
      const sx = i % 2 ? 1 : -1, u = ((f / 70 + i * 0.37) % 1 + 1) % 1, k = Math.sin(u * Math.PI);
      const P = at(CLUB, sx * (1.85 + 0.25 * (i >> 1)) + 0.08 * Math.sin(u * 6 + i), 1.7 + 1.1 * u, -2.6);
      const col = [RE_PAL.neonPink, RE_PAL.neonCyan, RE_PAL.neonLime, RE_PAL.sparkGold][i];
      card(`note|${i}|${q8(k)}`, (p) => drawNote(p.g, 256, 300, 80, col, i % 2 === 0, k), P, 0.4, 0.4, { soft: true });
    }
    void beatPh;
  }
  // ---- shot 3: THE SPARKLE PATH + THE REQUEST CARD + "YES!" ----
  if (id === 3) {
    const Pa = pathAt(id, t);
    if (Pa.on > 0.01) {
      const n = 40;
      for (let i = 0; i < n; i++) {
        const u = ((i + Pa.flow / 6) % n) / n;
        if (u > Pa.u - 0.015) continue;
        const k = Pa.trail * Pa.on * (0.55 + 0.45 * Math.sin((i + Pa.flow / 3) * 1.3) ** 2), sp = i % 5 === 0;
        card(`pdot|${q8(k)}|${sp ? 1 : 0}`, (p) => { drawDot(p.g, 256, 256, 220, k); if (sp) drawSparkle(p.g, 256, 256, 150, k); }, pathPt(u), sp ? 0.07 : 0.05, sp ? 0.07 : 0.05, { soft: true });
      }
      if (Pa.cross > 0.05) card(`cross|${q8(Pa.cross)}`, (p) => { drawSparkle(p.g, 160, 200, 50, Pa.cross, RE_PAL.sparkGold); drawSparkle(p.g, 360, 180, 40, Pa.cross, RE_PAL.sparkGold); drawSparkle(p.g, 260, 360, 34, Pa.cross); }, at(HEAD, ...CROSS_C), 0.4);
      if (Pa.card > 0.01) {
        // cam pass: the card is smaller while it squeezes through the ear window (inside the C3wide frame), full size by u 0.15
        const sq = 0.68 + 0.32 * Math.min(1, Math.max(0, Pa.u / 0.15)) ** 2;
        const st = Pa.stamp, tk = f >= 498 && f < 506 ? Math.sin(((f - 498) / 8) * Math.PI) : 0;
        card(`reqCard|${q8(st)}|${q8(tk)}`, (p) => {
          drawBubble(p.g, 256, 180, 480, 330, st > 0.5 ? " " : "charger?", -1);
          if (st > 0.01) drawStamp(p.g, "YES!", 256, 180, 420 * st, 220 * st, -0.12);
          if (tk > 0.02) drawTicks(p.g, 256, 180, 230, 40, tk, 1, -Math.PI * 0.9, -Math.PI * 0.1, 6);
        }, pathPt(Pa.u), REQ_W * Pa.card * sq, REQ_W * Pa.card * 0.7 * sq, { ch: 360 });
      }
    }
  }
  void cam;
  return out;
};
