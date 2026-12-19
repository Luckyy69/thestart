// "Pitbull" per-look light rigs (OWNER: agent a, sets + looks). The light follows the story: sunny MIAMI-WARM golden for the contest + the
// prank (THE MAP, MIAMI), a warm afternoon in THE DEN, crisp ICY-BLUE Alaskan daylight with a LOW SUN DISC for Kodiak (THE ISLE hook,
// THE RUNWAY, THE TOWN), warm STAGE lights in THE HANGAR, a golden SUNSET for the payoff (THE ISLE; "sunset" -> "icy" 1612-1640 = THE LOOP).
// Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes
// the key per shot from the shot's mean view direction (story SUN_FROM: 4, 5 use shot 2's view; 7 uses 3's; 11 uses 1's). THE ISLE keys are
// PINNED TO A WORLD BEARING (ISLE_SUN_* / ISLE_SET_*) and their camera-relative az is SOLVED from shot 1's mean view, so the sun (and its disc)
// sits in the same spot at THE LOOP (11 == 1).
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is ON in "icy" (low, pale gold, screen-left behind Pitbull in C1hook, clear of the hook band) and
// "sunset" (big + orange on the horizon); OFF elsewhere (sets may paint their own).
// LEAD PLACEHOLDER: agent a TUNES every look (faces bright + readable, never murky; strong colour contrast; premium + cinematic):
//   "icy"     crisp cold daylight: a low pale-gold sun (long blue shadows on the snow), a clear cyan-to-deep-blue sky, cool fill, sparkling snow.
//   "golden"  sunny Miami-warm golden hour: a warm low sun, saturated sky (peach -> turquoise), warm bounce, deep teal shade.
//   "warm"    THE DEN: warm afternoon sun through the window (a soft warm key from screen-left), cosy warm fill, faces bright.
//   "stage"   THE HANGAR: warm stage key from the front-top + coloured rim pools (pink / gold / cyan, beat-pulsed by lightfx), a darker (never
//             black) hangar behind, faces BRIGHT.
//   "sunset"  THE PAYOFF: a big orange sun on the horizon behind the island, a pink-violet sky, a warm rim on Pitbull, the store glowing.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, camAt, ISLE_SUN_BEARING, ISLE_SUN_EL, ISLE_SET_BEARING, ISLE_SET_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden, dayP = LIGHTS.day;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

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

// ---- skies (on-screen colours, elevation stops in degrees) ----
const icySky = { c: ["#e8f4ff", "#bfe2fa", "#8cc8f2", "#4f9be0", "#2a6ac8"], e: [0, 3, 9, 22, 55] };
const goldSky = { c: ["#ffc070", "#ffb48a", "#ffb4a8", "#7ac8e8", "#2a90d8"], e: [0, 3.5, 10, 24, 55] };
const warmSky = { c: ["#ffe0a8", "#ffd09a", "#f8c8b0", "#a8c8f0", "#6aa0e8"], e: [0, 4, 10, 24, 55] };
const stageSky = { c: ["#3a2a4a", "#3a2a4a", "#2e2440", "#262038", "#201a30"], e: [0, 4, 10, 24, 55] };
const sunsetSky = { c: ["#ffb050", "#ff8a5a", "#f07088", "#a060a8", "#4a4a98"], e: [0, 3, 9, 22, 55] };

// ---- light presets ----
// (fix) the KEY light stands HIGH (short soft shadow pools under things: no long hard light bands / shadow slabs on the snow or the sea);
// the DISC stays low on the horizon (D_ICY / D_SET)
const ISLE_SUN = { az: azFor(1, ISLE_SUN_BEARING), el: 34 }, ISLE_SET = { az: azFor(1, ISLE_SET_BEARING), el: 30 };
const icy = mk(dayP, { ...ISLE_SUN, lit: [1.5, 1.44, 1.36], shade: [0.5, 0.62, 0.92], lift: [0.08, 0.1, 0.14], term: 0.08, lambert: 0.32, sideK: 0.84,
  charTint: [1.0, 0.99, 1.0], sideTint: [0.88, 0.94, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#fff0d8", sunI: 3.0, sky: "#bfe2fa", ground: "#8a9ab8", hemiI: 1.0,
  fog: "#d8ecfa", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const golden = mk(goldP, { az: 40, el: 14, lit: [2.0, 1.6, 1.12], shade: [0.55, 0.6, 0.82], lift: [0.1, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.94], sideTint: [0.86, 0.92, 1.06], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc07a", sunI: 3.2, sky: "#9ad0f0", ground: "#6a8a5a", hemiI: 0.95,
  fog: "#ffd0a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const warm = mk(golden, { az: -55, el: 22, lit: [1.9, 1.55, 1.15], shade: [0.62, 0.6, 0.72], lift: [0.12, 0.1, 0.09], sunCol: "#ffd090", sunI: 2.6, sky: "#f0d8c0", ground: "#a87a5a", hemiI: 1.1, fog: "#f4d8b0" });
const stage = mk(golden, { az: 160, el: 38, lit: [1.85, 1.5, 1.3], shade: [0.5, 0.45, 0.7], lift: [0.1, 0.07, 0.12], sunCol: "#ffd8a8", sunI: 2.6, sky: "#8a6aa8", ground: "#3a2a44", hemiI: 1.0, fog: "#3a2a4a",
  charTint: [1.0, 0.97, 0.98], sideTint: [0.96, 0.88, 1.06] });
const sunset = mk(golden, { ...ISLE_SET, lit: [2.1, 1.45, 0.95], shade: [0.55, 0.5, 0.85], lift: [0.12, 0.08, 0.1], sunCol: "#ff9a5a", sunI: 3.2, sky: "#c08ac0", ground: "#7a6a8a", hemiI: 1.0, fog: "#ffa888" });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
const D_ICY: Discs = { sunDisc: 1, discAz: azFor(1, ISLE_SUN_BEARING), discEl: ISLE_SUN_EL };
const D_SET: Discs = { sunDisc: 1, discAz: azFor(1, ISLE_SET_BEARING), discEl: ISLE_SET_EL };
const D_OFF: Discs = { sunDisc: 0, discAz: 0, discEl: 5 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  icy: L(icy, icySky, 1.08, 40, 700, [0.08, 0.1, 0.14], D_ICY, 8),
  golden: L(golden, goldSky, 1.12, 40, 600, [0.14, 0.1, 0.06], D_OFF, 8),
  warm: L(warm, warmSky, 1.1, 12, 80, [0.14, 0.1, 0.07], D_OFF, 6),
  stage: L(stage, stageSky, 1.12, 20, 120, [0.12, 0.08, 0.12], D_OFF, 8),
  sunset: L(sunset, sunsetSky, 1.14, 40, 700, [0.16, 0.08, 0.08], D_SET, 8),
};
