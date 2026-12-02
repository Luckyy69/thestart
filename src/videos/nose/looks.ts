// "Invisible Nose" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the
// light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun
// between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the
// owner shot's mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg,
// ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; copied from blush and re-pointed). The colour arc: "park" the golden late-afternoon PARK (a honey low sun
// raking ACROSS the path from screen-left, long tree + lamppost shadows, blue shade, warm haze over the pond) -> "hq" Brain
// HQ's dim cosy EDITING SUITE (warm practical lamps, the screens' cool glow) -> "alert" (306-316: the noses pop back: a pink
// NOSE-ALERT wash, faces readable) -> HARD CUT "peak" (the pop-art meme: hot pink-orange key, magenta-navy shade) -> "hq" ->
// THE TURN (416, under BLINK 2) "dawn": the BATHROOM at blue dawn (cool blue everywhere, ONE warm low lamp: a different world
// at once) -> "night" HQ on the night shift (blue monitor glow, one warm desk lamp on the splicer) -> "dusk" the PARK at blue
// dusk (a last warm low sun streak, the street lamps lit warm).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   park : park = peak (shots 1, 2, 4; SUN_FROM 2:1, 4:1). Low (9 deg) from screen-left, a little behind the POV's left.
//   hq   : hq = alert = night (shots 3, 5, 7; SUN_FROM 5:3, 7:3). Interior: the sets' own rig (sets_hq) does the work; the
//          sun (22 deg, from the room's left: bearing 150) comes in through the high LEFT-wall window and lays a honey patch
//          + dusty beams across the floor and the padded wall left of the screens (hq; dimmer in the alert; none at night).
//   bath : dawn (shot 6). Behind-right (bearing 300, 25 deg): through the frosted window upper-left it lands on the left wall +
//          the shower curtain (a cool shaft that never crosses BEAN's face); the sets' rig is cool, with ONE warm lamp.
//   dusk : dusk (shot 8). Very low (3 deg), warm, from screen-left-behind (the last streak).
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

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldSky = { c: ["#ffd08a", "#ffbc80", "#f2b0a0", "#9ab4e0", "#5a86d0"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#ffb070", "#e88a7a", "#8a7ab8", "#3a4a90", "#1a2460"], e: [0, 2, 7, 18, 45] };
const dawnSky = { c: ["#ffc8a0", "#c8b0d0", "#8aa0d8", "#4a6ab8", "#22346a"], e: [0, 2, 7, 18, 45] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const headSky = { c: ["#6a3a2a", "#5a2e30", "#46243a", "#2e1a34", "#1a1024"], e: [0, 4, 12, 26, 55] };
const nightSky = { c: ["#2a3a5a", "#22304e", "#1a2442", "#141a34", "#0c1024"], e: [0, 4, 12, 26, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "hq" | "bath" | "dusk";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { park: 200, hq: 150, bath: 300, dusk: 215 };
export const SUN_EL: Record<SunKey, number> = { park: 9, hq: 22, bath: 25, dusk: 3 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { park: "park", peak: "park", hq: "hq", alert: "hq", night: "hq", dawn: "bath", dusk: "dusk" };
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
/** solved from the OWNER shot of each group (SUN_FROM: shots 2 + 4 use shot 1's sun, 5 + 7 use shot 3's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_PARK = sunOf(1, "park"), SUN_HQ = sunOf(3, "hq"), SUN_BATH = sunOf(6, "bath"), SUN_DUSK = sunOf(8, "dusk");
// the golden park: a honey low sun across the path, BLUE shade
const park = mk(gold, { ...SUN_PARK, lit: [1.95, 1.5, 1.0], shade: [0.24, 0.31, 0.64], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#5a6a4a", hemiI: 0.55,
  fog: "#a8b4dc", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// Brain HQ: the dim warm editing suite
const hq = mk(gold, { ...SUN_HQ, lit: [1.8, 1.5, 1.15], shade: [0.26, 0.24, 0.46], lift: [0.04, 0.035, 0.065], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.02, 0.97, 0.9], sideTint: [0.84, 0.86, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffe0b0", sunI: 3.4, sky: "#e8c8b8", ground: "#3a2a34", hemiI: 0.7,
  fog: "#3a2a3a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// NOSE ALERT: a pink wash, plum shade, faces readable
const alert = mk(hq, { lit: [2.1, 1.3, 1.25], shade: [0.34, 0.14, 0.32], lift: [0.06, 0.02, 0.04], charTint: [1.08, 0.92, 0.92], sideTint: [1.1, 0.7, 0.92], charShade: 0.82,
  sunCol: "#ffa0b0", sky: "#ff9ab0", ground: "#3a0a28", fog: "#3a0a2a" });
// THE PEAK: hot pop-art key, magenta-navy shade (the park sun)
const peak = mk(park, { lit: [2.5, 1.8, 1.2], shade: [0.46, 0.12, 0.54], lift: [0.03, 0.005, 0.05], term: 0.05,   // (QA B#15) deeper blacks: hot, not milky
  charTint: [1.08, 1.0, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.42, fog: "#4a3a8a" });
// THE TURN: the bathroom at blue dawn: cool blue everywhere, one warm low lamp (sets' own rig), a cool backlight through the window
const dawn = mk(gold, { ...SUN_BATH, lit: [1.5, 1.45, 1.6], shade: [0.16, 0.24, 0.58], lift: [0.025, 0.04, 0.1], term: 0.06, lambert: 0.3, sideK: 0.86,
  charTint: [0.92, 0.97, 1.08], sideTint: [0.74, 0.86, 1.16], charShade: 0.84, charGrad: 0.06, sunCol: "#c8d8ff", sunI: 3.2, sky: "#8aa8e8", ground: "#2a3048", hemiI: 0.75,
  fog: "#4a5a90", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// HQ on the night shift: blue monitor glow, one warm desk lamp (sets' own rig)
const night = mk(hq, { lit: [1.45, 1.5, 1.75], shade: [0.14, 0.2, 0.46], lift: [0.02, 0.035, 0.09], charTint: [0.94, 0.97, 1.08], sideTint: [0.76, 0.86, 1.16], charShade: 0.84,
  sunCol: "#b8ccff", sunI: 3.0, sky: "#7a90c8", ground: "#1a2034", fog: "#1a2240" });
// the park at blue dusk: a last warm streak, the street lamps on
const dusk = mk(gold, { ...SUN_DUSK, lit: [1.9, 1.35, 0.95], shade: [0.16, 0.24, 0.6], lift: [0.025, 0.04, 0.1], term: 0.06, lambert: 0.3, sideK: 0.86,
  charTint: [0.92, 0.96, 1.06], sideTint: [0.74, 0.86, 1.16], charShade: 0.84, charGrad: 0.06, sunCol: "#ffb878", sunI: 4.4, sky: "#7a9ae0", ground: "#2a3048", hemiI: 0.7,
  fog: "#4a5a90", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender distance haze that only starts past each set's depth, so faces + text stay clean.
export const LOOKS: Record<Look, LookDef> = {
  park: L(park, goldSky, 1.06, 30, 220, [0.035, 0.026, 0.014]),
  hq: L(hq, headSky, 1.06, 16, 80, [0.04, 0.03, 0.022]),
  alert: L(alert, headSky, 1.1, 16, 80, [0.05, 0.015, 0.03]),
  peak: L(peak, peakSky, 1.28, 14, 90, [0.03, 0.02, 0.045]),   // (QA B#15) more saturation, the lavender haze pushed back
  dawn: L(dawn, dawnSky, 1.04, 20, 120, [0.014, 0.02, 0.036]),
  night: L(night, nightSky, 1.04, 16, 80, [0.014, 0.02, 0.04]),
  dusk: L(dusk, duskSky, 1.06, 30, 220, [0.014, 0.02, 0.036]),
};
