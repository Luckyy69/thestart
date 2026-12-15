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
import { boardBodyAt, RP_L, RP_Y, RP_H, RP_Z } from "./body";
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

/** QA A1: a BOLD TRAIL BEAD (the "wiring"): a soft gold glow halo + a warm white-gold disc with an ink rim + a highlight (a separate dot) */
const drawBead = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const h = g.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.2); h.addColorStop(0, "rgba(255,236,140,0.9)"); h.addColorStop(1, "rgba(255,200,60,0)");
  g.fillStyle = h; g.beginPath(); g.arc(cx, cy, r * 2.2, 0, Math.PI * 2); g.fill();
  const d = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r); d.addColorStop(0, "#ffffff"); d.addColorStop(0.45, "#fff3b0"); d.addColorStop(1, "#ffc93a");
  g.fillStyle = d; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.lineWidth = r * 0.17; g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** QA A1: a BOLD CHEVRON arrowhead (">", pointing +x) in glowing gold with an ink rim: the trail's direction (ear -> left room) */
const drawChevron = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const h = g.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * 1.9); h.addColorStop(0, "rgba(255,236,140,0.85)"); h.addColorStop(1, "rgba(255,200,60,0)");
  g.fillStyle = h; g.beginPath(); g.arc(cx, cy, r * 1.9, 0, Math.PI * 2); g.fill();
  g.beginPath(); const P: [number, number][] = [[-0.7, -0.85], [-0.1, -0.85], [0.75, 0], [-0.1, 0.85], [-0.7, 0.85], [0.12, 0]];
  P.forEach(([x, y], i) => (i ? g.lineTo(cx + x * r, cy + y * r) : g.moveTo(cx + x * r, cy + y * r))); g.closePath();
  const d = g.createLinearGradient(cx, cy - r, cx, cy + r); d.addColorStop(0, "#fff6c0"); d.addColorStop(1, "#ffb820");
  g.fillStyle = d; g.fill(); g.lineJoin = "round"; g.lineWidth = r * 0.14; g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** QA A1: the EAR-WINDOW flash (the request squeezes in HERE): a glowing gold ring + sparkles round the porthole */
