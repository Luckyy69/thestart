// OWNER: lead. The per-look light rigs: bright spring light with long soft shadows, golden, space, night, the warm post office. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const day = mk({ lit: [1.36, 1.24, 1.0], shade: [0.62, 0.66, 0.92], lift: [0.04, 0.05, 0.07], charTint: [1.03, 1.01, 0.97], charShade: 0.98, sunCol: "#fff0b8", fog: "#8fe0dc" });
const gold = mk({ lit: [1.42, 1.18, 0.88], shade: [0.68, 0.56, 0.82], lift: [0.05, 0.04, 0.07], charTint: [1.05, 1.0, 0.95], charShade: 0.98, sunCol: "#ffe09a", fog: "#ffd08a" });
const space = mk({ lit: [1.34, 1.1, 1.0], shade: [0.54, 0.44, 0.9], lift: [0.05, 0.03, 0.1], charTint: [1.02, 0.99, 1.0], sunCol: "#ffe0b0", fog: "#46309a" });
const night = mk({ lit: [0.9, 0.96, 1.3], shade: [0.46, 0.46, 0.92], lift: [0.04, 0.04, 0.1], charTint: [0.98, 0.98, 1.04], sunCol: "#b8ccff", fog: "#2c2f8c" });
const hall = mk({ lit: [1.4, 1.16, 0.9], shade: [0.66, 0.54, 0.8], lift: [0.05, 0.04, 0.06], charTint: [1.04, 1.0, 0.96], sunCol: "#ffe09a", fog: "#1f8088" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 14, 120], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: 6, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = { day: L(day, "#58cfd8", 1.14, 50, 26, [0.08, 0.1, 0.06]), gold: L(gold, "#ffc870", 1.14, 50, 24, [0.1, 0.08, 0.05]), space: L(space, "#291e70", 1.14, 50, 30, [0.08, 0.05, 0.12]), night: L(night, "#262a80", 1.14, 50, 30, [0.06, 0.05, 0.12]), hall: L(hall, "#1f8088", 1.12, 50, 30, [0.1, 0.08, 0.05]) };
