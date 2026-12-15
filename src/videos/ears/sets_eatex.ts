// OWNER: agent a (sets). "Ears" hand-painted canvas textures (cached by key "eaT...", <= 2048, deterministic, all WORDLESS: no text, no
// logos, no signs; calm at phone size, SHARP painted edges). uv of the set surfaces = metres; each texture states its tile size.
//   THE BATHROOM  mint glazed WALL TILES (+ a cream border band), warm cream PLASTER, a warm two-tone FLOOR checker, the ceiling; THE VIEW
//                 OUT of the little window (the golden-hour sky, soft clouds, FAR ROOFTOPS + a round tree, THE SUN DISC, the glass sheen);
//                 the mirror's faint sheen.
//   THE CLINIC    a soft TEAL limewash, the cream tongue-and-groove DADO, a warm cream floor, THE ROUND RUG, THE EAR POSTER (a cute round
//                 C-ear icon in a circle: no text, no anatomy), a framed STAR picture, the EVENING view (a dusk sky, soft clouds, navy
//                 rooftops with a few lit windows).
//   THE PORCH     sky-blue CLAPBOARD siding, honey DECK planks, painted GRASS, roof SHINGLES, puffy cartoon CLOUDS.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, star, rrect } from "./sets_eakit";

const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
export const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
const jhex = (r: () => number, rgb: [number, number, number], k = 0.05) => { const s = 1 + (r() * 2 - 1) * k; return `rgb(${Math.round(Math.min(255, rgb[0] * s))},${Math.round(Math.min(255, rgb[1] * s))},${Math.round(Math.min(255, rgb[2] * s))})`; };

