// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Phantom Buzz"'s machines (cached by key via ctex; nothing redraws per
// frame: the moving parts are separate meshes / texture offsets). Generic designs only: no brands, no logos, no real app UI. The ONLY words:
// "9/10", "SCREEN" / "TIME", "NEW" / "MESSAGE?", "BUZZ!" (fx.ts's text list), every word drawn BIG (it fills its plate: the >= 6 % reads).
//   board9FaceTex    the arrival board's dark LED face (ghost dots, a glass sheen)
//   board9BusTex     the amber LED BUS glyph (before "nine")
//   board9PartTex    "9" / "/10" in big amber LED digits (separate cards: each punches on its own word)
//   gaugePosterTex   the shelter ad panel: "SCREEN" / "TIME" + the dial (green -> yellow -> RED arc, ticks)
//   gaugeRedGlowTex  the red zone's additive glow;  hubTex  the needle hub cap (a tiny phone icon)
//   msgLabelTex      the cream "NEW" / "MESSAGE?" plate (two lines: the biggest letters the plate can hold)
//   bodyMapTex       the body-map board (BEAN's friendly front outline on a pale blueprint grid, bulb sockets, the ARM SPOT target ring)
//   feedTex          the monitor's chat-bubble feed (a vertical strip, scrolled by texture offset)
//   capTopTex / plateTex   the BUZZ! cap top + the console-front plate
//   timetableTex / leafTex / puddleTex / biscuitTex / clockTex / noteTex   props
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawBubble, BubbleKind } from "./glyph";
import { BZ_PAL } from "./story";

