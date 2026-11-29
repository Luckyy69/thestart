// OWNER: looks agent (with looks.ts). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite
// false, deterministic: pure functions of id, t):
//   LIVING ROOM (shots 1, 3, 5): soft haze SHAFTS through the venetian BLINDS (sets WINDOWS[0]): a stack of soft-edged
//     horizontal blades (the slat gaps) along the frozen world sun (looks.ts SUN_BEARING.room), slanting toward the
//     camera across the rug, + dust motes drifting in them, the window's soft bloom (golden -> evening blue -> moon blue
//     -> last ember); the TV's glow (a halo tucked behind the set, a soft cone toward BEAN guarded off his face, a
//     coloured pool on the rug: smooth game colours in shot 1, the call's blue-white in shot 5, nothing when "dark");
//     the floor LAMP (sets LAMP_AT: bulb + halo + floor pool) ON in "dusk", OFF on "off", WARM on "home"; THE PEAK: a
//     warm-white pop-art rim + magenta kicks behind BEAN (one smooth level, decaying, never a strobe). "off" keeps only the
//     moon-blue slats + the window (the foot's LED is fx's).
//   THE LINE (shot 2): soft sun cones slanting over the meadow behind the action + low lavender ground MIST in the dips;
//     the nerve CABLE's soft halo (billboards along line cableAt: tidy pulses travelling toward BRAIN HQ; DARK downstream
//     of the squeeze from the crush, relit by a front that rushes up the line on spring; crackling 3-frame holds while
//     it freaks out); the butt's cool SHADOW pool (multiply) growing as it descends; spark light pops round the squeeze;
//     BRAIN HQ: a warm glow over every switchboard lamp (props LAMPS + lampOn), the static FLICKER (magenta / cyan corner
//     glows + a floor pool, 3-frame holds between two close levels: a flicker, never a strobe).
//   THE IT DESK (shot 4): the wall screen's cyan SPILL on the back wall round the screen (none on it: the spinner + bar
//     stay crisp), its pool on the floor, a soft cone of screen light toward the IT guy (guarded off his face + every
//     screen), the diagnostic CRT's halo (scanning blue -> green on "DAMAGE: NONE"), blinking server LEDs (holds of 6-24
//     frames), the warm IT cable glow with tidy tingles marching along it, the desk-lamp pool.
// Every strength follows the LOOK weights (the same chained LOOK_RAMPS logic as world.ts lookAt), so a light turn in
// looks.ts and the visible light here always move together; shaft colours are the look's own sun colour.
// FACES + TEXT STAY CLEAN: shafts + cones stop behind BEAN (keep-out cylinder) and every view ray passing near a face,
// the foot, the x-ray circles, the TV screen or a wall screen loses its haze (soft per-ray guards); every haze volume is
// soft-edged and saturation-capped (never a beige veil); glows tuck behind their sources.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, LINE, IT, W, clamp01, smooth, lineAt, brainAt, peakAt, itAt, endAt } from "./story";
import { WINDOWS, ROOMD, LAMP_AT, ITD, IT_CABLE, DESK_IT, RACKS } from "./sets";
import { CABLE_R, SQUEEZE_S, HQ_S, cableAt, BUTT_AT, BUTT_W, FOOT_SIGN_AT, FOOT_DOOR_AT } from "./line";
import { BRAIN_AT, HQ, HQ_SIGN_AT } from "./brain";
import { TV_AT, TV_YAW, LAMPS, lampOn, WALL_AT, WALL_SIZE, SPIN_AT, DIAG_AT, diagOk } from "./props";
import { headAt, BEAN_UP } from "./cast";
import { XRAY_AT, XRAY2_AT } from "./fx";
import { Shaft, Motes, Glows, GlowItem, Pool, Mist, ShadePool, WallWash } from "./lightfx_kit";

