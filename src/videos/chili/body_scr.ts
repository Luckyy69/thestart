// OWNER: agent b (interior). Brain HQ's round ALARM screen pictures (Canvas2D; the glass is the circle inscribed in the S x S
// canvas): through portal 2's dissolve the SAME red beacon lamp picture as the tongue's hero lamp (fx_port drawAlarmLamp, R =
// the glass radius, the same spin), then (221-229 cross-fade) THE ALARM FEED: a dark red alarm room, the hero alarm box with its
// padlock hanging OPEN + its red lamp spinning (a beam wedge), alarm waves, and a BIG flame pictogram (no words, ~45 % of the
// screen height); a red border throb on hqAt.sign; scanlines + an edge vignette. body.ts calls it through a Dyn keyed on the
// quantised state (it redraws only when the picture changes).
import { drawAlarmLamp } from "./fx_port";
import { ALARM_PAL, ALARM_C } from "./story";
import { drawLampState } from "./body_alarm";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const INK = "#241726";
const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
/** a cartoon flame (unit: base centre (x, y), height h): ink silhouette, red -> orange -> yellow -> white core; v = 0/1 drawing */
export const drawFlame = (g: G, x: number, y: number, h: number, v = 0) => {
  const lobe = (s: number, col: string, ink: number) => {
    const w = h * 0.62 * s, H = h * s, j = v ? 0.05 : -0.05;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x - w * 0.62, y, x - w * 0.62, y - H * 0.42, x - w * 0.34, y - H * 0.62);
    g.quadraticCurveTo(x - w * 0.36, y - H * 0.38, x - w * 0.12, y - H * 0.5);
    g.quadraticCurveTo(x - w * (0.2 + j), y - H * 0.82, x + w * (0.04 + j), y - H);
    g.quadraticCurveTo(x + w * 0.1, y - H * 0.7, x + w * 0.26, y - H * 0.66);
    g.quadraticCurveTo(x + w * 0.24, y - H * 0.5, x + w * 0.34, y - H * 0.42);
    g.bezierCurveTo(x + w * 0.62, y - H * 0.3, x + w * 0.62, y, x, y);
    g.closePath();
    g.fillStyle = col; g.fill();
    if (ink) { g.lineWidth = ink; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  };
  g.save();
  lobe(1, "#e8241e", h * 0.045);
  g.translate(0, -h * 0.02); lobe(0.74, "#ff7a1a", 0);
  lobe(0.5, "#ffd23a", 0);
  lobe(0.27, "#fff6d0", 0);
  g.restore();
};
/** the alarm feed (S x S): spin = the lamp rotor angle, throb 0..1 the red border, v = the flame's 2-drawing flicker */
export const drawFeed = (g: G, S: number, spin: number, throb: number, v: number) => {
  const c = S / 2;
  g.save();
  // the alarm room: a dark maroon wall, a hot red glow pulsing with the beam, a floor
  const flash = 0.5 + 0.5 * Math.cos(spin);
  const bg = g.createRadialGradient(c * 0.8, c * 0.9, S * 0.05, c, c, S * 0.72);
  bg.addColorStop(0, `rgb(${Math.round(150 + 70 * flash)},${Math.round(30 + 20 * flash)},30)`); bg.addColorStop(0.55, "#5a0c16"); bg.addColorStop(1, "#22040a");
  g.fillStyle = bg; g.fillRect(0, 0, S, S);
  g.fillStyle = "#3a0810"; g.fillRect(0, S * 0.83, S, S * 0.17);
  g.fillStyle = "rgba(255,120,90,0.25)"; g.fillRect(0, S * 0.83, S, S * 0.012);
  // the alarm box (left of centre): cream body, red trim, the door panel, the padlock OPEN (swung shackle)
  const bx = S * 0.33, bw = S * 0.36, by0 = S * 0.42, by1 = S * 0.84;
  const lampY = by0 - S * 0.11, lampR = S * 0.105;
  // the beam wedge from the lamp (behind everything else on the box)
  g.save(); g.globalCompositeOperation = "lighter";
  const bdir = spin, beam = g.createRadialGradient(bx, lampY, lampR * 0.5, bx, lampY, S * 0.75);
  beam.addColorStop(0, "rgba(255,90,60,0.55)"); beam.addColorStop(1, "rgba(255,40,20,0)");
  g.fillStyle = beam; g.beginPath(); g.moveTo(bx, lampY); g.arc(bx, lampY, S * 0.75, bdir - 0.32, bdir + 0.32); g.closePath(); g.fill();
  g.restore();
  // alarm waves round the lamp
  g.lineCap = "round";
  for (let k = 0; k < 3; k++) { const r = lampR * (1.5 + k * 0.55); g.strokeStyle = `rgba(255,200,170,${0.75 - 0.2 * k})`; g.lineWidth = S * 0.014; for (const sd of [-1, 1]) { g.beginPath(); g.arc(bx, lampY, r, sd < 0 ? Math.PI * 0.8 : -Math.PI * 0.2, sd < 0 ? Math.PI * 1.2 : Math.PI * 0.2); g.stroke(); } }
  rr(g, bx - bw / 2, by0, bx + bw / 2, by1, S * 0.035); g.fillStyle = ALARM_PAL.box; g.fill(); g.lineWidth = S * 0.012; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#c43a2a"; g.fillRect(bx - bw / 2 + S * 0.006, by1 - S * 0.04, bw - S * 0.012, S * 0.028);
  g.fillStyle = "#c43a2a"; g.fillRect(bx - bw / 2 + S * 0.006, by0 + S * 0.012, bw - S * 0.012, S * 0.022);
  // the lamp on top: a neck + the dome (the same drawing, red, spinning)
  g.fillStyle = "#3a3440"; g.fillRect(bx - S * 0.03, by0 - S * 0.03, S * 0.06, S * 0.035);
  drawAlarmLamp(g, bx, lampY, lampR, { k: 1, spin });
  // the open padlock: brass body, "43°C", the shackle swung off to the right
  const lx = bx, ly = (by0 + by1) / 2 + S * 0.02, lw = S * 0.19, lh = S * 0.155;
  g.lineWidth = S * 0.02; g.strokeStyle = "#dfe4ee"; g.beginPath(); g.arc(lx + lw * 0.46, ly - lh * 0.62, S * 0.042, Math.PI * 1.0, Math.PI * 1.95); g.stroke();
  g.lineWidth = S * 0.006; g.strokeStyle = INK; g.beginPath(); g.arc(lx + lw * 0.46, ly - lh * 0.62, S * 0.052, Math.PI * 1.0, Math.PI * 1.95); g.stroke();
  rr(g, lx - lw / 2, ly - lh / 2, lx + lw / 2, ly + lh / 2, S * 0.02); g.fillStyle = "#f0c450"; g.fill(); g.lineWidth = S * 0.008; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#3a1e06"; g.font = `900 ${Math.round(S * 0.07)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(`${ALARM_C}°C`, lx, ly - lh * 0.08, lw * 0.86);
  g.fillStyle = "#1a1014"; g.beginPath(); g.arc(lx, ly + lh * 0.28, S * 0.01, 0, TAU); g.fill();
  // the BIG flame pictogram (right): ~45 % of the screen height
  drawFlame(g, S * 0.7, S * 0.84, S * 0.6, v);
  // scanlines + the glass edge vignette
  g.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0; y < S; y += Math.max(4, S / 220)) g.fillRect(0, y, S, Math.max(1.5, S / 600));
  const vg = g.createRadialGradient(c, c, S * 0.4, c, c, S * 0.5);
  vg.addColorStop(0, "rgba(20,0,4,0)"); vg.addColorStop(1, "rgba(20,0,4,0.55)");
  g.fillStyle = vg; g.fillRect(0, 0, S, S);
  // the red border throb (hqAt.sign)
  if (throb > 0.003) { g.strokeStyle = `rgba(255,40,30,${0.85 * throb})`; g.lineWidth = S * 0.045; g.beginPath(); g.arc(c, c, S * 0.475, 0, TAU); g.stroke(); }
  g.restore();
};
let scratch: HTMLCanvasElement | null = null;
/** the whole screen picture: mix 0 = the hero lamp picture (red, spinning), 1 = the alarm feed */
export const drawScreen = (g: G, S: number, st: { mix: number; spin: number; throb: number; v: number }) => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (st.mix < 0.999) drawLampState(g, S, 1, 1, st.spin);
  if (st.mix > 0.001) {
    g.save(); g.globalAlpha = st.mix;
    if (st.mix < 0.999) {
      if (!scratch || scratch.width !== S) { scratch = document.createElement("canvas"); scratch.width = scratch.height = S; }
      const sg = scratch.getContext("2d")!; sg.clearRect(0, 0, S, S); drawFeed(sg, S, st.spin, st.throb, st.v); g.drawImage(scratch, 0, 0);
    }
    else drawFeed(g, S, st.spin, st.throb, st.v);
    g.restore();
  }
};
