// OWNER: agent c (cast + fx). The SHARED pictures (pure Canvas2D, no Pen, so any owner can draw them into its own canvas), one
// drawing per thing so the portal dissolve + every repeat of a thing reads as ONE world (yawn QA A #23; blush QA B #2: no flat
// single-colour portal frames: every face keeps detail at full screen):
//   drawEyeFace / drawIris / irisAt / drawEyeBezel: BEAN's EYE (story EYE_PAL; nose/chili finals: cast's drawn eyes may use it).
//   drawDial: THE DIAL (story DIAL_PAL): a chunky round gauge seen from the front: a chrome bezel with 4 screws, a cream face, a
//     coloured arc of zones, BIG tick numbers / words, a red needle on a brass hub, a glass glint. kind "hangry" = the
//     HANGRY-METER (zones FINE (green) -> PECKISH (amber) -> HANGRY (red), the words BIG: "HANGRY" >= 6 % of the frame height in
//     C1hook) = PORTAL 1's out face (props' meter dial on the café table: crisp at 2048 when the dial fills ~100 % of the frame
//     width at the dissolve 66-78); kind "sugar" = the tank's BLOOD SUGAR dial (zones E (red) -> F (green), a big sugar-cube icon
//     + "SUGAR") = PORTAL 1's inn face (body's tank dial). SAME bezel, screws, hub, needle + zone arc geometry so the dissolve
//     reads as one dial turning into another; the needle positions match at the dissolve (needle 0..1 sweeps -120..+120 deg).
//   drawSugarCube: a glossy sugar cube (story SUGAR_PAL: white, crystalline sparkle, a soft shade side): the tank's cubes (body
//     texture), the conveyor's cubes, the brain's fork, fx glints.
//   drawSandwich: THE SANDWICH (a fat club sandwich triangle: toasted bread, lettuce frill, tomato, cheese, a cocktail pick with
//     a little flag (no logo)): on BEAN's plate (props, shot 9 until PICK_F), in BEAN's hand (cast, PICK_F-HAND_F), in the
//     partner's hand (cast, HAND_F-), the sloth's plate (cast, shot 6: under a cloche or plain), bite = 0..1 a bite out of it.
//   drawDoll: A FELT DOLL (story FELT_PAL: a little stitched felt figure with button eyes + yarn hair, cute, NEVER creepy): who
//     "wife" | "husb" | "bean" (the doll looks like that partner: same hair + top colour), pins = how many pins stick out of it (a
//     hedgehog at ~14: big round heads, red + yellow), eep 0..1 its worried "eep" face: cast draws it in hands (the lab + the
//     partner's tiny BEAN doll in shot 9), props may reuse it on the BOARD's icon.
//   drawPin: ONE big round-headed pin (head radius r, a steel shaft): the cushion's pins (props), the pins in the dolls (cast), the
//     raised pin in shot 9 (cast), fx glints.
// The eye functions are nose's / chili's finals; the dial, cube, sandwich, pin + doll are this short's finals.
import { EYE_PAL, DIAL_PAL, SUGAR_PAL, FELT_PAL } from "./story";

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
/** a tiny round face icon: 0 smile, 1 meh, 2 angry */
const faceIcon = (g: CanvasRenderingContext2D, x: number, y: number, r: number, kind: number) => {
  const lw = Math.max(1, r * 0.14);
  g.save(); circ(g, x, y, r); g.fillStyle = "#fffaf0"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.lineCap = "round";
  for (const sd of [-1, 1]) { circ(g, x + sd * r * 0.36, y - r * 0.12, r * 0.13); g.fill(); }
  g.beginPath();
  if (kind === 0) g.arc(x, y + r * 0.08, r * 0.42, 0.2 * Math.PI, 0.8 * Math.PI);
  else if (kind === 1) { g.moveTo(x - r * 0.36, y + r * 0.4); g.lineTo(x + r * 0.36, y + r * 0.4); }
  else { g.arc(x, y + r * 0.66, r * 0.4, 1.2 * Math.PI, 1.8 * Math.PI); }
  g.stroke();
  if (kind === 2) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * r * 0.62, y - r * 0.5); g.lineTo(x + sd * r * 0.14, y - r * 0.3); g.stroke(); }
  g.restore();
};
/** the needle sweep: needle 0..1 -> canvas angle (0 = lower-left -120 deg from up, 1 = lower-right +120 deg) */
export const DIAL_A0 = -Math.PI / 2 - (2 * Math.PI) / 3, DIAL_SPAN = (4 * Math.PI) / 3;
export const dialAngle = (needle: number) => DIAL_A0 + DIAL_SPAN * needle;

