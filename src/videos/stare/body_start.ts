// OWNER: agent b (interior / props). The painted Canvas2D art of "Someone Staring"'s gag machines + props (all cached by key; nothing redraws
// per frame): THE GAZE-O-METER face (cream, three sectors "AWAY" / the yellow "?" zone / "AT ME!" with arc lettering + ticks), its "?" card
// (glyph drawQuestion), the sector glow + the flash ring, THE READOUT lightbox "AT ME!" (lit / its halo), THE FACE CARDS (friendly cartoon
// faces: crisp -> soft -> very soft round eyes: cute, never realistic), the card back, THE BAR METER backing board (ticks + notches) and its
// plate "AT ME!" (glyph drawPlate) + halo, the "WRONG" stamp (glyph drawStamp), the props' pictures (the poster face, the A-board doodles,
// the cork-board eye notes, the clock face, the lab wall chart). The ONLY words: "AWAY", "?", "AT ME!", "WRONG".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { ST_PAL } from "./story";
import { drawPlate, drawQuestion, drawStamp } from "./glyph";
import { clampT } from "./body_stkit";

type G = CanvasRenderingContext2D;
const INK = ST_PAL.ink;
const TAU = Math.PI * 2;
const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};
const fitPx = (g: G, text: string, px: number, maxW: number) => {
  g.font = `900 ${px}px ${FONT}`; const w = g.measureText(text).width; return w > maxW ? (px * maxW) / w : px;
};

