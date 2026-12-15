// "Brainfuel" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 3 uses shot 1's view). Every key
// is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (in the living room only the WINDOW shows the sky; the control room is
// closed: its sky is never seen). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint /
// sideTint / charShade tint the character cards (CHAR).
// THE DISCS (world.ts): sunDisc / moonDisc = 0..1 alphas (world's far sprites). The living-room window paints its OWN sun disc (sets_room
// discAt: inside the pane from every room camera, low above the sill, SINKING BELOW IT at THE TURN: story sunAt), so world's sprites stay 0.
//
// The colour arc (agent a pass; the window's sky / sun follow sets_room skyGoldAt / discAt, the visible glows lightfx_place):
//   "golden" THE LIVING ROOM at golden hour (frame 0 = THE LOOP): a LOW warm sun through the big window (LIV_SUN_BEARING / EL: from the
//            back = warm rims + long golden window patches across the sofa + the rug toward the lens), BLUE SHADE, warm haze + motes, THE SUN
//            DISC low IN the window. Never murky: both faces read.
//   "lamp"   THE LIVING ROOM after THE TURN (304-320 ramp; 544-752): blue hour outside (the window a deep blue, rooftop windows lit), THE FLOOR
//            LAMP the warm key from screen-left (LIV_LAMP_BEARING / EL), a cool BLUE PHONE-GLOW on BEAN's face (lightfx), soft blue shade.
//            Readable, never black.
//   "ctrl"   THE CONTROL ROOM (342-544): everything ALWAYS ON: the monitor wall's cool cyan-blue light from behind Brainy (CT_KEY_*) + the
//            warm wall bulbs + the pink "ON" neon; cosy, bright enough, never dark.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, LIV_SUN_BEARING, LIV_SUN_EL, LIV_LAMP_BEARING, LIV_LAMP_EL, CT_KEY_BEARING, CT_KEY_EL } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees; the living-room window; the control room never shows its sky) ----
const goldSky = { c: ["#ffb060", "#ffc880", "#f8b8a0", "#b8a8d8", "#7a8ad0"], e: [0, 3.5, 10, 24, 55] };
const blueSky = { c: ["#6a6ab8", "#4a5aa8", "#3a4a98", "#2e3c84", "#243070"], e: [0, 3.5, 10, 24, 55] };
const ctrlSky = { c: ["#3a3466", "#3a3466", "#3a3466", "#3a3466", "#3a3466"], e: [0, 3.5, 10, 24, 55] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "lamp" | "ctrl";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
// (a, contract note for the lead) THE KEYS' EFFECTIVE GEOMETRY: the golden sun keeps LIV_SUN_BEARING but lights the room from EL_SUN_LIGHT
// (the painted disc stays LOW in the pane: sets_room discAt): at LIV_SUN_EL 7 the light through the window flew over the sofa and landed on
// the front wall behind every lens (no visible window patch). At 30 deg the pane's light falls across the sofa's back cushions + seat front
// and the floor toward the lens. The floor lamp is INSIDE the closed room, so the world key cannot be it: the "lamp" key comes from
// LAMP_KEY_BEARING (front-left, behind the lenses: the closed shell blocks it, so it never throws a warm patch in through the window) and the
// lamp's warmth is lightfx's (its glow, pools and wall wash); shade / lift / bounce make the room read in lamp light.
const EL_SUN_LIGHT = 30, LAMP_KEY_BEARING = 120;
void LIV_SUN_EL; void LIV_LAMP_BEARING;
export const SUN_BEARING: Record<SunKey, number> = { sun: LIV_SUN_BEARING, lamp: LAMP_KEY_BEARING, ctrl: CT_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: EL_SUN_LIGHT, lamp: LIV_LAMP_EL, ctrl: CT_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", lamp: "lamp", ctrl: "ctrl" };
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
// Both living-room shots freeze their key from SHOT 1's mean view (story SUN_FROM 3 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), LAMP = sunOf(1, "lamp"), CTK = sunOf(2, "ctrl");
// THE LIVING ROOM at golden hour: a warm low sun back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.6, 1.05], shade: [0.64, 0.54, 0.64], lift: [0.1, 0.065, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE LIVING ROOM in lamp light: the warm floor lamp key from screen-left, blue-hour fill, soft blue shade (readable, never black)
const lamp = mk(golden, { ...LAMP, lit: [1.7, 1.35, 1.0], shade: [0.6, 0.5, 0.6], lift: [0.1, 0.07, 0.07], sunCol: "#ffd090", sunI: 2.4, sky: "#8a98e0", ground: "#4a3a5a",
  hemiI: 0.95, fog: "#4a4a8a", charTint: [1.0, 0.96, 0.98], sideTint: [0.9, 0.94, 1.1] });
// THE CONTROL ROOM: the monitor wall's cool light + warm bulbs (never dark)
const ctrl = mk(lamp, { ...CTK, lit: [1.4, 1.5, 1.7], shade: [0.42, 0.4, 0.62], lift: [0.08, 0.07, 0.12], sunCol: "#c8e8ff", sunI: 2.2, sky: "#c8c0ff", ground: "#3a2a5a",
  hemiI: 0.95, fog: "#3a3466", charTint: [0.98, 0.98, 1.02], sideTint: [0.92, 0.94, 1.08] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** the discs per look (world's sprites stay 0: the living-room window paints its own sun disc; the control room shows no sky) */
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const D_GOLD: Discs = { sunDisc: 0, discAz: SUN.az, discEl: SUN.el, moonDisc: 0, moonAz: 0, moonEl: -8 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_GOLD, 6),
  lamp: L(lamp, blueSky, 1.06, 30, 200, [0.16, 0.1, 0.06], D_NONE, 6),
  ctrl: L(ctrl, ctrlSky, 1.08, 30, 200, [0.08, 0.1, 0.14], D_NONE, 6),
};
