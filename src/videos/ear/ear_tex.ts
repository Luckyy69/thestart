// OWNER: interior agent. Canvas textures for the ear room: the ear-pattern WALLPAPER, honey FLOORBOARDS, the braided
// RUG, the wainscot panels, the museum labels (MALLEUS / INCUS / STAPES), the "EARDRUM CO." badge, the stencilled
// "SECRET TUNNEL (shhh)", the "THROAT" slide sign, the OVAL WINDOW hatch plate, the framed pictures ("HOME SWEET EAR"
// sampler, a molecule ancestor portrait, a little plane) and the "EAR WAX" honey-jar label.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2;
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', serif";
const INK = "#1c1420";
const no = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

/** a tiny cartoon ear (C-shape with an inner curl) */
const earGlyph = (g: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string, line: string) => {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-6, -14); g.bezierCurveTo(8, -24, 20, -8, 12, 6); g.bezierCurveTo(8, 14, 2, 12, 2, 20); g.bezierCurveTo(2, 26, -8, 26, -8, 18);
  g.bezierCurveTo(-14, 8, -16, -6, -6, -14); g.closePath();
  g.fillStyle = fill; g.fill(); g.lineWidth = 2.6; g.strokeStyle = line; g.stroke();
  g.beginPath(); g.moveTo(-4, -6); g.bezierCurveTo(4, -12, 12, -4, 6, 4); g.bezierCurveTo(3, 8, -2, 6, -2, 12); g.stroke();
  g.restore();
};
/** warm peach wallpaper: rose pin-stripes + a diamond grid of tiny ears (tile = 0.5 m) */
export const wallpaperTex = () => ctex("earWallpaper", 512, 512, (g, r) => {
  g.fillStyle = "#ffd9c2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,${200 + Math.floor(r() * 40)},${180 + Math.floor(r() * 40)},0.25)`; g.fillRect(r() * 512, r() * 512, 3, 3); }
  for (const x of [0, 256]) { g.fillStyle = "#f6a8a0"; g.fillRect(x + 0, 0, 10, 512); g.fillStyle = "#fbe8d8"; g.fillRect(x + 14, 0, 4, 512); g.fillRect(x - 8, 0, 4, 512); }
  for (const [x, y, m] of [[128, 128, 1], [384, 384, 1], [128, 384, -1], [384, 128, -1]] as [number, number, number][]) {
    g.save(); g.translate(x, y); g.scale(m, 1); earGlyph(g, 0, 0, 2.3, "#ff9c9c", "#b84a62"); g.restore();
  }
  for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512], [256, 0], [0, 256], [512, 256], [256, 512]]) {
    g.fillStyle = "#e88a8a"; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
  }
});
/** honey floorboards (tile = 1.2 m square, 8 boards) */
export const floorTex = () => ctex("earFloor", 1024, 1024, (g, r) => {
  const n = 8, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    let y = -r() * 600;
    while (y < 1024) {
      const L = 380 + r() * 420, c = 150 + Math.floor(r() * 30);
      g.fillStyle = `rgb(${c + 70},${c - 10},${c - 80})`; g.fillRect(i * w, y, w, L);
      g.strokeStyle = "rgba(90,40,10,0.25)"; g.lineWidth = 2;
      for (let k = 0; k < 6; k++) { const xx = i * w + 10 + r() * (w - 20); g.beginPath(); g.moveTo(xx, y); g.bezierCurveTo(xx + 6, y + L * 0.3, xx - 6, y + L * 0.6, xx + 3, y + L); g.stroke(); }
      if (r() < 0.4) { g.fillStyle = "rgba(100,45,15,0.45)"; g.beginPath(); g.ellipse(i * w + w / 2, y + L / 2, 7, 11, 0, 0, TAU); g.fill(); }
      g.fillStyle = "#4a2410"; g.fillRect(i * w, y + L - 3, w, 3);
      g.fillStyle = "#3a1a0c"; g.beginPath(); g.arc(i * w + 12, y + 12, 3, 0, TAU); g.arc(i * w + w - 12, y + 12, 3, 0, TAU); g.fill();
      y += L;
    }
    g.fillStyle = "#4a2410"; g.fillRect(i * w, 0, 4, 1024);
  }
});
/** the round braided rug (concentric braids) */
export const rugTex = () => no(ctex("earRug", 1024, 1024, (g) => {
  const cols = ["#3a7ab8", "#f4e2c0", "#e8506a", "#f4e2c0", "#f2a83a", "#3a7ab8", "#f4e2c0", "#e8506a", "#2a9a8a", "#f4e2c0", "#e8506a", "#f2a83a"];
  g.clearRect(0, 0, 1024, 1024);
  const n = cols.length;
  for (let i = 0; i < n; i++) {
    const r0 = 510 * (1 - i / n);
    g.fillStyle = cols[i]; g.beginPath(); g.arc(512, 512, r0, 0, TAU); g.fill();
    // braid ticks
    g.strokeStyle = "rgba(0,0,0,0.16)"; g.lineWidth = 3;
    const rm = r0 - 510 / n / 2, k = Math.floor(rm * 0.35);
    for (let j = 0; j < k; j++) { const a = (j / k) * TAU; g.beginPath(); g.moveTo(512 + Math.cos(a) * (rm - 12), 512 + Math.sin(a) * (rm - 12)); g.lineTo(512 + Math.cos(a + 0.05) * (rm + 12), 512 + Math.sin(a + 0.05) * (rm + 12)); g.stroke(); }
    g.strokeStyle = "rgba(40,20,30,0.5)"; g.lineWidth = 3; g.beginPath(); g.arc(512, 512, r0 - 1.5, 0, TAU); g.stroke();
  }
  g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.arc(512, 512, 506, 0, TAU); g.stroke();
}));
/** a little museum label: cream card, title + optional line */
export const labelTex = (key: string, title: string, sub = "") => no(ctex("earLbl" + key, 512, 192, (g) => {
  g.fillStyle = "#fff6e2"; g.beginPath(); g.roundRect(6, 6, 500, 180, 18); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#b8882a"; g.beginPath(); g.arc(40, 40, 10, 0, TAU); g.fill();
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold ${sub ? 78 : 96}px ${SERIF}`; g.fillText(title, 256, sub ? 74 : 98, 440);
  if (sub) { g.font = `italic 38px ${SERIF}`; g.fillText(sub, 256, 146, 470); }
}));
/** the hoop's maker's badge "EARDRUM CO." (oval brass plate) */
export const badgeTex = () => no(ctex("earBadge", 512, 256, (g) => {
  g.fillStyle = "#f0c860"; g.beginPath(); g.ellipse(256, 128, 246, 118, 0, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = "#5a3a10"; g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(256, 128, 220, 96, 0, 0, TAU); g.stroke();
  g.fillStyle = "#4a2a08"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold 74px ${SERIF}`; g.fillText("EARDRUM CO.", 256, 112, 400);
  g.font = `bold 30px ${SERIF}`; g.fillText("EST. SINCE BIRTH · TAUT", 256, 172, 380);
}));
/** stencilled wall paint "SECRET TUNNEL" + a tiny "(shhh)" (transparent) */
export const stencilTex = () => no(ctex("earStencil", 1024, 256, (g) => {
  g.clearRect(0, 0, 1024, 256);
  g.fillStyle = "rgba(70,30,50,0.92)"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold 128px ${FONT}`; g.fillText("SECRET TUNNEL", 512, 98, 980);
  // stencil bridges
  g.fillStyle = "rgba(0,0,0,0)"; g.globalCompositeOperation = "destination-out";
  for (let x = 40; x < 1000; x += 66) g.fillRect(x, 92, 8, 14);
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "rgba(70,30,50,0.85)"; g.font = `italic bold 56px ${FONT}`; g.fillText("(shhh)", 512, 206);
}));
/** the slide sign "THROAT" with a down arrow (green motorway sign) */
export const throatTex = () => no(ctex("earThroat", 512, 384, (g) => {
  g.fillStyle = "#1a8a4a"; g.beginPath(); g.roundRect(8, 8, 496, 368, 36); g.fill(); g.lineWidth = 12; g.strokeStyle = "#ffffff"; g.beginPath(); g.roundRect(30, 30, 452, 324, 24); g.stroke();
  g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.roundRect(8, 8, 496, 368, 36); g.stroke();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold 108px ${FONT}`; g.fillText("THROAT", 256, 120, 420);
  g.beginPath(); g.moveTo(256, 330); g.lineTo(176, 230); g.lineTo(226, 230); g.lineTo(226, 190); g.lineTo(286, 190); g.lineTo(286, 230); g.lineTo(336, 230); g.closePath(); g.fill();
  g.font = `bold 40px ${FONT}`; g.fillText("KEEP ARMS IN", 256, 352 - 168, 400);
}));
/** the plate under the oval window hatch */
export const hatchTex = () => no(ctex("earHatch", 512, 256, (g) => {
  g.fillStyle = "#f4ecd8"; g.beginPath(); g.roundRect(6, 6, 500, 244, 16); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#c82a3a"; g.fillRect(6, 6, 500, 60);
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold 44px ${FONT}`; g.fillText("OVAL WINDOW", 256, 38, 470);
  g.fillStyle = INK; g.font = `bold 50px ${FONT}`; g.fillText("INNER EAR", 256, 118, 470); g.fillText("STAFF ONLY", 256, 186, 470);
}));
/** "HOME SWEET EAR" cross-stitch sampler */
export const samplerTex = () => no(ctex("earSampler", 512, 384, (g) => {
  g.fillStyle = "#fbf4e4"; g.fillRect(0, 0, 512, 384);
  g.fillStyle = "rgba(160,140,110,0.18)"; for (let x = 0; x < 512; x += 8) g.fillRect(x, 0, 1, 384); for (let y = 0; y < 384; y += 8) g.fillRect(0, y, 512, 1);
  g.strokeStyle = "#e8506a"; g.lineWidth = 6; g.setLineDash([10, 6]); g.strokeRect(26, 26, 460, 332); g.setLineDash([]);
  g.fillStyle = "#3a6ab0"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold 70px ${SERIF}`;
  g.fillText("HOME", 256, 92); g.fillText("SWEET", 256, 170);
  g.fillStyle = "#e8506a"; g.font = `bold 84px ${SERIF}`; g.fillText("EAR", 256, 262);
  earGlyph(g, 96, 262, 2.0, "#ffb0a8", "#b84a62"); earGlyph(g, 416, 262, 2.0, "#ffb0a8", "#b84a62");
  g.fillStyle = "#2a9a6a"; for (const x of [80, 432]) { g.beginPath(); g.arc(x, 92, 16, 0, TAU); g.fill(); }
}));
/** an oval portrait of a stern molecule ancestor (two blue balls, a monocle) */
export const portraitTex = () => no(ctex("earPortrait", 384, 512, (g) => {
  const gr = g.createRadialGradient(192, 220, 20, 192, 256, 260); gr.addColorStop(0, "#6a4a7a"); gr.addColorStop(1, "#2a1a30");
  g.fillStyle = gr; g.fillRect(0, 0, 384, 512);
  g.lineWidth = 9; g.strokeStyle = INK;
  for (const [x, y, rr] of [[150, 270, 78], [236, 222, 84]] as [number, number, number][]) { g.fillStyle = "#bfe0ff"; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(184, 300); g.lineTo(200, 250); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(214, 206, 9, 0, TAU); g.arc(262, 206, 9, 0, TAU); g.fill();
  g.lineWidth = 6; g.beginPath(); g.arc(262, 206, 24, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(284, 216); g.lineTo(300, 300); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(206, 168); g.lineTo(234, 176); g.moveTo(250, 176); g.lineTo(280, 166); g.stroke();
  g.beginPath(); g.moveTo(214, 254); g.lineTo(262, 254); g.stroke();
  g.fillStyle = "#2a1a1a"; g.beginPath(); g.moveTo(200, 140); g.lineTo(276, 140); g.lineTo(268, 90); g.lineTo(208, 90); g.closePath(); g.fill(); g.fillRect(186, 136, 104, 10);
  g.fillStyle = "#f4e2c0"; g.font = `italic bold 34px ${SERIF}`; g.textAlign = "center"; g.fillText("Great-Grandpa O₂", 192, 470, 360);
}));
/** a framed little plane over clouds */
export const planePicTex = () => no(ctex("earPlanePic", 512, 384, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, "#7ac0f0"); gr.addColorStop(1, "#ffd8b0"); g.fillStyle = gr; g.fillRect(0, 0, 512, 384);
  g.fillStyle = "#ffffff"; for (const [x, y, s] of [[90, 300, 1.2], [300, 320, 1.5], [460, 290, 1.0]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, 40 * s, 0, TAU); g.arc(x + 46 * s, y + 6, 32 * s, 0, TAU); g.arc(x - 44 * s, y + 8, 28 * s, 0, TAU); g.fill(); }
  g.save(); g.translate(256, 170); g.rotate(-0.25); g.lineWidth = 7; g.strokeStyle = INK;
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0, 0, 120, 26, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#e8506a"; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-60, 70); g.lineTo(-20, 70); g.lineTo(30, 0); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-90, -10); g.lineTo(-118, -52); g.lineTo(-96, -52); g.lineTo(-70, -12); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#3a7ab8"; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(-40 + k * 26, -4, 7, 0, TAU); g.fill(); }
  g.restore();
}));
/** "EAR WAX" honey-jar label */
export const waxTex = () => no(ctex("earWax", 512, 256, (g) => {
  g.fillStyle = "#fff4d8"; g.beginPath(); g.roundRect(6, 6, 500, 244, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#c87a10"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold 92px ${SERIF}`; g.fillText("EAR WAX", 256, 104, 460);
  g.fillStyle = INK; g.font = `italic 36px ${SERIF}`; g.fillText("homemade · do not eat", 256, 190, 460);
}));
/** the wainscot: plum panels with lighter insets (tile = one 0.5 m panel) */
export const wainTex = () => ctex("earWain", 256, 256, (g) => {
  g.fillStyle = "#9a4a5a"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#b25a6a"; g.fillRect(28, 28, 200, 200);
  g.strokeStyle = "#6a2a3a"; g.lineWidth = 8; g.strokeRect(28, 28, 200, 200);
  g.strokeStyle = "#d88a90"; g.lineWidth = 3; g.strokeRect(40, 40, 176, 176);
  g.fillStyle = "#5a2030"; g.fillRect(0, 0, 4, 256);
});
