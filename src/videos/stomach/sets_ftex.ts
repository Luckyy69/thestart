// OWNER: agent a (sets). "Puppet Fingers" painted textures (all canvas, deterministic, cached by key "fgX...", <= 2048, NO words):
//   KITCHEN: pale sage plaster, the honey tongue-and-groove dado, the cream + teal splashback tiles, the outside view through the window
//            (MORNING: a clear sky, the low sun glow at the left over the roofs, a green garden + fence; DUSK: an orange -> violet sky, the
//            red sun sliver on the roofline, violet roofs with warm lit windows), the low sun disc, a wordless clock face, a wordless
//            fruit print, a checked tea towel.
//   THEATRE: the warm pink MUSCLE-FIBRE drapery (soft vertical striations + sinew-cream highlights: cute, never anatomical), the deep
//            blue star-velvet backdrop (the ivory strings read against it), the red velvet, honey stage planks, the apron panels
//            (cream + gold + red), the wine house carpet with a gold diamond, the ivory bone beam.
import { ctex, rng } from "../bridge/paint";

const TAU = Math.PI * 2, INK = "#241726";
type G = CanvasRenderingContext2D;
/** soft blotches wrapped so the tile stays seamless */
const blots = (g: G, W: number, H: number, r: () => number, n: number, rgb: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, rad = r0 + r() * (r1 - r0), c = rgb[Math.floor(r() * rgb.length)], a = a0 + r() * (a1 - a0);
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) {
      if (x + ox + rad < 0 || x + ox - rad > W || y + oy + rad < 0 || y + oy - rad > H) continue;
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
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

// ================================================================ THE KITCHEN
/** pale SAGE plaster (1 m per repeat): calm, soft trowel blotches + a fine grain (the calm wall behind BEAN's head) */
export const kWallTex = () => ctex("fgKWall", 512, 512, (g, r) => {
  g.fillStyle = "#cfe0c0"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 40, ["240,248,226", "180,206,170", "226,236,206"], 0.06, 0.14, 50, 150);
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, l = 30 + r() * 60; g.strokeStyle = `rgba(255,255,240,${0.05 + r() * 0.06})`; g.lineWidth = 6 + r() * 8; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * 0.5, y - 8, x + l, y + 3); g.stroke(); }
  grain(g, 512, 512, r, 900, 0.03, "255,255,245", "90,120,80");
});
/** the honey tongue-and-groove DADO (1.2 m across per repeat, 0.9 m tall) */
export const kDadoTex = () => ctex("fgKDado", 512, 384, (g, r) => {
  g.fillStyle = "#d8a462"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 16; i++) {
    const x = i * 32; g.fillStyle = ["rgba(255,230,180,0.10)", "rgba(120,60,20,0.06)", "rgba(255,220,160,0.05)"][i % 3]; g.fillRect(x, 0, 32, 384);
    for (let k = 0; k < 3; k++) { g.strokeStyle = "rgba(120,64,24,0.14)"; g.lineWidth = 1.5; g.beginPath(); const xx = x + 6 + r() * 20; g.moveTo(xx, 0); g.bezierCurveTo(xx + 4, 130, xx - 4, 250, xx + 2, 384); g.stroke(); }
    g.fillStyle = "rgba(80,40,14,0.6)"; g.fillRect(x, 0, 3, 384); g.fillStyle = "rgba(255,236,200,0.3)"; g.fillRect(x + 3, 0, 2, 384);
  }
  grain(g, 512, 384, r, 900, 0.05, "255,240,210", "90,50,20");
});
/** the SPLASHBACK tiles (0.6 m per repeat = 4 x 4 tiles): glossy cream tiles, a few teal + a sun-yellow accent, grey grout */
export const kTileTex = () => ctex("fgKTile", 512, 512, (g, r) => {
  g.fillStyle = "#b8b0a0"; g.fillRect(0, 0, 512, 512);
  const n = 4, s = 512 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const acc = (i * 3 + j * 5) % 7, col = acc === 0 ? "#6ab8b0" : acc === 3 ? "#f2c862" : "#f6efe0";
    const x = i * s + 4, y = j * s + 4, w = s - 8;
    g.fillStyle = col; g.fillRect(x, y, w, w);
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, "rgba(255,255,255,0.35)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,0.06)");
    g.fillStyle = gr; g.fillRect(x, y, w, w);
    g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(x + 10, y + 10, w * 0.3, 5);
    if (acc === 0) { g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 5; g.beginPath(); g.arc(x + w / 2, y + w / 2, w * 0.22, 0, TAU); g.stroke(); }
  }
  grain(g, 512, 512, r, 400, 0.03);
});
/** the far roofs, trees + garden fence along the bottom of the kitchen view */
const roofs = (g: G, W: number, H: number, seed: number, c: { roof: string; wall: string; win: string | null; tree: string; tree2: string; fence: string; lawn: string; ink: string }) => {
  const q = rng(seed);
  // the far line of round trees behind the roofs
  for (let i = 0; i < 14; i++) { const x = (i / 13) * W, y = H * (0.58 + 0.03 * Math.sin(i * 1.7)), s = W * (0.05 + q() * 0.03); g.fillStyle = c.tree2; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  let x = -30;
  while (x < W + 40) {
    const w = W * (0.13 + q() * 0.08), h = H * (0.11 + q() * 0.06), yb = H * 0.8, yE = yb - h;
    g.fillStyle = c.wall; g.fillRect(x, yE, w, h);
    g.fillStyle = c.roof; g.beginPath(); g.moveTo(x - 8, yE + 2); g.lineTo(x + w / 2, yE - h * 0.6); g.lineTo(x + w + 8, yE + 2); g.closePath(); g.fill();
    g.strokeStyle = c.ink; g.lineWidth = 3; g.stroke();
    g.fillStyle = c.roof; g.fillRect(x + w * 0.7, yE - h * 0.52, w * 0.09, h * 0.38); g.strokeRect(x + w * 0.7, yE - h * 0.52, w * 0.09, h * 0.38);
    if (c.win) { for (const fx of [0.2, 0.6]) if (q() < 0.8) { g.fillStyle = c.win; g.fillRect(x + w * fx, yE + h * 0.3, w * 0.15, h * 0.3); g.strokeRect(x + w * fx, yE + h * 0.3, w * 0.15, h * 0.3); } }
    g.strokeRect(x, yE, w, h);
    x += w + W * 0.015;
  }
  g.fillStyle = c.lawn; g.fillRect(0, H * 0.8, W, H * 0.2);
  // a round garden tree right + a bush left
  for (const [cx, cy, s] of [[W * 0.8, H * 0.6, W * 0.1], [W * 0.88, H * 0.66, W * 0.08], [W * 0.73, H * 0.67, W * 0.07]] as [number, number, number][]) { g.fillStyle = c.tree; g.beginPath(); g.arc(cx, cy, s, 0, TAU); g.fill(); g.strokeStyle = c.ink; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = c.tree; g.fillRect(W * 0.795, H * 0.64, W * 0.018, H * 0.2);
  g.fillStyle = c.tree; g.beginPath(); g.ellipse(W * 0.1, H * 0.82, W * 0.1, H * 0.06, 0, 0, TAU); g.fill();
  // the picket fence
  g.fillStyle = c.fence; g.fillRect(0, H * 0.84, W, H * 0.014);
  for (let i = 0; i < 44; i++) { const fx = (i / 44) * W + 4; g.beginPath(); g.moveTo(fx, H); g.lineTo(fx, H * 0.83); g.lineTo(fx + W * 0.008, H * 0.815); g.lineTo(fx + W * 0.016, H * 0.83); g.lineTo(fx + W * 0.016, H); g.fill(); }
};
/** the view through the kitchen window: "day" (the low morning sun) | "dusk" (1024 x 768 = 4.4 x 3.3 m; the sun glow sits at the
 *  LEFT just over the roofs: the disc itself is a separate mesh pinned inside the opening) */
export const kViewTex = (kind: "day" | "dusk") => ctex("fgKView" + kind, 1024, 768, (g, r) => {
  const W = 1024, H = 768, sky = g.createLinearGradient(0, 0, 0, H * 0.8);
  if (kind === "day") { sky.addColorStop(0, "#5e9ce6"); sky.addColorStop(0.45, "#a2c8f0"); sky.addColorStop(0.8, "#ffe2b4"); sky.addColorStop(1, "#ffd08a"); }
  else { sky.addColorStop(0, "#2a2c6e"); sky.addColorStop(0.4, "#6a4a9a"); sky.addColorStop(0.72, "#e8708a"); sky.addColorStop(1, "#ff9a5a"); }
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const sx = W * 0.24, sy = H * 0.66, sun = g.createRadialGradient(sx, sy, 8, sx, sy, W * 0.55);
  if (kind === "day") { sun.addColorStop(0, "rgba(255,250,220,0.95)"); sun.addColorStop(0.2, "rgba(255,228,160,0.6)"); sun.addColorStop(1, "rgba(255,200,140,0)"); }
  else { sun.addColorStop(0, "rgba(255,200,120,0.95)"); sun.addColorStop(0.25, "rgba(255,130,90,0.5)"); sun.addColorStop(1, "rgba(255,110,90,0)"); }
  g.fillStyle = sun; g.fillRect(0, 0, W, H);
  if (kind === "day") {
    for (const [x, y, w] of [[640, 190, 260], [880, 120, 200], [380, 130, 180]] as [number, number, number][]) {
      g.fillStyle = "rgba(255,240,226,0.8)"; g.beginPath(); g.ellipse(x, y, w / 2, 18, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,250,0.85)"; g.beginPath(); g.ellipse(x - 14, y - 8, w / 2.8, 10, 0, 0, TAU); g.fill();
    }
    // two little birds far right
    g.strokeStyle = INK; g.lineWidth = 3; for (const [bx, by] of [[760, 280], [790, 262]]) { g.beginPath(); g.moveTo(bx - 10, by); g.quadraticCurveTo(bx - 4, by - 7, bx, by); g.quadraticCurveTo(bx + 4, by - 7, bx + 10, by); g.stroke(); }
    roofs(g, W, H, 91, { roof: "#d86a5a", wall: "#f6dcb8", win: "#8ac0e8", tree: "#5aa85a", tree2: "#8cc488", fence: "#f6ecd6", lawn: "#7cc86a", ink: "#5a3a3a" });
    const hz = g.createLinearGradient(0, H * 0.5, 0, H * 0.82); hz.addColorStop(0, "rgba(255,230,180,0)"); hz.addColorStop(1, "rgba(255,230,180,0.3)");
    g.fillStyle = hz; g.fillRect(0, H * 0.5, W, H * 0.32);
  } else {
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,250,230,${0.3 + 0.5 * r()})`; g.beginPath(); g.arc(r() * W, r() * H * 0.3, 0.8 + r() * 1.6, 0, TAU); g.fill(); }
    for (const [x, y, w] of [[620, 300, 300], [860, 230, 220], [300, 250, 200]] as [number, number, number][]) { g.fillStyle = "rgba(255,150,140,0.5)"; g.beginPath(); g.ellipse(x, y, w / 2, 14, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(255,200,170,0.4)"; g.beginPath(); g.ellipse(x - 10, y - 6, w / 3, 7, 0, 0, TAU); g.fill(); }
    roofs(g, W, H, 91, { roof: "#4a3a6a", wall: "#6a4e7a", win: "#ffc864", tree: "#3a3a62", tree2: "#54487a", fence: "#7a6a8e", lawn: "#3e3a62", ink: "#241a3a" });
  }
});
/** a soft sun disc (alpha outside) */
export const kSunTex = () => ctex("fgKSun", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.42, "rgba(255,246,210,1)"); gr.addColorStop(0.5, "rgba(255,220,150,0.6)"); gr.addColorStop(0.75, "rgba(255,200,130,0.18)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the wall clock face: cream, twelve ink ticks, two hands at ~8:05 (morning), no numbers */
export const kClockTex = () => ctex("fgKClock", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#fff8e8"; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill();
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.strokeStyle = INK; g.lineWidth = k % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); g.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110); g.stroke(); }
  g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(TAU * (8.08 / 12) - Math.PI / 2) * 56, 128 + Math.sin(TAU * (8.08 / 12) - Math.PI / 2) * 56); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(TAU * (5 / 60) - Math.PI / 2) * 84, 128 + Math.sin(TAU * (5 / 60) - Math.PI / 2) * 84); g.stroke();
  g.fillStyle = "#e8504a"; g.beginPath(); g.arc(128, 128, 9, 0, TAU); g.fill();
});
/** a wordless framed fruit print (a pear + a lemon on a soft ground) */
export const kPrintTex = () => ctex("fgKPrint", 256, 320, (g) => {
  g.fillStyle = "#f8ecd4"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#f2d8b0"; g.fillRect(24, 24, 208, 272);
  g.fillStyle = "#9ac86a"; g.beginPath(); g.ellipse(110, 196, 46, 58, 0.1, 0, TAU); g.fill(); g.beginPath(); g.arc(118, 128, 30, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(110, 196, 46, 58, 0.1, 0, TAU); g.stroke();
  g.fillStyle = "#6a4a2a"; g.fillRect(116, 84, 6, 22);
  g.fillStyle = "#ffd84a"; g.beginPath(); g.ellipse(176, 236, 34, 24, -0.3, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.ellipse(96, 170, 10, 18, 0.2, 0, TAU); g.fill();
});
/** a red-checked tea towel */
export const kTowelTex = () => ctex("fgKTowel", 256, 256, (g) => {
  g.fillStyle = "#fbf4ea"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(224,72,66,0.45)"; g.fillRect(i * 32, 0, 14, 256); g.fillRect(0, i * 32, 256, 14); }
  g.fillStyle = "#e04842"; g.fillRect(0, 220, 256, 14);
});

// ================================================================ THE PUPPET THEATRE
/** the warm pink MUSCLE-FIBRE drapery (1 m across x 2 m tall per repeat): soft vertical striations in rose + coral, thin sinew-cream
 *  highlight threads, a gentle shimmer: cosy + cute (it reads as a plush fabric wall, never as meat) */
export const tMuscleTex = () => ctex("fgTMuscle", 512, 1024, (g, r) => {
  g.fillStyle = "#e88896"; g.fillRect(0, 0, 512, 1024);
  for (let x = 0; x < 512; x += 2) {
    const k = 0.5 + 0.5 * Math.sin(x * 0.061) * Math.sin(x * 0.013 + 1.3);
    g.fillStyle = `rgba(${k > 0.5 ? "255,190,196" : "190,80,104"},${0.18 * Math.abs(k - 0.5) * 2 + 0.03})`; g.fillRect(x, 0, 2, 1024);
  }
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, w = 1.5 + r() * 2.5, a = 0.18 + r() * 0.25;
    g.strokeStyle = `rgba(255,236,224,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, 0);
    for (let y = 0; y <= 1024; y += 64) g.lineTo(x + Math.sin(y * 0.006 + i) * 5, y);
    g.stroke();
  }
  for (let i = 0; i < 40; i++) { const x = r() * 512; g.strokeStyle = `rgba(160,56,84,${0.12 + r() * 0.12})`; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(x + Math.sin(y * 0.005 + i * 2) * 4, y); g.stroke(); }
  blots(g, 512, 1024, r, 18, ["255,210,214", "200,90,110"], 0.05, 0.1, 80, 200);
  grain(g, 512, 1024, r, 1200, 0.04, "255,240,240", "120,30,50");
});
/** the BLUE STAR-VELVET backdrop (1 m tile): a deep cornflower velvet with soft vertical sheen + a sparse stencil of tiny gold stars */
export const tBlueVelvetTex = () => ctex("fgTBlueVel", 512, 512, (g, r) => {
  g.fillStyle = "#2c3c96"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    const gr = g.createLinearGradient(x, 0, x + 64, 0);
    gr.addColorStop(0, "rgba(14,18,64,0.4)"); gr.addColorStop(0.45, "rgba(110,130,230,0.22)"); gr.addColorStop(0.56, "rgba(150,170,255,0.14)"); gr.addColorStop(1, "rgba(14,18,64,0.4)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
  }
  grain(g, 512, 512, r, 4000, 0.06, "200,210,255", "0,0,30");
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + 64 + (j % 2) * 64, y = j * 128 + 64;
    g.fillStyle = "rgba(240,200,110,0.55)"; star5(g, x % 512, y, 9, 0.42); g.fill();
    g.fillStyle = "rgba(240,200,110,0.35)"; g.beginPath(); g.arc((x + 46) % 512, y + 38, 2.5, 0, TAU); g.fill();
  }
});
/** the RED VELVET (1 m tile): crimson with soft vertical sheen + a crushed-pile noise */
export const tRedVelvetTex = () => ctex("fgTRedVel", 512, 512, (g, r) => {
  g.fillStyle = "#b8182e"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    const gr = g.createLinearGradient(x, 0, x + 64, 0);
    gr.addColorStop(0, "rgba(92,8,20,0.42)"); gr.addColorStop(0.42, "rgba(230,70,84,0.3)"); gr.addColorStop(0.55, "rgba(255,130,130,0.2)"); gr.addColorStop(1, "rgba(92,8,20,0.42)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
  }
  grain(g, 512, 512, r, 5000, 0.05, "255,200,200", "40,0,10");
});
/** honey STAGE PLANKS running across x (1.6 m per repeat): warm boards, nail pairs, a soft polish */
export const tPlankTex = () => ctex("fgTPlank", 1024, 1024, (g, r) => {
  const n = 9, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#d8a464", "#c89458", "#e0ae6c", "#c08a50", "#d09c5e"][i % 5]; g.fillRect(0, i * h, 1024, h);
    for (let k = 0; k < 7; k++) { g.strokeStyle = "rgba(110,60,20,0.16)"; g.lineWidth = 2; g.beginPath(); const y = i * h + 6 + r() * (h - 12); g.moveTo(0, y); g.bezierCurveTo(340, y + 6, 680, y - 6, 1024, y + 2); g.stroke(); }
    g.fillStyle = "rgba(60,30,12,0.7)"; g.fillRect(0, i * h, 1024, 3);
    const xj = r() * 1024; g.fillRect(xj, i * h, 3, h);
    for (const x of [xj + 16, xj - 16]) { g.fillStyle = "rgba(50,24,10,0.6)"; g.beginPath(); g.arc(x, i * h + 12, 3.5, 0, TAU); g.arc(x, i * h + h - 12, 3.5, 0, TAU); g.fill(); }
  }
  grain(g, 1024, 1024, r, 2400, 0.05, "255,240,210", "80,40,10");
});
/** the APRON panels (1.6 m per repeat x 0.8 m): cream panels with a gold bead + a red inset + a tiny painted star, a dark plinth */
export const tApronTex = () => ctex("fgTApron", 1024, 512, (g, r) => {
  g.fillStyle = "#f4e2bc"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 4; i++) {
    const x = i * 256 + 22, y = 70, w = 212, h = 330;
    g.fillStyle = "#c8243a"; g.fillRect(x, y, w, h);
    g.strokeStyle = "#e8b84a"; g.lineWidth = 12; g.strokeRect(x, y, w, h);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 7, y - 7, w + 14, h + 14); g.strokeRect(x + 7, y + 7, w - 14, h - 14);
    g.fillStyle = "#e8b84a"; star5(g, x + w / 2, y + h / 2, 34, 0.44); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(0,0,0,0.12)"); g.fillStyle = gr; g.fillRect(x + 8, y + 8, w - 16, h - 16);
  }
  g.fillStyle = "#e8b84a"; g.fillRect(0, 0, 1024, 26); g.fillStyle = INK; g.fillRect(0, 26, 1024, 4);
  g.fillStyle = "#5a2030"; g.fillRect(0, 440, 1024, 72); g.fillStyle = INK; g.fillRect(0, 436, 1024, 5);
  grain(g, 1024, 512, r, 1500, 0.03);
});
/** the HOUSE CARPET (1 m tile): deep wine with a soft gold diamond trellis */
export const tCarpetTex = () => ctex("fgTCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#5a1e32"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(232,184,74,0.32)"; g.lineWidth = 6;
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 256, 0); g.lineTo(k * 256 + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * 256 + 512, 0); g.lineTo(k * 256, 512); g.stroke(); }
  for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512], [256, 0], [0, 256], [512, 256], [256, 512]]) { g.fillStyle = "rgba(232,184,74,0.4)"; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); }
  grain(g, 512, 512, r, 3000, 0.06, "255,200,210", "20,0,10");
});
/** the IVORY BONE of the two overhead beams (1 m tile): cream with a soft blush mottle + fine wavy grain */
export const tBoneTex = () => ctex("fgTBone", 512, 512, (g, r) => {
  g.fillStyle = "#f2e6d2"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, ["255,250,236", "232,196,186", "214,206,236"], 0.08, 0.16, 40, 120);
  for (let k = 0; k < 18; k++) { const y = r() * 512; g.strokeStyle = `rgba(180,140,120,${0.1 + r() * 0.1})`; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + k) * 6); g.stroke(); }
  grain(g, 512, 512, r, 800, 0.04);
});
