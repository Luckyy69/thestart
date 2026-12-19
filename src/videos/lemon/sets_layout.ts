// OWNER: agent a (sets). "Lemon": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place module (kept here so sets_market never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, MK_X0, MK_X1, MK_END_Z, MK_FRONT_Z, LIGHT_ROWS, BULB_N, BULB_R, STALL_C,
  STALL_W, STALL_H, STALL_D, STALL_BACK_H, AWNING_Y, AWNING_D, BEAN_SEAT, PAL_SEAT, CRATE_C, INSIDE_C, INSIDE_R, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to MARKET) ----------------
/** THE MARKET STREET (local to MARKET; every shot). Yours: an OUTDOOR cartoon old-town market street looking toward -z (down the street to the
 *  low sun): warm COBBLES (groundY) from frontZ (behind every camera) to the far end endZ; HOUSE FRONTS on both sides (x0 / x1: 2-3 storey
 *  pastel houses, pitched roofs, framed windows with shutters, shop fronts with scalloped STRIPED AWNINGS (wall-mounted: NO poles), round
 *  trees in round planters, flower boxes; never text, never a sign on a pole); THE FAR END (endZ): the street opens onto a hazy little square
 *  + low far roofs, THE SUN DISC low over it (sun = sunDiscPt(): the visible light source, behind BEAN's left shoulder in C1hook, lightfx
 *  blooms it; DUSK (story dusk(t)): the far end + sky turn a soft BLUE, house windows light up warm (litWin), the disc sinks + reddens but stays
 *  visible); the SKY above the street is world's dome (looks.ts colours). THE STRING LIGHTS (rows = [a, b, sag] per string, bulbN round bulbs
 *  of radius bulbR on a FINE ink garland; cream glass off -> warm glowing on: story bulbOn(t, u) per bulb (u = its place along the string);
 *  their glow + pools are lightfx's). Keep clear: THE STALL (props': stall / stallW / stallH / stallD / backH / awningY / awningD), THE CRATE
 *  (crate), BEAN's stool (bean), PAL (pal), THE INSIDE BUBBLE (inside, shot 3), every camera, the watermark corner (inWatermark: plain sky / a
 *  plain house front only). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_market.ts. */
export const MARKETD = {
  groundY: GROUND_Y, x0: MK_X0, x1: MK_X1, endZ: MK_END_Z, frontZ: MK_FRONT_Z, rows: LIGHT_ROWS, bulbN: BULB_N, bulbR: BULB_R, stall: STALL_C, stallW: STALL_W,
  stallH: STALL_H, stallD: STALL_D, backH: STALL_BACK_H, awningY: AWNING_Y, awningD: AWNING_D, bean: BEAN_SEAT, pal: PAL_SEAT, crate: CRATE_C,
  inside: INSIDE_C, insideR: INSIDE_R, sun: sunDiscPt(), keyBearing: SUN_BEARING.sun,
};
export type { V3 };

// ---------------- the rig sun = the world's frozen sun (same formula as world.shotSun, looks.ts sunAz / sunEl) ----------------
const meanView = (id: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  const n = Math.hypot(fx, fz) || 1;
  return [fx / n, fz / n];
};
const wsCache = new Map<string, THREE.Vector3>();
/** the world's sun of a shot (unit, toward the sun) */
export const worldSun = (id: number) => {
  const look: Look = SHOTS[id - 1].look, key = id + look;
  let v = wsCache.get(key);
  if (v) return v;
  const L = LOOKS[look], [fx, fz] = meanView(SUN_FROM[id] ?? id);
  const az = THREE.MathUtils.degToRad(L.sunAz), el = THREE.MathUtils.degToRad(L.sunEl);
  const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
  v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
  wsCache.set(key, v);
  return v;
};

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      const r0 = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u0 = new THREE.Vector3().crossVectors(r0, fw);
      const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
      const r = r0.clone().multiplyScalar(cr).addScaledVector(u0, sr), u = u0.clone().multiplyScalar(cr).addScaledVector(r0, -sr);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still) true when a sphere (WORLD centre c, radius rad) would show inside THE
 *  WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots `ids`: dressing there is dropped */
export const inWatermarkOf = (ids: number[], c: THREE.Vector3, rad: number, still = false, hidden?: (cam: THREE.Vector3) => boolean) => {
  const key = ids.join(",") + (still ? "s" : "");
  let cams = WCAMS.get(key);
  if (!cams) { cams = camSamples(ids, 3, still); WCAMS.set(key, cams); }
  const d = new THREE.Vector3();
  for (const C of cams) {
    if (hidden && hidden(C.p)) continue;
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** every shot's watermark test (all five shots are THE MARKET STREET) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 3, 4, 5], c, rad);
/** a rig per look, blended through LOOK_RAMPS exactly like world.lookAt */
export const rigAt = <R extends Record<string, unknown>>(RIGS: Partial<Record<Look, R>>, id: number, f: number): R => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let R = RIGS[s.look] as R;
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2] || !RIGS[r[0]] || !RIGS[r[1]]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) R = mixRec(R, RIGS[r[1]] as R, g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) R = mixRec(RIGS[r[0]] as R, R, g);
  }
  return R;
};
/** THE MARKET's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
/** the string lights near the lens: 0 within NEAR_A m of the camera .. 1 past NEAR_B (sets_market shrinks those bulbs + fades the garland,
 *  lightfx fades their glow): a bulb right above a close camera would read as a big blurred disc at the frame top */
export const NEAR_A = 2.6, NEAR_B = 3.4;
export const bulbNearK = (camPos: THREE.Vector3, p: THREE.Vector3) => { const u = Math.max(0, Math.min(1, (camPos.distanceTo(p) - NEAR_A) / (NEAR_B - NEAR_A))); return u * u * (3 - 2 * u); };
