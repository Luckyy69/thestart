// OWNER: agent a (sets). "Breathe It Out" painted textures for the three places (all canvas, deterministic, NO words anywhere).
//   BED : honey floorboards, buttermilk wallpaper (a faint stencil of moons + stars), the teal dado, the braided oval RUG, the outside
//         views (NIGHT: navy sky, stars, roofs with warm windows, a round tree, the fence; DAWN: a pre-dawn blue going peach at the roofs;
//         MORNING: a clear sky, a warm low-sun glow at the left horizon, sunny roofs + a green garden), the friendly MOON, a glow star,
//         a wordless boat picture, a wordless "planets" poster.
//   LAB : warm pink plaster, honey wainscot, the scalloped frieze, the soft pink + cream checker floor, the pin-board chart (a drawn
//         blob diagram + squiggles, no words), a wordless gauge.
//   GYM : honey sprung boards with painted court lines, the cream block wall, the teal dado, the bright outside (unseen through the
//         left windows but SHARP if a camera ever turns).
import { ctex, rng } from "../bridge/paint";

const TAU = Math.PI * 2, INK = "#241726";
type G = CanvasRenderingContext2D;
const blots = (g: G, W: number, H: number, r: () => number, n: number, light: string, dark: string, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, rad = r0 + r() * (r1 - r0), c = r() < 0.5 ? light : dark;
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
};
const grain = (g: G, W: number, H: number, r: () => number, n: number, a: number, light = "255,250,240", dark = "90,50,40") => {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? light : dark},${a * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
};
const star5 = (g: G, x: number, y: number, R: number, r0 = 0.45, rot = -Math.PI / 2) => {
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU + rot, rr = k % 2 ? R * r0 : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
};

