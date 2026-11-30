// OWNER: cast + fx. The effect DRAWINGS of "Blood Falls Down" (Canvas2D, unlit cards, ink outlines): the "SNACK TIME!" bubble, the
// jump lines + landing dust, the meme words + orbiting stars + birdies, the sound rings, steam, vein-squeeze arrows, the tube
// WHOOSH, the stopwatch, G-force lines, whole-body squeeze lines, the toilet thought bubble, BEAN's "nnngh" lines + the
// fizzling sparkle + "ding!". Every function is a pure function of its arguments (seeded), so a key built from them is a valid
// cache key. fx.ts decides when / where / how big. Cards are 512 x 512 unless noted.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, rrect, FONT, HAND, shaky, fxSteam } from "./fx_draw";
import { thru, zig, ellPts } from "./cast_kit";

const spark = (p: Pen, x: number, y: number, r: number, col = "#ffffff", rot = 0) => p.poly(starPts(x, y, r, 4, 0.2, -Math.PI / 2 + rot), col, 5);
const drop = (p: Pen, x: number, y: number, r: number, s = 1, col = "#bfe8ff") => local(p, x, y, r, () => p.poly([[0, -22 * s], [11 * s, 3 * s], [0, 14 * s], [-11 * s, 3 * s]], col, 3.5));

// ---------------- shot 1 ----------------
/** a toasty SANDWICH (centre x, y; width w): bread, lettuce, tomato, cheese, a toothpick flag */
export const sandwich = (p: Pen, x: number, y: number, w: number, rot = 0) => local(p, x, y, rot, () => {
  const k = w / 200;
  p.poly(rrect(-100 * k, 18 * k, 100 * k, 50 * k, 12 * k), "#e8b060", 5); // bottom slice
  p.poly(thru([-96 * k, 18 * k], [-100 * k, -2 * k], [-90 * k, -14 * k], 4).concat(thru([-90 * k, -14 * k], [0, -10 * k], [90 * k, -14 * k], 6), thru([90 * k, -14 * k], [100 * k, -2 * k], [96 * k, 18 * k], 4)), "#3fbf4a", 5); // lettuce
  for (let i = -3; i <= 3; i++) p.ell(i * 28 * k, 8 * k + (i % 2) * 5 * k, 15 * k, 9 * k, "#2a9a3a", 0);
  p.poly(rrect(-84 * k, 0, 84 * k, 12 * k, 3 * k), "#ff5a4a", 4); p.poly([[-90 * k, -14 * k], [90 * k, -14 * k], [60 * k, -4 * k], [-60 * k, -4 * k]], "#ffd23a", 4); // tomato + cheese
  p.poly([...thru([-104 * k, -14 * k], [-100 * k, -66 * k], [0, -78 * k], 8), ...thru([0, -78 * k], [100 * k, -66 * k], [104 * k, -14 * k], 8).slice(1)], "#f0c070", 5.5); // top slice
  p.stroke(thru([-70 * k, -52 * k], [-30 * k, -64 * k], [20 * k, -62 * k], 5), 5, "#fff0c0");
  p.stroke([[40 * k, -70 * k], [44 * k, -120 * k]], 4); p.poly([[44 * k, -120 * k], [76 * k, -112 * k], [46 * k, -100 * k]], "#e8303a", 3.5);
});
/** the "SNACK TIME!" THOUGHT BUBBLE (512 x 512): a bumpy cloud with a sandwich + the words, trailing puffs down-left to his head */
export const fxSnack = (p: Pen, v: number) => {
  const cl = puffPts(256, 200, 242, 172, 9, 5, 1.16);
  p.poly(cl, "#ffffff", 11);
  p.clip(cl, () => { p.ell(256, 40, 280, 110, "rgba(255,226,170,0.55)", 0); });
  p.poly(cl, null, 11);
  p.ell(112, 400, 38, 30, WHITE, 9); p.ell(70, 462, 21, 17, WHITE, 8);
  p.arc(170, 104, 96, 34, 190, 262, 9, rgba(WHITE, 1));
  letter(p, "SNACK TIME!", 256, 108, 64, vgrad(p, 76, 140, ["#ff6a3a", "#c8281a"]), 14, 0, 400);
  sandwich(p, 256, 250, 190, v ? 0.05 : -0.05);
  spark(p, 410, 150 + 6 * v, 24, "#fff27a"); spark(p, 110, 168, 16, "#ffffff");
};
/** jump lines (512 x 512): vertical streaks rising off BEAN's sides + a bounce ring of puffs at the bottom (v two drawings) */
export const fxJump = (p: Pen, v: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {
    const x = 256 + sd * (110 + i * 34 + 8 * v), y0 = 150 + 60 * rnd(3 + v, i + (sd > 0 ? 7 : 0)), L = 160 + 80 * rnd(5 + v, i + (sd > 0 ? 3 : 0));
    p.poly([[x, y0], [x + 7, y0 + L], [x - 7, y0 + L]], INK, 0); p.poly([[x, y0 + 8], [x + 3.4, y0 + L - 4], [x - 3.4, y0 + L - 4]], WHITE, 0);
  }
  for (let i = 0; i < 5; i++) { const a = Math.PI * (0.1 + 0.2 * i), r = 150; p.poly(puffPts(256 + Math.cos(a) * r - 20 * (i - 2) * 0.3, 470 + Math.sin(a) * 18, 36, 26, 6, 11 + i + v, 1.18), "rgba(246,236,218,0.95)", 6); }
};
/** the landing DUST ring (flat on the rug, soft 512 x 512): v 0..1 expands + fades */
export const fxLand = (p: Pen, v: number) => {
  const a = 1 - v, kk = 0.45 + 0.7 * v;
  alpha(p, a, () => { for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2 + 0.2 * rnd(8, i), r = (150 + 24 * rnd(9, i)) * kk, x = 256 + Math.cos(an) * r, y = 256 + Math.sin(an) * r, s = (28 + 20 * rnd(10, i)) * (0.7 + 0.5 * v); p.poly(puffPts(x, y, s, s, 6, 20 + i, 1.18), "rgba(240,226,204,0.95)", 0); p.ell(x - s * 0.2, y - s * 0.2, s * 0.45, s * 0.4, "rgba(255,250,240,0.9)", 0); } });
};
/** a small comic word (512 x 256), tilted */
export const fxTiny = (p: Pen, text: string, cols: [string, string], tilt = -0.1, size = 130) => local(p, 256, 128, tilt, () => letter(p, text, 0, 0, size, vgrad(p, -size / 2, size / 2, cols), size * 0.2, size * 0.07, 470));

