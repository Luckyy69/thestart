// "Gut Texts" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "back" (BACKSTAGE at golden hour: the low sun pours in through the half-
// open DOCK DOOR from screen-left, long shadows to screen-right, BLUE shade, dusty golden haze, warm stage light leaking through the
// curtain gap) -> "gut" (GUT TOWN: the warm SUN LAMP low on the skyline screen-right/behind, long shadows toward camera-left, blue
// shade, a peachy haze) -> HARD CUT "hq" (Brain HQ: dim warm practicals, the monitor's cool spill) -> HARD CUT "back" -> "gut" ->
// HARD CUT "meme" (THE PEAK: backstage re-lit QUEASY: a harsh pale-green top spot, magenta-violet shade) -> HARD CUT "gut" ->
// **THE TURN (446-458, still camera) "night": the stomach switches the SUN LAMP OFF: a DARK, COOL navy town, lit by the cyan nerve
// network glowing up in its streets** -> NERVE WIPE "nerve" (the second brain: a glowing blue nerve city at night, cool haze) ->
// HARD CUT "back" (golden again: BEAN walks out into the warm spotlight).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   back  : back = meme (shots 1, 4, 7, 11; SUN_FROM 4:1, 7:1, 11:1). Low (10 deg) through the dock door, screen-left.
//   hq    : hq (shot 3). The "sun" = the warm sconces from screen-left front.
//   gut   : gut = night (shots 2, 5, 6, 8; SUN_FROM 5:2, 6:2, 8:2). Low (10 deg) from the SUN LAMP's bearing (screen-right, behind).
//   nerve : nerve (shots 9, 10; SUN_FROM 10:9). A cool high "moon" from behind-left (the glow does the work).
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

// ---- skies (on-screen colours, elevation stops in degrees; interiors: only seen through doors / gaps) ----
const backSky = { c: ["#ffd49a", "#ffc48a", "#f4b8a0", "#9ec0e8", "#5a8ad8"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#d8ff9a", "#a8e07a", "#c86ad8", "#7a3ab8", "#2a1a58"], e: [0, 3, 9, 22, 50] };
const hqSky = { c: ["#ffd8a8", "#f0c0a0", "#d0a8b8", "#8a88b8", "#4a4a80"], e: [0, 3, 9, 22, 50] };
const gutSky = { c: ["#ffd8a0", "#ffc0a0", "#ffa8b0", "#d898c0", "#9a88c8"], e: [0, 3, 9, 22, 50] };
const nightSky = { c: ["#24406e", "#1a2e5c", "#122048", "#0b1634", "#060b1e"], e: [0, 3, 9, 22, 50] };
const nerveSky = { c: ["#1a4a7a", "#14306a", "#10204e", "#0a1638", "#060a20"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "back" | "hq" | "gut" | "nerve";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { back: 159, hq: 150, gut: 292, nerve: 250 };
export const SUN_EL: Record<SunKey, number> = { back: 10, hq: 30, gut: 10, nerve: 35 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { back: "back", meme: "back", hq: "hq", gut: "gut", night: "gut", nerve: "nerve" };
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
/** solved from the OWNER shot of each group (SUN_FROM: 4, 7, 11 use shot 1's sun; 5, 6, 8 use 2's; 10 uses 9's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_BACK = sunOf(1, "back"), SUN_HQ = sunOf(3, "hq"), SUN_GUT = sunOf(2, "gut"), SUN_NERVE = sunOf(9, "nerve");
// backstage at golden hour: a low warm sun through the dock door, BLUE shade
const back = mk(gold, { ...SUN_BACK, lit: [1.95, 1.55, 1.08], shade: [0.22, 0.28, 0.52], lift: [0.04, 0.045, 0.08], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.88], sideTint: [0.8, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffd49a", sunI: 4.4, sky: "#c8d8f0", ground: "#5a4a44", hemiI: 0.7,
  fog: "#d8b8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: backstage re-lit queasy: a harsh pale-green key, magenta / violet shade
const meme = mk(back, { lit: [1.7, 2.3, 1.2], shade: [0.42, 0.14, 0.5], lift: [0.04, 0.03, 0.06], term: 0.05,
  charTint: [0.98, 1.06, 0.9], sideTint: [1.1, 0.7, 1.2], charShade: 0.7, sunCol: "#e0ffb0", sunI: 6.0, sky: "#c89ad8", ground: "#3a1a4a", hemiI: 0.5, fog: "#a87ac8" });
// Brain HQ: dim warm practicals, a cool monitor spill
const hq = mk(gold, { ...SUN_HQ, lit: [1.6, 1.3, 0.95], shade: [0.2, 0.2, 0.42], lift: [0.04, 0.035, 0.06], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.96, 0.9], sideTint: [0.82, 0.88, 1.06], charShade: 0.86, charGrad: 0.06, sunCol: "#ffcf8a", sunI: 3.4, sky: "#d8c8e8", ground: "#5a4a4a", hemiI: 0.8,
  fog: "#5a4a5a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// gut town: the warm sun lamp low on the skyline, long shadows, blue shade, peach haze
const gut = mk(gold, { ...SUN_GUT, lit: [1.95, 1.5, 1.1], shade: [0.26, 0.28, 0.56], lift: [0.045, 0.045, 0.08], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.9], sideTint: [0.82, 0.88, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffcf8a", sunI: 4.4, sky: "#f0c8d8", ground: "#8a5a5a", hemiI: 0.75,
  fog: "#f0c8b8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN: the lamp off: a dark, cool navy town (the network glow + the manhole light it)
const night = mk(gut, { lit: [0.3, 0.44, 0.8], shade: [0.045, 0.07, 0.2], lift: [0.01, 0.016, 0.05], term: 0.08,
  charTint: [0.86, 0.95, 1.1], sideTint: [0.68, 0.86, 1.22], charShade: 0.74, sunCol: "#6ab0f0", sunI: 0.9, sky: "#2a4a8a", ground: "#0a1228", hemiI: 0.45, fog: "#101a38" });
// the second brain: a dark cool city lit by its own glow
const nerve = mk(gold, { ...SUN_NERVE, lit: [0.7, 1.0, 1.45], shade: [0.05, 0.08, 0.25], lift: [0.015, 0.025, 0.07], term: 0.07, lambert: 0.3, sideK: 0.86,
  charTint: [0.9, 0.98, 1.08], sideTint: [0.72, 0.86, 1.2], charShade: 0.8, charGrad: 0.06, sunCol: "#8ad8ff", sunI: 2.0, sky: "#2a4a8a", ground: "#0a1430", hemiI: 0.7,
  fog: "#0e1a3a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  back: L(back, backSky, 1.06, 14, 80, [0.035, 0.03, 0.022]),
  meme: L(meme, memeSky, 1.24, 14, 80, [0.03, 0.045, 0.03]),
  hq: L(hq, hqSky, 1.04, 12, 60, [0.03, 0.025, 0.02]),
  gut: L(gut, gutSky, 1.06, 18, 90, [0.04, 0.028, 0.025]),
  night: L(night, nightSky, 1.06, 18, 90, [0.006, 0.012, 0.032], false, 8, 0.86),
  nerve: L(nerve, nerveSky, 1.08, 14, 70, [0.008, 0.018, 0.045], false, 8, 0.95),
};
