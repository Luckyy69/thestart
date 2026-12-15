// OWNER: agent a (sets). "Bones" painted canvas textures (cached by key "bnT...", <= 1024, deterministic, NO words, v 0 = canvas top):
//   PARK : the park lawn (soft blotches, tuft dabs, clover), the far valley fields patchwork, a falling LEAF card (from upside sets_udtex).
//   BONE : THE HONEYCOMB BONE BRICKS (rounded cream blocks in running bond, round honey pores, chunky ink grout: the SAME brick as body's
//          living brick / new bricks), the vault variant (a touch warmer), the warm sandy PLANK floor, a chalk X mark, the calm plaster
//          patch of THE PLAN CORNER (a soft rounded panel), a big round "pore" niche decal.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const INK = "rgba(36,23,38,0.9)";
const blob = (g: G, x: number, y: number, r: number, col: string, a: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col.replace("A", String(a))); gr.addColorStop(1, col.replace("A", "0"));
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
/** soft mottling that tiles (blobs wrapped round the edges) */
const mottle = (g: G, W: number, H: number, r: () => number, n: number, rad: [number, number], light: string, dark: string, a: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, rr0 = rad[0] + r() * (rad[1] - rad[0]), c = r() > 0.5 ? light : dark;
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) if (x + dx > -rr0 && x + dx < W + rr0 && y + dy > -rr0 && y + dy < H + rr0) blob(g, x + dx, y + dy, rr0, c, a);
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ============================================================ THE PARK
/** the park lawn: 1024 px = 2 m: soft painted blotches + short tuft dabs + clover dots */
export const lawnTex = () => ctex("bnTLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#80c24c"; g.fillRect(0, 0, 1024, 1024);
  mottle(g, 1024, 1024, r, 26, [120, 300], "rgba(176,224,100,A)", "rgba(70,140,52,A)", 0.3);
  g.lineCap = "round";
  for (let i = 0; i < 1700; i++) {
    const x = r() * 1024, y = r() * 1024, h = 8 + r() * 12, lean = (r() - 0.5) * 6, light = r() < 0.45;
    g.strokeStyle = light ? "rgba(200,238,124,0.45)" : "rgba(62,128,48,0.42)"; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x - 3 + lean, y - h); g.lineTo(x, y); g.lineTo(x + 3 + lean, y - h * 0.8); g.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const x = r() * 1024, y = r() * 1024;
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.3; g.fillStyle = "rgba(80,150,60,0.75)"; g.beginPath(); g.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 6, 0, TAU); g.fill(); }
  }
});
/** the far valley fields: a patchwork of soft greens + golds with hedgerow lines */
export const fieldsTex = () => ctex("bnTFields", 1024, 1024, (g, r) => {
  const cols = ["#96c86c", "#a8cc78", "#c4d080", "#88ba68", "#d8cc90", "#a0c87a"];
  g.fillStyle = "#8cc060"; g.fillRect(0, 0, 1024, 1024);
  const n = 8;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i * 1024) / n + (r() - 0.5) * 30, y = (j * 1024) / n + (r() - 0.5) * 30;
    g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, 1024 / n + 30, 1024 / n + 30);
  }
  g.strokeStyle = "rgba(70,120,70,0.45)"; g.lineWidth = 5;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo((i * 1024) / n, 0); g.lineTo((i * 1024) / n + 20, 1024); g.stroke(); g.beginPath(); g.moveTo(0, (i * 1024) / n); g.lineTo(1024, (i * 1024) / n - 20); g.stroke(); }
  mottle(g, 1024, 1024, r, 20, [100, 260], "rgba(255,240,200,A)", "rgba(60,100,60,A)", 0.15);
});
/** a little falling LEAF (ink outline, warm green-gold, a midrib), transparent background */
export const leafTex = (v: number) => ctex("bnTLeaf" + v, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  g.save(); g.translate(64, 64); g.rotate(-0.5);
  const leaf = () => { g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(34, -30, 30, 26, 0, 50); g.bezierCurveTo(-30, 26, -34, -30, 0, -50); g.closePath(); };
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 9; leaf(); g.stroke();
  g.fillStyle = v ? "#f0b040" : "#8ccc48"; leaf(); g.fill();
  g.fillStyle = v ? "rgba(255,230,140,0.7)" : "rgba(210,240,140,0.7)"; g.beginPath(); g.ellipse(-8, -12, 9, 22, 0.1, 0, TAU); g.fill();
  g.strokeStyle = v ? "#b06a20" : "#4a8a2a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -42); g.lineTo(0, 58); g.stroke();
  g.restore();
});

// ============================================================ THE BONE SITE
/** THE HONEYCOMB BONE BRICKS: 1024 px = 1.2 m square (4 bricks of 0.3 m per row, 8 courses of 0.15 m, running bond): rounded cream blocks
 *  with a soft top-left highlight + bottom-right AO, 3-5 round honey PORES each (a darker rim + a soft inner shade), chunky ink grout. key
 *  "wall" / "vault" (the vault a touch warmer + deeper so the room reads as a cosy vault). */
