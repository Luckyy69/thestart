// OWNER: agent a (sets). Painted textures for THE CAFÉ TERRACE (sets_cafe.ts). Storybook gouache: flat colour fields, soft
// painted shading, ink edges where a real object has one. NO words, NO brands anywhere (picture signs only).
import { ctex, rng } from "../bridge/paint";

const INK = "#241726", TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

/** the terrace paving: warm TERRACOTTA squares (0.5 m: 4 x 4 per 2 m tile) with painted cream joints, sun-faded tops, chips */
export const tileTex = () => ctex("hgCTile", 1024, 1024, (g, r) => {
  const n = 4, s = 1024 / n, J = 9;
  g.fillStyle = "#e8d2b0"; g.fillRect(0, 0, 1024, 1024);
  const cols = ["#d8946e", "#cc8864", "#e0a07a", "#c98262", "#d49272", "#e2a882", "#cb8c6a"];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + J / 2, y = j * s + J / 2, w = s - J, c = cols[Math.floor(r() * cols.length)];
    g.fillStyle = c; rr(g, x, y, w, w, 10); g.fill();
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, "rgba(255,236,200,0.16)"); gr.addColorStop(0.6, "rgba(255,236,200,0)"); gr.addColorStop(1, "rgba(90,30,20,0.12)");
    g.fillStyle = gr; rr(g, x, y, w, w, 10); g.fill();
    for (let k = 0; k < 26; k++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,225,190" : "120,50,30"},${0.05 + 0.08 * r()})`; g.beginPath(); g.ellipse(x + r() * w, y + r() * w, 6 + 22 * r(), 4 + 12 * r(), r() * 3, 0, TAU); g.fill(); }
    for (let k = 0; k < 3; k++) { g.fillStyle = "rgba(255,235,205,0.5)"; g.beginPath(); g.arc(x + (r() < 0.5 ? 4 : w - 4), y + r() * w, 3 + 4 * r(), 0, TAU); g.fill(); }   // chipped edges
    g.strokeStyle = "rgba(90,40,26,0.45)"; g.lineWidth = 2.5; rr(g, x, y, w, w, 10); g.stroke();
  }
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "70,30,20"},${0.05 * r()})`; g.fillRect(r() * 1024, r() * 1024, 3, 3); }
});

/** warm cream PLASTER (1.6 m tile): soft mottling, faint trowel arcs, a few hairline cracks */
export const plasterTex = (key: string, base: string, warm: string, cool: string) => ctex("hgCPl" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, y = r() * 512, rad = 30 + 90 * r(), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? warm : cool); gr.addColorStop(1, "rgba(0,0,0,0)");
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.fillStyle = gr; g.save(); g.translate(ox, oy); g.fillRect(x - rad, y - rad, rad * 2, rad * 2); g.restore(); }
  }
  for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(255,255,255,0.06)"; g.lineWidth = 3; g.beginPath(); const x = r() * 512, y = r() * 512; g.arc(x, y, 30 + 40 * r(), r() * 6, r() * 6 + 1.2); g.stroke(); }
  for (let i = 0; i < 4; i++) { g.strokeStyle = "rgba(80,60,50,0.18)"; g.lineWidth = 1.2; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 30; y += 6 + r() * 14; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "90,70,60"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});

/** the café's UPPER FLOOR (7.2 x 3.6 m, 140 px/m): cream plaster, three shuttered windows with geranium boxes, a cornice band.
 *  The window centres (m from the café's left corner): 1.0, 4.25, 6.3 (the strip above BEAN's head is plain wall) */
export const UPPER_WIN = [1.0, 4.25, 6.3];
export const upperTex = () => ctex("hgCUpper", 1008, 504, (g, r) => {
  const P = 140, H = 504, m = (v: number) => v * P;
  g.fillStyle = "#f2dcb8"; g.fillRect(0, 0, 1008, H);
  for (let i = 0; i < 60; i++) { const x = r() * 1008, y = r() * H, rad = 30 + 70 * r(), gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(255,236,200,0.35)" : "rgba(200,160,130,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  // the stringcourse at the bottom (sits right above the awning) + the cornice at the top
  g.fillStyle = "#e4c69a"; g.fillRect(0, H - m(0.28), 1008, m(0.28)); g.fillStyle = "rgba(60,30,20,0.35)"; g.fillRect(0, H - m(0.28), 1008, 4);
  g.fillStyle = "#e8cfa4"; g.fillRect(0, 0, 1008, m(0.38)); g.fillStyle = "rgba(60,30,20,0.4)"; g.fillRect(0, m(0.38), 1008, 5);
  for (let x = 6; x < 1008; x += 22) { g.fillStyle = "rgba(90,50,30,0.25)"; g.fillRect(x, m(0.3), 10, 12); }   // dentils
  for (const cx of UPPER_WIN) {
    const x = m(cx), y0 = m(0.85), w = m(0.9), h = m(1.45);
    // shutters (green, louvred), the window (dark glass, cream frame, a lace curtain), a stone sill, a geranium box
    for (const s of [-1, 1]) {
      const sx = x + s * (w / 2 + m(0.24)) - m(0.22);
      g.fillStyle = "#3f7a5a"; g.fillRect(sx, y0, m(0.44), h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(sx, y0, m(0.44), h);
      for (let k = 0; k < 13; k++) { g.fillStyle = "rgba(20,50,30,0.45)"; g.fillRect(sx + 6, y0 + 10 + k * (h - 20) / 13, m(0.44) - 12, 3); g.fillStyle = "rgba(170,230,190,0.25)"; g.fillRect(sx + 6, y0 + 13 + k * (h - 20) / 13, m(0.44) - 12, 2); }
    }
    g.fillStyle = "#f6ead0"; g.fillRect(x - w / 2 - 6, y0 - 6, w + 12, h + 12);
    const gl = g.createLinearGradient(0, y0, 0, y0 + h); gl.addColorStop(0, "#5a6a8a"); gl.addColorStop(1, "#33405a");
    g.fillStyle = gl; g.fillRect(x - w / 2, y0, w, h);
    g.fillStyle = "rgba(255,250,240,0.85)"; g.beginPath(); g.moveTo(x - w / 2, y0); g.quadraticCurveTo(x - w * 0.2, y0 + h * 0.5, x - w / 2 + 8, y0 + h); g.lineTo(x - w / 2, y0 + h); g.fill();
    g.beginPath(); g.moveTo(x + w / 2, y0); g.quadraticCurveTo(x + w * 0.2, y0 + h * 0.5, x + w / 2 - 8, y0 + h); g.lineTo(x + w / 2, y0 + h); g.fill();
    g.fillStyle = "#f6ead0"; g.fillRect(x - 3, y0, 6, h); g.fillRect(x - w / 2, y0 + h * 0.45, w, 6);
    g.fillStyle = "rgba(200,220,255,0.3)"; g.beginPath(); g.moveTo(x - w / 2 + 10, y0 + 10); g.lineTo(x - w / 2 + 40, y0 + 10); g.lineTo(x - w / 2 + 10, y0 + 60); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - w / 2 - 6, y0 - 6, w + 12, h + 12);
    g.fillStyle = "#e0c8a0"; g.fillRect(x - w / 2 - 16, y0 + h + 6, w + 32, 14); g.strokeRect(x - w / 2 - 16, y0 + h + 6, w + 32, 14);
    // the geranium box
    g.fillStyle = "#b8643a"; g.fillRect(x - w / 2 - 6, y0 + h - 26, w + 12, 32); g.strokeRect(x - w / 2 - 6, y0 + h - 26, w + 12, 32);
    for (let k = 0; k < 14; k++) { g.fillStyle = ["#4e9a38", "#3f8a34", "#5fa83e"][k % 3]; g.beginPath(); g.arc(x - w / 2 + 4 + r() * (w - 8), y0 + h - 30 - r() * 14, 9 + r() * 6, 0, TAU); g.fill(); }
    for (let k = 0; k < 12; k++) { g.fillStyle = r() < 0.7 ? "#e8304a" : "#ff6a7a"; g.beginPath(); g.arc(x - w / 2 + 6 + r() * (w - 12), y0 + h - 38 - r() * 16, 5 + r() * 3, 0, TAU); g.fill(); }
  }
});

/** the café INTERIOR seen through the big window + the door glass (2048 x 840 = 3.7 x 1.52 m): a warm golden room, glowing
 *  pendant lamps, shelves of cups + jars, a pastry counter + a generic espresso machine (no words, no logos) */
export const interiorTex = () => ctex("hgCInt", 2048, 840, (g, r) => {
  const W = 2048, H = 840;
  const wall = g.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, "#7a4a2e"); wall.addColorStop(0.35, "#b8763e"); wall.addColorStop(1, "#8a5430");
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  // warm pools of lamp light on the back wall
  for (const x of [330, 1020, 1710]) { const gr = g.createRadialGradient(x, 240, 10, x, 260, 420); gr.addColorStop(0, "rgba(255,214,140,0.85)"); gr.addColorStop(0.5, "rgba(255,170,90,0.3)"); gr.addColorStop(1, "rgba(255,150,80,0)"); g.fillStyle = gr; g.fillRect(x - 440, 0, 880, H); }
  // wood panelling below, a picture rail
  g.fillStyle = "#5a3220"; g.fillRect(0, 520, W, H - 520);
  for (let x = 0; x < W; x += 170) { g.fillStyle = "#6e3e26"; rr(g, x + 14, 548, 142, 260, 8); g.fill(); g.strokeStyle = "rgba(30,14,8,0.6)"; g.lineWidth = 4; rr(g, x + 14, 548, 142, 260, 8); g.stroke(); }
  g.fillStyle = "#3e2216"; g.fillRect(0, 510, W, 14);
  // two long shelves of cups, jars, a teapot
  for (const y of [300, 430]) {
    g.fillStyle = "#4a2a1a"; g.fillRect(40, y, W - 80, 16); g.fillStyle = "rgba(255,220,170,0.4)"; g.fillRect(40, y, W - 80, 4);
    for (let x = 80; x < W - 80; x += 46 + r() * 40) {
      const k = r(), c = ["#f4ecdc", "#e8503a", "#3a8ad8", "#f0c040", "#58a878", "#f4ecdc"][Math.floor(r() * 6)];
      g.fillStyle = c; g.strokeStyle = "rgba(40,20,12,0.7)"; g.lineWidth = 3;
      if (k < 0.55) { rr(g, x, y - 34, 34, 34, 6); g.fill(); g.stroke(); g.beginPath(); g.arc(x + 38, y - 18, 9, -1.4, 1.4); g.stroke(); }
      else if (k < 0.85) { rr(g, x, y - 58, 34, 58, 8); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x + 6, y - 50, 6, 40); g.fillStyle = "#6a3a22"; g.fillRect(x + 2, y - 64, 30, 8); }
      else { g.beginPath(); g.ellipse(x + 24, y - 26, 26, 24, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 48, y - 30); g.lineTo(x + 66, y - 46); g.stroke(); }
    }
  }
  // a big round wall CLOCK (no numerals) + framed pictures (a cup, a croissant)
  g.fillStyle = "#fff4e0"; g.beginPath(); g.arc(700, 150, 70, 0, TAU); g.fill(); g.strokeStyle = "#3a2216"; g.lineWidth = 10; g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(700, 150); g.lineTo(700, 100); g.moveTo(700, 150); g.lineTo(738, 168); g.stroke();
  for (const [x, kind] of [[1370, 0], [1560, 1]] as [number, number][]) {
    g.fillStyle = "#e8c070"; g.fillRect(x - 64, 90, 128, 150); g.fillStyle = "#fff4e0"; g.fillRect(x - 50, 104, 100, 122); g.strokeStyle = "#3a2216"; g.lineWidth = 4; g.strokeRect(x - 64, 90, 128, 150);
    g.fillStyle = kind ? "#e8a650" : "#f4ecdc"; g.beginPath();
    if (kind) { g.moveTo(x - 36, 180); g.quadraticCurveTo(x, 120, x + 36, 180); g.quadraticCurveTo(x, 196, x - 36, 180); }
    else { g.moveTo(x - 28, 140); g.lineTo(x + 28, 140); g.quadraticCurveTo(x + 26, 196, x, 198); g.quadraticCurveTo(x - 26, 196, x - 28, 140); }
    g.fill(); g.stroke();
  }
  // THE COUNTER (low: mostly behind the café-curtains): dark wood, a glass pastry case, a chrome espresso machine
  g.fillStyle = "#3a2014"; g.fillRect(0, 640, W, H - 640); g.fillStyle = "#e8d8bc"; g.fillRect(0, 626, W, 18);
  g.fillStyle = "rgba(210,235,255,0.5)"; rr(g, 260, 540, 620, 90, 10); g.fill(); g.strokeStyle = "#e8e0d0"; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 9; i++) { g.fillStyle = ["#f0a0b0", "#e8a650", "#fff0d0", "#8a4a2a"][i % 4]; g.beginPath(); g.ellipse(310 + i * 66, 604, 26, 16, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#c8ccd6"; rr(g, 1500, 520, 260, 110, 14); g.fill(); g.strokeStyle = "#5a5e6a"; g.lineWidth = 5; g.stroke();
  g.fillStyle = "#e8241e"; g.beginPath(); g.arc(1540, 550, 9, 0, TAU); g.fill();
  for (const x of [1580, 1680]) { g.fillStyle = "#3a3a44"; g.fillRect(x, 600, 30, 16); g.fillStyle = "#f4ecdc"; rr(g, x - 4, 612, 38, 18, 4); g.fill(); }
  // three PENDANT lamps (glowing domes on cords)
  for (const x of [330, 1020, 1710]) {
    g.strokeStyle = "#2a1810"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 150); g.stroke();
    const gl = g.createRadialGradient(x, 200, 6, x, 200, 150); gl.addColorStop(0, "rgba(255,240,190,0.95)"); gl.addColorStop(0.4, "rgba(255,200,120,0.4)"); gl.addColorStop(1, "rgba(255,180,100,0)");
    g.fillStyle = gl; g.fillRect(x - 160, 60, 320, 300);
    g.fillStyle = "#2f6a52"; g.beginPath(); g.moveTo(x - 70, 196); g.quadraticCurveTo(x, 130, x + 70, 196); g.closePath(); g.fill(); g.strokeStyle = "#1a3a2a"; g.lineWidth = 4; g.stroke();
    g.fillStyle = "#fff6d8"; g.beginPath(); g.ellipse(x, 198, 62, 10, 0, 0, TAU); g.fill();
  }
  // a gentle overall warm haze
  g.fillStyle = "rgba(255,190,110,0.08)"; g.fillRect(0, 0, W, H);
});

/** the sage CAFÉ-CURTAIN linen: a fine weave, a pale border stripe + a scalloped hem (alpha: cut) */
export const curtainTex = () => ctex("hgCCurt", 512, 256, (g, r) => {
  g.clearRect(0, 0, 512, 256);
  g.fillStyle = "#8fae8a"; g.fillRect(0, 0, 512, 214);
  for (let y = 0; y < 214; y += 4) { g.fillStyle = `rgba(255,255,240,${0.03 + 0.03 * r()})`; g.fillRect(0, y, 512, 2); }
  for (let x = 0; x < 512; x += 4) { g.fillStyle = `rgba(40,70,40,${0.03 * r()})`; g.fillRect(x, 0, 2, 214); }
  g.fillStyle = "#f2ead6"; g.fillRect(0, 176, 512, 12);
  const n = 10, w = 512 / n;
  g.fillStyle = "#8fae8a"; for (let i = 0; i < n; i++) { g.beginPath(); g.arc((i + 0.5) * w, 212, w / 2, 0, Math.PI); g.fill(); }
  g.strokeStyle = "#f2ead6"; g.lineWidth = 5; for (let i = 0; i < n; i++) { g.beginPath(); g.arc((i + 0.5) * w, 212, w / 2 - 6, 0.15, Math.PI - 0.15); g.stroke(); }
  g.fillStyle = "#f2ead6"; g.fillRect(0, 0, 512, 10);
});

/** the glass sheen (a soft sky reflection + two diagonal streaks), alpha only, very faint */
export const sheenTex = () => ctex("hgCSheen", 512, 256, (g) => {
  g.clearRect(0, 0, 512, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(220,235,255,0.22)"); gr.addColorStop(0.5, "rgba(220,235,255,0.06)"); gr.addColorStop(1, "rgba(220,235,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = "rgba(255,255,255,0.16)";
  for (const [x, w] of [[60, 40], [120, 14], [330, 30], [372, 10]] as [number, number][]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w - 90, 256); g.lineTo(x - 90, 256); g.closePath(); g.fill(); }
});

/** the striped AWNING canvas (red + cream): wide stripes, soft fold shading, a sun-faded top */
export const awningTex = () => ctex("hgCAwn", 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fbf0dc" : "#d8402e"; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(60,20,20,0.1)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "80,40,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.12)"; g.fillRect(0, 0, 512, 40);
});
/** the scalloped VALANCE under the awning's front edge (alpha cut), an ink hem */
export const valanceTex = () => ctex("hgCVal", 512, 64, (g) => {
  g.clearRect(0, 0, 512, 64);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? "#fbf0dc" : "#d8402e"; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
});

/** the A-frame CHALKBOARD (front): a CUP of coffee (steam curls) over a fat SANDWICH, chalk-drawn, a chalk border. No words. */
export const chalkTex = () => ctex("hgCChalk", 512, 704, (g, r) => {
  g.fillStyle = "#2c3a34"; g.fillRect(0, 0, 512, 704);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.025 * r()})`; g.fillRect(r() * 512, r() * 704, 4, 2); }
  for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(255,255,255,0.03)"; g.beginPath(); g.ellipse(r() * 512, r() * 704, 120, 40, r() * 3, 0, TAU); g.fill(); }
  const chalk = (c: string, w: number) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; };
  chalk("rgba(250,246,232,0.85)", 6); g.setLineDash([18, 10]); rr(g, 30, 30, 452, 644, 26); g.stroke(); g.setLineDash([]);
  // the cup + saucer + steam
  chalk("rgba(250,246,232,0.95)", 9);
  g.beginPath(); g.moveTo(160, 170); g.lineTo(330, 170); g.quadraticCurveTo(326, 300, 245, 306); g.quadraticCurveTo(164, 300, 160, 170); g.stroke();
  g.beginPath(); g.arc(340, 220, 34, -1.3, 1.3); g.stroke();
  g.beginPath(); g.ellipse(245, 318, 120, 18, 0, 0, TAU); g.stroke();
  g.fillStyle = "rgba(200,140,90,0.55)"; g.beginPath(); g.ellipse(245, 174, 82, 12, 0, 0, TAU); g.fill();
  chalk("rgba(250,246,232,0.7)", 7);
  for (const x of [205, 245, 285]) { g.beginPath(); g.moveTo(x, 150); g.bezierCurveTo(x - 18, 128, x + 18, 108, x, 84); g.stroke(); }
  // the sandwich: two bread slices, lettuce, tomato, cheese, a plain cocktail flag
  const sy = 470;
  chalk("rgba(250,246,232,0.95)", 9);
  g.fillStyle = "rgba(240,200,130,0.55)"; g.beginPath(); g.moveTo(110, sy); g.quadraticCurveTo(250, sy - 70, 400, sy); g.lineTo(400, sy + 12); g.lineTo(110, sy + 12); g.closePath(); g.fill(); g.stroke();
  chalk("rgba(130,220,110,0.95)", 10); g.beginPath(); for (let x = 104; x <= 406; x += 20) g.lineTo(x, sy + 24 + (((x / 20) | 0) % 2 ? 8 : -2)); g.stroke();
  g.fillStyle = "rgba(240,90,80,0.8)"; g.fillRect(126, sy + 34, 120, 16); g.fillRect(262, sy + 34, 120, 16);
  g.fillStyle = "rgba(255,210,80,0.8)"; g.beginPath(); g.moveTo(116, sy + 54); g.lineTo(396, sy + 54); g.lineTo(380, sy + 72); g.lineTo(130, sy + 72); g.fill();
  chalk("rgba(250,246,232,0.95)", 9); g.fillStyle = "rgba(240,200,130,0.55)"; rr(g, 108, sy + 74, 296, 34, 14); g.fill(); g.stroke();
  chalk("rgba(250,246,232,0.9)", 6); g.beginPath(); g.moveTo(256, sy - 34); g.lineTo(256, sy - 120); g.stroke();
  g.fillStyle = "rgba(255,120,120,0.85)"; g.beginPath(); g.moveTo(256, sy - 120); g.lineTo(316, sy - 104); g.lineTo(256, sy - 88); g.closePath(); g.fill();
  // little chalk stars + a heart in the corners
  chalk("rgba(255,220,120,0.8)", 5);
  for (const [x, y] of [[90, 100], [420, 110], [86, 610], [428, 620]] as [number, number][]) { g.beginPath(); for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16); } g.stroke(); }
  g.fillStyle = "rgba(255,130,150,0.8)"; g.beginPath(); g.moveTo(256, 640); g.bezierCurveTo(226, 616, 232, 590, 256, 604); g.bezierCurveTo(280, 590, 286, 616, 256, 640); g.fill();
});

