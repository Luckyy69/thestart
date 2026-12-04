// "Deja Vu" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; re-pointed from shower). The colour arc: "street" (the STREET CORNER in the late afternoon: the low sun pours out
// of the cross street from screen-right/behind, long shadows to screen-left, BLUE shade in the lee of the block, golden haze) ->
// "hq" (Brain HQ: dim warm practicals, a cool monitor spill) -> HARD CUT "meme" (THE PEAK: the street re-lit POP-ART: hot yellow key,
// magenta shade, a sunburst sky) -> HARD CUT "hq" -> "alarm" (270-280 "False alarm": a dim, SAD red wash) -> HARD CUT "lab" (the
// scanner lab in the late afternoon: the low sun through the window blinds from screen-left: warm stripes, blue shade) -> **THE TURN
// (433-445, seamless) "scan": the blinds drop: a DARK, COOL navy scanner room, lit by the scanner ring's cyan + the scan screen's
// glow** -> "front" (the fact-check office: dark cool + a HOT orange back-rim from the frontal panels) -> HARD CUT "dusk" (the street
// corner at dusk: the sun nearly down, rosy sky, warm lamps, long blue shade).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   street : street = meme (shots 1, 4; SUN_FROM 4:1). Low (10 deg) out of the cross street, screen-right + behind BEAN.
//   dusk   : dusk (shot 9). The same bearing, nearly down (4 deg).
//   hq     : hq = alarm (shots 2, 3, 5; SUN_FROM 3:2, 5:2). The "sun" = the warm corridor + sconces, from screen-left front.
//   lab    : lab = scan (shots 6, 7; SUN_FROM 7:6). Low (14 deg) through the screen-left window.
//   front  : front (shot 8). The "sun" = the frontal panels behind him (a back-rim).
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