/** THE DIAL centred at (cx, cy), radius R (the bezel's outer edge; the cream face is 0.84 R): kind "hangry" (the meter) | "sugar"
 *  (the tank), needle 0..1 (-120 .. +120 deg from straight up; hangry: 0 FINE .. 1 HANGRY; sugar: 0 E .. 1 F), ping 0..1 (the red
 *  zone flares). ONE layout for both kinds: a chrome bezel with 4 slotted screws, a cream face, a thick 3-zone arc band (ticks,
 *  zone icons), a BIG word at the bottom, a tapered red needle with a counterweight on a brass hub, a glass glint. */
export const drawDial = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, o: { kind?: "hangry" | "sugar"; needle?: number; ping?: number; bare?: number } = {}) => {
  const kind = o.kind ?? "hangry", nd = cl(o.needle ?? 0, -0.06, 1.06), ping = cl(o.ping ?? 0, 0, 1), Rf = R * 0.84, lw = Math.max(1.5, R * 0.022);
  // QA fix A3: bare 0..1 = the PORTAL hand-over face: the zone colours turn to one shared brass tone + every word / icon fades
  // out, so both dials are the SAME picture through the dissolve (no "HANGRY" over "SUGAR", no red over green)
  const bare = cl(o.bare ?? 0, 0, 1), BARE_Z = "#e0b04a";
  g.save();
  g.lineJoin = "round"; g.lineCap = "round";
  // ---- the chrome bezel (a bright sweep + a dark band), its inner bevel ----
  let gr = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  gr.addColorStop(0, "#fbfcff"); gr.addColorStop(0.3, DIAL_PAL.bezel); gr.addColorStop(0.55, DIAL_PAL.bezelDk); gr.addColorStop(0.78, "#eef1f6"); gr.addColorStop(1, "#6a6e7a");
  circ(g, cx, cy, R); g.fillStyle = gr; g.fill();
  gr = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  gr.addColorStop(0, "#7a7e8a"); gr.addColorStop(0.5, "#d8dce6"); gr.addColorStop(1, "#ffffff");
  circ(g, cx, cy, R * 0.905); g.fillStyle = gr; g.fill();
  // ---- the 4 slotted screws ----
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2, x = cx + Math.cos(a) * R * 0.952, y = cy + Math.sin(a) * R * 0.952, r = R * 0.034;
    const sg = g.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
    sg.addColorStop(0, "#ffffff"); sg.addColorStop(1, "#8a8e9a");
    circ(g, x, y, r); g.fillStyle = sg; g.fill(); g.lineWidth = lw * 0.6; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x + Math.cos(a + 0.9) * r * 0.7, y + Math.sin(a + 0.9) * r * 0.7); g.lineTo(x - Math.cos(a + 0.9) * r * 0.7, y - Math.sin(a + 0.9) * r * 0.7); g.lineWidth = lw * 0.55; g.stroke();
  }
  // ---- the cream face (a soft vignette) ----
  gr = g.createRadialGradient(cx - Rf * 0.2, cy - Rf * 0.25, Rf * 0.1, cx, cy, Rf);
  gr.addColorStop(0, "#fffdf6"); gr.addColorStop(0.75, DIAL_PAL.face); gr.addColorStop(1, mixC(DIAL_PAL.face, "#c8a878", 0.45));
  circ(g, cx, cy, Rf); g.fillStyle = gr; g.fill();
  // ---- the 3-zone band ----
  // QA fix B8: a speedo layout: the hub + the zone arc sit in the UPPER part of the face (hub HUB_Y Rf above the centre, the arc
  // 0.76 x the old radius), so the big word gets the whole lower half (cap ~0.46 Rf: >= 6 % of the frame height in C1hook)
  // and the needle tip always stops above it. Both kinds share it, so the portal faces still match.
  const hy = cy - Rf * 0.25, cy0 = cy; cy = hy;
  const r0 = Rf * 0.5, r1 = Rf * 0.7, rm = (r0 + r1) / 2;
  const zones = kind === "hangry" ? [DIAL_PAL.fine, DIAL_PAL.peck, DIAL_PAL.hangry] : [DIAL_PAL.hangry, DIAL_PAL.peck, DIAL_PAL.fine];
  const hot = kind === "hangry" ? 2 : 0;
  for (let i = 0; i < 3; i++) {
    const A = DIAL_A0 + (DIAL_SPAN * i) / 3, B = DIAL_A0 + (DIAL_SPAN * (i + 1)) / 3;
    let c = bare > 0 ? mixC(zones[i], BARE_Z, bare) : zones[i];
    if (i === hot && ping > 0) c = mixC(c, "#fff0c0", 0.45 * ping);
    const zg = g.createRadialGradient(cx, cy, r0, cx, cy, r1);
    zg.addColorStop(0, mixC(c, "#000000", 0.12)); zg.addColorStop(0.45, c); zg.addColorStop(1, mixC(c, "#ffffff", 0.25));
    g.beginPath(); g.arc(cx, cy, r1, A, B); g.arc(cx, cy, r0, B, A, true); g.closePath(); g.fillStyle = zg; g.fill();
  }
  if (ping > 0.01) { // the red zone flares: a hot glow over its arc
    const A = DIAL_A0 + (DIAL_SPAN * hot) / 3, B = A + DIAL_SPAN / 3;
    g.save(); g.globalAlpha = 0.6 * ping; g.strokeStyle = "#ffffff"; g.lineWidth = (r1 - r0) * 0.35; g.beginPath(); g.arc(cx, cy, rm, A + 0.05, B - 0.05); g.stroke(); g.restore();
  }
  // band outline + zone separators
  g.lineWidth = lw; g.strokeStyle = INK;
  g.beginPath(); g.arc(cx, cy, r1, DIAL_A0, DIAL_A0 + DIAL_SPAN); g.arc(cx, cy, r0, DIAL_A0 + DIAL_SPAN, DIAL_A0, true); g.closePath(); g.stroke();
  for (let i = 1; i < 3; i++) { const a = DIAL_A0 + (DIAL_SPAN * i) / 3; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke(); }
  // ticks inside the band (minor every 1/30, major every 1/6)
  for (let i = 0; i <= 30; i++) {
    const a = DIAL_A0 + (DIAL_SPAN * i) / 30, major = i % 5 === 0, ta = major ? r0 * 0.86 : r0 * 0.92;
    g.lineWidth = major ? lw * 1.1 : lw * 0.55;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * ta, cy + Math.sin(a) * ta); g.lineTo(cx + Math.cos(a) * r0 * 0.99, cy + Math.sin(a) * r0 * 0.99); g.stroke();
  }
  // zone icons / letters on the band
  g.save(); g.globalAlpha = 1 - bare;
  for (let i = 0; i < 3; i++) {
    const a = DIAL_A0 + (DIAL_SPAN * (i + 0.5)) / 3, x = cx + Math.cos(a) * rm, y = cy + Math.sin(a) * rm;
    if (kind === "hangry") faceIcon(g, x, y, (r1 - r0) * 0.36, i);
    else word(g, i === 0 ? "E" : i === 1 ? "½" : "F", x, y, (r1 - r0) * 0.62, "#fffaf0", (r1 - r0) * 0.07);
  }
  // the zone words inside the band (hangry) / the cube icon (sugar)
  if (kind === "hangry") {
    word(g, "FINE", cx + Math.cos(DIAL_A0 + DIAL_SPAN / 6) * r0 * 0.6, cy + Math.sin(DIAL_A0 + DIAL_SPAN / 6) * r0 * 0.6 + Rf * 0.02, Rf * 0.105, "#2a8a46", 0);
    word(g, "PECKISH", cx, cy - r0 * 0.56, Rf * 0.1, "#b87a10", 0);
  } else {
    drawSugarCube(g, cx, cy - r0 * 0.56, Rf * 0.17, 0.08);
  }
  // ---- the BIG word on a shared brass name-plate (the plate stays through the bare portal face: no empty half) ----
  {
    const pw = Rf * 1.42, ph = Rf * 0.46, px = cx - pw / 2, py = cy0 + Rf * 0.5 - ph / 2, rr = ph * 0.3;
    g.save(); g.globalAlpha = 1;
    g.beginPath(); g.moveTo(px + rr, py); g.arcTo(px + pw, py, px + pw, py + ph, rr); g.arcTo(px + pw, py + ph, px, py + ph, rr); g.arcTo(px, py + ph, px, py, rr); g.arcTo(px, py, px + pw, py, rr); g.closePath();
    const pg = g.createLinearGradient(0, py, 0, py + ph); pg.addColorStop(0, "#fff4d8"); pg.addColorStop(1, "#ecd6a4");
    g.fillStyle = pg; g.fill(); g.lineWidth = lw; g.strokeStyle = rgba(INK, 0.55); g.stroke();
    g.restore();
  }
  if (kind === "hangry") word(g, "HANGRY", cx, cy0 + Rf * 0.52, Rf * 0.68, ping > 0.01 ? mixC(DIAL_PAL.hangry, "#ffd27a", 0.4 * ping) : DIAL_PAL.hangry, Rf * 0.05, Rf * 1.3);
  else word(g, "SUGAR", cx, cy0 + Rf * 0.52, Rf * 0.68, "#ffb43a", Rf * 0.05, Rf * 1.3);
  g.restore();
  // ---- the needle (a soft shadow, a tapered red blade + a counterweight tail) on a brass hub ----
  const a = dialAngle(nd), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const tip = Rf * 0.64, tail = Rf * 0.15, w0 = Rf * 0.04;
  const blade = (dx: number, dy: number) => { g.beginPath(); g.moveTo(cx + dx + ux * tip, cy + dy + uy * tip); g.lineTo(cx + dx + nx * w0, cy + dy + ny * w0); g.lineTo(cx + dx - ux * tail + nx * w0 * 0.8, cy + dy - uy * tail + ny * w0 * 0.8); g.lineTo(cx + dx - ux * tail - nx * w0 * 0.8, cy + dy - uy * tail - ny * w0 * 0.8); g.lineTo(cx + dx - nx * w0, cy + dy - ny * w0); g.closePath(); };
  g.save(); g.globalAlpha = 0.22; blade(Rf * 0.03, Rf * 0.04); g.fillStyle = "#3a2a1a"; g.fill(); g.restore();
  blade(0, 0); g.fillStyle = DIAL_PAL.needle; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = rgba("#ffffff", 0.55); g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(cx + ux * tip * 0.85 + nx * w0 * 0.12, cy + uy * tip * 0.85 + ny * w0 * 0.12); g.lineTo(cx + nx * w0 * 0.5, cy + ny * w0 * 0.5); g.stroke();
  circ(g, cx - ux * tail, cy - uy * tail, Rf * 0.06); g.fillStyle = mixC(DIAL_PAL.needle, "#000000", 0.2); g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  const hg = g.createRadialGradient(cx - Rf * 0.04, cy - Rf * 0.04, Rf * 0.01, cx, cy, Rf * 0.11);
  hg.addColorStop(0, "#fff2b0"); hg.addColorStop(0.6, "#d8a83a"); hg.addColorStop(1, "#8a6018");
  circ(g, cx, cy, Rf * 0.11); g.fillStyle = hg; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  circ(g, cx, cy, Rf * 0.035); g.fillStyle = "#6a4a10"; g.fill();
  cy = cy0;
  // ---- the glass: a soft sheen + a crisp glint arc (upper-left) ----
  g.save(); circ(g, cx, cy, Rf); g.clip();
  const sh = g.createLinearGradient(cx - Rf, cy - Rf, cx + Rf * 0.2, cy + Rf * 0.2);
  sh.addColorStop(0, "rgba(255,255,255,0.2)"); sh.addColorStop(0.5, "rgba(255,255,255,0.04)"); sh.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sh; g.fillRect(cx - Rf, cy - Rf, 2 * Rf, 2 * Rf);
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = Rf * 0.05; g.beginPath(); g.arc(cx, cy, Rf * 0.86, Math.PI * 1.08, Math.PI * 1.38); g.stroke();
  g.lineWidth = Rf * 0.025; g.beginPath(); g.arc(cx, cy, Rf * 0.86, Math.PI * 1.43, Math.PI * 1.5); g.stroke();
  g.restore();
  // ---- ink rims ----
  g.lineWidth = lw * 1.3; g.strokeStyle = INK; circ(g, cx, cy, R); g.stroke();
  g.lineWidth = lw; circ(g, cx, cy, Rf); g.stroke();
  g.restore();
};

