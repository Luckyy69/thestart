// OWNER: agent a (sets). "Brainfuel" hand-painted canvas textures (cached by key "enT...", <= 2048, deterministic, all WORDLESS: no text,
// no logos, no signs; calm at phone size, SHARP painted edges):
//   THE LIVING ROOM  warm cream PLASTER (side walls), the SAGE limewash accent (the back wall), honey wood PLANKS, the ceiling plaster, a framed
//                    ABSTRACT print (shapes only), THE VIEW OUT: the GOLDEN-HOUR sky / the BLUE-HOUR sky, soft cloud streaks + two puffy
//                    clouds, FAR ROOFTOPS (gabled roofs, chimney blocks, round tree crowns; two depths; golden = warm plum silhouettes with
//                    gold ridge rims / blue = navy) + their LIT WINDOWS (blue hour), THE SUN DISC.
//   THE CONTROL ROOM the curved navy-plum PANEL wall (seams + rivets + a darker wainscot), the teal floor (rings + seams), the domed ceiling
//                    (ribs), THE ROUND WINDOW's warm sunset-cloud VIEW (never an eyeball, never anatomical), a framed star picture.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, star, rrect } from "./sets_kit";

const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
export const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };

// ======================================================================== THE LIVING ROOM
/** warm cream PLASTER (1 tile = 1 m): big soft trowel blots + a fine grain, very low contrast */
export const plasterTex = () => ctex("enTPlaster", 512, 512, (g, r) => {
  g.fillStyle = "#f6e6cc"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 70 + r() * 150, r() < 0.5 ? "255,246,226" : "222,196,160", 0.13, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.018);
});
/** the SAGE LIMEWASH accent (1 tile = 1 m): soft cloudy brush passes (low contrast: calm behind the hook text) */
export const sageTex = () => ctex("enTSage", 512, 512, (g, r) => {
  g.fillStyle = "#86b496"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 22; i++) blot(g, r() * 512, r() * 512, 60 + r() * 140, r() < 0.5 ? "170,206,178" : "96,140,112", 0.12, 512, 512);
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, y = r() * 512, w = 40 + r() * 90, a = 0.025 + 0.03 * r();
    g.strokeStyle = r() < 0.5 ? `rgba(200,230,206,${a})` : `rgba(70,110,86,${a})`; g.lineWidth = 6 + r() * 12; g.lineCap = "round";
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + w / 2, y + dy - 8 + r() * 16, x + dx + w, y + dy + 4); g.stroke(); }
  }
  noise(g, 0, 0, 512, 512, r, 2600, 0.02);
});
/** honey wood PLANKS (1 tile = 1 m along x by 1 m along z; planks 0.125 m wide running along z, staggered butt joints) */
export const plankTex = () => ctex("enTPlank", 512, 512, (g, r) => {
  const n = 8, pw = 512 / n, cols = ["#cc9458", "#c48a50", "#d29e62", "#c08650", "#cf985c"];
  for (let i = 0; i < n; i++) {
    const x = i * pw;
    let y = -r() * 512;
    while (y < 512) {
      const L = 220 + r() * 260;
      g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, pw, L);
      for (let k = 0; k < 7; k++) {
        g.strokeStyle = `rgba(${r() < 0.5 ? "130,80,40" : "240,200,150"},${0.08 + 0.1 * r()})`; g.lineWidth = 1 + r() * 2;
        const gx = x + 4 + r() * (pw - 8); g.beginPath(); g.moveTo(gx, y); for (let yy = 0; yy <= L; yy += 30) g.lineTo(gx + 2.2 * Math.sin((y + yy) / 50 + k), y + yy); g.stroke();
      }
      g.fillStyle = "rgba(90,52,24,0.55)"; g.fillRect(x, y, pw, 3);
      y += L;
    }
    g.fillStyle = "rgba(90,52,24,0.5)"; g.fillRect(x, 0, 3, 512);
    g.fillStyle = "rgba(255,224,170,0.18)"; g.fillRect(x + 3, 0, 2, 512);
  }
  noise(g, 0, 0, 512, 512, r, 5000, 0.03);
});
/** the ceiling (1 tile = 1 m): warm white, the faintest trowel blots */
export const ceilTex = () => ctex("enTCeil", 256, 256, (g, r) => {
  g.fillStyle = "#fbf2e4"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) blot(g, r() * 256, r() * 256, 50 + r() * 80, "230,214,190", 0.1, 256, 256);
  noise(g, 0, 0, 256, 256, r, 900, 0.015);
});
/** a framed ABSTRACT print (no words): a terracotta arch, a mustard sun circle, a sage leaf shape on warm paper */
export const printTex = () => ctex("enTPrint", 256, 320, (g) => {
  g.fillStyle = "#fbeedc"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#e07a52"; g.beginPath(); g.moveTo(52, 290); g.lineTo(52, 170); g.arc(128, 170, 76, Math.PI, 0); g.lineTo(204, 290); g.closePath(); g.fill();
  g.fillStyle = "#f2b33e"; ell(g, 168, 96, 40, 40); g.fill();
  g.fillStyle = "#5e9a76"; g.beginPath(); g.moveTo(60, 230); g.quadraticCurveTo(70, 140, 150, 120); g.quadraticCurveTo(140, 210, 60, 230); g.fill();
  g.strokeStyle = "#fbeedc"; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 226); g.quadraticCurveTo(100, 170, 146, 124); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 30; g.strokeRect(0, 0, 256, 320);
});
// ---------------------------------------------------------------- THE VIEW OUT (every card's texture v 0 = the card's bottom)
/** THE SKY (bottom = below the roofline). The pane shows roughly the middle 0.25 .. 0.8 of the card height. "golden": a hot pale-gold glow
 *  low (where the sun sits) -> apricot -> rose -> lavender -> a soft blue top; "blue": the blue hour (a warm rose band low -> periwinkle ->
 *  deep blue). */
