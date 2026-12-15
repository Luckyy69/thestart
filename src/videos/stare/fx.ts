// OWNER: agent c (cast + fx). Every EFFECT card of "Someone Staring" (flat Canvas2D cards in the world), pure functions of (id, t). BUILT:
// every card is placed in the CAMERA's screen plane (its right / up vectors) off the DRAWN contact points (cast neckAt / headAt / mugAt /
// signAt, cast_st_chars farGlassesAt / guardCapAt / hatchAt / pigeonHeadAt, body buttonTopAt / testerButtonAt), so nothing lands on a face.
// Extras: the SUSPICION "!" pops (a drawn glyph, no font: 24, 66, 588), the spin SPEED TICKS on the trailing side, the WRONG stamp burst
// (596-602), round POOF + hatch puffs. The spec:
//   THE NECK TINGLE (shots 1 + 5; story stareAt.tingle / zap; cast neckAt + headScr): glyph drawTingle: short BLUNT ZIGZAG ticks fanning out
//     from the SCREEN-LEFT side of BEAN's neck (outside his outline: never over his face) + 3 short standing hairs (hairs = 0.3 + zap), jittering
//     between TWO drawings (switch on cyc() phases so frame 0 == 732), spiking on the prickle (24) and THE ZAP (66). FRAME 0: clearly visible
//     (tingle ~0.65), below the hook band (top 12-37 %). Never long, wavy or worm-like. In shot 5 it follows his turned neck during the spin +
//     the stare-down, fades at FOLLOW (level .15), creeps back 700-724.
//   THE ZAP (shot 1 ON 66; stareAt.zap): glyph drawZap: one short jagged spark shooting UP the side of his neck to behind his ear (4-6 frames),
//     + a tiny star burst; also a small one ON 24 (prickle) and on the spin's end 586.
//   THE SWEAT DROP (shots 1 + 5; stareAt.sweat): glyph drawSweat at his temple (SCREEN-RIGHT side, away from the tingle), a slow slide (loop-safe).
//   THE MUG RATTLE (shot 1 66-76; hookAt.rattle): two tiny blunt tick pairs beside the mug (drawTicks), two drawings.
//   THE GLINT (shot 2 ON 189; farAt.glint; cast_st_chars farGlassesAt): glyph drawSparkle on the far stranger's sunglasses.
//   THE GUARD's SWEAT FLICKS (shot 4; guardAt.panic): little drops flicking off his cap (drawSweat), two drawings.
//   THE SLAM TICKS (shots 2 + 4: the guard's button ON 258 / each SHAPE_F; shot 3: each tester's button ON BUTTON_F; body buttonTopAt /
//     testerButtonAt): glyph drawTicks: a short fan of blunt ticks above the button, 3-5 frames.
//   THE SPIN SPEED TICKS (shot 5 576-586; memeAt.spin): a narrow fan of short blunt ticks behind his head on the far side of the turn (never a
//     trail / tube / smear across his face).
//   THE COO PUFFS (shots 4 + 5; pigeonStateAt.coo; cast_st_chars pigeonHeadAt): glyph drawCoo rising from the pigeon's beak.
//   THE POOF (shot 5 690-698; endAt.poof; cast signAt) + THE HATCH PUFF (shot 5 604-607 + 644-648; guardPopAt.hatch; cast headAt): round white puffs.
//   ON-SCREEN TEXT (exhaustive list for the whole short): the hook "SOMEONE IS / STARING AT / YOU" (HookText), "AWAY", "AT ME!" and the "?"
//     glyph (body: the dial), "AT ME!" (body: the lab bar plate), "WRONG" (body: the plinth stamp), "NEVER MISS / A STARE" (cast: the guard's
//     sign), "FOLLOW" (cast: the sign), the captions. Nothing else (the coo puffs and the sparkle are glyphs, not words; the face cards and the
//     poster have NO text). Correct spelling, no brands.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, PLAZA, STAMP_WRONG_C, stareAt, hookAt, guardAt, farAt, memeAt, endAt, guardPopAt, pigeonStateAt, testerAt, BUTTON_F, SHAPE_F, cyc } from "./story";
import { signAt, headAt, neckAt, mugAt } from "./cast";
import { farGlassesAt, pigeonHeadAt, guardCapAt, hatchAt } from "./cast_st_chars";
import { buttonTopAt, testerButtonAt } from "./body";
import { camB } from "./fx_cam";
import { drawTingle, drawZap, drawSweat, drawSparkle, drawTicks, drawCoo } from "./glyph";

