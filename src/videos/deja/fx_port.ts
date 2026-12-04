// OWNER: agent c (cast + fx). The SHARED pictures of "Deja Vu" (copied from "Shower Star"; the shower drawings stay available) (pure Canvas2D, no Pen, so any owner can draw them into its
// own canvas): ONE drawing per thing, so every repeat of a thing reads as ONE world (the duck on the tub rim (props) = the duck in
// the singer's hand (cast); the shampoo-bottle MIC in BEAN's hand (cast) = the bottles in the niche (props); the ECHO knob face on
// the desk (props) = fx's optional close-up card):
//   drawEyeFace / drawIris / irisAt / drawEyeBezel: BEAN's EYE (story EYE_PAL; nose/chili/hangry finals: cast_hb's eyes use it).
//   drawSandwich: hangry's final (cast_hb's held-prop code still references it; unused in this short).
//   drawNote: A MUSIC NOTE (story NOTE_PAL), the voice made visible. kind "plain" (a glowing cyan quaver: the voice in the bath),
//     "wobbly" (THE OFF-KEY NOTE CHARACTER: a sickly green, wavy, droopy note with worried eyes + a wobbly mouth (wob = its wiggle
//     phase): shot 3, 231-250, swallowed by the echo ribbon), "shiny" (the same note straightened: polished, a gold rim, sparkles,
//     a proud smile: it comes out of the ribbon 250-262), "gold" (the DEEP + RICH note: a fat golden double-quaver with a velvet
//     red sheen + glints: shot 4, 360-408), "broken" (the CRACKED note: grey, split in two along a jagged crack, a dizzy face:
//     the hall 418-445; split = 0..1 how far the halves have parted), "low" (a fat dark-blue BASS note, chunky, a little round
//     face, shot 4 "low notes"). h = the note's height (head to flag top), face = 0..1 how much of its face shows.
//   drawDuck: THE RUBBER DUCK (story DUCK_PAL): a classic yellow bath duck, orange beak, a shiny highlight, a little smile;
//     squeak 0..1 squashes it (a squeeze pose). Props' tub-rim duck + cast's duck in the singer's hand (shot 8).
//   drawShampoo: A SHAMPOO BOTTLE (generic: a rounded squeeze bottle, flip cap, a plain label with a bubble icon: NO brand / no
//     words), col = the bottle colour; mic = true draws it as BEAN's "MIC" (held upside down? no: cap up, a sparkle on the cap).
//   drawKnob: THE ECHO KNOB face seen from above/front: a big chunky studio knob (a ribbed black skirt, a cream cap with a pointer
//     line), a printed arc scale around it from a small dot to a big glow, the word "ECHO" in BIG letters above it (>= 6 % of the
//     frame height in C7knob) and a tiny SHOWERHEAD icon at the MAX end; turn 0..1 rotates the pointer over the arc (-135 ..
//     +135 deg); glow 0..1 lights the arc's LEDs up to the pointer (warm amber). R = the scale ring's radius.
import { EYE_PAL, DEJA_PAL } from "./story";
// the shower's palettes (kept local: its drawNote / drawDuck / drawKnob still work, unused unless you reuse them)
const NOTE_PAL = { note: "#5ad8ff", glow: "#c8f6ff", wobbly: "#a8c84a", shiny: "#fff2a0", gold: "#ffc23a", goldDk: "#b8641a", broken: "#9a98b0", low: "#3a5ad8" };
const DUCK_PAL = { body: "#ffd23a", bodyDk: "#e8a21a", beak: "#ff7a1a" };
const STUDIO_PAL = { panel: "#2a2834", label: "#fff0c8", led: "#ffb23a", knob: "#1c1a22", knobCap: "#e8e2d6", pointer: "#ff5a2a", vu: "#ffc86a", rec: "#ff3a2a" };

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


