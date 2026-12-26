// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   camp = the last gold of the evening; dusk = blue, warm windows; stuck = buffering, a little pale and violet; room / roomDim / flash = the post room; split = outside over inside.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const campL = mk({ lit: [1.42, 1.06, 0.78], shade: [0.74, 0.5, 0.76], lift: [0.05, 0.03, 0.07], charTint: [1.05, 0.99, 0.93], charShade: 0.97, sunCol: "#ffd49a", fog: "#ffb08a" });
const duskL = mk({ lit: [0.66, 0.8, 1.42], shade: [0.36, 0.4, 0.98], lift: [0.02, 0.03, 0.12], charTint: [0.92, 0.95, 1.06], sideTint: [0.9, 0.94, 1.08], charShade: 0.95, sunCol: "#b8c4ff", fog: "#3a489e" });
const stuckL = mk({ ...campL, lit: [1.18, 1.02, 1.06], shade: [0.62, 0.5, 0.92], charTint: [1.0, 0.98, 1.0], fog: "#c890c0" });
const roomL = mk({ lit: [1.32, 1.08, 0.98], shade: [0.72, 0.5, 0.76], lift: [0.04, 0.02, 0.06], charTint: [1.03, 0.99, 0.97], sunCol: "#fff0d8", fog: "#ff9a80" });
const dimL = mk({ lit: [0.78, 0.62, 1.0], shade: [0.42, 0.3, 0.72], lift: [0.03, 0.01, 0.08], charTint: [0.95, 0.94, 1.03], sunCol: "#e0d0ff", fog: "#6a2a6e" });
const flashL = mk({ lit: [1.62, 1.26, 0.84], shade: [0.8, 0.54, 0.7], lift: [0.08, 0.05, 0.05], charTint: [1.08, 1.01, 0.9], sunCol: "#ffe2a0", fog: "#ffb060" });
const E = [-8, 1, 9, 20, 42], flat = (c: string) => [c, c, c, c, c], L = (light: LightPreset, c: string | string[], sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: typeof c === "string" ? flat(c) : c, e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: min, cardGain: 1.03, pano: [] });
const EVE = ["#ffe8a4", "#ffdc92", "#ffc68c", "#ffac90", "#f08fa4"], NIGHT = ["#6a7ad8", "#4a5cc0", "#36469e", "#2a3686", "#222a70"];
export const LOOKS: Record<Look, LookDef> = {
  camp: L(campL, EVE, 1.18, 14, 160, 142, 27, [0.1, 0.07, 0.07], 8), dusk: L(duskL, NIGHT, 1.16, 14, 120, 142, 30, [0.04, 0.05, 0.12], 8), stuck: L(stuckL, ["#f4c8b0", "#eeb4b0", "#dea0bc", "#c890c8", "#a884cc"], 1.08, 14, 160, 142, 27, [0.08, 0.07, 0.1], 8),
  room: L(roomL, "#ff9a80", 1.16, 14, 60, 118, 48, [0.1, 0.06, 0.07]), roomDim: L(dimL, "#6a2a6e", 1.14, 14, 60, 118, 48, [0.05, 0.04, 0.1]), flash: L(flashL, "#ffb060", 1.2, 14, 60, 118, 48, [0.14, 0.1, 0.06]), split: L(roomL, "#ffb08a", 1.16, 14, 60, 118, 46, [0.1, 0.06, 0.07]),
};
