// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold / late = the low sun on the terrace; violet = the sheet is open; sun = the block of light; air, stroll, pin, max = the air hall; eye, brain, blue = inside his head; party, dance, door = above the blue.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.42, 1.12, 0.84], shade: [0.76, 0.5, 0.78], lift: [0.05, 0.03, 0.06], charTint: [1.04, 1.0, 0.95], charShade: 0.98, sunCol: "#ffd89a", fog: "#ffc890" });
const lateL = mk({ ...goldL, lit: [1.44, 1.0, 0.7], shade: [0.7, 0.42, 0.78], charTint: [1.05, 0.98, 0.91] });
const violL = mk({ lit: [1.3, 0.94, 1.36], shade: [0.62, 0.34, 0.98], lift: [0.08, 0.02, 0.12], charTint: [1.04, 0.97, 1.02], sunCol: "#ffe0ff", fog: "#8a4ad8" });
const airL = mk({ lit: [1.3, 1.2, 1.06], shade: [0.62, 0.62, 1.0], lift: [0.03, 0.05, 0.09], charTint: [1.02, 1.0, 0.99], sunCol: "#fff2d0", fog: "#bfeaff" });
const blueL = mk({ lit: [0.42, 0.74, 1.7], shade: [0.16, 0.28, 1.1], lift: [0.0, 0.04, 0.2], charTint: [0.9, 0.97, 1.08], sunCol: "#d0e8ff", fog: "#2a6ae8" });
const partyL = mk({ lit: [1.3, 0.94, 1.2], shade: [0.66, 0.36, 1.0], lift: [0.06, 0.02, 0.1], charTint: [1.03, 0.99, 1.0], sunCol: "#fff0d8", fog: "#6a2ad0" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, 60, 400], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#3a9cf4", 1.18, 142, 26, [0.11, 0.08, 0.06]), violet: L(violL, "#6a2ad0", 1.2, 60, 34, [0.12, 0.05, 0.14]), late: L(lateL, "#3a8ae8", 1.18, 40, 24, [0.12, 0.07, 0.07]),
  sun: L(lateL, "#ff8a5a", 1.16, 110, 40, [0.1, 0.06, 0.08]), air: L(airL, "#6ad0f0", 1.16, 135, 40, [0.06, 0.08, 0.1]), stroll: L(airL, "#6ad0f0", 1.16, 60, 36, [0.06, 0.08, 0.1]), pin: L(goldL, "#ffa84a", 1.18, 135, 40, [0.1, 0.08, 0.08]), max: L(airL, "#5ad8d8", 1.18, 120, 44, [0.06, 0.08, 0.1]),
  eye: L(goldL, "#ffb070", 1.16, 140, 40, [0.1, 0.08, 0.07]), brain: L(lateL, "#c83a70", 1.18, 135, 42, [0.12, 0.06, 0.08]), blue: L(blueL, "#2a6ae8", 1.2, 135, 42, [0.02, 0.05, 0.14]),
  party: L(partyL, "#5a1fc0", 1.2, 120, 44, [0.1, 0.05, 0.12]), dance: L(partyL, "#5a1fc0", 1.2, 60, 36, [0.12, 0.06, 0.12]), door: L(partyL, "#5a1fc0", 1.2, 130, 40, [0.1, 0.05, 0.12]),
};