// ================================================================ THE BEDROOM
/** honey floorboards (planks along z), 2.4 x 2.4 m per repeat */
export const boardsTex = () => ctex("wtBoards", 1024, 1024, (g, r) => {
  const n = 10, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c99258", "#bc8650", "#d39c62", "#b57e48", "#c48c54"][i % 5]; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(100,55,20,0.17)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 7, 340, x - 7, 680, x + 3, 1024); g.stroke(); }
    g.fillStyle = "rgba(50,24,10,0.7)"; g.fillRect(i * w, 0, 3, 1024);
    const yj = r() * 1024; g.fillRect(i * w, yj, w, 3);
    for (const y of [yj + 16, yj - 16]) { g.fillStyle = "rgba(40,20,10,0.6)"; g.beginPath(); g.arc(i * w + 12, y, 3.5, 0, TAU); g.arc(i * w + w - 12, y, 3.5, 0, TAU); g.fill(); }
  }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(240,220,190,${0.04 + r() * 0.08})`; g.beginPath(); g.arc(r() * 1024, r() * 1024, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** buttermilk wallpaper (0.8 m per repeat): soft blotches + a faint, calm stencil of little moons + stars */
export const bedWallTex = () => ctex("wtBedWall", 512, 512, (g, r) => {
  g.fillStyle = "#f6dfae"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 24, "rgba(255,248,226,0.10)", "rgba(255,240,210,0.06)", 40, 120);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + 64 + (j % 2) * 64, y = j * 128 + 64;
    g.fillStyle = "rgba(226,168,96,0.32)";
    if ((i + j) % 2) { star5(g, x, y, 11); g.fill(); }
    else { g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.fillStyle = "#f6dfae"; g.beginPath(); g.arc(x + 6, y - 4, 10, 0, TAU); g.fill(); }
    g.fillStyle = "rgba(226,168,96,0.22)"; g.beginPath(); g.arc(x + 40, y + 34, 3, 0, TAU); g.fill();
  }
  grain(g, 512, 512, r, 600, 0.015, "255,250,240", "220,180,130");
});
/** the teal tongue-and-groove dado (1.2 m per repeat across, 0.9 m tall) */
export const bedDadoTex = () => ctex("wtBedDado", 512, 384, (g, r) => {
  g.fillStyle = "#5eaaa4"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 16; i++) {
    const x = i * 32; g.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,40,40,0.04)"; g.fillRect(x, 0, 32, 384);
    g.fillStyle = "rgba(20,60,60,0.55)"; g.fillRect(x, 0, 3, 384); g.fillStyle = "rgba(220,255,250,0.25)"; g.fillRect(x + 3, 0, 2, 384);
  }
  grain(g, 512, 384, r, 900, 0.05, "255,255,255", "10,40,40");
});
/** the braided OVAL rag rug (warm rings, a pale centre), alpha outside the oval */
export const bedRugTex = () => ctex("wtBedRug", 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  const cols = ["#b8564e", "#d89a5a", "#ecd2a4", "#c8705e", "#e2b878", "#f0dcb8", "#b86a58", "#e8c890", "#d88a6a", "#f2e0c0"];
  const n = cols.length;
  for (let i = 0; i < n; i++) {
    const k = 1 - i / n, rx = 508 * k, ry = 252 * k;
    g.fillStyle = cols[i]; g.beginPath(); g.ellipse(512, 256, rx, ry, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(70,30,20,0.35)"; g.lineWidth = 3; g.stroke();
    // the braid: little slanted dashes round each ring
    const m = Math.round(140 * k) + 20;
    for (let j = 0; j < m; j++) {
      const a = (j / m) * TAU, x = 512 + Math.cos(a) * (rx - 12 * (1 - 0.2 * k)), y = 256 + Math.sin(a) * (ry - 6);
      g.strokeStyle = `rgba(${r() < 0.5 ? "255,240,220" : "80,30,20"},0.22)`; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 4, y - 3); g.lineTo(x + 4, y + 3); g.stroke();
    }
  }
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(512, 256, 506, 250, 0, 0, TAU); g.stroke();
});
/** the far roofs + a round tree + the garden fence along the bottom of an outside view (u 0..W, ground line yG) */
const roofs = (g: G, W: number, H: number, seed: number, roof: string, wall: string, win: string | null, tree: string, fence: string, lawn: string) => {
  const q = rng(seed);
  g.fillStyle = lawn; g.fillRect(0, H * 0.84, W, H * 0.16);
  // a round tree on the right + a smaller one left
  g.fillStyle = tree; for (const [cx, cy, s] of [[W * 0.82, H * 0.62, W * 0.1], [W * 0.9, H * 0.68, W * 0.08], [W * 0.75, H * 0.7, W * 0.07], [W * 0.12, H * 0.72, W * 0.06]]) { g.beginPath(); g.arc(cx, cy, s, 0, TAU); g.fill(); }
  g.fillStyle = tree; g.fillRect(W * 0.815, H * 0.66, W * 0.016, H * 0.2);
  let x = -20;
  while (x < W + 40) {
    const w = W * (0.12 + q() * 0.08), h = H * (0.1 + q() * 0.06), yb = H * 0.84, yE = yb - h;
    g.fillStyle = wall; g.fillRect(x, yE, w, h);
    g.fillStyle = roof; g.beginPath(); g.moveTo(x - 6, yE + 2); g.lineTo(x + w / 2, yE - h * 0.55); g.lineTo(x + w + 6, yE + 2); g.closePath(); g.fill();
    g.fillRect(x + w * 0.68, yE - h * 0.5, w * 0.08, h * 0.35);
    if (win) { g.fillStyle = win; for (const fx of [0.22, 0.62]) if (q() < 0.75) g.fillRect(x + w * fx, yE + h * 0.3, w * 0.13, h * 0.28); }
    x += w + W * 0.012;
  }
  g.fillStyle = fence; g.fillRect(0, H * 0.86, W, H * 0.012);
  for (let i = 0; i < 40; i++) { const fx = (i / 40) * W + 4; g.beginPath(); g.moveTo(fx, H); g.lineTo(fx, H * 0.85); g.lineTo(fx + W * 0.008, H * 0.835); g.lineTo(fx + W * 0.016, H * 0.85); g.lineTo(fx + W * 0.016, H); g.fill(); }
};
/** the outside behind the bedroom window: "night" | "dawn" | "morning" (1024 x 768 = 5 x 3.75 m) */
export const outsideTex = (kind: "night" | "dawn" | "morning") => ctex("wtOut" + kind, 1024, 768, (g, r) => {
  const W = 1024, H = 768, sky = g.createLinearGradient(0, 0, 0, H * 0.84);
  if (kind === "night") { sky.addColorStop(0, "#0c1640"); sky.addColorStop(0.6, "#1e3274"); sky.addColorStop(1, "#3a5296"); }
  else if (kind === "dawn") { sky.addColorStop(0, "#2a3a7a"); sky.addColorStop(0.5, "#6a78b8"); sky.addColorStop(0.8, "#d8a0b0"); sky.addColorStop(1, "#ffc09a"); }
  else { sky.addColorStop(0, "#6aa4e8"); sky.addColorStop(0.45, "#a8ccf2"); sky.addColorStop(0.78, "#ffe0b0"); sky.addColorStop(1, "#ffd08a"); }
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  if (kind === "night") {
    for (let i = 0; i < 170; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + 0.65 * r()})`; g.beginPath(); g.arc(r() * W, r() * H * 0.62, 0.8 + r() * 2.2, 0, TAU); g.fill(); }
    for (const [x, y] of [[180, 120], [700, 90], [880, 260], [420, 200]]) { g.fillStyle = "rgba(255,250,220,0.9)"; star5(g, x, y, 7, 0.4); g.fill(); }
    // (QA fix C21) a SOFT moonlit wisp (blurred, faded ends), never a flat hard-edged streak in the pane
    { const wg = g.createLinearGradient(140, 0, 460, 0); wg.addColorStop(0, "rgba(150,170,230,0)"); wg.addColorStop(0.5, "rgba(150,170,230,0.16)"); wg.addColorStop(1, "rgba(150,170,230,0)");
      g.save(); g.filter = "blur(7px)"; g.fillStyle = wg; g.beginPath(); g.ellipse(300, 330, 160, 14, 0, 0, TAU); g.fill(); g.restore(); }
    roofs(g, W, H, 77, "#16204a", "#1c2852", "#ffc86a", "#16244a", "#24305e", "#141e40");
  } else if (kind === "dawn") {
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,250,230,${0.2 + 0.4 * r()})`; g.beginPath(); g.arc(r() * W, r() * H * 0.3, 0.8 + r() * 1.5, 0, TAU); g.fill(); }
    for (const [x, y, w] of [[260, 420, 220], [700, 380, 260]] as [number, number, number][]) { g.fillStyle = "rgba(255,190,190,0.45)"; g.beginPath(); g.ellipse(x, y, w / 2, 12, 0, 0, TAU); g.fill(); }
    roofs(g, W, H, 78, "#3a3a6a", "#4a4a7a", "#ffc86a", "#3a4670", "#4a4e7a", "#3a4a6a");
  } else {
    // the low sun glow just above the roofs at the LEFT (the disc itself is a separate mesh, sets_bed)
    const sun = g.createRadialGradient(W * 0.2, H * 0.66, 10, W * 0.2, H * 0.66, W * 0.55);
    sun.addColorStop(0, "rgba(255,248,215,0.95)"); sun.addColorStop(0.2, "rgba(255,226,160,0.6)"); sun.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = sun; g.fillRect(0, 0, W, H);
    for (const [x, y, w] of [[620, 200, 260], [850, 120, 200], [360, 140, 180]] as [number, number, number][]) {
      g.fillStyle = "rgba(255,236,220,0.75)"; g.beginPath(); g.ellipse(x, y, w / 2, 18, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,250,0.8)"; g.beginPath(); g.ellipse(x - 14, y - 8, w / 2.8, 10, 0, 0, TAU); g.fill();
    }
    roofs(g, W, H, 79, "#d86a5a", "#f4d6b0", null, "#5aa85a", "#f2e6cc", "#7cc86a");
    // a warm haze over the far roofs (low sun)
    const hz = g.createLinearGradient(0, H * 0.55, 0, H * 0.86); hz.addColorStop(0, "rgba(255,230,180,0)"); hz.addColorStop(1, "rgba(255,230,180,0.35)");
    g.fillStyle = hz; g.fillRect(0, H * 0.55, W, H * 0.31);
  }
});
/** the friendly MOON (a pale disc, soft craters, sleepy closed eyes + a small smile; a soft halo; alpha outside) */
export const moonTex = () => ctex("wtMoon", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const hal = g.createRadialGradient(256, 256, 90, 256, 256, 256); hal.addColorStop(0, "rgba(220,235,255,0.55)"); hal.addColorStop(1, "rgba(120,150,230,0)");
  g.fillStyle = hal; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fff6d6"; g.beginPath(); g.arc(256, 256, 120, 0, TAU); g.fill();
  g.fillStyle = "rgba(220,205,160,0.5)"; for (const [x, y, s] of [[-58, -50, 22], [62, -40, 14], [52, 62, 18], [-70, 40, 10]]) { g.beginPath(); g.arc(256 + x, 256 + y, s, 0, TAU); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(256, 256, 120, 0, TAU); g.stroke();
  g.lineCap = "round"; g.lineWidth = 7;
  for (const s of [-1, 1]) { g.beginPath(); g.arc(256 + s * 38, 236, 17, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
  g.beginPath(); g.arc(256, 268, 26, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  g.fillStyle = "rgba(255,150,150,0.45)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 64, 280, 16, 10, 0, 0, TAU); g.fill(); }
});
/** the morning sun disc (a soft-edged warm disc + a glow; alpha outside) */
export const sunTex = () => ctex("wtSun", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.32, "rgba(255,250,215,1)"); gr.addColorStop(0.4, "rgba(255,226,150,0.65)"); gr.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** a flat 5-point glow star (white; tinted by the material) */
export const glowStarTex = () => ctex("wtGStar", 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = "#ffffff"; star5(g, 64, 64, 58, 0.42); g.fill(); });
/** a wordless framed picture: a little sailing boat under a sun */
export const boatPicTex = () => ctex("wtBoatPic", 256, 320, (g) => {
  g.fillStyle = "#a8d8f0"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#ffd25a"; g.beginPath(); g.arc(190, 80, 34, 0, TAU); g.fill();
  g.fillStyle = "#3a7ac8"; g.fillRect(0, 210, 256, 110);
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 4; for (const y of [236, 262, 290]) { g.beginPath(); g.moveTo(20, y); g.bezierCurveTo(80, y - 8, 160, y + 8, 236, y); g.stroke(); }
  g.fillStyle = "#c84a3a"; g.beginPath(); g.moveTo(70, 205); g.lineTo(180, 205); g.lineTo(160, 232); g.lineTo(88, 232); g.closePath(); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(124, 90); g.lineTo(124, 198); g.lineTo(70, 198); g.closePath(); g.fill();
  g.fillStyle = "#ffe8a0"; g.beginPath(); g.moveTo(130, 110); g.lineTo(130, 198); g.lineTo(172, 198); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 314);
});
/** a wordless PLANETS poster (a ringed planet, a small red one, a rocket trail, stars) */
export const planetsTex = () => ctex("wtPlanets", 320, 420, (g, r) => {
  g.fillStyle = "#24306a"; g.fillRect(0, 0, 320, 420);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,250,220,${0.4 + 0.6 * r()})`; g.beginPath(); g.arc(r() * 320, r() * 420, 1 + r() * 1.6, 0, TAU); g.fill(); }
  g.fillStyle = "#f4b04a"; g.beginPath(); g.arc(160, 170, 70, 0, TAU); g.fill();
  g.strokeStyle = "#ffe2a0"; g.lineWidth = 10; g.beginPath(); g.ellipse(160, 170, 118, 26, -0.25, 0, TAU); g.stroke();
  g.fillStyle = "#e8604a"; g.beginPath(); g.arc(70, 330, 30, 0, TAU); g.fill();
  g.fillStyle = "#6ac8e8"; g.beginPath(); g.arc(250, 320, 22, 0, TAU); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 4; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(40, 60); g.bezierCurveTo(120, 40, 220, 80, 280, 40); g.stroke(); g.setLineDash([]);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 312, 412);
});

