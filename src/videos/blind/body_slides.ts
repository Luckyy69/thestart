// OWNER: agent b (interior). THE SCREEN's SLIDES (cinema; body_screen.ts composes them): BEAN's VIEW through his life, painted in the
// house style (flat colour + ink lines), 9:16 canvases (SW x SH, u 0..1 left -> right, v 0..1 TOP -> bottom = screenPt's UV), cached
// once each. Generic designs only (no logos, no real places, no text).
//   0 blank   the screen before the projector bangs on (a plain off-white sheet)
//   1 baby    his POV from the cot: a starry mobile, two smiling (generic) parent beans leaning in, the cot bars in front
//   2 kid     his POV on a bike: red handlebars + a bell, a park path to the horizon, round trees, a happy dog running alongside
//   3 today   his POV at a desk: a steaming mug, a notebook + pencil, a plant, a window onto rooftops + sky
//   4 street  THE HOOK's street POV: pastel house fronts on both sides converging down the street to the LOW SUN, cobbles + long shadows
//             toward us, THE RED / CREAM STRIPED AWNING on the right (its stripes pass right of + behind HOLE_UV: SAMPLE_UV.stripes),
//             open SKY above the hole (SAMPLE_UV.sky), bunting high across the street, lamp posts
import { HOLE_UV, BS_PAL } from "./story";

export const SW = 1152, SH = 2048;
const INK = "#241726";
type G = CanvasRenderingContext2D;
type P = [number, number];
const X = (u: number) => u * SW, Y = (v: number) => v * SH;
const poly = (g: G, pts: P[], fill: string | CanvasGradient | null, lw = 0) => {
  g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(X(u), Y(v)) : g.moveTo(X(u), Y(v)))); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
};
const ell = (g: G, u: number, v: number, ru: number, rv: number, fill: string | CanvasGradient | null, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(X(u), Y(v), ru * SW, rv * SW, rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
const line = (g: G, pts: P[], lw: number, col = INK) => { g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(X(u), Y(v)) : g.moveTo(X(u), Y(v)))); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); };
const vg = (g: G, v0: number, v1: number, cols: string[]) => { const gr = g.createLinearGradient(0, Y(v0), 0, Y(v1)); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const rnd = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const cloud = (g: G, u: number, v: number, s: number) => {
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6;
  const bumps: [number, number, number][] = [[-0.9, 0.1, 0.55], [-0.35, -0.25, 0.7], [0.3, -0.2, 0.62], [0.85, 0.12, 0.5]];
  g.beginPath(); for (const [x, y, r] of bumps) { g.moveTo(X(u + x * s) + r * s * SW, Y(v) + y * s * SW); g.arc(X(u + x * s), Y(v) + y * s * SW, r * s * SW, 0, Math.PI * 2); }
  g.fill(); g.stroke(); g.beginPath(); for (const [x, y, r] of bumps) { g.moveTo(X(u + x * s) + (r - 0.04) * s * SW, Y(v) + y * s * SW); g.arc(X(u + x * s), Y(v) + y * s * SW, (r - 0.04) * s * SW, 0, Math.PI * 2); } g.fill();
};
/** a smiling generic bean face (a parent), centre (u, v), size s (width units) */
const parent = (g: G, u: number, v: number, s: number, skin: string, hair: string, side: number) => {
  ell(g, u, v + 0.62 * s, 0.9 * s, 0.55 * s, side < 0 ? "#6aaee8" : "#ffb02a", 7);        // shoulders
  ell(g, u, v, 0.62 * s, 0.56 * s, skin, 8);
  g.save(); g.beginPath(); g.ellipse(X(u), Y(v), 0.62 * s * SW, 0.56 * s * SW, 0, 0, Math.PI * 2); g.clip();
  ell(g, u, v - 0.5 * s, 0.75 * s, 0.32 * s, hair, 0);
  g.restore(); ell(g, u, v, 0.62 * s, 0.56 * s, null, 8);
  for (const sd of [-1, 1]) { ell(g, u + sd * 0.2 * s, v + 0.02 * s, 0.075 * s, 0.09 * s, "#ffffff", 5); ell(g, u + sd * 0.2 * s - side * 0.02 * s, v + 0.04 * s, 0.04 * s, 0.05 * s, INK); }
  ell(g, u - 0.36 * s, v + 0.2 * s, 0.08 * s, 0.05 * s, "rgba(255,110,130,0.5)"); ell(g, u + 0.36 * s, v + 0.2 * s, 0.08 * s, 0.05 * s, "rgba(255,110,130,0.5)");
  g.beginPath(); g.arc(X(u), Y(v) + 0.2 * s * SW, 0.18 * s * SW, 0.15, Math.PI - 0.15); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
};
const star = (g: G, u: number, v: number, r: number, fill: string) => {
  const pts: P[] = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; pts.push([u + Math.cos(a) * q, v + (Math.sin(a) * q * SW) / SH]); }
  poly(g, pts, fill, 6);
};

