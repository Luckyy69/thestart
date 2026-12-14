// OWNER: agent a (sets). "Phantom Buzz" hand-painted canvas textures (all WORDLESS, no logos, no brands; calm at phone size, ink-friendly):
//   THE BUS STOP   terrace facades (brick / plaster, sash windows, painted SHOPFRONTS with warm interiors + a round ICON badge: a cup, a loaf,
//                  a flower pot, a fish: no words) + their LIT-WINDOW masks (emissive at dusk), striped awnings + scalloped valances, the
//                  asphalt, the bus flag (a plain white bus silhouette), THE CLOUD (a big cartoon cumulus + its gold lining).
//   THE CONTROL ROOM  teal quilted panels, the street view out of the eye windows (soft focus), the pinboard of blank cards, filing drawers.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, rrect } from "./sets_kit";

const TAU = Math.PI * 2, INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };

// ======================================================================== THE STREET FACADES
export type Win = { x: number; y: number; w: number; h: number; lit?: boolean };
export type Shop = { x0: number; x1: number; fascia: string; icon: "cup" | "loaf" | "pot" | "fish" | "scissors" | "cake"; door: "L" | "R"; interior: string };
export type FacDef = {
  wall: string; trim: string; glass: string; wins: Win[]; brick?: boolean; shop?: Shop; door?: { x: number; w: number; h: number; col: string };
  plinth?: string; band?: number; lintel?: string;
};
/** a small round cartoon icon (no words) centred (x, y) radius r */
export const drawIcon = (g: G, kind: Shop["icon"], x: number, y: number, r: number) => {
  g.save(); g.translate(x, y); g.lineJoin = "round"; g.lineCap = "round";
  g.fillStyle = "#fff6e4"; ell(g, 0, 0, r, r); g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.12; g.stroke();
  const s = r / 50, lw = 6 * s;
  g.lineWidth = lw; g.strokeStyle = INK;
  if (kind === "cup") {
    g.fillStyle = "#e0603a"; g.beginPath(); g.moveTo(-24 * s, -10 * s); g.lineTo(20 * s, -10 * s); g.lineTo(14 * s, 22 * s); g.lineTo(-18 * s, 22 * s); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.arc(22 * s, 2 * s, 9 * s, -1.3, 1.3); g.stroke();
    g.strokeStyle = "#a08070"; for (const k of [-10, 2]) { g.beginPath(); g.moveTo(k * s, -18 * s); g.quadraticCurveTo((k + 6) * s, -26 * s, k * s, -34 * s); g.stroke(); }
  } else if (kind === "loaf") {
    g.fillStyle = "#e8a050"; g.beginPath(); g.moveTo(-30 * s, 18 * s); g.lineTo(-30 * s, -2 * s); g.bezierCurveTo(-30 * s, -26 * s, 30 * s, -26 * s, 30 * s, -2 * s); g.lineTo(30 * s, 18 * s); g.closePath(); g.fill(); g.stroke();
    for (const k of [-14, 0, 14]) { g.beginPath(); g.moveTo((k - 5) * s, -10 * s); g.lineTo((k + 5) * s, 4 * s); g.stroke(); }
  } else if (kind === "pot") {
    g.fillStyle = "#c8603a"; g.beginPath(); g.moveTo(-18 * s, 4 * s); g.lineTo(18 * s, 4 * s); g.lineTo(13 * s, 28 * s); g.lineTo(-13 * s, 28 * s); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#5ab03a"; for (const [a, b] of [[-14, -14], [0, -24], [14, -14]]) { ell(g, a * s, b * s, 10 * s, 10 * s); g.fill(); g.stroke(); }
    g.fillStyle = "#ff6a9a"; ell(g, 0, -24 * s, 4 * s, 4 * s); g.fill();
  } else if (kind === "fish") {
    g.fillStyle = "#4aa8d8"; g.beginPath(); g.ellipse(-4 * s, 0, 22 * s, 13 * s, 0, 0, TAU); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(16 * s, 0); g.lineTo(32 * s, -12 * s); g.lineTo(32 * s, 12 * s); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = INK; ell(g, -14 * s, -3 * s, 3 * s, 3 * s); g.fill();
  } else if (kind === "scissors") {
    g.fillStyle = "#e0303a"; for (const sx of [-1, 1]) { ell(g, sx * 11 * s, 18 * s, 8 * s, 8 * s); g.fill(); g.stroke(); }
    g.strokeStyle = "#5a6070"; g.lineWidth = lw * 1.2; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 8 * s, 10 * s); g.lineTo(-sx * 10 * s, -26 * s); g.stroke(); }
  } else {
    g.fillStyle = "#ffb0c8"; g.fillRect(-24 * s, -4 * s, 48 * s, 26 * s); g.strokeRect(-24 * s, -4 * s, 48 * s, 26 * s);
    g.fillStyle = "#fff6e4"; g.beginPath(); g.moveTo(-24 * s, -4 * s); for (let k = 0; k <= 6; k++) g.lineTo((-24 + k * 8) * s, (k % 2 ? 4 : -4) * s); g.lineTo(24 * s, -4 * s); g.fill();
    g.fillStyle = "#e0303a"; ell(g, 0, -14 * s, 6 * s, 6 * s); g.fill(); g.stroke();
  }
  g.restore();
};
/** a facade Wm x Hm metres at PX px / m (u from the facade's left edge as seen from the street): wall (plaster blotches or BRICK), sash
 *  windows (white trim, lintel, sill, a curtain, a glint), a painted SHOPFRONT on the ground floor (fascia + a round icon badge, two big
 *  display panes with a warm interior + shelves, a glazed door), or a street door. */
