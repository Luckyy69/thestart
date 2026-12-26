// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = the first sun through the carriage; hall = the station; cab = warm orange + violet; desk = the sleepy blue office; stage; land + beach = the open morning.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.46, 1.12, 0.8], shade: [0.8, 0.54, 0.74], lift: [0.05, 0.03, 0.06], charTint: [1.05, 1.0, 0.94], charShade: 0.98, sunCol: "#ffd89a", fog: "#ffd0a0" });
const hallL = mk({ ...goldL, lit: [1.42, 1.14, 0.88], shade: [0.72, 0.54, 0.84] });
const cabL = mk({ lit: [1.4, 1.06, 0.92], shade: [0.74, 0.46, 0.8], lift: [0.05, 0.02, 0.07], charTint: [1.03, 0.99, 0.97], sunCol: "#ffe6c0", fog: "#ff9a60" });
const deskL = mk({ lit: [0.96, 0.92, 1.22], shade: [0.48, 0.42, 0.92], lift: [0.03, 0.02, 0.1], charTint: [0.98, 0.98, 1.02], sunCol: "#e8e0ff", fog: "#4a4ab0" });
const stageL = mk({ lit: [1.5, 1.14, 0.9], shade: [0.76, 0.46, 0.78], lift: [0.06, 0.03, 0.07], charTint: [1.04, 1.0, 0.95], sunCol: "#fff0c0", fog: "#ff8a5a" });
const E = [-8, 1, 9, 20, 42], flat = (c: string) => [c, c, c, c, c], L = (light: LightPreset, c: string | string[], sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: typeof c === "string" ? flat(c) : c, e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
const DAWN = ["#fff0b8", "#ffe2a0", "#ffd0a0", "#f8bcae", "#a8d8dc"];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#ffd8a0", 1.18, 10, 120, 148, 24, [0.11, 0.08, 0.06], 6), hall: L(hallL, "#ffd8a0", 1.18, 14, 120, 146, 26, [0.1, 0.08, 0.08], 6),
  cab: L(cabL, "#ff9a60", 1.18, 14, 60, 122, 46, [0.1, 0.06, 0.08]), desk: L(deskL, "#4a4ab0", 1.16, 14, 60, 60, 46, [0.05, 0.05, 0.12]), stage: L(stageL, "#ff8a5a", 1.2, 14, 60, 100, 50, [0.12, 0.08, 0.07]),
  land: L(goldL, DAWN, 1.2, 40, 400, 140, 26, [0.1, 0.08, 0.07], 8), beach: L(goldL, DAWN, 1.2, 40, 400, 140, 30, [0.12, 0.1, 0.08], 8),
};
