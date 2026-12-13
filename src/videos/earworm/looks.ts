// "Earworm" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES when
// the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 3, 5 use shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from glow's FINAL afternoon / cell rigs): tune all four to RULE 3):
//   "sunny"   THE KITCHEN (1, 3 to 352, 5 from 716 = THE LOOP): the LOW late-afternoon sun (bearing 200, el 6: behind-left) slanting in
//             through the window in the LEFT wall (screen-left): a warm feathered strip across BEAN + the floor, long shadows toward
//             screen-right + the lens, BLUE SHADE where the strip does not reach, haze + motes; faces warm + clean; the bold notes pop
//             against the walls (STRONG contrast: the walls a touch muted under the shade so the saturated glyphs read at phone size).
//   "pantry"  THE TURN (3, ramp 352-372) + THE MEME + FOLLOW (5 to 700): the same low sun (same bearing + el: no shadow swing) PLUS the pantry's
//             warm GOLD flood from screen-right (lightfx: the door opening; a warmer, brighter key on BEAN's screen-right side, a golden
//             bounce); the shade stays a touch blue (no milky veil: six QA B12).
//   "head"    THE JUKEBOX ROOM (2): the jukebox's amber neon (lightfx) + a hanging bulb + the low sun through the two eye windows behind (bearing
//             270, el 8: a backlight + long shadows toward the lens), feathered window beams + haze, soft violet-blue shade; the record + the
//             slice must read (the slice the hottest thing in C2record).
//   "stage"   BACKSTAGE (4): a warm spotlight from its visible lamp (lightfx: a soft pool on the singer, NO hard beam) + the footlights + the low
//             sun pouring in between the teeth at the back (bearing 270, el 6: a backlight), velvet-red shade with a cool blue lift.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): home (sunny + pantry), head, stage.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, ROOM_SUN_BEARING, ROOM_SUN_EL, HEAD_SUN_BEARING, HEAD_SUN_EL, MOUTH_SUN_BEARING, MOUTH_SUN_EL } from "./story";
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
const sunnySky = { c: ["#ffd890", "#ffc87a", "#ffb878", "#e8a890", "#8aa8e0"], e: [0, 3.5, 10, 24, 55] };
const headSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };
const stageSky = { c: ["#ffd090", "#ffb880", "#f0a080", "#d098b0", "#9090d0"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "sunny" | "head" | "stage";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { sunny: ROOM_SUN_BEARING, head: HEAD_SUN_BEARING, stage: MOUTH_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { sunny: ROOM_SUN_EL, head: HEAD_SUN_EL, stage: MOUTH_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { sunny: "sunny", pantry: "sunny", head: "head", stage: "stage" };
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
// Every kitchen shot freezes its sun from SHOT 1's mean view (story SUN_FROM 3, 5 -> 1), so one az = one WORLD bearing in all of them (no
// swings at the cuts; the sunny <-> pantry ramps only change colour + strength + the fill).
const SUN_KI = sunOf(1, "sunny"), SUN_HD = sunOf(2, "head"), SUN_ST = sunOf(4, "stage");
// THE KITCHEN at low sun: a hot low strip + rim, a COOL BLUE-LILAC shade (the room is lit only by the window: strong contrast, so the strip,
// the haze + the bold notes read at phone size; the warm bounce stays small), haze
const sunny = mk(goldP, { ...SUN_KI, lit: [2.3, 1.62, 0.98], shade: [0.3, 0.3, 0.56], lift: [0.03, 0.04, 0.1], term: 0.06, lambert: 0.35, sideK: 0.84,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.84, 0.9, 1.1], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#8a98dc", ground: "#5a4a5a", hemiI: 0.6,
  fog: "#e8c0a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PANTRY FLOOD: the same sun (no shadow swing) + the shade turns WARM GOLD + brighter (the bulb's light fills the room from screen-right;
// lightfx adds the visible flood out of the open door): the change is obvious, and its cause (the door, the bulb) is in frame
const pantry = mk(sunny, { lit: [2.4, 1.78, 1.02], shade: [0.5, 0.39, 0.3], lift: [0.07, 0.05, 0.03], hemiI: 0.85, sky: "#e8c0a0", ground: "#8a5a3a",
  charTint: [1.05, 0.99, 0.9], sideTint: [1.06, 0.95, 0.82], fog: "#f4d4a0" });
// THE JUKEBOX ROOM: the low sun through the eye windows (backlight), the neon + bulb (lightfx), a deep violet-blue shade (the neon + the
// slice + the beams read)
const head = mk(sunny, { ...SUN_HD, lit: [2.0, 1.55, 1.25], shade: [0.36, 0.3, 0.62], lift: [0.05, 0.035, 0.09], sunCol: "#ffd0a0", sunI: 3.0, sky: "#e0b8e0", ground: "#6a4a7a",
  hemiI: 0.8, fog: "#d8b0d0", charTint: [1.0, 0.96, 0.98], sideTint: [0.9, 0.9, 1.08] });
// BACKSTAGE: the sun between the teeth (backlight), the spot + footlights + marquee bulbs (lightfx), a deep red-violet shade with a cool lift
const stage = mk(sunny, { ...SUN_ST, lit: [2.1, 1.55, 1.15], shade: [0.4, 0.22, 0.36], lift: [0.04, 0.02, 0.07], sunCol: "#ffc890", sunI: 3.2, sky: "#e8a8b8", ground: "#5a1a3a",
  hemiI: 0.75, fog: "#c88898", charTint: [1.02, 0.96, 0.96], sideTint: [0.9, 0.86, 1.06] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere (the sets paint their own sun discs on the window / eye-window / lips view lines, where the cameras look).
export const LOOKS: Record<Look, LookDef> = {
  sunny: L(sunny, sunnySky, 1.12, 30, 220, [0.09, 0.06, 0.05], false, 6),
  pantry: L(pantry, sunnySky, 1.14, 30, 240, [0.18, 0.12, 0.05], false, 6),
  head: L(head, headSky, 1.1, 30, 200, [0.12, 0.07, 0.11], false, 6),
  stage: L(stage, stageSky, 1.1, 30, 200, [0.14, 0.05, 0.06], false, 6),
};
