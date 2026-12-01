// "Catch This Yawn" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze;
// the light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 =
// screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM
// shares a sun between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is
// SOLVED from the owner shot's mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at
// elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for
// the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads
// sunTravel(key).
//
// FIRST PASS (lead, from dizzy: tune them all). The colour arc: "bus" the golden-hour city bus (a honey low sun raking in
// through the LEFT windows, long window-frame shadows across the aisle + seats, a clear blue interior shade, warm motes) ->
// "hot" inside BEAN's head: OVERHEATED (an orange-red key, amber haze, sweaty warm shade) -> "cool" (the fresh blood floods
// in, 480-512: a crisp aqua-ice key, clear blue shade) -> HARD CUT "peak": the pop-art MEME light in the bus (a hot
// warm-white key, magenta-navy shade) -> "bus" (552-574) -> THE TURN (800, under the eyelid blink) "dusk": the living room at
// BLUE HOUR: a deep periwinkle window, the warm floor lamp + TV glow pools (a different, cosier world at once).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   bus : bus = peak (shots 1, 3; SUN_FROM 3:1). Low (11 deg) from the bus's FRONT-LEFT: it rakes in through the left windows
//         toward the rear-right: a golden 3/4 key on the passengers' faces (they face +z), frame shadows across the aisle.
//   head: hot = cool (shot 2). The light pours in through BEAN's open mouth (from -z, low) + HQ's left-wall window.
//   room: dusk (shot 4; the old room/peak rigs stay for reference). The blinds bearing (behind-left).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees). The bus sky shows through every window (sets paints the
// street; the sky dome is the far backdrop); the head has none (a warm plum void past the dollhouse); the room's through the window.
const busSky = { c: ["#ffd49a", "#ffc28a", "#f2b6a0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const roomSky = busSky;
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const hotSky = { c: ["#8a3a3a", "#6a2a3a", "#4a2038", "#2e1630", "#1a0e20"], e: [0, 4, 12, 26, 55] };
const coolSky = { c: ["#3a6a8a", "#2e5478", "#24406a", "#182c54", "#0e1a38"], e: [0, 4, 12, 26, 55] };
const duskSky = { c: ["#8a92d4", "#6a74c0", "#4a56a0", "#2e3878", "#161e4c"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group = a place (every look of a place shares its sun) */
export type SunKey = Place;
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { bus: 158, head: -100, room: -104 };
export const SUN_EL: Record<SunKey, number> = { bus: 11, head: 16, room: 24 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
/** the sun group of a shot (its place) */
export const sunKeyOf = (id: number): SunKey => SHOTS[id - 1].place;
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
/** solved from the OWNER shot of each group (SUN_FROM: shot 3 uses shot 1's sun) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_BUS = sunOf(1, "bus"), SUN_HEAD = sunOf(2, "head"), SUN_ROOM = sunOf(4, "room");
// the golden bus: a honey low sun through the left windows, BLUE shade
const bus = mk(gold, { ...SUN_BUS, lit: [1.95, 1.52, 1.02], shade: [0.25, 0.32, 0.66], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#9cacd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// (reference) the golden living room (not used by a shot: sets_room keeps its "room" rig)
const room = mk(bus, { ...SUN_ROOM });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up (bus sun)
const peak = mk(bus, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
// inside the head, OVERHEATED: a hot orange-red key, amber haze, warm plum shade (faces readable)
const hot = mk(gold, { ...SUN_HEAD, lit: [2.35, 1.4, 0.95], shade: [0.3, 0.14, 0.3], lift: [0.05, 0.025, 0.04], term: 0.07, lambert: 0.3, sideK: 0.84,
  charTint: [1.08, 0.94, 0.86], sideTint: [1.05, 0.7, 0.8], charShade: 0.8, charGrad: 0.07, sunCol: "#ff9a5a", sunI: 5.4, sky: "#c87a6a", ground: "#4a2030", hemiI: 0.42,
  fog: "#5a2a30", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// COOLED: a crisp aqua-ice key, clear blue shade
const cool = mk(hot, { lit: [1.6, 1.85, 2.0], shade: [0.14, 0.26, 0.56], lift: [0.025, 0.045, 0.085], charTint: [0.96, 1.0, 1.04], sideTint: [0.7, 0.88, 1.15],
  charShade: 0.82, sunCol: "#bfeaff", sunI: 4.6, sky: "#7ab8e8", ground: "#1a2a44", hemiI: 0.46, fog: "#1e3050" });
// THE TURN: the living room at blue hour: cool evening blue (a dim periwinkle through the window), the lamp + the TV's glow (lightfx)
const dusk = mk(room, { lit: [0.98, 1.1, 1.62], shade: [0.12, 0.155, 0.38], lift: [0.022, 0.03, 0.075], term: 0.06, charTint: [0.86, 0.92, 1.06], sideTint: [0.62, 0.72, 1.12],
  charShade: 0.76, sunCol: "#a8b8ff", sunI: 2.6, sky: "#5a6ab8", ground: "#2a2a44", hemiI: 0.42, fog: "#3a4478" });

// (qa) THE BUTTON (988-1080, ramped from dusk): the punchline is the brightest moment: a warm lamp key on BEAN's face, more fill
const button = mk(dusk, { lit: [1.32, 1.22, 1.5], shade: [0.2, 0.2, 0.4], lift: [0.04, 0.042, 0.08], charTint: [1.06, 0.98, 0.94], sideTint: [0.85, 0.82, 1.05],
  charShade: 0.86, hemiI: 0.6, sky: "#7a84c8" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender / indigo distance haze (never beige) that only starts past each set's depth, so faces + text
// stay clean; the visible haze is lightfx's soft cones + mist, guarded off faces + text.
export const LOOKS: Record<Look, LookDef> = {
  room: L(room, roomSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  bus: L(bus, busSky, 1.06, 14, 90, [0.035, 0.026, 0.014]),
  hot: L(hot, hotSky, 1.1, 12, 70, [0.045, 0.02, 0.012]),
  cool: L(cool, coolSky, 1.04, 12, 70, [0.014, 0.024, 0.036]),
  peak: L(peak, peakSky, 1.18, 6, 50, [0.03, 0.02, 0.045]),
  dusk: L(dusk, duskSky, 1.02, 8, 55, [0.012, 0.016, 0.032]),
  button: L(button, duskSky, 1.06, 8, 55, [0.03, 0.022, 0.026], false, 8, 1.2),
};