// ======================================================================================================================
// THE NEW SHARED PICTURES (pure Canvas2D)
// ======================================================================================================================
const TAU = Math.PI * 2;
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const circ = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, Math.max(0.01, r), 0, TAU); };
const FONTF = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const font = (px: number) => `900 ${Math.max(1, Math.round(px))}px ${FONTF}`;
/** inked word (fill + ink outline under it), centred */
const word = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, fill: string, ink = px * 0.14, maxW?: number) => {
  g.save(); g.font = font(px); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  let sx = 1; if (maxW) { const w = g.measureText(s).width; if (w > maxW) sx = maxW / w; }
  g.translate(x, y); g.scale(sx, 1);
  if (ink > 0) { g.strokeStyle = INK; g.lineWidth = ink * 2; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};

/** THE SANDWICH centred at (cx, cy), width w (height ~0.72 w), rotation rot, bite 0..1 (a scalloped bite out of its upper right):
 *  a fat club sandwich seen from the side: toasted bread with a golden crust, a frilly lettuce, tomato, cheese drips, ham, a
 *  cocktail pick with a plain red/white flag (no logo) */
export const drawSandwich = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, rot = 0, o: { bite?: number } = {}) => {
  const bite = cl(o.bite ?? 0, 0, 1), W2 = w / 2, H = w * 0.56, lw = Math.max(1.2, w * 0.022);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = "round"; g.lineCap = "round";
  const top = -H * 0.5, bot = H * 0.5;
  // the bite: one scalloped polygon cut out (evenodd against a big rect)
  const bitePts: P2[] = [];
  if (bite > 0.01) {
    const bx = W2 * 0.78, by = top + H * 0.05, br = w * (0.12 + 0.14 * bite);
    for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, r = br * (1 + 0.1 * Math.cos(a * 5)); bitePts.push([bx + Math.cos(a) * r, by + Math.sin(a) * r]); }
    g.beginPath(); g.rect(-w * 2, -w * 2, w * 4, w * 4); bitePts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd");
  }
  const slab = (y0: number, y1: number, inset: number, r: number, fill: string | CanvasGradient) => {
    g.beginPath(); g.moveTo(-W2 + inset + r, y0); g.lineTo(W2 - inset - r, y0); g.quadraticCurveTo(W2 - inset, y0, W2 - inset, y0 + r); g.lineTo(W2 - inset, y1 - r); g.quadraticCurveTo(W2 - inset, y1, W2 - inset - r, y1);
    g.lineTo(-W2 + inset + r, y1); g.quadraticCurveTo(-W2 + inset, y1, -W2 + inset, y1 - r); g.lineTo(-W2 + inset, y0 + r); g.quadraticCurveTo(-W2 + inset, y0, -W2 + inset + r, y0); g.closePath();
    g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  };
  const crust = (y0: number, y1: number) => { const cg = g.createLinearGradient(0, y0, 0, y1); cg.addColorStop(0, "#c8782a"); cg.addColorStop(0.3, "#f2c070"); cg.addColorStop(1, "#ffe2a8"); return cg; };
  // bottom bread
  slab(bot - H * 0.24, bot, 0, H * 0.08, crust(bot - H * 0.24, bot));
  // ham (pink, a little wave), cheese (drips), tomato, lettuce frill
  const wave = (y: number, amp: number, n: number, ph: number): P2[] => { const pts: P2[] = []; for (let i = 0; i <= 40; i++) { const x = -W2 * 1.04 + (2.08 * W2 * i) / 40; pts.push([x, y + amp * Math.sin((i / 40) * n * TAU + ph)]); } return pts; };
  const band = (yTop: number, yBot: number, amp: number, n: number, fill: string) => {
    const a = wave(yTop, amp, n, 0.3), b = wave(yBot, amp * 0.6, n, 1.4).reverse();
    g.beginPath(); [...a, ...b].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  };
  band(bot - H * 0.34, bot - H * 0.22, H * 0.02, 3, "#ff9aa8");
  // cheese: a flat slab with two drips
  g.beginPath(); g.moveTo(-W2 * 1.02, bot - H * 0.42); g.lineTo(W2 * 1.04, bot - H * 0.42); g.lineTo(W2 * 1.04, bot - H * 0.33);
  g.lineTo(W2 * 0.55, bot - H * 0.33); g.quadraticCurveTo(W2 * 0.5, bot - H * 0.16, W2 * 0.42, bot - H * 0.33);
  g.lineTo(-W2 * 0.35, bot - H * 0.33); g.quadraticCurveTo(-W2 * 0.42, bot - H * 0.2, -W2 * 0.5, bot - H * 0.33); g.lineTo(-W2 * 1.02, bot - H * 0.33); g.closePath();
  g.fillStyle = "#ffd23a"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // tomato slices (two round ends peeking out)
  band(bot - H * 0.54, bot - H * 0.42, H * 0.015, 2, "#ff4a3a");
  for (const x of [-W2 * 0.55, W2 * 0.35]) { g.fillStyle = "rgba(255,220,200,0.8)"; circ(g, x, bot - H * 0.48, H * 0.025); g.fill(); }
  // the lettuce frill (wavy green, sticking out both sides)
  const lt: P2[] = []; for (let i = 0; i <= 48; i++) { const x = -W2 * 1.1 + (2.2 * W2 * i) / 48; lt.push([x, bot - H * 0.62 + H * 0.05 * Math.sin(i * 1.3) - (i % 2 ? H * 0.02 : 0)]); }
  const lb: P2[] = []; for (let i = 48; i >= 0; i--) { const x = -W2 * 1.06 + (2.12 * W2 * i) / 48; lb.push([x, bot - H * 0.52 + H * 0.03 * Math.sin(i * 1.7)]); }
  g.beginPath(); [...lt, ...lb].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = "#6ac24a"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "rgba(220,255,190,0.7)"; g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(-W2 * 0.8, bot - H * 0.58); g.lineTo(W2 * 0.7, bot - H * 0.57); g.stroke();
  // top bread (a domed crust)
  const tb0 = top, tb1 = bot - H * 0.6;
  g.beginPath(); g.moveTo(-W2, tb1); g.lineTo(-W2, tb0 + H * 0.16); g.quadraticCurveTo(-W2, tb0 - H * 0.04, -W2 + w * 0.2, tb0 - H * 0.02); g.quadraticCurveTo(0, tb0 - H * 0.12, W2 - w * 0.2, tb0 - H * 0.02);
  g.quadraticCurveTo(W2, tb0 - H * 0.04, W2, tb0 + H * 0.16); g.lineTo(W2, tb1); g.closePath();
  g.fillStyle = crust(tb0 - H * 0.1, tb1); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // toast speckles + a shine on the crust
  for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(150,80,20,0.55)"; circ(g, -W2 * 0.75 + 1.5 * W2 * rnd(11, i), tb0 + H * (0.05 + 0.12 * rnd(13, i)), Math.max(0.6, w * 0.008)); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(-W2 * 0.6, tb0 + H * 0.02); g.quadraticCurveTo(-W2 * 0.2, tb0 - H * 0.06, W2 * 0.2, tb0 - H * 0.03); g.stroke();
  // the bite's ink edge (inside the sandwich only) + crumbs on its rim
  if (bitePts.length) {
    g.save(); g.beginPath(); g.rect(-W2 - lw, top - H * 0.2, w + 2 * lw, H * 1.25); g.clip();
    g.beginPath(); bitePts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); g.restore();
  }
  g.restore();
  // the cocktail pick with a plain flag (outside the bite clip, on the far side from the bite)
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineCap = "round";
  const px = -W2 * 0.22, py0 = top - H * 0.02, py1 = top - H * 0.5;
  g.strokeStyle = INK; g.lineWidth = Math.max(1.5, w * 0.026); g.beginPath(); g.moveTo(px, py0); g.lineTo(px, py1); g.stroke();
  g.strokeStyle = "#f2d8a8"; g.lineWidth = Math.max(0.8, w * 0.013); g.beginPath(); g.moveTo(px, py0); g.lineTo(px, py1); g.stroke();
  g.beginPath(); g.moveTo(px, py1); g.lineTo(px + w * 0.2, py1 + H * 0.08); g.lineTo(px, py1 + H * 0.16); g.closePath(); g.fillStyle = "#ff3a3a"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(px, py1 + H * 0.055); g.lineTo(px + w * 0.11, py1 + H * 0.08); g.lineTo(px, py1 + H * 0.105); g.closePath(); g.fillStyle = "#fffaf0"; g.fill();
  g.restore();
};


