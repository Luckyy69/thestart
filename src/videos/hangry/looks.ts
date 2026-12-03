// "Hangry" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; copied from chili and re-pointed). The colour arc: "cafe" the golden late-afternoon CAFÉ TERRACE (a honey low
// sun raking ACROSS the terrace from screen-left, long table + chair shadows, blue shade, warm haze) -> "hq" Brain HQ (dim, warm,
// the tank's golden syrup glow) -> "alarm" ("panics" 128-136 + the LEVER 246-254: a RED wash, faces readable) -> HARD CUT "meme"
// (pop-art rage: hot red-orange key, magenta-navy shade) -> "cafe" (deadpan) -> THE TURN (446, under NAPKIN WIPE 1) "lab": BLUE
// DUSK everywhere, ONE warm lamp over the table (a pool of honey light on the couple + the dolls) -> NAPKIN WIPE 2 -> "dusk" the
// café again, the sun almost down: a rosy-orange low key, deep blue shade, the string lights + the café window glowing.
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   cafe : cafe = meme = dusk (shots 1, 5, 6, 9; SUN_FROM 5:1, 6:1, 9:1). Low (9 deg) from screen-left, a little behind the camera.
//   hq   : hq = alarm (shots 2, 3, 4; SUN_FROM 3:2, 4:2). Interior: the sets' own rigs do the work (a soft high key).
//   lab  : lab (shots 7, 8; SUN_FROM 8:7). The "sun" = the warm lamp, high over the table (the window is the blue fill).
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

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldSky = { c: ["#ffd08a", "#ffbc80", "#f2b0a0", "#9ab4e0", "#5a86d0"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#ff8a5a", "#e8687a", "#9a5a9a", "#3a3a88", "#141c4c"], e: [0, 3, 9, 22, 50] };
const labSky = { c: ["#f0a890", "#9a7ab0", "#4a5a9a", "#22306a", "#0e1638"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#fff27a", "#ffb84a", "#ff6a5a", "#7a3ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const headSky = { c: ["#6a3a2a", "#5a2e30", "#46243a", "#2e1a34", "#1a1024"], e: [0, 4, 12, 26, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "cafe" | "hq" | "lab";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
// QA-B #18: the lab "sun" (the lamp) now comes from high BEHIND the couple: the bench front, the rug + the floor in front fall
// into the blue shade, the table top + the couple's shoulders catch the warm key
export const SUN_BEARING: Record<SunKey, number> = { cafe: 165, hq: 150, lab: 268 };
export const SUN_EL: Record<SunKey, number> = { cafe: 9, hq: 22, lab: 55 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { cafe: "cafe", meme: "cafe", dusk: "cafe", hq: "hq", alarm: "hq", lab: "lab" };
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
/** solved from the OWNER shot of each group (SUN_FROM: 5, 6, 9 use shot 1's sun; 3, 4 use 2's; 8 uses 7's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_CAFE = sunOf(1, "cafe"), SUN_HQ = sunOf(2, "hq"), SUN_LAB = sunOf(7, "lab");
// the golden café terrace: a honey low sun across the terrace, BLUE shade
const cafe = mk(gold, { ...SUN_CAFE, lit: [1.95, 1.5, 1.0], shade: [0.24, 0.31, 0.64], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#6a5a4a", hemiI: 0.55,
  fog: "#b8b4d8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the café at DUSK (the button): the sun almost down, rosy-orange key, deep blue shade
// QA-B #20: clearly LATER than "cafe": a rosy (not orange) low key, a DEEP blue shade + cool ambient
const dusk = mk(cafe, { lit: [0.98, 0.56, 0.64], shade: [0.05, 0.065, 0.31], lift: [0.014, 0.016, 0.07], term: 0.06, charTint: [1.04, 0.86, 0.88], sideTint: [0.62, 0.7, 1.18],
  charShade: 0.76, sunCol: "#ff6a6a", sunI: 2.6, sky: "#5a5cb0", ground: "#2a2240", hemiI: 0.55, fog: "#4a4a90" });
// Brain HQ: dim + warm (the tank's golden syrup glow)
const hq = mk(gold, { ...SUN_HQ, lit: [1.8, 1.5, 1.15], shade: [0.26, 0.24, 0.46], lift: [0.04, 0.035, 0.065], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.02, 0.97, 0.9], sideTint: [0.84, 0.86, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffe0b0", sunI: 3.4, sky: "#e8c8b8", ground: "#3a2a34", hemiI: 0.7,
  fog: "#3a2a3a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// RED ALARM: a red wash, maroon shade, faces readable
const alarm = mk(hq, { lit: [2.2, 1.2, 1.0], shade: [0.34, 0.1, 0.16], lift: [0.06, 0.015, 0.025], charTint: [1.1, 0.9, 0.86], sideTint: [1.12, 0.66, 0.72], charShade: 0.82,
  sunCol: "#ff9a80", sky: "#ff7a6a", ground: "#3a0a12", fog: "#3a0a14" });
// THE PEAK: hot pop-art rage key, magenta-navy shade (the café sun)
const meme = mk(cafe, { lit: [2.5, 1.55, 1.0], shade: [0.46, 0.12, 0.5], lift: [0.03, 0.005, 0.05], term: 0.05,
  charTint: [1.08, 0.98, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff0a0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.42, fog: "#4a3a8a" });
// THE TURN: the lab at BLUE DUSK, one warm lamp key from above the table
const lab = mk(gold, { ...SUN_LAB, lit: [1.55, 1.12, 0.74], shade: [0.09, 0.14, 0.42], lift: [0.015, 0.03, 0.085], term: 0.07, lambert: 0.3, sideK: 0.86,
  charTint: [0.98, 0.95, 0.96], sideTint: [0.7, 0.84, 1.14], charShade: 0.82, charGrad: 0.06, sunCol: "#ffc27a", sunI: 4.0, sky: "#4a6ab0", ground: "#1e2238", hemiI: 0.8,
  fog: "#2a3a6a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender distance haze that only starts past each set's depth, so faces + text stay clean.
export const LOOKS: Record<Look, LookDef> = {
  cafe: L(cafe, goldSky, 1.06, 30, 220, [0.035, 0.026, 0.014]),
  hq: L(hq, headSky, 1.06, 16, 80, [0.04, 0.03, 0.022]),
  alarm: L(alarm, headSky, 1.1, 16, 80, [0.05, 0.012, 0.012]),
  meme: L(meme, memeSky, 1.28, 14, 90, [0.03, 0.02, 0.045]),
  lab: L(lab, labSky, 1.04, 16, 120, [0.012, 0.016, 0.034]),
  dusk: L(dusk, duskSky, 1.08, 20, 180, [0.03, 0.016, 0.032], false, 8, 0.93),
};
