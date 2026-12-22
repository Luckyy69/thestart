// OWNER: agent b (props). PAL's small round BACKPACK, drawn in his BODY layer BEHIND the torso (cast_lo_body calls drawPack): one round soft pack that peeks out behind the shoulder he turns away
// from: a flap seam, a round sewn pocket, a soft highlight. NO hanging straps, no rolls, no bottles, nothing that sticks out.
import { Pen } from "../bridge/toon";
import { P2, local, rgba, WHITE } from "./cast_lo_kit";
/** x, y = the torso centre (card units); m = units per metre; a = the body angle; tw = the turn (-1..1) */
export const drawPack = (p: Pen, x: number, y: number, m: number, a: number, tw: number, lt: number) => local(p, x, y, a, () => {
  const sg = Math.sign(tw || 1), c = -0.15 * tw * m, rx = 0.245 * m, ry = 0.2 * m, y0 = -0.02 * m, e = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.8);
  const sup = (cx: number, cy: number, w: number, h: number): P2[] => Array.from({ length: 60 }, (_, i) => { const u = (i / 60) * Math.PI * 2; return [cx + w * e(Math.cos(u)), cy + h * e(Math.sin(u))]; }), q = sup(c, y0, rx, ry);
  p.shadedFill(q, "#ff6a4a", "#c03a3c", lt, rx, 0.3);
  // the flap: the top third a touch lighter, with one curved seam; the pocket sits low on the side that shows
  const g = p.g; g.save(); p.path(q, true); g.clip(); g.fillStyle = "#ff8558"; g.beginPath(); g.ellipse(c, y0 - ry * 0.98, rx * 1.15, ry * 0.92, 0, 0, 7); g.fill(); g.strokeStyle = "#8e2438"; g.lineWidth = 3.5; g.stroke();
  p.poly(sup(c - sg * rx * 0.62, y0 + ry * 0.5, rx * 0.36, ry * 0.3), "#e84e42", 3.5); p.ell(c - sg * rx * 0.68, y0 + ry * 0.36, rx * 0.14, ry * 0.07, rgba("#ffc0a0", 0.8), 0); g.restore();
  p.poly(q, null, 5.5); p.ell(c - rx * 0.62 * sg, y0 - ry * 0.52, rx * 0.17, ry * 0.12, rgba(WHITE, 0.6), 0, 0, 360);
});
