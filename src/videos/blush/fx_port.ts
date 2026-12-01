// OWNER: agent c (cast + fx). The PORTAL FACES, SHARED by every place they appear so the portal dissolves read as ONE push
// (yawn QA A #23: two different drawings of the same face ghost through each other):
//   drawCheekFace: BEAN's round BLUSH DISC (story BLUSH_PAL): fx's crisp CHEEKPORT card over his screen-right cheek (portals 1
//     out + 3 inn), cast's drawn cheek (cast_red.ts draws the SAME function on his head card), the SKETCH's cheek in the
//     naturalist's notebook (portal 1 inn: cast_nat.ts draws it with hatch = true: the same disc + red-pencil hatching + a
//     graphite contour), and the CHEEK WINDOW's centre (portal 3 out: body paints it with these colours).
//     Geometry: the disc's visible radius = R (the soft rim fades to 0 exactly at R), centred on (cx, cy).
//   drawLensFace: the MAGNIFYING GLASS (portal 2 out): the glass radius = R (= story LENS_D / 2 on the LENSPORT card), a BRASS
//     rim from 1.0 R to 1.14 R (+ ink lines), the naturalist's HUGE magnified eye in the glass (eye 0..1), a slow blink
//     (blink 0..1: the lid comes down from the top), a curved window glint. Brain HQ's PORTHOLE rim (portal 2 inn: sets) uses
//     LENS_BRASS / LENS_INK so the two rims match at the dissolve.
// Pure Canvas2D (no Pen) so any owner can draw it into its own canvas. Deterministic.
import { BLUSH_PAL } from "./story";

/** the lens / porthole rim colours (light -> mid -> dark brass) + the ink line */
export const LENS_BRASS = ["#ffe59a", "#d9a640", "#9a6a1e"] as const;
export const LENS_INK = "#241726";
const TAU = Math.PI * 2;
const seeded = (i: number, s: number) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