/** a glossy sugar cube centred at (cx, cy), edge s, rotation rot: a 3/4 cube (lit top, front, shaded side), crystal speckle, ink */
export const drawSugarCube = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, rot = 0) => {
  const h = s / 2, d = s * 0.28, lw = Math.max(1, s * 0.055);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = "round";
  const front: P2[] = [[-h, -h + d * 0.4], [h - d * 0.6, -h + d * 0.4], [h - d * 0.6, h], [-h, h]];
  const top: P2[] = [[-h, -h + d * 0.4], [-h + d * 0.6, -h - d * 0.4], [h + d * 0.2, -h - d * 0.4], [h - d * 0.6, -h + d * 0.4]];
  const side: P2[] = [[h - d * 0.6, -h + d * 0.4], [h + d * 0.2, -h - d * 0.4], [h + d * 0.2, h - d * 0.8], [h - d * 0.6, h]];
  const fillP = (pts: P2[], c: string) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); };
  fillP(front, SUGAR_PAL.cube); fillP(top, "#ffffff"); fillP(side, SUGAR_PAL.cubeSh);
  // crystal speckle (deterministic)
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 3 ? "rgba(200,190,220,0.55)" : "rgba(255,255,255,0.95)"; circ(g, -h * 0.8 + 1.4 * h * rnd(5, i), -h * 0.5 + 1.3 * h * rnd(7, i), Math.max(0.6, s * 0.03)); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = lw;
  g.beginPath(); [front[0], top[1], top[2], side[2], front[3], front[0]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
  g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(front[0][0], front[0][1]); g.lineTo(front[1][0], front[1][1]); g.lineTo(top[2][0], top[2][1]); g.moveTo(front[1][0], front[1][1]); g.lineTo(front[2][0], front[2][1]); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.95)"; circ(g, -h * 0.5, -h * 0.2, s * 0.06); g.fill();
  g.restore();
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

