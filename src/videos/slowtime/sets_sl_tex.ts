// OWNER: agent a (sets). "Slowtime" THE PARK's painted canvas textures (cached by ctex; deterministic seeds; NO text anywhere).
// Every map is a near-WHITE multiplier (the vertex colours carry the hue), so one texture serves the golden + the shade look.
import { ctex, rng } from "../bridge/paint";

const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const U = (r: () => number, a: number, b: number) => a + (b - a) * r();
/** draw fn at (x, y) and at its wrapped copies near the tile edges (seamless tiling) */
const wrap = (W: number, H: number, x: number, y: number, rad: number, fn: (x: number, y: number) => void) => {
  for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) { const xx = x + dx, yy = y + dy; if (xx > -rad && xx < W + rad && yy > -rad && yy < H + rad) fn(xx, yy); }
};
const blob = (g: G, x: number, y: number, rad: number, sx: number, rgb: string, a: number) => {
  g.save(); g.translate(x, y); g.scale(sx, 1);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rad); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rad, 0, TAU); g.fill(); g.restore();
};

/** THE LAWN: soft painted grass (tiles at LAWN_TILE m): broad soft light / dark drifts, small rounded tuft strokes, clover-ish round dabs.
 *  Low contrast, no lines that read at phone size: the ink pass never sees it (texture only). */
export const LAWN_TILE = 2.4;
export const lawnTex = () => ctex("slLawnPaint", 1024, 1024, (g) => {
  const r = rng(4242), S = 1024;
  g.fillStyle = "#eef4e4"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 22; i++) { const x = U(r, 0, S), y = U(r, 0, S), rad = U(r, 120, 300), lt = r() < 0.5; wrap(S, S, x, y, rad * 1.6, (xx, yy) => blob(g, xx, yy, rad, U(r, 1, 1.6), lt ? "255,255,250" : "196,214,170", lt ? 0.5 : 0.45)); }
  g.lineCap = "round"; g.lineJoin = "round";
  // rounded tufts: three short soft curved blades each (dark below, light tip), ~240 per m2
  for (let i = 0; i < 1500; i++) {
    const x = U(r, 0, S), y = U(r, 0, S), h = U(r, 9, 20), lt = r() < 0.38, w = U(r, 2.2, 3.6);
    wrap(S, S, x, y, 26, (xx, yy) => {
      g.strokeStyle = lt ? `rgba(255,255,240,${U(r, 0.35, 0.6)})` : `rgba(120,150,92,${U(r, 0.22, 0.4)})`; g.lineWidth = w;
      g.beginPath();
      for (const k of [-1, 0, 1]) { g.moveTo(xx + k * 3, yy); g.quadraticCurveTo(xx + k * 5, yy - h * 0.6, xx + k * 7 + (lt ? 1 : -1), yy - h * (k ? 0.8 : 1)); }
      g.stroke();
    });
  }
  // round clover dabs (soft darker greens) + a few pale round specks
  for (let i = 0; i < 90; i++) {
    const x = U(r, 0, S), y = U(r, 0, S), rr = U(r, 4, 7);
    wrap(S, S, x, y, 20, (xx, yy) => { g.fillStyle = "rgba(110,150,86,0.28)"; for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + i; g.beginPath(); g.arc(xx + Math.cos(a) * rr, yy + Math.sin(a) * rr, rr, 0, TAU); g.fill(); } });
  }
  for (let i = 0; i < 260; i++) { const x = U(r, 0, S), y = U(r, 0, S); wrap(S, S, x, y, 6, (xx, yy) => { g.fillStyle = `rgba(255,255,236,${U(r, 0.25, 0.5)})`; g.beginPath(); g.arc(xx, yy, U(r, 1.5, 3), 0, TAU); g.fill(); }); }
});

/** LEAVES (crowns, bushes, bed mounds): round scalloped leaf clumps (darker crescents under lighter round tops) + small light dabs.
 *  `flowers`: a few round blossom dots (pale pink / white) for the flowering bushes. */
