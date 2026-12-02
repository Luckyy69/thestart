// OWNER: agent c (cast + fx). The SHARED pictures (pure Canvas2D, no Pen, so any owner can draw them into its own canvas), one
// drawing per thing so the portal dissolves + the screens read as ONE world (yawn QA A #23; blush QA B #2: no flat single-colour
// portal frames: every face keeps detail at full screen):
//   drawEyeFace / drawIris / irisAt / drawEyeBezel: BEAN's EYE (story EYE_PAL; from nose: cast_nose's drawn eyes use it).
//   drawMouthFace: BEAN's OPEN MOUTH "AAH" after the bite (story TONGUE_PAL + CHILI_PAL): the lips (a soft rosy rim + a highlight),
//     the upper teeth row, the pink TONGUE with a little red chili chunk on it + papillae dots, the dark throat + the uvula, a
//     wet glint: PORTAL 1's out face (fx's crisp MOUTHPORT card over BEAN's mouth at MOUTHP_L, MOUTH_D = the mouth width: crisp
//     at 2048 down to ~0.3 m) AND its inn face (sets paints the giant LIPS GATE + the face wall round it with the same lips +
//     teeth colours/shapes; the tongue + throat beyond are the real 3D set): they must hand over at the dissolve (86-98).
//   drawAlarmLamp: THE BEACON LAMP (story ALARM_PAL): a round glass dome seen from the front: ribbed glass, a chrome reflector +
//     bulb inside (k 0 = the green "armed" glow, 1 = RED), the reflector's beam angle `spin`, a rim ring: PORTAL 2's out face
//     (body's hero lamp texture) AND its inn face (body's HQ ALARM screen: its bezel + the lamp picture on the glass through the
//     dissolve 208-220), the HQ screen's feed, the field lamps.
//   drawThermoBadge: the "21°C" readout (a round enamel badge, big bold digits + "°C", a thin ring): the THERMOMETER's badge
//     (cast, >= 6 % of the frame height in C1hook / C4meme / C5two) + any picture of it.
//   drawChili: THE CHILI (story CHILI_PAL): a glossy curved red pod with a green calyx + stem, a long highlight streak, `bite` 0..1
//     a bite taken out of the tip: BEAN's chili (cast), the burglar's colours, the bush peppers' look (sets / props textures).
// LEAD PLACEHOLDER drawings for the new pictures with the final signatures; the eye functions are nose's finals.
import { EYE_PAL, TONGUE_PAL, CHILI_PAL, ALARM_PAL, TEMP_C } from "./story";

