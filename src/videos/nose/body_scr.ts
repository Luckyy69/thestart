// OWNER: agent b (interior). THE SCREEN PICTURES of Brain HQ's three round screens (Canvas2D, unit space: the screen glass is
// the circle inscribed in the canvas square). Base pictures are painted ONCE per (kind, eye side, size) into offscreen canvases
// and composited by drawScreen() (body.ts calls it through a Dyn that redraws only when the quantised state key changes):
//   park   the golden late-afternoon park as BEAN's eyes see it (the same view as shot 1's POV: the sandy path, the duck pond
//          left, the big shade tree, the ice-cream cart right, the lamppost, long blue shadows raking across from the left)
//   mirror BEAN's face in the bathroom mirror at blue dawn (bed hair, pyjama collar with moons, tiles, the frosted window)
//   dusk   the park path at blue dusk (a last warm streak, the lamppost lit, warm windows): what BEAN sees next (portal 3)
// Overlays: THE NOSE (fx_port drawNoseBlob: lower-right on the LEFT eye, lower-left on the RIGHT eye, GIANT bottom-centre on
// the OUTPUT), the pulsing "see" ring, the ERASER swipe + crumbs, the pink NOSE-ALERT rim, the whip-SMEAR (a saccade), the
// BLACKOUT (dead glass + faint grain, never a word), a limbal vignette at the glass edge (so the portal dissolve from BEAN's
// iris lands on a matching dark rim).
import { drawNoseBlob } from "./fx_port";
import { EYE_PAL } from "./story";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const SINK = "#241726";
const INK = SINK;
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(1e-4, rx), Math.max(1e-4, ry), rot, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};
const poly = (g: G, pts: number[][], fill: string | CanvasGradient | null, lw = 0, col = INK) => {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); }
};
const lg = (g: G, y0: number, y1: number, stops: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
const blobs = (g: G, cx: number, cy: number, r: number, n: number, seed: number, fill: string, lw: number, ring = 0.62) => {
  // a cauliflower canopy: n lobes round a core, ink outline only on the silhouette (draw outlines first, fills over)
  const L: number[][] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + rnd(seed, i) * 0.4; L.push([cx + Math.cos(a) * r * ring, cy + Math.sin(a) * r * ring * 0.85, r * (0.42 + 0.14 * rnd(seed, i + 9))]); }
  for (const [x, y, rr] of L) ell(g, x, y, rr, rr, null, lw * 2);
  ell(g, cx, cy, r * 0.75, r * 0.68, null, lw * 2);
  for (const [x, y, rr] of L) ell(g, x, y, rr, rr, fill);
  ell(g, cx, cy, r * 0.75, r * 0.68, fill);
};

