// OWNER: props/fx agent. Painted Canvas2D textures for the 3D props (props.ts): the YOU ARE HERE map (ONE canvas,
// redrawn by props.ts when the traced step changes), the altimeter face + its rolling counter (ONE canvas, redrawn per
// 10 ft step), the OPEN / CLOSED flip board, the spirit level's face + "BALANCED" plate, the MDCCIV date stone, the
// "= 1704" note, the book's two pages, the green SPLAT decal (the portal 2 face) + the PUDDING top (its twin: the
// portal 2 landing), the pudding's foil lid, the tray top and the trolley front. Generic designs only: no real logos.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
const SERIF = "Georgia, 'DejaVu Serif', 'Liberation Serif', serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
type P2 = [number, number];
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const txt = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, font = FONT, stroke = 0, sc = INK, maxW?: number, weight = 900) => {
  g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = sc; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const poly = (g: G, pts: P2[], fill: string | CanvasGradient | null, w = 0, col = INK) => {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); }
};
const curve = (g: G, pts: P2[], w: number, col: string, dash: number[] = []) => {
  g.save(); g.setLineDash(dash); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = w;
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); }
};
/** point at clock angle a (0 = up, + = clockwise) radius r round (cx, cy) */
const pol = (cx: number, cy: number, a: number, r: number): P2 => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
/** a smooth blob outline (closed), radius jittered per lobe */
const blob = (cx: number, cy: number, r: number, n: number, seed: number, amp: number): P2[] => {
  const out: P2[] = [];
  const k = Array.from({ length: n }, (_, i) => 1 + amp * (rnd(seed, i) - 0.5));
  for (let i = 0; i < n * 8; i++) {
    const u = i / 8, i0 = Math.floor(u), f = u - i0, a = (u / n) * Math.PI * 2;
    const s = f * f * (3 - 2 * f), rr2 = r * (k[i0 % n] * (1 - s) + k[(i0 + 1) % n] * s);
    out.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]);
  }
  return out;
};
/** sample a polyline by arc fraction */
const along = (pts: P2[], u: number): P2 => {
  const L: number[] = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const s = Math.max(0, Math.min(1, u)) * L[L.length - 1];
  let i = 1;
  while (i < pts.length - 1 && L[i] < s) i++;
  const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
};
const bez = (a: P2, c: P2, b: P2, n = 16): P2[] => { const o: P2[] = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); } return o; };