type P2 = [number, number];
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgba = (h: string, a: number) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a))})`; };
const mixC = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const INK = "#241726";

/** the iris disc alone (fibres, flecks, limbal rim, collarette, pupil, catch-lights), centre (x, y), radius R */
export const drawIris = (g: CanvasRenderingContext2D, x: number, y: number, R: number, o: { pupil?: number; shine?: boolean } = {}) => {
  const pr = R * (o.pupil ?? 0.4);
  g.save();
  g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.clip();
  // base: gold near the pupil -> warm hazel -> dark rim
  const gr = g.createRadialGradient(x, y, pr * 0.8, x, y, R);
  gr.addColorStop(0, EYE_PAL.fleck); gr.addColorStop(0.28, mixC(EYE_PAL.fleck, EYE_PAL.iris, 0.55)); gr.addColorStop(0.62, EYE_PAL.iris);
  gr.addColorStop(0.9, mixC(EYE_PAL.iris, EYE_PAL.rim, 0.6)); gr.addColorStop(1, EYE_PAL.rim);
  g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  // radial fibres: light + dark strands, wavy (the detail that keeps a full-screen iris alive)
  const n = Math.max(48, Math.min(220, Math.round(R * 1.2)));
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.03 * rnd(7, i), r0 = pr * (1.02 + 0.2 * rnd(3, i)), r1 = R * (0.62 + 0.36 * rnd(5, i)), wob = 0.05 * (rnd(9, i) - 0.5);
    const light = i % 3 !== 0;
    g.strokeStyle = light ? rgba("#ffe0a0", 0.22 + 0.2 * rnd(11, i)) : rgba(EYE_PAL.rim, 0.25 + 0.2 * rnd(13, i));
    g.lineWidth = Math.max(0.6, R * (light ? 0.016 : 0.022) * (0.6 + 0.8 * rnd(17, i)));
    g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
    g.quadraticCurveTo(x + Math.cos(a + wob) * (r0 + r1) * 0.5, y + Math.sin(a + wob) * (r0 + r1) * 0.5, x + Math.cos(a - wob * 0.5) * r1, y + Math.sin(a - wob * 0.5) * r1);
    g.stroke();
  }
  // crypts: a few soft dark lozenges in the mid zone
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rnd(21, i), r = R * (0.55 + 0.15 * rnd(23, i));
    g.fillStyle = rgba(EYE_PAL.rim, 0.18); g.beginPath(); g.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, R * 0.06, R * 0.025, a, 0, Math.PI * 2); g.fill();
  }
  // gold flecks
  for (let i = 0; i < 14; i++) {
    const a = rnd(31, i) * Math.PI * 2, r = pr * 1.2 + (R * 0.8 - pr * 1.2) * rnd(33, i);
    g.fillStyle = rgba(EYE_PAL.fleck, 0.55 + 0.3 * rnd(35, i)); g.beginPath(); g.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, R * (0.025 + 0.03 * rnd(37, i)), R * 0.018, a, 0, Math.PI * 2); g.fill();
  }
  // collarette (a wavy ring round the pupil) + the limbal ring
  g.strokeStyle = rgba("#ffd27a", 0.5); g.lineWidth = Math.max(0.8, R * 0.03);
  g.beginPath();
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2, r = pr * 1.55 + R * 0.03 * Math.sin(i * 1.7); if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  g.stroke();
  const lr = g.createRadialGradient(x, y, R * 0.82, x, y, R);
  lr.addColorStop(0, rgba(EYE_PAL.rim, 0)); lr.addColorStop(1, rgba("#2a1206", 0.85));
  g.fillStyle = lr; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  // the pupil (a soft edge) + the upper-lid shadow over the iris top
  const pg = g.createRadialGradient(x, y, pr * 0.85, x, y, pr * 1.05);
  pg.addColorStop(0, EYE_PAL.pupil); pg.addColorStop(1, rgba(EYE_PAL.pupil, 0));
  g.fillStyle = pg; g.beginPath(); g.arc(x, y, pr * 1.05, 0, Math.PI * 2); g.fill();
  const sh = g.createLinearGradient(0, y - R, 0, y - R * 0.2);
  sh.addColorStop(0, rgba("#3a1a10", 0.45)); sh.addColorStop(1, rgba("#3a1a10", 0));
  g.fillStyle = sh; g.fillRect(x - R, y - R, 2 * R, R);
  g.restore();
  if (o.shine ?? true) {
    // a big soft window catch-light (upper-left) + a small sharp one (lower-right)
    g.save();
    g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(x - R * 0.36, y - R * 0.38, R * 0.22, R * 0.16, -0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(x - R * 0.36, y - R * 0.38, R * 0.34, R * 0.26, -0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.arc(x + R * 0.3, y + R * 0.32, R * 0.07, 0, Math.PI * 2); g.fill();
    g.restore();
  }
};

export type EyeO = {
  /** pupil travel (-1..1 each axis; x +1 = screen right): scaled to the free sclera room */ look?: [number, number];
  shine?: boolean;
  /** sclera radii (same units as R); default [1.42 R, 1.6 R] */ sclera?: [number, number];
  /** 0..1 upper / lower lid closure */ top?: number; bot?: number;
  /** lid skin colour */ skin?: string;
  /** pupil size (fraction of R) */ pupil?: number;
  /** ink outline width (canvas px); 0 = none */ ink?: number;
};
/** the iris centre for a look (shared with cast's self-check) */
export const irisAt = (cx: number, cy: number, R: number, o: EyeO = {}): P2 => {
  const [lx, ly] = o.look ?? [0, 0], [rx, ry] = o.sclera ?? [R * 1.42, R * 1.6];
  return [cx + lx * Math.max(0, rx - 0.78 * R), cy + ly * Math.max(0, ry - 0.82 * R)];
};
// (QA2 B#10) `join` continues the current sub-path (lineTo): the lid FILL is one closed shape (a moveTo here split it into an
// empty sliver, so the lids never filled with skin: the squint read as striped eyeballs)
const lidTop = (g: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, top: number, join = false) => {
  const ey = cy - ry + top * 2.04 * ry;
  if (join) g.lineTo(cx - rx * 1.2, ey - ry * 0.12); else g.moveTo(cx - rx * 1.2, ey - ry * 0.12); g.quadraticCurveTo(cx, ey + ry * 0.22, cx + rx * 1.2, ey - ry * 0.12);
};
const lidBot = (g: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, bot: number, join = false) => {
  const ey = cy + ry - bot * 2.04 * ry;
  if (join) g.lineTo(cx - rx * 1.2, ey + ry * 0.1); else g.moveTo(cx - rx * 1.2, ey + ry * 0.1); g.quadraticCurveTo(cx, ey - ry * 0.16, cx + rx * 1.2, ey + ry * 0.1);
};
/** BEAN's eye centred at (cx, cy), IRIS radius R; the sclera ellipse round it, optional lids */
export const drawEyeFace = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: EyeO = {}) => {
  const [rx, ry] = o.sclera ?? [R * 1.42, R * 1.6], top = o.top ?? 0, bot = o.bot ?? 0, skin = o.skin ?? "#ffdcc0";
  const ink = o.ink ?? Math.max(2, Math.min(rx, ry) * 0.16);
  const [ix, iy] = irisAt(cx, cy, R, o);
  g.save();
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.clip();
  // sclera: warm cream, a cool shade toward the rim
  const sg = g.createRadialGradient(cx, cy + ry * 0.2, ry * 0.2, cx, cy, Math.max(rx, ry) * 1.05);
  sg.addColorStop(0, EYE_PAL.sclera); sg.addColorStop(0.75, EYE_PAL.sclera); sg.addColorStop(1, "#e6d8d4");
  g.fillStyle = sg; g.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry);
  // faint pink corners + a couple of hair-fine veins
  g.fillStyle = rgba("#f0a8a0", 0.25);
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * rx * 0.95, cy + ry * 0.1, rx * 0.18, ry * 0.25, 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = rgba("#e07a7a", 0.22); g.lineWidth = Math.max(0.5, rx * 0.012);
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * rx * 0.98, cy + ry * 0.05); g.quadraticCurveTo(cx + sd * rx * 0.82, cy - ry * 0.12, cx + sd * rx * 0.68, cy - ry * 0.02); g.stroke(); }
  drawIris(g, ix, iy, R, { shine: o.shine, pupil: o.pupil });
  // the soft shadow the upper lid throws on the eyeball
  const ls = g.createLinearGradient(0, cy - ry, 0, cy - ry * 0.35);
  ls.addColorStop(0, rgba("#6a3a3a", 0.35)); ls.addColorStop(1, rgba("#6a3a3a", 0));
  g.fillStyle = ls; g.fillRect(cx - rx, cy - ry, 2 * rx, ry);
  // lids (skin), curved edges
  if (top > 0.002) { g.fillStyle = mixC(skin, "#c88a8a", 0.12); g.beginPath(); g.moveTo(cx + rx * 1.2, cy - ry * 1.2); g.lineTo(cx - rx * 1.2, cy - ry * 1.2); lidTop(g, cx, cy, rx, ry, top, true); g.closePath(); g.fill(); }
  if (bot > 0.002) { g.fillStyle = mixC(skin, "#c88a8a", 0.06); g.beginPath(); g.moveTo(cx + rx * 1.2, cy + ry * 1.2); g.lineTo(cx - rx * 1.2, cy + ry * 1.2); lidBot(g, cx, cy, rx, ry, bot, true); g.closePath(); g.fill(); }
  g.restore();
  if (ink > 0) {
    g.save(); g.strokeStyle = INK; g.lineCap = "round";
    g.lineWidth = ink; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.clip();
    if (top > 0.002 && top < 0.995) { g.lineWidth = ink * 1.25; g.beginPath(); lidTop(g, cx, cy, rx, ry, top); g.stroke(); }
    if (bot > 0.002 && bot < 0.995) { g.lineWidth = ink * 0.8; g.beginPath(); lidBot(g, cx, cy, rx, ry, bot); g.stroke(); }
    g.restore();
    // (qa) a CLOSED eye (a blink) reads as a closed eye, not an empty skin disc: a thick curved lash line low across it + two lashes
    if (top >= 0.995) {
      const y0 = cy + ry * 0.18, y1 = cy + ry * 0.5;
      g.save(); g.strokeStyle = INK; g.lineCap = "round";
      g.lineWidth = ink * 1.6; g.beginPath(); g.moveTo(cx - rx * 0.92, y0); g.quadraticCurveTo(cx, y1 + ry * 0.12, cx + rx * 0.92, y0); g.stroke();
      g.lineWidth = ink * 1.1;
      for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * rx * 0.86, y0 + ry * 0.02); g.lineTo(cx + sd * rx * 1.12, y0 - ry * 0.16); g.stroke(); }
      g.restore();
    }
  }
};

/** an HQ screen's iris bezel round a glass disc of radius R centred at (cx, cy) (the ring spans R .. 1.35 R): the same hazel
 *  fibres, flecks and dark limbal rims as BEAN's iris (drawIris) so the portal hand-overs read as one iris */
export const drawEyeBezel = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number) => {
  const R1 = R * 1.35;
  g.save();
  g.beginPath(); g.arc(cx, cy, R1, 0, Math.PI * 2); g.arc(cx, cy, R, 0, Math.PI * 2, true); g.clip("evenodd");
  const gr = g.createRadialGradient(cx, cy, R, cx, cy, R1);
  gr.addColorStop(0, "#1a0c08"); gr.addColorStop(0.08, EYE_PAL.fleck); gr.addColorStop(0.35, mixC(EYE_PAL.fleck, EYE_PAL.iris, 0.6)); gr.addColorStop(0.7, EYE_PAL.iris); gr.addColorStop(1, EYE_PAL.rim);
  g.fillStyle = gr; g.fillRect(cx - R1, cy - R1, 2 * R1, 2 * R1);
  const n = Math.max(90, Math.min(360, Math.round(R * 0.9)));
  g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.02 * rnd(41, i), r0 = R * (1.0 + 0.04 * rnd(43, i)), r1 = R + (R1 - R) * (0.55 + 0.45 * rnd(45, i)), light = i % 3 !== 0, wob = 0.03 * (rnd(47, i) - 0.5);
    g.strokeStyle = light ? rgba("#ffe0a0", 0.25 + 0.2 * rnd(49, i)) : rgba(EYE_PAL.rim, 0.3 + 0.2 * rnd(51, i));
    g.lineWidth = Math.max(0.8, R * 0.012 * (0.6 + 0.8 * rnd(53, i)));
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.quadraticCurveTo(cx + Math.cos(a + wob) * (r0 + r1) / 2, cy + Math.sin(a + wob) * (r0 + r1) / 2, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const a = rnd(55, i) * Math.PI * 2, r = R + (R1 - R) * (0.15 + 0.6 * rnd(57, i));
    g.fillStyle = rgba(EYE_PAL.fleck, 0.6); g.beginPath(); g.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, R * 0.022, R * 0.012, a, 0, Math.PI * 2); g.fill();
  }
  const lr = g.createRadialGradient(cx, cy, R1 * 0.9, cx, cy, R1);
  lr.addColorStop(0, rgba(EYE_PAL.rim, 0)); lr.addColorStop(1, rgba("#2a1206", 0.85));
  g.fillStyle = lr; g.fillRect(cx - R1, cy - R1, 2 * R1, 2 * R1);
  // a glossy sheen sweep (upper-left)
  g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = (R1 - R) * 0.18; g.beginPath(); g.arc(cx, cy, (R + R1) / 2, Math.PI * 1.05, Math.PI * 1.45); g.stroke();
  g.restore();
  g.save(); g.strokeStyle = INK; g.lineWidth = Math.max(2, R * 0.025);
  g.beginPath(); g.arc(cx, cy, R1, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  g.restore();
};

/** BEAN's open "AAH" mouth centred at (cx, cy), width w (height ~0.75 w); chunk = the chili bite on the tongue (0..1).
 *  Everything stays inside the lip ellipse (w/2 + the ink ring ~0.53 w): transparent round it, so it lays over his face. */
export const drawMouthFace = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, o: { chunk?: number } = {}) => {
  const h = w * 0.75, rx = w / 2, ry = h / 2, chunk = o.chunk ?? 1;
  // the mouth opening: a soft "D" (a flatter top lip, a rounder jaw)
  const open = (k: number) => {
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2, s = Math.sin(t), c = Math.cos(t);
      const yy = s < 0 ? -Math.pow(-s, 0.82) * ry * 0.86 : Math.pow(s, 0.9) * ry;
      const x = cx + c * rx * k * (1 - 0.04 * s), y = cy + yy * k + ry * 0.04;
      if (i) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.closePath();
  };
  g.save();
  // ---- the inside (clipped to the opening) ----
  open(0.9); g.save(); g.clip();
  const th = g.createRadialGradient(cx, cy - ry * 0.1, ry * 0.05, cx, cy, rx * 1.05);
  th.addColorStop(0, "#14020a"); th.addColorStop(0.35, "#2e0616"); th.addColorStop(0.75, TONGUE_PAL.dark); th.addColorStop(1, "#7a2440");
  g.fillStyle = th; g.fillRect(cx - rx, cy - ry, w, h);
  // the soft palate arch + the UVULA hanging from it
  g.fillStyle = rgba("#b8486a", 0.55); g.beginPath(); g.ellipse(cx, cy - ry * 0.62, rx * 0.72, ry * 0.36, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = rgba("#2a0412", 0.9); g.beginPath(); g.ellipse(cx, cy - ry * 0.2, rx * 0.42, ry * 0.34, 0, 0, Math.PI * 2); g.fill();
  const uv = g.createLinearGradient(cx - rx * 0.1, 0, cx + rx * 0.1, 0);
  uv.addColorStop(0, "#d8506e"); uv.addColorStop(0.45, "#ff7a96"); uv.addColorStop(1, "#b03a5a");
  g.fillStyle = uv; g.beginPath();
  g.moveTo(cx - rx * 0.07, cy - ry * 0.62); g.quadraticCurveTo(cx - rx * 0.09, cy - ry * 0.16, cx, cy - ry * 0.1);
  g.quadraticCurveTo(cx + rx * 0.09, cy - ry * 0.16, cx + rx * 0.07, cy - ry * 0.62); g.closePath(); g.fill();
  g.strokeStyle = rgba(INK, 0.55); g.lineWidth = Math.max(1.5, w * 0.008); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(cx - rx * 0.025, cy - ry * 0.3, rx * 0.016, ry * 0.07, 0, 0, Math.PI * 2); g.fill();
  // THE TONGUE: a big pink mound from the jaw, a midline groove, papillae, a wet highlight, the CHILI CHUNK on it
  const tY = cy + ry * 0.52;
  const tg = g.createRadialGradient(cx - rx * 0.15, tY - ry * 0.2, rx * 0.05, cx, tY, rx * 0.85);
  tg.addColorStop(0, TONGUE_PAL.papilla); tg.addColorStop(0.5, TONGUE_PAL.fill); tg.addColorStop(1, TONGUE_PAL.shade);
  g.fillStyle = tg; g.beginPath();
  g.moveTo(cx - rx * 0.95, cy + ry * 1.1); g.bezierCurveTo(cx - rx * 0.9, tY - ry * 0.42, cx - rx * 0.3, tY - ry * 0.5, cx, tY - ry * 0.44);
  g.bezierCurveTo(cx + rx * 0.3, tY - ry * 0.5, cx + rx * 0.9, tY - ry * 0.42, cx + rx * 0.95, cy + ry * 1.1); g.closePath(); g.fill();
  g.strokeStyle = rgba("#7a1a3a", 0.6); g.lineWidth = Math.max(1.5, w * 0.01); g.stroke();
  g.strokeStyle = rgba(TONGUE_PAL.shade, 0.9); g.lineWidth = Math.max(1.5, w * 0.014); g.lineCap = "round";
  g.beginPath(); g.moveTo(cx, tY - ry * 0.36); g.quadraticCurveTo(cx + rx * 0.02, tY + ry * 0.05, cx, tY + ry * 0.5); g.stroke();
  for (let i = 0; i < 46; i++) {
    const a = rnd(61, i) * Math.PI, r = 0.25 + 0.7 * rnd(63, i), px = cx + Math.cos(a) * rx * 0.8 * r * (rnd(65, i) < 0.5 ? -1 : 1), py = tY - ry * 0.3 + ry * 0.75 * rnd(67, i) * r;
    g.fillStyle = rgba(rnd(69, i) < 0.6 ? TONGUE_PAL.papilla : TONGUE_PAL.hi, 0.75); g.beginPath(); g.arc(px, py, w * (0.006 + 0.006 * rnd(71, i)), 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = rgba("#ffffff", 0.5); g.beginPath(); g.ellipse(cx - rx * 0.35, tY - ry * 0.26, rx * 0.2, ry * 0.05, -0.15, 0, Math.PI * 2); g.fill();
  if (chunk > 0.01) {
    // the bitten-off chili chunk: a glossy red crescent of pod + pale flesh + a few seeds
    g.save(); g.translate(cx + rx * 0.24, tY - ry * 0.12); g.rotate(0.35); g.scale(chunk, chunk);
    const L = w * 0.11;
    g.fillStyle = CHILI_PAL.red; g.beginPath(); g.ellipse(0, 0, L, L * 0.62, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = INK; g.lineWidth = Math.max(1.5, w * 0.009); g.stroke();
    g.fillStyle = "#ffd8b0"; g.beginPath(); g.ellipse(L * 0.3, L * 0.05, L * 0.55, L * 0.42, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff2c8"; for (const [sx, sy] of [[0.15, -0.1], [0.45, 0.12], [0.3, 0.25], [0.55, -0.12]]) { g.beginPath(); g.ellipse(L * sx, L * sy, L * 0.1, L * 0.07, 0.4, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(-L * 0.45, -L * 0.3, L * 0.22, L * 0.09, -0.4, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  // the UPPER TEETH: a row of rounded cream teeth under the top lip (a little gum line) + 2 lower teeth peeking at the jaw
  g.fillStyle = "#e86a86"; g.beginPath(); g.ellipse(cx, cy - ry * 0.98, rx * 0.86, ry * 0.2, 0, 0, Math.PI * 2); g.fill();
  const nT = 8;
  for (let i = 0; i < nT; i++) {
    const u = (i + 0.5) / nT - 0.5, tw = (w * 0.68) / nT, tx = cx + u * w * 0.7, top = cy - ry * 0.86 + Math.abs(u) * Math.abs(u) * ry * 0.9, tl = ry * (0.26 - 0.12 * Math.abs(u) * 2);
    const tgr = g.createLinearGradient(tx, top, tx, top + tl);
    tgr.addColorStop(0, TONGUE_PAL.tooth); tgr.addColorStop(1, "#f0dcc8");
    g.fillStyle = tgr; g.beginPath();
    g.moveTo(tx - tw * 0.46, top - ry * 0.1); g.lineTo(tx - tw * 0.46, top + tl - tw * 0.25); g.quadraticCurveTo(tx - tw * 0.46, top + tl, tx, top + tl);
    g.quadraticCurveTo(tx + tw * 0.46, top + tl, tx + tw * 0.46, top + tl - tw * 0.25); g.lineTo(tx + tw * 0.46, top - ry * 0.1); g.closePath(); g.fill();
    g.strokeStyle = rgba("#a07a7a", 0.55); g.lineWidth = Math.max(1, w * 0.005); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.ellipse(tx - tw * 0.15, top + tl * 0.3, tw * 0.09, tl * 0.22, 0, 0, Math.PI * 2); g.fill();
  }
  for (const sd of [-1, 1]) {
    const tx = cx + sd * rx * 0.16, tw = w * 0.075, top = cy + ry * 0.96;
    g.fillStyle = TONGUE_PAL.tooth; g.beginPath(); g.moveTo(tx - tw / 2, top + ry * 0.1); g.lineTo(tx - tw / 2, top - ry * 0.1); g.quadraticCurveTo(tx, top - ry * 0.18, tx + tw / 2, top - ry * 0.1); g.lineTo(tx + tw / 2, top + ry * 0.1); g.closePath(); g.fill();
    g.strokeStyle = rgba("#a07a7a", 0.55); g.lineWidth = Math.max(1, w * 0.005); g.stroke();
  }
  // a dark inner-lip shadow round the rim
  const rs = g.createRadialGradient(cx, cy, Math.min(rx, ry) * 0.7, cx, cy, rx * 0.95);
  rs.addColorStop(0, "rgba(40,4,16,0)"); rs.addColorStop(1, "rgba(40,4,16,0.55)");
  g.fillStyle = rs; g.fillRect(cx - rx, cy - ry, w, h);
  g.restore();
  // ---- THE LIPS: a rosy rim (fuller lower lip), shading, a wet highlight, the ink outline ----
  g.save();
  g.beginPath();
  for (const k of [1.08, 0.9]) {
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2, s = Math.sin(t), c = Math.cos(t);
      const yy = s < 0 ? -Math.pow(-s, 0.82) * ry * 0.86 : Math.pow(s, 0.9) * ry;
      const x = cx + c * rx * k * (1 - 0.04 * s), y = cy + yy * k + ry * 0.04;
      if (i) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.closePath();
  }
  const lg = g.createLinearGradient(0, cy - ry, 0, cy + ry * 1.1);
  lg.addColorStop(0, "#c8485e"); lg.addColorStop(0.45, "#e0647a"); lg.addColorStop(1, "#f08a98");
  g.fillStyle = lg; g.fill("evenodd");
  // lower-lip wet highlight + upper-lip sheen
  g.strokeStyle = "rgba(255,240,244,0.85)"; g.lineWidth = Math.max(2, w * 0.016); g.lineCap = "round";
  g.beginPath(); g.ellipse(cx - rx * 0.08, cy + ry * 1.0, rx * 0.4, ry * 0.08, 0, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
  g.strokeStyle = "rgba(255,220,228,0.5)"; g.lineWidth = Math.max(1.5, w * 0.01);
  g.beginPath(); g.ellipse(cx - rx * 0.3, cy - ry * 0.84, rx * 0.25, ry * 0.05, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  // the ink: a bold outer line + a thin inner line
  g.strokeStyle = INK; g.lineJoin = "round";
  g.lineWidth = Math.max(2.5, w * 0.03); open(1.08); g.stroke();
  g.lineWidth = Math.max(1.5, w * 0.012); open(0.9); g.stroke();
  // the mouth corners (little creases)
  for (const sd of [-1, 1]) { g.lineWidth = Math.max(1.5, w * 0.014); g.beginPath(); g.moveTo(cx + sd * rx * 1.06, cy + ry * 0.04); g.quadraticCurveTo(cx + sd * rx * 1.12, cy + ry * 0.2, cx + sd * rx * 1.06, cy + ry * 0.32); g.stroke(); }
  g.restore();
  g.restore();
};
/** THE BEACON LAMP from the front, centred (cx, cy), dome radius R; k 0 = green armed .. 1 = RED alarm; spin = the reflector angle.
 *  Draws within ~1.16 R (the chrome rim + its ink). */
export const drawAlarmLamp = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { k?: number; spin?: number } = {}) => {
  const k = o.k ?? 0, sp = o.spin ?? 0;
  const lit = mixC(ALARM_PAL.off, ALARM_PAL.on, k), deep = mixC("#0e4a22", "#6a0606", k), hot = mixC("#d8ffd8", "#fff0c0", k);
  g.save();
  // the chrome rim ring (bevel: light top-left, dark bottom-right) + its knurled screws
  const rim = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  rim.addColorStop(0, "#ffffff"); rim.addColorStop(0.35, "#c8ccd8"); rim.addColorStop(0.65, "#7a7e90"); rim.addColorStop(1, "#d8dce6");
  g.fillStyle = rim; g.beginPath(); g.arc(cx, cy, R * 1.12, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#4a4e5e"; g.beginPath(); g.arc(cx, cy, R * 1.015, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.26; g.fillStyle = "#9a9eae"; g.beginPath(); g.arc(cx + Math.cos(a) * R * 1.07, cy + Math.sin(a) * R * 1.07, R * 0.03, 0, Math.PI * 2); g.fill(); g.strokeStyle = rgba(INK, 0.6); g.lineWidth = Math.max(1, R * 0.008); g.beginPath(); g.moveTo(cx + Math.cos(a) * R * 1.07 - R * 0.02, cy + Math.sin(a) * R * 1.07); g.lineTo(cx + Math.cos(a) * R * 1.07 + R * 0.02, cy + Math.sin(a) * R * 1.07); g.stroke(); }
  // the glass dome
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
  const gl = g.createRadialGradient(cx - R * 0.15, cy - R * 0.2, R * 0.05, cx, cy, R * 1.02);
  gl.addColorStop(0, hot); gl.addColorStop(0.3, lit); gl.addColorStop(0.8, mixC(lit, deep, 0.6)); gl.addColorStop(1, deep);
  g.fillStyle = gl; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  // the rotating REFLECTOR: a chrome parabolic dish seen at an angle (its width follows cos(spin)) + the beam it throws
  const cs = Math.cos(sp), sn = Math.sin(sp);
  const dw = R * 0.5 * Math.max(0.12, Math.abs(cs)), face = cs >= 0;
  if (k > 0.02) {
    const bm = g.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    bm.addColorStop(0, rgba("#ffffff", 0.85 * k)); bm.addColorStop(1, rgba("#ffd0a0", 0));
    g.fillStyle = bm; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * 1.1, sp - 0.5 - Math.PI / 2, sp + 0.5 - Math.PI / 2); g.closePath(); g.fill();
  }
  const dish = g.createLinearGradient(cx - dw, 0, cx + dw, 0);
  dish.addColorStop(0, face ? "#f4f6ff" : "#5a5e70"); dish.addColorStop(0.5, face ? "#9aa0b4" : "#3a3e4e"); dish.addColorStop(1, face ? "#e0e4f0" : "#6a6e80");
  g.fillStyle = dish; g.beginPath(); g.ellipse(cx + sn * R * 0.08, cy + R * 0.05, dw, R * 0.56, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = rgba(INK, 0.6); g.lineWidth = Math.max(1.2, R * 0.015); g.stroke();
  // the bulb (a hot glowing pill) in front of the dish
  const bulb = g.createRadialGradient(cx, cy - R * 0.08, R * 0.02, cx, cy - R * 0.02, R * 0.26);
  bulb.addColorStop(0, "#ffffff"); bulb.addColorStop(0.45, hot); bulb.addColorStop(1, rgba(lit, 0));
  g.fillStyle = bulb; g.beginPath(); g.arc(cx, cy - R * 0.03, R * 0.3, 0, Math.PI * 2); g.fill();
  g.fillStyle = rgba("#ffffff", 0.9); g.beginPath(); g.ellipse(cx, cy - R * 0.05, R * 0.08, R * 0.15, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = rgba("#8a6a4a", 0.7); g.lineWidth = Math.max(1, R * 0.012); g.beginPath(); g.moveTo(cx - R * 0.04, cy + R * 0.1); g.lineTo(cx - R * 0.04, cy + R * 0.3); g.moveTo(cx + R * 0.04, cy + R * 0.1); g.lineTo(cx + R * 0.04, cy + R * 0.3); g.stroke();
  // the FRESNEL RIBS: vertical lens ribs (a light edge + a dark edge each), bending with the dome
  for (let i = -6; i <= 6; i++) {
    const x0 = cx + (i / 6.5) * R, hh2 = R * Math.sqrt(Math.max(0, 1 - (i / 6.5) ** 2));
    g.strokeStyle = rgba("#ffffff", 0.28); g.lineWidth = Math.max(1, R * 0.03);
    g.beginPath(); g.moveTo(x0 - R * 0.02, cy - hh2); g.quadraticCurveTo(x0 - R * 0.02 + (i / 6.5) * R * 0.08, cy, x0 - R * 0.02, cy + hh2); g.stroke();
    g.strokeStyle = rgba(deep, 0.35); g.lineWidth = Math.max(1, R * 0.018);
    g.beginPath(); g.moveTo(x0 + R * 0.03, cy - hh2); g.quadraticCurveTo(x0 + R * 0.03 + (i / 6.5) * R * 0.08, cy, x0 + R * 0.03, cy + hh2); g.stroke();
  }
  // a big curved window reflection (upper-left) + a small sharp glint
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = R * 0.07; g.lineCap = "round";
  g.beginPath(); g.arc(cx, cy, R * 0.8, Math.PI * 1.08, Math.PI * 1.42); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.arc(cx + R * 0.45, cy - R * 0.5, R * 0.05, 0, Math.PI * 2); g.fill();
  // the dome's edge darkening
  const ed = g.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
  ed.addColorStop(0, rgba(deep, 0)); ed.addColorStop(1, rgba(deep, 0.7));
  g.fillStyle = ed; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, R * 0.03);
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(cx, cy, R * 1.12, 0, Math.PI * 2); g.stroke();
  g.restore();
};
/** the "21°C" readout badge centred (cx, cy), radius R: a cream enamel disc in a brass bezel, big bold digits + "°C" */
export const drawThermoBadge = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, c = TEMP_C) => {
  g.save();
  const bz = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  bz.addColorStop(0, "#fff0b0"); bz.addColorStop(0.45, "#e0a83a"); bz.addColorStop(1, "#9a6a1a");
  g.fillStyle = bz; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
  const en = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R * 0.86);
  en.addColorStop(0, "#ffffff"); en.addColorStop(0.7, "#fff8ea"); en.addColorStop(1, "#ead8c0");
  g.fillStyle = en; g.beginPath(); g.arc(cx, cy, R * 0.84, 0, Math.PI * 2); g.fill();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, R * 0.07); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  g.lineWidth = Math.max(1.5, R * 0.035); g.beginPath(); g.arc(cx, cy, R * 0.84, 0, Math.PI * 2); g.stroke();
  // the digits (bold, slightly condensed so "21°C" fills the enamel), a cool blue = calm
  const txt = `${c}°C`;
  g.font = `900 ${Math.round(R * 0.78)}px 'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  const mw = g.measureText(txt).width, sx = Math.min(1, (R * 1.5) / mw);
  g.save(); g.translate(cx, cy + R * 0.04); g.scale(sx, 1);
  g.lineJoin = "round"; g.lineWidth = R * 0.1; g.strokeStyle = "#ffffff"; g.strokeText(txt, 0, 0);
  g.fillStyle = "#1e4a9a"; g.fillText(txt, 0, 0);
  g.restore();
  // a glossy enamel highlight
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(cx - R * 0.3, cy - R * 0.5, R * 0.36, R * 0.14, -0.4, 0, Math.PI * 2); g.fill();
  g.restore();
};
/** THE CHILI: a glossy curved pod, base (stem end) at (x, y), length L, angle rot (0 = pointing down: the tip at +y, curling
 *  toward +x); bite 0..1 a bite out of the tip (pale flesh + seeds showing). Drawn without erasing what is under it. */