// =====================================================================================================================
// PARK (golden or dusk). dx = the eye's parallax shift (units of the picture width)
// =====================================================================================================================
const parkPic = (g: G, dusk: boolean, dx: number) => {
  const lw = 0.0045, HZ = 0.46;
  // ---- sky ----
  g.fillStyle = dusk ? lg(g, 0, HZ, ["#1e2458", "#3d3c84", "#7a5aa0", "#e88a7a", "#ffb87a"]) : lg(g, 0, HZ, ["#7fb8ea", "#a8d0ee", "#e6e6d8", "#ffe2a8", "#ffc878"]);
  g.fillRect(-0.1, -0.1, 1.2, HZ + 0.12);
  const sg = g.createRadialGradient(0.1 + dx, HZ - 0.04, 0, 0.1 + dx, HZ - 0.04, 0.42);
  sg.addColorStop(0, dusk ? "rgba(255,170,110,0.75)" : "rgba(255,246,200,0.95)"); sg.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = sg; g.fillRect(-0.1, -0.1, 1.2, HZ + 0.1);
  if (!dusk) ell(g, 0.1 + dx, HZ - 0.07, 0.045, 0.045, "#fff8dc");
  // clouds (gold: warm puffs; dusk: lilac streaks)
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 0.22 + dx, y = 0.12 + 0.07 * rnd(3, i);
    g.fillStyle = dusk ? "rgba(150,120,190,0.55)" : "rgba(255,250,240,0.85)";
    for (let k = 0; k < 4; k++) ell(g, x + (k - 1.5) * 0.035, y - (k % 2) * 0.015, 0.04, 0.022, g.fillStyle as string);
  }
  if (dusk) for (let i = 0; i < 26; i++) ell(g, rnd(7, i), rnd(8, i) * 0.26, 0.0025, 0.0025, "rgba(255,250,220,0.9)");
  // ---- far skyline: rooftops + a clock tower ----
  const roof = dusk ? "#33305e" : "#c49ab4", roof2 = dusk ? "#28264e" : "#b08aa8";
  for (let i = 0; i < 12; i++) {
    const x0 = -0.05 + i * 0.095 + dx * 0.5, w = 0.08, h = 0.04 + 0.04 * rnd(11, i), y1 = HZ + 0.005;
    poly(g, [[x0, y1], [x0, y1 - h], [x0 + w / 2, y1 - h - 0.03], [x0 + w, y1 - h], [x0 + w, y1]], i % 2 ? roof : roof2);
    if (dusk) for (let k = 0; k < 2; k++) if (rnd(12, i * 3 + k) > 0.35) { g.fillStyle = "#ffcf6a"; g.fillRect(x0 + 0.015 + k * 0.032, y1 - h + 0.012, 0.012, 0.014); }
  }
  { const x = 0.79 + dx * 0.5, y1 = HZ; poly(g, [[x - 0.025, y1], [x - 0.025, y1 - 0.15], [x, y1 - 0.2], [x + 0.025, y1 - 0.15], [x + 0.025, y1]], roof2); ell(g, x, y1 - 0.12, 0.014, 0.014, dusk ? "#ffe0a0" : "#fff4e0"); }
  // distant tree line
  for (let i = 0; i < 16; i++) ell(g, -0.05 + i * 0.075 + dx * 0.6, HZ - 0.005, 0.05, 0.03 + 0.015 * rnd(13, i), dusk ? "#24345a" : "#5f9a6a");
  // ---- lawn with mown stripes converging on the path's vanishing point ----
  const vx = 0.5 + dx, vy = HZ;
  g.fillStyle = dusk ? "#2e4a66" : "#7cc456"; g.fillRect(-0.1, HZ, 1.2, 0.7);
  for (let i = -9; i <= 9; i++) {
    if (i % 2) continue;
    const a0 = vx + i * 0.16, a1 = vx + (i + 1) * 0.16;
    poly(g, [[vx, vy], [vx + (a0 - vx) * 4, 1.6], [vx + (a1 - vx) * 4, 1.6]], dusk ? "rgba(70,100,130,0.35)" : "rgba(150,210,100,0.45)");
  }
  // ---- the pond (left) with reeds, lily pads, two ducks ----
  const px = 0.19 + dx * 1.2, py = 0.585;
  ell(g, px, py, 0.22, 0.06, dusk ? "#21365e" : "#4f9ad0", lw, INK);
  ell(g, px + 0.02, py - 0.012, 0.15, 0.03, dusk ? "rgba(255,170,120,0.35)" : "rgba(255,255,235,0.45)");
  for (let i = 0; i < 8; i++) { const sx = px - 0.12 + rnd(14, i) * 0.24, sy = py - 0.02 + rnd(15, i) * 0.04; g.fillStyle = dusk ? "rgba(255,200,160,0.8)" : "rgba(255,255,255,0.95)"; g.fillRect(sx, sy, 0.018, 0.003); }
  for (let i = 0; i < 3; i++) ell(g, px + 0.1 - i * 0.05, py + 0.03 - (i % 2) * 0.01, 0.017, 0.006, dusk ? "#2e5a4a" : "#5ab45a", lw * 0.6);
  for (const [x, y] of [[px - 0.07, py - 0.005], [px + 0.04, py + 0.012]]) { ell(g, x, y, 0.022, 0.011, "#fffaf0", lw * 0.8); ell(g, x + 0.016, y - 0.014, 0.009, 0.009, "#fffaf0", lw * 0.8); poly(g, [[x + 0.024, y - 0.016], [x + 0.036, y - 0.013], [x + 0.024, y - 0.01]], "#ff9a2a"); }
  g.strokeStyle = dusk ? "#2a4a40" : "#4a8a3a"; g.lineWidth = lw * 1.2; g.lineCap = "round";
  for (let i = 0; i < 9; i++) { const x = px - 0.22 + i * 0.012, y = py + 0.01; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 0.004 + 0.008 * rnd(16, i), y - 0.05 - 0.03 * rnd(17, i)); g.stroke(); }
  // ---- the big shade tree (left of the path) + its long shadow raking right across the lawn and path ----
  const tx = 0.32 + dx * 1.1, ty = HZ + 0.07;
  if (!dusk) poly(g, [[tx - 0.03, ty], [tx + 0.03, ty], [tx + 0.55, ty + 0.1], [tx + 0.5, ty + 0.14]], "rgba(60,70,150,0.28)");
  poly(g, [[tx - 0.022, ty + 0.005], [tx - 0.016, ty - 0.15], [tx + 0.016, ty - 0.15], [tx + 0.024, ty + 0.005]], dusk ? "#2a2034" : "#7a4a2a", lw);
  blobs(g, tx, ty - 0.24, 0.13, 8, 21, dusk ? "#22404e" : "#3f9a46", lw);
  ell(g, tx - 0.04, ty - 0.29, 0.06, 0.04, dusk ? "rgba(120,150,190,0.25)" : "rgba(190,240,120,0.5)");
  // ---- the path (sandy, winding to the vanishing point) ----
  const pathL = [[vx - 0.005, vy + 0.004], [vx - 0.05, 0.56], [vx - 0.03, 0.66], [vx - 0.13, 0.8], [vx - 0.3, 1.05]];
  const pathR = [[vx + 0.3, 1.05], [vx + 0.16, 0.8], [vx + 0.07, 0.66], [vx + 0.05, 0.56], [vx + 0.005, vy + 0.004]];
  poly(g, [...pathL, ...pathR], dusk ? "#7a6a8a" : "#f2d49a", lw);
  for (let i = 0; i < 16; i++) { const u = i / 15, y = vy + 0.01 + u * u * 0.6, w = 0.006 + u * 0.03; ell(g, vx - 0.02 - u * u * 0.28 - w, y, w, w * 0.45, dusk ? "#8a8aa0" : "#e8e0d0", lw * 0.5); ell(g, vx + 0.02 + u * u * 0.28 + w, y, w, w * 0.45, dusk ? "#8a8aa0" : "#e8e0d0", lw * 0.5); }
  // long shadow bands across the path from the left (golden only), a warm streak (dusk)
  if (!dusk) for (const [y, h] of [[0.62, 0.025], [0.74, 0.04], [0.9, 0.06]]) poly(g, [[-0.1, y], [1.1, y + 0.08], [1.1, y + 0.08 + h], [-0.1, y + h]], "rgba(70,80,170,0.18)");
  else poly(g, [[-0.1, 0.7], [1.1, 0.76], [1.1, 0.8], [-0.1, 0.735]], "rgba(255,170,100,0.28)");
  // ---- a bench (left foreground) ----
  { const bx = 0.12 + dx * 1.6, by = 0.73; for (let k = 0; k < 3; k++) poly(g, [[bx - 0.09, by - 0.06 + k * 0.022], [bx + 0.09, by - 0.065 + k * 0.022], [bx + 0.09, by - 0.052 + k * 0.022], [bx - 0.09, by - 0.047 + k * 0.022]], dusk ? "#5a4050" : "#c8743a", lw * 0.7); for (const sx of [-1, 1]) poly(g, [[bx + sx * 0.08, by - 0.07], [bx + sx * 0.085, by + 0.03], [bx + sx * 0.07, by + 0.03], [bx + sx * 0.068, by - 0.07]], "#2a4a3a", lw * 0.6); }
  // ---- the ice-cream cart (right, mid-ground): striped canopy, mint body, painted cones ----
  { const cx = 0.74 + dx * 1.2, cy = 0.58, s = 1;
    poly(g, [[cx - 0.07 * s, cy], [cx + 0.07 * s, cy], [cx + 0.07 * s, cy - 0.055], [cx - 0.07 * s, cy - 0.055]], dusk ? "#5a8a8a" : "#9ee0c8", lw);
    for (const sx of [-1, 1]) ell(g, cx + sx * 0.045, cy + 0.006, 0.018, 0.018, "#fff4e0", lw);
    g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.moveTo(cx - 0.065, cy - 0.055); g.lineTo(cx - 0.065, cy - 0.12); g.moveTo(cx + 0.065, cy - 0.055); g.lineTo(cx + 0.065, cy - 0.12); g.stroke();
    for (let k = 0; k < 6; k++) poly(g, [[cx - 0.085 + k * 0.0283, cy - 0.12], [cx - 0.085 + (k + 1) * 0.0283, cy - 0.12], [cx - 0.075 + (k + 1) * 0.0233, cy - 0.155], [cx - 0.075 + k * 0.0233, cy - 0.155]], k % 2 ? "#fffaf0" : dusk ? "#c86a9a" : "#ff7aa8");
    poly(g, [[cx - 0.085, cy - 0.12], [cx + 0.085, cy - 0.12], [cx + 0.065, cy - 0.155], [cx - 0.065, cy - 0.155]], null, lw);
    for (let k = 0; k < 3; k++) { const x = cx - 0.04 + k * 0.04; poly(g, [[x - 0.01, cy - 0.04], [x + 0.01, cy - 0.04], [x, cy - 0.012]], "#e8a85a", lw * 0.5); ell(g, x, cy - 0.044, 0.011, 0.009, ["#ff9ab8", "#fff0c8", "#9a5a3a"][k], lw * 0.5); }
  }
  // ---- the lamppost (right, near) ----
  { const lx = 0.9 + dx * 1.8;
    poly(g, [[lx - 0.008, 0.8], [lx - 0.006, 0.18], [lx + 0.006, 0.18], [lx + 0.008, 0.8]], dusk ? "#1e3a34" : "#2f6a4a", lw * 0.8);
    poly(g, [[lx - 0.02, 0.8], [lx + 0.02, 0.8], [lx + 0.014, 0.76], [lx - 0.014, 0.76]], dusk ? "#1e3a34" : "#2f6a4a", lw * 0.8);
    if (dusk) { const gl = g.createRadialGradient(lx, 0.15, 0, lx, 0.15, 0.12); gl.addColorStop(0, "rgba(255,220,140,0.95)"); gl.addColorStop(1, "rgba(255,180,90,0)"); g.fillStyle = gl; g.fillRect(lx - 0.13, 0.02, 0.26, 0.26); }
    poly(g, [[lx - 0.025, 0.18], [lx + 0.025, 0.18], [lx + 0.032, 0.115], [lx - 0.032, 0.115]], dusk ? "#ffd27a" : "#f4f0d8", lw * 0.8);
    poly(g, [[lx - 0.038, 0.115], [lx + 0.038, 0.115], [lx, 0.085]], dusk ? "#1e3a34" : "#2f6a4a", lw * 0.8);
    if (dusk) { const pool = g.createRadialGradient(lx - 0.05, 0.84, 0, lx - 0.05, 0.84, 0.2); pool.addColorStop(0, "rgba(255,200,120,0.45)"); pool.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = pool; g.fillRect(lx - 0.3, 0.7, 0.5, 0.3); }
  }
  // flower bed + tulips (right foreground)
  { const fx = 0.78 + dx * 1.8, fy = 0.82;
    ell(g, fx, fy, 0.12, 0.03, dusk ? "#3a2a3a" : "#8a5a3a", lw);
    for (let i = 0; i < 9; i++) { const x = fx - 0.1 + i * 0.025, y = fy - 0.01 - 0.01 * rnd(30, i); g.strokeStyle = dusk ? "#2a4a3a" : "#3a8a3a"; g.lineWidth = lw * 0.8; g.beginPath(); g.moveTo(x, y + 0.012); g.lineTo(x, y - 0.012); g.stroke(); ell(g, x, y - 0.016, 0.008, 0.01, dusk ? ["#8a4a7a", "#a08a4a"][i % 2] : ["#ff4a6a", "#ffd23a", "#ff8ac8"][i % 3], lw * 0.4); }
  }
  // fireflies at dusk
  if (dusk) for (let i = 0; i < 12; i++) { const x = 0.15 + rnd(40, i) * 0.7, y = 0.52 + rnd(41, i) * 0.3; const fg = g.createRadialGradient(x, y, 0, x, y, 0.012); fg.addColorStop(0, "rgba(255,250,160,0.95)"); fg.addColorStop(1, "rgba(255,240,120,0)"); g.fillStyle = fg; g.fillRect(x - 0.012, y - 0.012, 0.024, 0.024); }
  // warm (gold) / cool (dusk) haze grade
  const hz = g.createLinearGradient(0, 0.3, 0, 0.7); hz.addColorStop(0, "rgba(0,0,0,0)"); hz.addColorStop(0.5, dusk ? "rgba(120,110,200,0.12)" : "rgba(255,220,150,0.14)"); hz.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = hz; g.fillRect(-0.1, 0, 1.2, 1);
};