/** a hanging PICTURE sign (no words): an oval board, a gold rim, a cup + saucer picture */
export const cupSignTex = () => ctex("hgCCupSign", 512, 384, (g) => {
  g.clearRect(0, 0, 512, 384);
  g.fillStyle = "#2f6a5a"; g.beginPath(); g.ellipse(256, 192, 236, 170, 0, 0, TAU); g.fill();
  g.strokeStyle = "#e8b84a"; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 192, 214, 150, 0, 0, TAU); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(256, 192, 236, 170, 0, 0, TAU); g.stroke();
  g.fillStyle = "#fff8ea"; g.lineWidth = 9;
  g.beginPath(); g.moveTo(170, 150); g.lineTo(330, 150); g.quadraticCurveTo(326, 270, 250, 280); g.quadraticCurveTo(174, 270, 170, 150); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(338, 200, 34, -1.2, 1.3); g.stroke();
  g.fillStyle = "#8a4a2a"; g.beginPath(); g.ellipse(250, 152, 78, 14, 0, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8;
  for (const x of [214, 250, 286]) { g.beginPath(); g.moveTo(x, 128); g.bezierCurveTo(x - 16, 108, x + 16, 92, x, 70); g.stroke(); }
  g.fillStyle = "#fff8ea"; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(250, 290, 110, 16, 0, 0, TAU); g.fill(); g.stroke();
});

