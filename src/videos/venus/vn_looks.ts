// OWNER: lead. The per-look light rigs: low golden light just after the rain. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const gold = mk({ lit: [1.42, 1.16, 0.86], shade: [0.68, 0.54, 0.84], lift: [0.05, 0.04, 0.07], charTint: [1.05, 1.0, 0.95], charShade: 0.98, sunCol: "#ffe09a", fog: "#f0a070" });
const rose = mk({ lit: [1.42, 1.06, 0.94], shade: [0.76, 0.48, 0.82], lift: [0.07, 0.03, 0.06], charTint: [1.05, 0.98, 0.97], sunCol: "#ffd0a8", fog: "#f08a90" });
const space = mk({ lit: [1.34, 1.1, 1.0], shade: [0.54, 0.44, 0.9], lift: [0.05, 0.03, 0.1], charTint: [1.02, 0.99, 1.0], sunCol: "#ffe0b0", fog: "#46309a" });
const dawn = mk({ lit: [0.98, 0.96, 1.3], shade: [0.5, 0.46, 0.92], lift: [0.04, 0.04, 0.1], charTint: [0.95, 0.96, 1.06], sunCol: "#c8c8ff", fog: "#6f6cd2" });
const dusk = mk({ lit: [1.2, 0.88, 1.02], shade: [0.54, 0.38, 0.84], lift: [0.05, 0.02, 0.09], charTint: [1.0, 0.95, 1.02], sunCol: "#ffb8a0", fog: "#a24898" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 14, 120], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: 6, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = { gold: L(gold, "#ffa24e", 1.14, 50, 26, [0.1, 0.08, 0.05]), rose: L(rose, "#f47a86", 1.14, 130, 26, [0.12, 0.07, 0.08]), space: L(space, "#291e70", 1.14, 50, 30, [0.08, 0.05, 0.12]), night: L(space, "#1c1a62", 1.1, 50, 30, [0.06, 0.05, 0.12]), dawn: L(dawn, "#5650b8", 1.1, 50, 24, [0.05, 0.05, 0.12]), dusk: L(dusk, "#a24898", 1.12, 50, 22, [0.1, 0.05, 0.1]) };
