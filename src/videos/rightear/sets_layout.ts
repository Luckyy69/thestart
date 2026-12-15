// OWNER: agent a (sets). "Right Ear": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, FRIEND_L, FRIEND_HEAD, FRIEND_EAR_R, KERB_Z, FACADE_Z, FACADE_X0, FACADE_X1, FACADE_H, CLUB_DOOR, CLUB_NEON, ARROW_POLE,
  ARROW_POLE_H, ARROW_C, ARROW_W, ARROW_H,
  CL_X0, CL_X1, CL_BACK_Z, CL_FRONT_Z, CL_CEIL, DANCE_C, DANCE_W, DANCE_D, NEON_NOTE, NEON_STAR, MIRROR_BALL, BOARD_C, BOARD_W, BOARD_H, SCI_L,
  STR_A, STR_B, DANCERS,
  HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, PART_X, PART_Z1, PART_H, PART_T, CROSS_C, EYE_WIN_C, EYE_WIN_D, EAR_WIN_C, EAR_WIN_D,
  LEFT_SIGN_C, RIGHT_SIGN_C, ROOM_SIGN_W, ROOM_SIGN_H, YES_NEON_C, YES_NEON_W, YES_NEON_H, LDESK_C, RDESK_C, DESK_W, DESK_D, LDESK_Y, LWORK_L,
  RWORK_L, REQ_END, PATH_PTS,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE STREET (local to STREET; shots 1 + 4). Yours: the pavement outside a cheerful club at GOLDEN HOUR that reaches a skyline (never a
 *  floating box set): warm sandstone PAVEMENT slabs (soft AO), a kerb (kerbZ) + the road toward the camera, THE CLUB FACADE behind them
 *  (facadeZ, x facadeX0..facadeX1, facadeH tall: plum brick, cream trim, a big round-topped dark-glass DOOR at door with a soft violet glow
 *  inside, a wordless neon MUSIC-NOTE sign above it at neon (lightfx glows it), small round windows upstairs, a little awning), at the CORNER
 *  (facadeX0, screen-left) an open SIDE AVENUE running off toward the LOW SUN (sunBearing: world draws THE SUN DISC: keep that sky patch open
 *  for C4meme / C1pair) with low far buildings + a hazy skyline + string lights. Keep clear: BEAN's + the friend's zone (0.6 m round bean /
 *  friend / their heads, incl. the cupped hand + the heads' gap + the FOLLOW board SCREEN-LEFT of BEAN's head), THE ARROW SIGN + its pole
 *  (arrowPole, arrowPoleH, arrowC, arrowW x arrowH: body's: keep 0.25 m round), the hook band in C1hook (top 12-37 %: only plain facade /
 *  soft sky behind the letters, never the sun or a bright neon), the watermark corner. Loop-safe idles only (cyc()): string-light twinkle,
 *  far birds, the neon's soft breathing. */
export const STREETD = {
  groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, friend: FRIEND_L, friendHead: FRIEND_HEAD, ear: FRIEND_EAR_R, kerbZ: KERB_Z,
  facadeZ: FACADE_Z, facadeX0: FACADE_X0, facadeX1: FACADE_X1, facadeH: FACADE_H, door: CLUB_DOOR, neon: CLUB_NEON, arrowPole: ARROW_POLE,
  arrowPoleH: ARROW_POLE_H, arrowC: ARROW_C, arrowW: ARROW_W, arrowH: ARROW_H, sunBearing: SUN_BEARING.street,
};
/** THE CLUB (local to CLUB; shot 2). Yours: a cheerful ALL-AGES neon dance club (a closed room: x0..x1, backZ, a front wall frontZ behind
 *  every camera, ceil): deep violet walls with soft neon TRIM lines (rounded, glowing, never laser-straight shafts), a LIGHT-UP DANCE FLOOR of
 *  square tiles (dance, danceW x danceD: the tiles pulse softly on the beat: beatPh, never a strobe), the wordless neon MUSIC NOTE + STAR on
 *  the back wall (note, star), a silver MIRROR BALL (mirrorBall: slow loop-free turn; its soft speckles are lightfx's), a low stage lip /
 *  speaker shapes at the sides, a snack counter far screen-right (props'). Keep clear: THE SCOREBOARD (board, boardW x boardH: body's: keep
 *  0.15 m round it), the trio (sci, a, b + 0.6 m), the dancers' spots (dancers + 0.4 m), the watermark corner (top-left of C2floor, C2board +
 *  the glide). NO bar, NO bottles, NO alcohol shapes anywhere. */
