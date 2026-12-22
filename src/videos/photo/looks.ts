// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3). The key light = a WORLD bearing (sunAz: deg toward the light,
// 90 = from the lens side (+z), 180 = from the screen-left) + an elevation.
//   gold  golden hour at the seaside fair: warm key, violet shade, honey -> rose -> blue sky.      dusk  the sun is gone, the lamps are on: magenta -> violet sky, warm lamp key.
//   show  the vote stage: deep plum room, a warm key.                                             glow  the most beautiful light of the film: deep blue-violet sky, amber wheel light.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.54, 1.26, 0.94], shade: [0.6, 0.46, 0.8], lift: [0.05, 0.03, 0.07], charTint: [1.04, 0.99, 0.94], sideTint: [0.92, 0.9, 1.06], charShade: 0.92, sunCol: "#ffc070", sunI: 3.1, sky: "#9a94f0", ground: "#c8704a", hemiI: 0.9, fog: "#ffb898" });
const duskL = mk({ lit: [1.3, 0.98, 1.12], shade: [0.46, 0.35, 0.84], lift: [0.05, 0.03, 0.11], charTint: [1.03, 0.96, 0.98], sideTint: [0.86, 0.84, 1.12], charShade: 0.92, sunCol: "#ffb890", sunI: 2.4, sky: "#8a6af0", ground: "#c05a8a", hemiI: 0.95, fog: "#c86aa8" });
const showL = mk({ lit: [1.46, 1.16, 1.0], shade: [0.5, 0.36, 0.74], lift: [0.06, 0.03, 0.07], charTint: [1.03, 0.98, 0.96], sideTint: [0.9, 0.88, 1.06], charShade: 0.92, sunCol: "#ffd09a", sunI: 2.6, sky: "#b08af0", ground: "#b04a6a", hemiI: 0.95, fog: "#7a3a88" });
const glowL = mk({ ...duskL, lit: [1.72, 1.22, 0.92], shade: [0.62, 0.4, 0.92], charTint: [1.07, 0.99, 0.92], sunCol: "#ffc070", sunI: 3.4, fog: "#b8609c" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [0, 6, 14, 26, 46];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffdc78", "#ffb468", "#ff8f98", "#a48cf0", "#4a78e8"], SK, 1.14, [goldL.fog, 40, 260], 122, 38, [0.16, 0.09, 0.05]),
  dusk: L(duskL, ["#ff9a5c", "#ff6a86", "#c04cc0", "#6a3cb8", "#2e2a8c"], SK, 1.18, [duskL.fog, 34, 220], 122, 38, [0.14, 0.06, 0.12]),
  show: L(showL, ["#ff8a70", "#e8568c", "#a844b8", "#5c34a8", "#2a2478"], SK, 1.16, [showL.fog, 40, 260], 116, 42, [0.14, 0.07, 0.09]),
  glow: { ...L(glowL, ["#ffb85e", "#ff7a6a", "#c0409c", "#4c2aa8", "#1c1a70"], SK, 1.26, [glowL.fog, 34, 220], 122, 38, [0.26, 0.13, 0.08]), cardGain: 1.09 },
};
