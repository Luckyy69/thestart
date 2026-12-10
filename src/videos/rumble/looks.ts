// "Muscle Rumble" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze in the explanation
// shots; the light CHANGES when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead
// (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM:
// 7 uses shot 1's view, 6 uses 5's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS: tune all eight to RULE 3):
//   "gold"   THE GARDEN (1 hook + try-it + rumble, 7 follow): the ghost golden garden: a low warm sun behind-left, long shadows, blue shade,
//            BEAN's face warm + clean (never murky); THE PAUSE (197-309) is the same light, perfectly steady. FOLLOW = exactly the hook's look.
//   "arm"    THE MUSCLE HALL (2): the low warm sun through the skin windows on the LEFT wall: long rope + worker shadows to the right, blue
//            shade on the right side, a warm pink haze down the hall.
//   "lab"    THE HUM LAB (3): a low sun through the back-wall window (screen-left) + the desk lamp: long window shadows toward the camera,
//            blue shade in the corners.
//   "ear"    THE EAR CANAL (4): the low sun leaking in round the thumb plug (bottom-left, warm), the canal falling into blue shade, a warm haze.
//   "dark"   THE STAGE before the turn (5, 769-771): a dim blue house light, the curtain barely lit (a work light), the truss lamps dark.
//   "stage"  THE TURN (5, ramp 771-792): the SPOTLIGHTS ON: a hot warm key from the front truss, deep blue shade, a warm haze in the beams.
//   "hush"   LET GO (5, ramp 925-950): the side spots dim: a single cooler spot on BEAN, the stage around him falls to quiet blue.
//   "rock"   THE MEME (6): a full rock-concert blaze: hot magenta + cyan backlights, a white-gold key, punchy saturation, haze.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): garden (gold), arm, lab, ear, stage (dark + stage + hush + rock).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SUN_BEARING as SB, SUN_EL_GOLD } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; interiors only see them through windows / the fog colour) ----
const goldSky = { c: ["#ffcc7a", "#ffbe70", "#ffae6a", "#ff9c6c", "#f08876"], e: [0, 3.5, 10, 24, 55] };
const warmSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };
const nightSky = { c: ["#2a2448", "#221e3e", "#1a1834", "#141228", "#0e0c1e"], e: [0, 3.5, 10, 24, 55] };
const rockSky = { c: ["#ff3aa8", "#c82ac8", "#6a2ae0", "#2a2aa8", "#140c40"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "garden" | "arm" | "lab" | "ear" | "stage";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { garden: SB, arm: 180, lab: 250, ear: 205, stage: 90 };
export const SUN_EL: Record<SunKey, number> = { garden: SUN_EL_GOLD, arm: 14, lab: 20, ear: 10, stage: 54 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { gold: "garden", arm: "arm", lab: "lab", ear: "ear", dark: "stage", stage: "stage", hush: "stage", rock: "stage" };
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
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_G = sunOf(1, "garden"), SUN_A = sunOf(2, "arm"), SUN_L = sunOf(3, "lab"), SUN_E = sunOf(4, "ear"), SUN_S = sunOf(5, "stage");
// THE GOLDEN GARDEN (ghost gold): a low warm sun, long shadows, blue shade; faces warm + clean
const gold = mk(goldP, { ...SUN_G, lit: [2.15, 1.68, 1.12], shade: [0.6, 0.62, 0.95], lift: [0.07, 0.07, 0.12], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.2, sky: "#a8b8f0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f6caa8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE MUSCLE HALL: the low sun through the skin windows (from the left), long shadows, blue shade, a warm pink haze
const arm = mk(gold, { ...SUN_A, lit: [2.05, 1.5, 1.2], shade: [0.55, 0.55, 0.95], sunCol: "#ffa070", sunI: 3.8, fog: "#f0a8a0", ground: "#6a3a3a", sky: "#b8a8e8" });
// THE HUM LAB: the low sun through the window + the desk lamp, blue shade
const lab = mk(gold, { ...SUN_L, lit: [2.0, 1.58, 1.1], shade: [0.55, 0.6, 0.95], sunCol: "#ffb868", sunI: 3.6, fog: "#d8c0a0", ground: "#4a4a3a" });
// THE EAR CANAL: the low sun leaking round the thumb, blue shade deeper in, a warm haze
const ear = mk(gold, { ...SUN_E, lit: [2.0, 1.5, 1.15], shade: [0.52, 0.52, 0.95], sunCol: "#ffb070", sunI: 3.4, fog: "#e8a898", ground: "#6a3a3a" });
// THE STAGE: dark (before the turn) -> stage (the spotlights) -> hush (one spot) ; the meme's rock blaze
const dark = mk(gold, { ...SUN_S, lit: [0.55, 0.55, 0.8], shade: [0.22, 0.24, 0.48], lift: [0.03, 0.03, 0.08], sunCol: "#8a90c8", sunI: 0.8, hemiI: 0.45,
  sky: "#3a3a7a", ground: "#1a1424", fog: "#141228" });
const stage = mk(gold, { ...SUN_S, lit: [2.3, 1.9, 1.4], shade: [0.42, 0.42, 0.85], lift: [0.05, 0.04, 0.1], sunCol: "#ffe0a8", sunI: 5.0, hemiI: 0.7,
  sky: "#5a5aa8", ground: "#2a1a24", fog: "#2a2040" });
const hush = mk(stage, { lit: [1.7, 1.55, 1.45], shade: [0.3, 0.32, 0.7], sunCol: "#e8e8ff", sunI: 3.4, hemiI: 0.5, fog: "#1a1834" });
const rock = mk(stage, { lit: [2.4, 1.8, 2.0], shade: [0.55, 0.3, 0.9], lift: [0.1, 0.04, 0.12], sunCol: "#fff0e0", sunI: 5.4, hemiI: 0.9, sky: "#ff5ac8", ground: "#3a1a6a",
  sideTint: [1.1, 0.8, 1.2], fog: "#4a1a5a" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere (the garden's sun is felt, not seen; interiors show their sources as set pieces + lightfx).
export const LOOKS: Record<Look, LookDef> = {
  gold: L(gold, goldSky, 1.1, 50, 900, [0.2, 0.13, 0.07], false),
  arm: L(arm, warmSky, 1.08, 4, 34, [0.2, 0.1, 0.08], false, 6),   // (QA fix B9) the far end (26 m) dissolves into the warm pink haze
  lab: L(lab, warmSky, 1.06, 18, 90, [0.16, 0.12, 0.07], false, 6),
  ear: L(ear, warmSky, 1.06, 10, 60, [0.2, 0.1, 0.08], false, 6),
  dark: L(dark, nightSky, 1.0, 14, 80, [0.04, 0.04, 0.08], false, 6),
  stage: L(stage, nightSky, 1.08, 14, 80, [0.14, 0.09, 0.06], false, 6),
  hush: L(hush, nightSky, 1.02, 14, 80, [0.06, 0.06, 0.1], false, 6),
  rock: L(rock, rockSky, 1.14, 14, 80, [0.2, 0.08, 0.18], false, 6),
};
