// OWNER: lead. The per-look light rigs. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x, 180 = from - x) + an elevation.
//   dawn = the low sun straight behind the enormous windows: apricot and rose, long window shadows run towards us.   shade = the plane stands in front of the sun: calm blue, the square lamps glow.
//   hall = behind his eyes, emerald and gold.   office = the wombat's, flat grey-green.   lab = white, sky blue, lemon.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
/** sea = [near, far, light], seaK = how strong the path of light lies on it */
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[]; sea: string[]; seaK: number; tint: C3 };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const dawnL = mk({ lit: [1.62, 1.22, 0.84], shade: [0.94, 0.7, 0.82], lift: [0.05, 0.03, 0.07], charTint: [1.05, 0.99, 0.93], sideTint: [0.97, 0.93, 1.0], charShade: 0.95, sunCol: "#ffd090", sunI: 3, sky: "#ffe0c8", ground: "#ffa080", hemiI: 1, fog: "#ffd0b0" });
const shadeL = mk({ lit: [0.74, 0.8, 1.16], shade: [0.6, 0.64, 1.04], lift: [0.03, 0.04, 0.12], charTint: [0.99, 0.98, 1.03], sideTint: [0.94, 0.95, 1.05], charShade: 0.95, sunCol: "#b8c8ff", sunI: 2.4, sky: "#90a8ff", ground: "#7080d0", hemiI: 0.9, fog: "#6070c8" });
const hallL = mk({ lit: [1.46, 1.28, 0.98], shade: [0.7, 0.62, 0.86], lift: [0.05, 0.04, 0.07], lambert: 0.25, sunCol: "#ffe8b0", sunI: 2.9, sky: "#fff0d0", ground: "#d88a70", hemiI: 1, fog: "#0f6a5a" });
const officeL = mk({ lit: [1.16, 1.2, 1.12], shade: [0.62, 0.72, 0.84], lift: [0.03, 0.05, 0.07], charTint: [1.0, 1.0, 0.98], lambert: 0.3, sunCol: "#f4ffe8", sunI: 2.6, sky: "#e0f4f0", ground: "#8a9ab0", hemiI: 1, fog: "#7fa0a8" });
const labL = mk({ lit: [1.3, 1.29, 1.22], shade: [0.72, 0.8, 1.02], lift: [0.05, 0.05, 0.08], charTint: [1.02, 1.0, 0.98], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, lambert: 0.3, sunCol: "#fff8e8", sunI: 2.9, sky: "#e8f6ff", ground: "#fff4d0", hemiI: 1, fog: "#e8f6ff" });
const L = (light: LightPreset, c: string[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, tint: C3): LookDef => ({ light, sky: { c, e: E }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [], sea: [], seaK: 0, tint });
const E = [-6, 1.5, 9, 19, 34], flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  dawn: L(dawnL, ["#fff0b8", "#ffdf98", "#ffb68c", "#f58aa0", "#c86ab8"], 1.16, ["#ffd0b0", 40, 420], 284, 21, [0.14, 0.1, 0.09], [1, 0.97, 0.95]),
  shade: L(shadeL, ["#e8b8c8", "#d0a0c8", "#a088d0", "#7a78d0", "#5a60c0"], 1.12, ["#8a90d8", 40, 420], 284, 21, [0.07, 0.07, 0.13], [0.84, 0.88, 1.0]),
  hall: L(hallL, flat("#0f6a5a"), 1.14, ["#0f6a5a", 40, 120], 118, 46, [0.1, 0.09, 0.07], [1, 0.98, 0.95]),
  office: L(officeL, flat("#7fa0a8"), 1.08, ["#7fa0a8", 40, 120], 122, 50, [0.05, 0.06, 0.07], [0.97, 1, 1]),
  lab: L(labL, flat("#e8f6ff"), 1.14, ["#e8f6ff", 40, 200], 128, 50, [0.08, 0.08, 0.09], [1, 1, 1]),
};
