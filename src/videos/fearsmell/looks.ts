// "Fearsmell" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: golden hour through the BIG ROUND LAB WINDOWS, a LOW SUN, long
// shadows, blue shade, haze; the light CHANGES when the story turns, with a VISIBLE cause (SCI A's BIG RED BUTTON -> THE SPOOKY MODE LAMP + the
// blinds). Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts
// freezes the key per shot from the shot's mean view direction (SUN_FROM: 2-5 use shot 1's view). Every key is PINNED TO A WORLD BEARING and
// its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (THE LAB is a closed room: the sky dome never shows; a warm copy keeps the
// fog maths sane). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade
// tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): sets_lab paints THE SUN DISC into the left round window's view.
// LEAD PLACEHOLDER: agent a TUNES every look (faces bright, never murky):
//   "golden"  THE LAB at golden hour (frame 0 = THE LOOP; shots 1, 2 to 285; shot 5 from 724): the LOW warm window sun from behind everyone
//             (LB_SUN_*: warm rims, LONG warm light + shadows across the checker floor toward the lens), BLUE SHADE, warm haze + motes.
//   "spooky"  SPOOKY MODE (285-301 -> 704-724): THE LAMP's high purple-blue key (LB_SPOOKY_*: soft short shadows), a cool lilac fill, the
//             window sun dimmed behind the half-down blinds (a warm sliver stays); MOODY but BRIGHT: faces clearly lit, never dark.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, LB_SUN_BEARING, LB_SUN_EL, LB_SPOOKY_BEARING, LB_SPOOKY_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_lab draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// (the lab never shows the sky dome: closed room) golden: a warm gold horizon -> peach -> a clear warm-blue top
const goldSky = { c: ["#ffb052", "#ffc47a", "#ffbca0", "#a8b4f0", "#5e88e4"], e: [0, 3.2, 9, 22, 50] };
// spooky: a lilac / violet copy (never shown: the fog colour follows it)
const spookySky = { c: ["#c8a8f0", "#b4a0e8", "#a098e0", "#7e80d8", "#5a64c8"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "spooky";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (behind everyone). */
export const SUN_BEARING: Record<SunKey, number> = { sun: LB_SUN_BEARING, spooky: LB_SPOOKY_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: LB_SUN_EL, spooky: LB_SPOOKY_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", spooky: "spooky" };
/** the key of a shot (by its look) */
export const sunKeyOf = (id: number): SunKey => KEY_OF[SHOTS[id - 1].look];
/** the camera-relative az that puts shot id's frozen light on a world bearing (same sampling as world.ts relDir) */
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
// Every shot freezes its key from SHOT 1's mean view (story SUN_FROM 2, 3, 4 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), SPOOKY = sunOf(1, "spooky");
// THE LAB at golden hour: a warm low window back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#6a7a4a", hemiI: 0.9,
  fog: "#f4c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// SPOOKY MODE: THE LAMP's high purple-blue key (short soft shadows), a bright lilac fill, faces still bright (moody, never dark)
const spooky = mk(golden, { ...SPOOKY, lit: [1.22, 1.0, 1.5], shade: [0.64, 0.56, 1.0], lift: [0.09, 0.07, 0.15], sunCol: "#c8a8ff", sunI: 1.7, sky: "#b8a8f8", ground: "#5a4a7a",
  hemiI: 1.35, fog: "#b8a8e8", charTint: [1.0, 0.97, 1.04], sideTint: [0.95, 0.9, 1.1] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE LAB's sun disc is painted by sets_lab into the left round window, so world's sprite stays OFF in every look. discAz / discEl are
 *  kept for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, LB_SUN_BEARING), discEl: 4 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 40, 260, [0.14, 0.1, 0.06], D_SUN, 6),
  spooky: L(spooky, spookySky, 1.16, 30, 220, [0.1, 0.08, 0.14], D_SUN, 6),
};
