// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 180 = from the screen-left) + an elevation.
//   blue   the blue hour: cobalt snow shadows, a peach band over the mountains, warm lamps near.   aurora   night: teal + violet light from above.   joy   every window lit: honey light on blue snow.
//   study  a sunny messy study.   brain   plum + indigo library, amber lamps.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const blueL = mk({ lit: [1.16, 1.06, 1.06], shade: [0.42, 0.5, 0.96], lift: [0.03, 0.05, 0.13], charTint: [1.01, 0.99, 1.0], sideTint: [0.84, 0.92, 1.12], charShade: 0.93, sunCol: "#ffdcb8", sunI: 2.4, sky: "#7aa8f4", ground: "#6a62b4", hemiI: 0.95, fog: "#8fa8e8" });
const aurL = mk({ ...blueL, lit: [0.92, 1.08, 1.1], shade: [0.3, 0.42, 0.86], lift: [0.02, 0.06, 0.12], charTint: [0.98, 1.0, 1.01], sideTint: [0.78, 1.0, 1.08], sunCol: "#c4ffe6", sunI: 2.1, sky: "#4fb4c8", ground: "#4a4aa4", hemiI: 0.9, fog: "#4a74bc" });
const joyL = mk({ ...aurL, lit: [1.38, 1.18, 1.0], shade: [0.44, 0.46, 0.92], lift: [0.05, 0.05, 0.12], charTint: [1.04, 1.0, 0.96], sunCol: "#ffd69a", sunI: 2.8, sky: "#6fb4d8", ground: "#a86a8a", hemiI: 0.95, fog: "#5a78c0" });
const studyL = mk({ lit: [1.36, 1.2, 1.04], shade: [0.56, 0.52, 0.86], lift: [0.04, 0.04, 0.08], charTint: [1.02, 0.99, 0.97], sideTint: [0.93, 0.92, 1.06], charShade: 0.93, sunCol: "#ffe2b0", sunI: 2.8, sky: "#c8dcff", ground: "#d09a7a", hemiI: 0.95, fog: "#f0c8a0" });
const brainL = mk({ lit: [1.24, 1.04, 0.98], shade: [0.42, 0.36, 0.78], lift: [0.04, 0.02, 0.09], charTint: [1.01, 0.98, 0.99], sideTint: [0.9, 0.86, 1.1], charShade: 0.93, sunCol: "#ffd0a0", sunI: 2.5, sky: "#9a88e8", ground: "#a05a8a", hemiI: 0.85, fog: "#3a2468" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50], EB = [0, 6, 14, 26, 48];
export const LOOKS: Record<Look, LookDef> = {
  blue: L(blueL, ["#ffc7a0", "#f5a6b8", "#a79ce8", "#5a80e0", "#2b52b8"], EB, 1.14, [blueL.fog, 20, 260], 136, 42, [0.05, 0.07, 0.15]),
  aurora: L(aurL, ["#7a8ae0", "#5470d0", "#3350b0", "#1f3a90", "#142a70"], EB, 1.14, [aurL.fog, 20, 240], 136, 44, [0.03, 0.09, 0.14]),
  joy: L(joyL, ["#a08ae0", "#6a78d8", "#3a58b8", "#203e98", "#152c76"], EB, 1.16, [joyL.fog, 20, 260], 128, 42, [0.12, 0.08, 0.08]),
  study: L(studyL, flat("#f0c8a0"), E, 1.13, [studyL.fog, 14, 90], 128, 48, [0.1, 0.08, 0.07]),
  brain: L(brainL, flat("#3a2468"), E, 1.13, [brainL.fog, 12, 80], 128, 46, [0.08, 0.05, 0.12]),
};
