// "Someone Staring" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 5 uses shot 1's view, 4 shot 2's).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from itch's golden / hq / probe rigs): tune all four to RULE 3):
//   "golden"   THE PLAZA (1, 5 = THE LOOP): the LOW golden-hour sun behind the statue (PLAZA_SUN_BEARING 240, el 6: a warm BACKLIGHT + rims, in
//              C5meme framed low BESIDE the statue): LONG shadows toward the lens, BLUE SHADE on the fronts, haze over the paving + motes; THE
//              SUN DISC visible (world sunDisc ON); faces warm + clean (a warm bounce off the terracotta); BEAN's coral jumper + the cyan tingle
//              must pop (keep the shade a touch blue, never magenta).
//   "hq"       GAZE HQ (2, and 4 to 525): cosy + warm: the low sun through the two big eye windows (BRAIN_SUN 268 / 7: a backlight + haze), the
//              dial's warm backlight, a green desk lamp, soft navy shade.
//   "lab"      THE LAB (3): bright + clean: the low sun through the tall windows (LAB_SUN 255 / 7): long warm floor beams, cool blue-mint shade,
//              soft ceiling fill (faces readable, the cards' eyes readable).
//   "alarm"    THE TURN (4 from 525-533): THE ALARM BEACON flips up + spins on: the room drops into COOL BLUE DARK (low fill, the view outside
//              dims to dusk blue), the beacon's soft RED sweep (lightfx) is the new key; the dial stays readable. Faces stay readable (cardGain +
//              a little fill); no milky veil; the red "AT ME!" must read.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PLAZA_SUN_BEARING, PLAZA_SUN_EL, BRAIN_SUN_BEARING, BRAIN_SUN_EL, LAB_SUN_BEARING, LAB_SUN_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldenSky = { c: ["#ffa060", "#ff8a5c", "#ec7a74", "#d07ea8", "#6a86d8"], e: [0, 3.5, 10, 24, 55] };
const labSky = { c: ["#ffd8a8", "#ffe0b8", "#e8e8e0", "#b8d8f0", "#7aa8e8"], e: [0, 3.5, 10, 24, 55] };
const headSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "plaza" | "brain" | "lab";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { plaza: PLAZA_SUN_BEARING, brain: BRAIN_SUN_BEARING, lab: LAB_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { plaza: PLAZA_SUN_EL, brain: BRAIN_SUN_EL, lab: LAB_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "plaza", hq: "brain", lab: "lab", alarm: "brain" };
/** the sun group of a shot (by its look) */
export const sunKeyOf = (id: number): SunKey => KEY_OF[SHOTS[id - 1].look];
/** the camera-relative az that puts shot id's frozen sun on a world bearing (same sampling as world.ts shotSun) */
const azFor = (id: number, bearing: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  let az = bearing - (Math.atan2(fz, fx) * 180) / Math.PI;
  while (az > 180) az -= 360;
  while (az <= -180) az += 360;
  return Math.round(az * 10) / 10;
};
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
// Every plaza shot freezes its sun from SHOT 1's mean view (story SUN_FROM 5 -> 1): one az = one WORLD bearing (no swings at the cuts).
// GAZE HQ from shot 2's own view (4 -> 2: the hq -> alarm ramp only changes colour + strength + the fill); THE LAB from shot 3's.
const SUN_PZ = sunOf(1, "plaza"), SUN_BR = sunOf(2, "brain"), SUN_LB = sunOf(3, "lab");
// THE PLAZA at golden hour: a warm low BACKLIGHT + rims, warm bounce on faces, BLUE shade, haze
const golden = mk(goldP, { ...SUN_PZ, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// GAZE HQ: the low sun through the eye windows (backlight), the dial + desk-lamp glows (lightfx), soft navy shade
const hq = mk(golden, { ...SUN_BR, lit: [1.9, 1.5, 1.25], shade: [0.46, 0.52, 0.82], lift: [0.08, 0.08, 0.12], sunCol: "#ffd0a0", sunI: 3.0, sky: "#a8b8e0", ground: "#4a4a5a",
  hemiI: 0.95, fog: "#a8b0c8", charTint: [1.0, 0.97, 0.96], sideTint: [0.9, 0.94, 1.08] });
// THE LAB: bright + clean, the low sun through tall windows, cool mint shade
const lab = mk(golden, { ...SUN_LB, lit: [2.0, 1.75, 1.4], shade: [0.55, 0.66, 0.82], lift: [0.1, 0.11, 0.12], sunCol: "#ffcc90", sunI: 3.2, sky: "#c8e0f0", ground: "#8a9a98",
  hemiI: 1.05, fog: "#d8e8f0", charTint: [1.0, 0.98, 0.97], sideTint: [0.9, 0.96, 1.04] });
// THE TURN: the room drops to a cool blue dark, a faint sun rim; the alarm beacon's red sweep (lightfx) is the key
const alarm = mk(hq, { lit: [0.62, 0.6, 0.88], shade: [0.17, 0.2, 0.48], lift: [0.03, 0.04, 0.1], sunCol: "#ffb0a0", sunI: 0.8, sky: "#4a58a8", ground: "#1e1a38",
  hemiI: 0.5, fog: "#2a2a5a", charTint: [0.92, 0.92, 1.06], sideTint: [0.85, 0.9, 1.12] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON in the plaza (THE SUN DISC must be in frame at least once: C5meme), OFF in GAZE HQ + THE LAB (the sets paint their own sun in
// the window views).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.1, 0.06], true, 6),
  hq: L(hq, headSky, 1.08, 30, 200, [0.12, 0.1, 0.1], false, 6),
  lab: L(lab, labSky, 1.06, 30, 200, [0.12, 0.12, 0.11], false, 6),
  alarm: L(alarm, headSky, 1.04, 20, 160, [0.05, 0.05, 0.1], false, 6, 1.1),
};