const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };

/** THE SUSPICION "!": a drawn glyph (no font): a tapered rounded bar + a round dot, yellow with a thick ink edge, tilted */
const drawBang = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, rot = 0.12) => {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = "round";
  const w0 = h * 0.17, w1 = h * 0.1, y0 = -h / 2, y1 = h * 0.18;
  const bar = () => { g.beginPath(); g.moveTo(-w0, y0 + w0); g.quadraticCurveTo(-w0, y0, 0, y0); g.quadraticCurveTo(w0, y0, w0, y0 + w0); g.lineTo(w1, y1); g.quadraticCurveTo(0, y1 + w1 * 1.2, -w1, y1); g.closePath(); };
  const dot = () => { g.beginPath(); g.arc(0, h * 0.4, h * 0.1, 0, Math.PI * 2); };
  for (const f of [bar, dot]) { f(); g.lineWidth = h * 0.11; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffd23a"; g.fill(); }
  g.beginPath(); g.moveTo(-w0 * 0.45, y0 + w0 * 0.9); g.lineTo(-w1 * 0.5, y1 - h * 0.12); g.lineWidth = h * 0.035; g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineCap = "round"; g.stroke();
  g.restore();
};
/** ROUND PUFFS (the POOF / the hatch): k 0..1 (0 = burst, 1 = gone), n circles in a ring */
const drawPuffs = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, k: number, n = 6, seed = 0) => {
  if (k <= 0.01 || k >= 0.99) return;
  g.save(); g.lineWidth = Math.max(2, R * 0.05); g.strokeStyle = INK; g.fillStyle = "#ffffff"; g.globalAlpha = Math.sin(Math.PI * Math.min(1, k * 1.3)) * 0.95;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + seed, d = R * (0.25 + 0.6 * sm(k)), r = R * (0.32 - 0.18 * k) * (0.85 + 0.3 * ((i * 37) % 7) / 7);
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, r, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, f)), R = B.R, U = B.U, Fw = B.F;
  /** a world point offset in the camera's screen plane (right x, up y) + toward the lens z (m) */
  const off = (P: V3, x: number, y: number, z = 0.06): V3 => [P[0] + R[0] * x + U[0] * y - Fw[0] * z, P[1] + R[1] * x + U[1] * y - Fw[1] * z, P[2] + R[2] * x + U[2] * y - Fw[2] * z];
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** a card covering the screen-plane box around P (w x h m) whose canvas maps screen-plane metres: px(x, y) */
  const px = (w: number, x: number, y: number): [number, number] => [256 + (x / w) * 512, 256 - (y / w) * 512];
  // ---- THE NECK TINGLE + THE ZAP + THE SWEAT + the "!" (shots 1 + 5) ----
  if (id === 1 || id === 5) {
    const S = stareAt(t), k = Math.min(1, S.tingle + 0.5 * S.zap), d = cyc(f, 16) < 0.5 ? 0 : 1, N = neckAt(id, t), H = headAt(id, t);
    const M = memeAt(id, t), turn = id === 5 ? M.spin * (1 - M.back) : 0;
    // the close cams (C1zap) shrink every head-anchored glyph + its offset so it stays INSIDE the frame
    const zs = Math.max(0.55, Math.min(1, Math.hypot(H[0] - B.C[0], H[1] - B.C[1], H[2] - B.C[2]) / 2.0));
    // the fan: blunt zigzags out from the side of the neck, AWAY from the face (screen-left; once he has turned to the statue, the trailing
    // screen-right side = the back of his neck), its root a little outside the jaw so no zigzag ever sits on the chin
    const sd = turn > 0.3 ? 1 : -1, g5 = id === 5 ? Math.max(1 - sm((f - 570) / 3), endAt(id, t).stare) : 1, kk = k * g5;
    const O = off(N, sd * 0.065 * zs, -0.025 * zs, 0.1);
    if (kk > 0.03) { const w = 0.34 * zs; card(`tingle|${d}|${q8(kk)}|${sd}`, (p) => drawTingle(p.g, 256, 256, 30, 112, kk, d, sd < 0 ? Math.PI * 0.8 : -Math.PI * 0.2, sd < 0 ? Math.PI * 1.2 : Math.PI * 0.2, 4, 0), O, w); }
    // THE ZAP: one short jagged spark shooting UP from that root, outside his jaw line, to behind his ear
    if (S.zap > 0.08 && sd < 0) { const w = 0.3 * zs; card(`zap|${q8(S.zap)}|${sd}`, (p) => { const b2 = px(0.3, sd * 0.12, 0.14); drawZap(p.g, 256, 256, b2[0], b2[1], S.zap, 3); }, O, w); }
    // THE SWEAT DROP: just outside his temple, screen-right (a slow loop-safe slide)
    if (S.sweat > 0.03) { const sl = 0.012 * Math.sin(cyc(f, 2) * Math.PI * 2); card(`sweat|${q8(S.sweat)}|${Math.round(sl * 400)}`, (p) => drawSweat(p.g, 256, 256, 300, S.sweat), off(H, (0.215 + 0.04 * turn) * zs, (0.07 + sl) * zs, 0.08), 0.065 * zs); }
    // the suspicion "!" pops (scale from 0, hold, shrink): the prickle 24, THE ZAP 66, the reveal 588 (above-right of his head, below the hook band)
    for (const [f0, dur, x, y] of (id === 1 ? [[23, 16, 0.25, 0.2]] : [[587, 18, 0.3, 0.3]]) as [number, number, number, number][]) {
      if (f < f0 || f >= f0 + dur) continue;
      const u = f - f0, k2 = u < 3 ? [0.3, 1.25, 1.1][u] : u > dur - 4 ? sm((dur - u) / 4) : 1 + 0.03 * Math.sin(u * 1.4);
      const wob = 0.12 * Math.sin(u * 0.9) * Math.exp(-u / 6);
      card(`bang|${f0}|${Math.round(k2 * 40)}|${Math.round(wob * 40)}`, (p) => drawBang(p.g, 256, 256, 330 * k2, 0.14 + wob), off(H, x * zs, y * zs, 0.1), 0.2 * zs);
    }
    if (id === 1) { const Hk = hookAt(id, t); if (Hk.rattle) { const Mg = mugAt(id, t); card(`rattle|${Hk.rattle}`, (p) => { drawTicks(p.g, 256, 256, 150, 62, 1, Hk.rattle > 0 ? 1 : 0, Math.PI * 0.85, Math.PI * 1.15, 3); drawTicks(p.g, 256, 256, 150, 62, 1, Hk.rattle > 0 ? 0 : 1, -Math.PI * 0.15, Math.PI * 0.15, 3); }, off(Mg, 0, 0, 0.08), 0.24); } }
  }
  // ---- THE GLINT (shot 2) ----
  if (id === 2) { const Fa = farAt(id, t); if (Fa.glint > 0.03) card(`glint|${q8(Fa.glint)}`, (p) => drawSparkle(p.g, 256, 256, 200, Fa.glint), off(farGlassesAt(id, t), 0, 0, 0.05), 0.22); }
  // ---- THE GUARD: slam ticks (2, 4) + sweat flicks (4) ----
  if (id === 2 || id === 4) {
    const G = guardAt(id, t), slams = id === 2 ? [258] : Object.values(SHAPE_F).map((s) => s - 1);
    for (const s of slams) if (f >= s && f < s + 5) { const k = 1 - (f - s) / 5; card(`gslam|${s}|${f - s}`, (p) => drawTicks(p.g, 256, 300, 110, 90, k, (f - s) % 2, -Math.PI * 0.95, -Math.PI * 0.05, 6), off(buttonTopAt(id, t), 0, 0.05, 0.06), 0.34); }
    if (G.panic > 0.05) {
      const Cp = guardCapAt(id, t);
      for (const [i, sd] of [[0, -1], [1, 1]] as [number, number][]) {
        const u = cyc(f + i * 5.7, 64), rise = 0.05 + 0.1 * u, a = Math.sin(Math.PI * u) * G.panic;
        card(`gsw|${i}|${Math.round(u * 12)}`, (p) => drawSweat(p.g, 256, 256, 300, a), off(Cp, sd * (0.15 + 0.06 * u), rise - 0.06, 0.05), 0.06);
      }
    }
  }
  // ---- THE TESTERS' slam ticks (3) ----
  if (id === 3) for (let i = 0; i < 3; i++) for (const [s, j] of BUTTON_F) if (j === i && f >= s && f < s + 5) { const k = 1 - (f - s) / 5; card(`tslam${i}|${s}|${f - s}`, (p) => drawTicks(p.g, 256, 300, 100, 85, k, (f - s) % 2, -Math.PI * 0.95, -Math.PI * 0.05, 5), off(testerButtonAt(i, t), 0, 0.05, 0.06), 0.3); }
  void testerAt;
  // ---- THE COO (4 + 5) ----
  if (id === 4 || id === 5) { const Pg = pigeonStateAt(id, t); if (Pg.coo > 0.05) card(`coo|${q8(1 - Pg.coo)}`, (p) => drawCoo(p.g, 150, 380, 300, 1 - Pg.coo), off(pigeonHeadAt(id, t), id === 5 ? -0.08 : 0.06, 0.06, 0.04), 0.22); }
  // ---- shot 5: THE SPIN TICKS, THE WRONG BURST, THE POOF + THE HATCH PUFFS ----
  if (id === 5) {
    const E = endAt(id, t), G = guardPopAt(id, t), Sg = signAt(id, t), H = headAt(id, t);
    // the spin: a narrow fan of short blunt ticks on the TRAILING side (screen-right of his head), two drawings
    if (f >= 575 && f < 586) { const d = f % 2, k = Math.sin(Math.PI * (f - 575) / 11); card(`spin|${d}|${Math.round(k * 10)}`, (p) => drawTicks(p.g, 256, 256, 170, 70, k, d, -Math.PI * 0.2, Math.PI * 0.2, 4), off(H, 0.05, 0.0, 0.08), 0.8); }
    // the landing (586): a small round burst of ticks round his head
    if (f >= 586 && f < 591) { const k = 1 - (f - 586) / 5; card(`land|${f}`, (p) => { drawTicks(p.g, 256, 256, 160, 54, k, f % 2, -Math.PI * 0.95, -Math.PI * 0.55, 3); drawTicks(p.g, 256, 256, 160, 54, k, f % 2, -Math.PI * 0.45, -Math.PI * 0.05, 3); }, off(H, 0, 0.02, 0.06), 0.9); }
    // THE WRONG stamp landing: a ring of blunt burst ticks round the imprint (596-602)
    if (f >= 596 && f < 603) { const k = 1 - (f - 596) / 7, Pw: V3 = [PLAZA[0] + STAMP_WRONG_C[0], PLAZA[1] + STAMP_WRONG_C[1], PLAZA[2] + STAMP_WRONG_C[2]]; card(`wburst|${f}`, (p) => drawTicks(p.g, 256, 256, 150, 70, k, f % 2, -Math.PI, Math.PI, 12), off(Pw, 0, 0, 0.08), 0.9); }
    if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => drawPuffs(p.g, 256, 256, 200, E.poof, 7, 0.3), off(Sg, 0, 0, 0.06), 0.62);
    const hp = Math.max(f >= 604 && f < 612 ? (f - 604) / 8 : 0, f >= 636 && f < 643 ? (f - 636) / 7 : 0);   // (QA fix A3) the closing puff is over before FOLLOW 643
    if (hp > 0.01 && hp < 0.999 && (G.hatch > 0.01 || f >= 636)) card(`hatch|${q8(hp)}`, (p) => drawPuffs(p.g, 256, 300, 150, hp, 6, 0.9), off(hatchAt(id, t), 0, 0.02, 0.1), 0.34);
  }
  void cam;
  return out;
};
