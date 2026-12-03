// OWNER: agent a (sets + looks). The BATH (shots 1-4, 6), HALL (5) and STUDIO (7, 8) visible-light layers (see lightfx.ts).
// All NOINK, additive, deterministic (pure functions of t / f); every colour holds >= 4 frames (never a strobe); faces + text
// guarded (cast headAt: shafts lose their haze on rays that pass a face; halos + bokeh sit BEHIND the head cards; the ECHO knob;
// the speaker WALL (a wash AROUND its rectangle, never on it); the booth window's wiped patch); backgrounds stay SHARP.
//   BATH : THE LOW WARM SUNBEAM: a fat golden shaft from the frosted window (sets_bath BWIN) slanting down across the alcove
//          over BEAN's head onto the back tiles (dimmed while the curtain is shut in shot 1), slow motes in it; STEAM: a warm
//          cloud under the alcove + room ceilings and soft drifting steam puffs (blue in the shade, warm near the beam: never on
//          his face); the CURTAIN's warm backlight in shot 1 (BEAN's dark silhouette reads against it); a cyan-white BLOOM on the
//          tiles at every voice-wave hit (story hitK: with the rig's hit light + body's flash the gleam READS); the GOLD swell on
//          "deep and rich" (a honey glow behind him); THE PEAK ("diva"): a hot SPOTLIGHT cone from above, a magenta halo behind
//          him and coloured BOKEH twinkling on the tiles round him (4-frame holds).
//   HALL : flat + dull: the ceiling light's glow, a thin warm LINE under the bathroom door + a lazy steam wisp curling out.
//   STUDIO: the warm floor LAMP (a soft cone, the shade's glow, a honey pool on the floor), the VU meters' amber glow (pulsing
//          with story vuAt), the red REC halo, dim downlights, a cool blue haze under the ceiling, the booth's warm glow behind
//          the singer (the fogged ghost), the speaker wall's cyan wash as it lights up; from 734 ("booth") the wiped window
//          SPILLS warm shower-gold light: a wash round the window, a shaft + a pool down onto the floor.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { BATH, HALL, STUDIO, ECHO_KEYS, hitK, bathAt, memeAt, studioAt, vuAt, LAMP_L, VU_L, RECLAMP_L, SPKWALL_L, SPKWALL_W, SPKWALL_H, WIPE_C, ECHO_L } from "./story";
import { headAt } from "./cast";
import { Shaft, Motes, Glows, Pool, Mist, WallWash } from "./lightfx_kit";
import { BWIN } from "./sets_bath";
import { HDOOR } from "./sets_hall";
import { SWIN, DOWNLIGHTS } from "./sets_studio";

