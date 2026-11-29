// OWNER: looks agent (with looks.ts). Light you can SEE, all built from lightfx_kit.ts (NOINK, additive, transparent,
// depthWrite false, deterministic: pure functions of id, t):
//   KITCHEN (shots 1, 3, 6): a soft haze SHAFT through the back WINDOW (sets WINDOWS[0]) along the frozen world sun
//     (looks.ts SUN_BEARING: shot 1/3 honey toward the lens across the board; shot 6 more from the left, crossing right
//     BEHIND BEAN: cold MOON haze around his silhouette, then the deep-orange SUNSET after the lights snap on), dust
//     motes drifting in it, the window's soft bloom; the pendant LAMP (LAMP_AT: a cosy glow in the golden hour, OFF at
//     night, ON again on the button = "someone flicked the switch") + its pool on the counter; THE PEAK: a warm-white
//     pop-art rim + magenta kicks behind BEAN (one smooth level, never a strobe); "gas": a sickly yellow-green VEIL
//     rising off the onion halves (a soft cone that grows with the gas, guarded off every face); "monster": the horror
//     UNDER-GLOW rising from the board in front of BEAN (sickly green-white: a soft upward cone + a glow at the counter
//     edge + a pool, swelling on "monster"), two soft THUNDER pulses in the window at 986-994 (no strobe).
//   ONION CELL (shot 2): the onion's translucent LAYERS glowing above the roof (warm blooms behind the roof line), soft
//     GOD RAYS pouring down through the roof into both flats (leaning with the cell sun) + their floor pools; "cut": the
//     rays dim, the BLADE's cold glint as it drops, a slow red alarm pulse in the corners; "mix": the hot green-magenta
//     GLOW at MIX_AT (two blooms orbiting a core, tucked behind the folk) + a green floor pool.
//   EYE ROOM (shot 4): the window light: a soft round SHAFT from the cornea window into the room (guarded off the glass:
//     the portal faces stay crisp) + its pools on the desk and the floor; the two red BEACON sweeps (props BEACONS:
//     rotating soft cones + lamp glows, on eyeAt.alarm, after the "panic" ramp); water CAUSTICS on the walls + ceiling
//     in "flood" (only above the water line, a soft hole round the window).
//   GARDEN (shot 5): the MOON's halo (tucked behind the disc), soft MOONBEAMS fanning from it (clipped behind the bed),
//     the warm FARMHOUSE window glow, FIREFLIES drifting + breathing (never blinking hard), low GROUND MIST (holes round
//     the puddle = the portal 3 landing, and the hero onion's cut face).
// Every strength follows the LOOK weights (the same chained LOOK_RAMPS logic as world.ts lookAt), so a light turn in
// looks.ts and the visible light here always move together; shaft colours are the look's own sun colour.
// FACES + TEXT STAY CLEAN: every shaft stops behind the characters (keep-out cylinders) AND view rays that pass near a
// face, the onion / lens, the iris, the plaque, the nameplates, the STATUS board, the eye window or the cookbook lose
// most of their haze (soft per-ray guards); shafts are capped + saturated (never a beige veil), every cone is soft-edged.
import * as THREE from "three";
import { LookDef, sunTravel, sunKeyOf } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, ONION, EYE, FIELD, clamp01, smooth, cellAt, boomAt, eyeAt, endAt } from "./story";
import { WINDOWS, KITCH, COUNTER, LAMP_AT, BASKET_AT, MOON_AT, MOON_R, PUDDLE_AT, PUDDLE_R } from "./sets";
import { CELL, MIX_AT, BLADE_X, BLADE_Z, bladeY } from "./cell";
import { ROOM_E, WINDOW_AT, WINDOW_R, DESK_AT, DESK_W } from "./eyeroom";
import { BEACONS, RECIPE_AT, PLAQUE_AT, NAME_ENZ_AT, NAME_SUL_AT, STATUS_AT, floodY } from "./props";
import { headAt, BEAN_K, ONION_AT, HERO_AT, gasAt, enzAt, sulAt, nerveAt, NERVES } from "./cast";
import { CLOUD_AT } from "./fx";
import { Shaft, Motes, Glows, GlowItem, Pool, WallCaus, Mist } from "./lightfx_kit";

