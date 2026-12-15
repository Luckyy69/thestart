// "Stomach Eats Itself" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light
// CHANGES when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 5 uses shot 1's view; 3 + 4
// use shot 2's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from rightear's golden / club rigs): tune all three to RULE 3):
//   "golden"   THE PICNIC (1, 5 = THE LOOP): the LOW golden-hour sun (PARK_SUN_BEARING 282, el 6: from the back-right = warm rims on BEAN's
//              screen-right edge + side light): LONG shadows across the grass, BLUE SHADE, warm haze + motes; THE SUN DISC visible (world
//              sunDisc ON; framed in C5follow by the cam pass); his face warm + clean; the sky-blue hoodie + the burger stay distinct.
//   "factory"  THE STOMACH (2-3, and 4 after 548): a warm WHITE key from THE BIG CEILING LAMP (STOMACH_KEY_BEARING / EL: high, from the
//              front) + the acid's LIME up-glow (lightfx) + soft pink bounce off the walls; mauve-violet shade; faces + the labels clean +
//              readable (cardGain); never murky.
//   "warning"  THE TURN (332-340 on; shot 4 to 540; again from 577): THE LAMP is AMBER: an orange-amber key, deeper plum shade, the lime glow
//              keeps the pool alive; the tiles + "SLIME SHIELD" / "EVERY 3–5 DAYS" + faces still readable; never a strobe, never murky.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PARK_SUN_BEARING, PARK_SUN_EL, STOMACH_KEY_BEARING, STOMACH_KEY_EL } from "./story";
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
const goldenSky = { c: ["#ffc890", "#ffb27e", "#f6a090", "#c99cc8", "#7e96dc"], e: [0, 3.5, 10, 24, 55] };   // peach horizon -> lilac -> evening blue
const roomSky = { c: ["#f0a0b4", "#f0a0b4", "#e890a8", "#d880a0", "#c87098"], e: [0, 3.5, 10, 24, 55] };   // never seen (a closed room)

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "stomach";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { park: PARK_SUN_BEARING, stomach: STOMACH_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { park: PARK_SUN_EL, stomach: STOMACH_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "park", factory: "stomach", warning: "stomach" };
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
// Both picnic shots freeze their sun from SHOT 1's mean view (story SUN_FROM 5 -> 1); the stomach shots from SHOT 2's (3, 4 -> 2): one az = one
// WORLD bearing per place (no swing at the cuts / the loop). The factory -> warning ramps only change colour + strength.
const SUN_PK = sunOf(1, "park"), SUN_SM = sunOf(2, "stomach");
// THE PICNIC at golden hour: a warm low side / back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN_PK, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a3a", hemiI: 0.8,
  fog: "#ecbcb4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE STOMACH: a warm white lamp key from above-front, pink bounce, mauve shade (the acid's lime up-glow is lightfx's)
const factory = mk(golden, { ...SUN_SM, lit: [1.75, 1.55, 1.4], shade: [0.46, 0.36, 0.52], lift: [0.07, 0.05, 0.07], sunCol: "#fff0dc", sunI: 2.6, sky: "#ffc8d8", ground: "#8a5468",
  hemiI: 1.0, fog: "#d890a8", charTint: [1.0, 0.97, 0.98], sideTint: [0.95, 0.9, 1.04] });
// THE TURN: THE LAMP goes AMBER: an orange key, deeper plum shade (faces + labels still readable)
const warning = mk(factory, { lit: [1.95, 1.3, 0.85], shade: [0.42, 0.26, 0.42], lift: [0.07, 0.04, 0.05], sunCol: "#ffaa4a", sunI: 2.5, sky: "#ff9a7a", ground: "#6a3448",
  hemiI: 0.9, fog: "#b86a6a", charTint: [1.0, 0.95, 0.9], sideTint: [0.98, 0.88, 0.95] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON at the picnic (THE SUN DISC must be in frame at least once: C5follow), OFF in THE STOMACH (its visible source is THE LAMP).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 30, 600, [0.14, 0.1, 0.06], true, 6),
  factory: L(factory, roomSky, 1.08, 30, 200, [0.12, 0.08, 0.09], false, 8),
  warning: L(warning, roomSky, 1.08, 30, 200, [0.13, 0.07, 0.06], false, 8),
};
