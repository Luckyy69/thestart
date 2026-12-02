// OWNER: agent c (cast + fx). The SHARED pictures (pure Canvas2D, no Pen, so any owner can draw them into its own canvas),
// one drawing per thing so the portal dissolves + the screens read as ONE world (yawn QA A #23; blush QA B #2: no flat
// single-colour portal frames: every face keeps detail at full screen):
//   drawEyeFace: BEAN's EYE (story EYE_PAL; floaters fx_eye drawIrisFace look: a soft cream sclera with a lid shadow, a warm
//     hazel iris with radial FIBRES + gold FLECKS + a dark limbal rim + a collarette ring, the pupil, a big soft catch-light +
//     a small one): fx's crisp EYEPORT card over his screen-right eye (portal 1 out, portal 2 out (the mirror shot), portal 3
//     inn) AND cast's drawn eye (cast calls this very function for both of BEAN's eyes: the card and the head match exactly).
//     Crisp at 2048 down to ~0.02 m (the fibres are drawn per pixel-size, never a flat disc).
//   drawEyeBezel: the HQ screens' round IRIS BEZEL (the same iris ring round a glass screen: LEYE / REYE / OUT): interior paints
//     its screen frames with it so BEAN's iris hands over to the bezel at the portal dissolves.
//   drawNoseBlob: THE NOSE as seen from behind your own eyes (story NOSE_PAL): a big soft translucent pink nose silhouette
//     rising from the bottom edge (a narrow rounded bridge widening into the tip + wings, a lighter bridge highlight, soft
//     out-of-focus edges), dbl = the two-eye double image (two faint lobes). Same outline as fx_vision NoseView (nosePts).
import { EYE_PAL, NOSE_PAL } from "./story";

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

/** THE NOSE outline seen from behind the eyes: its base centred on (cx, cy) (on the bottom edge), width w at the base; a narrow
 *  rounded bridge rising to height 0.95 w, widening into the tip + the two nostril wings at the base (closed, clockwise) */
export const nosePts = (cx: number, cy: number, w: number): P2[] => {
  const out: P2[] = [];
  // (QA B#5/#12) a cartoon NOSE, not a finger: two round nostril WINGS at the base, a round bulb (the tip) notched against
  // them, a narrow bridge rising out of the bulb (half-widths in fractions of w; u 0 = base .. 1 = top)
  const ell = (u: number, u0: number, ru: number, r: number) => { const v = (u - u0) / ru; return Math.abs(v) < 1 ? r * Math.sqrt(1 - v * v) : 0; };
  const prof = (u: number) => Math.max(0.085 + 0.035 * (1 - u), ell(u, 0.26, 0.3, 0.3), ell(u, -0.02, 0.22, 0.47));
  const N = 48, Ht = 0.95 * w;
  for (let i = 0; i <= N; i++) { const u = i / N; out.push([cx + prof(u) * w, cy - u * Ht]); }
  for (let i = 1; i < 12; i++) { const a = (i / 12) * Math.PI; out.push([cx + Math.cos(a) * prof(1) * w, cy - Ht - Math.sin(a) * prof(1) * w * 0.9]); }
  for (let i = N; i >= 0; i--) { const u = i / N; out.push([cx - prof(u) * w, cy - u * Ht]); }
  return out;
};
/** THE NOSE from behind the eyes: its base centred on (cx, cy) (= on the bottom edge of the view), width w; k opacity, dbl
 *  0..1 the two-lobe double image; blur (canvas px) the out-of-focus softness (default 3 % of w) */
export const drawNoseBlob = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, o: { k?: number; dbl?: number; blur?: number } = {}) => {
  const k = o.k ?? 1, dbl = o.dbl ?? 0, blur = o.blur ?? w * 0.03;
  g.save();
  if (blur > 0.5) g.filter = `blur(${blur.toFixed(1)}px)`;
  for (const sd of dbl > 0.01 ? [-1, 1] : [0]) {
    const x = cx + sd * w * 0.13 * dbl, pts = nosePts(x, cy, w);
    const path = () => { g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.closePath(); };
    g.globalAlpha = k * (dbl > 0.01 ? 0.62 : 0.85);
    const gr = g.createLinearGradient(x - w * 0.5, 0, x + w * 0.5, 0);
    gr.addColorStop(0, NOSE_PAL.rim); gr.addColorStop(0.25, NOSE_PAL.shade); gr.addColorStop(0.45, NOSE_PAL.fill); gr.addColorStop(0.55, NOSE_PAL.fill); gr.addColorStop(0.8, NOSE_PAL.shade); gr.addColorStop(1, NOSE_PAL.rim);
    path(); g.fillStyle = gr; g.fill();
    g.save(); path(); g.clip();
    // the bridge highlight + a soft tip glow + nostril shade at the base
    const hl = g.createLinearGradient(x - w * 0.12, 0, x + w * 0.12, 0);
    hl.addColorStop(0, rgba(NOSE_PAL.hi, 0)); hl.addColorStop(0.5, rgba(NOSE_PAL.hi, 0.75)); hl.addColorStop(1, rgba(NOSE_PAL.hi, 0));
    g.fillStyle = hl; g.fillRect(x - w * 0.12, cy - w * 0.95, w * 0.24, w * 0.8);
    const tg = g.createRadialGradient(x, cy - w * 0.22, 0, x, cy - w * 0.22, w * 0.32);
    tg.addColorStop(0, rgba(NOSE_PAL.hi, 0.5)); tg.addColorStop(1, rgba(NOSE_PAL.hi, 0));
    g.fillStyle = tg; g.fillRect(x - w * 0.4, cy - w * 0.6, w * 0.8, w * 0.7);
    for (const s2 of [-1, 1]) { const ng = g.createRadialGradient(x + s2 * w * 0.3, cy - w * 0.06, 0, x + s2 * w * 0.3, cy - w * 0.06, w * 0.16); ng.addColorStop(0, rgba(NOSE_PAL.rim, 0.6)); ng.addColorStop(1, rgba(NOSE_PAL.rim, 0)); g.fillStyle = ng; g.fillRect(x - w * 0.5, cy - w * 0.25, w, w * 0.35); }
    g.restore();
  }
  g.restore();
};
