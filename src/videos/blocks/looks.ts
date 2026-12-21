// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3): deep coloured
// shade, bright candy lights; no beige-on-beige. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 180 =
// from the screen-left) + an elevation; it stays the same across "gold" / "dream" / "dusk" so nothing swings on a ramp.
//   gold   the town at golden hour: a warm low key from the front-left, long soft shadows to the right, violet shade, a peach -> rose -> blue sky.
//          (the visible SUN DISC is sets_sky's: sunDeg)
//   dusk   a cloud crate has dropped over the sun: rose-violet, the windows glowing.
//   dream  the deep violet -> teal night: glossy crates lit by a big round moon (front-left), strong colour, never murky, never black.
//   lab    the cozy lab by lamp light: warm key, teal walls, plum floor.   night = the same room, the lamp dimmed: blue-violet, faces still clear.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, BEAT } from "./story";

type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number;
};
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => {
  const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl);
  return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e));
};
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.58, 1.28, 0.94], shade: [0.6, 0.48, 0.78], lift: [0.05, 0.03, 0.07], charTint: [1.04, 0.98, 0.93], sideTint: [0.92, 0.9, 1.06], charShade: 0.92,
  sunCol: "#ffc078", sunI: 3.2, sky: "#8f9cf0", ground: "#b86a4a", hemiI: 0.8, fog: "#ffbfa0" });
const duskL = mk({ ...goldL, lit: [0.98, 0.72, 0.98], shade: [0.44, 0.35, 0.74], lift: [0.05, 0.03, 0.09], charTint: [0.98, 0.9, 1.02], sideTint: [0.86, 0.84, 1.1], sunCol: "#ff9ab0", sunI: 1.8, fog: "#c07ab8" });
const dreamL = mk({ lit: [1.24, 1.12, 1.46], shade: [0.44, 0.36, 0.88], lift: [0.04, 0.03, 0.11], charTint: [0.99, 0.96, 1.06], sideTint: [0.8, 0.82, 1.14], charShade: 0.9,
  sunCol: "#e4dcff", sunI: 2.4, sky: "#7a6af0", ground: "#2a8a98", hemiI: 0.9, fog: "#4c3cc0" });
const labL = mk({ lit: [1.4, 1.2, 0.98], shade: [0.56, 0.5, 0.72], lift: [0.06, 0.04, 0.05], charTint: [1.02, 0.98, 0.95], sideTint: [0.94, 0.92, 1.02], charShade: 0.92,
  sunCol: "#ffd8a0", sunI: 2.2, sky: "#f0d8c0", ground: "#a86a80", hemiI: 1.1, fog: "#3b97a0" });
const nightL = mk({ ...labL, lit: [0.82, 0.74, 1.14], shade: [0.4, 0.34, 0.76], lift: [0.04, 0.03, 0.1], charTint: [0.94, 0.92, 1.05], sideTint: [0.82, 0.84, 1.12], sunCol: "#b8b0ff", sunI: 1.4 });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef =>
  ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const dreamSky = ["#2fb0b8", "#4a56d0", "#5a34b8", "#3a2496", "#241468"], E = [0, 8, 20, 36, 60];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffd36e", "#ffb678", "#ffa0b4", "#86b0ff", "#3f7cf0"], [0, 7, 15, 25, 46], 1.12, [goldL.fog, 45, 460], 128, 34, [0.16, 0.08, 0.05]),
  dusk: L(duskL, ["#ff8a80", "#f4709e", "#b65ccc", "#6a50cc", "#38349c"], [0, 7, 15, 26, 48], 1.12, [duskL.fog, 45, 460], 128, 34, [0.1, 0.05, 0.1]),
  dream: L(dreamL, dreamSky, E, 1.18, [dreamL.fog, 11, 60], 128, 42, [0.06, 0.05, 0.14]),
  lab: L(labL, dreamSky, E, 1.12, [labL.fog, 60, 400], 112, 46, [0.14, 0.08, 0.06]),
  night: L(nightL, dreamSky, E, 1.12, [nightL.fog, 60, 400], 118, 44, [0.05, 0.05, 0.12]),
};

// ---------------- THE LAB's DAYS: the light turns with the round window (hard jumps on the cuts) ----------------
/** mode 0 noon (intro), 1 DAY 1 morning, 2 DAY 2 sunset, 3 DAY 3 night, 4 "forgot": a new dawn; u = 0..1 through that day (the sun / moon moves) */
export const roomAt = (f: number): { mode: number; u: number } => {
  const D = [251, BEAT.day1, BEAT.day2, BEAT.day3, BEAT.forgot, 384]; let m = 0; while (m < 4 && f >= D[m + 1]) m++;
  return { mode: m, u: Math.max(0, Math.min(1, (f - D[m]) / (D[m + 1] - D[m]))) };
};
/** absolute lit / shade / character tint per mode + the colour the window throws into the room (applied by lightfx after world set the look) */
export const LAB_DAYS: { lit: C3; shade: C3; char: C3; win: string; winK: number; lampK: number }[] = [
  { lit: [1.4, 1.22, 1.02], shade: [0.56, 0.52, 0.74], char: [1.02, 0.98, 0.95], win: "#bfeaff", winK: 0.4, lampK: 0.3 },
  { lit: [1.2, 1.36, 1.42], shade: [0.48, 0.6, 0.9], char: [0.98, 1.0, 1.03], win: "#c8f0ff", winK: 0.6, lampK: 0.12 },
  { lit: [1.72, 1.02, 0.58], shade: [0.74, 0.36, 0.5], char: [1.08, 0.94, 0.82], win: "#ff8a3a", winK: 0.85, lampK: 0.3 },
  { lit: [0.7, 0.72, 1.24], shade: [0.32, 0.32, 0.78], char: [0.9, 0.9, 1.06], win: "#8f8aff", winK: 0.5, lampK: 0.75 },
  { lit: [1.52, 1.14, 1.08], shade: [0.68, 0.48, 0.74], char: [1.03, 0.97, 0.97], win: "#ffb0c8", winK: 0.6, lampK: 0.3 },
];
