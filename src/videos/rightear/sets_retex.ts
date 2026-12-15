// OWNER: agent a (sets). "Right Ear" painted textures (Canvas2D, cached by key, drawn once, NO words, NO logos anywhere):
//   THE STREET: sandstone paving flags (from blink), plum club brick, asphalt, a hazy far skyline strip, wordless gig posters.
//   THE CLUB:   violet acoustic wall panels, the dark speckled floor, the light-up tile face (emissive map), the starry ceiling.
//   THE HEAD:   lavender wallpaper with a soft wavy "fold" pattern (cute, never anatomical), cream beadboard wainscot, warm wood planks, the
//               peach dome, wordless framed doodles, the eye-window view (golden sky + THE LOW SUN + street roofs), the ear-window sky.
import { ctex, rng } from "../bridge/paint";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const INK = "#241726";
const U = (r: () => number, a: number, b: number) => a + (b - a) * r();
/** draw f at (x, y) and at its wrapped copies (seamless tiles) */
const wrap = (W: number, H: number, x: number, y: number, m: number, f: (x: number, y: number) => void) => {
  for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) { const X = x + dx, Y = y + dy; if (X > -m && X < W + m && Y > -m && Y < H + m) f(X, Y); }
};
const speck = (g: G, W: number, H: number, r: () => number, n: number, dark: string, light: string, a0 = 0.12, a1 = 0.35) => {
  for (let i = 0; i < n; i++) { g.fillStyle = (r() < 0.55 ? dark : light).replace("A", U(r, a0, a1).toFixed(2)); g.fillRect(r() * W, r() * H, U(r, 1, 2.6), U(r, 1, 2.6)); }
};
const blob = (g: G, x: number, y: number, R: number, c: string) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); };

