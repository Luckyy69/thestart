// OWNER: agent a (sets). Canvas textures for "The Room Keeps Spinning" (all cached by key "dz..."; <= 2048): the pearly BONE
// of the inner-ear cavern (tileable), the ballet STAGE (sprung deck with a grey dance floor + spike tape, the CYCLORAMA
// with its painted moonlit skyline, black stage cloth, the red velvet), a generic BALLET POSTER, the fallen-cushion
// pattern. Painted in the house style (soft mottling, ink contours, tiny speckles). v 0 = top of the canvas.
import { ctex } from "../bridge/paint";
import { G, rrect, noise, star } from "./sets_kit";
import { txt } from "./sets_btex";

const TAU = Math.PI * 2;
const INK = "#2a1626";
/** draw a soft blob that wraps round a w x h tile (so the texture tiles) */
const wrapBlob = (g: G, x: number, y: number, r: number, rgb: string, a: number, w: number, h: number) => {
  for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
    const cx = x + dx, cy = y + dy;
    if (cx + r < 0 || cx - r > w || cy + r < 0 || cy - r > h) continue;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
};
const wrapStroke = (g: G, pts: [number, number][], w: number, h: number, col: string, lw: number) => {
  g.strokeStyle = col; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round";
  for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))); g.stroke();
  }
};

/** the pearly BONE of the cavern (3.2 m tile, tileable): cream + blush mottling, pearl (lilac / aqua) sheen blobs, painted
 *  wavy contour lines, tiny pearl speckles. variant: 0 wall, 1 floor (wetter, bluer), 2 ceiling (blusher) */
export const boneTex = (variant: 0 | 1 | 2 = 0) => ctex("dzBone" + variant, 1024, 1024, (g, r) => {
  const S = 1024, base = ["#e6d6c6", "#e0d0c8", "#e4cdc2"][variant];
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 46; i++) wrapBlob(g, r() * S, r() * S, 90 + r() * 200, "230,172,170", 0.06 + r() * 0.07, S, S);          // blush
  for (let i = 0; i < 30; i++) wrapBlob(g, r() * S, r() * S, 70 + r() * 150, "255,248,226", 0.1 + r() * 0.1, S, S);            // cream
  for (let i = 0; i < 26; i++) wrapBlob(g, r() * S, r() * S, 60 + r() * 130, r() < 0.6 ? "168,152,236" : "150,222,226", 0.1 + r() * 0.1, S, S); // pearl sheen
  if (variant === 1) for (let i = 0; i < 12; i++) wrapBlob(g, r() * S, r() * S, 120 + r() * 160, "140,196,226", 0.12, S, S);
  // painted contour lines (wavy, soft rose-brown)
  for (let k = 0; k < 20; k++) {
    const pts: [number, number][] = [];
    let x = r() * S, y = r() * S; const a = r() * TAU, len = 90 + r() * 170;
    for (let j = 0; j <= 10; j++) { const u = j / 10; pts.push([x + Math.cos(a) * len * u + Math.sin(u * 5 + k) * 26, y + Math.sin(a) * len * u + Math.cos(u * 4 + k * 2) * 22]); }
    wrapStroke(g, pts, S, S, `rgba(176,116,124,${0.16 + r() * 0.14})`, 3 + r() * 3);
  }
  noise(g, 0, 0, S, S, r, 5200, 0.05);
  for (let i = 0; i < 90; i++) { const x = r() * S, y = r() * S, rad = 2 + r() * 4; wrapBlob(g, x, y, rad * 2.2, "255,255,255", 0.5, S, S); }
});

/** the cavern's cut face (slab edge / floor lip): a pink flesh section with a cream bone rind (1 m tile) */
export const fleshCutTex = () => ctex("dzFlesh", 512, 512, (g, r) => {
  g.fillStyle = "#e89aa2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) wrapBlob(g, r() * 512, r() * 512, 50 + r() * 90, r() < 0.5 ? "255,190,190" : "206,98,122", 0.28, 512, 512);
  for (let i = 0; i < 40; i++) { const x = r() * 512, y = r() * 512; wrapBlob(g, x, y, 10 + r() * 16, "255,236,226", 0.55, 512, 512); }
  noise(g, 0, 0, 512, 512, r, 1800, 0.06);
  g.fillStyle = "#f6e6d0"; g.fillRect(0, 0, 512, 56); g.fillRect(0, 456, 512, 56);
  g.strokeStyle = "rgba(120,60,70,0.4)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 56); g.lineTo(512, 56); g.moveTo(0, 456); g.lineTo(512, 456); g.stroke();
});

