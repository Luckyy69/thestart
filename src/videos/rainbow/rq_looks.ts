// OWNER: lead. The per-look light rigs: low golden light just after the rain. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.36, 1.14, 0.88], shade: [0.62, 0.62, 0.86], lift: [0.05, 0.04, 0.07], charTint: [1.04, 1.0, 0.97], charShade: 0.98, sunCol: "#ffe09a", fog: "#8a78d0" });
const roseL = mk({ lit: [1.42, 1.0, 0.98], shade: [0.76, 0.46, 0.84], lift: [0.07, 0.03, 0.07], charTint: [1.05, 0.98, 0.98], sunCol: "#ffd0a8", fog: "#f08ab0" });
const tealL = mk({ lit: [1.1, 1.24, 1.02], shade: [0.42, 0.62, 0.84], lift: [0.02, 0.05, 0.07], charTint: [0.99, 1.02, 1.0], sunCol: "#f0ffd0", fog: "#4ab8b8" });
const eveL = mk({ lit: [1.46, 1.08, 0.78], shade: [0.8, 0.5, 0.7], lift: [0.07, 0.03, 0.05], charTint: [1.06, 0.99, 0.94], sunCol: "#ffd080", fog: "#ffb070" });
const rainL = mk({ lit: [1.2, 1.02, 1.26], shade: [0.54, 0.42, 0.94], lift: [0.05, 0.03, 0.1], charTint: [1.02, 0.99, 1.03], sunCol: "#ffe0c0", fog: "#7a5ac8" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#5a3aa0", 1.16, 14, 120, 128, 30, [0.09, 0.09, 0.06]), rose: L(roseL, "#c84a8a", 1.16, 14, 120, 140, 26, [0.12, 0.07, 0.08]), teal: L(tealL, "#1f8a9c", 1.14, 14, 120, 40, 32, [0.05, 0.1, 0.09]), eve: L(eveL, "#e8785a", 1.18, 14, 120, 140, 22, [0.13, 0.08, 0.05]), rain: L(rainL, "#5a3ab0", 1.14, 14, 120, 128, 40, [0.09, 0.07, 0.12]),
};
