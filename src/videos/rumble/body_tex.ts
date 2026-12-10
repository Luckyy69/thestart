// OWNER: agent b (interior). Painted Canvas2D textures for the body city's big props (pool tiles + ripples, the "LEGS" plaque,
// the measuring-jug scale, the heart's enamel front with its stencil, dial faces (BPM, pressure GAUGE), the signs). All static,
// cached by key (ctex); nothing redraws per frame. Generic designs only.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
type P2 = [number, number];
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export const txt = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { font?: string; stroke?: number; sc?: string; w?: number; align?: CanvasTextAlign; maxW?: number } = {}) => {
  g.save(); g.font = `${o.w ?? 900} ${size}px ${o.font ?? FONT}`; g.textAlign = o.align ?? "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = o.sc ?? INK; g.strokeText(s, x, y, o.maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, o.maxW); g.restore();
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const fillRR = (g: G, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient, lw = 0, col = INK) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); } };
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); } };
const line = (g: G, pts: P2[], lw: number, col = INK) => { g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore(); };
const lg = (g: G, x0: number, y0: number, x1: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const clamp = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const hex = (n: number) => "#" + n.toString(16).padStart(6, "0");
void hex;

/** the pool's wall tiles (aqua + white, wobbly grout, a few cartoon "cracks"): repeat */
export const poolTileTex = () => ctex("hr_pooltile", 512, 512, (g) => {
  const n = 8, s = 512 / n;
  g.fillStyle = "#e9fbff"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const h = hh(i, j), c = h < 0.18 ? "#8fe3f0" : h < 0.4 ? "#bff1f7" : "#f2fdff";
    fillRR(g, i * s + 3, j * s + 3, s - 6, s - 6, 8, lg(g, 0, j * s, 0, j * s + s, [c, "#d4f6fa"]));
    g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(i * s + 10, j * s + 12); g.lineTo(i * s + s * 0.55, j * s + 12); g.stroke();
  }
  g.strokeStyle = "#7fb8c4"; g.lineWidth = 6; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(512, i * s); g.stroke(); }
});
/** the pool deck-rim coping strip, front lip (1024 x 192): lane tiles + "DEEP END: ANKLES" + depth marks */
export const copingTex = () => clamp(ctex("hr_coping", 2048, 256, (g) => {
  g.fillStyle = lg(g, 0, 0, 0, 256, ["#fff4de", "#f0dcb8"]); g.fillRect(0, 0, 2048, 256);
  g.strokeStyle = "#c9ad7c"; g.lineWidth = 6; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(i * 171, 0); g.lineTo(i * 171, 256); g.stroke(); }
  txt(g, "DEEP END: ANKLES", 1010, 128, 128, "#1c86b8", { stroke: 14, sc: "#ffffff" }); txt(g, "DEEP END: ANKLES", 1010, 128, 128, "#1c86b8");
  for (const [x, s] of [[150, "0.3 m"], [1880, "0.3 m"]] as [number, string][]) { txt(g, s, x, 128, 70, "#5b3a2e", { font: HAND, w: 700 }); }
  g.fillStyle = "#1c86b8"; for (const x of [330, 420, 1560, 1650]) { g.beginPath(); g.moveTo(x - 24, 90); g.lineTo(x + 24, 90); g.lineTo(x, 170); g.closePath(); g.fill(); }
}));
/** blood-red pool water (512 tile): glossy cherry with painted ripple crests + white glints */
export const waterRedTex = () => ctex("hr_waterred", 512, 512, (g, r) => {
  g.fillStyle = lg(g, 0, 0, 512, 512, ["#d6283e", "#ea4458", "#c71f37"]); g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 46; i++) {
    const x = r() * 512, y = r() * 512, w = 40 + r() * 80;
    g.strokeStyle = i % 3 ? "rgba(255,150,160,0.55)" : "rgba(120,10,30,0.4)"; g.lineWidth = 5 + r() * 4; g.lineCap = "round";
    for (const ox of [-512, 0, 512]) { g.beginPath(); g.moveTo(x + ox - w, y); g.quadraticCurveTo(x + ox - w / 2, y - 14, x + ox, y); g.quadraticCurveTo(x + ox + w / 2, y + 14, x + ox + w, y); g.stroke(); }
  }
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512; g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(x, y, 9 + r() * 8, 3, 0, 0, 7); g.fill(); }
});
/** the round "LEGS" plaque (the life ring is real geometry in front of it): water-park blue with the word in the hole */
export const ringPlaqueTex = () => clamp(ctex("hr_ringplaque", 2048, 2048, (g) => {
  const c = 1024; g.clearRect(0, 0, 2048, 2048);
  ell(g, c, c, 1010, 1010, lg(g, 0, 0, 0, 2048, ["#2a9ad8", "#1670b8"]), 28, INK);
  ell(g, c, c, 980, 980, null, 10, "rgba(255,255,255,0.6)");
  for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(255,255,255,${0.55 - i * 0.15})`; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); for (let k = 0; k <= 40; k++) { const x = 230 + k * 40, y = 1500 + i * 90 + Math.sin(k * 0.8 + i) * 26; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  txt(g, "LEGS", c, 1020, 560, "#fff7e8", { stroke: 64, sc: INK }); txt(g, "LEGS", c, 1020, 560, "#fff7e8");
  txt(g, "SPLASH ZONE · SPLASH ZONE", c, 1560, 120, "#d2f1ff", { stroke: 0, w: 800 });
  txt(g, "OPEN 24/7", c, 470, 130, "#ffe27a", { w: 900 });
  for (const [x, y] of [[520, 760], [1530, 760], [770, 1240], [1280, 1240]] as P2[]) { g.fillStyle = "#ffe27a"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, rr2 = k % 2 ? 22 : 46; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); }
}));
/** the measuring-jug scale (tall 256 x 1024): mL-style ticks, 0 .. 1 LITER, a rubbery "FILL LINE" */
export const jugScaleTex = () => clamp(ctex("hr_jugscale", 256, 1024, (g) => {
  g.fillStyle = "#f7fbff"; g.fillRect(0, 0, 256, 1024);
  for (let i = 0; i <= 10; i++) {
    const y = 980 - i * 90, big = i % 5 === 0;
    line(g, [[big ? 20 : 20, y], [big ? 120 : 84, y]], big ? 8 : 5, INK);
    if (i % 2 === 0 || big) txt(g, i === 10 ? "1 L" : i === 5 ? "½" : `.${i}`, 190, y, i === 10 ? 64 : 48, i === 10 ? "#d8303a" : INK, { w: 800 });
  }
  line(g, [[0, 80], [256, 80]], 8, "#d8303a");
}));
export const jugLabelTex = () => ctex("hr_juglabel", 512, 160, (g) => {
  fillRR(g, 6, 6, 500, 148, 24, "#ffffff", 10); txt(g, "1 LITER", 256, 82, 112, "#d8303a", { stroke: 0 });
});
/** the yellow slide's "WHEEE" sign (512 x 256) */
export const wheeeTex = () => ctex("hr_wheee", 512, 256, (g) => {
  fillRR(g, 6, 6, 500, 244, 40, lg(g, 0, 0, 0, 256, ["#ffe45c", "#ffc41f"]), 12);
  txt(g, "WHEEE!", 256, 108, 124, "#e8453c", { stroke: 18, sc: INK }); txt(g, "WHEEE!", 256, 108, 124, "#e8453c");
  txt(g, "CELLS ONLY · MIND THE SPLASH", 256, 212, 32, INK, { font: HAND, w: 700 });
});
/** generic brass-and-paper enamel plate: text on a colour */
export const plateTex = (key: string, text: string, bg: string, fg: string, w = 512, h = 128, fs = 0) => ctex(`hr_plate_${key}`, w, h, (g) => {
  fillRR(g, 5, 5, w - 10, h - 10, Math.min(30, h / 4), bg, 8);
  const s = fs || Math.min(h * 0.5, (w * 1.55) / Math.max(5, text.length));
  txt(g, text, w / 2, h / 2 + 3, s, fg);
});
/** a tall pole sign "FLOORS": rows of floor names with arrows */
export const tubeSignTex = (name: string, arrowUp: boolean) => ctex(`hr_tubesign_${name}`, 512, 160, (g) => {
  fillRR(g, 6, 6, 500, 148, 22, "#22313f", 10); fillRR(g, 18, 18, 476, 124, 14, "#f6f0dc");
  txt(g, name, 280, 82, 70, INK); g.fillStyle = "#e8453c"; g.beginPath();
  if (arrowUp) { g.moveTo(92, 38); g.lineTo(138, 88); g.lineTo(112, 88); g.lineTo(112, 126); g.lineTo(72, 126); g.lineTo(72, 88); g.lineTo(46, 88); } else { g.moveTo(92, 126); g.lineTo(138, 76); g.lineTo(112, 76); g.lineTo(112, 38); g.lineTo(72, 38); g.lineTo(72, 76); g.lineTo(46, 76); }
  g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
});
/** the HEART PUMP enamel front: x in [-0.75, 0.75], y in [-0.7, 0.7] mapped to uv through the shape coords (see body_heart). */
export const heartEnamelTex = () => ctex("hr_heartenamel", 2048, 2048, (g, r) => {
  // uv covers x -0.8..0.8, y -0.8..0.8 (1.6 m) -> 1280 px / m
  const W = 2048, S = W / 1.6, X = (x: number) => W / 2 + x * S, Y = (y: number) => W / 2 - y * S;
  g.fillStyle = lg(g, 0, 0, W, W, ["#ff5a52", "#e0303a", "#b81f31"]); g.fillRect(0, 0, W, W);
  // enamel sheen blobs (painted highlight) upper left + a little reflection window
  g.fillStyle = "rgba(255,255,255,0.16)"; g.beginPath(); g.ellipse(X(-0.38), Y(0.43), 0.34 * S, 0.2 * S, -0.5, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(X(-0.43), Y(0.5), 0.15 * S, 0.06 * S, -0.5, 0, 7); g.fill();
  g.fillStyle = "rgba(90,0,20,0.18)"; g.beginPath(); g.ellipse(X(0.35), Y(-0.1), 0.5 * S, 0.3 * S, 0.4, 0, 7); g.fill();
  // painted capillary-vein tracery (a heart "chart")
  g.strokeStyle = "rgba(255,200,190,0.4)"; g.lineWidth = 7; g.lineCap = "round";
  for (let i = 0; i < 9; i++) { const x0 = -0.5 + r() * 1, y0 = -0.3 + r() * 0.8; g.beginPath(); g.moveTo(X(x0), Y(y0)); g.bezierCurveTo(X(x0 + 0.1), Y(y0 - 0.1), X(x0 + 0.05), Y(y0 - 0.2), X(x0 + 0.2 * (r() - 0.5)), Y(y0 - 0.32)); g.stroke(); }
  // painted seam + rivet dots along the outline (inset), skipping the top cleft
  { const k = 0.75 / 16; for (let i = 0; i < 360; i += 7) { const a = (i * Math.PI) / 180, x = 16 * Math.sin(a) ** 3 * k, y = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2.55) * k, l = Math.hypot(x, y - 0.02);
      if (l < 0.5 || (Math.abs(x) < 0.22 && y > 0.1)) continue; const f = (l - 0.2) / l, px = X(x * f), py = Y((y - 0.02) * f + 0.02);
      g.fillStyle = "#e9c46a"; g.beginPath(); g.arc(px, py, 14, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(px - 4, py - 4, 4, 0, 7); g.fill(); } }
  // cream stencil band across the widest part + the stencil, a hand-painted "No.1" on the left lobe
  g.save(); g.translate(X(0), Y(-0.07)); g.rotate(-0.04);
  g.fillStyle = "#f9f0dc"; g.fillRect(-0.5 * S, -0.075 * S, 1.0 * S, 0.15 * S);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-0.5 * S, -0.075 * S, 1.0 * S, 0.15 * S);
  txt(g, "PROPERTY OF BEAN", 0, 4, 0.088 * S, "#1d1d28", { w: 900 }); g.restore();
  txt(g, "♥ No.1", X(-0.4), Y(0.36), 0.085 * S, "rgba(255,240,225,0.95)", { font: HAND, w: 800, stroke: 6, sc: "rgba(120,0,24,0.5)" });
  txt(g, "KEEP PUMPING", X(0), Y(-0.3), 0.055 * S, "rgba(255,244,230,0.9)", { stroke: 5, sc: "rgba(120,0,24,0.55)" });
});
/** a round dial face (1024): green/yellow/red arcs, ticks, labels. a0..a1 = the sweep (rad from straight up, clockwise +). */
export const dialTex = (key: string, o: { a0: number; a1: number; arcs: [number, number, string][]; ticks: number; labels?: [number, string][]; title?: string; sub?: string; bg?: string; size?: number }) => clamp(ctex(`hr_dial_${key}`, o.size ?? 1024, o.size ?? 1024, (g) => {
  const S = o.size ?? 1024, c = S / 2, R = c * 0.95, P = (a: number, k: number): P2 => [c + Math.sin(a) * R * k, c - Math.cos(a) * R * k];
  g.clearRect(0, 0, S, S);
  ell(g, c, c, R, R, lg(g, 0, 0, 0, S, [o.bg ?? "#fbf6e6", "#ece3c8"]), S * 0.012, INK);
  for (const [a, b, col] of o.arcs) { g.strokeStyle = col; g.lineWidth = S * 0.055; g.lineCap = "butt"; g.beginPath(); g.arc(c, c, R * 0.8, a - Math.PI / 2, b - Math.PI / 2); g.stroke(); g.strokeStyle = INK; g.lineWidth = S * 0.007; g.beginPath(); g.arc(c, c, R * 0.8 + S * 0.0275, a - Math.PI / 2, b - Math.PI / 2); g.stroke(); g.beginPath(); g.arc(c, c, R * 0.8 - S * 0.0275, a - Math.PI / 2, b - Math.PI / 2); g.stroke(); }
  for (let i = 0; i <= o.ticks; i++) { const a = o.a0 + ((o.a1 - o.a0) * i) / o.ticks, big = i % 5 === 0, p0 = P(a, big ? 0.62 : 0.68), p1 = P(a, 0.72); line(g, [p0, p1], S * (big ? 0.014 : 0.008), INK); }
  for (const [a, s] of o.labels ?? []) { const p = P(a, 0.5); txt(g, s, p[0], p[1], S * 0.065, INK); }
  if (o.title) txt(g, o.title, c, c + R * 0.52, S * 0.075, INK);
  if (o.sub) txt(g, o.sub, c, c + R * 0.68, S * 0.045, "#7a5a3a", { font: HAND, w: 700 });
}));
export const GAUGE = { a0: -2.45, a1: 0.85 };
/** the neck's PRESSURE gauge face (2048): needle -2.2 (DROP) .. 0.6 (OK) */
export const gaugeFaceTex = () => dialTex("gauge", {
  size: 2048, ...GAUGE, ticks: 22,
  arcs: [[-2.45, -1.3, "#e8302a"], [-1.3, -0.55, "#f7c42a"], [-0.55, 0.85, "#3acf5a"]],
  labels: [[-1.95, "LOW"], [0.1, "OK"]], title: "PRESSURE", sub: "mmHg",
});
/** the heart's BPM dial: 60 .. 150 sweep */
export const bpmFaceTex = () => dialTex("bpm", {
  size: 1024, a0: -2.2, a1: 2.2, ticks: 18, arcs: [[-2.2, -0.24, "#3acf5a"], [-0.24, 1.22, "#f7c42a"], [1.22, 2.2, "#e8302a"]],
  labels: [[-1.711, "70"], [0, "105"], [1.711, "140"]], title: "BPM", sub: "",
});
/** the small pump pressure dial (generic) */
export const miniDialTex = (n: number) => dialTex(`mini${n}`, { size: 512, a0: -2.2, a1: 2.2, ticks: 10, arcs: [[-2.2, 0.9, "#7fd18a"], [0.9, 2.2, "#ee6a5a"]], title: n % 2 ? "PSI" : "BAR" });
/** the SQUEEZE dial/lever plate + generic stencil signs */
export const turboPlateTex = () => ctex("hr_turbo", 512, 192, (g) => {
  fillRR(g, 6, 6, 500, 180, 24, lg(g, 0, 0, 0, 192, ["#2a2a34", "#14141c"]), 10);
  txt(g, "NORMAL", 112, 52, 48, "#7fd18a"); txt(g, "TURBO", 400, 52, 48, "#ff6a4a");
  fillRR(g, 40, 100, 432, 60, 30, "#0a0a10"); ell(g, 256, 130, 190, 22, "rgba(255,255,255,0.08)");
});
/** painted red/white life-ring stripe label for the front floor decals etc: not used. */
/** the velvet-rope gate sign: "VIP ONLY (BLOOD)" etc. */
export const ropeSignTex = () => ctex("hr_ropesign", 512, 320, (g) => {
  fillRR(g, 6, 6, 500, 308, 28, "#1a1420", 12); rr(g, 22, 22, 468, 276, 18); g.lineWidth = 6; g.strokeStyle = "#d9a63a"; g.stroke();
  txt(g, "THE NECK", 256, 100, 96, "#ffd23a", { stroke: 0 }); txt(g, "GUEST LIST ONLY", 256, 188, 52, "#f8f2e0"); txt(g, "(blood · must be under pressure)", 256, 250, 34, "#c8b890", { font: HAND, w: 700 });
});
/** a measuring "RETURNS" chute sign with arrow */
export const returnsTex = () => ctex("hr_returns", 512, 192, (g) => {
  fillRR(g, 6, 6, 500, 180, 26, "#1c6f9a", 12); txt(g, "RETURNS", 256, 78, 108, "#ffffff"); txt(g, "↓  from the legs  ↓", 256, 152, 42, "#bfe8ff", { font: HAND, w: 700 });
});
/** the express-capsule label (512 x 256): chevrons + "EXPRESS" */
export const capsuleTex = () => ctex("hr_capsule", 512, 256, (g) => {
  g.fillStyle = lg(g, 0, 0, 0, 256, ["#ff6a4a", "#d8303a"]); g.fillRect(0, 0, 512, 256);
  g.fillStyle = "#fff4e0"; g.fillRect(0, 96, 512, 64);
  for (let i = 0; i < 8; i++) { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(40 + i * 62, 44); g.lineTo(76 + i * 62, 22); g.lineTo(112 + i * 62, 44); g.stroke(); }
  txt(g, "EXPRESS ↑", 256, 130, 56, INK);
});
/** the toothpaste-tube squeeze label stripe along a vein (vertical, 128 x 512): "SQUEEZE HERE" */
export const veinLabelTex = () => ctex("hr_veinlabel", 128, 512, (g) => {
  fillRR(g, 4, 4, 120, 504, 14, "#fff6e0", 8); g.save(); g.translate(64, 256); g.rotate(-Math.PI / 2); txt(g, "FROM THE LEGS · SQUEEZE BOTTOM FIRST", 0, 0, 40, "#a3262e", { w: 800 }); g.restore();
});
/** the glossy cherry-red duck disc (blood-cell rubber duck), dimple painted on the lathe */
export const smileTex = () => ctex("hr_smile", 256, 256, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 256); });
export { rr as roundRect, fillRR, ell, line, lg };
