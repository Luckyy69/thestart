// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Dreams"'s gag machines + props (static ones cached by key via
// ctex; the changing ones (the cinema screen) are drawn by draw* functions into a Dyn canvas that redraws ONLY when its content key changes).
// The ONLY words: "SAVE", "ON", "OFF", "REC", "SAVED" / "DREAMS" (2 lines). Every word is drawn BIG: it fills its plate (the >= 6 % reads).
// The clock face is ANALOGUE (tick dots only, no digits). Generic designs only, no brands.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { DM_PAL, Dream } from "./story";
import { clampT } from "./body_dm_kit";
import { drawDream } from "./fx_dm_dream";

type G = CanvasRenderingContext2D;
const P = DM_PAL;
export const INK = P.ink;
export const FONT = "'Inter Display', 'Inter', 'Arial Black', 'DejaVu Sans', sans-serif";
const TAU = Math.PI * 2;
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + w - k, y); g.quadraticCurveTo(x + w, y, x + w, y + k); g.lineTo(x + w, y + h - k);
  g.quadraticCurveTo(x + w, y + h, x + w - k, y + h); g.lineTo(x + k, y + h); g.quadraticCurveTo(x, y + h, x, y + h - k); g.lineTo(x, y + k);
  g.quadraticCurveTo(x, y, x + k, y); g.closePath();
};
/** bold caps centred on (x, y = the middle of the caps; `size` = the font size, caps ~0.73 of it), squeezed horizontally to maxW */
export const caps = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; spacing?: number } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const sp = (o.spacing ?? 0.02) * size, ws = s.split("").map((ch) => g.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / tw); g.translate(x, y + size * 0.36); g.scale(k, 1);
  let cx = -tw / 2;
  for (let i = 0; i < s.length; i++) {
    if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.stroke / k; g.strokeStyle = o.sc ?? INK; g.strokeText(s[i], cx, 0); }
    g.fillStyle = fill; g.fillText(s[i], cx, 0); cx += ws[i] + sp;
  }
  g.restore(); return tw * k;
};
const screw = (g: G, x: number, y: number, r: number) => {
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = "#f0c860"; g.fill(); g.lineWidth = r * 0.3; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(x - r * 0.6, y - r * 0.2); g.lineTo(x + r * 0.6, y + r * 0.2); g.stroke();
};

// ---------------- THE "SAVE" PLATE (cream enamel, brass rim, ink caps) ----------------
export const SAVE_PX = { w: 1100, h: 400 };
export const savePlateTex = () => clampT(ctex("dm_saveplate", SAVE_PX.w, SAVE_PX.h, (g) => {
  const { w, h } = SAVE_PX;
  rr(g, 6, 6, w - 12, h - 12, 70); g.fillStyle = P.projBrass; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, "#f4e2bc");
  rr(g, 34, 34, w - 68, h - 68, 48); g.fillStyle = gr; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  for (const [x, y] of [[62, h / 2], [w - 62, h / 2]]) screw(g, x, y, 16);
  caps(g, "SAVE", w / 2, h * 0.5, 330, w - 200, INK, { spacing: 0.06 });
}));

// ---------------- THE SAVE ROCKER's halves (front faces: bold cream caps on green / red; the top faces: plain glossy) ----------------
export const ROCK_PX = { w: 640, h: 440 };
export const rockFaceTex = (word: "ON" | "OFF") => clampT(ctex(`dm_rock_${word}`, ROCK_PX.w, ROCK_PX.h, (g) => {
  const { w, h } = ROCK_PX, col = word === "ON" ? P.rockOn : P.rockOff, lit = word === "ON" ? P.rockOnLit : P.rockOffLit;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, lit); gr.addColorStop(0.35, col); gr.addColorStop(1, col);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.lineWidth = 16; g.strokeStyle = INK; g.strokeRect(8, 8, w - 16, h - 16);
  // the caps fill the lower 3/4 (the operator's palm lands on the TOP of the half, never over the word)
  caps(g, word, w / 2, h * 0.58, 395, w - 60, P.rockText, { stroke: 24, spacing: 0.02 });
}));

