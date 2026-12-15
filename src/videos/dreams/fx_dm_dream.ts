// OWNER: agent c (cast + fx). THE DREAM PICTURES: ONE painter for every place a dream is shown, so the pancake dream on frame 0's bubble, the
// six count bubbles, THE CINEMA SCREEN (body, agent b) and THE PICTURE-IN-BUBBLE's polaroid (ov_insert, agent b) are the SAME drawing.
// Agent b IMPORTS drawDream (read-only for b); agent c owns + builds it.
// drawDream(g, dream, cx, cy, r, ph, o) paints a little cartoon scene INSIDE the circle (cx, cy, r) of the canvas g (the caller clips + rims
// it; everything here stays inside the circle's square, the subject inside ~0.8 r): a soft dreamy sky (lilac -> peach -> pale blue), round
// clouds drifting (ph), and the dream (story Dream), each starring a little BEAN (his head + periwinkle star-pyjama shoulders, messy brown
// hair, red nose, eyes OPEN + delighted, a big open grin: dark plum with a white top-teeth band, NO tongue; arms = SHORT bent sleeved arms
// with round OPEN mittens (no fingers, no thumb) up at SHOULDER height splayed outward: "wheee!"):
//   pancake  BEAN RIDING a GIANT FLYING golden PANCAKE (a thick golden disc with a toasted rim, a butter pat, a syrup pool with round drips),
//            round speed puffs streaming behind; o.wave 0..1 = one mitten waving (the cinema's "plays"); o.loop 0..1 = THE LOOP-THE-LOOP
//            (the pancake + BEAN fly one full round loop along a small circle, banking with it: BEAN grinning the whole way).
//   dragon   BEAN riding a FRIENDLY round green dragon (a big smile, NO teeth, NO fire, tiny wings flapping, a cream belly, round back bumps).
//   castle   a pink CAKE CASTLE (frosting drips, round-topped towers, sprinkles, a CHERRY on the tallest), BEAN waving from its big door.
//   cloud    BEAN bouncing on a fluffy pink CLOUD TRAMPOLINE (the cloud squashes as he lands).
//   duck     BEAN sailing a giant RUBBER-DUCK boat on a calm blue sea (little waves rocking).
//   balloon  BEAN in the woven basket of a hot-air BALLOON shaped like a STRAWBERRY (seeds + a leafy green top).
// ph = 0..1 loop phase (the bubbles pass a loop-safe cyc(); the screen passes frames / period): gentle bobs only (whole cycles: loop-safe).
// Simple, bold, readable at a bubble ~6 % of the frame; no words, no logos. Deterministic; Canvas2D only; no textures loaded.
import { Dream, DM_PAL } from "./story";