/** BEAN's blush disc centred at (cx, cy), radius R (soft-edged; k 0..1 intensity; hatch = the naturalist's pencil-sketch version) */
export const drawCheekFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { k?: number; hatch?: boolean; veins?: number } = {}) => {
  const k = Math.max(0, Math.min(1, o.k ?? 1));
  if (k <= 0.001 || R <= 0) return;
  g.save();
  g.globalAlpha *= k;
  // the warm disc: a hot core, a rosy middle, a peachy rim that fades to nothing exactly at R
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R);
  gr.addColorStop(0, BLUSH_PAL.core); gr.addColorStop(0.42, BLUSH_PAL.core); gr.addColorStop(0.66, BLUSH_PAL.mid);
  gr.addColorStop(0.86, "rgba(255,179,168,0.55)"); gr.addColorStop(1, "rgba(255,179,168,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  // a soft inner warmth (slightly lower: blood pools low) + a satin sheen up-left
  const g2 = g.createRadialGradient(cx + 0.06 * R, cy + 0.1 * R, 0, cx + 0.06 * R, cy + 0.1 * R, 0.55 * R);
  g2.addColorStop(0, "rgba(232,28,58,0.55)"); g2.addColorStop(1, "rgba(232,28,58,0)");
  g.fillStyle = g2; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  const g3 = g.createRadialGradient(cx - 0.32 * R, cy - 0.36 * R, 0, cx - 0.32 * R, cy - 0.36 * R, 0.34 * R);
  g3.addColorStop(0, "rgba(255,246,236,0.55)"); g3.addColorStop(1, "rgba(255,246,236,0)");
  g.fillStyle = g3; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  if (o.veins && o.veins > 0.01) {
    // (qa) portal 3: fine branching CAPILLARIES under the skin (the cheek window's veins, seen from outside), so the deepest
    // frames of the bounce read as skin + blood vessels, never a flat red field
    g.save(); g.beginPath(); g.arc(cx, cy, 0.97 * R, 0, TAU); g.clip(); g.lineCap = "round"; g.lineJoin = "round";
    const twig = (x: number, y: number, a: number, len: number, w: number, d: number, s: number) => {
      let px = x, py = y, an = a;
      g.lineWidth = w; g.beginPath(); g.moveTo(px, py);
      for (let i = 0; i < 6; i++) { an += (seeded(i, s) - 0.5) * 0.7; px += Math.cos(an) * len / 6; py += Math.sin(an) * len / 6; g.lineTo(px, py); }
      g.stroke();
      if (d > 0) { twig(px, py, an - 0.5, len * 0.62, w * 0.62, d - 1, s * 1.7 + 1); twig(px, py, an + 0.55, len * 0.55, w * 0.6, d - 1, s * 2.3 + 2); }
    };
    for (let j = 0; j < 9; j++) {
      const a0 = (j / 9) * TAU + seeded(j, 21) * 0.5, r0 = (0.55 + 0.45 * seeded(j, 22)) * R;
      g.strokeStyle = `rgba(150,6,32,${0.42 * o.veins})`;
      twig(cx + Math.cos(a0) * r0 * 1.05, cy + Math.sin(a0) * r0 * 1.05, a0 + Math.PI + (seeded(j, 23) - 0.5) * 0.8, 0.5 * R, Math.max(1, 0.016 * R), 3, j + 1);
    }
    g.restore();
  }
  if (o.hatch) {
    // red-pencil hatching (diagonal strokes, a little uneven) clipped to the disc, then a light graphite contour
    g.save(); g.beginPath(); g.arc(cx, cy, 0.9 * R, 0, TAU); g.clip();
    g.lineCap = "round";
    for (let i = -11; i <= 11; i++) {
      const off = i * 0.085 * R + (seeded(i, 3) - 0.5) * 0.03 * R, wob = (seeded(i, 5) - 0.5) * 0.08 * R;
      g.strokeStyle = `rgba(150,18,40,${0.28 + 0.14 * seeded(i, 7)})`; g.lineWidth = Math.max(1, R * (0.016 + 0.01 * seeded(i, 9)));
      g.beginPath(); g.moveTo(cx + off - 0.9 * R, cy + 0.9 * R + wob); g.lineTo(cx + off + 0.9 * R, cy - 0.9 * R - wob); g.stroke();
    }
    g.restore();
    g.strokeStyle = "rgba(70,60,70,0.55)"; g.lineWidth = Math.max(1, R * 0.022);
    g.beginPath(); g.arc(cx, cy, 0.8 * R, -0.3, TAU - 0.9); g.stroke();
    g.beginPath(); g.arc(cx + 0.02 * R, cy - 0.01 * R, 0.82 * R, 2.2, 3.4); g.stroke();
  }
  g.restore();
};

