// OWNER: lead. The per-look light rigs (rich, saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   gala  the sold-out house: amber chandelier light on crimson, plum shadows.   sick  the same drained and green-grey.   night  the house lights are down: moon silver on ink blue.   expert  the golden hour of his life.
//   lab  a bright, minty recording studio.   gold  the chip has begun to shine.   ctrl / red  the dark control room / everything in the red.   brain  the coral tribunal.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; crowd: string };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: false, bias: -0.0005, normalBias: 0.025, ...o });
const gala = mk({ lit: [1.5, 1.22, 0.9], shade: [0.5, 0.3, 0.46], lift: [0.05, 0.015, 0.05], charTint: [1.04, 0.99, 0.95], sideTint: [1.0, 0.88, 0.98], charShade: 0.93, sunCol: "#ffdca0", sunI: 2.8, sky: "#ffc890", ground: "#c04a5a", hemiI: 0.85, fog: "#6a1c34" });
const sick = mk({ ...gala, lit: [0.96, 1.02, 0.78], shade: [0.34, 0.4, 0.42], lift: [0.03, 0.05, 0.04], charTint: [0.95, 1.0, 0.92], sideTint: [0.86, 0.98, 0.9], sunCol: "#dfe8b0", sunI: 2.2, sky: "#a8b890", ground: "#6a6a5a", hemiI: 0.8, fog: "#4a4a3a" });
const night = mk({ ...gala, lit: [0.56, 0.74, 1.3], shade: [0.13, 0.17, 0.48], lift: [0.01, 0.02, 0.09], charTint: [0.66, 0.8, 1.16], sideTint: [0.5, 0.64, 1.18], charShade: 0.88, sunCol: "#b8d4ff", sunI: 2.4, sky: "#5a78e0", ground: "#2a2a78", hemiI: 0.6, fog: "#10164a" });
const expert = mk({ ...gala, lit: [1.62, 1.26, 0.78], shade: [0.56, 0.3, 0.38], lift: [0.07, 0.03, 0.03], charTint: [1.06, 1.0, 0.92], sunCol: "#ffd278", sunI: 3.0, sky: "#ffd27a", ground: "#e0704a", hemiI: 0.9, fog: "#8a3424" });
const lab = mk({ lit: [1.36, 1.3, 1.18], shade: [0.56, 0.66, 0.96], lift: [0.05, 0.06, 0.09], charTint: [1.03, 1.0, 0.98], sideTint: [0.92, 0.96, 1.05], charShade: 0.94, sunCol: "#fff2d0", sunI: 2.9, sky: "#d0f4ff", ground: "#ffd0b0", hemiI: 1.0, fog: "#bfe8ec" });
const gold = mk({ ...lab, lit: [1.62, 1.3, 0.82], shade: [0.62, 0.46, 0.72], lift: [0.07, 0.04, 0.04], charTint: [1.06, 1.0, 0.92], sunCol: "#ffd880", sunI: 3.0, sky: "#ffe2a0", ground: "#ffb078", fog: "#ffd8a0" });
const ctrl = mk({ lit: [1.02, 1.12, 1.24], shade: [0.26, 0.32, 0.72], lift: [0.02, 0.04, 0.11], charTint: [0.98, 1.0, 1.03], sideTint: [0.8, 0.94, 1.14], charShade: 0.92, sunCol: "#e8f4ff", sunI: 2.4, sky: "#6ac8e8", ground: "#5a3a98", hemiI: 0.75, fog: "#141c50" });
const red = mk({ ...ctrl, lit: [1.5, 0.86, 0.74], shade: [0.56, 0.2, 0.46], lift: [0.09, 0.02, 0.05], charTint: [1.06, 0.95, 0.92], sideTint: [1.1, 0.8, 0.9], sunCol: "#ffa070", sunI: 2.9, sky: "#ff8a70", ground: "#c03a7a", hemiI: 0.95, fog: "#6a1638" });
const brain = mk({ lit: [1.4, 1.14, 1.0], shade: [0.52, 0.34, 0.72], lift: [0.05, 0.03, 0.08], charTint: [1.03, 0.99, 0.98], sideTint: [0.98, 0.88, 1.06], charShade: 0.94, sunCol: "#ffe0b8", sunI: 2.7, sky: "#ffc0b0", ground: "#a04ac0", hemiI: 0.95, fog: "#c84a6a" });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50];
const L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3, crowd: string, fog: [number, number] = [14, 90]): LookDef => ({ light, sky: { c: flat(c), e: E }, fog: [light.fog, ...fog], sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, crowd });
export const LOOKS: Record<Look, LookDef> = {
  gala: L(gala, "#4a1028", 1.16, 118, 44, [0.14, 0.05, 0.04], "#fff0dc", [9, 46]), sick: L(sick, "#2c2c26", 0.9, 118, 44, [0.05, 0.06, 0.03], "#a8b494", [9, 46]), night: L(night, "#0a0f38", 1.12, 148, 34, [0.03, 0.06, 0.16], "#3c4c98", [9, 46]),
  expert: L(expert, "#5a1c1c", 1.18, 104, 50, [0.2, 0.09, 0.02], "#fff0cc", [9, 50]), lab: L(lab, "#8ad0d8", 1.14, 122, 48, [0.08, 0.1, 0.1], "#ffffff"), gold: L(gold, "#ffc070", 1.18, 122, 48, [0.2, 0.12, 0.02], "#ffffff"),
  ctrl: L(ctrl, "#141c50", 1.14, 128, 46, [0.03, 0.07, 0.14], "#ffffff"), red: L(red, "#6a1638", 1.18, 128, 46, [0.2, 0.04, 0.04], "#ffffff"), brain: L(brain, "#c84a6a", 1.14, 124, 46, [0.12, 0.06, 0.1], "#ffffff"),
};