export type DreamOpts = { loop?: number; wave?: number };
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2, INKC = "#241726", SKIN = "#ffdcc0", MOUTH = "#5a1424";
const ink = (g: G, w: number) => { g.lineWidth = w; g.strokeStyle = INKC; g.lineJoin = "round"; g.lineCap = "round"; };
const fs = (g: G, fill: string, w: number) => { g.fillStyle = fill; g.fill(); if (w > 0) { ink(g, w); g.stroke(); } };
const circ = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, Math.max(0.01, r), 0, TAU); };
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU); };
const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  const q = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2);
  g.beginPath(); g.moveTo(x0 + q, y0); g.arcTo(x1, y0, x1, y1, q); g.arcTo(x1, y1, x0, y1, q); g.arcTo(x0, y1, x0, y0, q); g.arcTo(x0, y0, x1, y0, q); g.closePath();
};
const star = (g: G, x: number, y: number, R: number, rot = 0) => {
  g.beginPath();
  for (let k = 0; k < 10; k++) { const a = rot + (k / 10) * TAU - Math.PI / 2, q = k % 2 ? R * 0.45 : R; if (k) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath();
};
/** a fluffy round cloud (puffs) */
const cloud = (g: G, x: number, y: number, s: number, fill = "#ffffff", w = 0) => {
  const P: [number, number, number][] = [[-0.9, 0.15, 0.5], [-0.35, -0.2, 0.65], [0.3, -0.25, 0.6], [0.85, 0.1, 0.5], [0, 0.25, 0.55]];
  g.beginPath(); for (const [dx, dy, q] of P) { g.moveTo(x + dx * s + q * s, y + dy * s); g.arc(x + dx * s, y + dy * s, q * s, 0, TAU); }
  if (w > 0) { ink(g, w * 2); g.stroke(); }
  g.fillStyle = fill; g.fill();
  g.fillStyle = "rgba(200,190,230,0.35)"; g.beginPath(); g.ellipse(x + 0.1 * s, y + 0.42 * s, 1.1 * s, 0.22 * s, 0, 0, TAU); g.fill();
};

// ---------------- the little BEAN (head radius s at (x, y)) ----------------
type Arms = "up" | "wave" | "door" | "none";
const mitt = (g: G, x: number, y: number, s: number, w: number) => { circ(g, x, y, 0.22 * s); fs(g, SKIN, w); circ(g, x - 0.06 * s, y - 0.07 * s, 0.07 * s); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill(); };
/** a short bent pyjama sleeve shoulder -> elbow -> wrist, a cream cuff, a round open mitten */
const arm = (g: G, S: [number, number], E: [number, number], Wr: [number, number], s: number, w: number) => {
  g.beginPath(); g.moveTo(S[0], S[1]); g.quadraticCurveTo(E[0], E[1], Wr[0], Wr[1]);
  ink(g, 0.34 * s + 2 * w); g.stroke(); g.strokeStyle = DM_PAL.pj; g.lineWidth = 0.34 * s; g.stroke();
  const d = Math.hypot(Wr[0] - E[0], Wr[1] - E[1]) || 1, ux = (Wr[0] - E[0]) / d, uy = (Wr[1] - E[1]) / d;
  g.beginPath(); g.moveTo(Wr[0] - ux * 0.08 * s, Wr[1] - uy * 0.08 * s); g.lineTo(Wr[0] + ux * 0.02 * s, Wr[1] + uy * 0.02 * s);
  ink(g, 0.38 * s + 2 * w); g.stroke(); g.strokeStyle = DM_PAL.pjCuff; g.lineWidth = 0.38 * s; g.stroke();
  mitt(g, Wr[0] + ux * 0.2 * s, Wr[1] + uy * 0.2 * s, s, w);
};
const miniBean = (g: G, x: number, y: number, s: number, arms: Arms, wv = 0, body = true) => {
  const w = Math.max(1.2, s * 0.07);
  // the arms (behind the shoulders' outline, in front of the ride)
  const sh = (sd: number): [number, number] => [x + sd * 0.62 * s, y + 1.05 * s];
  if (arms === "up" || arms === "wave") {
    for (const sd of [-1, 1]) {
      const wvx = arms === "wave" && sd > 0 ? Math.sin(wv * TAU * 2) * 0.18 * s : 0;
      arm(g, sh(sd), [x + sd * 1.25 * s, y + 1.25 * s], [x + sd * 1.6 * s + wvx, y + 0.85 * s], s, w); // (QA fix C4) splayed OUT, never upright
    }
  }
  if (arms === "door") arm(g, sh(1), [x + 1.25 * s, y + 1.2 * s], [x + 1.3 * s + Math.sin(wv * TAU * 2) * 0.15 * s, y + 0.6 * s], s, w);
  // the pyjama shoulders (periwinkle with cream stars)
  if (body) {
    rr(g, x - 0.78 * s, y + 0.78 * s, x + 0.78 * s, y + 1.75 * s, 0.4 * s); fs(g, DM_PAL.pj, w);
    g.save(); rr(g, x - 0.78 * s, y + 0.78 * s, x + 0.78 * s, y + 1.75 * s, 0.4 * s); g.clip();
    g.fillStyle = DM_PAL.pjStar; for (const [dx, dy] of [[-0.45, 1.15], [0.4, 1.3], [-0.1, 1.55], [0.55, 0.98]]) { star(g, x + dx * s, y + dy * s, 0.1 * s, 0.3); g.fill(); }
    g.restore();
    g.beginPath(); g.moveTo(x - 0.25 * s, y + 0.8 * s); g.lineTo(x, y + 1.0 * s); g.lineTo(x + 0.25 * s, y + 0.8 * s); ink(g, w * 1.6); g.strokeStyle = DM_PAL.pjCuff; g.stroke();
  }
  // the head
  circ(g, x, y, s); fs(g, SKIN, w);
  for (const sd of [-1, 1]) { ell(g, x + sd * 1.0 * s, y + 0.05 * s, 0.16 * s, 0.22 * s); fs(g, SKIN, w * 0.8); }
  circ(g, x, y, s); g.fillStyle = SKIN; g.fill();
  // the hair: a messy brown cap + two cowlick tufts
  g.beginPath(); g.moveTo(x - 1.0 * s, y - 0.02 * s); g.quadraticCurveTo(x - 0.9 * s, y - 1.0 * s, x, y - 1.04 * s); g.quadraticCurveTo(x + 0.9 * s, y - 1.0 * s, x + 1.0 * s, y - 0.05 * s);
  g.lineTo(x + 0.6 * s, y - 0.48 * s); g.lineTo(x + 0.32 * s, y - 0.32 * s); g.lineTo(x + 0.05 * s, y - 0.5 * s); g.lineTo(x - 0.25 * s, y - 0.3 * s); g.lineTo(x - 0.5 * s, y - 0.5 * s); g.closePath();
  fs(g, DM_PAL.hair, w);
  g.beginPath(); g.moveTo(x - 0.1 * s, y - 0.98 * s); g.lineTo(x - 0.28 * s, y - 1.34 * s); g.lineTo(x + 0.08 * s, y - 1.02 * s); g.lineTo(x + 0.24 * s, y - 1.3 * s); g.lineTo(x + 0.26 * s, y - 0.96 * s); fs(g, DM_PAL.hair, w);
  circ(g, x, y, s); ink(g, w); g.stroke();
  // cheeks, eyes (open + delighted: big white eyes, dark pupils looking up a little, highlights), the red nose, the big open grin
  for (const sd of [-1, 1]) { ell(g, x + sd * 0.6 * s, y + 0.32 * s, 0.18 * s, 0.11 * s); g.fillStyle = "rgba(255,120,140,0.55)"; g.fill(); }
  for (const sd of [-1, 1]) {
    ell(g, x + sd * 0.36 * s, y - 0.08 * s, 0.2 * s, 0.25 * s); fs(g, "#ffffff", w * 0.8);
    circ(g, x + sd * 0.36 * s + 0.02 * s, y - 0.12 * s, 0.13 * s); g.fillStyle = "#2a160e"; g.fill();
    circ(g, x + sd * 0.36 * s - 0.03 * s, y - 0.17 * s, 0.05 * s); g.fillStyle = "#ffffff"; g.fill();
  }
  // a happy brow pair
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * 0.2 * s, y - 0.42 * s); g.quadraticCurveTo(x + sd * 0.38 * s, y - 0.55 * s, x + sd * 0.55 * s, y - 0.42 * s); ink(g, w * 1.1); g.stroke(); }
  circ(g, x, y + 0.16 * s, 0.17 * s); fs(g, "#e8303a", w * 0.8); circ(g, x - 0.05 * s, y + 0.11 * s, 0.05 * s); g.fillStyle = "rgba(255,255,255,0.75)"; g.fill();
  g.beginPath(); g.moveTo(x - 0.38 * s, y + 0.38 * s); g.quadraticCurveTo(x, y + 0.48 * s, x + 0.38 * s, y + 0.38 * s); g.quadraticCurveTo(x, y + 0.92 * s, x - 0.38 * s, y + 0.38 * s); g.closePath();
  g.fillStyle = MOUTH; g.fill();
  g.save(); g.clip(); g.fillStyle = "#ffffff"; g.fillRect(x - 0.4 * s, y + 0.3 * s, 0.8 * s, 0.17 * s); g.restore();
  ink(g, w); g.stroke();
};

