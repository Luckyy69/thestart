// "Tiny Bomb" per-look light rigs (OWNER: looks agent). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares
// a sun between shots). Here every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL, as ear + knuckle) and its
// camera-relative az is SOLVED from the owner shot's mean view, so the light stays locked to the window / the moon
// whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone
// map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint /
// charShade tint the character cards (CHAR). Places with their own rig may read sunTravel(key).
//
// The colour arc: a WARM low GOLDEN-HOUR sun through the kitchen window behind-left of BEAN (honey backlight, long
// shadows running toward us across the board, blue kitchen shade) -> INSIDE THE ONION: "cell", a cosy pale-gold room in a
// translucent world (light filtering down through the onion's layers like through paper lanterns, lavender depth haze)
// -> "cut": the blade's shadow, a tense dim red -> "mix": a hot chemical glow (acid green key, magenta shade) -> THE PEAK:
// the kitchen under a hard pop-art warm-white key, magenta-navy shade -> "gas": the kitchen goes hazy, sickly
// yellow-green -> INSIDE THE EYE: "eye", a cool clean cyan-white control room lit by the round window -> "panic": red
// alarm -> "flood": aqua underwater light + caustics -> THE TURN "Now the weird part": "night", a moonlit garden, cold
// silver moon, deep indigo shade, a warm farmhouse window far off -> "monster": the kitchen at NIGHT, a cold blue moon
// through the window behind BEAN (a silhouette), near-black shade (the horror under-light is cast's drawing + lightfx's
// glow) -> "button": the lights snap on, a warm low SUNSET through the same window (the deadpan button).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   kitchen : kitchen = peak = gas (shots 1 + 3, SUN_FROM 3:1). Low sun behind-LEFT of BEAN through the back window
//             (centre (-1.0,1.55,-1.5)): bearing -123, el 13: the ray through the window's lower half lands on the
//             hero onion on the board, BEAN gets a honey rim, every shadow runs long toward the lens + right.
//   onion   : cell = cut = mix (shot 2). The light filters in from the front-top through the onion layers, a touch
//             from the left: bearing 105, el 34: it slips under the roof edge through the open cut face, so both
//             flats are lit (the dividing wall's shadow falls back, not over SULFUR's flat); the folk throw long
//             shadows onto the back walls. (lightfx draws the god rays along the same line.)
//   eye     : eye = panic = flood (shot 4). The kitchen daylight straight through the round cornea window: bearing -95,
//             el 20: a round patch over the sensor desk + the floor, the nerve guys backlit.
//   field   : night (shot 5). PINNED TO THE MOON DISC (sets MOON_AT, seen from the bed): bearing -88, el 14: silver
//             rim on the bed + the sprouts, long moon shadows toward the lens.
//   monster : monster = button (shot 6). The same window as shot 1, more from the left + lower (the moon, then the
//             sunset): bearing -138, el 9: the shaft crosses right BEHIND BEAN, so in the onion's POV he is a
//             silhouette against cold moon haze; in the button the same line is a deep-orange sunset rim.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees). The kitchen + garden skies show through the windows /
// above the garden; the onion cell + eye room have no real sky: theirs only shows past the dioramas' edges, so they are
// backdrops that FRAME the set (cell: warm glowing layers fading to a deep amber-plum top; eye: a soft dark vignette). ----
const kitchenSky = { c: ["#ffd49a", "#ffc28a", "#f2b6a0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const gasSky = { c: ["#dcea96", "#c4d482", "#a4b886", "#7c9690", "#4e6e7e"], e: [0, 3, 9, 22, 50] };
const cellSky = { c: ["#ffe6b0", "#f8cf8c", "#e4a872", "#a8706e", "#5a3a52"], e: [0, 4, 12, 26, 55] };
const cutSky = { c: ["#c85a48", "#9a3a3c", "#6a2234", "#3e1428", "#1c0a16"], e: [0, 4, 12, 26, 55] };
const mixSky = { c: ["#b4f07a", "#7ad05a", "#8a3a94", "#4e2270", "#240e3a"], e: [0, 4, 12, 26, 55] };
const eyeSky = { c: ["#4a6a86", "#3a5672", "#2c4460", "#1e304a", "#121e32"], e: [0, 3, 10, 24, 50] };
const panicSky = { c: ["#7a2a32", "#62202c", "#4a1826", "#30101c", "#1a0810"], e: [0, 3, 10, 24, 50] };
const floodSky = { c: ["#1e6a86", "#185a76", "#124862", "#0e344c", "#082236"], e: [0, 3, 10, 24, 50] };
const nightSky = { c: ["#4e5c9a", "#36428a", "#242e6e", "#151b4a", "#080c26"], e: [0, 3, 9, 22, 50] };
const monsterSky = { c: ["#34446e", "#242e56", "#181c3e", "#0e1028", "#060818"], e: [0, 3, 9, 22, 50] };
const buttonSky = { c: ["#ff8a4a", "#f06a5e", "#b86a92", "#6a6eb4", "#3a4a90"], e: [0, 2, 7, 20, 48] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group: one per place, plus the kitchen at night / sunset ("monster", shot 6, its own sun) */
export type SunKey = Place | "monster";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg).
 *  SETS: paint the kitchen window's low sun (shot 1) up-left behind the glass, the shot 6 moon / sunset further left +
 *  lower; the garden MOON disc (MOON_AT) is the field sun. */
export const SUN_BEARING: Record<SunKey, number> = { kitchen: -123, onion: 105, eye: -95, field: -88, monster: -138 };
export const SUN_EL: Record<SunKey, number> = { kitchen: 13, onion: 34, eye: 20, field: 14, monster: 9 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
/** the sun group of a shot (shot 6 = "monster", else its place) */
export const sunKeyOf = (id: number): SunKey => (id === 6 ? "monster" : SHOTS[id - 1].place);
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
const SUN_KITCHEN = sunOf(1, "kitchen"), SUN_CELL = sunOf(2, "onion"), SUN_EYE = sunOf(4, "eye"), SUN_NIGHT = sunOf(5, "field"), SUN_MONSTER = sunOf(6, "monster");
// the golden kitchen: honey key, BLUE shade (the window patch against a cool room)
const kitchen = mk(gold, { ...SUN_KITCHEN, lit: [1.95, 1.52, 1.02], shade: [0.26, 0.33, 0.66], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#9cacd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up
const peak = mk(kitchen, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3,
  fog: "#4a3a8a" });
// the gas: hazy sickly yellow-green, softer key, a teal shade (NOT beige: the veil is green, the faces keep their skin)
const gas = mk(kitchen, { lit: [1.72, 1.78, 1.02], shade: [0.2, 0.32, 0.42], lift: [0.04, 0.06, 0.06], term: 0.09, charTint: [0.98, 1.0, 0.86], sideTint: [0.82, 0.98, 0.94],
  sunCol: "#e2f08e", sunI: 4.6, sky: "#c0d49a", ground: "#5a6a50", hemiI: 0.5, fog: "#6a8a7a" });
// inside the onion: pale gold, warm translucent shade (a paper lantern), lavender depth haze past the set
const cell = mk(gold, { ...SUN_CELL, lit: [2.0, 1.78, 1.28], shade: [0.42, 0.33, 0.4], lift: [0.07, 0.055, 0.06], term: 0.09, lambert: 0.32, sideK: 0.86,
  charTint: [1.0, 0.96, 0.88], sideTint: [1.0, 0.92, 0.9], charShade: 0.88, sunCol: "#fff0c8", sunI: 4.8, sky: "#fff0d0", ground: "#c8a870", hemiI: 0.5,
  fog: "#b49ab8", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
// "cut": the blade's shadow: a tense dim red key, deep plum shade
const cut = mk(cell, { lit: [1.85, 0.88, 0.7], shade: [0.2, 0.06, 0.13], lift: [0.03, 0.01, 0.025], charTint: [1.04, 0.86, 0.82], sideTint: [1.1, 0.6, 0.72],
  charShade: 0.72, sunCol: "#ff8060", sunI: 4.0, sky: "#a04a50", ground: "#4a1a20", hemiI: 0.32, fog: "#5a2236" });
// "mix": acid-green key, magenta shade
const mix = mk(cell, { lit: [1.45, 2.15, 1.0], shade: [0.34, 0.1, 0.38], lift: [0.045, 0.02, 0.06], charTint: [0.96, 1.05, 0.9], sideTint: [1.1, 0.7, 1.12],
  charShade: 0.78, sunCol: "#c8ff8a", sunI: 5.4, sky: "#a0e080", ground: "#6a2a7a", hemiI: 0.44, fog: "#4a2a5a" });
// inside the eye: cool clean cyan-white, blue shade
const eye = mk(gold, { ...SUN_EYE, lit: [1.72, 1.86, 2.0], shade: [0.24, 0.32, 0.56], lift: [0.04, 0.06, 0.1], term: 0.08, lambert: 0.32,
  charTint: [0.97, 1.0, 1.04], sideTint: [0.84, 0.94, 1.1], charShade: 0.86, sunCol: "#e8fcff", sunI: 4.8, sky: "#c8ecff", ground: "#6a8aa0", hemiI: 0.5,
  fog: "#2a4a66", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
// "panic": red alarm key, dark plum shade
const panic = mk(eye, { lit: [2.15, 0.92, 0.82], shade: [0.2, 0.05, 0.13], lift: [0.03, 0.01, 0.025], charTint: [1.06, 0.86, 0.82], sideTint: [1.1, 0.52, 0.62],
  charShade: 0.72, sunCol: "#ff6a5a", sunI: 4.6, sky: "#a03a40", ground: "#3a1018", hemiI: 0.32, fog: "#4a1a26" });
// "flood": aqua underwater light, lifted blue-green shade
const flood = mk(eye, { lit: [1.2, 1.88, 2.0], shade: [0.1, 0.27, 0.5], lift: [0.025, 0.075, 0.11], charTint: [0.9, 1.0, 1.06], sideTint: [0.72, 0.96, 1.14],
  sunCol: "#b8fff4", sunI: 4.6, sky: "#8ae8f0", ground: "#1a5a7a", hemiI: 0.55, fog: "#145a72" });
// THE TURN: silver moonlight, deep indigo shade (lifted enough that the soil cut face + the hero onion read)
const night = mk(gold, { ...SUN_NIGHT, lit: [1.25, 1.45, 2.05], shade: [0.17, 0.2, 0.46], lift: [0.026, 0.034, 0.09], term: 0.06, lambert: 0.3, sideK: 0.82,
  charTint: [0.86, 0.92, 1.06], sideTint: [0.62, 0.72, 1.12], charShade: 0.74, sunCol: "#c8d8ff", sunI: 3.8, sky: "#3a4a8a", ground: "#1a1a2a", hemiI: 0.3,
  fog: "#1e2656", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
// the kitchen at night (horror): a cold blue moon key through the window, near-black blue shade
const monster = mk(kitchen, { ...SUN_MONSTER, lit: [0.95, 1.08, 1.75], shade: [0.05, 0.055, 0.17], lift: [0.01, 0.012, 0.04], term: 0.05, charTint: [0.66, 0.74, 0.98], sideTint: [0.48, 0.56, 0.95],
  charShade: 0.62, sunCol: "#9ab4ff", sunI: 3.0, sky: "#26305a", ground: "#100c18", hemiI: 0.2, fog: "#141832" });
// the button: the lights back on, a warm deep-orange sunset, cool blue shade
const button = mk(kitchen, { ...SUN_MONSTER, lit: [2.1, 1.32, 0.95], shade: [0.18, 0.22, 0.52], lift: [0.025, 0.035, 0.085], charTint: [1.04, 0.9, 0.84], sideTint: [0.7, 0.78, 1.12],
  charShade: 0.82, sunCol: "#ff9a64", sunI: 5.0, sky: "#8a9ad8", ground: "#4a4468", hemiI: 0.38, fog: "#7a7aac" });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin });
// fog = a BLUE / indigo / lavender distance haze (never beige) that only starts past each set's depth, so faces + text
// stay clean; the visible haze is lightfx's soft cones, guarded off faces + text
export const LOOKS: Record<Look, LookDef> = {
  kitchen: L(kitchen, kitchenSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  cell: L(cell, cellSky, 1.08, 11, 70, [0.06, 0.045, 0.03]),
  cut: L(cut, cutSky, 1.08, 9, 55, [0.04, 0.012, 0.014]),
  mix: L(mix, mixSky, 1.14, 9, 60, [0.03, 0.05, 0.035]),
  peak: L(peak, peakSky, 1.18, 4.5, 40, [0.03, 0.02, 0.045]),
  gas: L(gas, gasSky, 1.0, 6, 45, [0.03, 0.04, 0.02]),
  eye: L(eye, eyeSky, 1.06, 8, 60, [0.03, 0.045, 0.06]),
  panic: L(panic, panicSky, 1.1, 7, 50, [0.05, 0.01, 0.012]),
  flood: L(flood, floodSky, 1.08, 6, 50, [0.02, 0.05, 0.06]),
  night: L(night, nightSky, 1.04, 12, 90, [0.012, 0.018, 0.04]),
  monster: L(monster, monsterSky, 1.0, 6, 40, [0.01, 0.01, 0.025]),
  button: L(button, buttonSky, 1.08, 9, 60, [0.04, 0.022, 0.022]),
};
