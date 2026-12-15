// OWNER: agent a (sets). "Baby Memory" painted canvas textures (cached by key "bmT...", <= 2048, deterministic, NO words anywhere):
//   GARDEN : the mown lawn (soft stripes come from vertex colour; tufts + clover dabs here), the hedge's leafy skin, the shed planks, the
//            roof shingles, the shed window (a pot plant silhouette), the flower-bed soil.
//   LANE   : the warm gravel (pebble dots), the lavender (lilac flower dabs on sage), the far meadow.
//   NURSERY: cream walls with a soft dotted texture, the pastel STAR FRIEZE band, the minty wainscot, the honey floorboards, the painted
//            WINDOW VIEW (the golden garden + THE LOW SUN DISC: the room's visible source), the curtain fabric.
//   LIBRARY: lilac plaster, the warm wood wainscot panels, the warm floorboards, the deep-lilac STAR DOME, the round pink rug, the shelf wood,
//            the round high windows' starry night.
// v 0 = the canvas top.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const INK = "#241726";
/** soft wrapped blotches */
const blots = (g: G, W: number, H: number, r: () => number, n: number, rgb: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = r0 + (r1 - r0) * r(), c = rgb[Math.floor(r() * rgb.length)], a = a0 + (a1 - a0) * r();
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const cx = x + dx, cy = y + dy;
      if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s);
      gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
    }
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const star = (g: G, x: number, y: number, R: number, r: number, rot = -Math.PI / 2) => {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot + (i * Math.PI) / 5, q = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath();
};
/** soft rounded star (round tips: a cute cartoon star) */
const softStar = (g: G, x: number, y: number, R: number, fill: string, ink?: string, lw = 0) => {
  g.save(); g.lineJoin = "round"; star(g, x, y, R, R * 0.48);
  g.fillStyle = fill; g.fill(); if (ink) { g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  g.restore();
};
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ============================================================ THE GARDEN + THE LANE
/** lawn grass, 1024 px = 2 m: soft blotches, short tuft dabs, clover trefoils, a few tiny daisy dots (white, yellow centre) */
export const lawnTex = () => ctex("bmTLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#86c450"; g.fillRect(0, 0, 1024, 1024);
  blots(g, 1024, 1024, r, 28, ["176,224,100", "72,142,56"], 0.2, 0.34, 110, 280);
  g.lineCap = "round";
  for (let i = 0; i < 1700; i++) {
    const x = r() * 1024, y = r() * 1024, h = 8 + r() * 12, lean = (r() - 0.5) * 6, light = r() < 0.45;
    g.strokeStyle = light ? "rgba(200,240,124,0.45)" : "rgba(60,126,48,0.45)"; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x - 3 + lean, y - h); g.lineTo(x, y); g.lineTo(x + 3 + lean, y - h * 0.8); g.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const x = r() * 1024, y = r() * 1024;
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.3; g.fillStyle = "rgba(78,150,62,0.75)"; g.beginPath(); g.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 6, 0, TAU); g.fill(); }
  }
  for (let i = 0; i < 22; i++) {
    const x = r() * 1024, y = r() * 1024;
    for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; g.fillStyle = "rgba(255,255,250,0.92)"; g.beginPath(); g.ellipse(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 2.4, a, 0, TAU); g.fill(); }
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill();
  }
});
/** the hedge's leafy skin (512 = 1 m): dense round leaf dabs, light crowns + cool hollows (tinted by vertex colour) */
export const hedgeTex = () => ctex("bmTHedge", 512, 512, (g, r) => {
  g.fillStyle = "#d8ecc4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 26, ["150,190,120", "235,250,210"], 0.35, 0.6, 40, 110);
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, s = 6 + 9 * r(), a = r() * TAU, light = r() < 0.5;
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const cx = x + dx, cy = y + dy;
      if (cx < -20 || cx > 532 || cy < -20 || cy > 532) continue;
      g.fillStyle = light ? "rgba(246,255,226,0.5)" : "rgba(96,140,84,0.42)";
      g.beginPath(); g.ellipse(cx, cy, s, s * 0.55, a, 0, TAU); g.fill();
    }
  }
  for (let i = 0; i < 220; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = "rgba(40,70,40,0.35)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5 + 4 * r(), Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
});
/** vertical plank boards (512 px = 1 m wide, 1024 = 2 m tall), grain + an ink seam; neutral (tinted by vertex colour) */
export const plankTex = () => ctex("bmTPlank", 512, 1024, (g, r) => {
  const BW = 64;
  for (let i = 0; i < 512 / BW; i++) {
    const k = 0.9 + 0.12 * r();
    g.fillStyle = `rgb(${Math.round(250 * k)},${Math.round(246 * k)},${Math.round(236 * k)})`; g.fillRect(i * BW, 0, BW, 1024);
    for (let s = 0; s < 6; s++) { const x = i * BW + 6 + r() * (BW - 12); g.strokeStyle = `rgba(120,110,90,${0.08 + 0.1 * r()})`; g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, 300, x - 4, 700, x + 2, 1024); g.stroke(); }
    g.fillStyle = "rgba(255,255,250,0.35)"; g.fillRect(i * BW + 2, 0, 5, 1024);
    g.fillStyle = "rgba(40,22,30,0.8)"; g.fillRect(i * BW, 0, 4, 1024);
    for (const y of [130, 900]) { g.fillStyle = "rgba(60,40,40,0.6)"; g.beginPath(); g.arc(i * BW + BW / 2, y, 3.2, 0, TAU); g.fill(); }
  }
  blots(g, 512, 1024, r, 12, ["90,80,60"], 0.05, 0.1, 60, 160);
});
/** rounded roof shingles (512 = 1 m), pale (tinted by vertex colour) */
export const shingleTex = () => ctex("bmTShingle", 512, 512, (g, r) => {
  g.fillStyle = "#e8ecf8"; g.fillRect(0, 0, 512, 512);
  const RW = 64, RH = 64;
  for (let row = 0; row < 512 / RH + 1; row++) for (let i = -1; i < 512 / RW + 1; i++) {
    const x = i * RW + (row % 2 ? RW / 2 : 0), y = row * RH, k = 0.86 + 0.18 * r();
    g.fillStyle = `rgb(${Math.round(236 * k)},${Math.round(240 * k)},${Math.round(252 * k)})`;
    g.beginPath(); g.moveTo(x + 2, y); g.lineTo(x + RW - 2, y); g.lineTo(x + RW - 2, y + RH * 0.6); g.quadraticCurveTo(x + RW / 2, y + RH * 1.15, x + 2, y + RH * 0.6); g.closePath(); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 3; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(x + 6, y + 4, RW - 12, 5);
  }
});
/** the shed's little window: a cream frame with a cross bar, warm dusky glass, a pot plant silhouette on the sill (no words) */
export const shedWinTex = () => ctex("bmTShedWin", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#ffd8a0"); gr.addColorStop(1, "#c88a78");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(60, 60); g.lineTo(200, 60); g.lineTo(60, 220); g.closePath(); g.fill();
  g.fillStyle = "#5a7a4a"; for (const [x, y, s] of [[330, 360, 40], [300, 330, 30], [362, 326, 32], [332, 300, 26]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = "#d07a50"; rr(g, 290, 380, 84, 90, 10); g.fill();
  g.fillStyle = "#fff6e4"; g.fillRect(0, 0, 512, 34); g.fillRect(0, 478, 512, 34); g.fillRect(0, 0, 34, 512); g.fillRect(478, 0, 34, 512); g.fillRect(240, 0, 32, 512); g.fillRect(0, 240, 512, 32);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 502, 502);
});
/** soil of the flower beds (1024 = 2 m): warm plum-brown with soft crumbs */
export const soilTex = () => ctex("bmTSoil", 512, 512, (g, r) => {
  g.fillStyle = "#8a5a48"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, ["150,100,80", "100,60,58"], 0.3, 0.5, 30, 90);
  for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "rgba(180,130,100,0.5)" : "rgba(70,40,40,0.4)"; g.beginPath(); g.arc(r() * 512, r() * 512, 2 + 3 * r(), 0, TAU); g.fill(); }
});
/** warm gravel (512 = 1 m): a creamy sand base, round pebble dots in warm greys / peach / lilac, each with a tiny ink lower edge */
export const gravelTex = () => ctex("bmTGravel", 512, 512, (g, r) => {
  g.fillStyle = "#ecd6b4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 24, ["255,240,214", "196,170,140"], 0.3, 0.5, 30, 100);
  const cols = ["#d8c0a0", "#c8b4a8", "#f4e2c8", "#d4b8b4", "#bfb2c4", "#e8cca8"];
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, s = 3 + 6 * r(), c = cols[Math.floor(r() * cols.length)];
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const cx = x + dx, cy = y + dy; if (cx < -12 || cx > 524 || cy < -12 || cy > 524) continue;
      g.fillStyle = "rgba(90,60,60,0.35)"; g.beginPath(); g.ellipse(cx + 0.8, cy + 1.4, s, s * 0.75, 0, 0, TAU); g.fill();
      g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy, s, s * 0.72, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.arc(cx - s * 0.3, cy - s * 0.3, s * 0.3, 0, TAU); g.fill();
    }
  }
});
/** lavender clumps' skin (512 = 0.5 m): sage leaves with dense lilac-violet flower dabs on top half */
export const lavenderTex = () => ctex("bmTLavender", 512, 512, (g, r) => {
  g.fillStyle = "#9ab88a"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 20, ["180,206,160", "100,140,96"], 0.3, 0.5, 30, 90);
  for (let i = 0; i < 1100; i++) {
    const x = r() * 512, y = r() * 512, s = 4 + 5 * r(), c = r() < 0.5 ? "rgba(172,130,220,0.85)" : r() < 0.6 ? "rgba(136,96,200,0.85)" : "rgba(214,184,246,0.85)";
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const cx = x + dx, cy = y + dy; if (cx < -12 || cx > 524 || cy < -12 || cy > 524) continue;
      g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy, s * 0.6, s, 0, 0, TAU); g.fill();
    }
  }
});