export const boneBrickTex = (key: "wall" | "vault" = "wall") => ctex("bnTBrick" + key, 1024, 1024, (g, r) => {
  const vault = key === "vault";
  const grout = vault ? "#8a5a34" : "#9a6a3e";
  g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
  const BW = 256, BH = 128, gap = 9;
  const bases = vault ? ["#f2d6a4", "#eed0a0", "#f4dcae", "#ecc898"] : ["#f8e8c6", "#f4e0ba", "#faeccf", "#f2dcb4"];
  for (let j = 0; j < 8; j++) {
    const off = j % 2 ? BW / 2 : 0;
    for (let i = -1; i < 5; i++) {
      const x = i * BW + off + gap / 2, y = j * BH + gap / 2, w = BW - gap, h = BH - gap;
      const col = bases[Math.floor(r() * bases.length)];
      // the rounded block
      g.fillStyle = col; rr(g, x, y, w, h, 26); g.fill();
      g.save(); rr(g, x, y, w, h, 26); g.clip();
      const sh = g.createLinearGradient(x, y, x + w * 0.3, y + h);
      sh.addColorStop(0, "rgba(255,252,236,0.55)"); sh.addColorStop(0.45, "rgba(255,250,230,0)"); sh.addColorStop(1, "rgba(150,96,40,0.28)");
      g.fillStyle = sh; g.fillRect(x, y, w, h);
      // round honey pores (never on the block edge)
      const np = 2 + Math.floor(r() * 2);
      for (let k = 0; k < np; k++) {
        const pr = 9 + r() * 13, px = x + 26 + r() * (w - 52), py = y + 24 + r() * (h - 48);
        g.fillStyle = "rgba(206,150,80,0.9)"; g.beginPath(); g.arc(px, py, pr, 0, TAU); g.fill();
        g.fillStyle = "rgba(176,112,50,0.75)"; g.beginPath(); g.arc(px + pr * 0.18, py + pr * 0.22, pr * 0.72, 0, TAU); g.fill();
        g.fillStyle = "rgba(255,240,200,0.6)"; g.beginPath(); g.arc(px - pr * 0.25, py - pr * 0.35, pr * 0.28, 0, TAU); g.fill();
        g.strokeStyle = "rgba(110,66,30,0.45)"; g.lineWidth = 3; g.beginPath(); g.arc(px, py, pr, 0, TAU); g.stroke();
      }
      for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,235" : "160,110,60"},${0.08 + r() * 0.1})`; g.beginPath(); g.arc(x + r() * w, y + r() * h, 1.5 + r() * 2.5, 0, TAU); g.fill(); }
      g.restore();
      g.strokeStyle = INK; g.lineWidth = 6; rr(g, x, y, w, h, 26); g.stroke();
    }
  }
});
/** the warm sandy PLANK floor: 1024 px = 1.6 m, 6 planks running along v (= world z), soft grain, warm gaps */
export const plankTex = () => ctex("bnTPlank", 1024, 1024, (g, r) => {
  const n = 6, w = 1024 / n;
  const cols = ["#e0b070", "#d8a868", "#e6b878", "#d2a060", "#dcac6c", "#e2b474"];
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[i]; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(140,84,36,${0.12 + r() * 0.12})`; g.lineWidth = 2 + r() * 2; g.beginPath(); const x = i * w + 10 + r() * (w - 20); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 340, x - 8, 680, x + 4, 1024); g.stroke(); }
    g.fillStyle = "rgba(255,236,190,0.22)"; g.fillRect(i * w + 6, 0, 8, 1024);
    // plank ends (staggered) + two dowel dots
    const e = (i * 397) % 1024;
    g.fillStyle = "rgba(90,50,20,0.75)"; g.fillRect(i * w, e, w, 5);
    for (const dx of [0.3, 0.7]) { g.fillStyle = "rgba(120,70,30,0.7)"; g.beginPath(); g.arc(i * w + w * dx, (e + 22) % 1024, 6, 0, TAU); g.fill(); }
    g.fillStyle = "rgba(90,50,20,0.85)"; g.fillRect(i * w, 0, 5, 1024);
  }
  mottle(g, 1024, 1024, r, 30, [60, 180], "rgba(255,236,200,A)", "rgba(120,70,30,A)", 0.1);
});
/** a chalk X mark (transparent): two soft chalky strokes */
export const chalkXTex = () => ctex("bnTChalkX", 256, 256, (g, r) => {
  g.clearRect(0, 0, 256, 256);
  g.lineCap = "round";
  for (const [a, b, c, d] of [[40, 44, 216, 212], [214, 40, 44, 214]]) {
    for (let k = 0; k < 5; k++) {
      g.strokeStyle = `rgba(255,252,240,${0.22 + r() * 0.18})`; g.lineWidth = 16 - k * 2;
      const j = () => (r() - 0.5) * 6;
      g.beginPath(); g.moveTo(a + j(), b + j()); g.lineTo(c + j(), d + j()); g.stroke();
    }
  }
});
/** the calm plaster patch of THE PLAN CORNER (4.0 x 2.0 m panel, 1024 x 512): smooth warm cream plaster, very soft mottling, a rounded
 *  honey border band (no pores: calm behind the board, the counter + the poster) */
export const calmTex = () => ctex("bnTCalm", 1024, 512, (g, r) => {
  g.fillStyle = "#c69456"; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#f6e6c6"; rr(g, 10, 10, 1004, 492, 40); g.fill();
  mottle(g, 1024, 512, r, 24, [60, 160], "rgba(255,250,236,A)", "rgba(200,160,110,A)", 0.12);
  g.strokeStyle = INK; g.lineWidth = 7; rr(g, 10, 10, 1004, 492, 40); g.stroke();
  g.strokeStyle = "rgba(190,140,80,0.5)"; g.lineWidth = 5; rr(g, 30, 30, 964, 452, 28); g.stroke();
});
/** a big round PORE niche (transparent outside the circle): a deep honey dish with an ink rim + a soft highlight */
export const poreTex = () => ctex("bnTPore", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(140, 146, 10, 128, 128, 116);
  gr.addColorStop(0, "#a86a30"); gr.addColorStop(0.7, "#c8884a"); gr.addColorStop(1, "#e8b878");
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 116, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,240,200,0.55)"; g.beginPath(); g.ellipse(96, 84, 26, 16, -0.6, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 116, 0, TAU); g.stroke();
});
