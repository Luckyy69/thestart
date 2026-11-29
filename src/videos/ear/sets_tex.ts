// OWNER: sets agent ("Secret Tunnel"). Hand-painted canvas textures for the airliner CABIN and the 1704 BOLOGNA room.
// All <= 2048, cached by key (bridge/paint ctex). v 0 = top of the canvas = top of the plane.
import { ctex } from "../bridge/paint";
import { G, otxt, noise, blot, rrect, star } from "./sets_kit";

const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', Georgia, serif";
const INK = "#1e1a24";
const txt = (g: G, s: string, x: number, y: number, px: number, col: string, font = SANS, weight = "bold", align: CanvasTextAlign = "center") => {
  g.font = `${weight} ${Math.round(px)}px ${font}`; g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y);
};
const fit = (g: G, s: string, x: number, y: number, px: number, w: number, col: string, font = SANS, weight = "bold") => {
  g.font = `${weight} ${Math.round(px)}px ${font}`;
  const m = g.measureText(s).width, k = m > w ? w / m : 1;
  txt(g, s, x, y, px * k, col, font, weight);
};
const hsl = (h: number, s: number, l: number) => `hsl(${h},${s}%,${l}%)`;

// ======================================================================== CABIN
/** cabin carpet: slate blue with a small woven diamond pattern (1 m tile, multiplied by the vertex colour) */
export const carpetTex = () => ctex("earCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) blot(g, r() * 512, r() * 512, 40 + r() * 100, r() < 0.5 ? "200,200,220" : "255,255,255", 0.25, 512, 512);
  for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) {
    const ox = (y / 64) % 2 ? 32 : 0;
    g.fillStyle = "rgba(40,50,110,0.28)"; g.beginPath(); g.moveTo(x + ox + 32, y + 18); g.lineTo(x + ox + 46, y + 32); g.lineTo(x + ox + 32, y + 46); g.lineTo(x + ox + 18, y + 32); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,210,120,0.35)"; g.beginPath(); g.arc(x + ox + 32, y + 32, 4, 0, 7); g.fill();
  }
  for (let i = 0; i < 22000; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)"; g.fillRect(r() * 512, r() * 512, 1, 2); }
});
/** seat fabric: deep blue with tiny cream clouds + a twill weave (0.5 m tile) */
export const fabricTex = () => ctex("earFabric", 512, 512, (g, r) => {
  g.fillStyle = "#2c48a8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) blot(g, r() * 512, r() * 512, 40 + r() * 90, r() < 0.5 ? "60,90,190" : "20,30,90", 0.25, 512, 512);
  for (let k = -512; k < 512; k += 6) { g.strokeStyle = "rgba(255,255,255,0.05)"; g.lineWidth = 2; g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 512, 512); g.stroke(); }
  const cloud = (x: number, y: number, s: number) => {
    g.fillStyle = "rgba(240,236,220,0.55)";
    for (const [dx, dy, rr] of [[-1, 0.2, 0.55], [0, -0.2, 0.75], [1, 0.15, 0.6], [0.4, 0.35, 0.5], [-0.5, 0.4, 0.45]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, rr * s, 0, 7); g.fill(); }
  };
  for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) { cloud(x + ((y / 128) % 2 ? 64 : 0) + 32, y + 40, 9); g.fillStyle = "rgba(255,200,80,0.6)"; g.beginPath(); g.arc(x + ((y / 128) % 2 ? 0 : 64) + 32, y + 100, 3.5, 0, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 8000, 0.05);
});
/** the white HEADREST cover with a little bean-wing logo "BEAN AIR" (one cover per texture) */
export const headrestTex = () => ctex("earHeadrest", 512, 320, (g, r) => {
  g.fillStyle = "#fbf8f0"; g.fillRect(0, 0, 512, 320);
  for (let i = 0; i < 12; i++) blot(g, r() * 512, r() * 320, 60 + r() * 80, "220,222,232", 0.3, 512, 320);
  g.fillStyle = "#e8b23a"; g.beginPath(); g.ellipse(170, 170, 34, 46, 0.5, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#3a6ad8"; g.beginPath(); g.moveTo(185, 150); g.quadraticCurveTo(230, 110, 262, 128); g.quadraticCurveTo(230, 150, 200, 172); g.closePath(); g.fill(); g.stroke();
  txt(g, "BEAN", 345, 150, 54, "#2c48a8"); txt(g, "AIR", 345, 205, 46, "#e8a020");
  g.fillStyle = "rgba(180,180,200,0.4)"; g.fillRect(0, 306, 512, 14);
  noise(g, 0, 0, 512, 320, r, 2500, 0.025);
});
/** cream cabin plastic (walls, bins, ceiling): a soft speckle (1 m tile, multiplied by the vertex colour) */
export const plasticTex = () => ctex("earPlastic", 512, 512, (g, r) => {
  g.fillStyle = "#f6f6f6"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 50; i++) blot(g, r() * 512, r() * 512, 40 + r() * 120, r() < 0.5 ? "255,255,255" : "222,220,230", 0.25, 512, 512);
  for (let i = 0; i < 7000; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.05)"; g.fillRect(r() * 512, r() * 512, 1.5, 1.5); }
});
/** the passenger service strip under the bins, ONE row (0.85 m along z = u, 0.58 m across = v): two reading lights,
 *  air gaspers, a call button, the little seat-belt / no-phones icons */
