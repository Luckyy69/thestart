// OWNER: agent a (sets). WHERE everything outdoors stands (pure data, no three.js, so out/egg/sets/check.mjs can test it) + THE ROLLING GROUND: story terrAt plus soft swells, a wavy crest and
// overlapping mounds. Rule: where letters, eggs or the cast stand, groundAt = terrAt (contract); elsewhere it only ever rises a little.
import { terrAt, HILL, smooth } from "./story";
type P5 = [number, number, number, number, number];
/** round mounds [x, z, rx, rz, top y]: the ground is the higher of the two, so each one draws its own curved outline in front of the next */
const FARM_M: P5[] = [[3.3, -5.1, 2.5, 1.5, 1.72], [-3.7, -5.5, 2.1, 1.3, 1.98], [0.75, -4.75, 1.75, 0.95, 1.5], [2.55, -3.35, 1.75, 1.0, 0.62], [-3.7, -3.4, 1.35, 0.9, 0.6], [-10.5, -9.5, 4.2, 2.6, 2.7], [9.6, -9, 4, 2.6, 2.4]];
const HILL_M: P5[] = [[-9.5, -17, 5.5, 4, 4.6], [11.5, -13.5, 4.2, 3.4, 4.4], [3.6, -4.7, 2.1, 1.2, 1.3], [-3.7, -5.0, 2.1, 1.2, 1.5], [-0.5, -4.5, 1.5, 0.8, 1.2], [-6.5, -9.5, 2.6, 2.0, 2.7], [7.2, -9.8, 2.6, 2.0, 2.6]];
const dome = (M: P5[], x: number, z: number, y0: number) => { let y = -99; for (const [cx, cz, rx, rz, top] of M) { const q = ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2; if (q < 1.2) y = Math.max(y, y0 + top - 1.15 * q * Math.min(1.5, top)); } return y; };
export const groundAt = (x: number, z: number) => {
  const t = terrAt(x, z), hx = x - HILL[0], hz = z - HILL[2], hill = Math.hypot(hx, hz) < 24, lx = hill ? hx - 0.12 : x, lz = hill ? hz : z;
  // the crest in front of the letters: dips before each letter, soft humps between them (never where they stand)
  const c = smooth((-4.9 - lz) / 0.9) * smooth((lz + 7.0) / 0.55) * smooth((5.5 - Math.abs(lx)) / 1.5); let y = t + c * (0.1 - 0.13 * Math.cos((lx * 6.283) / 2.12) + 0.05 * Math.sin(lx * 1.3 + (hill ? 2 : 0.4)));
  if (hill) y += smooth((hz - 3.6) / 2.4) * smooth((17 - hz) / 7) * smooth((20 - Math.abs(hx)) / 6) * (0.32 + 0.38 * Math.sin(hx * 0.62 + 0.5 * Math.sin(hz * 0.5) + 0.7));   // (the plateau's front edge rolls)
  return Math.max(y, hill ? dome(HILL_M, hx, hz, HILL[1]) : dome(FARM_M, x, z, 0));
};
/** THE PATHS: centre line x = a + b * sin((z + 1.4) * c), d = extra half width. They run up the GAP between the hen and BEAN (never out of the top of a head); in the ending no gap is
 *  left. (QA A3: no narrow upright path behind the letters, ever) */
export const PATH = { farm: [0, 0, 1, -9], hill: [0, 0, 1, -9] };   // (d = -9: gone. The broad sandy yard at the cast's feet is the only sand; the slopes carry flower clumps)
// ---- plants + animals (farm: world x, z; hill: relative to HILL)
export const SUNFLOWERS: number[][] = [[-3.15, -2.9, 1.55, 1.15, 0.2], [-3.85, -2.5, 1.95, 1.3, 0.3], [-4.7, -2.9, 1.6, 1.15, 0.2], [2.95, -1.75, 1.12, 0.95, -0.25], [3.75, -1.45, 1.45, 1.1, -0.35], [4.75, -1.9, 1.2, 1.0, -0.3], [-5.0, -7.2, 1.7, 1.5, 0.1], [6.9, -6.6, 1.3, 1.3, -0.1], [-6.0, -8.4, 1.7, 1.4, 0.1]];
/** the background flock [x, z, size, colour, turn] (each hen is hidden in the shots where she would touch a head or the far THE) */
export const FLOCK: number[][] = [[-3.7, -5.7, 0.95, 1, 0.2], [2.7, -5.7, 0.85, 0, 3.4], [3.9, -9.4, 1.2, 2, 3.4], [5.6, -9.6, 1.35, 0, 0.3], [-4.7, -8.2, 1.3, 0, 0.2], [-3.9, -7.0, 1.0, 2, 0.4]];
export const flockOn = (i: number, f: number) => !((i === 1 || i === 3) && f >= 306 && f < 341) && !(i === 2 && f >= 30 && f < 52) && !(i === 4 && f >= 71 && f < 93) && !(i === 5 && (f < 30 || f >= 808));
export const PUMPKINS: number[][] = [[2.35, -1.3, 1.1], [2.8, -0.9, 0.8], [-2.6, -1.5, 1.05], [-3.1, -1.1, 0.75], [-5.6, -4.8, 1.4]];
export const FARM_CLUMPS: number[][] = [[-3.05, -3.95, 0, 7], [-2.6, -5.5, 1, 6], [3.35, -5.7, 3, 6], [1.95, -5.95, 1, 5], [-1.35, -5.9, 3, 5], [1.05, -2.55, 0, 6], [1.75, -2.75, 2, 6], [2.75, -2.75, 1, 6], [-2.75, -2.35, 2, 6], [-3.7, -6.2, 0, 6], [3.95, -6.4, 2, 6], [1.15, -5.85, 0, 4], [4.6, -3.9, 0, 6], [-4.6, -4.4, 1, 6], [5.6, -5.4, 3, 7], [-2.8, -5.0, 3, 6], [1.6, -2.2, 2, 6]];
export const HILL_CLUMPS: number[][] = [[-2.6, -3.0, 0, 7], [2.9, -3.1, 1, 7], [-3.4, -5.7, 1, 6], [3.5, -5.6, 2, 6], [-2.3, -1.9, 2, 5], [1.75, -1.9, 3, 6], [-3.0, -1.2, 3, 6], [2.5, -1.0, 0, 5], [4.6, -6.6, 0, 6], [-4.7, -6.7, 2, 6], [-0.4, -2.4, 2, 5], [0.8, -3.0, 1, 6], [1.5, -2.4, 0, 5]];
