// OWNER: agent b (interior). Canvas2D art for the SHOWER's machinery (body.ts): the frosted shower CURTAIN cloth (little rubber
// ducks + bubbles on pale aqua, a header band with grommets, a weighted hem: alpha-painted so BEAN's silhouette reads through the
// middle band), the tile-hit GLEAM decal (a glossy radial bloom + light running along the grout), the 4-point STAR glint, the
// SPRAY streak (scrolling droplets), the boom SHIMMER (scattered glaze glints), the showerhead's nozzle face, the suds' soap-film
// sheen. All static (cached by key); generic, no words.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawDuck } from "./fx_port";
import { INK } from "./props_tex";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rnd = (seed: number) => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const ring = (g: G, x: number, y: number, r: number, lw: number, col: string) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); };

/** THE CURTAIN cloth: 2048 x 1024, u = along the cloth (1.85 m), v = up (hem 0 .. header 1). Alpha painted: the frosted vinyl ~0.6,
 *  the motif bands (top + bottom) ~0.95, the MIDDLE band (BEAN's head + mic height) motif-free + a little thinner (0.55). */
export const curtainTex = () => {
  const t = ctex("shb_curtain", 2048, 1024, (g) => {
    const W = 2048, H = 1024, r = rnd(17);
    g.clearRect(0, 0, W, H);
    // the frosted vinyl: pale aqua (the folds are the geometry's)
    const base = g.createLinearGradient(0, 0, 0, H); base.addColorStop(0, "rgba(196,238,236,0.9)"); base.addColorStop(0.2, "rgba(212,244,240,0.66)");
    base.addColorStop(0.45, "rgba(222,246,242,0.56)"); base.addColorStop(0.7, "rgba(214,244,240,0.62)"); base.addColorStop(1, "rgba(190,234,232,0.86)");
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    // the header band (v 0.93..1) with grommet holes + the weighted hem band (v 0..0.045)
    g.fillStyle = "rgba(120,206,206,0.97)"; g.fillRect(0, 0, W, 64); g.fillRect(0, H - 40, W, 40);
    g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 5; g.setLineDash([22, 14]);
    g.beginPath(); g.moveTo(0, 70); g.lineTo(W, 70); g.moveTo(0, H - 46); g.lineTo(W, H - 46); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 13; i++) { const x = 40 + (i * (W - 80)) / 12; g.fillStyle = "rgba(230,236,240,1)"; g.beginPath(); g.arc(x, 30, 17, 0, TAU); g.fill(); ring(g, x, 30, 17, 4, "rgba(90,110,120,1)"); g.fillStyle = "rgba(60,90,96,0.9)"; g.beginPath(); g.arc(x, 30, 9, 0, TAU); g.fill(); }
    // the motif bands: ducks + bubble clusters (top band v 0.74..0.92 = y 82..266; bottom band v 0.06..0.3 = y 716..962)
    const duckRow = (y0: number, y1: number, n: number, off: number) => {
      for (let i = 0; i < n; i++) {
        const x = ((i + off) / n) * W + (r() - 0.5) * 50, y = y0 + (y1 - y0) * (0.3 + 0.4 * r()), h = 92 + 26 * r();
        g.save(); g.globalAlpha = 0.95; drawDuck(g, x, y, h, i % 2 ? -1 : 1, 0); g.restore();
        for (let k = 0; k < 4; k++) { const bx = x + (r() - 0.5) * 170, by = y + (r() - 0.5) * 120, br = 8 + 18 * r(); g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill(); ring(g, bx, by, br, 3, "rgba(70,150,170,0.9)"); g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.arc(bx - br * 0.35, by - br * 0.35, br * 0.25, 0, TAU); g.fill(); }
      }
    };
    duckRow(96, 250, 9, 0.25);
    duckRow(730, 940, 9, 0.75);
    // the middle band: only a few faint, small, outline-only bubbles (never a shape over BEAN's head / mic)
    for (let i = 0; i < 70; i++) { const x = r() * W, y = 300 + r() * 400, br = 4 + 9 * r(); ring(g, x, y, br, 2.5, "rgba(110,190,200,0.35)"); }
    // ink edge at the header top + hem bottom (the cloth's own outline reads against the tiles)
    g.fillStyle = INK; g.fillRect(0, 0, W, 6); g.fillRect(0, H - 6, W, 6);
  });
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8;
  return t;
};