export const psuTex = () => ctex("earPsu", 1024, 704, (g, r) => {
  g.fillStyle = "#e8e4dc"; g.fillRect(0, 0, 1024, 704);
  g.fillStyle = "#d4cfc4"; g.fillRect(0, 0, 1024, 30); g.fillRect(0, 674, 1024, 30);
  g.fillStyle = "#c8c2b6"; rrect(g, 120, 230, 780, 250, 40); g.fill();
  for (const [x, y] of [[230, 330], [400, 330]]) { // gaspers (round nozzles)
    g.fillStyle = "#9a968e"; g.beginPath(); g.arc(x, y, 52, 0, 7); g.fill(); g.fillStyle = "#3a3a40"; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 44, 3.6, 5.2); g.stroke();
  }
  for (const x of [560, 680]) { g.fillStyle = "#fff8e0"; g.beginPath(); g.arc(x, 330, 40, 0, 7); g.fill(); g.strokeStyle = "#8a8478"; g.lineWidth = 8; g.stroke(); }
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.arc(800, 330, 34, 0, 7); g.fill(); g.strokeStyle = "#5a3a1a"; g.lineWidth = 5; g.stroke(); // call button
  g.fillStyle = "#fff"; g.beginPath(); g.arc(800, 316, 9, 0, 7); g.fill(); g.fillRect(793, 326, 14, 22);
  g.fillStyle = "#3a3a44"; rrect(g, 330, 470, 360, 90, 16); g.fill(); // icon panel
  txt(g, "✈  ⚠", 510, 517, 50, "#7a7a80");
  for (let x = 40; x < 1024; x += 60) { g.fillStyle = "rgba(60,60,70,0.25)"; g.fillRect(x, 600, 36, 8); }
  noise(g, 0, 0, 1024, 704, r, 4000, 0.025);
});
/** the lit FASTEN SEAT BELT sign (emissive: dark glass, warm amber icon + lettering) */
export const beltSignTex = () => ctex("earBeltSign", 1024, 256, (g) => {
  g.fillStyle = "#1a1c24"; rrect(g, 0, 0, 1024, 256, 40); g.fill();
  g.strokeStyle = "#4a4c58"; g.lineWidth = 10; rrect(g, 8, 8, 1008, 240, 34); g.stroke();
  // a seated figure with a belt
  g.fillStyle = "#ffd27a"; g.beginPath(); g.arc(150, 78, 26, 0, 7); g.fill();
  g.fillRect(124, 110, 52, 70); g.fillRect(124, 166, 96, 26); g.fillRect(196, 166, 24, 56);
  g.fillStyle = "#1a1c24"; g.fillRect(110, 146, 124, 12); g.fillStyle = "#ffd27a"; g.fillRect(162, 140, 22, 24);
  txt(g, "FASTEN", 590, 88, 92, "#ffd27a"); txt(g, "SEAT BELT", 590, 182, 92, "#ffd27a");
});
/** "SKY HIGH" in-flight magazine cover */
export const magazineTex = () => ctex("earMagazine", 512, 704, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 704); gr.addColorStop(0, "#5ab8f0"); gr.addColorStop(0.62, "#ffd8a0"); gr.addColorStop(1, "#ff9a6a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 704);
  for (let i = 0; i < 6; i++) blot(g, 60 + r() * 400, 420 + r() * 200, 70 + r() * 60, "255,255,255", 0.85, 512, 704);
  g.fillStyle = "#fff6e0"; g.beginPath(); g.arc(360, 360, 70, 0, 7); g.fill();
  otxt(g, "SKY", 256, 110, 130, "#ffffff", "#1e3a8a", 14); otxt(g, "HIGH", 256, 225, 120, "#ffd23a", "#1e3a8a", 14);
  g.save(); g.translate(130, 330); g.rotate(-0.25); g.fillStyle = "#fff"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.ellipse(0, 0, 70, 16, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-10, -4); g.lineTo(-40, -60); g.lineTo(-20, -60); g.lineTo(20, -4); g.fill(); g.stroke(); g.restore();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.fillRect(30, 620, 452, 56); txt(g, "10 SNACKS THAT FLY", 256, 648, 36, "#c8302a");
  noise(g, 0, 0, 512, 704, r, 1500, 0.02);
});
/** the round "I <3 CLOUDS" sticker on a bin door (alpha) */
export const stickerTex = () => ctex("earSticker", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.fillStyle = "#6ac0f0"; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill();
  txt(g, "I", 70, 92, 60, "#ffffff"); g.fillStyle = "#e8343c";
  g.beginPath(); g.moveTo(150, 120); g.bezierCurveTo(110, 90, 120, 50, 150, 70); g.bezierCurveTo(180, 50, 190, 90, 150, 120); g.fill();
  g.fillStyle = "#ffffff"; for (const [dx, dy, rr] of [[-40, 0, 30], [0, -16, 38], [40, 0, 30]]) { g.beginPath(); g.arc(128 + dx, 178 + dy, rr, 0, 7); g.fill(); }
  g.fillRect(88, 178, 80, 30);
});
/** the OUTSIDE VIEW through the oval windows (emissive): a sky gradient, a low sun haze, a SEA OF CLOUDS below the
 *  horizon (horizontally tileable; v 0.5 = the horizon). dusk = the sunset version (pinker, deeper) */
