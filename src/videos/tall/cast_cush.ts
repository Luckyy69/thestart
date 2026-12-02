// OWNER: cast. THE CUSHION FACES: cute faces on the 23 jelly cushions of the spine tower (+ the x-ray disc's hero cushion
// and the night inset's cushions, which reuse drawCushFace). Drawn centred at (cx, cy) in any unit (u = 1 face unit):
// big shiny eyes, a little mouth, tiny nub arms at the sides. Moods: "rest" (content smile), "wave" (one nub arm up,
// waving hello), "jiggle" (wobbly happy ^ ^), "strain" (squeezed: eyes > <, cheeks puffed, gritted, sweat), "drain"
// (tired, droopy), "sip" (sipping through a straw: cheeks hollow), "plump" (fat + delighted), "boing" (springy, eyes pop).
// Seeded variety per cushion (freckles, a tooth gap, a sleepy one, eyelashes).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, thru, rgba, local, glow } from "./cast_kit";
import { TALL_PAL } from "./story";

/** the 3D cushion face card scale (cast) + its face unit (canvas units per face unit at full fill): shared with fx_port's
 *  x-ray disc so the portal-1 dissolve registers (qa) */
export const CUSH_FACE_SC = 0.75, CUSH_FACE_U = 2.5;
export type CushMood = "rest" | "wave" | "jiggle" | "strain" | "drain" | "sip" | "plump" | "boing";
/** a cushion face. u = size unit (the eye radius is 9 u), sq = vertical squash (1 = round), ph = two-drawing phase */
export const drawCushFace = (p: Pen, cx: number, cy: number, u: number, mood: CushMood, seed: number, ph: number, k = 1, arms = true, wide = 1) => {
  const v = seed % 5, g = p.g, j = ph ? 1 : -1;
  g.save(); g.translate(cx, cy);
  const ex = 26 * u * wide, ey = -4 * u, er = 12.5 * u;
  // nub arms (behind nothing: they sit at the face's sides on the jelly)
  if (arms) for (const sd of [-1, 1]) {
    const up = mood === "wave" && sd > 0 ? k : mood === "boing" || mood === "plump" ? 0.6 : 0;
    const base: P2 = [sd * (ex + 36 * u), 6 * u], tip: P2 = [sd * (ex + (52 - 18 * up) * u) + (up > 0.5 && mood === "wave" ? j * 7 * u : 0), (12 - 46 * up) * u];
    p.stroke([base, tip], 13 * u, INK); p.stroke([base, tip], 8 * u, TALL_PAL.jellyHi);
    
  }
  // cheeks
  const puffed = mood === "strain" || mood === "plump";
  if (mood !== "sip") for (const sd of [-1, 1]) glow(p, sd * (ex + 8 * u), 10 * u, (puffed ? 13 : 9) * u, "#ff7aa0", puffed ? 0.8 : 0.5);
  if (mood === "strain") for (const sd of [-1, 1]) p.ell(sd * (ex + 14 * u), 8 * u, 13 * u, 10 * u, rgba("#ffb0c8", 0.6), 2 * u);
  // eyes
  const lw = 2.6 * u;
  for (const sd of [-1, 1]) {
    const x = sd * ex, y = ey;
    if (mood === "strain") { p.stroke([[x - sd * 12 * u, y - 10 * u], [x + sd * 10 * u, y], [x - sd * 12 * u, y + 10 * u]], 6 * u, INK); continue; } // (qa) bold: reads at phone size
    if (mood === "jiggle" || mood === "plump" || (mood === "rest" && v === 2) || mood === "sip") { p.arc(x, y + 3 * u, 8 * u, 7 * u, 200, 340, 3.4 * u, INK); continue; }
    if (mood === "drain") { p.ell(x, y + 2 * u, er * 0.9, er * 0.9, WHITE, lw); p.poly([[x - er, y - er], [x + er, y - er], [x + er, y + 1 * u], [x - er, y + 1 * u]], TALL_PAL.jellyDk, 0); p.stroke([[x - er, y + 1 * u], [x + er, y + 1 * u]], lw, INK); p.dot(x, y + 5 * u, 3.5 * u, INK); continue; }
    const R = mood === "boing" ? er * 1.25 : er;
    p.ell(x, y, R * 0.92, R, WHITE, lw);
    p.dot(x + sd * 1.5 * u, y + 2 * u, R * 0.55, INK);
    p.dot(x + sd * 1.5 * u - 2.6 * u, y - 1.4 * u, R * 0.2, WHITE);
    if (v === 3) for (let i = 0; i < 3; i++) p.stroke([[x + sd * (4 + 4 * i) * u, y - R * 0.86], [x + sd * (6 + 6 * i) * u, y - R * 1.3]], 2 * u, INK); // lashes
  }
  if (v === 1) for (let i = 0; i < 5; i++) p.dot((rnd(seed, i) - 0.5) * 30 * u + Math.sign(rnd(seed, i + 9) - 0.5) * (ex + 8 * u), 6 * u + (rnd(seed, i + 3) - 0.5) * 10 * u, 1.3 * u, "#c86a7a"); // freckles
  // mouth
  const my = 14 * u;
  switch (mood) {
    case "strain": {
      const m: P2[] = [[-14 * u, my - 2 * u], [14 * u, my - 2 * u], [12 * u, my + 6 * u], [-12 * u, my + 6 * u]];
      p.poly(m, WHITE, 2.4 * u); for (const x of [-6, 0, 6]) p.stroke([[x * u, my - 2 * u], [x * u, my + 6 * u]], 1.6 * u, INK);
      local(p, ex + 20 * u, -18 * u + j * 2 * u, 0.3, () => p.poly([[0, -9 * u], [5 * u, 2 * u], [0, 6 * u], [-5 * u, 2 * u]], "#bfe8ff", 2 * u)); // sweat
      break;
    }
    case "drain": p.stroke(thru([-9 * u, my + 3 * u], [0, my - 1 * u + j * 0.8 * u], [9 * u, my + 3 * u], 8), 2.8 * u, INK); break;
    case "sip": p.ell(0, my, 4.5 * u, 4.5 * u, "#5a1424", 2.2 * u); for (const sd of [-1, 1]) p.arc(sd * (ex + 4 * u), 6 * u, 6 * u, 10 * u, sd > 0 ? 100 : -80, sd > 0 ? 260 : 80, 2 * u, INK); break;
    case "boing": case "plump": case "jiggle": {
      const m: P2[] = [...thru([-13 * u, my - 3 * u], [0, my + (mood === "boing" ? 16 : 12) * u], [13 * u, my - 3 * u], 10)];
      p.poly(m, "#5a1424", 2.6 * u); p.ell(0, my + 4 * u, 6 * u, 3 * u, "#ff6f86", 0);
      break;
    }
    default: {
      p.stroke(thru([-11 * u, my - 1 * u], [0, my + 7 * u], [11 * u, my - 1 * u], 10), 2.8 * u, INK);
      if (v === 4) p.poly([[-3 * u, my + 2.4 * u], [3 * u, my + 2.4 * u], [2.6 * u, my + 6 * u], [-2.6 * u, my + 6 * u]], WHITE, 1.4 * u); // a tooth
    }
  }
  g.restore();
};
