// OWNER: agent b (interior). The painted Canvas2D pictures of "Face Glow"'s gag machines (static ones cached by key via ctex; the
// false-colour screen redraws into a Dyn canvas ONLY when its development step changes). Generic designs only, no brands, no logos.
// The ONLY marks that read as text: "×1000", "4 PM" and the clock numerals 12 / 3 / 4 / 6 / 9.
//   clockFaceTex     THE WALL CLOCK's cream face: 60 minute dots, 12 bold hour ticks, numerals 12 / 3 / 6 / 9 (ink) + a bold red "4"
//   pmTex            the "4 PM" plate (lit: warm glowing yellow, ink caps, a red rim) / pmWinTex (the small "4 PM" window in the face: blank cream glass -> lit)
//   timesTex         THE "×1000" label plate (white caps with a thick ink edge on a hot coral plate; the "×" drawn as two fat strokes)
//   gaugeFaceTex     THE GLOW-O-METER's cream board: the glass tube (nearly EMPTY: a little violet glow at the bottom), ticks, the teal EYE line + an EYE
//                    icon, a tiny glowing bean-face icon at the bottom
//   blindFabricTex   the navy blackout fabric (a faint weave + tiny gold stars + moons: a kid's blind)
//   glassTex         the cheval mirror's silver-blue glass (alpha: a soft gradient, two FEATHERED diagonal sheen bands, a darker rim)
//   drawScreen       THE FALSE-COLOUR SCREEN: standby (dark, teal corner brackets) -> the scan-line wipe (375-384) of BEAN's face as a glow
//                    map (fc0 purple -> fc1 blue -> fc2 green -> fc3 yellow -> fc4 white-hot CHEEKS + forehead), a colour-scale strip
//   beltTex          the teal conveyor belt (ribs; it scrolls)
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { GL_PAL } from "./story";

export const INK = GL_PAL.ink;
const FONT = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
/** bold caps centred on (x, y = the cap-height centre), squeezed to maxW, an optional ink stroke drawn under the fill */
export const capsAt = (g: G, s: string, x: number, y: number, cap: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; spacing?: number } = {}) => {
  const size = cap / 0.727;
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  const sp = size * (o.spacing ?? 0.02), ws = s.split("").map((c) => g.measureText(c).width), W = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = o.maxW ? Math.min(1, o.maxW / W) : 1;
  g.translate(x - (W * k) / 2, y + cap / 2); g.scale(k, 1);
  for (const pass of o.stroke ? [0, 1] : [1]) {
    let cx = 0;
    s.split("").forEach((c, i) => {
      if (pass === 0) { g.lineWidth = o.stroke! / k; g.strokeStyle = o.sc ?? INK; g.strokeText(c, cx, 0); }
      else { g.fillStyle = fill; g.fillText(c, cx, 0); }
      cx += ws[i] + sp;
    });
  }
  g.restore();
  return W * k;
};