// ============================================================================ this short's shared pictures (LEAD PLACEHOLDERS:
// clean, readable first versions with the final signatures; cast + fx polish them)
const fillStroke = (g: CanvasRenderingContext2D, fill: string | CanvasGradient, lw: number) => { g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
export type NoteKind = "plain" | "wobbly" | "shiny" | "gold" | "broken" | "low";
/** A MUSIC NOTE centred at (cx, cy) (the head's centre is low-left, the stem + flag up-right), height h, rotation rot.
 *  o.wob = wiggle phase (wobbly), o.split = 0..1 the crack opening (broken), o.face = 0..1 its face, o.glow = 0..1 halo */
export const drawNote = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, kind: NoteKind = "plain", rot = 0, o: { wob?: number; split?: number; face?: number; glow?: number } = {}) => {
  const P = NOTE_PAL, lw = Math.max(1.2, h * 0.045), col = kind === "wobbly" ? P.wobbly : kind === "shiny" ? P.shiny : kind === "gold" ? P.gold : kind === "broken" ? P.broken : kind === "low" ? P.low : P.note;
  const hr = h * (kind === "gold" || kind === "low" ? 0.25 : 0.21), hx0 = -h * 0.12, hy0 = h * 0.3, sx = hx0 + hr * 0.92, sy0 = hy0 - hr * 0.1, sy1 = -h * 0.48;
  const wob = o.wob ?? 0, split = cl(o.split ?? 0, 0, 1), face = cl(o.face ?? 1, 0, 1);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = "round"; g.lineCap = "round";
  if ((o.glow ?? 0) > 0.01) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, h * 0.75); gr.addColorStop(0, rgba(kind === "gold" ? P.gold : P.glow, 0.55 * (o.glow ?? 0))); gr.addColorStop(1, rgba(P.glow, 0)); g.fillStyle = gr; g.fillRect(-h, -h, 2 * h, 2 * h); }
  const half = (sd: number) => {
    g.save();
    if (kind === "broken") { g.translate(sd * split * h * 0.18, split * h * 0.1 * (sd > 0 ? 1 : -0.4)); g.rotate(sd * split * 0.35); g.beginPath(); g.rect(sd < 0 ? -h : 0, -h, h, 2 * h); g.clip(); }
    // the stem (wavy for the wobbly note) + the flag
    g.beginPath(); g.moveTo(sx, sy0);
    for (let i = 1; i <= 12; i++) { const u = i / 12, y = sy0 + (sy1 - sy0) * u; g.lineTo(sx + (kind === "wobbly" ? Math.sin(u * 7 + wob * TAU) * h * 0.05 : 0), y); }
    g.strokeStyle = INK; g.lineWidth = lw * 3.2; g.stroke(); g.strokeStyle = col; g.lineWidth = lw * 1.6; g.stroke();
    const fl = (y: number) => { g.beginPath(); g.moveTo(sx, y); g.bezierCurveTo(sx + h * 0.28, y + h * 0.08, sx + h * 0.3, y + h * 0.22, sx + h * 0.14, y + h * (kind === "wobbly" ? 0.4 : 0.34)); g.bezierCurveTo(sx + h * 0.2, y + h * 0.2, sx + h * 0.12, y + h * 0.12, sx, y + h * 0.13); g.closePath(); fillStroke(g, col, lw); };
    fl(sy1); if (kind === "gold" || kind === "low") fl(sy1 + h * 0.2);
    // the head (an oval, tilted)
    g.save(); g.translate(hx0, hy0); g.rotate(-0.35 + (kind === "wobbly" ? 0.15 * Math.sin(wob * TAU) : 0));
    const hg = g.createRadialGradient(-hr * 0.35, -hr * 0.35, hr * 0.1, 0, 0, hr * 1.3); hg.addColorStop(0, "#ffffff"); hg.addColorStop(0.25, col); hg.addColorStop(1, col);
    g.beginPath(); g.ellipse(0, 0, hr * 1.25, hr, 0, 0, TAU); fillStroke(g, hg, lw);
    if (face > 0.02) {
      g.globalAlpha *= face; g.rotate(0.35);
      const sad = kind === "wobbly" || kind === "broken";
      for (const s2 of [-1, 1]) { g.fillStyle = "#fffaf2"; circ(g, s2 * hr * 0.38, -hr * 0.12, hr * 0.24); g.fill(); g.lineWidth = lw * 0.6; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; circ(g, s2 * hr * 0.36 + (sad ? 0 : hr * 0.04), -hr * (sad ? 0.05 : 0.12), hr * 0.11); g.fill(); }
      g.beginPath();
      if (sad) { for (let i = 0; i <= 8; i++) { const x = -hr * 0.3 + (hr * 0.6 * i) / 8; g.lineTo(x, hr * 0.38 + Math.sin(i * 1.6 + wob * TAU) * hr * 0.06); } }
      else g.arc(0, hr * 0.2, hr * 0.3, 0.2, Math.PI - 0.2);
      g.strokeStyle = INK; g.lineWidth = lw * 0.8; g.stroke();
    }
    g.restore();
    if (kind === "shiny" || kind === "gold") { g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = lw * 0.7; g.beginPath(); g.moveTo(sx - lw * 0.4, sy0 - h * 0.1); g.lineTo(sx - lw * 0.4, sy1 + h * 0.15); g.stroke(); }
    g.restore();
  };
  if (kind === "broken") { half(-1); half(1); g.strokeStyle = INK; g.lineWidth = lw; } else half(1);
  g.restore();
};
/** THE RUBBER DUCK centred at (cx, cy) (body centre), height h, facing screen-right (flip = -1: screen-left), squeak 0..1 */
export const drawDuck = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, flip = 1, squeak = 0) => {
  const P = DUCK_PAL, lw = Math.max(1.2, h * 0.035), q = 1 - 0.18 * cl(squeak, 0, 1);
  g.save(); g.translate(cx, cy); g.scale(flip, q); g.lineJoin = "round";
  const bg = g.createRadialGradient(-h * 0.15, -h * 0.2, h * 0.05, 0, 0, h * 0.75); bg.addColorStop(0, "#fff6b0"); bg.addColorStop(0.4, P.body); bg.addColorStop(1, P.bodyDk);
  g.beginPath(); g.moveTo(-h * 0.5, h * 0.05); g.bezierCurveTo(-h * 0.62, h * 0.42, h * 0.45, h * 0.48, h * 0.52, h * 0.08); g.bezierCurveTo(h * 0.5, -h * 0.08, h * 0.3, -h * 0.02, h * 0.12, -h * 0.02);
  g.bezierCurveTo(-h * 0.1, -h * 0.02, -h * 0.3, -h * 0.05, -h * 0.5, -h * 0.2); g.closePath(); fillStroke(g, bg, lw);
  g.beginPath(); g.ellipse(h * 0.14, -h * 0.28, h * 0.25, h * 0.24, 0, 0, TAU); fillStroke(g, bg, lw);
  g.beginPath(); g.moveTo(h * 0.33, -h * 0.3); g.quadraticCurveTo(h * 0.62, -h * 0.3, h * 0.6, -h * 0.2); g.quadraticCurveTo(h * 0.5, -h * 0.14, h * 0.34, -h * 0.18); g.closePath(); fillStroke(g, P.beak, lw);
  g.fillStyle = INK; circ(g, h * 0.22, -h * 0.34, h * 0.04); g.fill(); g.fillStyle = "#ffffff"; circ(g, h * 0.235, -h * 0.355, h * 0.014); g.fill();
  g.beginPath(); g.moveTo(-h * 0.22, h * 0.08); g.quadraticCurveTo(-h * 0.02, h * 0.22, h * 0.14, h * 0.06); g.strokeStyle = rgba(P.bodyDk, 0.9); g.lineWidth = lw; g.stroke();
  g.restore();
};
/** A SHAMPOO BOTTLE centred at (cx, cy), height h, colour col (generic: no brand, no words): a rounded squeeze bottle, a flip
 *  cap, a plain label with a bubble icon. mic = BEAN's shampoo-bottle MIC (a sparkle on the cap) */
