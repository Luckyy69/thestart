// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right, -90 = from BEHIND the set) + an elevation.
//   gold = the low sun at the end of the avenue: long shadows run to the lens.   dusk = under the giant cloud.   map = the toy town.   spring .. winter.   hall = the computers.   eve / row = the long row.   brain / joy = inside the head.   grey / glow = the same street, a mood.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.72, 1.24, 0.78], shade: [0.74, 0.6, 0.98], lift: [0.05, 0.03, 0.09], charTint: [1.07, 0.98, 0.9], sideTint: [0.96, 0.9, 1.0], charShade: 0.95, sunCol: "#ffc860", sunI: 3, sky: "#ffd8b8", ground: "#ff9a5a", hemiI: 1, fog: "#e8a898", term: 0.06, lambert: 0.14 });
const duskL = mk({ ...goldL, lit: [0.72, 0.66, 1.2], shade: [0.42, 0.38, 0.96], lift: [0.03, 0.03, 0.1], charTint: [0.88, 0.87, 1.04], sideTint: [0.86, 0.84, 1.1], charShade: 0.92, sunCol: "#a8a0ff", sky: "#8a80f0", ground: "#6a50c0" });
const mapL = mk({ ...goldL, lit: [1.1, 0.86, 1.0], shade: [0.46, 0.4, 0.92], charTint: [1.0, 0.95, 1.0], sunCol: "#ffb890" });
const dayL = mk({ ...goldL, lit: [1.42, 1.3, 1.08], shade: [0.62, 0.62, 0.96], charTint: [1.03, 1.0, 0.97], sunCol: "#fff0d0" });
const winL = mk({ ...goldL, lit: [1.16, 1.24, 1.42], shade: [0.6, 0.7, 1.08], charTint: [0.97, 1.0, 1.05], sunCol: "#eaf4ff" });
const hallL = mk({ lit: [1.12, 1.3, 1.36], shade: [0.42, 0.56, 0.92], lift: [0.03, 0.05, 0.08], charTint: [1, 1, 1], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, sunCol: "#f0ffff", sunI: 2.9, sky: "#c0fff4", ground: "#90a8ff", hemiI: 1, fog: "#186a80" });
const eveL = mk({ ...goldL, lit: [1.42, 1.02, 0.96], shade: [0.56, 0.44, 0.94], sunCol: "#ffb070" });
const brainL = mk({ lit: [1.24, 1.16, 1.28], shade: [0.56, 0.5, 0.86], lift: [0.05, 0.04, 0.09], charTint: [1.02, 0.99, 1.0], sideTint: [0.96, 0.92, 1.06], charShade: 0.95, sunCol: "#fff0e8", sunI: 2.8, sky: "#e0d0ff", ground: "#a890d8", hemiI: 1, fog: "#8a78b8" });
const joyL = mk({ ...brainL, lit: [1.52, 1.28, 0.96], shade: [0.7, 0.48, 0.82], charTint: [1.06, 0.99, 0.94], sunCol: "#ffe0a0" });
const greyL = mk({ ...goldL, lit: [1.34, 1.14, 0.96], shade: [0.62, 0.56, 0.86], charTint: [1.0, 0.98, 0.97] });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, pano: [] });
const E = [-6, 5, 15, 28, 52], flat = (c: string) => [c, c, c, c, c], B0: C3 = [0.14, 0.09, 0.1];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffe08a", "#ffcf7a", "#ffa67e", "#f590a8", "#8a90e8"], E, 1.2, ["#ffb48c", 12, 110], -74, 19, B0),
  dusk: L(duskL, ["#8a6ad0", "#7458c4", "#5a48b0", "#42389a", "#2e2a80"], E, 1.18, ["#6a54b8", 12, 100], -74, 24, [0.06, 0.05, 0.12]),
  map: L(mapL, ["#f09aa8", "#c880b8", "#8a68c0", "#5c50ac", "#3c3a90"], E, 1.18, ["#8a68b8", 40, 160], -128, 34, B0),
  spring: L(dayL, ["#fff0d8", "#ffe0e0", "#c8e0ff", "#8cc8ff", "#5aa8f8"], E, 1.2, ["#e8e0f0", 14, 90], -140, 36, B0),
  summer: L(goldL, ["#fff2a0", "#ffe47a", "#8adcf0", "#4ab8f0", "#2a90e8"], E, 1.25, ["#ffe8a0", 14, 90], -140, 40, B0),
  autumn: L(eveL, ["#ffd070", "#ffb05a", "#ff8a5a", "#d8688a", "#8a5ab0"], E, 1.22, ["#ffac70", 14, 90], -140, 28, B0),
  winter: L(winL, ["#eef6ff", "#d8e8ff", "#b0ccf8", "#8ab0ee", "#6a94e0"], E, 1.12, ["#d0e0fa", 10, 70], -140, 32, [0.08, 0.1, 0.14]),
  hall: L(hallL, flat("#125a74"), E, 1.18, ["#125a74", 30, 200], 58, 46, [0.06, 0.1, 0.11]),
  eve: L(eveL, ["#ffd48a", "#ffb878", "#ff9088", "#c878b0", "#6a64c4"], E, 1.2, ["#f0a090", 14, 90], -128, 26, B0),
  row: L(goldL, ["#ffe08a", "#ffcf7a", "#ffa67e", "#f590a8", "#8a90e8"], E, 1.22, ["#ffb48c", 14, 90], -128, 26, B0),
  brain: L(brainL, flat("#8a78b8"), E, 1.05, ["#8a78b8", 40, 200], 128, 46, [0.08, 0.07, 0.1]),
  joy: L(joyL, flat("#ff8a5a"), E, 1.25, ["#ff8a5a", 40, 200], 128, 46, [0.14, 0.09, 0.07]),
  grey: L(greyL, ["#ffe08a", "#ffcf7a", "#ffa67e", "#f590a8", "#8a90e8"], E, 1.0, ["#ffb48c", 12, 110], -74, 19, B0),
  glow: L(goldL, ["#ffe08a", "#ffcf7a", "#ffa67e", "#f590a8", "#8a90e8"], E, 1.25, ["#ffb48c", 12, 110], -74, 19, B0),
};
