// OWNER: agent b (interior / props). THE PRICE TAG "SPARE" as a drop-in drawer for cast (cast owns WHERE it hangs: tagAt / its card; this
// file only draws it). A big, unmistakable cartoon SHOP PRICE TAG: a cream card with a clipped (tag-shaped) end, a punched hole with a
// reinforcement ring, a red string looped through it to the wrist, "SPARE" in heavy ink capitals (condensed to fit, never clipped), a thin
// red inner border. Sized so "SPARE" reaches >= 6 % of the frame height in C5meme at the reading pose (caps 0.125 m at k = 1).
// Usage (cast, inside the bean card's draw): spareTag(p.g, wrist, ang, k, UM) with wrist = the knot point on the wrist (card units),
// ang = memeAt.tag (rad), k = the scale (1; -> 0 for THE LOOP's poof), UM = card units per metre.
type G = CanvasRenderingContext2D;
type P2 = [number, number];
const INK = "#241726", CREAM = "#fff4dc", RED = "#e0303a";
const FONT = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
/** the tag's size in metres at k = 1 + its string length */
export const TAG_M = { w: 0.44, h: 0.24, cap: 0.125, string: 0.1 };
/** where the tag's centre hangs (card units) for a wrist point, swing angle, scale */
export const tagCentre = (w: P2, ang: number, k: number, UM: number): P2 => {
  const L = (TAG_M.string + TAG_M.h * 0.35) * UM * k;
  return [w[0] + Math.sin(ang) * L, w[1] + Math.cos(ang) * L];
};
/** textA (0..1): the letters' opacity ((QA2-A1) hidden behind his back the peeking corner shows no stray letters) */
export const spareTag = (g: G, w: P2, ang: number, k: number, UM: number, textA = 1) => {
  if (k < 0.01) return;
  const tw = TAG_M.w * UM * k, th = TAG_M.h * UM * k, sl = TAG_M.string * UM * k, lw = Math.max(2, 0.008 * UM * k);
  // the tag hangs from its hole end: the hole sits on the string's end; the card turns with the swing (+ a little lag)
  const hole: P2 = [w[0] + Math.sin(ang) * sl, w[1] + Math.cos(ang) * sl];
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  // the string: a loop round the wrist knot down to the hole (ink under-stroke + red)
  const sag = 0.012 * UM * k, mid: P2 = [(w[0] + hole[0]) / 2 + sag * Math.cos(ang), (w[1] + hole[1]) / 2 - sag * Math.sin(ang)];
  for (const [c, lwk] of [[INK, 2.4], [RED, 1]] as [string, number][]) {
    g.strokeStyle = c; g.lineWidth = lw * 0.9 * lwk; g.beginPath(); g.moveTo(w[0], w[1]); g.quadraticCurveTo(mid[0], mid[1], hole[0], hole[1]); g.stroke();
  }
  // the card hangs below the hole (the hole near its top edge, the top corners clipped): "SPARE" reads left-to-right across it
  g.translate(hole[0], hole[1]); g.rotate(-ang * 0.85);
  const hy = th * 0.15, y0 = -hy, y1 = th - hy, r = th * 0.1, cut = th * 0.2;
  const outline = (sx = 1, sy = 1) => {
    const X = (x: number) => x * sx, Y = (y: number) => (y - (y0 + y1) / 2) * sy + (y0 + y1) / 2;
    g.beginPath(); g.moveTo(X(-tw / 2 + cut), Y(y0)); g.lineTo(X(tw / 2 - cut), Y(y0)); g.lineTo(X(tw / 2), Y(y0 + cut)); g.lineTo(X(tw / 2), Y(y1 - r));
    g.quadraticCurveTo(X(tw / 2), Y(y1), X(tw / 2 - r), Y(y1)); g.lineTo(X(-tw / 2 + r), Y(y1)); g.quadraticCurveTo(X(-tw / 2), Y(y1), X(-tw / 2), Y(y1 - r));
    g.lineTo(X(-tw / 2), Y(y0 + cut)); g.closePath();
  };
  g.save(); g.translate(lw * 1.2, lw * 1.6); outline(); g.fillStyle = "rgba(36,23,38,0.22)"; g.fill(); g.restore();
  outline(); g.fillStyle = CREAM; g.fill(); g.lineWidth = lw * 1.3; g.strokeStyle = INK; g.stroke();
  outline(0.9, 0.84); g.lineWidth = lw * 0.55; g.strokeStyle = RED; g.stroke();
  // the hole + its reinforcement ring (the string goes through it)
  g.fillStyle = "#f0c060"; g.beginPath(); g.arc(0, 0, th * 0.085, 0, Math.PI * 2); g.fill(); g.lineWidth = lw * 0.7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, th * 0.04, 0, Math.PI * 2); g.fill();
  // "SPARE"
  const cap = TAG_M.cap * UM * k, size = cap / 0.73, maxW = tw * 0.84, cy = y0 + th * 0.6;
  g.font = `900 ${size}px ${FONT}`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const s = "SPARE", ws = s.split("").map((c) => g.measureText(c).width), sp = size * 0.03, W = ws.reduce((a2, b2) => a2 + b2, 0) + sp * (s.length - 1);
  const kx = Math.min(1, maxW / W);
  g.save(); g.globalAlpha *= Math.max(0, Math.min(1, textA)); g.translate(0, cy + cap / 2); g.scale(kx, 1); let cx = -W / 2;
  for (let i = 0; i < s.length; i++) { g.fillStyle = INK; g.fillText(s[i], cx, 0); cx += ws[i] + sp; }
  g.restore();
  g.restore();
};