// ============================================================================ THE STREET
/** sandstone PAVING flags (tile 2 x 2 m): staggered rows, soft ink seams, worn centres, speckle (blink's promenade paving) */
export const rePavingTex = () => ctex("rePaving", 1024, 1024, (g, r) => {
  const S = 1024, P = 256;
  g.fillStyle = "#f4e4cc"; g.fillRect(0, 0, S, S);
  for (let row = 0; row < 4; row++) {
    let x = row % 2 ? -P * 0.5 : 0;
    while (x < S) {
      const w = r() < 0.5 ? P : P * 1.5, y = row * P, tint = U(r, -1, 1);
      g.fillStyle = tint > 0 ? `rgba(255,236,200,${0.25 * tint})` : `rgba(196,150,100,${-0.22 * tint})`;
      wrap(S, S, x, y, S, (X, Y) => g.fillRect(X, Y, w, P));
      const cx = x + w / 2, cy = y + P / 2;
      wrap(S, S, cx, cy, P, (X, Y) => blob(g, X, Y, P * 0.55, "rgba(255,248,230,0.18)"));
      g.strokeStyle = "rgba(120,80,50,0.35)"; g.lineWidth = 9;
      wrap(S, S, x, y, S, (X, Y) => { g.strokeRect(X + 3, Y + 3, w - 6, P - 6); });
      g.strokeStyle = "rgba(36,23,38,0.62)"; g.lineWidth = 3.2;
      wrap(S, S, x, y, S, (X, Y) => { g.beginPath(); g.moveTo(X, Y + U(r, -1, 1)); g.lineTo(X + w, Y + U(r, -1, 1)); g.moveTo(X, Y); g.lineTo(X + U(r, -1.5, 1.5), Y + P); g.stroke(); });
      x += w;
    }
  }
  speck(g, S, S, r, 14000, "rgba(140,96,60,A)", "rgba(255,252,240,A)");
});
/** plum CLUB BRICK (tile 2 x 1 m, 512 px / m): 0.25 x 0.085 m bricks, cream mortar, a few lighter / darker bricks, soft wear */
export const reBrickTex = () => ctex("reBrick", 1024, 512, (g, r) => {
  const W = 1024, H = 512, bw = 128, bh = 43.5;
  g.fillStyle = "#f0dcc4"; g.fillRect(0, 0, W, H);
  const cols = ["#a85870", "#9a4c66", "#b4627a", "#8e4460", "#a2526c", "#c07088"];
  for (let row = 0; row * bh < H - 1; row++) {
    for (let x = -(row % 2) * bw / 2; x < W; x += bw) {
      g.fillStyle = cols[Math.floor(r() * cols.length)];
      wrap(W, H, x, row * bh, bw, (X, Y) => { g.beginPath(); g.moveTo(X + 6, Y + 4); g.lineTo(X + bw - 4, Y + 4); g.quadraticCurveTo(X + bw - 2, Y + 5, X + bw - 3, Y + 9); g.lineTo(X + bw - 3, Y + bh - 5); g.lineTo(X + 5, Y + bh - 4); g.lineTo(X + 4, Y + 8); g.closePath(); g.fill(); });
      // a soft top highlight + bottom AO per brick
      g.fillStyle = "rgba(255,220,230,0.14)"; wrap(W, H, x, row * bh, bw, (X, Y) => g.fillRect(X + 6, Y + 5, bw - 12, 6));
      g.fillStyle = "rgba(60,20,40,0.16)"; wrap(W, H, x, row * bh, bw, (X, Y) => g.fillRect(X + 5, Y + bh - 10, bw - 9, 6));
    }
  }
  g.strokeStyle = "rgba(36,23,38,0.28)"; g.lineWidth = 2;
  for (let row = 0; row * bh < H - 1; row++) { g.beginPath(); g.moveTo(0, row * bh + 2); g.lineTo(W, row * bh + 2); g.stroke(); }
  speck(g, W, H, r, 6000, "rgba(70,20,40,A)", "rgba(255,230,236,A)", 0.08, 0.25);
});
/** soft lilac-grey ASPHALT (tile 4 x 4 m) */
export const reAsphaltTex = () => ctex("reAsphalt", 512, 512, (g, r) => {
  g.fillStyle = "#8a7c8c"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) wrap(512, 512, r() * 512, r() * 512, 90, (X, Y) => blob(g, X, Y, U(r, 30, 90), r() < 0.5 ? "rgba(60,48,70,0.16)" : "rgba(200,180,190,0.12)"));
  speck(g, 512, 512, r, 9000, "rgba(40,30,50,A)", "rgba(240,230,236,A)", 0.1, 0.3);
});
/** THE FAR SKYLINE strip (u = bearing, v 0 bottom .. 1 top; 0..1 = 0..30 m tall at 350 m): soft hazy lilac-rose block silhouettes, a few
 *  water towers + domes, warm lit windows; transparent sky above. Kept LOW (the sun sits above it). */