// ================================================================ THE WALL CLOCK
export const clockFaceTex = () => clampT(ctex("gl_clockface", 1024, 1024, (g) => {
  const c = 512;
  const gr = g.createRadialGradient(c - 120, c - 140, 40, c, c, 512); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(0.8, GL_PAL.clock); gr.addColorStop(1, "#f0dcb8");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = INK;
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const a = (i / 60) * TAU; g.beginPath(); g.arc(c + Math.sin(a) * 470, c - Math.cos(a) * 470, 7, 0, TAU); g.fill();
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU; g.save(); g.translate(c, c); g.rotate(a); rr(g, -13, -496, 26, 66, 12); g.fillStyle = i === 4 ? GL_PAL.clockRim : INK; g.fill(); g.restore();
  }
  const num = (s: string, i: number, col: string, cap: number) => { const a = (i / 12) * TAU, R = 330; capsAt(g, s, c + Math.sin(a) * R, c - Math.cos(a) * R, cap, col, { stroke: col === INK ? 0 : 22, sc: INK }); };
  num("12", 0, INK, 120); num("3", 3, INK, 130); num("6", 6, INK, 130); num("9", 9, INK, 130);
  num("4", 4, GL_PAL.clockRim, 150);
}));
/** the "4 PM" flag plate (lit) */
export const PM_PX = { w: 1024, h: 410 };
export const pmTex = () => clampT(ctex("gl_pmflag", PM_PX.w, PM_PX.h, (g) => {
  const W = PM_PX.w, H = PM_PX.h;
  rr(g, 8, 8, W - 16, H - 16, 120); g.fillStyle = INK; g.fill();
  rr(g, 26, 26, W - 52, H - 52, 104); g.fillStyle = GL_PAL.clockRim; g.fill();
  rr(g, 52, 52, W - 104, H - 104, 80);
  const gr = g.createLinearGradient(0, 52, 0, H - 52); gr.addColorStop(0, "#fff8c8"); gr.addColorStop(0.55, "#ffe25a"); gr.addColorStop(1, "#ffc83a"); g.fillStyle = gr; g.fill();
  g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.ellipse(W * 0.36, 98, W * 0.26, 28, -0.03, 0, TAU); g.fill();
  capsAt(g, "4 PM", W / 2, H / 2 + 6, 205, INK, { maxW: W - 200, spacing: 0.06 });
}));
/** the small "4 PM" window in the clock face: lit, or blank dark glass (no letters) */
export const pmWinTex = (lit: boolean) => clampT(ctex(`gl_pmwin_${lit ? 1 : 0}`, 512, 200, (g) => {
  rr(g, 6, 6, 500, 188, 40); g.fillStyle = INK; g.fill();
  rr(g, 22, 22, 468, 156, 28);
  if (lit) { const gr = g.createLinearGradient(0, 22, 0, 178); gr.addColorStop(0, "#fff6b0"); gr.addColorStop(1, "#ffcf3a"); g.fillStyle = gr; g.fill(); capsAt(g, "4 PM", 256, 102, 104, INK, { maxW: 400, spacing: 0.05 }); }
  else { g.fillStyle = "#cfc4b2"; g.fill(); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(180, 60, 120, 18, -0.1, 0, TAU); g.fill(); }
}));