type G4 = [number, number, number, number];
const g4 = (p: THREE.Vector3Tuple, r: number): G4 => [p[0], p[1], p[2], r];
const V = (o: THREE.Vector3Tuple, x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const BLACK = new THREE.Color(0, 0, 0);
const hold4 = (f: number, a: number, b: number, seed = 0) => (Math.floor(f / 4 + seed) % 2 ? a : b);
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

class PlaceFx {
  root = new THREE.Group();
  protected c = new THREE.Color(); protected c2 = new THREE.Color(); protected p = new THREE.Vector3();
  hide() { this.root.visible = false; }
}

// ============================================================================ BATH
/** soft steam puffs (local): [x, y, z, size, drift phase] placed AWAY from BEAN's head zone (|x| < 0.4, y 1.05..1.85) */
const PUFFS: [number, number, number, number, number][] = [
  [-0.62, 2.12, -0.75, 0.9, 0.1], [0.6, 2.2, -0.8, 1.0, 0.7], [-0.1, 2.38, -1.0, 1.1, 0.35], [0.58, 0.98, -0.62, 0.7, 0.55],
  [-0.6, 0.95, -0.6, 0.7, 0.85], [-1.15, 2.1, 0.4, 1.2, 0.2], [1.1, 2.15, 0.2, 1.2, 0.6], [0.0, 2.4, 0.9, 1.4, 0.45],
  [-1.2, 1.3, 1.4, 1.0, 0.9], [1.25, 1.35, 1.5, 1.0, 0.15],
];
/** THE PEAK's bokeh on the tiles round the diva (local, on the back wall): [x, y, size, colour index] */
const BOKEH: [number, number, number, number][] = [
  [-0.62, 1.95, 0.22, 0], [-0.45, 2.2, 0.16, 1], [0.5, 2.1, 0.2, 2], [0.66, 1.75, 0.15, 0], [-0.68, 1.45, 0.17, 2],
  [0.62, 1.3, 0.2, 1], [-0.3, 2.42, 0.14, 2], [0.28, 2.38, 0.18, 0], [-0.7, 1.05, 0.15, 1], [0.7, 1.0, 0.16, 2],
];
const BOKEH_C: [number, number, number][] = [[1.0, 0.35, 0.75], [1.0, 0.8, 0.35], [0.6, 0.4, 1.0]];
const WALL_HITS = ECHO_KEYS.map((k, i) => [i, k] as const).filter(([, k]) => k[2] !== "M" && k[2] !== "E");

export class BathFx extends PlaceFx {
  private beam: Shaft; private motes: Motes; private spot: Shaft; private mistA: Mist; private mistR: Mist; private G: Glows;
  private puffs: Glows; private hits: Glows; private bokeh: Glows;
  constructor() {
    super();
    const R = this.root;
    const lo: THREE.Vector3Tuple = [BATH[0] - 0.78, 0, BATH[2] - 1.25], hi: THREE.Vector3Tuple = [BATH[0] + 0.78, 2.6, BATH[2] - 0.46];
    this.beam = new Shaft(R, 24); this.beam.room(lo, hi, BATH); this.beam.shape([0.6, 1.0], 0.04, 0.32, 0.55);
    this.motes = new Motes(R, this.beam, 90, 4401, 1.0);
    this.spot = new Shaft(R, 20); this.spot.room([BATH[0] - 1.5, 0, BATH[2] - 1.25], [BATH[0] + 1.5, 2.6, BATH[2] + 3.0], BATH); this.spot.shape([0.8, 1.0], 0.05, 0.3, 0.3);
    this.mistA = new Mist(R, V(BATH, 0, 0, -0.85), 1.56, 0.8, 2.05, 2.5, 3);
    this.mistR = new Mist(R, V(BATH, 0, 0, 1.2), 3.0, 3.4, 2.15, 2.5, 2);
    this.G = new Glows(R, [
      { p: V(BATH, 0, 1.45, -1.05), s: 2.4, bias: -0.1 },                       // 0 the curtain's warm backlight (shot 1), behind BEAN
      { p: V(BATH, 0, 1.5, -1.15), s: 2.2, bias: -0.1 },                        // 1 the GOLD swell (behind him)
      { p: V(BATH, 0, 1.6, -1.15), s: 2.8, bias: -0.1 },                        // 2 THE PEAK: a magenta halo behind the diva
      { p: V(BATH, BWIN.x + 0.06, (BWIN.y0 + BWIN.y1) / 2, (BWIN.z0 + BWIN.z1) / 2), s: 0.9, bias: 0.02 }, // 3 the window's own glow
    ], 0.5);
    this.puffs = new Glows(R, PUFFS.map(([x, y, z, s]) => ({ p: V(BATH, x, y, z), s })), 0.6);
    this.hits = new Glows(R, WALL_HITS.map(([, k]) => {
      const [x, y, z] = k[1], side = Math.abs(x) > 0.7, nx = side ? (x < 0 ? 1 : -1) : 0, nz = side ? 0 : 1;
      return { p: V(BATH, x + nx * 0.03, y, z + nz * 0.03), s: 0.52, bias: 0.02 };
    }), 0.4);
    this.bokeh = new Glows(R, BOKEH.map(([x, y, s]) => ({ p: V(BATH, x, y, -1.22), s, bias: 0 })), 0.4);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    const c = this.c, G = this.G, d = sunDir.clone().negate().normalize(), B = bathAt(id, t), M = memeAt(id, t);
    this.root.visible = true;
    const bean = headAt(id, t, "bean"), faces: G4[] = [g4(bean, id === 6 ? 0.5 : 0.34)];
    // THE LOW WARM SUNBEAM through the frosted window (dimmed behind the shut curtain in shot 1)
    const wc = V(BATH, BWIN.x + 0.005, (BWIN.y0 + BWIN.y1) / 2, (BWIN.z0 + BWIN.z1) / 2), ww = BWIN.z1 - BWIN.z0, wh = BWIN.y1 - BWIN.y0;
    this.beam.windows(wc, new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), ww, wh, 1, ww, d, 2.6, 0.5);
    this.beam.guard(faces);
    const open = id === 6 ? 1 : 0.3 + 0.7 * B.curtain;
    c.set(look.light.sunCol);
    this.beam.look(c, 1.0 * K.beam * open, t); this.motes.follow(this.beam); this.motes.look(c, 0.7 * K.motes * open, t);
    // STEAM: a warm-white cloud under the ceilings (alcove + room), soft puffs drifting up (blue-white in the shade)
    c.setRGB(1.0, 0.86, 0.72).lerp(this.c2.set(look.light.sunCol), 0.3); this.mistA.look(c, 0.1 * K.steam, t);
    c.setRGB(1.0, 0.95, 0.9); this.mistR.look(c, 0.04 * K.steam, t);
    PUFFS.forEach(([x, y, z, s, ph], i) => {
      const u = (t * 0.06 + ph) % 1, rise = 0.25 * u, fade = Math.sin(Math.PI * u);
      this.puffs.pos(i, V(BATH, x + 0.05 * Math.sin(t * 0.4 + ph * 6), y + rise, z), s * (0.85 + 0.3 * u));
      const warm = x < 0 && z < -0.4 ? 0.6 : 0.15;
      c.setRGB(0.75, 0.82, 1.0).lerp(this.c2.set(look.light.sunCol), warm);
      this.puffs.col(i, c, 0.085 * K.steam * fade);
    });
    this.puffs.commit(K.steam > 0.003);
    // the curtain's warm BACKLIGHT while it is shut (shot 1); fades as he flings it open
    G.col(0, c.setRGB(1.0, 0.72, 0.38), 0.42 * (1 - B.curtain) * (id <= 4 ? 1 : 0));
    // the GOLD swell ("deep and rich"): a honey glow behind him
    G.col(1, c.setRGB(1.0, 0.66, 0.2), 0.34 * K.gold);
    // THE PEAK: a magenta halo behind the diva (4-frame holds, gently alternating warmth)
    G.pos(2, this.p.set(bean[0], bean[1] + 0.1, bean[2] - 0.35), 2.8);
    G.col(2, c.setRGB(1.0, 0.3, 0.75).lerp(this.c2.setRGB(0.7, 0.3, 1.0), hold4(f, 0, 0.35)), 0.38 * K.spot * M.spot);
    G.col(3, c.setRGB(1.0, 0.78, 0.45), 0.3 * K.beam);
    G.commit(true);
    // THE VOICE-WAVE HITS: a cyan-white bloom on the tile (story hitK)
    let anyHit = false;
    WALL_HITS.forEach(([i], j) => { const k = hitK(i, f); anyHit = anyHit || k > 0; this.hits.col(j, c.setRGB(0.75, 1.0, 1.0), 0.95 * k); });
    this.hits.commit(anyHit);
    // THE PEAK: the hot spotlight CONE from above (guarded off his face) + bokeh twinkling on the tiles round him
    const sk = K.spot * M.spot;
    this.spot.cone(V(BATH, 0, 2.58, -0.5), new THREE.Vector3(0, -1.3, -0.42).normalize(), 2.3, 0.12, 0.75, 0.85);
    this.spot.guard(faces);
    this.spot.look(c.setRGB(1.0, 0.92, 0.7), 0.5 * sk, t);
    BOKEH.forEach(([, , , ci], i) => this.bokeh.col(i, c.setRGB(...BOKEH_C[ci]), 0.55 * sk * hold4(f, 1.0, 0.55, i * 1.7)));
    this.bokeh.commit(sk > 0.003);
  }
  hide() {
    super.hide(); this.beam.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.spot.look(BLACK, 0, 0); this.mistA.look(BLACK, 0, 0); this.mistR.look(BLACK, 0, 0);
    this.G.commit(false); this.puffs.commit(false); this.hits.commit(false); this.bokeh.commit(false);
  }
}

