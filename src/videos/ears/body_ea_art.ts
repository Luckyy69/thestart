// OWNER: agent b (interior / props). The painted canvas maps of "Ears"'s props + gag machines (deterministic, cached by key):
//   portraitTex(i)   THE PHOTO ROW's painted BEAN portraits at story PHOTO_AGES (baby -> kid -> teen -> adult -> grandpa), ears scaled by
//                    PHOTO_EARS (a UNIFORM scale of the cute round C-ears, never a stretch); grandpa = white tuft, round glasses, cardigan
//   cakeSideTex      the cake's cream side with white frosting drips + a pink ribbon band
//   candleTex(c)     a stubby candle's spiral stripes
//   earRulerTex      the porch ear ruler's face (yellow, ink ticks ONLY: no numbers)
//   bracketTex       the ear ruler's "+1 cm" mark (a soft glowing bracket, additive)
//   sheenTex         a soft diagonal glass sheen (additive: the photo pings)
//   woodTex(k)       soft honey-wood grain
// No text anywhere.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { EA_PAL, PHOTO_AGES, PHOTO_EARS } from "./story";

const P = EA_PAL;
const TAU = Math.PI * 2;
const INK = P.ink;

/** the portrait canvas size (px) */
export const PORT_W = 400, PORT_H = 520;
const PORT_BG = ["#ffd8e4", "#cfeede", "#cfe4ff", "#e6dcff", "#ffe6c8"];
const SHIRT = ["#fff0a8", P.tee, P.tee, "#7ab87a", P.cardi];

const blob = (g: CanvasRenderingContext2D, fill: string, lw: number, path: () => void) => {
  g.beginPath(); path(); g.fillStyle = fill; g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
};
/** one cute round C-ear (centre cx, cy, radius r; side -1 = screen-left, +1 = screen-right) */
const ear = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, side: number) => {
  blob(g, P.skin, 7, () => g.ellipse(cx, cy, r * 0.86, r, 0, 0, TAU));
  // the soft inner C curl (open toward the head)
  g.beginPath();
  if (side > 0) g.arc(cx + r * 0.08, cy, r * 0.5, -2.2, 2.2, false); else g.arc(cx - r * 0.08, cy, r * 0.5, Math.PI - 2.2, Math.PI + 2.2, false);
  g.lineWidth = 7; g.strokeStyle = P.skinDk; g.lineCap = "round"; g.stroke();
};

