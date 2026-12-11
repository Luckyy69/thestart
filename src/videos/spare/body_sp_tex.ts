// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Spare Part"'s gag machines (static ones cached by key via ctex;
// the cord's tiny face redraws into ONE Dyn canvas only when its content key changes). Generic designs only: no brands, no logos.
// Words (EXACT, the only ones): "PALMARIS" / "LONGUS" (the plaque), "SPARE PARTS" (the garage sign).
//   plaqueTex      the museum plaque: deep green enamel, a fine cream double pinstripe, "PALMARIS" / "LONGUS" in cream bold serif capitals
//   signTex        the SPARE PARTS sign: red enamel, a cream rim, chunky cream capitals with an ink outline + drop shadow, 4 screw heads
//   doorTex / doorGlowTex   the ribbed steel roller door (slats, rivets, a hazard-striped bottom rail, a row of small window panes at 2/3
//                  height) + its emissive twin (only the panes glow warm: the sun outside)
//   stripeHamTex   the hammock's striped canvas (orange / cream / teal stripes)
//   boxTex(kind)   the shelf's plain cardboard boxes with a drawn ICON (gear / spring / bolt / star): NO letters
//   clothTex       the red + white checked picnic cloth
//   drawCordFace   THE CORD's tiny face (sleepy, shades, sip, yawn, doze, startled, beaming)
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { SP_PAL } from "./story";

export const INK = SP_PAL.ink;
type G = CanvasRenderingContext2D;
const SERIF = "'Liberation Serif', 'Caladea', 'DejaVu Serif', 'FreeSerif', serif";
const SANS = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** one line of capitals centred at (x, y = the cap centre), condensed horizontally to maxW (never clipped) */
const capsLine = (g: G, s: string, x: number, y: number, capPx: number, maxW: number, font: string, weight: number, draw: (g: G, s: string) => void, spacing = 0.06) => {
  g.save(); const size = capPx / 0.73; g.font = `${weight} ${size}px ${font}`; g.textAlign = "left"; g.textBaseline = "alphabetic";
  const sp = size * spacing, ws = s.split("").map((c) => g.measureText(c).width), W = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / W); g.translate(x - (W * k) / 2, y + capPx / 2); g.scale(k, 1);
  let cx = 0;
  s.split("").forEach((c, i) => { g.save(); g.translate(cx, 0); draw(g, c); g.restore(); cx += ws[i] + sp; });
  g.restore();
};

// ---------------- THE PLAQUE ("PALMARIS" / "LONGUS") ----------------
export const PLAQUE_PX = { w: 1280, h: 752 };
export const plaqueTex = () => clampT(ctex("sp_plaque2", PLAQUE_PX.w, PLAQUE_PX.h, (g) => {
  const W = PLAQUE_PX.w, H = PLAQUE_PX.h;
  const bg = g.createRadialGradient(W * 0.45, H * 0.35, 40, W / 2, H / 2, W * 0.7);
  bg.addColorStop(0, "#2a7a5a"); bg.addColorStop(0.65, SP_PAL.plaque); bg.addColorStop(1, "#103a2a");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // a soft enamel sheen across the top
  const sh = g.createLinearGradient(0, 0, 0, H * 0.5); sh.addColorStop(0, "rgba(255,255,255,0.10)"); sh.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sh; g.fillRect(0, 0, W, H * 0.5);
  // the double pinstripe border
  g.strokeStyle = "rgba(255,236,190,0.85)"; g.lineWidth = 7; rr(g, 34, 34, W - 68, H - 68, 26); g.stroke();
  g.lineWidth = 3; rr(g, 52, 52, W - 104, H - 104, 18); g.stroke();
  // the two lines: cream bold serif capitals, a dark engraved shadow under each
  const cap = 212, gap = 62, y0 = H / 2 - (cap + gap) / 2, y1 = H / 2 + (cap + gap) / 2;
  for (const [s, y] of [["PALMARIS", y0], ["LONGUS", y1]] as [string, number][]) {
    capsLine(g, s, W / 2 + 6, y + 7, cap, W - 170, SERIF, 700, (gg, c) => { gg.fillStyle = "rgba(4,24,14,0.75)"; gg.fillText(c, 0, 0); });
    capsLine(g, s, W / 2, y, cap, W - 170, SERIF, 700, (gg, c) => {
      const gr = gg.createLinearGradient(0, -cap, 0, 0); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, SP_PAL.plaqueText);
      gg.fillStyle = gr; gg.fillText(c, 0, 0);
    });
  }
}));