// ---------------- shot 3: the meme ----------------
/** the pop-art MEME words (512 x 512): a hot yellow burst with a magenta offset shadow, halftone dots; lines split on "\n" */
export const fxMeme = (p: Pen, text: string, ph: number) => {
  p.poly(starPts(268, 272, 244, 15, 0.64, 0.12, 14, 0.26), "#ff2f8e", 0);
  const star = starPts(256, 256, 244, 15, 0.64, 0.12 + ph * 0.07, 14, 0.26);
  p.poly(star, "#ffe92e", 14);
  p.clip(star, () => { for (let y = 30; y < 500; y += 30) for (let x = ((y / 30) % 2) * 15 + 20; x < 500; x += 30) p.dot(x, y, 4.5, "rgba(255,120,60,0.55)"); });
  const lines = text.split("\n"), size = lines.length > 1 ? 112 : Math.min(116, (470 / Math.max(3, text.length)) * 1.45);
  local(p, 256, 262, -0.08 + ph * 0.04, () => lines.forEach((l, i) => letter(p, l, 0, (i - (lines.length - 1) / 2) * size * 0.98, size, vgrad(p, -size / 2, size / 2, i ? ["#ffffff", "#ff9ab8"] : ["#ffffff", "#ffe0e8"]), size * 0.2, 0, 440)));
};
/** orbiting cartoon STARS (5, an ellipse round the crown) + 2 flapping BIRDIES (512 x 256; ang = the orbit phase, v = wing flap) */
export const fxOrbit = (p: Pen, ang: number, v: number) => {
  const items: { x: number; y: number; z: number; kind: "s" | "b"; i: number }[] = [];
  for (let i = 0; i < 5; i++) { const a = ang + (i / 5) * Math.PI * 2; items.push({ x: 256 + Math.cos(a) * 214, y: 128 + Math.sin(a) * 52, z: Math.sin(a), kind: "s", i }); }
  for (let i = 0; i < 2; i++) { const a = -ang * 0.7 + i * Math.PI + 0.6; items.push({ x: 256 + Math.cos(a) * 150, y: 112 + Math.sin(a) * 40, z: Math.sin(a), kind: "b", i }); }
  items.sort((a, b) => a.z - b.z);
  for (const it of items) {
    const k = 0.75 + 0.3 * it.z;
    if (it.kind === "s") { p.poly(starPts(it.x, it.y, 30 * k, 5, 0.46, -Math.PI / 2 + ang * 0.4), it.i % 2 ? "#fff27a" : "#ffffff", 5.5); p.dot(it.x - 5 * k, it.y - 4 * k, 3.5 * k, "rgba(255,255,255,0.9)"); }
    else local(p, it.x, it.y, 0.1 * Math.sin(ang * 3 + it.i), () => {
      const s = k * 1.05;
      p.ell(0, 4 * s, 24 * s, 20 * s, "#ffd23a", 5); p.poly([[20 * s, 0], [40 * s, 6 * s], [20 * s, 12 * s]], "#ff8a2a", 4); p.dot(8 * s, -2 * s, 3.2 * s, INK);
      const wy = v ? -22 : 12; p.poly([[-6 * s, 2 * s], [-30 * s, wy * s], [-14 * s, 14 * s]], "#ffe46a", 4);
      p.stroke([[-24 * s, 22 * s], [-30 * s, 30 * s]], 3); p.stroke([[-8 * s, 24 * s], [-10 * s, 32 * s]], 3);
    });
  }
};
/** dizzy WOBBLE marks beside the head (512 x 256): two sets of curved lines (v two drawings) */
export const fxWobble = (p: Pen, v: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.arc(256 + sd * (150 + 4 * v * sd), 128, 70 + i * 26, 70 + i * 26, sd > 0 ? -38 + (v ? 8 : -8) : 142 + (v ? 8 : -8), sd > 0 ? 38 + (v ? 8 : -8) : 218 + (v ? 8 : -8), i === 1 ? 6 : 9, i === 1 ? WHITE : INK);
};

