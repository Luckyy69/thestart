// OWNER: agent a (sets). "Blink Blackout" painted textures (Canvas2D, cached by key, drawn once, no words anywhere):
//   THE PROMENADE: sandstone paving flags, the sea wall's blocks, sand, the sea's ripple marks, the surf foam band, beach-hut stripes, bunting.
//   THE EDITING ROOM: walnut panelling, the coffered ceiling, wordless poster art, the eye-window view (golden sky + the low sun + roofs).
// (sand + sea ripples adapted from src/videos/pulse/sets_putex.ts)
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const INK = "#241726";
const U = (r: () => number, a: number, b: number) => a + (b - a) * r();
/** draw f at (x, y) and at its wrapped copies (seamless tiles) */
const wrap = (W: number, H: number, x: number, y: number, m: number, f: (x: number, y: number) => void) => {
  for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) { const X = x + dx, Y = y + dy; if (X > -m && X < W + m && Y > -m && Y < H + m) f(X, Y); }
};
const blotch = (g: G, W: number, H: number, r: () => number, n: number, r0: number, r1: number, cols: string[]) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, R = U(r, r0, r1), c = cols[Math.floor(r() * cols.length)];
    wrap(W, H, x, y, R, (X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(X - R, Y - R, 2 * R, 2 * R); });
  }
};
const speck = (g: G, W: number, H: number, r: () => number, n: number, dark: string, light: string, a0 = 0.12, a1 = 0.35) => {
  for (let i = 0; i < n; i++) { g.fillStyle = (r() < 0.55 ? dark : light).replace("A", U(r, a0, a1).toFixed(2)); g.fillRect(r() * W, r() * H, U(r, 1, 2.6), U(r, 1, 2.6)); }
};

// ============================================================================ THE PROMENADE
/** sandstone PAVING flags (tile 2 x 2 m, 512 px / m): staggered rows of warm flags (0.5 m deep, 0.5-1 m long), soft ink seams, worn
 *  centres, speckle. Neutral warm field: the material colour tints it. */
