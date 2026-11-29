// OWNER: looks agent (with looks.ts). Light you can SEE, all built from lightfx_kit.ts (NOINK, additive, transparent,
// depthWrite false, deterministic: pure functions of id, t):
//   CABIN (shots 1, 3, 6): a soft OVAL haze shaft through every LEFT window (sets WINDOWS, place "plane", n +x), aimed
//     along the frozen world sun (looks.ts SUN_BEARING: honey across the aisle toward the lens; "dusk": lower, longer,
//     orange-pink), dust motes drifting in each, a soft bloom on each sunlit window; THE PEAK: the shafts go cyan + thin
//     and a cyan / magenta POP rim glows behind BEAN (two levels on the buzz, never a strobe).
//   EAR (shots 2, 4): the round light pouring DOWN through the drum skylight (a SOFT tapered cone from DRUM_AT that
//     brightens + tightens as drumBulge grows) + its floor pool + a gentle caustic shimmer; the drum's own bloom (hot on
//     the bulge); the canal's glow from the outer-ear OPENING (bloom + a soft shaft down the canal); the tunnel's STRING
//     LIGHTS (bulbs along TUBE_PATH on the tube wall, a slow colour chase) + a warm mouth glow and floor spill once the
//     mouth snaps open (doorOpen).
//   BOLOGNA (shot 5): the round crimson DUSK SHAFT through the OCULUS (sets WINDOWS place "bologna", round) along the
//     bologna sun, smoky (heavy noise) + motes; warm CANDLE glows + floor pools (lightfx_candle.ts candleK: a gentle
//     deterministic flicker); "reveal": the others drop to embers, the one candle swells, a soft warm pool + spot on
//     the doctor + patient.
// Every strength follows the LOOK weights (the same chained LOOK_RAMPS logic as world.ts lookAt), so a light turn in
// looks.ts and the visible light here always move together; shaft colours are the look's own sun colour.
// FACES + TEXT STAY CLEAN: every shaft stops behind the characters (keep-out cylinders, tops tracking the heads) AND
// view rays that pass near the x-ray cutaway, BEAN / the attendant (cabin), the map / altimeter / sign / mouth (ear),
// the date stone, the book splat or the pudding lose most of their haze (soft per-ray guards; NOT on the 1704 faces:
// in the dense oculus smoke a guard reads as a dark halo, the keep-outs + the cap keep them clean there); shafts are
// capped + saturated (never a beige veil), every cone is soft-edged from every viewpoint.
import * as THREE from "three";
import { LookDef, sunTravel, sunKeyOf } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, V3, EAR, BOLOGNA, PLANE, BEAT, peakAt, clamp01, smooth } from "./story";
import { WINDOWS, CABIN, ROOM_B, OCULUS_AT, OCULUS_R, CANDLES } from "./sets";
import { ROOM, CANAL, DRUM_AT, DRUM_R, drumBulge, OPENING_AT, DOOR_AT, DOOR_R, doorOpen, tubeAt, TUBE_R } from "./ear";
import { BEAN_PLANE, PASSENGERS, EAR_AT, attAt, docAt, PATIENT_AT, headAt } from "./cast";
import { MAP_AT, ALT_AT, SIGN_AT, DATE_AT, SPLAT_AT, PUDDING_AT } from "./props";
import { Shaft, Motes, Glows, GlowItem, Pool, Caustics } from "./lightfx_kit";
import { candleK, revealK, REVEAL_CANDLE } from "./lightfx_candle";

