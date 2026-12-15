// "Ears" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES when the
// story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 =
// behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 1's view). Every key is
// PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view (azFor).
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (the bathroom + the clinic are closed rooms: their sky shows only through
// the windows, which sets paint themselves; THE PORCH shows the real sky). lit / shade / lift = linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
// THE DISCS (world.ts): sunDisc = 0..1 alpha of world's far SUN sprite. The bathroom window paints its OWN disc (sets_bath), so the bathroom
// looks keep it 0; THE PORCH uses world's sprite (porchDay high, sunset low over the far hills; LOOK_RAMPS 398-424 move it = THE YEARS FLY BY).
//
// The colour arc (agent a pass; rebuild freely, keep the arc):
//   "golden"    THE BATHROOM at golden hour (frame 0 = THE LOOP): a LOW warm sun through the little window (BA_SUN_BEARING: from the back,
//               screen-right) = warm rims + long golden window patches across the tiles + the vanity toward the lens, BLUE SHADE, warm haze +
//               motes, THE SUN DISC low IN the window (sets). Never murky: BEAN's face + the reflection's face read.
//   "clinicDim" THE CLINIC before the click (216-226): a cosy cool-blue evening room, readable (never black), the window a deep dusk blue.
//   "clinic"    THE CLINIC after THE LAMP CLICKS ON (226-232 ramp): the exam lamp the warm key from screen-left / high (CL_LAMP_BEARING / EL),
//               warm bounce on faces, soft teal shade.
//   "porchDay"  THE PORCH (388-398): a bright warm late afternoon, the sun disc HIGH over the house corner (PO_SUN_BEARING / EL_DAY).
//   "sunset"    THE PORCH after THE YEARS FLY BY (398-424 ramp; 424-704): the sun disc LOW over the far hills, long warm light, pink-orange
//               sky, blue-violet shade.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, BA_SUN_BEARING, CL_LAMP_BEARING, CL_LAMP_EL, PO_SUN_BEARING, PO_SUN_EL_DAY, PO_SUN_EL_SET } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** THE SUN DISC alpha 0..1 + its camera-relative direction (deg) */
  sunDisc: number; discAz: number; discEl: number;
  /** THE MOON DISC alpha 0..1 + its camera-relative direction (deg): unused (0) in this short */
  moonDisc: number; moonAz: number; moonEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldSky = { c: ["#ffb060", "#ffc880", "#f8b8a0", "#b8a8d8", "#7a8ad0"], e: [0, 3.5, 10, 24, 55] };
const dimSky = { c: ["#6a6ab8", "#4a5aa8", "#3a4a98", "#2e3c84", "#243070"], e: [0, 3.5, 10, 24, 55] };
const daySky = { c: ["#d8ecff", "#b8dcff", "#9ac8f4", "#7ab4ec", "#5a98e0"], e: [0, 4, 12, 28, 60] };
const setSky = { c: ["#ffb050", "#ff9a6a", "#f08a9a", "#a888c8", "#5a68b0"], e: [0, 3, 9, 22, 55] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "bath" | "lamp" | "day" | "set";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x.
 *  (placeholder) the bathroom's sun LIGHTS the room from 30 deg (the painted disc stays low in the pane), like brainfuel's living room. */
const EL_BATH_LIGHT = 30;
export const SUN_BEARING: Record<SunKey, number> = { bath: BA_SUN_BEARING, lamp: CL_LAMP_BEARING, day: PO_SUN_BEARING, set: PO_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { bath: EL_BATH_LIGHT, lamp: CL_LAMP_EL, day: PO_SUN_EL_DAY, set: PO_SUN_EL_SET };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "bath", clinicDim: "lamp", clinic: "lamp", porchDay: "day", sunset: "set" };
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
const BATHK = sunOf(1, "bath"), LAMPK = sunOf(2, "lamp"), DAYK = sunOf(3, "day"), SETK = sunOf(3, "set");
const golden = mk(goldP, { ...BATHK, lit: [2.1, 1.6, 1.05], shade: [0.64, 0.54, 0.64], lift: [0.1, 0.065, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const clinicDim = mk(golden, { ...LAMPK, lit: [1.2, 1.3, 1.6], shade: [0.5, 0.52, 0.72], lift: [0.08, 0.08, 0.12], sunCol: "#a8c0ff", sunI: 1.6, sky: "#8a98e0", ground: "#3a3a5a",
  hemiI: 1.0, fog: "#4a5a8a", charTint: [0.96, 0.98, 1.04], sideTint: [0.9, 0.94, 1.1] });
const clinic = mk(clinicDim, { lit: [1.9, 1.6, 1.25], shade: [0.6, 0.6, 0.66], lift: [0.1, 0.09, 0.09], sunCol: "#ffe0b0", sunI: 2.8, sky: "#c8e0e8", ground: "#5a5a6a",
  hemiI: 1.0, fog: "#c8d8d8", charTint: [1.0, 0.98, 0.96], sideTint: [0.92, 0.96, 1.04] });
const porchDay = mk(goldP, { ...DAYK, lit: [1.95, 1.75, 1.4], shade: [0.5, 0.5, 0.64], lift: [0.07, 0.06, 0.09], term: 0.08, lambert: 0.32, sideK: 0.8,
  charTint: [1.0, 0.99, 0.97], sideTint: [0.9, 0.94, 1.06], charShade: 0.92, charGrad: 0.05, sunCol: "#fff0c8", sunI: 3.2, sky: "#a8c8f0", ground: "#6a7a4a", hemiI: 0.95,
  fog: "#c8dcf0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const sunset = mk(porchDay, { ...SETK, lit: [2.1, 1.5, 1.0], shade: [0.58, 0.48, 0.66], lift: [0.1, 0.06, 0.08], sunCol: "#ffa060", sunI: 3.2, sky: "#b8a0d8", ground: "#6a4a4a",
  hemiI: 0.85, fog: "#f0b090", charTint: [1.0, 0.96, 0.94], sideTint: [0.88, 0.9, 1.08] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
/** the porch's sprite sun: placed IN the sky slot beyond the house corner (screen-right), never in the watermark corner. It is pinned to its
 *  own WORLD bearing (DISC_BEARING: just right of the house corner + the eave's end as seen from C3porch) and sinks straight down that
 *  column from DISC_EL_DAY (high afternoon, under the eave line) to DISC_EL_SET (resting on the far hills) through THE YEARS FLY BY. The key
 *  light keeps PO_SUN_BEARING (the house's long shade over the deck). (cam pass: if C3porch / C3meme move, re-aim DISC_BEARING.) */
export const DISC_BEARING = 276.5, DISC_EL_DAY = 11, DISC_EL_SET = 2.4;
const DISC_AZ = azFor(3, DISC_BEARING);
const D_DAY: Discs = { sunDisc: 1, discAz: DISC_AZ, discEl: DISC_EL_DAY, moonDisc: 0, moonAz: 0, moonEl: 0 };
const D_SET: Discs = { sunDisc: 1, discAz: DISC_AZ, discEl: DISC_EL_SET, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_NONE, 6),
  clinicDim: L(clinicDim, dimSky, 1.04, 30, 200, [0.08, 0.1, 0.14], D_NONE, 6),
  clinic: L(clinic, dimSky, 1.08, 30, 200, [0.14, 0.11, 0.08], D_NONE, 6),
  porchDay: L(porchDay, daySky, 1.1, 40, 400, [0.12, 0.11, 0.08], D_DAY, 8),
  sunset: L(sunset, setSky, 1.12, 40, 400, [0.16, 0.1, 0.07], D_SET, 8),
};