const blank = (g: G) => { g.fillStyle = "#eeeae2"; g.fillRect(0, 0, SW, SH); };

const baby = (g: G) => {
  g.fillStyle = vg(g, 0, 1, ["#ffe8b0", "#ffd88a"]); g.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 40; i++) { const u = rnd(i, 1), v = rnd(i, 2) * 0.75; ell(g, u, v, 0.012, 0.012, "rgba(255,255,255,0.55)"); }
  // the mobile: a bar + strings + stars / a moon
  // (QA-B fix C20) the mobile hangs lower: its bar + top wire clear of the watermark band
  const MB = 0.12;
  line(g, [[0.2, MB], [0.8, MB]], 12); line(g, [[0.5, 0.04], [0.5, MB]], 8);
  const hang: [number, number, string][] = [[0.24, 0.26, "#ffd23a"], [0.4, 0.33, "#ff8ab0"], [0.62, 0.28, "#8ad0ff"], [0.77, 0.36, "#ffd23a"]];
  for (const [u, v, c] of hang) { line(g, [[u, MB], [u, v - 0.03]], 4); star(g, u, v, 0.055, c); }
  // the moon (left of centre, high)
  ell(g, 0.5, 0.21, 0.06, 0.06, "#fff4b0", 6); ell(g, 0.525, 0.2, 0.05, 0.05, "#ffe8b0", 0);
  // the two parents leaning in from the sides
  parent(g, 0.2, 0.52, 0.26, "#ffd8b8", "#3a2418", 1);
  parent(g, 0.86, 0.6, 0.24, "#e0a070", "#1e1a22", -1);
  // the cot: a top rail + bars in front (foreground, big)
  g.fillStyle = "#f4f0ff"; g.fillRect(0, Y(0.8), SW, Y(0.045)); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-10, Y(0.8), SW + 20, Y(0.045));
  for (let i = 0; i < 9; i++) { const u = 0.04 + i * 0.12; g.fillStyle = "#f4f0ff"; g.fillRect(X(u), Y(0.845), X(0.05), SH); g.strokeRect(X(u), Y(0.845), X(0.05), SH); }
  g.fillStyle = "rgba(255,180,200,0.5)"; g.fillRect(0, Y(0.95), SW, SH);
};

const kid = (g: G) => {
  g.fillStyle = vg(g, 0, 0.5, ["#5aa8f0", "#b8e0ff"]); g.fillRect(0, 0, SW, Y(0.5));
  cloud(g, 0.22, 0.12, 0.09); cloud(g, 0.78, 0.2, 0.07);
  g.fillStyle = vg(g, 0.48, 1, ["#7ad06a", "#3a9a4a"]); g.fillRect(0, Y(0.48), SW, SH);
  // trees on the horizon
  for (let i = 0; i < 9; i++) { const u = -0.05 + i * 0.14, h = 0.05 + 0.03 * rnd(i, 3); line(g, [[u, 0.48], [u, 0.48 - h * 0.5]], 10, "#6a4a2a"); ell(g, u, 0.48 - h, 0.06, 0.055, i % 2 ? "#2a8a4a" : "#3aa85a", 6); }
  // the path to the horizon
  poly(g, [[0.47, 0.48], [0.53, 0.48], [0.95, 1.0], [0.05, 1.0]], "#e8c890", 7);
  for (let i = 0; i < 6; i++) { const v = 0.52 + i * i * 0.012; line(g, [[0.5 - (v - 0.48) * 0.4, v], [0.5 - (v - 0.48) * 0.25, v]], 4, "rgba(150,110,60,0.5)"); }
  // the dog running alongside (left, on the grass)
  const du = 0.2, dv = 0.66;
  ell(g, du, dv, 0.11, 0.05, "#c8844a", 7);
  for (const [lx, ld] of [[-0.07, 0.4], [-0.03, -0.3], [0.05, 0.3], [0.09, -0.4]] as [number, number][]) line(g, [[du + lx, dv + 0.015], [du + lx + 0.03 * ld, dv + 0.05]], 14, "#a8642a");
  ell(g, du + 0.12, dv - 0.03, 0.055, 0.045, "#c8844a", 7);
  ell(g, du + 0.1, dv - 0.035, 0.018, 0.04, "#8a4a1a", 5, 0.5);                            // a floppy ear
  ell(g, du + 0.14, dv - 0.035, 0.012, 0.012, INK); ell(g, du + 0.175, dv - 0.02, 0.012, 0.01, INK);
  line(g, [[du + 0.15, dv - 0.005], [du + 0.165, dv + 0.008]], 5, "#ff6a8a");
  line(g, [[du - 0.1, dv - 0.01], [du - 0.15, dv - 0.05]], 12, "#c8844a");
  // the handlebars (foreground, bottom)
  line(g, [[-0.05, 0.86], [0.3, 0.83], [0.5, 0.9], [0.7, 0.83], [1.05, 0.86]], 44, INK); line(g, [[-0.05, 0.86], [0.3, 0.83], [0.5, 0.9], [0.7, 0.83], [1.05, 0.86]], 30, "#e0303a");
  for (const sd of [-1, 1]) { const u = 0.5 + sd * 0.42; line(g, [[u - 0.08, 0.855], [u + 0.08, 0.855]], 64, INK); line(g, [[u - 0.08, 0.855], [u + 0.08, 0.855]], 50, "#3a3a4a"); }
  line(g, [[0.5, 0.9], [0.5, 1.05]], 50, INK); line(g, [[0.5, 0.9], [0.5, 1.05]], 36, "#e0303a");
  ell(g, 0.66, 0.8, 0.035, 0.03, "#ffd23a", 6);                                              // the bell
};

