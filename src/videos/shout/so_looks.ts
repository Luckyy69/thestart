// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   dawn = pale rose mist, the sun behind the mountain.   sun = the mountain is gone: gold and long shadows.   storm = the cloud covers it: blue.   late = rose gold.   room / alarm = inside the head.   city = sunset.   sea = turquoise to deep blue.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const dawnL = mk({ lit: [1.5, 1.2, 1.0], shade: [0.5, 0.46, 0.84], lift: [0.05, 0.03, 0.1], charTint: [1.05, 0.98, 0.94], sideTint: [0.97, 0.92, 1.0], charShade: 0.96, sunCol: "#ffd8b0", sunI: 3, sky: "#ffe4d8", ground: "#ffb0a0", hemiI: 1, fog: "#ffd8cc" });
const sunL = mk({ ...dawnL, lit: [1.72, 1.28, 0.8], shade: [0.42, 0.34, 0.76], charTint: [1.08, 0.99, 0.88], sunCol: "#ffcc70", fog: "#ffd08a" });
const lateL = mk({ ...dawnL, lit: [1.66, 1.14, 0.84], shade: [0.44, 0.32, 0.74], charTint: [1.07, 0.96, 0.9], sunCol: "#ffc080", fog: "#ffb8a0" });
const stormL = mk({ lit: [0.6, 0.7, 1.16], shade: [0.38, 0.42, 0.9], lift: [0.03, 0.05, 0.18], charTint: [0.92, 0.95, 1.06], sideTint: [0.9, 0.94, 1.08], charShade: 0.94, sunCol: "#b8c8ff", sunI: 2.4, sky: "#98a8ff", ground: "#7a84d8", hemiI: 0.95, fog: "#5a62b8" });
const roomL = mk({ lit: [1.3, 1.1, 1.08], shade: [0.6, 0.44, 0.82], lift: [0.05, 0.03, 0.09], charTint: [1.04, 0.98, 0.98], lambert: 0.3, sunCol: "#ffe8d8", sunI: 2.8, sky: "#ffd8f0", ground: "#ff9aa8", hemiI: 1, fog: "#a02a78" });
const alarmL = mk({ ...roomL, lit: [1.42, 1.0, 0.86], shade: [0.66, 0.34, 0.66], charTint: [1.07, 0.95, 0.92] });
const cityL = mk({ lit: [1.6, 1.0, 0.78], shade: [0.42, 0.28, 0.72], lift: [0.05, 0.02, 0.13], charTint: [1.05, 0.95, 0.92], charShade: 0.95, sunCol: "#ffb070", sunI: 3, sky: "#ffb8c8", ground: "#ff7a6a", hemiI: 1, fog: "#ff8a70" });
const seaL = mk({ lit: [0.86, 1.3, 1.3], shade: [0.22, 0.48, 0.86], lift: [0.0, 0.05, 0.12], charTint: [0.94, 1.02, 1.04], sideTint: [0.9, 0.98, 1.06], charShade: 0.95, lambert: 0.25, sunCol: "#c8fff0", sunI: 2.8, sky: "#a8fff0", ground: "#2a78c8", hemiI: 1, fog: "#2aa0c0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [] });
const E = [-8, 4, 12, 22, 40], flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  dawn: L(dawnL, ["#fff0dc", "#ffe2d2", "#ffc8c4", "#d8b4dc", "#86a8e4"], E, 1.14, ["#ffdcd0", 9, 60], 158, 17, [0.11, 0.08, 0.09]),
  sun: L(sunL, ["#fff0b0", "#ffd98a", "#ffb478", "#6cc4c4", "#1f8ab8"], E, 1.2, ["#ffd090", 12, 90], 158, 17, [0.13, 0.09, 0.07]),
  late: L(lateL, ["#ffe6b0", "#ffc490", "#ff9a90", "#b088cc", "#4a6ac4"], E, 1.18, ["#ffb89a", 12, 90], 158, 17, [0.12, 0.08, 0.08]),
  storm: L(stormL, ["#8a94e0", "#6a78d0", "#525cb8", "#3c469c", "#2a3078"], E, 1.12, ["#5a66c0", 9, 60], 158, 24, [0.06, 0.06, 0.12]),
  room: L(roomL, flat("#6a1a5e"), E, 1.16, ["#a02a78", 40, 200], 122, 44, [0.1, 0.06, 0.1]),
  alarm: L(alarmL, flat("#8a1a4a"), E, 1.2, ["#c02a5a", 40, 200], 122, 44, [0.13, 0.06, 0.07]),
  city: L(cityL, ["#ffdc78", "#ffac5a", "#ff6f68", "#b8468c", "#4a2a84"], E, 1.2, ["#ff8f70", 10, 90], 152, 20, [0.13, 0.06, 0.08]),
  sea: L(seaL, ["#0a4a8c", "#1070b0", "#1c9cc4", "#4accd4", "#a0f4e4"], [-26, -8, 8, 22, 38], 1.18, ["#1a8cba", 9, 40], 110, 62, [0.04, 0.1, 0.12]),
};
