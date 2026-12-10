// OWNER: agent b (interior / props). "Muscle Rumble" Canvas2D paintings for the gag machines + props (cached by key via ctex; all static:
// the motion is geometry). Generic designs only, NO words except the exact story words ("20 / SEC", "HUM"). Text is drawn BIG.
//   braidTex      THE FIBRE ROPE skin: three twisted strands (pink-red, a glossy sheath highlight, dark grooves), tiles in u + v
//   paperTex      the seismograph paper: cream with a faint blue-grey grid (tiles along the drum)
//   meterFaceTex  THE VU METER face: cream, a fat green -> yellow -> red arc, tick marks, a drawn rumble squiggle (NO numbers / words)
//   eardrumTex    THE EARDRUM membrane: glossy pink-cream, soft concentric rings, the little centre dimple, a sheen
//   plaqueTex     "20 / SEC" (exact), bold ink on cream
//   rulerTex      THE HEARING RULER face: the green "you hear" zone + a drawn EAR (no words), the grey zone below, ticks, the dashed border
//   humTagTex     the orange arrow tag "HUM" (exact)
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { MR_PAL } from "./story";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const INK = MR_PAL.ink;
export const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', sans-serif";
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
/** bold centred text, squeezed horizontally to maxW (never cropped), ink stroke under the fill */
const word = (g: G, s: string, x: number, y: number, size: number, fill: string, maxW: number, stroke = 0, sc = INK) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  const m = g.measureText(s), tw = m.width, sx = tw > maxW ? maxW / tw : 1;
  const asc = m.actualBoundingBoxAscent || size * 0.72;
  g.translate(x, y + asc / 2); g.scale(sx, 1);
  if (stroke) { g.lineWidth = stroke / sx; g.strokeStyle = sc; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};

// ================================================================ THE ROPE
/** u = around the rope (1 turn), v = along (one braid pitch). Three strands twisting (diagonal bands). */
export const braidTex = () => ctex("mr_braid", 512, 512, (g) => {
  const W = 512, H = 512;
  g.fillStyle = MR_PAL.fibreDk; g.fillRect(0, 0, W, H);
  // 3 strands across one pitch: each strand a diagonal band (slope: one full turn per pitch / 1) drawn with a rounded shading profile
  for (let s = -1; s < 4; s++) {
    for (let i = 0; i < 40; i++) {
      const u = i / 39, wv = 0.86, off = (s / 3) * H, prof = Math.sin(u * Math.PI);
      const col = new THREE.Color(MR_PAL.fibreDk).lerp(new THREE.Color(MR_PAL.fibre), Math.min(1, prof * 1.5)).lerp(new THREE.Color(MR_PAL.fibreHi), Math.max(0, prof - 0.62) * 1.6);
      g.strokeStyle = `#${col.getHexString()}`; g.lineWidth = (H / 3) * wv / 39 + 1.2;
      const d = off + (u - 0.5) * (H / 3) * wv;
      g.beginPath(); g.moveTo(-8, d - (-8 / W) * H); g.lineTo(W + 8, d - ((W + 8) / W) * H); g.stroke();
      g.beginPath(); g.moveTo(-8, d + H - (-8 / W) * H); g.lineTo(W + 8, d + H - ((W + 8) / W) * H); g.stroke();
    }
  }
  // fine fibre hairlines along each strand (the "fibre" read), light + dark
  for (let k = 0; k < 140; k++) {
    const x0 = (k * 137.5) % W, y0 = (k * 61.3) % H, L = 40 + (k % 5) * 12;
    g.strokeStyle = k % 3 ? "rgba(255,190,190,0.28)" : "rgba(90,10,30,0.35)"; g.lineWidth = 2;
    for (const dy of [0, H, -H]) { g.beginPath(); g.moveTo(x0, y0 + dy); g.lineTo(x0 + L, y0 + dy - L); g.stroke(); }
  }
  // the glossy sheath stripe (a soft highlight band running ALONG the rope at u ~ 0.3 = the lit top side)
  const gr = g.createLinearGradient(0, 0, W, 0);
  gr.addColorStop(0.18, "rgba(255,240,240,0)"); gr.addColorStop(0.3, "rgba(255,240,240,0.34)"); gr.addColorStop(0.42, "rgba(255,240,240,0)");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
});

