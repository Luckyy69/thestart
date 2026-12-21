// "Facesee" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: SUNRISE in THE HOME KITCHEN: a LOW warm sun disc seen through the
// big round window (over the street), a warm gold key raking in through the window across the counter + the floor, soft blue-lilac shade
// under the counter + in the corners, warm cream walls glowing; the light CHANGES when the story turns, with a VISIBLE cause ("Now the weird
// part" 204: the sun slips BEHIND THE HOUSE across the street (we see it go) + PAL presses the round switch + THE LAMP clicks on 210 -> the
// kitchen turns a cozy WARM LAMP light 208-226, still bright + colourful; THE LOOP: the lamp fades 636-656, the sun slides back out 640-662).
// Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes
// the key per shot from the shot's mean view direction (SUN_FROM: 2-4 use shot 1's view). Every key is PINNED TO A WORLD BEARING and its
// camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (seen only through the round window: sunrise = a warm peach-gold horizon ->
// pink -> soft blue; lamp = the sun behind the house: a soft lilac-blue morning sky, never dark). lit / shade / lift are linear multipliers for
// the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): sets_kitchen paints THE SUN DISC (sunDiscPt).
// LEAD PLACEHOLDER (rainsmell's looks re-pointed): agent a TUNES every look (faces bright, never murky):
//   "sunrise" THE KITCHEN at sunrise (frame 0 = THE LOOP; shots 1, 2, 3 to 208; shot 4 from 662): the LOW warm sun through the window from
//             behind the counter (FC_SUN_*: warm rims on hair, warm patches on the floor), BLUE-LILAC shade under the counter, warm walls.
//   "lamp"    THE LAMP on (208-226 -> 640-662): a warm key from the ceiling dome (FC_LAMP_*: soft shadows down), a warm cream fill; bright +
//             colourful: faces clearly lit, never dark, never grey-murky.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, FC_SUN_BEARING, FC_SUN_EL, FC_LAMP_BEARING, FC_LAMP_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_kitchen draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// sunrise: a warm peach-gold horizon -> pink -> a soft morning blue
const riseSky = { c: ["#ffb868", "#ffc888", "#ffc4b4", "#b8c4f0", "#7a9ae8"], e: [0, 3.2, 9, 22, 50] };
// lamp: the sun behind the house: a soft lilac-blue morning sky (never dark): the kitchen's warm lamp light reads against it
const lampSky = { c: ["#e0d0f0", "#ccc8f2", "#b4bcee", "#98aae6", "#7c92dc"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "lamp";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (through the window, behind the counter). */
// (sets) the KEYS as built: the sunrise key comes in through the round window from the back-left, high enough that its warm patch lands
// on the floor in front of the counter (the back wall shades the rest: a warm backlit room); the lamp key comes from ABOVE + in front
// (bearing 90 = from +z) so the room facing the lens is LIT warm (never murky). story FC_SUN_* / FC_LAMP_* are the lead's first pass.
const KEY_SUN = { b: 252, e: 24 }, KEY_LAMP = { b: 96, e: 58 };
void FC_SUN_BEARING; void FC_SUN_EL; void FC_LAMP_BEARING; void FC_LAMP_EL;
export const SUN_BEARING: Record<SunKey, number> = { sun: KEY_SUN.b, lamp: KEY_LAMP.b };
export const SUN_EL: Record<SunKey, number> = { sun: KEY_SUN.e, lamp: KEY_LAMP.e };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { sunrise: "sun", lamp: "lamp" };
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
const SUN = sunOf(1, "sun"), LAMP = sunOf(1, "lamp");
// THE KITCHEN at sunrise: a warm low back light through the window + rims, warm bounce on faces, BLUE-LILAC shade
const sunrise = mk(goldP, { ...SUN, lit: [1.75, 1.36, 0.98], shade: [0.92, 0.84, 0.9], lift: [0.1, 0.07, 0.07], term: 0.08, lambert: 0.3, sideK: 0.9,
  charTint: [1.02, 0.98, 0.95], sideTint: [0.92, 0.94, 1.05], charShade: 0.92, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#b8905a", hemiI: 0.9,
  fog: "#ffc8a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// LAMP: the dome on: a soft WARM key from the ceiling (soft shadows down), a warm cream fill, faces still bright (never dark)
const lampL = mk(sunrise, { ...LAMP, lit: [1.22, 1.06, 0.84], shade: [0.84, 0.74, 0.8], lift: [0.12, 0.09, 0.07], sunCol: "#ffd8a0", sunI: 1.6, sky: "#f0d8c0", ground: "#c89a70",
  hemiI: 1.3, fog: "#e8d0c0", charTint: [1.02, 0.98, 0.94], sideTint: [0.96, 0.92, 1.0], term: 0.18 });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE KITCHEN's sun disc is painted by sets_kitchen, so world's sprite stays OFF in every look. discAz / discEl are kept
 *  for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, FC_SUN_BEARING), discEl: FC_SUN_EL };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  sunrise: L(sunrise, riseSky, 1.08, 30, 330, [0.14, 0.1, 0.06], D_SUN, 6),
  lamp: L(lampL, lampSky, 1.04, 30, 360, [0.14, 0.1, 0.06], D_SUN, 6),
};
