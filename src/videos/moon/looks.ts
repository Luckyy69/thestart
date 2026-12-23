// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 180 = from the screen-left) + an elevation.
//   dusk   the last sun low from the left: honey key, violet shade, a peach -> rose -> violet -> deep blue sky.
//   night  blue hour under the golden moon: sapphire shade, a gold rim from behind, a magenta glow on the horizon.
//   lab    the scientists' warm clay room.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const duskL = mk({ lit: [1.5, 1.16, 0.86], shade: [0.55, 0.44, 0.82], lift: [0.05, 0.02, 0.09], charTint: [1.04, 0.98, 0.94], sideTint: [0.94, 0.86, 1.06], charShade: 0.92, sunCol: "#ffbe72", sunI: 3.2, sky: "#a894f0", ground: "#c46a52", hemiI: 0.85, fog: "#f59a86" });
const nightL = mk({ ...duskL, lit: [1.16, 0.94, 0.92], shade: [0.4, 0.32, 0.84], lift: [0.02, 0.03, 0.1], charTint: [0.98, 0.95, 1.02], sideTint: [0.8, 0.86, 1.14], sunCol: "#ffe2a6", sunI: 2.5, sky: "#5a7af0", ground: "#4a3a9a", hemiI: 0.8, fog: "#5a4ab8" });
const labL = mk({ lit: [1.44, 1.2, 0.98], shade: [0.5, 0.42, 0.78], lift: [0.05, 0.03, 0.08], charTint: [1.03, 0.98, 0.96], sideTint: [0.92, 0.88, 1.06], charShade: 0.92, sunCol: "#ffd8a0", sunI: 2.9, sky: "#b49cf0", ground: "#c07a5a", hemiI: 0.95, fog: "#5a3a7a" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
export const LOOKS: Record<Look, LookDef> = {
  dusk: L(duskL, ["#ffc36a", "#ff8f6e", "#d9649c", "#7a4fc4", "#33349c"], [0, 5, 13, 26, 48], 1.14, [duskL.fog, 26, 340], 166, 20, [0.12, 0.07, 0.05]),
  night: L(nightL, ["#f07ab4", "#8a55d0", "#4146b8", "#232f94", "#121a62"], [0, 5, 14, 28, 50], 1.14, [nightL.fog, 24, 300], 216, 34, [0.04, 0.05, 0.16]),
  lab: L(labL, ["#5a3a7a", "#5a3a7a", "#4a3070", "#3a2560", "#2a1a50"], [0, 8, 19, 32, 50], 1.12, [labL.fog, 14, 90], 128, 44, [0.1, 0.08, 0.08]),
};