export const reSkylineTex = () => ctex("reSkyline", 2048, 512, (g, r) => {
  const W = 2048, H = 512;
  g.clearRect(0, 0, W, H);
  for (const [layer, col, hMin, hMax, a] of [[0, "#e8aab4", 0.22, 0.48, 0.85], [1, "#d898ae", 0.12, 0.32, 0.95]] as [number, string, number, number, number][]) {
    let x = -20;
    g.globalAlpha = a;
    while (x < W) {
      const w = U(r, 40, 120), h = U(r, hMin, hMax) * H, y = H - h;
      g.fillStyle = col; g.fillRect(x, y, w, h + 2);
      if (r() < 0.25) { g.beginPath(); g.arc(x + w / 2, y, w * 0.3, Math.PI, 0); g.fill(); }
      if (r() < 0.2) { g.fillRect(x + w * 0.6, y - 26, 18, 26); g.beginPath(); g.moveTo(x + w * 0.6 - 4, y - 26); g.lineTo(x + w * 0.6 + 9, y - 40); g.lineTo(x + w * 0.6 + 22, y - 26); g.fill(); }
      if (layer === 1) { g.fillStyle = "rgba(255,226,160,0.9)"; for (let k = 0; k < 4; k++) if (r() < 0.45) g.fillRect(x + U(r, 6, w - 14), y + U(r, 10, h - 30), 7, 9); }
      x += w + U(r, -6, 10);
    }
  }
  g.globalAlpha = 1;
});
/** a WORDLESS gig poster (shapes only): kind 0 a big music note on rays, 1 a dancing-bean silhouette in a star burst, 2 concentric records */
export const rePosterTex = (kind: number) => ctex("rePoster" + kind, 256, 384, (g, r) => {
  const W = 256, H = 384, pal = [["#ffd23a", "#ff4ab8", "#2a1e5a"], ["#3ad8ff", "#ffe8a0", "#5a2a8a"], ["#ff8a5c", "#1c2450", "#fff4dc"]][kind % 3];
  g.fillStyle = pal[0]; g.fillRect(0, 0, W, H);
  g.fillStyle = pal[1];
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.beginPath(); g.moveTo(W / 2, H * 0.45); g.lineTo(W / 2 + Math.cos(a) * 300, H * 0.45 + Math.sin(a) * 300); g.lineTo(W / 2 + Math.cos(a + 0.22) * 300, H * 0.45 + Math.sin(a + 0.22) * 300); g.fill(); }
  g.fillStyle = pal[2];
  if (kind % 3 === 0) { g.beginPath(); g.ellipse(W * 0.42, H * 0.6, 34, 26, -0.4, 0, TAU); g.fill(); g.fillRect(W * 0.42 + 24, H * 0.22, 14, H * 0.38); g.beginPath(); g.moveTo(W * 0.42 + 38, H * 0.22); g.quadraticCurveTo(W * 0.8, H * 0.3, W * 0.72, H * 0.45); g.lineTo(W * 0.66, H * 0.42); g.quadraticCurveTo(W * 0.7, H * 0.34, W * 0.42 + 38, H * 0.3); g.fill(); }
  else if (kind % 3 === 1) { g.beginPath(); g.ellipse(W / 2, H * 0.38, 40, 46, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(W / 2, H * 0.62, 52, 64, 0, 0, TAU); g.fill(); }
  else { for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? pal[1] : pal[2]; g.lineWidth = 12; g.beginPath(); g.arc(W / 2, H * 0.45, 30 + k * 18, 0, TAU); g.stroke(); } }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${U(r, 0.03, 0.12)})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.strokeStyle = "#fff4dc"; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
});