// ============================================================ the YOU ARE HERE map (960 x 1280, ONE canvas)
export const MAP_W = 960, MAP_H = 1280;
/** the traced route on the map (canvas px): from the middle ear ("YOU ARE HERE") down + forward to the THROAT */
export const MAP_ROUTE: P2[] = [...bez([560, 560], [470, 600], [430, 690], 10), ...bez([430, 690], [395, 770], [330, 800], 10).slice(1)];
/** canvas px of the "YOU ARE HERE" dot and the THROAT label (fx pulses there) */
export const MAP_HERE: P2 = [560, 560], MAP_THROAT: P2 = [300, 905];
export const drawMap = (g: G, step: number, steps: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const W = MAP_W, H = MAP_H;
  // board: cream with a faint grid
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#fff8e6"); bg.addColorStop(1, "#f1e4c4");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(120,100,70,0.12)"; g.lineWidth = 2;
  for (let x = 40; x < W; x += 60) { g.beginPath(); g.moveTo(x, 170); g.lineTo(x, H - 150); g.stroke(); }
  for (let y = 170; y < H - 150; y += 60) { g.beginPath(); g.moveTo(20, y); g.lineTo(W - 20, y); g.stroke(); }
  // header (mall directory)
  rr(g, 30, 26, W - 30, 150, 26); g.fillStyle = "#1f8a8a"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  txt(g, "HEAD DIRECTORY", W / 2, 72, 62, "#ffffff", FONT, 0, INK, W - 120);
  txt(g, "LEVEL: EAR", W / 2, 124, 30, "#bff4ec", FONT, 0, INK, 400);
  // BEAN's head in profile (facing left), cut open: skin, hair tufts, nose, eye, neck
  const head = blob(500, 610, 300, 9, 3, 0.08).map(([x, y]): P2 => [x, 610 + (y - 610) * 1.02]);
  poly(g, head, "#ffe2c2", 0);
  // neck + throat column
  poly(g, [[360, 820], [560, 830], [580, 1060], [340, 1060]], "#ffe2c2", 0);
  poly(g, head, null, 10); curve(g, [[360, 860], [340, 1060]], 10, INK); curve(g, [[575, 880], [585, 1060]], 10, INK);
  // nose + mouth (left)
  poly(g, [[212, 540], [150, 640], [215, 660]], "#ffd2ae", 9);
  curve(g, [[220, 735], [255, 745]], 8, INK);
  ell(g, 300, 500, 18, 22, INK); ell(g, 294, 492, 6, 6, "#ffffff");
  curve(g, [[260, 450], [330, 440]], 9, INK);
  // hair tufts on top
  for (let i = 0; i < 7; i++) { const x = 300 + i * 52, y = 330 - 14 * Math.sin(i * 0.9); poly(g, [[x - 30, y + 30], [x + 4, y - 50 - 18 * rnd(5, i)], [x + 34, y + 30]], "#6a4028", 7); }
  // cross-section: a soft pink inside region with the passages
  poly(g, blob(470, 640, 200, 8, 9, 0.12), "rgba(255,150,150,0.25)", 0);
  // the throat (pink tube from behind the nose down the neck)
  curve(g, [[300, 720], [330, 790], [400, 860], [450, 1060]], 70, "#f39aa0"); curve(g, [[300, 720], [330, 790], [400, 860], [450, 1060]], 70 - 16, "#ffc4c4");
  // the outer ear (right) + the CANAL into the head
  ell(g, 760, 600, 70, 120, "#ffd2ae", 9); ell(g, 762, 610, 34, 70, "#f0b090", 6);
  curve(g, [[740, 585], [650, 570], [600, 562]], 46, "#f6b0a0"); curve(g, [[740, 585], [650, 570], [600, 562]], 30, "#ffe8d8");
  // the DRUM (a little pearly oval) + the middle-ear room behind it
  ell(g, 590, 562, 10, 34, "#fff4ec", 6);
  ell(g, 548, 562, 36, 44, "#ffd8c8", 6);
  // labels with leader lines
  const tag = (s: string, x: number, y: number, lx: number, ly: number, fill = "#ffffff", size = 34, w = 0) => {
    curve(g, [[x, y], [lx, ly]], 5, INK);
    g.save(); g.font = `900 ${size}px ${FONT}`; const tw = w || g.measureText(s).width + 36; g.restore();
    rr(g, lx - tw / 2, ly - size * 0.75, lx + tw / 2, ly + size * 0.75, 14); g.fillStyle = fill; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    txt(g, s, lx, ly + 2, size, INK, FONT, 0, INK, tw - 16);
  };
  tag("CANAL", 680, 572, 760, 420);
  tag("DRUM", 592, 528, 600, 330);
  // the SECRET TUNNEL: faint dashes for the whole route, bold red dots for the traced part
  curve(g, MAP_ROUTE, 10, "rgba(36,23,38,0.25)", [6, 20]);
  const k = Math.max(0, Math.min(1, step / steps)), n = Math.round(22 * k);
  for (let i = 0; i <= n; i++) { const [x, y] = along(MAP_ROUTE, i / 22); ell(g, x, y, 11, 11, "#e8243a", 0); ell(g, x - 3, y - 3, 4, 4, "rgba(255,255,255,0.8)"); }
  if (k > 0.02 && k < 0.999) { const [x, y] = along(MAP_ROUTE, k); ell(g, x, y, 17, 17, "#ffe14a", 6); }
  g.save(); g.translate(150, 760); g.rotate(-0.12);
  rr(g, -125, -54, 125, 54, 16); g.fillStyle = "#e9e0ff"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  txt(g, "SECRET TUNNEL", 0, -14, 30, INK, FONT, 0, INK, 230); txt(g, "(shhh)", 0, 24, 26, "#6a4aa8", HAND, 0, INK, 200, 700);
  g.restore(); curve(g, [[270, 765], [390, 735]], 5, INK, [8, 10]);
  // THROAT label (lights up yellow when the route arrives)
  const done = k >= 0.999;
  tag("THROAT", 330, 800, MAP_THROAT[0], MAP_THROAT[1], done ? "#ffe14a" : "#ffffff", 40);
  if (done) { g.save(); g.translate(MAP_THROAT[0] + 120, MAP_THROAT[1] - 60); g.rotate(0.2); txt(g, "ding!", 0, 0, 34, "#e8243a", HAND, 8, "#ffffff", 200, 700); g.restore(); }
  // YOU ARE HERE: red dot + red pill
  ell(g, MAP_HERE[0], MAP_HERE[1], 26, 26, "#e8243a", 7); ell(g, MAP_HERE[0] - 8, MAP_HERE[1] - 8, 8, 8, "rgba(255,255,255,0.85)");
  curve(g, [[MAP_HERE[0] + 10, MAP_HERE[1] - 26], [640, 250 - 5]], 5, INK);
  rr(g, 470, 196, 900, 290, 46); g.fillStyle = "#e8243a"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  txt(g, "YOU ARE HERE", 685, 245, 50, "#ffffff", FONT, 0, INK, 400);
  // footer (kept decorative: the caption band may cover the board's bottom)
  g.fillStyle = "#1f8a8a"; g.fillRect(30, H - 120, W - 60, 10);
  txt(g, "please do not lick the map", W / 2, H - 70, 28, "rgba(36,23,38,0.55)", HAND, 0, INK, W - 120, 700);
  g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, W - 14, H - 14);
};

