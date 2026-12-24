// OWNER: lead. The per-look light rigs. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation; every look also carries the colours of THE WATER.
//   gold  the lagoon in late golden sun, long shadows to the left.   dusk  the festival is over: rose and lilac, no lamps.   sundown  the last light behind the rock island.   night  violet sky, the water glows from below.
//   deep  bright blue under water.   room  the tidy control room in his head.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
import { WaterLook } from "./ba_water";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; water: WaterLook };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.3, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.72, 1.32, 0.86], shade: [0.42, 0.44, 0.92], lift: [0.03, 0.03, 0.09], charTint: [1.05, 0.99, 0.93], sideTint: [1.0, 0.9, 0.98], charShade: 0.94, sunCol: "#ffdc98", sunI: 3, sky: "#ffe8c0", ground: "#7ad8d0", hemiI: 1.0, fog: "#ffd9a0" });
const duskL = mk({ ...goldL, lit: [1.02, 0.84, 1.12], shade: [0.42, 0.38, 0.86], charTint: [1.0, 0.96, 1.02], sunCol: "#ffb8c8", sky: "#e8b8e8", ground: "#6a7ad0", fog: "#e0a8d0" });
const downL = mk({ ...goldL, lit: [1.9, 1.05, 0.55], shade: [0.46, 0.32, 0.8], charTint: [1.06, 0.95, 0.9], sunCol: "#ffa050", fog: "#ff9a5a" });
const nightL = mk({ lit: [0.98, 0.98, 1.6], shade: [0.36, 0.34, 1.0], lift: [0.02, 0.03, 0.12], charTint: [0.98, 0.985, 1.05], sideTint: [0.8, 0.95, 1.1], charShade: 0.95, sunCol: "#b8c8ff", sunI: 2.5, sky: "#7a80ff", ground: "#38e0ff", hemiI: 0.95, fog: "#4a38b0" });
const deepL = mk({ lit: [1.0, 1.35, 1.6], shade: [0.34, 0.5, 1.1], lift: [0.0, 0.05, 0.14], sunCol: "#c0f4ff", sunI: 2.6, sky: "#80e8ff", ground: "#5a40d0", hemiI: 1, fog: "#2468d8", actorShadow: false });
const roomL = mk({ lit: [1.46, 1.26, 1.02], shade: [0.62, 0.5, 0.92], lift: [0.03, 0.03, 0.07], charTint: [1.04, 0.99, 0.95], sideTint: [0.95, 0.94, 1.04], charShade: 0.94, sunCol: "#fff0c8", sunI: 2.8, sky: "#ffe8d0", ground: "#6ad0ff", hemiI: 1, fog: "#ffc89a" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, water: WaterLook, shadowMin = 14): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin, cardGain: 1.03, water });
const flat = (c: string) => [c, c, c, c, c], E = [0, 4, 11, 21, 38];
const WG: WaterLook = { near: "#14b4ba", far: "#8fe0cc", band: "#4cd6cc", crest: "#d6fff0", trough: "#0c8ea6", glow: 0, shade: [0.42, 0.6, 0.86] };
const WD: WaterLook = { near: "#3a78b8", far: "#c0a8dc", band: "#6aa6d8", crest: "#e6dcff", trough: "#2c5c9e", glow: 0, shade: [0.62, 0.62, 0.86] };
const WS: WaterLook = { near: "#1f8aa8", far: "#ffb27a", band: "#5ab8b0", crest: "#ffe0a8", trough: "#1a6890", glow: 0, shade: [0.5, 0.55, 0.85] };
const WN: WaterLook = { near: "#1c2cae", far: "#3a24a0", band: "#2a7cf4", crest: "#62f2ff", trough: "#170f74", glow: 0.75, shade: [0.72, 0.72, 0.9] };
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#fff2a0", "#ffe08c", "#ffcaa4", "#b8d0ee", "#5aaef4"], [0, 3, 8, 15, 25], 1.22, ["#ffdba6", 26, 330], 24, 17, [0.1, 0.1, 0.12], WG),
  dusk: L(duskL, ["#ffc8b0", "#f2a4c0", "#c48ad4", "#8f7ad8", "#5a68c8"], E, 1.12, ["#e4a8cc", 26, 330], 24, 26, [0.08, 0.08, 0.14], WD),
  sundown: L(downL, ["#ffd878", "#ffb058", "#ff8a6a", "#d86a9c", "#7a58c0"], E, 1.2, ["#ff9a5a", 30, 330], -52, 7, [0.24, 0.12, 0.14], WS),
  night: L(nightL, ["#7a52d8", "#5038b8", "#35289c", "#221c80", "#161464"], E, 1.25, ["#4a36b4", 18, 260], 58, 44, [0.03, 0.2, 0.34], WN),
  deep: L(deepL, ["#4a28c0", "#2a52dc", "#2a86ee", "#4ac4f4", "#a8f4f0"], [-60, -40, -10, 25, 70], 1.2, ["#2a78e8", 55, 420], 70, 62, [0.0, 0.14, 0.24], WN, 40),
  room: L(roomL, flat("#ffb888"), E, 1.18, [roomL.fog, 20, 120], 56, 50, [0.1, 0.09, 0.12], WN, 10),
};