/** ONE big round-headed pin: the shaft from (x, y) along angle a (radians, 0 = pointing right), shaft length L, head radius r
 *  (a glossy candy ball: a shade crescent + a specular dot), col = the head colour */
export const drawPin = (g: CanvasRenderingContext2D, x: number, y: number, a: number, L: number, r: number, col = FELT_PAL.pin) => {
  const hx2 = x + Math.cos(a) * L, hy2 = y + Math.sin(a) * L, lw = Math.max(1, r * 0.16);
  g.save(); g.lineCap = "round";
  g.strokeStyle = INK; g.lineWidth = Math.max(1.4, r * 0.34); g.beginPath(); g.moveTo(x, y); g.lineTo(hx2, hy2); g.stroke();
  g.strokeStyle = FELT_PAL.steel; g.lineWidth = Math.max(0.7, r * 0.17); g.beginPath(); g.moveTo(x, y); g.lineTo(hx2, hy2); g.stroke();
  const hg = g.createRadialGradient(hx2 - r * 0.35, hy2 - r * 0.4, r * 0.1, hx2, hy2, r);
  hg.addColorStop(0, mixC(col, "#ffffff", 0.55)); hg.addColorStop(0.45, col); hg.addColorStop(1, mixC(col, "#000000", 0.3));
  circ(g, hx2, hy2, r); g.fillStyle = hg; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.95)"; circ(g, hx2 - r * 0.35, hy2 - r * 0.38, r * 0.22); g.fill();
  g.restore();
};

