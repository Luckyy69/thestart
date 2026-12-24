// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   gold  the temple in low warm light from the upper left.   thinkL  the same, closer and quieter.   sunset  rose and orange, the light from the front (both halves alike).   hallDark -> hallSun  a cool stone hall; the slabs open and the low orange sun shines right at us.
//   cubes / pinkCubes  the bright test world.   mirror  lilac and gold, light from the front.   office  deep blue archive, a warm desk.   study  coral and cream.   gates  close to the wall.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.6, 1.26, 0.86], shade: [0.5, 0.42, 0.78], lift: [0.05, 0.03, 0.07], charTint: [1.05, 0.99, 0.93], sideTint: [1.0, 0.9, 0.98], charShade: 0.94, sunCol: "#ffdc98", sunI: 3, sky: "#ffe8c0", ground: "#ffb070", hemiI: 1.0, fog: "#ffd9a0" });
const thinkLt = mk({ ...goldL, lit: [1.36, 1.1, 0.86], shade: [0.42, 0.38, 0.78] });
const setL = mk({ ...goldL, lit: [1.62, 0.98, 0.72], shade: [0.5, 0.3, 0.74], lift: [0.07, 0.02, 0.08], charTint: [1.05, 0.95, 0.94], sunCol: "#ffb080", sky: "#ff9ab0", ground: "#ff7a80", fog: "#ff9a80" });
const hallD = mk({ lit: [0.95, 1.0, 1.3], shade: [0.3, 0.44, 0.86], lift: [0.02, 0.04, 0.08], charTint: [0.94, 0.98, 1.05], sideTint: [0.8, 0.9, 1.1], charShade: 0.92, sunCol: "#ffc080", sunI: 2.5, sky: "#6ab0d8", ground: "#4a5ab0", hemiI: 0.9, fog: "#1f4a7a" });
const hallS = mk({ lit: [2.1, 1.2, 0.5], shade: [0.42, 0.26, 0.62], lift: [0.05, 0.02, 0.06], charTint: [1.06, 0.95, 0.87], sideTint: [1.05, 0.85, 0.85], charShade: 0.95, sunCol: "#ffb050", sunI: 3, sky: "#ff9a5a", ground: "#c04a70", hemiI: 0.95, fog: "#ff9a4a" });
const cubeL = mk({ lit: [1.46, 1.36, 1.16], shade: [0.6, 0.58, 1.0], lift: [0.04, 0.04, 0.08], charTint: [1.03, 1.0, 0.97], sideTint: [0.95, 0.96, 1.05], charShade: 0.94, sunCol: "#fff0c8", sunI: 3, sky: "#c8f0ff", ground: "#ffc0d8", hemiI: 1, fog: "#a8e8f8" });
const mirL = mk({ ...cubeL, lit: [1.42, 1.26, 1.12], shade: [0.6, 0.5, 0.96], sky: "#e8d8ff", ground: "#ffd8a0", fog: "#d8c8ff" });
const offL = mk({ lit: [1.46, 1.22, 0.92], shade: [0.42, 0.5, 0.96], lift: [0.03, 0.04, 0.08], charTint: [1.04, 0.99, 0.94], sideTint: [0.95, 0.94, 1.04], charShade: 0.93, sunCol: "#ffdca0", sunI: 2.8, sky: "#a8c8ff", ground: "#d8a05a", hemiI: 0.95, fog: "#1c3a80" });
const stuL = mk({ ...cubeL, lit: [1.44, 1.28, 1.08], shade: [0.62, 0.52, 0.94] });
const gateL = mk({ ...goldL, lit: [1.52, 1.24, 0.9], shade: [0.54, 0.46, 0.78] });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, shadowMin = 10): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50], EI = [0, 4, 11, 21, 38], GS = ["#fff0b8", "#ffdf98", "#ffc684", "#8fdcd8", "#3fb0d8"];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, GS, EI, 1.2, ["#ffdca4", 16, 190], 128, 30, [0.14, 0.08, 0.04], 34),
  thinkL: L(thinkLt, ["#ffd890", "#ffc684", "#f0a080", "#58b8c0", "#2f90c0"], EI, 1.2, ["#ffc684", 12, 120], 128, 30, [0.12, 0.07, 0.06], 34),
  sunset: L(setL, ["#ffe07a", "#ffae5a", "#ff7a6a", "#e0508a", "#8a3aa8"], EI, 1.2, ["#ff9a70", 16, 170], 90, 34, [0.18, 0.06, 0.06], 34),
  hallDark: L(hallD, flat("#12325c"), E, 1.16, [hallD.fog, 8, 60], -90, 13, [0.03, 0.08, 0.14], 16),
  hallSun: L(hallS, ["#ffe070", "#ffb040", "#ff8a3a", "#f0605a", "#c83a70"], EI, 1.2, [hallS.fog, 10, 90], -90, 13, [0.2, 0.08, 0.06], 16),
  cubes: L(cubeL, ["#e8fff4", "#b8f4f0", "#78dcf4", "#48b8f4", "#2f94ee"], EI, 1.2, ["#b8f0f4", 20, 120], 50, 48, [0.1, 0.1, 0.09]),
  pinkCubes: L(cubeL, ["#fff0c0", "#ffd0c8", "#ffa8cc", "#ff80bc", "#f05cae"], EI, 1.2, ["#ffc8cc", 20, 120], 50, 48, [0.12, 0.08, 0.1]),
  mirror: L(mirL, flat("#cdb8ff"), E, 1.18, ["#d8c8ff", 20, 100], 90, 46, [0.12, 0.09, 0.1]),
  office: L(offL, flat("#16306e"), E, 1.18, [offL.fog, 10, 60], 54, 50, [0.06, 0.08, 0.12]),
  study: L(stuL, flat("#ff9a8a"), E, 1.16, ["#ff9a8a", 20, 120], 60, 50, [0.12, 0.08, 0.08]),
  gates: L(gateL, GS, EI, 1.2, ["#ffdca4", 16, 160], 112, 36, [0.14, 0.09, 0.04]),
};