// ---------------- THE REC LAMP: the glass (a soft radial "bulb" look, tinted by the material) + the "REC" caps card ----------------
export const REC_PX = { w: 760, h: 520 };
export const recGlassTex = () => clampT(ctex("dm_recglass", REC_PX.w, REC_PX.h, (g) => {
  const { w, h } = REC_PX;
  const gr = g.createRadialGradient(w * 0.45, h * 0.4, 20, w / 2, h / 2, w * 0.6); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.6, "#d8d8d8"); gr.addColorStop(1, "#909090");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(255,255,255,0.5)"; rr(g, w * 0.08, h * 0.1, w * 0.84, h * 0.16, h * 0.08); g.fill();   // the glass highlight
}));
export const recTextTex = () => clampT(ctex("dm_rectext", REC_PX.w, REC_PX.h, (g) => {
  const { w, h } = REC_PX;
  caps(g, "REC", w * 0.5, h * 0.53, 424, w * 0.9, P.recText, { stroke: 24, spacing: 0.03 });
}));

// ---------------- THE "SAVED / DREAMS" PLATE (brass, two lines of ink caps) ----------------
export const BOXL_PX = { w: 1000, h: 520 };
export const boxLabelTex = () => clampT(ctex("dm_boxlabel", BOXL_PX.w, BOXL_PX.h, (g) => {
  const { w, h } = BOXL_PX;
  rr(g, 6, 6, w - 12, h - 12, 50); g.fillStyle = "#b8862a"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fff0b0"); gr.addColorStop(0.5, P.boxLabel); gr.addColorStop(1, "#d8a840");
  rr(g, 26, 26, w - 52, h - 52, 36); g.fillStyle = gr; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (const [x, y] of [[54, 54], [w - 54, 54], [54, h - 54], [w - 54, h - 54]]) screw(g, x, y, 13);
  caps(g, "SAVED", w / 2, h * 0.3, 232, w - 150, P.boxInk, { spacing: 0.05 });
  caps(g, "DREAMS", w / 2, h * 0.7, 232, w - 130, P.boxInk, { spacing: 0.03 });
}));

// ---------------- THE ALARM CLOCK's analogue face (cream, 12 tick dots: big at 12 / 3 / 6 / 9; NO digits) + the hands ----------------
export const clockFaceTex = () => clampT(ctex("dm_clockface", 512, 512, (g) => {
  const c = 256, R = 250;
  const gr = g.createRadialGradient(c, c * 0.85, 30, c, c, R); gr.addColorStop(0, "#fffdf6"); gr.addColorStop(0.8, P.alarmFace); gr.addColorStop(1, "#ecd8b0");
  g.beginPath(); g.arc(c, c, R - 6, 0, TAU); g.fillStyle = gr; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU, big = i % 3 === 0, d = R * 0.78;
    g.beginPath(); g.arc(c + Math.sin(a) * d, c - Math.cos(a) * d, big ? 20 : 10, 0, TAU); g.fillStyle = big ? P.alarm : INK; g.fill();
    if (big) { g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  }
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(c - 70, c - 120, 90, 40, -0.5, 0, TAU); g.fill();   // the glass glint
}));
/** a clock hand (pivot at the bottom centre 0.18 up the canvas), ink with a rounded tip */
export const HANDP = { w: 64, h: 256, pivot: 0.16 };
export const clockHandTex = (kind: "hour" | "min") => clampT(ctex(`dm_clockhand_${kind}`, HANDP.w, HANDP.h, (g) => {
  const { w, h } = HANDP, bw = kind === "hour" ? 22 : 15, top = kind === "hour" ? h * 0.3 : 8;
  g.fillStyle = INK; rr(g, w / 2 - bw / 2, top, bw, h * (1 - HANDP.pivot) - top + 10, bw / 2); g.fill();
  g.beginPath(); g.arc(w / 2, h * (1 - HANDP.pivot), 20, 0, TAU); g.fill();
}));
/** the time-lapse motion smear (a soft fan behind the minute hand) */
export const smearTex = () => clampT(ctex("dm_clocksmear", 256, 256, (g) => {
  const c = 128;
  for (let i = 0; i < 24; i++) {
    const a0 = -Math.PI / 2 - (i / 24) * 1.6, a1 = a0 + 0.1;
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, 118, a0, a1); g.closePath(); g.fillStyle = `rgba(36,23,38,${(0.35 * (1 - i / 24)).toFixed(3)})`; g.fill();
  }
}));