/** woven rattan for the bistro chairs' seats + backs */
export const rattanTex = () => ctex("hgCRattan", 256, 256, (g) => {
  g.fillStyle = "#c8904a"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = (x + y) % 32 ? "#e0aa5e" : "#a8743a"; g.fillRect(x + 1, y + 1, 14, 14); }
  g.strokeStyle = "rgba(60,30,10,0.35)"; g.lineWidth = 2; for (let y = 0; y < 256; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); g.beginPath(); g.moveTo(y, 0); g.lineTo(y, 256); g.stroke(); }
});
/** cream marble with soft grey veins (the bistro table tops) */
export const marbleTex = () => ctex("hgCMarble", 256, 256, (g, r) => {
  g.fillStyle = "#f4ede0"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(140,130,140,${0.15 + 0.15 * r()})`; g.lineWidth = 1 + 2 * r(); g.beginPath(); let x = r() * 256, y = 0; g.moveTo(x, y); while (y < 256) { x += (r() - 0.5) * 40; y += 10 + r() * 20; g.lineTo(x, y); } g.stroke(); }
});

/** the SIDE-STREET backdrop's far skyline (painted, alpha: transparent sky): soft blue-violet roofs, a bell tower, a dome,
 *  cypresses, haze toward the foot. Sharp edges (it is far, not blurred). */
export const skylineTex = (key: string, roof: string, haze: string, lit: string) => ctex("hgCSky" + key, 2048, 512, (g, r0) => {
  const r = rng(4411);
  void r0;
  g.clearRect(0, 0, 2048, 512);
  g.fillStyle = roof;
  const base = 512;
  let x = 0;
  while (x < 2048) {
    const w = 60 + r() * 140, h = 70 + r() * 120;
    g.fillRect(x, base - h, w + 1, h);
    g.beginPath(); g.moveTo(x - 6, base - h); g.lineTo(x + w / 2, base - h - 26 - r() * 30); g.lineTo(x + w + 6, base - h); g.fill();
    x += w;
  }
  // a bell tower + a dome
  g.fillRect(560, base - 330, 70, 330); g.beginPath(); g.moveTo(548, base - 330); g.lineTo(595, base - 400); g.lineTo(642, base - 330); g.fill();
  g.beginPath(); g.arc(1460, base - 230, 80, Math.PI, 0); g.fill(); g.fillRect(1380, base - 230, 160, 230); g.fillRect(1455, base - 340, 10, 40);
  for (let i = 0; i < 16; i++) { const cx = r() * 2048, h = 90 + r() * 90; g.beginPath(); g.ellipse(cx, base - h / 2 - 40, 16, h / 2, 0, 0, TAU); g.fill(); }
  // sun-lit edges on the left faces (the low sun from screen-left)
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = lit; for (let i = 0; i < 40; i++) g.fillRect(r() * 2048, base - 60 - r() * 300, 5, 40 + r() * 80);
  const hz = g.createLinearGradient(0, base - 220, 0, base); hz.addColorStop(0, "rgba(0,0,0,0)"); hz.addColorStop(1, haze);
  g.fillStyle = hz; g.fillRect(0, 0, 2048, 512);
  g.globalCompositeOperation = "source-over";
});
