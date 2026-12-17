// "Mosquito" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 3 + 4 use shot 1's view). Every
// key is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (THE YARD is open sky: the sky dome IS the yard's sky; THE LAB shows the sky
// only through its round window, which paints its own view).
// lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISCS: world's SUN DISC sprite is OFF in every look (sunDisc 0): THE YARD's disc is drawn by sets_yard on sunAt / lanternAt.dip
// (low over the hill saddle behind the friends at YD_DISC_EL; it sinks BEHIND the crest 486-506 and bobs back up 820-846, the hills
// occlude it). THE LAB's round window paints its own disc (sets_lab).
// LEAD PLACEHOLDER: agent a TUNES every look (faces bright, never murky):
//   "golden"  THE YARD at golden hour (frame 0 = THE LOOP): the LOW warm sun behind the friends (YD_SUN_*: warm rims, LONG shadows across the
//             lawn toward the lens), BLUE SHADE, warm haze + motes, THE SUN DISC low over the hills between them. Faces read (warm bounce).
//   "lab"     THE LAB (shot 2): the same golden light through THE ROUND LAB WINDOW (LB_KEY_*: warm pools on the checker floor + the cabinet),
//             cool lilac shade, soft haze.
//   "dusk"    THE YARD after THE TURN (496-516; 664-818): the sun behind the hill: a cool DUSK BLUE sky fill, a soft afterglow on the horizon,
//             warm POOLS of the festoon bulbs + the lantern (lightfx) on the faces; THE LOOP ramp back to "golden" 818-848. Readable, never murky.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, YD_SUN_BEARING, YD_SUN_EL, YD_DISC_EL, YD_DUSK_BEARING, YD_DUSK_EL, LB_KEY_BEARING, LB_KEY_EL } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees) ----
// golden: a hot gold horizon (the sun's band) -> warm peach -> rosy lilac -> a clear warm-blue top (strong contrast at phone size)
const goldSky = { c: ["#ffb45a", "#ffc87a", "#ffbfa0", "#b4b4ea", "#6a8ee0"], e: [0, 3.2, 9, 22, 50] };
// dusk: a pink-apricot afterglow band on the hills -> lilac -> a rich DUSK BLUE (never black, never murky)
const duskSky = { c: ["#ff9e78", "#f0a0b0", "#a294dc", "#5c6cc4", "#3a4a96"], e: [0, 2.6, 8, 20, 50] };
// the lab never shows the sky dome (closed room): a neutral warm copy keeps the fog maths sane
const labSky = goldSky;

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "dusk" | "lab";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (behind the friends). */
export const SUN_BEARING: Record<SunKey, number> = { sun: YD_SUN_BEARING, dusk: YD_DUSK_BEARING, lab: LB_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: YD_SUN_EL, dusk: YD_DUSK_EL, lab: LB_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", dusk: "dusk", lab: "lab" };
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
// Every yard shot freezes its key from SHOT 1's mean view (story SUN_FROM 3, 4 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), DUSK = sunOf(1, "dusk"), LBK = sunOf(2, "lab");
// THE YARD at golden hour: a warm low back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#6a7a4a", hemiI: 0.9,
  fog: "#f4c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE YARD at dusk: the sun gone behind the hill: a soft cool sky fill + a low pink afterglow rim; the bulbs' warm pools come from lightfx
const dusk = mk(golden, { ...DUSK, lit: [0.92, 0.84, 1.08], shade: [0.5, 0.54, 0.9], lift: [0.09, 0.09, 0.15], sunCol: "#ff9a98", sunI: 1.25, sky: "#7a88d8", ground: "#4a4a6a",
  hemiI: 1.25, fog: "#8e8cc8", charTint: [1.0, 0.96, 0.98], sideTint: [0.9, 0.92, 1.1] });
// THE LAB: the golden window light, cool lilac shade
const lab = mk(golden, { ...LBK, lit: [1.75, 1.5, 1.18], shade: [0.78, 0.76, 0.92], lift: [0.06, 0.05, 0.07], sunCol: "#ffc080", sunI: 2.8, sky: "#c8d8f0", ground: "#8a8a7a",
  hemiI: 1.1, fog: "#f0e0d0" });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** THE YARD's sun disc is drawn by sets_yard (it follows lanternAt.dip / sunAt exactly: 486-506 down, 820-846 up, hidden by the hill
 *  crest), so world's sprite stays OFF in every look (its look-ramp timing 496-516 would lag the dip). discAz / discEl are kept for
 *  reference only. */
const D_GOLD: Discs = { sunDisc: 0, discAz: azFor(1, YD_SUN_BEARING), discEl: YD_DISC_EL, moonDisc: 0, moonAz: 0, moonEl: 0 };
const D_DUSK: Discs = { ...D_GOLD, discEl: -3 };
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 40, 260, [0.14, 0.1, 0.06], D_GOLD, 6),
  lab: L(lab, labSky, 1.16, 30, 200, [0.14, 0.11, 0.08], D_NONE, 8),
  dusk: L(dusk, duskSky, 1.0, 14, 150, [0.1, 0.08, 0.1], D_DUSK, 6),
};
