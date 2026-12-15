// OWNER: agent c (cast + fx). Every EFFECT card of "Blink Blackout" (flat Canvas2D cards in the world), pure functions of (id, t). BUILT
// (agent c). Extras beyond the spec: a small SPARKLE by the burst, the DOZE "Zzz" (drawn ink zigzag glyphs, not font text) beside his head
// 300-354, the TAPE SHINE (a sparkle along the taped joint 580-594), the "?" PUFFS (drawn glyph question marks in little cloud puffs beside the
// mirror oval, 592-619: THE SUSPICIOUS SQUINT). The spec:
//   THE BLINK BURST (shot 1 frame 0 -> 10, shot 4 703-709 = THE LOOP; hookAt.burst / endAt.burst; cast eyeLAt): glyph drawBurst: a comic
//     starburst + 3 speed ticks just OUTSIDE his half-closed LEFT eye (screen-right + a touch up), BIG (~0.6 x his head), NO text, never over
//     his face, below the hook band (top 12-37 %) in C1hook. Frame 0 == frame 709 exactly.
//   THE BLINK TICKS (every story BLINKS frame in shots 1, 2, 4; blinkAt; cast eyesAt): 2-3 tiny blunt ticks beside the closing eyes (drawTicks,
//     two drawings), k = the lid closure; subtle. None in shot 3 (the reflection never blinks).
//   THE CLICK TICKS (shot 1, 26-50; clickerAt.tick; cast clickerPt): a short fan of blunt ticks above the clicker's button per click.
//   THE SIGN POOFS (shot 1 166-174: BLACKOUT, blackoutAt.poof; shot 4 676-684: FOLLOW, endAt.poof; cast signAt): glyph drawPoof round the
//     shrinking board.
//   THE SNIP (shot 3 ON 523; editorAt.snip; cast_bl_chars scissorsAt): a crisp fan of snip ticks at the blade tips (drawTicks) + 2 tiny white
//     sparkles (drawSparkle).
//   THE BIN BONK (shot 3 ON 536; filmAt.drop reaching 1; body binAt.mouth): a little ring of bonk ticks over the bin mouth.
//   THE STAMP TICKS (shot 3 ON 586 (from 580); filmAt.stamp; body stampBodyAt): slam ticks round the "NO BLINKS" stamp as it lands (they must
//     be gone / still ON 586: the stamp itself is settled), never over the reflection's face.
//   THE SWEAT BEAD (shot 3, memeAt.sweat) is cast's (on the reflection's temple).
//   ON-SCREEN TEXT (exhaustive list for the whole short): the hook "YOU GO / BLIND ALL / DAY" (HookText), "15" (cast: the clicker display),
//     "BLACKOUT" (cast: the sign), "10%" (body: the day clock), "EDITING ROOM" (body: the marquee), "DELETED" (body: the bin plate), "NO
//     BLINKS" (body: the stamp), "FOLLOW" (cast: the sign), the captions. Nothing else (the burst, ticks, stars, the moon and the film frames
//     are glyphs, not words; posters, film cans and the clock have NO text). Correct spelling, no brands.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BLINKS, hookAt, clickerAt, blackoutAt, editorAt, filmAt, endAt, lidEnv, clockBeanAt, memeAt, spring } from "./story";
import { signAt, eyeLAt, eyesAt, clickerPt, headAt } from "./cast";
import { scissorsAt, tapeJointAt } from "./cast_bl_chars";
import { binAt, stampBodyAt } from "./body";
import { drawBurst, drawSparkle, drawTicks, drawPoof } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));
/** a drawn "Z" glyph (an ink-rimmed white zigzag; not font text) centred on (cx, cy), size s */
const zGlyph = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, a: number) => {
  g.save(); g.globalAlpha *= cl(a); g.lineCap = "round"; g.lineJoin = "round";
  const P: [number, number][] = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]];
  g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(cx + x * s, cy + y * s) : g.moveTo(cx + x * s, cy + y * s)));
  g.strokeStyle = INK; g.lineWidth = s * 0.36; g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = s * 0.2; g.stroke();
  g.restore();
};
/** a drawn "?" glyph in a little white cloud puff (not font text) centred on (cx, cy), size s */
const qPuff = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, a: number) => {
  g.save(); g.globalAlpha *= cl(a); g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = s * 0.06;
  for (const [x, y, r] of [[0, 0, 0.5], [-0.38, 0.12, 0.32], [0.38, 0.14, 0.32], [0, 0.3, 0.34]] as [number, number, number][]) { g.beginPath(); g.arc(cx + x * s, cy + y * s, r * s, 0, Math.PI * 2); g.fill(); g.stroke(); }
  for (const [x, y, r] of [[0, 0, 0.47], [-0.38, 0.12, 0.29], [0.38, 0.14, 0.29], [0, 0.3, 0.31]] as [number, number, number][]) { g.beginPath(); g.arc(cx + x * s, cy + y * s, r * s, 0, Math.PI * 2); g.fill(); }
  g.beginPath(); g.moveTo(cx - 0.16 * s, cy - 0.14 * s); g.quadraticCurveTo(cx - 0.14 * s, cy - 0.36 * s, cx + 0.02 * s, cy - 0.36 * s); g.quadraticCurveTo(cx + 0.2 * s, cy - 0.34 * s, cx + 0.18 * s, cy - 0.18 * s);
  g.quadraticCurveTo(cx + 0.16 * s, cy - 0.06 * s, cx + 0.02 * s, cy + 0.0 * s); g.lineTo(cx + 0.02 * s, cy + 0.1 * s);
  g.strokeStyle = "#5a3ab8"; g.lineWidth = s * 0.12; g.stroke();
  g.fillStyle = "#5a3ab8"; g.beginPath(); g.arc(cx + 0.02 * s, cy + 0.27 * s, s * 0.07, 0, Math.PI * 2); g.fill();
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1, 2, 4: THE BLINK BURST + its sparkle (THE LOOP), the "shk" lash ticks, the click ticks, the sign poofs, the doze Zzz ----
  if (id === 1 || id === 2 || id === 4) {
    const bk = id === 1 ? hookAt(id, t).burst : id === 4 ? endAt(id, t).burst : 0;
    if (bk > 0.02) {
      const E = eyeLAt(id, t);
      card(`burst|${q8(bk)}`, (p) => drawBurst(p.g, 256, 256, 200, bk, 0.2), at(E, 0.3, -0.02, 0.06), 0.27);
      card(`bspark|${q8(bk)}`, (p) => drawSparkle(p.g, 128, 128, 100, bk), at(E, 0.24, 0.15, 0.07), 0.09, 0.09, { cw: 256, ch: 256 });
    }
    let bt = 0;
    for (const p0 of BLINKS) bt = Math.max(bt, lidEnv(f, p0));
    if (bt > 0.25) {
      // "shk": short blunt lash ticks fanning OUT beside both eyes, just outside his head (never on the face)
      card(`bticks|${q8(bt)}`, (p) => { drawTicks(p.g, 256, 256, 176, 46, bt, 0, -0.55, 0.45, 3); drawTicks(p.g, 256, 256, 176, 46, bt, 1, Math.PI - 0.45, Math.PI + 0.55, 3); }, at(eyesAt(id, t), 0, 0, 0.08), 0.8);
    }
    const Ck = clickerAt(id, t), Cp = clickerPt(id, t);
    if (Cp && Ck.tick > 0.25) card(`click|${q8(Ck.tick)}`, (p) => drawTicks(p.g, 256, 300, 70, 80, Ck.tick, Math.round(f) % 2, -Math.PI * 0.85, -Math.PI * 0.3, 3), at(Cp, 0, 0.3, 0.04), 0.3);
    const pk = id === 1 ? blackoutAt(id, t).poof : id === 4 ? endAt(id, t).poof : 0, Sg = signAt(id, t);
    if (pk > 0.01 && pk < 0.999 && Sg) card(`poof|${q8(pk)}`, (p) => drawPoof(p.g, 256, 256, 230, pk, 6), at(Sg, 0.1, 0.04, 0.05), 0.5);   // (cam pass) smaller + nudged screen-right: never over his eye
    if (id === 2) {
      const Cb = clockBeanAt(id, t), zk = Cb.sleepy * cl((f - 298) / 6) * cl((356 - f) / 5);
      if (zk > 0.02) {
        const H = headAt(id, t);
        card(`zzz|${Math.round(f)}`, (p) => {
          for (let i = 0; i < 3; i++) { const ph = ((f - 298) / 30 + i / 3) % 1; zGlyph(p.g, 140 + ph * 160 + i * 18, 400 - ph * 300, 50 + 40 * ph, zk * Math.sin(Math.PI * ph) * 1.4); }
        }, at(H, 0.36, 0.28, 0.06), 0.5);
      }
    }
  }
  // ---- shot 3: THE SNIP sparks, THE BIN BONK, THE STAMP TICKS, THE TAPE SHINE, the "?" PUFFS ----
  if (id === 3) {
    const E = editorAt(id, t), Fm = filmAt(id, t), M = memeAt(id, t);
    if (E.snip > 0.05) card(`snip|${q8(E.snip)}`, (p) => { drawTicks(p.g, 256, 256, 70, 90, E.snip, 0, -Math.PI, 0, 5); drawSparkle(p.g, 150, 180, 40, E.snip); drawSparkle(p.g, 360, 170, 30, E.snip, "#fff2a0"); }, at(scissorsAt(id, t), 0, 0.03, 0.04), 0.24);
    if (f >= 536 && f < 546) { const k = 1 - (f - 536) / 10; card(`bonk|${q8(k)}`, (p) => drawTicks(p.g, 256, 300, 110, 70, k, 0, -Math.PI * 0.9, -Math.PI * 0.1, 5), at(binAt(id, t).mouth, 0, 0.08, 0.03), 0.4); }
    if (Fm.stamp > 0.01 && f < 586) { const k = (586 - f) / 6; card(`stampt|${q8(k)}`, (p) => drawTicks(p.g, 256, 256, 200, 50, k, 0, -Math.PI, Math.PI, 8), at(stampBodyAt(id, t).C, 0, 0, 0.03), 0.9); }
    if (f >= 578 && f < 596) { const u = (f - 578) / 18, k = Math.sin(Math.PI * u); card(`tshine|${Math.round(f)}`, (p) => drawSparkle(p.g, 128, 128, 110, k, "#fffbe0"), at(tapeJointAt(id, t), 0, 0.02, -0.07 + 0.14 * u), 0.08, 0.08, { cw: 256, ch: 256 }); }
    if (M.squint > 0.3 && f >= 592) {
      const H = headAt(id, t, "refl");
      const s1 = Math.min(1.05, spring(f, 594, 0.5, 4)), s2 = Math.min(1.05, spring(f, 603, 0.5, 4));
      if (s1 > 0.02) card(`q1|${q8(s1)}`, (p) => qPuff(p.g, 256, 256, 220 * s1, 1), at(H, 0.72, 0.36, 0.06), 0.28);
      if (s2 > 0.02) card(`q2|${q8(s2)}`, (p) => qPuff(p.g, 256, 256, 170 * s2, 1), at(H, 0.8, 0.05, 0.06), 0.22);
    }
  }
  void cam;
  return out;
};