// ---------------- per-look strengths of the visible light (mixed exactly like the looks) ----------------
type FK = { win: number; motes: number; peak: number; drum: number; hot: number; canal: number; caus: number; ocu: number; candle: number };
const Z: FK = { win: 0, motes: 0, peak: 0, drum: 0, hot: 0, canal: 0, caus: 0, ocu: 0, candle: 0 };
const FXK: Record<Look, FK> = {
  cabin: { ...Z, win: 1, motes: 0.8 },                       // honey shafts through the oval windows, drifting dust
  peak: { ...Z, win: 0.3, motes: 0.12, peak: 1 },            // the shafts go cyan + thin, the POP rim
  dusk: { ...Z, win: 1.3, motes: 1 },                        // sunset: deeper, longer shafts
  ear: { ...Z, drum: 1, canal: 1, caus: 1 },                 // the cosy room under the glowing skylight
  climb: { ...Z, drum: 0.72, canal: 0.5, caus: 0.55 },       // the canal light thins + cools
  bulge: { ...Z, drum: 1.15, hot: 1, canal: 0.75, caus: 0.45 }, // pressure: the stretched drum glows hot
  rush: { ...Z, drum: 0.95, canal: 1, caus: 0.85 },          // the fresh cyan gust
  balanced: { ...Z, drum: 0.85, canal: 0.8, caus: 0.8 },     // the exhale
  bologna: { ...Z, ocu: 1, motes: 1, candle: 1 },            // THE TURN: the crimson oculus shaft, candles, smoke
  reveal: { ...Z, ocu: 0.22, motes: 0.3, candle: 1 },        // one candle (lightfx_candle.ts dims the others)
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
const rampF = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
type G4 = [number, number, number, number];
const g4 = (p: V3, r: number): G4 => [p[0], p[1], p[2], r];

/** DEBUG (stills only, keep false): draw the tunnel string lights through the lead's placeholder walls */
const DEBUG_STRINGS = false;

// glow indices (main set)
const NSTR = 40;                       // tunnel string-light bulbs
const G_DRUM = 0, G_DRUMHOT = 1, G_OPEN = 2, G_OPENW = 3, G_MOUTH = 4, G_PEAK = 5, G_CAND = 8, NC = CANDLES.length, G_REVEAL = G_CAND + 2 * NC, G_WIN = G_REVEAL + 1;
const STR_COLS: [number, number, number][] = [[1.0, 0.82, 0.42], [1.0, 0.5, 0.62], [0.5, 0.9, 1.0], [0.7, 1.0, 0.6]];

export class LightFx {
  root = new THREE.Group();
  // cabin
  private wins = WINDOWS.filter((w) => w.place === "plane" && w.n[0] > 0).sort((a, b) => b.c[2] - a.c[2]);
  private winShafts: Shaft[] = []; private winMotes: Motes[] = [];
  // ear
  private drum: Shaft; private drumPool: Pool; private drumCaus: Caustics; private canal: Shaft; private mouthPool: Pool;
  // bologna
  private ocu: Shaft; private ocuMotes: Motes; private candPools: Pool[] = []; private revSpot: Shaft; private revPool: Pool;
  private glows: Glows; private strings: Glows;
  private sunKey = "";
  private c = new THREE.Color(); private c2 = new THREE.Color(); private p = new THREE.Vector3();

  constructor() {
    const R = this.root;
    // ---- cabin: one soft oval shaft per LEFT window ----
    const cMin: THREE.Vector3Tuple = [PLANE[0] - CABIN.wallX, PLANE[1], PLANE[2] + CABIN.rearZ], cMax: THREE.Vector3Tuple = [PLANE[0] + CABIN.wallX, PLANE[1] + CABIN.ceilY, PLANE[2] + CABIN.bulkZ];
    this.wins.forEach((_w, i) => {
      const s = new Shaft(R, 20);
      s.room(cMin, cMax, PLANE); s.shape([0.6, 1.0], 0.04, 0.24, 0.45);
      this.winShafts.push(s); this.winMotes.push(new Motes(R, s, 34, 101 + i * 13));
    });
    // ---- ear: the drum skylight pour, the canal shaft ----
    const eMin: THREE.Vector3Tuple = [EAR[0] + ROOM.x0, EAR[1], EAR[2] + ROOM.z0], eMax: THREE.Vector3Tuple = [EAR[0] + ROOM.x1, EAR[1] + ROOM.h, EAR[2] + ROOM.z1];
    this.drum = new Shaft(R, 22); this.drum.room(eMin, eMax, EAR); this.drum.shape([0.72, 1.0], 0.06, 0.2, 0.4);
    this.drumPool = new Pool(R); this.drumCaus = new Caustics(R, 64);
    this.canal = new Shaft(R, 18);
    this.canal.room([EAR[0] + CANAL.x0, EAR[1] + CANAL.y0, EAR[2] + CANAL.z0], [EAR[0] + CANAL.x1, EAR[1] + CANAL.y1, EAR[2] + CANAL.z1], EAR);
    this.canal.shape([0.5, 1.0], 0.12, 0.18, 0.45);
    this.mouthPool = new Pool(R);
    // ---- bologna: the oculus dusk shaft (smoky), candle pools, the reveal spot ----
    const bMin: THREE.Vector3Tuple = [BOLOGNA[0] + ROOM_B.x0, BOLOGNA[1], BOLOGNA[2] + ROOM_B.z0], bMax: THREE.Vector3Tuple = [BOLOGNA[0] + ROOM_B.x1, BOLOGNA[1] + ROOM_B.h, BOLOGNA[2] + ROOM_B.z1];
    this.ocu = new Shaft(R, 24); this.ocu.room(bMin, bMax, BOLOGNA); this.ocu.shape([0.42, 1.0], 0.03, 0.24, 0.85);
    this.ocuMotes = new Motes(R, this.ocu, 150, 77, 1.2);
    CANDLES.forEach(() => this.candPools.push(new Pool(R)));
    this.revSpot = new Shaft(R, 18); this.revSpot.room(bMin, bMax, BOLOGNA); this.revSpot.shape([0.8, 1.0], 0.25, 0.14, 0.5);
    this.revPool = new Pool(R);
    // ---- glows ----
    const items: GlowItem[] = [];
    items.push({ p: o3(DRUM_AT, 0, -0.06, 0), s: 2.6, bias: 0 });                 // G_DRUM: the skylight's bloom
    items.push({ p: o3(DRUM_AT, 0, -0.04, 0), s: 1.5, bias: 0 });                 // G_DRUMHOT: the stretched drum glows hot
    items.push({ p: v(OPENING_AT), s: 1.6, bias: 0.1 });                          // G_OPEN: the outer-ear opening
    items.push({ p: v(OPENING_AT), s: 3.6, bias: 0 });                            // G_OPENW: its wide spill
    items.push({ p: o3(DOOR_AT, 0, 0, -0.25), s: 1.5, bias: 0 });                 // G_MOUTH: the lit tunnel seen through the mouth
    items.push({ p: o3(BEAN_PLANE, 0, 1.0, -0.3), s: 2.4, bias: 0 });             // G_PEAK: cyan rim behind BEAN
    items.push({ p: o3(BEAN_PLANE, -0.6, 0.85, -0.25), s: 1.2, bias: 0 });         //   magenta side kicks
    items.push({ p: o3(BEAN_PLANE, 0.62, 0.95, -0.25), s: 1.2, bias: 0 });
    CANDLES.forEach((c) => { items.push({ p: o3(c, 0, 0.03, 0), s: 0.16, bias: 0.03 }); items.push({ p: o3(c, 0, 0.02, 0), s: 1.0, bias: -0.02 }); }); // core + halo
    items.push({ p: o3(BOLOGNA, 0.05, 1.25, -1.45), s: 2.4, bias: 0 });            // G_REVEAL: a warm halo behind the pair
    this.wins.forEach((w) => items.push({ p: v(w.c), s: Math.max(w.w, w.h) * 2.2, bias: 0.04 })); // G_WIN: sunlit window bloom
    this.glows = new Glows(R, items, 0.5);
    // the tunnel's string lights: bulbs on the tube wall, spiralling down the slide
    const bulbs: GlowItem[] = [];
    for (let i = 0; i < NSTR; i++) {
      const u = (i + 0.5) / NSTR, a = tubeAt(u), b = tubeAt(Math.min(1, u + 0.01)), c0 = tubeAt(Math.max(0, u - 0.01));
      const tg = v(b).sub(v(c0)).normalize(), side = new THREE.Vector3().crossVectors(tg, UP).normalize();
      if (side.lengthSq() < 0.5) side.set(1, 0, 0);
      const up2 = new THREE.Vector3().crossVectors(side, tg).normalize(), ang = i * 2.1;
      const p = v(a).addScaledVector(side, Math.cos(ang) * TUBE_R * 0.86).addScaledVector(up2, Math.sin(ang) * TUBE_R * 0.86);
      bulbs.push({ p, s: 0.11, bias: 0.02 });
    }
    // + the mouth ring of bulbs (around the porthole, just inside it)
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; bulbs.push({ p: o3(DOOR_AT, Math.cos(a) * DOOR_R * 0.92, Math.sin(a) * DOOR_R * 0.9, 0.06), s: 0.1, bias: 0.03 }); }
    this.strings = new Glows(R, bulbs, 0.12, !DEBUG_STRINGS);
  }

  /** (re)aim the cabin window shafts along the frozen world sun (once per sun) */
  private aimSun(sunDir: THREE.Vector3) {
    const key = sunDir.toArray().map((x) => x.toFixed(4)).join(",");
    if (key === this.sunKey) return;
    this.sunKey = key;
    const d = sunDir.clone().negate().normalize(); // light TRAVEL direction
    const len = Math.min(6, (2 * CABIN.wallX + 0.4) / Math.max(0.3, d.x));
    this.wins.forEach((w, i) => {
      const U = new THREE.Vector3().crossVectors(UP, v(w.n)).normalize();
      this.winShafts[i].windows(v(w.c).addScaledVector(v(w.n), 0.01), U, UP, w.w, w.h, 1, w.w, d, len, 0.55);
      this.winMotes[i].follow(this.winShafts[i]);
    });
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, key = sunKeyOf(id);
    const K = fkAt(id, f), sun = look.light.sunCol;
    const inPlane = place === "plane", inEar = place === "ear", inBol = place === "bologna";
    // ================= CABIN =================
    if (inPlane) {
      this.aimSun(sunDir);
      const bean = headAt(id, t, "bean"), att = attAt(id, t), attH = headAt(id, t, "attendant");
      const guards: G4[] = [g4(bean, 0.3)];
      if (id === 1) guards.push(g4(EAR_AT, 0.2));                              // the x-ray cutaway (portal 0 face)
      if (id === 6) guards.push(g4(attH, 0.28), g4(PUDDING_AT, 0.14));         // the attendant's smile, the pudding (portal 2)
      this.wins.forEach((w, i) => {
        const cy: [number, number, number, number][] = [];
        if (i === 0) cy.push([BEAN_PLANE[0], BEAN_PLANE[2], 0.32, 1.38]);
        if (id === 6 && Math.abs(att[2] - w.c[2]) < 1.2) cy.push([att[0], att[2], 0.3, 1.85]);
        for (const pp of PASSENGERS) if (cy.length < 3 && pp[2] < w.c[2] + 0.2 && pp[2] > w.c[2] - 1.0) cy.push([pp[0], pp[2], 0.28, 1.3]);
        this.winShafts[i].cyl(cy); this.winShafts[i].guard(guards);
      });
    }
    // the honey (cabin) / cyan (peak) / orange-pink (dusk) shafts: the shaft by BEAN's own window is weaker (it crosses
    // in front of him toward the lens)
    const winK = inPlane ? K.win : 0;
    const shaftCol = tint(sun, key === "dusk" ? [1.0, 0.8, 0.72] : [1.0, 0.86, 0.64], this.c);
    this.winShafts.forEach((s, i) => s.look(shaftCol, (i === 0 ? 0.5 : 0.62) * winK, t + i * 2.3)); // (cam) BEAN's own shaft now crosses beside him to the sunlit backpack seat: let it read
    const moteCol = tint(sun, [1, 0.9, 0.72], this.c2);
    this.winMotes.forEach((m) => m.look(moteCol, inPlane ? 1.0 * K.motes : 0, t));
    // ================= EAR =================
    const bulgeN = inEar ? clamp01(drumBulge(id, t) / 0.55) : 0;
    const drumK = inEar ? K.drum * (1 + 0.45 * bulgeN) : 0;
    if (inEar) {
      // the pour leans a little with the ear "sun" (the canal opening up-left), tightens as the drum domes up
      const tr = v(sunTravel("ear")), dr = new THREE.Vector3(tr.x * 0.28, -1, tr.z * 0.28).normalize();
      const top = o3(DRUM_AT, 0, -0.04, 0), len = (DRUM_AT[1] - EAR[1] + 0.1) / -dr.y;
      const r0 = DRUM_R * (0.9 - 0.12 * bulgeN), r1 = DRUM_R * (1.32 - 0.36 * bulgeN);
      this.drum.cone(top, dr, len, r0, r1, 0.85);
      this.drum.guard([g4(MAP_AT, 0.5), g4(ALT_AT, 0.34), g4(SIGN_AT, 0.32), g4(DOOR_AT, 0.5)]);
      const foot = top.clone().addScaledVector(dr, len - 0.1 / -dr.y).setY(EAR[1] + 0.006);
      this.drumPool.set(foot, r1 * 0.95, r1 * 0.95, tint(sun, [1, 0.88, 0.72], this.c2), 0.3 * drumK);
      this.drumCaus.place(this.p.copy(foot).setY(EAR[1] + 0.008), r1 * 0.9, 1.5);
      // the canal: from the opening toward the drum
      const op = v(OPENING_AT), cd = v(DRUM_AT).sub(op).normalize();
      this.canal.cone(op, cd, 3.0, 0.32, 0.95, 0.85);
    }
    // (qa1) the pour fades while the lens is INSIDE its cone (the portal-0 landing 118-166 looks up from under the
    // skylight): seen from inside, the haze veils the whole frame beige; from outside (every wide shot) it is unchanged
    let drumIn = 1;
    if (inEar) {
      const cp = cam.position, rc = Math.hypot(cp.x - DRUM_AT[0], cp.z - DRUM_AT[2]);
      drumIn = cp.y < DRUM_AT[1] ? 0.15 + 0.85 * smooth((rc - 0.75 * DRUM_R) / (0.55 * DRUM_R)) : 1;
    }
    this.drum.look(tint(sun, [1.0, 0.9, 0.76], this.c), 0.26 * drumK * drumIn, t);
    if (!inEar) this.drumPool.set(this.p.set(0, -50, 0), 1, 1, this.c2, 0);
    this.drumCaus.look(tint(sun, [1, 0.92, 0.78], this.c2), inEar ? 0.12 * K.caus * (1 - 0.4 * bulgeN) : 0, t);
    const canK = inEar ? K.canal : 0;
    this.canal.look(tint(sun, [1.0, 0.9, 0.8], this.c), 0.36 * canK, t + 5.0);
    // the tunnel's string lights (snap open with a quick 5-frame swell, a slow colour chase down the slide)
    const open = inEar ? (id === 4 ? 1 : clamp01(doorOpen(id, t)) * rampF(f, BEAT.snap - 1, BEAT.snap + 5)) : 0;
    for (let i = 0; i < this.strings.n; i++) {
      const isRing = i >= NSTR, ch = 0.72 + 0.28 * Math.sin(t * 5.0 - i * 0.7);
      const col = STR_COLS[i % 4];
      this.c.setRGB(col[0], col[1], col[2]);
      // (cam) the tube's own string lights are ear.ts's (bulbs + halos on its two smooth strands): only the mouth ring here
      this.strings.col(i, this.c, isRing ? open * 0.75 * ch : 0);
    }
    this.strings.commit(open > 0.003);
    this.mouthPool.set(o3(DOOR_AT, 0, -DOOR_AT[1] + EAR[1] + 0.007, 0.55), 0.75, 0.6, this.c2.setRGB(1.0, 0.78, 0.5), inEar ? 0.22 * open : 0);
    // ================= BOLOGNA =================
    const rv = revealK(id, t);
    if (inBol) {
      const tr = v(sunTravel("bologna")), oc = v(OCULUS_AT).add(new THREE.Vector3(0, 0, 0.03));
      this.ocu.cone(oc, tr, 7.0, OCULUS_R * 0.95, OCULUS_R * 1.25, 0.6);
      const doc = docAt(id, t), dh = headAt(id, t, "doctor"), ph = headAt(id, t, "patient");
      this.ocu.cyl([[doc[0], doc[2], 0.34, dh[1] + 0.32], [PATIENT_AT[0], PATIENT_AT[2], 0.32, ph[1] + 0.22]]); // tops track the heads (+ the wig)
      this.ocu.guard([g4(DATE_AT, 0.5), g4(SPLAT_AT, 0.22)]);
      this.ocuMotes.follow(this.ocu);
      // the reveal: a soft warm spot from above onto the pair (the candle's light gathered), guards on the faces
      const mid = o3(BOLOGNA, 0.05, 0, -1.2);
      this.revSpot.cone(o3(BOLOGNA, 0.05, 3.9, -1.0), mid.clone().sub(o3(BOLOGNA, 0.05, 3.9, -1.0)).normalize(), 3.95, 0.2, 1.05, 0.9);
      this.revSpot.guard([g4(SPLAT_AT, 0.2)]);
      this.revPool.set(this.p.set(mid.x, BOLOGNA[1] + 0.006, mid.z + 0.25), 1.25, 1.0, this.c2.setRGB(1.0, 0.7, 0.4), 0.42 * rv);
      CANDLES.forEach((c, i) => {
        const ck = candleK(id, t, i);
        this.candPools[i].set(this.p.set(c[0], BOLOGNA[1] + 0.005, c[2] + 0.1), 1.0 + 0.3 * c[1], 1.0 + 0.3 * c[1], this.c2.setRGB(1.0, 0.62, 0.3), 0.16 * ck * K.candle);
      });
    } else {
      this.revPool.set(this.p.set(0, -50, 0), 1, 1, this.c2, 0);
      this.candPools.forEach((pl) => pl.set(this.p.set(0, -50, 0), 1, 1, this.c2, 0));
    }
    const ocuK = inBol ? K.ocu : 0;
    this.ocu.look(tint(sun, [1.0, 0.62, 0.55], this.c), 0.5 * ocuK, t);
    this.ocuMotes.look(tint(sun, [1, 0.78, 0.62], this.c2), inBol ? 1.3 * K.motes : 0, t);
    this.revSpot.look(this.c.setRGB(1.0, 0.72, 0.42), inBol ? 0.18 * rv : 0, t);
    // ================= GLOWS =================
    let anyG = false;
    // the drum skylight bloom (warm -> cool -> HOT pink -> cyan with the look), stronger as it domes
    const dt = inEar ? drumTopY(id, t) : 0;
    this.glows.pos(G_DRUM, this.p.set(DRUM_AT[0], dt - 0.06, DRUM_AT[2]));
    this.glows.pos(G_DRUMHOT, this.p.set(DRUM_AT[0], dt - 0.03, DRUM_AT[2]));
    // (the drum bloom clears as the camera comes under the skylight: no beige veil over the portal-0 landing)
    const camDrum = inEar ? cam.position.distanceTo(this.p.set(DRUM_AT[0], dt, DRUM_AT[2])) : 0;
    this.glows.col(G_DRUM, tint(sun, [1, 0.9, 0.78], this.c), inEar ? 0.22 * K.drum * smooth((camDrum - 1.4) / 1.4) : 0);
    this.glows.col(G_DRUMHOT, this.c.setRGB(1.0, 0.45, 0.68), inEar ? 0.32 * K.hot * bulgeN : 0);
    this.glows.col(G_OPEN, tint(sun, [1, 0.94, 0.84], this.c), 0.5 * canK);
    this.glows.col(G_OPENW, tint(sun, [1, 0.82, 0.7], this.c), 0.18 * canK);
    this.glows.col(G_MOUTH, this.c.setRGB(1.0, 0.75, 0.45), inEar ? 0.3 * open : 0);
    anyG ||= inEar;
    // THE PEAK: a cold cyan rim + magenta side kicks behind BEAN (two levels on the buzz, eases on the settle)
    const pk = peakAt(id, t), peakK = inPlane ? K.peak * pk.pop * (pk.buzz > 0.25 ? 1 : 0.88) * (1 - 0.35 * pk.settle) : 0;
    this.glows.col(G_PEAK, this.c.setRGB(0.35, 0.95, 1.3), 0.62 * peakK);
    this.glows.col(G_PEAK + 1, this.c.setRGB(0.95, 0.45, 1.2), 0.36 * peakK);
    this.glows.col(G_PEAK + 2, this.c.setRGB(0.95, 0.45, 1.2), 0.36 * peakK);
    anyG ||= peakK > 0.003;
    // candles: a warm core + halo each (the reveal candle swells, the others drop to embers)
    for (let i = 0; i < NC; i++) {
      const ck = inBol ? candleK(id, t, i) * K.candle : 0;
      this.glows.col(G_CAND + 2 * i, this.c.setRGB(1.0, 0.86, 0.55), 0.85 * ck);
      this.glows.col(G_CAND + 2 * i + 1, this.c.setRGB(1.0, 0.56, 0.26), (i === REVEAL_CANDLE ? 0.3 : 0.26) * ck);
    }
    this.glows.col(G_REVEAL, this.c.setRGB(1.0, 0.6, 0.3), inBol ? 0.2 * rv : 0);
    anyG ||= inBol;
    // the sunlit windows' bloom
    const wk = inPlane ? K.win : 0;
    this.wins.forEach((_w, i) => this.glows.col(G_WIN + i, tint(sun, [1, 0.88, 0.7], this.c), 0.24 * wk));
    anyG ||= wk > 0.003;
    this.glows.commit(anyG);
  }
}
const drumTopY = (id: number, t: number) => DRUM_AT[1] + drumBulge(id, t);