// ---- skies (on-screen colours, elevation stops in degrees; interiors: only seen through windows / doorways) ----
const streetSky = { c: ["#ffd49a", "#ffc48a", "#f4b8a0", "#9ec0e8", "#5a8ad8"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#fff27a", "#ffc23a", "#ff6aa8", "#c03ad8", "#5a1aa8"], e: [0, 3, 9, 22, 50] };
const hqSky = { c: ["#ffd8a8", "#f0c0a0", "#d0a8b8", "#8a88b8", "#4a4a80"], e: [0, 3, 9, 22, 50] };
const labSky = { c: ["#ffe0a8", "#ffd09a", "#f8c8a8", "#a8c8ec", "#6a98dc"], e: [0, 3, 9, 22, 50] };
const scanSky = { c: ["#2a3a6a", "#1e2c5a", "#162248", "#101834", "#080c20"], e: [0, 3, 9, 22, 50] };
const frontSky = { c: ["#3a2a4a", "#2a2244", "#1e1c3c", "#141430", "#0a0c20"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#ffb07a", "#f8907a", "#c878a0", "#5a5aa0", "#1e2460"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "street" | "dusk" | "hq" | "lab" | "front";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { street: 355, dusk: 355, hq: 150, lab: 150, front: 270 };   // QA fix: lab 197 -> 150 (the blind stripes land on the back wall + the board, in frame)
export const SUN_EL: Record<SunKey, number> = { street: 10, dusk: 4, hq: 30, lab: 14, front: 20 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { street: "street", meme: "street", dusk: "dusk", hq: "hq", alarm: "hq", lab: "lab", scan: "lab", front: "front" };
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
/** solved from the OWNER shot of each group (SUN_FROM: 4 uses shot 1's sun; 3, 5 use 2's; 7 uses 6's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_STREET = sunOf(1, "street"), SUN_DUSK = sunOf(9, "dusk"), SUN_HQ = sunOf(2, "hq"), SUN_LAB = sunOf(6, "lab"), SUN_FRONT = sunOf(8, "front");
// the street corner in the late afternoon: a low warm sun out of the cross street, BLUE shade
const street = mk(gold, { ...SUN_STREET, lit: [1.95, 1.55, 1.08], shade: [0.34, 0.41, 0.72], lift: [0.06, 0.07, 0.12], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.88], sideTint: [0.8, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffd49a", sunI: 4.6, sky: "#cfe0f4", ground: "#7a6a5a", hemiI: 0.7,
  fog: "#e8d0c0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: the same corner re-lit pop-art: a hot yellow key, magenta / violet shade
const meme = mk(street, { lit: [2.5, 2.0, 1.1], shade: [0.48, 0.12, 0.52], lift: [0.05, 0.01, 0.06], term: 0.05,
  charTint: [1.08, 1.0, 0.88], sideTint: [1.1, 0.6, 1.2], charShade: 0.68, sunCol: "#fff0a0", sunI: 6.6, sky: "#ff8ad8", ground: "#5a1a6a", hemiI: 0.5, fog: "#ff9ac8" });
// Brain HQ: dim warm practicals, a cool monitor spill
const hq = mk(gold, { ...SUN_HQ, lit: [1.6, 1.3, 0.95], shade: [0.2, 0.2, 0.42], lift: [0.04, 0.035, 0.06], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.96, 0.9], sideTint: [0.82, 0.88, 1.06], charShade: 0.86, charGrad: 0.06, sunCol: "#ffcf8a", sunI: 3.4, sky: "#d8c8e8", ground: "#5a4a4a", hemiI: 0.8,
  fog: "#5a4a5a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// "False alarm.": a dim, sad red wash (not a full emergency: sheepish)
const alarm = mk(hq, { lit: [1.7, 0.95, 0.85], shade: [0.3, 0.12, 0.22], lift: [0.05, 0.02, 0.03], charTint: [1.06, 0.9, 0.88], sideTint: [1.1, 0.7, 0.8], sunCol: "#ff8a7a", sunI: 3.0, sky: "#e8a0a8", fog: "#5a2a3a" });
// the lab in the late afternoon: the low sun through the blinds from screen-left, blue shade
// QA fix: warmer + brighter (it read murky grey-beige)
const lab = mk(gold, { ...SUN_LAB, lit: [2.15, 1.68, 1.08], shade: [0.3, 0.36, 0.6], lift: [0.06, 0.06, 0.08], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.04, 0.97, 0.88], sideTint: [0.82, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffcf8a", sunI: 5.2, sky: "#d8e8f8", ground: "#8a8a80", hemiI: 0.75,
  fog: "#e8dcd0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN: the dark, cool scanner room (the "sun" nearly off: the scanner + the screen light the room)
const scan = mk(lab, { lit: [0.6, 0.85, 1.3], shade: [0.07, 0.1, 0.28], lift: [0.014, 0.022, 0.065], term: 0.08,
  charTint: [0.9, 0.96, 1.06], sideTint: [0.7, 0.85, 1.2], charShade: 0.78, sunCol: "#8ad0ff", sunI: 0.6, sky: "#3a5a9a", ground: "#101830", hemiI: 0.6, fog: "#141c3a" });
// the fact-check office: dark cool, a HOT orange back-rim from the frontal panels
const front = mk(gold, { ...SUN_FRONT, lit: [1.9, 1.25, 0.7], shade: [0.08, 0.1, 0.28], lift: [0.015, 0.02, 0.06], term: 0.07, lambert: 0.3, sideK: 0.86,
  charTint: [0.98, 0.95, 0.96], sideTint: [0.7, 0.82, 1.16], charShade: 0.8, charGrad: 0.06, sunCol: "#ffa84a", sunI: 3.6, sky: "#4a4a8a", ground: "#141830", hemiI: 0.7,
  fog: "#1e1e40", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the street corner at dusk: the sun nearly down, rosy, long blue shade, warm lamps
const dusk = mk(street, { ...SUN_DUSK, lit: [1.7, 1.1, 0.95], shade: [0.26, 0.27, 0.56], lift: [0.05, 0.05, 0.1], charTint: [1.02, 0.92, 0.92], sideTint: [0.76, 0.84, 1.14],
  sunCol: "#ff9a7a", sunI: 3.2, sky: "#a8a8e0", ground: "#4a3a4a", hemiI: 0.7, fog: "#c8a0b0" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  street: L(street, streetSky, 1.06, 20, 120, [0.07, 0.05, 0.035]),
  meme: L(meme, memeSky, 1.26, 20, 120, [0.05, 0.02, 0.04]),
  hq: L(hq, hqSky, 1.04, 12, 60, [0.03, 0.025, 0.02]),
  alarm: L(alarm, hqSky, 1.04, 12, 60, [0.04, 0.012, 0.015]),
  lab: L(lab, labSky, 1.1, 12, 60, [0.045, 0.034, 0.02]),
  scan: L(scan, scanSky, 1.06, 12, 60, [0.008, 0.014, 0.035]),
  front: L(front, frontSky, 1.06, 12, 60, [0.02, 0.012, 0.01]),
  dusk: L(dusk, duskSky, 1.04, 20, 120, [0.035, 0.022, 0.03]),
};