export const leafTex = (flowers = false) => ctex(flowers ? "slLeafFl" : "slLeaf", 512, 512, (g) => {
  const r = rng(flowers ? 717 : 313), S = 512;
  g.fillStyle = "#f2f6ec"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 10; i++) { const x = U(r, 0, S), y = U(r, 0, S), rad = U(r, 60, 140); wrap(S, S, x, y, rad, (xx, yy) => blob(g, xx, yy, rad, 1.3, r() < 0.5 ? "255,255,250" : "190,210,170", 0.45)); }
  for (let i = 0; i < 260; i++) {
    const x = U(r, 0, S), y = U(r, 0, S), rr = U(r, 9, 17);
    wrap(S, S, x, y, rr * 2, (xx, yy) => {
      g.fillStyle = "rgba(112,146,92,0.42)"; g.beginPath(); g.arc(xx, yy + rr * 0.35, rr, 0, TAU); g.fill();
      g.fillStyle = "rgba(250,255,240,0.55)"; g.beginPath(); g.arc(xx - rr * 0.15, yy - rr * 0.1, rr * 0.8, 0, TAU); g.fill();
    });
  }
  for (let i = 0; i < 160; i++) { const x = U(r, 0, S), y = U(r, 0, S); wrap(S, S, x, y, 6, (xx, yy) => { g.fillStyle = "rgba(255,255,235,0.6)"; g.beginPath(); g.arc(xx, yy, U(r, 2, 4), 0, TAU); g.fill(); }); }
  if (flowers) for (let i = 0; i < 46; i++) {
    const x = U(r, 0, S), y = U(r, 0, S), c = r() < 0.6 ? "255,250,252" : "255,226,236";
    wrap(S, S, x, y, 12, (xx, yy) => { g.fillStyle = `rgba(${c},0.95)`; g.beginPath(); g.arc(xx, yy, 6.5, 0, TAU); g.fill(); g.fillStyle = "rgba(255,220,120,0.95)"; g.beginPath(); g.arc(xx, yy, 2.2, 0, TAU); g.fill(); });
  }
});

/** TREE BARK: soft vertical warm streaks + round knots (no lines that read as sticks) */
export const barkTex = () => ctex("slBark", 256, 512, (g) => {
  const r = rng(91);
  g.fillStyle = "#f4ece4"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 70; i++) { const x = U(r, 0, 256), w = U(r, 6, 16); g.fillStyle = `rgba(150,110,80,${U(r, 0.08, 0.2)})`; g.beginPath(); g.ellipse(x, U(r, 0, 512), w, U(r, 40, 120), 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = U(r, 30, 226), y = U(r, 30, 480); g.fillStyle = "rgba(120,80,56,0.3)"; g.beginPath(); g.ellipse(x, y, 10, 14, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(255,240,220,0.4)"; g.beginPath(); g.ellipse(x - 2, y - 3, 5, 7, 0, 0, TAU); g.fill(); }
});

/** THE GRAVEL PATH (u across 0..1, v along: PATH_TILE m): pale warm gravel, round pebbles, a soft worn centre; the ALPHA feathers out at
 *  both edges with a gentle wobble (soft edges, never a hard line) */
export const PATH_TILE = 1.6;
export const gravelTex = () => ctex("slGravel", 512, 512, (g) => {
  const r = rng(555), S = 512;
  g.fillStyle = "#fbf6ec"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 14; i++) { const x = U(r, 60, 452), y = U(r, 0, S), rad = U(r, 50, 120); wrap(S, S, x, y, rad, (xx, yy) => blob(g, xx, yy, rad, 0.7, r() < 0.5 ? "255,255,255" : "214,196,170", 0.4)); }
  for (let i = 0; i < 1700; i++) {
    const x = U(r, 0, S), y = U(r, 0, S), rr = U(r, 2, 5.5), d = r();
    wrap(S, S, x, y, 8, (xx, yy) => {
      g.fillStyle = d < 0.45 ? `rgba(176,150,120,${U(r, 0.3, 0.55)})` : d < 0.8 ? `rgba(255,255,250,${U(r, 0.5, 0.85)})` : `rgba(206,184,160,0.6)`;
      g.beginPath(); g.ellipse(xx, yy, rr, rr * U(r, 0.7, 1), U(r, 0, 3), 0, TAU); g.fill();
    });
  }
  // the soft feathered edges (alpha) with a slow wobble that tiles along v
  g.globalCompositeOperation = "destination-in";
  for (let y = 0; y < S; y += 2) {
    const w1 = 0.1 + 0.035 * Math.sin((y / S) * TAU * 2) + 0.02 * Math.sin((y / S) * TAU * 5 + 1), w2 = 0.1 + 0.035 * Math.sin((y / S) * TAU * 3 + 2) + 0.02 * Math.sin((y / S) * TAU * 7);
    const gr = g.createLinearGradient(0, 0, S, 0);
    gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(Math.max(0.01, w1 - 0.08), "rgba(0,0,0,0)"); gr.addColorStop(w1 + 0.06, "rgba(0,0,0,1)");
    gr.addColorStop(1 - w2 - 0.06, "rgba(0,0,0,1)"); gr.addColorStop(Math.min(0.99, 1 - w2 + 0.08), "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, y, S, 2);
  }
  g.globalCompositeOperation = "source-over";
});

/** a soft round SHADOW blob (alpha only, white): the painted contact + long shade of trees / bushes / beds on the lawn */
export const blobTex = () => ctex("slShadowBlob", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,0.8)"); gr.addColorStop(0.8, "rgba(255,255,255,0.25)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

/** a tiny DAISY (round white petals + a round yellow centre), alpha-cut */
export const daisyTex = () => ctex("slDaisy", 128, 128, (g) => {
  g.fillStyle = "#ffffff";
  for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; g.beginPath(); g.arc(64 + Math.cos(a) * 30, 64 + Math.sin(a) * 30, 22, 0, TAU); g.fill(); }
  g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(64, 64, 20, 0, TAU); g.fill();
  g.fillStyle = "#fff0a0"; g.beginPath(); g.arc(58, 58, 8, 0, TAU); g.fill();
});

/** FAR BUILDINGS (u around, v up): a pale wall with soft rows of ROUND windows (cream glints + soft lilac panes) and faint floor bands */
export const winTex = () => ctex("slWin", 512, 512, (g) => {
  const r = rng(808);
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const y = 32 + row * 64;
    g.fillStyle = "rgba(220,210,230,0.35)"; g.fillRect(0, y + 26, 512, 6);
    for (let col = 0; col < 8; col++) {
      const x = 32 + col * 64, lit = r() < 0.22;
      g.fillStyle = lit ? "rgba(255,236,190,0.95)" : "rgba(190,184,226,0.7)"; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(x - 4, y - 4, 4, 0, TAU); g.fill();
    }
  }
});

