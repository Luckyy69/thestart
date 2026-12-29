// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.42, 1.14, 0.92], shade: [0.74, 0.52, 0.8], lift: [0.06, 0.04, 0.06], charTint: [1.05, 1.0, 0.95], sunCol: "#ffe0a0", fog: "#ffbe80" });
const townL = mk({ lit: [1.44, 1.1, 0.88], shade: [0.62, 0.46, 0.94], lift: [0.05, 0.03, 0.08], charTint: [1.05, 0.99, 0.95], sunCol: "#ffd890", fog: "#e89a9c" });
const highL = mk({ lit: [1.3, 1.02, 1.1], shade: [0.62, 0.48, 1.0], lift: [0.05, 0.03, 0.1], charTint: [1.03, 0.98, 1.0], sunCol: "#ffd0b0", fog: "#b080d0" });
const spaceL = mk({ lit: [1.12, 0.98, 1.24], shade: [0.46, 0.4, 0.94], lift: [0.03, 0.03, 0.12], charTint: [0.99, 0.98, 1.04], sunCol: "#ffe6b0", fog: "#4a3a90" });
const eveL = mk({ lit: [1.28, 0.94, 1.06], shade: [0.6, 0.42, 0.92], lift: [0.05, 0.03, 0.1], charTint: [1.03, 0.97, 1.0], sunCol: "#ffc0a0", fog: "#8a5a9c" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#ffb870", 1.16, 14, 90, 62, 46, [0.12, 0.09, 0.06]), town: L(townL, "#e89a9c", 1.18, 30, 260, 40, 42, [0.1, 0.07, 0.08]), high: L(highL, "#9a72d0", 1.14, 20, 120, 50, 40, [0.08, 0.06, 0.1]),
  space: L(spaceL, "#30266e", 1.12, 40, 200, 50, 40, [0.06, 0.05, 0.12]), desk: L(goldL, "#ffb870", 1.16, 14, 90, 56, 48, [0.12, 0.09, 0.06]), eve: L(eveL, "#8a5a9c", 1.14, 14, 90, 60, 46, [0.1, 0.06, 0.1]),
};