// ---------------- shot 4 ----------------
/** a red "!" on a spiky pop (256 x 256) */
export const fxBang = (p: Pen, v: number) => {
  p.poly(starPts(128, 128, 120, 11, 0.7, 0.1 + v * 0.1, 21 + v, 0.2), "#ffe92e", 9);
  letter(p, "!!", 128, 134, 120, vgrad(p, 70, 190, ["#ff6a5a", "#d8101e"]), 22, 8, 190);
};
/** the megaphone's SOUND RINGS (soft 512 x 512): concentric arcs fanning toward the lower left, r 0..1 how far out (centre = the bell) */
export const fxSound = (p: Pen, r: number) => alpha(p, 1 - r * r, () => {
  for (let i = 0; i < 3; i++) { const rr = 50 + (r * 150 + i * 62) % 190 * 1 + i * 8; p.arc(300, 200, rr, rr, 152 - 38, 152 + 38, 18 - r * 6, INK); p.arc(300, 200, rr, rr, 152 - 38, 152 + 38, 9, i % 2 ? "#ffd23a" : "#ffffff"); }
});
/** steam jet (soft 256 x 384) */
export const fxPuffUp = (p: Pen, a: number, ph: number) => fxSteam(p, a, ph);
/** squeeze arrows round the vein pipes (512 x 512, the two pipes at x 256 +- 112): > < clamps + inward motion marks (v two drawings) */
export const fxClamp = (p: Pen, v: number) => {
  for (const sd of [-1, 1]) {
    const x = 256 + sd * (190 - 12 * v);
    p.poly([[x, 256 - 70], [x - sd * 70, 256], [x, 256 + 70], [x, 256 + 36], [x - sd * 34, 256], [x, 256 - 36]].map(([a, b]) => [a, b] as P2), "#ffd23a", 7);
    for (let i = 0; i < 2; i++) p.stroke(thru([x + sd * 26, 256 - 110 + i * 220], [x + sd * 6, 256 - 80 + i * 160], [x - sd * 24, 256 - 54 + i * 108], 4), 7, INK);
  }
  p.poly(ellPts(256, 256, 126, 34, 24).map(([x, y]) => [x, y] as P2), "rgba(255,255,255,0)", 0);
  for (let i = 0; i < 3; i++) p.stroke([[256 - 70 + i * 70, 256 - 56], [256 - 70 + i * 70, 256 + 56]], 5, rgba("#ffffff", 0.7));
};
/** WHOOSH streaks up the tube (soft-ish, 256 x 1024): v two drawings */
export const fxStreak = (p: Pen, v: number) => {
  for (let i = 0; i < 9; i++) { const x = 40 + 176 * rnd(61 + v, i), y0 = 60 + 700 * rnd(62 + v, i), L = 160 + 220 * rnd(63 + v, i), w = 4 + 7 * rnd(64 + v, i); p.g.fillStyle = `rgba(255,255,255,${0.5 + 0.4 * rnd(65 + v, i)})`; p.g.beginPath(); p.g.moveTo(x, y0 + L); p.g.lineTo(x + w, y0); p.g.lineTo(x - w, y0); p.g.closePath(); p.g.fill(); }
};
/** the STOPWATCH (512 x 512): a chunky chrome watch, a green "3 SEC" window, the hand jumping in 3 ticks (n 0..3), a ding star at 3 */
export const fxWatch = (p: Pen, n: number, v: number) => {
  const g = p.g;
  p.poly(rrect(222, 14, 290, 64, 10), "#c8d0dc", 6); p.poly(rrect(236, 6, 276, 24, 6), "#e8303a", 5);
  p.ell(256, 280, 218, 218, "#d8dee8", 10);
  const gr = g.createRadialGradient(220, 230, 20, 256, 280, 190); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#dfe8f6");
  g.save(); g.beginPath(); g.arc(256, 280, 180, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.restore(); p.ell(256, 280, 180, 180, null, 7);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.stroke([[256 + Math.cos(a) * 150, 280 + Math.sin(a) * 150], [256 + Math.cos(a) * 172, 280 + Math.sin(a) * 172]], i % 3 ? 5 : 9); }
  p.poly(rrect(160, 330, 352, 400, 12), "#14301c", 5); letter(p, "3 SEC", 256, 366, 62, "#6aff8a", 0, 0, 170);
  const a = -Math.PI / 2 + (n / 3) * Math.PI * 2 * 0.999; p.stroke([[256, 280], [256 + Math.cos(a) * 130, 280 + Math.sin(a) * 130]], 9); p.dot(256, 280, 15);
  p.stroke([[256, 280], [256 + Math.cos(a + Math.PI) * 30, 280 + Math.sin(a + Math.PI) * 30]], 9);
  if (n >= 3) { for (let i = 0; i < 5; i++) spark(p, 256 + Math.cos(i * 1.26 + v) * 250, 280 + Math.sin(i * 1.26 + v) * 250, 20 + 8 * (i % 2), i % 2 ? "#fff27a" : "#ffffff"); }
};