// ======================================================================== THE BATHROOM
/** mint glazed WALL TILES: one tile = 0.6 m (4 x 4 tiles of 15 cm), cream grout, each tile a soft glaze sheen + a faint jitter */
export const TILE_M = 0.6;
export const tileTex = (key = "mint", base: [number, number, number] = [191, 230, 220]) => ctex("eaTTile" + key, 512, 512, (g, r) => {
  g.fillStyle = "#eef6ee"; g.fillRect(0, 0, 512, 512);
  const n = 4, s = 512 / n, gw = 5;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + gw / 2, y = j * s + gw / 2, w = s - gw;
    g.fillStyle = jhex(r, base, 0.035); rrect(g, x, y, w, w, 7); g.fill();
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, "rgba(255,255,255,0.32)"); gr.addColorStop(0.35, "rgba(255,255,255,0.04)"); gr.addColorStop(1, "rgba(40,90,80,0.1)");
    g.fillStyle = gr; rrect(g, x, y, w, w, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,0.5)"; ell(g, x + w * 0.24, y + w * 0.2, w * 0.12, w * 0.035, -0.6); g.fill();
  }
  noise(g, 0, 0, 512, 512, r, 1200, 0.015);
});
/** the cream BORDER band (0.6 m wide x 0.12 m tall): small cream tiles with a coral diamond dot between them */
export const borderTex = () => ctex("eaTBorder", 512, 128, (g, r) => {
  g.fillStyle = "#eef0e6"; g.fillRect(0, 0, 512, 128);
  const n = 8, s = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = jhex(r, [255, 244, 226], 0.03); rrect(g, i * s + 3, 8, s - 6, 112, 6); g.fill();
    g.fillStyle = "rgba(255,255,255,0.45)"; ell(g, i * s + s * 0.3, 30, s * 0.16, 6, -0.3); g.fill();
    g.fillStyle = "#f08a72"; g.save(); g.translate(i * s + s / 2, 64); g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore();
  }
});
/** warm cream PLASTER (1 tile = 1 m): big soft trowel blots, very low contrast (calm behind the hook text) */
export const plasterTex = (key = "cream", base = "#fff0dc", a = "255,248,232", b = "232,206,170") => ctex("eaTPlaster" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 70 + r() * 150, r() < 0.5 ? a : b, 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 2600, 0.014);
});
/** the warm FLOOR (1 tile = 0.6 m: 2 x 2 checker of 30 cm tiles, cream + warm sand, thin grout, a soft sheen) */
export const floorTex = () => ctex("eaTFloor", 512, 512, (g, r) => {
  g.fillStyle = "#c8b498"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const c: [number, number, number] = (i + j) % 2 ? [232, 214, 186] : [246, 234, 212];
    g.fillStyle = jhex(r, c, 0.03); rrect(g, i * 256 + 3, j * 256 + 3, 250, 250, 8); g.fill();
    for (let k = 0; k < 4; k++) blot(g, i * 256 + 40 + r() * 170, j * 256 + 40 + r() * 170, 40 + r() * 50, "255,255,255", 0.09, 512, 512);
  }
  noise(g, 0, 0, 512, 512, r, 2000, 0.02);
});
/** the ceiling (1 tile = 1 m): warm white */
export const ceilTex = () => ctex("eaTCeil", 256, 256, (g, r) => {
  g.fillStyle = "#fbf2e4"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) blot(g, r() * 256, r() * 256, 50 + r() * 80, "230,214,190", 0.1, 256, 256);
  noise(g, 0, 0, 256, 256, r, 900, 0.015);
});
// ---------------------------------------------------------------- THE VIEW OUT (every card's texture v 0 = the card's bottom)
/** the GOLDEN-HOUR sky (bottom = below the roofline): hot pale gold low (round the sun) -> apricot -> rose -> lavender -> soft blue top */
export const goldSkyTex = () => ctex("eaTSkyGold", 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  gr.addColorStop(0, "#ffe6a0"); gr.addColorStop(0.3, "#ffd486"); gr.addColorStop(0.42, "#ffba6e"); gr.addColorStop(0.55, "#ffa07a");
  gr.addColorStop(0.68, "#f290a0"); gr.addColorStop(0.82, "#b890c8"); gr.addColorStop(1, "#8a92d4");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  const s = g.createRadialGradient(200, 640, 0, 200, 640, 330); s.addColorStop(0, "rgba(255,250,214,0.75)"); s.addColorStop(0.35, "rgba(255,226,160,0.35)"); s.addColorStop(1, "rgba(255,210,150,0)");
  g.fillStyle = s; g.fillRect(0, 0, 512, 1024);
  noise(g, 0, 0, 512, 1024, r, 1600, 0.01);
});
/** the DUSK sky (the clinic's evening window): a warm rose band low -> lilac -> periwinkle -> deep blue; a first star or two */
export const duskSkyTex = () => ctex("eaTSkyDusk", 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  gr.addColorStop(0, "#f2a0a0"); gr.addColorStop(0.26, "#d890a8"); gr.addColorStop(0.4, "#9a84bc"); gr.addColorStop(0.55, "#6a6cb6");
  gr.addColorStop(0.72, "#4a58a8"); gr.addColorStop(1, "#33408c");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,248,226,${(0.3 + 0.5 * r()).toFixed(2)})`; ell(g, 20 + r() * 472, 60 + r() * 300, 1.6 + r() * 1.6, 1.6 + r() * 1.6); g.fill(); }
  g.fillStyle = "rgba(255,248,220,0.95)"; star(g, 360, 170, 11, 2.6, 4); g.fill();
  noise(g, 0, 0, 512, 1024, r, 1200, 0.01);
});
/** soft cloud STREAKS + two puffy cartoon clouds (transparent). gold: peach-pink, a hot gold underside; dusk: lilac, a rose underside */
export const cloudsTex = (kind: "gold" | "dusk") => ctex("eaTClouds" + kind, 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  const gold = kind === "gold", col = gold ? "255,206,190" : "176,160,214";
  for (let i = 0; i < 9; i++) {
    const x = r() * 1024, y = 90 + r() * 260, w = 110 + r() * 170, h = 8 + r() * 12;
    const gr = g.createRadialGradient(x, y, 0, x, y, w); gr.addColorStop(0, `rgba(${col},0.62)`); gr.addColorStop(1, `rgba(${col},0)`);
    g.save(); g.translate(x, y); g.scale(1, h / w); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - w, y - w, 2 * w, 2 * w); g.restore();
  }
  for (const [cx, cy, s] of [[720, 170, 1], [290, 110, 0.72]] as [number, number, number][]) {
    const bumps: [number, number, number][] = [[-70, 0, 34], [-30, -22, 44], [18, -30, 48], [62, -10, 38], [92, 6, 26]];
    g.save(); g.translate(cx, cy); g.scale(s, s);
    g.fillStyle = gold ? "rgba(255,226,214,0.94)" : "rgba(182,168,220,0.92)";
    g.beginPath(); for (const [x, y, rr] of bumps) { g.moveTo(x + rr, y); g.arc(x, y, rr, 0, TAU); } g.rect(-100, 0, 200, 22); g.fill();
    g.fillStyle = gold ? "rgba(255,170,120,0.85)" : "rgba(236,150,170,0.75)"; rrect(g, -96, 14, 194, 12, 6); g.fill();
    g.restore();
  }
});
/** FAR ROOFTOPS (2048 x 1024; ROOF_BASE = the row that sits at the sill from the lens): gabled + hipped roofs, chimney blocks, round tree
 *  crowns, two depths; a low dip round the sun's column (x ~ SUN_U of the card) */
export const ROOF_W = 2048, ROOF_H = 1024, ROOF_BASE = 760;
type House = { x: number; w: number; eave: number; ridge: number; depth: 0 | 1; kind: 0 | 1 | 2; chim: number };
const HOUSES = new Map<string, House[]>();
const houses = (seed: number, dipU: number) => {
  const key = seed + ":" + dipU;
  const hit = HOUSES.get(key);
  if (hit) return hit;
  const q = rng(seed), out: House[] = [];
  for (const depth of [0, 1] as const) {
    let x = -80 + q() * 60;
    while (x < ROOF_W + 80) {
      const w = depth === 0 ? 120 + q() * 120 : 170 + q() * 150, cx = x + w / 2, nearSun = Math.abs(cx - dipU * ROOF_W) < 220;
      let eave = depth === 0 ? 600 + q() * 50 : 650 + q() * 40;
      if (nearSun) eave += depth === 0 ? 80 : 60;
      const ridge = eave - (depth === 0 ? 50 + q() * 40 : 70 + q() * 50) * (nearSun ? 0.6 : 1);
      out.push({ x, w, eave, ridge, depth, kind: (q() < 0.2 ? 2 : q() < 0.5 ? 1 : 0) as 0 | 1 | 2, chim: q() < 0.55 ? 0.2 + q() * 0.6 : -1 });
      x += w + (depth === 0 ? -10 + q() * 30 : 4 + q() * 50);
    }
  }
  HOUSES.set(key, out);
  return out;
};
const housePath = (g: G, h: House) => {
  g.beginPath();
  if (h.kind === 2) {
    const r = h.w * 0.42;
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave + 20); g.arc(h.x + h.w / 2, h.eave - r * 0.4, r, Math.PI * 0.95, Math.PI * 0.05, false); g.lineTo(h.x + h.w, ROOF_H);
  } else if (h.kind === 1) {
    const i = h.w * 0.22;
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave); g.lineTo(h.x + i, h.ridge); g.lineTo(h.x + h.w - i, h.ridge); g.lineTo(h.x + h.w, h.eave); g.lineTo(h.x + h.w, ROOF_H);
  } else {
    g.moveTo(h.x, ROOF_H); g.lineTo(h.x, h.eave); g.lineTo(h.x + h.w / 2, h.ridge); g.lineTo(h.x + h.w, h.eave); g.lineTo(h.x + h.w, ROOF_H);
  }
  g.closePath();
};
const chimRect = (h: House) => { const cx = h.x + h.w * h.chim, top = h.ridge + (h.eave - h.ridge) * Math.abs(cx - (h.x + h.w / 2)) / (h.w / 2) - 34; return [cx - 13, top, 26, 60] as const; };
const houseWins = (h: House) => {
  const out: [number, number, number, number][] = [];
  if (h.kind === 2) return out;
  const n = Math.max(2, Math.floor(h.w / 60)), pad = h.w / (n + 1);
  for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) out.push([h.x + pad * (i + 1) - 9, h.eave + 26 + j * 46, 18, 22]);
  return out;
};
/** the ROOFTOP silhouettes (transparent above the roofs). gold = warm plum with gold ridge rims; dusk = navy with a few LIT windows */
export const roofsTex = (kind: "gold" | "dusk", dipU = 0.4) => ctex("eaTRoofs" + kind + dipU, ROOF_W, ROOF_H, (g) => {
  const gold = kind === "gold", hs = houses(gold ? 5311 : 7211, dipU), lit = rng(919);
  g.clearRect(0, 0, ROOF_W, ROOF_H);
  for (const depth of [0, 1] as const) {
    const col = depth === 0 ? (gold ? "#b0809e" : "#5a5c9c") : (gold ? "#7a4e72" : "#363a78");
    const tree = depth === 0 ? (gold ? "#9a7a8e" : "#4a5890") : (gold ? "#5e4a66" : "#2c3868");
    const rim = gold ? "rgba(255,214,140,0.95)" : "rgba(240,170,200,0.55)";
    for (const h of hs.filter((q) => q.depth === depth)) {
      g.fillStyle = h.kind === 2 ? tree : col;
      if (h.chim > 0 && h.kind !== 2) { const [x, y, w, hh] = chimRect(h); g.fillRect(x, y, w, hh); g.fillRect(x - 4, y - 6, w + 8, 10); }
      housePath(g, h); g.fill();
      g.save(); housePath(g, h); g.clip();
      g.strokeStyle = rim; g.lineWidth = depth === 0 ? 5 : 7; housePath(g, h); g.stroke();
      const sh = g.createLinearGradient(h.x, 0, h.x + h.w, 0); sh.addColorStop(0.5, "rgba(20,10,50,0)"); sh.addColorStop(1, "rgba(20,10,50,0.2)");
      g.fillStyle = sh; g.fillRect(h.x, 0, h.w, ROOF_H);
      for (const [x, y, w, hh] of houseWins(h)) {
        const on = !gold && lit() < 0.4;
        g.fillStyle = on ? (lit() < 0.6 ? "rgba(255,212,120,0.95)" : "rgba(255,238,196,0.95)") : gold ? "rgba(70,30,70,0.18)" : "rgba(150,160,220,0.16)";
        rrect(g, x, y, w, hh, 3); g.fill();
      }
      g.restore();
    }
  }
  const gh = g.createLinearGradient(0, ROOF_BASE - 60, 0, ROOF_H);
  gh.addColorStop(0, gold ? "rgba(255,196,140,0)" : "rgba(220,150,180,0)"); gh.addColorStop(1, gold ? "rgba(255,196,140,0.45)" : "rgba(220,150,180,0.3)");
  g.fillStyle = gh; g.fillRect(0, ROOF_BASE - 60, ROOF_W, ROOF_H - ROOF_BASE + 60);
});
/** THE SUN DISC: a crisp cartoon sun (a hot cream core, a gold rim) + its own soft halo; disc radius = 0.36 of the texture */
export const sunTex = () => ctex("eaTSun", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.26, "rgba(255,250,210,1)"); gr.addColorStop(0.34, "rgba(255,226,140,1)");
  gr.addColorStop(0.37, "rgba(255,190,90,0.95)"); gr.addColorStop(0.42, "rgba(255,190,110,0.45)"); gr.addColorStop(0.7, "rgba(255,190,120,0.12)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** a faint GLASS sheen (transparent: two soft diagonal streaks) */
export const glassTex = (key = "win", a1 = 0.12, a2 = 0.09) => ctex("eaTGlass" + key, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[70, 34, a1], [126, 12, a2]] as [number, number, number][]) {
    g.save(); g.translate(128, 128); g.rotate(-0.6); g.translate(-128, -128);
    const gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(236,244,255,0)"); gr.addColorStop(0.5, `rgba(236,244,255,${a})`); gr.addColorStop(1, "rgba(236,244,255,0)");
    g.fillStyle = gr; g.fillRect(x - w, -200, 2 * w, 700); g.restore();
  }
});

// ======================================================================== THE CLINIC
/** a soft TEAL limewash (1 tile = 1 m) */
export const tealTex = () => plasterTex("teal", "#a8d8d0", "196,234,226", "128,184,176");
/** the cream tongue-and-groove DADO (1 tile = 1 m wide x 1 m tall; boards 10 cm) */
export const dadoTex = () => ctex("eaTDado", 512, 512, (g, r) => {
  g.fillStyle = "#fbf3e4"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 10; i++) {
    const x = i * 51.2;
    g.fillStyle = jhex(r, [251, 243, 228], 0.02); g.fillRect(x + 2, 0, 48, 512);
    g.fillStyle = "rgba(150,120,90,0.32)"; g.fillRect(x, 0, 2.5, 512);
    g.fillStyle = "rgba(255,255,255,0.55)"; g.fillRect(x + 3, 0, 2, 512);
  }
  noise(g, 0, 0, 512, 512, r, 1400, 0.015);
});
/** the clinic FLOOR (1 tile = 0.8 m): big warm cream tiles, the faintest sheen */
export const clFloorTex = () => ctex("eaTClFloor", 512, 512, (g, r) => {
  g.fillStyle = "#d8ccb4"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = jhex(r, (i + j) % 2 ? [240, 230, 210] : [246, 238, 222], 0.02); rrect(g, i * 256 + 3, j * 256 + 3, 250, 250, 6); g.fill();
    for (let k = 0; k < 3; k++) blot(g, i * 256 + 50 + r() * 150, j * 256 + 50 + r() * 150, 50 + r() * 40, "255,255,255", 0.08, 512, 512);
  }
  noise(g, 0, 0, 512, 512, r, 1800, 0.015);
});
/** THE ROUND RUG (transparent outside the circle): a scalloped coral rim, mustard + cream rings, a soft centre */
export const rugTex = () => ctex("eaTRug", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  const c = 512;
  g.fillStyle = "#e8765e"; g.beginPath();
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU, rr = 500 - 14 * (0.5 + 0.5 * Math.cos(a * 36)); g.lineTo(c + Math.cos(a) * rr, c + Math.sin(a) * rr); } g.fill();
  for (const [rad, col] of [[440, "#fff0d8"], [404, "#f2b84a"], [370, "#fff0d8"], [300, "#f7c4a8"], [270, "#fff6e6"], [120, "#f2b84a"], [96, "#fff6e6"]] as [number, string][]) { g.fillStyle = col; ell(g, c, c, rad, rad); g.fill(); }
  g.fillStyle = "#e8765e"; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; ell(g, c + Math.cos(a) * 335, c + Math.sin(a) * 335, 12, 12); g.fill(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(120,60,40,${(0.02 + 0.03 * r()).toFixed(3)})`; const a = r() * TAU, d = r() * 490; g.fillRect(c + Math.cos(a) * d, c + Math.sin(a) * d, 2, 2); }
});
/** THE EAR POSTER (a cream card, rounded border): a big soft peach circle with ONE cute round cartoon C-EAR (skin, ink rim, one soft inner C
 *  curl), a dashed smaller ear outline inside it (it grows!), two little sparkles. No text, no anatomy. */
