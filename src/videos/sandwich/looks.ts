// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 180 = from the screen-left) + an elevation.
//   gold   early golden sun over the lake: honey key, violet shade, a cream -> peach -> clear blue sky.      dusk   the sun has gone: teal + violet air, warm lanterns from behind.
//   diner  the snack bar in his head: coral + teal, lamps on.   dim   half the lamps are out.   warm   the doors are open: honey light.      lab   mint + white, bright and clean.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.46, 1.22, 0.96], shade: [0.52, 0.5, 0.86], lift: [0.04, 0.03, 0.09], charTint: [1.03, 0.99, 0.95], sideTint: [0.94, 0.88, 1.06], charShade: 0.92, sunCol: "#ffd08a", sunI: 3.1, sky: "#a9c4ff", ground: "#d08a5a", hemiI: 0.9, fog: "#ffd9b0" });
const duskL = mk({ ...goldL, lit: [1.06, 0.98, 1.0], shade: [0.34, 0.4, 0.82], lift: [0.02, 0.04, 0.1], charTint: [0.98, 0.97, 1.02], sideTint: [0.8, 0.9, 1.12], sunCol: "#ffcf98", sunI: 2.2, sky: "#5a9ae0", ground: "#5a4a9a", hemiI: 0.85, fog: "#6a8ed0" });
const dinerL = mk({ lit: [1.4, 1.14, 1.02], shade: [0.52, 0.42, 0.78], lift: [0.05, 0.03, 0.08], charTint: [1.02, 0.98, 0.98], sideTint: [0.92, 0.88, 1.06], charShade: 0.92, sunCol: "#ffdcb0", sunI: 2.8, sky: "#c0a4f0", ground: "#d07a7a", hemiI: 0.95, fog: "#7a3a80" });
const dimL = mk({ ...dinerL, lit: [0.8, 0.72, 0.92], shade: [0.3, 0.3, 0.62], lift: [0.02, 0.02, 0.07], charTint: [0.94, 0.94, 1.03], sunCol: "#c8c4ff", sunI: 1.8, sky: "#7a78c8", hemiI: 0.75, fog: "#3a2a68" });
const warmL = mk({ ...dinerL, lit: [1.52, 1.24, 0.94], charTint: [1.04, 0.99, 0.95], sunCol: "#ffcf8a", sunI: 3.2, fog: "#a84a6a" });
const labL = mk({ lit: [1.3, 1.24, 1.14], shade: [0.62, 0.68, 0.94], lift: [0.04, 0.05, 0.08], charTint: [1.01, 0.99, 0.98], sideTint: [0.92, 0.94, 1.05], charShade: 0.94, sunCol: "#fff0d0", sunI: 2.8, sky: "#c8f0ff", ground: "#8ad8c0", hemiI: 1.0, fog: "#bff0e4" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffdf9a", "#ffc48c", "#ffa9a0", "#9db4ee", "#4f8fe0"], [0, 5, 13, 25, 48], 1.14, [goldL.fog, 30, 420], 146, 38, [0.1, 0.07, 0.05]),
  dusk: L(duskL, ["#ffa07e", "#d882b4", "#6f86d8", "#2f66b0", "#1c3c8a"], [0, 5, 13, 26, 48], 1.14, [duskL.fog, 24, 300], 146, 38, [0.05, 0.06, 0.14]),
  diner: L(dinerL, flat("#7a3a80"), E, 1.13, [dinerL.fog, 14, 90], 128, 46, [0.1, 0.07, 0.09]),
  dim: L(dimL, flat("#3a2a68"), E, 1.05, [dimL.fog, 12, 80], 128, 46, [0.04, 0.04, 0.1]),
  warm: L(warmL, flat("#a84a6a"), E, 1.14, [warmL.fog, 14, 90], 128, 46, [0.14, 0.09, 0.05]),
  lab: L(labL, flat("#c8f4ea"), E, 1.13, [labL.fog, 14, 90], 128, 48, [0.08, 0.1, 0.1]),
};