/** the doll's silhouette (head + body + stubby arms + legs: one felt gingerbread shape), centre (cx, cy), height h */
const dollShape = (cx: number, cy: number, h: number): P2[] => {
  const pts: P2[] = [], u = h / 100;
  // traced clockwise from the top of the head: head circle (r 21 at y -26), arms out at y 8, legs down to y 48
  const head = (a0: number, a1: number) => { for (let i = 0; i <= 14; i++) { const a = a0 + ((a1 - a0) * i) / 14; pts.push([cx + Math.cos(a) * 22 * u, cy + (-27 + Math.sin(a) * 21) * u]); } };
  head(-Math.PI / 2, Math.PI * 0.28);
  pts.push([cx + 15 * u, cy - 4 * u], [cx + 31 * u, cy - 2 * u], [cx + 37 * u, cy + 5 * u], [cx + 33 * u, cy + 13 * u], [cx + 18 * u, cy + 12 * u],
    [cx + 19 * u, cy + 30 * u], [cx + 23 * u, cy + 46 * u], [cx + 16 * u, cy + 51 * u], [cx + 6 * u, cy + 48 * u], [cx + 2 * u, cy + 34 * u],
    [cx - 2 * u, cy + 34 * u], [cx - 6 * u, cy + 48 * u], [cx - 16 * u, cy + 51 * u], [cx - 23 * u, cy + 46 * u], [cx - 19 * u, cy + 30 * u],
    [cx - 18 * u, cy + 12 * u], [cx - 33 * u, cy + 13 * u], [cx - 37 * u, cy + 5 * u], [cx - 31 * u, cy - 2 * u], [cx - 15 * u, cy - 4 * u]);
  head(Math.PI * 0.72, Math.PI * 1.5);
  return pts;
};
/** the pins' entry points + angles on doll `who` (deterministic, spread over the body, arms, legs + the TOP of the head: never
 *  into the face) */