// ---------------- per-look strengths of the visible light (mixed exactly like the looks) ----------------
type FK = {
  win: number; motes: number; lamp: number; peak: number; gas: number; under: number;           // kitchen
  layer: number; rays: number; alarm: number; mixG: number;                                       // onion cell
  eyeW: number; pool: number; beacon: number; caus: number;                                       // eye room
  moon: number; farm: number; fly: number; mist: number; beams: number;                           // garden
};
const Z: FK = { win: 0, motes: 0, lamp: 0, peak: 0, gas: 0, under: 0, layer: 0, rays: 0, alarm: 0, mixG: 0, eyeW: 0, pool: 0, beacon: 0, caus: 0, moon: 0, farm: 0, fly: 0, mist: 0, beams: 0 };
const FXK: Record<Look, FK> = {
  kitchen: { ...Z, win: 1, motes: 0.8, lamp: 0.3 },              // honey shaft through the window, dust, a cosy lamp
  peak: { ...Z, win: 0.35, motes: 0.12, lamp: 0, peak: 1 },     // (cam) lamp 0: the lamp is hidden in shot 3   // the pop rim; the shaft thins
  gas: { ...Z, win: 0.6, motes: 0.3, lamp: 0, gas: 1 },       // the sickly veil rises
  cell: { ...Z, layer: 1, rays: 1 },                             // the paper-lantern layers + god rays
  cut: { ...Z, layer: 0.4, rays: 0.3, alarm: 1 },                // the blade's shadow: dim, a red pulse
  mix: { ...Z, layer: 0.55, rays: 0.45, mixG: 1 },               // the chemistry glow
  eye: { ...Z, eyeW: 1, pool: 1 },                               // the cornea window light
  panic: { ...Z, eyeW: 0.45, pool: 0.35, beacon: 1 },            // red beacons
  flood: { ...Z, eyeW: 0.8, pool: 0.5, beacon: 0.35, caus: 1 },  // caustics
  night: { ...Z, moon: 1, farm: 1, fly: 1, mist: 1, beams: 1 },  // THE TURN
  monster: { ...Z, win: 0.85, motes: 0.45, under: 1 },           // cold moon haze behind BEAN, the under-glow, lamp OFF
  button: { ...Z, win: 1.25, motes: 1, lamp: 1 },                // the lights on: lamp + sunset shaft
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
/** a soft bump 0..1..0 over [f0, f0 + w] (sin^2: no hard edge) */
const bump = (f: number, f0: number, w: number) => { const d = (f - f0) / w; return d <= 0 || d >= 1 ? 0 : Math.sin(Math.PI * d) ** 2; };
/** the two soft thunder pulses in the kitchen window on "monster" (986-994) */
const THUNDER = 986;
const thunderAt = (id: number, f: number) => (id === 6 ? bump(f, THUNDER, 5) + 0.6 * bump(f, THUNDER + 4.5, 6) : 0);

// fireflies: anchors (local to FIELD; above / behind the bed and off the rabbit path, never in front of the cut face)
const FLIES: V3[] = [[-2.4, 0.9, 0.2], [-2.0, 1.3, -0.8], [-1.4, 1.1, -1.6], [-0.6, 1.45, -1.2], [0.3, 1.2, -1.9], [1.0, 1.5, -1.0], [1.85, 1.0, -0.4],
  [2.4, 1.3, 0.3], [2.8, 0.85, -1.2], [-3.0, 1.6, -2.5], [0.0, 1.8, -3.0], [1.6, 1.9, -2.6], [-1.8, 0.8, -0.4], [2.2, 0.75, -1.8]];

/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;
// glow indices
const G_WIN = 0, G_LAMP = 1, G_LAMPW = 2, G_PEAK = 3, G_UNDER = 6, G_LAYER = 7, NLAYER = 5, G_ALARM = G_LAYER + NLAYER, G_BLADE = G_ALARM + 2,
  G_MIX = G_BLADE + 1, G_BEAC = G_MIX + 3, G_MOON = G_BEAC + 2, G_FARM = G_MOON + 2, G_FLY = G_FARM + 2, NG = G_FLY + FLIES.length;

export class LightFx {
  root = new THREE.Group();
  // kitchen
  private win = WINDOWS[0];
  private winShaft: Shaft; private winMotes: Motes; private lampPool: Pool; private gasVeil: Shaft; private under: Shaft; private underPool: Pool;
  // cell
  private rays: Shaft[] = []; private rayPools: Pool[] = []; private mixPool: Pool;
  // eye
  private eyeShaft: Shaft; private deskPool: Pool; private floorPool: Pool; private beacons: Shaft[] = []; private caus: WallCaus[] = [];
  // field
  private beams: Shaft; private mist: Mist;
  private glows: Glows;
  private sunKey = "";
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3(); private black = new THREE.Color(0, 0, 0);

  constructor() {
    const R = this.root;
    // ---- kitchen: the window shaft (one soft oval along the sun), motes, the gas veil, the horror under-glow ----
    const kMin: THREE.Vector3Tuple = [KITCH.x0, 0, KITCH.backZ - 0.02], kMax: THREE.Vector3Tuple = [KITCH.x1, KITCH.ceilY, KITCH.frontZ], K0: THREE.Vector3Tuple = [0, 0, 0];
    this.winShaft = new Shaft(R, 22); this.winShaft.room(kMin, kMax, K0); this.winShaft.shape([0.5, 1.0], 0.04, 0.22, 0.5);
    this.winMotes = new Motes(R, this.winShaft, 40, 211);
    this.lampPool = new Pool(R);
    this.gasVeil = new Shaft(R, 18); this.gasVeil.room(kMin, kMax, K0); this.gasVeil.shape([0.55, 1.0], 0.15, 0.16, 0.9);
    this.under = new Shaft(R, 18); this.under.room(kMin, kMax, K0); this.under.shape([0.45, 1.0], 0.1, 0.18, 0.55);
    this.underPool = new Pool(R);
    // ---- the onion cell: two god-ray cones down through the roof, their pools, the mix pool ----
    const cMin: THREE.Vector3Tuple = [ONION[0] + CELL.x0, ONION[1], ONION[2] + CELL.z0], cMax: THREE.Vector3Tuple = [ONION[0] + CELL.x1, ONION[1] + CELL.h, ONION[2] + CELL.z1 + 0.3];
    for (let i = 0; i < 2; i++) {
      const s = new Shaft(R, 20); s.room(cMin, cMax, ONION); s.shape([0.6, 1.0], 0.12, 0.2, 0.6);
      this.rays.push(s); this.rayPools.push(new Pool(R));
    }
    this.mixPool = new Pool(R);
    // ---- the eye room: the window shaft + pools, the beacon sweeps, the caustics ----
    const E = ROOM_E, eMin: THREE.Vector3Tuple = [EYE[0] + E.x0, EYE[1], EYE[2] + E.z0], eMax: THREE.Vector3Tuple = [EYE[0] + E.x1, EYE[1] + E.h, EYE[2] + E.z1];
    this.eyeShaft = new Shaft(R, 22); this.eyeShaft.room(eMin, eMax, EYE); this.eyeShaft.shape([0.45, 1.0], 0.05, 0.13, 0.45);
    this.deskPool = new Pool(R); this.floorPool = new Pool(R);
    for (let i = 0; i < BEACONS.length; i++) { const s = new Shaft(R, 16); s.room(eMin, eMax, EYE); s.shape([0.5, 1.0], 0.04, 0.24, 0.3); this.beacons.push(s); }
    const X = new THREE.Vector3(1, 0, 0), Y = UP, Zv = new THREE.Vector3(0, 0, 1), zm = (E.z0 + E.z1) / 2, zl = E.z1 - E.z0;
    this.caus.push(new WallCaus(R, o3(EYE, 0, E.h / 2, E.z0 + 0.012), X, Y, E.x1 - E.x0, E.h, [v(WINDOW_AT), WINDOW_R + 0.12])); // front (window) wall
    this.caus.push(new WallCaus(R, o3(EYE, E.x0 + 0.012, E.h / 2, zm), Zv, Y, zl, E.h));                                       // left wall
    this.caus.push(new WallCaus(R, o3(EYE, E.x1 - 0.012, E.h / 2, zm), Zv, Y, zl, E.h));                                       // right wall
    this.caus.push(new WallCaus(R, o3(EYE, 0, E.h - 0.012, zm), X, Zv, E.x1 - E.x0, zl));                                      // ceiling
    // ---- the garden: moonbeams (a row of soft streaks from the moon, clipped behind the bed) + the ground mist ----
    this.beams = new Shaft(R, 18);
    this.beams.room([FIELD[0] - 14, FIELD[1], FIELD[2] - 22], [FIELD[0] + 14, FIELD[1] + 9, FIELD[2] - 1.2], FIELD);
    this.beams.shape([0.25, 0.95], 0.1, 0.12, 0.85);
    const tr = v(sunTravel("field")), U = new THREE.Vector3(1, 0, 0), V2 = new THREE.Vector3().crossVectors(tr, U).normalize();
    this.beams.windows(v(MOON_AT).addScaledVector(tr, 1.6), U, V2, 1.3, 3.0, 3, 2.1, tr, 16, 0.95);
    this.mist = new Mist(R, o3(FIELD, 0, 0, -3), 24, 20, 0.05, 0.22, 3);
    this.mist.holes([[PUDDLE_AT[0], PUDDLE_AT[2], PUDDLE_R + 0.4], [HERO_AT[0], HERO_AT[2] + 0.1, 0.85]]);
    // ---- glows ----
    const it: GlowItem[] = [];
    const w = this.win;
    it.push({ p: v(w.c), s: Math.max(w.w, w.h) * 2.0, bias: 0.04 });                // G_WIN: the window's bloom
    it.push({ p: v(LAMP_AT), s: 0.38, bias: 0.06 });                                  // G_LAMP: the bulb
    it.push({ p: v(LAMP_AT), s: 1.7, bias: -0.05 });                                  // G_LAMPW: its halo
    it.push({ p: o3(BEAN_K, 0, 1.3, -0.35), s: 2.3, bias: 0 });                       // G_PEAK: the warm-white pop rim behind BEAN
    it.push({ p: o3(BEAN_K, -0.58, 1.12, -0.3), s: 1.15, bias: 0 });                  //   magenta kicks
    it.push({ p: o3(BEAN_K, 0.62, 1.22, -0.3), s: 1.15, bias: 0 });
    it.push({ p: o3(BEAN_K, 0, COUNTER.top + 0.06, 0.26), s: 0.8, bias: 0.02 });      // G_UNDER: the horror glow at the counter edge
    const LAY: [number, number, number, number][] = [[-2.3, 3.6, -0.7, 3.2], [0, 4.1, -1.0, 4.0], [2.3, 3.6, -0.7, 3.2], [-1.2, 4.8, -1.6, 3.0], [1.3, 4.9, -1.6, 3.0]];
    LAY.forEach(([x, y, z, s]) => it.push({ p: o3(ONION, x, y, z), s, bias: 0 }));  // G_LAYER: the lantern layers above the roof
    it.push({ p: o3(ONION, -2.0, 2.15, -0.9), s: 1.6, bias: 0 });                     // G_ALARM: red corner pulses
    it.push({ p: o3(ONION, 2.0, 2.15, -0.9), s: 1.6, bias: 0 });
    it.push({ p: o3(ONION, BLADE_X, 3, BLADE_Z[1]), s: 0.9, bias: 0.1 });            // G_BLADE: the blade's cold glint (moves)
    it.push({ p: v(MIX_AT), s: 2.6, bias: -0.6 });                                    // G_MIX: the chemistry core + two orbiting blooms (move)
    it.push({ p: v(MIX_AT), s: 1.4, bias: -0.45 });
    it.push({ p: v(MIX_AT), s: 1.4, bias: -0.45 });
    BEACONS.forEach((b) => it.push({ p: v(b), s: 0.55, bias: 0.06 }));                // G_BEAC: the beacon lamps
    it.push({ p: v(MOON_AT), s: MOON_R * 4.2, bias: -0.8 });                          // G_MOON: the moon's halo (behind the disc)
    it.push({ p: v(MOON_AT), s: MOON_R * 10, bias: -1.0 });
    const fw = WINDOWS[1];
    it.push({ p: v(fw.c), s: Math.max(fw.w, fw.h) * 1.6, bias: 0.05 });            // G_FARM: the farmhouse window
    it.push({ p: v(fw.c), s: Math.max(fw.w, fw.h) * 5.5, bias: 0 });
    FLIES.forEach((q) => it.push({ p: o3(FIELD, ...q), s: 0.075, bias: 0 }));        // G_FLY: fireflies (move)
    if (it.length !== NG) throw new Error("lightfx: glow index table out of sync");
    this.glows = new Glows(R, it, 0.45);
  }

  /** (re)aim the kitchen window shaft along the frozen world sun (once per sun) */
  private aimSun(sunDir: THREE.Vector3) {
    const key = sunDir.toArray().map((x) => x.toFixed(4)).join(",");
    if (key === this.sunKey) return;
    this.sunKey = key;
    const d = sunDir.clone().negate().normalize(); // light TRAVEL direction
    const w = this.win, len = Math.min(5.5, (KITCH.frontZ - KITCH.backZ) / Math.max(0.3, d.z));
    const U = new THREE.Vector3().crossVectors(UP, v(w.n)).normalize();
    this.winShaft.windows(v(w.c).addScaledVector(v(w.n), 0.01), U, UP, w.w * 0.98, w.h * 0.98, 1, w.w, d, len, 0.5);
    this.winMotes.follow(this.winShaft);
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, key = sunKeyOf(id);
    const K = fkAt(id, f), sun = look.light.sunCol;
    const inK = place === "kitchen", inC = place === "onion", inE = place === "eye", inF = place === "field";
    for (let i = 0; i < NG; i++) this.glows.col(i, this.black, 0);
    const hide = (pl: Pool) => pl.set(this.p.set(0, -50, 0), 1, 1, this.black, 0);

    // ================= KITCHEN =================
    const th = thunderAt(id, f) * (f < 1004 ? 1 : 0);
    if (inK) {
      this.aimSun(sunDir);
      const head = headAt(id, t, "bean");
      const gd: G4[] = [g4(head, 0.3), g4(ONION_AT, 0.14)];
      if (id === 3) { const g = gasAt(id, t); if (g) gd.push(g4(g, 0.14)); }
      gd.push(id === 6 ? g4(o3(BASKET_AT, 0, 0.12, 0), 0.16) : g4(RECIPE_AT, 0.2));
      if (id === 6) gd.push(g4(RECIPE_AT, 0.2));
      this.winShaft.cyl([[BEAN_K[0], BEAN_K[2], 0.34, head[1] + 0.32]]); this.winShaft.guard(gd);
      // the gas veil rises off the halves with the gas (shot 3, after the boom settles)
      const b = boomAt(id, t), gk = id === 3 ? K.gas * smooth((f - 446) / 22) : 0;
      if (gk > 0.003) {
        const len = 0.3 + 0.55 * clamp01(b.gas * 1.4);
        this.gasVeil.cone(o3(CLOUD_AT, 0, 0.01, 0), UP, len, 0.12, 0.44, 0.9);
        this.gasVeil.cyl([[BEAN_K[0], BEAN_K[2], 0.34, head[1] + 0.32]]);
        const g = gasAt(id, t);
        this.gasVeil.guard([g4(head, 0.32), g4(ONION_AT, 0.12), ...(g ? [g4(g, 0.14)] : [])]);
      }
      this.gasVeil.look(this.c.setRGB(0.62, 0.95, 0.3), 0.55 * gk * (1 - 0.45 * b.sting), t);
      // the horror under-glow (shot 6): a soft upward cone in front of BEAN from the counter, swelling on "monster"
      const e = endAt(id, t), uk = id === 6 ? K.under * e.loom * (0.55 + 0.45 * e.monster) : 0;
      if (uk > 0.003) {
        const base = o3(BEAN_K, 0, COUNTER.top + 0.03, 0.2);
        this.under.cone(base, new THREE.Vector3(0, 1, -0.1).normalize(), 0.34, 0.12, 0.4, 0.9); // ends under the chin: lights the apron, never the face
        this.under.cyl([[BEAN_K[0], BEAN_K[2], 0.3, head[1] + 0.32]]);
        this.under.guard([g4(head, 0.36), g4(o3(BASKET_AT, 0, 0.12, 0), 0.16)]);
        this.underPool.set(this.p.set(BEAN_K[0], COUNTER.top + 0.004, BEAN_K[2] + 0.42), 0.4, 0.2, this.c2.setRGB(0.55, 1.0, 0.7), 0.35 * uk);
      } else hide(this.underPool);
      this.under.look(this.c.setRGB(0.55, 1.0, 0.72), 0.5 * uk, t);
      // the pendant lamp's pool on the counter
      this.lampPool.set(this.p.set(LAMP_AT[0], COUNTER.top + 0.003, LAMP_AT[2]), 0.75, 0.42, this.c2.setRGB(1.0, 0.78, 0.48), 0.22 * K.lamp);
      // glows: the window bloom (+ the thunder), the lamp, the peak rim, the under-glow
      const wb = tint(sun, [1, 0.9, 0.75], this.c);
      if (th > 0) wb.lerp(this.c2.setRGB(0.85, 0.92, 1.25), clamp01(th));
      this.glows.col(G_WIN, wb, 0.22 * K.win + 0.75 * th);
      this.glows.col(G_LAMP, this.c.setRGB(1.0, 0.86, 0.6), 0.9 * K.lamp);
      this.glows.col(G_LAMPW, this.c.setRGB(1.0, 0.7, 0.4), 0.26 * K.lamp);
      const pk = id === 3 ? K.peak * b.pop * (1 - 0.4 * b.settle) : 0;
      this.glows.col(G_PEAK, this.c.setRGB(1.25, 1.05, 0.55), 0.55 * pk);
      this.glows.col(G_PEAK + 1, this.c.setRGB(1.1, 0.4, 1.05), 0.34 * pk);
      this.glows.col(G_PEAK + 2, this.c.setRGB(1.1, 0.4, 1.05), 0.34 * pk);
      // (G_UNDER stays dark: from the onion's POV a billboard at the counter edge lands right on BEAN's face)
    } else { this.gasVeil.look(this.c, 0, t); this.under.look(this.c, 0, t); hide(this.underPool); hide(this.lampPool); }
    // the shaft: honey (kitchen) / thin (peak) / green-gold (gas) / cold moon (monster) / deep-orange sunset (button)
    const winK = inK ? K.win * (1 + 1.2 * th) : 0;
    const shaftCol = tint(sun, key === "monster" ? [0.95, 0.88, 0.9] : [1.0, 0.86, 0.66], this.c);
    if (th > 0) shaftCol.lerp(this.c2.setRGB(0.8, 0.9, 1.2), clamp01(th));
    this.winShaft.look(shaftCol, 0.55 * winK, t);
    this.winMotes.look(tint(sun, [1, 0.9, 0.74], this.c2), inK ? 1.0 * K.motes : 0, t);

    // ================= THE ONION CELL =================
    if (inC) {
      const c = cellAt(id, t), en = enzAt(id, t), su = sulAt(id, t), eh = headAt(id, t, "enzyme"), sh = headAt(id, t, "sulfur");
      // god rays pour down through the translucent roof into each flat, leaning with the cell sun
      const tr = v(sunTravel("onion")), dr = new THREE.Vector3(tr.x * 0.3, -1, tr.z * 0.3).normalize();
      const cy: [number, number, number, number][] = [[en[0], en[2], 0.26, eh[1] + 0.2], [su[0], su[2], 0.26, sh[1] + 0.2]];
      [-1, 1].forEach((sx, i) => {
        const top = o3(ONION, sx * 1.25, CELL.h - 0.02, 0.15), len = (CELL.h - 0.02) / -dr.y;
        this.rays[i].cone(top, dr, len, 0.34, 0.78, 0.85);
        this.rays[i].cyl(cy);
        this.rays[i].guard([g4(sx < 0 ? eh : sh, 0.26), g4(sx < 0 ? NAME_ENZ_AT : NAME_SUL_AT, 0.24), g4(PLAQUE_AT, 0.3), g4(STATUS_AT, 0.36)]);
        const foot = top.clone().addScaledVector(dr, len);
        this.rayPools[i].set(this.p.set(foot.x, ONION[1] + 0.006, foot.z), 0.8, 0.8, tint(sun, [1, 0.9, 0.72], this.c2), 0.24 * K.rays);
      });
      // the blade's cold glint as it drops (bump through the drop + a short sheen once it lands)
      const by = bladeY(id, t);
      this.glows.pos(G_BLADE, this.p.set(ONION[0] + BLADE_X, by + 0.06, ONION[2] + BLADE_Z[1] - 0.06));
      const gl = Math.sin(Math.PI * clamp01(c.blade)) ** 2 + 0.45 * smooth(c.blade) * (1 - smooth((f - 334) / 18));
      this.glows.col(G_BLADE, this.c.setRGB(0.85, 0.95, 1.25), by < CELL.h + 0.6 ? 0.8 * gl : 0);
      // the slow red alarm pulse in the corners ("cut")
      const al = K.alarm * (0.78 + 0.22 * Math.sin(t * Math.PI * 2 * 1.1));
      this.glows.col(G_ALARM, this.c.setRGB(1.0, 0.18, 0.12), 0.36 * al);
      this.glows.col(G_ALARM + 1, this.c.setRGB(1.0, 0.18, 0.12), 0.36 * al);
      // the chemistry: a core + two blooms orbiting it (green + magenta), tucked behind the folk
      const mk = K.mixG * c.mix, a = t * 4.2, m = v(MIX_AT);
      this.glows.pos(G_MIX, this.p.set(m.x, m.y + 0.6, m.z));
      this.glows.pos(G_MIX + 1, this.p.set(m.x + 0.42 * Math.cos(a), m.y + 0.6 + 0.12 * Math.sin(a * 0.7), m.z + 0.3 * Math.sin(a)));
      this.glows.pos(G_MIX + 2, this.p.set(m.x - 0.42 * Math.cos(a), m.y + 0.6 - 0.12 * Math.sin(a * 0.7), m.z - 0.3 * Math.sin(a)));
      this.glows.col(G_MIX, this.c.setRGB(0.75, 0.85, 0.7), 0.28 * mk);
      this.glows.col(G_MIX + 1, this.c.setRGB(0.45, 1.0, 0.35), 0.42 * mk);
      this.glows.col(G_MIX + 2, this.c.setRGB(1.0, 0.32, 0.92), 0.42 * mk);
      this.mixPool.set(this.p.set(m.x, ONION[1] + 0.007, m.z), 1.1, 0.8, this.c2.setRGB(0.5, 1.0, 0.4), 0.3 * mk);
      // the lantern layers above the roof
      for (let i = 0; i < NLAYER; i++) this.glows.col(G_LAYER + i, tint(sun, [1.0, 0.86, 0.58], this.c), (i < 3 ? 0.2 : 0.14) * K.layer);
    } else { this.rayPools.forEach(hide); hide(this.mixPool); }
    this.rays.forEach((s, i) => s.look(tint(sun, [1.0, 0.9, 0.72], this.c), inC ? 0.3 * K.rays : 0, t + i * 3.1));

    // ================= THE EYE ROOM =================
    if (inE) {
      const e = eyeAt(id, t), tr = v(sunTravel("eye"));
      const heads = NERVES.map((_n, i) => headAt(id, t, "nerve" + i));
      this.eyeShaft.cone(o3(WINDOW_AT, 0, 0, 0.03), tr, 4.6, WINDOW_R * 0.95, WINDOW_R * 1.3, 0.6);
      this.eyeShaft.cyl(NERVES.map((_n, i) => { const q = nerveAt(id, t, i); return [q[0], q[2], 0.2, heads[i][1] + 0.18] as [number, number, number, number]; }));
      this.eyeShaft.guard([g4(WINDOW_AT, 0.42), ...heads.map((h) => g4(h, 0.2))]);
      // the window's pools: on the desk (its lower half) and where the centre ray lands on the floor
      this.deskPool.set(this.p.set(DESK_AT[0], DESK_AT[1] + 0.004, DESK_AT[2]), DESK_W * 0.36, 0.22, tint(sun, [1, 0.96, 0.9], this.c2), 0.26 * K.pool);
      const s = (WINDOW_AT[1] - EYE[1]) / -tr.y, fy = Math.max(EYE[1], floodY(id, t));
      this.floorPool.set(this.p.set(WINDOW_AT[0] + tr.x * s, fy + 0.008, WINDOW_AT[2] + tr.z * s), WINDOW_R * 1.1, WINDOW_R * 1.1 / Math.max(0.3, -tr.y), tint(sun, [1, 0.96, 0.9], this.c2), 0.2 * K.pool);
      // the red BEACON sweeps: soft cones turning round each beacon (1 rev / s, opposite phases)
      const bk = K.beacon * e.alarm * (1 - 0.7 * e.cheer);
      BEACONS.forEach((b, i) => {
        const a = t * Math.PI * 2 + i * Math.PI, d = new THREE.Vector3(Math.cos(a), -0.32, Math.sin(a)).normalize();
        this.beacons[i].cone(o3(b, 0, -0.04, 0), d, 3.2, 0.05, 0.75, 0.85);
        this.beacons[i].guard([g4(WINDOW_AT, 0.42), ...heads.map((h) => g4(h, 0.2))]);
        this.beacons[i].look(this.c.setRGB(1.0, 0.16, 0.1), 0.42 * bk, t);
        // the lamp glows brighter as its beam swings toward the lens
        const toC = this.p.set(cam.position.x - b[0], 0, cam.position.z - b[2]).normalize(), face = Math.max(0, d.x * toC.x + d.z * toC.z);
        this.glows.col(G_BEAC + i, this.c.setRGB(1.0, 0.22, 0.14), bk * (0.35 + 0.55 * face * face));
      });
      // caustics on the walls + ceiling once the water is in (above the water line)
      const ck = K.caus * smooth(e.flood * 3), wl = floodY(id, t);
      this.caus.forEach((w, i) => w.look(tint(sun, [0.75, 1.0, 1.0], this.c), (i === 3 ? 0.16 : 0.12) * ck, t + i * 1.7, i === 3 ? -1e4 : wl - 0.02));
    } else { hide(this.deskPool); hide(this.floorPool); this.beacons.forEach((s) => s.look(this.c, 0, t)); this.caus.forEach((w) => w.look(this.c, 0, t)); }
    this.eyeShaft.look(tint(sun, [1.0, 0.96, 0.9], this.c), inE ? 0.26 * K.eyeW : 0, t);

    // ================= THE GARDEN =================
    if (inF) {
      this.glows.col(G_MOON, tint(sun, [0.85, 0.92, 1.0], this.c), 0.34 * K.moon);
      this.glows.col(G_MOON + 1, tint(sun, [0.6, 0.7, 1.0], this.c), 0.12 * K.moon);
      this.glows.col(G_FARM, this.c.setRGB(1.0, 0.74, 0.38), 0.7 * K.farm);
      this.glows.col(G_FARM + 1, this.c.setRGB(1.0, 0.6, 0.3), 0.14 * K.farm);
      FLIES.forEach((q, i) => {
        const ph = i * 2.17;
        this.glows.pos(G_FLY + i, this.p.set(FIELD[0] + q[0] + 0.2 * Math.sin(t * 0.7 + ph), FIELD[1] + q[1] + 0.12 * Math.sin(t * 1.1 + ph * 2), FIELD[2] + q[2] + 0.16 * Math.cos(t * 0.6 + ph * 1.7)));
        const br = 0.2 + 0.8 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.3 + ph * 1.3), 3); // a slow breathing glow, never a hard blink
        this.glows.col(G_FLY + i, this.c.setRGB(0.82, 1.0, 0.42), 0.9 * br * K.fly);
      });
    }
    this.beams.look(tint(sun, [0.8, 0.88, 1.0], this.c), inF ? 0.1 * K.beams : 0, t);
    this.mist.look(this.c2.setRGB(0.3, 0.4, 0.72), inF ? 0.2 * K.mist : 0, t);

    this.glows.commit(true); this.root.visible = !DEBUG_OFF;
  }
}
