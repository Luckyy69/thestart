// "Tongue" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: late afternoon in THE BOOKSHOP, a LOW SUN DISC just above the rooftops
// seen through the round-arched window (behind BEAN + PAL), warm gold light falling in onto the rug + the armchair, long SOFT shadows toward
// the lens, blue shade in the shelf corners, haze, dust motes; the light CHANGES when the story turns, with a VISIBLE cause (THE SUN slides
// down behind the rooftops 375-392 + PAL clicks on THE READING LAMP 379 + THE PENDANTS glow on 383 / 387 -> a bright cozy dusk). Sun azimuths
// are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes the key per
// shot from the shot's mean view direction (SUN_FROM: 2-4 use shot 1's view). Every key is PINNED TO A WORLD BEARING and its camera-relative
// az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (seen only through the window: a warm gold horizon over the rooftops -> peach
// -> a soft warm blue; dusk = a bright BLUE dusk with a pink horizon, never dark). lit / shade / lift are linear multipliers for the world
// two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): sets_shop paints THE SUN DISC over the rooftops (sunDiscPt(t): it SINKS
// behind the roof crest at the turn).
// LEAD PLACEHOLDER: agent a TUNES every look (faces bright, never murky; an INTERIOR: the hemi + bounce carry the room, the sun only comes in
// through the window):
//   "golden"  late afternoon (frame 0 = THE LOOP; shots 1, 2, 3 to 377; shot 4 from 684): the LOW warm sun through the window behind BEAN + PAL
//             (TG_SUN_*: warm rims, a long soft warm patch on the rug + the armchair, long soft shadows toward the lens), BLUE SHADE in the
//             shelf corners, warm haze + motes.
//   "dusk"    COZY DUSK (377-397 -> 662-684): the sun gone behind the rooftops; THE LAMPS' warm key (TG_DUSK_*: the green reading lamp
//             screen-right + the two pendants above: soft shadows, warm pools on the rug + faces), a cool BLUE window fill; bright: faces
//             clearly lit, never dark.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, TG_SUN_BEARING, TG_SUN_EL, TG_DUSK_BEARING, TG_DUSK_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_shop draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// golden: a warm gold horizon -> peach -> a clear warm-blue top (seen through the window over the rooftops)
const goldSky = { c: ["#ffb052", "#ffc47a", "#ffbca0", "#a8b4f0", "#5e88e4"], e: [0, 3.2, 9, 22, 50] };
// dusk: a bright blue dusk with a pink horizon (never dark)
const duskSky = { c: ["#f0a8b0", "#c0a8e0", "#90a0e8", "#7088e0", "#5470d0"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "dusk";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (through the window, behind BEAN + PAL). */
export const SUN_BEARING: Record<SunKey, number> = { sun: TG_SUN_BEARING, dusk: TG_DUSK_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: TG_SUN_EL, dusk: TG_DUSK_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", dusk: "dusk" };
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
// Every shot freezes its key from SHOT 1's mean view (story SUN_FROM 2, 3, 4 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), DUSK = sunOf(1, "dusk");
// THE BOOKSHOP late afternoon: a warm low back light through the window + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#6a7a4a", hemiI: 0.9,
  fog: "#ffc8a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// DUSK: THE LAMPS' warm key (soft shadows), a cool blue window fill, faces still bright (never dark)
const duskL = mk(golden, { ...DUSK, lit: [1.6, 1.3, 1.0], shade: [0.55, 0.62, 1.0], lift: [0.1, 0.09, 0.14], sunCol: "#ffc890", sunI: 1.9, sky: "#8aa0f0", ground: "#5a4a6a",
  hemiI: 1.3, fog: "#b4ace4", charTint: [1.0, 0.97, 0.98], sideTint: [0.9, 0.94, 1.12] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE BOOKSHOP's sun disc is painted by sets_shop over the rooftops, so world's sprite stays OFF in every look. discAz / discEl
 *  are kept for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, TG_SUN_BEARING), discEl: 4 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 330, [0.14, 0.1, 0.06], D_SUN, 6),
  dusk: L(duskL, duskSky, 1.12, 30, 360, [0.12, 0.09, 0.1], D_SUN, 6),
};
