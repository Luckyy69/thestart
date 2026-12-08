// OWNER: agent c (cast + fx). The effect DRAWINGS for "Invisible Nose" (Canvas2D, unlit cards, ink outlines; fx.ts decides
// when / where / how big). Canvas sizes noted per drawing.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, shaky, FONT, HAND } from "./fx_draw";

/** a SOUND WORD on a jagged burst (1024 x 512): DELETE! / SNIP! / BONK! (ph = 2-drawing wobble, frame pairs) */
export const dSound = (p: Pen, word: string, ph: number, burst: [string, string], txt: string[], tilt = -0.08) => {
  const n = 18, st = starPts(512, 256, 250, n, 0.72, 0.1 + 0.06 * ph, 3 + ph, 0.22).map(([x, y]) => [512 + (x - 512) * 1.85, y] as P2);
  p.poly(st.map(([x, y]) => [x + 14, y + 14] as P2), rgba("#241726", 0.35), 0);
  p.poly(st, burst[0], 12);
  const inner = starPts(512, 256, 190, n, 0.8, 0.35 + 0.06 * ph, 9 + ph, 0.16).map(([x, y]) => [512 + (x - 512) * 1.85, y] as P2);
  p.poly(inner, burst[1], 0);
  local(p, 512, 262, tilt + (ph ? 0.015 : -0.015), () => local(p, -512, -256, 0, () => shaky(p, word, 1024, 512, 230, ph * 1.7, 6, txt, 34, 12, 0.9, FONT, true, 256)));
};
/** an impact ring (512 x 512): a jagged white-yellow starburst + speed ticks; v 0..1 expansion */
export const dImpact = (p: Pen, v: number, seed: number) => {
  alpha(p, 1 - v * v, () => {
    p.poly(starPts(256, 256, 120 + 120 * v, 12, 0.5, 0.2, seed, 0.3), "#fff6b0", 8);
    p.poly(starPts(256, 256, 70 + 70 * v, 12, 0.55, 0.5, seed + 3, 0.2), WHITE, 0);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + 0.2, r0 = 150 + 80 * v, r1 = r0 + 60; p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 10, INK); }
  });
};
/** red ink SPLATS round a stamp hit (512 x 512): droplets + streaks radiating from the stamp's edge (the centre stays clear) */
export const dSplat = (p: Pen, v: number, seed: number) => alpha(p, 1 - 0.6 * v, () => {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.3 * rnd(seed, i), r = (150 + 70 * rnd(seed, i + 9)) * (0.8 + 0.35 * v), s = 10 + 16 * rnd(seed, i + 3);
    p.ell(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, s, s * 0.8, "#d8182e", 3);
    if (i % 2) p.stroke([[256 + Math.cos(a) * (r - 40), 256 + Math.sin(a) * (r - 40)], [256 + Math.cos(a) * (r - 8), 256 + Math.sin(a) * (r - 8)]], 6, "#d8182e");
  }
});
/** pink eraser CRUMBS + a dust puff (256 x 384): v 0..1 (they fall + fade) */
export const dCrumbs = (p: Pen, v: number, seed: number) => {
  alpha(p, 0.8 * (1 - v), () => p.poly(puffPts(128, 110, 90 + 30 * v, 60 + 20 * v, 8, seed, 1.18), "rgba(255,240,244,0.85)", 0));
  for (let i = 0; i < 12; i++) {
    const x = 128 + 200 * (rnd(seed, i) - 0.5) * (0.6 + 0.6 * v), y = 120 + 230 * v * (0.6 + 0.5 * rnd(seed, i + 5)) + 30 * rnd(seed, i + 7), s = 7 + 8 * rnd(seed, i + 11);
    alpha(p, 1 - v * v, () => p.poly([[x - s, y - s * 0.6], [x + s * 0.8, y - s * 0.8], [x + s, y + s * 0.5], [x - s * 0.6, y + s * 0.7]], i % 3 ? "#ff9ab0" : "#ffc8d4", 3));
  }
};
/** the peeled-off "IGNORED" sticker (512 x 256): red rubber-stamp lettering on a curling white sticker (flip = its spin) */
export const dSticker = (p: Pen, flip: number) => {
  const g = p.g;
  g.save(); g.translate(256, 128); g.scale(0.35 + 0.65 * Math.abs(flip), 1); g.translate(-256, -128);   // (QA B#11) never edge-on: it reads all the flutter
  const sh: P2[] = [[40, 50], [470, 38], [478, 196], [60, 214]];
  p.poly(sh, flip >= 0 ? "#fffaf2" : "#f0e6da", 8);
  // (QA B#11) the red IGNORED shows on BOTH faces (soaked through, mirrored on the back): never a blank white strip
  g.save(); if (flip < 0) { g.translate(512, 0); g.scale(-1, 1); g.globalAlpha *= 0.85; }
  p.g.strokeStyle = "#d8182e"; p.g.lineWidth = 14; p.g.strokeRect(66, 60, 390, 136);
  letter(p, "IGNORED", 261, 130, 96, "#d8182e", 0, 0, 370);
  g.restore();
  p.poly([[470, 38], [478, 196], [440, 170]], "#e8dccc", 5); // the curl
  g.restore();
};
/** a red "!" on a spiky yellow pop (256 x 384) */
export const dBang = (p: Pen, v: number) => {
  p.poly(starPts(128, 200, 118, 11, 0.72, 0.1 + v * 0.1, 21 + v, 0.2), "#ffe92e", 9);
  local(p, 128, 204, -0.08 + v * 0.06, () => letter(p, "!", 0, 0, 220, vgrad(p, -100, 100, ["#ff6a5a", "#d8101e"]), 26, 10, 200));
};
/** a quizzical "?" (256 x 320) */
export const dQ = (p: Pen, v: number) => local(p, 128, 170, -0.14 + 0.12 * v, () => letter(p, "?", 0, 0, 260, vgrad(p, -130, 130, ["#ffffff", "#9ad8ff"]), 34, 12));
/** THE PEAK: a pop-art burst ring (1024 x 1024) behind his head: a hot yellow jagged star with a magenta offset, halftone dots,
 *  a cyan outer ring of rays (two drawings, frame pairs) */