// ============================================================================ THE CLUB
/** violet ACOUSTIC WALL panels (tile 1 x 1 m): rounded padded panels with a soft sheen + ink seams */
export const reClubWallTex = () => ctex("reClubWall", 512, 512, (g, r) => {
  const S = 512;
  g.fillStyle = "#2a1850"; g.fillRect(0, 0, S, S);
  for (const [x, y, w, h] of [[8, 8, 240, 240], [264, 8, 240, 240], [8, 264, 240, 240], [264, 264, 240, 240]]) {
    const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, "#5a3a96"); gr.addColorStop(1, "#3e2676");
    g.fillStyle = gr; g.beginPath(); g.moveTo(x + 30, y); g.arcTo(x + w, y, x + w, y + h, 30); g.arcTo(x + w, y + h, x, y + h, 30); g.arcTo(x, y + h, x, y, 30); g.arcTo(x, y, x + w, y, 30); g.closePath(); g.fill();
    g.strokeStyle = "rgba(20,10,40,0.7)"; g.lineWidth = 4; g.stroke();
    blob(g, x + w * 0.35, y + h * 0.3, w * 0.4, "rgba(200,170,255,0.12)");
    g.fillStyle = "rgba(20,10,40,0.45)"; g.beginPath(); g.arc(x + w / 2, y + h / 2, 7, 0, TAU); g.fill();
  }
  speck(g, S, S, r, 2500, "rgba(10,0,30,A)", "rgba(200,180,255,A)", 0.05, 0.18);
});
/** the club's dark FLOOR (tile 2 x 2 m): deep plum with soft glossy streaks + tiny glitter */
export const reClubFloorTex = () => ctex("reClubFloor", 512, 512, (g, r) => {
  g.fillStyle = "#2c1a3c"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) wrap(512, 512, r() * 512, r() * 512, 80, (X, Y) => blob(g, X, Y, U(r, 30, 80), r() < 0.5 ? "rgba(90,60,130,0.25)" : "rgba(10,0,20,0.25)"));
  g.strokeStyle = "rgba(10,0,20,0.55)"; g.lineWidth = 3; for (const k of [0, 256]) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.moveTo(0, k); g.lineTo(512, k); g.stroke(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,${200 + Math.floor(r() * 55)},255,${U(r, 0.2, 0.6)})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** a light-up DANCE TILE face (one tile, white: tinted by the material colour; also its emissive map): a soft bright centre, a rounded
 *  inner frame, a darker edge + an ink seam */
export const reTileTex = () => ctex("reTile", 256, 256, (g) => {
  const S = 256;
  g.fillStyle = "#6a6a7a"; g.fillRect(0, 0, S, S);
  const gr = g.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S * 0.62); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.6, "#e8e8f0"); gr.addColorStop(1, "#b0b0c0");
  g.fillStyle = gr; g.beginPath(); g.moveTo(40, 14); g.arcTo(S - 14, 14, S - 14, S - 14, 26); g.arcTo(S - 14, S - 14, 14, S - 14, 26); g.arcTo(14, S - 14, 14, 14, 26); g.arcTo(14, 14, S - 14, 14, 26); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 4; g.strokeRect(40, 40, S - 80, S - 80);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, S - 6, S - 6);
});
/** the club CEILING (tile 2 x 2 m): deep indigo with tiny painted stars */
export const reClubCeilTex = () => ctex("reClubCeil", 512, 512, (g, r) => {
  g.fillStyle = "#1c1236"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) wrap(512, 512, r() * 512, r() * 512, 120, (X, Y) => blob(g, X, Y, U(r, 60, 120), "rgba(90,50,140,0.2)"));
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, s = U(r, 1.5, 4); g.fillStyle = `rgba(255,240,255,${U(r, 0.35, 0.8)})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
});

// ============================================================================ THE HEAD
/** LAVENDER WALLPAPER (tile 1 x 1 m): pink-lavender with soft wavy "fold" ribbons (a gentle cosy wallpaper, never anatomical) */
export const reHeadWallTex = () => ctex("reHeadWall", 512, 512, (g, r) => {
  const S = 512;
  g.fillStyle = "#f0c8e8"; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 4; k++) {
    const y0 = k * 128 + 40;
    g.strokeStyle = k % 2 ? "rgba(255,226,240,0.55)" : "rgba(150,110,190,0.35)"; g.lineWidth = 22; g.lineCap = "round";
    g.beginPath();
    for (let x = -10; x <= S + 10; x += 8) { const y = y0 + 18 * Math.sin((x / S) * TAU * 2 + k * 1.3); if (x === -10) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
    g.strokeStyle = "rgba(36,23,38,0.12)"; g.lineWidth = 3; g.stroke();
  }
  for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S; g.fillStyle = "rgba(255,240,250,0.35)"; g.beginPath(); g.arc(x, y, U(r, 2, 4), 0, TAU); g.fill(); }
  speck(g, S, S, r, 3000, "rgba(90,60,120,A)", "rgba(255,240,255,A)", 0.04, 0.12);
});
/** cream BEADBOARD wainscot (tile 1 x 1 m) */
export const reWainTex = () => ctex("reWain", 512, 512, (g, r) => {
  g.fillStyle = "#fff0dc"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(200,160,130,0.35)"; g.fillRect(x, 0, 5, 512); g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(x + 6, 0, 4, 512); }
  speck(g, 512, 512, r, 2000, "rgba(160,120,90,A)", "rgba(255,255,255,A)", 0.05, 0.15);
});
/** warm WOOD PLANKS (tile 2 x 2 m: 0.2 m boards, staggered ends, grain, ink seams) */
export const reWoodTex = () => ctex("reWood", 1024, 1024, (g, r) => {
  const S = 1024, B = 102.4;
  for (let i = 0; i < 10; i++) {
    let y = -U(r, 0, 400);
    while (y < S) {
      const L = U(r, 300, 700), c = ["#c88a54", "#d29660", "#bc7e4a", "#d8a06a"][Math.floor(r() * 4)];
      g.fillStyle = c; g.fillRect(i * B, y, B, L);
      for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(110,60,30,${U(r, 0.12, 0.3)})`; g.lineWidth = U(r, 1, 3); const x = i * B + U(r, 8, B - 8); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + U(r, -6, 6), y + L / 3, x + U(r, -6, 6), y + (2 * L) / 3, x, y + L); g.stroke(); }
      g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(i * B, y); g.lineTo(i * B + B, y); g.stroke();
      y += L;
    }
    g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(i * B, 0); g.lineTo(i * B, S); g.stroke();
  }
});
/** the peach DOME (tile 1 x 1 m): soft peach with tiny cream polka dots */
export const reDomeTex = () => ctex("reDome2", 512, 512, (g) => {
  g.fillStyle = "#ffd4b8"; g.fillRect(0, 0, 512, 512);
  for (let y = 32; y < 512; y += 64) for (let x = (y / 64) % 2 ? 0 : 32; x < 512; x += 64) { g.fillStyle = "rgba(255,244,230,0.7)"; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
});
/** a WORDLESS framed doodle: 0 a smiling sun, 1 a heart, 2 a lightbulb with sparkles, 3 a little rainbow */
export const reDoodleTex = (kind: number) => ctex("reDoodle" + kind, 256, 320, (g) => {
  const W = 256, H = 320;
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, W, H);
  g.lineWidth = 8; g.strokeStyle = INK; g.lineCap = "round"; g.lineJoin = "round";
  const cx = W / 2, cy = H / 2;
  if (kind === 0) {
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(cx, cy, 60, 0, TAU); g.fill(); g.stroke();
    for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU; g.beginPath(); g.moveTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76); g.lineTo(cx + Math.cos(a) * 100, cy + Math.sin(a) * 100); g.stroke(); }
    g.beginPath(); g.arc(cx, cy + 6, 28, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx - 20, cy - 14, 6, 0, TAU); g.arc(cx + 20, cy - 14, 6, 0, TAU); g.fill();
  } else if (kind === 1) {
    g.fillStyle = "#ff6a8a"; g.beginPath(); g.moveTo(cx, cy + 70); g.bezierCurveTo(cx - 110, cy - 10, cx - 50, cy - 90, cx, cy - 36); g.bezierCurveTo(cx + 50, cy - 90, cx + 110, cy - 10, cx, cy + 70); g.fill(); g.stroke();
  } else if (kind === 2) {
    g.fillStyle = "#fff07a"; g.beginPath(); g.arc(cx, cy - 20, 54, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = "#b8b8c8"; g.fillRect(cx - 26, cy + 34, 52, 40); g.strokeRect(cx - 26, cy + 34, 52, 40);
    for (const [x, y] of [[cx - 90, cy - 80], [cx + 88, cy - 70], [cx + 80, cy + 50]]) { g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + 14, y); g.moveTo(x, y - 14); g.lineTo(x, y + 14); g.stroke(); }
  } else {
    ["#ff6a6a", "#ffb23a", "#ffe23a", "#5ad87a", "#5aa8ff"].forEach((c, k) => { g.strokeStyle = c; g.lineWidth = 16; g.beginPath(); g.arc(cx, cy + 50, 100 - k * 16, Math.PI, 0); g.stroke(); });
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6; for (const x of [cx - 90, cx + 90]) { g.beginPath(); g.arc(x, cy + 54, 24, 0, TAU); g.fill(); g.stroke(); }
  }
});
/** THE VIEW out of the friend's eye windows (a W x H m board behind the back wall): golden sky (peach low -> lilac high), THE LOW SUN
 *  (a visible source: disc + soft halo at (sunU, sunV)), a hazy skyline + warm street roofs whose tops sit just over the window sills (roofV) */