/** the black stage cloth (legs + borders): near-black navy serge with vertical fold shading (1 m tile) */
export const stageBlackTex = () => ctex("dzBlack", 256, 512, (g, r) => {
  g.fillStyle = "#171a2a"; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "rgba(0,0,10,0.5)"); gr.addColorStop(0.5, "rgba(120,130,190,0.16)"); gr.addColorStop(1, "rgba(0,0,10,0.5)"); g.fillStyle = gr; g.fillRect(x, 0, 32, 512); }
  noise(g, 0, 0, 256, 512, r, 1400, 0.06);
});

/** the deck (9 x 6.6 m, NOT tiled, uv 0..1; u = x -4.5..4.5, v 0 = upstage z -5.2 .. 1 = apron z 1.4): honey boards all round,
 *  a grey-blue dance floor (marley) in the middle with white + yellow SPIKE TAPE marks (crosses, an L, centre line) + scuffs */
export const deckTex = () => ctex("dzDeck", 2048, 1500, (g, r) => {
  const W = 2048, H = 1500;
  g.fillStyle = "#8c5c34"; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 62) {                                                           // boards running along x
    const s = (r() - 0.5) * 0.16; g.fillStyle = `rgba(${s > 0 ? "255,214,150" : "70,36,12"},${Math.abs(s) * 1.4})`; g.fillRect(0, y, W, 60);
    g.fillStyle = "rgba(50,26,10,0.5)"; g.fillRect(0, y, W, 3);
    for (let x = r() * 300; x < W; x += 340 + r() * 400) { g.fillStyle = "rgba(50,26,10,0.45)"; g.fillRect(x, y, 3, 62); }
  }
  noise(g, 0, 0, W, H, r, 7000, 0.05);
  // the dance floor
  const x0 = 220, x1 = W - 220, y0 = 150, y1 = H - 110;
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "#5c5870"); gr.addColorStop(1, "#78728a");
  g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let i = 0; i < 40; i++) wrapBlob(g, x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 80 + r() * 160, r() < 0.5 ? "255,255,255" : "40,50,90", 0.07, W * 3, H * 3);
  g.strokeStyle = "rgba(20,26,50,0.55)"; g.lineWidth = 5;
  for (let x = x0 + 100; x < x1; x += 100 + 0) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }  // marley seams (every 1.5 m ~ 100 px/ 0.22 m: faint)
  g.strokeStyle = "#1c2240"; g.lineWidth = 8; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
  // spike tape: a centre line + marks
  const cx = W / 2, cy = y0 + (y1 - y0) * 0.62;
  g.fillStyle = "rgba(246,246,240,0.8)"; g.fillRect(cx - 5, y0, 10, (y1 - y0) * 0.9);
  const cross = (x: number, y: number, col: string, s = 34) => { g.fillStyle = col; g.fillRect(x - s, y - 7, s * 2, 14); g.fillRect(x - 7, y - s, 14, s * 2); };
  cross(cx, cy, "#ffe14a", 50); cross(cx - 360, cy - 150, "#ff7ab0"); cross(cx + 360, cy - 150, "#6ad4ff"); cross(cx - 360, cy + 190, "#ffffff"); cross(cx + 360, cy + 190, "#9aff8a");
  g.fillStyle = "#ffffff"; g.fillRect(cx + 600, cy + 120, 90, 14); g.fillRect(cx + 676, cy + 120, 14, 90);                           // an L
  g.fillStyle = "#ff7ab0"; g.fillRect(cx - 700, cy - 40, 80, 14);
  // scuffs
  g.strokeStyle = "rgba(255,255,255,0.16)"; g.lineWidth = 4; g.lineCap = "round";
  for (let i = 0; i < 70; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), a = r() * TAU, l = 30 + r() * 80; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5 + 12, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  // a sheen band toward the front
  const sh = g.createLinearGradient(0, H * 0.55, 0, H); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(255,255,255,0.1)"); g.fillStyle = sh; g.fillRect(0, H * 0.55, W, H * 0.45);
});

