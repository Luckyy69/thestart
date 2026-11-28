// OWNER: sets agent ("Bubble Pop"). Hand-painted canvas textures for the LIBRARY, the doctor's STUDY and the IG NOBEL
// STAGE. All <= 2048, cached by key (bridge/paint ctex). v 0 = top of the canvas = top of the plane.
import { ctex } from "../bridge/paint";
import { G, otxt, noise, blot, rrect, star } from "./sets_kit";

const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', Georgia, serif";
const INK = "#2a1a14";
const txt = (g: G, s: string, x: number, y: number, px: number, col: string, font = SANS, weight = "bold", align: CanvasTextAlign = "center") => {
  g.font = `${weight} ${Math.round(px)}px ${font}`; g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y);
};
/** fit text into width w (shrinks the px) */
const fit = (g: G, s: string, x: number, y: number, px: number, w: number, col: string, font = SANS, weight = "bold") => {
  g.font = `${weight} ${Math.round(px)}px ${font}`;
  const m = g.measureText(s).width, k = m > w ? w / m : 1;
  txt(g, s, x, y, px * k, col, font, weight);
};
const hsl = (h: number, s: number, l: number) => `hsl(${h},${s}%,${l}%)`;

// ======================================================================== shared
/** floorboards along x: n boards per tile, hue/lightness ranges; 2 m tile (1024 px) */
const boards = (key: string, hue: number, sat: number, lit: number, n = 14, dark = "60,28,8", light = "255,225,170", wrap = false) => ctex(key, 1024, 1024, (g, r) => {
  const bw = 1024 / n;
  if (wrap) { wrapRows(g, r, bw, n, hue, sat, lit, dark, light); return; }
  for (let i = 0; i < n; i++) {
    let x = -r() * 500;
    while (x < 1024) {
      const L = 280 + r() * 540;
      g.fillStyle = hsl(hue + r() * 9, sat + r() * 14, lit + r() * 10); g.fillRect(x, i * bw, L, bw);
      for (let k = 0; k < 7; k++) {
        g.strokeStyle = `rgba(${dark},${0.08 + r() * 0.14})`; g.lineWidth = 1 + r() * 2;
        const y0 = i * bw + 4 + r() * (bw - 8); g.beginPath(); g.moveTo(x, y0); g.bezierCurveTo(x + L * 0.3, y0 + (r() - 0.5) * 10, x + L * 0.7, y0 + (r() - 0.5) * 10, x + L, y0 + (r() - 0.5) * 6); g.stroke();
      }
      if (r() < 0.3) { g.strokeStyle = `rgba(${dark},0.35)`; g.lineWidth = 2; g.beginPath(); g.ellipse(x + L * r(), i * bw + bw / 2, 15, 6, 0, 0, 7); g.stroke(); }
      g.fillStyle = `rgba(${dark},0.7)`; g.fillRect(x, i * bw, 2.5, bw);
      g.fillStyle = `rgba(${light},0.22)`; g.fillRect(x + 2.5, i * bw, 2, bw);
      x += L;
    }
    g.fillStyle = `rgba(${dark},0.6)`; g.fillRect(0, i * bw, 1024, 2.5);
    g.fillStyle = `rgba(${light},0.18)`; g.fillRect(0, i * bw + 2.5, 1024, 1.5);
  }
  for (let i = 0; i < 36; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 200, light, 0.07, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.025);
});
/** generic painted plaster (multiplied by the vertex colour); 2 m tile */
export const plasterTex = () => ctex("knPlaster", 512, 512, (g, r) => {
  g.fillStyle = "#f2f2f2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) blot(g, r() * 512, r() * 512, 40 + r() * 120, r() < 0.5 ? "255,255,255" : "212,212,222", 0.25, 512, 512);
  noise(g, 0, 0, 512, 512, r, 5000, 0.03);
});
/** wood grain (multiplied by the vertex colour), 1 m tile, grain along u */
export const grainTex = () => ctex("knGrain", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 70; k++) {
    g.strokeStyle = `rgba(120,70,30,${0.05 + r() * 0.12})`; g.lineWidth = 1 + r() * 3;
    const y0 = r() * 512; g.beginPath(); g.moveTo(0, y0);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.012 + k) * 6 + (r() - 0.5) * 2);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) { g.strokeStyle = "rgba(110,60,25,0.25)"; g.lineWidth = 2; g.beginPath(); g.ellipse(r() * 512, r() * 512, 16, 6, 0, 0, 7); g.stroke(); }
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 40 + r() * 100, "255,245,225", 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});

