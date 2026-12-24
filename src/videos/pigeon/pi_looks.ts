// OWNER: lead. The per-look light rigs. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x, 180 = from - x) + an elevation.
//   gold = the late sun, low behind the houses on the left: long shadows run towards us to the right.   deep = the sun is gone: the city turns blue.   night = the same evening at the hidden home, warm windows.   morn = the weeks go by: fresh morning light.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
/** sea = [near, far, light], seaK = how strong the path of light lies on it */
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[]; sea: string[]; seaK: number; tint: C3 };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.72, 1.24, 0.8], shade: [0.86, 0.6, 0.78], lift: [0.05, 0.03, 0.07], charTint: [1.05, 0.98, 0.9], sideTint: [0.97, 0.93, 1.0], charShade: 0.95, sunCol: "#ffcf88", sunI: 3, sky: "#ffe0c0", ground: "#ffa080", hemiI: 1, fog: "#ffc89a" });
const duskL = goldL;
const deepL = mk({ lit: [0.6, 0.64, 1.02], shade: [0.5, 0.52, 0.94], lift: [0.03, 0.03, 0.11], charTint: [0.98, 0.97, 1.04], sideTint: [0.94, 0.95, 1.05], charShade: 0.95, sunCol: "#a8b8ff", sunI: 2.4, sky: "#8098ff", ground: "#6070c8", hemiI: 0.9, fog: "#4a58b8" });
const nightL = mk({ lit: [0.7, 0.72, 1.14], shade: [0.54, 0.52, 0.96], lift: [0.03, 0.03, 0.1], charTint: [1.02, 0.98, 0.98], sideTint: [0.95, 0.94, 1.04], charShade: 0.95, sunCol: "#b8c4ff", sunI: 2.4, sky: "#90a4ff", ground: "#ff9a60", hemiI: 0.9, fog: "#4a58b8" });
const mornL = mk({ lit: [1.46, 1.36, 1.16], shade: [0.78, 0.76, 0.98], lift: [0.04, 0.04, 0.07], charTint: [1.02, 1.0, 0.97], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, lambert: 0.2, sunCol: "#fff0d0", sunI: 2.9, sky: "#e0f2ff", ground: "#ffe0b8", hemiI: 1, fog: "#bfe4f4" });
const L = (light: LightPreset, c: string[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, tint: C3): LookDef => ({ light, sky: { c, e: E }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [], sea: [], seaK: 0, tint });
const E = [-6, 1.5, 9, 19, 34], flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#fff2b0", "#ffe08a", "#ffb878", "#f98c86", "#d8689a"], 1.16, ["#ffd0a0", 26, 240], 152, 20, [0.14, 0.1, 0.09], [1, 0.97, 0.95]),
  dusk: L(duskL, ["#fff2b0", "#ffe08a", "#ffb878", "#f98c86", "#d8689a"], 1.16, ["#ffd0a0", 26, 240], 292, 17, [0.14, 0.1, 0.09], [1, 0.97, 0.95]),
  deep: L(deepL, ["#f0a0b8", "#c088c8", "#7f78d0", "#4f5ec0", "#3448a0"], 1.14, ["#7a7cd8", 26, 260], 292, 17, [0.06, 0.06, 0.12], [0.84, 0.88, 1.0]),
  night: L(nightL, ["#c088c8", "#8f80d0", "#5a68c8", "#3f52b0", "#2c3f94"], 1.14, ["#5a68c8", 26, 260], 130, 40, [0.08, 0.06, 0.1], [0.92, 0.92, 1.0]),
  morn: L(mornL, ["#fff4d0", "#e0f4f0", "#a8e0f4", "#74c4ee", "#4aa4e0"], 1.14, ["#c8ecf4", 40, 260], 142, 27, [0.08, 0.08, 0.09], [1, 1, 1]),
};