// ---------------- shot 5 ----------------
/** G-force lines (512 x 512): heavy streaks DOWN both sides of the head + sweat drops (v two drawings, k 0..1) */
export const fxG = (p: Pen, k: number, v: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = 256 + sd * (150 + i * 40) + (v ? 5 : -5) * sd, y0 = 90 + 40 * rnd(7 + v, i + (sd > 0 ? 9 : 0)), L = (120 + 90 * rnd(9 + v, i + (sd > 0 ? 4 : 0))) * k;
    p.poly([[x - 8, y0], [x + 8, y0], [x + 2, y0 + L]], INK, 0); p.poly([[x - 3.4, y0 + 6], [x + 3.4, y0 + 6], [x + 1, y0 + L - 8]], WHITE, 0);
  }
  if (k > 0.5) { drop(p, 120, 220 + (v ? 14 : 0), 0.3, 1.2); drop(p, 392, 250 + (v ? 0 : 14), -0.3, 1.1); }
};
/** whole-body SQUEEZE lines (512 x 640): pairs of > < clamps across legs, belly and both arms (v two drawings) */
export const fxBody = (p: Pen, v: number) => {
  const clamp = (x: number, y: number, w: number, sd: number) => { const j = v ? 4 : -4; p.poly([[x, y - 22], [x + sd * w, y], [x, y + 22], [x, y + 11], [x + sd * w * 0.5, y], [x, y - 11]].map(([a, b]) => [a + sd * (v ? 0 : 4) * -1, b + j * 0] as P2), "#ffd23a", 5); };
  for (const [y, w] of [[420, 40], [496, 44]] as const) { clamp(300 - 22, y, w, -1); clamp(300 + 22, y, w, 1); } // the belly
  for (const sd of [-1, 1]) { clamp(256 + sd * 190, 330, 40, -sd); clamp(256 + sd * 210, 250, 38, -sd); } // arms
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) clamp(256 + sd * 108, 560 + i * 54, 36, -sd); // legs
  for (let i = 0; i < 6; i++) p.stroke([[256 - 70 + i * 28, 392], [256 - 70 + i * 28 + (v ? 3 : -3), 520]], 4, rgba(INK, 0.5));
};
/** the TOILET thought bubble (512 x 512): a cute little toilet, the lid up, a toilet-paper roll on the wall; puffs down-left */
export const fxToilet = (p: Pen, v: number) => {
  const cl = puffPts(256, 206, 238, 178, 9, 17, 1.14);
  p.poly(cl, "#ffffff", 11); p.poly(cl, null, 11);
  p.ell(112, 408, 36, 28, WHITE, 9); p.ell(72, 466, 20, 16, WHITE, 8);
  local(p, 262, 218, v ? 0.03 : -0.03, () => {
    p.poly(rrect(-34, -104, 70, -10, 12), "#f4f6fa", 6); p.stroke([[-20, -90], [-20, -34]], 5, rgba("#9ab0c8", 0.8)); // the tank
    p.poly(rrect(50, -122, 76, -108, 4), "#c8d0dc", 4.5); // flush button
    p.poly([[-74, -6], [-10, -150], [-2, -148], [-60, -2]].map(([a, b]) => [a + 4, b + 6] as P2), "#e8eef6", 5); // the lid, up against the tank
    p.poly(thru([-86, -4], [-20, 22], [60, -4], 8).concat(thru([60, -4], [30, 60], [-20, 74], 6), thru([-20, 74], [-72, 62], [-86, -4], 6)), "#f4f6fa", 6.5); // the bowl
    p.ell(-12, 4, 52, 14, "#bfe8ff", 5); p.poly(rrect(-50, 70, 20, 100, 6), "#dfe6f0", 5); // water + the base
    p.ell(60, 20, 16, 10, rgba(WHITE, 0.9), 0);
  });
  // the roll on a bracket: it unrolls a little tail
  local(p, 396, 160, 0, () => { p.ell(0, 0, 38, 38, "#fffdf4", 6); p.ell(0, 0, 14, 14, "#c8a878", 4); p.stroke(thru([-6, 36], [-24, 68], [-10, 104], 6), 18, INK); p.stroke(thru([-6, 36], [-24, 68], [-10, 104], 6), 11, "#fffdf4"); });
  spark(p, 130, 120, 18, "#fff27a");
};