// ---------------- THE SPARE PARTS SIGN ----------------
export const SIGN_PX = { w: 1600, h: 436 };
export const signTex = () => clampT(ctex("sp_sign2", SIGN_PX.w, SIGN_PX.h, (g) => {
  const W = SIGN_PX.w, H = SIGN_PX.h;
  g.fillStyle = SP_PAL.signText; g.fillRect(0, 0, W, H);                                  // the cream rim
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#ee4a3a"); bg.addColorStop(0.55, SP_PAL.sign); bg.addColorStop(1, "#a81e1e");
  g.fillStyle = bg; rr(g, 22, 22, W - 44, H - 44, 30); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; rr(g, 22, 22, W - 44, H - 44, 30); g.stroke();
  // enamel chips (tiny, at the edges) + screw heads
  for (const [x, y] of [[62, 62], [W - 62, 62], [62, H - 62], [W - 62, H - 62]]) {
    g.fillStyle = "#e8e2d4"; g.beginPath(); g.arc(x, y, 17, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.beginPath(); g.moveTo(x - 10, y - 4); g.lineTo(x + 10, y + 4); g.stroke();
  }
  const cap = 236;
  capsLine(g, "SPARE PARTS", W / 2 + 9, H / 2 + 10, cap, W - 210, SANS, 900, (gg, c) => { gg.fillStyle = "rgba(60,0,0,0.55)"; gg.fillText(c, 0, 0); }, 0.05);
  capsLine(g, "SPARE PARTS", W / 2, H / 2, cap, W - 210, SANS, 900, (gg, c) => {
    gg.lineJoin = "round"; gg.lineWidth = 16; gg.strokeStyle = INK; gg.strokeText(c, 0, 0);
    gg.fillStyle = SP_PAL.signText; gg.fillText(c, 0, 0);
  }, 0.05);
  // a gloss streak
  const gl = g.createLinearGradient(0, 22, 0, H * 0.42); gl.addColorStop(0, "rgba(255,255,255,0.22)"); gl.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gl; rr(g, 40, 30, W - 80, H * 0.36, 24); g.fill();
}));

// ---------------- THE ROLLER DOOR ----------------
export const DOOR_PX = 1024;
/** pane row: v (0 = the door's bottom edge .. 1 = its top) of the window row's centre + its height (fraction of the door) */
export const DOOR_PANES = { v: 0.66, h: 0.09, n: 6 };
const paneRects = () => {
  const S = DOOR_PX, n = DOOR_PANES.n, pw = S * 0.1, gap = (S - n * pw) / (n + 1), ph = S * DOOR_PANES.h, y = S * (1 - DOOR_PANES.v) - ph / 2;
  return Array.from({ length: n }, (_, i) => [gap + i * (pw + gap), y, pw, ph] as [number, number, number, number]);
};
export const doorTex = () => ctex("sp_door2", DOOR_PX, DOOR_PX, (g, r) => {
  const S = DOOR_PX, n = 24, sh = S / n;
  for (let i = 0; i < n; i++) {
    const y = i * sh, gr = g.createLinearGradient(0, y, 0, y + sh);
    gr.addColorStop(0, "#e6e9ef"); gr.addColorStop(0.18, SP_PAL.door); gr.addColorStop(0.7, "#b4b9c4"); gr.addColorStop(0.86, SP_PAL.doorDk); gr.addColorStop(1, "#5a6070");
    g.fillStyle = gr; g.fillRect(0, y, S, sh);
    g.fillStyle = "rgba(36,23,38,0.55)"; g.fillRect(0, y + sh - 3, S, 3);
  }
  // scuffs + a dent or two (soft)
  for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(60,60,80,${0.04 + 0.05 * r()})`; g.fillRect(r() * S, r() * S, 20 + 80 * r(), 2 + 3 * r()); }
  // the bottom rail: hazard chevrons
  const by = S - sh * 1.4;
  g.save(); g.beginPath(); g.rect(0, by, S, sh * 1.4); g.clip();
  g.fillStyle = "#ffcc1e"; g.fillRect(0, by, S, sh * 1.4);
  g.fillStyle = INK; for (let x = -sh * 2; x < S + sh * 2; x += sh * 1.6) { g.beginPath(); g.moveTo(x, S); g.lineTo(x + sh * 0.8, S); g.lineTo(x + sh * 0.8 + sh * 1.4, by); g.lineTo(x + sh * 1.4, by); g.closePath(); g.fill(); }
  g.restore();
  g.fillStyle = INK; g.fillRect(0, by - 5, S, 6);
  // the window panes: frames + the warm sunny outside (a sky gradient + a bit of hedge)
  for (const [x, y, w, h] of paneRects()) {
    g.fillStyle = INK; rr(g, x - 10, y - 10, w + 20, h + 20, 8); g.fill();
    const sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, "#ffe9b8"); sk.addColorStop(0.62, "#ffc46a"); sk.addColorStop(0.63, "#5a9a4a"); sk.addColorStop(1, "#3e7a3a");
    g.fillStyle = sk; g.fillRect(x, y, w, h);
    g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 5; g.beginPath(); g.moveTo(x + w * 0.18, y + h * 0.78); g.lineTo(x + w * 0.5, y + h * 0.15); g.stroke();
  }
  // rivets down both edges
  for (let i = 0; i < n; i++) for (const x of [16, S - 16]) { g.fillStyle = "#8a90a0"; g.beginPath(); g.arc(x, i * sh + sh / 2, 5, 0, Math.PI * 2); g.fill(); }
});
export const doorGlowTex = () => ctex("sp_doorglow2", DOOR_PX / 4, DOOR_PX / 4, (g) => {
  const k = 0.25; g.fillStyle = "#000"; g.fillRect(0, 0, DOOR_PX * k, DOOR_PX * k);
  for (const [x, y, w, h] of paneRects()) {
    const gr = g.createLinearGradient(0, y * k, 0, (y + h) * k); gr.addColorStop(0, "#ffe0a0"); gr.addColorStop(0.62, "#ffa040"); gr.addColorStop(0.63, "#3a5a20"); gr.addColorStop(1, "#203a14");
    g.fillStyle = gr; g.fillRect(x * k, y * k, w * k, h * k);
  }
});

// ---------------- THE HAMMOCK canvas ----------------
export const stripeHamTex = () => clampT(ctex("sp_hammock", 512, 128, (g) => {
  const cols = [SP_PAL.hammock, SP_PAL.hammockB, "#2ab0a8", SP_PAL.hammockB];
  for (let i = 0; i < 16; i++) { g.fillStyle = cols[i % 4]; g.fillRect((i * 512) / 16, 0, 512 / 16 + 1, 128); }
  g.fillStyle = "rgba(36,23,38,0.18)"; for (let y = 0; y < 128; y += 8) g.fillRect(0, y, 512, 1);
  g.fillStyle = INK; g.fillRect(0, 0, 512, 6); g.fillRect(0, 122, 512, 6);
}));

// ---------------- the shelf boxes (an ICON, no letters) ----------------
export type BoxKind = "gear" | "spring" | "bolt" | "star";
export const boxTex = (kind: BoxKind, col: string) => clampT(ctex(`sp_box_${kind}_${col}`, 256, 256, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(0, 0, 256, 40);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 226, 256, 30);
  g.fillStyle = "#fff8ec"; g.beginPath(); g.arc(128, 128, 78, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = INK; g.strokeStyle = INK; g.lineCap = "round"; g.lineJoin = "round";
  if (kind === "gear") {
    g.beginPath(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, R = i % 2 ? 40 : 54; g.lineTo(128 + R * Math.cos(a), 128 + R * Math.sin(a)); } g.closePath(); g.fill();
    g.fillStyle = "#fff8ec"; g.beginPath(); g.arc(128, 128, 15, 0, Math.PI * 2); g.fill();
  } else if (kind === "spring") {
    g.lineWidth = 11; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(128 + 34 * Math.sin(u * Math.PI * 10), 70 + u * 116); } g.stroke();
  } else if (kind === "bolt") {
    g.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.lineTo(128 + 36 * Math.cos(a), 84 + 22 * Math.sin(a)); } g.closePath(); g.fill();
    g.fillRect(114, 96, 28, 96); g.fillStyle = "#fff8ec"; for (let y = 110; y < 190; y += 16) g.fillRect(114, y, 28, 5);
  } else {
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, R = i % 2 ? 24 : 56; g.lineTo(128 + R * Math.cos(a), 132 + R * Math.sin(a)); } g.closePath();
    g.fillStyle = "#ffc43a"; g.fill(); g.lineWidth = 8; g.stroke();
  }
  g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
}));

// ---------------- the picnic cloth ----------------
export const clothTex = () => ctex("sp_cloth", 256, 256, (g) => {
  g.fillStyle = "#fff8ee"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(224,48,58,0.55)"; for (let i = 0; i < 8; i += 2) { g.fillRect(i * 32, 0, 32, 256); g.fillRect(0, i * 32, 256, 32); }
  g.fillStyle = "rgba(200,30,40,0.45)"; for (let i = 0; i < 8; i += 2) for (let j = 0; j < 8; j += 2) g.fillRect(i * 32, j * 32, 32, 32);
});

// ---------------- THE CORD's tiny face ----------------
export type CordFace = { sleepy: number; shades: number; shadesUp: number; sip: number; yawn: number; doze: number; startle: number; happy: number; blink: number };
export const FACE_PX = 256;
/** draws the cord's face into a FACE_PX square canvas: a gold disc with an ink rim + the features (all states blend smoothly) */
export const drawCordFace = (g: G, F: CordFace) => {
  const S = FACE_PX, c = S / 2, R = S * 0.3;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  // the glow halo
  const hg = g.createRadialGradient(c, c, R * 0.8, c, c, R * 1.6); hg.addColorStop(0, "rgba(255,230,140,0.55)"); hg.addColorStop(1, "rgba(255,230,140,0)");
  g.fillStyle = hg; g.fillRect(0, 0, S, S);
  // the head disc
  const fg = g.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R); fg.addColorStop(0, "#fff6c8"); fg.addColorStop(0.6, SP_PAL.cord); fg.addColorStop(1, SP_PAL.cordDk);
  g.fillStyle = fg; g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  // blush
  g.fillStyle = `rgba(255,110,90,${0.35 + 0.3 * F.happy})`; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(c + sx * R * 0.58, c + R * 0.22, R * 0.17, R * 0.1, 0, 0, Math.PI * 2); g.fill(); }
  // eyes
  const ey = c - R * 0.12, ex = R * 0.36, open = Math.max(0, Math.min(1, (1 - F.sleepy * 0.6) * (1 - F.doze) * (1 - F.yawn) * (1 - F.happy) * (1 - F.blink) + F.startle));
  g.strokeStyle = INK; g.fillStyle = INK;
  for (const sx of [-1, 1]) {
    const x = c + sx * ex;
    if (F.happy > 0.5) { g.lineWidth = 9; g.beginPath(); g.arc(x, ey + 6, R * 0.15, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); continue; }
    if (open < 0.2) { g.lineWidth = 8; g.beginPath(); g.arc(x, ey - 2, R * 0.14, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); continue; }
    const rr0 = R * (0.12 + 0.1 * F.startle);
    if (F.startle > 0.3) { g.fillStyle = "#fff"; g.beginPath(); g.arc(x, ey, rr0 * 1.25, 0, Math.PI * 2); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = INK; }
    g.beginPath(); g.ellipse(x, ey, rr0 * 0.75, rr0 * Math.max(0.25, open), 0, 0, Math.PI * 2); g.fill();
    if (F.sleepy > 0.3 && F.startle < 0.3) { g.fillStyle = SP_PAL.cord; g.fillRect(x - rr0 * 1.3, ey - rr0 * 1.6, rr0 * 2.6, rr0 * 1.6 * F.sleepy * 0.9); g.fillStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - rr0 * 1.1, ey - rr0 * 1.6 + rr0 * 1.45 * F.sleepy * 0.9); g.lineTo(x + rr0 * 1.1, ey - rr0 * 1.6 + rr0 * 1.45 * F.sleepy * 0.9); g.stroke(); }
  }
  // mouth
  const my = c + R * 0.38;
  g.lineWidth = 8; g.strokeStyle = INK;
  if (F.yawn > 0.05) {
    const h = R * (0.1 + 0.42 * F.yawn), w = R * (0.2 + 0.12 * F.yawn);
    g.fillStyle = "#7a1a2a"; g.beginPath(); g.ellipse(c, my + h * 0.2, w, h, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "#ff8a9a"; g.beginPath(); g.ellipse(c, my + h * 0.75, w * 0.6, h * 0.3, 0, 0, Math.PI * 2); g.fill();
  } else if (F.startle > 0.3) {
    g.fillStyle = "#7a1a2a"; g.beginPath(); g.ellipse(c, my, R * 0.1, R * 0.13, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  } else if (F.happy > 0.3) {
    g.fillStyle = "#7a1a2a"; g.beginPath(); g.arc(c, my - R * 0.08, R * 0.3, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#ff8a9a"; g.beginPath(); g.ellipse(c, my + R * 0.1, R * 0.13, R * 0.06, 0, 0, Math.PI * 2); g.fill();
  } else if (F.sip > 0.2) {
    g.beginPath(); g.ellipse(c + R * 0.12, my, R * 0.07, R * 0.06, 0, 0, Math.PI * 2); g.stroke();
  } else {
    g.beginPath(); g.arc(c, my - R * 0.15, R * 0.22, 0.35, Math.PI - 0.35); g.stroke();
  }
  // the drink (a tiny blue glass + a bendy straw to the mouth)
  if (F.sip > 0.01) {
    g.save(); g.globalAlpha = Math.min(1, F.sip * 2); g.translate(0, (1 - Math.min(1, F.sip * 2)) * 30);
    const gx = c + R * 0.95, gy = c + R * 0.55;
    g.strokeStyle = "#ff5a8a"; g.lineWidth = 7; g.beginPath(); g.moveTo(gx - 4, gy - R * 0.2); g.lineTo(gx - 4, gy - R * 0.42); g.lineTo(c + R * 0.22, my - 2); g.stroke();
    g.fillStyle = SP_PAL.drink; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(gx - R * 0.26, gy - R * 0.22); g.lineTo(gx + R * 0.26, gy - R * 0.22); g.lineTo(gx + R * 0.18, gy + R * 0.42); g.lineTo(gx - R * 0.18, gy + R * 0.42); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(gx + R * 0.24, gy - R * 0.24, R * 0.12, 0, Math.PI * 2); g.fill(); g.lineWidth = 4; g.stroke();
    g.restore();
  }
  // the sunglasses (slide down from above; pushed up onto the forehead when startled)
  if (F.shades > 0.01) {
    const y = ey - (1 - F.shades) * R * 1.3 - F.shadesUp * R * 0.62;
    g.save(); g.globalAlpha = Math.min(1, F.shades * 2.5);
    g.fillStyle = SP_PAL.shades; g.strokeStyle = INK; g.lineWidth = 5;
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(c + sx * ex, y, R * 0.3, R * 0.2, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.lineWidth = 7; g.beginPath(); g.moveTo(c - ex + R * 0.28, y - 3); g.lineTo(c + ex - R * 0.28, y - 3); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 4; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(c + sx * ex - R * 0.16, y - R * 0.02); g.lineTo(c + sx * ex - R * 0.04, y - R * 0.12); g.stroke(); }
    g.restore();
  }
  g.restore();
};