// ======================================================================== LIBRARY
/** warm honey floorboards */
export const libBoardsTex = () => boards("knLibBoards", 30, 55, 52);
/** light oak wainscot panels: 0.8 m wide repeat, 1.0 m tall */
export const oakPanelTex = () => ctex("knOakPanel", 512, 640, (g, r) => {
  g.fillStyle = "#c88a50"; g.fillRect(0, 0, 512, 640);
  for (let k = 0; k < 30; k++) { g.strokeStyle = `rgba(120,64,24,${0.06 + r() * 0.1})`; g.lineWidth = 2; const x = r() * 512; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 200, x - 8, 420, x + 3, 640); g.stroke(); }
  g.fillStyle = "#d49a5e"; g.fillRect(50, 70, 412, 500);
  for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(120,64,24,${0.08 + r() * 0.1})`; g.lineWidth = 2; const x = 60 + r() * 392; g.beginPath(); g.moveTo(x, 72); g.bezierCurveTo(x + 10, 250, x - 10, 400, x + 4, 568); g.stroke(); }
  g.strokeStyle = "rgba(255,225,170,0.6)"; g.lineWidth = 6; g.strokeRect(50, 70, 412, 500);
  g.strokeStyle = "rgba(90,45,15,0.75)"; g.lineWidth = 5; g.strokeRect(56, 76, 412, 500);
  g.fillStyle = "rgba(90,45,15,0.6)"; g.fillRect(0, 0, 512, 6);
  noise(g, 0, 0, 512, 640, r, 3000, 0.03);
});
const SPINE_COLS = ["#c8352f", "#2f5fb0", "#e8b23a", "#3a8a4a", "#7a3a9a", "#e86a2a", "#1e8a8a", "#a8282e", "#f0d8a0", "#3a3a6a", "#d85a8a", "#6ab0d8", "#8a5a2a", "#f4f0e4", "#4a6a2a"];
/** a strip of BOOK SPINES on a shelf (4.0 m x 0.375 m: 512 px/m), books bottom-aligned, transparent above (cut).
 *  k = variant; titles: optional readable hero titles [text, colour] dropped in at seeded slots. */
export const spinesTex = (k: number, hero: [string, string][] = [], key = "") => ctex("knSpines" + k + key, 2048, 192, (g, r) => {
  g.clearRect(0, 0, 2048, 192);
  for (let i = 0; i < k * 7; i++) r();
  let x = 2 + r() * 6, hi = 0;
  const heroAt = hero.map((_, i) => Math.floor(((i + 0.5) / hero.length) * 2048 - 60));
  while (x < 2040) {
    const isHero = hi < hero.length && x >= heroAt[hi];
    if (!isHero && r() < 0.05 && x < 1960) { // a gap with a leaning book
      const w = 16 + r() * 8, h = 120 + r() * 40, ang = 0.22 + r() * 0.12;
      g.save(); g.translate(x + 4, 192); g.rotate(ang);
      g.fillStyle = SPINE_COLS[Math.floor(r() * SPINE_COLS.length)]; g.fillRect(0, -h, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(0, -h, w, h);
      g.fillStyle = "rgba(255,230,150,0.8)"; g.fillRect(0, -h + 14, w, 5); g.restore();
      x += 46 + r() * 20; continue;
    }
    const w = isHero ? 46 + r() * 6 : 14 + r() * 22, h = isHero ? 168 : 105 + r() * 75, col = isHero ? hero[hi][1] : SPINE_COLS[Math.floor(r() * SPINE_COLS.length)];
    const y0 = 192 - h;
    g.fillStyle = col; g.fillRect(x, y0, w, h);
    // round-spine shading: dark sides, a soft highlight
    const gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, "rgba(0,0,0,0.35)"); gr.addColorStop(0.3, "rgba(255,255,255,0.18)"); gr.addColorStop(0.55, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,0.4)");
    g.fillStyle = gr; g.fillRect(x, y0, w, h);
    // bands / labels
    const band = r();
    g.fillStyle = band < 0.5 ? "rgba(240,200,100,0.9)" : "rgba(20,15,20,0.45)";
    g.fillRect(x + 1, y0 + 10, w - 2, 4); g.fillRect(x + 1, 192 - 18, w - 2, 4);
    if (!isHero) {
      if (r() < 0.5) { g.fillStyle = "rgba(255,248,230,0.85)"; g.fillRect(x + 3, y0 + h * 0.3, w - 6, Math.min(26, h * 0.18)); }
      g.fillStyle = "rgba(255,240,200,0.75)";
      for (let q = 0; q < 3; q++) g.fillRect(x + w / 2 - 1.5, y0 + h * (0.55 + q * 0.07), 3, h * 0.04);
    } else {
      g.save(); g.translate(x + w / 2, y0 + h / 2); g.rotate(-Math.PI / 2);
      fit(g, hero[hi][0], 0, 1, 30, h - 30, "#fff6dc"); g.restore();
      hi++;
    }
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, y0, w, h);
    x += w + (r() < 0.2 ? 2 : 0);
  }
  noise(g, 0, 0, 2048, 192, r, 2500, 0.03);
});
/** a library section / shelf sign: plaque text on painted wood */
export const signTex = (key: string, s: string, bg: string, fg: string, w = 1024, h = 256, font = SERIF) => ctex("knSign" + key, w, h, (g, r) => {
  g.fillStyle = bg; rrect(g, 0, 0, w, h, h * 0.12); g.fill();
  g.strokeStyle = "rgba(255,240,200,0.7)"; g.lineWidth = h * 0.035; rrect(g, h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14, h * 0.08); g.stroke();
  fit(g, s, w / 2, h * 0.53, h * 0.52, w - h * 0.4, fg, font);
  noise(g, 0, 0, w, h, r, 1500, 0.03);
});
/** the tent card on the reading table: SILENCE IS GOLDEN (+ a doodled "shh" face) */
export const tableCardTex = () => ctex("knTableCard", 512, 320, (g, r) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = "#c89a3a"; g.lineWidth = 10; g.strokeRect(14, 14, 484, 292);
  txt(g, "SILENCE", 256, 100, 78, "#2a2a3a", SERIF); txt(g, "IS", 256, 170, 40, "#7a5a2a", SERIF, "italic bold"); txt(g, "GOLDEN", 256, 238, 78, "#d8a020", SERIF);
  for (let i = 0; i < 6; i++) { g.fillStyle = "#e8c040"; star(g, 40 + r() * 432, 40 + r() * 240, 10, 4); g.fill(); }
  noise(g, 0, 0, 512, 320, r, 800, 0.03);
});
/** the READ! poster: a cartoon SKELETON reading in an armchair ("it's good for your bones!") */
export const readPosterTex = () => ctex("knRead", 768, 1088, (g, r) => {
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 768, 1088);
  for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(384, 560); const a = (i / 16) * Math.PI * 2; g.arc(384, 560, 900, a, a + Math.PI / 16); g.closePath(); g.fill(); }
  otxt(g, "READ!", 384, 140, 190, "#e8343c", INK, 16);
  // armchair
  g.lineWidth = 9; g.strokeStyle = INK; g.fillStyle = "#3a6ab0";
  rrect(g, 170, 520, 430, 380, 50); g.fill(); g.stroke();
  g.fillStyle = "#4a7ac8"; rrect(g, 130, 640, 110, 280, 40); g.fill(); g.stroke(); rrect(g, 530, 640, 110, 280, 40); g.fill(); g.stroke();
  g.fillStyle = "#2a4a8a"; rrect(g, 220, 760, 330, 120, 30); g.fill(); g.stroke();
  // skeleton (bone white)
  const B = "#fbf6e8";
  const bone = (x0: number, y0: number, x1: number, y1: number, w: number) => { g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = w + 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = B; g.lineWidth = w; g.stroke(); };
  bone(384, 520, 384, 760, 26);
  for (let i = 0; i < 4; i++) { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.ellipse(384, 580 + i * 36, 70 - i * 6, 14, 0, 0, Math.PI); g.stroke(); g.strokeStyle = B; g.lineWidth = 7; g.stroke(); }
  bone(330, 790, 250, 830, 22); bone(250, 830, 270, 960, 20); bone(440, 790, 520, 830, 22); bone(520, 830, 500, 960, 20); // legs crossed-ish
  bone(320, 560, 270, 690, 18); bone(270, 690, 330, 680, 16); bone(448, 560, 500, 690, 18); bone(500, 690, 440, 680, 16);
  // the book (held up)
  g.fillStyle = "#e8343c"; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(290, 600); g.lineTo(384, 625); g.lineTo(478, 600); g.lineTo(478, 700); g.lineTo(384, 725); g.lineTo(290, 700); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(384, 625); g.lineTo(384, 725); g.stroke();
  txt(g, "BONES", 337, 660, 22, "#fff6dc"); txt(g, "4 U", 431, 660, 26, "#fff6dc");
  // skull peeking over the book, reading glasses
  g.fillStyle = B; g.beginPath(); g.ellipse(384, 470, 78, 84, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(384 + s * 30, 470, 20, 24, 0, 0, 7); g.fill(); }
  g.strokeStyle = "#e8b23a"; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.arc(384 + s * 30, 472, 30, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(370, 470); g.lineTo(398, 470); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.moveTo(384, 500); g.lineTo(374, 520); g.lineTo(394, 520); g.closePath(); g.fill();
  g.fillStyle = "#fffaf0"; g.strokeStyle = INK; g.lineWidth = 6; rrect(g, 90, 985, 588, 70, 20); g.fill(); g.stroke();
  txt(g, "it's good for your bones!", 384, 1021, 42, "#2a2a6a", SANS, "italic bold");
  noise(g, 0, 0, 768, 1088, r, 4000, 0.03);
});
/** the school wall clock face (white, black numerals, red seconds hand drawn as geometry) */
export const schoolClockTex = () => ctex("knSchoolClock", 512, 512, (g) => {
  g.fillStyle = "#fffdf6"; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill();
  for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, r0 = k % 5 ? 228 : 210; g.strokeStyle = "#1a1a24"; g.lineWidth = k % 5 ? 4 : 10; g.beginPath(); g.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); g.lineTo(256 + Math.sin(a) * 244, 256 - Math.cos(a) * 244); g.stroke(); }
  for (let k = 1; k <= 12; k++) { const a = (k / 12) * Math.PI * 2; txt(g, String(k), 256 + Math.sin(a) * 172, 258 - Math.cos(a) * 172, 52, "#1a1a24"); }
});
/** a cartoon globe map (equirectangular): blue ocean, green/sand blobs */
export const globeTex = () => ctex("knGlobe", 1024, 512, (g, r) => {
  g.fillStyle = "#4aa8d8"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 9; i++) blot(g, r() * 1024, r() * 512, 60 + r() * 120, "120,200,240", 0.35, 1024, 512);
  const land = (cx: number, cy: number, s: number, col: string) => {
    g.fillStyle = col; g.strokeStyle = "#2a5a3a"; g.lineWidth = 4; g.beginPath();
    for (let k = 0; k <= 14; k++) { const a = (k / 14) * Math.PI * 2, rr = s * (0.7 + r() * 0.5); g.lineTo(cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr); }
    g.closePath(); g.fill(); g.stroke();
  };
  land(220, 170, 90, "#8ac86a"); land(270, 340, 70, "#9ad07a"); land(520, 160, 80, "#e8c870"); land(560, 300, 85, "#8ac86a"); land(760, 180, 120, "#9ad07a"); land(860, 360, 60, "#e8c870"); land(512, 480, 200, "#f4f8fc");
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 2; for (let y = 64; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  for (let x = 0; x < 1024; x += 85) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
});
/** the schoolyard seen through the arched windows (emissive): bright morning sky, a big tree, a fence, a swing */
export const libOutTex = () => ctex("knLibOut", 1024, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#8cc4f4"); gr.addColorStop(0.45, "#d4ecfb"); gr.addColorStop(0.6, "#fff0d0"); gr.addColorStop(1, "#fff0d0");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 7; i++) blot(g, r() * 1024, 80 + r() * 300, 70 + r() * 110, "255,255,255", 0.8, 1024, 1024);
  g.fillStyle = "#a8d888"; g.fillRect(0, 720, 1024, 304);
  g.fillStyle = "#7a5a3a"; g.fillRect(260, 430, 46, 320);
  for (const [x, y, s, c] of [[280, 380, 170, "#5aa64a"], [200, 330, 110, "#6ab85a"], [360, 320, 120, "#4a9a42"], [290, 260, 100, "#6ab85a"]] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  g.fillStyle = "#e8d4b0"; for (let x = 0; x < 1024; x += 50) { g.fillRect(x, 640, 34, 140); g.beginPath(); g.moveTo(x, 640); g.lineTo(x + 17, 620); g.lineTo(x + 34, 640); g.fill(); }
  g.fillStyle = "#d4bc94"; g.fillRect(0, 670, 1024, 12); g.fillRect(0, 740, 1024, 12);
  g.strokeStyle = "#e8343c"; g.lineWidth = 10; g.beginPath(); g.moveTo(640, 780); g.lineTo(720, 520); g.lineTo(800, 780); g.moveTo(720, 520); g.lineTo(900, 520); g.moveTo(820, 780); g.lineTo(900, 520); g.lineTo(980, 780); g.stroke();
  g.strokeStyle = "#5a5a5a"; g.lineWidth = 3; g.beginPath(); g.moveTo(790, 522); g.lineTo(790, 690); g.moveTo(830, 522); g.lineTo(830, 690); g.stroke();
  g.fillStyle = "#ffc23a"; g.fillRect(780, 688, 60, 12);
  for (let i = 0; i < 50; i++) { g.fillStyle = ["#ff6a8a", "#ffffff", "#ffd23a"][i % 3]; g.beginPath(); g.arc(r() * 1024, 800 + r() * 200, 5 + r() * 5, 0, 7); g.fill(); }
});
/** the SHHH! cardboard cutout on the librarian's desk: a speech bubble with a finger-on-lips face (alpha cut) */
export const shhhTex = () => ctex("knShhh", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = "#c89a62"; g.strokeStyle = INK; g.lineWidth = 12;
  g.beginPath(); g.ellipse(256, 210, 230, 170, 0, 0, 7); g.moveTo(150, 340); g.lineTo(110, 470); g.lineTo(240, 370); g.fill(); g.stroke();
  g.fillStyle = "#fffaf0"; g.beginPath(); g.ellipse(256, 210, 205, 148, 0, 0, 7); g.fill();
  otxt(g, "SHHH!", 256, 210, 130, "#e8343c", INK, 12);
});
/** a round rug under the reading table (blue + cream rings) */
export const libRugTex = () => ctex("knLibRug", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  const rings: [number, string][] = [[510, "#e8d8b0"], [470, "#2f5f9a"], [440, "#e8d8b0"], [410, "#3a72b0"], [300, "#f0e2c0"], [270, "#c8352f"], [250, "#f0e2c0"], [150, "#3a72b0"]];
  for (const [rr, c] of rings) { g.fillStyle = c; g.beginPath(); g.ellipse(512, 512, rr, rr, 0, 0, 7); g.fill(); }
  for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; g.fillStyle = "#e8b23a"; star(g, 512 + Math.cos(a) * 355, 512 + Math.sin(a) * 355, 22, 9, 5, a); g.fill(); }
  for (let i = 0; i < 16000; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.06)" : "rgba(255,240,210,0.07)"; g.fillRect(r() * 1024, r() * 1024, 1, 3); }
  g.globalCompositeOperation = "destination-in"; g.beginPath(); g.ellipse(512, 512, 510, 510, 0, 0, 7); g.fill(); g.globalCompositeOperation = "source-over";
});

// ======================================================================== STUDY
/** dark walnut floor */
export const studyBoardsTex = () => boards("knStudyBoards", 22, 45, 26, 12, "25,10,4", "255,205,150");
/** deep TEAL wallpaper with a damask STRIPE (0.6 m repeat, 512 px) */
export const tealDamaskTex = () => ctex("knTealDamask", 512, 512, (g, r) => {
  g.fillStyle = "#2c5a6c"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) blot(g, r() * 512, r() * 512, 50 + r() * 110, r() < 0.5 ? "70,120,140" : "20,50,64", 0.18, 512, 512);
  // stripes: a pale band + two pinstripes
  g.fillStyle = "rgba(120,160,175,0.3)"; g.fillRect(200, 0, 112, 512);
  g.fillStyle = "rgba(210,190,130,0.5)"; g.fillRect(188, 0, 5, 512); g.fillRect(319, 0, 5, 512);
  const motif = (cx: number, cy: number, s: number) => {
    g.fillStyle = "rgba(190,205,200,0.34)"; g.strokeStyle = "rgba(220,200,140,0.4)"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(cx, cy - 100 * s);
    g.bezierCurveTo(cx + 55 * s, cy - 60 * s, cx + 70 * s, cy - 8 * s, cx + 26 * s, cy + 18 * s); g.bezierCurveTo(cx + 60 * s, cy + 36 * s, cx + 44 * s, cy + 90 * s, cx, cy + 104 * s);
    g.bezierCurveTo(cx - 44 * s, cy + 90 * s, cx - 60 * s, cy + 36 * s, cx - 26 * s, cy + 18 * s); g.bezierCurveTo(cx - 70 * s, cy - 8 * s, cx - 55 * s, cy - 60 * s, cx, cy - 100 * s); g.fill(); g.stroke();
    g.fillStyle = "rgba(20,60,55,0.55)"; g.beginPath(); g.ellipse(cx, cy, 14 * s, 34 * s, 0, 0, 7); g.fill();
  };
  motif(256, 128, 0.85); motif(256, 384, 0.85); motif(64, 256, 0.7); motif(64 + 512, 256, 0.7); motif(448, 256, 0.7); motif(448 - 512, 256, 0.7);
  noise(g, 0, 0, 512, 512, r, 4000, 0.04);
});
/** cream striped wallpaper for the hallway seen through the doorway */
export const hallPaperTex = () => ctex("knHallPaper", 512, 512, (g, r) => {
  g.fillStyle = "#f4e6c8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(200,150,110,0.4)"; g.fillRect(i * 64 + 8, 0, 20, 512); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.03);
});
/** a worn PERSIAN rug (2:1): crimson field, navy border, a central medallion, fringe */
export const persianTex = () => ctex("knPersian", 2048, 1024, (g, r) => {
  g.fillStyle = "#8a1e22"; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "#1e2a52"; g.fillRect(40, 40, 1968, 944);
  g.fillStyle = "#e8c88a"; g.fillRect(70, 70, 1908, 884);
  g.fillStyle = "#9a2226"; g.fillRect(110, 110, 1828, 804);
  // border flowers
  for (let x = 120; x < 1940; x += 64) for (const y of [55, 969]) { g.fillStyle = "#e8b23a"; star(g, x, y, 14, 6, 6, 0); g.fill(); }
  for (let y = 120; y < 920; y += 64) for (const x of [55, 1993]) { g.fillStyle = "#e8b23a"; star(g, x, y, 14, 6, 6, 0); g.fill(); }
  // field lattice
  g.strokeStyle = "rgba(240,200,130,0.35)"; g.lineWidth = 4;
  for (let k = -10; k < 30; k++) { g.beginPath(); g.moveTo(110 + k * 90, 110); g.lineTo(110 + k * 90 + 804, 914); g.moveTo(110 + k * 90, 914); g.lineTo(110 + k * 90 + 804, 110); g.stroke(); }
  // medallion
  const cx = 1024, cy = 512;
  const dia = (s: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(cx - s * 1.7, cy); g.lineTo(cx, cy - s); g.lineTo(cx + s * 1.7, cy); g.lineTo(cx, cy + s); g.closePath(); g.fill(); };
  dia(330, "#1e2a52"); dia(280, "#e8c88a"); dia(230, "#b8302e"); dia(150, "#1e2a52"); dia(90, "#e8b23a");
  g.fillStyle = "#f4e4c0"; star(g, cx, cy, 50, 20, 8, 0); g.fill();
  for (const [x, y] of [[300, 260], [1748, 260], [300, 764], [1748, 764]]) { g.fillStyle = "#1e2a52"; g.beginPath(); g.ellipse(x, y, 120, 80, 0, 0, 7); g.fill(); g.fillStyle = "#e8b23a"; star(g, x, y, 40, 16, 8, 0); g.fill(); }
  // wear: a lighter worn patch where the chair rolls + fibres
  for (let i = 0; i < 30; i++) blot(g, 900 + r() * 260, 300 + r() * 420, 60 + r() * 120, "240,210,170", 0.08, 2048, 1024);
  for (let i = 0; i < 26000; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,225,190,0.06)"; g.fillRect(r() * 2048, r() * 1024, 1, 3 + r() * 3); }
});
/** the desk's leather top: green leather, gold tooled border (1.5 x 0.6 m) */
export const leatherTex = () => ctex("knLeather", 1024, 410, (g, r) => {
  g.fillStyle = "#2f5a3a"; g.fillRect(0, 0, 1024, 410);
  for (let i = 0; i < 50; i++) blot(g, r() * 1024, r() * 410, 40 + r() * 120, r() < 0.5 ? "70,120,80" : "15,40,22", 0.2, 1024, 410);
  g.strokeStyle = "#d8b048"; g.lineWidth = 5; g.strokeRect(22, 22, 980, 366);
  g.lineWidth = 2; g.strokeRect(34, 34, 956, 342);
  for (let x = 46; x < 980; x += 22) { g.fillStyle = "rgba(216,176,72,0.8)"; g.beginPath(); g.arc(x, 28, 3, 0, 7); g.arc(x, 382, 3, 0, 7); g.fill(); }
  noise(g, 0, 0, 1024, 410, r, 5000, 0.04);
});
/** the doctor's NOTEBOOK (open, two pages): the tally chart (the GAG): LEFT: rows of tallies, RIGHT: 0 */
export const tallyBookTex = () => ctex("knTallyBook", 1024, 704, (g, r) => {
  g.fillStyle = "#f8f0da"; g.fillRect(0, 0, 1024, 704);
  g.fillStyle = "rgba(150,120,80,0.35)"; g.fillRect(506, 0, 12, 704);
  g.strokeStyle = "rgba(90,130,200,0.35)"; g.lineWidth = 2; for (let y = 120; y < 690; y += 44) { g.beginPath(); g.moveTo(20, y); g.lineTo(1004, y); g.stroke(); }
  g.strokeStyle = "rgba(220,80,80,0.5)"; g.beginPath(); g.moveTo(80, 0); g.lineTo(80, 704); g.moveTo(590, 0); g.lineTo(590, 704); g.stroke();
  const pen = "#1e2a6a";
  txt(g, "LEFT", 290, 70, 64, pen, SERIF, "bold italic");
  g.strokeStyle = pen; g.lineCap = "round"; g.lineWidth = 6;
  const group = (x: number, y: number) => {
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x + i * 15 + (r() - 0.5) * 3, y); g.lineTo(x + i * 15 + (r() - 0.5) * 4, y + 34); g.stroke(); }
    g.beginPath(); g.moveTo(x - 6, y + 28); g.lineTo(x + 58, y + 4); g.stroke();
  };
  for (let row = 0; row < 12; row++) for (let c = 0; c < 5; c++) group(100 + c * 82, 132 + row * 44);
  txt(g, "RIGHT", 800, 70, 64, pen, SERIF, "bold italic");
  txt(g, "0", 800, 300, 190, pen, SERIF, "bold");
  g.strokeStyle = "#c8302a"; g.lineWidth = 7; g.beginPath(); g.ellipse(800, 300, 120, 140, 0.1, 0, 7); g.stroke();
  g.save(); g.translate(800, 520); g.rotate(-0.06); txt(g, "(still fine)", 0, 0, 44, "#c8302a", SANS, "italic bold"); g.restore();
  noise(g, 0, 0, 1024, 704, r, 2000, 0.03);
});
/** the framed photo of MOM (1940s, sepia): a bean lady with a neat wave, pearls, a stern "I told you so" look */
export const momPhotoTex = () => ctex("knMomPhoto", 512, 640, (g, r) => {
  g.fillStyle = "#f6eedc"; g.fillRect(0, 0, 512, 640);
  const X = 50, Y = 50, Wd = 412, Hd = 540;
  const gr = g.createRadialGradient(256, 280, 40, 256, 300, 360); gr.addColorStop(0, "#e8d0a8"); gr.addColorStop(1, "#9a7a52"); g.fillStyle = gr; g.fillRect(X, Y, Wd, Hd);
  g.save(); g.beginPath(); g.rect(X, Y, Wd, Hd); g.clip();
  g.lineWidth = 8; g.strokeStyle = "#3a2414";
  g.fillStyle = "#6a4a30"; g.beginPath(); g.ellipse(256, 560, 170, 150, 0, Math.PI, 0); g.fill(); g.stroke();
  g.fillStyle = "#f0dcc0"; g.beginPath(); g.ellipse(256, 300, 110, 128, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#5a3a22"; g.beginPath(); g.ellipse(256, 205, 120, 70, 0, Math.PI, 0); g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.arc(256 + s * 100, 230, 40, 0, 7); g.fill(); }
  g.fillStyle = "#3a2414"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 38, 300, 10, 8, 0, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.moveTo(256 + s * 60, 268 - (s > 0 ? 6 : 0)); g.lineTo(256 + s * 18, 276 + (s > 0 ? 0 : 0)); g.stroke(); }
  g.lineWidth = 6; g.beginPath(); g.moveTo(226, 362); g.lineTo(286, 358); g.stroke(); // a flat, unimpressed mouth
  g.fillStyle = "#fffaf0"; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(180 + k * 19, 440 + Math.sin((k / 8) * Math.PI) * 16, 9, 0, 7); g.fill(); }
  g.restore();
  g.strokeStyle = "rgba(120,90,60,0.5)"; g.lineWidth = 4; g.strokeRect(X, Y, Wd, Hd);
  g.save(); g.translate(330, 560); g.rotate(-0.08); txt(g, "love, Mom", 0, 0, 34, "#6a3a2a", SERIF, "italic"); g.restore();
  noise(g, 0, 0, 512, 640, r, 5000, 0.05);
});
/** the round study wall CLOCK face: cream enamel, black Arabic numerals, minute ticks (the portal landing) */
export const clockFaceTex = () => ctex("knClockFace", 2048, 2048, (g, r) => {
  const c = 1024;
  const gr = g.createRadialGradient(c, c, 100, c, c, 1024); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(0.8, "#f6ecd4"); gr.addColorStop(1, "#e8d8b4");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, 1020, 0, 7); g.fill();
  g.strokeStyle = "#1a1612"; g.lineWidth = 10; g.beginPath(); g.arc(c, c, 960, 0, 7); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.arc(c, c, 880, 0, 7); g.stroke();
  for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, big = k % 5 === 0; g.strokeStyle = "#1a1612"; g.lineWidth = big ? 22 : 8; g.beginPath(); g.moveTo(c + Math.sin(a) * (big ? 850 : 885), c - Math.cos(a) * (big ? 850 : 885)); g.lineTo(c + Math.sin(a) * 955, c - Math.cos(a) * 955); g.stroke(); }
  for (let k = 1; k <= 12; k++) { const a = (k / 12) * Math.PI * 2; txt(g, String(k), c + Math.sin(a) * 700, c + 12 - Math.cos(a) * 700, 230, "#1a1612", SERIF); }
  txt(g, "DR.'S OWN", c, c - 330, 64, "#7a5a3a", SERIF, "italic bold");
  g.strokeStyle = "rgba(120,90,50,0.25)"; g.lineWidth = 3; g.beginPath(); g.arc(c, c, 240, 0, 7); g.stroke();
  for (let i = 0; i < 40; i++) blot(g, r() * 2048, r() * 2048, 80 + r() * 200, "200,170,120", 0.05, 2048, 2048);
});
/** a hand ANATOMY chart ("THE HAND · fig. 3": the bones of the hand, the knuckles circled) */
export const handChartTex = () => ctex("knHandChart", 768, 1024, (g, r) => {
  g.fillStyle = "#f2e6c8"; g.fillRect(0, 0, 768, 1024);
  for (let i = 0; i < 30; i++) blot(g, r() * 768, r() * 1024, 60 + r() * 160, "190,150,90", 0.1, 768, 1024);
  txt(g, "THE HAND", 384, 80, 74, "#3a2410", SERIF);
  txt(g, "fig. 3: 27 bones, 14 knuckles", 384, 140, 30, "#6a4a2a", SERIF, "italic");
  const B = "#fbf6e8";
  const bone = (x0: number, y0: number, x1: number, y1: number, w: number) => { g.lineCap = "round"; g.strokeStyle = "#3a2410"; g.lineWidth = w + 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = B; g.lineWidth = w; g.stroke(); };
  const fingers: [number, number][] = [[-150, -0.38], [-60, -0.12], [20, 0], [100, 0.12], [170, 0.28]];
  const knuck: [number, number][] = [];
  fingers.forEach(([dx, a], i) => {
    if (i === 0) { bone(300, 760, 250, 620, 34); bone(250, 620, 200, 520, 28); bone(200, 520, 170, 440, 24); knuck.push([250, 620]); return; }
    const bx = 384 + dx * 0.6, by = 700, L = [190, 130, 95, 70];
    let x = bx, y = by;
    for (let k = 0; k < 4; k++) { const nx = x + Math.sin(a) * L[k], ny = y - Math.cos(a) * L[k]; bone(x, y, nx, ny, 30 - k * 4); if (k === 1) knuck.push([x, y]); x = nx; y = ny; }
  });
  g.fillStyle = B; g.strokeStyle = "#3a2410"; g.lineWidth = 8; rrect(g, 290, 690, 200, 150, 40); g.fill(); g.stroke();
  g.strokeStyle = "#c8302a"; g.lineWidth = 5; for (const [x, y] of knuck) { g.beginPath(); g.arc(x, y, 26, 0, 7); g.stroke(); }
  txt(g, "KNUCKLES", 600, 520, 32, "#c8302a", SERIF); g.strokeStyle = "#c8302a"; g.lineWidth = 3; g.beginPath(); g.moveTo(600, 540); g.lineTo(470, 580); g.stroke();
  txt(g, "(pop here)", 600, 562, 24, "#c8302a", SANS, "italic");
  g.strokeStyle = "rgba(90,60,30,0.6)"; g.lineWidth = 10; g.strokeRect(10, 10, 748, 1004);
  noise(g, 0, 0, 768, 1024, r, 5000, 0.035);
});
/** a framed diploma (generic, no names) */
export const diplomaTex = () => ctex("knDiploma", 768, 576, (g, r) => {
  g.fillStyle = "#fbf4e0"; g.fillRect(0, 0, 768, 576);
  g.strokeStyle = "#a88838"; g.lineWidth = 10; g.strokeRect(24, 24, 720, 528); g.lineWidth = 3; g.strokeRect(40, 40, 688, 496);
  txt(g, "DOCTOR OF MEDICINE", 384, 130, 50, "#2a2a3a", SERIF);
  txt(g, "Diploma", 384, 210, 74, "#3a2a1a", SERIF, "italic bold");
  g.strokeStyle = "rgba(40,40,60,0.5)"; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(150, 290 + k * 40); g.lineTo(618, 290 + k * 40); g.stroke(); }
  g.fillStyle = "#c8302a"; star(g, 600, 470, 52, 38, 16, 0); g.fill(); g.fillStyle = "#e8c050"; g.beginPath(); g.arc(600, 470, 30, 0, 7); g.fill();
  txt(g, "1931", 180, 470, 40, "#3a2a1a", SERIF, "italic bold");
  noise(g, 0, 0, 768, 576, r, 2000, 0.03);
});
/** the late low SUN outside the study window (emissive): amber-rose sky, a tree silhouette, rooftops */
export const studyOutTex = () => ctex("knStudyOut", 1024, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#7aa0c0"); gr.addColorStop(0.42, "#ffc890"); gr.addColorStop(0.6, "#ffb070"); gr.addColorStop(1, "#ffb070");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  const sg = g.createRadialGradient(560, 600, 10, 560, 600, 260); sg.addColorStop(0, "rgba(255,250,220,1)"); sg.addColorStop(0.25, "rgba(255,230,170,0.8)"); sg.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "#6a4a5a"; for (let i = 0; i < 8; i++) { const x = i * 140 + r() * 30, h = 80 + r() * 120; g.fillRect(x, 1024 - 280 - h, 110, h + 280); g.beginPath(); g.moveTo(x - 10, 1024 - 280 - h); g.lineTo(x + 55, 1024 - 330 - h); g.lineTo(x + 120, 1024 - 280 - h); g.fill(); }
  g.fillStyle = "#4a3048"; g.fillRect(150, 420, 30, 400); for (const [x, y, s] of [[165, 400, 120], [100, 360, 80], [230, 350, 90], [170, 300, 80]]) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
});
/** medical book titles for the study bookcases */
export const MED_TITLES: [string, string][] = [["ARTHRITIS?", "#8a1e22"], ["KNUCKLES: A HISTORY", "#1e3a6a"], ["THE HAND", "#2f5a3a"], ["BONES & YOU", "#6a3a1a"], ["POP! (vol. II)", "#3a2a5a"], ["JOINTS", "#7a5a1a"]];

// ======================================================================== STAGE
/** stage deck planks (dark, worn, gaffer spike marks: an X where the winner stands) */
/** (cam pass) a horizontally PERIODIC board layout (each row's planks fill exactly one 1024 period, drawn at x and
 *  x + 1024): the stage deck's u wrap (at world x 0, the centre of the stage shots) no longer shows a brightness seam */
const wrapRows = (g: CanvasRenderingContext2D, r: () => number, bw: number, n: number, hue: number, sat: number, lit: number, dark: string, light: string) => {
  for (let i = 0; i < n; i++) {
    const x0 = -r() * 500;
    let x = x0;
    while (x < x0 + 1024 - 1) {
      const L = Math.min(280 + r() * 540, x0 + 1024 - x), col = hsl(hue + r() * 9, sat + r() * 14, lit + r() * 10);
      const ln = Array.from({ length: 7 }, () => [0.08 + r() * 0.14, 1 + r() * 2, 4 + r() * (bw - 8), (r() - 0.5) * 10, (r() - 0.5) * 10, (r() - 0.5) * 6]);
      const knot = r() < 0.3 ? r() : -1;
      for (const dx of [0, 1024]) {
        const X = x + dx;
        g.fillStyle = col; g.fillRect(X, i * bw, L, bw);
        for (const [a, w, y, b1, b2, b3] of ln) {
          g.strokeStyle = `rgba(${dark},${a})`; g.lineWidth = w; const y0 = i * bw + y;
          g.beginPath(); g.moveTo(X, y0); g.bezierCurveTo(X + L * 0.3, y0 + b1, X + L * 0.7, y0 + b2, X + L, y0 + b3); g.stroke();
        }
        if (knot >= 0) { g.strokeStyle = `rgba(${dark},0.35)`; g.lineWidth = 2; g.beginPath(); g.ellipse(X + L * knot, i * bw + bw / 2, 15, 6, 0, 0, 7); g.stroke(); }
        g.fillStyle = `rgba(${dark},0.7)`; g.fillRect(X, i * bw, 2.5, bw);
        g.fillStyle = `rgba(${light},0.22)`; g.fillRect(X + 2.5, i * bw, 2, bw);
      }
      x += L;
    }
    g.fillStyle = `rgba(${dark},0.6)`; g.fillRect(0, i * bw, 1024, 2.5);
    g.fillStyle = `rgba(${light},0.18)`; g.fillRect(0, i * bw + 2.5, 1024, 1.5);
  }
  for (let i = 0; i < 36; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 200, light, 0.07, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.025);
};
export const stageBoardsTex = () => boards("knStageBoards", 24, 40, 34, 16, "30,14,6", "255,215,160", true);
/** the spike mark decal (transparent): a taped X */
export const spikeTex = () => ctex("knSpike", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(255,240,150,0.95)"; g.lineWidth = 34; g.lineCap = "butt";
  g.beginPath(); g.moveTo(40, 40); g.lineTo(216, 216); g.moveTo(216, 40); g.lineTo(40, 216); g.stroke();
});
/** red velvet: vertical sheen streaks (multiplied by vertex colour) */
export const velvetTex = () => ctex("knVelvet", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${0.03 + r() * 0.06})` : `rgba(255,255,255,${0.03 + r() * 0.05})`; g.fillRect(r() * 512, 0, 2 + r() * 10, 512); }
  noise(g, 0, 0, 512, 512, r, 6000, 0.04);
});
/** "THE IG NOBEL PRIZES" banner: hand-painted on cream canvas, stars + bunting stripes (generic lettering) */
export const igBannerTex = () => ctex("knIgBanner", 2048, 512, (g, r) => {
  g.fillStyle = "#fbf0d4"; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 40; i++) blot(g, r() * 2048, r() * 512, 60 + r() * 120, "230,200,150", 0.12, 2048, 512);
  g.strokeStyle = "#c8302a"; g.lineWidth = 16; g.strokeRect(22, 22, 2004, 468);
  g.strokeStyle = "#e8b23a"; g.lineWidth = 6; g.strokeRect(46, 46, 1956, 420);
  txt(g, "THE", 1024, 120, 70, "#1e2a5a", SERIF, "italic bold");
  g.save(); g.translate(1024, 290); g.rotate(-0.015);
  otxt(g, "IG NOBEL PRIZES", 0, 0, 168, "#e8343c", "#1e1a2a", 13); g.restore(); // (cam pass) 200 -> 168: the corner stars covered the I and the S
  txt(g, "~ for science that made us GIGGLE ~", 1024, 425, 46, "#1e2a5a", SERIF, "italic bold");
  for (const x of [140, 1908]) { g.fillStyle = "#e8b23a"; star(g, x, 256, 90, 38); g.fill(); g.strokeStyle = "#1e1a2a"; g.lineWidth = 6; g.stroke(); }
  noise(g, 0, 0, 2048, 512, r, 8000, 0.04);
});
/** the podium front: a laurel wreath round a knuckle-y "IG" crest (generic) */
export const podiumTex = () => ctex("knPodium", 512, 640, (g, r) => {
  g.fillStyle = "#6a3a1c"; g.fillRect(0, 0, 512, 640);
  for (let k = 0; k < 24; k++) { g.strokeStyle = `rgba(30,12,4,${0.1 + r() * 0.15})`; g.lineWidth = 2; const x = r() * 512; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 10, 200, x - 10, 420, x + 4, 640); g.stroke(); }
  g.strokeStyle = "#e8c060"; g.lineWidth = 8; g.strokeRect(30, 30, 452, 580);
  const cx = 256, cy = 300;
  for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const a = Math.PI / 2 + s * (0.35 + k * 0.28); g.fillStyle = k % 2 ? "#e8c060" : "#d4a840"; g.beginPath(); g.ellipse(cx + Math.cos(a) * 150, cy + Math.sin(a) * 150, 34, 15, a + s * 1.2, 0, 7); g.fill(); }
  g.fillStyle = "#fbf0d4"; g.beginPath(); g.arc(cx, cy, 110, 0, 7); g.fill(); g.strokeStyle = "#e8c060"; g.lineWidth = 8; g.stroke();
  otxt(g, "IG", cx, cy + 6, 120, "#c8302a", "#3a1e0c", 8);
  txt(g, "EST. 1991", cx, 540, 40, "#e8c060", SERIF);
});
/** the AUDIENCE: cardboard cut-outs seen from BEHIND (backs of bean heads, shoulders, raised hands, a paper airplane),
 *  8 cells (256 x 512 each) in one atlas; alpha cut */