export const skyTex = (kind: "golden" | "blue" | "morning") => ctex("enTSky" + kind, 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  if (kind === "morning") {   // a clean pale morning: cream-gold low, soft sky blue high
    gr.addColorStop(0, "#ffeab0"); gr.addColorStop(0.28, "#ffeec4"); gr.addColorStop(0.4, "#d4ecf6"); gr.addColorStop(0.55, "#a4d4f8");
    gr.addColorStop(0.75, "#7cbcf0"); gr.addColorStop(1, "#5ea4e6");
  } else if (kind === "golden") {
    gr.addColorStop(0, "#ffe6a0"); gr.addColorStop(0.3, "#ffd486"); gr.addColorStop(0.42, "#ffba6e"); gr.addColorStop(0.55, "#ffa07a");
    gr.addColorStop(0.68, "#f290a0"); gr.addColorStop(0.82, "#b890c8"); gr.addColorStop(1, "#8a92d4");
  } else {
    gr.addColorStop(0, "#e89aa0"); gr.addColorStop(0.3, "#c48aa8"); gr.addColorStop(0.42, "#8a7cb8"); gr.addColorStop(0.56, "#5a64b0");
    gr.addColorStop(0.72, "#3c4a9c"); gr.addColorStop(1, "#28337a");
  }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  if (kind === "morning") {   // a soft cream glow round the morning sun's spot (higher in the pane)
    const s = g.createRadialGradient(190, 430, 0, 190, 430, 240); s.addColorStop(0, "rgba(255,250,220,0.7)"); s.addColorStop(0.35, "rgba(255,240,190,0.3)"); s.addColorStop(1, "rgba(255,246,206,0)");
    g.fillStyle = s; g.fillRect(0, 0, 512, 1024);
  }
  if (kind === "golden") {   // a soft warm glow round the sun's spot (u .4, v .38 of the pane ~ card .42 / .42)
    const s = g.createRadialGradient(215, 600, 0, 215, 600, 330); s.addColorStop(0, "rgba(255,250,214,0.75)"); s.addColorStop(0.35, "rgba(255,226,160,0.35)"); s.addColorStop(1, "rgba(255,210,150,0)");
    g.fillStyle = s; g.fillRect(0, 0, 512, 1024);
  }
  noise(g, 0, 0, 512, 1024, r, 1600, 0.01);
});
/** a few stars for the blue hour (transparent): soft dots + two little 4-point twinkles, high in the card */
export const starsTex = () => ctex("enTStars", 512, 512, (g, r) => {
  g.clearRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) { const y = 20 + r() * 200; g.fillStyle = `rgba(255,248,226,${(0.35 + 0.5 * r()).toFixed(2)})`; ell(g, 20 + r() * 472, y, 1.6 + r() * 1.8, 1.6 + r() * 1.8); g.fill(); }
  for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(255,248,220,0.95)"; star(g, 60 + r() * 400, 40 + r() * 150, 9 + r() * 3, 2.2, 4); g.fill(); }
});
/** soft cloud STREAKS + two puffy cartoon clouds (transparent). golden: peach-pink with a hot gold underside; blue: dusky lilac */
export const cloudsTex = (kind: "golden" | "blue" | "morning") => ctex("enTClouds" + kind, 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  const gold = kind === "golden", morn = kind === "morning", col = morn ? "255,255,255" : gold ? "255,206,190" : "150,140,206";
  for (let i = 0; i < 9; i++) {
    const x = r() * 1024, y = 90 + r() * 260, w = 110 + r() * 170, h = 8 + r() * 12;
    const gr = g.createRadialGradient(x, y, 0, x, y, w); gr.addColorStop(0, `rgba(${col},0.62)`); gr.addColorStop(1, `rgba(${col},0)`);
    g.save(); g.translate(x, y); g.scale(1, h / w); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - w, y - w, 2 * w, 2 * w); g.restore();
  }
  // two puffy clouds (flat-bottomed, a lit rim underneath)
  for (const [cx, cy, s] of [[700, 190, 1], [300, 120, 0.75]] as [number, number, number][]) {
    const bumps: [number, number, number][] = [[-70, 0, 34], [-30, -22, 44], [18, -30, 48], [62, -10, 38], [92, 6, 26]];
    g.save(); g.translate(cx, cy); g.scale(s, s);
    g.fillStyle = morn ? "rgba(255,255,255,0.96)" : gold ? "rgba(255,226,214,0.92)" : "rgba(146,138,200,0.9)";
    g.beginPath(); for (const [x, y, rr] of bumps) { g.moveTo(x + rr, y); g.arc(x, y, rr, 0, TAU); } g.rect(-100, 0, 200, 22); g.fill();
    g.fillStyle = morn ? "rgba(214,228,246,0.9)" : gold ? "rgba(255,170,120,0.85)" : "rgba(214,150,186,0.7)"; rrect(g, -96, 14, 194, 12, 6); g.fill();
    g.restore();
  }
});
/** THE FAR ROOFTOPS (2048 x 1024; ROOF_BASE = the row seen at the sill from the hook lens): gabled + hipped roofs, chimney blocks, round
 *  tree crowns, two depths. A low dip round the sun's column (x ~ 0.42) so the sun visibly sinks to the sill. */