// ============================================================ the altimeter
/** the dial face (1024): black, white numerals 0-9 round (hundreds of feet), ticks, "CABIN ALT", the counter window
 *  cut-out (dark, the counter canvas sits on top) */
export const altFaceTex = () => ctex("ea_alt_face", 1024, 1024, (g) => {
  const C = 512;
  const bg = g.createRadialGradient(C - 140, C - 170, 40, C, C, 512); bg.addColorStop(0, "#3a3a46"); bg.addColorStop(1, "#14141a");
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 50; i++) {
    const a = (i / 50) * Math.PI * 2, big = i % 5 === 0, [x0, y0] = pol(C, C, a, 470), [x1, y1] = pol(C, C, a, big ? 400 : 435);
    g.strokeStyle = "#f4ecd8"; g.lineWidth = big ? 16 : 7; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }
  for (let n = 0; n < 10; n++) { const [x, y] = pol(C, C, (n / 10) * Math.PI * 2, 325); txt(g, String(n), x, y, 110, "#f4ecd8", FONT); }
  txt(g, "CABIN ALT", C, C - 150, 54, "#ffd23a", FONT, 0, INK, 420);
  txt(g, "FT x 100", C, C - 96, 34, "#c8c8d4", FONT, 0, INK, 300);
  // the counter window (the 3D counter plane sits here)
  rr(g, C - 190, C + 120, C + 190, C + 230, 14); g.fillStyle = "#050508"; g.fill(); g.lineWidth = 10; g.strokeStyle = "#8a8a98"; g.stroke();
  g.lineWidth = 20; g.strokeStyle = "#0a0a0e"; g.beginPath(); g.arc(C, C, 505, 0, Math.PI * 2); g.stroke();
});
/** the window position on the face as fractions of the radius (centre x, y down, w, h) */
export const ALT_WIN = { x: 0, y: 175 / 512, w: 360 / 512, h: 100 / 512 };
/** the rolling counter (512 x 140): 5 digit drums; the last drum rolls between values (frac = 0..1 of one 10 ft step) */
export const drawCounter = (g: G, feet: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = "#0b0b10"; g.fillRect(0, 0, 512, 140);
  const s = String(Math.max(0, Math.min(99999, Math.round(feet)))).padStart(5, "0");
  for (let i = 0; i < 5; i++) {
    const x0 = 12 + i * 98;
    const gr = g.createLinearGradient(0, 8, 0, 132); gr.addColorStop(0, "#202028"); gr.addColorStop(0.5, "#3a3a46"); gr.addColorStop(1, "#202028");
    g.fillStyle = gr; g.fillRect(x0, 8, 88, 124);
    txt(g, s[i], x0 + 44, 74, 96, i === 0 && s[0] === "0" ? "#8a8a98" : "#f8f4e8", FONT);
    g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(x0, 8, 88, 22); g.fillRect(x0, 110, 88, 22);
  }
};

