// OWNER: agent b (interior). The painted Canvas2D pictures of THE MACHINES (static ones cached by key via ctex; the live ones are
// draw functions for a Dyn that redraws only when its content key changes). Generic designs only: no brands, no logos.
//   hazardTex        yellow / black diagonal hazard stripes (the RUN! plinth, the switch post foot)
//   runPlateTex      the big red "RUN!" plate (white letters, ink stroke, rivets)
//   liveBarTex       the monitor's bottom bezel plate: a red dot + "LIVE"
//   drawLive         THE LIVE MONITOR picture: the spotlit stage from the wings + rows of audience silhouettes with dozens of staring
//                    white EYES (groups blink on frame pairs: a mask of closed groups)
//   alarmSignTex     the red enamel "STRESS / ALARM" sign (two lines, a little bell each side)
//   switchFaceTex    the light switch's face plate: a vertical slot, a SUN icon at the top, a MOON icon at the bottom (no words)
//   grateTex / grateGlowTex  the manhole's cast-iron top + its slot mask (the slots glow cyan from below)
//   drawCounter      THE MESSAGE COUNTER: an up arrow + the up count (warm yellow), a down arrow + the down count (grey), odometer roll
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { BF_PAL } from "./story";
import { drawButterfly } from "./fx_port";

export const INK = "#241726";
export const FONT = "'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
export const vgrad = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** bold text fitted to maxW, with an optional ink stroke under the fill */
export const word = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; w?: number; align?: CanvasTextAlign } = {}) => {
  g.save(); g.font = `${o.w ?? 900} ${size}px ${FONT}`; g.textAlign = o.align ?? "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  g.translate(x, y); g.scale(sx, 1);
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
export const rivet = (g: G, x: number, y: number, r: number) => {
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(x + r * 0.2, y + r * 0.25, r, 0, TAU); g.fill();
  g.fillStyle = "#e8e4ea"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, TAU); g.fill();
};

// ================================================================ hazard stripes
export const hazardTex = () => ctex("bfb_hazard", 512, 512, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#1d1a20";
  for (let k = -5; k < 6; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 64, 0); g.lineTo(k * 128 + 64 + 512, 512); g.lineTo(k * 128 + 512, 512); g.closePath(); g.fill(); }
});

// ================================================================ THE RUN! PLATE (1024 x 472 = 1.0 x 0.46 m)
export const RUNPLATE = { w: 1.0, h: 0.46 };
export const runPlateTex = () => clampT(ctex("bfb_runplate", 1024, 472, (g) => {
  const W = 1024, H = 472;
  g.clearRect(0, 0, W, H);
  rr(g, 4, 4, W - 8, H - 8, 46); g.fillStyle = INK; g.fill();
  rr(g, 16, 16, W - 32, H - 32, 38); g.fillStyle = "#ffffff"; g.fill();
  rr(g, 30, 30, W - 60, H - 60, 30); g.fillStyle = vgrad(g, 30, H - 30, ["#ff4a3e", "#e0242a", "#b8141e"]); g.fill();
  // a soft enamel sheen
  g.save(); rr(g, 30, 30, W - 60, H - 60, 30); g.clip();
  g.fillStyle = "rgba(255,255,255,0.16)"; g.beginPath(); g.ellipse(300, 60, 420, 80, -0.08, 0, TAU); g.fill(); g.restore();
  word(g, "RUN!", W / 2 + 6, H / 2 + 14, 360, "#ffffff", { stroke: 34, maxW: W - 150 });
  for (const [x, y] of [[62, 62], [W - 62, 62], [62, H - 62], [W - 62, H - 62]]) rivet(g, x, y, 13);
}));

