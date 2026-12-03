// "Shower Star" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; re-pointed from hangry). The colour arc: "bath" the steamy BATHROOM in the late afternoon (a LOW WARM SUNBEAM
// through the frosted window raking across the alcove from screen-left, BLUE TILE SHADE, warm steam haze) -> "rich" ("deep and
// rich" 356-368: the same room swelling GOLDEN, honey bounce) -> HARD CUT "hall" (the dry hallway: flat, cool, a bit drab: no
// sunbeam, no steam: the contrast is the joke) -> HARD CUT "diva" (THE PEAK: the shower as a STAGE: a hot white-gold spotlight
// from above, magenta / violet shade, gleaming tiles) -> THE TURN (484, under the CURTAIN WIPE) "studio": the MOODY STUDIO at
// night: cool deep blue everywhere, warm amber pools (the floor lamp, the VU meters, the desk LEDs) -> "booth" (734-748: the
// wiped booth window spills warm shower-gold light into the studio).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   bath   : bath = rich = diva (shots 1-4, 6; SUN_FROM 2:1, 3:1, 4:1, 6:1). Low (12 deg) through the window, from screen-LEFT.
//   hall   : hall (shot 5). A flat high-ish window light from screen-right.
//   studio : studio = booth (shots 7, 8; SUN_FROM 8:7). The "sun" = the warm floor lamp, low from screen-left.
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain; the card tint is luminance-normalised, so THIS is what darkens
   *  the cast): 1.03 by default */
  cardGain: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; interiors: only seen through windows) ----
const bathSky = { c: ["#ffd8a0", "#ffc890", "#f2b8a0", "#a8c0e0", "#6a90d0"], e: [0, 3, 9, 22, 50] };
const hallSky = { c: ["#dce4ec", "#cad6e4", "#b4c4dc", "#94acd0", "#7a98c8"], e: [0, 3, 9, 22, 50] };
const divaSky = { c: ["#fff27a", "#ffb84a", "#ff6aa8", "#7a3ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const studioSky = { c: ["#3a3a6a", "#2a2c5a", "#1e2248", "#141834", "#0c1024"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "bath" | "hall" | "studio";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { bath: 160, hall: 20, studio: 200 };
export const SUN_EL: Record<SunKey, number> = { bath: 20, hall: 35, studio: 25 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { bath: "bath", rich: "bath", diva: "bath", hall: "hall", studio: "studio", booth: "studio" };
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
/** solved from the OWNER shot of each group (SUN_FROM: 2, 3, 4, 6 use shot 1's sun; 8 uses 7's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_BATH = sunOf(1, "bath"), SUN_HALL = sunOf(5, "hall"), SUN_STUDIO = sunOf(7, "studio");
// the steamy bathroom: a low warm sunbeam from the window, BLUE tile shade
const bath = mk(gold, { ...SUN_BATH, lit: [1.9, 1.5, 1.05], shade: [0.24, 0.34, 0.6], lift: [0.04, 0.05, 0.09], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.88], sideTint: [0.8, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffd8a0", sunI: 4.6, sky: "#cfe4f4", ground: "#6a7a8a", hemiI: 0.7,
  fog: "#d8d0d8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// "deep and rich": the same room swelling golden
const rich = mk(bath, { lit: [2.15, 1.55, 0.85], shade: [0.3, 0.28, 0.5], lift: [0.06, 0.045, 0.05], charTint: [1.06, 0.95, 0.8], sideTint: [0.92, 0.88, 1.0], sunCol: "#ffc870", sunI: 5.4, fog: "#e8c8a0" });
// the dry hallway: flat cool daylight, grey-blue shade, no drama
const hall = mk(gold, { ...SUN_HALL, lit: [1.35, 1.35, 1.38], shade: [0.42, 0.46, 0.6], lift: [0.06, 0.065, 0.08], term: 0.12, lambert: 0.35, sideK: 0.9,
  charTint: [0.98, 0.98, 1.0], sideTint: [0.9, 0.94, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#f4f6ff", sunI: 2.6, sky: "#dfe8f4", ground: "#8a8478", hemiI: 0.9,
  fog: "#c8ccd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: the shower as a stage: hot white-gold spotlight key, magenta / violet shade
const diva = mk(bath, { lit: [2.5, 1.9, 1.3], shade: [0.42, 0.12, 0.5], lift: [0.04, 0.008, 0.06], term: 0.05,
  charTint: [1.08, 1.0, 0.9], sideTint: [1.1, 0.6, 1.2], charShade: 0.66, sunCol: "#fff4c0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.45, fog: "#5a3a8a" });
// THE TURN: the moody studio at night: deep blue, warm amber pools (the "sun" = the floor lamp)
const studio = mk(gold, { ...SUN_STUDIO, lit: [1.6, 1.1, 0.7], shade: [0.085, 0.115, 0.36], lift: [0.014, 0.024, 0.075], term: 0.07, lambert: 0.3, sideK: 0.86,
  charTint: [0.98, 0.94, 0.94], sideTint: [0.66, 0.8, 1.16], charShade: 0.8, charGrad: 0.06, sunCol: "#ffb860", sunI: 3.8, sky: "#3a4a90", ground: "#141830", hemiI: 0.7,
  fog: "#1e2a5a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// "shower": the wiped booth window spills warm shower-gold light into the studio
// (QA-B B#20) no global boost (it lit the whole wall a flat beige): the warmth comes from the window spill (sets_studio + lightfx)
const booth = mk(studio, { lit: [1.7, 1.2, 0.8], shade: [0.1, 0.12, 0.34], lift: [0.02, 0.026, 0.07], charTint: [1.04, 0.98, 0.92], sunCol: "#ffc878", sunI: 3.9 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the STEAM is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  bath: L(bath, bathSky, 1.06, 12, 60, [0.035, 0.03, 0.022]),
  rich: L(rich, bathSky, 1.1, 12, 60, [0.05, 0.035, 0.015]),
  hall: L(hall, hallSky, 0.96, 14, 70, [0.02, 0.02, 0.022]),
  diva: L(diva, divaSky, 1.26, 12, 60, [0.04, 0.015, 0.045]),
  studio: L(studio, studioSky, 1.04, 14, 70, [0.012, 0.014, 0.03]),
  booth: L(booth, studioSky, 1.06, 14, 70, [0.03, 0.022, 0.018], false, 8, 1.03),
};