const today = (g: G) => {
  g.fillStyle = "#a8c8e8"; g.fillRect(0, 0, SW, SH);
  // the window (sky + rooftops)
  g.fillStyle = vg(g, 0.08, 0.5, ["#7ab8f0", "#d8ecff"]); g.fillRect(X(0.12), Y(0.08), X(0.76), Y(0.44));
  cloud(g, 0.32, 0.17, 0.05);
  for (let i = 0; i < 6; i++) { const u = 0.12 + i * 0.13, h = 0.06 + 0.05 * rnd(i, 9); poly(g, [[u, 0.52], [u, 0.52 - h], [u + 0.065, 0.52 - h - 0.03], [u + 0.13, 0.52 - h], [u + 0.13, 0.52]], ["#e8a080", "#f2c890", "#c8a0d8"][i % 3], 5); }
  g.lineWidth = 14; g.strokeStyle = "#fff8ee"; g.strokeRect(X(0.12), Y(0.08), X(0.76), Y(0.44)); line(g, [[0.5, 0.08], [0.5, 0.52]], 14, "#fff8ee"); line(g, [[0.12, 0.3], [0.88, 0.3]], 14, "#fff8ee");
  g.lineWidth = 7; g.strokeStyle = INK; g.strokeRect(X(0.12) - 7, Y(0.08) - 7, X(0.76) + 14, Y(0.44) + 14);
  // the desk
  poly(g, [[0, 0.64], [1, 0.64], [1, 1], [0, 1]], "#c8844a", 8);
  for (let i = 0; i < 5; i++) line(g, [[0, 0.68 + i * 0.07], [1, 0.69 + i * 0.07]], 4, "rgba(120,60,30,0.35)");
  // the notebook + pencil
  poly(g, [[0.08, 0.74], [0.46, 0.72], [0.5, 0.9], [0.1, 0.93]], "#fff8ee", 7);
  for (let i = 0; i < 5; i++) line(g, [[0.13, 0.77 + i * 0.03], [0.44, 0.755 + i * 0.03]], 4, "rgba(90,138,255,0.6)");
  line(g, [[0.26, 0.86], [0.52, 0.7]], 22, INK); line(g, [[0.26, 0.86], [0.52, 0.7]], 12, "#ffd23a");
  // the mug + steam
  poly(g, [[0.6, 0.66], [0.78, 0.66], [0.77, 0.8], [0.61, 0.8]], "#ff6a5a", 7);
  g.beginPath(); g.arc(X(0.79), Y(0.72), 0.04 * SW, -1.2, 1.2); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = "#ff6a5a"; g.stroke();
  for (const du of [0.65, 0.72]) line(g, [[du, 0.63], [du + 0.02, 0.6], [du - 0.01, 0.57], [du + 0.01, 0.54]], 7, "rgba(255,255,255,0.8)");
  // the plant
  poly(g, [[0.84, 0.6], [0.98, 0.6], [0.96, 0.7], [0.86, 0.7]], "#e0a050", 7);
  for (const [a, c] of [[-0.6, "#3aa85a"], [-0.1, "#2a8a4a"], [0.4, "#3aa85a"]] as [number, string][]) ell(g, 0.91 + 0.05 * Math.sin(a), 0.56, 0.025, 0.06, c, 5, a);
};

