// OWNER: agent c (fx). The EFFECT drawings of "Jelly Ghosts" (Canvas2D, unlit cards, ink outlines, flat comic colours).
// Pure functions of their arguments (fx.ts builds the cache keys from them). Cards are 512 x 512 unless noted.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, local, alpha, glow, starPts, puffPts, rrect } from "./fx_draw";
import { thru, ellPts } from "./cast_kit";

const SPARK = "#bff2ff";

/** a SKY SPARKLE (256 x 128): a bright white-blue comet head (right) with a short tapering tail (left) + a soft glow */
export const comet = (p: Pen, a: number) => {
  const g = p.g, hx = 196, hy = 64;
  g.save(); g.globalAlpha = Math.min(1, a * 1.15);
  const tail = g.createLinearGradient(20, 0, hx, 0);
  tail.addColorStop(0, "rgba(160,225,255,0)"); tail.addColorStop(1, "rgba(200,240,255,0.85)");
  g.fillStyle = tail; g.beginPath(); g.moveTo(14, hy); g.lineTo(hx, hy - 15); g.lineTo(hx, hy + 15); g.closePath(); g.fill();
  glow(p, hx, hy, 58, "#8fdcff", 0.75);
  glow(p, hx, hy, 30, "#ffffff", 1);
  p.poly(starPts(hx, hy, 34, 4, 0.22), WHITE, 0);
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(hx, hy, 13, 0, Math.PI * 2); g.fill();
  g.restore();
};
/** a 4-point twinkle dot (trails: finger trace, the buddy's swoop) */
export const dot4 = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  glow(p, 256, 256, 200, "#9fe6ff", 0.8);
  p.poly(starPts(256, 256, ph ? 190 : 150, 4, 0.2, ph ? -Math.PI / 2 : -Math.PI / 4), WHITE, 0);
  glow(p, 256, 256, 70, "#ffffff", 1);
});
/** a bigger twinkle star with an ink rim (the ghosts' "hi!", the capillary gap's sparkle): 2 drawings */
export const twinkle = (p: Pen, ph: number, a: number) => alpha(p, a, () => {
  glow(p, 256, 256, 230, SPARK, 0.7);
  p.poly(starPts(256, 256, ph ? 200 : 170, 4, 0.24, ph ? -Math.PI / 2 : -Math.PI / 2 + 0.2), "#ffffff", 12);
  p.poly(starPts(ph ? 120 : 390, ph ? 130 : 120, 50, 4, 0.3), "#fff27a", 8);
  p.poly(starPts(ph ? 400 : 110, ph ? 390 : 380, 34, 4, 0.3), "#ffffff", 7);
});
/** a little 5-point star (bonk / dizzy orbits) */
export const star = (p: Pen, i: number) => {
  const col = ["#fff27a", "#ffffff", "#ffc830"][i % 3];
  p.poly(starPts(256, 256, 220, 5, 0.46, -Math.PI / 2 + i * 0.4), col, 26);
  p.dot(200, 190, 26, "rgba(255,255,255,0.9)");
};
/** the swat WHOOSH: 3 curved motion arcs (which 1: a sideways sweep, 2: a downward chop) */
export const whoosh = (p: Pen, a: number, ph: number, which: number) => alpha(p, a, () => {
  for (let i = 0; i < 3; i++) {
    const r = 150 + i * 60 + (ph ? 8 : 0), a0 = which === 1 ? 120 + i * 6 : 200 + i * 6, a1 = which === 1 ? 240 - i * 10 : 320 - i * 10;
    const pts: P2[] = [];
    for (let k = 0; k <= 20; k++) { const an = ((a0 + ((a1 - a0) * k) / 20) * Math.PI) / 180; pts.push([256 + (which === 1 ? 140 : 0) + Math.cos(an) * r, 256 + (which === 2 ? 160 : 0) + Math.sin(an) * r]); }
    p.stroke(pts, 30 - i * 6, INK); p.stroke(pts, 16 - i * 4, WHITE);
  }
});
/** speed streaks (pointing +x in the card; rot aims them) */
export const streaks = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  for (let i = 0; i < 4; i++) {
    const y = 140 + i * 78 + (ph ? 10 : -10) * (i % 2), x0 = 60 + 40 * (i % 2), x1 = 440 - 50 * ((i + 1) % 2);
    p.stroke([[x0, y], [x1, y]], 24, INK); p.stroke([[x0 + 6, y], [x1 - 6, y]], 11, WHITE);
  }
});
/** a soft ring (the jelly JIGGLE through the gel) */
export const ring = (p: Pen, a: number) => {
  const g = p.g;
  for (let k = 0; k < 3; k++) {
    const r = 230 - k * 50;
    g.strokeStyle = rgba("#fff4dc", 0.5 * a * (1 - k * 0.25)); g.lineWidth = 16 - k * 3;
    g.beginPath(); g.ellipse(256, 256, r, r * 0.92, 0, 0, Math.PI * 2); g.stroke();
  }
};
/** a confetti piece (64-ish design in a 512 card): one of 6 colours, flipping (2 drawings) */
export const confetti = (p: Pen, c: number, ph: number) => {
  const col = ["#ff4f8a", "#ffe14a", "#4ad8ff", "#7aff7a", "#ff8a3a", "#b07aff"][c];
  if (c % 2) p.poly(rrect(176, ph ? 150 : 200, 336, ph ? 362 : 312, 18), col, 26);
  else p.poly(starPts(256, 256, ph ? 190 : 150, 5, 0.5), col, 24);
};
/** a curly streamer ribbon hanging down (sd: which side curls) */
export const streamer = (p: Pen, sd: number, ph: number) => {
  const pts: P2[] = [];
  for (let k = 0; k <= 30; k++) { const v = k / 30; pts.push([256 + sd * (60 * Math.sin(v * 12 + (ph ? 0.6 : 0)) * (0.4 + v)), 30 + v * 450]); }
  p.stroke(pts, 46, INK); p.stroke(pts, 28, sd > 0 ? "#ff4f8a" : "#4ad8ff");
  p.stroke(pts.slice(0, 16), 8, rgba(WHITE, 0.6));
};
/** the camera FLASH (a soft white sheet) */
export const flash = (p: Pen, a: number) => { const g = p.g; g.fillStyle = rgba("#fffaf0", a); g.fillRect(0, 0, 512, 512); };
/** the photo POP: a starburst + a ring (u 0..1) */
export const pop = (p: Pen, u: number) => alpha(p, 1 - u * u, () => {
  local(p, 256, 256, u * 0.4, () => p.poly(starPts(0, 0, 150 + 90 * u, 8, 0.42), "#fff27a", 14), 1);
  p.poly(starPts(256, 256, 70 + 40 * u, 4, 0.25), WHITE, 10);
  const g = p.g; g.strokeStyle = rgba("#ffffff", 1 - u); g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 120 + 120 * u, 0, Math.PI * 2); g.stroke();
});
/** a sleepy "Z" */
export const zed = (p: Pen, a: number) => alpha(p, Math.min(1, a * 1.4), () => {
  const z: P2[] = [[140, 130], [380, 130], [380, 178], [222, 360], [380, 360], [380, 408], [130, 408], [130, 360], [290, 178], [140, 178]];
  p.poly(z, "#e8f0ff", 22);
});
/** the white cell's SQUEEZE puff on the tube wall (sd: top / bottom): a little white puff + stress ticks */
export const squeeze = (p: Pen, sd: number, ph: number) => {
  p.poly(puffPts(256, 256 + sd * 40, 120, 70, 6, ph + 2), "#ffffff", 14);
  for (let i = 0; i < 3; i++) { const x = 150 + i * 105; p.stroke([[x, 256 - sd * 70], [x + (ph ? 10 : -10), 256 - sd * 150]], 18, INK); }
};
/** the POP-ART meme burst behind BEAN's head: spiky yellow rays, a red inner ring, halftone dots (2 drawings) */
export const burst = (p: Pen, ph: number, k: number) => alpha(p, Math.min(1, k * 1.15), () => {
  const g = p.g;
  local(p, 256, 256, ph ? 0.05 : -0.05, () => {
    p.poly(starPts(0, 0, 250, 18, 0.72, ph ? 0 : 0.17), "#ffe14a", 10);
    p.poly(starPts(0, 0, 200, 18, 0.74, ph ? 0.17 : 0), "#ff4a5a", 8);
    p.clip(ellPts(0, 0, 160, 160, 48), () => { g.fillStyle = "#3ad0ff"; g.fillRect(-170, -170, 340, 340); for (let y = -160; y <= 160; y += 22) for (let x = -160; x <= 160; x += 22) p.dot(x + ((y / 22) % 2 ? 11 : 0), y, 6, rgba("#1a7ac8", 0.7)); });
    p.poly(ellPts(0, 0, 160, 160, 48), null, 8);
  }, 0.85 + 0.15 * k);
});
/** falling motion lines (above a falling thing) */
export const fallLines = (p: Pen, ph: number) => { for (let i = 0; i < 3; i++) { const x = 170 + i * 86, y0 = 120 + (ph ? 12 : 0) + (i % 2) * 30; p.stroke([[x, y0], [x, y0 + 200]], 24, INK); p.stroke([[x, y0 + 6], [x, y0 + 194]], 10, WHITE); } };
/** a little dust puff (the sandwich lands: "flump") */
export const dust = (p: Pen, d: number) => alpha(p, 1 - d, () => { for (const sd of [-1, 1]) p.poly(puffPts(256 + sd * (80 + 120 * d), 330, 70 * (1 - 0.3 * d), 50, 5, sd + 4), "#f4ead8", 0); });
/** a tiny heart (the buddy) with a shine; it beats (2 drawings) */
export const heart = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  const s = ph ? 1.08 : 0.96, pts: P2[] = [];
  for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); pts.push([256 + x * 13 * s, 250 - y * 13 * s]); }
  glow(p, 256, 256, 250, "#ff8ab0", 0.5);
  p.poly(pts, "#ff3a6a", 18);
  p.stroke(thru([150, 190], [170, 150], [210, 140], 6), 18, rgba(WHITE, 0.85));
});
