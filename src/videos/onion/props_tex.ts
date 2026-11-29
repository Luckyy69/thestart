// OWNER: props/fx agent. Painted Canvas2D textures for the 3D props (props.ts): the cutting board top (knife scars, end
// grain), the tomato timer's dial, the open cookbook pages ("FRENCH ONION SOUP / Step 1: chop the onion" + a crying chef),
// the tissue box, the "ONION GOGGLES" tag; the round "DO NOT MIX" hazard plaque (the portal 0 landing), the two
// NAMEPLATES ("ENZYME" lab plate / "SULFUR" scrawled), the roof STATUS scoreboard (WHOLE / CUT! x2 flash states: swapped,
// never redrawn); the PANIC label + guard sign, the "TEAR DUCT" brass plate, the flood WATER ripples; the garden sign
// "BEWARE OF THE ONION". Generic designs only: no real logos. Every texture is cached by key (bridge/paint ctex).
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
const SERIF = "Georgia, 'DejaVu Serif', 'Liberation Serif', serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";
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
const curve = (g: G, pts: P2[], w: number, col: string) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = w;
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); }
};
const clamp = (t: THREE.CanvasTexture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** a little cartoon onion (bulb + sprout + optional face) at (x, y), radius r */
const onionDoodle = (g: G, x: number, y: number, r: number, face: "angry" | "skull" | "none" = "none", lw = 8) => {
  g.save();
  const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); gr.addColorStop(0, "#f8d8a0"); gr.addColorStop(1, "#c88a4a");
  g.beginPath(); g.moveTo(x, y - r * 1.25); g.bezierCurveTo(x + r * 0.35, y - r * 0.95, x + r * 1.05, y - r * 0.6, x + r, y + r * 0.1);
  g.bezierCurveTo(x + r * 0.95, y + r * 0.85, x + r * 0.4, y + r, x, y + r); g.bezierCurveTo(x - r * 0.4, y + r, x - r * 0.95, y + r * 0.85, x - r, y + r * 0.1);
  g.bezierCurveTo(x - r * 1.05, y - r * 0.6, x - r * 0.35, y - r * 0.95, x, y - r * 1.25); g.closePath();
  g.fillStyle = gr; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  for (const k of [-0.45, 0.45]) curve(g, [[x + k * r * 0.4, y - r * 0.9], [x + k * r * 0.95, y], [x + k * r * 0.5, y + r * 0.9]], lw * 0.45, "rgba(120,60,20,0.55)");
  curve(g, [[x, y - r * 1.2], [x + r * 0.15, y - r * 1.5], [x - r * 0.05, y - r * 1.7]], lw * 1.4, "#5aa83a");
  if (face === "angry") {
    curve(g, [[x - r * 0.55, y - r * 0.25], [x - r * 0.15, y - r * 0.05]], lw, INK); curve(g, [[x + r * 0.55, y - r * 0.25], [x + r * 0.15, y - r * 0.05]], lw, INK);
    ell(g, x - r * 0.3, y + r * 0.12, r * 0.09, r * 0.11, INK); ell(g, x + r * 0.3, y + r * 0.12, r * 0.09, r * 0.11, INK);
    curve(g, [[x - r * 0.25, y + r * 0.55], [x, y + r * 0.45], [x + r * 0.25, y + r * 0.55]], lw * 0.8, INK);
  } else if (face === "skull") {
    ell(g, x - r * 0.32, y + r * 0.05, r * 0.2, r * 0.24, INK); ell(g, x + r * 0.32, y + r * 0.05, r * 0.2, r * 0.24, INK);
    poly(g, [[x, y + r * 0.3], [x - r * 0.1, y + r * 0.45], [x + r * 0.1, y + r * 0.45]], INK);
    for (let i = -2; i <= 2; i++) curve(g, [[x + i * r * 0.12, y + r * 0.62], [x + i * r * 0.12, y + r * 0.78]], lw * 0.6, INK);
  }
  g.restore();
};
/** a cartoon kitchen knife (for the plaque's crossbones), centre (x, y), length L, angle a */
const knife = (g: G, x: number, y: number, L: number, a: number) => {
  g.save(); g.translate(x, y); g.rotate(a);
  poly(g, [[-L * 0.5, -L * 0.06], [-L * 0.12, -L * 0.06], [-L * 0.12, L * 0.06], [-L * 0.5, L * 0.06]], "#8a4a26", 8);
  poly(g, [[-L * 0.12, -L * 0.075], [L * 0.38, -L * 0.075], [L * 0.5, -L * 0.03], [L * 0.38, L * 0.075], [-L * 0.12, L * 0.075]], "#e8eef6", 8);
  curve(g, [[-L * 0.08, -L * 0.03], [L * 0.36, -L * 0.03]], 6, "rgba(255,255,255,0.9)");
  for (const k of [-0.4, -0.25]) ell(g, L * k, 0, 7, 7, "#d8c090");
  g.restore();
};