// =====================================================================================================================
// MIRROR: BEAN's face in the bathroom mirror at blue dawn (what his eyes see at the sink)
// =====================================================================================================================
const SKIN = "#ffdcc0", HAIR = "#6a3b22";
const mirrorPic = (g: G, dx: number) => {
  const lw = 0.006;
  // tiles + grout, the frosted window glow upper-left, the warm low lamp lower-left, the shower curtain stripes, the door
  g.fillStyle = "#8fb4d4"; g.fillRect(-0.1, -0.1, 1.2, 1.2);
  g.strokeStyle = "rgba(230,245,255,0.55)"; g.lineWidth = 0.004;
  for (let i = -2; i < 16; i++) { g.beginPath(); g.moveTo(-0.1, i * 0.08 + 0.02); g.lineTo(1.1, i * 0.08 + 0.02); g.stroke(); g.beginPath(); g.moveTo(i * 0.08 + dx, -0.1); g.lineTo(i * 0.08 + dx, 1.1); g.stroke(); }
  { const wg = g.createRadialGradient(0.22 + dx, 0.2, 0.02, 0.22 + dx, 0.2, 0.3); wg.addColorStop(0, "rgba(245,252,255,0.98)"); wg.addColorStop(0.45, "rgba(200,225,255,0.7)"); wg.addColorStop(1, "rgba(160,200,240,0)"); g.fillStyle = wg; g.fillRect(-0.1, -0.1, 0.7, 0.7);
    poly(g, [[0.1 + dx, 0.08], [0.34 + dx, 0.08], [0.34 + dx, 0.32], [0.1 + dx, 0.32]], "rgba(235,246,255,0.85)", lw * 0.8, "#5a6a8a"); g.strokeStyle = "#5a6a8a"; g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(0.22 + dx, 0.08); g.lineTo(0.22 + dx, 0.32); g.moveTo(0.1 + dx, 0.2); g.lineTo(0.34 + dx, 0.2); g.stroke(); }
  { const lg2 = g.createRadialGradient(0.06 + dx, 0.62, 0, 0.06 + dx, 0.62, 0.3); lg2.addColorStop(0, "rgba(255,190,110,0.85)"); lg2.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = lg2; g.fillRect(-0.3, 0.3, 0.7, 0.7); }
  for (let k = 0; k < 4; k++) poly(g, [[-0.05 + k * 0.035 + dx, 0.35], [-0.02 + k * 0.035 + dx, 0.35], [-0.02 + k * 0.035 + dx, 1.1], [-0.05 + k * 0.035 + dx, 1.1]], k % 2 ? "#f4e8f0" : "#e88aa8");
  poly(g, [[0.88 + dx, 0.18], [1.1, 0.18], [1.1, 1.1], [0.88 + dx, 1.1]], "#3a3654", lw, "#2a2440");
  // ---- BEAN (head centre ~ (0.5, 0.5)) ----
  const cx = 0.5 + dx * 0.4, cy = 0.53, hw = 0.24, hh = 0.29;
  // pyjama shoulders: soft blue with little moons, a collar
  poly(g, [[cx - 0.36, 1.1], [cx - 0.33, 0.9], [cx - 0.12, 0.8], [cx + 0.12, 0.8], [cx + 0.33, 0.9], [cx + 0.36, 1.1]], "#7f9ee0", lw);
  for (let i = 0; i < 7; i++) { const x = cx - 0.28 + i * 0.09, y = 0.93 + (i % 2) * 0.06; ell(g, x, y, 0.016, 0.016, "#fff2b0"); ell(g, x + 0.008, y - 0.005, 0.014, 0.014, "#7f9ee0"); }
  poly(g, [[cx - 0.12, 0.8], [cx, 0.9], [cx + 0.12, 0.8], [cx + 0.09, 0.78], [cx, 0.85], [cx - 0.09, 0.78]], "#fffaf0", lw * 0.8);
  // neck
  poly(g, [[cx - 0.06, 0.74], [cx + 0.06, 0.74], [cx + 0.07, 0.84], [cx, 0.86], [cx - 0.07, 0.84]], SKIN, lw * 0.8);
  // ears
  for (const sx of [-1, 1]) ell(g, cx + sx * hw * 0.98, cy + 0.02, 0.04, 0.055, SKIN, lw);
  // the bean head
  const hg = g.createRadialGradient(cx - 0.06, cy - 0.08, 0.02, cx, cy, hh * 1.1); hg.addColorStop(0, "#ffe9d8"); hg.addColorStop(0.7, SKIN); hg.addColorStop(1, "#f0b8a0");
  ell(g, cx, cy, hw, hh, hg, lw);
  // bed hair: a messy cap + tufts sticking up every which way
  g.save(); g.beginPath(); g.ellipse(cx, cy, hw + 0.004, hh + 0.004, 0, 0, TAU); g.clip();
  ell(g, cx, cy - hh * 0.78, hw * 1.05, hh * 0.45, HAIR); g.restore();
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.32, bx = cx + Math.cos(a) * hw * 0.85, by = cy + Math.sin(a) * hh * 0.85, L = 0.07 + 0.05 * rnd(50, i), b2 = a + (rnd(51, i) - 0.5) * 0.9;
    poly(g, [[bx - 0.025 * Math.sin(a), by + 0.025 * Math.cos(a)], [bx + Math.cos(b2) * L, by + Math.sin(b2) * L], [bx + 0.025 * Math.sin(a), by - 0.025 * Math.cos(a)]], HAIR, lw * 0.8);
  }
  g.save(); g.beginPath(); g.ellipse(cx, cy, hw - 0.002, hh - 0.002, 0, 0, TAU); g.clip(); ell(g, cx, cy - hh * 0.8, hw * 1.02, hh * 0.42, HAIR); g.restore();
  // sleepy eyes (whites, hazel irises looking at the mirror), heavy lids
  for (const sx of [-1, 1]) {
    const ex = cx + sx * 0.085, ey = cy - 0.01;
    ell(g, ex, ey, 0.058, 0.05, "#fffaf2", lw);
    ell(g, ex + 0.004, ey + 0.006, 0.03, 0.03, EYE_PAL.iris); ell(g, ex + 0.004, ey + 0.006, 0.014, 0.014, EYE_PAL.pupil); ell(g, ex - 0.006, ey - 0.004, 0.007, 0.006, "#ffffff");
    g.save(); g.beginPath(); g.ellipse(ex, ey, 0.058, 0.05, 0, 0, TAU); g.clip(); g.fillStyle = "#f6c8ae"; g.fillRect(ex - 0.07, ey - 0.07, 0.14, 0.05); g.restore();
    g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.moveTo(ex - 0.06, ey - 0.02); g.quadraticCurveTo(ex, ey - 0.035, ex + 0.06, ey - 0.02); g.stroke();
    g.lineWidth = lw * 1.4; g.beginPath(); g.moveTo(ex - 0.05, ey - 0.085); g.quadraticCurveTo(ex, ey - 0.1 - sx * 0.006, ex + 0.05, ey - 0.08); g.stroke();
  }
  // red nose + a sleepy little mouth
  ell(g, cx, cy + 0.075, 0.04, 0.032, "#ff5a4a", lw); ell(g, cx - 0.012, cy + 0.065, 0.012, 0.008, "rgba(255,255,255,0.7)");
  g.strokeStyle = INK; g.lineWidth = lw; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 0.04, cy + 0.165); g.quadraticCurveTo(cx, cy + 0.18, cx + 0.04, cy + 0.16); g.stroke();
  // cool dawn grade
  g.fillStyle = "rgba(90,120,200,0.12)"; g.fillRect(-0.1, -0.1, 1.2, 1.2);
};

