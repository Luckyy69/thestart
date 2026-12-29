// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = low sun on the harbour; shade = under the giant cloud; deck = inside it; sea .. fall = the drop world, violet to peach; rain, lanes, last = blue-grey with one golden gap; puddle = the sun comes back.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.42, 1.14, 0.84], shade: [0.74, 0.52, 0.8], lift: [0.05, 0.03, 0.06], charTint: [1.04, 1.0, 0.95], charShade: 0.98, sunCol: "#ffd89a", fog: "#ffc890" });
const shadeL = mk({ ...goldL, lit: [0.72, 0.62, 1.02], shade: [0.42, 0.34, 0.78], charTint: [0.8, 0.79, 0.99], sunCol: "#d8c8ff", fog: "#a8a0e0" });
const airL = mk({ lit: [1.32, 1.16, 1.12], shade: [0.7, 0.58, 1.02], lift: [0.05, 0.04, 0.09], charTint: [1.03, 1.0, 1.0], sunCol: "#fff0d8", fog: "#e0c0f0" });
const rainL = mk({ lit: [0.92, 1.0, 1.24], shade: [0.46, 0.52, 0.86], lift: [0.02, 0.04, 0.08], charTint: [0.93, 0.97, 1.05], sunCol: "#e8f0ff", fog: "#90a8d0" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 60, 400], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
const W3: C3 = [0.11, 0.08, 0.07], A3: C3 = [0.08, 0.07, 0.1], R3: C3 = [0.04, 0.06, 0.1];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#4ab8e0", 1.18, 142, 26, W3), shade: L(shadeL, "#4a5ab8", 1.14, 142, 40, A3), deck: L(goldL, "#ffb070", 1.16, 30, 30, W3), sea: L(airL, "#7a4ad8", 1.18, 130, 40, A3), small: L(airL, "#ff9a8a", 1.16, 45, 34, A3), air: L(airL, "#8a7af0", 1.16, 135, 40, A3), bump: L(airL, "#ff9a9a", 1.16, 60, 38, A3),
  fat: L(goldL, "#ffb04a", 1.18, 135, 42, W3), heavy: L(airL, "#5ab8e8", 1.16, 50, 38, A3), fall: L(goldL, "#ff9a7a", 1.16, 140, 36, W3), rain: L(rainL, "#6a8ac8", 1.14, 60, 44, R3), lanes: L(rainL, "#6a8ac8", 1.16, 130, 44, R3), last: L(rainL, "#7a9ad0", 1.16, 40, 40, R3), puddle: L(goldL, "#6a8ac8", 1.16, 45, 30, W3),
};