// ============================================================ kitchen
/** the cutting board top (1024 x 704): end-grain maple, rings, knife scars, a darker rim */
export const boardTex = () => clamp(ctex("on_board", 1024, 704, (g) => {
  const gr = g.createLinearGradient(0, 0, 1024, 704); gr.addColorStop(0, "#e8bf86"); gr.addColorStop(1, "#d4a066");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 704);
  for (let i = 0; i < 40; i++) { const y = 10 + i * 17.5 + 6 * rnd(1, i); g.strokeStyle = `rgba(150,90,40,${0.1 + 0.12 * rnd(2, i)})`; g.lineWidth = 2 + 3 * rnd(3, i); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, y + 6 * Math.sin(x * 0.01 + i)); g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = 120 + 780 * rnd(4, i), y = 90 + 520 * rnd(5, i), l = 30 + 90 * rnd(6, i), a = -0.6 + 1.2 * rnd(7, i); g.strokeStyle = "rgba(120,70,30,0.45)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); g.strokeStyle = "rgba(255,230,190,0.5)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x + 2 + Math.cos(a) * l, y + 2 + Math.sin(a) * l); g.stroke(); }
  g.strokeStyle = "rgba(110,60,20,0.55)"; g.lineWidth = 22; g.strokeRect(11, 11, 1002, 682);
}));
/** the tomato timer's dial band (1024 x 128, wraps round the cylinder): minute ticks + numbers on cream */
export const timerTex = () => ctex("on_timer", 1024, 128, (g) => {
  g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 1024, 128);
  for (let i = 0; i < 60; i++) { const x = (i / 60) * 1024; g.fillStyle = INK; g.fillRect(x - 2, 0, 4, i % 5 ? 30 : 52); }
  for (let i = 0; i < 12; i++) txt(g, String(i * 5), ((i * 5) / 60) * 1024 + 2, 88, 40, "#c8201a", FONT, 0);
  g.fillStyle = INK; g.fillRect(0, 0, 1024, 6); g.fillRect(0, 122, 1024, 6);
});
/** the open cookbook (1024 x 704: two pages): left = "FRENCH ONION SOUP" + a crying chef doodle; right = the steps */
export const recipeTex = () => clamp(ctex("on_recipe", 1024, 704, (g) => {
  g.fillStyle = "#fbf3dc"; g.fillRect(0, 0, 1024, 704);
  const gut = g.createLinearGradient(452, 0, 572, 0); gut.addColorStop(0, "rgba(140,100,50,0)"); gut.addColorStop(0.5, "rgba(140,100,50,0.4)"); gut.addColorStop(1, "rgba(140,100,50,0)");
  g.fillStyle = gut; g.fillRect(452, 0, 120, 704);
  // left page
  txt(g, "FRENCH", 250, 74, 64, "#8a2a1a", SERIF, 0, INK, 420, 700); txt(g, "ONION SOUP", 250, 140, 64, "#8a2a1a", SERIF, 0, INK, 420, 700);
  curve(g, [[80, 186], [420, 186]], 4, "#c8a060");
  // the crying chef doodle (a bean head in a toque, two tear fountains, an onion on a board)
  const cx = 250, cy = 400;
  poly(g, [[cx - 70, cy - 150], [cx + 70, cy - 150], [cx + 60, cy - 90], [cx - 60, cy - 90]], "#ffffff", 7);
  ell(g, cx - 50, cy - 160, 40, 34, "#ffffff", 7); ell(g, cx, cy - 178, 44, 38, "#ffffff", 7); ell(g, cx + 50, cy - 160, 40, 34, "#ffffff", 7);
  ell(g, cx, cy - 20, 92, 82, "#ffe2c2", 8);
  for (const s of [-1, 1]) { curve(g, [[cx + s * 50, cy - 40], [cx + s * 22, cy - 28]], 8, INK); curve(g, [[cx + s * 32, cy - 12], [cx + s * 150, cy - 70], [cx + s * 190, cy + 40]], 10, "#7ac8ff"); }
  ell(g, cx, cy + 32, 28, 18, "#c83a3a", 6);
  poly(g, [[cx - 110, cy + 130], [cx + 110, cy + 130], [cx + 120, cy + 150], [cx - 120, cy + 150]], "#d8a870", 6);
  onionDoodle(g, cx, cy + 100, 28, "none", 5);
  txt(g, "(serves 4)", 250, 640, 30, "#7a5a3a", HAND, 0, INK, 400, 400);
  // right page
  txt(g, "Step 1:", 770, 92, 58, INK, SERIF, 0, INK, 420, 700);
  txt(g, "chop the onion.", 770, 168, 52, INK, HAND, 0, INK, 430, 700);
  curve(g, [[580, 214], [960, 214]], 3, "#c8a060");
  const lines = ["Step 2: cry.", "Step 3: cry more.", "Step 4: ..."];
  lines.forEach((s, i) => txt(g, s, 770, 290 + i * 74, 40, "#5a4a3a", HAND, 0, INK, 420, 400));
  for (let i = 0; i < 6; i++) ell(g, 640 + 300 * rnd(9, i), 520 + 140 * rnd(10, i), 18 + 16 * rnd(11, i), 12 + 10 * rnd(11, i), "rgba(120,180,230,0.25)");
}));
/** the tissue box sides (512 x 256): pale blue with little clouds */
export const tissueTex = () => ctex("on_tissue", 512, 256, (g) => {
  g.fillStyle = "#a8d4f0"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 8; i++) { const x = 40 + 440 * rnd(12, i), y = 40 + 180 * rnd(13, i); ell(g, x, y, 34, 18, "rgba(255,255,255,0.8)"); ell(g, x + 20, y - 10, 22, 16, "rgba(255,255,255,0.8)"); }
  txt(g, "SOFT", 256, 128, 64, "#ffffff", FONT, 10, "#5a8ab0");
});
/** the goggles tag (512 x 192): a kraft paper tag "ONION GOGGLES" */
export const gogglesTagTex = () => clamp(ctex("on_gtag", 512, 192, (g) => {
  poly(g, [[60, 16], [496, 16], [496, 176], [60, 176], [12, 96]], "#e8c890", 8);
  ell(g, 56, 96, 14, 14, "#fff4dc", 5);
  txt(g, "ONION", 280, 66, 56, "#2a6a3a", FONT, 0, INK, 400);
  txt(g, "GOGGLES", 280, 130, 56, "#2a6a3a", FONT, 0, INK, 400);
}));

