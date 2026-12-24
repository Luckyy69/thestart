// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = the evening: a low warm sun from the right, long shadows.   dusk = the cloud sheet covers it: blue.   kit / tidy = the kitchen in his head, working / at rest.   track = the race track in his head.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.74, 1.26, 0.74], shade: [0.4, 0.33, 0.72], lift: [0.05, 0.03, 0.1], charTint: [1.07, 0.99, 0.9], sideTint: [0.97, 0.92, 1.0], charShade: 0.96, sunCol: "#ffca70", sunI: 3, sky: "#ffe4c8", ground: "#ffa880", hemiI: 1, fog: "#ffcf8a" });
const duskL = mk({ lit: [0.5, 0.64, 1.2], shade: [0.3, 0.36, 0.86], lift: [0.03, 0.05, 0.18], charTint: [0.9, 0.95, 1.06], sideTint: [0.9, 0.94, 1.08], charShade: 0.94, sunCol: "#b8c8ff", sunI: 2.4, sky: "#98a8ff", ground: "#7a84d8", hemiI: 0.95, fog: "#4a5ab8" });
const kitL = mk({ lit: [1.42, 1.18, 1.0], shade: [0.66, 0.42, 0.6], lift: [0.05, 0.03, 0.07], charTint: [1.05, 0.99, 0.95], lambert: 0.3, sunCol: "#fff0d8", sunI: 2.8, sky: "#ffe8e0", ground: "#ff9a80", hemiI: 1, fog: "#a01c34" });
const boxesL = mk({ ...kitL, lit: [1.12, 0.84, 1.02], shade: [0.34, 0.22, 0.56], lift: [0.04, 0.02, 0.09], charTint: [1.03, 0.96, 1.0] });
const tidyL = mk({ ...kitL, lit: [0.72, 0.56, 0.86], shade: [0.24, 0.17, 0.46], lift: [0.03, 0.02, 0.09], charTint: [1.0, 0.94, 1.0] });
const trackL = mk({ lit: [1.36, 1.16, 1.06], shade: [0.5, 0.42, 0.86], lift: [0.04, 0.03, 0.1], charTint: [1.03, 0.98, 1.0], lambert: 0.3, sunCol: "#fff0e0", sunI: 2.8, sky: "#e8e0ff", ground: "#8a9aff", hemiI: 1, fog: "#3a2aa0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [] });
const E = [-8, 4, 12, 22, 40], flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#fff0b4", "#ffdc90", "#ffb87a", "#f08c78", "#8a7ab8"], [-8, 5, 14, 26, 46], 1.2, ["#ffd090", 14, 120], 24, 18, [0.13, 0.09, 0.07]),
  dusk: L(duskL, ["#7a90e4", "#5a74d4", "#4258b8", "#30409a", "#222c74"], [-8, 5, 14, 26, 46], 1.12, ["#4a5ab8", 12, 90], 24, 24, [0.05, 0.06, 0.12]),
  kit: L(kitL, flat("#8a1428"), E, 1.18, ["#a01c34", 40, 200], 118, 46, [0.12, 0.07, 0.07]),
  tidy: L(tidyL, flat("#3a1040"), E, 1.14, ["#3a1040", 14, 60], 128, 40, [0.07, 0.04, 0.09]),
  boxes: L(boxesL, flat("#3a1040"), E, 1.14, ["#3a1040", 14, 60], 128, 40, [0.07, 0.04, 0.09]),
  track: L(trackL, flat("#2c2090"), E, 1.18, ["#3a2aa0", 16, 70], 122, 46, [0.08, 0.07, 0.12]),
};