export const dPeakRing = (p: Pen, ph: number) => {
  const C = 512;
  p.poly(starPts(C + 16, C + 18, 492, 26, 0.7, 0.1 + ph * 0.05, 14, 0.2), "#ff2f8e", 0);
  const star = starPts(C, C, 492, 26, 0.7, 0.1 + ph * 0.05, 14, 0.2);
  p.poly(star, "#ffe92e", 16);
  p.clip(star, () => { for (let y = 40; y < 1000; y += 44) for (let x = ((y / 44) % 2) * 22 + 30; x < 1000; x += 44) { const d = Math.hypot(x - C, y - C) / 470; p.dot(x, y, 4 + 9 * d, "rgba(255,110,60,0.55)"); } });
};
/** horror SHIVER lines (256 x 256): three yellow inked zigzags (two drawings) */
export const dShiver = (p: Pen, ph: number, side: number) => {
  for (let i = 0; i < 3; i++) {
    const y = 60 + i * 66, x0 = 128 - side * 70, x1 = 128 + side * 70, pts: P2[] = [];
    for (let k = 0; k <= 6; k++) pts.push([x0 + ((x1 - x0) * k) / 6, y + (k % 2 ? -14 : 14) * (ph ? 1 : -1) - side * k * 6]);
    p.stroke(pts, 20, INK); p.stroke(pts, 9, "#fff27a");
  }
};
/** a sweat drop (128 x 192) */
export const dDrop = (p: Pen) => {
  const pts: P2[] = [[64, 14], [80, 58], [100, 104]];
  for (let i = 1; i < 16; i++) { const a = (i / 16) * Math.PI; pts.push([64 + 38 * Math.cos(a), 122 + 40 * Math.sin(a)]); }
  pts.push([28, 104], [48, 58]);
  p.poly(pts, "#bfe8ff", 8); p.ell(50, 120, 9, 16, rgba(WHITE, 0.85), 0);
};
/** a white-yellow SNIP flash (512 x 512): a sharp 4-point star + a zig spark */
export const dSnipFlash = (p: Pen, v: number) => {
  glow(p, 256, 256, 240, "#fff6c0", 0.6 * (1 - v));
  p.poly(starPts(256, 256, 230 * (0.6 + 0.4 * v), 4, 0.16, -Math.PI / 4 + 0.2 * v), "#ffffff", 9);
  p.poly(starPts(256, 256, 150 * (0.6 + 0.4 * v), 4, 0.2, 0.2 * v), "#fff27a", 7);
};
/** a music note (256 x 256): v 0 = a single quaver, 1 = a beamed pair */
export const dNote = (p: Pen, v: number, col: string) => {
  if (v) {
    p.poly([[96, 60], [206, 34], [206, 66], [96, 92]], INK, 0);
    p.stroke([[100, 74], [100, 186]], 16); p.stroke([[202, 50], [202, 160]], 16);
    p.ell(78, 190, 34, 26, col, 9, 0, 360, -20); p.ell(180, 164, 34, 26, col, 9, 0, 360, -20);
  } else {
    p.stroke([[160, 40], [160, 180]], 16);
    p.line([[160, 44], [210, 90], [198, 140]], col, 14);
    p.ell(130, 186, 42, 32, col, 10, 0, 360, -20);
  }
  p.dot(118, 176, 8, rgba(WHITE, 0.7));
};
/** cartoon STARS (+ two birdies) orbiting a crown (512 x 256): ang the orbit phase, v the wing flap; front = draw only the
 *  near half (z > 0) or only the far half */