// ============================================================ the OPEN / CLOSED flip board (1024 x 336, each side)
export const signTex = (closed: boolean) => ctex(closed ? "ea_sign_closed" : "ea_sign_open", 1024, 336, (g, r) => {
  const base = closed ? "#fff0e0" : "#effff0";
  g.fillStyle = base; g.fillRect(0, 0, 1024, 336);
  for (let i = 0; i < 18; i++) { g.strokeStyle = `rgba(150,110,70,${0.06 + 0.08 * r()})`; g.lineWidth = 2 + 3 * r(); const y = 10 + r() * 316; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + (r() - 0.5) * 14, 700, y + (r() - 0.5) * 14, 1024, y); g.stroke(); }
  rr(g, 22, 22, 1002, 314, 30); g.lineWidth = 14; g.strokeStyle = closed ? "#d8202a" : "#1f9a4a"; g.stroke();
  if (closed) {
    txt(g, "CLOSED", 470, 160, 168, "#e8243a", FONT, 20, "#ffffff", 760);
    g.save(); g.translate(880, 250); g.rotate(-0.12); txt(g, "(shhh)", 0, 0, 44, "#6a3a3a", HAND, 0, INK, 220, 700); g.restore();
  } else {
    txt(g, "OPEN", 512, 150, 176, "#2ab05a", FONT, 20, "#ffffff", 700);
    txt(g, "come on in!", 512, 268, 42, "#3a6a4a", HAND, 0, INK, 500, 700);
  }
  for (const [x, y] of [[50, 50], [974, 50], [50, 286], [974, 286]]) { g.fillStyle = "#c8a040"; g.beginPath(); g.arc(x, y, 12, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
});

// ============================================================ the spirit level
/** the level's front face (1024 x 144): yellow body, the window recess (dark band, the vial sits in front), maker
 *  stamp; the centre marks are drawn on the vial window */
export const levelTex = () => ctex("ea_level", 1024, 144, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 144); gr.addColorStop(0, "#ffe25a"); gr.addColorStop(1, "#e8b41a");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 144);
  rr(g, 262, 30, 762, 114, 40); g.fillStyle = "#7a5a10"; g.fill();
  rr(g, 272, 38, 752, 106, 34); g.fillStyle = "#d8f4a8"; g.fill();
  for (const x of [470, 554]) { g.fillStyle = INK; g.fillRect(x - 5, 34, 10, 76); }
  txt(g, "LEVEL-O-MATIC", 130, 72, 30, "#5a3a08", FONT, 0, INK, 200);
  txt(g, "EST. 1704", 892, 72, 28, "#5a3a08", SERIF, 0, INK, 200);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 1014, 134);
});
/** the "BALANCED" plate (512 x 128) that pops up off the level */
export const balancedTex = () => ctex("ea_balanced", 512, 128, (g) => {
  g.clearRect(0, 0, 512, 128);
  rr(g, 8, 8, 504, 120, 50); g.fillStyle = "#3ad06a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  txt(g, "BALANCED", 256, 68, 70, "#ffffff", FONT, 12, INK, 450);
  g.fillStyle = "rgba(255,255,255,0.5)"; rr(g, 40, 20, 300, 38, 9); g.fill();
});

