// OWNER: props/fx agent. Painted Canvas2D textures for the 3D props (props.ts): the gauge face, the "IT'S A BUBBLE!"
// banner, the CLOSED sign board, the kitchen-timer face (2048: it is the portal, crisp from 0.28 m), the calendar page
// (ONE canvas, redrawn by props.ts when the year changes), the two x-ray films, brass plates, the glass streak.
// Generic designs only: no real logos.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const INK = "#241726";
const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
const SERIF = "Georgia, 'DejaVu Serif', 'Liberation Serif', serif";
type G = CanvasRenderingContext2D;
const txt = (g: G, s: string, x: number, y: number, size: number, fill: string, font = FONT, stroke = 0, sc = INK, maxW?: number) => {
  g.save(); g.font = `900 ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = sc; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
/** point at clock angle a (0 = up, + = clockwise) radius r round (cx, cy) */
const pol = (cx: number, cy: number, a: number, r: number): [number, number] => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];

/** the brass PRESSURE gauge face (512): cream, a LOW (blue) and a HIGH (red) arc band, ticks, "PRESSURE" */
export const gaugeTex = () => ctex("kn_gauge2", 512, 512, (g) => {
  const C = 256;
  const bg = g.createRadialGradient(C - 60, C - 70, 20, C, C, 256); bg.addColorStop(0, "#fffaf0"); bg.addColorStop(1, "#e8dcc0");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  const band = (a0: number, a1: number, col: string) => { g.strokeStyle = col; g.lineWidth = 34; g.beginPath(); g.arc(C, C, 196, a0 - Math.PI / 2, a1 - Math.PI / 2); g.stroke(); };
  band(-2.35, -1.7, "#4aa8ff"); band(-1.7, 0.55, "#f4ecd8"); band(0.55, 1.25, "#ff4a4a");
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(C, C, 214, -2.35 - Math.PI / 2, 1.25 - Math.PI / 2); g.stroke();
  for (let i = 0; i <= 18; i++) {
    const a = -2.35 + (3.6 * i) / 18, [x0, y0] = pol(C, C, a, 214), [x1, y1] = pol(C, C, a, i % 3 ? 190 : 172);
    g.strokeStyle = INK; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }
  const [lx, ly] = pol(C, C, -2.05, 128), [hx, hy] = pol(C, C, 0.9, 128);
  txt(g, "LOW", lx, ly, 40, "#1a6ac8"); txt(g, "HIGH", hx, hy, 40, "#d8202a");
  txt(g, "PRESSURE", C, C + 92, 42, INK, FONT, 0, INK, 300);
  txt(g, "JOINT SPA CO.", C, C + 136, 22, "#6a5a4a", SERIF, 0, INK, 260);
  g.lineWidth = 12; g.strokeStyle = INK; g.beginPath(); g.arc(C, C, 250, 0, Math.PI * 2); g.stroke();
});

/** the birth BANNER cloth (1536 x 384, alpha-cut scalloped hem): pale blue, rainbow bunting along the top, "IT'S A
 *  BUBBLE!" in fat white-pink letters, little bubbles + stars */
export const bannerTex = () => ctex("kn_banner2", 1536, 384, (g) => {
  g.clearRect(0, 0, 1536, 384);
  // cloth with a scalloped bottom edge
  g.beginPath(); g.moveTo(0, 0); g.lineTo(1536, 0); g.lineTo(1536, 330);
  for (let i = 12; i > 0; i--) { const x1 = (i - 1) * 128, xm = x1 + 64; g.quadraticCurveTo(xm, 400, x1, 330); }
  g.closePath();
  const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, "#dff4ff"); gr.addColorStop(1, "#a8dcf8");
  g.fillStyle = gr; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  // polka dots
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc((i * 211) % 1536, 90 + ((i * 97) % 220), 10, 0, Math.PI * 2); g.fill(); }
  // bunting
  const cols = ["#ff5a7a", "#ffd23a", "#5ad0ff", "#7ae07a", "#c08aff"];
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 14); for (let i = 0; i <= 24; i++) g.lineTo(i * 64, 14 + 10 * Math.sin((i / 24) * Math.PI)); g.stroke();
  for (let i = 0; i < 24; i++) { const x = i * 64 + 6, y = 16 + 10 * Math.sin(((i + 0.5) / 24) * Math.PI); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 52, y); g.lineTo(x + 26, y + 54); g.closePath(); g.fillStyle = cols[i % 5]; g.fill(); g.lineWidth = 5; g.stroke(); }
  // lettering
  const lg = g.createLinearGradient(0, 120, 0, 290); lg.addColorStop(0, "#ffffff"); lg.addColorStop(1, "#ffb0d0");
  g.save(); g.font = `900 150px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 46; g.strokeStyle = "#ffffff"; g.strokeText("IT'S A BUBBLE!", 768, 210, 1300);
  g.lineWidth = 26; g.strokeStyle = INK; g.strokeText("IT'S A BUBBLE!", 768, 210, 1300);
  g.fillStyle = lg; g.fillText("IT'S A BUBBLE!", 768, 210, 1300); g.restore();
  // bubbles + stars in the corners
  for (const [x, y, r] of [[80, 180, 40], [140, 280, 22], [1450, 170, 44], [1390, 285, 24]] as const) {
    g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, Math.PI * 2); g.fill();
  }
});