export const facadeTex = (key: string, Wm: number, Hm: number, o: FacDef, PX = 100) => ctex("bzFac" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g, r) => {
  const W = Wm * PX, H = Hm * PX, X = (x: number) => x * PX, Y = (y: number) => H - y * PX;
  g.fillStyle = o.wall; g.fillRect(0, 0, W, H);
  if (o.brick) {
    const bh = X(0.075), bw = X(0.23), base = new THREE.Color(o.wall);
    for (let row = 0, y = H; y > 0; row++, y -= bh) {
      for (let x = row % 2 ? -bw / 2 : 0; x < W; x += bw) {
        const c = base.clone().offsetHSL((r() - 0.5) * 0.02, (r() - 0.5) * 0.08, (r() - 0.5) * 0.09);
        g.fillStyle = "#" + c.getHexString(); g.fillRect(x + 1, y - bh + 1, bw - 2, bh - 2);
      }
      g.fillStyle = "rgba(255,240,225,0.35)"; g.fillRect(0, y - 1.2, W, 1.2);
    }
  } else {
    for (let i = 0; i < Wm * Hm * 3; i++) {
      const x = r() * W, y = r() * H, rad = X(0.3 + r() * 1.0), gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, r() < 0.5 ? "rgba(255,250,235,0.10)" : "rgba(120,80,60,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  }
  for (let i = 0; i < Wm * Hm * 30; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "80,50,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  if (o.plinth) { g.fillStyle = o.plinth; g.fillRect(0, Y(0.45), W, X(0.45)); g.fillStyle = "rgba(40,24,30,0.35)"; g.fillRect(0, Y(0.45), W, 3); }
  if (o.band) { g.fillStyle = "rgba(255,250,236,0.9)"; g.fillRect(0, Y(o.band + 0.14), W, X(0.14)); g.fillStyle = "rgba(40,24,30,0.3)"; g.fillRect(0, Y(o.band), W, 3); }
  // a soft cornice shadow under the eaves (the facade reads as a solid block, not a flat card)
  { const sh = g.createLinearGradient(0, 0, 0, X(0.7)); sh.addColorStop(0, "rgba(40,30,60,0.32)"); sh.addColorStop(1, "rgba(40,30,60,0)"); g.fillStyle = sh; g.fillRect(0, 0, W, X(0.7)); }
  for (const w of o.wins) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y), tw = X(0.07);
    if (o.lintel) { g.fillStyle = o.lintel; g.fillRect(x0 - tw * 1.8, y0 - tw * 2.6, x1 - x0 + tw * 3.6, tw * 1.6); g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 2; g.strokeRect(x0 - tw * 1.8, y0 - tw * 2.6, x1 - x0 + tw * 3.6, tw * 1.6); }
    g.fillStyle = o.trim; g.fillRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, o.glass); gl.addColorStop(1, "#7a7ab0");
    g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (r() < 0.75) { g.fillStyle = ["rgba(255,246,230,0.8)", "rgba(255,200,200,0.75)", "rgba(220,240,255,0.75)"][Math.floor(r() * 3)]; const cw = (x1 - x0) * (0.2 + 0.12 * r()); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cw, y0); g.quadraticCurveTo(x0 + cw * 0.5, (y0 + y1) / 2, x0 + cw * 0.8, y1); g.lineTo(x0, y1); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = X(0.04);
    for (const k of [0.3, 0.46]) { g.beginPath(); g.moveTo(x0 + (x1 - x0) * k, y1 - 4); g.lineTo(x0 + (x1 - x0) * (k + 0.28), y0 + 4); g.stroke(); }
    // the sash bars (a 2-over-2 sash)
    g.fillStyle = o.trim; g.fillRect(x0, (y0 + y1) / 2 - X(0.03), x1 - x0, X(0.06)); g.fillRect((x0 + x1) / 2 - X(0.02), y0, X(0.04), y1 - y0);
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    g.fillStyle = "rgba(255,250,235,0.95)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6, x1 - x0 + 3.2 * tw, X(0.07));
    g.fillStyle = "rgba(40,24,30,0.4)"; g.fillRect(x0 - tw * 1.6, y1 + tw * 0.6 + X(0.07), x1 - x0 + 3.2 * tw, 3);
  }
  if (o.shop) {
    const s = o.shop, a = X(s.x0), b = X(s.x1), fy0 = Y(3.05), fy1 = Y(2.55), gy0 = Y(2.4), gy1 = Y(0.42);
    // pilasters + the fascia board (a bold colour, ink edged) + the round icon badge (no words)
    g.fillStyle = "#f4ead8"; g.fillRect(a - X(0.14), fy0 - X(0.06), X(0.14), H - fy0); g.fillRect(b, fy0 - X(0.06), X(0.14), H - fy0);
    g.fillStyle = s.fascia; g.fillRect(a, fy0, b - a, fy1 - fy0); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(a, fy0, b - a, fy1 - fy0);
    g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(a + 4, fy0 + 4, b - a - 8, X(0.06));
    drawIcon(g, s.icon, (a + b) / 2, (fy0 + fy1) / 2, X(0.21));
    // the shopfront frame
    g.fillStyle = s.fascia; g.fillRect(a, fy1, b - a, H - fy1);
    const dw = X(0.95), dx0 = s.door === "L" ? a + X(0.1) : b - X(0.1) - dw, dx1 = dx0 + dw;
    const panes: [number, number][] = s.door === "L" ? [[dx1 + X(0.12), b - X(0.1)]] : [[a + X(0.1), dx0 - X(0.12)]];
    for (const [p0, p1] of panes) {
      const it = g.createLinearGradient(0, gy0, 0, gy1); it.addColorStop(0, s.interior); it.addColorStop(0.55, "#ffd890"); it.addColorStop(1, "#c88a5a");
      g.fillStyle = it; g.fillRect(p0, gy0, p1 - p0, gy1 - gy0);
      // shelves + goods silhouettes (soft, warm), a hanging pendant lamp
      for (const k of [0.35, 0.68]) {
        const sy = gy0 + (gy1 - gy0) * k; g.fillStyle = "rgba(110,60,40,0.55)"; g.fillRect(p0 + 6, sy, p1 - p0 - 12, 5);
        for (let x = p0 + 14; x < p1 - 20; x += X(0.16) + r() * X(0.08)) { g.fillStyle = ["#e86a4a", "#5aa0c8", "#ffd23a", "#8ac05a", "#f0a0c0"][Math.floor(r() * 5)]; const hh = X(0.08 + 0.1 * r()); rrect(g, x, sy - hh, X(0.09), hh, 4); g.fill(); }
      }
      for (let k = 0; k < 2; k++) { const lx = p0 + (p1 - p0) * (0.3 + 0.4 * k); g.strokeStyle = "rgba(60,30,30,0.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(lx, gy0); g.lineTo(lx, gy0 + X(0.25)); g.stroke(); g.fillStyle = "#fff2c0"; ell(g, lx, gy0 + X(0.29), X(0.07), X(0.05)); g.fill(); }
      g.strokeStyle = "rgba(255,255,255,0.42)"; g.lineWidth = X(0.05);
      for (const k of [0.2, 0.32]) { g.beginPath(); g.moveTo(p0 + (p1 - p0) * k, gy1 - 6); g.lineTo(p0 + (p1 - p0) * (k + 0.18), gy0 + 6); g.stroke(); }
      g.fillStyle = s.fascia; for (let k = 1; k < 3; k++) g.fillRect(p0 + ((p1 - p0) * k) / 3 - X(0.025), gy0, X(0.05), gy1 - gy0);
      g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(p0, gy0, p1 - p0, gy1 - gy0);
    }
    // the glazed door
    g.fillStyle = "#f4ead8"; g.fillRect(dx0 - 4, Y(2.3) - 4, dw + 8, H - Y(2.3) + 4);
    const dg = g.createLinearGradient(0, Y(2.2), 0, Y(0.9)); dg.addColorStop(0, s.interior); dg.addColorStop(1, "#ffd890");
    g.fillStyle = s.fascia; g.fillRect(dx0, Y(2.3), dw, H - Y(2.3)); g.fillStyle = dg; g.fillRect(dx0 + X(0.12), Y(2.2), dw - X(0.24), Y(0.9) - Y(2.2));
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(dx0, Y(2.3), dw, H - Y(2.3));
    g.fillStyle = "#e8c050"; ell(g, s.door === "L" ? dx1 - X(0.1) : dx0 + X(0.1), Y(1.05), X(0.035), X(0.035)); g.fill();
  }
  if (o.door) {
    const d = o.door, x0 = X(d.x - d.w / 2), x1 = X(d.x + d.w / 2), y0 = Y(d.h), y1 = Y(0.0), rr = (x1 - x0) / 2;
    g.fillStyle = o.trim; g.fillRect(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 10);
    g.fillStyle = d.col; g.fillRect(x0, y0 + rr * 0.5, x1 - x0, y1 - y0 - rr * 0.5);
    g.fillStyle = "rgba(255,240,200,0.7)"; g.fillRect(x0 + 6, y0, x1 - x0 - 12, rr * 0.45);
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4;
    for (const k of [0.32, 0.64]) g.strokeRect(x0 + (x1 - x0) * 0.14, y0 + rr + (y1 - y0 - rr) * (k - 0.13), (x1 - x0) * 0.72, (y1 - y0 - rr) * 0.24);
    g.fillStyle = "#e8c050"; ell(g, x1 - X(0.12), (y0 + y1) / 2 + 10, X(0.035), X(0.035)); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
  }
  noise(g, 0, 0, W, H, r, Math.round(Wm * Hm * 20), 0.03);
});
/** the LIT-WINDOW mask of a facade (black; warm windows that light up at dusk: the shop panes always, the flats' lit windows only) */
export const litTex = (key: string, Wm: number, Hm: number, o: FacDef, PX = 50) => ctex("bzLit" + key, Math.round(Wm * PX), Math.round(Hm * PX), (g) => {
  const W = Wm * PX, H = Hm * PX, X = (x: number) => x * PX, Y = (y: number) => H - y * PX;
  g.fillStyle = "#000000"; g.fillRect(0, 0, W, H);
  for (const w of o.wins) if (w.lit) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y);
    const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "#ffb860"); gr.addColorStop(1, "#ffe0a0");
    g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = "#000000"; g.fillRect(x0, (y0 + y1) / 2 - X(0.03), x1 - x0, X(0.06)); g.fillRect((x0 + x1) / 2 - X(0.02), y0, X(0.04), y1 - y0);
  }
  if (o.shop) {
    const s = o.shop, a = X(s.x0), b = X(s.x1), dw = X(0.95), dx0 = s.door === "L" ? a + X(0.1) : b - X(0.1) - dw, dx1 = dx0 + dw;
    const p: [number, number] = s.door === "L" ? [dx1 + X(0.12), b - X(0.1)] : [a + X(0.1), dx0 - X(0.12)];
    const gr = g.createLinearGradient(0, Y(2.4), 0, Y(0.42)); gr.addColorStop(0, "#ffc070"); gr.addColorStop(1, "#c87840");
    g.fillStyle = gr; g.fillRect(p[0], Y(2.4), p[1] - p[0], Y(0.42) - Y(2.4));
    g.fillStyle = "#ffb060"; g.fillRect(dx0 + X(0.12), Y(2.2), dw - X(0.24), Y(0.9) - Y(2.2));
  }
});
/** a striped awning canvas (stripes along u), soft fold shading */
export const awningTex = (a: string, b: string) => ctex("bzAwn" + a + b, 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(60,20,30,0.12)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "60,30,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.14)"; g.fillRect(0, 0, 512, 26);
});
/** the scalloped VALANCE (alpha cut), the same stripes */
export const valTex = (a: string, b: string) => ctex("bzVal" + a + b, 512, 96, (g) => {
  g.clearRect(0, 0, 512, 96);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? b : a; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 50); g.arc((i + 0.5) * w, 50, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 50); g.arc((i + 0.5) * w, 50, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
});
/** clay / slate roof tiles */
export const roofTile = (col: string) => ctex("bzRoofT" + col, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) {
    const x = i * 32 + (j % 2 ? 16 : 0), y = j * 32;
    g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "60,30,30"},${0.06 + 0.08 * r()})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(40,20,30,0.4)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 9, 0, 0, Math.PI); g.stroke();
  }
});
/** the asphalt (1 tile = 4 m): warm blue-grey, fine aggregate, soft patches + tar seams */
export const asphaltTex = () => ctex("bzAsphalt", 1024, 1024, (g, r) => {
  g.fillStyle = "#5a5a6e"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 200, r() < 0.5 ? "120,118,140" : "50,48,66", 0.12, 1024, 1024);
  for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "200,196,210" : "30,28,40"},${0.1 + 0.18 * r()})`; g.fillRect(r() * 1024, r() * 1024, 2, 2); }
  g.strokeStyle = "rgba(30,28,40,0.35)"; g.lineWidth = 3;
  for (let i = 0; i < 5; i++) { let x = r() * 1024, y = r() * 1024; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 90; y += 40 + r() * 50; g.lineTo(x, y); } g.stroke(); }
});
/** the round bus-stop FLAG: red, a white ring, a plain white bus silhouette (no words) */
export const flagTex = () => ctex("bzFlag", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = INK; ell(g, 256, 256, 254, 254); g.fill();
  g.fillStyle = "#e0303a"; ell(g, 256, 256, 240, 240); g.fill();
  g.strokeStyle = "#ffffff"; g.lineWidth = 22; ell(g, 256, 256, 205, 205); g.stroke();
  g.fillStyle = "#ffffff"; rrect(g, 130, 170, 252, 150, 26); g.fill();
  g.fillStyle = "#e0303a"; for (let k = 0; k < 4; k++) { rrect(g, 148 + k * 56, 192, 44, 50, 8); g.fill(); }
  g.fillRect(140, 262, 232, 10);
  g.fillStyle = "#ffffff"; for (const x of [178, 334]) { ell(g, x, 330, 28, 28); g.fill(); }
  g.fillStyle = "#e0303a"; for (const x of [178, 334]) { ell(g, x, 330, 11, 11); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(200, 150, 120, 50, -0.5, 0, TAU); g.fill();
});

// ======================================================================== THE CLOUD
/** the lobes of THE CLOUD (texture px in 1024 x 512): a fat cartoon cumulus with a flat rounded base */
const CLOUD_LOBES: [number, number, number][] = [
  [205, 345, 92], [330, 262, 138], [500, 205, 172], [676, 238, 150], [812, 318, 108], [420, 330, 130], [600, 330, 130], [890, 372, 62], [128, 388, 56],
];
const cloudPath = (g: G, grow = 0) => {
  g.beginPath();
  for (const [x, y, r] of CLOUD_LOBES) { g.moveTo(x + r + grow, y); g.arc(x, y, r + grow, 0, TAU); }
  // the flat base (inline: the kit rrect calls beginPath, which would wipe the lobes)
  const x = 110 - grow, y = 330 - grow, w = 820 + 2 * grow, h = 102 + 2 * grow, rr = 50 + grow;
  g.moveTo(x + rr, y); g.arcTo(x + w, y, x + w, y + h, rr); g.arcTo(x + w, y + h, x, y + h, rr); g.arcTo(x, y + h, x, y, rr); g.arcTo(x, y, x + w, y, rr); g.closePath();
};
/** THE CLOUD body: lilac-white, a cool lavender belly, soft lobe shading, a bold ink outline */
export const bigCloudTex = () => ctex("bzBigCloud", 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  g.fillStyle = INK; cloudPath(g, 7); g.fill();
  const gr = g.createLinearGradient(0, 40, 0, 440); gr.addColorStop(0, "#fffaf6"); gr.addColorStop(0.5, "#f2e8f4"); gr.addColorStop(1, "#c0b0dc");
  g.fillStyle = gr; cloudPath(g); g.fill();
  g.save(); cloudPath(g); g.clip();
  // the belly of each lobe (lavender crescents) + crown highlights (soft)
  for (const [x, y, rad] of CLOUD_LOBES) {
    g.save(); g.filter = "blur(10px)";
    g.fillStyle = "rgba(150,130,200,0.32)"; ell(g, x + rad * 0.12, y + rad * 0.55, rad * 0.95, rad * 0.5); g.fill();
    g.fillStyle = "rgba(255,255,255,0.55)"; ell(g, x - rad * 0.22, y - rad * 0.42, rad * 0.55, rad * 0.32); g.fill();
    g.restore();
    g.strokeStyle = "rgba(120,100,170,0.35)"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, rad * 0.98, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
  g.fillStyle = "rgba(140,120,190,0.25)"; g.fillRect(0, 400, 1024, 112);
  noise(g, 0, 0, 1024, 512, r, 5000, 0.025);
  g.restore();
});
/** THE CLOUD's gold LINING: a soft gold halo round the silhouette (additive, drawn just behind the body: only the outside shows) */
export const cloudRimTex = () => ctex("bzBigCloudRim", 1024, 512, (g) => {
  g.clearRect(0, 0, 1024, 512);
  g.save(); g.filter = "blur(16px)"; g.fillStyle = "#ffcf70"; cloudPath(g, 16); g.fill(); g.restore();
  g.save(); g.filter = "blur(5px)"; g.fillStyle = "#fff2c0"; cloudPath(g, 9); g.fill(); g.restore();
});

// ======================================================================== THE CONTROL ROOM
/** teal-navy quilted panels (1 tile = one 0.6 m panel): a soft pillow gradient, a stitched inset, brass buttons at the corners */
export const tealQuiltTex = () => ctex("bzTealQ", 512, 512, (g, r) => {
  g.fillStyle = "#3a8296"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(150,220,226,0.8)"); gr.addColorStop(0.6, "rgba(90,170,186,0.3)"); gr.addColorStop(1, "rgba(20,50,90,0.55)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "170,230,236" : "30,80,110", 0.1, 512, 512);
  g.strokeStyle = "rgba(20,46,80,0.55)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(200,245,250,0.4)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(20,60,90,0.32)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#d8a83a"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,240,190,0.85)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** THE VIEW OUT of his eye windows: the bus-stop street at golden hour in soft focus (the pavement, the teal shelter, warm shop fronts, a
 *  plane tree, the far end in haze), transparent above a soft top edge (the sky + the painted sun read above it) */
export const streetViewTex = () => ctex("bzStreetView", 2048, 1024, (g) => {
  const W = 2048, H = 1024, hz = 0.62;
  g.clearRect(0, 0, W, H);
  const soft = (f: () => void, blur: number) => { g.save(); g.filter = `blur(${blur}px)`; f(); g.restore(); };
  // the far end: low rooftops in warm haze along the horizon
  soft(() => {
    g.fillStyle = "#e8a890"; for (let i = 0; i < 18; i++) { const x = i * 120 - 40, h2 = 60 + ((i * 37) % 5) * 22; g.fillRect(x, H * hz - h2, 112, h2 + 10); g.beginPath(); g.moveTo(x - 6, H * hz - h2); g.lineTo(x + 56, H * hz - h2 - 40); g.lineTo(x + 118, H * hz - h2); g.fill(); }
  }, 8);
  // the left terrace (brick + cream, warm windows) receding to the vanishing point
  soft(() => {
    g.fillStyle = "#c87a5a"; g.beginPath(); g.moveTo(0, H * 0.12); g.lineTo(W * 0.42, H * (hz - 0.14)); g.lineTo(W * 0.42, H * hz); g.lineTo(0, H); g.fill();
    g.fillStyle = "#f2dcb8"; g.beginPath(); g.moveTo(0, H * 0.45); g.lineTo(W * 0.42, H * (hz - 0.03)); g.lineTo(W * 0.42, H * hz); g.lineTo(0, H * 0.95); g.fill();
    for (let i = 0; i < 7; i++) { const u = i / 7, x = W * 0.42 * u, y = H * (0.3 + 0.24 * u), s = 1 - 0.85 * u; g.fillStyle = "#ffd890"; g.fillRect(x + 20 * s, y, 70 * s, 90 * s); }
    g.fillStyle = "#e0303a"; g.beginPath(); g.moveTo(0, H * 0.5); g.lineTo(W * 0.3, H * 0.58); g.lineTo(W * 0.3, H * 0.6); g.lineTo(0, H * 0.58); g.fill();
  }, 10);
  // the right side: the road, far trees + houses in blue shade
  soft(() => {
    g.fillStyle = "#8a7aa8"; g.beginPath(); g.moveTo(W, H * 0.22); g.lineTo(W * 0.58, H * (hz - 0.1)); g.lineTo(W * 0.58, H * hz); g.lineTo(W, H * 0.9); g.fill();
    g.fillStyle = "#5a9a4a"; for (const [x, y, r] of [[0.7, 0.42, 90], [0.82, 0.36, 120], [0.95, 0.3, 150]]) { ell(g, W * x, H * y, r, r * 0.9); g.fill(); }
  }, 12);
  // the ground: the pavement (left) + the road (right) toward the lens
  soft(() => {
    g.fillStyle = "#d8c4b0"; g.beginPath(); g.moveTo(W * 0.42, H * hz); g.lineTo(W * 0.5, H * hz); g.lineTo(W * 0.6, H); g.lineTo(0, H); g.fill();
    g.fillStyle = "#6a6680"; g.beginPath(); g.moveTo(W * 0.5, H * hz); g.lineTo(W * 0.58, H * hz); g.lineTo(W, H * 0.9); g.lineTo(W, H); g.lineTo(W * 0.6, H); g.fill();
    // the teal shelter (left foreground) + the red bus flag on its pole (right of the pavement)
    g.fillStyle = "#2aa8a0"; g.fillRect(W * 0.18, H * 0.52, W * 0.12, H * 0.05); g.fillRect(W * 0.19, H * 0.55, 14, H * 0.3); g.fillRect(W * 0.29, H * 0.55, 14, H * 0.3);
    g.fillStyle = "rgba(200,230,255,0.45)"; g.fillRect(W * 0.19, H * 0.57, W * 0.1, H * 0.25);
    g.fillStyle = "#8a94a8"; g.fillRect(W * 0.53, H * 0.5, 10, H * 0.4); g.fillStyle = "#e0303a"; ell(g, W * 0.533, H * 0.5, 34, 34); g.fill();
  }, 6);
  // a golden haze toward the far end + the long warm light across the ground
  const hzg = g.createRadialGradient(W * 0.56, H * (hz - 0.1), 10, W * 0.56, H * (hz - 0.1), W * 0.5);
  hzg.addColorStop(0, "rgba(255,226,160,0.55)"); hzg.addColorStop(1, "rgba(255,200,150,0.05)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = hzg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-in";
  const fade = g.createLinearGradient(0, 0, 0, H * 0.34); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.fillStyle = fade; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "source-over";
});
/** a cork PINBOARD with blank cards + round pins (no words) */
export const pinboardTex = () => ctex("bzPinboard", 512, 384, (g, r) => {
  g.fillStyle = "#c89a6a"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,80,40" : "240,200,150"},${0.25 * r()})`; g.fillRect(r() * 512, r() * 384, 3, 3); }
  const cols = ["#fff4dc", "#ffe08a", "#ffc0d0", "#c8f0ff", "#d8ffc0"];
  for (let k = 0; k < 9; k++) {
    const x = 30 + (k % 3) * 160 + r() * 30, y = 30 + Math.floor(k / 3) * 112 + r() * 20, w = 110 + r() * 20, h = 72 + r() * 14, a = (r() - 0.5) * 0.18;
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(a);
    g.fillStyle = "rgba(40,20,20,0.25)"; g.fillRect(-w / 2 + 5, -h / 2 + 6, w, h);
    g.fillStyle = cols[k % cols.length]; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = "rgba(120,140,180,0.35)"; g.lineWidth = 2; for (let l = 0; l < 3; l++) { g.beginPath(); g.moveTo(-w / 2 + 10, -h / 2 + 22 + l * 16); g.lineTo(w / 2 - 10, -h / 2 + 22 + l * 16); g.stroke(); }
    g.fillStyle = ["#e0303a", "#3a8ad8", "#ffd23a"][k % 3]; ell(g, 0, -h / 2 + 8, 8, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.restore();
  }
  g.strokeStyle = "#8a5a32"; g.lineWidth = 22; g.strokeRect(0, 0, 512, 384); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(2, 2, 508, 380);
});
/** a wall dial (no numbers): cream face, ticks, a green arc, a red needle at k */
export const dialTex = (k: number) => ctex("bzDial" + k, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  g.fillStyle = "#fff6e0"; ell(g, 64, 64, 58, 58); g.fill();
  g.strokeStyle = INK; g.lineCap = "round"; g.lineWidth = 4;
  for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5; g.beginPath(); g.moveTo(64 + Math.cos(a) * 40, 64 + Math.sin(a) * 40); g.lineTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); g.stroke(); }
  g.strokeStyle = "#3aa86a"; g.lineWidth = 7; g.beginPath(); g.arc(64, 64, 45, Math.PI * 1.75, Math.PI * 2.25); g.stroke();
  const a = Math.PI * 0.75 + (0.25 + 0.15 * k) * Math.PI * 1.5;
  g.strokeStyle = "#e0303a"; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); g.stroke();
  g.fillStyle = INK; ell(g, 64, 64, 6, 6); g.fill();
});
/** the plum floor boards (1 tile = 1 m) */
export const plumBoardTex = () => ctex("bzPlumBd", 1024, 1024, (g, r) => {
  g.fillStyle = "#8a5a98"; g.fillRect(0, 0, 1024, 1024);
  const n = 5, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.16;
    g.fillStyle = sh > 0 ? `rgba(220,170,230,${sh * 2.5})` : `rgba(70,30,80,${-sh * 2.5})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "100,50,110" : "200,150,210"},${0.1 + 0.12 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(60,24,70,0.75)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** the painted low sun (the control room's view out): a hot core, a crisp warm rim, a soft halo */
export const sunTex = () => ctex("bzSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,190,110,0.75)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});
export { rng };