/** the tile-hit GLEAM (additive, 512): a white-hot glaze bloom + light running along the grout (a soft cross) + a faint ring */
export const gleamTex = () => clampT(ctex("shb_gleam", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const c = 256, gr = g.createRadialGradient(c, c, 0, c, c, 250);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.12, "rgba(235,255,255,0.95)"); gr.addColorStop(0.35, "rgba(150,235,255,0.45)"); gr.addColorStop(1, "rgba(120,220,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (const [w, a] of [[26, 0.35], [10, 0.8]] as const) {
    const lx = g.createLinearGradient(0, 0, 512, 0); lx.addColorStop(0, "rgba(200,250,255,0)"); lx.addColorStop(0.5, `rgba(255,255,255,${a})`); lx.addColorStop(1, "rgba(200,250,255,0)");
    g.fillStyle = lx; g.fillRect(0, c - w / 2, 512, w);
    const ly = g.createLinearGradient(0, 0, 0, 512); ly.addColorStop(0, "rgba(200,250,255,0)"); ly.addColorStop(0.5, `rgba(255,255,255,${a})`); ly.addColorStop(1, "rgba(200,250,255,0)");
    g.fillStyle = ly; g.fillRect(c - w / 2, 0, w, 512);
  }
  ring(g, c, c, 170, 8, "rgba(200,250,255,0.35)");
}));
/** a 4-point STAR glint (additive, 256): long thin rays + a hot core */
export const starTex = () => clampT(ctex("shb_star", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const c = 128;
  const core = g.createRadialGradient(c, c, 0, c, c, 60); core.addColorStop(0, "rgba(255,255,255,1)"); core.addColorStop(0.3, "rgba(220,250,255,0.7)"); core.addColorStop(1, "rgba(160,230,255,0)");
  g.fillStyle = core; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.95)";
  for (let k = 0; k < 4; k++) { g.save(); g.translate(c, c); g.rotate((k * Math.PI) / 2); g.beginPath(); g.moveTo(0, -122); g.quadraticCurveTo(5, -12, 0, 0); g.quadraticCurveTo(-5, -12, 0, -122); g.fill(); g.restore(); }
  g.fillStyle = "rgba(255,255,255,0.6)";
  for (let k = 0; k < 4; k++) { g.save(); g.translate(c, c); g.rotate(Math.PI / 4 + (k * Math.PI) / 2); g.beginPath(); g.moveTo(0, -56); g.quadraticCurveTo(3, -8, 0, 0); g.quadraticCurveTo(-3, -8, 0, -56); g.fill(); g.restore(); }
}));
/** the SPRAY streak (additive, 64 x 512, repeats in v): a thin bright thread with droplets along it */
export const sprayTex = () => {
  const t = ctex("shb_spray", 64, 512, (g) => {
    g.clearRect(0, 0, 64, 512);
    const r = rnd(5);
    const lx = g.createLinearGradient(20, 0, 44, 0); lx.addColorStop(0, "rgba(220,245,255,0)"); lx.addColorStop(0.5, "rgba(235,250,255,0.55)"); lx.addColorStop(1, "rgba(220,245,255,0)");
    for (let k = 0; k < 5; k++) { const y0 = r() * 512, len = 50 + r() * 90; g.fillStyle = lx; g.fillRect(20, y0, 24, len); if (y0 + len > 512) g.fillRect(20, y0 - 512, 24, len); }
    for (let k = 0; k < 9; k++) { const y = r() * 512, rr = 3 + r() * 4; const gr = g.createRadialGradient(32, y, 0, 32, y, rr * 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(200,240,255,0)"); g.fillStyle = gr; g.beginPath(); g.ellipse(32, y, rr, rr * 1.6, 0, 0, TAU); g.fill(); }
  });
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  return t;
};
/** the boom SHIMMER over the alcove tiles (additive, 1024): scattered small glaze glints + short highlight dashes */
export const shimmerTex = () => clampT(ctex("shb_shimmer", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const r = rnd(41);
  for (let i = 0; i < 160; i++) {
    const x = r() * 1024, y = r() * 1024, s = 6 + r() * 16;
    const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(200,245,255,0)");
    g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s);
    if (i % 3 === 0) { g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); const L = 20 + r() * 40, h = r() < 0.5; g.moveTo(x, y); g.lineTo(x + (h ? L : 0), y + (h ? 0 : L)); g.stroke(); }
  }
}));
/** the showerhead's NOZZLE face (512): a chrome-grey disc with rings of rubber nozzles */
export const nozzleTex = () => clampT(ctex("shb_nozzle", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const c = 256, gr = g.createRadialGradient(c - 60, c - 60, 20, c, c, 256); gr.addColorStop(0, "#f4f6fa"); gr.addColorStop(0.6, "#b8c0cc"); gr.addColorStop(1, "#7a8494");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, 254, 0, TAU); g.fill();
  for (const [rad, n] of [[0, 1], [52, 8], [104, 14], [156, 20], [206, 26]] as const) for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU + rad * 0.01, x = c + Math.cos(a) * rad, y = c + Math.sin(a) * rad;
    g.fillStyle = "#3a4250"; g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.fillStyle = "#9aa4b4"; g.beginPath(); g.arc(x - 3, y - 3, 4, 0, TAU); g.fill();
  }
  ring(g, c, c, 250, 8, "#5a6270");
}));
/** the soap-film SHEEN for the big glossy bubbles on the suds (256): rainbow swirl, clear middle */
export const filmTex = () => clampT(ctex("shb_film", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const c = 128, cols = ["rgba(255,120,200,0.5)", "rgba(255,230,120,0.45)", "rgba(120,240,200,0.45)", "rgba(120,170,255,0.5)", "rgba(220,140,255,0.5)"];
  for (let k = 0; k < 5; k++) { g.strokeStyle = cols[k]; g.lineWidth = 14; g.beginPath(); g.arc(c, c, 112 - k * 6, (k * TAU) / 5 + 0.3, (k * TAU) / 5 + 2.2); g.stroke(); }
  ring(g, c, c, 120, 6, "rgba(255,255,255,0.7)");
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(c - 48, c - 52, 22, 12, -0.7, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(c + 50, c + 46, 7, 0, TAU); g.fill();
}));
