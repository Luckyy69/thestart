// OWNER: agent c (cast + fx). BEAN's EYE (the shared kit drawing, trimmed to what this short's kits use): drawEyeFace / drawIris / irisAt
// (story EYE_PAL; read by cast_nb + cast_bsb).
import { EYE_PAL } from "./story";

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
  /** (ghost QA-A 12) 0..1 crossfade to a FLAT iris (one colour, the pupil, ONE small catchlight: no fibres) for THE STARE portrait */ flat?: number;
  /** (Mirror Eyes, THE GAP) 0..1 the iris + pupil drawn (0 = GONE: a clean white eyeball; sclera, lid shadow + lids unchanged) */ iris?: number;
  /** (Mirror Eyes, THE ZIP) the look the pupil travels FROM: an iris-coloured motion smear from there (trailK its strength) */ trail?: [number, number]; trailK?: number;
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
  const ik = Math.max(0, Math.min(1, o.iris ?? 1));
  if (ik > 0.001 && o.trail && (o.trailK ?? 0) > 0.01) {
    // THE ZIP smear: a tapered iris-coloured streak from where the pupil was to where it is (two fading ghosts + a soft band)
    const [tx, ty] = irisAt(cx, cy, R, { ...o, look: o.trail }), k = Math.min(1, o.trailK ?? 0);
    g.save(); g.lineCap = "round";
    for (const [u, a] of [[0.3, 0.35], [0.62, 0.55]] as [number, number][]) { g.fillStyle = rgba(EYE_PAL.iris, a * k); g.beginPath(); g.arc(tx + (ix - tx) * u, ty + (iy - ty) * u, R * (0.8 + 0.2 * u), 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = rgba(EYE_PAL.rim, 0.42 * k); g.lineWidth = R * 1.1; g.beginPath(); g.moveTo(tx, ty); g.lineTo(ix, iy); g.stroke();
    g.restore();
  }
  if (ik > 0.999) drawIris(g, ix, iy, R, { shine: o.shine, pupil: o.pupil });
  else if (ik > 0.001) { g.save(); g.globalAlpha = ik; drawIris(g, ix, iy, R, { shine: o.shine, pupil: o.pupil }); g.restore(); }
  const fk = ik > 0.001 ? Math.max(0, Math.min(1, o.flat ?? 0)) : 0;
  if (fk > 0.001) {
    g.save(); g.globalAlpha = fk;
    g.fillStyle = EYE_PAL.iris; g.beginPath(); g.arc(ix, iy, R, 0, Math.PI * 2); g.fill();
    g.fillStyle = EYE_PAL.pupil; g.beginPath(); g.arc(ix, iy, R * (o.pupil ?? 0.4), 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ix - R * 0.32, iy - R * 0.34, R * 0.15, 0, Math.PI * 2); g.fill();
    g.restore();
  }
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