/** the CLOSED sign board (1024 x 480): warm planks, nails, brush-lettered "CLOSED" + "BACK IN 20 MIN" */
export const signTex = () => ctex("kn_sign2", 1024, 480, (g, r) => {
  g.fillStyle = "#d8a060"; g.fillRect(0, 0, 1024, 480);
  for (let p = 0; p < 3; p++) {
    const y0 = p * 160; g.fillStyle = p % 2 ? "#cf9656" : "#dcaa6a"; g.fillRect(0, y0, 1024, 160);
    for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(120,70,30,${0.15 + 0.2 * r()})`; g.lineWidth = 2 + 3 * r(); g.beginPath(); const y = y0 + 10 + r() * 140; g.moveTo(0, y); g.bezierCurveTo(300, y + (r() - 0.5) * 20, 700, y + (r() - 0.5) * 20, 1024, y + (r() - 0.5) * 12); g.stroke(); }
    g.strokeStyle = "rgba(70,40,20,0.8)"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, y0); g.lineTo(1024, y0); g.stroke();
  }
  for (const [x, y] of [[40, 40], [984, 40], [40, 440], [984, 440]]) { g.fillStyle = "#8a8a9a"; g.beginPath(); g.arc(x, y, 12, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.lineWidth = 16; g.strokeStyle = INK; g.strokeRect(8, 8, 1008, 464);
  // CLOSED (red, slightly tilted, hand-painted drips)
  g.save(); g.translate(512, 170); g.rotate(-0.03);
  txt(g, "CLOSED", 0, 0, 190, "#e8243a", FONT, 22, "#fff4e0", 900);
  g.fillStyle = "#e8243a"; for (const x of [-260, 40, 300]) { g.beginPath(); g.ellipse(x, 92, 7, 22, 0, 0, Math.PI * 2); g.fill(); }
  g.restore();
  txt(g, "BACK IN 20 MIN", 512, 378, 92, INK, FONT, 0, INK, 900);
});

/** the kitchen-TIMER face (2048): cream dial, minute ticks + 0..55 numbers round the rim, a little "MINUTES" and a
 *  painted tomato leaf; crisp enough for the portal push (the hand + hub are 3D) */
export const timerTex = () => ctex("kn_timer2", 2048, 2048, (g) => {
  const C = 1024;
  const bg = g.createRadialGradient(C - 280, C - 320, 60, C, C, 1024); bg.addColorStop(0, "#fffdf6"); bg.addColorStop(1, "#efe2c4");
  g.fillStyle = bg; g.fillRect(0, 0, 2048, 2048);
  g.strokeStyle = "#e8243a"; g.lineWidth = 56; g.beginPath(); g.arc(C, C, 960, 0, Math.PI * 2); g.stroke();
  for (let m = 0; m < 60; m++) {
    const a = (m / 60) * Math.PI * 2, big = m % 5 === 0, [x0, y0] = pol(C, C, a, 900), [x1, y1] = pol(C, C, a, big ? 770 : 830);
    g.strokeStyle = INK; g.lineWidth = big ? 26 : 12; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    if (big) { const [tx, ty] = pol(C, C, a, 650); txt(g, String(m), tx, ty, m === 0 ? 170 : 150, m === 20 ? "#e8243a" : INK); }
  }
  // the 0..20 wind zone (a soft red arc)
  g.strokeStyle = "rgba(232,36,58,0.22)"; g.lineWidth = 70; g.beginPath(); g.arc(C, C, 865, -Math.PI / 2, -Math.PI / 2 + (20 / 60) * Math.PI * 2); g.stroke();
  txt(g, "MINUTES", C, C + 330, 92, "#6a5a4a", SERIF);
  // a little leaf doodle at the hub (the hub cap sits on top)
  g.fillStyle = "#4ab04a"; g.strokeStyle = INK; g.lineWidth = 12;
  for (let i = 0; i < 5; i++) { g.save(); g.translate(C, C); g.rotate((i / 5) * Math.PI * 2); g.beginPath(); g.ellipse(0, -150, 46, 110, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.arc(C, C, 1010, 0, Math.PI * 2); g.stroke();
});

/** the tear-off calendar page (draw into the shared canvas; 512 x 704) */
export const drawCalendar = (g: G, year: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, 704); bg.addColorStop(0, "#fffaf0"); bg.addColorStop(1, "#f2e6cc");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 704);
  // perforation + spiral holes
  g.fillStyle = "#c8b89a"; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(24 + i * 31, 30, 6, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = "rgba(36,23,38,0.25)"; g.setLineDash([10, 8]); g.lineWidth = 3; g.beginPath(); g.moveTo(10, 52); g.lineTo(502, 52); g.stroke(); g.setLineDash([]);
  txt(g, "THE YEAR", 256, 120, 46, "#6a5a4a", FONT, 0, INK, 420);
  txt(g, String(year), 256, 330, 196, "#d8302a", SERIF, 0, INK, 470);
  g.strokeStyle = "#d8302a"; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 450); g.lineTo(442, 450); g.stroke();
  txt(g, "365 DAYS OF CRACKING", 256, 500, 30, "#4a3a2a", SERIF, 0, INK, 440);
  // a tiny left-hand doodle with a happy face + "pop!"
  g.fillStyle = "#ffe2c2"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.ellipse(230, 610, 60, 44, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(190 + i * 26, 554, 11, 26, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(214, 604, 5, 0, Math.PI * 2); g.arc(246, 604, 5, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(230, 618, 14, 0.2, Math.PI - 0.2); g.stroke();
  txt(g, "pop!", 360, 580, 44, "#2a9aff", FONT, 8, "#ffffff");
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 504, 696);
};

/** an x-ray FILM (512 x 532): blue-black, the white bones of a hand with clean round joint gaps, an L / R marker */
export const filmTex = (right: boolean) => ctex(right ? "kn_filmR" : "kn_filmL", 512, 532, (g) => {
  const bg = g.createRadialGradient(256, 300, 30, 256, 266, 380); bg.addColorStop(0, "#26405e"); bg.addColorStop(1, "#08101c");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 532);
  g.save(); if (right) { g.translate(512, 0); g.scale(-1, 1); }
  // flesh ghost
  g.fillStyle = "rgba(150,200,255,0.16)";
  g.beginPath(); g.ellipse(250, 380, 150, 140, 0, 0, Math.PI * 2); g.fill();
  const fingers: [number, number, number][] = [[150, 0.38, 0.8], [205, 0.12, 1.0], [262, -0.02, 1.06], [318, -0.16, 0.98]];
  const boneSeg = (x0: number, y0: number, a: number, len: number, w: number) => {
    const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len;
    g.strokeStyle = "rgba(150,200,255,0.18)"; g.lineWidth = w * 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = "#eef7ff"; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = "rgba(180,215,255,0.9)"; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(x0 + 2, y0); g.lineTo(x1 + 2, y1); g.stroke();
    return [x1, y1] as [number, number];
  };
  // wrist carpals
  for (const [x, y, rx] of [[200, 470, 26], [250, 478, 24], [300, 470, 26], [226, 440, 20], [276, 440, 22]] as const) { g.fillStyle = "#e4f0ff"; g.beginPath(); g.ellipse(x, y, rx, 18, 0, 0, Math.PI * 2); g.fill(); }
  // fingers: metacarpal + 3 phalanges, each with a clean gap (the healthy joints)
  for (const [x, a, k] of fingers) {
    let p = boneSeg(x + (250 - x) * 0.3, 420, a * 0.6, 110 * k, 22);
    for (const [len, w] of [[70, 18], [48, 15], [34, 13]] as const) { p = [p[0] + Math.sin(a) * 9, p[1] - Math.cos(a) * 9]; p = boneSeg(p[0], p[1], a, len * k, w); }
  }
  // thumb
  let p = boneSeg(330, 430, 0.9, 80, 22); for (const [len, w] of [[58, 17], [40, 14]] as const) { p = [p[0] + Math.sin(0.75) * 9, p[1] - Math.cos(0.75) * 9]; p = boneSeg(p[0], p[1], 0.75, len, w); }
  g.restore();
  // marker + tab
  g.fillStyle = "#ffffff"; g.fillRect(24, 24, 66, 70); g.fillStyle = "#08101c"; g.font = `900 60px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(right ? "R" : "L", 57, 62);
  g.fillStyle = "rgba(220,235,255,0.8)"; g.font = `700 24px ${SERIF}`; g.textAlign = "right"; g.fillText("1998", 488, 504);
  g.strokeStyle = "rgba(200,225,255,0.5)"; g.lineWidth = 6; g.strokeRect(3, 3, 506, 526);
});

/** an engraved brass plate (512 x 128) */
export const plateTex = (key: string, text: string, size = 58) => ctex(key, 512, 128, (g) => {
  const gr = g.createLinearGradient(0, 0, 512, 128); gr.addColorStop(0, "#f4d47a"); gr.addColorStop(0.5, "#d4a640"); gr.addColorStop(1, "#a8782a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
  g.lineWidth = 10; g.strokeStyle = "#6a4810"; g.strokeRect(5, 5, 502, 118);
  g.font = `900 ${size}px ${SERIF}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "rgba(255,240,190,0.85)"; g.fillText(text, 258, 68, 470); g.fillStyle = "#3a2408"; g.fillText(text, 256, 65, 470);
});

/** diagonal glass reflection streaks (256 x 256, additive) */
export const streakTex = () => ctex("kn_streak", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[70, 34, 0.35], [118, 12, 0.5], [190, 20, 0.22]] as const) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, -10); g.lineTo(x - 80, 266); g.stroke(); }
});

/** set a CanvasTexture up for a crisp sRGB map */
export const srgb = (t: THREE.Texture) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