// ---------------- per-look strengths of the visible light (mixed exactly like the looks) ----------------
type FK = {
  win: number; motes: number; bloom: number; tv: number; lamp: number; peak: number;      // living room
  haze: number; mist: number; cable: number; lamps: number; flick: number;                // the line + BRAIN HQ
  screen: number; diag: number; leds: number; itCable: number; desk: number;              // the IT desk
};
const Z: FK = { win: 0, motes: 0, bloom: 0, tv: 0, lamp: 0, peak: 0, haze: 0, mist: 0, cable: 0, lamps: 0, flick: 0, screen: 0, diag: 0, leds: 0, itCable: 0, desk: 0 };
const FXK: Record<Look, FK> = {
  room: { ...Z, win: 1, motes: 0.85, bloom: 1, tv: 1 },                  // honey blades through the blinds, dust, the TV
  peak: { ...Z, win: 0.45, motes: 0.2, bloom: 0.6, tv: 0.5, peak: 1 },   // the pop rim; the blades thin
  dusk: { ...Z, win: 0.42, motes: 0.3, bloom: 0.8, tv: 1, lamp: 0.75 },  // evening: periwinkle slats, the lamp ON
  off: { ...Z, win: 0.5, motes: 0.15, bloom: 0.6, tv: 0, lamp: 0 },      // lights OFF: moon-blue slats only
  home: { ...Z, win: 0.75, motes: 0.6, bloom: 0.9, tv: 1, lamp: 1.2 },   // back ON, warm: lamp + an ember of sunset
  line: { ...Z, haze: 1, mist: 1, cable: 1, lamps: 1 },                  // the sunny meadow, the cable glowing
  crush: { ...Z, haze: 0.2, mist: 0.65, cable: 0.85, lamps: 1 },         // the butt's shadow
  brain: { ...Z, haze: 0.25, mist: 0.5, cable: 0.7, lamps: 1 },          // the stale office
  static: { ...Z, haze: 0.3, mist: 0.4, cable: 1.15, lamps: 1.25, flick: 1 }, // chaos
  it: { ...Z, screen: 1, diag: 1, leds: 1, itCable: 1, desk: 1 },        // the IT desk
};
const mixK = (a: FK, b: FK, k: number): FK => { const o = { ...a }; for (const key of Object.keys(a) as (keyof FK)[]) o[key] = a[key] + (b[key] - a[key]) * k; return o; };
/** the same chained ramp logic as world.ts lookAt(id, f) */
const fkAt = (id: number, f: number): FK => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let K = FXK[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g0 = clamp01((f - r[2]) / Math.max(1, r[3] - r[2])), g = g0 * g0 * (3 - 2 * g0);
    if (r[2] >= s.a && r[2] < s.b + x / 2) K = mixK(K, FXK[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) K = mixK(FXK[r[0]], K, g);
  }
  return K;
};