export const dOrbit = (p: Pen, ang: number, v: number, front: boolean) => {
  const items: { x: number; y: number; z: number; kind: "s" | "b"; i: number }[] = [];
  for (let i = 0; i < 5; i++) { const a = ang + (i / 5) * Math.PI * 2; items.push({ x: 256 + Math.cos(a) * 196, y: 128 + Math.sin(a) * 48, z: Math.sin(a), kind: "s", i }); }
  for (let i = 0; i < 2; i++) { const a = -ang * 0.7 + i * Math.PI + 0.6; items.push({ x: 256 + Math.cos(a) * 150, y: 112 + Math.sin(a) * 40, z: Math.sin(a), kind: "b", i }); }
  items.sort((a, b) => a.z - b.z);
  for (const it of items) {
    if ((it.z > 0) !== front) continue;
    const k = 0.75 + 0.3 * it.z;
    if (it.kind === "s") { p.poly(starPts(it.x, it.y, 50 * k, 5, 0.46, -Math.PI / 2 + ang * 0.4), it.i % 2 ? "#fff27a" : "#ffffff", 6.5); p.dot(it.x - 8 * k, it.y - 7 * k, 5.5 * k, "rgba(255,255,255,0.9)"); }   // (QA2 B#13) 1.7x stars
    else local(p, it.x, it.y, 0.1 * Math.sin(ang * 3 + it.i), () => {
      const s = k * 1.05;
      p.ell(0, 4 * s, 24 * s, 20 * s, "#ffd23a", 5); p.poly([[20 * s, 0], [40 * s, 6 * s], [20 * s, 12 * s]], "#ff8a2a", 4); p.dot(8 * s, -2 * s, 3.2 * s, INK);
      const wy = v ? -22 : 12; p.poly([[-6 * s, 2 * s], [-30 * s, wy * s], [-14 * s, 14 * s]], "#ffe46a", 4);
    });
  }
};
/** wobble lines beside a shaking pole (256 x 512) (v two drawings) */
export const dWobble = (p: Pen, v: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.arc(128 + sd * (40 + 26 * i), 256, 40 + 26 * i, 120 + 26 * i, sd > 0 ? -40 + (v ? 6 : -6) : 140 + (v ? 6 : -6), sd > 0 ? 40 + (v ? 6 : -6) : 220 + (v ? 6 : -6), 10, INK);
};
void HAND;