// ---------------- the rides ----------------
const pancake = (g: G, x: number, y: number, s: number, ph: number) => {
  const w = Math.max(1.2, s * 0.05), rx = 1.0 * s, ry = 0.32 * s, th = 0.22 * s;
  // the side band (toasted) + the golden top
  g.beginPath(); g.ellipse(x, y + th, rx, ry, 0, 0, Math.PI); g.lineTo(x - rx, y); g.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); g.closePath(); fs(g, DM_PAL.pancakeDk, w);
  ell(g, x, y, rx, ry); fs(g, DM_PAL.pancake, w);
  ell(g, x - 0.1 * s, y - 0.02 * s, rx * 0.75, ry * 0.6); g.fillStyle = "rgba(255,240,180,0.45)"; g.fill();
  for (const [dx, dy] of [[-0.55, 0.05], [0.5, -0.06], [0.15, 0.12]]) { ell(g, x + dx * s, y + dy * s, 0.05 * s, 0.025 * s); g.fillStyle = "rgba(170,100,40,0.5)"; g.fill(); }
  // the syrup pool + round drips over the rim (short, round-tipped)
  g.beginPath(); g.ellipse(x + 0.25 * s, y - 0.02 * s, 0.45 * s, 0.16 * s, 0.05, 0, TAU); fs(g, DM_PAL.syrup, w * 0.8);
  for (const [dx, L] of [[0.62, 0.2 + 0.03 * Math.sin(ph * TAU)], [0.05, 0.14]]) {
    g.beginPath(); g.moveTo(x + (dx - 0.07) * s, y + 0.1 * s); g.lineTo(x + (dx - 0.07) * s, y + (0.12 + L) * s); g.arc(x + dx * s, y + (0.12 + L) * s, 0.07 * s, Math.PI, 0, true); g.lineTo(x + (dx + 0.07) * s, y + 0.08 * s); fs(g, DM_PAL.syrup, w * 0.8);
  }
  ell(g, x + 0.12 * s, y - 0.06 * s, 0.16 * s, 0.04 * s); g.fillStyle = "rgba(255,255,255,0.45)"; g.fill();
  // the butter pat
  g.save(); g.translate(x - 0.35 * s, y - 0.12 * s); g.rotate(-0.08); rr(g, -0.17 * s, -0.12 * s, 0.17 * s, 0.06 * s, 0.05 * s); fs(g, DM_PAL.butter, w * 0.8);
  g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(-0.12 * s, -0.09 * s, 0.12 * s, 0.03 * s); g.restore();
};
const speedPuffs = (g: G, x: number, y: number, s: number, ph: number, dir = -1) => {
  for (let k = 0; k < 4; k++) {
    const u = (ph * 2 + k / 4) % 1, px = x + dir * (0.6 + u * 1.1) * s, py = y + (k % 2 ? 0.12 : -0.06) * s, q = (0.2 - 0.13 * u) * s;
    circ(g, px, py, q); g.fillStyle = `rgba(255,255,255,${0.95 * (1 - u)})`; g.fill();
  }
};
const dragon = (g: G, x: number, y: number, s: number, ph: number) => {
  const w = Math.max(1.2, s * 0.05), fl = Math.sin(ph * TAU * 3);
  // the tail (a short round taper) + the wing (behind)
  g.beginPath(); g.moveTo(x - 0.7 * s, y + 0.1 * s); g.quadraticCurveTo(x - 1.25 * s, y + 0.05 * s, x - 1.3 * s, y - 0.25 * s); g.quadraticCurveTo(x - 1.05 * s, y + 0.3 * s, x - 0.6 * s, y + 0.4 * s); fs(g, DM_PAL.dragon, w);
  g.beginPath(); g.moveTo(x - 0.1 * s, y - 0.2 * s); g.quadraticCurveTo(x - 0.3 * s, y - (0.95 + 0.2 * fl) * s, x - 0.75 * s, y - (0.7 + 0.15 * fl) * s); g.quadraticCurveTo(x - 0.5 * s, y - 0.4 * s, x - 0.35 * s, y - 0.15 * s); fs(g, DM_PAL.dragonDk, w);
  // the round body + cream belly + back bumps
  ell(g, x, y + 0.1 * s, 0.85 * s, 0.5 * s); fs(g, DM_PAL.dragon, w);
  ell(g, x + 0.1 * s, y + 0.28 * s, 0.55 * s, 0.25 * s); g.fillStyle = DM_PAL.dragonBelly; g.fill();
  for (const [dx, dy] of [[-0.55, -0.3], [-0.25, -0.4]]) { circ(g, x + dx * s, y + dy * s, 0.09 * s); fs(g, DM_PAL.dragonDk, w * 0.8); }
  // the little feet
  for (const dx of [-0.35, 0.35]) { ell(g, x + dx * s, y + 0.58 * s, 0.15 * s, 0.09 * s); fs(g, DM_PAL.dragonDk, w); }
  // the head (a round friendly face, a big smile, NO teeth, NO fire) on a short neck
  const hx = x + 0.95 * s, hy = y - 0.45 * s;
  g.beginPath(); g.moveTo(x + 0.45 * s, y - 0.15 * s); g.quadraticCurveTo(x + 0.75 * s, y - 0.25 * s, hx - 0.15 * s, hy + 0.15 * s); g.lineTo(hx + 0.05 * s, hy + 0.3 * s); g.quadraticCurveTo(x + 0.8 * s, y + 0.1 * s, x + 0.55 * s, y + 0.15 * s); fs(g, DM_PAL.dragon, w);
  ell(g, hx, hy, 0.4 * s, 0.33 * s); fs(g, DM_PAL.dragon, w);
  for (const sd of [-1, 1]) { circ(g, hx - 0.1 * s + sd * 0.14 * s, hy - 0.38 * s, 0.07 * s); fs(g, DM_PAL.dragonBelly, w * 0.8); }
  circ(g, hx + 0.04 * s, hy - 0.08 * s, 0.1 * s); fs(g, "#ffffff", w * 0.7); circ(g, hx + 0.06 * s, hy - 0.08 * s, 0.055 * s); g.fillStyle = "#2a160e"; g.fill();
  g.beginPath(); g.moveTo(hx - 0.05 * s, hy + 0.12 * s); g.quadraticCurveTo(hx + 0.18 * s, hy + 0.26 * s, hx + 0.35 * s, hy + 0.05 * s); ink(g, w); g.stroke();
  circ(g, hx + 0.28 * s, hy - 0.02 * s, 0.03 * s); g.fillStyle = INKC; g.fill();
  ell(g, hx - 0.12 * s, hy + 0.1 * s, 0.08 * s, 0.05 * s); g.fillStyle = "rgba(255,130,150,0.6)"; g.fill();
};
const castle = (g: G, x: number, y: number, s: number, ph: number) => {
  const w = Math.max(1.2, s * 0.05);
  const tower = (cx: number, top: number, tw: number, base: number, cherry: boolean) => {
    rr(g, cx - tw, top, cx + tw, base, tw * 0.15); fs(g, DM_PAL.cake, w);
    // the frosting top with round drips
    g.beginPath(); g.moveTo(cx - tw, top + 0.08 * s);
    for (let k = 0; k <= 4; k++) { const xx = cx - tw + (k / 4) * 2 * tw; g.lineTo(xx, top + (k % 2 ? 0.2 : 0.1) * s); }
    g.lineTo(cx + tw, top - 0.02 * s); g.lineTo(cx - tw, top - 0.02 * s); g.closePath(); fs(g, DM_PAL.frosting, w * 0.8);
    g.beginPath(); g.arc(cx, top, tw * 1.02, Math.PI, 0); fs(g, DM_PAL.cakeB, w);
    if (cherry) { circ(g, cx, top - tw * 1.1, 0.13 * s); fs(g, DM_PAL.cherry, w); circ(g, cx - 0.04 * s, top - tw * 1.15, 0.04 * s); g.fillStyle = "#ffffff"; g.fill(); }
  };
  tower(x - 0.75 * s, y - 0.55 * s, 0.25 * s, y + 0.75 * s, false);
  tower(x + 0.75 * s, y - 0.45 * s, 0.25 * s, y + 0.75 * s, false);
  tower(x, y - 0.95 * s, 0.32 * s, y + 0.75 * s, true);
  // the main cake block + its frosting band + sprinkles
  rr(g, x - 0.85 * s, y - 0.05 * s, x + 0.85 * s, y + 0.85 * s, 0.08 * s); fs(g, DM_PAL.cake, w);
  g.beginPath(); g.moveTo(x - 0.85 * s, y + 0.05 * s); for (let k = 0; k <= 8; k++) g.lineTo(x - 0.85 * s + (k / 8) * 1.7 * s, y + (k % 2 ? 0.2 : 0.08) * s); g.lineTo(x + 0.85 * s, y - 0.05 * s); g.lineTo(x - 0.85 * s, y - 0.05 * s); g.closePath(); fs(g, DM_PAL.frosting, w * 0.8);
  const spr = ["#ff6a8a", "#5ac8f0", "#ffd23a", "#7ad08a"];
  for (let k = 0; k < 9; k++) { const sx = x + (-0.7 + (k % 5) * 0.32 + (k > 4 ? 0.16 : 0)) * s, sy = y + (0.32 + (k > 4 ? 0.3 : 0)) * s; g.save(); g.translate(sx, sy); g.rotate(k * 0.9); g.fillStyle = spr[k % 4]; g.fillRect(-0.05 * s, -0.015 * s, 0.1 * s, 0.03 * s); g.restore(); }
  // the big arched door with BEAN waving from it
  g.beginPath(); g.moveTo(x - 0.34 * s, y + 0.85 * s); g.lineTo(x - 0.34 * s, y + 0.25 * s); g.arc(x, y + 0.25 * s, 0.34 * s, Math.PI, 0); g.lineTo(x + 0.34 * s, y + 0.85 * s); g.closePath(); fs(g, "#8a4a3a", w);
  g.save(); g.beginPath(); g.moveTo(x - 0.34 * s, y + 0.85 * s); g.lineTo(x - 0.34 * s, y + 0.25 * s); g.arc(x, y + 0.25 * s, 0.34 * s, Math.PI, 0); g.lineTo(x + 0.34 * s, y + 0.85 * s); g.closePath(); g.clip();
  miniBean(g, x, y + 0.42 * s, 0.26 * s, "door", ph, true);
  g.restore();
};
const pinkCloud = (g: G, x: number, y: number, s: number, sq: number) => {
  const w = Math.max(1.2, s * 0.05);
  g.save(); g.translate(x, y); g.scale(1 + 0.12 * sq, 1 - 0.2 * sq);
  cloud(g, 0, 0, 0.8 * s, DM_PAL.cloudPink, w);
  // springy trampoline lines on top
  g.beginPath(); g.moveTo(-0.6 * s, -0.25 * s); g.quadraticCurveTo(0, (-0.25 + 0.15 * sq) * s, 0.6 * s, -0.25 * s); ink(g, w); g.strokeStyle = "#ff8ab8"; g.stroke();
  g.restore();
};
const duck = (g: G, x: number, y: number, s: number, ph: number) => {
  const w = Math.max(1.2, s * 0.05), rk = 0.06 * Math.sin(ph * TAU * 2);
  g.save(); g.translate(x, y); g.rotate(rk);
  // the body (a big rounded boat-duck), the tail tip, the wing
  g.beginPath(); g.moveTo(-1.05 * s, -0.1 * s); g.quadraticCurveTo(-1.15 * s, -0.55 * s, -0.8 * s, -0.35 * s); g.quadraticCurveTo(-0.2 * s, -0.25 * s, 0.4 * s, -0.25 * s);
  g.quadraticCurveTo(1.05 * s, -0.25 * s, 1.0 * s, 0.15 * s); g.quadraticCurveTo(0.8 * s, 0.6 * s, 0, 0.6 * s); g.quadraticCurveTo(-0.9 * s, 0.6 * s, -1.05 * s, -0.1 * s); g.closePath(); fs(g, DM_PAL.duck, w);
  ell(g, -0.25 * s, 0.15 * s, 0.38 * s, 0.2 * s, -0.15); fs(g, "#ffc81e", w * 0.8);
  // the head + beak + eye
  const hx = 0.62 * s, hy = -0.62 * s;
  circ(g, hx, hy, 0.42 * s); fs(g, DM_PAL.duck, w);
  g.beginPath(); g.moveTo(hx + 0.32 * s, hy - 0.02 * s); g.quadraticCurveTo(hx + 0.78 * s, hy + 0.02 * s, hx + 0.68 * s, hy + 0.14 * s); g.quadraticCurveTo(hx + 0.5 * s, hy + 0.26 * s, hx + 0.3 * s, hy + 0.16 * s); g.closePath(); fs(g, DM_PAL.duckBeak, w);
  circ(g, hx + 0.1 * s, hy - 0.12 * s, 0.08 * s); g.fillStyle = INKC; g.fill(); circ(g, hx + 0.08 * s, hy - 0.15 * s, 0.03 * s); g.fillStyle = "#ffffff"; g.fill();
  ell(g, hx - 0.05 * s, hy + 0.1 * s, 0.09 * s, 0.05 * s); g.fillStyle = "rgba(255,130,100,0.55)"; g.fill();
  g.restore();
};
const sea = (g: G, cx: number, y: number, r: number, ph: number) => {
  g.fillStyle = "#6ab8f0"; g.fillRect(cx - r, y, 2 * r, r * 2);
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = Math.max(1.5, r * 0.03); g.lineCap = "round";
  for (let row = 0; row < 3; row++) {
    const yy = y + (0.06 + row * 0.15) * r, off = ((ph * (row % 2 ? -1 : 1) * 2 + row * 0.3) % 1) * 0.4 * r;
    g.beginPath(); for (let k = -1; k < 6; k++) { const x0 = cx - r + k * 0.4 * r + off; g.moveTo(x0, yy); g.quadraticCurveTo(x0 + 0.1 * r, yy - 0.06 * r, x0 + 0.2 * r, yy); } g.stroke();
  }
};
const balloon = (g: G, x: number, y: number, s: number, ph: number) => {
  const w = Math.max(1.2, s * 0.05), sw = 0.04 * Math.sin(ph * TAU);
  g.save(); g.translate(x, y); g.rotate(sw);
  // the strawberry envelope (round top, pointed-ish soft bottom), seeds, the leafy top
  const top = -1.25 * s;
  g.beginPath(); g.moveTo(0, top); g.bezierCurveTo(0.95 * s, top - 0.05 * s, 1.0 * s, -0.25 * s, 0, 0.15 * s); g.bezierCurveTo(-1.0 * s, -0.25 * s, -0.95 * s, top - 0.05 * s, 0, top); g.closePath(); fs(g, DM_PAL.balloon, w);
  g.fillStyle = "#fff4a0";
  for (const [dx, dy] of [[-0.45, -0.85], [0, -0.95], [0.45, -0.85], [-0.55, -0.5], [-0.15, -0.6], [0.25, -0.6], [0.6, -0.45], [-0.3, -0.25], [0.15, -0.25]]) { ell(g, dx * s, dy * s, 0.045 * s, 0.07 * s); g.fill(); }
  ell(g, -0.35 * s, -0.95 * s, 0.15 * s, 0.08 * s, -0.5); g.fillStyle = "rgba(255,255,255,0.5)"; g.fill();
  g.beginPath(); for (let k = 0; k < 5; k++) { const a = Math.PI + (k / 4) * Math.PI; g.moveTo(0, top + 0.05 * s); g.quadraticCurveTo(Math.cos(a) * 0.25 * s, top + Math.sin(a) * 0.05 * s - 0.1 * s, Math.cos(a) * 0.42 * s, top + 0.12 * s); } ink(g, w); g.stroke();
  g.beginPath(); g.ellipse(0, top + 0.02 * s, 0.4 * s, 0.13 * s, 0, 0, TAU); fs(g, "#4ab85a", w);
  // the basket lines (thin ropes) + the woven basket
  g.beginPath(); for (const sd of [-1, 1]) { g.moveTo(sd * 0.18 * s, 0.1 * s); g.lineTo(sd * 0.38 * s, 0.55 * s); } ink(g, w * 0.8); g.stroke();
  g.restore();
};
const basket = (g: G, x: number, y: number, s: number) => {
  const w = Math.max(1.2, s * 0.05);
  rr(g, x - 0.45 * s, y, x + 0.45 * s, y + 0.4 * s, 0.08 * s); fs(g, DM_PAL.basket, w);
  g.strokeStyle = "rgba(120,70,30,0.6)"; g.lineWidth = w * 0.7;
  g.beginPath(); for (let k = 1; k < 3; k++) { g.moveTo(x - 0.45 * s, y + k * 0.13 * s); g.lineTo(x + 0.45 * s, y + k * 0.13 * s); } for (let k = 1; k < 6; k++) { g.moveTo(x - 0.45 * s + k * 0.15 * s, y); g.lineTo(x - 0.45 * s + k * 0.15 * s, y + 0.4 * s); } g.stroke();
  rr(g, x - 0.5 * s, y - 0.06 * s, x + 0.5 * s, y + 0.06 * s, 0.05 * s); fs(g, "#a8743a", w);
};

