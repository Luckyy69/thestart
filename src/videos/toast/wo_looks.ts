// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = the very low sun over the wheat; glory = the same when toast is toast again; hall + desk = cobalt and violet with warm lamps; hatch = morning light through the hatch; tired, night = his quiet shelf.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.5, 1.12, 0.76], shade: [0.7, 0.5, 0.78], lift: [0.05, 0.03, 0.07], charTint: [1.05, 1.0, 0.93], charShade: 0.98, sunCol: "#ffcf86", fog: "#ffc890" });
const gloryL = mk({ ...goldL, lit: [1.62, 1.24, 0.78], shade: [0.84, 0.56, 0.74], charTint: [1.07, 1.02, 0.92] });
const hallL = mk({ lit: [1.36, 1.12, 1.0], shade: [0.6, 0.48, 1.0], lift: [0.04, 0.02, 0.09], charTint: [1.03, 1.0, 0.97], sunCol: "#ffe2b0", fog: "#4a3cb0" });
const deskL = mk({ ...hallL, lit: [1.42, 1.12, 0.94], shade: [0.66, 0.46, 0.94] });
const hatchL = mk({ lit: [1.54, 1.2, 0.84], shade: [0.72, 0.5, 0.92], lift: [0.05, 0.03, 0.07], charTint: [1.05, 1.01, 0.94], sunCol: "#ffe09a", fog: "#6a4ac0" });
const tiredL = mk({ lit: [1.16, 0.98, 1.06], shade: [0.54, 0.44, 0.98], lift: [0.03, 0.02, 0.1], charTint: [1.0, 0.98, 1.0], sunCol: "#ffdcc0", fog: "#3a3aa0" });
const nightL = mk({ lit: [0.76, 0.76, 1.14], shade: [0.36, 0.34, 0.86], lift: [0.02, 0.02, 0.1], charTint: [0.94, 0.95, 1.04], sunCol: "#d0d0ff", fog: "#26267a" });
const E = [-8, 1, 9, 20, 42], flat = (c: string) => [c, c, c, c, c], L = (light: LightPreset, c: string | string[], sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: typeof c === "string" ? flat(c) : c, e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#ffd08a", 1.2, 14, 160, 142, 20, [0.12, 0.08, 0.06], 6), glory: L(gloryL, "#ffe08a", 1.22, 14, 160, 138, 24, [0.16, 0.11, 0.06], 6),
  hall: L(hallL, "#3a2c98", 1.18, 6, 26, 118, 48, [0.07, 0.05, 0.12], 8), desk: L(deskL, "#3a2c98", 1.18, 8, 40, 112, 46, [0.08, 0.05, 0.1]), hatch: L(hatchL, "#4a34a8", 1.2, 8, 40, 60, 40, [0.12, 0.08, 0.08]),
  tired: L(tiredL, "#2c2c88", 1.14, 8, 40, 120, 48, [0.05, 0.05, 0.13]), night: L(nightL, "#1c1c66", 1.12, 8, 40, 120, 48, [0.03, 0.03, 0.12]),
};