export const AUD_N = 8;
export const audienceTex = () => ctex("knAudience", 2048, 512, (g, r) => {
  g.clearRect(0, 0, 2048, 512);
  const HAIR = ["#3a2418", "#a8582a", "#e8c050", "#1a1a1a", "#c8c8c8", "#6a3a1a", "#d8784a", "#2a2a4a"];
  const TOP = ["#3a6ab0", "#c8352f", "#3a8a4a", "#e8b23a", "#7a3a9a", "#2a8a8a", "#e86a8a", "#4a4a6a"];
  for (let i = 0; i < AUD_N; i++) {
    const ox = i * 256 + 128, sc = 0.9 + r() * 0.15;
    g.save(); g.translate(ox, 0); g.scale(sc, sc); g.translate(0, (1 - sc) * 512 / sc);
    g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = "round";
    // raised arms (some)
    const arms = i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 0;
    for (let s = 0; s < arms; s++) {
      const sx = s === 0 ? 1 : -1;
      g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = "round"; g.beginPath(); g.moveTo(sx * 70, 330); g.lineTo(sx * 105, 150); g.stroke();
      g.strokeStyle = TOP[i]; g.lineWidth = 22; g.stroke();
      g.fillStyle = "#f0c8a0"; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(sx * 108, 128, 24, 30, 0, 0, 7); g.fill(); g.stroke();
      if (i === 3 && s === 0) { // a paper airplane in hand
        g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(sx * 108 - 50, 100); g.lineTo(sx * 108 + 70, 70); g.lineTo(sx * 108 - 20, 125); g.closePath(); g.fill(); g.stroke();
      }
    }
    // shoulders / body (back)
    g.fillStyle = TOP[i]; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(-110, 512); g.lineTo(-100, 380); g.quadraticCurveTo(-90, 320, 0, 315); g.quadraticCurveTo(90, 320, 100, 380); g.lineTo(110, 512); g.closePath(); g.fill(); g.stroke();
    // head (back): skin ears + hair cap
    g.fillStyle = "#f0c8a0"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 62, 250, 14, 22, 0, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = HAIR[i]; g.beginPath(); g.ellipse(0, 235, 64, 80, 0, 0, 7); g.fill(); g.stroke();
    if (i === 2) { g.fillStyle = HAIR[i]; g.beginPath(); g.arc(0, 150, 32, 0, 7); g.fill(); g.stroke(); } // a bun
    if (i === 5) { g.fillStyle = "#2a2a3a"; g.beginPath(); g.ellipse(0, 170, 80, 16, 0, 0, 7); g.fill(); g.stroke(); g.fillRect(-46, 100, 92, 70); g.strokeRect(-46, 100, 92, 70); } // a top hat
    if (i === 6) { for (const s of [-1, 1]) { g.fillStyle = HAIR[i]; g.beginPath(); g.ellipse(s * 70, 270, 20, 46, s * 0.3, 0, 7); g.fill(); g.stroke(); } } // pigtails
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-30 + k * 20, 175); g.quadraticCurveTo(-20 + k * 18, 240, -25 + k * 18, 300); g.stroke(); }
    g.restore();
  }
});
/** the EXIT sign (emissive) */
export const exitTex = () => ctex("knExit", 256, 128, (g) => {
  g.fillStyle = "#0a3a1a"; g.fillRect(0, 0, 256, 128);
  txt(g, "EXIT", 128, 66, 84, "#7aff9a");
});