const v = (p: V3) => new THREE.Vector3(...p);
const o3 = (o: V3, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const UP = new THREE.Vector3(0, 1, 0);
const tint = (hex: string, m: [number, number, number], out = new THREE.Color()) => { out.set(hex); return out.setRGB(out.r * m[0], out.g * m[1], out.b * m[2]); };
type G4 = [number, number, number, number];
const g4 = (p: V3 | THREE.Vector3, r: number): G4 => (Array.isArray(p) ? [p[0], p[1], p[2], r] : [p.x, p.y, p.z, r]);
/** deterministic hash 0..1 */
const hh = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;

// ---- the living room ----
const WIN = WINDOWS[0];
const NBLADE = 8;                                   // haze blades (every other slat gap: soft, never aliased)
const TV_N = new THREE.Vector3(Math.sin(TV_YAW), 0, Math.cos(TV_YAW));
/** the game's colours on the TV (smoothly blended, ~1 change / 0.4 s: a glow, never a strobe) */
const GAME = [[0.45, 0.85, 1.2], [1.1, 0.45, 0.95], [0.6, 1.1, 0.45], [1.15, 0.95, 0.4]] as const;
const R_WIN = 0, R_LAMP = 1, R_LAMPW = 2, R_TV = 3, R_PEAK = 4, NR = 7;

// ---- the line ----
const NCAB = 76;                                    // halo billboards along the cable, s 0 .. HQ_S
const NSPARK = 8;
const L_CAB = 0, L_LAMP = NCAB, L_FLK = L_LAMP + LAMPS.length, L_SPK = L_FLK + 2, NL = L_SPK + NSPARK;
const Bq = (x: number, y: number, z: number) => o3(BRAIN_AT, x, y, z);

// ---- the IT desk ----
const LED_COLS = 3, LED_ROWS = 9, NLED = RACKS.length * LED_COLS * LED_ROWS, NITC = 26;
const I_LED = 0, I_CAB = NLED, I_DIAG = I_CAB + NITC, NI = I_DIAG + 2;
const LED_COL = [[0.4, 1.0, 0.5], [1.0, 0.72, 0.3], [0.45, 0.75, 1.2]] as const;

export class LightFx {
  root = new THREE.Group();
  // room
  private winShaft: Shaft; private winMotes: Motes; private tvCone: Shaft; private tvPool: Pool; private lampPool: Pool; private roomGlows: Glows;
  // line
  private hazes: Shaft[] = []; private mist: Mist; private buttShade: ShadePool; private flickPool: Pool; private lineGlows: Glows;
  // it
  private wash: WallWash; private screenPool: Pool; private screenCone: Shaft; private diagPool: Pool; private deskPool: Pool; private itGlows: Glows;
  private sunKey = "";
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3(); private black = new THREE.Color(0, 0, 0);

  constructor() {
    const R = this.root;
    // ================= the living room =================
    const rMin: THREE.Vector3Tuple = [ROOMD.x0, 0, ROOMD.backZ - 0.02], rMax: THREE.Vector3Tuple = [ROOMD.x1, ROOMD.ceilY, ROOMD.frontZ], R0: THREE.Vector3Tuple = [0, 0, 0];
    this.winShaft = new Shaft(R, 30); this.winShaft.room(rMin, rMax, R0); this.winShaft.shape([0.42, 1.0], 0.04, 0.26, 0.45);
    this.winMotes = new Motes(R, this.winShaft, 46, 307);
    this.tvCone = new Shaft(R, 18); this.tvCone.room(rMin, rMax, R0); this.tvCone.shape([0.35, 1.0], 0.08, 0.1, 0.4);
    this.tvPool = new Pool(R); this.lampPool = new Pool(R);
    const ri: GlowItem[] = [];
    ri.push({ p: v(WIN.c), s: Math.max(WIN.w, WIN.h) * 1.9, bias: 0.04 });                 // R_WIN: the window's bloom
    ri.push({ p: v(LAMP_AT), s: 0.34, bias: 0.06 });                                        // R_LAMP: the bulb
    ri.push({ p: v(LAMP_AT), s: 1.6, bias: -0.05 });                                        // R_LAMPW: its halo
    ri.push({ p: v(TV_AT).addScaledVector(TV_N, -0.16), s: 1.25, bias: 0 });                // R_TV: a halo tucked BEHIND the set
    ri.push({ p: o3(BEAN_UP, 0, 1.25, -0.4), s: 2.2, bias: 0 });                             // R_PEAK: the warm-white pop rim behind BEAN
    ri.push({ p: o3(BEAN_UP, -0.6, 1.05, -0.35), s: 1.1, bias: 0 });                         //   magenta kicks
    ri.push({ p: o3(BEAN_UP, 0.6, 1.15, -0.35), s: 1.1, bias: 0 });
    if (ri.length !== NR) throw new Error("lightfx: room glow table out of sync");
    this.roomGlows = new Glows(R, ri, 0.45);

    // ================= the line =================
    const lMin: THREE.Vector3Tuple = [LINE[0] - 14, LINE[1] - 0.2, LINE[2] - 18], lMax: THREE.Vector3Tuple = [LINE[0] + 16, LINE[1] + 14, LINE[2] + 7];
    for (let i = 0; i < 3; i++) { const s = new Shaft(R, 20); s.room(lMin, lMax, LINE); s.shape([0.55, 1.0], 0.15, 0.12, 0.7); this.hazes.push(s); }
    const tr = v(sunTravel("line"));
    // soft sun cones slanting down onto the meadow BEHIND the action (targets on the ground, the cones come in along the sun)
    const HZ: [number, number, number, number][] = [[-1.2, -3.2, 1.1, 2.2], [1.9, -2.8, 0.9, 1.9], [-5.2, -4.0, 1.2, 2.4]];
    HZ.forEach(([x, z, r0, r1], i) => { const tgt = o3(LINE, x, 0, z), len = 12; this.hazes[i].cone(tgt.clone().addScaledVector(tr, -len), tr, len, r0, r1, 0.9); });
    this.mist = new Mist(R, o3(LINE, -0.5, 0, -0.8), 18, 13, 0.04, 0.24, 3);
    this.mist.holes([[FOOT_DOOR_AT[0], FOOT_DOOR_AT[2] + 0.3, 0.55]]);
    this.buttShade = new ShadePool(R);
    this.flickPool = new Pool(R);
    const li: GlowItem[] = [];
    for (let i = 0; i < NCAB; i++) li.push({ p: v(cableAt((i / (NCAB - 1)) * HQ_S, 0, 0)), s: 0.46, bias: 0.04 }); // L_CAB (move)
    LAMPS.forEach((l) => li.push({ p: v(l.at), s: 0.15, bias: 0.03 }));                     // L_LAMP: switchboard lamp glows
    li.push({ p: Bq(-1.65, 2.55, -1.05), s: 1.5, bias: 0 });                                // L_FLK: static flicker, upper corners
    li.push({ p: Bq(1.65, 2.55, -1.05), s: 1.5, bias: 0 });
    for (let i = 0; i < NSPARK; i++) li.push({ p: v(cableAt(SQUEEZE_S, 0, 0)), s: 0.3, bias: 0.06 }); // L_SPK (move)
    if (li.length !== NL) throw new Error("lightfx: line glow table out of sync");
    this.lineGlows = new Glows(R, li, 0.45);

    // ================= the IT desk =================
    const iMin: THREE.Vector3Tuple = [IT[0] + ITD.x0, IT[1], IT[2] + ITD.backZ - 0.02], iMax: THREE.Vector3Tuple = [IT[0] + ITD.x1, IT[1] + ITD.ceilY, IT[2] + ITD.frontZ];
    const X = new THREE.Vector3(1, 0, 0);
    this.wash = new WallWash(R, o3(WALL_AT, 0, 0, 0), X, UP, WALL_SIZE[0], WALL_SIZE[1], 0.42, 0.02);
    this.screenPool = new Pool(R); this.diagPool = new Pool(R); this.deskPool = new Pool(R);
    this.screenCone = new Shaft(R, 18); this.screenCone.room(iMin, iMax, IT); this.screenCone.shape([0.4, 1.0], 0.1, 0.1, 0.35);
    const sc = o3(WALL_AT, 0, -0.1, 0.06), aim = o3(IT, 0.45, 0.55, 0.2).sub(sc).normalize();
    this.screenCone.cone(sc, aim, 2.6, WALL_SIZE[0] * 0.32, 1.1, 0.9);
    const ii: GlowItem[] = [];
    RACKS.forEach((r) => {                                                                 // I_LED: rack LEDs on the front faces
      for (let a = 0; a < LED_COLS; a++) for (let b = 0; b < LED_ROWS; b++)
        ii.push({ p: o3(IT, r[0] - 0.14 + 0.14 * a, 0.32 + 0.17 * b, r[2] + 0.012), s: 0.045, bias: 0.01 });
    });
    for (let i = 0; i < NITC; i++) ii.push({ p: o3(IT, IT_CABLE.x0 + ((i + 0.5) / NITC) * (IT_CABLE.x1 - IT_CABLE.x0), IT_CABLE.y, IT_CABLE.z), s: 0.42, bias: IT_CABLE.r + 0.02 }); // I_CAB
    ii.push({ p: v(DIAG_AT).add(new THREE.Vector3(0, 0, -0.14)), s: 0.75, bias: 0 });       // I_DIAG: the CRT's halo, tucked behind it
    ii.push({ p: v(DIAG_AT).add(new THREE.Vector3(0, -0.22, 0.12)), s: 0.5, bias: 0 });     //   its spill on the desk top (in front, low)
    if (ii.length !== NI) throw new Error("lightfx: it glow table out of sync");
    this.itGlows = new Glows(R, ii, 0.4);
  }

  /** (re)aim the blinds shaft along the frozen world sun (once per sun) */
  private aimSun(sunDir: THREE.Vector3) {
    const key = sunDir.toArray().map((x) => x.toFixed(4)).join(",");
    if (key === this.sunKey) return;
    this.sunKey = key;
    const d = sunDir.clone().negate().normalize(); // light TRAVEL direction
    const len = Math.min(5.5, (ROOMD.frontZ - ROOMD.backZ) / Math.max(0.3, d.z));
    const side = new THREE.Vector3().crossVectors(UP, v(WIN.n)).normalize();
    const pitch = (WIN.h * 0.96) / NBLADE;
    // U = up: NBLADE soft blades stacked up the window (each ~half a pitch thick), V = across the window
    this.winShaft.windows(v(WIN.c).addScaledVector(v(WIN.n), 0.012), UP, side, pitch * 0.5, WIN.w * 0.96, NBLADE, pitch, d, len, 0.75);
    this.winMotes.follow(this.winShaft);
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place;
    const K = fkAt(id, f), sun = look.light.sunCol;
    const inR = place === "room", inL = place === "line", inI = place === "it";
    const hide = (pl: Pool) => pl.set(this.p.set(0, -50, 0), 1, 1, this.black, 0);
    void cam;

    // ================= THE LIVING ROOM =================
    for (let i = 0; i < NR; i++) this.roomGlows.col(i, this.black, 0);
    if (inR) {
      this.aimSun(sunDir);
      const head = headAt(id, t, "bean"), foot = headAt(id, t, "foot");
      const gd: G4[] = [g4(head, 0.3), g4(foot, 0.15), g4(TV_AT, 0.26), id === 1 ? g4(XRAY_AT, 0.16) : g4(XRAY2_AT, 0.12)];
      const cyl: [number, number, number, number][] = [[head[0], head[2], 0.34, head[1] + 0.32]];
      this.winShaft.cyl(cyl); this.winShaft.guard(gd);
      // the TV: what it shows (continuous weights: a crossfade, never a pop)
      const e = endAt(id, t), on = id === 5 ? (1 - e.off) : 1;
      const callW = id === 5 ? clamp01(e.call) * (1 - e.cont) : 0;
      const u = t * 2.4, i0 = Math.floor(u), fr = smooth(u - i0), a = GAME[i0 % 4], b = GAME[(i0 + 1) % 4];
      const tvc = this.c2.setRGB(a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr, a[2] + (b[2] - a[2]) * fr).lerp(this.c.setRGB(0.6, 0.8, 1.2), callW);
      const tvk = K.tv * on;
      this.roomGlows.col(R_TV, tvc, 0.36 * tvk);
      this.tvPool.set(this.p.set(TV_AT[0] + TV_N.x * 0.55, 0.016, TV_AT[2] + TV_N.z * 0.55), 0.55, 0.42, tvc, 0.2 * tvk);
      // a faint cone of TV light toward BEAN (guarded off his face, the foot and the screen itself)
      const toB = this.p.set(head[0], head[1] - 0.25, head[2]).sub(v(TV_AT)).normalize();
      this.tvCone.cone(v(TV_AT).addScaledVector(TV_N, 0.04), toB, 1.0, 0.16, 0.42, 0.9);
      this.tvCone.cyl(cyl); this.tvCone.guard(gd);
      this.tvCone.look(tvc, 0.14 * tvk, t);
      // the window bloom (its colour = the look's sun: honey / periwinkle / moon blue / ember)
      this.roomGlows.col(R_WIN, tint(sun, [1, 0.9, 0.78], this.c), 0.2 * K.bloom);
      // the floor lamp: bulb + halo + pool (ON in dusk, OFF on "off", warm on "home")
      this.roomGlows.col(R_LAMP, this.c.setRGB(1.0, 0.86, 0.6), 0.85 * K.lamp);
      this.roomGlows.col(R_LAMPW, this.c.setRGB(1.0, 0.68, 0.38), 0.24 * K.lamp);
      this.lampPool.set(this.p.set(LAMP_AT[0] + 0.25, 0.014, LAMP_AT[2] + 0.35), 1.0, 0.8, this.c.setRGB(1.0, 0.72, 0.42), 0.2 * K.lamp);
      // THE PEAK: the pop-art rim behind BEAN (decays as he settles, gone by the turn)
      const pk = peakAt(id, t), pr = id === 3 ? K.peak * pk.pop * (1 - 0.4 * pk.settle) : 0;
      this.roomGlows.col(R_PEAK, this.c.setRGB(1.25, 1.05, 0.55), 0.5 * pr);
      this.roomGlows.col(R_PEAK + 1, this.c.setRGB(1.1, 0.4, 1.05), 0.32 * pr);
      this.roomGlows.col(R_PEAK + 2, this.c.setRGB(1.1, 0.4, 1.05), 0.32 * pr);
    } else { this.tvCone.look(this.c, 0, t); hide(this.tvPool); hide(this.lampPool); }
    this.roomGlows.commit(inR);
    // the blades: honey (room) / thin warm-white (peak) / periwinkle (dusk) / moon blue (off) / ember (home)
    this.winShaft.look(tint(sun, [1.0, 0.88, 0.7], this.c), inR ? 0.8 * K.win : 0, t);
    this.winMotes.look(tint(sun, [1, 0.9, 0.74], this.c2), inR ? 0.95 * K.motes : 0, t);

    // ================= THE LINE + BRAIN HQ =================
    for (let i = 0; i < NL; i++) this.lineGlows.col(i, this.black, 0);
    if (inL) {
      const la = lineAt(id, t), ba = brainAt(id, t);
      // sun cones over the meadow (guarded off the FOOT HQ sign, the BRAIN HQ sign + the lead messenger)
      const gl: G4[] = [g4(FOOT_SIGN_AT, 0.3), g4(HQ_SIGN_AT, 0.45), g4(headAt(id, t, "msg0"), 0.18)];
      this.hazes.forEach((s, i) => { s.guard(gl); s.look(tint(sun, [1.0, 0.88, 0.72], this.c), 0.16 * K.haze, t + i * 2.3); });
      this.mist.look(this.c.setRGB(0.4, 0.4, 0.68), 0.16 * K.mist, t);
      // the butt's cool shadow: grows + deepens as it comes down, lifts with it
      const sh = la.shadow;
      this.buttShade.set(this.p.set(BUTT_AT[0], LINE[1] + 0.03, BUTT_AT[2] + 0.25), BUTT_W * (0.95 - 0.35 * la.butt), BUTT_W * (0.72 - 0.25 * la.butt), this.c.setRGB(0.42, 0.48, 0.78), 0.62 * sh);
      // ---- the cable halo ----
      const cr = smooth((t - (W.crush - 0.05)) / 0.12) * (1 - smooth((t - (W.gone + 1.2)) / 0.2)); // downstream went dark (cleared once the front has passed)
      const front = smooth((t - (W.gone - 0.12)) / 0.75), fs = SQUEEZE_S + front * (1.04 - SQUEEZE_S);
      const fl = la.freak, fr3 = Math.floor(f / 3);
      for (let i = 0; i < NCAB; i++) {
        const s = (i / (NCAB - 1)) * HQ_S;
        const q = cableAt(s, id, t);
        this.lineGlows.pos(L_CAB + i, this.p.set(q[0], q[1] - CABLE_R, q[2]));
        let k = 0.14 * K.cable;
        const pulse = Math.pow(0.5 + 0.5 * Math.cos(((s * 21 - t * 1.5) / 1.6) * Math.PI * 2), 6);   // tidy pulses toward BRAIN HQ
        k *= 1 + 1.1 * pulse;
        if (s < SQUEEZE_S) k *= 1 + 0.45 * la.jam;                                                  // the pressure piling up behind the pinch
        const down = smooth((s - SQUEEZE_S) / 0.012);
        k *= 1 - cr * down * smooth((s - fs + 0.015) / 0.03);                                     // dark downstream, relit by the front
        k += 0.55 * K.cable * front * (1 - front) * 4 * Math.exp(-(((s - fs) / 0.025) ** 2)) * down;  // the glow rushing up the line
        if (fl > 0) k *= 1 + fl * (0.6 + 0.9 * hh(fr3, i));                                        // freaking out: a crackle (3-frame holds)
        k *= 1 - smooth((s - HQ_S + 0.03) / 0.03);                                                 // fades out at BRAIN HQ's door (the boards stay clean)
        this.lineGlows.col(L_CAB + i, this.c.setRGB(1.0, 0.72, 0.32), k);
      }
      // ---- spark pops round the squeeze (freak + random): 3-frame holds ----
      const sp = Math.max(fl, la.random);
      for (let i = 0; i < NSPARK; i++) {
        const h = hh(fr3 * 3 + i, 7), s = SQUEEZE_S + (hh(fr3, i + 40) - 0.5) * 0.18, q = cableAt(s, id, t);
        this.lineGlows.pos(L_SPK + i, this.p.set(q[0], q[1] + 0.05, q[2]));
        this.lineGlows.col(L_SPK + i, this.c.setRGB(1.0, 0.92, 0.55), h > 0.55 ? 0.7 * sp * K.cable : 0);
      }
      // ---- BRAIN HQ: lamp glows + the static flicker ----
      LAMPS.forEach((_l, i) => this.lineGlows.col(L_LAMP + i, ba.chaos > 0.3 ? (i % 2 ? this.c.setRGB(1.0, 0.4, 0.95) : this.c.setRGB(0.4, 0.95, 1.2)) : this.c.setRGB(1.0, 0.76, 0.38), 0.42 * K.lamps * lampOn(id, t, i)));
      const ch = K.flick * ba.chaos;
      if (ch > 0.003) {
        const lv = (j: number) => 0.62 + 0.38 * hh(fr3, j + 90);                                    // two close levels: a flicker, not a strobe
        this.lineGlows.col(L_FLK, this.c.setRGB(1.0, 0.35, 0.9), 0.34 * ch * lv(0));
        this.lineGlows.col(L_FLK + 1, this.c.setRGB(0.35, 0.9, 1.2), 0.34 * ch * lv(1));
        const pc = hh(fr3, 99) > 0.5 ? this.c2.setRGB(0.5, 0.95, 1.2) : this.c2.setRGB(1.1, 0.45, 1.0);
        this.flickPool.set(Bq(0.1, 0.012, 0.2), HQ.x1 * 0.85, 1.1, pc, 0.2 * ch * lv(2));
      } else hide(this.flickPool);
    } else { this.hazes.forEach((s) => s.look(this.c, 0, t)); this.mist.look(this.c, 0, t); this.buttShade.set(this.p.set(0, -50, 0), 1, 1, this.c.setRGB(1, 1, 1), 0); hide(this.flickPool); }
    this.lineGlows.commit(inL);

    // ================= THE IT DESK =================
    for (let i = 0; i < NI; i++) this.itGlows.col(i, this.black, 0);
    if (inI) {
      const ia = itAt(id, t), scr = this.c2.setRGB(0.45, 0.8, 1.2);
      this.wash.look(scr, 0.3 * K.screen);
      this.screenPool.set(o3(WALL_AT, 0, -WALL_AT[1] + IT[1] + 0.012, 0.95), 1.15, 0.7, scr, 0.2 * K.screen);
      this.screenCone.guard([g4(headAt(id, t, "it"), 0.22), g4(SPIN_AT, 0.22), g4(o3(WALL_AT, 0, -0.3, 0.01), 0.22), g4(DIAG_AT, 0.16)]);
      this.screenCone.look(scr, 0.12 * K.screen, t);
      // the diagnostic CRT: scanning blue -> green on "DAMAGE: NONE"
      const dg = diagOk(id, t), dc = this.c.setRGB(0.45 + (0.35 - 0.45) * dg, 0.75 + (1.05 - 0.75) * dg, 1.15 + (0.45 - 1.15) * dg);
      this.itGlows.col(I_DIAG, dc, 0.3 * K.diag);
      this.itGlows.col(I_DIAG + 1, dc, 0.1 * K.diag);
      this.diagPool.set(o3(DIAG_AT, 0, DESK_IT.c[1] - DIAG_AT[1] + IT[1] + 0.006, 0.2), 0.3, 0.18, dc, 0.22 * K.diag);
      // the desk-lamp pool (warm, on the left of the desk)
      this.deskPool.set(o3(IT, DESK_IT.c[0] - DESK_IT.w * 0.28, DESK_IT.c[1] + 0.005, DESK_IT.c[2] + 0.04), 0.32, 0.24, this.c.setRGB(1.0, 0.72, 0.4), 0.3 * K.desk);
      // server LEDs: each holds 6..24 frames, then maybe flips (seeded)
      for (let i = 0; i < NLED; i++) {
        const per = 6 + Math.floor(hh(i, 3) * 19), st = hh(Math.floor((f + i * 5) / per), i);
        const lc = LED_COL[Math.floor(hh(i, 9) * 3)];
        this.itGlows.col(I_LED + i, this.c.setRGB(lc[0], lc[1], lc[2]), (st > 0.38 ? 0.85 : 0.12) * K.leds);
      }
      // the IT cable: a warm glow + tidy tingles marching along it (+x)
      for (let i = 0; i < NITC; i++) {
        const x = (i + 0.5) / NITC, bead = Math.pow(0.5 + 0.5 * Math.cos((x * 4 * 4 - t * 0.9) * Math.PI * 2 / 4), 8);
        this.itGlows.col(I_CAB + i, this.c.setRGB(1.0, 0.74, 0.36), (0.12 + 0.3 * bead * ia.tingle) * K.itCable);
      }
    } else { this.wash.look(this.c, 0); hide(this.screenPool); hide(this.diagPool); hide(this.deskPool); this.screenCone.look(this.c, 0, t); }
    this.itGlows.commit(inI);

    this.root.visible = !DEBUG_OFF;
  }
}