// ============================================================ Bologna 1704
/** the carved date stone (2048 x 560): warm grey stone, incised Roman capitals "MDCCIV", laurel either side */
export const dateTex = () => ctex("bo_date", 2048, 560, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 560); gr.addColorStop(0, "#d6c8ac"); gr.addColorStop(1, "#b6a68a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 560);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "255,250,235" : "70,55,40"},${0.05 + 0.1 * r()})`; g.beginPath(); g.arc(r() * 2048, r() * 560, 1 + 4 * r(), 0, Math.PI * 2); g.fill(); }
  // bevelled inner panel
  g.lineWidth = 16; g.strokeStyle = "rgba(255,248,228,0.6)"; g.strokeRect(46, 46, 1956, 468);
  g.lineWidth = 10; g.strokeStyle = "rgba(70,52,34,0.55)"; g.strokeRect(62, 62, 1924, 436);
  // incised letters: dark shadow up-left, light lip down-right
  g.save(); g.font = `700 270px ${SERIF}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "rgba(255,250,235,0.75)"; g.fillText("MDCCIV", 1030, 296, 1300);
  g.fillStyle = "#4a3828"; g.fillText("MDCCIV", 1024, 290, 1300);
  g.fillStyle = "rgba(30,20,12,0.5)"; g.fillText("MDCCIV", 1020, 286, 1300);
  g.restore();
  // laurel branches
  for (const sd of [-1, 1]) {
    const cx = 1024 + sd * 820, cy = 290;
    curve(g, bez([cx, cy + 150], [cx - sd * 90, cy], [cx, cy - 160], 14), 14, "#5a6a2a");
    for (let i = 0; i < 7; i++) {
      const u = (i + 0.5) / 7, y = cy + 150 - 310 * u, x = cx - sd * 90 * 4 * u * (1 - u);
      for (const s2 of [-1, 1]) { g.save(); g.translate(x, y); g.rotate(s2 * 0.9 - sd * 0.2); ell(g, 0, -34, 15, 36, "#7a8a3a", 0); ell(g, 0, -34, 15, 36, null, 0); g.strokeStyle = "rgba(40,40,10,0.6)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -4); g.lineTo(0, -62); g.stroke(); g.restore(); }
    }
  }
});
/** the "= 1704" paper note (512 x 276): torn edges, handwritten blue ink, an underline */
export const noteTex = () => ctex("bo_note", 512, 276, (g) => {
  g.clearRect(0, 0, 512, 276);
  const pts: P2[] = [];
  for (let i = 0; i <= 10; i++) pts.push([14 + i * 48.4, 12 + 9 * rnd(1, i)]);
  for (let i = 0; i <= 6; i++) pts.push([498 - 7 * rnd(2, i), 12 + i * 42]);
  for (let i = 10; i >= 0; i--) pts.push([14 + i * 48.4, 264 - 9 * rnd(3, i)]);
  poly(g, pts, "#fbf4dc", 6, "#7a6a4a");
  g.strokeStyle = "rgba(90,140,200,0.35)"; g.lineWidth = 3; for (let y = 70; y < 250; y += 46) { g.beginPath(); g.moveTo(24, y); g.lineTo(488, y); g.stroke(); }
  g.save(); g.translate(256, 140); g.rotate(-0.06); txt(g, "= 1704", 0, 0, 120, "#1a3a9a", HAND, 0, INK, 440, 700); g.restore();
  curve(g, [[90, 214], [260, 222], [430, 206]], 8, "#1a3a9a");
});
/** a book page (768 x 1088): aged paper, handwritten squiggle lines; left = a hand-drawn ear diagram + "De Aure" */
export const pageTex = (left: boolean) => ctex(left ? "bo_pageL" : "bo_pageR", 768, 1088, (g, r) => {
  const gr = g.createRadialGradient(384, 520, 100, 384, 544, 700); gr.addColorStop(0, "#fbf0d4"); gr.addColorStop(1, "#e0c896");
  g.fillStyle = gr; g.fillRect(0, 0, 768, 1088);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(150,110,60,${0.04 + 0.06 * r()})`; g.beginPath(); g.arc(r() * 768, r() * 1088, 6 + 30 * r(), 0, Math.PI * 2); g.fill(); }
  // gutter shade
  const gs = g.createLinearGradient(left ? 768 : 0, 0, left ? 660 : 108, 0); gs.addColorStop(0, "rgba(90,60,30,0.35)"); gs.addColorStop(1, "rgba(90,60,30,0)");
  g.fillStyle = gs; g.fillRect(0, 0, 768, 1088);
  const scrib = (y: number, x0: number, x1: number, seed: number) => {
    g.strokeStyle = "rgba(60,36,20,0.75)"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath();
    let x = x0; g.moveTo(x, y);
    let k = 0;
    while (x < x1) { const w = 10 + 14 * rnd(seed, k); g.quadraticCurveTo(x + w / 2, y - 12 - 10 * rnd(seed, k + 50), x + w, y + 2 * (rnd(seed, k + 90) - 0.5)); x += w; if (rnd(seed, k + 130) > 0.86) { x += 18; g.moveTo(x, y); } k++; }
    g.stroke();
  };
  if (left) {
    txt(g, "De Aure", 384, 110, 70, "#3a2412", SERIF, 0, INK, 600, 700);
    // a hand-drawn ear diagram (sepia)
    g.strokeStyle = "#5a3a1a"; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath(); g.ellipse(300, 420, 120, 190, 0.1, -1.2, 3.6); g.stroke();
    g.beginPath(); g.ellipse(310, 430, 60, 110, 0.1, -1, 3.2); g.stroke();
    g.beginPath(); g.moveTo(330, 470); g.bezierCurveTo(420, 470, 470, 440, 530, 450); g.stroke();
    g.beginPath(); g.ellipse(560, 450, 14, 40, 0, 0, Math.PI * 2); g.stroke();
    g.setLineDash([10, 12]); g.beginPath(); g.moveTo(580, 470); g.bezierCurveTo(600, 560, 560, 620, 500, 680); g.stroke(); g.setLineDash([]);
    txt(g, "fig. I", 600, 700, 40, "#5a3a1a", SERIF, 0, INK, 200, 400);
    for (let i = 0; i < 6; i++) scrib(800 + i * 44, 80, 680 - 80 * rnd(4, i), 10 + i);
  } else {
    for (let i = 0; i < 20; i++) scrib(110 + i * 46, 80, 690 - (i % 5 === 4 ? 260 : 60 * rnd(6, i)), 30 + i);
  }
});
/** the green SPLAT decal (1024, transparent): a round comic green splat (main body ~ radius 300 px of 512 = SPLAT_R)
 *  with stubby lobes, a few droplets, a glossy highlight + rim; comic, never gross */