// ============================================================ cell
/** the round "DO NOT MIX" hazard plaque (2048: the portal 0 landing, crisp from 0.8 m at fov 44): a black + yellow
 *  chevron ring, a cream field, the onion skull over two crossed kitchen knives, "DO NOT MIX" in a banner */
export const plaqueTex = () => clamp(ctex("on_plaque", 2048, 2048, (g) => {
  const C = 1024;
  g.fillStyle = "#1a1418"; g.beginPath(); g.arc(C, C, 1024, 0, Math.PI * 2); g.fill();
  // chevron ring
  g.save(); g.beginPath(); g.arc(C, C, 990, 0, Math.PI * 2); g.arc(C, C, 800, 0, Math.PI * 2, true); g.clip();
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 2048, 2048);
  g.fillStyle = "#1a1418";
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; g.beginPath(); g.moveTo(C + Math.cos(a) * 760, C + Math.sin(a) * 760); g.lineTo(C + Math.cos(a + 0.11) * 1040, C + Math.sin(a + 0.11) * 1040); g.lineTo(C + Math.cos(a + 0.22) * 1040, C + Math.sin(a + 0.22) * 1040); g.lineTo(C + Math.cos(a + 0.11) * 760, C + Math.sin(a + 0.11) * 760); g.closePath(); g.fill(); }
  g.restore();
  g.lineWidth = 26; g.strokeStyle = INK; g.beginPath(); g.arc(C, C, 800, 0, Math.PI * 2); g.stroke();
  // field
  const fg = g.createRadialGradient(C - 200, C - 260, 80, C, C, 800); fg.addColorStop(0, "#fff8d8"); fg.addColorStop(1, "#f6d870");
  g.fillStyle = fg; g.beginPath(); g.arc(C, C, 787, 0, Math.PI * 2); g.fill();
  // crossed knives + onion skull
  knife(g, C, C - 40, 980, Math.PI / 4); knife(g, C, C - 40, 980, (3 * Math.PI) / 4);
  onionDoodle(g, C, C - 130, 250, "skull", 22);
  // banner
  poly(g, [[C - 640, C + 300], [C + 640, C + 300], [C + 600, C + 400], [C + 640, C + 500], [C - 640, C + 500], [C - 600, C + 400]], "#e8243a", 22);
  txt(g, "DO NOT MIX", C, C + 404, 170, "#ffffff", FONT, 0, INK, 1150);
  // rivets
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; ell(g, C + Math.cos(a) * 895, C + Math.sin(a) * 895, 34, 34, "#c8c0b0", 8); ell(g, C + Math.cos(a) * 895 - 8, C + Math.sin(a) * 895 - 8, 10, 10, "#ffffff"); }
}));
/** a nameplate (1024 x 256): "ENZYME" = a neat lab plate (lavender enamel, a flask icon, sans caps); "SULFUR" = a scrawl
 *  on a yellow board with stink squiggles */