// ---------------- THE CONSOLE's deck (navy, flat round dials + fader slots, a few tiny lamps: nothing sticks up, no text) ----------------
export const deckTex = () => clampT(ctex("dm_deck", 1024, 512, (g) => {
  g.fillStyle = P.consoleTop; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = "rgba(36,23,38,0.35)"; g.lineWidth = 4;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(1024, 40 + i * 86); g.stroke(); }
  // flat dials (right half: the rocker sits on the left)
  for (let i = 0; i < 4; i++) {
    const x = 640 + i * 95, y = 150;
    g.beginPath(); g.arc(x, y, 34, 0, TAU); g.fillStyle = "#e8e4f0"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    const a = 0.6 + i * 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); g.lineWidth = 7; g.stroke();
  }
  // fader slots with flat caps
  for (let i = 0; i < 5; i++) {
    const x = 620 + i * 80; rr(g, x - 9, 260, 18, 190, 9); g.fillStyle = "#1a2040"; g.fill();
    rr(g, x - 26, 300 + ((i * 53) % 110), 52, 26, 8); g.fillStyle = i % 2 ? P.projBrass : "#e8e4f0"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  }
  // a row of tiny round lamps (left)
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(80 + i * 60, 460, 14, 0, TAU); g.fillStyle = ["#ffd23a", "#7affa8", "#7ad8ff"][i % 3]; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
}));

// ---------------- THE PROJECTOR's reel face (a round disc with 5 round holes + a hub) ----------------
export const reelTex = () => clampT(ctex("dm_reel", 512, 512, (g) => {
  const c = 256;
  g.beginPath(); g.arc(c, c, 248, 0, TAU); g.fillStyle = "#c8ccd8"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(c, c, 210, 0, TAU); g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU; g.beginPath(); g.arc(c + Math.cos(a) * 130, c + Math.sin(a) * 130, 58, 0, TAU); g.fillStyle = "#2a2440"; g.fill(); g.lineWidth = 8; g.stroke();
  }
  g.beginPath(); g.arc(c, c, 40, 0, TAU); g.fillStyle = P.projBrass; g.fill(); g.lineWidth = 8; g.stroke();
}));
/** the projector's warm lamp vent (round grille: the glow is the material colour) */
export const ventTex = () => clampT(ctex("dm_vent", 256, 256, (g) => {
  g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 12;
  for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(40, 128 + i * 40); g.lineTo(216, 128 + i * 40); g.stroke(); }
}));