export const drawChili = (g: CanvasRenderingContext2D, x: number, y: number, L: number, rot = 0, o: { bite?: number } = {}) => {
  const bite = (o.bite ?? 0) > 0.5;
  g.save(); g.translate(x, y); g.rotate(rot);
  const W = L * 0.2;
  const pod = () => {
    g.beginPath(); g.moveTo(-W, L * 0.02);
    g.bezierCurveTo(-W * 1.25, L * 0.35, -W * 0.7, L * 0.72, W * 0.9, L);
    g.bezierCurveTo(W * 1.1, L * 1.02, W * 1.05, L * 0.95, W * 0.95, L * 0.9);
    g.bezierCurveTo(W * 0.4, L * 0.65, W * 1.2, L * 0.3, W, L * 0.02);
    g.quadraticCurveTo(0, -L * 0.04, -W, L * 0.02); g.closePath();
  };
  const bc: [number, number, number] = [W * 0.7, L * 0.9, L * 0.17];
  g.save();
  if (bite) { g.beginPath(); g.rect(-L, -L, 2 * L, 3 * L); g.arc(bc[0], bc[1], bc[2], 0, Math.PI * 2, true); g.clip("evenodd"); }
  pod();
  const pg = g.createLinearGradient(-W * 1.2, 0, W * 1.2, 0);
  pg.addColorStop(0, CHILI_PAL.hi); pg.addColorStop(0.22, CHILI_PAL.red); pg.addColorStop(0.75, CHILI_PAL.red); pg.addColorStop(1, CHILI_PAL.dark);
  g.fillStyle = pg; g.fill();
  g.save(); pod(); g.clip();
  // a darker crease down the pod + the gloss streaks
  g.strokeStyle = rgba(CHILI_PAL.dark, 0.45); g.lineWidth = L * 0.03; g.lineCap = "round";
  g.beginPath(); g.moveTo(W * 0.35, L * 0.08); g.bezierCurveTo(W * 0.1, L * 0.4, W * 0.2, L * 0.7, W * 0.85, L * 0.95); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = L * 0.045;
  g.beginPath(); g.moveTo(-W * 0.55, L * 0.1); g.bezierCurveTo(-W * 0.75, L * 0.35, -W * 0.5, L * 0.55, -W * 0.15, L * 0.68); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(-W * 0.3, L * 0.78, L * 0.018, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, L * 0.03); g.lineJoin = "round"; pod(); g.stroke();
  g.restore();
  if (bite) {
    // the bitten edge: pale flesh + seeds inside a scalloped tooth-mark arc, inked
    g.save(); pod(); g.clip();
    g.beginPath(); g.arc(bc[0], bc[1], bc[2] * 1.2, 0, Math.PI * 2); g.arc(bc[0], bc[1], bc[2], 0, Math.PI * 2, true);
    g.fillStyle = "#ffe0b8"; g.fill("evenodd");
    g.fillStyle = "#fff6d0"; for (let i = 0; i < 5; i++) { const a = Math.PI * (0.95 + 0.17 * i); g.beginPath(); g.ellipse(bc[0] + Math.cos(a) * bc[2] * 1.12, bc[1] + Math.sin(a) * bc[2] * 1.12, L * 0.016, L * 0.01, a, 0, Math.PI * 2); g.fill(); }
    g.restore();
    g.save(); pod(); g.clip();
    g.strokeStyle = INK; g.lineWidth = Math.max(2, L * 0.025);
    g.beginPath();
    for (let i = 0; i <= 5; i++) { const a = Math.PI * (0.8 + 0.12 * i); const r = bc[2] * (i % 2 ? 1.0 : 1.04); if (i) g.lineTo(bc[0] + Math.cos(a) * r, bc[1] + Math.sin(a) * r); else g.moveTo(bc[0] + Math.cos(a) * r, bc[1] + Math.sin(a) * r); }
    g.stroke(); g.restore();
  }
  // the green CALYX (a star cap hugging the shoulder) + the curled STEM
  const cal = g.createLinearGradient(-W, 0, W, 0); cal.addColorStop(0, "#8ad86a"); cal.addColorStop(1, CHILI_PAL.stemDk);
  g.fillStyle = cal; g.beginPath();
  const nP = 5;
  for (let i = 0; i <= nP * 2; i++) { const u = i / (nP * 2), xx = -W * 1.15 + u * W * 2.3, yy = i % 2 ? L * 0.1 : L * 0.02; if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); }
  g.quadraticCurveTo(0, -L * 0.07, -W * 1.15, L * 0.02); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = Math.max(1.5, L * 0.022); g.stroke();
  g.strokeStyle = INK; g.lineWidth = L * 0.07; g.lineCap = "round";
  g.beginPath(); g.moveTo(0, -L * 0.02); g.quadraticCurveTo(L * 0.01, -L * 0.15, L * 0.1, -L * 0.2); g.stroke();
  g.strokeStyle = CHILI_PAL.stem; g.lineWidth = L * 0.042; g.stroke();
  g.restore();
};