const drawEarFlash = (g: CanvasRenderingContext2D, k: number, ph: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const h = g.createRadialGradient(256, 256, 90, 256, 256, 250); h.addColorStop(0, "rgba(255,240,160,0.0)"); h.addColorStop(0.35, "rgba(255,226,110,1)"); h.addColorStop(1, "rgba(255,190,60,0)");
  g.fillStyle = h; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill();
  g.lineWidth = 30; g.strokeStyle = INK; g.beginPath(); g.arc(256, 256, 150, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 18; g.strokeStyle = "#ffe066"; g.beginPath(); g.arc(256, 256, 150, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + ph; drawSparkle(g, 256 + Math.cos(a) * 205, 256 + Math.sin(a) * 205, i % 2 ? 38 : 52, 1, RE_PAL.sparkGold); }
  g.restore();
};
/** QA A1: the LEFT plate LIGHTS UP when the request lands (a warm gold glow round the plate, drawn just behind it) */
const drawPlateGlow = (g: CanvasRenderingContext2D, w: number, h: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.shadowColor = "rgba(255,210,80,1)"; g.shadowBlur = h * 0.16; g.fillStyle = "rgba(255,226,120,0.95)";
  const m = h * 0.2, x = m, y = m, ww = w - 2 * m, hh = h - 2 * m, r = hh * 0.2;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.closePath(); g.fill(); }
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
        card("yesBubble", (p) => drawBubble(p.g, 256, 120, 480, 210, "YES!", -1), at(H, 0.0, 0.93, 0.05), 0.84 * Fr.bubble, 0.42 * Fr.bubble, { ch: 256 });   // QA B3: 1.4x, ABOVE the RIGHT arrow sign (never covering its word)   // cam pass: >= 6 % in C4close
        const pk = f >= 585 && f < 596 ? Math.sin(((f - 585) / 11) * Math.PI) : 0;
        if (pk > 0.02) card(`yesPop|${q8(pk)}`, (p) => { drawTicks(p.g, 256, 256, 150, 80, pk, 0, -Math.PI * 0.95, -Math.PI * 0.05, 6); drawSparkle(p.g, 90, 150, 40, pk, RE_PAL.sparkGold); drawSparkle(p.g, 430, 140, 34, pk, RE_PAL.sparkGold); }, at(H, 0.02, 0.95, 0.04), 0.9);
      }
      // THE MEME: two little "boing" tick fans above his brows on each wiggle peak (above his hair line, never over his eyes)
      const M = memeAt(id, t);
      if (M.on > 0.01 && f >= 596 && f < 614) {
        const pk = Math.max(0, M.wiggle);
        // QA B10: no dark tick fans round his hair (they read as anger marks): two little gold sparkles popping UP above his head on each peak
        if (pk > 0.05) { const H = headAt(id, t); card(`boing|${q8(pk)}`, (p) => { drawSparkle(p.g, 150, 300 - 60 * pk, 46, pk, RE_PAL.sparkGold); drawSparkle(p.g, 362, 290 - 70 * pk, 40, pk, RE_PAL.sparkGold); }, at(H, 0, 0.3, 0.06), 0.5, 0.5, { soft: true }); }
      }
      const pk = endAt(id, t).poof, Sg = signAt(id, t);
      if (pk > 0.01 && pk < 0.999 && Sg) card(`poof|${q8(pk)}`, (p) => drawPoof(p.g, 256, 256, 220, pk), at(Sg, 0, 0, 0.05), 0.55);
    }
  }
  // ---- shot 2: THE EAR TAGS, THE FAVOR BUBBLE, THE DING, A's "YES!", THE DROOP, THE MUSIC NOTES ----
  if (id === 2) {
    const T = earTagAt(id, t), tg = f < 210 ? 0 : f > 232 ? 1 : (f - 210) / 22, tS = 0.34 + 0.26 * tg, tY = 0.24 + 0.12 * tg;   // QA B3: >= 6 % in C2board (smaller + lower in the wide C2floor, off the label words)
    if (T.r > 0.01) card("tagR", (p) => drawTag(p.g, 300, 256, 150, "R", RE_PAL.tagR, -1), at(earAt(id, t, "a"), -0.1, tY, 0.05), tS * T.r);
    if (T.l > 0.01) card("tagL", (p) => drawTag(p.g, 212, 256, 150, "L", RE_PAL.tagL, 1), at(earAt(id, t, "b"), 0.1, tY, 0.05), tS * T.l);
    const S = scientistAt(id, t);
    if (S.favor > 0.01) card("favor", (p) => drawBubble(p.g, 256, 128, 480, 220, "charger?", 1), at(headAt(id, t, "sci"), 0, 1.5, 0.05), 0.84 * S.favor, 0.42 * S.favor, { ch: 256 });   // QA B3: 2x, over the EMPTY board windows (never over a label word)
    const Y = yesAt(id, t), Bd = boardBodyAt(id, t);
    if (Y.ding > 0.05) card(`ding|${q8(Y.ding)}`, (p) => { drawTicks(p.g, 256, 256, 120, 70, Y.ding, 0, -Math.PI, 0, 5); drawSparkle(p.g, 150, 170, 40, Y.ding, RE_PAL.sparkGold); drawSparkle(p.g, 370, 150, 32, Y.ding, RE_PAL.sparkGold); }, at(Bd.rTop, 0, 0.14, 0.03), 0.5);
    const St = strangerAt(id, t), ay = f >= 290 && f < 336 ? Math.min(f < 296 ? (f - 290) / 5 * 1.1 : 1, 1) * (f > 328 ? 1 - (f - 328) / 8 : 1) : 0;
    void ay; void St;   // QA B5: A's little "YES!" pop dropped (it sat on a dancer's face; the green bar carries the yes)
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
  // ---- shot 3: THE SPARKLE PATH + THE REQUEST CARD + "YES!" (QA A1: a BOLD glowing trail of beads + travelling CHEVRONS ear -> left room,
  // the ear window flashing as the request squeezes in, the LEFT plate lighting up on arrival; all pulled toward the lens so nothing clips them)
  if (id === 3) {
    const Pa = pathAt(id, t);
    const cp = cam.pos, rt = cam.right;
    /** P pulled d m toward the lens (same spot on screen, drawn in front of the bridge rail / partition); s = the size factor that keeps its look */
    const pull = (P: V3, d: number): [V3, number] => {
      const v: V3 = [cp.x - P[0], cp.y - P[1], cp.z - P[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, dd = Math.min(d, L * 0.5);
      return [[P[0] + (v[0] / L) * dd, P[1] + (v[1] / L) * dd, P[2] + (v[2] / L) * dd], (L - dd) / L];
    };
    if (Pa.on > 0.01) {
      const n = 8, lit = Pa.trail * Pa.on;
      for (let i = 0; i < n; i++) {
        const u = ((i + Pa.flow / 12) % n) / n;
        if (u < 0.05 || u > 0.94) continue;
        const ahead = u > Pa.u + 0.07, near = Math.abs(u - Pa.u) < 0.07;
        if (near && Pa.u < 0.98) continue;
        const k = lit * (ahead ? 0.6 : 1) * (0.88 + 0.12 * Math.sin((f + i * 5) * 0.5)) * cl(Math.min(u - 0.05, 0.94 - u) / 0.05 + 0.3);
        if (k < 0.03) continue;
        const [P, sc] = pull(pathPt(u), 0.5);
        if (i % 3 === 2) {
          const A = pathPt(Math.max(0, u - 0.02)), B = pathPt(Math.min(1, u + 0.02)), T: V3 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
          const rot = Math.atan2(T[1], T[0] * rt.x + T[1] * rt.y + T[2] * rt.z);
          card(`chev|${q8(k)}`, (p) => drawChevron(p.g, 128, 128, 64, k), P, 0.78 * sc, 0.78 * sc, { soft: true, rot, cw: 256, ch: 256 });
        } else card(`bead|${q8(k)}`, (p) => drawBead(p.g, 128, 128, 52, k), P, 0.5 * sc, 0.5 * sc, { soft: true, cw: 256, ch: 256 });
      }
      // the EAR WINDOW flash 440-462 (+ a soft glow while the trail runs)
      const ef = f < 440 ? 0 : f < 462 ? Math.sin(((f - 440) / 22) * Math.PI) : 0, eg = Math.max(ef, f < 500 ? 0.35 * lit : 0);
      if (eg > 0.02) { const [P, sc] = pull(pathPt(0), 0.25); card(`earFlash|${q8(eg)}|${Math.round(f / 3) % 6}`, (p) => drawEarFlash(p.g, eg, (Math.round(f / 3) % 6) * 0.17), P, 0.95 * sc, 0.95 * sc, { soft: true }); }
      if (Pa.cross > 0.05) { const [P, sc] = pull(at(HEAD, ...CROSS_C), 0.5); card(`cross|${q8(Pa.cross)}`, (p) => { drawSparkle(p.g, 160, 200, 50, Pa.cross, RE_PAL.sparkGold); drawSparkle(p.g, 360, 180, 40, Pa.cross, RE_PAL.sparkGold); drawSparkle(p.g, 260, 360, 34, Pa.cross); }, P, 0.4 * sc); }
      if (Pa.card > 0.01) {
        const sq = (0.8 + 0.2 * Math.min(1, Math.max(0, Pa.u / 0.15)) ** 2) * (1 + 0.25 * Pa.arrive);   // QA B3: the stamped card 1.25x
        const st = Pa.stamp, tk = f >= 498 && f < 506 ? Math.sin(((f - 498) / 8) * Math.PI) : 0;
        const [P, sc] = pull(pathPt(Pa.u), 0.7);
        card(`reqCard|${q8(st)}|${q8(tk)}`, (p) => {
          drawBubble(p.g, 256, 180, 480, 330, st > 0.5 ? " " : "charger?", -1);
          if (st > 0.01) drawStamp(p.g, "YES!", 256, 180, 420 * st, 220 * st, -0.12);
          if (tk > 0.02) drawTicks(p.g, 256, 180, 230, 40, tk, 1, -Math.PI * 0.9, -Math.PI * 0.1, 6);
        }, P, REQ_W * Pa.card * sq * sc, REQ_W * Pa.card * 0.7 * sq * sc, { ch: 360 });
      }
    }
    // the LEFT plate lights up as the request lands (486 ->), pulsing on the stamp
    const lg = f < 484 ? 0 : cl((f - 484) / 9) * (1 + (f >= 506 && f < 520 ? 0.25 * Math.sin(((f - 506) / 14) * Math.PI) : 0));
    if (lg > 0.02) {
      const w = RP_L[1] + 0.5, h = RP_H + 0.5;
      card(`plateGlow|${q8(Math.min(1, lg))}`, (p) => drawPlateGlow(p.g, 512, 400, Math.min(1, lg)), at(HEAD, RP_L[0], RP_Y, RP_Z - 0.09), w, h, { cw: 512, ch: 400, soft: true });
      const sp = (Math.floor(f / 4) % 2) * 0.3 + 0.7;
      for (const [dx, dy] of [[-0.5, 0.33], [0.5, 0.33], [-0.5, -0.33], [0.5, -0.33]] as [number, number][]) card(`plSpark|${q8(Math.min(1, lg) * sp)}`, (p) => drawSparkle(p.g, 128, 128, 90, Math.min(1, lg) * sp, RE_PAL.sparkGold), at(HEAD, RP_L[0] + dx * (RP_L[1] + 0.08), RP_Y + dy * (RP_H + 0.1), RP_Z + 0.06), 0.16, 0.16, { cw: 256, ch: 256, soft: true });
    }
  }
  void cam;
  return out;
};