export const ROOF_W = 2048, ROOF_H = 1024, ROOF_BASE = 760;
type House = { x: number; w: number; eave: number; ridge: number; depth: 0 | 1; kind: 0 | 1 | 2; chim: number; rows: number };
let HOUSES: House[] | null = null;
const houses = () => {
  if (HOUSES) return HOUSES;
  const q = rng(5311), out: House[] = [];
  for (const depth of [0, 1] as const) {
    let x = -80 + q() * 60;
    while (x < ROOF_W + 80) {
      const w = depth === 0 ? 120 + q() * 120 : 170 + q() * 150, cx = x + w / 2, nearSun = Math.abs(cx - 0.42 * ROOF_W) < 200;
      let eave = depth === 0 ? 600 + q() * 50 : 650 + q() * 40;
      if (nearSun) eave += depth === 0 ? 70 : 50;
      const ridge = eave - (depth === 0 ? 50 + q() * 40 : 70 + q() * 50) * (nearSun ? 0.6 : 1);
      out.push({ x, w, eave, ridge, depth, kind: (q() < 0.2 ? 2 : q() < 0.5 ? 1 : 0) as 0 | 1 | 2, chim: q() < 0.55 ? 0.2 + q() * 0.6 : -1, rows: 2 });
      x += w + (depth === 0 ? -10 + q() * 30 : 4 + q() * 50);
    }
  }
  HOUSES = out;
  return out;
};
const housePath = (g: G, h: House) => {
  g.beginPath();
  if (h.kind === 2) {   // a round tree crown on a little trunk-less mound (no stick)
    const r = h.w * 0.42;
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave + 20); g.arc(h.x + h.w / 2, h.eave - r * 0.4, r, Math.PI * 0.95, Math.PI * 0.05, false); g.lineTo(h.x + h.w, ROOF_H);
  } else if (h.kind === 1) {   // a hipped roof
    const i = h.w * 0.22;
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave); g.lineTo(h.x + i, h.ridge); g.lineTo(h.x + h.w - i, h.ridge); g.lineTo(h.x + h.w, h.eave); g.lineTo(h.x + h.w, ROOF_H);
  } else {               // a gabled roof
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave); g.lineTo(h.x + h.w / 2, h.ridge); g.lineTo(h.x + h.w, h.eave); g.lineTo(h.x + h.w, ROOF_H);
  }
  g.closePath();
};
const chimRect = (h: House) => { const cx = h.x + h.w * h.chim, top = h.ridge + (h.eave - h.ridge) * Math.abs(cx - (h.x + h.w / 2)) / (h.w / 2) - 34; return [cx - 13, top, 26, 60] as const; };
const houseWins = (h: House) => {
  const out: [number, number, number, number][] = [];
  if (h.kind === 2) return out;
  const n = Math.max(2, Math.floor(h.w / 60)), pad = h.w / (n + 1);
  for (let j = 0; j < h.rows; j++) for (let i = 0; i < n; i++) out.push([h.x + pad * (i + 1) - 9, h.eave + 26 + j * 46, 18, 22]);
  return out;
};
/** the ROOFTOP silhouettes (transparent above the roofs) */
export const roofsTex = (kind: "golden" | "blue" | "morning") => ctex("enTRoofs" + kind, ROOF_W, ROOF_H, (g) => {
  const gold = kind === "golden", morn = kind === "morning";
  g.clearRect(0, 0, ROOF_W, ROOF_H);
  for (const depth of [0, 1] as const) {
    const col = morn ? (depth === 0 ? "#a8b8d8" : "#8a98c4") : depth === 0 ? (gold ? "#b0809e" : "#454c8c") : (gold ? "#7a4e72" : "#2a2f64");
    const tree = morn ? (depth === 0 ? "#8ac0a8" : "#6aa490") : depth === 0 ? (gold ? "#9a7a8e" : "#3a4880") : (gold ? "#5e4a66" : "#23305a");
    const rim = morn ? "rgba(255,250,226,0.8)" : gold ? "rgba(255,214,140,0.95)" : "rgba(160,170,240,0.45)";
    for (const h of houses().filter((q) => q.depth === depth)) {
      g.fillStyle = h.kind === 2 ? tree : col;
      if (h.chim > 0 && h.kind !== 2) { const [x, y, w, hh] = chimRect(h); g.fillRect(x, y, w, hh); g.fillRect(x - 4, y - 6, w + 8, 10); }
      housePath(g, h); g.fill();
      // the ridge rim (the low sun behind them) + a soft form shade on the right
      g.save(); housePath(g, h); g.clip();
      g.strokeStyle = rim; g.lineWidth = depth === 0 ? 5 : 7; housePath(g, h); g.stroke();
      const sh = g.createLinearGradient(h.x, 0, h.x + h.w, 0); sh.addColorStop(0.5, "rgba(20,10,50,0)"); sh.addColorStop(1, "rgba(20,10,50,0.2)");
      g.fillStyle = sh; g.fillRect(h.x, 0, h.w, ROOF_H);
      g.fillStyle = morn ? "rgba(60,80,130,0.2)" : gold ? "rgba(70,30,70,0.18)" : "rgba(130,140,210,0.14)"; for (const [x, y, w, hh] of houseWins(h)) g.fillRect(x, y, w, hh);
      g.restore();
    }
  }
  // the low haze band (hides the house feet under the sill)
  const gh = g.createLinearGradient(0, ROOF_BASE - 60, 0, ROOF_H);
  gh.addColorStop(0, morn ? "rgba(255,246,220,0)" : gold ? "rgba(255,196,140,0)" : "rgba(200,140,170,0)"); gh.addColorStop(1, morn ? "rgba(255,246,220,0.5)" : gold ? "rgba(255,196,140,0.45)" : "rgba(200,140,170,0.3)");
  g.fillStyle = gh; g.fillRect(0, ROOF_BASE - 60, ROOF_W, ROOF_H - ROOF_BASE + 60);
});
/** the LIT WINDOWS of the rooftops (transparent): two random subsets "a" / "b" (they twinkle on loop-safe phases) */
export const roofLitTex = (layer: "a" | "b") => ctex("enTRoofLit" + layer, ROOF_W, ROOF_H, (g) => {
  const q = rng(layer === "a" ? 733 : 919);
  g.clearRect(0, 0, ROOF_W, ROOF_H);
  for (const h of houses()) for (const [x, y, w, hh] of houseWins(h)) {
    if (q() > 0.38) continue;
    g.fillStyle = q() < 0.6 ? "rgba(255,210,110,1)" : "rgba(255,240,200,1)"; g.globalAlpha = h.depth === 0 ? 0.75 : 1;
    rrect(g, x, y, w, hh, 3); g.fill();
  }
  g.globalAlpha = 1;
});
/** THE SUN DISC: a crisp cartoon sun (a hot cream core, a gold rim) + its own soft halo; radius = 0.36 of the texture */
export const sunTex = () => ctex("enTSun", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.26, "rgba(255,250,210,1)"); gr.addColorStop(0.34, "rgba(255,226,140,1)");
  gr.addColorStop(0.37, "rgba(255,190,90,0.95)"); gr.addColorStop(0.42, "rgba(255,190,110,0.45)"); gr.addColorStop(0.7, "rgba(255,190,120,0.12)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the faint window GLASS sheen (transparent: two soft diagonal streaks) */
export const glassTex = () => ctex("enTGlass", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[64, 30, 0.12], [118, 10, 0.09]] as [number, number, number][]) {
    g.save(); g.translate(128, 128); g.rotate(-0.6); g.translate(-128, -128);
    const gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(236,244,255,0)"); gr.addColorStop(0.5, `rgba(236,244,255,${a})`); gr.addColorStop(1, "rgba(236,244,255,0)");
    g.fillStyle = gr; g.fillRect(x - w, -200, 2 * w, 700); g.restore();
  }
});

