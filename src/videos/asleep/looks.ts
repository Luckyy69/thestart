// "Off and On Again" per-look light rigs (OWNER: looks agent). RULE 3: a low sun, long shadows, blue shade, haze; the
// light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 =
// screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction
// (SUN_FROM shares a sun between shots). Here every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL, as onion)
// and its camera-relative az is SOLVED from the owner shot's mean view, so the light stays locked to the blinds / the
// meadow / the open front of the IT room whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN
// colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: a WARM low GOLDEN-HOUR sun through the venetian blinds behind-left of BEAN (honey backlight, long
// STRIPED shadows running toward us across the rug, blue living-room shade, the TV's glow) -> INSIDE THE LEG: "line", a
// sunny peach-and-gold afternoon over pink muscle meadows, the cable glowing -> "crush": the giant butt's SHADOW, dim cool
// blue (it still READS) -> "brain": BRAIN HQ on a dead line, a stale grey-green office -> "crush" -> "line" when the butt
// lifts (the sun floods back) -> "static": chaos (hot magenta key, electric cyan shade; the flicker is lightfx's) -> THE
// PEAK: the room under a hard pop-art warm-white key, magenta-navy shade -> THE TURN "Now the weird part": "dusk", the sun
// gone, cool evening blue -> "it": the IT help desk, deep navy, cool cyan-white key from the open front, the monitors'
// glow (lightfx) -> the button room "dusk" -> "off" (near-black blue; BEAN, the foot + the TV still read as
// silhouettes against the blue blinds) -> "home" on "on": the lights back on WARM (the floor lamp + a last ember of sunset).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   room : room = peak = dusk = off = home (shots 1, 3, 5; SUN_FROM 3:1, 5:1). Low sun behind-LEFT of BEAN through the
//          blinds (WINDOWS[0], centre (-0.55,1.35,-2.0)): bearing -104, el 24: the ray clears the sofa back and lands
//          on the rug + floor in front of BEAN, every shadow (his, the slats') runs long toward the lens + a bit right.
//   line : line = crush = brain = static (shot 2). An afternoon sun behind-left over the meadow: bearing -128, el 19:
//          the cable + trestles throw long shadows toward the camera, the hill and BRAIN HQ dome get a warm rim.
//   it   : it (shot 4). A low cool key through the open FRONT of the help desk (bearing 78, el 7: from behind the camera,
//          a touch right): it clears the ceiling edge down to y ~2 on the back wall (the screen stays clean of the
//          ceiling's shadow line), the IT guy's + the racks' shadows fall long onto the back wall.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** (cam pass) character-card gain (bridge/cardshade CARD_K.uGain; the card tint is luminance-normalised, so THIS is
   *  what darkens the cast): 1.03 everywhere except "off", where BEAN + the foot go to silhouettes */
  cardGain: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees). The room sky only shows through the blinds (sets paints
// the view; this is the fallback past it); the line sky is the leg's painted "sky" band; the IT room has none (a soft
// dark vignette past the set). ----
const roomSky = { c: ["#ffd49a", "#ffc28a", "#f2b6a0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#8a92d4", "#6a74c0", "#4a56a0", "#2e3878", "#161e4c"], e: [0, 3, 9, 22, 50] };
const offSky = { c: ["#2a3462", "#1e2650", "#151b3e", "#0e122c", "#080a1a"], e: [0, 3, 9, 22, 50] };
const homeSky = { c: ["#ff9a5a", "#f07a68", "#b072a0", "#6a6ab4", "#3a4a90"], e: [0, 2, 7, 20, 48] };
const lineSky = { c: ["#ffe2b4", "#ffcfae", "#f6b4b8", "#c2a6dc", "#8496e2"], e: [0, 4, 12, 26, 55] };
const crushSky = { c: ["#8e9cd0", "#6c7ab4", "#4e5a92", "#343e6e", "#1e2448"], e: [0, 4, 12, 26, 55] };
const brainSky = { c: ["#c4d4bc", "#a4b8a6", "#86998e", "#5e6e6e", "#3a4848"], e: [0, 4, 12, 26, 55] };
const staticSky = { c: ["#ff7ae0", "#c450d4", "#6a40c4", "#2a80d4", "#102060"], e: [0, 4, 12, 26, 55] };
const itSky = { c: ["#3a5694", "#2c4478", "#20325e", "#152242", "#0a1228"], e: [0, 3, 10, 24, 50] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group = a place (every look of a place shares its sun) */
export type SunKey = Place;
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg).
 *  SETS: paint the low golden sun up-left behind the blinds (room); the leg's sky glows warm behind-left (line). */
export const SUN_BEARING: Record<SunKey, number> = { room: -104, line: -128, it: 78 };
export const SUN_EL: Record<SunKey, number> = { room: 24, line: 19, it: 7 };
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
/** solved from the OWNER shot of each group (SUN_FROM: shots 3 + 5 use shot 1's sun) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_ROOM = sunOf(1, "room"), SUN_LINE = sunOf(2, "line"), SUN_IT = sunOf(4, "it");
// the golden living room: honey key through the slats, BLUE shade (the striped patch against a cool room)
const room = mk(gold, { ...SUN_ROOM, lit: [1.95, 1.52, 1.02], shade: [0.25, 0.32, 0.66], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#9cacd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up
const peak = mk(room, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
// THE TURN: the sun gone, cool evening blue (a dim periwinkle sky-light through the slats, deep blue shade)
const dusk = mk(room, { lit: [0.98, 1.1, 1.62], shade: [0.12, 0.155, 0.38], lift: [0.022, 0.03, 0.075], term: 0.06, charTint: [0.86, 0.92, 1.06], sideTint: [0.62, 0.72, 1.12],
  charShade: 0.76, sunCol: "#a8b8ff", sunI: 2.6, sky: "#5a6ab8", ground: "#2a2a44", hemiI: 0.42, fog: "#3a4478" });
// lights OFF: near-black blue (the moon-blue slats + the window keep silhouettes readable)
const off = mk(room, { lit: [0.36, 0.42, 0.72], shade: [0.04, 0.05, 0.13], lift: [0.012, 0.016, 0.04], term: 0.05, charTint: [0.36, 0.4, 0.62], sideTint: [0.34, 0.42, 0.8],
  charShade: 0.55, sunCol: "#6a7ab8", sunI: 1.0, sky: "#1e2650", ground: "#0a0a16", hemiI: 0.22, fog: "#12162e" });
// lights ON: warm cosy evening (lamp + a last ember of sunset), blue shade
const home = mk(room, { lit: [2.15, 1.4, 0.92], shade: [0.34, 0.25, 0.36], lift: [0.05, 0.034, 0.05], term: 0.07, charTint: [1.08, 0.94, 0.8], sideTint: [1.0, 0.84, 0.82],
  charShade: 0.86, sunCol: "#ffa06a", sunI: 4.6, sky: "#8a9ad8", ground: "#4a4468", hemiI: 0.4, fog: "#7a7aac" });
// inside the leg: a sunny peach-and-gold afternoon, lavender-blue shade
const line = mk(gold, { ...SUN_LINE, lit: [2.0, 1.62, 1.16], shade: [0.3, 0.29, 0.62], lift: [0.04, 0.04, 0.085], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.0, 0.95, 0.86], sideTint: [0.82, 0.88, 1.06], charShade: 0.86, charGrad: 0.07, sunCol: "#ffdcae", sunI: 5.0, sky: "#e4d8f4", ground: "#a87478", hemiI: 0.5,
  fog: "#b2b4de", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the butt's SHADOW: dim cool blue key, deep blue shade (dim, never black: the jam + the cable must read)
const crush = mk(line, { lit: [0.98, 1.06, 1.45], shade: [0.13, 0.15, 0.36], lift: [0.025, 0.03, 0.07], charTint: [0.88, 0.92, 1.05], sideTint: [0.66, 0.74, 1.1],
  charShade: 0.74, sunCol: "#a8b4e8", sunI: 2.8, sky: "#6a78aa", ground: "#3a3050", hemiI: 0.42, fog: "#4a5688" });
// BRAIN HQ on a dead line: a stale grey-green fluorescent office (the interior is mostly shade: lift it grey-green)
const brain = mk(line, { lit: [1.25, 1.4, 1.18], shade: [0.2, 0.26, 0.25], lift: [0.035, 0.045, 0.04], charTint: [0.94, 1.0, 0.94], sideTint: [0.84, 0.94, 0.9],
  charShade: 0.82, sunCol: "#d8f0d0", sunI: 3.4, sky: "#a8bca8", ground: "#4a5a50", hemiI: 0.48, fog: "#6a7c74" });
// "static": chaos: hot magenta key, electric cyan shade
const statik = mk(line, { lit: [2.0, 1.1, 1.9], shade: [0.1, 0.28, 0.52], lift: [0.04, 0.035, 0.08], charTint: [1.06, 0.92, 1.06], sideTint: [0.62, 0.92, 1.2],
  charShade: 0.74, sunCol: "#ff9ae8", sunI: 5.2, sky: "#8a5ad0", ground: "#1a3a70", hemiI: 0.42, fog: "#4a3a9a" });
// the IT help desk: deep navy, a cool cyan-white key from the open front, a calm nerdy blue
const it = mk(gold, { ...SUN_IT, lit: [1.22, 1.55, 1.98], shade: [0.08, 0.12, 0.32], lift: [0.018, 0.028, 0.065], term: 0.07, lambert: 0.32, sideK: 0.84,
  charTint: [0.9, 0.97, 1.06], sideTint: [0.62, 0.8, 1.14], charShade: 0.8, charGrad: 0.07, sunCol: "#c8ecff", sunI: 3.8, sky: "#34508e", ground: "#141c34", hemiI: 0.38,
  fog: "#16244e", actorShadow: true, bias: -0.0004, normalBias: 0.02 });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender / indigo distance haze (never beige) that only starts past each set's depth, so faces + text
// stay clean; the visible haze is lightfx's soft cones + mist, guarded off faces + text
export const LOOKS: Record<Look, LookDef> = {
  room: L(room, roomSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  peak: L(peak, peakSky, 1.18, 4.5, 40, [0.03, 0.02, 0.045]),
  dusk: L(dusk, duskSky, 1.02, 8, 55, [0.012, 0.016, 0.032]),
  off: L(off, offSky, 0.92, 6, 40, [0.004, 0.005, 0.012], false, 8, 0.3),
  home: L(home, homeSky, 1.08, 9, 60, [0.06, 0.035, 0.018]),
  line: L(line, lineSky, 1.08, 18, 120, [0.04, 0.03, 0.025]),
  crush: L(crush, crushSky, 1.0, 12, 90, [0.014, 0.016, 0.034]),
  brain: L(brain, brainSky, 0.96, 12, 90, [0.02, 0.025, 0.02]),
  static: L(statik, staticSky, 1.16, 12, 90, [0.04, 0.02, 0.05]),
  it: L(it, itSky, 1.04, 8, 60, [0.01, 0.018, 0.04]),
};