export const plateTex = (enz: boolean) => clamp(ctex(enz ? "on_plate_enz" : "on_plate_sul", 1024, 256, (g) => {
  if (enz) {
    g.fillStyle = INK; rr(g, 0, 0, 1024, 256, 40); g.fill();
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#e4d8ff"); gr.addColorStop(1, "#b8a0f0");
    g.fillStyle = gr; rr(g, 14, 14, 1010, 242, 30); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 6; rr(g, 30, 30, 994, 226, 22); g.stroke();
    poly(g, [[110, 60], [150, 60], [150, 110], [190, 190], [70, 190], [110, 110]], "#9ae8c0", 8);
    txt(g, "ENZYME", 590, 132, 140, "#3a2a6a", FONT, 0, INK, 760);
    for (const x of [40, 984]) ell(g, x, 128, 10, 10, "#8a8098");
  } else {
    g.fillStyle = INK; poly(g, [[8, 20], [1016, 6], [1004, 250], [20, 240]], INK);
    poly(g, [[22, 32], [1000, 20], [990, 236], [32, 226]], "#f4dc4a");
    for (let i = 0; i < 5; i++) curve(g, [[30 + i * 210, 40], [80 + i * 210, 200]], 4, "rgba(160,120,20,0.2)");
    g.save(); g.translate(512, 132); g.rotate(-0.04); txt(g, "SULFUR", 0, 0, 150, "#5a3a1a", HAND, 0, INK, 820); g.restore();
    for (const x of [70, 950]) for (let k = 0; k < 2; k++) curve(g, [[x + k * 20, 200], [x + k * 20 + 14, 160], [x + k * 20 - 6, 120], [x + k * 20 + 10, 80]], 7, "#6a9a2a");
  }
}));
/** the STATUS scoreboard face (1024 x 368): dark panel, "ONION STATUS" header, a dot-matrix-ish big word.
 *  state 0 = "WHOLE ✓" green, 1 = "CUT!" bright red, 2 = "CUT!" dim red (the flash pair) */
export const statusTex = (state: number) => clamp(ctex(`on_status${state}`, 1024, 368, (g) => {
  g.fillStyle = "#1c1a24"; g.fillRect(0, 0, 1024, 368);
  g.fillStyle = "#2a2834"; g.fillRect(20, 20, 984, 70);
  txt(g, "ONION STATUS", 512, 58, 52, "#ffd870", FONT, 0, INK, 900);
  // dot matrix backdrop
  for (let y = 108; y < 352; y += 16) for (let x = 24; x < 1004; x += 16) { g.fillStyle = "rgba(255,255,255,0.05)"; g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill(); }
  const word = state === 0 ? "WHOLE ✓" : "CUT!", col = state === 0 ? "#6aff6a" : state === 1 ? "#ff3a2a" : "#7a1a14";
  g.save(); g.shadowColor = col; g.shadowBlur = state === 2 ? 0 : 30; txt(g, word, 512, 232, 170, col, FONT, 0, INK, 940); g.restore();
  // little bulbs round the edge
  for (let i = 0; i < 26; i++) { const x = 20 + (i / 25) * 984; for (const y of [8, 360]) { g.fillStyle = state === 2 ? "#5a4a2a" : i % 2 ? "#ffe8a0" : "#ffb040"; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); } }
}));