// ================================================================ THE FAT LAB
/** warm pink plaster (2 x 2 m tile): soft blotches, a faint trowel grain */
export const plasterTex = (key: string, base: string) => ctex("wtLabPl" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, "rgba(255,240,230,0.06)", "rgba(150,60,80,0.03)", 60, 160);
  grain(g, 512, 512, r, 1200, 0.025, "255,250,245", "120,50,70");
});
/** honey wainscot panels (1.2 m per repeat across, 0.9 m tall) */
export const wainTex = () => ctex("wtLabWain", 512, 384, (g, r) => {
  g.fillStyle = "#c88a4a"; g.fillRect(0, 0, 512, 384);
  for (let k = 0; k < 30; k++) { g.strokeStyle = "rgba(110,60,20,0.16)"; g.lineWidth = 2; g.beginPath(); const y = r() * 384; g.moveTo(0, y); g.bezierCurveTo(170, y + 8, 340, y - 8, 512, y + 3); g.stroke(); }
  for (const x of [0, 256]) {
    g.fillStyle = "#b47838"; g.beginPath(); g.roundRect(x + 26, 40, 204, 300, 14); g.fill();
    g.strokeStyle = "rgba(70,36,10,0.7)"; g.lineWidth = 5; g.beginPath(); g.roundRect(x + 26, 40, 204, 300, 14); g.stroke();
    g.fillStyle = "rgba(255,226,170,0.28)"; g.fillRect(x + 32, 46, 192, 7);
    g.fillStyle = "rgba(60,30,10,0.25)"; g.fillRect(x + 32, 326, 192, 8);
  }
});
/** the scalloped frieze under the cornice (no words): pink scallops + gold dots, 1.6 m per repeat */
export const friezeTex = () => ctex("wtLabFrieze", 512, 64, (g) => {
  g.fillStyle = "#e88a98"; g.fillRect(0, 0, 512, 64);
  g.fillStyle = "#d8a83a"; g.fillRect(0, 0, 512, 7); g.fillRect(0, 57, 512, 7);
  for (let i = 0; i < 8; i++) {
    const x = i * 64 + 32;
    g.fillStyle = "#ffd2d8"; g.beginPath(); g.arc(x, 20, 22, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(120,40,60,0.6)"; g.lineWidth = 3; g.beginPath(); g.arc(x, 20, 22, 0, Math.PI); g.stroke();
    g.fillStyle = "#f4c84a"; g.beginPath(); g.arc(x + 32, 44, 5, 0, TAU); g.fill();
  }
});
/** soft pink + cream checker tiles (0.5 m tiles; 1 m per repeat), low contrast, a soft sheen */
export const labTileTex = () => ctex("wtLabTile", 512, 512, (g, r) => {
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = (i + j) % 2 ? "#f2c4c0" : "#fbe8d8"; g.fillRect(i * 256, j * 256, 256, 256);
    const gr = g.createLinearGradient(i * 256, j * 256, i * 256 + 256, j * 256 + 256); gr.addColorStop(0, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(160,80,90,0.06)");
    g.fillStyle = gr; g.fillRect(i * 256, j * 256, 256, 256);
  }
  g.fillStyle = "rgba(150,90,90,0.55)"; for (const p of [0, 256]) { g.fillRect(p, 0, 4, 512); g.fillRect(0, p, 512, 4); }
  grain(g, 512, 512, r, 1400, 0.05, "255,255,255", "140,70,80");
});
/** the pin-board: cork + a drawn BLOB DIAGRAM (a yellow blob with arrows to little C+O trios) + squiggle charts + a bar chart; no words */
export const chartTex = () => ctex("wtLabChart", 768, 560, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 768, 560); grain(g, 768, 560, r, 3000, 0.18, "255,230,190", "90,50,20");
  const paper = (x: number, y: number, w: number, h: number, rot: number, draw: () => void) => {
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-w / 2, -h / 2);
    g.fillStyle = "rgba(60,30,10,0.25)"; g.fillRect(6, 8, w, h); g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); draw();
    g.fillStyle = "#e8443a"; g.beginPath(); g.arc(w / 2, 12, 9, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.restore();
  };
  paper(40, 40, 380, 300, -0.03, () => {   // the blob diagram
    g.fillStyle = "#ffd84a"; g.beginPath(); g.ellipse(110, 170, 70, 62, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(110 + s * 22, 158, 7, 0, TAU); g.fill(); }
    g.lineWidth = 4; g.beginPath(); g.arc(110, 178, 18, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    g.strokeStyle = "#3a6ad0"; g.lineWidth = 6;
    for (const [y, big] of [[90, true], [170, true], [250, false]] as [number, boolean][]) {
      g.beginPath(); g.moveTo(195, 170 + (y - 170) * 0.3); g.lineTo(260, y); g.stroke();
      g.beginPath(); g.moveTo(260, y); g.lineTo(246, y - 10); g.moveTo(260, y); g.lineTo(248, y + 12); g.stroke();
      if (big) { g.fillStyle = "#333"; g.beginPath(); g.arc(305, y, 13, 0, TAU); g.fill(); g.fillStyle = "#e8443a"; for (const s of [-1, 1]) { g.beginPath(); g.arc(305 + s * 26, y, 11, 0, TAU); g.fill(); } }
      else { g.fillStyle = "#6ac8f0"; g.beginPath(); g.moveTo(305, y - 18); g.quadraticCurveTo(322, y + 6, 305, y + 12); g.quadraticCurveTo(288, y + 6, 305, y - 18); g.fill(); }
      g.strokeStyle = "#3a6ad0";
    }
  });
  paper(460, 50, 260, 200, 0.04, () => {   // a squiggle line chart (falling)
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 20); g.lineTo(30, 170); g.lineTo(240, 170); g.stroke();
    g.strokeStyle = "#e8443a"; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 50);
    for (let i = 1; i <= 10; i++) g.lineTo(40 + i * 19, 50 + i * 10 + 12 * Math.sin(i * 1.7)); g.stroke();
  });
  paper(470, 300, 240, 210, -0.05, () => {   // a bar chart
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(26, 30); g.lineTo(26, 180); g.lineTo(220, 180); g.stroke();
    const cols = ["#3a6ad0", "#e8a03a", "#5aa870", "#e8443a"];
    [130, 95, 60, 30].forEach((h, i) => { g.fillStyle = cols[i]; g.fillRect(44 + i * 44, 178 - h, 30, h); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(44 + i * 44, 178 - h, 30, h); });
  });
  paper(90, 380, 300, 140, 0.02, () => {   // squiggle "notes"
    g.strokeStyle = "rgba(40,40,90,0.75)"; g.lineWidth = 3;
    for (let k = 0; k < 4; k++) { g.beginPath(); const y = 36 + k * 26; g.moveTo(22, y); for (let x = 22; x < 270 - (k % 2) * 60; x += 12) g.lineTo(x, y + 4 * Math.sin(x * 0.35 + k)); g.stroke(); }
  });
  g.strokeStyle = "#8a5428"; g.lineWidth = 22; g.strokeRect(11, 11, 746, 538); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(2, 2, 764, 556);
});
/** a wordless brass GAUGE face */
export const gaugeTex = (v: number) => ctex("wtGauge" + v, 256, 256, (g) => {
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 104, 0, TAU); g.fill(); g.lineWidth = 4; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 14; g.strokeStyle = "#3cae5a"; g.beginPath(); g.arc(128, 128, 76, a0, a0 + (a1 - a0) * 0.6); g.stroke();
  g.strokeStyle = "#f0b83a"; g.beginPath(); g.arc(128, 128, 76, a0 + (a1 - a0) * 0.6, a0 + (a1 - a0) * 0.8); g.stroke();
  g.strokeStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 76, a0 + (a1 - a0) * 0.8, a1); g.stroke();
  for (let i = 0; i <= 10; i++) { const a = a0 + ((a1 - a0) * i) / 10; g.strokeStyle = INK; g.lineWidth = i % 5 ? 3 : 5; g.beginPath(); g.moveTo(128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); g.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.stroke(); }
  const na = a0 + (a1 - a0) * (v ? 0.35 : 0.62);
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 74, 128 + Math.sin(na) * 74); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill();
});
/** the golden morning sky seen up the windpipe (a warm bright disc, unlit) */
export const pipeSkyTex = () => ctex("wtPipeSky", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "#fffbe8"); gr.addColorStop(0.45, "#ffe6a8"); gr.addColorStop(0.85, "#ffc48a"); gr.addColorStop(1, "#f89a90");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