export const dollPins = (h: number, n: number): { x: number; y: number; a: number }[] => {
  const u = h / 100, out: { x: number; y: number; a: number }[] = [];
  // QA-B #1: entry points ON the outline (a few units inside it), aimed OUT sideways / down: a hedgehog ring hugging the felt,
  // never a head rising up off the doll's crown
  const P = Math.PI;
  const spots: [number, number, number][] = [[33, 5, -0.1], [-33, 5, P + 0.1], [16, 22, 0.35], [-16, 22, P - 0.35], [17, -36, -0.5], [-17, -36, -P + 0.5],
    [18, 44, 0.95], [-18, 44, P - 0.95], [27, 11, 0.45], [-27, 11, P - 0.45], [19, -22, -0.12], [-19, -22, P + 0.12], [16, 34, 0.6], [-16, 34, P - 0.6],
    [8, -44, -1.1], [-8, -44, -P + 1.1]];
  for (let i = 0; i < Math.min(n, spots.length); i++) { const [x, y, a] = spots[i]; out.push({ x: x * u, y: y * u, a }); }
  return out;
};
/** A FELT DOLL centred at (cx, cy), height h: who "wife" | "husb" | "bean" (the doll looks like that partner: their top colour +
 *  hair), pins = how many pins stick out of it (a little hedgehog at ~14: big round candy heads), eep 0..1 its worried "eep"
 *  face. A felt gingerbread figure: blanket stitches round the edge, two big button eyes, a stitched mouth, yarn hair. */