// ============================================================ THE NURSERY
/** cream wall (512 = 1 m): a soft mottled cream with tiny pastel polka dots */
export const nuWallTex = () => ctex("bmTNuWall", 512, 512, (g, r) => {
  g.fillStyle = "#fbefdc"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 24, ["255,250,240", "236,214,190"], 0.3, 0.5, 40, 120);
  const cols = ["rgba(255,186,186,0.55)", "rgba(170,214,240,0.55)", "rgba(255,226,140,0.6)", "rgba(190,226,180,0.55)"];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 128 + 40;
    g.fillStyle = cols[(i + j * 2) % 4]; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill();
  }
});
/** the STAR FRIEZE band (1024 x 128 px = 2 m x 0.25 m): a butter band, cute pastel stars + little moons, ink rule lines top + bottom */
export const friezeTex = () => ctex("bmTFrieze", 1024, 128, (g) => {
  g.fillStyle = "#fff0c4"; g.fillRect(0, 0, 1024, 128);
  g.fillStyle = "#ffd8e4"; g.fillRect(0, 0, 1024, 14); g.fillRect(0, 114, 1024, 14);
  g.fillStyle = INK; g.fillRect(0, 12, 1024, 4); g.fillRect(0, 112, 1024, 4);
  const cols = ["#ffc24a", "#8fd0f0", "#ff9cb4", "#a8dca0"];
  for (let i = 0; i < 8; i++) {
    const x = 64 + i * 128;
    if (i % 4 === 3) {
      g.fillStyle = "#ffe07a"; g.beginPath(); g.arc(x, 64, 30, 0, TAU); g.fill(); g.fillStyle = "#fff0c4"; g.beginPath(); g.arc(x + 14, 56, 26, 0, TAU); g.fill();
      g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x, 64, 30, 0.9, TAU - 0.5); g.stroke();
    } else softStar(g, x, 66, 34, cols[i % 4], INK, 4);
  }
});
/** the minty wainscot (512 = 1 m wide x 0.9 m): soft vertical beadboard with a rounded cap rail at the top */
export const wainTex = (key: string, base: string, dk: string, lt: string) => ctex("bmTWain" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g.fillStyle = dk; g.fillRect(i * 64, 0, 3, 512); g.fillStyle = lt; g.fillRect(i * 64 + 4, 0, 4, 512); }
  blots(g, 512, 512, r, 10, ["255,255,255"], 0.06, 0.12, 60, 140);
  g.fillStyle = lt; g.fillRect(0, 0, 512, 26); g.fillStyle = dk; g.fillRect(0, 26, 512, 5);
});
/** honey floorboards (1024 = 2 m: boards 0.25 m wide along v), soft grain, staggered butt joints, ink seams */
export const boardsTex = (key: string, base: [number, number, number], var_ = 0.1) => ctex("bmTBoards" + key, 1024, 1024, (g, r) => {
  const BW = 128;
  for (let i = 0; i < 1024 / BW; i++) {
    const k = 1 - var_ / 2 + var_ * r();
    g.fillStyle = `rgb(${Math.round(base[0] * k)},${Math.round(base[1] * k)},${Math.round(base[2] * k)})`; g.fillRect(i * BW, 0, BW, 1024);
    for (let s = 0; s < 9; s++) { const x = i * BW + 6 + r() * (BW - 12); g.strokeStyle = `rgba(120,70,40,${0.06 + 0.1 * r()})`; g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 300, x - 6, 700, x + 3, 1024); g.stroke(); }
    g.fillStyle = "rgba(255,248,230,0.3)"; g.fillRect(i * BW + 3, 0, 6, 1024);
    g.fillStyle = "rgba(60,30,30,0.55)"; g.fillRect(i * BW, 0, 4, 1024);
    const j = 200 + r() * 600; g.fillRect(i * BW, j, BW, 4);
  }
  blots(g, 1024, 1024, r, 16, ["255,240,210", "140,90,50"], 0.06, 0.12, 80, 200);
});
/** THE WINDOW VIEW (1024 x 1024: the garden outside at golden hour): a peach-to-lilac sky, THE LOW SUN DISC (a hot cream core + warm halo,
 *  upper right of centre: the room's visible source), soft golden clouds, lilac far hills, a round green tree + a clipped hedge, a lawn */