// ---------------- the cobweb (transparent: a corner web) + the wood grain ----------------
export const webTex = () => clampT(ctex("dm_web", 256, 256, (g) => {
  g.strokeStyle = "rgba(244,244,255,0.95)"; g.lineWidth = 4; const c = 12;
  for (let i = 0; i < 6; i++) { const a = (i / 5) * Math.PI / 2; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * 240, c + Math.sin(a) * 240); g.stroke(); }
  g.lineWidth = 3;
  for (let r = 50; r < 240; r += 45) { g.beginPath(); for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2, x = c + Math.cos(a) * r, y = c + Math.sin(a) * r; if (i) g.quadraticCurveTo(c + Math.cos(a - 0.16) * r * 0.86, c + Math.sin(a - 0.16) * r * 0.86, x, y); else g.moveTo(x, y); } g.stroke(); }
}));
export const woodTex = (key: string, base: string, dk: string) => ctex(`dm_wood_${key}`, 256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = dk; g.globalAlpha = 0.35; g.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const y = 14 + i * 28; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + 8, 170, y - 8, 256, y + 3); g.stroke(); }
  g.globalAlpha = 1;
});
/** the bed quilt's far part: a patchwork (squares in the quilt colours, cream stitch dashes) */
export const quiltTex = () => ctex("dm_quilt", 512, 512, (g) => {
  const n = 2, s = 512 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = (i + j) % 2 ? P.quilt : "#ffd97a"; g.fillRect(i * s, j * s, s, s);
    g.fillStyle = (i + j) % 2 ? P.quiltB : P.quiltC; g.globalAlpha = 0.85;
    for (const [dx, dy] of [[0.3, 0.3], [0.7, 0.7]]) { g.beginPath(); g.arc(i * s + s * dx, j * s + s * dy, s * 0.09, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  }
  g.strokeStyle = P.quiltEdge; g.lineWidth = 5; g.setLineDash([14, 10]);
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(512, i * s); g.stroke(); }
  g.setLineDash([]);
});
/** the round bedroom rug (concentric rings) */
export const rugTex = () => clampT(ctex("dm_rug", 512, 512, (g) => {
  const c = 256, cols = [P.rugBd, "#a8dcea", P.rugBd, "#fff4e4", "#7ac0d8", "#5aa8c8"];
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(c, c, 252 - i * 40, 0, TAU); g.fillStyle = cols[i]; g.fill(); }
  g.beginPath(); g.arc(c, c, 252, 0, TAU); g.lineWidth = 6; g.strokeStyle = "rgba(36,23,38,0.5)"; g.stroke();
}));
/** the popcorn tub's stripes (red / white, NO brand) */
export const tubTex = () => ctex("dm_tub", 256, 128, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff8ec" : "#e8303a"; g.fillRect(i * 32, 0, 32, 128); }
});
/** the cinema aisle runner (a gold-bordered red runner) */
export const runnerTex = () => ctex("dm_runner", 128, 512, (g) => {
  g.fillStyle = "#e8b84a"; g.fillRect(0, 0, 128, 512); g.fillStyle = "#c8304a"; g.fillRect(12, 0, 104, 512);
  g.fillStyle = "rgba(255,220,140,0.5)"; for (let y = 20; y < 512; y += 64) { g.beginPath(); g.arc(64, y + 12, 9, 0, TAU); g.fill(); }
});
/** the teddy's face (two eyes, a snout, a smile) on a transparent card */
export const teddyFaceTex = () => clampT(ctex("dm_teddyface", 256, 256, (g) => {
  g.fillStyle = INK; for (const x of [88, 168]) { g.beginPath(); g.arc(x, 100, 16, 0, TAU); g.fill(); }
  g.fillStyle = "#e8c8a0"; g.beginPath(); g.ellipse(128, 160, 52, 40, 0, 0, TAU); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(128, 146, 16, 11, 0, 0, TAU); g.fill();
  g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath(); g.arc(128, 162, 20, 0.3, Math.PI - 0.3); g.stroke();
}));
/** the dust bunny's face (two dot eyes + a tiny smile) on a transparent card */
export const bunnyFaceTex = () => clampT(ctex("dm_bunnyface", 256, 256, (g) => {
  for (const x of [86, 170]) { g.beginPath(); g.ellipse(x, 112, 34, 40, 0, 0, TAU); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(x + 4, 120, 20, 0, TAU); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x - 3, 110, 7, 0, TAU); g.fillStyle = "#ffffff"; g.fill(); }
  g.lineWidth = 8; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath(); g.arc(128, 150, 20, 0.35, Math.PI - 0.35); g.stroke();
}));
/** a picture-book cover (shapes only: a star or a moon, no words) */
export const bookTex = (i: number) => ctex(`dm_book${i}`, 128, 128, (g) => {
  g.fillStyle = ["#ff8a5a", "#5ac8b8", "#a88af0"][i % 3]; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#fff4c8"; g.beginPath();
  if (i % 2) { g.arc(64, 64, 34, 0, TAU); g.fill(); g.fillStyle = ["#ff8a5a", "#5ac8b8", "#a88af0"][i % 3]; g.beginPath(); g.arc(80, 54, 30, 0, TAU); g.fill(); }
  else { for (let j = 0; j < 10; j++) { const a = (j / 10) * TAU - Math.PI / 2, r = j % 2 ? 16 : 38; if (j) g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); else g.moveTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fill(); }
});

// ---------------- THE SCREEN (Dyn): blank warm cream, the dream fading up over it (drawDream: agent c's painter) ----------------
export const SCREEN_PX = { w: 1024, h: 586 };
export const drawScreen = (g: G, dream: Dream, on: number, ph: number, o: { loop?: number; wave?: number }) => {
  const { w, h } = SCREEN_PX;
  g.fillStyle = P.screenBlank; g.fillRect(0, 0, w, h);
  if (on > 0.01) {
    g.save(); g.globalAlpha = Math.min(1, on);
    g.beginPath(); g.rect(0, 0, w, h); g.clip();
    // the dream's painter fills its square; the screen shows a wide band of it, the hero big
    drawDream(g, dream, w / 2, h / 2, w * 0.5, ph, o);
    g.restore();
  }
  // a soft vignette at the screen's edges (the projector's hot-spot), never dark
  const v = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.62); v.addColorStop(0, "rgba(255,248,230,0)"); v.addColorStop(1, "rgba(120,80,90,0.22)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
};
export { THREE };