export const drawShampoo = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, col = "#ff7ab0", rot = 0, mic = false) => {
  const w = h * 0.42, lw = Math.max(1.2, h * 0.03);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = "round";
  const bg = g.createLinearGradient(-w / 2, 0, w / 2, 0); bg.addColorStop(0, col); bg.addColorStop(0.35, mixC(col, "#ffffff", 0.45)); bg.addColorStop(1, mixC(col, "#401830", 0.3));
  g.beginPath(); g.moveTo(-w * 0.5, h * 0.42); g.quadraticCurveTo(-w * 0.55, h * 0.5, -w * 0.3, h * 0.5); g.lineTo(w * 0.3, h * 0.5); g.quadraticCurveTo(w * 0.55, h * 0.5, w * 0.5, h * 0.42);
  g.lineTo(w * 0.46, -h * 0.18); g.quadraticCurveTo(w * 0.42, -h * 0.3, w * 0.2, -h * 0.32); g.lineTo(-w * 0.2, -h * 0.32); g.quadraticCurveTo(-w * 0.42, -h * 0.3, -w * 0.46, -h * 0.18); g.closePath(); fillStroke(g, bg, lw);
  g.beginPath(); g.rect(-w * 0.2, -h * 0.5, w * 0.4, h * 0.18); fillStroke(g, "#f4f0ea", lw);
  g.beginPath(); g.rect(-w * 0.34, -h * 0.05, w * 0.68, h * 0.34); fillStroke(g, "#fffaf2", lw * 0.8);
  for (const [x, y, r] of [[-0.08, 0.1, 0.1], [0.1, 0.06, 0.07], [0.04, 0.19, 0.06]] as const) { circ(g, x * w * 2, y * h, r * w); g.strokeStyle = mixC(col, "#2060a0", 0.4); g.lineWidth = lw * 0.6; g.stroke(); }
  if (mic) { g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); const sx = w * 0.12, sy = -h * 0.55, r = h * 0.07; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, rr = i % 2 ? r * 0.3 : r; g.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } g.closePath(); g.fill(); }
  g.restore();
};
/** THE ECHO KNOB centred at (cx, cy): the scale ring radius R; turn 0..1 (-135 .. +135 deg); glow 0..1 (the LED arc lit to the
 *  pointer). "ECHO" printed BIG above the knob, a small dot at the MIN end, a tiny SHOWERHEAD icon at the MAX end */