export const viewTex = () => ctex("bmTView", 1024, 1024, (g, r) => {
  const sk = g.createLinearGradient(0, 0, 0, 700);
  sk.addColorStop(0, "#8a9ae0"); sk.addColorStop(0.35, "#d898c0"); sk.addColorStop(0.65, "#ff9c78"); sk.addColorStop(1, "#ffc890");
  g.fillStyle = sk; g.fillRect(0, 0, 1024, 1024);
  const sx = 640, sy = 470;
  const hal = g.createRadialGradient(sx, sy, 20, sx, sy, 420); hal.addColorStop(0, "rgba(255,240,190,0.95)"); hal.addColorStop(0.3, "rgba(255,200,130,0.5)"); hal.addColorStop(1, "rgba(255,170,110,0)");
  g.fillStyle = hal; g.fillRect(0, 0, 1024, 1024);
  for (const [x, y, w] of [[230, 220, 260], [820, 180, 220], [420, 330, 170]] as [number, number, number][]) {
    g.fillStyle = "rgba(255,214,184,0.85)";
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x - w / 2 + (k + 0.5) * (w / 5), y - (k % 2 ? 18 : 6), w / 5, w / 8, 0, 0, TAU); g.fill(); }
    g.fillStyle = "rgba(200,150,190,0.55)"; g.beginPath(); g.ellipse(x, y + 18, w / 2, w / 12, 0, 0, TAU); g.fill();
  }
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, 62, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,180,90,0.95)"; g.lineWidth = 10; g.beginPath(); g.arc(sx, sy, 62, 0, TAU); g.stroke();
  g.fillStyle = "#b8a0d4"; g.beginPath(); g.moveTo(0, 620); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, 600 - 40 * Math.sin(x * 0.006 + 1) - 22 * Math.sin(x * 0.017)); g.lineTo(1024, 1024); g.lineTo(0, 1024); g.closePath(); g.fill();
  g.fillStyle = "#9a8ac4"; g.beginPath(); g.moveTo(0, 660); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, 640 - 26 * Math.sin(x * 0.009 + 3)); g.lineTo(1024, 1024); g.lineTo(0, 1024); g.closePath(); g.fill();
  g.fillStyle = "#86c450"; g.fillRect(0, 700, 1024, 324);
  g.fillStyle = "rgba(255,210,120,0.5)"; g.fillRect(0, 700, 1024, 30);
  g.fillStyle = "#4e9a48"; rr(g, -20, 660, 1064, 90, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(120,190,90,0.6)"; g.beginPath(); g.arc(r() * 1024, 670 + r() * 30, 10 + r() * 14, 0, TAU); g.fill(); }
  g.fillStyle = "#7a5034"; g.fillRect(180, 470, 34, 230);
  for (const [x, y, s] of [[196, 440, 110], [130, 480, 80], [262, 480, 80], [196, 380, 80]] as [number, number, number][]) { g.fillStyle = "#4a9e50"; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(196, 440, 110, Math.PI * 0.9, Math.PI * 0.1, true); g.stroke();
  for (const [x, y] of [[160, 420], [230, 450], [200, 370], [250, 400], [140, 470]]) { g.fillStyle = "#ff5a50"; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(255,170,90,0.28)"; g.fillRect(0, 0, 1024, 1024);
});
/** soft curtain fabric (256 = 0.5 m): pale butter with little white stars + soft fold shading along u */
export const curtainTex = () => ctex("bmTCurtain", 256, 256, (g) => {
  g.fillStyle = "#ffe6a8"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) { const gr = g.createLinearGradient(i * 64, 0, i * 64 + 64, 0); gr.addColorStop(0, "rgba(200,150,80,0.25)"); gr.addColorStop(0.5, "rgba(255,255,255,0.2)"); gr.addColorStop(1, "rgba(200,150,80,0.25)"); g.fillStyle = gr; g.fillRect(i * 64, 0, 64, 256); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) softStar(g, i * 64 + (j % 2 ? 32 : 0) + 16, j * 64 + 32, 9, "#ffffff");
});