// ================================================================ THE GLOW-O-METER
// QA fix A3: a taller 2:1 plate (>= 6 % of the frame height in C3mirror inside the gauge column); the numerals are condensed to fit
export const TIMES_PX = { w: 1000, h: 500 };
export const timesTex = () => clampT(ctex("gl_times", TIMES_PX.w, TIMES_PX.h, (g) => {
  const W = TIMES_PX.w, H = TIMES_PX.h;
  rr(g, 10, 10, W - 20, H - 20, 110); g.fillStyle = INK; g.fill();
  rr(g, 30, 30, W - 60, H - 60, 92);
  const gr = g.createLinearGradient(0, 30, 0, H - 30); gr.addColorStop(0, "#ff7a5a"); gr.addColorStop(1, "#e8323a"); g.fillStyle = gr; g.fill();
  g.fillStyle = "rgba(255,255,255,0.28)"; g.beginPath(); g.ellipse(W * 0.4, 92, W * 0.3, 30, 0, 0, TAU); g.fill();
  // "×" as two fat crossed strokes (font-independent), then "1000": white with a thick ink edge
  const cap = 290, cy = H / 2 + 4;
  g.save(); g.font = `900 ${cap / 0.727}px ${FONT}`; const wN = g.measureText("1000").width * 1.04; g.restore();
  const xw = cap * 0.62, gap = cap * 0.16, tot = xw + gap + wN, x0 = W / 2 - tot / 2, xc = x0 + xw / 2, s = xw * 0.42;
  const kx = Math.min(1, (W - 130) / (tot + 46));
  g.save(); g.translate(W / 2, 0); g.scale(kx, 1); g.translate(-W / 2, 0);
  for (const [lw, col] of [[cap * 0.36, INK], [cap * 0.17, "#ffffff"]] as const) {
    g.save(); g.lineCap = "round"; g.lineWidth = lw; g.strokeStyle = col; g.beginPath();
    g.moveTo(xc - s, cy - s); g.lineTo(xc + s, cy + s); g.moveTo(xc + s, cy - s); g.lineTo(xc - s, cy + s); g.stroke(); g.restore();
  }
  capsAt(g, "1000", x0 + xw + gap + wN / 2, cy, cap, "#ffffff", { stroke: 46, spacing: 0.04 });
  g.restore();
}));
export const GAUGE_PX = { w: 480, h: 1360 };
/** board v (0 bottom .. 1 top) of the EYE line / the needle's rest level (the board spans GAUGE_H) */
export const GAUGE_EYE_V = 0.9, GAUGE_NEEDLE_V = 0.12;
export const gaugeFaceTex = () => clampT(ctex("gl_gaugeface", GAUGE_PX.w, GAUGE_PX.h, (g) => {
  const W = GAUGE_PX.w, H = GAUGE_PX.h, Y = (v: number) => H * (1 - v);
  g.fillStyle = GL_PAL.gaugeBoard; g.fillRect(0, 0, W, H);
  rr(g, 14, 14, W - 28, H - 28, 46); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  rr(g, 34, 34, W - 68, H - 68, 32); g.lineWidth = 5; g.strokeStyle = "#d8c4a0"; g.stroke();
  // the glow column (left of centre): deep purple at the bottom -> gold -> white-hot at the top
  const cx = W * 0.4, cw = 92, y0 = Y(0.05), y1 = Y(0.95);
  rr(g, cx - cw / 2 - 10, y1 - 10, cw + 20, y0 - y1 + 20, 56); g.fillStyle = INK; g.fill();
  // the glass tube is nearly EMPTY: only a little violet glow at the bottom (his light: "too weak to see"), the rest pale glass
  rr(g, cx - cw / 2, y1, cw, y0 - y1, 46); g.fillStyle = "#ece6f4"; g.fill();
  const yf = Y(GAUGE_NEEDLE_V + 0.02), gr = g.createLinearGradient(0, y0, 0, yf); gr.addColorStop(0, GL_PAL.fc0); gr.addColorStop(1, "#7a5ae8");
  g.save(); rr(g, cx - cw / 2, y1, cw, y0 - y1, 46); g.clip(); g.fillStyle = gr; g.fillRect(cx - cw / 2, yf, cw, y0 - yf + 2);
  g.fillStyle = "rgba(200,180,255,0.9)"; g.beginPath(); g.ellipse(cx, yf, cw / 2, 9, 0, 0, TAU); g.fill(); g.restore();
  g.fillStyle = "rgba(255,255,255,0.55)"; rr(g, cx - cw / 2 + 14, y1 + 30, 16, y0 - y1 - 60, 8); g.fill();
  // ticks on the right of the column
  for (let i = 0; i <= 20; i++) { const y = Y(0.08 + (0.84 * i) / 20), L = i % 5 === 0 ? 70 : 38; rr(g, cx + cw / 2 + 22, y - 5, L, 10, 5); g.fillStyle = INK; g.fill(); }
  // THE EYE line (teal, across the board) + the EYE icon above it on the right
  const ye = Y(GAUGE_EYE_V);
  rr(g, 40, ye - 13, W - 80, 26, 13); g.fillStyle = INK; g.fill(); rr(g, 46, ye - 8, W - 92, 16, 8); g.fillStyle = GL_PAL.eyeLine; g.fill();
  const ex = W * 0.76, ey = ye - 62;
  g.save(); g.beginPath(); g.moveTo(ex - 70, ey); g.quadraticCurveTo(ex, ey - 62, ex + 70, ey); g.quadraticCurveTo(ex, ey + 62, ex - 70, ey); g.closePath();
  g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(ex, ey, 25, 0, TAU); g.fillStyle = GL_PAL.eyeLine; g.fill(); g.beginPath(); g.arc(ex, ey, 12, 0, TAU); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(ex - 8, ey - 9, 6, 0, TAU); g.fillStyle = "#fff"; g.fill(); g.restore();
  // the tiny glowing bean face (bottom right, at the needle's level)
  const fx = W * 0.77, fy = Y(GAUGE_NEEDLE_V) - 4;
  const hg = g.createRadialGradient(fx, fy, 10, fx, fy, 74); hg.addColorStop(0, "rgba(255,210,120,0.9)"); hg.addColorStop(1, "rgba(255,210,120,0)");
  g.fillStyle = hg; g.beginPath(); g.arc(fx, fy, 74, 0, TAU); g.fill();
  g.beginPath(); g.arc(fx, fy, 40, 0, TAU); g.fillStyle = GL_PAL.skin; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(fx, fy - 30, 42, 18, 0, Math.PI, TAU); g.fillStyle = GL_PAL.hair; g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.arc(fx + s * 14, fy - 4, 5, 0, TAU); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(fx + s * 24, fy + 12, 8, 0, TAU); g.fillStyle = "rgba(255,120,120,0.8)"; g.fill(); }
  g.beginPath(); g.arc(fx, fy + 6, 7, 0, TAU); g.fillStyle = "#e0303a"; g.fill();
}));