// ============================================================================ HALL
const WISP_N = 5;
export class HallFx extends PlaceFx {
  private G: Glows; private wisp: Glows;
  constructor() {
    super();
    const R = this.root, dz = -1.0 + 0.04;
    this.G = new Glows(R, [
      { p: V(HALL, 0.15, 2.52, 0.9), s: 0.7, bias: 0.02 },                                      // 0 the flush ceiling light
      { p: V(HALL, HDOOR.x - 0.22, 0.03, dz), s: 0.3, bias: 0.02 }, { p: V(HALL, HDOOR.x, 0.03, dz), s: 0.34, bias: 0.02 }, { p: V(HALL, HDOOR.x + 0.22, 0.03, dz), s: 0.3, bias: 0.02 }, // 1-3 the warm line under the door
    ], 0.5);
    this.wisp = new Glows(R, Array.from({ length: WISP_N }, () => ({ p: V(HALL, HDOOR.x, 0.1, dz + 0.1), s: 0.2 })), 0.5);
  }
  update(_id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, G = this.G;
    this.root.visible = true;
    G.col(0, c.setRGB(1.0, 0.98, 0.92), 0.16 * K.lamps);
    c.setRGB(1.0, 0.68, 0.32); for (let i = 1; i <= 3; i++) G.col(i, c, 0.34);
    G.commit(true);
    // a lazy steam wisp curling out from under the door (slow, continuous)
    for (let i = 0; i < WISP_N; i++) {
      const u = (t * 0.18 + i / WISP_N) % 1;
      this.wisp.pos(i, V(HALL, HDOOR.x + 0.12 + 0.22 * u + 0.05 * Math.sin(u * 7 + i), 0.04 + 0.32 * u, -0.96 + 0.18 * u), 0.14 + 0.22 * u);
      this.wisp.col(i, c.setRGB(0.95, 0.88, 0.8), 0.07 * Math.sin(Math.PI * u));
    }
    this.wisp.commit(true);
  }
  hide() { super.hide(); this.G.commit(false); this.wisp.commit(false); }
}

