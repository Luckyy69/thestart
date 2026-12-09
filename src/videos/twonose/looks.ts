// "Two Noses" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: every garden shot uses
// shot 1's view, BRAIN HQ 7 uses 3's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts
// pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint /
// charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "gold" (THE BACK GARDEN at golden hour: the ruler's tuned garden light: a LOW warm sun from behind-left (bearing 235,
// el 9), long lawn shadows, cool BLUE shade, a soft warm haze; frame 0 BIG + BOLD; the INSERTS (C2cross / C2rub) read crisp: the hand +
// fingers + nose clean and bright against a calm background) -> HARD CUT "hq" (BRAIN HQ: a cosy map room: warm desk-lamp key, the map's
// cool cyan glow, blue-violet shade; never murky) -> HARD CUT **"stoa" -> "torch" 704-736 (THE TURN: the stoa's low golden sun from straight
// out (-z, el 5) SINKS BEHIND THE RIDGE between the columns (el -> -1.5): the gold key dies, the sky goes blue dusk with a warm band on
// the horizon, and the TORCH's warm orange light (lightfx glow + this look's warm side key) becomes the new key on the philosopher)** ->
// HARD CUT "dusk" (KNOW IT: the garden after sunset: blue-violet, a warm afterglow, no hard sun shadows; faces readable) -> HARD CUT "meme"
// (THE PHOTO BOOTH: a flat frontal FLASH key, a clean pale backdrop, punchy grade) -> HARD CUT "hq" -> HARD CUT "gold" (FOLLOW + THE LOOP:
// EXACTLY the hook's look: 1087 -> 0).
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow; only the elevation changes in the turn):
//   garden : gold + dusk (shots 1, 2, 5, 8; SUN_FROM all -> 1). Bearing SUN_BEARING (235: behind-left of the hook spot).
//   hq     : hq (3, 7): a soft lamp key from above-front-right.
//   stoa   : stoa + torch (4): bearing STOA_SUN_BEARING (270: straight out between the columns, toward -z).
//   booth  : meme (6): the flash, from the camera (a little above).
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
// THE TURN's SUN (agent a): looks stoa + torch keep the WORLD disc OFF and the KEY's elevation FIXED at STOA_EL0 (world.ts caches the
// frozen sun on Math.round(el), so a ramped elevation would step the disc + the long column shadows 1 deg at a time). The VISIBLE sun is
// sets_stoa's own disc (stoaSunAt: STOA_EL0 -> STOA_EL1 on stoaAt.sunset, depth-tested, so THE RIDGE occludes it); the key light dies
// through the look ramp instead (lit -> ~shade: the shadows fade out, they never jump). BRAIN HQ's lamp key comes from the front-LEFT
// (bearing 115) so the map-reader's soft shadow falls to the right, never onto the map.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SUN_BEARING as SB, SUN_EL_GOLD, SUN_EL_DUSK, STOA_SUN_BEARING, STOA_EL0 } from "./story";
/** the garden's after-sunset elevation (KNOW IT): the disc is gone, the garden sits in dusk (lit ~ shade, no hard shadows) */
export const DUSK_EL = SUN_EL_DUSK;
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain; the card tint is luminance-normalised, so THIS is what darkens
   *  the cast): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldSky = { c: ["#ffd498", "#ffc4a0", "#f6bcc4", "#b4c2f0", "#7090e0"], e: [0, 3.5, 10, 24, 55] };
