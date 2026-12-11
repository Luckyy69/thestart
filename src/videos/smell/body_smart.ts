// OWNER: agent b (interior / props). The painted Canvas2D art of "Home Smell"'s gag machines + props (static ones cached by key via ctex;
// the nostril SKY redraws one canvas only when its content key changes). Generic designs only: no brands, no logos. The ONLY word drawn
// anywhere is "MUTE" (the button plate).
//   mutePlateTex     the cream MUTE plate: chunky dark ink capitals filling the plate (>= 6 % of the frame in C2mute)
//   emblemTex        the news desk's front emblem: a pink cartoon NOSE on a purple disc with three "broadcast" arcs (no letters)
//   stripeTex        knitted stripy SOCK / throw canvases (ribbed cuff, stripes, a contrasting toe, an optional darned HOLE)
//   frostedTex       the front door's reeded frosted pane glowing warm (optionally the friend's soft silhouette + daisy behind it)
//   drawSky          the nostril-window SKY: day / dusk / night gradient, cartoon clouds, stars, the sun + moon on their time-lapse wheel
//   iconTex          the tiny cartoon icons that ride the smell wisps (a sock, a fish bone, a garlic bulb)
//   paperTex, mugTex, coverTex, tissueTex, bowlTex   desk + room dressing
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { SM_PAL } from "./story";

type G = CanvasRenderingContext2D;
export const INK = SM_PAL.ink;
export const FONT = "'Inter Display', 'Arial Black', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
const stroke = (g: G, pts: [number, number][], w: number, col: string) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = w; g.strokeStyle = col; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
};

