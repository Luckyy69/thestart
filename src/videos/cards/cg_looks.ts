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
const coolL = mk({ lit: [1.16, 1.12, 1.16], shade: [0.5, 0.52, 0.92], lift: [0.04, 0.04, 0.1], charTint: [1.0, 1.0, 1.02], sunCol: "#fff0e0", fog: "#5a5ac8" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 14, 120], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: 6, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = { gold: L(goldL, "#58b8e0", 1.16, 60, 34, [0.09, 0.09, 0.06]), rose: L(roseL, "#c84a8a", 1.16, 128, 26, [0.12, 0.07, 0.08]), space: L(coolL, "#2a1c78", 1.14, 60, 40, [0.07, 0.06, 0.12]) };
