// "Right Ear" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from blink's golden / editdark / projector rigs): tune all four to RULE 3):
//   "golden"   THE STREET (1, 4 = THE LOOP): the LOW golden-hour sun (STREET_SUN_BEARING 240, el 7: from the back-left over the side avenue =
//              warm side / back light + rims on both beans): LONG shadows across the pavement, BLUE SHADE on the facade, warm haze + motes;
//              THE SUN DISC visible (world sunDisc ON; framed in C4meme / C1pair by the cam pass); faces warm + clean; BEAN's teal jacket and
//              the friend's coral top stay distinct.
//   "club"     THE CLUB (2): a soft high stage KEY (CLUB_KEY_BEARING / EL: no sun) + the neon's coloured fills (lightfx): violet-blue shade,
//              magenta + cyan rims, the dance floor's up-glow; faces clean + readable (cardGain), the scoreboard bright; never murky, never a
//              strobe.
//   "headdim"  THE FRIEND'S HEAD at 389 (one cut frame + the flicker): DIM + cosy dusk-blue, only a faint warm glow through the two small eye
//              windows (HEAD_SUN 262 / 8: a low backlight + haze); the workers + the plates still readable.
//   "yesneon"  THE TURN (389-397 on): THE "YES" NEON is ON: a warm pink-gold key from the LEFT room (screen-left: the neon + its pool, lightfx)
//              spilling over the partition into the right room, cooler blue in the right room's corners; the card + "YES!" + the plates
//              readable; no milky veil.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, STREET_SUN_BEARING, STREET_SUN_EL, CLUB_KEY_BEARING, CLUB_KEY_EL, HEAD_SUN_BEARING, HEAD_SUN_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldenSky = { c: ["#ffa060", "#ff8a5c", "#ec7a74", "#d07ea8", "#6a86d8"], e: [0, 3.5, 10, 24, 55] };
const clubSky = { c: ["#2a1a4a", "#2a1a4a", "#24163e", "#1e1236", "#180e2e"], e: [0, 3.5, 10, 24, 55] };   // never seen (a closed room)
const headSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "street" | "club" | "head";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { street: STREET_SUN_BEARING, club: CLUB_KEY_BEARING, head: HEAD_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { street: STREET_SUN_EL, club: CLUB_KEY_EL, head: HEAD_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "street", club: "club", headdim: "head", yesneon: "head" };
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
// Both street shots freeze their sun from SHOT 1's mean view (story SUN_FROM 4 -> 1): one az = one WORLD bearing (no swing at the loop).
// THE CLUB + THE HEAD from their own views (the headdim -> yesneon ramp only changes colour + strength + the fill).
const SUN_ST = sunOf(1, "street"), SUN_CL = sunOf(2, "club"), SUN_HD = sunOf(3, "head");
// THE STREET at golden hour: a warm low side / back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN_ST, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE CLUB: a soft high stage key + violet-blue shade (the neon colours are lightfx's)
const club = mk(golden, { ...SUN_CL, lit: [1.5, 1.3, 1.5], shade: [0.34, 0.28, 0.6], lift: [0.07, 0.05, 0.1], sunCol: "#ffe0f0", sunI: 2.2, sky: "#8a6ad8", ground: "#3a1a4a",
  hemiI: 0.9, fog: "#2a1a4a", charTint: [1.0, 0.96, 1.0], sideTint: [0.92, 0.88, 1.1] });
// THE HEAD, dim: a faint warm glow through the eye windows, dusk-blue shade
const headdim = mk(golden, { ...SUN_HD, lit: [0.85, 0.75, 0.75], shade: [0.24, 0.24, 0.42], lift: [0.04, 0.04, 0.07], sunCol: "#ffc890", sunI: 1.0, sky: "#5a6a9a", ground: "#1a2a3a",
  hemiI: 0.55, fog: "#2a3450", charTint: [0.98, 0.96, 1.0], sideTint: [0.88, 0.9, 1.08] });
// THE "YES" NEON ON: a warm pink-gold key from the left room + its pools (lightfx), cooler blue corners
const yesneon = mk(golden, { ...SUN_HD, lit: [1.8, 1.35, 1.25], shade: [0.56, 0.42, 0.56], lift: [0.1, 0.06, 0.08], sunCol: "#ffc8d8", sunI: 2.4, sky: "#9a8ac8", ground: "#2a2a40",
  hemiI: 0.85, fog: "#5a4a6a", charTint: [1.0, 0.96, 0.96], sideTint: [0.9, 0.92, 1.08] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON on the street (THE SUN DISC must be in frame at least once: C4meme / C1pair), OFF in THE CLUB + THE HEAD (the head paints its own
// sun in the eye-window views).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.1, 0.06], true, 6),
  club: L(club, clubSky, 1.08, 30, 200, [0.1, 0.06, 0.12], false, 8),
  headdim: L(headdim, headSky, 1.04, 20, 160, [0.05, 0.05, 0.07], false, 6, 1.1),
  yesneon: L(yesneon, headSky, 1.08, 30, 200, [0.12, 0.08, 0.09], false, 6),
};