export const pavingTex = () => ctex("blPaving", 1024, 1024, (g, r) => {
  const S = 1024, P = 256;   // 0.5 m rows
  g.fillStyle = "#f4e4cc"; g.fillRect(0, 0, S, S);
  for (let row = 0; row < 4; row++) {
    let x = row % 2 ? -P * 0.5 : 0;
    while (x < S) {
      const w = r() < 0.5 ? P : P * 1.5, y = row * P, tint = U(r, -1, 1);
      g.fillStyle = tint > 0 ? `rgba(255,236,200,${0.25 * tint})` : `rgba(196,150,100,${-0.22 * tint})`;
      wrap(S, S, x, y, S, (X, Y) => g.fillRect(X, Y, w, P));
      // a soft worn sheen in the middle of the flag
      const cx = x + w / 2, cy = y + P / 2;
      wrap(S, S, cx, cy, P, (X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, P * 0.55); gr.addColorStop(0, "rgba(255,248,230,0.18)"); gr.addColorStop(1, "rgba(255,248,230,0)"); g.fillStyle = gr; g.fillRect(X - P, Y - P, 2 * P, 2 * P); });
      // the seam (ink, slightly uneven) + a darker AO lip under it
      g.strokeStyle = "rgba(120,80,50,0.35)"; g.lineWidth = 9;
      wrap(S, S, x, y, S, (X, Y) => { g.strokeRect(X + 3, Y + 3, w - 6, P - 6); });
      g.strokeStyle = "rgba(36,23,38,0.62)"; g.lineWidth = 3.2;
      wrap(S, S, x, y, S, (X, Y) => { g.beginPath(); g.moveTo(X, Y + U(r, -1, 1)); g.lineTo(X + w, Y + U(r, -1, 1)); g.moveTo(X, Y); g.lineTo(X + U(r, -1.5, 1.5), Y + P); g.stroke(); });
      x += w;
    }
  }
  speck(g, S, S, r, 14000, "rgba(140,96,60,A)", "rgba(255,252,240,A)");
  for (let i = 0; i < 40; i++) { const x = r() * S, y = r() * S; g.fillStyle = "rgba(150,110,80,0.22)"; g.beginPath(); g.ellipse(x, y, U(r, 3, 9), U(r, 2, 6), r() * 3, 0, TAU); g.fill(); }
});
/** the SEA WALL's sandstone blocks (tile 2 x 1 m): courses 0.33 m high, staggered, ink joints, weathering streaks */
export const seaWallTex = () => ctex("blSeaWall", 1024, 512, (g, r) => {
  const W = 1024, H = 512, C = H / 3;
  g.fillStyle = "#ecd2ac"; g.fillRect(0, 0, W, H);
  for (let row = 0; row < 3; row++) {
    let x = row % 2 ? -170 : 0;
    while (x < W) {
      const w = U(r, 260, 380), t = U(r, -1, 1);
      g.fillStyle = t > 0 ? `rgba(255,236,206,${0.3 * t})` : `rgba(180,130,90,${-0.25 * t})`;
      wrap(W, H, x, row * C, W, (X, Y) => g.fillRect(X, Y, w, C));
      g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 4;
      wrap(W, H, x, row * C, W, (X, Y) => { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + w, Y); g.moveTo(X, Y); g.lineTo(X, Y + C); g.stroke(); });
      x += w;
    }
  }
  for (let i = 0; i < 40; i++) { const x = r() * W; g.fillStyle = `rgba(150,110,90,${U(r, 0.05, 0.14)})`; g.fillRect(x, 0, U(r, 3, 12), H); }
  speck(g, W, H, r, 7000, "rgba(140,96,60,A)", "rgba(255,250,236,A)");
});
/** sand: fine warm speckle + a few shell crumbs (tile 2 m) */
export const sandTex = () => ctex("blSand", 1024, 1024, (g, r) => {
  g.fillStyle = "#f4e2c0"; g.fillRect(0, 0, 1024, 1024);
  blotch(g, 1024, 1024, r, 26, 60, 180, ["rgba(220,180,120,0.25)", "rgba(255,245,225,0.25)"]);
  speck(g, 1024, 1024, r, 9000, "rgba(150,110,70,A)", "rgba(255,255,245,A)", 0.15, 0.5);
  for (let i = 0; i < 30; i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = r() < 0.5 ? "rgba(255,236,226,0.9)" : "rgba(240,200,190,0.9)"; g.beginPath(); g.ellipse(x, y, U(r, 3, 6), U(r, 2, 4), r() * 3, 0, TAU); g.fill(); }
});
/** the sea's ripple marks: a light grey field (x vertex colour) with short white crest arcs + darker troughs (tile 8 m) */
export const seaTex = () => ctex("blSea", 1024, 1024, (g, r) => {
  const S = 1024;
  g.fillStyle = "#cfd6de"; g.fillRect(0, 0, S, S);
  g.lineCap = "round";
  for (let i = 0; i < 520; i++) {
    const x = r() * S, y = r() * S, w = U(r, 16, 46), sag = w * U(r, 0.12, 0.3), lw = U(r, 2.5, 4.5);
    wrap(S, S, x, y, w, (X, Y) => {
      g.strokeStyle = "rgba(70,90,130,0.35)"; g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(X - w / 2, Y + lw * 1.4); g.quadraticCurveTo(X, Y + lw * 1.4 - sag * 2, X + w / 2, Y + lw * 1.4); g.stroke();
      g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = lw; g.beginPath(); g.moveTo(X - w / 2, Y); g.quadraticCurveTo(X, Y - sag * 2, X + w / 2, Y); g.stroke();
    });
  }
});
/** THE SURF: a white foam band (u along the shore, tile 6 m; v 0 = the scalloped front on the sand .. 1 = out at sea): alpha 0 on the sand
 *  side, the bubbly foam lace, then clear shallow turquoise fading into the sea */