export const reEyeViewTex = (sunU: number, sunV: number, roofV: number) => ctex(`reEyeView_${sunU.toFixed(3)}_${sunV.toFixed(3)}_${roofV.toFixed(3)}`, 2048, 1024, (g, r) => {
  const W = 2048, H = 1024, py = (v: number) => (1 - v) * H;
  const sky = g.createLinearGradient(0, H, 0, 0);
  sky.addColorStop(0, "#ffc890"); sky.addColorStop(Math.max(0.01, 1 - roofV - 0.1), "#ffb482"); sky.addColorStop(0.6, "#f09482"); sky.addColorStop(1, "#b890d0");
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const sx = sunU * W, sy = py(sunV);
  blob(g, sx, sy, 300, "rgba(255,236,190,0.85)");
  for (const [cx, cy, s] of [[sx - 700, sy - 160, 0.7], [sx + 600, sy - 110, 0.6], [sx - 1200, sy - 60, 0.55], [sx + 1100, sy - 220, 0.5]] as [number, number, number][]) {
    g.fillStyle = "rgba(255,218,184,0.95)";
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(cx + (k - 2) * 50 * s, cy - (k % 2 ? 22 : 6) * s, 60 * s, 34 * s, 0, 0, TAU); g.fill(); }
  }
  // the far hazy skyline
  let x = -30; const top = py(roofV);
  while (x < W) { const w = U(r, 50, 120), h = U(r, 30, 110); g.fillStyle = "rgba(226,160,184,0.85)"; g.fillRect(x, top - h - 30, w, H); x += w + U(r, -10, 6); }
  // THE SUN sitting low over the skyline
  const R0 = 40;
  g.fillStyle = "#fff2c0"; g.beginPath(); g.arc(sx, sy, R0, 0, TAU); g.fill(); g.strokeStyle = "#ffa848"; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx - 8, sy - 8, R0 * 0.55, 0, TAU); g.fill();
  // warm street roofs just over the sills (gables + chimneys), kept off the sun
  x = -40;
  while (x < W) {
    const w = U(r, 110, 220), h = U(r, -26, 14);
    if (Math.abs(x + w / 2 - sx) < 130) { x += 170; continue; }
    g.fillStyle = r() < 0.5 ? "#c87a98" : "#b06a8c";
    g.beginPath(); g.moveTo(x, H); g.lineTo(x, top - h); g.lineTo(x + w / 2, top - h - U(r, 24, 50)); g.lineTo(x + w, top - h); g.lineTo(x + w, H); g.closePath(); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.35)"; g.lineWidth = 3; g.stroke();
    g.fillStyle = "rgba(255,226,170,0.85)"; for (let k = 0; k < 2; k++) g.fillRect(x + w * (0.25 + 0.4 * k), top - h + 26, 14, 18);
    x += w + U(r, 8, 30);
  }
});
/** THE EAR-WINDOW sky (seen through the round porthole in the right side wall): warm sky + soft clouds */
export const reEarSkyTex = () => ctex("reEarSky", 512, 512, (g) => {
  const sky = g.createLinearGradient(0, 512, 0, 0); sky.addColorStop(0, "#ffc890"); sky.addColorStop(0.55, "#f6a8a0"); sky.addColorStop(1, "#b498d8");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,226,200,0.95)";
  for (const [cx, cy, s] of [[180, 300, 1], [360, 190, 0.7]] as [number, number, number][]) for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(cx + (k - 2) * 40 * s, cy - (k % 2 ? 18 : 4) * s, 50 * s, 28 * s, 0, 0, TAU); g.fill(); }
});
export { rng };
