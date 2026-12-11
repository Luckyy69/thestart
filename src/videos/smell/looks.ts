// "Home Smell" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 3's view, 5
// uses shot 1's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (copied from spare's park / garage / shop): tune all four to RULE 3):
//   "home"   THE LIVING ROOM (1, 5): the low golden sun through the big window BEHIND BEAN (bearing 280, el 9: a warm rim + the window's
//            long light patch on the floor toward the lens), blue shade in the corners, a warm floor lamp, a soft haze in the window light;
//            faces warm + clean. FOLLOW (5) = exactly the hook's look (THE LOOP).
//   "hall"   THE FRONT DOOR before the turn (3, 460-479): the door wall in cool blue shade (the sun is outside beyond the CLOSED door: only
//            the slit under it + the frosted pane glow warm); dim but every face readable.
//   "flood"  THE TURN (3, ramp 479-499) + THE MEME (4): the door is open: the low gold sun FLOODS in through the doorway (bearing 159, el 6:
//            the beam lands on BEAN_L), long shadows toward the lens, warm haze + motes in the beam (same az / el as "hall": only colour +
//            strength change, so no shadow swings).
//   "hq"     THE NOSE HQ (2): daylight through the two nostril windows behind the desk (bearing 272, el 14), a warm desk lamp, soft pink cave
//            shade; the windows' sky cycles day / night (body) but the ROOM light stays steady (no flicker).
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): home, door (hall + flood), hq.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, HOME_SUN_BEARING, HOME_SUN_EL, DOOR_SUN_BEARING, DOOR_SUN_EL, HQ_SUN_BEARING, HQ_SUN_EL } from "./story";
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
const homeSky = { c: ["#ffd08a", "#ffc07a", "#ffae72", "#f09a86", "#8aa0d8"], e: [0, 3.5, 10, 24, 55] };
const hqSky = { c: ["#ffe0b0", "#ffd0a0", "#ffc0a8", "#c8b0e0", "#90a8e0"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "home" | "door" | "hq";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { home: HOME_SUN_BEARING, door: DOOR_SUN_BEARING, hq: HQ_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { home: HOME_SUN_EL, door: DOOR_SUN_EL, hq: HQ_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { home: "home", hall: "door", flood: "door", hq: "hq" };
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
const SUN_HM = sunOf(1, "home"), SUN_DR = sunOf(3, "door"), SUN_HQ = sunOf(2, "hq");
// THE LIVING ROOM: the low warm sun through the window behind him (backlight + rim), warm bounce on faces, blue shade, haze
const home = mk(goldP, { ...SUN_HM, lit: [2.1, 1.7, 1.25], shade: [0.6, 0.64, 0.98], lift: [0.1, 0.09, 0.13], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.0, sky: "#a8c0f0", ground: "#7a5a4a", hemiI: 0.95,
  fog: "#f4d8b0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE FRONT DOOR before the turn: the door wall in cool blue shade (the sun outside, the door shut)
const hall = mk(home, { ...SUN_DR, lit: [0.55, 0.58, 0.76], shade: [0.24, 0.28, 0.5], lift: [0.03, 0.035, 0.075], sunCol: "#ffb070", sunI: 0.45, sky: "#5a6498", ground: "#3a3040",
  hemiI: 0.45, fog: "#3a4262", charTint: [0.78, 0.82, 0.96] });
// THE TURN + THE MEME: the door is open, the low gold sun floods in
const flood = mk(hall, { lit: [2.4, 1.85, 1.25], shade: [0.82, 0.7, 0.74], lift: [0.18, 0.12, 0.08], sunCol: "#ffc878", sunI: 4.4, hemiI: 0.95, sky: "#e8c0a0",
  fog: "#f0d0a8", sideTint: [1.0, 0.95, 0.95], charTint: [1.0, 0.98, 0.95] });
// THE NOSE HQ: daylight through the nostril windows, a warm lamp, soft pink shade
const hq = mk(home, { ...SUN_HQ, lit: [1.9, 1.62, 1.4], shade: [0.72, 0.6, 0.78], lift: [0.12, 0.08, 0.11], sunCol: "#ffe0b0", sunI: 3.2, sky: "#f0c0d0", ground: "#a85a6a",
  hemiI: 1.0, fog: "#f0c8c8" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON: the walls hide it (depth-tested) except through the window (home) / the open front door (flood) / the nostril windows (hq):
// never in the watermark corner, never right behind a head (no halo crown).
export const LOOKS: Record<Look, LookDef> = {
  home: L(home, homeSky, 1.06, 30, 200, [0.2, 0.15, 0.1], true, 6),
  hall: L(hall, homeSky, 1.0, 30, 240, [0.08, 0.08, 0.12], true, 6),
  flood: L(flood, homeSky, 1.1, 30, 240, [0.24, 0.15, 0.07], true, 6),
  hq: L(hq, hqSky, 1.06, 30, 200, [0.2, 0.12, 0.14], true, 6),
};