// ================================================================ THE BLACKOUT BLIND
export const blindFabricTex = () => ctex("gl_blindfab", 512, 512, (g, r) => {
  g.fillStyle = GL_PAL.blackout; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 4) { g.fillStyle = `rgba(160,180,255,${0.03 + 0.04 * r()})`; g.fillRect(x, 0, 2, 512); }
  for (let y = 0; y < 512; y += 5) { g.fillStyle = `rgba(0,0,20,${0.05 + 0.05 * r()})`; g.fillRect(0, y, 512, 2); }
  const star = (x: number, y: number, R: number) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? R * 0.45 : R; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); g.fill(); };
  g.fillStyle = "rgba(255,214,110,0.85)";
  for (let i = 0; i < 14; i++) star(36 + ((i * 197) % 460), 30 + ((i * 131) % 470), 9 + (i % 3) * 4);
  g.fillStyle = "rgba(255,240,200,0.8)";
  for (const [x, y] of [[120, 380], [400, 140]]) { g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill(); g.fillStyle = GL_PAL.blackout; g.beginPath(); g.arc(x + 11, y - 6, 19, 0, TAU); g.fill(); g.fillStyle = "rgba(255,240,200,0.8)"; }
});
export const rollCapTex = () => clampT(ctex("gl_rollcap", 256, 256, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill();
  g.fillStyle = "#f6efe4"; g.beginPath(); g.arc(128, 128, 112, 0, TAU); g.fill();
  g.fillStyle = "#e0403a";
  for (let i = 0; i < 4; i++) { g.save(); g.translate(128, 128); g.rotate((i * Math.PI) / 2); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 104, -0.32, 0.32); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 22, 0, TAU); g.fill();
}));

// ================================================================ THE CHEVAL MIRROR's glass (alpha)
export const glassTex = () => clampT(ctex("gl_glass", 512, 1024, (g) => {
  const W = 512, H = 1024;
  const gr = g.createLinearGradient(0, 0, W * 0.3, H); gr.addColorStop(0, "rgba(236,246,255,0.5)"); gr.addColorStop(0.5, "rgba(196,214,238,0.42)"); gr.addColorStop(1, "rgba(160,182,220,0.5)");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // two FEATHERED diagonal sheen bands (soft gradients across the band: never a hard line)
  const band = (c: number, w: number, a: number) => {
    g.save(); g.translate(W / 2, H / 2); g.rotate(-0.55);
    const b = g.createLinearGradient(c - w, 0, c + w, 0); b.addColorStop(0, "rgba(255,255,255,0)"); b.addColorStop(0.5, `rgba(255,255,255,${a})`); b.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = b; g.fillRect(c - w, -H, 2 * w, 2 * H); g.restore();
  };
  band(-120, 90, 0.42); band(30, 36, 0.32);
  // a darker rim (the glass's depth at the bevel)
  const v = g.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.52); v.addColorStop(0, "rgba(90,110,160,0)"); v.addColorStop(1, "rgba(90,110,160,0.35)");
  g.save(); g.scale(1, H / W); g.fillStyle = v; g.fillRect(0, 0, W, W); g.restore();
}));

