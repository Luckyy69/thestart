// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const blueL = mk({ lit: [1.36, 1.04, 1.04], shade: [0.56, 0.5, 1.02], lift: [0.04, 0.03, 0.1], charTint: [1.03, 0.99, 1.0], charShade: 0.98, sunCol: "#ffd8a0", fog: "#b48ad0" });
const hushL = mk({ lit: [0.98, 0.98, 1.3], shade: [0.42, 0.44, 0.98], lift: [0.03, 0.04, 0.12], charTint: [0.98, 0.99, 1.04], sunCol: "#e0e4ff", fog: "#7a80d8" });
const innL = mk({ lit: [1.3, 1.1, 1.06], shade: [0.62, 0.62, 1.0], lift: [0.05, 0.04, 0.08], charTint: [1.03, 1.0, 0.98], sunCol: "#ffe6b8", fog: "#8ab0f0" });
const ambL = mk({ lit: [1.24, 0.94, 0.94], shade: [0.6, 0.44, 0.84], lift: [0.05, 0.02, 0.08], charTint: [1.03, 0.98, 0.97], sunCol: "#ffd0a0", fog: "#7a50a8" });
const dimL = mk({ ...ambL, lit: [1.06, 0.84, 1.0], shade: [0.5, 0.4, 0.86] });
const meltL = mk({ lit: [1.42, 1.16, 0.86], shade: [0.78, 0.56, 0.82], lift: [0.06, 0.04, 0.06], charTint: [1.05, 1.0, 0.95], sunCol: "#ffe09a", fog: "#ffc490" });
const nightL = mk({ lit: [0.74, 1.08, 1.1], shade: [0.3, 0.52, 0.72], lift: [0.0, 0.05, 0.08], charTint: [0.9, 1.0, 1.02], sunCol: "#d0fff0", fog: "#1c6a84" });
const mornL = mk({ lit: [1.46, 1.12, 0.98], shade: [0.84, 0.5, 0.86], lift: [0.07, 0.03, 0.07], charTint: [1.06, 0.99, 0.97], sunCol: "#ffe0a8", fog: "#ffb8b0" });
const duskL = mk({ lit: [1.32, 1.0, 1.08], shade: [0.62, 0.46, 0.98], lift: [0.05, 0.03, 0.1], charTint: [1.03, 0.98, 1.0], sunCol: "#ffd0a8", fog: "#c890d0" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  blue: L(blueL, "#6a60c8", 1.16, 8, 60, 38, 24, [0.09, 0.07, 0.1]), hush: L(hushL, "#4a50b8", 1.12, 6, 40, 60, 40, [0.05, 0.06, 0.12]), inn: L(innL, "#8ab0f0", 1.16, 10, 60, 60, 46, [0.1, 0.09, 0.1]), amber: L(ambL, "#5a3a98", 1.16, 10, 60, 56, 44, [0.1, 0.06, 0.08]), dim: L(dimL, "#4a3a90", 1.14, 10, 60, 56, 44, [0.08, 0.06, 0.1]),
  melt: L(meltL, "#ffd0a0", 1.18, 10, 70, 50, 34, [0.12, 0.09, 0.06]), night: L(nightL, "#1c6a84", 1.1, 6, 40, 130, 40, [0.02, 0.07, 0.08]), frost: L(nightL, "#1c6a84", 1.1, 8, 50, 120, 44, [0.02, 0.08, 0.09]), morn: L(mornL, "#ffb8b0", 1.18, 10, 70, 148, 26, [0.13, 0.08, 0.08]), dusk: L(duskL, "#c890d0", 1.16, 9, 60, 142, 24, [0.1, 0.07, 0.1]),
};