// ---------------- THE MUTE PLATE ----------------
export const MUTE_PX = { w: 1024, h: 380 };
/** the cream plate: an ink border, a thin inner bevel line, "MUTE" in fat ink capitals filling ~80 % of the height (<= 90 % of the width) */
export const mutePlateTex = () => clampT(ctex("sm_muteplate", MUTE_PX.w, MUTE_PX.h, (g) => {
  const W = MUTE_PX.w, H = MUTE_PX.h;
  g.fillStyle = INK; rr(g, 0, 0, W, H, 46); g.fill();
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, SM_PAL.mutePlate);
  g.fillStyle = gr; rr(g, 16, 16, W - 32, H - 32, 34); g.fill();
  g.strokeStyle = "rgba(36,23,38,0.25)"; g.lineWidth = 5; rr(g, 34, 34, W - 68, H - 68, 24); g.stroke();
  // fit the word: measure, then scale so the cap height is ~0.74 H and the width <= 0.86 W
  g.save(); g.font = `900 400px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const m = g.measureText("MUTE"), capH = (m.actualBoundingBoxAscent || 290), wd = m.width;
  const k = (0.8 * H) / capH, kx = Math.min(k, (0.9 * W) / wd);   // tall letters (>= 6 % of the frame); condensed only if needed
  g.translate(W / 2, H / 2 + (capH * k) / 2); g.scale(kx, k);
  g.lineJoin = "round"; g.fillStyle = INK; g.fillText("MUTE", 0, 0);
  g.restore();
}));

// ---------------- THE DESK EMBLEM ----------------
export const emblemTex = () => clampT(ctex("sm_emblem", 512, 512, (g) => {
  ell(g, 256, 256, 236, 236, SM_PAL.deskDk, 16);
  ell(g, 256, 256, 196, 196, "#4a3478", 0);
  // three broadcast arcs each side
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    g.beginPath(); g.lineCap = "round"; g.lineWidth = 16; g.strokeStyle = i === 0 ? "#ffd23a" : i === 1 ? "#ffb0c0" : "#9ad0ff";
    const r = 118 + i * 34, a0 = s < 0 ? Math.PI - 0.55 : -0.55, a1 = s < 0 ? Math.PI + 0.55 : 0.55;
    g.arc(256, 250, r, a0, a1); g.stroke();
  }
  // the pink cartoon nose (a rounded bulb with two nostrils)
  g.beginPath(); g.moveTo(256, 150); g.bezierCurveTo(296, 160, 300, 250, 330, 290); g.bezierCurveTo(352, 330, 300, 352, 256, 348);
  g.bezierCurveTo(212, 352, 160, 330, 182, 290); g.bezierCurveTo(212, 250, 216, 160, 256, 150); g.closePath();
  g.fillStyle = "#ff9fb0"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  ell(g, 228, 318, 16, 10, "#a8405a", 0); ell(g, 284, 318, 16, 10, "#a8405a", 0);
  ell(g, 278, 214, 12, 24, "rgba(255,255,255,0.75)", 0, INK, -0.3);
}));

// ---------------- KNITTED STRIPES (socks, the throw) ----------------
export type Knit = { base: string; stripe: string; toe: string; cuff: string; n: number; hole?: boolean; toeAt?: number };
/** u along the sock (0 = cuff .. 1 = toe), v around it. Stripes run AROUND the tube (vertical bands in u). */
export const stripeTex = (key: string, K: Knit) => clampT(ctex(`sm_knit_${key}`, 1024, 256, (g, r) => {
  const W = 1024, H = 256, toeAt = K.toeAt ?? 0.82;
  g.fillStyle = K.base; g.fillRect(0, 0, W, H);
  // stripes between the cuff and the toe
  const x0 = 0.13 * W, x1 = toeAt * W, n = K.n;
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * (i + 0.25)) / n, b = a + ((x1 - x0) * 0.5) / n;
    g.fillStyle = K.stripe; g.fillRect(a, 0, b - a, H);
    g.fillStyle = "rgba(36,23,38,0.35)"; g.fillRect(a - 2, 0, 3, H); g.fillRect(b - 1, 0, 3, H);
  }
  // ribbed cuff
  g.fillStyle = K.cuff; g.fillRect(0, 0, x0, H);
  for (let y = 0; y < H; y += 16) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, y, x0, 5); }
  g.fillStyle = INK; g.fillRect(x0 - 3, 0, 6, H);
  // toe
  g.fillStyle = K.toe; g.fillRect(x1, 0, W - x1, H); g.fillStyle = INK; g.fillRect(x1 - 3, 0, 6, H);
  // knit texture: little v-stitches
  g.globalAlpha = 0.16; g.strokeStyle = "#000"; g.lineWidth = 2;
  for (let x = 6; x < W; x += 14) for (let y = 6; y < H; y += 12) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 6); g.lineTo(x + 8, y); g.stroke(); }
  g.globalAlpha = 1;
  if (K.hole) {   // a darned hole near the heel (the pale lining shows; a cartoon hole, ink rim + loose threads)
    const hx = 0.62 * W, hy = 0.5 * H;
    ell(g, hx, hy, 46, 38, "#fff4e4", 7); ell(g, hx + 6, hy + 4, 30, 22, "#f2dcc4", 0);
    stroke(g, [[hx - 46, hy - 10], [hx - 64, hy - 22]], 4, INK); stroke(g, [[hx + 40, hy + 18], [hx + 58, hy + 34]], 4, INK);
  }
  void r;
}));

// ---------------- THE FROSTED DOOR PANE ----------------
export const frostedTex = (friend: boolean) => clampT(ctex(`sm_frosted_${friend ? 1 : 0}`, 384, 512, (g) => {
  const W = 384, H = 512;
  const gr = g.createRadialGradient(W * 0.55, H * 0.35, 20, W * 0.5, H * 0.5, H * 0.75);
  gr.addColorStop(0, "#fff6d8"); gr.addColorStop(0.5, "#ffd98a"); gr.addColorStop(1, "#f0a860");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (friend) {   // the friend's soft silhouette through the reeded glass: a curly head, round-glasses glints, shoulders, the daisy pot
    g.save(); g.filter = "blur(7px)";
    const sil = "rgba(96,70,78,0.42)";
    g.fillStyle = sil; rr(g, W * 0.1, H * 0.7, W * 0.8, H * 0.45, 90); g.fill();               // shoulders
    ell(g, W * 0.5, H * 0.5, 74, 84, sil);                                                    // head
    for (let i = 0; i < 11; i++) { const a = Math.PI * 0.95 + (i / 10) * Math.PI * 1.1; ell(g, W * 0.5 + Math.cos(a) * 76, H * 0.47 + Math.sin(a) * 82, 30, 30, sil); }   // curls
    ell(g, W * 0.74, H * 0.84, 30, 22, "rgba(255,255,235,0.7)");                                // the daisy (a pale blur)
    ell(g, W * 0.74, H * 0.84, 10, 9, "rgba(255,215,60,0.8)");
    g.restore();
  }
  // reeds (vertical ribs) + a soft sheen
  for (let x = 0; x < W; x += 24) {
    const lg = g.createLinearGradient(x, 0, x + 24, 0);
    lg.addColorStop(0, "rgba(255,255,255,0.28)"); lg.addColorStop(0.5, "rgba(255,255,255,0)"); lg.addColorStop(1, "rgba(150,90,40,0.16)");
    g.fillStyle = lg; g.fillRect(x, 0, 24, H);
  }
}));

// ---------------- THE NOSTRIL SKY (dynamic) ----------------
export const SKY_PX = { w: 1024, h: 768 };
/** the sky behind both nostril windows (one canvas spanning both). night 0..1; sunA / moonA = angles (rad) on the time-lapse wheel
 *  (0 = to the right, +pi/2 = up), around the wheel centre (cx, cy in px) with radius R px. Clouds drift with `drift` (px). */
export const drawSky = (g: G, night: number, dusk: number, sunA: number, moonA: number, drift: number) => {
  const W = SKY_PX.w, H = SKY_PX.h;
  const mix = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k))).getHexString();
  const top = mix(mix(SM_PAL.daySky, "#ff8a6a", dusk), SM_PAL.nightSky, night);
  const bot = mix(mix("#e4f4ff", SM_PAL.duskSky, dusk), "#34407a", night);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // stars (night only)
  if (night > 0.02) {
    g.save(); g.globalAlpha = Math.min(1, night * 1.3);
    for (let i = 0; i < 46; i++) {
      const x = ((Math.sin(i * 91.7) * 0.5 + 0.5) * W) | 0, y = ((Math.sin(i * 37.3 + 2) * 0.5 + 0.5) * H * 0.75) | 0, s = 3 + (i % 3) * 2;
      g.fillStyle = "#fff8d8"; g.beginPath();
      for (let k = 0; k < 8; k++) { const rr2 = k % 2 ? s * 0.4 : s * 1.6, a = (k / 8) * TAU; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
      g.closePath(); g.fill();
    }
    g.restore();
  }
  const cx = W / 2, cy = H * 0.72, R = H * 0.42;
  // the sun (a fat cartoon disc, rays, a smile-free face: just a highlight)
  const sx = cx + Math.cos(sunA) * R, sy = cy - Math.sin(sunA) * R;
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + sunA * 0.5; stroke(g, [[sx + Math.cos(a) * 70, sy + Math.sin(a) * 70], [sx + Math.cos(a) * 96, sy + Math.sin(a) * 96]], 14, "#ffcf3a"); }
  ell(g, sx, sy, 58, 58, "#ffd84a", 10); ell(g, sx - 18, sy - 18, 16, 12, "rgba(255,255,255,0.8)", 0);
  // the moon (a cream crescent, ink rim)
  const mx = cx + Math.cos(moonA) * R, my = cy - Math.sin(moonA) * R;
  g.beginPath(); g.arc(mx, my, 50, 0, TAU); g.arc(mx + 26, my - 14, 42, 0, TAU, true); g.fillStyle = SM_PAL.moon; g.fill("evenodd");
  g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.arc(mx, my, 50, 0.95, TAU - 0.4); g.stroke();
  g.restore();
  // cartoon clouds (fewer at night)
  const cloud = (x: number, y: number, s: number) => {
    const col = mix("#ffffff", "#6a70a8", night * 0.8);
    g.beginPath();
    for (const [dx, dy, r2] of [[-1.1, 0.15, 0.55], [-0.45, -0.25, 0.7], [0.35, -0.3, 0.62], [1.0, 0.1, 0.5], [0, 0.25, 0.6]]) { g.moveTo(x + (dx + r2) * s, y + dy * s); g.arc(x + dx * s, y + dy * s, r2 * s, 0, TAU); }
    g.fillStyle = col; g.fill(); g.lineWidth = 8; g.strokeStyle = "rgba(36,23,38,0.55)"; g.stroke();
    g.fillStyle = col; for (const [dx, dy, r2] of [[-1.1, 0.15, 0.5], [-0.45, -0.25, 0.65], [0.35, -0.3, 0.57], [1.0, 0.1, 0.45], [0, 0.25, 0.55]]) ell(g, x + dx * s, y + dy * s, r2 * s, r2 * s, col);
  };
  cloud(((180 + drift) % (W + 400)) - 200, H * 0.26, 58);
  cloud(((760 + drift * 0.7) % (W + 400)) - 200, H * 0.4, 46);
  // rolling hills on the horizon (the sun + moon set behind them)
  g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W; x += 16) g.lineTo(x, H * 0.84 - Math.sin(x / 140) * 26 - Math.sin(x / 61 + 1) * 10);
  g.lineTo(W, H); g.closePath(); g.fillStyle = mix(mix("#7cc04a", "#c07a4a", dusk * 0.5), "#263a4a", night); g.fill();
  g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
};

// ---------------- WISP ICONS ----------------
export type Icon = "sock" | "fish" | "garlic";
export const iconTex = (k: Icon) => clampT(ctex(`sm_icon_${k}`, 256, 256, (g) => {
  g.lineJoin = "round"; g.lineCap = "round";
  if (k === "sock") {   // a chunky stripy sock hanging on a slant (a fat rounded tube, a round heel + toe, a white cuff: never a thin "L")
    g.save(); g.translate(124, 120); g.rotate(-0.75);
    const P = new Path2D();
    P.moveTo(-40, -92); P.lineTo(32, -92); P.lineTo(32, 6);
    P.bezierCurveTo(32, 30, 50, 34, 74, 36); P.bezierCurveTo(112, 40, 112, 96, 72, 98);
    P.lineTo(-6, 98); P.bezierCurveTo(-46, 98, -40, 60, -40, 30); P.closePath();
    g.fillStyle = SM_PAL.sockA; g.fill(P); g.save(); g.clip(P);
    for (let y = -64; y < 120; y += 30) { g.fillStyle = SM_PAL.stripeCream; g.fillRect(-70, y, 200, 13); }
    g.fillStyle = "#fff4e4"; g.fillRect(-70, -96, 140, 26); g.restore();
    g.lineWidth = 13; g.strokeStyle = INK; g.stroke(P); g.restore();
  } else if (k === "fish") {   // a cartoon fish bone: a round head with an x eye, a spine, ribs, a tail
    g.save(); g.translate(128, 128); g.rotate(-0.2);
    const W2 = 12;
    stroke(g, [[-60, 0], [62, 0]], W2 * 1.6, INK); stroke(g, [[-60, 0], [62, 0]], W2 * 0.7, "#fffaf0");
    for (let i = 0; i < 4; i++) { const x = -34 + i * 26; for (const s of [-1, 1]) { stroke(g, [[x, 0], [x + 12, s * 40]], W2 * 1.5, INK); stroke(g, [[x, 0], [x + 12, s * 40]], W2 * 0.6, "#fffaf0"); } }
    g.beginPath(); g.moveTo(62, 0); g.lineTo(104, -38); g.lineTo(96, 0); g.lineTo(104, 38); g.closePath(); g.fillStyle = "#fffaf0"; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(-60, -44); g.quadraticCurveTo(-112, -40, -112, 0); g.quadraticCurveTo(-112, 40, -60, 44); g.closePath(); g.fillStyle = "#fffaf0"; g.fill(); g.stroke();
    stroke(g, [[-94, -14], [-80, 0]], 8, INK); stroke(g, [[-94, 0], [-80, -14]], 8, INK);
    g.restore();
  } else {   // a garlic bulb: a plump cream bulb, clove lines, a little tuft + roots
    g.save(); g.translate(128, 140);
    g.beginPath(); g.moveTo(0, -96); g.bezierCurveTo(14, -60, 92, -50, 88, 10); g.bezierCurveTo(84, 66, 40, 78, 0, 78);
    g.bezierCurveTo(-40, 78, -84, 66, -88, 10); g.bezierCurveTo(-92, -50, -14, -60, 0, -96); g.closePath();
    g.fillStyle = "#fff6e4"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    stroke(g, [[0, -70], [-10, 0], [0, 74]], 7, "rgba(36,23,38,0.6)"); stroke(g, [[-34, -40], [-50, 10], [-36, 70]], 6, "rgba(36,23,38,0.45)"); stroke(g, [[34, -40], [50, 10], [36, 70]], 6, "rgba(36,23,38,0.45)");
    ell(g, 30, -10, 12, 20, "rgba(255,255,255,0.8)", 0, INK, -0.3);
    for (const dx of [-24, -8, 8, 24]) stroke(g, [[dx * 0.6, 78], [dx, 100]], 6, INK);
    g.restore();
  }
}));

// ---------------- dressing ----------------
export const paperTex = () => clampT(ctex("sm_paper", 256, 320, (g) => {
  g.fillStyle = "#fffcf2"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#e0303a"; g.fillRect(22, 24, 110, 22);
  for (let y = 70; y < 300; y += 22) { g.fillStyle = "rgba(36,23,38,0.35)"; g.fillRect(22, y, 140 + ((y * 37) % 70), 7); }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 312);
}));
export const mugTex = () => clampT(ctex("sm_mug", 512, 256, (g) => {
  g.fillStyle = "#ffcf3a"; g.fillRect(0, 0, 512, 256);
  g.fillStyle = "#e0303a"; g.fillRect(0, 0, 512, 26); g.fillRect(0, 230, 512, 26);
  // a cute pink nose doodle (no words)
  g.save(); g.translate(256, 130);
  g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(26, -50, 26, 0, 46, 22); g.bezierCurveTo(60, 50, 20, 60, 0, 58); g.bezierCurveTo(-20, 60, -60, 50, -46, 22); g.bezierCurveTo(-26, 0, -26, -50, 0, -60);
  g.fillStyle = "#ff9fb0"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); ell(g, -16, 40, 9, 6, "#a8405a"); ell(g, 16, 40, 9, 6, "#a8405a");
  g.restore();
}));
/** a glossy magazine cover: shapes only (a sun, a house, a stripe band), NO words */
export const coverTex = () => clampT(ctex("sm_cover", 256, 340, (g) => {
  g.fillStyle = "#4ac0d8"; g.fillRect(0, 0, 256, 340);
  ell(g, 190, 70, 40, 40, "#ffd23a", 6);
  g.fillStyle = "#e0303a"; g.beginPath(); g.moveTo(40, 220); g.lineTo(128, 140); g.lineTo(216, 220); g.closePath(); g.fill();
  g.fillStyle = "#fff4e4"; g.fillRect(60, 220, 136, 90); g.fillStyle = "#2a8a7a"; g.fillRect(112, 250, 32, 60);
  g.fillStyle = "#ff6a8a"; g.fillRect(0, 14, 256, 26);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 332);
}));
/** the tissue box print: pastel polka dots */
export const tissueTex = () => clampT(ctex("sm_tissue", 256, 256, (g) => {
  g.fillStyle = "#9ad0ff"; g.fillRect(0, 0, 256, 256);
  for (let y = 16; y < 256; y += 48) for (let x = 16 + ((y / 48) % 2) * 24; x < 256; x += 48) ell(g, x, y, 10, 10, "#fff4e4");
}));
/** the cat bowl's side band: a little fish-bone print */
export const bowlTex = () => clampT(ctex("sm_bowl", 512, 96, (g) => {
  g.fillStyle = "#ff8a9a"; g.fillRect(0, 0, 512, 96);
  for (let x = 40; x < 512; x += 128) {
    stroke(g, [[x - 26, 48], [x + 26, 48]], 7, "#fff4e4");
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) stroke(g, [[x - 14 + i * 12, 48], [x - 8 + i * 12, 48 + s * 16]], 5, "#fff4e4");
    ell(g, x - 32, 48, 9, 14, "#fff4e4");
  }
}));
/** the knitted throw (a cosy zigzag knit) */
export const throwTex = () => ctex("sm_throw", 512, 512, (g) => {
  g.fillStyle = "#f4e4c8"; g.fillRect(0, 0, 512, 512);
  const cols = ["#e06a5a", "#f0c060", "#3aa86a"];
  for (let b = 0; b < 8; b++) {
    const y0 = b * 64; g.strokeStyle = cols[b % 3]; g.lineWidth = 14; g.lineJoin = "round"; g.beginPath();
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y0 + 32 + ((x / 32) % 2 ? -14 : 14));
    g.stroke();
  }
  g.globalAlpha = 0.18; g.strokeStyle = "#000"; g.lineWidth = 2;
  for (let x = 4; x < 512; x += 12) for (let y = 4; y < 512; y += 10) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + 5); g.lineTo(x + 6, y); g.stroke(); }
  g.globalAlpha = 1;
});
/** the air-freshener can's wrap: lilac with a big daisy, NO words (the funny unused can) */
export const canTex = () => clampT(ctex("sm_can", 256, 256, (g) => {
  g.fillStyle = "#c8a8f0"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ell(g, 128 + Math.cos(a) * 40, 128 + Math.sin(a) * 40, 26, 14, "#fffaf0", 5, INK, a); }
  ell(g, 128, 128, 24, 24, "#ffd23a", 5);
}));
