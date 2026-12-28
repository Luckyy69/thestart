// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
// (hall = the last sun, very low, from the left behind the glass; side = the same seen along the glass; noon = the brightest corner; stage = coral lamps in his head)
const hallL = mk({ lit: [1.5, 1.14, 0.82], shade: [0.78, 0.52, 0.74], lift: [0.05, 0.03, 0.07], charTint: [1.05, 1.0, 0.94], charShade: 0.98, sunCol: "#ffd08a", fog: "#ffc890" });
const sideL = mk({ ...hallL, lit: [1.46, 1.12, 0.86], shade: [0.72, 0.52, 0.84] });
const noonL = mk({ ...hallL, lit: [1.5, 1.2, 0.9], shade: [0.74, 0.54, 0.8] });
const stageL = mk({ lit: [1.44, 1.06, 0.94], shade: [0.7, 0.44, 0.8], lift: [0.06, 0.03, 0.08], charTint: [1.04, 1.0, 0.97], sunCol: "#ffe8c8", fog: "#ff8a7a" });
const E = [-8, 1, 9, 20, 42], flat = (c: string) => [c, c, c, c, c], L = (light: LightPreset, c: string | string[], sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: typeof c === "string" ? flat(c) : c, e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  hall: L(hallL, "#ffc890", 1.2, 30, 200, 158, 24, [0.11, 0.08, 0.07]), side: L(sideL, "#ffc890", 1.2, 30, 200, 172, 22, [0.1, 0.08, 0.09]),
  noon: L(noonL, "#ffd8a0", 1.2, 30, 200, 140, 34, [0.12, 0.09, 0.08]), stage: L(stageL, "#ff8a7a", 1.2, 30, 90, 112, 48, [0.1, 0.06, 0.09]),
};