export const viewTex = (dusk: boolean) => ctex(dusk ? "earViewDusk" : "earViewDay", 2048, 1024, (g, r) => {
  const W = 2048, H = 1024;
  const gr = g.createLinearGradient(0, 0, 0, H);
  if (!dusk) { gr.addColorStop(0, "#4a8ae0"); gr.addColorStop(0.3, "#8ec0f0"); gr.addColorStop(0.46, "#ffe6b8"); gr.addColorStop(0.5, "#ffd090"); gr.addColorStop(0.56, "#f8c8a0"); gr.addColorStop(1, "#c8b8d8"); }
  else { gr.addColorStop(0, "#3a3a8a"); gr.addColorStop(0.28, "#a86aa8"); gr.addColorStop(0.44, "#ff9a6a"); gr.addColorStop(0.5, "#ff7a4a"); gr.addColorStop(0.56, "#e8789a"); gr.addColorStop(1, "#6a5a9a"); }
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // high wispy streaks
  for (let i = 0; i < 18; i++) { const y = 80 + r() * 300, x = r() * W, w = 200 + r() * 400; g.fillStyle = dusk ? "rgba(255,190,200,0.25)" : "rgba(255,255,255,0.35)"; for (const ox of [-W, 0, W]) { g.beginPath(); g.ellipse(x + ox, y, w, 6 + r() * 8, 0, 0, 7); g.fill(); } }
  // the sea of clouds: rows of puffy tops, lit from the low sun (warm tops, cool undersides)
  const lit = dusk ? ["#ffb890", "#ff9a8a", "#f8c0a8"] : ["#fff4e0", "#ffe8c8", "#ffffff"], sh = dusk ? "#8a6aa8" : "#b8b0d8", deep = dusk ? "#5a4a8a" : "#9a98c8";
  for (let row = 0; row < 9; row++) {
    const y0 = H * 0.53 + row * 58 + row * row * 3, s = 30 + row * 14, n = Math.round(W / (s * 1.3));
    g.fillStyle = row % 2 ? deep : sh; g.fillRect(0, y0 + s * 0.2, W, H - y0);
    for (let k = 0; k <= n; k++) {
      const x = (k / n) * W + (r() - 0.5) * s * 0.6, rr = s * (0.7 + r() * 0.6);
      for (const ox of [-W, 0, W]) {
        if (x + ox < -rr * 2 || x + ox > W + rr * 2) continue;
        g.fillStyle = sh; g.beginPath(); g.arc(x + ox, y0 + rr * 0.25, rr, 0, 7); g.fill();
        g.fillStyle = lit[(row + k) % 3]; g.beginPath(); g.arc(x + ox - rr * 0.12, y0, rr * 0.86, 0, 7); g.fill();
      }
    }
  }
  noise(g, 0, 0, W, H, r, 6000, 0.02);
});
/** the round sun disc + halo (emissive, alpha) */
export const sunTex = () => ctex("earSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.2, "rgba(255,250,220,1)"); gr.addColorStop(0.24, "rgba(255,220,160,0.75)"); gr.addColorStop(0.5, "rgba(255,190,120,0.25)"); gr.addColorStop(1, "rgba(255,170,100,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
});
/** the galley curtain (navy with a gold stripe) and the rear lavatory door ("VACANT") */
export const curtainTex = () => ctex("earCurtain", 512, 512, (g, r) => {
  g.fillStyle = "#24346e"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#e8b23a"; g.fillRect(0, 40, 512, 18); g.fillRect(0, 70, 512, 6);
  for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${0.04 + r() * 0.06})` : `rgba(255,255,255,${0.03 + r() * 0.04})`; g.fillRect(r() * 512, 0, 2 + r() * 10, 512); }
});
export const lavTex = () => ctex("earLav", 512, 1024, (g, r) => {
  g.fillStyle = "#ece6da"; g.fillRect(0, 0, 512, 1024);
  g.strokeStyle = "#c8c0b0"; g.lineWidth = 10; rrect(g, 30, 30, 452, 964, 30); g.stroke();
  g.fillStyle = "#3a3a44"; rrect(g, 330, 470, 120, 60, 12); g.fill(); g.fillStyle = "#6ad88a"; g.fillRect(345, 485, 90, 30);
  txt(g, "VACANT", 390, 500, 22, "#0e3a1a");
  txt(g, "WC", 256, 260, 120, "#7a7a86");
  g.fillStyle = "#9a948a"; rrect(g, 60, 480, 40, 120, 12); g.fill();
  noise(g, 0, 0, 512, 1024, r, 3000, 0.02);
});

// ======================================================================== BOLOGNA 1704
/** the anatomy room floor: worn terracotta + cream marble tiles set diagonally (1 m tile, 4 x 4 diamonds) */
export const tileTex = () => ctex("earTiles", 1024, 1024, (g, r) => {
  g.fillStyle = "#7a4a30"; g.fillRect(0, 0, 1024, 1024);
  const s = 256;
  for (let i = -1; i <= 4; i++) for (let j = -1; j <= 4; j++) {
    const cx = i * s + ((j % 2 + 2) % 2 ? s / 2 : 0), cy = j * s / 2 + s / 4;
    const cream = ((i + j) % 2 + 2) % 2 === 0;
    for (const ox of [0]) {
      g.fillStyle = cream ? hsl(36, 40 + r() * 10, 74 + r() * 8) : hsl(14, 52 + r() * 10, 40 + r() * 8);
      g.beginPath(); g.moveTo(cx + ox, cy - s / 4 + 5); g.lineTo(cx + ox + s / 2 - 5, cy); g.lineTo(cx + ox, cy + s / 4 - 5); g.lineTo(cx + ox - s / 2 + 5, cy); g.closePath(); g.fill();
      if (cream) for (let k = 0; k < 3; k++) { g.strokeStyle = "rgba(150,120,90,0.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 60 + r() * 40, cy - 20 + r() * 40); g.bezierCurveTo(cx, cy + (r() - 0.5) * 40, cx + 20, cy, cx + 60 - r() * 30, cy + (r() - 0.5) * 30); g.stroke(); }
    }
  }
  for (let i = 0; i < 40; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 180, r() < 0.5 ? "255,230,190" : "40,20,10", 0.08, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.04);
});
/** warm ochre limewash plaster (1 m tile, multiplied by the vertex colour) */
export const limeTex = () => ctex("earLime", 512, 512, (g, r) => {
  g.fillStyle = "#f4f0ea"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) blot(g, r() * 512, r() * 512, 30 + r() * 120, r() < 0.5 ? "255,250,240" : "200,180,160", 0.22, 512, 512);
  for (let k = 0; k < 6; k++) { g.strokeStyle = "rgba(120,90,70,0.12)"; g.lineWidth = 1.5; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (r() - 0.5) * 60; y += r() * 40; g.lineTo(x, y); } g.stroke(); }
  noise(g, 0, 0, 512, 512, r, 6000, 0.04);
});
/** dark walnut wainscot panel: 0.7 m wide repeat, 1.1 m tall */
export const walnutPanelTex = () => ctex("earWalnut", 512, 800, (g, r) => {
  g.fillStyle = "#4a2614"; g.fillRect(0, 0, 512, 800);
  for (let k = 0; k < 30; k++) { g.strokeStyle = `rgba(20,8,2,${0.1 + r() * 0.15})`; g.lineWidth = 2; const x = r() * 512; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 300, x - 8, 520, x + 3, 800); g.stroke(); }
  g.fillStyle = "#5a301a"; g.fillRect(56, 90, 400, 600);
  for (let k = 0; k < 16; k++) { g.strokeStyle = `rgba(20,8,2,${0.1 + r() * 0.12})`; g.lineWidth = 2; const x = 66 + r() * 380; g.beginPath(); g.moveTo(x, 92); g.bezierCurveTo(x + 10, 300, x - 10, 500, x + 4, 688); g.stroke(); }
  g.strokeStyle = "rgba(255,200,140,0.35)"; g.lineWidth = 6; g.strokeRect(56, 90, 400, 600);
  g.strokeStyle = "rgba(10,4,0,0.7)"; g.lineWidth = 6; g.strokeRect(62, 96, 400, 600);
  g.fillStyle = "rgba(230,180,90,0.5)"; g.beginPath(); g.ellipse(256, 390, 40, 60, 0, 0, 7); g.fill(); // a carved oval boss
  g.fillStyle = "rgba(20,8,2,0.5)"; g.beginPath(); g.ellipse(256, 394, 26, 44, 0, 0, 7); g.fill();
  noise(g, 0, 0, 512, 800, r, 3000, 0.04);
});
const OLD_SPINES = ["#6a2418", "#3a2a1a", "#7a4a20", "#2a3a2a", "#5a1a1a", "#8a5a2a", "#2a2440", "#a07a40", "#4a3020", "#6a3a1a"];
/** a strip of OLD LEATHER BOOK SPINES (4.0 m x 0.375 m), bottom-aligned, alpha above (cut); a few hero titles */
export const oldSpinesTex = (k: number, hero: string[] = []) => ctex("earSpines" + k, 2048, 192, (g, r) => {
  g.clearRect(0, 0, 2048, 192);
  for (let i = 0; i < k * 5; i++) r();
  let x = 2 + r() * 6, hi = 0;
  const heroAt = hero.map((_, i) => Math.floor(((i + 0.5) / hero.length) * 2048 - 60));
  while (x < 2040) {
    const isHero = hi < hero.length && x >= heroAt[hi];
    if (!isHero && r() < 0.07 && x < 1950) { // a gap: a little stack lying flat or a skull-less candle stub
      const n = 2 + Math.floor(r() * 3);
      let y = 192;
      for (let q = 0; q < n; q++) { const w = 70 + r() * 30, h = 14 + r() * 8; g.fillStyle = OLD_SPINES[Math.floor(r() * OLD_SPINES.length)]; g.fillRect(x + (r() - 0.5) * 8, y - h, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, y - h, w, h); g.fillStyle = "rgba(230,190,100,0.7)"; g.fillRect(x + 6, y - h + 4, w - 12, 3); y -= h; }
      x += 110; continue;
    }
    const w = isHero ? 50 + r() * 6 : 22 + r() * 26, h = isHero ? 176 : 115 + r() * 70, col = OLD_SPINES[Math.floor(r() * OLD_SPINES.length)];
    const y0 = 192 - h;
    g.fillStyle = col; g.fillRect(x, y0, w, h);
    const gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, "rgba(0,0,0,0.45)"); gr.addColorStop(0.35, "rgba(255,230,190,0.18)"); gr.addColorStop(0.6, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,0.5)");
    g.fillStyle = gr; g.fillRect(x, y0, w, h);
    g.fillStyle = "rgba(0,0,0,0.35)"; for (const yy of [0.18, 0.36, 0.54, 0.72]) g.fillRect(x, y0 + h * yy, w, 5); // raised bands
    g.fillStyle = "rgba(240,200,110,0.85)"; for (const yy of [0.18, 0.36, 0.54, 0.72]) g.fillRect(x + 2, y0 + h * yy + 5, w - 4, 2);
    if (!isHero) { if (r() < 0.6) { g.fillStyle = "rgba(200,40,30,0.85)"; g.fillRect(x + 3, y0 + h * 0.22, w - 6, h * 0.1); } }
    else { g.save(); g.translate(x + w / 2, y0 + h / 2 + 8); g.rotate(-Math.PI / 2); fit(g, hero[hi], 0, 0, 26, h - 40, "#f4d890", SERIF); g.restore(); hi++; }
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, y0, w, h);
    x += w + (r() < 0.25 ? 3 : 0);
  }
  noise(g, 0, 0, 2048, 192, r, 2500, 0.04);
});
/** a framed ENGRAVING of an ear (sepia copper-plate lines, Latin labels: generic, no name) */
export const engravingTex = () => ctex("earEngraving", 768, 960, (g, r) => {
  g.fillStyle = "#efe2c0"; g.fillRect(0, 0, 768, 960);
  for (let i = 0; i < 30; i++) blot(g, r() * 768, r() * 960, 60 + r() * 160, "180,140,80", 0.1, 768, 960);
  g.strokeStyle = "#3a2410"; g.lineWidth = 4; g.strokeRect(40, 40, 688, 880);
  txt(g, "AURIS HUMANAE", 384, 110, 52, "#3a2410", SERIF);
  txt(g, "Tab. III", 384, 160, 30, "#6a4a2a", SERIF, "italic");
  // the ear: an outer helix, an inner curl, the canal; hatching
  const ear = (lw: number, col: string) => {
    g.strokeStyle = col; g.lineWidth = lw; g.lineCap = "round";
    g.beginPath(); g.moveTo(330, 760); g.bezierCurveTo(200, 700, 180, 330, 360, 260); g.bezierCurveTo(560, 190, 640, 420, 540, 540); g.bezierCurveTo(470, 620, 470, 700, 420, 760); g.stroke();
    g.beginPath(); g.moveTo(380, 680); g.bezierCurveTo(290, 620, 300, 380, 400, 340); g.bezierCurveTo(510, 300, 540, 440, 470, 500); g.bezierCurveTo(430, 540, 400, 520, 390, 480); g.stroke();
    g.beginPath(); g.ellipse(400, 560, 34, 44, 0.3, 0, 7); g.stroke();
  };
  ear(16, "#3a2410"); ear(5, "#efe2c0");
  g.strokeStyle = "rgba(58,36,16,0.6)"; g.lineWidth = 2;
  for (let k = 0; k < 40; k++) { const a = 0.3 + (k / 40) * 2.4, cx = 400, cy = 500; g.beginPath(); g.moveTo(cx + Math.cos(a) * 200, cy + Math.sin(a) * 260); g.lineTo(cx + Math.cos(a) * 225, cy + Math.sin(a) * 285); g.stroke(); }
  // dotted secret tunnel (a wink)
  g.setLineDash([10, 12]); g.strokeStyle = "#8a2a1a"; g.lineWidth = 5; g.beginPath(); g.moveTo(400, 560); g.bezierCurveTo(420, 650, 470, 760, 520, 860); g.stroke(); g.setLineDash([]);
  for (const [lx, ly, x2, y2, s] of [[150, 300, 300, 330, "A"], [640, 360, 560, 420, "B"], [620, 600, 440, 565, "C"]] as [number, number, number, number, string][]) {
    g.strokeStyle = "#3a2410"; g.lineWidth = 2; g.beginPath(); g.moveTo(lx, ly); g.lineTo(x2, y2); g.stroke(); txt(g, s, lx, ly - 18, 30, "#3a2410", SERIF, "italic bold");
  }
  noise(g, 0, 0, 768, 960, r, 6000, 0.04);
});
/** the anatomy SKELETON cut-out (alpha) wearing its own little POWDERED WIG (gag); 512 x 1024 */
export const skeletonTex = () => ctex("earSkeleton", 512, 1024, (g) => {
  g.clearRect(0, 0, 512, 1024);
  const B = "#f8f0dc";
  g.lineCap = "round"; g.lineJoin = "round";
  const bone = (x0: number, y0: number, x1: number, y1: number, w: number) => { g.strokeStyle = INK; g.lineWidth = w + 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = B; g.lineWidth = w; g.stroke(); for (const [x, y] of [[x0, y0], [x1, y1]]) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, w * 0.75 + 5, 0, 7); g.fill(); g.fillStyle = B; g.beginPath(); g.arc(x, y, w * 0.75, 0, 7); g.fill(); } };
  bone(256, 250, 256, 560, 22); // spine
  for (let i = 0; i < 5; i++) { g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 310 + i * 40, 92 - i * 8, 22, 0, 0, Math.PI); g.stroke(); g.strokeStyle = B; g.lineWidth = 8; g.stroke(); }
  bone(170, 290, 342, 290, 16); // shoulders
  bone(170, 290, 120, 450, 15); bone(120, 450, 150, 590, 13); // left arm (hand on hip)
  bone(342, 290, 410, 420, 15); bone(410, 420, 450, 300, 13); // right arm: a little wave
  for (let k = 0; k < 4; k++) bone(450, 300, 440 + k * 10, 262, 5);
  g.fillStyle = B; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(256, 590, 80, 44, 0, 0, 7); g.fill(); g.stroke(); // pelvis
  bone(215, 610, 205, 800, 18); bone(205, 800, 210, 990, 15); bone(297, 610, 310, 800, 18); bone(310, 800, 300, 990, 15);
  g.fillStyle = B; g.beginPath(); g.ellipse(195, 1000, 34, 12, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(315, 1000, 34, 12, 0, 0, 7); g.fill(); g.stroke();
  // the skull + grin
  g.fillStyle = B; g.beginPath(); g.ellipse(256, 175, 72, 80, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 28, 170, 17, 21, 0, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(256, 196); g.lineTo(247, 214); g.lineTo(265, 214); g.closePath(); g.fill();
  g.lineWidth = 5; g.beginPath(); g.moveTo(215, 230); g.quadraticCurveTo(256, 252, 297, 230); g.stroke();
  for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(256 + k * 11, 236 + Math.abs(k) * -1.5); g.lineTo(256 + k * 11, 248 - Math.abs(k) * 1.5); g.stroke(); }
  // the powdered wig: rows of white curls + a black ribbon
  g.lineWidth = 7;
  for (const [x, y, rr] of [[200, 110, 34], [256, 92, 38], [312, 110, 34], [176, 160, 30], [336, 160, 30], [170, 210, 28], [342, 210, 28], [174, 256, 26], [338, 256, 26], [228, 96, 30], [284, 96, 30]] as [number, number, number][]) {
    g.fillStyle = "#fbfbf6"; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = "rgba(160,160,170,0.8)"; g.lineWidth = 3; g.beginPath(); g.arc(x, y, rr * 0.5, 0.5, 5); g.stroke(); g.strokeStyle = INK; g.lineWidth = 7;
  }
  g.fillStyle = "#1a1a1a"; g.beginPath(); g.moveTo(256, 60); g.lineTo(226, 40); g.lineTo(230, 76); g.closePath(); g.fill(); g.beginPath(); g.moveTo(256, 60); g.lineTo(286, 40); g.lineTo(282, 76); g.closePath(); g.fill();
});
/** a jar label (handwritten Latin-ish): key -> text */
export const labelTex = (s: string) => ctex("earLabel" + s, 256, 160, (g, r) => {
  g.fillStyle = "#f2e4c0"; rrect(g, 4, 4, 248, 152, 18); g.fill();
  g.strokeStyle = "#6a3a1a"; g.lineWidth = 5; rrect(g, 12, 12, 232, 136, 14); g.stroke();
  fit(g, s, 128, 82, 52, 210, "#4a1e10", SERIF, "italic bold");
  noise(g, 0, 0, 256, 160, r, 600, 0.04);
});
/** red velvet (vertical sheen streaks, multiplied by the vertex colour) */
export const velvetTex = () => ctex("earVelvet", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${0.03 + r() * 0.06})` : `rgba(255,255,255,${0.03 + r() * 0.05})`; g.fillRect(r() * 512, 0, 2 + r() * 10, 512); }
  noise(g, 0, 0, 512, 512, r, 6000, 0.04);
});
/** wood grain (multiplied by the vertex colour), 1 m tile, grain along u */
export const grainTex = () => ctex("earGrain", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 70; k++) {
    g.strokeStyle = `rgba(110,60,25,${0.06 + r() * 0.12})`; g.lineWidth = 1 + r() * 3;
    const y0 = r() * 512; g.beginPath(); g.moveTo(0, y0);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.012 + k) * 6 + (r() - 0.5) * 2);
    g.stroke();
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 40 + r() * 100, "255,240,215", 0.1, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** stone blocks (pilasters, the oculus surround, the plinth): warm sandstone, 1 m tile */
export const blockTex = () => ctex("earBlocks", 512, 512, (g, r) => {
  g.fillStyle = "#b8a488"; g.fillRect(0, 0, 512, 512);
  const rows = 4, rh = 512 / rows;
  for (let j = 0; j < rows; j++) {
    let x = j % 2 ? -128 : 0;
    while (x < 512) {
      const w = 200 + r() * 80;
      for (const ox of [0, 512]) { g.fillStyle = hsl(34 + r() * 6, 26 + r() * 10, 66 + r() * 10); g.fillRect(x + 4 - ox, j * rh + 4, w - 8, rh - 8); }
      x += w;
    }
  }
  for (let i = 0; i < 40; i++) blot(g, r() * 512, r() * 512, 30 + r() * 90, r() < 0.5 ? "255,240,210" : "90,70,50", 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 9000, 0.05);
});
export { star };
