// OWNER: agent b (props). OPTIONAL canvas painters for the two HELD things the cast / fx agent draws on its cards (THE GIANT GOLDEN KEY:
// keyAt, THE PAPER-PLANE TICKET: ticketAt). The cast owns where + how they are held; these only paint the object, so the key and the ticket
// match the props' glossy cartoon look. Pure 2D canvas, deterministic, NO text, NO logo.
//   paintKey(g, L, ang?)    a WIDE FLAT golden key, total length L px along +x from (0, 0) = the bow's centre: a big round bow (a ring with a
//                           four-lobe clover cut-out), a SHORT FAT shaft, CHUNKY teeth; ink outline, a warm shade, a sparkle highlight.
//                           Keep it at chest height or above, never pointed at anyone.
//   paintTicket(g, s, fold) a golden-cream paper plane (a red ticket stripe, a round punch hole; no text), centred on (0, 0), nose toward +x,
//                           span ~2 s px; fold 0..1 (0 = a flat ticket card, 1 = folded plane).
import { PB_PAL } from "./story";

const P = PB_PAL;
type G = CanvasRenderingContext2D;

export const paintKey = (g: G, L: number, ang = 0) => {
  const R = L * 0.24, sw = Math.max(4, L * 0.035), sh = L * 0.13, x0 = R * 0.75, x1 = L * 0.97;
  g.save(); g.rotate(ang); g.lineJoin = "round"; g.lineCap = "round";
  const body = () => {
    g.beginPath();
    g.arc(0, 0, R, 0, Math.PI * 2);
    g.moveTo(x0, -sh / 2); g.lineTo(x1, -sh / 2); g.quadraticCurveTo(x1 + sh * 0.25, -sh / 2, x1 + sh * 0.25, 0); g.lineTo(x1 + sh * 0.25, sh / 2);
    // chunky teeth hanging under the end of the shaft
    const t0 = L * 0.62, tw = L * 0.11;
    g.lineTo(x1, sh / 2 + 0.001); g.lineTo(x1, sh / 2 + sh * 1.1); g.lineTo(x1 - tw, sh / 2 + sh * 1.1); g.lineTo(x1 - tw, sh / 2 + sh * 0.55);
    g.lineTo(x1 - tw * 1.6, sh / 2 + sh * 0.55); g.lineTo(x1 - tw * 1.6, sh / 2 + sh * 1.1); g.lineTo(t0, sh / 2 + sh * 1.1); g.lineTo(t0, sh / 2); g.lineTo(x0, sh / 2); g.closePath();
  };
  // shadow, fill, outline
  g.save(); g.translate(sw * 0.8, sw * 1.1); body(); g.fillStyle = "rgba(28,20,36,0.28)"; g.fill(); g.restore();
  body();
  const gr = g.createLinearGradient(0, -R, 0, R); gr.addColorStop(0, P.goldHi); gr.addColorStop(0.35, P.gold); gr.addColorStop(1, P.goldDk);
  g.fillStyle = gr; g.fill(); g.lineWidth = sw; g.strokeStyle = P.ink; g.stroke();
  // the clover cut-out in the bow (four round lobes)
  const c = R * 0.2;
  g.beginPath();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(dx * c + c * 0.95, dy * c); g.arc(dx * c, dy * c, c * 0.95, 0, Math.PI * 2); }
  g.fillStyle = P.goldDk; g.fill(); g.lineWidth = sw * 0.7; g.stroke();
  g.beginPath(); g.arc(0, 0, R * 0.78, Math.PI * 1.05, Math.PI * 1.6); g.lineWidth = sw * 0.9; g.strokeStyle = P.goldHi; g.stroke();
  // a shine stripe along the shaft
  g.beginPath(); g.moveTo(x0 + sh * 0.3, -sh * 0.18); g.lineTo(x1 - sh * 0.3, -sh * 0.18); g.lineWidth = sh * 0.18; g.strokeStyle = "rgba(255,250,220,0.75)"; g.stroke();
  g.restore();
};

export const paintTicket = (g: G, s: number, fold = 1) => {
  const sw = Math.max(3, s * 0.07);
  g.save(); g.lineJoin = "round";
  if (fold < 0.5) {
    // the flat ticket card (a stub line, a punch hole)
    const w = s * 1.7, h = s * 0.9, k = 1 - fold * 2;
    g.scale(1, 0.4 + 0.6 * k);
    g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, s * 0.12); g.fillStyle = P.ticket; g.fill(); g.lineWidth = sw; g.strokeStyle = P.ink; g.stroke();
    g.fillStyle = P.ticketStripe; g.fillRect(-w / 2 + sw, -h * 0.12, w - 2 * sw, h * 0.24);
    g.setLineDash([s * 0.08, s * 0.07]); g.beginPath(); g.moveTo(w * 0.22, -h / 2 + sw); g.lineTo(w * 0.22, h / 2 - sw); g.lineWidth = sw * 0.6; g.stroke(); g.setLineDash([]);
    g.beginPath(); g.arc(w * 0.36, 0, s * 0.08, 0, Math.PI * 2); g.fillStyle = P.ink; g.fill();
  } else {
    // the folded paper plane: two wings + the keel, the stripe on the near wing
    g.beginPath(); g.moveTo(s, 0); g.lineTo(-s, -s * 0.62); g.lineTo(-s * 0.55, 0); g.closePath(); g.fillStyle = "#f4e0a8"; g.fill(); g.lineWidth = sw; g.strokeStyle = P.ink; g.stroke();
    g.beginPath(); g.moveTo(s, 0); g.lineTo(-s, s * 0.7); g.lineTo(-s * 0.55, 0); g.closePath(); g.fillStyle = P.ticket; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(s * 0.55, s * 0.12); g.lineTo(-s * 0.85, s * 0.6); g.lineTo(-s * 0.7, s * 0.45); g.lineTo(s * 0.45, s * 0.05); g.closePath(); g.fillStyle = P.ticketStripe; g.fill();
    g.beginPath(); g.moveTo(s, 0); g.lineTo(-s * 0.55, 0); g.lineTo(-s * 0.7, s * 0.18); g.closePath(); g.fillStyle = "#d8c08a"; g.fill(); g.stroke();
    g.beginPath(); g.arc(-s * 0.35, s * 0.33, s * 0.06, 0, Math.PI * 2); g.fillStyle = P.ink; g.fill();
  }
  g.restore();
};