/** THE HOOK's street (slide 4): the vanishing point VP, the low sun, both house rows, THE AWNING right of the hole */
export const VP: P = [0.4, 0.52];
const street = (g: G) => {
  // the sky: blue overhead -> a warm golden glow at the low sun
  g.fillStyle = vg(g, 0, 0.56, ["#6aa8ea", BS_PAL.sky, "#ffe0a0", "#ffc870"]); g.fillRect(0, 0, SW, Y(0.6));
  const sun = g.createRadialGradient(X(0.39), Y(0.5), 0, X(0.39), Y(0.5), 0.35 * SW);
  sun.addColorStop(0, "rgba(255,250,220,1)"); sun.addColorStop(0.12, "rgba(255,236,170,0.95)"); sun.addColorStop(0.45, "rgba(255,210,130,0.35)"); sun.addColorStop(1, "rgba(255,210,130,0)");
  g.fillStyle = sun; g.fillRect(0, 0, SW, SH);
  cloud(g, 0.15, 0.1, 0.06); cloud(g, 0.68, 0.06, 0.05);
  // the cobbles (warm, long shadows toward us)
  poly(g, [[0, 0.88], [VP[0] - 0.03, 0.535], [VP[0] + 0.05, 0.535], [1, 0.83], [1, 1], [0, 1]], BS_PAL.cobble, 0);
  for (let i = 0; i < 18; i++) { const v = 0.545 + 0.025 * i * i * 0.08 + i * 0.012; const w = (v - 0.53) * 2.2; line(g, [[VP[0] - w, v], [VP[0] + 0.02 + w, v]], 3, "rgba(120,80,60,0.35)"); }
  for (let i = -6; i <= 6; i++) line(g, [[VP[0] + 0.01 + i * 0.004, 0.54], [VP[0] + 0.01 + i * 0.16, 1.02]], 3, "rgba(120,80,60,0.3)");
  // long shadows from the lamp posts toward us
  for (const [u0, sd] of [[0.18, -1], [0.85, 1]] as [number, number][]) poly(g, [[u0, 0.79 - sd * 0.0], [u0 + 0.025, 0.79], [u0 + 0.12 * sd + 0.06, 1.0], [u0 + 0.12 * sd - 0.02, 1.0]], "rgba(70,80,160,0.35)", 0);
  // the LEFT house row (in blue shade: the sun is ahead-left, their fronts face away from it)
  const Lrow = [[0, -0.02], [0.345, 0.43]], Lbot = [[0, 0.9], [0.345, 0.56]];
  const LC = ["#f2b8c8", "#a8d8c8", "#f2d890", "#c8b8f0", "#f2c0a0"];
  const lt = (u: number) => { const k = u / 0.345; return [lerp(Lrow[0][1], Lrow[1][1], k), lerp(Lbot[0][1], Lbot[1][1], k)]; };
  const Lx = [0, 0.13, 0.22, 0.28, 0.32, 0.345];
  for (let i = 0; i < Lx.length - 1; i++) {
    const a = Lx[i], b = Lx[i + 1], [ta, ba] = lt(a), [tb, bb] = lt(b), roof = 0.02 + 0.03 * (i % 2);
    poly(g, [[a, ta - roof], [b, tb - roof * 0.8], [b, bb], [a, ba]], LC[i], 6);
    poly(g, [[a, ta - roof], [b, tb - roof * 0.8], [b, tb + 0.012], [a, ta + 0.02]], "#c86a5a", 5);
    for (const fy of [0.3, 0.6]) {
      const w0 = lerp(a, b, 0.25), w1 = lerp(a, b, 0.7), y0a = lerp(ta, ba, fy), y0b = lerp(tb, bb, fy), y1a = lerp(ta, ba, fy + 0.16), y1b = lerp(tb, bb, fy + 0.16);
      const k0 = (w0 - a) / (b - a), k1 = (w1 - a) / (b - a);
      poly(g, [[w0, lerp(y0a, y0b, k0)], [w1, lerp(y0a, y0b, k1)], [w1, lerp(y1a, y1b, k1)], [w0, lerp(y1a, y1b, k0)]], "#4a6aa8", 4);
    }
  }
  poly(g, [[0, -0.02], [0.345, 0.43], [0.345, 0.56], [0, 0.9]], "rgba(60,80,170,0.22)", 0); // the blue shade
  // the RIGHT house row (sunlit, warm)
  const Rx = [1.0, 0.8, 0.66, 0.56, 0.5, 0.465];
  const rt = (u: number) => { const k = (1 - u) / 0.535; return [lerp(-0.06, 0.425, k), lerp(0.84, 0.555, k)]; };
  const RC = ["#f2d8a0", "#9ad0e8", "#f2b0a0", "#d8e8a0", "#f0c8e0"];
  for (let i = 0; i < Rx.length - 1; i++) {
    const a = Rx[i], b = Rx[i + 1], [ta, ba] = rt(a), [tb, bb] = rt(b), roof = 0.025 + 0.02 * (i % 2);
    poly(g, [[a, ta - roof], [b, tb - roof * 0.8], [b, bb], [a, ba]], RC[i], 6);
    poly(g, [[a, ta - roof], [b, tb - roof * 0.8], [b, tb + 0.012], [a, ta + 0.02]], "#b85a4a", 5);
    const fy = 0.18, w0 = lerp(a, b, 0.25), w1 = lerp(a, b, 0.7);
    const yy = (u: number, q: number) => { const k = (u - a) / (b - a); return lerp(lerp(ta, ba, q), lerp(tb, bb, q), k); };
    poly(g, [[w0, yy(w0, fy)], [w1, yy(w1, fy)], [w1, yy(w1, fy + 0.15)], [w0, yy(w0, fy + 0.15)]], "#3a5a98", 4);
    poly(g, [[w0, yy(w0, 0.72)], [w1, yy(w1, 0.72)], [w1, yy(w1, 0.97)], [w0, yy(w0, 0.97)]], "#7a4a3a", 4);
  }
  // THE AWNING (red / cream stripes) along the right row, from the frame edge to u 0.47: valance + scallops
  const aw = (u: number, q: number) => { const [t, b] = rt(u); return lerp(t, b, q); };
  const N = 16, us: number[] = [];
  for (let i = 0; i <= N; i++) { const k = i / N; us.push(1.02 - (1.02 - 0.47) * (1 - Math.pow(1 - k, 1.6))); }
  for (let i = 0; i < N; i++) {
    const a = us[i], b = us[i + 1];
    poly(g, [[a, aw(a, 0.46)], [b, aw(b, 0.46)], [b, aw(b, 0.6)], [a, aw(a, 0.6)]], i % 2 ? BS_PAL.awningB : BS_PAL.awningA, 0);
    const m = (a + b) / 2;
    g.beginPath(); g.moveTo(X(a), Y(aw(a, 0.6))); g.quadraticCurveTo(X(m), Y(aw(m, 0.66)), X(b), Y(aw(b, 0.6))); g.closePath();
    g.fillStyle = i % 2 ? BS_PAL.awningB : BS_PAL.awningA; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  }
  line(g, us.map((u) => [u, aw(u, 0.46)] as P), 6); line(g, us.map((u) => [u, aw(u, 0.6)] as P), 3);
  poly(g, [[1.02, aw(1, 0.6)], [0.47, aw(0.47, 0.6)], [0.47, aw(0.47, 0.64)], [1.02, aw(1, 0.75)]], "rgba(60,60,150,0.25)", 0); // its shade on the wall
  // bunting high across the street
  // (QA-B fix C20) a touch lower: the pennants clear of the watermark band in C9full
  const bun: P[] = []; for (let i = 0; i <= 12; i++) { const u = i / 12; bun.push([u, 0.16 + 0.05 * Math.sin(Math.PI * u)]); }
  line(g, bun, 4);
  const BC = ["#ff4a6a", "#ffd23a", "#4ab8ff", "#5ad06a"];
  for (let i = 0; i < 12; i++) { const [u0, v0] = bun[i], [u1, v1] = bun[i + 1]; poly(g, [[u0 + 0.008, v0], [u1 - 0.008, v1], [(u0 + u1) / 2, (v0 + v1) / 2 + 0.035]], BC[i % 4], 4); }
  // lamp posts
  for (const [u, v0, h, s] of [[0.19, 0.79, 0.3, 1], [0.86, 0.79, 0.3, 1], [0.3, 0.62, 0.12, 0.45]] as [number, number, number, number][]) {
    line(g, [[u, v0], [u, v0 - h]], 16 * s, INK); line(g, [[u, v0], [u, v0 - h]], 9 * s, "#3a3a5a");
    ell(g, u, v0 - h - 0.012 * s, 0.025 * s, 0.03 * s, "#fff2a8", 6 * s);
  }
  void HOLE_UV;
};

export const SLIDE_DRAW: ((g: G) => void)[] = [blank, baby, kid, today, street];