export const CLUBD = {
  groundY: GROUND_Y, x0: CL_X0, x1: CL_X1, backZ: CL_BACK_Z, frontZ: CL_FRONT_Z, ceil: CL_CEIL, wallT: WALL_T, dance: DANCE_C, danceW: DANCE_W,
  danceD: DANCE_D, note: NEON_NOTE, star: NEON_STAR, mirrorBall: MIRROR_BALL, board: BOARD_C, boardW: BOARD_W, boardH: BOARD_H, sci: SCI_L,
  a: STR_A, b: STR_B, dancers: DANCERS,
};
/** THE FRIEND'S HEAD (local to HEAD; shot 3). Yours: two COSY BRAIN-HALF ROOMS inside his head seen from behind his eyes (cute, never
 *  anatomical: no folds, no veins): dusk-blue walls with a cream wainscot, a teal carpet, a peach rounded SKULL-DOME ceiling (ceil), a front
 *  wall frontZ behind every camera (x0..x1, backZ); the LOW PARTITION (partX, from backZ to partZ1, partH tall, partT thick: cream, rounded
 *  top) with THE CROSSING on top in the middle (cross: a little arched footbridge, brass-gold, softly glowing: the sparkle path arcs through
 *  it); TWO small round EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD: brass rims, open glass: outside the golden sky + a painted low
 *  sun = a visible source); THE RIGHT EAR WINDOW in the right side wall (earWin, earWinD: a round porthole with a cute pink EAR-SHAPED rim
 *  (a simple cartoon ear outline), the glass open: the request card squeezes in here); left-room warm accents (coral), right-room cool accents
 *  (blue): framed wordless doodles, a round wall clock without numbers, a cosy rug each. Keep clear: the plates (leftSign / rightSign,
 *  roomSignW x roomSignH: body's), THE "YES" NEON (yesNeon, yesNeonW x yesNeonH: body's), the desks (lDesk / rDesk, deskW x deskD, deskY:
 *  body's) + the workers (lWork / rWork + 0.4 m), THE PATH (path: 0.25 m round every segment: the card flies along it), the card's end spot
 *  (reqEnd), the watermark corner (top-left of C3wide, C3left + the glide). The room reads DIM ("headdim") until the neon flicks on at 389
 *  ("yesneon"); nothing in the shell moves. */
export const HEADD = {
  groundY: GROUND_Y, x0: HD_X0, x1: HD_X1, backZ: HD_BACK_Z, frontZ: HD_FRONT_Z, ceil: HD_CEIL, wallT: WALL_T, partX: PART_X, partZ1: PART_Z1,
  partH: PART_H, partT: PART_T, cross: CROSS_C, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D, earWin: EAR_WIN_C, earWinD: EAR_WIN_D, leftSign: LEFT_SIGN_C,
  rightSign: RIGHT_SIGN_C, roomSignW: ROOM_SIGN_W, roomSignH: ROOM_SIGN_H, yesNeon: YES_NEON_C, yesNeonW: YES_NEON_W, yesNeonH: YES_NEON_H,
  lDesk: LDESK_C, rDesk: RDESK_C, deskW: DESK_W, deskD: DESK_D, deskY: LDESK_Y, lWork: LWORK_L, rWork: RWORK_L, reqEnd: REQ_END, path: PATH_PTS,
  sunBearing: SUN_BEARING.head,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is the neon "YES" sign) */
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
/** the street shots' watermark test (1, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4], c, rad);
/** the club shot's watermark test (2) */
export const inWatermarkClub = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** the head shot's watermark test (3) */
export const inWatermarkHead = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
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