export const drawDoll = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, o: { who?: "wife" | "husb" | "bean"; pins?: number; eep?: number } = {}) => {
  const who = o.who ?? "wife", n = Math.max(0, Math.round(o.pins ?? 0)), eep = cl(o.eep ?? 0, 0, 1), u = h / 100, lw = Math.max(1.2, 1.6 * u);
  const top = who === "husb" ? FELT_PAL.husb : who === "bean" ? "#ff6a4a" : FELT_PAL.wife, felt = "#ffd8bc";
  const hair = who === "husb" ? "#5a3a24" : who === "bean" ? "#6a3b22" : "#8a4a2a";
  const pins = dollPins(h, n);
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // pins BEHIND the felt (their tips go in): the shafts from inside out, heads outside
  const pinCols = [FELT_PAL.pin, FELT_PAL.pinAlt, "#3ab0ff", "#ff7ad8", "#5ad06a"];
  pins.forEach((P, i) => drawPin(g, cx + P.x, cy + P.y, P.a, 14.5 * u, 7.5 * u, pinCols[i % pinCols.length]));
  // hair behind the head (wife: a bun on top)
  if (who === "wife") { circ(g, cx, cy - 50 * u, 10 * u); g.fillStyle = hair; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
  // the felt figure: the shirt colour everywhere, the head in skin felt
  const S = dollShape(cx, cy, h);
  const path = () => { g.beginPath(); S.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  path(); g.fillStyle = top; g.fill();
  g.save(); path(); g.clip();
  // felt fuzz: a soft top-left light + speckle
  const fg = g.createLinearGradient(cx - 40 * u, cy - 50 * u, cx + 40 * u, cy + 50 * u); fg.addColorStop(0, "rgba(255,255,255,0.25)"); fg.addColorStop(1, "rgba(0,0,0,0.12)");
  g.fillStyle = fg; g.fillRect(cx - 50 * u, cy - 60 * u, 100 * u, 120 * u);
  // the head felt + the hair cap / stripes (bean)
  circ(g, cx, cy - 27 * u, 21 * u); g.fillStyle = felt; g.fill();
  g.fillStyle = hair; g.beginPath(); g.arc(cx, cy - 27 * u, 21.5 * u, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(cx + 8 * u, cy - 36 * u, cx, cy - 38 * u); g.quadraticCurveTo(cx - 10 * u, cy - 35 * u, cx - 21.5 * u, cy - 28 * u); g.closePath(); g.fill();
  if (who === "bean") for (let i = 0; i < 4; i++) { g.fillStyle = "#fff0d8"; g.fillRect(cx - 40 * u, cy + (0 + i * 8) * u, 80 * u, 3.5 * u); }
  if (who === "husb") { // a little felt tie
    g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(cx - 3 * u, cy - 4 * u); g.lineTo(cx + 3 * u, cy - 4 * u); g.lineTo(cx + 4 * u, cy + 14 * u); g.lineTo(cx, cy + 18 * u); g.lineTo(cx - 4 * u, cy + 14 * u); g.closePath(); g.fill();
  }
  if (who === "wife") { g.fillStyle = "#fff4f8"; for (let i = 0; i < 5; i++) { circ(g, cx + (-10 + 5 * i) * u, cy + (8 + (i % 2) * 8) * u, 2 * u); g.fill(); } } // polka dots
  g.restore();
  path(); g.lineWidth = lw * 1.4; g.strokeStyle = INK; g.stroke();
  // the blanket stitch round the edge (cream dashes just inside)
  g.save(); path(); g.clip();
  g.setLineDash([3.2 * u, 3.2 * u]); g.strokeStyle = FELT_PAL.stitch; g.lineWidth = Math.max(1, 1.5 * u);
  g.save(); g.translate(cx, cy); g.scale(0.88, 0.9); g.translate(-cx, -cy); path(); g.stroke(); g.restore();
  g.setLineDash([]); g.restore();
  // head outline + the face: button eyes (2 holes each, a thread X), a stitched smile -> a worried "eep" O, worried brows
  g.lineWidth = lw; g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy - 27 * u, 21 * u, Math.PI * 0.28, Math.PI * 0.72); g.stroke();
  for (const sd of [-1, 1]) {
    const ex = cx + sd * 8 * u, ey = cy - 26 * u, er = (3.7 + 0.9 * eep) * u;   // QA-B #21: smaller buttons + a catch-light
    circ(g, ex, ey, er); g.fillStyle = "#2a2030"; g.fill(); g.lineWidth = lw * 0.7; g.strokeStyle = INK; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.95)"; circ(g, ex - er * 0.35, ey - er * 0.35, er * 0.3); g.fill();
    if (eep > 0.05) { g.strokeStyle = INK; g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(ex - sd * 2 * u, ey - er - 3 * u); g.lineTo(ex + sd * 5 * u, ey - er - 3 * u - 3 * u * eep); g.stroke(); }
  }
  g.fillStyle = "rgba(255,120,140,0.55)"; for (const sd of [-1, 1]) { circ(g, cx + sd * 13 * u, cy - 19 * u, 3.4 * u); g.fill(); }
  if (eep > 0.4) { g.beginPath(); g.ellipse(cx, cy - 15.5 * u, 2.6 * u, 3.6 * u, 0, 0, TAU); g.fillStyle = "#5a1424"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke(); }
  else { g.strokeStyle = INK; g.lineWidth = lw * 0.9; g.setLineDash([2.2 * u, 1.4 * u]); g.beginPath(); g.arc(cx, cy - 21 * u, 5.5 * u, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke(); g.setLineDash([]); }   // a stitched smile (QA-B #21: no crosses)
  // husband: a felt moustache; bean: two hair spikes
  if (who === "husb") { g.fillStyle = "#5a3a24"; g.beginPath(); g.ellipse(cx - 3.5 * u, cy - 21 * u, 4 * u, 1.8 * u, -0.2, 0, TAU); g.ellipse(cx + 3.5 * u, cy - 21 * u, 4 * u, 1.8 * u, 0.2, 0, TAU); g.fill(); }
  if (who === "bean") { g.fillStyle = hair; g.beginPath(); g.moveTo(cx - 3 * u, cy - 47 * u); g.lineTo(cx - 6 * u, cy - 56 * u); g.lineTo(cx + 2 * u, cy - 48 * u); g.lineTo(cx + 6 * u, cy - 55 * u); g.lineTo(cx + 6 * u, cy - 46 * u); g.closePath(); g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke(); }
  g.restore();
};