const duskSky = { c: ["#ffa070", "#ee8a9c", "#a084cc", "#5664b4", "#2e3a80"], e: [0, 3.5, 10, 24, 55] };
const hqSky = { c: ["#3a4a7a", "#34446e", "#2e3e66", "#28385e", "#223256"], e: [0, 3, 9, 22, 50] };
const stoaSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };
const torchSky = { c: ["#ff9868", "#e87e90", "#9a7cc8", "#4e5aac", "#283476"], e: [0, 3.5, 10, 24, 55] };
const memeSky = { c: ["#cfe2f4", "#cfe2f4", "#c4d8f0", "#b8d0ec", "#a8c4e8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "garden" | "hq" | "stoa" | "booth";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z (the
 *  cameras' side), 0 = +x. */
export const SUN_BEARING: Record<SunKey, number> = { garden: SB, hq: 115, stoa: STOA_SUN_BEARING, booth: 95 };
export const SUN_EL: Record<SunKey, number> = { garden: SUN_EL_GOLD, hq: 40, stoa: STOA_EL0, booth: 12 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { gold: "garden", dusk: "garden", hq: "hq", stoa: "stoa", torch: "stoa", meme: "booth" };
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
/** solved from the OWNER shot of each group (SUN_FROM) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_G = sunOf(1, "garden"), SUN_H = sunOf(3, "hq"), SUN_S = sunOf(4, "stoa"), SUN_B = sunOf(6, "booth");
// THE GOLDEN GARDEN (the ruler's tuned gold): a low warm sun, long shadows, blue shade; faces warm + clean
const gold = mk(goldP, { ...SUN_G, lit: [2.15, 1.68, 1.12], shade: [0.6, 0.62, 0.95], lift: [0.07, 0.07, 0.12], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.2, sky: "#a8b8f0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f6caa8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// KNOW IT: the sun has set: the key gone, blue-violet shade, a warm afterglow in the sky; faces stay readable
const dusk = mk(gold, { el: DUSK_EL, lit: [0.82, 0.68, 0.9], shade: [0.48, 0.48, 0.86], lift: [0.08, 0.07, 0.15], term: 0.3, sunCol: "#ff9a70", sunI: 0.6, hemiI: 1.05,
  charTint: [0.98, 0.96, 1.02], sideTint: [0.84, 0.88, 1.1], sky: "#8a90d8", ground: "#4a4a6a", fog: "#c09ac0" });
// BRAIN HQ: a warm lamp key from above-front-right, cool cyan map glow, blue-violet corners
const hq = mk(gold, { ...SUN_H, lit: [1.85, 1.5, 1.15], shade: [0.5, 0.52, 0.9], lift: [0.07, 0.07, 0.12], term: 0.1, sunCol: "#ffd8a0", sunI: 2.6, hemiI: 0.95,
  sky: "#8aa0e0", ground: "#4a3a3a", fog: "#3a4a7a", actorShadow: true });
// THE STOA before the turn: a low golden sun straight OUT between the columns (backlight), long column shadows toward the camera
const stoa = mk(gold, { ...SUN_S, lit: [2.2, 1.62, 1.0], shade: [0.6, 0.6, 0.95], sunCol: "#ffb860", sunI: 4.4, fog: "#ffc898" });
// THE STOA after the turn: the sun under the ridge, blue dusk, the TORCH's warm side light carries the philosopher
// (QA-B fix 21) a bluer dusk ambient + a warmer torch side on the cards: the turn reads
const torch = mk(stoa, { lit: [1.15, 0.72, 0.46], shade: [0.42, 0.45, 0.92], lift: [0.08, 0.06, 0.13], term: 0.25, sunCol: "#ff8a4a", sunI: 0.7, hemiI: 1.0,
  charTint: [1.08, 0.94, 0.84], sideTint: [0.8, 0.86, 1.14], sky: "#8a90d8", ground: "#4a3a4a", fog: "#b890b8" });
// THE MEME: a flat frontal flash, a clean pale backdrop, the cards neutral + bright
const meme = mk(gold, { ...SUN_B, lit: [1.7, 1.66, 1.6], shade: [0.72, 0.76, 0.95], lift: [0.08, 0.08, 0.1], term: 0.1, lambert: 0.2, charTint: [1.0, 1.0, 1.0], sideTint: [0.95, 0.96, 1.02],
  charShade: 0.94, charGrad: 0.02, sunCol: "#ffffff", sunI: 3.0, hemiI: 1.1, sky: "#e0ecff", ground: "#9ab0c8", fog: "#cfe2f4", actorShadow: true });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx). sunDisc is ON in
// the garden looks, OFF in both stoa looks (sets_stoa draws the stoa's own sinking disc; equal on both ends of the turn: no flip).
export const LOOKS: Record<Look, LookDef> = {
  gold: L(gold, goldSky, 1.06, 50, 900, [0.2, 0.13, 0.07], true),
  dusk: L(dusk, duskSky, 1.0, 50, 700, [0.1, 0.07, 0.12], true),
  hq: L(hq, hqSky, 1.04, 18, 90, [0.12, 0.09, 0.07], false, 6),
  stoa: L(stoa, stoaSky, 1.06, 60, 900, [0.2, 0.13, 0.06], false),
  torch: L(torch, torchSky, 1.02, 60, 700, [0.16, 0.08, 0.06], false),
  meme: L(meme, memeSky, 1.1, 30, 200, [0.1, 0.1, 0.1], false, 4),
};