// ============================================================================ STUDIO
export class StudioFx extends PlaceFx {
  private cone: Shaft; private motes: Motes; private pool: Pool; private spillPool: Pool; private spill: Shaft; private mist: Mist;
  private G: Glows; private downs: Glows; private wash: WallWash; private wallWash: WallWash;
  constructor() {
    super();
    const R = this.root, lo: THREE.Vector3Tuple = [STUDIO[0] - 3, 0, STUDIO[2] - 2.2], hi: THREE.Vector3Tuple = [STUDIO[0] + 3, 3, STUDIO[2] + 4.4];
    this.cone = new Shaft(R, 20); this.cone.room(lo, hi, STUDIO); this.cone.shape([0.8, 1.0], 0.06, 0.2, 0.3);
    this.motes = new Motes(R, this.cone, 60, 7307, 0.8);
    this.spill = new Shaft(R, 20); this.spill.room(lo, hi, STUDIO); this.spill.shape([0.55, 1.0], 0.04, 0.22, 0.45);
    this.pool = new Pool(R); this.spillPool = new Pool(R);
    this.mist = new Mist(R, V(STUDIO, 0, 0, 0.8), 6.0, 6.0, 2.35, 2.85, 2);
    const wx = (SWIN.x0 + SWIN.x1) / 2, wy = (SWIN.y0 + SWIN.y1) / 2;
    this.G = new Glows(R, [
      { p: V(STUDIO, LAMP_L[0], 1.64, LAMP_L[2]), s: 1.0, bias: 0.05 },                             // 0 the lamp shade's glow
      { p: V(STUDIO, VU_L[0] - 0.15, VU_L[1], VU_L[2] + 0.05), s: 0.42, bias: 0.04 },                 // 1, 2 the VU meters
      { p: V(STUDIO, VU_L[0] + 0.15, VU_L[1], VU_L[2] + 0.05), s: 0.42, bias: 0.04 },
      { p: V(STUDIO, RECLAMP_L[0], RECLAMP_L[1], RECLAMP_L[2] + 0.05), s: 0.55, bias: 0.04 },        // 3 the REC halo
      { p: V(STUDIO, wx, wy, -4.3), s: 2.2, bias: 0 },                                               // 4 the booth's warm glow (behind the singer)
    ], 0.5);
    this.downs = new Glows(R, DOWNLIGHTS.map(([x, y, z]) => ({ p: V(STUDIO, x, y - 0.03, z), s: 0.28, bias: 0.01 })), 0.5);
    this.wash = new WallWash(R, V(STUDIO, wx, wy, -2.2 + 0.035), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), SWIN.x1 - SWIN.x0 + 0.16, SWIN.y1 - SWIN.y0 + 0.16, 0.3);   // (QA-B B#20) a tight halo (reach 0.6 lit the whole upper wall)
    this.wallWash = new WallWash(R, V(STUDIO, 2.94, SPKWALL_L[1], SPKWALL_L[2]), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), SPKWALL_W, SPKWALL_H, 0.45);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    const c = this.c, G = this.G, st = studioAt(id, t);
    this.root.visible = true;
    const knob: G4 = [STUDIO[0] + ECHO_L[0], ECHO_L[1], STUDIO[2] + ECHO_L[2], 0.22];
    const faces: G4[] = [g4(headAt(id, t, "engineer"), 0.36), g4(headAt(id, t, "bean"), st.rise > 0.01 ? 0.36 : 0), knob, [STUDIO[0] + WIPE_C[0], WIPE_C[1], STUDIO[2] + WIPE_C[2], 0.42]];
    // THE WARM FLOOR LAMP: a soft cone down + out from the shade, slow motes, a honey pool on the floor, the shade's glow
    const lp = V(STUDIO, LAMP_L[0], 1.5, LAMP_L[2]), dn = new THREE.Vector3(0.35, -1, 0.25).normalize();
    this.cone.cone(lp, dn, 1.7, 0.2, 0.85, 0.9); this.cone.guard(faces);
    c.setRGB(1.0, 0.7, 0.36); this.cone.look(c, 0.3 * K.lamps, t); this.motes.follow(this.cone); this.motes.look(c, 0.5 * K.motes, t);
    this.pool.set(V(STUDIO, LAMP_L[0] + 0.45, 0.012, LAMP_L[2] + 0.3), 1.0, 0.8, c, 0.22 * K.lamps);
    G.col(0, c.setRGB(1.0, 0.72, 0.38), 0.42 * K.lamps);
    // the VU meters' amber glow (pulsing with the needles: coloured, never white), the REC lamp's saturated red halo
    G.col(1, c.setRGB(1.0, 0.62, 0.16), 0.3 * K.vu * (0.7 + 0.5 * vuAt(f, 0)));
    G.col(2, c, 0.3 * K.vu * (0.7 + 0.5 * vuAt(f, 1)));
    G.col(3, c.setRGB(1.0, 0.1, 0.06), 0.5 * st.rec);
    // the booth's warm glow behind the singer (the ghost behind the fog), stronger with the spill
    G.col(4, c.setRGB(1.0, 0.76, 0.42), (0.16 + 0.14 * K.spill) * K.lamps);
    G.commit(true);
    // "booth": the wiped window's SPILL (a wash round the window, a shaft + a pool down to the floor)
    const sp = K.spill * (0.3 + 0.7 * st.reveal);
    this.wash.look(c.setRGB(1.0, 0.74, 0.38), 0.4 * sp);
    const wx = (SWIN.x0 + SWIN.x1) / 2, wy = (SWIN.y0 + SWIN.y1) / 2;
    this.spill.windows(V(STUDIO, wx, wy, -2.17), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), SWIN.x1 - SWIN.x0, SWIN.y1 - SWIN.y0, 1, SWIN.x1 - SWIN.x0, new THREE.Vector3(0.1, -0.62, 1).normalize(), 2.4, 0.55);
    this.spill.guard(faces);
    this.spill.look(c, 0.08 * sp, t);   // (QA-B B#20) a faint shaft only: at 0.3 it washed the whole upper wall a flat beige
    this.spillPool.set(V(STUDIO, wx + 0.1, 0.012, -1.0), 1.0, 0.7, c, 0.24 * sp);
    // dim warm downlights + a cool blue haze under the ceiling
    c.setRGB(1.0, 0.8, 0.55); DOWNLIGHTS.forEach((_, i) => this.downs.col(i, c, 0.22 * K.lamps)); this.downs.commit(K.lamps > 0.003);
    c.setRGB(0.4, 0.5, 1.0); this.mist.look(c, 0.06 * K.haze, t);
    // the speaker WALL's cyan wash as it lights up (around its rectangle, never on the gadgets)
    this.wallWash.look(c.setRGB(0.35, 0.8, 1.0), 0.32 * sm(st.wall * 1.2));
  }
  hide() {
    super.hide(); this.cone.look(BLACK, 0, 0); this.motes.look(BLACK, 0, 0); this.spill.look(BLACK, 0, 0); this.mist.look(BLACK, 0, 0);
    this.pool.set(new THREE.Vector3(0, -50, 0), 1, 1, BLACK, 0); this.spillPool.set(new THREE.Vector3(0, -50, 0), 1, 1, BLACK, 0);
    this.G.commit(false); this.downs.commit(false); this.wash.look(BLACK, 0); this.wallWash.look(BLACK, 0);
  }
}