// ============================================================ THE LIBRARY
/** lilac plaster (512 = 1 m): soft mottled lilac with a few cream speckles */
export const lilacTex = () => ctex("bmTLilac", 512, 512, (g, r) => {
  g.fillStyle = "#c8b0e4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, ["232,220,248", "176,150,214"], 0.12, 0.22, 40, 130);
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(255,248,236,0.35)"; g.beginPath(); g.arc(r() * 512, r() * 512, 2 + 2 * r(), 0, TAU); g.fill(); }
});
/** warm wood WAINSCOT panels (1024 x 512 = 2 m x 1 m): two raised rounded panels per 2 m, rich honey-amber, soft grain, ink outlines */
export const panelTex = () => ctex("bmTPanel", 1024, 512, (g, r) => {
  g.fillStyle = "#b8743e"; g.fillRect(0, 0, 1024, 512);
  for (let s = 0; s < 40; s++) { const y = r() * 512; g.strokeStyle = `rgba(120,64,30,${0.08 + 0.1 * r()})`; g.lineWidth = 2 + 3 * r(); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 8, 700, y - 8, 1024, y + 3); g.stroke(); }
  for (let i = 0; i < 2; i++) {
    const x = i * 512 + 50, y = 80, w = 412, h = 360;
    g.fillStyle = "rgba(90,44,20,0.45)"; rr(g, x - 6, y - 6, w + 12, h + 12, 34); g.fill();
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#d89a5a"); gr.addColorStop(1, "#b0703a");
    g.fillStyle = gr; rr(g, x, y, w, h, 30); g.fill();
    g.fillStyle = "rgba(255,226,170,0.35)"; rr(g, x + 14, y + 10, w - 28, 12, 6); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 4; rr(g, x, y, w, h, 30); g.stroke();
  }
  g.fillStyle = "#f6e6c8"; g.fillRect(0, 0, 1024, 30); g.fillStyle = "rgba(36,23,38,0.7)"; g.fillRect(0, 30, 1024, 4);
});
/** THE STAR VAULT (1024 x 1024, planar: the dome's ellipse = the inscribed circle r 427 px): a radial deep-indigo crown fading to soft lilac
 *  at the cove, painted GOLD STARS (soft 5-point, ink-edged) + tiny dots + a crescent moon ONLY inside r < 300 px (the cove + the
 *  watermark corner stay plain); NO folds, no anatomy */
