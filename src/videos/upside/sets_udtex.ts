// OWNER: agent a (sets). "Upside Down" painted canvas textures (cached by key "udT...", <= 2048, deterministic, NO words, v 0 = canvas top):
//   PARK  : the park lawn (soft blotches, tuft dabs, clover), the far valley fields patchwork, a falling LEAF card.
//   EYE   : plum-red quilted VELVET (tufted diamonds + brass buttons), pleated curtain velvet, the warm honey cinema floorboards, the red
//           RUNNER (gold edge bands), the soft cream ceiling with a gold rosette, the warm "light beyond the lens" backdrop.
//   STUDY : deep green STRIPED wallpaper (+ a tiny gold sprig), mahogany WAINSCOT panels, the moulded cream CEILING coffers (it is "the
//           floor" after THE ROLL), the burgundy RUG, the violet DUSK VIEW (rooftops, chimneys, a first star), book spines (no titles).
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
    const x = r() * W, y = r() * H, rr = rad[0] + r() * (rad[1] - rad[0]), c = r() > 0.5 ? light : dark;
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) if (x + dx > -rr && x + dx < W + rr && y + dy > -rr && y + dy < H + rr) blob(g, x + dx, y + dy, rr, c, a);
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ============================================================ THE PARK
/** the park lawn: 1024 px = 2 m: soft painted blotches + short tuft dabs + clover dots */
export const lawnTex = () => ctex("udTLawn", 1024, 1024, (g, r) => {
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
export const fieldsTex = () => ctex("udTFields", 1024, 1024, (g, r) => {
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
export const leafTex = (v: number) => ctex("udTLeaf" + v, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  g.save(); g.translate(64, 64); g.rotate(-0.5);
  const leaf = () => { g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(34, -30, 30, 26, 0, 50); g.bezierCurveTo(-30, 26, -34, -30, 0, -50); g.closePath(); };
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 9; leaf(); g.stroke();
  g.fillStyle = v ? "#f0b040" : "#8ccc48"; leaf(); g.fill();
  g.fillStyle = v ? "rgba(255,230,140,0.7)" : "rgba(210,240,140,0.7)"; g.beginPath(); g.ellipse(-8, -12, 9, 22, 0.1, 0, TAU); g.fill();
  g.strokeStyle = v ? "#b06a20" : "#4a8a2a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -42); g.lineTo(0, 58); g.stroke();
  g.restore();
});

// ============================================================ THE EYE CINEMA
/** plum-red QUILTED velvet: 512 px = 0.6 m: tufted diamonds (soft pillows), tiny brass buttons at the tufts, a gentle nap sheen */
export const quiltTex = () => ctex("udTQuilt", 512, 512, (g, r) => {
  g.fillStyle = "#9a2a4a"; g.fillRect(0, 0, 512, 512);
  const s = 128;
  for (let j = -1; j <= 4; j++) for (let i = -1; i <= 4; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = j * (s / 2) * 1 + s / 4;
    const gr = g.createRadialGradient(cx - 10, cy - 14, 4, cx, cy, s * 0.62);
    gr.addColorStop(0, "rgba(220,96,126,0.55)"); gr.addColorStop(0.55, "rgba(170,50,84,0.25)"); gr.addColorStop(1, "rgba(70,10,36,0.45)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - s / 2); g.lineTo(cx + s / 2, cy); g.lineTo(cx, cy + s / 2); g.lineTo(cx - s / 2, cy); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(60,8,30,0.5)"; g.lineWidth = 3;
  for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * s + 512, 0); g.lineTo(k * s, 512); g.stroke(); }
  for (let j = 0; j <= 8; j++) for (let i = 0; i <= 4; i++) {
    const x = i * s + (j % 2 ? s / 2 : 0), y = j * (s / 2);
    g.fillStyle = "#a8782a"; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(x - 2, y - 2, 3.5, 0, TAU); g.fill();
  }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,200,210" : "40,0,20"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** pleated curtain velvet: vertical folds (512 px = 0.5 m), deep crimson with warm highlights */
export const pleatTex = () => ctex("udTPleat", 512, 512, (g, r) => {
  g.fillStyle = "#b8304a"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    const gr = g.createLinearGradient(x, 0, x + 64, 0);
    gr.addColorStop(0, "rgba(90,8,30,0.5)"); gr.addColorStop(0.4, "rgba(230,80,100,0.3)"); gr.addColorStop(0.55, "rgba(255,140,150,0.22)"); gr.addColorStop(1, "rgba(90,8,30,0.5)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
  }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,210,210" : "40,0,10"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2, 4); }
});
/** warm honey cinema floorboards (1 m tile) */
export const cinemaFloorTex = () => ctex("udTCinFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#a8683a", "#9a5e34", "#b07040", "#a26238"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 7; k++) { g.strokeStyle = "rgba(60,26,8,0.22)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(255,220,170,0.12)"; g.fillRect(i * w + 4, 0, 6, 512);
    g.fillStyle = "rgba(40,16,4,0.8)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
});
/** the red RUNNER (0.9 m wide x 1 m per tile): crimson, two gold edge bands, a little gold diamond chain down the middle */
export const runnerTex = () => ctex("udTRunner", 512, 512, (g, r) => {
  g.fillStyle = "#c8304a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#8a1a30"; g.fillRect(0, 0, 40, 512); g.fillRect(472, 0, 40, 512);
  g.fillStyle = "#e8b84a"; g.fillRect(40, 0, 16, 512); g.fillRect(456, 0, 16, 512);
  for (let y = 0; y < 512; y += 128) { g.fillStyle = "#e8b84a"; g.beginPath(); g.moveTo(256, y + 20); g.lineTo(296, y + 64); g.lineTo(256, y + 108); g.lineTo(216, y + 64); g.closePath(); g.fill();
    g.fillStyle = "#8a1a30"; g.beginPath(); g.arc(256, y + 64, 12, 0, TAU); g.fill(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,200,200" : "40,0,10"},${r() * 0.06})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** the soft cream-rose ceiling plaster (tileable, 1 m) */
export const cinemaCeilTex = () => ctex("udTCinCeil", 512, 512, (g, r) => {
  g.fillStyle = "#e8b8a8"; g.fillRect(0, 0, 512, 512);
  mottle(g, 512, 512, r, 30, [50, 140], "rgba(255,230,210,A)", "rgba(170,100,110,A)", 0.16);
});
/** the gold ceiling ROSETTE (round, petals + a centre boss), transparent background */
export const rosetteTex = (gold = "#e8b84a", dark = "#a8782a", key = "C") => ctex("udTRosette" + key, 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.translate(256, 256);
  g.lineJoin = "round";
  for (let k = 0; k < 16; k++) {
    g.save(); g.rotate((k / 16) * TAU);
    g.fillStyle = k % 2 ? dark : gold; g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(48, -120, 40, -220, 0, -240); g.bezierCurveTo(-40, -220, -48, -120, 0, -60); g.fill(); g.stroke();
    g.restore();
  }
  g.fillStyle = gold; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 80, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,246,200,0.8)"; g.beginPath(); g.arc(-22, -24, 26, 0, TAU); g.fill();
  g.setTransform(1, 0, 0, 1, 0, 0);
});
/** the warm light beyond THE LENS WINDOW (a soft golden glow, brighter centre: what shows if the glass is ever clear) */
export const beyondTex = () => ctex("udTBeyond", 512, 512, (g) => {
  const gr = g.createRadialGradient(256, 240, 10, 256, 256, 300);
  gr.addColorStop(0, "#fff6d8"); gr.addColorStop(0.4, "#ffd890"); gr.addColorStop(1, "#f0a060");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
});

// ============================================================ THE STUDY
/** deep green STRIPED wallpaper (512 px = 0.64 m wide x 1024 px = 1.28 m tall, tileable): broad + narrow stripes, a tiny gold sprig in
 *  the broad stripe, soft aged mottling */
export const stripeTex = () => ctex("udTStripe", 512, 1024, (g, r) => {
  g.fillStyle = "#2e6a4a"; g.fillRect(0, 0, 512, 1024);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#3c7c58"; g.fillRect(x + 8, 0, 64, 1024);
    g.fillStyle = "rgba(216,176,90,0.55)"; g.fillRect(x + 84, 0, 5, 1024); g.fillRect(x + 110, 0, 5, 1024);
    g.fillStyle = "#24583c"; g.fillRect(x + 90, 0, 20, 1024);
  }
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + 40, y = j * 128 + (i % 2 ? 64 : 0) + 40;
    g.fillStyle = "rgba(226,186,100,0.6)";
    g.beginPath(); g.moveTo(x, y - 18); g.bezierCurveTo(x + 13, y - 6, x + 11, y + 8, x, y + 18); g.bezierCurveTo(x - 11, y + 8, x - 13, y - 6, x, y - 18); g.fill();
    g.fillStyle = "rgba(180,60,60,0.55)"; g.beginPath(); g.arc(x, y, 4.5, 0, TAU); g.fill();
  }
  mottle(g, 512, 1024, r, 24, [80, 200], "rgba(120,180,140,A)", "rgba(10,30,20,A)", 0.12);
});
/** mahogany WAINSCOT: raised panels (512 px = 0.8 m wide x 0.95 m), a top rail line */
export const wainTex = () => ctex("udTWain", 512, 608, (g, r) => {
  g.fillStyle = "#5a2e18"; g.fillRect(0, 0, 512, 608);
  for (let i = 0; i < 1600; i++) { g.strokeStyle = `rgba(30,10,2,${0.05 + r() * 0.1})`; g.lineWidth = 2; const y = r() * 608, x = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + r() * 60, y + (r() - 0.5) * 4); g.stroke(); }
  for (const x0 of [24, 280]) {
    g.fillStyle = "#6e3a1e"; rr(g, x0, 70, 208, 470, 10); g.fill();
    g.fillStyle = "rgba(255,200,140,0.16)"; rr(g, x0 + 4, 74, 200, 10, 5); g.fill(); g.fillRect(x0 + 4, 74, 10, 460);
    g.fillStyle = "rgba(20,6,0,0.4)"; g.fillRect(x0 + 4, 528, 200, 10); g.fillRect(x0 + 194, 78, 10, 456);
    g.strokeStyle = "rgba(20,6,0,0.85)"; g.lineWidth = 4; rr(g, x0, 70, 208, 470, 10); g.stroke();
    g.strokeStyle = "rgba(20,6,0,0.4)"; g.lineWidth = 3; rr(g, x0 + 26, 100, 156, 410, 8); g.stroke();
  }
});
/** the moulded cream CEILING (1 m coffers: raised borders with a gold bead + a soft centre), tileable, 512 px = 1 m; reads as a lovely
 *  patterned "floor" after THE ROLL */
export const coffersTex = () => ctex("udTCoffer", 512, 512, (g, r) => {
  g.fillStyle = "#e8d6b4"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#f6e8cc"; rr(g, 40, 40, 432, 432, 18); g.fill();
  const gr = g.createRadialGradient(256, 256, 20, 256, 256, 230); gr.addColorStop(0, "rgba(255,250,236,0.8)"); gr.addColorStop(1, "rgba(200,170,130,0.25)");
  g.fillStyle = gr; rr(g, 52, 52, 408, 408, 14); g.fill();
  g.strokeStyle = "rgba(120,90,50,0.55)"; g.lineWidth = 5; rr(g, 40, 40, 432, 432, 18); g.stroke();
  g.strokeStyle = "rgba(200,150,60,0.8)"; g.lineWidth = 6; rr(g, 64, 64, 384, 384, 12); g.stroke();
  g.fillStyle = "rgba(200,150,60,0.75)";
  for (let k = 0; k < 4; k++) { g.save(); g.translate(256, 256); g.rotate((k / 4) * TAU + Math.PI / 4);
    g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(22, -90, 16, -126, 0, -138); g.bezierCurveTo(-16, -126, -22, -90, 0, -60); g.fill(); g.restore(); }
  g.beginPath(); g.arc(256, 256, 22, 0, TAU); g.fill();
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#c8a060"; g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fill(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(120,90,60,${r() * 0.06})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** warm dark oak floorboards (1 m tile, 512) */
export const studyBoardsTex = () => ctex("udTBoards", 512, 512, (g, r) => {
  const n = 5, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#7a4628", "#6c3e22", "#84502e", "#704024"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(30,14,4,0.22)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(255,210,160,0.1)"; g.fillRect(i * w + 4, 0, 6, 512);
    g.fillStyle = "rgba(15,6,2,0.8)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
});
/** the burgundy RUG (2.1 x 1.8 m, 1024 x 878): burgundy field, a navy-gold border, a central medallion, cream fringe */
export const rugTex = () => ctex("udTRug", 1024, 878, (g, r) => {
  const W = 1024, H = 878;
  g.fillStyle = "#efe0bc"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#24305e"; g.fillRect(24, 24, W - 48, H - 48);
  g.fillStyle = "#8a2a3a"; g.fillRect(84, 84, W - 168, H - 168);
  for (let x = 40; x < W - 40; x += 44) for (const y of [54, H - 54]) { g.fillStyle = "#e0b050"; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); }
  for (let y = 84; y < H - 84; y += 44) for (const x of [54, W - 54]) { g.fillStyle = "#e0b050"; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); }
  g.save(); g.translate(W / 2, H / 2);
  for (const [s, c] of [[200, "#24305e"], [160, "#e0b050"], [120, "#2e6a5a"], [70, "#f0e0b8"], [34, "#8a2a3a"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -s * 0.8); g.lineTo(s * 1.3, 0); g.lineTo(0, s * 0.8); g.lineTo(-s * 1.3, 0); g.closePath(); g.fill(); }
  g.restore();
  for (const [x, y] of [[180, 160], [W - 180, 160], [180, H - 160], [W - 180, H - 160]]) { g.fillStyle = "#e0b050"; g.beginPath(); g.arc(x, y, 30, 0, TAU); g.fill(); g.fillStyle = "#24305e"; g.beginPath(); g.arc(x, y, 14, 0, TAU); g.fill(); }
  for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "20,10,10"},${r() * 0.07})`; g.fillRect(r() * W, r() * H, 3, 3); }
  g.strokeStyle = "rgba(240,230,200,0.9)"; g.lineWidth = 3; for (let y = 0; y < H; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(18, y + 3); g.stroke(); g.beginPath(); g.moveTo(W, y); g.lineTo(W - 18, y + 3); g.stroke(); }
});
/** the violet DUSK view through the tall window (1.0 x 1.5 m, 512 x 768): a deep violet -> rose sky, a first star, soft far rooftops +
 *  chimneys in a deeper violet with a few warm lit windows (no text) */
export const duskViewTex = () => ctex("udTDuskView", 512, 768, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 768);
  sky.addColorStop(0, "#3a3a8a"); sky.addColorStop(0.45, "#6a5aa8"); sky.addColorStop(0.75, "#c07ab0"); sky.addColorStop(0.92, "#f0a8a8");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 768);
  // the first star (a soft 4-point twinkle) + a few faint ones
  const st = (x: number, y: number, s: number, a: number) => { g.fillStyle = `rgba(255,250,220,${a})`; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s * 0.8, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s * 0.8, y); g.quadraticCurveTo(x, y, x, y - s); g.fill(); blob(g, x, y, s * 1.6, "rgba(255,240,200,A)", a * 0.5); };
  st(360, 150, 26, 1);
  for (let i = 0; i < 7; i++) st(40 + r() * 430, 40 + r() * 300, 5 + r() * 4, 0.5 + r() * 0.3);
  // the far rooftops + chimneys
  let x = -10;
  while (x < 530) {
    const w = 70 + r() * 70, h = 120 + r() * 110, y = 768 - h, pitch = r() < 0.6;
    g.fillStyle = "#3a2c62";
    g.beginPath(); g.moveTo(x, 768); g.lineTo(x, y + (pitch ? 30 : 0)); if (pitch) g.lineTo(x + w / 2, y - 20); g.lineTo(x + w, y + (pitch ? 30 : 0)); g.lineTo(x + w, 768); g.closePath(); g.fill();
    if (r() < 0.7) { const cx = x + 12 + r() * (w - 36); g.fillRect(cx, y - 40 + (pitch ? 10 : 0), 18, 50); g.fillStyle = "#4a3a72"; g.fillRect(cx - 3, y - 44 + (pitch ? 10 : 0), 24, 8); }
    for (let k = 0; k < 3; k++) if (r() < 0.45) { g.fillStyle = "#ffd27a"; g.fillRect(x + 10 + r() * (w - 30), y + 50 + r() * (h - 80), 12, 16); }
    x += w + 2;
  }
  g.fillStyle = "rgba(58,44,98,0.5)"; g.fillRect(0, 740, 512, 28);
});