// ================================================================ THE SEISMOGRAPH PAPER
/** u = around the drum, v = along the drum (one tile = PAPER_TILE metres). Faint grid. */
export const PAPER_TILE = 0.1;
export const paperTex = () => ctex("mr_paper", 512, 512, (g) => {
  g.fillStyle = MR_PAL.paper; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(90,130,170,0.32)"; g.lineWidth = 3;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  g.strokeStyle = "rgba(90,130,170,0.5)"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(512, 0); g.stroke();
  g.strokeStyle = "rgba(90,130,170,0.22)"; g.lineWidth = 2;
  for (let i = 0; i < 32; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, 512); g.stroke(); }
  g.strokeStyle = "rgba(90,130,170,0.36)"; g.lineWidth = 3;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
});

// ================================================================ THE VU METER FACE
/** the face geometry in metres (shared with body_mrmeter): pivot below the face centre, arc radius, needle length */
export const VU = { w: 0.95, h: 0.62, pivotY: -0.33, arcR: 0.5, band: 0.07, needleL: 0.57, a0: -0.9, a1: 1.0 };
/** meter value (0..1.06) -> needle angle (radians from straight up, + = to the right) */
export const vuAng = (m: number) => -0.9 + 1.8 * m;
export const meterFaceTex = () => clampT(ctex("mr_vuface", 1460, 952, (g) => {
  const W = 1460, H = 952, s = W / VU.w, cx = W / 2, py = H / 2 - VU.pivotY * s;     // pivot in px (below the face)
  // cream face with a warm vignette (backlit)
  const bg = g.createRadialGradient(cx, H * 0.6, 60, cx, H * 0.6, W * 0.62);
  bg.addColorStop(0, "#fff9e6"); bg.addColorStop(0.75, MR_PAL.meterFace); bg.addColorStop(1, "#e8d2a4");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const arc = (a0: number, a1: number, r0: number, r1: number, col: string) => {
    // angles from straight up, clockwise positive -> canvas angle = -PI/2 + a
    g.beginPath(); g.arc(cx, py, r1 * s, -Math.PI / 2 + a0, -Math.PI / 2 + a1); g.arc(cx, py, r0 * s, -Math.PI / 2 + a1, -Math.PI / 2 + a0, true); g.closePath();
    g.fillStyle = col; g.fill();
  };
  const R0 = VU.arcR - VU.band / 2, R1 = VU.arcR + VU.band / 2;
  arc(vuAng(0) - 0.02, vuAng(1.06) + 0.02, R0 - 0.012, R1 + 0.012, INK);
  arc(vuAng(0), vuAng(0.6), R0, R1, MR_PAL.meterGreen);
  arc(vuAng(0.6), vuAng(0.8), R0, R1, MR_PAL.meterYellow);
  arc(vuAng(0.8), vuAng(1.06), R0, R1, MR_PAL.meterRed);
  // a soft highlight along the band
  arc(vuAng(0) + 0.01, vuAng(1.06) - 0.01, VU.arcR + 0.006, R1 - 0.008, "rgba(255,255,255,0.28)");
  // tick marks (outside the band): small every 0.05, big at 0 / 0.6 / 0.8 / 1.0
  g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i <= 21; i++) {
    const m = i * 0.05, big = i === 0 || i === 12 || i === 16 || i === 20, a = -Math.PI / 2 + vuAng(m);
    const ra = (R1 + 0.02) * s, rb = (R1 + (big ? 0.085 : 0.05)) * s;
    g.lineWidth = big ? 15 : 9;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * ra, py + Math.sin(a) * ra); g.lineTo(cx + Math.cos(a) * rb, py + Math.sin(a) * rb); g.stroke();
  }
  // a drawn rumble squiggle (the "sound" icon, no words) under the arc
  g.strokeStyle = MR_PAL.rumbleDk; g.lineWidth = 16; g.lineJoin = "round";
  for (let r = 0; r < 3; r++) {
    const y = H * 0.66 + r * 46, x0 = cx - 120 + r * 18, x1 = cx + 120 - r * 18;
    g.beginPath();
    for (let x = x0; x <= x1; x += 6) { const y2 = y + Math.sin((x - x0) * 0.09) * 10; if (x === x0) g.moveTo(x, y2); else g.lineTo(x, y2); }
    g.stroke();
  }
  // inner shadow round the edge (recessed in the bezel)
  const ish = (x0: number, y0: number, x1: number, y1: number) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, "rgba(80,50,20,0.35)"); gr.addColorStop(1, "rgba(80,50,20,0)"); return gr; };
  g.fillStyle = ish(0, 0, 0, 60); g.fillRect(0, 0, W, 60);
  g.fillStyle = ish(0, 0, 50, 0); g.fillRect(0, 0, 50, H);
  g.fillStyle = ish(W, 0, W - 50, 0); g.fillRect(W - 50, 0, 50, H);
}));

