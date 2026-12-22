// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3). The key light = a WORLD bearing (sunAz: deg toward the light, 90 =
// from the lens side (+z), 180 = from the screen-left) + an elevation; soft glow only, no shafts.
//   hall   the metro hall in warm late light through coloured glass: honey key, violet shade.
//   blue   A CLOUD covers the round window: cool blue hall, the lamps glow up warm; faces stay warm.
//   ride   the three bright training halls: clean, sunny, candy colours.
//   test   the yellow + mint test hall: bright, crisp, soft shade.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const hallL = mk({ lit: [1.42, 1.2, 0.96], shade: [0.6, 0.46, 0.7], lift: [0.05, 0.03, 0.06], charTint: [1.03, 0.99, 0.95], sideTint: [0.92, 0.9, 1.06], charShade: 0.92, sunCol: "#ffd08a", sunI: 2.7, sky: "#ffd8b0", ground: "#b8604a", hemiI: 0.95, fog: "#ffb080" });
const blueL = mk({ ...hallL, lit: [0.62, 0.86, 1.36], shade: [0.26, 0.36, 0.86], lift: [0.02, 0.04, 0.12], charTint: [0.98, 0.96, 1.04], sideTint: [0.84, 0.9, 1.18], sunCol: "#a8c0ff", sunI: 1.9, sky: "#6a8cf0", ground: "#6a4a9a", hemiI: 0.85, fog: "#4a62c0" });
const rideL = mk({ lit: [1.4, 1.26, 1.06], shade: [0.62, 0.5, 0.78], lift: [0.05, 0.04, 0.06], charTint: [1.02, 0.99, 0.97], sideTint: [0.94, 0.92, 1.04], charShade: 0.92, sunCol: "#fff0c8", sunI: 2.5, sky: "#fff0e0", ground: "#d0708a", hemiI: 1.0, fog: "#ffd0b0" });
const testL = mk({ lit: [1.34, 1.24, 1.06], shade: [0.62, 0.62, 0.74], lift: [0.05, 0.05, 0.05], charTint: [1.0, 0.99, 0.98], sideTint: [0.94, 0.96, 1.02], charShade: 0.92, sunCol: "#fff2cc", sunI: 2.4, sky: "#f0fff4", ground: "#60b8a0", hemiI: 1.0, fog: "#ffe890" });
const L = (light: LightPreset, c: string[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e: [0, 7, 15, 26, 46].slice(0, 5) }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
export const LOOKS: Record<Look, LookDef> = {
  hall: L(hallL, ["#e8743c", "#e8743c", "#ff9a5c", "#ffc890", "#ffe0b0"], 1.14, ["#ffb474", 6.5, 52], 126, 50, [0.14, 0.07, 0.05]),
  blue: L(blueL, ["#2a3a90", "#2a3a90", "#3a52b8", "#4a6ad0", "#6a8cf0"], 1.12, ["#4a78e0", 6, 46], 126, 50, [0.04, 0.05, 0.14]),
  ride: L(rideL, ["#ffb0a0", "#ffb0a0", "#ffd0b0", "#ffe0c0", "#fff0d8"], 1.14, [rideL.fog, 40, 300], 122, 50, [0.12, 0.08, 0.08]),
  test: L(testL, ["#ffe04a", "#ffe04a", "#ffe880", "#c8f8e0", "#8fecc8"], 1.1, [testL.fog, 40, 300], 120, 52, [0.1, 0.1, 0.06]),
};