export const KNOB_A0 = (-135 * Math.PI) / 180 - Math.PI / 2, KNOB_SPAN = (270 * Math.PI) / 180;
export const drawKnob = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, turn = 0, glow = 1) => {
  const P = STUDIO_PAL, lw = Math.max(1.2, R * 0.03), tn = cl(turn, 0, 1.08);
  g.save(); g.translate(cx, cy); g.lineCap = "round";
  // the panel + "ECHO"
  g.fillStyle = P.panel; g.fillRect(-R * 1.5, -R * 2.05, R * 3, R * 3.4);
  word(g, "ECHO", 0, -R * 1.55, R * 0.62, P.label, R * 0.06, R * 2.6);
  // the scale: 24 LED ticks, lit up to the pointer
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, a = KNOB_A0 + KNOB_SPAN * u, on = u <= tn + 1e-6 ? glow : 0, r0 = R * 0.98, r1 = R * (1.12 + 0.12 * u);
    g.strokeStyle = on > 0.01 ? mixC("#5a4a3a", P.led, on) : "#5a4a3a"; g.lineWidth = lw * (2 + 2 * u);
    g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke();
  }
  // MIN dot + MAX showerhead icon
  const a0 = KNOB_A0 - 0.2, a1 = KNOB_A0 + KNOB_SPAN + 0.22;
  g.fillStyle = P.label; circ(g, Math.cos(a0) * R * 1.22, Math.sin(a0) * R * 1.22, R * 0.05); g.fill();
  g.save(); g.translate(Math.cos(a1) * R * 1.3, Math.sin(a1) * R * 1.3); g.fillStyle = P.label; g.strokeStyle = P.label; g.lineWidth = lw * 1.5;
  g.beginPath(); g.arc(0, 0, R * 0.14, Math.PI, TAU); g.closePath(); g.fill();
  for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * R * 0.05, R * 0.04); g.lineTo(i * R * 0.08, R * 0.2); g.stroke(); }
  g.restore();
  // the knob: a ribbed skirt + a cream cap + the pointer
  g.rotate(KNOB_A0 + KNOB_SPAN * tn + Math.PI / 2);
  g.beginPath(); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU, r = R * (i % 2 ? 0.8 : 0.85); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); fillStroke(g, P.knob, lw * 1.4);
  const cg = g.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.05, 0, 0, R * 0.6); cg.addColorStop(0, "#ffffff"); cg.addColorStop(1, P.knobCap);
  circ(g, 0, 0, R * 0.56); fillStroke(g, cg, lw);
  g.strokeStyle = P.pointer; g.lineWidth = lw * 3.2; g.beginPath(); g.moveTo(0, -R * 0.12); g.lineTo(0, -R * 0.5); g.stroke();
  g.restore();
};
void rnd;