// ================================================================ THE EARDRUM
export const eardrumTex = () => clampT(ctex("mr_eardrum", 512, 512, (g) => {
  const c = 256;
  const bg = g.createRadialGradient(c - 40, c - 50, 10, c, c, 256);
  bg.addColorStop(0, "#fff4ec"); bg.addColorStop(0.45, MR_PAL.eardrum); bg.addColorStop(0.9, "#f4b4a4"); bg.addColorStop(1, "#e89888");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(200,110,100,0.32)"; g.lineWidth = 5;
  for (let r = 50; r < 256; r += 44) { g.beginPath(); g.arc(c, c, r, 0, TAU); g.stroke(); }
  g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 4;
  for (let r = 72; r < 256; r += 44) { g.beginPath(); g.arc(c, c, r, 3.6, 5.2); g.stroke(); }
  // the little centre dimple
  const d = g.createRadialGradient(c, c, 0, c, c, 34); d.addColorStop(0, "rgba(190,90,90,0.55)"); d.addColorStop(1, "rgba(190,90,90,0)");
  g.fillStyle = d; g.beginPath(); g.arc(c, c, 34, 0, TAU); g.fill();
}));

// ================================================================ THE PLAQUE "20 / SEC"
export const PLAQUE_PX = { w: 1280, h: 503 };
export const plaqueTex = () => clampT(ctex("mr_plaque20", PLAQUE_PX.w, PLAQUE_PX.h, (g) => {
  const W = PLAQUE_PX.w, H = PLAQUE_PX.h;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#fffaf0"); bg.addColorStop(1, MR_PAL.plaque);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // inner engraved border
  g.strokeStyle = "#c89a48"; g.lineWidth = 12; rr(g, 26, 26, W - 52, H - 52, 30); g.stroke();
  // "20 / SEC": "20" in rumble orange, the rest ink (one string so it's spelled exactly; drawn in 3 parts, measured as one line)
  g.save(); g.font = `900 300px ${FONT}`;
  const parts: [string, string][] = [["20", MR_PAL.rumble], [" / ", INK], ["SEC", INK]];
  const widths = parts.map(([s]) => g.measureText(s).width), tot = widths.reduce((a, b) => a + b, 0), maxW = W - 150, sx = Math.min(1, maxW / tot);
  const asc = g.measureText("20 / SEC").actualBoundingBoxAscent || 216;
  g.translate(W / 2, H / 2 + asc / 2 + 4); g.scale(sx, 1); g.textBaseline = "alphabetic"; g.textAlign = "left"; g.lineJoin = "round";
  let x = -tot / 2;
  parts.forEach(([s, col], i) => {
    if (col !== INK) { g.lineWidth = 26 / sx; g.strokeStyle = INK; g.strokeText(s, x, 0); }
    g.fillStyle = col; g.fillText(s, x, 0); x += widths[i];
  });
  g.restore();
}));

