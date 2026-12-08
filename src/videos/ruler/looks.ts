// "Human Ruler" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: EVERY garden shot uses
// shot 1's view). Every sun is PINNED TO A WORLD BEARING (story SUN_BEARING) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts
// pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint /
// charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "gold" (THE BACK GARDEN at golden hour: a LOW warm sun from behind-left (bearing 235, el 9), long lawn shadows toward
// the camera-right, cool BLUE shade, a soft warm haze; BEAN warm-rimmed, his face + limbs clean and bright: frame 0 must read BIG + BOLD)
// -> **595-625 "dusk": THE SUN SINKS BEHIND THE HILL (el 9 -> -2: the world's sun disc drops behind the ridge in C4turn), the key light
// fades, the sky goes blue-violet with a warm afterglow band on the horizon, the shade deepens blue; BEAN's chest glow (cast) is the new
// warm accent** -> "heart" (THE HEART ROOM: warm red-pink, cosy, lit by the heart's glow + warm bulbs, blue-violet corners) -> HARD CUT
// "meme" (THE PEAK: the dusk garden, punchier + saturated, the chest glow + a cool rim; cards near-neutral) -> HARD CUT "gold" (FOLLOW +
// THE LOOP: EXACTLY the hook's look: 924 -> 0).
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow; only the elevation changes in the turn):
//   garden : gold + dusk + meme (shots 1-4, 6, 7; SUN_FROM all -> 1). Bearing SUN_BEARING (235: behind-left of every spot).
//   chest  : heart (5): soft, from above-front.
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
// LEAD PLACEHOLDER: first-pass values (eigengrau's tuned rigs re-mapped); agent a tunes all four against RULE 3.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SUN_BEARING as SB, SUN_EL_GOLD } from "./story";
/** THE SUNSET's end elevation. story SUN_EL_DUSK is -2; we stop at +0.8 deg: the disc is then fully hidden by THE HILL (ridge ~3.4 deg
 *  from C4turn), and the eased ramp 595-625 lets the last sliver duck under the ridge at ~616, right inside the flare (615-623). The
 *  garden then sits in the hill's shadow (dusk lit ~ shade, no hard shadows). */
export const DUSK_EL = 0.8;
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
const heartSky = { c: ["#b84a5a", "#a84458", "#983e56", "#883854", "#783252"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffa874", "#f090a8", "#a88ad8", "#5c6cc4", "#34428a"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "garden" | "chest";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z (behind the
 *  hook spot's hedge), 180 = -x, 90 = +z (the cameras' side), 0 = +x. */
export const SUN_BEARING: Record<SunKey, number> = { garden: SB, chest: 100 };
export const SUN_EL: Record<SunKey, number> = { garden: SUN_EL_GOLD, chest: 35 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { gold: "garden", dusk: "garden", meme: "garden", heart: "chest" };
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
const SUN_G = sunOf(1, "garden"), SUN_C = sunOf(5, "chest");
// THE GOLDEN GARDEN: a low warm sun, long shadows, blue shade; faces warm + clean
const gold = mk(goldP, { ...SUN_G, lit: [2.15, 1.68, 1.12], shade: [0.6, 0.62, 0.95], lift: [0.07, 0.07, 0.12], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.2, sky: "#a8b8f0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f6caa8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE SUN HAS SET: the key light gone (the disc is behind the hill), blue-violet shade, a warm afterglow in the sky; faces stay readable
const dusk = mk(gold, { el: DUSK_EL, lit: [0.82, 0.68, 0.9], shade: [0.48, 0.48, 0.86], lift: [0.08, 0.07, 0.15], term: 0.3, sunCol: "#ff9a70", sunI: 0.6, hemiI: 1.05,
  charTint: [0.98, 0.96, 1.02], sideTint: [0.84, 0.88, 1.1], sky: "#8a90d8", ground: "#4a4a6a", fog: "#c09ac0" });
// THE PEAK: the dusk garden, punchier + more saturated; the cards near-neutral (the drawing carries the comedy)
const meme = mk(dusk, { lit: [1.0, 0.84, 1.0], shade: [0.54, 0.52, 0.92], lift: [0.06, 0.06, 0.12], charTint: [1.0, 0.99, 0.99], sideTint: [0.94, 0.95, 1.02], charShade: 0.92, charGrad: 0.03, hemiI: 1.1 });
// THE HEART ROOM: warm red-pink, soft from above-front, blue-violet corners
const heart = mk(gold, { ...SUN_C, lit: [1.9, 1.35, 1.25], shade: [0.55, 0.42, 0.7], lift: [0.08, 0.05, 0.08], term: 0.08, sunCol: "#ffc8b0", sunI: 2.4, hemiI: 0.9,
  sky: "#d89aa8", ground: "#6a2a3a", fog: "#b85a6a", actorShadow: false });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx). sunDisc is ON in
// all three garden looks (a boolean flips mid-ramp: keep it equal on both ends of the turn; the hill occludes it once it has set).
export const LOOKS: Record<Look, LookDef> = {
  gold: L(gold, goldSky, 1.06, 50, 900, [0.2, 0.13, 0.07], true),
  dusk: L(dusk, duskSky, 1.0, 50, 700, [0.1, 0.07, 0.12], true),
  heart: L(heart, heartSky, 1.06, 18, 90, [0.14, 0.06, 0.07]),
  meme: L(meme, memeSky, 1.14, 50, 700, [0.12, 0.08, 0.12], true),
};