/** a painted BEAN portrait at photo i (0 baby .. 4 grandpa) */
export const portraitTex = (i: number) => ctex(`ea_portrait_${i}`, PORT_W, PORT_H, (g) => {
  const age = PHOTO_AGES[i], es = PHOTO_EARS[i];
  const W = PORT_W, H = PORT_H;
  // backdrop: a soft studio gradient + a faint round halo
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, PORT_BG[i]); bg.addColorStop(1, new THREE.Color(PORT_BG[i]).multiplyScalar(0.86).getStyle());
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const hl = g.createRadialGradient(W / 2, H * 0.42, 20, W / 2, H * 0.42, W * 0.62); hl.addColorStop(0, "rgba(255,255,255,0.55)"); hl.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hl; g.fillRect(0, 0, W, H);
  const cx = W / 2, hy = 236, hr = i === 0 ? 112 : 104;
  // shoulders + shirt (baby: a romper; kid / teen: the striped tee; adult: a green tee; grandpa: the mustard cardigan over a cream shirt)
  const sw = i === 0 ? 150 : 172 + 8 * age, sy = hy + hr * 0.78;
  const torso = () => { g.moveTo(cx - sw, H + 20); g.lineTo(cx - sw, sy + 90); g.quadraticCurveTo(cx - sw, sy + 18, cx - sw + 70, sy + 10); g.lineTo(cx + sw - 70, sy + 10); g.quadraticCurveTo(cx + sw, sy + 18, cx + sw, sy + 90); g.lineTo(cx + sw, H + 20); g.closePath(); };
  blob(g, SHIRT[i], 8, torso);
  g.save(); g.beginPath(); torso(); g.clip();
  if (i === 1 || i === 2) { g.fillStyle = P.teeStripe; for (let y = sy + 56; y < H; y += 52) g.fillRect(0, y, W, 18); }
  if (i === 0) { g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(cx, sy + 30, 64, 30, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  if (i === 4) {
    g.fillStyle = P.teeCuff; g.beginPath(); g.moveTo(cx - 70, sy + 6); g.lineTo(cx, sy + 130); g.lineTo(cx + 70, sy + 6); g.closePath(); g.fill();
    g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx - 70, sy + 6); g.lineTo(cx, sy + 130); g.lineTo(cx + 70, sy + 6); g.stroke();
    for (const y of [sy + 160, sy + 220]) { g.fillStyle = P.cardiBtn; g.beginPath(); g.arc(cx, y, 11, 0, TAU); g.fill(); }
    g.strokeStyle = P.cardiDk; g.lineWidth = 6; for (let x = cx - sw + 30; x < cx - 80; x += 34) { g.beginPath(); g.moveTo(x, sy + 60); g.lineTo(x, H); g.stroke(); }
    for (let x = cx + 90; x < cx + sw; x += 34) { g.beginPath(); g.moveTo(x, sy + 60); g.lineTo(x, H); g.stroke(); }
  }
  g.restore();
  // EARS (behind the head): ONE base size x PHOTO_EARS (uniform)
  const er = 40 * es, ey = hy + 6, ex = hr - 6 + er * 0.42;
  ear(g, cx - ex, ey, er, -1); ear(g, cx + ex, ey, er, 1);
  // head
  blob(g, P.skin, 8, () => g.arc(cx, hy, hr, 0, TAU));
  // hair
  if (i === 0) {
    // a baby curl on top
    g.lineWidth = 9; g.strokeStyle = P.hair; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 6, hy - hr + 4); g.bezierCurveTo(cx - 10, hy - hr - 40, cx + 34, hy - hr - 36, cx + 22, hy - hr - 10); g.stroke();
  } else if (i < 4) {
    const top = () => {
      g.moveTo(cx - hr * 0.92, hy - hr * 0.18);
      const n = 7;
      for (let k = 0; k <= n; k++) {
        const a = Math.PI + 0.25 + (k / n) * (Math.PI - 0.5), rr = hr * (1.05 + (k % 2 ? 0.1 : 0));
        g.lineTo(cx + Math.cos(a) * rr, hy + Math.sin(a) * rr);
      }
      g.lineTo(cx + hr * 0.92, hy - hr * 0.18);
      g.quadraticCurveTo(cx + hr * 0.4, hy - hr * 0.62, cx - hr * 0.1, hy - hr * 0.5);
      g.quadraticCurveTo(cx - hr * 0.6, hy - hr * 0.42, cx - hr * 0.92, hy - hr * 0.18);
      g.closePath();
    };
    blob(g, P.hair, 7, top);
  } else {
    // grandpa: a white tuft on top + two little puffs over the ears
    blob(g, P.tuft, 7, () => { g.arc(cx - 18, hy - hr + 2, 26, 0, TAU); });
    blob(g, P.tuft, 7, () => { g.arc(cx + 16, hy - hr - 6, 30, 0, TAU); });
    blob(g, P.tuft, 6, () => { g.arc(cx - hr * 0.84, hy - hr * 0.4, 22, 0, TAU); });
    blob(g, P.tuft, 6, () => { g.arc(cx + hr * 0.84, hy - hr * 0.4, 22, 0, TAU); });
  }
  // cheeks
  g.fillStyle = "rgba(255,130,140,0.35)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * hr * 0.55, hy + hr * 0.3, 24, 15, 0, 0, TAU); g.fill(); }
  // eyes (cute: round white, a big dark pupil + a highlight)
  const eyY = hy - hr * 0.08, eyX = hr * 0.36, eR = i === 0 ? 24 : 21;
  for (const s of [-1, 1]) {
    blob(g, "#fffaf2", 6, () => g.ellipse(cx + s * eyX, eyY, eR, eR * 1.1, 0, 0, TAU));
    g.fillStyle = "#1a1220"; g.beginPath(); g.arc(cx + s * eyX + 2, eyY + 3, eR * 0.56, 0, TAU); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx + s * eyX + 7, eyY - 4, eR * 0.2, 0, TAU); g.fill();
  }
  // brows (older)
  if (i >= 2) { g.strokeStyle = i === 4 ? P.tuftDk : P.hair; g.lineWidth = 8; g.lineCap = "round"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (eyX - 18), eyY - 38); g.lineTo(cx + s * (eyX + 16), eyY - 42); g.stroke(); } }
  // grandpa's ROUND GLASSES (big + round, the eyes stay cute behind them)
  if (i === 4) {
    g.lineWidth = 8; g.strokeStyle = P.glassRim;
    for (const s of [-1, 1]) { g.fillStyle = "rgba(232,246,255,0.28)"; g.beginPath(); g.arc(cx + s * eyX, eyY + 2, 36, 0, TAU); g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(cx - eyX + 36, eyY); g.quadraticCurveTo(cx, eyY - 12, cx + eyX - 36, eyY); g.stroke();
  }
  // the red nose
  blob(g, P.nose, 6, () => g.arc(cx, hy + hr * 0.18, i === 0 ? 17 : 19, 0, TAU));
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(cx - 6, hy + hr * 0.18 - 7, 5, 0, TAU); g.fill();
  // a happy smile (baby: a little open "o"-free grin)
  g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.arc(cx, hy + hr * 0.36, i === 0 ? 22 : 30, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  // a soft photo vignette
  const vg = g.createRadialGradient(W / 2, H / 2, W * 0.4, W / 2, H / 2, W * 0.85); vg.addColorStop(0, "rgba(80,40,30,0)"); vg.addColorStop(1, "rgba(80,40,30,0.22)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
});

/** the cake's side: cream + a pink ribbon band + white frosting drips from the top (u wraps round the cake, v = up) */
export const cakeSideTex = () => ctex("ea_cakeside", 1024, 256, (g, r) => {
  g.fillStyle = P.cake; g.fillRect(0, 0, 1024, 256);
  // soft sponge shading
  const sh = g.createLinearGradient(0, 0, 0, 256); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(200,150,110,0.25)"); g.fillStyle = sh; g.fillRect(0, 0, 1024, 256);
  // the ribbon band
  g.fillStyle = "#ff9ac0"; g.fillRect(0, 150, 1024, 44); g.fillStyle = "#ffd0e0"; g.fillRect(0, 156, 1024, 8);
  // dots on the band
  g.fillStyle = "#fff8ec"; for (let x = 16; x < 1024; x += 64) { g.beginPath(); g.arc(x, 182, 6, 0, TAU); g.fill(); }
  // frosting drips (the canvas top = the cake top)
  g.fillStyle = P.frost; g.fillRect(0, 0, 1024, 30);
  const n = 22;
  for (let k = 0; k < n; k++) {
    const x = (k + 0.5) * (1024 / n) + (r() - 0.5) * 12, w = 16 + r() * 10, d = 40 + r() * 60;
    g.beginPath(); g.moveTo(x - w, 20); g.lineTo(x - w * 0.8, 20 + d - w); g.arc(x - w * 0.8 + w * 0.8, 20 + d - w, w * 0.8, Math.PI, 0, true); g.lineTo(x + w, 20); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(200,170,150,0.5)"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 254); g.lineTo(1024, 254); g.stroke();
});

/** a stubby candle's stripes (spiral) on its base colour */
export const candleTex = (base: string) => ctex(`ea_candle_${base}`, 128, 128, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#fffaf0"; g.lineWidth = 16;
  for (let k = -2; k < 4; k++) { g.beginPath(); g.moveTo(k * 48, 128); g.lineTo(k * 48 + 128, 0); g.stroke(); }
});

/** the porch ear ruler's face: ruler yellow, ink ticks on BOTH long edges (long every 5th), no numbers (u across, v up) */
export const EAR_TICKS = 32;
export const earRulerTex = () => ctex("ea_earruler", 128, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, "#ffe46a"); gr.addColorStop(0.5, P.ruler); gr.addColorStop(1, "#f4c02a");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 512);
  g.fillStyle = INK;
  for (let k = 1; k < EAR_TICKS; k++) {
    const y = 512 - (k / EAR_TICKS) * 512, L = k % 5 === 0 ? 52 : 28;
    g.fillRect(0, y - 3, L, 6); g.fillRect(128 - L * 0.6, y - 3, L * 0.6, 6);
  }
});
/** the "+1 cm" mark: a soft glowing bracket (white-gold, additive; drawn opening to the right, i.e. toward the ruler) */
export const bracketTex = () => ctex("ea_bracket", 128, 256, (g) => {
  g.shadowColor = "rgba(255,220,120,1)"; g.shadowBlur = 22;
  g.strokeStyle = "rgba(255,250,220,1)"; g.lineWidth = 16; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(96, 40); g.lineTo(44, 40); g.lineTo(44, 216); g.lineTo(96, 216); g.stroke();
  g.stroke();
});
/** a soft diagonal glass sheen (additive) */
export const sheenTex = () => ctex("ea_sheen", 256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 256, 256);
  gr.addColorStop(0.3, "rgba(255,240,210,0)"); gr.addColorStop(0.45, "rgba(255,246,224,0.9)"); gr.addColorStop(0.5, "rgba(255,255,245,1)");
  gr.addColorStop(0.56, "rgba(255,246,224,0.8)"); gr.addColorStop(0.62, "rgba(255,240,210,0)"); gr.addColorStop(0.7, "rgba(255,240,210,0)");
  gr.addColorStop(0.74, "rgba(255,246,224,0.5)"); gr.addColorStop(0.78, "rgba(255,240,210,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** soft honey-wood grain (wraps) */
export const woodTex = (base: string, dark: string) => ctex(`ea_wood_${base}`, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = dark; g.lineCap = "round";
  for (let k = 0; k < 26; k++) {
    const y0 = r() * 512; g.globalAlpha = 0.12 + r() * 0.12; g.lineWidth = 2 + r() * 4;
    g.beginPath(); g.moveTo(0, y0);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.012 + k) * 6);
    g.stroke();
  }
  g.globalAlpha = 1;
});
/** a soft cosy check (the porch blanket) */
export const checkTex = (a: string, b: string) => ctex(`ea_check_${a}_${b}`, 256, 256, (g) => {
  g.fillStyle = a; g.fillRect(0, 0, 256, 256);
  g.fillStyle = b; g.globalAlpha = 0.55; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 24, 256); for (let y = 0; y < 256; y += 64) g.fillRect(0, y, 256, 24);
  g.globalAlpha = 1;
});
/** the exam lamp's lens: soft concentric Fresnel rings (multiplies the hot lens colour) */
export const fresnelTex = () => ctex("ea_fresnel", 256, 256, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  for (let k = 1; k <= 5; k++) { g.strokeStyle = `rgba(200,170,120,${0.22 + 0.04 * k})`; g.lineWidth = 5; g.beginPath(); g.arc(128, 128, k * 23, 0, TAU); g.stroke(); }
  const hl = g.createRadialGradient(100, 96, 4, 100, 96, 60); hl.addColorStop(0, "rgba(255,255,255,1)"); hl.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hl; g.fillRect(0, 0, 256, 256);
});