export const posterTex = () => ctex("eaTPoster", 512, 680, (g) => {
  g.fillStyle = "#fff4dc"; rrect(g, 0, 0, 512, 680, 26); g.fill();
  g.strokeStyle = "#7ab8c8"; g.lineWidth = 14; rrect(g, 18, 18, 476, 644, 20); g.stroke();
  g.fillStyle = "#ffd8c0"; ell(g, 256, 300, 190, 190); g.fill();
  g.strokeStyle = "#f2a888"; g.lineWidth = 8; ell(g, 256, 300, 190, 190); g.stroke();
  const ear = (s: number, fill: boolean, dash: boolean) => {
    g.save(); g.translate(256, 300); g.scale(s, s);
    g.beginPath(); g.moveTo(-40, -110); g.bezierCurveTo(60, -150, 120, -40, 80, 40); g.bezierCurveTo(55, 95, 10, 120, -30, 110);
    g.bezierCurveTo(-60, 100, -62, 70, -40, 58); g.bezierCurveTo(-60, 20, -70, -80, -40, -110); g.closePath();
    if (fill) { g.fillStyle = "#ffdcc0"; g.fill(); }
    g.setLineDash(dash ? [16, 14] : []); g.lineJoin = "round"; g.strokeStyle = dash ? "rgba(36,23,38,0.45)" : "#241726"; g.lineWidth = (dash ? 6 : 12) / s; g.stroke(); g.setLineDash([]);
    if (fill) {
      g.beginPath(); g.moveTo(-6, -60); g.bezierCurveTo(50, -70, 60, 10, 20, 40); g.bezierCurveTo(5, 52, -12, 50, -14, 36);
      g.strokeStyle = "#e8a888"; g.lineWidth = 16 / s; g.lineCap = "round"; g.stroke();
    }
    g.restore();
  };
  ear(1.12, true, false); ear(0.78, false, true);
  g.fillStyle = "#ffd23a"; star(g, 418, 150, 26, 8, 4); g.fill(); star(g, 100, 470, 18, 6, 4); g.fill();
  g.fillStyle = "#7ab8c8"; for (const x of [176, 256, 336]) { ell(g, x, 580, 16, 16); g.fill(); }
});
/** a framed STAR picture (no words): a big round yellow star on a navy night with dots */
export const starPicTex = () => ctex("eaTStarPic", 256, 256, (g, r) => {
  g.fillStyle = "#3a4a8a"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,248,220,${(0.3 + 0.5 * r()).toFixed(2)})`; ell(g, r() * 256, r() * 256, 2, 2); g.fill(); }
  g.fillStyle = "#ffd23a"; star(g, 128, 132, 78, 34, 5); g.fill(); g.lineJoin = "round"; g.strokeStyle = "#e8a020"; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#241726"; ell(g, 112, 126, 6, 8); g.fill(); ell(g, 144, 126, 6, 8); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.arc(128, 142, 12, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
});

// ======================================================================== THE PORCH
/** sky-blue CLAPBOARD (1 tile = 1 m wide x 1.2 m tall: 8 boards of 15 cm, each with a shadow lip at its lower edge) */
export const sidingTex = () => ctex("eaTSiding", 512, 512, (g, r) => {
  const n = 8, h = 512 / n;
  for (let i = 0; i < n; i++) {
    const y = i * h;
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#9ccbee"); gr.addColorStop(0.8, "#8ac0e8"); gr.addColorStop(1, "#6a9ed0");
    g.fillStyle = gr; g.fillRect(0, y, 512, h);
    g.fillStyle = "rgba(40,70,120,0.5)"; g.fillRect(0, y + h - 4, 512, 4);
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, y, 512, 2);
    for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "40,80,140"},0.05)`; g.fillRect(r() * 512, y + 6 + r() * (h - 14), 60 + r() * 120, 2); }
  }
  noise(g, 0, 0, 512, 512, r, 1600, 0.015);
});
/** honey DECK planks (1 tile = 1 m: 7 boards of ~14 cm running along z, staggered butt joints, two nail dots at each joint) */
export const deckTex = () => ctex("eaTDeck", 512, 512, (g, r) => {
  const n = 7, pw = 512 / n, cols = ["#d49a5c", "#c88e52", "#dba466", "#cc9456", "#d69e60"];
  for (let i = 0; i < n; i++) {
    const x = i * pw;
    let y = -r() * 512;
    while (y < 512) {
      const L = 260 + r() * 260;
      g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, pw, L);
      for (let k = 0; k < 6; k++) {
        g.strokeStyle = `rgba(${r() < 0.5 ? "130,80,40" : "250,210,160"},${0.08 + 0.1 * r()})`; g.lineWidth = 1 + r() * 2;
        const gx = x + 5 + r() * (pw - 10); g.beginPath(); g.moveTo(gx, y); for (let yy = 0; yy <= L; yy += 30) g.lineTo(gx + 2.4 * Math.sin((y + yy) / 50 + k), y + yy); g.stroke();
      }
      g.fillStyle = "rgba(96,56,26,0.6)"; g.fillRect(x, y, pw, 3);
      g.fillStyle = "rgba(70,40,20,0.5)"; ell(g, x + pw * 0.3, y + 10, 2.4, 2.4); g.fill(); ell(g, x + pw * 0.7, y + 10, 2.4, 2.4); g.fill();
      y += L;
    }
    g.fillStyle = "rgba(96,56,26,0.55)"; g.fillRect(x, 0, 4, 512);
    g.fillStyle = "rgba(255,226,176,0.2)"; g.fillRect(x + 4, 0, 2, 512);
  }
  noise(g, 0, 0, 512, 512, r, 4000, 0.025);
});
/** painted GRASS (1 tile = 3 m): soft blots + short strokes + a few tiny flowers */
export const grassTex = () => ctex("eaTGrass", 512, 512, (g, r) => {
  g.fillStyle = "#7cc04a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) blot(g, r() * 512, r() * 512, 30 + r() * 70, r() < 0.5 ? "150,214,96" : "84,160,60", 0.3, 512, 512);
  g.lineCap = "round";
  for (let i = 0; i < 1800; i++) {
    const x = r() * 512, y = r() * 512, l = 4 + r() * 7;
    g.strokeStyle = ["#66a840", "#94d064", "#72b44a", "#a2da72"][Math.floor(r() * 4)]; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - l); g.stroke();
  }
  for (let i = 0; i < 22; i++) { g.fillStyle = ["#fff7d0", "#ffe066", "#ffb3c8"][Math.floor(r() * 3)]; ell(g, r() * 512, r() * 512, 3, 3); g.fill(); }
});
/** roof SHINGLES (1 tile = 1 m: rows of rounded slate-plum shingles) */
export const shingleTex = () => ctex("eaTShingle", 512, 512, (g, r) => {
  g.fillStyle = "#5a4a6a"; g.fillRect(0, 0, 512, 512);
  const rows = 8, h = 512 / rows, w = 64;
  for (let j = 0; j < rows; j++) for (let i = -1; i < 9; i++) {
    const x = i * w + (j % 2 ? w / 2 : 0), y = j * h;
    g.fillStyle = jhex(r, [122, 98, 132], 0.06); rrect(g, x + 2, y + 2, w - 4, h + 10, 12); g.fill();
    g.fillStyle = "rgba(40,24,50,0.35)"; g.fillRect(x + 2, y + h - 3, w - 4, 4);
  }
});
/** one puffy cartoon CLOUD (transparent; flat-bottomed, a soft lilac underside); tinted per look by its material colour */
export const cloudTex = (seed: number) => ctex("eaTCloud" + seed, 512, 256, (g) => {
  g.clearRect(0, 0, 512, 256);
  const q = rng(seed), n = 5 + Math.floor(q() * 3), bumps: [number, number, number][] = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1); bumps.push([70 + u * 372, 150 - Math.sin(u * Math.PI) * (40 + q() * 30), 36 + Math.sin(u * Math.PI) * (26 + q() * 22)]); }
  g.fillStyle = "rgba(255,255,255,1)";
  g.beginPath(); for (const [x, y, rr] of bumps) { g.moveTo(x + rr, y); g.arc(x, y, rr, 0, TAU); } g.rect(70, 150, 372, 40); g.fill();
  g.globalCompositeOperation = "source-atop";
  const gr = g.createLinearGradient(0, 60, 0, 200); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.6, "rgba(200,190,232,0.25)"); gr.addColorStop(1, "rgba(170,160,220,0.6)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.globalCompositeOperation = "source-over";
});