/** the magnified eye in the glass (glass radius R): iris, pupil, lashes, a bushy grey brow at the top, the blinking lid */
const lensEye = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, eye: number, blink: number) => {
  g.save();
  g.globalAlpha *= eye;
  // warm skin all round (we are looking at the side of his face through the glass)
  const sk = g.createRadialGradient(cx, cy, 0.2 * R, cx, cy, R);
  sk.addColorStop(0, "#ffd9be"); sk.addColorStop(1, "#f2b896");
  g.fillStyle = sk; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  // crow's feet + an under-eye crease (an old, kind face)
  g.strokeStyle = "rgba(150,80,70,0.45)"; g.lineCap = "round"; g.lineWidth = 0.022 * R;
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx + sd * 0.78 * R, cy + (-0.12 + 0.12 * i) * R); g.lineTo(cx + sd * 0.94 * R, cy + (-0.2 + 0.2 * i) * R); g.stroke(); }
  g.beginPath(); g.ellipse(cx, cy + 0.12 * R, 0.62 * R, 0.42 * R, 0, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
  // the eye (almond white), the iris (hazel-green, fibres), the pupil, two catch-lights
  const ew = 0.7 * R, eh = 0.44 * R, ey = cy - 0.02 * R;
  const lidY = ey - eh + 2 * eh * Math.min(1, blink * 1.04);
  g.save();
  g.beginPath(); g.ellipse(cx, ey, ew, eh, 0, 0, TAU); g.fillStyle = "#fffdf8"; g.fill();
  g.clip();
  const ir = 0.36 * R, ix = cx + 0.02 * R, iy = ey + 0.02 * R;
  const ig = g.createRadialGradient(ix, iy, 0.1 * ir, ix, iy, ir);
  ig.addColorStop(0, "#c89a3a"); ig.addColorStop(0.45, "#6a9a5a"); ig.addColorStop(1, "#2e5a46");
  g.fillStyle = ig; g.beginPath(); g.arc(ix, iy, ir, 0, TAU); g.fill();
  g.strokeStyle = "rgba(30,60,40,0.45)"; g.lineWidth = 0.012 * R;
  for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU, r0 = ir * (0.42 + 0.08 * seeded(i, 1)); g.beginPath(); g.moveTo(ix + Math.cos(a) * r0, iy + Math.sin(a) * r0); g.lineTo(ix + Math.cos(a) * ir * 0.95, iy + Math.sin(a) * ir * 0.95); g.stroke(); }
  g.strokeStyle = "#1e3a2c"; g.lineWidth = 0.03 * R; g.beginPath(); g.arc(ix, iy, ir, 0, TAU); g.stroke();
  g.fillStyle = "#140e14"; g.beginPath(); g.arc(ix, iy, 0.16 * R, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(ix - 0.13 * R, iy - 0.13 * R, 0.085 * R, 0.07 * R, -0.5, 0, TAU); g.fill();
  g.beginPath(); g.arc(ix + 0.12 * R, iy + 0.12 * R, 0.035 * R, 0, TAU); g.fill();
  // a soft shadow under the upper lid
  const sh = g.createLinearGradient(0, ey - eh, 0, ey - 0.2 * eh);
  sh.addColorStop(0, "rgba(120,60,70,0.35)"); sh.addColorStop(1, "rgba(120,60,70,0)");
  g.fillStyle = sh; g.fillRect(cx - ew, ey - eh, 2 * ew, 0.9 * eh);
  // THE BLINK: the upper lid slides down over the eye (skin, a crease above its edge)
  if (blink > 0.001) {
    g.fillStyle = "#f6c2a2"; g.fillRect(cx - ew - 2, ey - eh - 2, 2 * ew + 4, lidY - (ey - eh) + 2);
    g.strokeStyle = "rgba(150,80,70,0.5)"; g.lineWidth = 0.02 * R; g.beginPath(); g.moveTo(cx - 0.5 * ew, lidY - 0.16 * R); g.quadraticCurveTo(cx, lidY - 0.24 * R, cx + 0.5 * ew, lidY - 0.16 * R); g.stroke();
  }
  g.restore();
  // the eye's ink outline + the lash line (follows the lid)
  g.strokeStyle = LENS_INK; g.lineWidth = 0.035 * R;
  g.beginPath(); g.ellipse(cx, ey, ew, eh, 0, 0.05 * Math.PI, 0.95 * Math.PI); g.stroke();
  g.lineWidth = 0.055 * R; g.lineCap = "round";
  if (blink < 0.02) { g.beginPath(); g.ellipse(cx, ey, ew, eh, 0, Math.PI, TAU); g.stroke(); }
  else { g.beginPath(); g.moveTo(cx - ew, ey); g.quadraticCurveTo(cx, 2 * lidY - ey - (lidY - ey) * 0.1, cx + ew, ey); g.stroke(); }
  // lashes on the lid edge (a few chunky curls)
  for (let i = 0; i < 6; i++) {
    const u = -0.75 + i * 0.3, x = cx + u * ew, yb = blink < 0.02 ? ey - eh * Math.sqrt(Math.max(0, 1 - u * u)) : ey + (lidY - ey) * (1 - u * u);
    g.lineWidth = 0.03 * R; g.beginPath(); g.moveTo(x, yb); g.quadraticCurveTo(x + u * 0.06 * R, yb - 0.08 * R, x + u * 0.12 * R, yb - 0.1 * R); g.stroke();
  }
  // the BUSHY grey-brown brow sweeping across the top of the glass (generic: tufts, not a portrait)
  g.fillStyle = "#8a7a6a";
  for (let i = 0; i < 16; i++) {
    const u = i / 15, x = cx - 0.95 * R + 1.9 * R * u, y = cy - 0.66 * R - 0.1 * R * Math.sin(u * Math.PI) + 0.04 * R * seeded(i, 2);
    g.beginPath(); g.ellipse(x, y, 0.13 * R, 0.07 * R, -0.3 + 0.6 * seeded(i, 4), 0, TAU); g.fill();
  }
  g.strokeStyle = "rgba(60,50,50,0.5)"; g.lineWidth = 0.016 * R;
  for (let i = 0; i < 14; i++) { const x = cx - 0.85 * R + 1.7 * R * (i / 13), y = cy - 0.66 * R - 0.08 * R * Math.sin((i / 13) * Math.PI); g.beginPath(); g.moveTo(x, y + 0.05 * R); g.lineTo(x + 0.1 * R, y - 0.04 * R); g.stroke(); }
  g.restore();
};

