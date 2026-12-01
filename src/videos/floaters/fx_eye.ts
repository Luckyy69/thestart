// OWNER: agent c (cast + fx). BEAN's EYE picture, SHARED by every place it appears so the portal dissolves read as ONE push
// (yawn QA A #23: two different drawings of the same face ghost through each other):
//   - fx.ts's crisp EYEPORT card over BEAN's screen-right eye (story EYEP_L, EYEP_D) during portals 1, 2, 3,
//   - cast's drawn eye (the same colours: story IRIS_PAL),
//   - sets' giant IRIS wall in the eye (sets_eye.ts paints its texture with drawIrisFace: the pupil = the hole, PUPIL_K),
//   - fx_vision.tsx's IrisWipe (the same fibres + rim).
// Pure Canvas2D (no Pen) so any owner can draw it into its own canvas.
import { IRIS_PAL, PUPIL_K } from "./story";

/** BEAN's iris (+ pupil) centred at (cx, cy), outer radius R; hole = true leaves the pupil transparent (sets' iris wall);
 *  shine = the white catch-light (the outside eye only) */
export const drawIrisFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { hole?: boolean; shine?: boolean } = {}) => {
  g.save();
  const gr = g.createRadialGradient(cx, cy, R * PUPIL_K * 0.5, cx, cy, R);
  gr.addColorStop(0, IRIS_PAL.fleck); gr.addColorStop(0.45, IRIS_PAL.iris); gr.addColorStop(1, IRIS_PAL.rim);
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(60,30,10,0.35)"; g.lineWidth = Math.max(1, R * 0.012);
  for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * PUPIL_K * 0.52, cy + Math.sin(a) * R * PUPIL_K * 0.52); g.lineTo(cx + Math.cos(a) * R * 0.96, cy + Math.sin(a) * R * 0.96); g.stroke(); }
  g.strokeStyle = IRIS_PAL.rim; g.lineWidth = R * 0.06; g.beginPath(); g.arc(cx, cy, R * 0.97, 0, Math.PI * 2); g.stroke();
  if (o.hole) { g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(cx, cy, R * PUPIL_K, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = "source-over"; }
  else { g.fillStyle = IRIS_PAL.pupil; g.beginPath(); g.arc(cx, cy, R * PUPIL_K, 0, Math.PI * 2); g.fill(); }
  if (o.shine) { g.fillStyle = "rgba(255,255,255,0.92)"; g.beginPath(); g.ellipse(cx - R * 0.32, cy - R * 0.34, R * 0.16, R * 0.12, -0.5, 0, Math.PI * 2); g.fill(); }
  g.restore();
};