/** paint dream `dream` into the circle (cx, cy, r) of g (the caller clips); ph 0..1 the loop phase */
export const drawDream = (g: CanvasRenderingContext2D, dream: Dream, cx: number, cy: number, r: number, ph: number, o: DreamOpts = {}) => {
  g.save();
  // the dreamy sky + a few twinkles + drifting clouds
  const sky = g.createLinearGradient(cx, cy - r, cx, cy + r);
  sky.addColorStop(0, "#c8b4f4"); sky.addColorStop(0.55, "#ffd4c8"); sky.addColorStop(1, "#bfe2ff");
  g.fillStyle = sky; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  g.fillStyle = "rgba(255,255,255,0.85)";
  for (const [dx, dy, q] of [[-0.6, -0.55, 0.045], [0.55, -0.62, 0.035], [0.7, -0.15, 0.03], [-0.75, 0.1, 0.03]]) { star(g, cx + dx * r, cy + dy * r, q * r * (0.8 + 0.2 * Math.sin((ph + dx) * TAU)), 0); g.fill(); }
  const cd = ((ph % 1) + 1) % 1;
  for (const [y0, s0, sp, k] of [[-0.45, 0.16, 1, 0], [0.55, 0.2, -1, 0.5], [0.1, 0.12, 1, 0.3]]) {
    const u = (cd * sp + k + 2) % 1, xx = cx + (-1.3 + 2.6 * u) * r;
    cloud(g, xx, cy + y0 * r, s0 * r, "rgba(255,255,255,0.92)");
  }
  const bob = Math.sin(ph * TAU) * r * 0.035, s = r * 0.2;
  switch (dream) {
    case "pancake": {
      // THE HERO: BEAN riding the giant flying pancake (+ THE LOOP-THE-LOOP on the cinema screen)
      const L = o.loop ?? 0, a = L * TAU, R0 = r * 0.16;
      const x = cx + Math.sin(a) * R0 * 1.2, y = cy + 0.12 * r + bob - (1 - Math.cos(a)) * R0;
      g.save(); g.translate(x, y); g.rotate(-a + 0.06 * Math.sin(ph * TAU));
      speedPuffs(g, 0, 0.22 * r, r * 0.42, ph, -1);
      miniBean(g, 0, -0.32 * r, s * 1.05, (o.wave ?? 0) > 0.01 ? "wave" : "up", o.wave ?? ph, true);
      pancake(g, 0, 0.1 * r, r * 0.66, ph);
      g.restore();
      break;
    }
    case "dragon": {
      const y = cy + 0.2 * r + bob;
      miniBean(g, cx - 0.12 * r, y - 0.52 * r, s * 0.9, "up", ph, true);
      dragon(g, cx - 0.05 * r, y, r * 0.5, ph);
      break;
    }
    case "castle": castle(g, cx, cy + 0.02 * r + bob * 0.3, r * 0.5, ph); break;
    case "cloud": {
      const bh = Math.abs(Math.sin(ph * TAU * 2)), sq = Math.max(0, 1 - bh * 4);
      pinkCloud(g, cx, cy + 0.5 * r, r * 0.75, sq);
      miniBean(g, cx, cy - 0.12 * r - bh * 0.28 * r + 0.06 * r * sq, s * 1.05, "up", ph, true);
      break;
    }
    case "duck": {
      sea(g, cx, cy + 0.38 * r, r, ph);
      const y = cy + 0.25 * r + bob * 0.6;
      miniBean(g, cx - 0.2 * r, y - 0.48 * r, s * 0.9, "up", ph, true);
      duck(g, cx, y, r * 0.5, ph);
      sea(g, cx, cy + 0.52 * r, r, ph + 0.5);
      break;
    }
    case "balloon": {
      const y = cy + 0.08 * r + bob;
      balloon(g, cx, y, r * 0.42, ph);
      miniBean(g, cx, y + 0.18 * r, s * 0.75, "up", ph, true);
      basket(g, cx, y + 0.3 * r, r * 0.42);
      break;
    }
  }
  g.restore();
};