/** the magnifier lens centred at (cx, cy), glass radius R: brass rim, the glass, an optional magnified eye (eye 0..1, blink 0..1) */
export const drawLensFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { eye?: number; blink?: number } = {}) => {
  const eye = Math.max(0, Math.min(1, o.eye ?? 0)), blink = Math.max(0, Math.min(1, o.blink ?? 0));
  g.save();
  // the glass: a cool clear tint (the study shows through faintly where there is no eye)
  const gl = g.createRadialGradient(cx - 0.2 * R, cy - 0.25 * R, 0.1 * R, cx, cy, R);
  gl.addColorStop(0, "rgba(236,248,255,0.32)"); gl.addColorStop(1, "rgba(170,210,235,0.42)");
  g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  if (eye > 0.01) { g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip(); lensEye(g, cx, cy, R, eye, blink); g.restore(); }
  // a fish-eye vignette at the glass edge (thick glass)
  const vg = g.createRadialGradient(cx, cy, 0.72 * R, cx, cy, R);
  vg.addColorStop(0, "rgba(40,60,80,0)"); vg.addColorStop(1, "rgba(40,60,80,0.32)");
  g.fillStyle = vg; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  // the brass rim (1.0 R .. 1.14 R): a lit band with a bright top-left highlight and a dark bottom-right
  const rg = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  rg.addColorStop(0, LENS_BRASS[0]); rg.addColorStop(0.45, LENS_BRASS[1]); rg.addColorStop(1, LENS_BRASS[2]);
  g.lineWidth = 0.14 * R; g.strokeStyle = rg; g.beginPath(); g.arc(cx, cy, 1.07 * R, 0, TAU); g.stroke();
  g.lineWidth = 0.025 * R; g.strokeStyle = "rgba(255,250,220,0.8)"; g.beginPath(); g.arc(cx, cy, 1.07 * R, 3.6, 4.6); g.stroke();
  g.strokeStyle = LENS_INK; g.lineWidth = 0.03 * R;
  g.beginPath(); g.arc(cx, cy, 1.0 * R, 0, TAU); g.stroke();
  g.beginPath(); g.arc(cx, cy, 1.14 * R, 0, TAU); g.stroke();
  // the window glint: one big curved streak + a dot (over the eye too: it is ON the glass)
  g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 0.06 * R;
  g.beginPath(); g.arc(cx, cy, 0.8 * R, 3.55, 4.25); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(cx - 0.2 * R, cy - 0.78 * R, 0.035 * R, 0, TAU); g.fill();
  g.restore();
};