// ============================================================================ "Deja Vu" shared pictures (LEAD PLACEHOLDERS: cast + fx
// own them; props / body draw the SAME functions so every repeat of a thing is ONE drawing):
//   drawTicket   THE "SEEN IT!" TICKET (story DEJA_PAL): a stubby paper ticket (a perforated top edge, a little eye icon, "SEEN IT!"
//                in big bold letters); err 0..1 = the red "ERROR!" rubber-stamp ink slammed across it (shot 8, frontAt.err). Printed
//                by body's console (shot 2), carried to the fact-checker's IN tray (props, shot 8), held up by him (cast).
//   drawWordCard ONE WORD CARD of the lab list (BED / REST / TIRED / DREAM / YAWN, and the never-shown "SLEEP" lure in the
//                volunteer's bubble with q = 1: a big red "?"): cream card, a bold ink word filling ~70 % of its height.
//   drawBtn      THE CONSOLE BUTTONS face-on: a big round arcade dome ("NEW" green / "SEEN IT!" amber) on a chrome bezel; lit 0..1
//                glows; press 0..1 squashes it (body's console face + fx's close-up flash).
/** the "SEEN IT!" ticket centred at (cx, cy), width w (height 0.56 w), rotated rot; err 0..1 the ERROR! stamp */
export const drawTicket = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, rot = 0, o: { err?: number } = {}) => {
  const h = w * 0.56, P = DEJA_PAL;
  g.save(); g.translate(cx, cy); g.rotate(rot);
  g.fillStyle = P.ticket; g.strokeStyle = INK; g.lineWidth = Math.max(1.5, w * 0.02);
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fill(); g.stroke();
  g.fillStyle = P.seen; g.font = `900 ${Math.round(h * 0.42)}px 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  { const m = g.measureText("SEEN IT!").width, k = Math.min(1, (w * 0.84) / Math.max(1, m)); g.save(); g.scale(k, 1); g.fillText("SEEN IT!", 0, h * 0.05); g.restore(); }   // QA fix: fitted inside the ticket
  const e = Math.max(0, Math.min(1, o.err ?? 0));
  if (e > 0.01) {
    g.globalAlpha = e; g.rotate(-0.22); g.strokeStyle = P.error; g.lineWidth = h * 0.06; g.strokeRect(-w * 0.42, -h * 0.26, w * 0.84, h * 0.52);
    g.fillStyle = P.error; g.font = `900 ${Math.round(h * 0.36)}px 'DejaVu Sans', sans-serif`; { const m = g.measureText("ERROR!").width, k = Math.min(1, (w * 0.76) / Math.max(1, m)); g.scale(k, 1); g.fillText("ERROR!", 0, h * 0.02); }
  }
  g.restore();
};
/** one word card centred at (cx, cy), height h (width 2.6 h); q = 1 adds the lure's big red "?" */
export const drawWordCard = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, word: string, o: { q?: number } = {}) => {
  const w = h * 2.6, P = DEJA_PAL;
  g.save(); g.translate(cx, cy);
  g.fillStyle = P.card; g.strokeStyle = INK; g.lineWidth = Math.max(1.5, h * 0.05);
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fill(); g.stroke();
  g.fillStyle = INK; g.font = `900 ${Math.round(h * 0.7)}px 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(word, 0, h * 0.04);
  if ((o.q ?? 0) > 0.01) { g.globalAlpha = o.q ?? 0; g.fillStyle = P.error; g.font = `900 ${Math.round(h * 1.1)}px 'DejaVu Sans', sans-serif`; g.fillText("?", w * 0.52, -h * 0.35); }
  g.restore();
};
/** a console button face-on at (cx, cy), radius r: kind "new" | "seen"; lit 0..1, press 0..1 */
export const drawBtn = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, kind: "new" | "seen", o: { lit?: number; press?: number } = {}) => {
  const P = DEJA_PAL, col = kind === "new" ? P.newBtn : P.seenBtn, lit = Math.max(0, Math.min(1, o.lit ?? 0)), pr = Math.max(0, Math.min(1, o.press ?? 0));
  g.save(); g.translate(cx, cy);
  g.fillStyle = "#c8ccd8"; g.strokeStyle = INK; g.lineWidth = Math.max(1.5, r * 0.06); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = mixC(col, "#ffffff", 0.35 * lit); g.beginPath(); g.ellipse(0, r * 0.08 * pr, r * 0.8, r * 0.8 * (1 - 0.15 * pr), 0, 0, Math.PI * 2); g.fill(); g.stroke();
  const word = kind === "new" ? "NEW" : "SEEN IT!";
  let fs = r * (kind === "new" ? 0.5 : 0.34);
  g.fillStyle = "#ffffff"; g.font = `900 ${Math.round(fs)}px 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  const mw = g.measureText(word).width;
  if (mw > r * 1.25) { fs *= (r * 1.25) / mw; g.font = `900 ${Math.round(fs)}px 'DejaVu Sans', sans-serif`; }   // cam pass: fit inside the dome (0.8 r)
  g.fillText(word, 0, r * 0.08 * pr);
  g.restore();
};