// ================================================================ THE GYM
/** honey sprung boards (planks along x), 2.4 m per repeat */
export const gymFloorTex = () => ctex("wtGymFloor", 1024, 1024, (g, r) => {
  const n = 12, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#e0b070", "#d6a464", "#e8b878", "#d0a060", "#dcac6c"][i % 5]; g.fillRect(0, i * w, 1024, w);
    for (let k = 0; k < 7; k++) { g.strokeStyle = "rgba(120,70,20,0.13)"; g.lineWidth = 2; g.beginPath(); const y = i * w + 6 + r() * (w - 12); g.moveTo(0, y); g.bezierCurveTo(340, y + 5, 680, y - 5, 1024, y + 2); g.stroke(); }
    g.fillStyle = "rgba(80,40,10,0.55)"; g.fillRect(0, i * w, 1024, 2);
    const xj = r() * 1024; g.fillRect(xj, i * w, 2, w);
  }
  // a glossy varnish streak
  for (let i = 0; i < 6; i++) { const y = r() * 1024; const gr = g.createLinearGradient(0, y - 40, 0, y + 40); gr.addColorStop(0, "rgba(255,240,210,0)"); gr.addColorStop(0.5, "rgba(255,240,210,0.08)"); gr.addColorStop(1, "rgba(255,240,210,0)"); g.fillStyle = gr; g.fillRect(0, y - 40, 1024, 80); }
});
/** painted block wall: cream blocks (0.4 x 0.2 m, 1.6 x 1.6 m per repeat) with soft mortar lines */
export const blockTex = (key: string, base: string, line: string) => ctex("wtGymBlock" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 20, "rgba(255,255,255,0.04)", "rgba(120,100,80,0.025)", 40, 120);
  g.fillStyle = line;
  for (let j = 0; j < 8; j++) { g.fillRect(0, j * 64, 512, 4); for (let i = 0; i < 4; i++) g.fillRect(i * 128 + (j % 2) * 64, j * 64, 4, 64); }
  grain(g, 512, 512, r, 1200, 0.05, "255,255,255", "100,80,60");
});
/** the bright outside past the gym's tall left windows: a pale sky, a warm low-sun glow, a hedge + far trees */
export const gymOutTex = () => ctex("wtGymOut", 1024, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, "#8ab8ec"); sky.addColorStop(0.6, "#ffe2b0"); sky.addColorStop(1, "#ffd090");
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  const sun = g.createRadialGradient(300, 380, 10, 300, 380, 420); sun.addColorStop(0, "rgba(255,250,220,0.95)"); sun.addColorStop(1, "rgba(255,210,150,0)");
  g.fillStyle = sun; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#6aa860"; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(i * 80 + 20, 430, 60, 0, TAU); g.fill(); }
  g.fillStyle = "#5a9a52"; g.fillRect(0, 440, 1024, 72);
});
