// OWNER: agent b (interior). Canvas2D drawings for the props (props_hq.ts / props_place.ts): the EYES screen (what BEAN sees from
// the stage: the hall audience STARING at us, a cheeky kid pointing; RED ALERT = a flashing red frame + a warning triangle),
// the FIRE plate, the sheet music (notes only), the bench's star backboard, the WET FLOOR pictogram cone face (no text),
// generic science-fair posters (shapes only), the beetle tray. Static ones are cached (ctex); the screen redraws on change (Dyn).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { INK, txt, rr, rnd } from "./props_tex";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
const SKIN = ["#ffd8b8", "#f2b98e", "#c98a5e", "#8a5a3a", "#ffe2c8", "#e0a070"];
const HAIR = ["#3a2418", "#d8a040", "#1e1a22", "#a84a24", "#5a3a22", "#f0d080"];
const SHIRT = ["#3a8ae8", "#e8453c", "#58c27a", "#ffd23a", "#a86ae8", "#ff8a3a"];
/** one audience bean head staring straight at us (x, y = head centre, s = head height) */
const kid = (g: G, x: number, y: number, s: number, seed: number, o: { point?: boolean; ooh?: boolean } = {}) => {
  const sk = SKIN[Math.floor(rnd(seed, 1) * SKIN.length)], hr = HAIR[Math.floor(rnd(seed, 2) * HAIR.length)], sh = SHIRT[Math.floor(rnd(seed, 3) * SHIRT.length)];
  const w = s * 0.82, lw = Math.max(2, s * 0.045);
  // shoulders
  g.fillStyle = sh; g.beginPath(); g.ellipse(x, y + s * 0.95, w * 0.95, s * 0.42, 0, Math.PI, TAU); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  if (o.point) { // an arm up, pointing at us (foreshortened: a fist + a finger toward the lens)
    g.fillStyle = sh; rr(g, x + w * 0.55, y + s * 0.1, x + w * 0.95, y + s * 0.85, s * 0.15); g.fill(); g.stroke();
    ell(g, x + w * 0.75, y + s * 0.02, s * 0.2, s * 0.18, sk, lw); ell(g, x + w * 0.75, y - s * 0.02, s * 0.08, s * 0.08, sk, lw);
  }
  ell(g, x, y, w / 2, s / 2, sk, lw);
  // hair (a cap of colour, a few styles)
  const st = Math.floor(rnd(seed, 4) * 4);
  g.fillStyle = hr; g.beginPath();
  if (st === 0) { g.ellipse(x, y - s * 0.2, w * 0.52, s * 0.34, 0, Math.PI, TAU); }
  else if (st === 1) { g.ellipse(x, y - s * 0.22, w * 0.56, s * 0.32, 0, Math.PI * 0.9, Math.PI * 2.1); }
  else if (st === 2) { for (let k = 0; k < 5; k++) g.ellipse(x - w * 0.4 + k * w * 0.2, y - s * 0.38, s * 0.14, s * 0.14, 0, 0, TAU); }
  else { g.ellipse(x, y - s * 0.25, w * 0.5, s * 0.26, 0, Math.PI, TAU); g.rect(x - w * 0.52, y - s * 0.28, w * 0.14, s * 0.5); g.rect(x + w * 0.38, y - s * 0.28, w * 0.14, s * 0.5); }
  g.fill();
  if (o.point) { g.fillStyle = "#e8453c"; g.beginPath(); g.ellipse(x, y - s * 0.3, w * 0.5, s * 0.22, 0, Math.PI, TAU); g.fill(); g.fillRect(x - w * 0.62, y - s * 0.32, w * 0.3, s * 0.07); }
  // the STARE: big round eyes, pupils dead centre
  for (const sx of [-1, 1]) { ell(g, x + sx * w * 0.2, y + s * 0.02, s * 0.15, s * 0.17, "#ffffff", lw * 0.8); ell(g, x + sx * w * 0.2, y + s * 0.04, s * 0.065, s * 0.075, INK); ell(g, x + sx * w * 0.2 - s * 0.02, y + s * 0.0, s * 0.02, s * 0.02, "#ffffff"); }
  g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.lineCap = "round";
  if (o.ooh || o.point) ell(g, x, y + s * 0.3, s * 0.07, s * 0.09, "#7a1a2a", lw * 0.8);
  else { g.beginPath(); g.moveTo(x - s * 0.08, y + s * 0.3); g.lineTo(x + s * 0.08, y + s * 0.3); g.stroke(); }
};
/** THE EYES screen: the hall audience staring up at BEAN (alarm 0..1, flash 0/1 = the red frame's frame-pair blink) */
export const drawEyes = (g: G, W: number, H: number, alarm: number, flash: number) => {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#3a2a4a"); bg.addColorStop(1, "#1a1424"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // the hall's tall windows glowing gold at the sides + a warm haze
  for (const x of [W * 0.06, W * 0.9]) { const gr = g.createLinearGradient(x, 0, x + W * 0.06, 0); gr.addColorStop(0, "rgba(255,200,110,0.7)"); gr.addColorStop(1, "rgba(255,170,90,0.25)"); g.fillStyle = gr; g.fillRect(x, H * 0.04, W * 0.05, H * 0.5); }
  const hz = g.createRadialGradient(W / 2, H * 0.15, 0, W / 2, H * 0.15, W * 0.7); hz.addColorStop(0, "rgba(255,190,120,0.35)"); hz.addColorStop(1, "rgba(255,190,120,0)"); g.fillStyle = hz; g.fillRect(0, 0, W, H);
  // three rows of staring kids (back to front), chair backs between
  const rows: [number, number, number][] = [[H * 0.3, H * 0.15, 9], [H * 0.5, H * 0.22, 7], [H * 0.76, H * 0.32, 5]];
  rows.forEach(([y, s, n], ri) => {
    for (let k = 0; k < n; k++) {
      const x = W * (0.5 + (k - (n - 1) / 2) * (0.92 / n)) + (ri % 2 ? W * 0.02 : 0);
      kid(g, x, y, s, ri * 17 + k * 3 + 1, { point: ri === 2 && k === 3, ooh: rnd(ri * 7 + k, 9) > 0.7 });
    }
    g.fillStyle = "#2a5ab8"; g.strokeStyle = INK; g.lineWidth = 3; rr(g, 0, y + s * 1.05, W, y + s * 1.2, 6); g.fill(); g.stroke();
  });
  // screen sheen + scanlines
  g.fillStyle = "rgba(255,255,255,0.05)"; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
  const sh = g.createLinearGradient(0, 0, W, H); sh.addColorStop(0, "rgba(255,255,255,0.16)"); sh.addColorStop(0.35, "rgba(255,255,255,0)"); g.fillStyle = sh; g.fillRect(0, 0, W, H);
  // RED ALERT: a red wash + a thick flashing frame + a warning triangle top-right (big shapes, no small text)
  if (alarm > 0.01) {
    g.fillStyle = `rgba(255,30,40,${0.18 * alarm})`; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = Math.min(1, alarm);
    g.lineWidth = 34; g.strokeStyle = flash ? "#ff2a2a" : "#8a1018"; g.strokeRect(17, 17, W - 34, H - 34);
    const tx = W - 120, ty = 105;
    g.beginPath(); g.moveTo(tx, ty - 70); g.lineTo(tx + 75, ty + 58); g.lineTo(tx - 75, ty + 58); g.closePath(); g.fillStyle = flash ? "#ffd23a" : "#c89a20"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
    txt(g, "!", tx, ty + 12, 96, INK); g.restore();
  }
};
/** the "FIRE" plate (desk front) */
export const firePlateTex = () => ctex("bl_fireplate", 1024, 360, (g) => {
  g.fillStyle = "#241726"; rr(g, 0, 0, 1024, 360, 60); g.fill();
  g.fillStyle = "#ffcc1e"; rr(g, 18, 18, 1006, 342, 46); g.fill();
  g.save(); rr(g, 18, 18, 1006, 342, 46); g.clip(); g.fillStyle = "#1d1a20"; for (let k = -6; k < 16; k++) { g.beginPath(); g.moveTo(k * 90, 0); g.lineTo(k * 90 + 40, 0); g.lineTo(k * 90 + 40 - 360, 360); g.lineTo(k * 90 - 360, 360); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = "#e8302a"; rr(g, 70, 58, 954, 302, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  txt(g, "FIRE!", 512, 186, 210, "#ffffff", undefined, 18, INK);
});
/** sheet music on the stand: staves + note heads, no text */
export const sheetTex = () => ctex("bl_sheet", 512, 384, (g) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 384); g.strokeStyle = "#3a3040"; g.lineWidth = 3;
  for (let s = 0; s < 4; s++) { const y0 = 50 + s * 85; for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(24, y0 + l * 11); g.lineTo(488, y0 + l * 11); g.stroke(); }
    for (let k = 0; k < 9; k++) { const x = 60 + k * 48, y = y0 + 44 - Math.floor(rnd(s * 9 + k, 2) * 9) * 5.5; ell(g, x, y, 9, 7, "#241726", 0, INK, -0.4); g.beginPath(); g.moveTo(x + 8, y); g.lineTo(x + 8, y - 34); g.stroke(); } }
  g.fillStyle = "rgba(255,120,120,0.0)";
});
/** the acts' bench backboard: painted stars on royal blue */
export const starBoardTex = () => ctex("bl_starboard", 1024, 128, (g) => {
  g.fillStyle = "#2f5fd0"; g.fillRect(0, 0, 1024, 128);
  const star = (x: number, y: number, r: number, c: string) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.45 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); };
  for (let k = 0; k < 9; k++) star(60 + k * 113, 64 + (k % 2 ? -10 : 10), 34, ["#ffd23a", "#ffffff", "#ff8ad0"][k % 3]);
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 1024, 10); g.fillRect(0, 118, 1024, 10);
});
/** the WET FLOOR cone's face: a slipping-figure pictogram only (no text) */
export const wetTex = () => ctex("bl_wet", 256, 256, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 256, 256);
  g.beginPath(); g.moveTo(128, 30); g.lineTo(226, 210); g.lineTo(30, 210); g.closePath(); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  g.lineCap = "round"; g.lineWidth = 11; ell(g, 112, 96, 13, 13, INK);
  g.beginPath(); g.moveTo(118, 112); g.lineTo(134, 152); g.lineTo(162, 172); g.moveTo(134, 152); g.lineTo(108, 178); g.moveTo(122, 124); g.lineTo(150, 120); g.moveTo(122, 124); g.lineTo(98, 140); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(70, 192); g.lineTo(190, 192); g.stroke();
});
/** a generic science-fair poster (big shapes: a sun + planets, a plant + arrows, a bar chart) */
export const posterTex = (k: number) => ctex(`bl_sfposter${k}`, 384, 512, (g) => {
  g.fillStyle = ["#fff6d8", "#e8f6ff", "#f0ffe8"][k % 3]; g.fillRect(0, 0, 384, 512); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 376, 504);
  g.fillStyle = ["#e8453c", "#3a8ae8", "#58c27a"][k % 3]; g.fillRect(20, 24, 344, 56);
  if (k % 3 === 0) { ell(g, 100, 250, 60, 60, "#ffd23a", 6); [[210, 200, 18, "#3a8ae8"], [270, 280, 26, "#e8453c"], [320, 190, 14, "#58c27a"]].forEach(([x, y, r, c]) => ell(g, x as number, y as number, r as number, r as number, c as string, 5)); }
  else if (k % 3 === 1) { [[60, 130], [140, 210], [220, 160], [300, 280]].forEach(([h, _], i) => { g.fillStyle = ["#3a8ae8", "#ffd23a", "#e8453c", "#58c27a"][i]; g.fillRect(50 + i * 75, 420 - h, 55, h); g.strokeRect(50 + i * 75, 420 - h, 55, h); }); }
  else { g.fillStyle = "#58c27a"; g.beginPath(); g.ellipse(150, 230, 50, 24, -0.6, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.ellipse(230, 210, 50, 24, 0.6, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(190, 400); g.lineTo(190, 220); g.stroke(); g.fillStyle = "#a86a3a"; g.fillRect(140, 380, 100, 60); g.strokeRect(140, 380, 100, 60); }
  for (let l = 0; l < 3; l++) { g.fillStyle = "#c8c0b0"; g.fillRect(40, 452 + l * 16, 300 - l * 60, 8); }
});
/** the naturalist's beetle tray: pinned beetles on cream card */
export const beetleTex = () => ctex("bl_beetles", 512, 384, (g) => {
  g.fillStyle = "#f4ecd8"; g.fillRect(0, 0, 512, 384); g.lineWidth = 3;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 70 + c * 124, y = 70 + r * 120, col = ["#2a6a4a", "#8a2a1a", "#2a3a8a", "#6a4a1a", "#1a1a1a", "#a8781a"][(r * 4 + c) % 6];
    g.strokeStyle = "#241726"; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y - 6 + k * 12); g.lineTo(x + s * 30, y - 16 + k * 18); g.stroke(); }
    ell(g, x, y, 18, 26, col, 3); ell(g, x, y - 30, 10, 9, col, 3); g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x, y + 26); g.stroke();
    ell(g, x - 5, y - 6, 4, 8, "rgba(255,255,255,0.4)");
  }
});
export const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ============================================================ "Blind Spot" (agent b)
const BS_FONT = "'Inter Display', Inter, 'Arial Black', 'DejaVu Sans', sans-serif";
/** fit a word into maxW at most `size` px (Inter Display Black), centred at (x, y); returns the used size */
const fitWord = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string, stroke = 0, sc = INK) => {
  g.save(); g.font = `900 ${size}px ${BS_FONT}`; const w = g.measureText(s).width; const k = Math.min(1, maxW / w);
  g.font = `900 ${size * k}px ${BS_FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.lineWidth = stroke * k; g.strokeStyle = sc; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y); g.restore(); return size * k;
};
/** THE "BLIND SPOT" sign's enamel face (W x H px): cream enamel, a red band, a bulb rail (the bulbs are 3D), chunky inked letters */
export const BS_SIGN_PX = { w: 2048, h: 574 };
export const blindSpotSignTex = () => clampT(ctex("bs_blindspot_sign", BS_SIGN_PX.w, BS_SIGN_PX.h, (g) => {
  const { w, h } = BS_SIGN_PX;
  g.fillStyle = "#c8243a"; rr(g, 0, 0, w, h, 70); g.fill();
  g.fillStyle = "#fff4dc"; rr(g, 70, 70, w - 70, h - 70, 40); g.fill();
  g.lineWidth = 14; g.strokeStyle = INK; rr(g, 7, 7, w - 7, h - 7, 66); g.stroke(); rr(g, 70, 70, w - 70, h - 70, 40); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.35)"; rr(g, 100, 92, w - 100, 150, 26); g.fill();
  fitWord(g, "BLIND SPOT", w / 2 + 4, h / 2 + 10, 330, w - 260, "#3a2a6a", 0);
  fitWord(g, "BLIND SPOT", w / 2, h / 2 + 4, 330, w - 260, INK, 44, INK); // (QA fix B14) a fat ink rim, not a yellow halo
  fitWord(g, "BLIND SPOT", w / 2, h / 2 + 4, 330, w - 260, "#d81c32", 0); // (QA fix B14) the sign face is unlit now: a true red
}));
/** the hand-lettered cardboard "NO SENSORS" sign (for cast's fixer, optional helper): draw into a w x h box at (0, 0) */
export const drawNoSensorsSign = (g: G, w: number, h: number) => {
  g.save();
  g.fillStyle = "#d8a868"; g.beginPath(); g.moveTo(w * 0.02, h * 0.06); g.lineTo(w * 0.97, 0); g.lineTo(w, h * 0.95); g.lineTo(w * 0.03, h); g.closePath(); g.fill();
  g.lineWidth = Math.max(4, w * 0.012); g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "rgba(120,80,40,0.35)"; g.lineWidth = w * 0.006; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(w * 0.05, (h * i) / 6); g.lineTo(w * 0.95, (h * i) / 6 - h * 0.02); g.stroke(); }
  fitWord(g, "NO", w / 2, h * 0.3, h * 0.34, w * 0.8, INK);
  fitWord(g, "SENSORS", w / 2, h * 0.7, h * 0.34, w * 0.9, INK);
  g.strokeStyle = "#e0242a"; g.lineWidth = w * 0.02; g.lineCap = "round"; g.beginPath(); g.moveTo(w * 0.1, h * 0.92); g.quadraticCurveTo(w * 0.5, h * 0.86, w * 0.9, h * 0.9); g.stroke();
  g.restore();
};
/** THE FLOATING PATCH (street, shot 10): a neat square of painted "street" (sky + a cloud bit, the red / cream awning stripes lower
 *  right, a pastel wall lower left), a faint 1 px seam border + four tape-like corners: slightly too neat (the gag) */
export const patchTex = () => clampT(ctex("bs_patch", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, "#7ab4ee"); gr.addColorStop(1, "#c8e4ff");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffffff"; for (const [x, y, r] of [[120, 120, 50], [175, 100, 60], [235, 125, 45]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#f2b8c8"; g.beginPath(); g.moveTo(0, 270); g.lineTo(230, 300); g.lineTo(230, 512); g.lineTo(0, 512); g.closePath(); g.fill();
  g.fillStyle = "#4a6aa8"; g.fillRect(60, 350, 90, 90); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(60, 350, 90, 90);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fff4dc" : "#e0303a"; g.beginPath(); g.moveTo(230 + i * 50, 250 - i * 8); g.lineTo(280 + i * 50, 242 - i * 8); g.lineTo(280 + i * 50, 420); g.lineTo(230 + i * 50, 420); g.closePath(); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(230, 250); g.lineTo(530, 202); g.stroke();
  g.globalAlpha = 0.12; g.strokeStyle = "#ffffff"; g.lineWidth = 6; for (let i = 0; i < 26; i++) { g.beginPath(); g.moveTo(0, i * 20); g.lineTo(512, i * 20 + 8); g.stroke(); } g.globalAlpha = 1;
  g.lineWidth = 3; g.strokeStyle = "rgba(36,23,38,0.55)"; g.strokeRect(2, 2, 508, 508);
  g.fillStyle = "rgba(240,226,180,0.85)";
  for (const [x, y, a] of [[0, 0, 0.785], [512, 0, -0.785], [512, 512, 0.785], [0, 512, -0.785]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-60, -16, 120, 32); g.restore(); }
}));
/** the striped popcorn tub's paper (red / cream stripes, no words) */
export const tubTex = () => ctex("bs_tub", 256, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4dc" : "#e0303a"; g.fillRect(i * 32, 0, 32, 128); } });