// ================================================================ THE LIVE MONITOR
export const LIVEW = 1024, LIVEH = 660;
export const liveBarTex = () => clampT(ctex("bfb_livebar", 512, 192, (g) => {
  rr(g, 0, 0, 512, 192, 36); g.fillStyle = "#1c1820"; g.fill();
  rr(g, 10, 10, 492, 172, 28); g.strokeStyle = "#3a3440"; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(112, 98, 44, 0, TAU); g.fill(); g.strokeStyle = "#ffd0c8"; g.lineWidth = 6; g.stroke();
  word(g, "LIVE", 300, 104, 132, "#ff3a32", { maxW: 290 });
}));
/** the audience: rows of seats with heads; eyes per head; group = which blink group a head belongs to (NG groups) */
export const LIVE_NG = 6;
type Head = { x: number; y: number; r: number; g: number; tilt: number; col: string };
let HEADS: Head[] | null = null;
const heads = () => {
  if (HEADS) return HEADS;
  const H: Head[] = [];
  const rows = [{ y: 258, r: 30, n: 13 }, { y: 312, r: 37, n: 11 }, { y: 378, r: 46, n: 9 }, { y: 462, r: 60, n: 7 }];
  let k = 0;
  rows.forEach((R, ri) => {
    for (let i = 0; i < R.n; i++) {
      const s = Math.sin(k * 12.9898 + 4.1) * 43758.5453, u = s - Math.floor(s);
      const x = (LIVEW / R.n) * (i + 0.5) + (ri % 2 ? 18 : -14) + (u - 0.5) * 18;
      H.push({ x, y: R.y + (u - 0.5) * 8, r: R.r * (0.92 + 0.16 * u), g: (k * 5 + ri) % LIVE_NG, tilt: (u - 0.5) * 0.25, col: ["#2a2440", "#2e2848", "#262038", "#322a4a"][k % 4] });
      k++;
    }
  });
  return (HEADS = H);
};
/** the monitor picture: shut = per blink group 0 (open) / 1 (shut); pulse 0..1 the spotlight's soft breathing */
export const drawLive = (g: G, shut: number[], pulse: number) => {
  const W = LIVEW, H = LIVEH;
  // the dark auditorium + a warm haze band of spill at the stage edge
  g.fillStyle = vgrad(g, 0, H, ["#0e0c1a", "#171328", "#1e1830", "#2a1e2a"]); g.fillRect(0, 0, W, H);
  const hz = g.createRadialGradient(W * 0.5, H * 0.86, 30, W * 0.5, H * 0.8, W * 0.62);
  hz.addColorStop(0, `rgba(255,196,120,${0.42 + 0.06 * pulse})`); hz.addColorStop(0.5, "rgba(255,150,90,0.12)"); hz.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = hz; g.fillRect(0, 0, W, H);
  // the balcony rail far back + a little exit-glow box (no words)
  g.fillStyle = "#231d34"; g.fillRect(0, 190, W, 26); g.fillStyle = "#3a3050"; g.fillRect(0, 186, W, 6);
  g.fillStyle = "#2f8a4a"; rr(g, 880, 120, 70, 34, 6); g.fill(); g.fillStyle = "rgba(90,255,140,0.18)"; g.beginPath(); g.ellipse(915, 137, 70, 40, 0, 0, TAU); g.fill();
  // the heads (back rows first), each with two big white staring eyes
  for (const h of heads()) {
    // the seat back under the head
    g.fillStyle = "#3a1c26"; rr(g, h.x - h.r * 1.15, h.y + h.r * 0.75, h.r * 2.3, h.r * 1.2, h.r * 0.35); g.fill();
    g.fillStyle = "#5a2a34"; g.fillRect(h.x - h.r * 1.15, h.y + h.r * 0.75, h.r * 2.3, h.r * 0.16);
    // shoulders + head (a bean silhouette with a warm rim from the stage)
    g.fillStyle = h.col; g.beginPath(); g.ellipse(h.x, h.y + h.r * 1.05, h.r * 1.05, h.r * 0.62, 0, Math.PI, TAU); g.fill();
    g.save(); g.translate(h.x, h.y); g.rotate(h.tilt);
    g.fillStyle = h.col; g.beginPath(); g.ellipse(0, 0, h.r * 0.82, h.r, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(255,180,110,0.55)"; g.lineWidth = Math.max(2, h.r * 0.1); g.beginPath(); g.ellipse(0, 0, h.r * 0.82, h.r, 0, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
    const er = h.r * 0.27, ey = -h.r * 0.12;
    for (const sd of [-1, 1]) {
      const ex = sd * h.r * 0.33;
      if (shut[h.g]) {
        g.strokeStyle = "#f4f0ff"; g.lineWidth = Math.max(2, er * 0.32); g.lineCap = "round";
        g.beginPath(); g.moveTo(ex - er * 0.85, ey + er * 0.1); g.quadraticCurveTo(ex, ey + er * 0.55, ex + er * 0.85, ey + er * 0.1); g.stroke();
      } else {
        g.fillStyle = "#fbf8ff"; g.beginPath(); g.ellipse(ex, ey, er, er * 1.18, 0, 0, TAU); g.fill();
        g.fillStyle = "#120c18"; g.beginPath(); g.arc(ex + sd * -er * 0.08, ey + er * 0.08, er * 0.55, 0, TAU); g.fill();
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - er * 0.2, ey - er * 0.18, er * 0.18, 0, TAU); g.fill();
      }
    }
    g.restore();
  }
  // the stage lip (foreground boards, seen from the wings) + the SPOTLIGHT pool + the empty mic stand waiting in it
  g.fillStyle = vgrad(g, 520, H, ["#5a3424", "#7a4a30", "#4a2a1c"]);
  g.beginPath(); g.moveTo(0, 548); g.lineTo(W, 528); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
  g.strokeStyle = "rgba(30,14,10,0.55)"; g.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const y = 552 + i * 14; g.beginPath(); g.moveTo(0, y + 2); g.lineTo(W, y - 18 + i * 2); g.stroke(); }
  const sp = g.createRadialGradient(W * 0.52, 596, 10, W * 0.52, 596, 250);
  sp.addColorStop(0, `rgba(255,244,210,${0.95})`); sp.addColorStop(0.55, "rgba(255,220,150,0.75)"); sp.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = sp; g.beginPath(); g.ellipse(W * 0.52, 596, 260, 62, 0, 0, TAU); g.fill();
  // the beam from above
  const bm = g.createLinearGradient(0, 0, 0, 600); bm.addColorStop(0, "rgba(255,240,200,0)"); bm.addColorStop(1, `rgba(255,236,190,${0.2 + 0.05 * pulse})`);
  g.fillStyle = bm; g.beginPath(); g.moveTo(W * 0.48, 0); g.lineTo(W * 0.56, 0); g.lineTo(W * 0.52 + 250, 596); g.lineTo(W * 0.52 - 250, 596); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = "round";
  g.beginPath(); g.moveTo(W * 0.52, 600); g.lineTo(W * 0.52, 470); g.stroke();
  g.beginPath(); g.moveTo(W * 0.52 - 40, 604); g.lineTo(W * 0.52 + 40, 604); g.stroke();
  g.fillStyle = "#2a2630"; g.beginPath(); g.ellipse(W * 0.52, 458, 14, 22, 0, 0, TAU); g.fill();
};