// ================================================================ THE CONVEYOR belt
export const beltTex = () => ctex("gl_belt", 256, 256, (g) => {
  g.fillStyle = GL_PAL.belt; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = GL_PAL.beltDk; g.fillRect(0, y, 256, 10); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, y + 10, 256, 4); }
  g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, 0, 14, 256); g.fillRect(242, 0, 14, 256);
});

// ================================================================ THE FALSE-COLOUR SCREEN
export const SCR_PX = { w: 640, h: 472 };
const FC = [GL_PAL.fc0, GL_PAL.fc1, GL_PAL.fc2, GL_PAL.fc3, GL_PAL.fc4].map((h) => { const c = new THREE.Color(h); const o = new THREE.Color(); c.getRGB(o, THREE.SRGBColorSpace); return [o.r * 255, o.g * 255, o.b * 255]; });
const cmap = (v: number): [number, number, number] => {
  const x = Math.max(0, Math.min(0.9999, v)) * 4, i = Math.floor(x), u = x - i, a = FC[i], b = FC[i + 1];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
};
const sstep = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** BEAN's head as a glow map (u, v in the image: 0..1, v down): 0 = background (cold) .. 1 = white-hot */
const heat = (u: number, v: number) => {
  const X = ((u - 0.46) * 1.27) / 0.95, Y = (v - 0.5) / 0.95;    // head-local (head radius ~ 0.36: the head fills ~70 % of the screen height)
  const head = 1 - sstep(0.3, 0.37, Math.hypot(X * 1.0, Y * 0.96));
  const ears = Math.max(1 - sstep(0.04, 0.075, Math.hypot(X + 0.37, Y - 0.04)), 1 - sstep(0.04, 0.075, Math.hypot(X - 0.37, Y - 0.04)));
  const body = 1 - sstep(0.0, 0.1, Math.max(Math.abs(X) - 0.3, 0) + Math.max(0.47 - Y, 0) * 2.4);
  const hairCap = sstep(-0.12, -0.2, Y) * head;                                      // the hair (cooler)
  const tuft = Math.max(1 - sstep(0.02, 0.05, Math.hypot(X + 0.03, Y + 0.42)), 1 - sstep(0.015, 0.04, Math.hypot(X - 0.07, Y + 0.4)), 1 - sstep(0.015, 0.04, Math.hypot(X + 0.12, Y + 0.39)));
  let h = 0.06 + 0.04 * Math.sin(u * 13 + v * 7);                                    // the dark room (faint noise)
  h = Math.max(h, 0.3 * body * (1 - 0.4 * (Y - 0.5)));
  h = Math.max(h, 0.36 * ears, 0.3 * tuft);
  if (head > 0) {
    let f = 0.4 + 0.12 * (1 - Math.hypot(X, Y) / 0.36);
    f += 0.26 * Math.exp(-((X * X) / 0.03 + ((Y + 0.13) * (Y + 0.13)) / 0.006));        // the forehead
    for (const s of [-1, 1]) f += 0.66 * Math.exp(-(((X - s * 0.19) ** 2) / 0.0045 + ((Y - 0.12) ** 2) / 0.004));   // THE CHEEKS: white-hot
    f += 0.16 * Math.exp(-((X * X) / 0.0016 + ((Y - 0.06) ** 2) / 0.0016));          // the nose ball
    for (const s of [-1, 1]) f -= 0.42 * Math.exp(-(((X - s * 0.1) ** 2) / 0.0014 + ((Y + 0.03) ** 2) / 0.0022));     // the eyes (cool dark ovals)
    const sm = Math.abs(Math.hypot(X, (Y - 0.08) * 1.1) - 0.15) < 0.017 && Y > 0.18 && Math.abs(X) < 0.11 ? 1 : 0;      // the smile (a cool line)
    f -= 0.24 * sm;
    f = f * (1 - 0.8 * hairCap) + 0.2 * hairCap;
    h = h * (1 - head) + f * head;
  }
  return h;
};
let heatImg: HTMLCanvasElement | null = null;
const heatCanvas = () => {
  if (heatImg) return heatImg;
  const w = 220, h = 162, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d")!, im = g.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let v = heat((i + 0.5) / w, (j + 0.5) / h);
    v = Math.round(v * 14) / 14 * 0.35 + v * 0.65;                                      // a gentle posterise (the "science camera" bands)
    const c = cmap(v), k = (j * w + i) * 4; im.data[k] = c[0]; im.data[k + 1] = c[1]; im.data[k + 2] = c[2]; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0); heatImg = cv; return cv;
};
/** the screen picture: dev 0 = standby, 0..1 = the scan wipe (top -> bottom), 1 = the full false-colour face */
export const drawScreen = (g: G, dev: number) => {
  const W = SCR_PX.w, H = SCR_PX.h;
  g.fillStyle = "#0a0618"; g.fillRect(0, 0, W, H);
  const ix = 20, iy = 20, iw = W - 92, ih = H - 40;
  if (dev > 0) {
    const yc = iy + ih * Math.min(1, dev);
    g.save(); g.beginPath(); g.rect(ix, iy, iw, yc - iy); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(heatCanvas(), ix, iy, iw, ih); g.restore();
    if (dev < 1) {
      const sg = g.createLinearGradient(0, yc - 26, 0, yc + 4); sg.addColorStop(0, "rgba(180,255,240,0)"); sg.addColorStop(0.8, "rgba(200,255,245,0.9)"); sg.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = sg; g.fillRect(ix, yc - 26, iw, 30);
    }
  }
  // scan lines
  g.fillStyle = "rgba(0,0,0,0.13)"; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
  // the colour-scale strip (right edge; no numbers)
  const sx = W - 56, gr = g.createLinearGradient(0, H - 40, 0, 40);
  [[0, GL_PAL.fc0], [0.25, GL_PAL.fc1], [0.5, GL_PAL.fc2], [0.75, GL_PAL.fc3], [1, GL_PAL.fc4]].forEach(([k, c]) => gr.addColorStop(k as number, c as string));
  g.globalAlpha = 0.35 + 0.65 * Math.min(1, dev * 1.5); rr(g, sx, 40, 26, H - 80, 10); g.fillStyle = gr; g.fill(); g.globalAlpha = 1;
  rr(g, sx, 40, 26, H - 80, 10); g.lineWidth = 3; g.strokeStyle = "rgba(160,255,240,0.7)"; g.stroke();
  // teal corner brackets
  g.strokeStyle = "rgba(120,255,230,0.85)"; g.lineWidth = 6; g.lineCap = "round";
  const bx0 = ix + 10, by0 = iy + 10, bx1 = ix + iw - 10, by1 = iy + ih - 10, L = 44;
  for (const [x, y, dx, dy] of [[bx0, by0, 1, 1], [bx1, by0, -1, 1], [bx0, by1, 1, -1], [bx1, by1, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * L, y); g.lineTo(x, y); g.lineTo(x, y + dy * L); g.stroke(); }
  if (dev <= 0) { g.strokeStyle = "rgba(120,255,230,0.35)"; g.lineWidth = 3; g.beginPath(); g.arc(ix + iw / 2, iy + ih / 2, 30, 0, TAU); g.stroke(); }
};
