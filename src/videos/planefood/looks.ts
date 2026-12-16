// "Planefood" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 3 + 5 use shot 1's view, 4 uses
// shot 2's). Every key is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (only the WINDOWS show the sky; both places are closed).
// lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISCS: the windows paint their OWN sun disc (sets_cabin discAt), so world's sprites stay 0.
// LEAD PLACEHOLDER (the brainwash dusk / bath rigs re-pointed): agent a TUNES every look (faces bright, never murky):
//   "golden"  THE CABIN at golden hour above the clouds (frame 0 = THE LOOP): the LOW warm sun through the oval window beside BEAN (CB_SUN_*:
//             warm rims + long golden window patches across him, the seat backs + the tray toward the lens), BLUE SHADE in the cabin, warm haze
//             + motes, THE SUN DISC low IN the window. His face reads.
//   "club"    THE FLAVOUR CLUB (102-232): the same golden light pouring through THE GIANT WINDOW over the macro tray (TT_KEY_*: warm back /
//             side light, long soft shadows of the blobs toward the lens, cool lilac shade), soft golden haze.
//   "shade"   THE CABIN after THE TURN (370-384 ramp; 584-792): BEAN pulled the shade halfway down: a cosy SUNSET amber (CB_SET_*: lower,
//             warmer, swung by the bank), a narrower warm band across him from the lower half of the window, the engine's warm glow in the
//             window, deeper blue shade; then THE LOOP ramp back to "golden" 792-816. Readable, never murky.
//   "rings"   THE FLAVOUR CLUB under the noise (446-584): warmer amber, the giant window's engine glowing, a soft pulsing warmth (lightfx), the
//             savory power-up glow. Never dark.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, CB_SUN_BEARING, CB_SET_BEARING, CB_SET_EL, TT_KEY_BEARING, TT_KEY_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** THE SUN DISC alpha 0..1 + its camera-relative direction (deg) */
  sunDisc: number; discAz: number; discEl: number;
  /** THE MOON DISC alpha 0..1 + its camera-relative direction (deg) */
  moonDisc: number; moonAz: number; moonEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; only the windows show them) ----
const goldSky = { c: ["#ffb060", "#ffc880", "#f8b8a0", "#b8a8d8", "#7a8ad0"], e: [0, 3.5, 10, 24, 55] };
const setSky = { c: ["#ff8a4a", "#ffa868", "#f09898", "#9a88c8", "#5a6ab8"], e: [0, 3.5, 10, 24, 55] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "set" | "tray";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. The
 *  golden sun LIGHTS the cabin from EL_SUN_LIGHT (the painted disc stays LOW in the window: at 6 deg the light would fly over the seat). */
const EL_SUN_LIGHT = 28;
/** (agent a) THE FLAVOUR CLUB's key comes from BEHIND the blobs (the giant window's side, back-right, toward -z): warm rims + long soft
 *  blob shadows toward the lens. (story TT_KEY_BEARING 70 points +z = from behind the CAMERA: kept as the fallback; the seat back + giant
 *  wall cast no sun shadows, so the back light reaches the tray.) */
const TT_BACK_BEARING = 292;
void TT_KEY_BEARING;
export const SUN_BEARING: Record<SunKey, number> = { sun: CB_SUN_BEARING, set: CB_SET_BEARING, tray: TT_BACK_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: EL_SUN_LIGHT, set: CB_SET_EL + 16, tray: TT_KEY_EL - 8 };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", shade: "set", club: "tray", rings: "tray" };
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
// Every cabin shot freezes its key from SHOT 1's mean view (story SUN_FROM 3, 5 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), SET = sunOf(1, "set"), TTK = sunOf(2, "tray");
// THE CABIN at golden hour: a warm low sun back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.6, 1.05], shade: [0.62, 0.64, 0.84], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE CABIN after the shade: sunset amber, lower + warmer, deeper blue shade (readable)
const shade = mk(golden, { ...SET, lit: [2.0, 1.42, 0.9], shade: [0.74, 0.6, 0.58], lift: [0.12, 0.075, 0.05], sunCol: "#ff9a58", sunI: 3.0, sky: "#8a90d0", ground: "#5a4a4a",
  hemiI: 0.9, fog: "#e8a888", charTint: [1.0, 0.95, 0.92], sideTint: [0.86, 0.9, 1.1] });
// THE FLAVOUR CLUB: the golden window light over the giant tray
const club = mk(golden, { ...TTK, lit: [1.85, 1.55, 1.18], shade: [0.64, 0.6, 0.82], lift: [0.11, 0.08, 0.1], sunCol: "#ffc080", sunI: 3.0, sky: "#b8c0f0", ground: "#7a6a5a",
  hemiI: 1.0, fog: "#f4d0b0" });
// THE FLAVOUR CLUB under the noise: warmer amber (the engine glow)
const rings = mk(club, { lit: [2.0, 1.45, 0.98], shade: [0.66, 0.54, 0.7], sunCol: "#ffa060", sunI: 3.1, fog: "#f0b890" });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** the discs per look (world's sprites stay 0: the windows paint their own disc) */
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_NONE, 6),
  shade: L(shade, setSky, 1.1, 30, 200, [0.16, 0.09, 0.05], D_NONE, 6),
  club: L(club, goldSky, 1.1, 30, 200, [0.14, 0.11, 0.07], D_NONE, 8),
  rings: L(rings, setSky, 1.1, 30, 200, [0.16, 0.1, 0.05], D_NONE, 8),
};
