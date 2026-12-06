// "Puppet Fingers" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "sun" (BEAN's KITCHEN in the LOW MORNING SUN through the window behind-left: a gold window pool across the table +
// floor, long shadows toward the camera, blue shade) -> IRIS "stage" (THE PUPPET THEATRE: the low warm FLOOD from the stage-left wing
// lamp (sets TH_FLOOD) shaped by lightfx's GOBO to the stage house, warm FOOTLIGHTS, a blue house, haze) -> **THE TURN (469-481, still
// camera) "spot": the stagehand's LEVER kills the footlights; the gobo irises down onto the RING puppet while the key rises to the
// SPOTLIGHT's angle (SPOT_L -> the ring puppet): a hard warm-white round pool + the beam in the haze; everything else deep blue-violet
// (a cool fill: every face still reads)** -> HARD CUT "lamp" (the kitchen at DUSK: a red sun sunk on the roofline, deep blue shade, the
// DESK LAMP the warm key (lightfx pool + the lamp in frame); BEAN neutral, never orange) -> HARD CUT "meme" (THE PEAK: punchier + more
// saturated; the CARDS stay near-neutral: the drawn flush carries the red) -> HARD CUT "spot" (the knot + the button) -> HARD CUT "lamp".
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   sun   : sun (shots 1, 2; SUN_FROM 2:1). Low (12 deg) through the kitchen window behind-left: the pool lands on the table's far half.
//   dusk  : lamp + meme (shots 6, 7, 10; SUN_FROM 7:6, 10:6). Very low (5 deg), from behind-left: a red sliver; the lamp is lightfx.
//   flood : stage (shots 3, 4, 5's start; SUN_FROM 4:3). Low (16 deg) from the stage-LEFT wing, a touch in FRONT (bearing 168: the
//           camera-facing faces of the signs, the apron + the backdrop stay on the lit side), long puppet shadows to screen-right.
//   spot  : spot (5 after the ramp, 8, 9; SUN_FROM 8:5, 9:5). The SPOTLIGHT's own direction: from SPOT_L (-1.85, 3.4, -0.8) down onto
//           the ring puppet's feet (0.45, 0.8, -1.5): bearing 163, 47 deg: hard shadows down + right + back, away from the fixture.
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

// ---- skies (on-screen colours, elevation stops in degrees; seen through the kitchen window; the theatre has none) ----
const sunSky = { c: ["#ffe0a0", "#ffd49a", "#f8c8a8", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#ff8a5a", "#e8708a", "#8a6ab8", "#3a4a90", "#1a2458"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffb05a", "#ff8a6a", "#c86aa8", "#5a5ab8", "#2a2a70"], e: [0, 3, 9, 22, 50] };
const stageSky = { c: ["#3a2030", "#2a1828", "#201424", "#181020", "#100a18"], e: [0, 3, 9, 22, 50] };
const spotSky = { c: ["#1a1838", "#141430", "#101028", "#0c0c20", "#080818"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "sun" | "dusk" | "flood" | "spot";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = straight
 *  ahead of a camera looking -z (behind the back wall), 180 = screen-left, 90 = behind the camera. */
// (QA fix A8, GLOBAL for 5 + 8-9) spot = the line from the (moved) fixture SPOT_AT (-2.4, 3.2, -0.5) to the ring puppet's chest
// (0.5, 1.3, -1.5): the pool's light really comes out of the visible fixture (no lit wedge on the proscenium header beyond it)
export const SUN_BEARING: Record<SunKey, number> = { sun: 235, dusk: 215, flood: 168, spot: 161 };
export const SUN_EL: Record<SunKey, number> = { sun: 12, dusk: 5, flood: 16, spot: 32 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { sun: "sun", lamp: "dusk", meme: "dusk", stage: "flood", spot: "spot" };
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
const SUN_SUN = sunOf(1, "sun"), SUN_DUSK = sunOf(6, "dusk"), SUN_FLOOD = sunOf(3, "flood"), SUN_SPOT = sunOf(5, "spot");
// the kitchen in the low morning sun: a gold window pool + blue shade; the cards near-neutral (no orange face, no backlit read)
const sun = mk(gold, { ...SUN_SUN, lit: [2.05, 1.58, 1.06], shade: [0.52, 0.57, 0.86], lift: [0.06, 0.065, 0.1], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.88, 0.92, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#ffcf8a", sunI: 4.4, sky: "#c8d8f0", ground: "#6a5a4a", hemiI: 0.8,
  fog: "#e8c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the kitchen at dusk: a red sun sliver, deep blue shade; the desk lamp (lightfx) the warm key; BEAN neutral + readable
const lamp = mk(sun, { ...SUN_DUSK, lit: [1.55, 0.98, 0.82], shade: [0.34, 0.38, 0.68], lift: [0.05, 0.05, 0.1], sunCol: "#ff9a6a", sunI: 2.2, sky: "#4a5aa0", ground: "#2a2440", hemiI: 0.7,
  charTint: [1.0, 0.98, 0.98], sideTint: [0.86, 0.9, 1.08], charShade: 0.88, charGrad: 0.05, fog: "#2a2a54" });
// THE PEAK: punchier + more saturated; the cards stay near-neutral (the drawn red face carries the heat; never an orange light on it)
const meme = mk(lamp, { lit: [1.95, 1.3, 0.98], shade: [0.42, 0.4, 0.74], lift: [0.05, 0.04, 0.09], term: 0.05,
  charTint: [1.0, 0.99, 0.98], sideTint: [0.96, 0.95, 1.0], charShade: 0.92, charGrad: 0.03, sunI: 3.0, hemiI: 0.75, fog: "#3a2a5a" });
// THE PUPPET THEATRE, warm: the wing flood (gobo'd to the stage house) + the footlights (lightfx); the house in blue shade
const stage = mk(gold, { ...SUN_FLOOD, lit: [1.95, 1.45, 1.02], shade: [0.44, 0.44, 0.76], lift: [0.05, 0.045, 0.085], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.88, 0.9, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc878", sunI: 3.8, sky: "#a89ac8", ground: "#5a3a3a", hemiI: 0.7,
  fog: "#3a2434", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN -> the SPOTLIGHT: a hard warm-white pool (the gobo), everything else deep blue-violet with a cool fill (faces + signs read)
const spot = mk(stage, { ...SUN_SPOT, lit: [2.5, 2.3, 1.95], shade: [0.23, 0.23, 0.52], lift: [0.03, 0.03, 0.075], term: 0.05, sunCol: "#fff2d8", sunI: 5.0, sky: "#3a3a80", ground: "#1a1430", hemiI: 0.45,
  charTint: [0.97, 0.98, 1.03], sideTint: [0.84, 0.88, 1.1], charShade: 0.86, charGrad: 0.05, fog: "#141030" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  sun: L(sun, sunSky, 1.08, 14, 70, [0.16, 0.11, 0.06]),
  lamp: L(lamp, duskSky, 1.04, 12, 60, [0.06, 0.04, 0.05]),
  meme: L(meme, memeSky, 1.2, 12, 60, [0.12, 0.07, 0.06]),
  stage: L(stage, stageSky, 1.08, 12, 60, [0.12, 0.08, 0.06]),
  spot: L(spot, spotSky, 1.08, 12, 60, [0.03, 0.03, 0.07]),
};
