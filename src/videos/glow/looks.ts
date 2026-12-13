// "Face Glow" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 5 uses shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (copied from six's room / flood / brain): tune all four to RULE 3):
//   "dusk"      THE BEDROOM (1, 3 to 343, 5): the last low pink-gold sun (bearing 345, el 5) slanting in through the window on BEAN's LEFT
//               (screen-right): a warm feathered strip across him + the floor, long shadows toward screen-left + the lens, BLUE SHADE
//               everywhere the strip does not reach, haze + motes, the warm bedside lamp + the fairy lights; faces warm + clean; the room
//               DIM enough that his face glow (fx aura) reads as a glow. FOLLOW (5) = exactly the hook's look (THE LOOP).
//   "dark"      LIGHTS OUT (3 from 343-352, 4 to 466): the blackout blind down + the lamp off: a deep blue-black room that still READS (cool
//               moonlit-blue fill, crisp ink, BEAN's faint warm glow, the false-colour screen the brightest thing); never pure black, never
//               muddy grey.
//   "afternoon" THE TURN (4, ramp 466-490) + 4 PM + THE MEME: the blind snaps up, the low golden 4 pm sun FLOODS in (same bearing, el 12:
//               only colour + strength change, so no shadow swings), warm haze + motes in the beam, the shade stays a touch blue, the
//               cheek bulbs still pop (no milky veil: six QA B12).
//   "cell"      THE CELL (2): the warm furnace fire (lightfx) + a hanging bulb + the low sun through the two portholes behind (bearing 265,
//               el 8: a backlight + long shadows toward the lens), feathered porthole beams + haze, soft violet-blue shade.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): home (dusk + dark + afternoon), cell.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, ROOM_SUN_BEARING, ROOM_SUN_EL, AFTERNOON_SUN_EL, CELL_SUN_BEARING, CELL_SUN_EL } from "./story";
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
const duskSky = { c: ["#ffb08a", "#ff9a86", "#e88a98", "#a888c8", "#5a6ab8"], e: [0, 3.5, 10, 24, 55] };
const darkSky = { c: ["#2a3460", "#222c58", "#1a2250", "#141a40", "#0e1230"], e: [0, 3.5, 10, 24, 55] };
const noonSky = { c: ["#ffd890", "#ffc87a", "#ffb878", "#e8a890", "#8aa8e0"], e: [0, 3.5, 10, 24, 55] };
const cellSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "dusk" | "afternoon" | "cell";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { dusk: ROOM_SUN_BEARING, afternoon: ROOM_SUN_BEARING, cell: CELL_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { dusk: ROOM_SUN_EL, afternoon: AFTERNOON_SUN_EL, cell: CELL_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { dusk: "dusk", dark: "dusk", afternoon: "afternoon", cell: "cell" };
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
// Every bedroom shot freezes its sun from SHOT 1's mean view (story SUN_FROM 3, 4, 5 -> 1), so one az per look = one WORLD bearing in all of
// them (no swings at the cuts; the dark -> afternoon ramp only changes el + colour + strength).
const SUN_DU = sunOf(1, "dusk"), SUN_AF = sunOf(1, "afternoon"), SUN_CE = sunOf(2, "cell");
// THE BEDROOM at dusk: the last low pink-gold sun through the window (a warm strip + rim), warm bounce on faces, BLUE shade, haze, dim
const dusk = mk(goldP, { ...SUN_DU, lit: [1.85, 1.3, 1.0], shade: [0.31, 0.34, 0.68], lift: [0.045, 0.045, 0.11], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [0.97, 0.95, 0.98], sideTint: [0.84, 0.9, 1.1], charShade: 0.9, charGrad: 0.05, sunCol: "#ffa878", sunI: 2.8, sky: "#8a94dc", ground: "#5a4a6a", hemiI: 0.7,
  fog: "#d8b8c0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// QA fix A2: the bedroom at dusk was a bright, even lilac (the face glow could not read). The other looks keep deriving from duskBase (their
// numbers are unchanged); "dusk" itself drops the ambient / shade / fill ~40 % (blue-grey shade), keeps a warm low strip, and dims the cards
// a little toward a cool side tint, so BEAN's warm aura is the brightest warm thing in the frame.
const duskBase = dusk;
const duskMood = mk(duskBase, { lit: [1.5, 0.98, 0.68], shade: [0.14, 0.16, 0.4], lift: [0.018, 0.022, 0.065], hemiI: 0.34, sky: "#6a78c8", ground: "#3a3050",
  charTint: [0.9, 0.84, 0.88], sideTint: [0.7, 0.78, 1.06], sunCol: "#ff9a68", sunI: 2.6, fog: "#8a7aa8" });
// LIGHTS OUT: a deep moonlit blue-black that still reads (no sun, a low cool fill)
const dark = mk(duskBase, { lit: [0.15, 0.19, 0.4], shade: [0.065, 0.085, 0.24], lift: [0.014, 0.02, 0.065], sunCol: "#4a5aa8", sunI: 0.1, hemiI: 0.3, sky: "#2a3680", ground: "#0c1028",
  charTint: [0.3, 0.36, 0.7], sideTint: [0.55, 0.65, 1.0], fog: "#10163a" });
// THE TURN -> 4 PM: the blind is up, the low gold sun floods in (warm with CONTRAST: blue shade, no milky veil)
const afternoon = mk(duskBase, { ...SUN_AF, lit: [2.35, 1.72, 1.02], shade: [0.62, 0.54, 0.66], lift: [0.08, 0.06, 0.07], sunCol: "#ffc070", sunI: 4.2, hemiI: 0.9, sky: "#e8b8a0",
  fog: "#f0d0a8", sideTint: [1.04, 0.94, 0.86], charTint: [1.04, 0.98, 0.9] });
// THE CELL: the low sun through the portholes (backlight), the furnace + bulb (lightfx), soft violet-blue shade
const cell = mk(duskBase, { ...SUN_CE, lit: [1.9, 1.55, 1.3], shade: [0.6, 0.54, 0.86], lift: [0.12, 0.08, 0.12], sunCol: "#ffd0a0", sunI: 3.0, sky: "#e8b8d8", ground: "#a85a6a",
  hemiI: 1.0, fog: "#f0c8c0" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere. sets_room paints its own dusk / 4 pm discs on the window view line (SUN_VIEW_*, aimed down C4turn), and
// sets_cell paints its own sun outside the left porthole; the world disc would sit on the light bearing, not where the cameras look.
export const LOOKS: Record<Look, LookDef> = {
  dusk: L(duskMood, duskSky, 1.08, 30, 200, [0.12, 0.08, 0.09], false, 6, 0.98),
  dark: L(dark, darkSky, 0.92, 30, 200, [0.02, 0.03, 0.07], false, 6, 0.8),
  afternoon: L(afternoon, noonSky, 1.14, 30, 240, [0.16, 0.1, 0.05], false, 6),
  cell: L(cell, cellSky, 1.06, 30, 200, [0.2, 0.12, 0.12], false, 6),
};
