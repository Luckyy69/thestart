// OWNER: lead. The per-look light rigs: the low sun in the pantry, the glowing honey, the meadow, the pink-blue morning. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const sand = mk({ lit: [1.4, 1.2, 0.94], shade: [0.66, 0.58, 0.84], lift: [0.05, 0.04, 0.07], charTint: [1.04, 1.01, 0.96], charShade: 0.98, sunCol: "#ffe8b0", fog: "#e8b060" });
const amber = mk({ lit: [1.42, 1.16, 0.84], shade: [0.72, 0.52, 0.72], lift: [0.06, 0.04, 0.05], charTint: [1.06, 1.0, 0.92], charShade: 0.98, sunCol: "#ffdc8a", fog: "#ffb43a" });
const day = mk({ lit: [1.36, 1.24, 1.0], shade: [0.62, 0.66, 0.92], lift: [0.04, 0.05, 0.07], charTint: [1.03, 1.01, 0.97], charShade: 0.98, sunCol: "#fff0b8", fog: "#8fe0dc" });
const dawn = mk({ lit: [1.38, 1.18, 1.06], shade: [0.66, 0.6, 0.94], lift: [0.05, 0.04, 0.08], charTint: [1.03, 1.0, 1.0], charShade: 0.98, sunCol: "#ffe6d0", fog: "#ffb8cc" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 14, 120], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: 6, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = { sand: L(sand, "#d89a50", 1.12, 50, 26, [0.1, 0.08, 0.05]), amber: L(amber, "#f09a2a", 1.14, 50, 24, [0.12, 0.08, 0.03]), day: L(day, "#58cfd8", 1.14, 50, 26, [0.08, 0.1, 0.06]), dawn: L(dawn, "#f4a8c8", 1.12, 50, 28, [0.1, 0.07, 0.09]) };
