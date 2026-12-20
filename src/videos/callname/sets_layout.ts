// OWNER: agent a (sets). "Callname": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_beach never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BOARD_Y, BOARD_Z0, BOARD_Z1, BOARD_HW, SAND_Y, SEA_Z, SEA_Y, KIOSK_C,
  KIOSK_R, KIOSK_H, AWNING_Y, AWNING_R, LANTERNS, LANTERN_R, UMBRELLAS, UMB_Y, BALLS, CROWD, CROWD_HEAD_Y, BEAN_SPOT, PAL_FAR, PAL_FAR4, PAL_NEAR,
  sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to BEACH) ----------------
/** THE BOARDWALK (local to BEACH; every shot). Yours: a busy SEASIDE PROMENADE at GOLDEN HOUR, looking toward -z (the sea + the low sun):
 *  THE DECK (boardY, z boardZ0 (the sea-side edge: a soft ROUNDED deck lip, NO railing, NO posts) .. boardZ1, x +-boardHW: wide warm wooden
 *  planks running along x, soft plank seams + round nail dots, never noisy); THE SAND (sandY below the deck from boardZ0 down to the waterline
 *  seaZ: pale soft dunes); THE SEA (seaY beyond seaZ to the horizon: turquoise, soft ROUND wave crests rolling in (foam blobs, loop-safe), a
 *  glittering sun path (lightfx adds the glow)); THE KIOSK (kiosk / kioskR / kioskH: a ROUND ice-cream hut: a round drum, a round serving
 *  window facing +z with a warm inside, a domed roof, a SCALLOPED round striped AWNING (awningY / awningR); NO text, no brands, no posts) +
 *  THE LANTERN STRING (lanterns: globe centres, radius lanternR: ROUND globes hung under the awning's front scallops on short round caps, pale
 *  OFF -> warm glowing ON per globe (story lanternOn(t, i)): they switch on one by one 394-407 (THE TURN's cause, with THE SUN touching the sea)
 *  and off 766-778 (THE LOOP); their glow + pools are lightfx's); THE UMBRELLAS (umbrellas: [x, z, canopy r, colour]: round striped DOME
 *  canopies on the sand, canopy centre umbY above the sand; their poles far in the background, never near anyone's hip line on screen); BEYOND:
 *  soft round clouds, seagull silhouettes as soft "m" puffs (loop-safe drift), THE SUN DISC (story sunDiscPt(t)): it sinks onto the horizon
 *  394-412 (sunDipAt) and the SEA must occlude its lower half cleanly. DUSK (story dusk(t)): the sky + sea warm to a bright peach-lilac, the
 *  lanterns carry the warmth. The SKY is world's dome (looks.ts colours). THE CROWD (crowd, crowdHeadY: sets_cn_crowd.ts): generic cartoon
 *  bean-head beach-goers (t-shirts with sleeves, knee shorts, sun hats; mittens only, arms relaxed at the sides; standing, chatting: a gentle
 *  loop-safe bob + head tilt; NEVER kneeling or sitting; their blank speech puffs are fx's). Keep clear: BEAN's spot (beanSpot) + his stroll
 *  (x -0.9 .. 0.2), PAL's spots + his shot-4 walk (palFar, palFar4 -> palNear), every camera, the watermark corner (inWatermark: plain sky /
 *  sea only). Loop-safe idles only (cyc()). The beach balls are props' (balls). LEAD PLACEHOLDER: sets_beach.ts + sets_cn_crowd.ts. */
export const BEACHD = {
  groundY: GROUND_Y, boardY: BOARD_Y, boardZ0: BOARD_Z0, boardZ1: BOARD_Z1, boardHW: BOARD_HW, sandY: SAND_Y, seaZ: SEA_Z, seaY: SEA_Y,
  kiosk: KIOSK_C, kioskR: KIOSK_R, kioskH: KIOSK_H, awningY: AWNING_Y, awningR: AWNING_R, lanterns: LANTERNS, lanternR: LANTERN_R,
  umbrellas: UMBRELLAS, umbY: UMB_Y, balls: BALLS, crowd: CROWD, crowdHeadY: CROWD_HEAD_Y, beanSpot: BEAN_SPOT, palFar: PAL_FAR, palFar4: PAL_FAR4,
  palNear: PAL_NEAR, sun: sunDiscPt(0), keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all five shots are THE BOARDWALK) */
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
/** THE BOARDWALK's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
