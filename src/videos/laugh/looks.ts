// "Laugh" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES when the
// story turns, with a VISIBLE cause (THE CLOUD over THE SUN DISC). Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight),
// +90 = screen right, 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 2, 3, 4 use
// shot 1's view). Every key is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (THE PARK is open sky: the sky dome IS the park's sky).
// lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): THE PARK's disc + THE CLOUD are drawn by sets_park on cloudAt / sunAt
// (low over the hill saddle behind everyone at PK_DISC_EL; the cloud drifts over it 171-191 and back off 662-680).
// LEAD PLACEHOLDER: agent a TUNES every look (faces bright, never murky):
//   "golden"  THE PARK at golden hour (frame 0 = THE LOOP; shot 1 to 178; shot 3 from 682; shot 4): the LOW warm sun behind everyone
//             (PK_SUN_*: warm rims, LONG shadows across the lawn toward the lens), BLUE SHADE, warm haze + motes, THE SUN DISC low over the
//             hills. Faces read (warm bounce).
//   "shade"   THE SPY SHADE (178-196 -> 664-682): the cloud over the sun: a soft cool-blue overcast key from the sky (PK_SHADE_*), the
//             shadows soft + short, a cool lilac-blue fill, the sky's gold band dimmed to a pale peach glow round the cloud's rim; faces BRIGHT
//             and readable (a sneaky "secret agent" mood, never murky, never grey-dead).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PK_SUN_BEARING, PK_SUN_EL, PK_DISC_EL, PK_SHADE_BEARING, PK_SHADE_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_park draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// golden: a hot gold horizon (the sun's band) -> warm peach -> rosy lilac -> a clear warm-blue top
const goldSky = { c: ["#ffb052", "#ffc47a", "#ffbca0", "#a8b4f0", "#5e88e4"], e: [0, 3.2, 9, 22, 50] };
// shade: the sun behind the cloud: a pale peach horizon glow -> soft lilac -> a cool clear blue (never grey, never murky)
const shadeSky = { c: ["#f4c8a8", "#e0c4d0", "#b4b8e8", "#7e9ae0", "#5a7ad0"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "shade";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (behind everyone). */
export const SUN_BEARING: Record<SunKey, number> = { sun: PK_SUN_BEARING, shade: PK_SHADE_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: PK_SUN_EL, shade: PK_SHADE_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", shade: "shade" };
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
const SUN = sunOf(1, "sun"), SHADE = sunOf(1, "shade");
// THE PARK at golden hour: a warm low back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#6a7a4a", hemiI: 0.9,
  fog: "#f4c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE SPY SHADE: the sun behind the cloud: a soft high cool key (short soft shadows), a bright cool sky fill, faces still bright
const shade = mk(golden, { ...SHADE, lit: [1.12, 1.12, 1.26], shade: [0.62, 0.68, 0.98], lift: [0.1, 0.11, 0.16], sunCol: "#dce6ff", sunI: 1.5, sky: "#a8b8f0", ground: "#5a6a6a",
  hemiI: 1.35, fog: "#c8c8e8", charTint: [0.99, 0.99, 1.02], sideTint: [0.92, 0.95, 1.08] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE PARK's sun disc is drawn by sets_park (it follows cloudAt / sunAt exactly), so world's sprite stays OFF in every look. discAz /
 *  discEl are kept for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, PK_SUN_BEARING), discEl: PK_DISC_EL };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 40, 260, [0.14, 0.1, 0.06], D_SUN, 6),
  shade: L(shade, shadeSky, 1.04, 30, 220, [0.08, 0.09, 0.12], D_SUN, 6),
};