// =====================================================================================================================
// base cache + composition
// =====================================================================================================================
export type Pic = "park" | "mirror" | "dusk";
const BASES = new Map<string, HTMLCanvasElement>();
const base = (kind: Pic, side: number, S: number) => {
  const key = `${kind}|${side}|${S}`;
  let cv = BASES.get(key);
  if (!cv) {
    cv = document.createElement("canvas"); cv.width = cv.height = S;
    const g = cv.getContext("2d")!; g.scale(S, S);
    const dx = side * 0.03;
    if (kind === "mirror") mirrorPic(g, dx); else parkPic(g, kind === "dusk", dx);
    BASES.set(key, cv);
  }
  return cv;
};
/** one screen state (all 0..1 unless noted); body.ts quantises it into the Dyn key */
export type ScrState = {
  pic: Pic; side: number; mix: number;      // mix: crossfade toward "dusk" (shot 7's eye screens after the last blackout)
  nose: number; noseW: number; dbl: number;  // nose opacity, width (picture units), the two-eye double image
  ring: number; ringPh: number;              // the "see" ring alpha + pulse phase
  erase: number;                             // the eraser swipe progress (0 = not started, 1 = gone)
  alert: number; blink: number;              // the pink NOSE-ALERT rim + its frame-pair blink
  smear: number;                             // the whip-smear (saccade)
  black: number; grain: number;              // the blackout + the grain seed
};
export const drawScreen = (g: G, S: number, st: ScrState) => {
  g.save();
  g.fillStyle = "#000"; g.fillRect(0, 0, S, S);
  if (st.black) {
    // dead glass: near black, a faint blue-grey radial, faint static grain (frame pairs), NO words
    const bg = g.createRadialGradient(S * 0.5, S * 0.45, 0, S * 0.5, S * 0.5, S * 0.55); bg.addColorStop(0, "#14141e"); bg.addColorStop(1, "#050508");
    g.fillStyle = bg; g.fillRect(0, 0, S, S);
    const n = 900, s = S / 260;
    for (let i = 0; i < n; i++) { const a = rnd(st.grain + 3, i); g.fillStyle = `rgba(${a > 0.5 ? "200,210,235" : "90,100,130"},${0.05 + 0.1 * rnd(st.grain + 5, i)})`; g.fillRect(rnd(st.grain, i) * S, rnd(st.grain + 1, i) * S, s * (1 + 2 * rnd(st.grain + 2, i)), s); }
    for (let k = 0; k < 3; k++) { const y = rnd(st.grain + 9, k) * S; g.fillStyle = "rgba(140,150,190,0.05)"; g.fillRect(0, y, S, S * 0.012); }
    g.restore(); return;
  }
  const B = base(st.pic, st.side, S);
  if (st.smear > 0.001) {
    // the saccade whip: the picture streaks sideways (7 offset copies) + speed lines
    const n = 7, d = st.smear * 0.16 * S * (st.side >= 0 ? 1 : -1);
    g.globalAlpha = 1; g.drawImage(B, 0, 0);
    for (let k = 0; k < n; k++) { g.globalAlpha = 0.42 * st.smear; g.drawImage(B, ((k + 1) / n) * d, 0); }
    g.globalAlpha = 1;
    g.fillStyle = `rgba(255,255,255,${0.5 * st.smear})`;
    for (let k = 0; k < 14; k++) { const y = (0.15 + 0.7 * rnd(60, k)) * S; g.fillRect((0.1 + 0.5 * rnd(61, k)) * S, y, (0.2 + 0.3 * rnd(62, k)) * S * st.smear, S * 0.006); }
  } else g.drawImage(B, 0, 0);
  if (st.mix > 0.001) { g.globalAlpha = st.mix; g.drawImage(base("dusk", st.side, S), 0, 0); g.globalAlpha = 1; }
  g.scale(S, S);
  // ---- THE NOSE (each eye: on its own side, leaning toward the centre; OUTPUT: bottom-centre) ----
  const nx = st.side === 0 ? 0.5 : 0.5 - st.side * 0.22, ny = st.side === 0 ? 0.93 : 0.9, tilt = st.side * 0.32;   // the base sits inside the glass so the blob's solid core shows
  const noseC = [nx + Math.sin(tilt) * st.noseW * 0.22, ny - Math.cos(tilt) * st.noseW * 0.22];
  if (st.nose > 0.002 && st.noseW > 0.005) {
    g.save();
    if (st.erase > 0 && st.erase < 1) {
      // only what the eraser has NOT passed yet stays (eyes sweep inward from their outer side, the OUTPUT left -> right)
      const { x: ex, dir } = eraserAt(st);
      g.beginPath(); if (dir > 0) g.rect(ex - 0.02, -1, 3, 3); else g.rect(-2, -1, 2 + ex + 0.02, 3); g.clip();
    }
    g.translate(nx, ny); g.rotate(tilt); g.translate(-nx, -ny);
    // a soft shadow under it, the shared blob, then a firmer body (rim shade + contour + bridge highlight) so it reads on sand
    const w = st.noseW, lobes = st.dbl > 0.01 ? [-1, 1] : [0];
    for (const sd of lobes) { const x = nx + sd * w * 0.12 * st.dbl; const sh = g.createRadialGradient(x, ny, w * 0.3, x, ny, w * 0.62); sh.addColorStop(0, `rgba(90,30,40,${0.28 * st.nose})`); sh.addColorStop(1, "rgba(90,30,40,0)"); g.fillStyle = sh; g.beginPath(); g.ellipse(x, ny, w * 0.62, w * 0.66, 0, Math.PI, 0); g.fill(); }
    drawNoseBlob(g, nx, ny, w, { k: st.nose, dbl: st.dbl });
    for (const sd of lobes) {
      const x = nx + sd * w * 0.12 * st.dbl, a = st.nose * (st.dbl > 0.01 ? 0.6 : 1);
      // (QA B#12) a firm cartoon NOSE body (not a pink disc): two nostril wings, the round bulb over them, dark nostrils, an
      // ink contour, a glossy shine: it reads as a nose at any size, the overshoot included
      const lw = Math.max(0.004, w * 0.024), ink = `rgba(110,40,50,${0.85 * a})`;
      const fillB = (cx0: number, cy0: number, rx: number, ry: number) => {
        const gr = g.createRadialGradient(cx0 - rx * 0.3, cy0 - ry * 0.4, rx * 0.08, cx0, cy0, Math.max(rx, ry));
        gr.addColorStop(0, `rgba(255,226,214,${0.95 * a})`); gr.addColorStop(0.45, `rgba(246,180,162,${0.92 * a})`); gr.addColorStop(1, `rgba(214,132,118,${0.95 * a})`);
        g.fillStyle = gr; g.beginPath(); g.ellipse(cx0, cy0, rx, ry, 0, 0, TAU); g.fill();
        g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
      };
      for (const s2 of [-1, 1]) fillB(x + s2 * w * 0.3, ny - w * 0.07, w * 0.18, w * 0.15);
      fillB(x, ny - w * 0.24, w * 0.3, w * 0.27);
      for (const s2 of [-1, 1]) { g.fillStyle = `rgba(90,24,40,${0.85 * a})`; g.beginPath(); g.ellipse(x + s2 * w * 0.13, ny - w * 0.04, w * 0.075, w * 0.04, s2 * 0.25, 0, TAU); g.fill(); }
      g.fillStyle = `rgba(255,246,240,${0.85 * a})`; g.beginPath(); g.ellipse(x - w * 0.1, ny - w * 0.35, w * 0.07, w * 0.05, -0.5, 0, TAU); g.fill();
      g.beginPath(); g.arc(x + w * 0.1, ny - w * 0.38, w * 0.022, 0, TAU); g.fill();
    }
    g.restore();
  }
  // ---- the "see" ring: a chalky double loop pulsing round the nose ----
  if (st.ring > 0.01) {
    const pr = 1 + 0.07 * Math.sin(st.ringPh * TAU), rx = st.noseW * 0.42 * pr, ry = st.noseW * 0.34 * pr;
    g.save(); g.globalAlpha = Math.min(1, st.ring); g.lineCap = "round";
    for (const [lw, col] of [[0.03, "rgba(36,23,38,0.55)"], [0.016, "#fff3b0"]] as [number, string][]) {
      g.lineWidth = lw; g.strokeStyle = col; g.beginPath();
      for (let k = 0; k <= 64; k++) { const a = (k / 64) * TAU * 1.08 - 0.4, w = 1 + 0.04 * Math.sin(a * 3 + 1); const x = noseC[0] + Math.cos(a) * rx * w, y = noseC[1] + Math.sin(a) * ry * w; if (k) g.lineTo(x, y); else g.moveTo(x, y); }
      g.stroke();
    }
    g.restore();
  }
  // ---- the ERASER swipe + rubber crumbs ----
  if (st.erase > 0 && st.erase < 1) {
    const { x: ex, y: ey, dir } = eraserAt(st);
    // crumbs along the track already swept (they tumble down + fade out)
    for (let i = 0; i < 18; i++) {
      const u = rnd(70, i), x = st.side === 0 ? 0.15 + u * 0.7 : dir > 0 ? 0.08 + u * 0.4 : 0.52 + u * 0.4;
      const passed = dir > 0 ? x < ex - 0.1 : x > ex + 0.1;
      if (!passed) continue;
      const age = Math.abs(ex - x) / 1.2, y = ey + 0.06 + age * 0.35 + rnd(71, i) * 0.05, a = Math.max(0, 1 - st.erase * 1.1) * Math.max(0, 1 - age * 1.2);
      if (a <= 0.02) continue;
      g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rnd(72, i) * 6); ell(g, 0, 0, 0.018 + 0.012 * rnd(73, i), 0.009, i % 3 ? "#e8a0b0" : "#b8a8b8", 0.003); g.restore();
    }
    g.save(); g.translate(ex, ey); g.rotate(-0.18 * dir);
    const w = 0.46, h = 0.2;   // (QA B#16) a bigger eraser: it reads on the eye screens
    const rr2 = (x0: number, y0: number, x1: number, y1: number, r: number) => { g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath(); };
    g.fillStyle = "rgba(36,23,38,0.35)"; rr2(-w / 2 + 0.015, -h / 2 + 0.025, w / 2 + 0.015, h / 2 + 0.025, 0.035); g.fill();
    g.fillStyle = "#ff9ab4"; rr2(-w / 2, -h / 2, w / 2, h / 2, 0.035); g.fill();
    g.save(); rr2(-w / 2, -h / 2, w / 2, h / 2, 0.035); g.clip(); g.fillStyle = "#4f86e0"; g.fillRect(-w / 2 + (dir > 0 ? 0 : w * 0.45), -h, w * 0.55, h * 2); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(-w / 2, -h / 2, w, h * 0.22); g.restore();
    g.lineWidth = 0.013; g.strokeStyle = INK; rr2(-w / 2, -h / 2, w / 2, h / 2, 0.035); g.stroke();
    g.restore();
  }
  // ---- the pink NOSE-ALERT rim (frame-pair blink) ----
  if (st.alert > 0.01) {
    const a = st.alert * (st.blink ? 0.85 : 0.45);
    const rg = g.createRadialGradient(0.5, 0.5, 0.36, 0.5, 0.5, 0.5); rg.addColorStop(0, "rgba(255,60,140,0)"); rg.addColorStop(1, `rgba(255,60,140,${a})`);
    g.fillStyle = rg; g.fillRect(0, 0, 1, 1);
  }
  // ---- the limbal vignette + faint scanlines (the glass reads as a screen; the dissolve from BEAN's iris lands on a dark rim) ----
  const vg = g.createRadialGradient(0.5, 0.5, 0.33, 0.5, 0.5, 0.5); vg.addColorStop(0, "rgba(40,18,10,0)"); vg.addColorStop(0.8, "rgba(40,18,10,0.22)"); vg.addColorStop(1, "rgba(30,12,8,0.62)");
  g.fillStyle = vg; g.fillRect(0, 0, 1, 1);
  g.fillStyle = "rgba(0,0,0,0.045)"; for (let y = 0; y < 1; y += 0.008) g.fillRect(0, y, 1, 0.0028);
  g.restore();
};
const eraserAt = (st: ScrState) => {
  const dir = st.side === 0 ? 1 : st.side < 0 ? -1 : 1;   // LEFT eye (nose lower-right): sweeps right -> left; RIGHT eye: left -> right
  const u = st.erase, e = u * u * (3 - 2 * u), x = dir > 0 ? -0.3 + 1.6 * e : 1.3 - 1.6 * e;
  return { x, y: (st.side === 0 ? 0.84 : 0.78) + 0.025 * Math.sin(u * TAU * 4), dir };
};
/** a mini picture for the film strip frames (BEAN's mirror face, tiny) */
export const filmThumb = (S: number) => base("mirror", 0, S);
