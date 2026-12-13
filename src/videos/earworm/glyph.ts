// OWNER: lead. THE MUSIC-NOTE GLYPH of "Earworm" (shared by fx.ts (the NOTE RING round BEAN's head) and props_ewnotes.ts (the flying notes in
// the jukebox room + backstage), so every note in the short is the SAME classic shape): "♪" = ONE eighth note (a tilted oval head, a straight
// stem rising from its right side, ONE curved flag), "♫" = TWO beamed eighth notes (two heads, two stems, one thick slanted beam). Bold
// saturated fill (EW_PAL.note[i]), a THICK ink edge, a white gloss on each head: STRONG contrast at phone size. Never a comet, a tail or a
// trail (CHANNEL SAFETY). Agents: draw your notes with drawNote (do not redraw the shape locally); size / colour / squash / grey are yours.
import { EW_PAL } from "./story";

export type Glyph = "♪" | "♫";
const mixHex = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), u = Math.max(0, Math.min(1, k));
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
/** draw one note glyph centred on (cx, cy), `h` px tall (the stem top to the head bottom), in fill colour `col` (grey 0..1 desaturates it
 *  toward EW_PAL.noteGrey: the gum's muffle), `alpha` 0..1, `squash` (1 = round; > 1 = wider + shorter: the soap-bubble wobble / the beat
 *  hop). The ink edge is ~h * 0.07 px (thick). */
export const drawNote = (g: CanvasRenderingContext2D, kind: Glyph, cx: number, cy: number, h: number, col: string, o: { grey?: number; alpha?: number; squash?: number } = {}) => {
  const fill = mixHex(col, EW_PAL.noteGrey, o.grey ?? 0), ink = EW_PAL.ink, lw = Math.max(2, h * 0.07), sq = o.squash ?? 1;
  g.save();
  g.globalAlpha *= o.alpha ?? 1;
  g.translate(cx, cy); g.scale(sq, 1 / sq);
  const hr = h * 0.17, stemH = h * 0.78, sw = h * 0.075;
  const head = (x: number, y: number) => { g.beginPath(); g.ellipse(x, y, hr * 1.25, hr * 0.92, -0.42, 0, Math.PI * 2); };
  const paths: (() => void)[] = [];
  if (kind === "♪") {
    const hx = -h * 0.1, hy = h * 0.5 - hr, sx = hx + hr * 1.05, top = hy - stemH;
    paths.push(() => head(hx, hy));
    paths.push(() => { g.beginPath(); g.rect(sx - sw, top, sw, stemH); });
    paths.push(() => {   // the flag: one fat curl off the stem top
      g.beginPath(); g.moveTo(sx, top); g.bezierCurveTo(sx + h * 0.05, top + h * 0.16, sx + h * 0.32, top + h * 0.2, sx + h * 0.22, top + h * 0.5);
      g.bezierCurveTo(sx + h * 0.22, top + h * 0.3, sx + h * 0.08, top + h * 0.26, sx - sw * 0.2, top + h * 0.24); g.closePath();
    });
  } else {
    const hx0 = -h * 0.32, hy0 = h * 0.5 - hr, hx1 = h * 0.26, hy1 = h * 0.5 - hr - h * 0.08, s0 = hx0 + hr * 1.05, s1 = hx1 + hr * 1.05;
    const t0 = hy0 - stemH, t1 = hy1 - stemH, bw = h * 0.16;
    paths.push(() => head(hx0, hy0), () => head(hx1, hy1));
    paths.push(() => { g.beginPath(); g.rect(s0 - sw, t0, sw, hy0 - t0); }, () => { g.beginPath(); g.rect(s1 - sw, t1, sw, hy1 - t1); });
    paths.push(() => { g.beginPath(); g.moveTo(s0 - sw, t0); g.lineTo(s1, t1); g.lineTo(s1, t1 + bw); g.lineTo(s0 - sw, t0 + bw); g.closePath(); });
  }
  // the ink edge under everything, then the fill, then the gloss
  g.lineJoin = "round"; g.strokeStyle = ink; g.lineWidth = lw * 2; for (const p of paths) { p(); g.stroke(); }
  g.fillStyle = ink; for (const p of paths) { p(); g.fill(); }
  g.fillStyle = fill; g.lineWidth = 0;
  for (const p of paths) { p(); g.save(); g.clip(); g.fill(); g.restore(); }
  g.fillStyle = "rgba(255,255,255,0.75)";
  const gl = (x: number, y: number) => { g.beginPath(); g.ellipse(x - hr * 0.45, y - hr * 0.35, hr * 0.38, hr * 0.2, -0.42, 0, Math.PI * 2); g.fill(); };
  if (kind === "♪") gl(-h * 0.1, h * 0.5 - hr); else { gl(-h * 0.32, h * 0.5 - hr); gl(h * 0.26, h * 0.5 - hr - h * 0.08); }
  g.restore();
};