// ================================================================ THE STRESS ALARM SIGN (1024 x 480 = 1.5 x 0.7 m)
export const ALARMSIGN = { w: 1.5, h: 0.7 };
const bellIcon = (g: G, x: number, y: number, s: number, rot: number) => {
  g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = "round";
  g.beginPath(); g.moveTo(-s * 0.1, -s * 0.62); g.quadraticCurveTo(-s * 0.48, -s * 0.55, -s * 0.5, s * 0.1); g.lineTo(-s * 0.66, s * 0.36); g.lineTo(s * 0.66, s * 0.36);
  g.lineTo(s * 0.5, s * 0.1); g.quadraticCurveTo(s * 0.48, -s * 0.55, s * 0.1, -s * 0.62); g.closePath();
  g.fillStyle = "#ffd25a"; g.fill(); g.strokeStyle = INK; g.lineWidth = s * 0.1; g.stroke();
  g.fillStyle = "#ffd25a"; g.beginPath(); g.arc(0, s * 0.5, s * 0.13, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.arc(0, -s * 0.68, s * 0.1, 0, TAU); g.fill(); g.stroke();
  g.strokeStyle = "#ffffff"; g.lineWidth = s * 0.08; g.lineCap = "round";
  for (const sd of [-1, 1]) for (const k of [0, 1]) { g.beginPath(); g.arc(0, -s * 0.05, s * (0.82 + k * 0.22), sd > 0 ? -0.55 : Math.PI - 0.25, sd > 0 ? 0.25 : Math.PI + 0.55); g.stroke(); }
  g.restore();
};
export const alarmSignTex = () => clampT(ctex("bfb_alarmsign", 1024, 480, (g) => {
  const W = 1024, H = 480;
  rr(g, 4, 4, W - 8, H - 8, 40); g.fillStyle = INK; g.fill();
  rr(g, 16, 16, W - 32, H - 32, 32); g.fillStyle = "#fff6e8"; g.fill();
  rr(g, 30, 30, W - 60, H - 60, 26); g.fillStyle = vgrad(g, 30, H - 30, ["#f23a34", "#e0242a", "#b0141c"]); g.fill();
  g.save(); rr(g, 30, 30, W - 60, H - 60, 26); g.clip(); g.fillStyle = "rgba(255,255,255,0.14)"; g.beginPath(); g.ellipse(360, 40, 460, 70, -0.05, 0, TAU); g.fill(); g.restore();
  word(g, "STRESS", W / 2, 150, 196, "#ffffff", { stroke: 22, maxW: 700 });
  word(g, "ALARM", W / 2, 340, 196, "#ffffff", { stroke: 22, maxW: 640 });
  bellIcon(g, 110, 250, 92, -0.25); bellIcon(g, W - 110, 250, 92, 0.25);
  for (const [x, y] of [[54, 54], [W - 54, 54], [54, H - 54], [W - 54, H - 54]]) rivet(g, x, y, 11);
}));

// ================================================================ THE LIGHT SWITCH face (512 x 704 = 0.5 x 0.69 m)
export const SWITCHFACE = { w: 0.46, h: 0.64 };
export const switchFaceTex = () => clampT(ctex("bfb_switchface", 512, 712, (g) => {
  const W = 512, H = 712;
  rr(g, 0, 0, W, H, 54); g.fillStyle = vgrad(g, 0, H, ["#f4ead8", "#e4d6bc"]); g.fill();
  rr(g, 14, 14, W - 28, H - 28, 44); g.strokeStyle = "#b8a684"; g.lineWidth = 8; g.stroke();
  // the slot track (the handle swings in it)
  rr(g, W / 2 - 34, 150, 68, H - 300, 34); g.fillStyle = "#2a2430"; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  // the SUN (top)
  const sx = W / 2, sy = 88;
  g.strokeStyle = "#f0a020"; g.lineWidth = 12; g.lineCap = "round";
  for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU; g.beginPath(); g.moveTo(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44); g.lineTo(sx + Math.cos(a) * 62, sy + Math.sin(a) * 62); g.stroke(); }
  g.fillStyle = "#ffcf3a"; g.beginPath(); g.arc(sx, sy, 34, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  // the MOON (bottom)
  const my = H - 86;
  g.fillStyle = "#3a5a9a"; g.beginPath(); g.arc(sx, my, 50, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#e8eeff"; g.beginPath(); g.arc(sx - 6, my, 34, 0, TAU); g.fill();
  g.fillStyle = "#3a5a9a"; g.beginPath(); g.arc(sx + 10, my - 10, 30, 0, TAU); g.fill();
  g.fillStyle = "#ffffff"; for (const [x, y, r] of [[sx + 30, my + 22, 4], [sx + 22, my - 30, 3]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (const [x, y] of [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]]) rivet(g, x, y, 10);
}));

// ================================================================ THE MANHOLE (1024 x 1024): iron top + the slot glow mask
const grateSlots = (g: G, S: number, fill: string) => {
  const c = S / 2; g.fillStyle = fill;
  // three rings of curved slots + a cross of straight ones in the middle
  for (const [r0, r1, n] of [[0.62, 0.78, 14], [0.42, 0.56, 10], [0.24, 0.36, 7]] as [number, number, number][]) {
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * TAU + 0.12, a1 = ((k + 1) / n) * TAU - 0.12;
      g.beginPath(); g.arc(c, c, r1 * c, a0, a1); g.arc(c, c, r0 * c, a1, a0, true); g.closePath(); g.fill();
    }
  }
  for (let k = 0; k < 4; k++) { g.save(); g.translate(c, c); g.rotate((k / 4) * TAU + Math.PI / 4); rr(g, 0.04 * c, -0.035 * c, 0.15 * c, 0.07 * c, 0.03 * c); g.fill(); g.restore(); }
};
export const grateTex = () => clampT(ctex("bfb_grate", 1024, 1024, (g) => {
  const S = 1024, c = S / 2;
  g.clearRect(0, 0, S, S);
  g.fillStyle = "#4a4450"; g.beginPath(); g.arc(c, c, c, 0, TAU); g.fill();
  const rg = g.createRadialGradient(c * 0.8, c * 0.7, 40, c, c, c); rg.addColorStop(0, "#6a6270"); rg.addColorStop(1, "#3a343e");
  g.fillStyle = rg; g.beginPath(); g.arc(c, c, c * 0.96, 0, TAU); g.fill();
  // a raised diamond tread between the slots
  g.save(); g.beginPath(); g.arc(c, c, c * 0.95, 0, TAU); g.clip();
  g.strokeStyle = "rgba(140,132,150,0.45)"; g.lineWidth = 6;
  for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(c + k * 48 - 600, 0); g.lineTo(c + k * 48 + 600, S); g.stroke(); g.beginPath(); g.moveTo(c + k * 48 + 600, 0); g.lineTo(c + k * 48 - 600, S); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(c, c, c * 0.95, 0, TAU); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.arc(c, c, c * 0.84, 0, TAU); g.stroke();
  grateSlots(g, S, "#0e0a12");
  // a tiny raised butterfly emblem in the centre (no words)
  drawButterfly(g, c, c, 120, 0, 1, 0);
  g.fillStyle = "rgba(60,54,66,0.55)"; g.beginPath(); g.arc(c, c, 86, 0, TAU); g.fill();
}));
export const grateGlowTex = () => clampT(ctex("bfb_grateglow", 512, 512, (g) => {
  g.fillStyle = "#000000"; g.fillRect(0, 0, 512, 512);
  g.filter = "blur(3px)"; grateSlots(g, 512, "#ffffff"); g.filter = "none"; grateSlots(g, 512, "#ffffff");
}));

// ================================================================ THE MESSAGE COUNTER (1024 x 896 = 1.5 x 1.31 m)
export const CNTW = 1024, CNTH = 896;
export const COUNTERFACE = { w: 1.5, h: 1.3125 };
const arrow = (g: G, x: number, y: number, s: number, up: boolean, fill: string) => {
  g.save(); g.translate(x, y); if (!up) g.scale(1, -1);
  g.beginPath(); g.moveTo(0, -s * 0.62); g.lineTo(s * 0.5, -s * 0.04); g.lineTo(s * 0.2, -s * 0.04); g.lineTo(s * 0.2, s * 0.6); g.lineTo(-s * 0.2, s * 0.6); g.lineTo(-s * 0.2, -s * 0.04); g.lineTo(-s * 0.5, -s * 0.04); g.closePath();
  g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = s * 0.07; g.lineJoin = "round"; g.stroke();
  g.restore();
};
/** one odometer digit cell at (x, y) (centre), height h: v = the continuous digit position (0..10, wraps), speed = digits/frame (blur) */
const odo = (g: G, x: number, y: number, w: number, h: number, v: number, col: string, speed: number) => {
  g.save(); rr(g, x - w / 2, y - h / 2, w, h, w * 0.14); g.fillStyle = "#120e16"; g.fill(); g.clip();
  g.font = `900 ${Math.round(h * 0.92)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  const base = Math.floor(v), fr = v - base, pitch = h * 1.02, taps = speed > 0.35 ? 5 : 1;
  for (let tp = 0; tp < taps; tp++) {
    const off = taps > 1 ? (tp / (taps - 1) - 0.5) * Math.min(0.9, speed) : 0;
    g.globalAlpha = taps > 1 ? 0.34 : 1;
    for (let d = -1; d <= 1; d++) {
      const n = (((base + d) % 10) + 10) % 10, yy = y + h * 0.04 + (fr + off - d) * pitch;
      g.fillStyle = col; g.fillText(String(n), x, yy);
    }
  }
  g.globalAlpha = 1;
  // the drum shading (top + bottom darken) + a glass glint
  const sh = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); sh.addColorStop(0, "rgba(0,0,0,0.6)"); sh.addColorStop(0.22, "rgba(0,0,0,0)"); sh.addColorStop(0.78, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = sh; g.fillRect(x - w / 2, y - h / 2, w, h);
  g.restore();
  rr(g, x - w / 2, y - h / 2, w, h, w * 0.14); g.strokeStyle = "#5a5260"; g.lineWidth = 8; g.stroke();
};
/** the two-digit odometer value v (0..99, continuous) as two cells: the units roll with v, the tens roll only while the units pass 9 -> 0 */
const odo2 = (g: G, cx: number, cy: number, w: number, h: number, v: number, col: string, speed: number) => {
  const units = v % 10, tens = Math.floor(v / 10) + Math.max(0, units - 9);
  odo(g, cx - w * 0.53, cy, w, h, tens, col, 0);
  odo(g, cx + w * 0.53, cy, w, h, units, col, speed);
};
/** the counter face: up / down = continuous counts; su / sd = their speeds (counts per frame) */
export const drawCounter = (g: G, up: number, down: number, su: number, sd: number) => {
  const W = CNTW, H = CNTH;
  rr(g, 0, 0, W, H, 70); g.fillStyle = INK; g.fill();
  rr(g, 14, 14, W - 28, H - 28, 60); g.fillStyle = vgrad(g, 0, H, ["#2a2e4a", "#1c1f36"]); g.fill();
  // little marquee bulbs round the edge (static, warm)
  for (let k = 0; k < 26; k++) {
    const u = k / 26, per = 2 * (W - 120) + 2 * (H - 120), d = u * per;
    let x = 60, y = 60;
    if (d < W - 120) { x = 60 + d; y = 40; } else if (d < W - 120 + H - 120) { x = W - 40; y = 60 + d - (W - 120); } else if (d < 2 * (W - 120) + H - 120) { x = W - 60 - (d - (W - 120 + H - 120)); y = H - 40; } else { x = 40; y = H - 60 - (d - (2 * (W - 120) + H - 120)); }
    g.fillStyle = "rgba(255,210,120,0.35)"; g.beginPath(); g.arc(x, y, 15, 0, TAU); g.fill();
    g.fillStyle = "#ffe6a8"; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill();
  }
  // the two rows: [arrow] [tens][units]
  // QA-B B#10: bigger digit drums (the digits >= 6 % of the frame in C10cable / C10brain)
  const rows = [{ y: 252, v: up, s: su, col: "#ffd84a", ar: "#ffcc1e", upA: true }, { y: 646, v: down, s: sd, col: "#e2e6ee", ar: "#b4bac8", upA: false }];
  for (const R of rows) {
    rr(g, 60, R.y - 186, W - 120, 372, 40); g.fillStyle = "rgba(10,8,20,0.55)"; g.fill();
    arrow(g, 205, R.y, 270, R.upA, R.ar);
    odo2(g, 650, R.y, 270, 356, R.v, R.col, R.s);
  }
  g.fillStyle = "#3a3e5a"; g.fillRect(70, 448, W - 140, 8);
};
void BF_PAL;