export const domeTex = () => ctex("bmTDome2", 1024, 1024, (g, r) => {
  const gr = g.createRadialGradient(512, 512, 0, 512, 512, 520); gr.addColorStop(0, "#4a3a90"); gr.addColorStop(0.45, "#6a52b0"); gr.addColorStop(0.75, "#a68ad4"); gr.addColorStop(1, "#c8b0e4");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  const inR = (x: number, y: number, R: number) => Math.hypot(x - 512, y - 512) < R;
  for (let i = 0; i < 260; i++) { const x = r() * 1024, y = r() * 1024; if (!inR(x, y, 320)) continue; g.fillStyle = `rgba(255,240,200,${0.45 + 0.4 * r()})`; g.beginPath(); g.arc(x, y, 1.5 + 2 * r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 90; i++) { const x = r() * 1024, y = r() * 1024; if (!inR(x, y, 290)) continue; softStar(g, x, y, 10 + 12 * r(), "#ffd66a", "rgba(36,23,38,0.6)", 3); }
  g.fillStyle = "#fff0c0"; g.beginPath(); g.arc(470, 470, 34, 0, TAU); g.fill(); g.fillStyle = "#4a3a90"; g.beginPath(); g.arc(486, 460, 30, 0, TAU); g.fill();
});
/** a round soft RUG (1024 px): rose + peach + cream rings, a scalloped edge, little star dots; transparent outside the circle */
export const rugTex = () => ctex("bmTRug", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const C0 = 512;
  g.fillStyle = "#e88aa8"; g.beginPath();
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * TAU; const R = 500 - 14 * (0.5 + 0.5 * Math.cos(a * 24)); g.lineTo(C0 + Math.cos(a) * R, C0 + Math.sin(a) * R); }
  g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (const [R, c] of [[420, "#ffd0b8"], [360, "#f6a0b8"], [250, "#fff0dc"], [180, "#ffb8c8"], [90, "#fff0dc"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(C0, C0, R, 0, TAU); g.fill(); }
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; softStar(g, C0 + Math.cos(a) * 305, C0 + Math.sin(a) * 305, 22, "#fff4dc"); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; softStar(g, C0 + Math.cos(a) * 135, C0 + Math.sin(a) * 135, 16, "#e8789a"); }
});
/** the shelf wood (512 = 1 m): warm honey-orange, gentle grain along u (tinted by vertex colour) */
export const shelfWoodTex = () => ctex("bmTShelfWood", 512, 512, (g, r) => {
  g.fillStyle = "#f4dcc0"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 16, ["255,240,220", "200,160,120"], 0.25, 0.45, 40, 120);
  for (let i = 0; i < 60; i++) {
    const y = r() * 512, a = 0.08 + 0.14 * r();
    g.strokeStyle = r() < 0.7 ? `rgba(150,96,56,${a})` : `rgba(255,250,235,${a})`; g.lineWidth = 1 + 2.5 * r();
    g.beginPath(); g.moveTo(-10, y); for (let x = 0; x <= 522; x += 32) g.lineTo(x, y + 4 * Math.sin(x * 0.02 + i) + 2 * Math.sin(x * 0.07 + i * 2)); g.stroke();
  }
});
/** a round high window's starry night (512 px): deep blue with soft stars + a tiny crescent, a cream mullion cross */
export const nightWinTex = () => ctex("bmTNightWin", 512, 512, (g, r) => {
  const gr = g.createRadialGradient(256, 300, 20, 256, 256, 360); gr.addColorStop(0, "#5a6ad0"); gr.addColorStop(1, "#2a2a78");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,246,210,${0.5 + 0.5 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 512, 2 + 3 * r(), 0, TAU); g.fill(); }
  softStar(g, 150, 160, 26, "#ffe68a"); softStar(g, 360, 330, 18, "#ffe68a");
  g.fillStyle = "#fff0c8"; g.beginPath(); g.arc(340, 150, 40, 0, TAU); g.fill(); g.fillStyle = "#3a3a90"; g.beginPath(); g.arc(358, 138, 36, 0, TAU); g.fill();
  g.fillStyle = "#f6e6c8"; g.fillRect(244, 0, 24, 512); g.fillRect(0, 244, 512, 24);
});