export const SPLAT_TEX_K = 512 / 300; // plane size = SPLAT_R * 2 * this
export const splatTex = () => ctex("bo_splat", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const C = 512, R = 300;
  // lobes: a few round bumps on the rim (cartoon splash), seeded
  const body: P2[] = [];
  const N = 220;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    let r = R * (0.93 + 0.05 * Math.sin(a * 3 + 0.7));
    for (let j = 0; j < 7; j++) { const aj = (j / 7) * Math.PI * 2 + 0.5 * rnd(21, j), d = Math.atan2(Math.sin(a - aj), Math.cos(a - aj)); r += R * (0.16 + 0.1 * rnd(22, j)) * Math.exp(-(d * d) / 0.035); }
    body.push([C + Math.cos(a) * r, C + Math.sin(a) * r]);
  }
  // droplets (outside the body)
  const drops: [number, number, number][] = [];
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 + 0.3 + 0.4 * rnd(23, j), d = R * (1.32 + 0.28 * rnd(24, j)), s = 14 + 22 * rnd(25, j); drops.push([C + Math.cos(a) * d, C + Math.sin(a) * d, s]); }
  const fill = g.createRadialGradient(C - 80, C - 90, 30, C, C, R * 1.2); fill.addColorStop(0, "#c8ff6a"); fill.addColorStop(0.55, "#6ad83a"); fill.addColorStop(1, "#3aa828");
  poly(g, body, fill, 18);
  for (const [x, y, s] of drops) { ell(g, x, y, s, s, "#6ad83a", 9); ell(g, x - s * 0.3, y - s * 0.3, s * 0.3, s * 0.3, "rgba(255,255,255,0.85)"); }
  // inner darker pool + glossy highlights (it reads as "goo", cartoony)
  ell(g, C + 30, C + 40, R * 0.55, R * 0.45, "rgba(40,140,30,0.25)");
  ell(g, C - 110, C - 120, 95, 52, "rgba(255,255,255,0.9)", 0, -0.6);
  ell(g, C - 30, C - 190, 26, 18, "rgba(255,255,255,0.85)", 0, -0.4);
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.arc(C, C, R * 0.8, 0.3, 1.1); g.stroke();
});
/** the PUDDING top (1024): bright pistachio green, a soft swirl, glossy highlight: the splat's round twin */
export const puddingTex = () => ctex("pl_pudding", 1024, 1024, (g) => {
  const C = 512;
  g.fillStyle = "#3aa828"; g.fillRect(0, 0, 1024, 1024);
  const fill = g.createRadialGradient(C - 80, C - 90, 30, C, C, 520); fill.addColorStop(0, "#c8ff6a"); fill.addColorStop(0.55, "#6ad83a"); fill.addColorStop(1, "#3aa828");
  g.fillStyle = fill; g.beginPath(); g.arc(C, C, 512, 0, Math.PI * 2); g.fill();
  // the swirl (a spiral groove)
  g.lineCap = "round";
  const sp: P2[] = []; for (let i = 0; i <= 160; i++) { const a = i * 0.11, r = 40 + i * 2.35; sp.push([C + Math.cos(a) * r, C + Math.sin(a) * r]); }
  curve(g, sp, 26, "rgba(40,130,30,0.55)"); curve(g, sp.map(([x, y]): P2 => [x - 8, y - 9]), 10, "rgba(230,255,200,0.6)");
  ell(g, C - 150, C - 170, 120, 60, "rgba(255,255,255,0.85)", 0, -0.6);
  ell(g, C - 40, C - 260, 30, 20, "rgba(255,255,255,0.8)", 0, -0.4);
  g.lineWidth = 22; g.strokeStyle = INK; g.beginPath(); g.arc(C, C, 500, 0, Math.PI * 2); g.stroke();
});
/** the foil lid (512): silver, a printed green leaf + "PISTACHIO" */
export const foilTex = () => ctex("pl_foil", 512, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 512, 512); gr.addColorStop(0, "#f4f6fa"); gr.addColorStop(0.5, "#b8bec8"); gr.addColorStop(1, "#e8ecf2");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(255,255,255,${0.2 + 0.3 * r()})`; g.lineWidth = 2 + 4 * r(); g.beginPath(); const x = r() * 512; g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 200, 512); g.stroke(); }
  txt(g, "PISTACHIO", 256, 300, 66, "#2a8a2a", FONT, 0, INK, 420);
  ell(g, 256, 180, 60, 34, "#6ad83a", 6, -0.4);
});
/** the tray top (512 x 352): grey plastic, a cup ring + a paper napkin */
export const trayTex = () => ctex("pl_tray", 512, 352, (g, r) => {
  g.fillStyle = "#c8ccd4"; g.fillRect(0, 0, 512, 352);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "60,60,80"},0.06)`; g.fillRect(r() * 512, r() * 352, 3, 3); }
  g.lineWidth = 8; g.strokeStyle = "rgba(80,84,100,0.6)"; rr(g, 14, 14, 498, 338, 30); g.stroke();
  // a white napkin (left)
  g.save(); g.translate(130, 190); g.rotate(-0.2); g.fillStyle = "#fbfbf6"; g.fillRect(-70, -70, 140, 140); g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 4; g.strokeRect(-70, -70, 140, 140);
  g.strokeStyle = "rgba(80,120,200,0.5)"; g.strokeRect(-56, -56, 112, 112); g.restore();
});
/** the trolley's front face (512 x 1024): brushed aluminium, a drawer, latches, a "SNACKS" sticker */
export const trolleyTex = () => ctex("pl_trolley", 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, "#c4c8d2"); gr.addColorStop(0.5, "#eceef4"); gr.addColorStop(1, "#b8bcc8");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(255,255,255,${0.1 + 0.15 * r()})`; g.lineWidth = 1 + 2 * r(); const y = r() * 1024; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.lineWidth = 8; g.strokeStyle = "rgba(60,64,80,0.7)";
  for (const [y0, y1] of [[40, 300], [320, 980]]) { rr(g, 30, y0, 482, y1, 16); g.stroke(); }
  for (const y of [170, 560]) { rr(g, 196, y - 20, 316, y + 20, 18); g.fillStyle = "#5a6070"; g.fill(); }
  rr(g, 120, 700, 392, 800, 18); g.fillStyle = "#ffd23a"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  txt(g, "SNACKS", 256, 752, 54, "#e8243a", FONT, 0, INK, 250);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 502, 1014);
});
/** brass label plate (512 x 128) */
export const plateTex = (key: string, text: string, size = 58) => ctex(key, 512, 128, (g) => {
  const gr = g.createLinearGradient(0, 0, 512, 128); gr.addColorStop(0, "#f4d47a"); gr.addColorStop(0.5, "#d4a640"); gr.addColorStop(1, "#a8782a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
  g.lineWidth = 10; g.strokeStyle = "#6a4810"; g.strokeRect(5, 5, 502, 118);
  txt(g, text, 258, 68, size, "rgba(255,240,190,0.85)", FONT, 0, INK, 470); txt(g, text, 256, 65, size, "#3a2408", FONT, 0, INK, 470);
});
/** diagonal glass reflection streaks (256, additive) */
export const streakTex = () => ctex("ea_streak", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[70, 34, 0.35], [118, 12, 0.5], [190, 20, 0.22]] as const) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, -10); g.lineTo(x - 80, 266); g.stroke(); }
});
/** a CanvasTexture on a shared canvas (crisp sRGB, no wrap) */
export const canvasTex = (w: number, h: number) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { cv, t, g: cv.getContext("2d")! };
};