// ======================================================================== THE CONTROL ROOM
/** the curved PANEL wall (one tile = one panel 0.6 m wide x the full 2.95 m height; v 0 = the floor): navy-plum panels, a darker wainscot
 *  below 0.78 m (rounded inset panel), soft vertical seams + rivet rows, a faint warm top light falloff */
export const ctWallTex = () => ctex("enTCtWall", 256, 1024, (g, r) => {
  const H = 1024, y = (m: number) => H - (m / 2.95) * H;
  const gr = g.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, "#2c2858"); gr.addColorStop(0.3, "#3a3468"); gr.addColorStop(0.85, "#443c74"); gr.addColorStop(1, "#3a3268");
  g.fillStyle = gr; g.fillRect(0, 0, 256, H);
  for (let i = 0; i < 8; i++) blot(g, r() * 256, r() * H, 60 + r() * 80, r() < 0.5 ? "90,80,150" : "30,24,60", 0.12, 256, H);
  // the wainscot (0.1 .. 0.78 m) + its inset panel
  g.fillStyle = "#2a2650"; g.fillRect(0, y(0.78), 256, y(0.1) - y(0.78));
  g.fillStyle = "rgba(20,16,44,0.55)"; rrect(g, 30, y(0.7), 196, y(0.18) - y(0.7), 18); g.fill();
  g.strokeStyle = "rgba(140,128,200,0.35)"; g.lineWidth = 3; rrect(g, 30, y(0.7), 196, y(0.18) - y(0.7), 18); g.stroke();
  g.fillStyle = "rgba(255,214,140,0.5)"; g.fillRect(0, y(0.79), 256, 5);
  // the upper panel: a big soft rounded inset + a top shadow line
  g.fillStyle = "rgba(255,255,255,0.035)"; rrect(g, 22, y(2.66), 212, y(0.92) - y(2.66), 26); g.fill();
  g.strokeStyle = "rgba(20,16,44,0.45)"; g.lineWidth = 4; rrect(g, 22, y(2.66), 212, y(0.92) - y(2.66), 26); g.stroke();
  // the panel seams (the tile edges) + rivets
  g.fillStyle = "rgba(16,12,38,0.7)"; g.fillRect(0, 0, 5, H); g.fillStyle = "rgba(150,140,220,0.22)"; g.fillRect(5, 0, 2, H);
  for (let m = 0.95; m < 2.75; m += 0.18) for (const x of [14, 242]) {
    g.fillStyle = "rgba(14,10,34,0.6)"; ell(g, x + 1, y(m) + 2, 5, 5); g.fill();
    g.fillStyle = "#8a80c0"; ell(g, x, y(m), 4.2, 4.2); g.fill(); g.fillStyle = "rgba(255,255,255,0.5)"; ell(g, x - 1.2, y(m) - 1.2, 1.6, 1.6); g.fill();
  }
  noise(g, 0, 0, 256, H, r, 2200, 0.025);
});
/** the round teal FLOOR (the CircleGeometry's uv: centre 0.5, 0.5; radius 0.5 = CT_R + 1.5): concentric rings + radial seams, darker rim */
export const ctFloorTex = () => ctex("enTCtFloor", 1024, 1024, (g, r) => {
  const c = 512, R = 512, K = R / 3.7;   // px per metre
  const gr = g.createRadialGradient(c, c, 0, c, c, R); gr.addColorStop(0, "#348a92"); gr.addColorStop(0.55, "#2a727c"); gr.addColorStop(0.62, "#1e5660"); gr.addColorStop(1, "#163e48");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = "rgba(14,50,58,0.6)"; g.lineWidth = 4;
  for (let m = 0.5; m < 2.3; m += 0.45) { ell(g, c, c, m * K, m * K); g.stroke(); }
  for (let a = 0; a < 16; a++) { const t = (a / 16) * TAU; g.beginPath(); g.moveTo(c + Math.cos(t) * 0.5 * K, c + Math.sin(t) * 0.5 * K); g.lineTo(c + Math.cos(t) * 2.2 * K, c + Math.sin(t) * 2.2 * K); g.stroke(); }
  g.strokeStyle = "rgba(150,230,230,0.12)"; g.lineWidth = 2;
  for (let m = 0.5; m < 2.3; m += 0.45) { ell(g, c, c + 3, m * K, m * K); g.stroke(); }
  // a brass inlay ring near the wall
  g.strokeStyle = "rgba(232,184,80,0.75)"; g.lineWidth = 7; ell(g, c, c, 2.02 * K, 2.02 * K); g.stroke();
  for (let i = 0; i < 6; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 120, r() < 0.5 ? "90,170,176" : "16,50,58", 0.1, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 6000, 0.025);
});
/** the floor MEDALLION under Brainy's chair (a round brass-rimmed teal star rosette) */
export const medallionTex = () => ctex("enTMedal", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = "#e0ac48"; ell(g, 256, 256, 250, 250); g.fill();
  g.fillStyle = "#245e68"; ell(g, 256, 256, 226, 226); g.fill();
  g.fillStyle = "#3a98a0"; star(g, 256, 256, 200, 90, 8, -Math.PI / 2); g.fill();
  g.fillStyle = "#f4c460"; star(g, 256, 256, 110, 48, 8, -Math.PI / 2 + Math.PI / 8); g.fill();
  g.fillStyle = "#245e68"; ell(g, 256, 256, 36, 36); g.fill();
  g.strokeStyle = "rgba(255,236,180,0.6)"; g.lineWidth = 4; ell(g, 256, 256, 238, 238); g.stroke();
});
/** the domed CEILING (polar: the sphere cap's uv u = around, v = from the rim (0) to the top (1)): plum with radial ribs */
export const ctDomeTex = () => ctex("enTCtDome", 1024, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, "#2e2858"); gr.addColorStop(0.6, "#3e3670"); gr.addColorStop(1, "#4a4280");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 16; i++) {
    const x = (i / 16) * 1024;
    g.fillStyle = "rgba(18,14,40,0.55)"; g.fillRect(x - 4, 0, 8, 256);
    g.fillStyle = "rgba(255,214,140,0.28)"; g.fillRect(x + 4, 0, 3, 256);
  }
  noise(g, 0, 0, 1024, 256, r, 2000, 0.02);
});
/** THE ROUND WINDOW's VIEW (a circle; transparent outside): a warm sunset of soft puffy clouds (never an eyeball, nothing anatomical) */
export const ctViewTex = () => ctex("enTCtView", 512, 512, (g, r) => {
  g.clearRect(0, 0, 512, 512);
  g.save(); ell(g, 256, 256, 256, 256); g.clip();
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#9a8ad8"); gr.addColorStop(0.3, "#e898b0"); gr.addColorStop(0.55, "#ffb27a"); gr.addColorStop(0.75, "#ffd08a"); gr.addColorStop(1, "#ffe6b0");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  // a low warm sun glow + soft disc (off-centre: never a pupil)
  const s = g.createRadialGradient(340, 360, 0, 340, 360, 190); s.addColorStop(0, "rgba(255,252,220,0.95)"); s.addColorStop(0.18, "rgba(255,240,190,0.85)"); s.addColorStop(0.22, "rgba(255,220,150,0.5)"); s.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = s; g.fillRect(0, 0, 512, 512);
  // puffy cloud banks (flat-bottomed, lit rims), back to front
  const bank = (y: number, n: number, rMin: number, rMax: number, fill: string, rim: string, seed: number) => {
    const q = rng(seed); g.fillStyle = fill; g.beginPath();
    let x = -30;
    while (x < 560) { const rr = rMin + q() * (rMax - rMin); g.moveTo(x + rr, y); g.arc(x, y - rr * 0.35, rr, 0, TAU); x += rr * (1.1 + q() * 0.5); }
    g.rect(-40, y - 4, 600, 600); g.fill();
    g.strokeStyle = rim; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, y + 2); g.lineTo(560, y + 2); g.stroke();
    void n;
  };
  bank(300, 6, 34, 58, "rgba(250,170,170,0.9)", "rgba(255,220,170,0.5)", 31);
  bank(390, 6, 44, 70, "rgba(232,140,160,0.95)", "rgba(255,200,150,0.5)", 57);
  bank(470, 6, 50, 80, "#c87aa0", "rgba(255,190,140,0.5)", 83);
  // a few high soft streaks
  for (let i = 0; i < 5; i++) { const x = r() * 512, y = 60 + r() * 140, w = 80 + r() * 100; const q2 = g.createRadialGradient(x, y, 0, x, y, w); q2.addColorStop(0, "rgba(255,220,230,0.5)"); q2.addColorStop(1, "rgba(255,220,230,0)"); g.save(); g.translate(x, y); g.scale(1, 0.1); g.translate(-x, -y); g.fillStyle = q2; g.fillRect(x - w, y - w, 2 * w, 2 * w); g.restore(); }
  g.restore();
});
/** a little framed STAR picture (no words) */
export const starPicTex = () => ctex("enTStarPic", 256, 256, (g, r) => {
  g.fillStyle = "#2a3070"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,246,214,${(0.4 + 0.5 * r()).toFixed(2)})`; ell(g, 20 + r() * 216, 20 + r() * 216, 2 + r() * 2, 2 + r() * 2); g.fill(); }
  g.fillStyle = "#ffd86a"; star(g, 128, 120, 62, 26, 5); g.fill();
  g.fillStyle = "#fff4c8"; ell(g, 112, 104, 9, 9); g.fill();
  g.strokeStyle = "#f4e4c4"; g.lineWidth = 24; g.strokeRect(0, 0, 256, 256);
});
