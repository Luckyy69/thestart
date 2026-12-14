// OWNER: agent a (sets). "Name Gone": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, SAM_L, SHAKE_C, FENCE_Z, HOUSE_X, STRING_POSTS, STRING_H, GRILL_C, PICNIC_C, GUEST_L,
  HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D, MIRROR_C, MIRROR_W, MIRROR_H, SERVE_C, SERVE_POLE_L, TICKET_C,
  EAR_DOOR_C, EAR_DOOR_D, EAR_WIN_C, MAIL_SLOT_C, TRAY_C, CABINET_L, CABINET_W, CABINET_D, CABINET_H, WK_MIRROR_L, WK_DELI_L, WK_TRAY_L,
  WORK_LAMP_C, SPOT_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARTY (local to YARD; shots 1, 3, 5). Yours: a FULL, CLOSED backyard at golden hour (never a floating box set): THE LAWN (groundY, a
 *  soft mown green with darker stripes, daisies), THE BACK FENCE at fenceZ (honey wooden boards, a dark green HEDGE + 2-3 round trees in
 *  front of it, the neighbours' LOW roofs + treetops beyond), THE LOW SUN over the fence (sunBearing: world draws the disc; keep that sky
 *  OPEN + low (rooftops low) so the disc sits in clear sky BETWEEN BEAN's and Sam's heads in C1hook and in C1sam; never behind a head,
 *  never under the hook band, never in the watermark corner), THE HOUSE's back wall screen-left (houseX: cream weatherboards, a patio door +
 *  warm windows (no words), a terracotta patio, a few pots), THE STRING-LIGHT POLES at stringPosts (wooden poles, wires zig-zagging between
 *  them at ~stringH with a soft sag: body hangs the bulbs on your wire curve: export it as YARD_WIRES from sets_yard), side fences + shrubs
 *  closing the garden left + right. Keep clear: BEAN at bean + SAM at sam (0.75 m round each: the handshake, the point, the FOLLOW sign high
 *  screen-right of BEAN), the grill (grill + 0.5 m: body's), the picnic table (picnic: body's), the guests (guests + 0.4 m). Nothing tall
 *  or bright under the hook band in C1hook (top 12-29 %), nothing in the watermark corner. Loop-safe sway only (cyc()). */
export const YARDD = {
  groundY: GROUND_Y, bean: BEAN_L, sam: SAM_L, shake: SHAKE_C, fenceZ: FENCE_Z, houseX: HOUSE_X, stringPosts: STRING_POSTS, stringH: STRING_H,
  grill: GRILL_C, picnic: PICNIC_C, guests: GUEST_L, wallT: WALL_T, sunBearing: SUN_BEARING.yard,
};
/** THE REHEARSAL ROOM (local to HEAD; shots 2 + 4). Yours: a ROUND, cosy BACKSTAGE DRESSING ROOM inside his skull (plum-and-gold quilted wall
 *  panels with gold trim: cute, never anatomical: no brain folds, no veins; a DOMED ribbed ceiling peaking at ceil; a warm wood floor + a
 *  round rug; a front wall behind every camera; NO floating box set), THE TWO ROUND EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD
 *  across: brass rims, soft lash awnings; OUTSIDE the party seen from inside his head (a warm soft-focus painted view: Sam's blurry teal
 *  shape, string lights) + THE LOW SUN behind them (sunBearing) = a visible source), THE EAR DOOR's round FRAME in the right wall (earDoor,
 *  earDoorD: the opening + a brass frame; body draws the door leaf + porthole glass) and behind it THE EAR HALL (a short, dusty-pink round
 *  corridor curving away to a soft glow = his ear: the bubble flies down it to the porthole; lit, painted, never a fleshy tube: a cosy
 *  corridor with gold trim), the wall bracket + rail for the spotlight (spot) + the work lamp's ceiling cord (workLamp), a recess behind the
 *  mirror (mirror) + the wall under the mail slot (slot) + the tray bracket (tray); dressing (a costume rail, a star on a hook, framed blank
 *  posters (no words), a stool). Keep clear: the worker's spots (wkMirror / wkDeli / wkTray + 0.5 m), the "NOW SERVING" pole + sign (serve),
 *  the ticket post (ticket), the cabinet (cabinet), the watermark corner. */
export const HEADD = {
  groundY: GROUND_Y, x0: HD_X0, x1: HD_X1, backZ: HD_BACK_Z, frontZ: HD_FRONT_Z, ceil: HD_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  mirror: MIRROR_C, mirrorW: MIRROR_W, mirrorH: MIRROR_H, serve: SERVE_C, servePole: SERVE_POLE_L, ticket: TICKET_C, earDoor: EAR_DOOR_C, earDoorD: EAR_DOOR_D,
  earWin: EAR_WIN_C, slot: MAIL_SLOT_C, tray: TRAY_C, cabinet: CABINET_L, cabinetW: CABINET_W, cabinetD: CABINET_D, cabinetH: CABINET_H,
  wkMirror: WK_MIRROR_L, wkDeli: WK_DELI_L, wkTray: WK_TRAY_L, workLamp: WORK_LAMP_C, spot: SPOT_C, sunBearing: SUN_BEARING.head,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the party stays golden; the turn is inside his head) */
export const duskAt = (_id: number, _f: number) => 0;

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD
 *  centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots
 *  `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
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
/** the party shots' watermark test (1, 3, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 5], c, rad);
/** the head shots' watermark test (2, 4) */
export const inWatermarkHead = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 4], c, rad);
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