// ---------------- shot 6 ----------------
/** BEAN's strain lines (512 x 512): little radiating tick marks round the head + "nnngh" (v two drawings) */
export const fxNnngh = (p: Pen, v: number) => {
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + (i / 8) * Math.PI * 0.9 + (v ? 0.04 : -0.04), r0 = 214 + (i % 2) * 14, r1 = r0 + 56; p.stroke([[256 + Math.cos(a) * r0, 300 + Math.sin(a) * r0 * 0.92], [256 + Math.cos(a) * r1, 300 + Math.sin(a) * r1 * 0.92]], 12, INK); p.stroke([[256 + Math.cos(a) * (r0 + 4), 300 + Math.sin(a) * (r0 + 4) * 0.92], [256 + Math.cos(a) * (r1 - 4), 300 + Math.sin(a) * (r1 - 4) * 0.92]], 5, WHITE); }
  local(p, 140, 70, -0.18 + v * 0.04, () => letter(p, "nnngh", 0, 0, 74, vgrad(p, -36, 36, ["#ffffff", "#ffb0b0"]), 14, 0, 260, HAND));
};
/** a single tiny SPARKLE that fizzles (256 x 256): v 0 = fresh .. 1 = a last dying flicker */
export const fxFizzle = (p: Pen, v: number) => {
  const r = 70 * (1 - 0.75 * v);
  spark(p, 128, 128, r, "#fff27a", v * 0.6); p.dot(128, 128, 9 * (1 - v), WHITE);
  if (v > 0.2) for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4, d = 40 + 70 * v; p.dot(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 5 * (1 - v), "#ffe46a"); }
};
/** "ding!" (256 x 128), a proud little word */
export const fxDing = (p: Pen) => local(p, 128, 64, -0.14, () => letter(p, "ding!", 0, 0, 78, vgrad(p, -38, 38, ["#fffbd0", "#ffc830"]), 16, 6, 220));
void FONT; void shaky; void glow; void zig;
/** a huge SHAKY word (1024 x 512): per-letter wobble, two drawings (ph) */
export const fxShake = (p: Pen, word: string, ph: number) => shaky(p, word, 1024, 512, 250, ph * 1.7, 12, ["#fff6a0", "#ff9a20", "#e8202a"], 40, 14, 0.86, FONT, true, 256);