export const INK = BZ_PAL.ink;
export const FONT = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
/** bold centred text fitted to maxW (squeezed horizontally, never cropped), an optional ink stroke under the fill. Returns the drawn width. */
export const word = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; w?: number } = {}) => {
  g.save(); g.font = `${o.w ?? 900} ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  // vertical centring on the CAP height (not the em box): baseline = y + cap / 2
  const cap = size * 0.727;
  g.translate(x, y + cap / 2); g.scale(sx, 1);
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
  return tw * sx;
};
const canvas = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const screw = (g: G, x: number, y: number, r: number, rot = 0.6) => {
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.arc(x + r * 0.15, y + r * 0.2, r, 0, TAU); g.fill();
  g.fillStyle = "#d8b25a"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = r * 0.28; g.stroke();
  g.strokeStyle = "rgba(60,40,20,0.8)"; g.lineWidth = r * 0.22; g.beginPath(); g.moveTo(x - Math.cos(rot) * r * 0.6, y - Math.sin(rot) * r * 0.6); g.lineTo(x + Math.cos(rot) * r * 0.6, y + Math.sin(rot) * r * 0.6); g.stroke();
};

// ================================================================ THE "9/10" ARRIVAL BOARD (LED)
export const B9_PX = { w: 1024, h: 614 };
const B9_PITCH = 15;
/** LED-ify: draw `solid` (white on transparent), mask a dot grid with it, tint it `col`, add a soft glow; onto g */
const ledify = (g: G, W: number, H: number, solid: (s: G) => void, col: string, glow: string, pitch = B9_PITCH) => {
  const s = canvas(W, H), sg = s.getContext("2d")!; solid(sg);
  const d = canvas(W, H), dg = d.getContext("2d")!;
  dg.fillStyle = col;
  for (let y = pitch / 2; y < H; y += pitch) for (let x = pitch / 2; x < W; x += pitch) { dg.beginPath(); dg.arc(x, y, pitch * 0.43, 0, TAU); dg.fill(); }
  dg.globalCompositeOperation = "destination-in"; dg.drawImage(s, 0, 0);
  // the glow (a blurred copy of the SOLID shape, under the dots), then a faint solid fill so the shape reads solid at phone size
  g.save(); g.filter = `blur(${pitch * 1.6}px)`; g.globalAlpha = 0.75; tint(g, s, glow, W, H); g.restore();
  g.save(); g.globalAlpha = 0.45; tint(g, s, col, W, H); g.restore();
  g.drawImage(d, 0, 0);
  // hot dot centres
  const h = canvas(W, H), hg = h.getContext("2d")!; hg.fillStyle = "rgba(255,250,220,0.85)";
  for (let y = pitch / 2; y < H; y += pitch) for (let x = pitch / 2; x < W; x += pitch) { hg.beginPath(); hg.arc(x - pitch * 0.08, y - pitch * 0.08, pitch * 0.16, 0, TAU); hg.fill(); }
  hg.globalCompositeOperation = "destination-in"; hg.drawImage(s, 0, 0); g.drawImage(h, 0, 0);
};
const tint = (g: G, src: HTMLCanvasElement, col: string, W: number, H: number) => {
  const t = canvas(W, H), tg = t.getContext("2d")!; tg.fillStyle = col; tg.fillRect(0, 0, W, H); tg.globalCompositeOperation = "destination-in"; tg.drawImage(src, 0, 0); g.drawImage(t, 0, 0);
};
export const board9FaceTex = () => clampT(ctex("bz_b9face", B9_PX.w, B9_PX.h, (g) => {
  const { w: W, h: H } = B9_PX;
  g.fillStyle = INK; rr(g, 0, 0, W, H, 40); g.fill();
  g.fillStyle = BZ_PAL.board9; rr(g, 16, 16, W - 32, H - 32, 30); g.fill();
  const gr = g.createRadialGradient(W / 2, H * 0.55, 40, W / 2, H * 0.55, W * 0.6); gr.addColorStop(0, "rgba(90,50,30,0.35)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; rr(g, 16, 16, W - 32, H - 32, 30); g.fill();
  g.fillStyle = "rgba(255,184,58,0.075)";
  for (let y = 34; y < H - 26; y += B9_PITCH) for (let x = 34; x < W - 26; x += B9_PITCH) { g.beginPath(); g.arc(x, y, B9_PITCH * 0.38, 0, TAU); g.fill(); }
  // a glass sheen across the top
  g.save(); rr(g, 16, 16, W - 32, H - 32, 30); g.clip();
  const sh = g.createLinearGradient(0, 16, 0, H * 0.45); sh.addColorStop(0, "rgba(255,255,255,0.16)"); sh.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sh; g.beginPath(); g.moveTo(16, 16); g.lineTo(W - 16, 16); g.lineTo(W - 16, H * 0.2); g.quadraticCurveTo(W * 0.5, H * 0.34, 16, H * 0.42); g.closePath(); g.fill();
  g.restore();
}));
export const board9BusTex = () => clampT(ctex("bz_b9bus", B9_PX.w, B9_PX.h, (g) => {
  const { w: W, h: H } = B9_PX;
  ledify(g, W, H, (s) => {
    s.fillStyle = "#fff"; const x0 = W * 0.27, y0 = H * 0.24, bw = W * 0.46, bh = H * 0.44;
    rr(s, x0, y0, bw, bh, 34); s.fill();
    s.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 3; i++) { rr(s, x0 + 30 + i * (bw - 60) / 3, y0 + 30, (bw - 60) / 3 - 18, bh * 0.36, 10); s.fill(); }
    s.globalCompositeOperation = "source-over";
    for (const fx of [0.24, 0.76]) { s.beginPath(); s.arc(x0 + bw * fx, y0 + bh + 6, 42, 0, TAU); s.fill(); }
    s.globalCompositeOperation = "destination-out";
    for (const fx of [0.24, 0.76]) { s.beginPath(); s.arc(x0 + bw * fx, y0 + bh + 6, 16, 0, TAU); s.fill(); }
  }, BZ_PAL.digit, BZ_PAL.digitGlow);
}));
/** "9/10" layout on the board face (px): the digits' cap height fills ~64 % of the face; "9" left, "/10" right */
const B9_SIZE = 560, B9_SQ = 0.86;
const b9Layout = (g: G) => {
  g.font = `900 ${B9_SIZE}px ${FONT}`;
  const w9 = g.measureText("9").width, w10 = g.measureText("/10").width, tot = (w9 + w10) * B9_SQ, x0 = (B9_PX.w - tot) / 2;
  return { w9: w9 * B9_SQ, w10: w10 * B9_SQ, x9: x0, x10: x0 + w9 * B9_SQ };
};
/** the centre of a part on the face, as a fraction (u, v) of the face (v from the top) */
export const board9PartCentre = (part: "9" | "/10"): [number, number] => {
  const L = b9Layout(canvas(8, 8).getContext("2d")!);
  return part === "9" ? [(L.x9 + L.w9 / 2) / B9_PX.w, 0.5] : [(L.x10 + L.w10 / 2) / B9_PX.w, 0.5];
};
export const board9PartTex = (part: "9" | "/10") => clampT(ctex(`bz_b9_${part === "9" ? "nine" : "ten"}`, B9_PX.w, B9_PX.h, (g) => {
  const { w: W, h: H } = B9_PX;
  ledify(g, W, H, (s) => {
    const L = b9Layout(s), cap = B9_SIZE * 0.727, base = H / 2 + cap / 2;
    s.fillStyle = "#fff"; s.textBaseline = "alphabetic"; s.textAlign = "left";
    s.save(); s.translate(part === "9" ? L.x9 : L.x10, base); s.scale(B9_SQ, 1); s.fillText(part, 0, 0); s.restore();
  }, BZ_PAL.digit, BZ_PAL.digitGlow, 13);
}));

// ================================================================ THE SCREEN-TIME GAUGE (the shelter ad panel)
/** the poster's layout in panel metres (origin = the panel centre, y up). The dial hub sits LOW so "SCREEN" / "TIME" get big letters. */
export const GAUGE_LAY = { W: 0.95, H: 1.4, hubY: -0.2, R: 0.3, screenY: 0.5, timeY: 0.285, cap: 0.158 };
export const GA0 = -2.3, GA1 = 2.3;
/** the needle value (0..1.04) -> the dial angle (rad, 0 = up, clockwise +) */
export const gaugeAngle = (n: number) => GA0 + (GA1 - GA0) * n;
export const ZONE = { yellow: 0.42, red: 0.72 };
export const GP_PX = { w: 1024, h: 1510 };
const gpx = (x: number, y: number): [number, number] => { const k = GP_PX.w / GAUGE_LAY.W; return [GP_PX.w / 2 + x * k, GP_PX.h / 2 - y * k]; };
const arcBand = (g: G, cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => {
  g.beginPath(); g.arc(cx, cy, r1, a0 - Math.PI / 2, a1 - Math.PI / 2); g.arc(cx, cy, r0, a1 - Math.PI / 2, a0 - Math.PI / 2, true); g.closePath();
};
export const gaugePosterTex = () => clampT(ctex("bz_gauge_poster", GP_PX.w, GP_PX.h, (g) => {
  const { w: W, h: H } = GP_PX, k = W / GAUGE_LAY.W, L = GAUGE_LAY;
  // the poster: warm cream, softly back-lit from the middle, a teal inner frame line
  const bg = g.createRadialGradient(W / 2, H * 0.55, 60, W / 2, H * 0.55, H * 0.75); bg.addColorStop(0, "#fffaec"); bg.addColorStop(1, "#f6e6c4");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = BZ_PAL.shelter; g.lineWidth = 12; rr(g, 30, 30, W - 60, H - 60, 26); g.stroke();
  // the words (ink, a cream halo so they stay crisp under the glass)
  for (const [s, y] of [["SCREEN", L.screenY], ["TIME", L.timeY]] as [string, number][]) {
    const [, py] = gpx(0, y);
    word(g, s, W / 2, py, L.cap * k / 0.727, INK, { maxW: W - 120, stroke: 18, sc: "#fffaec" });
  }
  // the dial
  const [cx, cy] = gpx(0, L.hubY), R = L.R * k;
  g.fillStyle = "rgba(0,0,0,0.16)"; g.beginPath(); g.arc(cx + 10, cy + 14, R + 22, 0, TAU); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 22, 0, TAU); g.fill();
  g.fillStyle = "#e8eef2"; g.beginPath(); g.arc(cx, cy, R + 8, 0, TAU); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  const zA = (n: number) => gaugeAngle(n);
  const bands: [number, number, string][] = [[0, ZONE.yellow, BZ_PAL.gaugeGreen], [ZONE.yellow, ZONE.red, BZ_PAL.gaugeYellow], [ZONE.red, 1.04, BZ_PAL.gaugeRed]];
  for (const [a, b, c] of bands) { g.fillStyle = c; arcBand(g, cx, cy, R * 0.66, R * 0.94, zA(a), zA(b)); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 9; arcBand(g, cx, cy, R * 0.66, R * 0.94, zA(0), zA(1.04)); g.stroke();
  for (const n of [ZONE.yellow, ZONE.red]) { const a = zA(n) - Math.PI / 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * 0.66, cy + Math.sin(a) * R * 0.66); g.lineTo(cx + Math.cos(a) * R * 0.94, cy + Math.sin(a) * R * 0.94); g.stroke(); }
  // bold ticks (inside the band)
  for (let i = 0; i <= 10; i++) {
    const a = zA(i / 10 * 1.04) - Math.PI / 2, big = i % 5 === 0, r0 = R * (big ? 0.42 : 0.5), r1 = R * 0.62;
    g.strokeStyle = INK; g.lineWidth = big ? 16 : 10; g.lineCap = "round";
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
  }
  // tiny cartoon icons at the ends of the arc: a sleepy moon (green end) + a hot zigzag (red end): no words
  const icon = (n: number, r: number) => { const a = zA(n) - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const [mx, my] = icon(-0.08, R * 1.12);
  g.fillStyle = "#7ab0e0"; g.beginPath(); g.arc(mx, my, 24, 0, TAU); g.fill(); g.fillStyle = "#e8eef2"; g.beginPath(); g.arc(mx + 11, my - 8, 21, 0, TAU); g.fill();
  const [zx, zy] = icon(1.12, R * 1.12);
  g.strokeStyle = BZ_PAL.gaugeRed; g.lineWidth = 9; g.lineJoin = "miter"; g.beginPath(); g.moveTo(zx - 24, zy - 16); g.lineTo(zx - 6, zy - 22); g.lineTo(zx + 4, zy + 2); g.lineTo(zx + 24, zy - 6); g.stroke();
  // the bottom band: a teal stripe with three dots (the poster's "design")
  const [, by] = gpx(0, -0.6);
  g.fillStyle = BZ_PAL.shelter; rr(g, 70, by - 18, W - 140, 36, 18); g.fill();
  g.fillStyle = "#fffaec"; for (const dx of [-60, 0, 60]) { g.beginPath(); g.arc(W / 2 + dx, by, 9, 0, TAU); g.fill(); }
}));
/** the red zone glow (additive card over the dial; alpha = gaugeAt.red) */
export const gaugeRedGlowTex = () => clampT(ctex("bz_gauge_red", 512, 512, (g) => {
  const c = 256, R = 256 * 0.86;
  g.filter = "blur(18px)";
  g.strokeStyle = "rgba(255,60,40,0.95)"; g.lineWidth = R * 0.42; g.lineCap = "round";
  g.beginPath(); g.arc(c, c, R * 0.8, gaugeAngle(ZONE.red) - Math.PI / 2, gaugeAngle(1.04) - Math.PI / 2); g.stroke();
  g.filter = "none";
  g.strokeStyle = "rgba(255,190,150,0.8)"; g.lineWidth = R * 0.08;
  g.beginPath(); g.arc(c, c, R * 0.8, gaugeAngle(ZONE.red) - Math.PI / 2 + 0.05, gaugeAngle(1.04) - Math.PI / 2 - 0.05); g.stroke();
}));
export const hubTex = () => clampT(ctex("bz_gauge_hub", 256, 256, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill();
  g.fillStyle = "#3a3448"; g.beginPath(); g.arc(128, 128, 108, 0, TAU); g.fill();
  g.fillStyle = "#fff4dc"; rr(g, 98, 70, 60, 116, 14); g.fill();
  g.fillStyle = "#7ac8ff"; rr(g, 106, 84, 44, 80, 6); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(100, 92, 40, 18, -0.6, 0, TAU); g.fill();
}));

// ================================================================ THE CONTROL ROOM
export const MSG_PX = { w: 1024, h: 392 };
export const msgLabelTex = () => clampT(ctex("bz_msglabel", MSG_PX.w, MSG_PX.h, (g) => {
  const { w: W, h: H } = MSG_PX;
  g.fillStyle = INK; rr(g, 0, 0, W, H, 34); g.fill();
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#fffaee"); bg.addColorStop(1, "#f2e2bf");
  g.fillStyle = bg; rr(g, 14, 14, W - 28, H - 28, 24); g.fill();
  g.strokeStyle = "rgba(36,23,38,0.25)"; g.lineWidth = 4; rr(g, 26, 26, W - 52, H - 52, 16); g.stroke();
  const size = 178;
  word(g, "NEW", W / 2, 104, size, INK, { maxW: W - 110 });
  word(g, "MESSAGE?", W / 2, 292, size, INK, { maxW: W - 110 });
  screw(g, 34, H / 2, 11); screw(g, W - 34, H / 2, 11, 2.1);
}));
/** body-map board layout (board metres, origin = the board centre, y up) */
export const MAP = {
  head: [0, 0.405] as [number, number], headR: 0.105,
  shoulder: [0.12, 0.27] as [number, number], elbow: [0.26, 0.12] as [number, number], hand: [0.31, -0.05] as [number, number],
  hip: [0.065, -0.14] as [number, number], knee: [0.075, -0.3] as [number, number], foot: [0.085, -0.44] as [number, number],
};
/** the little bulbs (board metres); the ARM SPOT is separate (story ARM_SPOT) */
export const MAP_BULBS: [number, number][] = [[0, 0.405], [0, 0.17], [0, -0.03], [0.2, 0.19], [0.31, -0.05], [-0.31, -0.05], [0.075, -0.3], [-0.075, -0.3], [0.085, -0.44], [-0.085, -0.44]];
export const MAP_PX = { w: 1024, h: 1386 };
export const bodyMapTex = (spot: [number, number]) => clampT(ctex("bz_bodymap", MAP_PX.w, MAP_PX.h, (g) => {
  const { w: W, h: H } = MAP_PX, k = W / 0.85, P = (x: number, y: number): [number, number] => [W / 2 + x * k, H / 2 - y * k];
  g.fillStyle = INK; rr(g, 0, 0, W, H, 36); g.fill();
  g.fillStyle = "#fff6e2"; rr(g, 16, 16, W - 32, H - 32, 26); g.fill();
  // a pale blueprint grid
  g.strokeStyle = "rgba(90,160,200,0.22)"; g.lineWidth = 3;
  for (let x = 16 + 48; x < W - 16; x += 48) { g.beginPath(); g.moveTo(x, 18); g.lineTo(x, H - 18); g.stroke(); }
  for (let y = 16 + 48; y < H - 16; y += 48) { g.beginPath(); g.moveTo(18, y); g.lineTo(W - 18, y); g.stroke(); }
  // BEAN's front outline (friendly, simple: a bean head with a hair tuft, a rounded body, arms + legs as thick rounded strokes)
  const limb = (pts: [number, number][], w: number) => {
    g.lineCap = "round"; g.lineJoin = "round";
    g.strokeStyle = INK; g.lineWidth = w + 20; g.beginPath(); pts.forEach(([x, y], i) => { const [px, py] = P(x, y); if (i) g.lineTo(px, py); else g.moveTo(px, py); }); g.stroke();
  };
  const fill = (pts: [number, number][], w: number) => {
    g.strokeStyle = "#cfe6ff"; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => { const [px, py] = P(x, y); if (i) g.lineTo(px, py); else g.moveTo(px, py); }); g.stroke();
  };
  const { shoulder: S, elbow: E, hand: Hd, hip: Hp, knee: Kn, foot: Ft } = MAP;
  const arms = [-1, 1].map((s) => [[s * S[0], S[1]], [s * E[0], E[1]], [s * Hd[0], Hd[1]]] as [number, number][]);
  const legs = [-1, 1].map((s) => [[s * Hp[0], Hp[1]], [s * Kn[0], Kn[1]], [s * Ft[0], Ft[1]]] as [number, number][]);
  const LW = 0.052 * k;
  for (const a of [...arms, ...legs]) limb(a, LW);
  const body = () => { const [bx, by] = P(0, 0.08); g.beginPath(); g.ellipse(bx, by, 0.135 * k, 0.235 * k, 0, 0, TAU); };
  g.fillStyle = INK; body(); g.save(); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.restore();
  for (const a of [...arms, ...legs]) fill(a, LW);
  g.fillStyle = "#cfe6ff"; body(); g.fill();
  // the head + hair tuft
  const [hx, hy] = P(MAP.head[0], MAP.head[1]), hr = MAP.headR * k;
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, hr + 10, hr * 1.08 + 10, 0, 0, TAU); g.fill();
  g.fillStyle = "#cfe6ff"; g.beginPath(); g.ellipse(hx, hy, hr, hr * 1.08, 0, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = "round";
  for (const [dx, a] of [[-14, -0.5], [6, -0.15], [24, 0.25]]) { g.beginPath(); g.moveTo(hx + dx, hy - hr * 1.02); g.lineTo(hx + dx + Math.sin(a) * 40, hy - hr * 1.02 - Math.cos(a) * 40); g.stroke(); }
  // feet
  for (const s of [-1, 1]) { const [fx, fy] = P(s * (Ft[0] + 0.02), Ft[1] - 0.015); g.fillStyle = INK; g.beginPath(); g.ellipse(fx, fy, 46, 26, 0, 0, TAU); g.fill(); g.fillStyle = "#cfe6ff"; g.beginPath(); g.ellipse(fx, fy, 34, 15, 0, 0, TAU); g.fill(); }
  // bulb sockets (dark rings) under every bulb + the ARM SPOT target (a bold red ring with 4 ticks)
  for (const [x, y] of MAP_BULBS) { const [px, py] = P(x, y); g.fillStyle = "#5a4a3a"; g.beginPath(); g.arc(px, py, 30, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
  const [sx, sy] = P(spot[0], spot[1]);
  g.strokeStyle = "#e0242a"; g.lineWidth = 12; g.beginPath(); g.arc(sx, sy, 66, 0, TAU); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.moveTo(sx + Math.cos(a) * 72, sy + Math.sin(a) * 72); g.lineTo(sx + Math.cos(a) * 98, sy + Math.sin(a) * 98); g.stroke(); }
  g.fillStyle = "#5a4a3a"; g.beginPath(); g.arc(sx, sy, 40, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  screw(g, 44, 44, 13); screw(g, W - 44, 44, 13, 2); screw(g, 44, H - 44, 13, 1.2); screw(g, W - 44, H - 44, 13, 2.6);
}));
/** the monitors' chat feed: a vertical strip (repeats seamlessly in v) of generic bubbles; scrolled by texture offset (cyc) */
export const FEED_PX = { w: 512, h: 1024 };
export const feedTex = () => {
  const t = ctex("bz_feed", FEED_PX.w, FEED_PX.h, (g) => {
    const { w: W, h: H } = FEED_PX;
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#0e3a4e"); bg.addColorStop(1, "#0a2636"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const kinds: BubbleKind[] = ["dots", "heart", "dots", "smile", "dots", "ask"];
    const rowH = H / 6;
    for (let i = 0; i < 6; i++) {
      const left = i % 2 === 0, cx = left ? W * 0.3 : W * 0.7, cy = rowH * (i + 0.42);
      drawBubble(g, kinds[i], cx, cy, W * 0.34, { tail: left ? -1 : 1, fill: left ? "#e8fbff" : "#c8f4ff" });
    }
    g.fillStyle = "rgba(122,240,255,0.06)"; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
  });
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t;
};
export const capTopTex = () => clampT(ctex("bz_captop", 512, 512, (g) => {
  const gr = g.createRadialGradient(200, 170, 20, 256, 256, 260); gr.addColorStop(0, "#ff6a5a"); gr.addColorStop(0.55, BZ_PAL.btn); gr.addColorStop(1, "#a8141c");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.28)"; g.beginPath(); g.ellipse(190, 140, 150, 60, -0.5, 0, TAU); g.fill();
  word(g, "BUZZ!", 256, 268, 150, "#ffffff", { maxW: 400, stroke: 22 });
}));
export const PLATE_PX = { w: 1024, h: 400 };
export const plateTex = () => clampT(ctex("bz_plate", PLATE_PX.w, PLATE_PX.h, (g) => {
  const { w: W, h: H } = PLATE_PX;
  g.fillStyle = INK; rr(g, 0, 0, W, H, 40); g.fill();
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#ff4a48"); gr.addColorStop(1, "#c8141e");
  g.fillStyle = gr; rr(g, 16, 16, W - 32, H - 32, 30); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 8; rr(g, 36, 36, W - 72, H - 72, 20); g.stroke();
  word(g, "BUZZ!", W / 2, H / 2, 330, "#ffffff", { maxW: W - 150, stroke: 26 });
  screw(g, 22 + 14, H / 2, 10); screw(g, W - 36, H / 2, 10, 2);
}));
export const clockTex = () => clampT(ctex("bz_clock", 256, 256, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 127, 0, TAU); g.fill();
  g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(128, 128, 112, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, big = i % 3 === 0; g.lineWidth = big ? 9 : 5; g.beginPath(); g.moveTo(128 + Math.cos(a) * (big ? 78 : 88), 128 + Math.sin(a) * (big ? 78 : 88)); g.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill();
}));
export const noteTex = (col: string) => clampT(ctex(`bz_note_${col}`, 128, 128, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 128, 128); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(0, 0, 128, 22);
  g.strokeStyle = "rgba(36,23,38,0.35)"; g.lineWidth = 6; g.lineCap = "round"; for (const y of [52, 76, 100]) { g.beginPath(); g.moveTo(22, y); g.lineTo(y === 100 ? 70 : 106, y); g.stroke(); }
}));
export const biscuitTex = () => ctex("bz_biscuit", 128, 128, (g) => {
  g.fillStyle = "#d8a050"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#6a3a2a"; for (const [x, y] of [[40, 40], [86, 50], [60, 82], [30, 90], [96, 92]]) { g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
});
// ================================================================ THE STREET
export const timetableTex = () => clampT(ctex("bz_timetable", 300, 400, (g) => {
  g.fillStyle = INK; rr(g, 0, 0, 300, 400, 18); g.fill(); g.fillStyle = "#fffaf0"; rr(g, 10, 10, 280, 380, 12); g.fill();
  g.fillStyle = BZ_PAL.shelter; rr(g, 10, 10, 280, 70, 12); g.fill(); g.fillRect(10, 50, 280, 30);
  g.fillStyle = "#fffaf0"; rr(g, 120, 26, 60, 34, 8); g.fill(); g.fillStyle = BZ_PAL.shelter; g.fillRect(128, 32, 44, 12);
  g.fillStyle = "rgba(36,23,38,0.28)";
  for (let i = 0; i < 9; i++) { const y = 108 + i * 30; g.fillRect(30, y, 50, 12); g.fillRect(100, y, i % 3 === 2 ? 110 : 170, 12); }
}));
export const leafTex = () => clampT(ctex("bz_leaf", 128, 128, (g) => {
  g.translate(64, 64); g.rotate(-0.5);
  g.fillStyle = INK; g.beginPath(); g.moveTo(0, -56); g.bezierCurveTo(46, -30, 40, 30, 0, 54); g.bezierCurveTo(-40, 30, -46, -30, 0, -56); g.fill();
  g.fillStyle = "#e8a040"; g.beginPath(); g.moveTo(0, -48); g.bezierCurveTo(38, -26, 32, 26, 0, 46); g.bezierCurveTo(-32, 26, -38, -26, 0, -48); g.fill();
  g.strokeStyle = "#b8702a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 50); g.stroke();
}));
export const puddleTex = () => clampT(ctex("bz_puddle", 512, 256, (g) => {
  const gr = g.createRadialGradient(256, 128, 20, 256, 128, 250); gr.addColorStop(0, "rgba(200,225,255,0.55)"); gr.addColorStop(0.7, "rgba(170,200,240,0.45)"); gr.addColorStop(1, "rgba(170,200,240,0)");
  g.fillStyle = gr; g.beginPath(); g.ellipse(256, 128, 240, 110, 0, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,240,210,0.35)"; g.beginPath(); g.ellipse(200, 100, 90, 18, -0.1, 0, TAU); g.fill();
}));