export const surfTex = () => ctex("blSurf", 2048, 512, (g, r) => {
  const W = 2048, H = 512;
  g.clearRect(0, 0, W, H);
  const front = (x: number) => 70 + 18 * Math.sin((x / W) * TAU * 3) + 10 * Math.sin((x / W) * TAU * 7 + 1.3);
  // the shallow turquoise behind the foam, fading out to the sea
  for (let x = 0; x < W; x += 4) {
    const y0 = front(x), gr = g.createLinearGradient(0, y0, 0, H);
    gr.addColorStop(0, "rgba(150,236,230,0.85)"); gr.addColorStop(0.35, "rgba(90,200,214,0.55)"); gr.addColorStop(1, "rgba(60,170,200,0)");
    g.fillStyle = gr; g.fillRect(x, y0, 4, H - y0);
  }
  // the wet-sand sheen in front of the foam
  for (let x = 0; x < W; x += 4) { const y0 = front(x), gr = g.createLinearGradient(0, y0 - 40, 0, y0); gr.addColorStop(0, "rgba(200,150,100,0)"); gr.addColorStop(1, "rgba(190,140,96,0.45)"); g.fillStyle = gr; g.fillRect(x, y0 - 40, 4, 40); }
  // the foam: a solid lacy band + bubbles + a second softer crest line further out
  g.fillStyle = "rgba(255,255,255,0.97)";
  g.beginPath(); g.moveTo(0, front(0));
  for (let x = 0; x <= W; x += 8) g.lineTo(x, front(x));
  for (let x = W; x >= 0; x -= 8) g.lineTo(x, front(x) + 26 + 10 * Math.sin(x * 0.03));
  g.closePath(); g.fill();
  g.strokeStyle = INK; g.globalAlpha = 0.35; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 8) (x ? g.lineTo(x, front(x)) : g.moveTo(x, front(x))); g.stroke(); g.globalAlpha = 1;
  for (let i = 0; i < 900; i++) { const x = r() * W, y = front(x) + 20 + U(r, 0, 70) * r(); g.fillStyle = `rgba(255,255,255,${U(r, 0.5, 0.95)})`; g.beginPath(); g.arc(x, y, U(r, 2, 7), 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 7; g.lineCap = "round";
  for (let x = 0; x < W; x += 90) { const y = front(x) + 150 + 20 * Math.sin(x * 0.01); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 8, x + 80, y); g.stroke(); }
});
/** beach-hut planks: vertical boards (u = 1 m, 4 boards) with ink seams; the stripes are the vertex colour */
export const hutTex = () => ctex("blHut", 256, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "200,190,180"},0.25)`; g.fillRect(i * 64, 0, 64, 256); g.fillStyle = "rgba(36,23,38,0.55)"; g.fillRect(i * 64, 0, 3, 256); }
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(160,140,130,0.15)"; g.fillRect(r() * 256, r() * 256, 1.5, U(r, 10, 40)); }
});
/** a soft round dot (stars, glints) */
export const softDot = () => ctex("blSoftDot", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.clearRect(0, 0, 128, 128); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
/** a little 4-point twinkle star (night stars) */
export const starTex = () => ctex("blStar", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 40); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#ffffff"; g.beginPath();
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU - Math.PI / 2, R = k % 2 ? 9 : 46; g.lineTo(64 + Math.cos(a) * R, 64 + Math.sin(a) * R); }
  g.closePath(); g.fill();
});

// ============================================================================ THE EDITING ROOM
/** walnut PANELLING (tile 1 m wide x 1 m): raised panels with bevel highlights + grain, ink frame lines */
export const panelTex = () => ctex("blPanel", 512, 512, (g, r) => {
  const S = 512;
  g.fillStyle = "#9a603a"; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 70; k++) { g.strokeStyle = `rgba(${r() < 0.6 ? "70,36,18" : "220,160,110"},${U(r, 0.12, 0.3)})`; g.lineWidth = U(r, 1, 3); const x = r() * S; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + U(r, -12, 12), 170, x + U(r, -12, 12), 340, x, S); g.stroke(); }
  // the raised panel: inset 40 px; top-left bevel light, bottom-right bevel dark
  const a = 44, b = S - 44;
  g.fillStyle = "rgba(255,210,160,0.22)"; g.beginPath(); g.moveTo(a, a); g.lineTo(b, a); g.lineTo(b - 18, a + 18); g.lineTo(a + 18, a + 18); g.lineTo(a + 18, b - 18); g.lineTo(a, b); g.closePath(); g.fill();
  g.fillStyle = "rgba(40,16,8,0.35)"; g.beginPath(); g.moveTo(b, b); g.lineTo(a, b); g.lineTo(a + 18, b - 18); g.lineTo(b - 18, b - 18); g.lineTo(b - 18, a + 18); g.lineTo(b, a); g.closePath(); g.fill();
  g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 4; g.strokeRect(a, a, b - a, b - a); g.lineWidth = 2.5; g.strokeRect(a + 18, a + 18, b - a - 36, b - a - 36);
  g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = 5; g.strokeRect(2, 2, S - 4, S - 4);
});
/** the COFFERED ceiling (tile 1 m): a sunken plum-brown coffer, walnut ribs, a little brass rosette */
export const cofferTex = () => ctex("blCoffer", 512, 512, (g) => {
  const S = 512;
  g.fillStyle = "#7a4a30"; g.fillRect(0, 0, S, S);
  g.fillStyle = "#4a2a2a"; g.fillRect(56, 56, S - 112, S - 112);
  g.fillStyle = "#3a2028"; g.fillRect(86, 86, S - 172, S - 172);
  g.fillStyle = "rgba(255,200,150,0.18)"; g.fillRect(56, 56, S - 112, 14); g.fillRect(56, 56, 14, S - 112);
  g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(56, 56, S - 112, S - 112); g.lineWidth = 3; g.strokeRect(86, 86, S - 172, S - 172);
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(S / 2, S / 2, 26, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = "#f8d870"; g.beginPath(); g.arc(S / 2 - 6, S / 2 - 6, 9, 0, TAU); g.fill();
});
/** a wordless vintage POSTER (art-deco shapes only: no text, no logos). kind: 0 a sunrise over waves, 1 a big eye + rays, 2 a film reel */
export const posterTex = (kind: number) => ctex("blPoster" + kind, 384, 576, (g, r) => {
  const W = 384, H = 576, pal = [["#ffd890", "#ff8a5c", "#3ab8c8", "#1c2450"], ["#f8e8c8", "#e85a5a", "#ffc83a", "#2a3a6a"], ["#2a3a6a", "#ffd870", "#ff7a8a", "#f8f0e0"]][kind % 3];
  g.fillStyle = pal[0]; g.fillRect(0, 0, W, H);
  if (kind % 3 === 0) {
    g.fillStyle = pal[1]; g.beginPath(); g.arc(W / 2, H * 0.55, 110, Math.PI, 0); g.fill();
    for (let k = 0; k < 9; k++) { const a = Math.PI + (k + 0.5) * (Math.PI / 9); g.strokeStyle = pal[1]; g.lineWidth = 10; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 130, H * 0.55 + Math.sin(a) * 130); g.lineTo(W / 2 + Math.cos(a) * 180, H * 0.55 + Math.sin(a) * 180); g.stroke(); }
    for (let j = 0; j < 4; j++) { g.fillStyle = j % 2 ? pal[2] : pal[3]; g.fillRect(0, H * 0.55 + j * 60, W, 60); g.fillStyle = pal[0]; for (let x = 0; x < W; x += 48) { g.beginPath(); g.arc(x + 24, H * 0.55 + j * 60, 24, 0, Math.PI); g.fill(); } }
  } else if (kind % 3 === 1) {
    g.fillStyle = pal[2]; for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2 + Math.cos(a) * 400, H / 2 + Math.sin(a) * 400); g.lineTo(W / 2 + Math.cos(a + 0.18) * 400, H / 2 + Math.sin(a + 0.18) * 400); g.fill(); }
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(W / 2, H / 2, 140, 80, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.fillStyle = pal[1]; g.beginPath(); g.arc(W / 2, H / 2, 58, 0, TAU); g.fill(); g.fillStyle = pal[3]; g.beginPath(); g.arc(W / 2, H / 2, 28, 0, TAU); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(W / 2 - 18, H / 2 - 18, 12, 0, TAU); g.fill();
  } else {
    g.fillStyle = pal[1]; g.beginPath(); g.arc(W / 2, H * 0.45, 130, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.fillStyle = pal[0]; for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; g.beginPath(); g.arc(W / 2 + Math.cos(a) * 75, H * 0.45 + Math.sin(a) * 75, 30, 0, TAU); g.fill(); }
    g.beginPath(); g.arc(W / 2, H * 0.45, 18, 0, TAU); g.fill();
    g.fillStyle = pal[2]; g.fillRect(0, H * 0.78, W, 40); g.fillStyle = pal[3]; for (let x = 10; x < W; x += 34) g.fillRect(x, H * 0.78 + 10, 18, 20);
  }
  for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(255,255,255,${U(r, 0.03, 0.12)})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.strokeStyle = "#fff4dc"; g.lineWidth = 16; g.strokeRect(8, 8, W - 16, H - 16);
});
/** THE VIEW out of his eye windows (a 6 x 3 m board just behind the back wall, 341 px / m): the golden-hour sky (peach low -> lilac high),
 *  THE LOW SUN (a visible source: a small disc + soft halo at (sunU, sunV)), a far sea line (horizonV) with a glitter path under the sun, a
 *  row of hazy promenade roofs whose tops sit just over the window sills (roofV). u 0..1 left -> right, v 0 bottom .. 1 top. */
export const eyeViewTex = (sunU: number, sunV: number, horizonV: number, roofV: number) => ctex(`blEyeView_${sunU.toFixed(3)}_${sunV.toFixed(3)}_${horizonV.toFixed(3)}_${roofV.toFixed(3)}`, 2048, 1024, (g, r) => {
  const W = 2048, H = 1024, py = (v: number) => (1 - v) * H;
  const sky = g.createLinearGradient(0, H, 0, 0);
  sky.addColorStop(0, "#ffc890"); sky.addColorStop(1 - horizonV, "#ffc890"); sky.addColorStop(Math.min(0.99, 1 - horizonV + 0.18), "#f6a088"); sky.addColorStop(1, "#b890d0");
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const sx = sunU * W, sy = py(sunV), hy = py(horizonV);
  const halo = g.createRadialGradient(sx, sy, 0, sx, sy, 260); halo.addColorStop(0, "rgba(255,244,210,0.95)"); halo.addColorStop(0.3, "rgba(255,206,140,0.5)"); halo.addColorStop(1, "rgba(255,170,110,0)");
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
  // a few small golden clouds away from the sun
  for (const [cx, cy, s] of [[sx - 900, sy - 130, 0.7], [sx - 1500, sy - 90, 0.6], [sx - 1250, sy - 230, 0.5], [sx - 380, sy - 200, 0.45]] as [number, number, number][]) {
    g.fillStyle = "rgba(255,218,184,0.95)";
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(cx + (k - 2) * 50 * s, cy - (k % 2 ? 22 : 6) * s, 60 * s, 34 * s, 0, 0, TAU); g.fill(); }
    g.fillStyle = "rgba(208,150,196,0.6)"; g.fillRect(cx - 150 * s, cy + 6 * s, 300 * s, 12 * s);
  }
  // the sea below the horizon + a glitter path under the sun
  const sea = g.createLinearGradient(0, hy, 0, H); sea.addColorStop(0, "#f2b0a0"); sea.addColorStop(0.08, "#7ab8d8"); sea.addColorStop(1, "#4a90c8");
  g.fillStyle = sea; g.fillRect(0, hy, W, H - hy);
  for (let i = 0; i < 70; i++) { const y = hy + 4 + r() * 70, x = sx + U(r, -40, 40) * (1 + (y - hy) / 30); g.fillStyle = `rgba(255,240,190,${U(r, 0.5, 0.9)})`; g.fillRect(x - 10, y, U(r, 10, 26), 3); }
  // THE SUN: sitting just over the sea line
  const R0 = 36;
  g.fillStyle = "#fff2c0"; g.beginPath(); g.arc(sx, sy, R0, 0, TAU); g.fill();
  g.strokeStyle = "#ffa848"; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx - 7, sy - 7, R0 * 0.55, 0, TAU); g.fill();
  // promenade roofs: little gables + chimneys, their tops just over the sills
  const top = py(roofV);
  let x = -40;
  while (x < W) {
    const w = U(r, 110, 220), h = U(r, -26, 14);
    if (Math.abs(x + w / 2 - sx) < 120) { x += 160; continue; }      // keep the sun's patch of sea open
    g.fillStyle = r() < 0.5 ? "#d898b0" : "#c088a8";
    g.beginPath(); g.moveTo(x, H); g.lineTo(x, top - h); g.lineTo(x + w / 2, top - h - U(r, 24, 50)); g.lineTo(x + w, top - h); g.lineTo(x + w, H); g.closePath(); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.35)"; g.lineWidth = 3; g.stroke();
    if (r() < 0.5) { g.fillStyle = "#c86a5a"; g.fillRect(x + w * 0.7, top - h - 50, 16, 34); }
    g.fillStyle = "rgba(255,226,170,0.8)"; for (let k = 0; k < 2; k++) g.fillRect(x + w * (0.25 + 0.4 * k), top - h + 26, 14, 18);
    x += w + U(r, 8, 30);
  }
});
export { rng };
