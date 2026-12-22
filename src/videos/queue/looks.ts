// OWNER: agent a (sets + looks). The per-look light rigs of the space station. Every look is RICH + saturated, faces bright, a clear dark / light pattern (G3).
//   day    the sun stands in the end window: warm peach key, lilac shade.
//   night  the giant planet covers the sun: violet hall, turquoise + pink glow of carpets and lamps, stars. Never gloomy: skin stays skin.
//   cine   the planetarium: the cool-bright glow of the round screen on the faces, plum shade.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light (world bearing: deg, atan2(z, x); 90 = from the lens side) */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: false, bias: -0.0005, normalBias: 0.025, ...o });
const dayL = mk({ lit: [1.5, 1.22, 1.0], shade: [0.7, 0.52, 0.86], lift: [0.08, 0.05, 0.1], charTint: [1.03, 0.99, 0.95], sideTint: [0.94, 0.88, 1.04], charShade: 0.93, sunCol: "#ffe0b8", sunI: 3.0, sky: "#ffd8e8", ground: "#c08ae0", hemiI: 0.95, fog: "#ffc8b8" });
const nightL = mk({ ...dayL, lit: [1.14, 1.02, 1.5], shade: [0.46, 0.38, 0.98], lift: [0.05, 0.035, 0.14], charTint: [1.0, 0.98, 1.03], sideTint: [0.86, 0.86, 1.14], sunCol: "#d8ccff", sunI: 2.7, sky: "#8a7cf0", ground: "#6a3ac0", fog: "#6a4ad0" });
const cineL = mk({ ...dayL, lit: [1.22, 1.16, 1.46], shade: [0.46, 0.36, 0.9], lift: [0.05, 0.03, 0.12], charTint: [1.0, 0.99, 1.02], sunCol: "#f4ecff", sunI: 2.7, sky: "#7a6cf0", ground: "#8a3ab0", fog: "#4a38b0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [-20, 2, 14, 30, 55];
export const LOOKS: Record<Look, LookDef> = {
  day: L(dayL, ["#ffb07a", "#ffc88a", "#ff9ab0", "#a87af0", "#4a4ad8"], SK, 1.16, [dayL.fog, 16, 160], 118, 50, [0.12, 0.07, 0.1]),
  night: L(nightL, ["#ff5aa8", "#a83ad8", "#5a34d0", "#2f2aa0", "#161a6a"], SK, 1.2, [nightL.fog, 16, 150], 118, 50, [0.07, 0.05, 0.15]),
  cine: L(cineL, ["#6a3ad0", "#4a34c0", "#3a2aa8", "#2a2290", "#1a1a6c"], SK, 1.2, [cineL.fog, 18, 150], 96, 42, [0.08, 0.06, 0.14]),
};