// ================================================================ THE HEARING RULER
/** px per metre of the ruler face; the face covers [y0f, y1f] world-local (metres) */
export const RULER_PX = { w: 340, h: 2048 };
export const rulerTex = (y0f: number, y1f: number, hear: number) => clampT(ctex("mr_ruler", RULER_PX.w, RULER_PX.h, (g) => {
  const W = RULER_PX.w, H = RULER_PX.h, py = (y: number) => H - ((y - y0f) / (y1f - y0f)) * H, yb = py(hear);
  // the grey "too low" zone (a soft diagonal hatch)
  g.fillStyle = MR_PAL.lowZone; g.fillRect(0, yb, W, H - yb);
  g.save(); g.beginPath(); g.rect(0, yb, W, H - yb); g.clip(); g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 14;
  for (let k = -W; k < H; k += 48) { g.beginPath(); g.moveTo(0, yb + k); g.lineTo(W, yb + k - W); g.stroke(); }
  g.restore();
  // the green "you hear" zone (a bright gradient)
  const gz = g.createLinearGradient(0, 0, 0, yb); gz.addColorStop(0, "#7cf09a"); gz.addColorStop(1, MR_PAL.hearZone);
  g.fillStyle = gz; g.fillRect(0, 0, W, yb);
  // sound arcs + THE EAR icon in the green zone (drawn, no words)
  const ex = W / 2 + 6, ey = yb * 0.56, S = W * 0.0056;
  g.save(); g.translate(ex, ey); g.scale(S, S);
  g.lineJoin = "round"; g.lineCap = "round";
  const ear = new Path2D("M 18 -64 C -22 -66 -48 -36 -46 0 C -44 26 -30 38 -22 52 C -14 66 -10 80 8 82 C 26 84 34 66 30 52 C 27 40 40 30 46 12 C 54 -12 52 -62 18 -64 Z");
  g.fillStyle = MR_PAL.skin; g.fill(ear); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(ear);
  g.beginPath(); g.moveTo(-24, -6); g.bezierCurveTo(-26, -40, 22, -48, 30, -16); g.bezierCurveTo(34, 0, 18, 10, 10, 18); g.bezierCurveTo(2, 26, 6, 40, 12, 44);
  g.lineWidth = 8; g.stroke();
  g.beginPath(); g.moveTo(-6, 8); g.bezierCurveTo(-4, -10, 12, -16, 16, -6); g.stroke();
  g.restore();
  g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 9; g.lineCap = "round";
  for (let k = 0; k < 3; k++) { const r = 70 + k * 46; g.beginPath(); g.arc(ex, ey - 20, r + 60, -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.42); g.stroke(); }
  // tick marks both edges every 0.1 m (big every 0.5)
  g.strokeStyle = INK; g.lineCap = "butt";
  for (let i = Math.ceil(y0f * 10); i <= Math.floor(y1f * 10); i++) {
    const y = py(i / 10), big = i % 5 === 0; g.lineWidth = big ? 10 : 6; const L = big ? 64 : 36;
    g.beginPath(); g.moveTo(0, y); g.lineTo(L, y); g.moveTo(W, y); g.lineTo(W - L, y); g.stroke();
  }
  // the bold dashed border between the zones
  g.setLineDash([34, 20]); g.lineWidth = 14; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, yb); g.lineTo(W, yb); g.stroke(); g.setLineDash([]);
  // inner edge line
  g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10);
}));

/** THE "HUM" TAG: an orange pennant pointing RIGHT (at the ruler), text "HUM" exact. px aspect = TAG.w / TAG.h */
export const TAG = { w: 0.8, h: 0.42, tip: 0.16 };
export const humTagTex = () => clampT(ctex("mr_humtag2", 1120, 588, (g) => {
  const W = 1120, H = 588, s = W / TAG.w, tip = TAG.tip * s, m = 16;
  const p = new Path2D(); p.moveTo(m + 40, m); p.lineTo(W - tip, m); p.lineTo(W - m, H / 2); p.lineTo(W - tip, H - m); p.lineTo(m + 40, H - m);
  p.quadraticCurveTo(m, H - m, m, H - m - 40); p.lineTo(m, m + 40); p.quadraticCurveTo(m, m, m + 40, m); p.closePath();
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, MR_PAL.rumbleHi); gr.addColorStop(0.35, MR_PAL.rumble); gr.addColorStop(1, "#e8601a");
  g.fillStyle = gr; g.fill(p); g.lineJoin = "round"; g.lineWidth = 22; g.strokeStyle = INK; g.stroke(p);
  word(g, "HUM", (W - tip) / 2 + 10, H / 2, 420, "#fff8ec", W - tip - 90, 32);
}));