/** THE CLOUD's round lobes (in a 1024 x 640 canvas; the sun hides behind the big middle lobe at (512, 330)) */
const CLOUD_LOBES: [number, number, number][] = [
  [512, 300, 210], [330, 370, 150], [700, 360, 165], [420, 250, 140], [620, 240, 130], [200, 430, 95], [840, 430, 105], [512, 430, 170], [300, 450, 110], [730, 455, 115],
  [390, 205, 92], [555, 172, 112], [690, 228, 96], [262, 305, 96], [795, 330, 92],
];
const cloudPath = (g: G, k: number, dy = 0) => { g.beginPath(); for (const [x, y, rr] of CLOUD_LOBES) { g.moveTo(x + rr * k, y + dy); g.arc(x, y + dy, rr * k, 0, TAU); } };
/** THE CLOUD body (seen with the low sun BEHIND it): round lobes drawn bottom -> top, each a cool lavender core brightening to a pale
 *  backlit edge, with a soft cool shade under every upper lobe (cartoon cumulus definition), a soft flat bottom */
export const theCloudTex = () => ctex("slTheCloud5", 1024, 640, (g) => {
  g.save(); g.filter = "blur(3px)"; g.fillStyle = "#c2c4e6"; cloudPath(g, 1); g.fill(); g.restore();
  const L = [...CLOUD_LOBES].sort((a, b) => b[1] - a[1]);
  for (const [x, y, r] of L) {
    g.save(); g.filter = "blur(2.5px)";
    const gr = g.createLinearGradient(0, y - r, 0, y + r);
    gr.addColorStop(0, "#f6f6fe"); gr.addColorStop(0.45, "#e6e8f8"); gr.addColorStop(0.8, "#d0d3ee"); gr.addColorStop(1, "#c4c7e8");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 0.97, 0, TAU); g.fill(); g.restore();
  }
  g.globalCompositeOperation = "destination-in";
  const m = g.createLinearGradient(0, 480, 0, 575); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = m; g.fillRect(0, 0, 1024, 640);
  g.globalCompositeOperation = "source-over";
});
/** THE CLOUD's SILVER RIM (alpha band along the outline only, white, thickest on top; drawn additively where the hidden sun lights its edge) */
export const theCloudRimTex = () => ctex("slTheCloudRim4", 1024, 640, (g) => {
  g.save(); g.filter = "blur(10px)"; g.fillStyle = "rgba(255,255,255,0.5)"; cloudPath(g, 1.04); g.fill(); g.restore();
  g.save(); g.filter = "blur(3px)"; g.fillStyle = "#ffffff"; cloudPath(g, 1.0); g.fill(); g.restore();
  g.save(); g.globalCompositeOperation = "destination-out"; g.filter = "blur(7px)"; g.fillStyle = "#000000"; cloudPath(g, 0.95, 10); g.fill(); g.restore();
  g.globalCompositeOperation = "destination-in";
  const m = g.createLinearGradient(0, 420, 0, 540); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = m; g.fillRect(0, 0, 1024, 640);
  g.globalCompositeOperation = "source-over";
});
/** THE SUN DISC: a hot pale core, a buttery body, a crisp warm-orange rim (a readable cartoon sun at phone size) */
export const sunDiscTex = () => ctex("slSunDisc2", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,248,1)"); gr.addColorStop(0.5, "rgba(255,250,222,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.9, "rgba(255,184,92,1)"); gr.addColorStop(0.955, "rgba(255,150,64,1)"); gr.addColorStop(0.985, "rgba(255,150,64,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
