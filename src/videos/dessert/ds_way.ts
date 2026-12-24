// OWNER: lead (sets). The landscape's way (from the story) + the round hills' outline.
export { wayOf } from "./story";
export const thruPts = (P: number, h: number, a: number): [number, number][] => Array.from({ length: 28 }, (_, i) => { const u = (i / 28) * Math.PI * 2; return [(i / 28) * P, h + a * Math.sin(u) + 0.4 * a * Math.sin(2 * u + 1)]; });