// ================================================================ THE GAZE-O-METER
/** dial sector angles (rad from vertical, + = screen-right): AWAY [-A1, -A0], the "?" zone [-A0, A0], AT ME! [A0, A1] */
export const DIAL_A0 = 0.4, DIAL_A1 = 1.5;
export const DIAL_PX = 1024;
/** the dial's ring radii as fractions of the face radius: the sector band [BAND0, BAND1], ticks out to 0.985 */
const BAND0 = 0.5, BAND1 = 0.93;
const arcPath = (g: G, c: number, r0: number, r1: number, a0: number, a1: number) => {
  g.beginPath(); g.arc(c, c, r1, -Math.PI / 2 + a0, -Math.PI / 2 + a1); g.arc(c, c, r0, -Math.PI / 2 + a1, -Math.PI / 2 + a0, true); g.closePath();
};
/** letters along an arc (centred on angle `a`, radius r, cap px), squeezed to fit `span` rad */
const arcText = (g: G, text: string, c: number, r: number, a: number, px: number, span: number, fill: string, stroke = 0) => {
  g.save(); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const ws = [...text].map((ch) => g.measureText(ch).width * 0.92), tot = ws.reduce((s, w) => s + w, 0), sq = Math.min(1, (span * r) / tot);
  let ang = a - (tot * sq) / r / 2;
  [...text].forEach((ch, i) => {
    const w = ws[i] * sq, aa = ang + w / r / 2;
    g.save(); g.translate(c + Math.sin(aa) * r, c - Math.cos(aa) * r); g.rotate(aa); g.scale(sq, 1);
    if (stroke) { g.lineWidth = stroke / sq; g.strokeStyle = INK; g.strokeText(ch, 0, 0); }
    g.fillStyle = fill; g.fillText(ch, 0, 0); g.restore();
    ang += w / r;
  });
  g.restore();
};
/** THE DIAL FACE (static): cream, a soft vignette, three coloured sectors on the upper half with arc lettering, ticks, a fine inner ring */
export const dialFaceTex = () => clampT(ctex("stb_dialface", DIAL_PX, DIAL_PX, (g) => {
  const c = DIAL_PX / 2, R = c - 4;
  const bg = g.createRadialGradient(c, c * 0.9, R * 0.1, c, c, R); bg.addColorStop(0, "#fffaf0"); bg.addColorStop(0.75, ST_PAL.dialFace); bg.addColorStop(1, "#f0dcb4");
  ell(g, c, c, R, R, bg);
  // the sectors (green / yellow / red) with ink seams
  const secs: [number, number, string][] = [[-DIAL_A1, -DIAL_A0, ST_PAL.dialAway], [-DIAL_A0, DIAL_A0, ST_PAL.dialQ], [DIAL_A0, DIAL_A1, "#e8443e"]];
  for (const [a0, a1, col] of secs) {
    arcPath(g, c, R * BAND0, R * BAND1, a0, a1); g.fillStyle = col; g.fill();
    // a soft inner shade toward the hub (painted depth)
    const sh = g.createRadialGradient(c, c, R * BAND0, c, c, R * BAND1); sh.addColorStop(0, "rgba(0,0,0,0.12)"); sh.addColorStop(0.35, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(255,255,255,0.12)");
    g.fillStyle = sh; g.fill();
    g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  }
  // the "?" zone's tiny painted question dots (no text: three small dots = "unsure")
  for (let i = -1; i <= 1; i++) { const a = i * 0.16, r = R * 0.715; ell(g, c + Math.sin(a) * r, c - Math.cos(a) * r, R * 0.035, R * 0.035, INK); }
  // the sector words, along the arc
  arcText(g, "AWAY", c, R * 0.715, -(DIAL_A0 + DIAL_A1) / 2, R * 0.2, DIAL_A1 - DIAL_A0 - 0.12, "#ffffff", R * 0.045);
  arcText(g, "AT ME!", c, R * 0.715, (DIAL_A0 + DIAL_A1) / 2, R * 0.2, DIAL_A1 - DIAL_A0 - 0.08, "#ffffff", R * 0.045);
  // ticks round the rim (over the whole swing), every 5th long
  for (let i = 0; i <= 30; i++) {
    const a = -DIAL_A1 + (i / 30) * 2 * DIAL_A1, L = i % 5 === 0 ? 0.08 : 0.045, s = Math.sin(a), co = -Math.cos(a);
    g.beginPath(); g.moveTo(c + s * R * (0.985 - L), c + co * R * (0.985 - L)); g.lineTo(c + s * R * 0.975, c + co * R * 0.975);
    g.lineWidth = i % 5 === 0 ? 10 : 6; g.lineCap = "round"; g.strokeStyle = INK; g.stroke();
  }
  // a fine inner ring + four brass screws
  g.beginPath(); g.arc(c, c, R * 0.42, 0, TAU); g.lineWidth = 4; g.strokeStyle = "rgba(36,23,38,0.25)"; g.stroke();
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; if (Math.cos(a) > 0) continue; const x = c + Math.sin(a) * R * 0.86, y = c - Math.cos(a) * R * 0.86; ell(g, x, y, 14, 14, "#d8a83a", 4); g.beginPath(); g.moveTo(x - 8, y + 4); g.lineTo(x + 8, y - 4); g.lineWidth = 3; g.stroke(); }
  // the rim edge
  g.beginPath(); g.arc(c, c, R - 3, 0, TAU); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
}));
/** the lit "AT ME!" SECTOR glow (additive): the red sector shape, blurred hot */
export const dialSectorGlowTex = () => clampT(ctex("stb_dialglow", 512, 512, (g) => {
  const c = 256, R = 250;
  g.filter = "blur(10px)"; arcPath(g, c, R * BAND0, R * BAND1, DIAL_A0, DIAL_A1); g.fillStyle = "rgba(255,90,60,1)"; g.fill(); g.filter = "none";
  arcPath(g, c, R * BAND0 + 4, R * BAND1 - 4, DIAL_A0 + 0.02, DIAL_A1 - 0.02); g.fillStyle = "rgba(255,120,90,0.55)"; g.fill();
}));
/** a soft RING glow (the snap flash round the rim; additive) */
export const ringGlowTex = (key: string, rgb: string) => clampT(ctex(`stb_ring_${key}`, 512, 512, (g) => {
  g.filter = "blur(16px)"; g.beginPath(); g.arc(256, 256, 200, 0, TAU); g.lineWidth = 40; g.strokeStyle = `rgba(${rgb},1)`; g.stroke(); g.filter = "none";
}));
/** the big "?" (glyph drawQuestion) on a transparent card */
export const questionTex = () => clampT(ctex("stb_question", 512, 512, (g) => drawQuestion(g, 256, 256, 440, 1)));
/** a soft round glow (additive card) */
export const softGlowTex = (key: string, rgb: string) => clampT(ctex(`stb_soft_${key}`, 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.4, `rgba(${rgb},0.45)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
/** a soft rounded-rect glow (a lit plate's halo) */
export const rectGlowTex = (key: string, rgb: string) => clampT(ctex(`stb_rglow_${key}`, 512, 256, (g) => {
  g.filter = "blur(22px)"; rr(g, 70, 60, 372, 136, 40); g.fillStyle = `rgba(${rgb},1)`; g.fill(); g.filter = "none";
}));

// ================================================================ THE READOUT (under the dial): "AT ME!" lightbox
export const READOUT_PX = { w: 1200, h: 360 };
/** the READOUT glass: off = smoked dark glass (no letters); on = a hot red panel with big white capitals (ink-outlined) */
export const readoutTex = (on: boolean) => clampT(ctex(`stb_readout_${on ? 1 : 0}`, READOUT_PX.w, READOUT_PX.h, (g) => {
  const W = READOUT_PX.w, H = READOUT_PX.h;
  if (!on) {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#3a2030"); gr.addColorStop(1, "#241622"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(255,255,255,0.07)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.42, 0); g.lineTo(W * 0.3, H); g.lineTo(0, H); g.closePath(); g.fill();
    return;
  }
  const gr = g.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W * 0.6); gr.addColorStop(0, "#ff5a48"); gr.addColorStop(1, "#d8202a");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const px = fitPx(g, "AT ME!", H * 0.9, W * 0.9);
  g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = px * 0.12; g.strokeStyle = "#5a0810"; g.strokeText("AT ME!", W / 2, H / 2 + px * 0.04);
  g.fillStyle = "#fffaf0"; g.fillText("AT ME!", W / 2, H / 2 + px * 0.04);
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.42, 0); g.lineTo(W * 0.3, H); g.lineTo(0, H); g.closePath(); g.fill();
}));

// ================================================================ THE FACE CARDS (THE LAB)
export const CARD_PX = { w: 768, h: 1000 };
/** card k (0 crisp, 1 soft, 2 very soft): a friendly cartoon face on a pale-blue panel; the EYES look clearly to screen-left on card 0
 *  (readable "away"), then go soft (blur) so the direction can't be read: soft round blobs, never smeared realistic eyes */
export const cardFaceTex = (k: number) => clampT(ctex(`stb_cardface_${k}`, CARD_PX.w, CARD_PX.h, (g) => {
  const W = CARD_PX.w, H = CARD_PX.h;
  g.fillStyle = ST_PAL.card; g.fillRect(0, 0, W, H);
  // the panel
  const bgc = ["#bfe4ff", "#d8f0c8", "#ffe0c8"][k];
  rr(g, 46, 46, W - 92, H - 92, 40); g.fillStyle = bgc; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // the binding holes along the top
  for (let i = 0; i < 6; i++) ell(g, W * (0.2 + i * 0.12), 22, 9, 9, "#c8bca8");
  const cx = W / 2, cy = H * 0.5, R = W * 0.3;
  // shoulders (a jumper) at the bottom
  const jc = ["#5a7ad8", "#e8a03a", "#a86ad8"][k];
  g.save(); rr(g, 46, 46, W - 92, H - 92, 40); g.clip();
  ell(g, cx, H * 0.98, W * 0.36, H * 0.2, jc, 10);
  g.restore();
  // the head + ears
  ell(g, cx - R * 0.98, cy + R * 0.05, R * 0.16, R * 0.2, ST_PAL.cardFace, 9);
  ell(g, cx + R * 0.98, cy + R * 0.05, R * 0.16, R * 0.2, ST_PAL.cardFace, 9);
  ell(g, cx, cy, R, R * 1.08, ST_PAL.cardFace, 11);
  // hair (three different friendly styles)
  g.save(); g.lineJoin = "round";
  if (k === 0) { // a brown tuft
    g.beginPath(); g.moveTo(cx - R * 0.9, cy - R * 0.35); g.quadraticCurveTo(cx - R * 0.9, cy - R * 1.15, cx, cy - R * 1.12); g.quadraticCurveTo(cx + R * 0.95, cy - R * 1.1, cx + R * 0.9, cy - R * 0.35);
    g.quadraticCurveTo(cx + R * 0.5, cy - R * 0.7, cx + R * 0.1, cy - R * 0.62); g.quadraticCurveTo(cx - R * 0.4, cy - R * 0.75, cx - R * 0.9, cy - R * 0.35); g.closePath();
    g.fillStyle = "#7a4a2a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(cx - R * 0.1, cy - R * 1.1); g.quadraticCurveTo(cx + R * 0.05, cy - R * 1.4, cx + R * 0.3, cy - R * 1.32); g.lineWidth = 12; g.stroke();
  } else if (k === 1) { // a blond bob
    g.beginPath(); g.moveTo(cx - R * 1.05, cy + R * 0.25); g.quadraticCurveTo(cx - R * 1.2, cy - R * 1.2, cx, cy - R * 1.15); g.quadraticCurveTo(cx + R * 1.2, cy - R * 1.2, cx + R * 1.05, cy + R * 0.25);
    g.lineTo(cx + R * 0.8, cy + R * 0.2); g.quadraticCurveTo(cx + R * 0.75, cy - R * 0.55, cx, cy - R * 0.6); g.quadraticCurveTo(cx - R * 0.75, cy - R * 0.55, cx - R * 0.8, cy + R * 0.2); g.closePath();
    g.fillStyle = "#f2c85a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  } else { // dark curls
    for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + (i / 8) * Math.PI * 0.9, r = R * 0.98; ell(g, cx + Math.cos(a) * r, cy - R * 0.08 + Math.sin(a) * r * 1.05, R * 0.27, R * 0.25, "#3a2a3a", 9); }
    ell(g, cx, cy - R * 0.82, R * 0.62, R * 0.28, "#3a2a3a");
  }
  g.restore();
  // cheeks, nose, smile
  ell(g, cx - R * 0.55, cy + R * 0.38, R * 0.17, R * 0.11, "rgba(255,120,120,0.5)");
  ell(g, cx + R * 0.55, cy + R * 0.38, R * 0.17, R * 0.11, "rgba(255,120,120,0.5)");
  ell(g, cx, cy + R * 0.2, R * 0.11, R * 0.09, "#f0a080", 7);
  g.beginPath(); g.arc(cx, cy + R * 0.35, R * 0.34, 0.2 * Math.PI, 0.8 * Math.PI); g.lineWidth = 12; g.lineCap = "round"; g.strokeStyle = INK; g.stroke();
  // the brows (friendly arcs)
  for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * R * 0.38, cy - R * 0.38, R * 0.17, 1.15 * Math.PI, 1.85 * Math.PI); g.lineWidth = 10; g.stroke(); }
  // THE EYES: card 0 crisp (whites + big pupils looking hard to screen-left), card 1 soft, card 2 very soft round blobs
  const ex = R * 0.38, ey = cy - R * 0.06, er = R * 0.2;
  for (const s of [-1, 1]) {
    const x = cx + s * ex;
    if (k === 0) {
      ell(g, x, ey, er, er * 1.15, "#ffffff", 8);
      ell(g, x - er * 0.42, ey + er * 0.08, er * 0.55, er * 0.62, INK); ell(g, x - er * 0.55, ey - er * 0.15, er * 0.17, er * 0.17, "#ffffff");
      continue;
    }
    // soft eyes: a soft white, a centred pupil that melts into it (no direction to read), the softness kept INSIDE the white (no dark spill)
    g.save(); g.filter = `blur(${k === 1 ? 3 : 6}px)`;
    ell(g, x, ey, er, er * 1.15, "#ffffff");
    g.beginPath(); g.ellipse(x, ey, er * 0.98, er * 1.13, 0, 0, TAU); g.clip();
    const core = k === 1 ? 0.3 : 0.12, edge = k === 1 ? 0.78 : 1.0;
    const pg = g.createRadialGradient(x, ey + er * 0.05, er * core, x, ey + er * 0.05, er * edge);
    pg.addColorStop(0, "rgba(50,34,58,1)"); pg.addColorStop(k === 1 ? 0.55 : 0.35, "rgba(70,52,80,0.85)"); pg.addColorStop(1, "rgba(120,100,130,0)");
    g.fillStyle = pg; g.fillRect(x - er * 1.2, ey - er * 1.3, er * 2.4, er * 2.6);
    g.restore();
    ell(g, x - er * 0.25, ey - er * 0.3, er * 0.16, er * 0.16, "rgba(255,255,255,0.75)");
  }
  // the card's outer rim
  rr(g, 6, 6, W - 12, H - 12, 26); g.lineWidth = 12; g.strokeStyle = "#c8b898"; g.stroke();
}));
/** the back of a flipped card (grey board + a faint grid) */
export const cardBackTex = () => clampT(ctex("stb_cardback", 256, 334, (g) => {
  g.fillStyle = "#e4dccb"; g.fillRect(0, 0, 256, 334);
  g.strokeStyle = "rgba(120,100,80,0.18)"; g.lineWidth = 2;
  for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 334); g.stroke(); }
  g.strokeStyle = "#b8a888"; g.lineWidth = 8; g.strokeRect(4, 4, 248, 326);
}));

// ================================================================ THE BAR METER (THE LAB)
/** the backing board behind the bar column (cream enamel, tick marks + bold notch lines at the slam levels; NO words) */
export const BAR_NOTCHES = [0.24, 0.38, 0.52, 0.64, 0.76, 1];
export const barBoardTex = () => clampT(ctex("stb_barboard", 512, 1536, (g) => {
  const W = 512, H = 1536;
  g.fillStyle = "#fff6e4"; g.fillRect(0, 0, W, H);
  const y0 = H * 0.93, y1 = H * 0.07;
  for (let i = 0; i <= 20; i++) { const y = y0 + (y1 - y0) * (i / 20); g.fillStyle = INK; g.fillRect(28, y - 3, i % 5 === 0 ? 70 : 42, 6); g.fillRect(W - 28 - (i % 5 === 0 ? 70 : 42), y - 3, i % 5 === 0 ? 70 : 42, 6); }
  for (const n of BAR_NOTCHES) { const y = y0 + (y1 - y0) * n; ell(g, 60, y, 14, 14, ST_PAL.barFill, 5); ell(g, W - 60, y, 14, 14, ST_PAL.barFill, 5); }
  // a heat gradient strip down each side (cool green at the bottom -> hot red at the top)
  for (const x of [8, W - 22]) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, ST_PAL.dialAway); gr.addColorStop(0.5, ST_PAL.dialQ); gr.addColorStop(1, ST_PAL.barFill); g.fillStyle = gr; g.fillRect(x, y1, 14, y0 - y1); }
  g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(6, 6, W - 12, H - 12);
}));
/** the lab plate "AT ME!" (glyph drawPlate) */
export const BARPLATE_PX = { w: 1200, h: 440 };
export const barPlateTex = () => clampT(ctex("stb_barplate", BARPLATE_PX.w, BARPLATE_PX.h, (g) => drawPlate(g, "AT ME!", BARPLATE_PX.w / 2, BARPLATE_PX.h / 2, BARPLATE_PX.w - 10, BARPLATE_PX.h - 10)));
/** the plate's letter HALO (additive): the same letters, blurred warm, transparent elsewhere */
export const barPlateGlowTex = () => clampT(ctex("stb_barplateglow", BARPLATE_PX.w, BARPLATE_PX.h, (g) => {
  const W = BARPLATE_PX.w, H = BARPLATE_PX.h, ph = H - 10;
  let px = ph * 0.66; g.font = `900 ${px}px ${FONT}`; const tw = g.measureText("AT ME!").width; if (tw > (W - 10) * 0.86) px *= ((W - 10) * 0.86) / tw;
  g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(255,120,60,1)"; g.shadowBlur = H * 0.16; g.shadowOffsetX = 4 * W; g.fillStyle = "#000";
  for (let i = 0; i < 3; i++) g.fillText("AT ME!", W / 2 - 4 * W, H / 2 + px * 0.05);
}));

// ================================================================ THE STATUE's "WRONG" stamp
export const STAMP_PX = { w: 1024, h: 420 };
/** the stamp imprint card (transparent): drawStamp spans 94 % of the canvas width (rot 0: the mesh tilts it) */
export const wrongStampTex = () => clampT(ctex("stb_wrong", STAMP_PX.w, STAMP_PX.h, (g) => drawStamp(g, "WRONG", STAMP_PX.w / 2, STAMP_PX.h / 2, STAMP_PX.w * 0.94, 0, 1, 0.96)));

// ================================================================ PROPS' PICTURES
/** THE FACE POSTER (shot 4): a generic friendly cartoon face, BIG round friendly eyes looking straight out, a big grin (no text) */
export const posterTex = () => clampT(ctex("stp_poster", 640, 800, (g) => {
  const W = 640, H = 800;
  g.fillStyle = "#ff9a5a"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { g.save(); g.translate(W / 2, H * 0.47); g.rotate((i / 14) * TAU); g.fillStyle = i % 2 ? "#ffb47a" : "#ff8a4a"; g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -700); g.lineTo(90, -700); g.closePath(); g.fill(); g.restore(); }
  const cx = W / 2, cy = H * 0.47, R = W * 0.36;
  ell(g, cx, cy, R, R * 1.05, "#ffd8b0", 12);
  ell(g, cx, cy - R * 0.85, R * 0.75, R * 0.32, "#6a3a22", 10);
  for (const s of [-1, 1]) { ell(g, cx + s * R * 0.4, cy - R * 0.1, R * 0.27, R * 0.31, "#ffffff", 10); ell(g, cx + s * R * 0.4, cy - R * 0.05, R * 0.14, R * 0.16, INK); ell(g, cx + s * R * 0.4 - R * 0.05, cy - R * 0.12, R * 0.05, R * 0.05, "#ffffff"); }
  g.beginPath(); g.arc(cx, cy + R * 0.3, R * 0.45, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 14; g.lineCap = "round"; g.strokeStyle = INK; g.stroke();
  ell(g, cx - R * 0.62, cy + R * 0.32, R * 0.14, R * 0.09, "rgba(255,100,100,0.5)"); ell(g, cx + R * 0.62, cy + R * 0.32, R * 0.14, R * 0.09, "rgba(255,100,100,0.5)");
  g.lineWidth = 16; g.strokeStyle = "#fff4e4"; g.strokeRect(8, 8, W - 16, H - 16);
}));
/** the A-board menu (chalk doodles only: a steaming cup + a croissant + a little heart; NO words) */
export const aboardTex = () => clampT(ctex("stp_aboard", 512, 640, (g, r) => {
  g.fillStyle = "#2e3a34"; g.fillRect(0, 0, 512, 640);
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; g.fillRect(r() * 512, r() * 640, 3 + r() * 20, 2); }
  g.strokeStyle = "#f4f0e4"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round";
  // the cup
  rr(g, 150, 150, 170, 130, 30); g.stroke(); g.beginPath(); g.arc(330, 210, 32, -Math.PI / 2, Math.PI / 2); g.stroke();
  g.beginPath(); g.moveTo(120, 300); g.lineTo(350, 300); g.stroke();
  for (const x of [200, 240, 280]) { g.beginPath(); g.moveTo(x, 130); g.quadraticCurveTo(x - 15, 105, x, 85); g.stroke(); }
  // the croissant
  g.strokeStyle = "#ffd890"; g.beginPath(); g.moveTo(130, 480); g.quadraticCurveTo(250, 360, 380, 480); g.quadraticCurveTo(250, 430, 130, 480); g.stroke();
  for (const x of [200, 250, 300]) { g.beginPath(); g.moveTo(x, 420); g.lineTo(x + 8, 450); g.stroke(); }
  g.strokeStyle = "#ff9a9a"; g.beginPath(); g.moveTo(256, 580); g.bezierCurveTo(200, 540, 225, 505, 256, 530); g.bezierCurveTo(287, 505, 312, 540, 256, 580); g.stroke();
  g.lineWidth = 18; g.strokeStyle = "#8a5a32"; g.strokeRect(9, 9, 494, 622);
}));
/** the cork board (pinned notes with doodled cute EYES + a "?" doodle; no words) */
export const corkTex = () => clampT(ctex("stp_cork", 768, 576, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 768, 576);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(90,50,20,0.25)" : "rgba(255,230,180,0.2)"; g.fillRect(r() * 768, r() * 576, 3, 3); }
  const notes: [number, number, number, string, number][] = [[150, 150, -0.08, "#fff6a8", 0], [390, 130, 0.06, "#ffffff", 1], [610, 170, -0.05, "#bfe8ff", 2], [240, 400, 0.07, "#ffd0e0", 3], [520, 410, -0.06, "#fff6a8", 4]];
  for (const [x, y, rot, col, kind] of notes) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-88, -78, 186, 166);
    g.fillStyle = col; g.fillRect(-95, -85, 186, 166); g.lineWidth = 4; g.strokeStyle = "rgba(36,23,38,0.5)"; g.strokeRect(-95, -85, 186, 166);
    g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = "round";
    if (kind === 3) { drawQuestion(g, 0, 0, 120, 1, "#ffd23a"); }
    else {
      const look = [-1, 0, 1, 0, 0.6][kind];
      for (const s of [-1, 1]) { ell(g, s * 36, 0, 28, 34, "#ffffff", 6); ell(g, s * 36 + look * 12, 4, 13, 15, INK); }
      if (kind === 4) { g.beginPath(); g.moveTo(-80, 55); g.lineTo(80, 55); g.stroke(); g.beginPath(); g.moveTo(-70, 75); g.lineTo(40, 75); g.stroke(); }
    }
    ell(g, 0, -70, 11, 11, ["#e8303a", "#3a7ad8", "#5ac06a", "#ffd23a", "#e8303a"][kind], 3);
    g.restore();
  }
  g.lineWidth = 26; g.strokeStyle = "#8a5a32"; g.strokeRect(13, 13, 742, 550);
}));
/** the wall clock's face (cream, ticks, no numbers) */
export const clockTex = () => clampT(ctex("stp_clock", 512, 512, (g) => {
  ell(g, 256, 256, 250, 250, "#fff6e4");
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, L = i % 3 === 0 ? 50 : 28; g.beginPath(); g.moveTo(256 + Math.sin(a) * (232 - L), 256 - Math.cos(a) * (232 - L)); g.lineTo(256 + Math.sin(a) * 232, 256 - Math.cos(a) * 232); g.lineWidth = i % 3 === 0 ? 16 : 9; g.lineCap = "round"; g.strokeStyle = INK; g.stroke(); }
}));
/** the lab wall chart (simple coloured bars on a grid; no words) */
export const chartTex = () => clampT(ctex("stp_chart", 640, 480, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 640, 480);
  g.strokeStyle = "rgba(60,120,140,0.25)"; g.lineWidth = 3;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(60, 60 + i * 65); g.lineTo(600, 60 + i * 65); g.stroke(); }
  const hgt = [0.3, 0.45, 0.6, 0.82], col = ["#5ac06a", "#ffd23a", "#f0a03a", "#e8303a"];
  hgt.forEach((h, i) => { const x = 110 + i * 125, y = 420 - h * 330; g.fillStyle = col[i]; g.fillRect(x, y, 80, 420 - y); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(x, y, 80, 420 - y); });
  g.fillStyle = INK; g.fillRect(60, 418, 540, 8); g.fillRect(60, 60, 8, 366);
  g.lineWidth = 14; g.strokeStyle = "#3a8a7a"; g.strokeRect(7, 7, 626, 466);
}));
/** a little cartoon sketch on a clipboard sheet (squiggle lines + a tiny face; no words) */
export const sheetTex = (k: number) => clampT(ctex(`stp_sheet_${k}`, 256, 320, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = "rgba(60,90,160,0.6)"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(30, 120 + i * 30); for (let x = 30; x < 220; x += 18) g.lineTo(x, 120 + i * 30 + (hs(i + k, x) - 0.5) * 8); g.stroke(); }
  ell(g, 128, 60, 34, 34, "#ffcfa6", 5); ell(g, 116, 56, 5, 6, INK); ell(g, 140, 56, 5, 6, INK);
}));
export const ink = new THREE.Color(INK);