/** the CYCLORAMA (11.2 x 9.5 m, uv 0..1, v 0 = top): a soft deep-indigo -> cool-teal gradient, stars, thin cloud streaks, a big
 *  pale moon halo, and a painted moonlit SKYLINE (rooftops, a clock tower, lit windows, a dome) at the base */
export const cycTex = () => ctex("dzCyc", 2048, 1740, (g, r) => {
  const W = 2048, H = 1740;
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, "#14204e"); gr.addColorStop(0.35, "#26408a"); gr.addColorStop(0.62, "#3f6cb4"); gr.addColorStop(0.82, "#7fb0d6"); gr.addColorStop(1, "#d8c2c8");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // cloud streaks
  for (let i = 0; i < 16; i++) {
    const y = H * (0.18 + r() * 0.58), x = r() * W, w = 300 + r() * 600, hgt = 22 + r() * 40;
    const cg = g.createRadialGradient(x, y, 0, x, y, w / 2); cg.addColorStop(0, "rgba(226,214,240,0.2)"); cg.addColorStop(1, "rgba(226,214,240,0)");
    g.save(); g.translate(x, y); g.scale(1, hgt / (w / 2)); g.translate(-x, -y); g.fillStyle = cg; g.fillRect(x - w / 2, y - w / 2, w, w); g.restore();
  }
  // stars (upper half)
  for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H * 0.55, s = 1.5 + r() * 3.2; g.fillStyle = `rgba(255,250,226,${0.45 + r() * 0.5})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(255,246,206,0.9)"; star(g, r() * W, r() * H * 0.45, 12 + r() * 10, 4, 4, 0); g.fill(); }
  // the painted moon halo (the flown moon prop hangs in front)
  wrapBlob(g, W * 0.72, H * 0.3, 360, "236,236,255", 0.28, W * 4, H * 4);
  // the skyline: 3 layers of rooftops, far to near, with lit windows
  const base = H;
  const layer = (top: number, col: string, win: number, seed: number) => {
    const rr = ((s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; })(seed);
    let x = -20;
    g.fillStyle = col;
    while (x < W + 20) {
      const bw = 70 + rr() * 150, bh = top * (0.55 + rr() * 0.6);
      g.fillStyle = col; g.fillRect(x, base - bh, bw, bh);
      const roof = rr();
      if (roof < 0.3) { g.beginPath(); g.moveTo(x - 6, base - bh); g.lineTo(x + bw / 2, base - bh - 40 - rr() * 40); g.lineTo(x + bw + 6, base - bh); g.fill(); }
      else if (roof < 0.45) { g.beginPath(); g.arc(x + bw / 2, base - bh, bw * 0.42, Math.PI, TAU); g.fill(); }
      else if (roof < 0.55) { g.fillRect(x + bw * 0.4, base - bh - 70, bw * 0.2, 70); g.beginPath(); g.moveTo(x + bw * 0.36, base - bh - 70); g.lineTo(x + bw * 0.5, base - bh - 110); g.lineTo(x + bw * 0.64, base - bh - 70); g.fill(); }
      for (let wy = base - bh + 22; wy < base - 20; wy += 34) for (let wx = x + 14; wx < x + bw - 16; wx += 28) {
        if (rr() < win) { g.fillStyle = rr() < 0.8 ? "rgba(255,214,120,0.9)" : "rgba(255,176,110,0.85)"; g.fillRect(wx, wy, 12, 17); }
      }
      x += bw + 4 + rr() * 16;
    }
  };
  layer(230, "#33407c", 0.0, 7);
  layer(190, "#232c62", 0.22, 11);
  layer(140, "#161b45", 0.34, 19);
  // the clock tower, near-centre-right
  g.fillStyle = "#161b45"; g.fillRect(W * 0.64, base - 360, 70, 360); g.beginPath(); g.moveTo(W * 0.64 - 8, base - 360); g.lineTo(W * 0.64 + 35, base - 450); g.lineTo(W * 0.64 + 78, base - 360); g.fill();
  g.fillStyle = "#ffe9a8"; g.beginPath(); g.arc(W * 0.64 + 35, base - 320, 22, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(W * 0.64 + 35, base - 320); g.lineTo(W * 0.64 + 35, base - 336); g.moveTo(W * 0.64 + 35, base - 320); g.lineTo(W * 0.64 + 47, base - 318); g.stroke();
  const fog = g.createLinearGradient(0, base - 220, 0, base); fog.addColorStop(0, "rgba(176,196,236,0)"); fog.addColorStop(1, "rgba(176,196,236,0.45)"); g.fillStyle = fog; g.fillRect(0, base - 220, W, 220);
});

/** a generic BALLET POSTER (0.5 x 0.7): a pastel wash, a silhouette dancer mid-pirouette, big title "BALLET NIGHT" */
export const balletPosterTex = () => ctex("dzPoster", 400, 560, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 560); gr.addColorStop(0, "#f6c6dc"); gr.addColorStop(1, "#bcb0f0"); g.fillStyle = gr; g.fillRect(0, 0, 400, 560);
  noise(g, 0, 0, 400, 560, r, 900, 0.05);
  g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(200, 210, 130, 0, TAU); g.fill();
  g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = "round";
  g.beginPath(); g.arc(200, 130, 20, 0, TAU); g.fill();                                       // head
  g.beginPath(); g.moveTo(200, 150); g.lineTo(200, 262); g.stroke();                          // body
  g.beginPath(); g.moveTo(200, 170); g.quadraticCurveTo(150, 120, 140, 90); g.moveTo(200, 170); g.quadraticCurveTo(250, 120, 262, 92); g.stroke(); // arms up
  g.beginPath(); g.moveTo(200, 262); g.lineTo(200, 350); g.moveTo(200, 262); g.quadraticCurveTo(250, 290, 268, 270); g.stroke();                    // legs
  g.beginPath(); g.moveTo(140, 250); g.quadraticCurveTo(200, 232, 260, 250); g.quadraticCurveTo(200, 286, 140, 250); g.fill();                     // tutu
  g.strokeStyle = "rgba(60,40,90,0.5)"; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(200, 370, 70 + i * 18, 12 + i * 3, 0, 0, TAU); g.stroke(); }
  txt(g, "BALLET", 200, 440, 76, "#fff6f0", { maxW: 340, stroke: INK, lw: 10 });
  txt(g, "NIGHT", 200, 505, 76, "#fff6f0", { maxW: 340, stroke: INK, lw: 10 });
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 390, 550);
});

/** a little striped beach-umbrella canopy (a half-disc panel texture: 8 wedges) */
export const umbrellaTex = () => ctex("dzUmbrella", 512, 128, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff6e6" : "#e8403e"; g.fillRect(i * 64, 0, 64, 128); }
  g.strokeStyle = "rgba(40,20,30,0.4)"; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 128); g.stroke(); }
});

/** spotlit-theatre dust: a soft round glow sprite texture (white) */
export const softDotTex = () => ctex("dzDot", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.4, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

/** the ear-canal funnel's glowing mouth (a disc, uv 0..1): white-peach core -> warm peach -> rose rim, soft rings */
export const canalGlowTex = () => ctex("dzCanalGlow", 512, 512, (g) => {
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, "#fffbe8"); gr.addColorStop(0.3, "#ffe2b0"); gr.addColorStop(0.62, "#ffb890"); gr.addColorStop(1, "#d86a7c");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; for (let i = 1; i < 6; i++) { g.beginPath(); g.arc(256, 256, i * 44, 0, TAU); g.stroke(); }
});

/** the fallen-cushion pattern used in the living room (a dizzy spiral on a teal cushion) */
export const spiralCushionTex = () => ctex("dzSpiralCushion", 512, 512, (g) => {
  g.fillStyle = "#2aa6a6"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "#fff2c8"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath();
  for (let a = 0; a < 6 * Math.PI; a += 0.1) { const rad = 10 + a * 12; g.lineTo(256 + Math.cos(a) * rad, 256 + Math.sin(a) * rad); }
  g.stroke();
  g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 5, 5, 502, 502, 24); g.stroke();
});

/** the cavern's NO RUNNING (EVER) sign (0.78 x 1.0 board: a running stick figure with a red slash) */
export const noRunDzTex = () => ctex("dzNoRun", 400, 520, (g) => {
  g.clearRect(0, 0, 400, 520);
  g.fillStyle = "#f8ecd0"; rrect(g, 4, 4, 392, 512, 26); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; rrect(g, 5, 5, 390, 510, 26); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(200, 190, 130, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = "round";
  g.fillStyle = INK; g.beginPath(); g.arc(205, 120, 18, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(200, 142); g.lineTo(190, 205); g.lineTo(150, 250); g.moveTo(190, 205); g.lineTo(228, 245); g.lineTo(256, 232); g.moveTo(198, 160); g.lineTo(240, 178); g.moveTo(198, 160); g.lineTo(160, 185); g.stroke();
  g.strokeStyle = "#e0303e"; g.lineWidth = 22; g.beginPath(); g.arc(200, 190, 130, 0, TAU); g.moveTo(108, 98); g.lineTo(292, 282); g.stroke();
  txt(g, "NO RUNNING", 200, 392, 64, "#e0303e", { maxW: 330, stroke: INK, lw: 8 });
  txt(g, "(EVER)", 200, 458, 64, INK, { maxW: 300 });
});

/** BRAIN HQ's round lilac swirl RUG (uv 0..1 on a disc): plum-lilac with a cream spiral + a gold border ring */
export const lilacRugTex = () => ctex("dzLilacRug", 512, 512, (g, r) => {
  g.fillStyle = "#6a4aa8"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.07);
  g.strokeStyle = "#f6d8ee"; g.lineWidth = 20; g.lineCap = "round"; g.beginPath();
  for (let a = 0; a < 5.2 * Math.PI; a += 0.08) { const rad = 8 + a * 14; g.lineTo(256 + Math.cos(a) * rad, 256 + Math.sin(a) * rad); }
  g.stroke();
  g.strokeStyle = "#e8b84a"; g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 238, 0, TAU); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 246, 0, TAU); g.stroke();
});

/** the living-room TV's sticky note (256 x 256): "SPIN CHALLENGE" + a doodled spiral + "10x!" */
export const spinStickyTex = () => ctex("dzSticky", 256, 256, (g) => {
  g.fillStyle = "#fff27a"; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,255,255,0.25)"); gr.addColorStop(1, "rgba(180,140,0,0.2)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.beginPath(); g.moveTo(256, 236); g.lineTo(236, 256); g.lineTo(256, 256); g.closePath(); g.fill();
  txt(g, "SPIN", 128, 46, 62, "#c02a2a", { maxW: 220 }); txt(g, "CHALLENGE", 128, 98, 44, INK, { maxW: 232 });
  g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = "round"; g.beginPath();
  for (let a = 0; a < 5 * Math.PI; a += 0.1) { const rad = 2 + a * 3.6; g.lineTo(100 + Math.cos(a) * rad, 178 + Math.sin(a) * rad); }
  g.stroke();
  txt(g, "10x!", 192, 190, 52, "#2a6ac0", { maxW: 90, stroke: "#fff27a", lw: 6 });
});
/** a tiny spiral eye (uv 0..1, transparent corners): the dizzy goldfish */
export const spiralEyeTex = () => ctex("dzSpiralEye", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.fill();
  g.strokeStyle = "#111111"; g.lineWidth = 8; g.beginPath();
  for (let a = 0; a < 5.5 * Math.PI; a += 0.12) { const rad = 2 + a * 3.3; g.lineTo(64 + Math.cos(a) * rad, 64 + Math.sin(a) * rad); }
  g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.stroke();
});