// ============================================================ eye room
/** the PANIC console's label (1024 x 256): "PANIC" + "(in case of onion)" on red / white stripes */
export const panicTex = () => clamp(ctex("on_panic", 1024, 256, (g) => {
  g.fillStyle = "#f4ecd8"; g.fillRect(0, 0, 1024, 256);
  for (let i = -2; i < 20; i++) poly(g, [[i * 64, 0], [i * 64 + 32, 0], [i * 64 + 32 + 40, 256], [i * 64 + 40, 256]], "rgba(232,36,58,0.22)");
  g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, 1012, 244);
  txt(g, "PANIC", 512, 100, 130, "#e8243a", FONT, 14, INK, 900);
  txt(g, "(in case of onion)", 512, 200, 54, INK, HAND, 0, INK, 900, 700);
}));
/** a brass plate (768 x 192) with engraved text */
export const brassTex = (key: string, text: string) => clamp(ctex(key, 768, 192, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, "#fff0a8"); gr.addColorStop(0.5, "#d8a848"); gr.addColorStop(1, "#a8782a");
  g.fillStyle = gr; rr(g, 0, 0, 768, 192, 30); g.fill(); g.strokeStyle = "#6a4a1a"; g.lineWidth = 10; rr(g, 8, 8, 760, 184, 24); g.stroke();
  txt(g, text, 384, 100, 96, "#4a2e0a", FONT, 0, INK, 660);
  for (const x of [40, 728]) { ell(g, x, 96, 14, 14, "#8a6a2a"); ell(g, x - 4, 92, 5, 5, "#fff4c0"); }
}));
/** the flood water (1024, tiling): soft aqua with bright ripple rings + caustic lines (semi-transparent) */
export const waterTex = () => {
  const t = ctex("on_water", 1024, 1024, (g) => {
    g.fillStyle = "rgba(90,200,236,0.78)"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 60; i++) {
      const x = 1024 * rnd(21, i), y = 1024 * rnd(22, i), l = 60 + 140 * rnd(23, i);
      g.strokeStyle = `rgba(220,250,255,${0.25 + 0.4 * rnd(24, i)})`; g.lineWidth = 4 + 6 * rnd(25, i); g.lineCap = "round";
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 20 * rnd(26, i), x + l, y + 10 * (rnd(27, i) - 0.5)); g.stroke();
    }
    for (let i = 0; i < 10; i++) { const x = 1024 * rnd(28, i), y = 1024 * rnd(29, i); g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, 60, 26, 0, 0, Math.PI * 2); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
/** a small label (512 x 160) */
export const labelTex = (key: string, text: string, bg: string, fg: string, font = FONT) => clamp(ctex(key, 512, 160, (g) => {
  g.fillStyle = bg; rr(g, 0, 0, 512, 160, 24); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; rr(g, 6, 6, 506, 154, 20); g.stroke();
  txt(g, text, 256, 84, 62, fg, font, 0, INK, 470);
}));

// ============================================================ garden
/** the garden sign (1024 x 512): a weathered plank, hand-painted "BEWARE OF THE ONION" + an angry onion doodle */
export const signTex = () => clamp(ctex("on_fsign", 1024, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#c8a070"); gr.addColorStop(1, "#a07a4a");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 18; i++) curve(g, [[0, 20 + i * 28], [400, 26 + i * 28 + 8 * rnd(30, i)], [1024, 18 + i * 28]], 3, "rgba(80,50,20,0.25)");
  curve(g, [[0, 256], [1024, 250]], 6, "rgba(60,35,10,0.5)");
  g.strokeStyle = "rgba(60,35,10,0.8)"; g.lineWidth = 16; g.strokeRect(8, 8, 1008, 496);
  txt(g, "BEWARE", 400, 120, 120, "#f4ece0", HAND, 0, INK, 640, 900);
  txt(g, "OF THE", 400, 250, 84, "#f4ece0", HAND, 0, INK, 600, 900);
  txt(g, "ONION!", 400, 385, 130, "#ff6a4a", HAND, 0, INK, 640, 900);
  onionDoodle(g, 840, 290, 110, "angry", 12);
  for (const [x, y] of [[40, 40], [984, 40], [40, 472], [984, 472]]) ell(g, x, y, 10, 10, "#4a4a52");
}));
void MONO;
