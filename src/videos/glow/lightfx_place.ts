// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun blooms + the window glow are DEPTH-TESTED
// billboards behind their openings, so the walls, the blind, a head or a sign simply hide them (never a veil, never a dark disc: every layer
// only ADDS light); the haze keeps the faces, the clock, the camera's screen and the FOLLOW sign CLEAN (tight per-ray guards).
// TIME: the bedroom is in THE LOOP: its drift runs on a LOOP-SAFE clock (roomT: one slow sine per loop, equal at 0 and 723; the fairy
// twinkle on cyc); the cell (hard cuts both sides) runs on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  HOME, CELL, LOOP_N, cycSin, smooth, ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, WIN_C, WIN_W, WIN_H, BLIND_TOP, BLIND_X, LAMP_L,
  LAMP_H, FAIRY_Y, BED_L, BED_W, SCREEN_C, CLOCK_C, CLOCK_R, lightsOutAt, superCamAt, glowAt, CL_X0, CL_X1, CL_BACK_Z, CL_FRONT_Z, CL_CEIL,
  FURNACE_MOUTH, CHIMNEY_TOP, PORT_C, PORT_D, CELL_BULB, cellAt,
} from "./story";
import { headAt, signAt } from "./cast";
import { sunViewP } from "./sets_room";
import { CELL_SUN_P, HATCH_R } from "./sets_cell";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WH = (x: number, y: number, z: number) => V(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const WC = (x: number, y: number, z: number) => V(CELL[0] + x, CELL[1] + y, CELL[2] + z);
/** the bedroom's loop-safe drift clock: one slow sine per loop (equal at 0 and 723) */
export const roomT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** a lying pool's long axis along the (x, z) direction d */
const yawPool = (p: Pool, dx: number, dz: number) => { p.mesh.rotation.z = Math.atan2(-dx, -dz); };
const WY0 = WIN_C[1] - WIN_H / 2, WY1 = WIN_C[1] + WIN_H / 2;
const g4 = (v: readonly number[] | null | undefined, r: number): [number, number, number, number] => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);

// ============================================================================ THE BEDROOM
/** THE BEDROOM (1, 3, 4, 5).
 *  dusk: the low sun's bloom round the visible disc (through the window only), a soft warm glow outside the opening, a FEATHERED golden haze
 *    slab travelling in through the window along the room sun (its top edge follows the blackout blind's bar, fading out before the lens),
 *    motes in it, a soft warm patch on the boards under the window toward the lens, the bedside lamp's halo + pool + a wall spill, the
 *    fairy lights' warm band on the back wall (twinkle on cyc), a faint warm spill of BEAN's face glow on the wall behind him.
 *  LIGHTS OUT (3: 336-350): the slab shrinks with the blind (never ahead of it), the lamp + fairy die with lightsOutAt.lamp (347-350).
 *  dark: a thin pale line of light round the blind's edges, the camera screen's soft glow + floor spill (375+).
 *  THE TURN (4: 466+): the slab's top follows the blind as it SNAPS up into a full-window feathered FLOOD (the 4 pm sun), more motes, a
 *    bigger floor patch, the 4 pm sun's bloom. */
export class RoomFx extends Base {
  private haze = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  private winPool = new Pool(this.root); private lampPool = new Pool(this.root); private screenPool = new Pool(this.root);
  private lampWash: WallWash; private fairyWash: WallWash; private spill: WallWash; private blindLine: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 240, 41, 1.0);
    const lamp = WH(LAMP_L[0], LAMP_H, LAMP_L[2]), sp = sunViewP("dusk");
    this.glows = new Glows(this.root, [
      { p: WH(sp.x, sp.y, sp.z), s: 1 }, { p: WH(sp.x, sp.y, sp.z), s: 1 },                                               // 0, 1 the sun bloom
      { p: WH(ROOM_X1 + 1.6, WIN_C[1] - 0.15, WIN_C[2] - 0.6), s: 2.4 },                                                 // 2 the window bloom (outside)
      { p: lamp, s: 0.5, bias: 0.25 }, { p: lamp.clone().add(V(0, -0.05, 0)), s: 1.4, bias: 0.12 },                      // 3, 4 the bedside lamp
      { p: WH(BLIND_X + 0.02, 1.4, WIN_C[2]), s: 1.0, bias: 0.04 },                                                      // 5 the backlit blind
      { p: WH(...SCREEN_C), s: 0.9, bias: -0.06 },                                                                       // 6 the camera screen's halo
    ], 0.5, true);
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    this.lampWash = new WallWash(this.root, WH(LAMP_L[0], LAMP_H + 0.12, ROOM_BACK_Z), X, Y, 0.02, 0.02, 0.6, 0.01);
    this.fairyWash = new WallWash(this.root, WH(BED_L[0], FAIRY_Y - 0.05, ROOM_BACK_Z), X, Y, BED_W + 0.9, 0.1, 0.2, 0.012);
    this.spill = new WallWash(this.root, WH(0, 1.4, ROOM_BACK_Z), X, Y, 0.02, 0.02, 0.36, 0.014);
    // the light leaking round the blackout blind's edges (a thin feathered line just outside the blind's rectangle, in front of the reveal)
    this.blindLine = new WallWash(this.root, WH(BLIND_X - 0.012, WIN_C[1] - 0.02, WIN_C[2]), Z, Y, WIN_W + 0.02, WIN_H + 0.06, 0.05, 0);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = roomT(f), g = this.glows, LO = lightsOutAt(id, t), lamp = LO.lamp, pm = id === 4;
    // the blind: its bar (the slab's top) = body blindAt: BLIND_TOP - 0.06 - down * WIN_H
    const down = LO.blind, bar = Math.min(WY1, BLIND_TOP - 0.06 - down * WIN_H), open = Math.max(0, bar - WY0), openK = smooth(open / 0.25);
    // how much daylight comes through: dusk = the look's window strength; 4 pm = the open blind itself (the flood follows THE SNAP), the
    // world light catching up over the look ramp
    const day = pm ? openK * (0.75 + 0.25 * K.flood) : K.winGlow * openK;
    // ---- glows: the sun bloom (only through the window: depth-tested far out), the glow outside the opening, the lamp, the blind, the screen ----
    const spp = sunViewP(pm ? "afternoon" : "dusk"), sp = WH(spp.x, spp.y, spp.z), sd = spp.distanceTo(V(ROOM_X1, 1.2, WIN_C[2]));
    g.pos(0, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(pm ? 3.8 : 3.4))); g.pos(1, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(pm ? 12 : 10)));
    g.col(0, C(pm ? "#fff6d8" : "#fff0d0"), (pm ? 0.7 : 0.55) * day); g.col(1, C(pm ? "#ffc060" : "#ffa070"), (pm ? 0.45 : 0.34) * day);
    g.col(2, C(pm ? "#ffe0a0" : "#ffc8a0"), (pm ? 0.32 : 0.2) * day);
    g.col(3, C("#fff0c8"), 0.7 * lamp); g.col(4, C("#ffb868"), 0.3 * lamp);
    const shut = BLIND_TOP - 0.06 - bar;   // the drawn-down part of the blind (glows faintly warm from behind while the dusk is still outside)
    g.pos(5, WH(BLIND_X + 0.02, (BLIND_TOP - 0.06 + bar) / 2, WIN_C[2]), Math.max(0.2, shut * 1.3));
    g.col(5, C("#ffb070"), 0.1 * K.winGlow * smooth(shut / 0.25) * (id === 3 ? 1 : 0));
    const scr = id === 3 ? superCamAt(id, t).screen : 0;
    g.col(6, C("#c0a0ff"), 0.32 * scr);
    g.commit(true);
    // ---- the lamp's pool + wall spill, the fairy band (loop-safe twinkle), BEAN's face-glow spill ----
    this.lampPool.set(WH(LAMP_L[0] + 0.12, 0.009, LAMP_L[2] + 0.5), 0.8, 0.6, C("#ffc880"), 0.28 * lamp);
    this.lampWash.look(C("#ffc078"), 0.38 * lamp);
    this.fairyWash.look(C("#ffd890"), (0.3 + 0.05 * cycSin(f, 2, 0.2)) * lamp);
    const hb = headAt(id, t, "bean"), G = glowAt(id, t);
    this.spill.mesh.matrix.setPosition(hb[0], Math.min(hb[1] - 0.12, 1.75), HOME[2] + ROOM_BACK_Z + 0.014); this.spill.mesh.matrixWorldNeedsUpdate = true;
    this.spill.look(C("#ffc890"), 0.22 * G.face * (1 + 0.15 * G.pulse) * K.spill);
    // ---- "dark": the line of light round the drawn blind; the screen's soft floor spill ----
    const lineK = smooth((down - 0.85) / 0.15) * (id === 3 ? smooth((f - 343) / 8) : pm ? 1 : 0);
    this.blindLine.look(C("#b8c4ff"), 0.55 * lineK);
    this.screenPool.set(WH(SCREEN_C[0] - 0.15, 0.01, SCREEN_C[2] + 0.45), 0.6, 0.55, C("#b8a0ff"), 0.07 * scr);
    // ---- THE WINDOW: the haze slab under the blind's bar (along the room sun) + motes + the floor patch ----
    const d = V(...sunTravel(pm ? "afternoon" : "dusk"));
    if (open > 0.01) {
      this.haze.windows(WH(ROOM_X1 + 0.16, WY0 + open / 2, WIN_C[2]), V(0, 0, 1), V(0, 1, 0), WIN_W * 0.98, open, 1, WIN_W, d, 4.2, 0.6);
      this.haze.room([HOME[0] + ROOM_X0, HOME[1] + 0.02, HOME[2] + ROOM_BACK_Z], [HOME[0] + ROOM_X1 + 0.3, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
      this.haze.shape([0.36, 0.92], 0.08, pm ? 0.24 : 0.22, 0.55);
      this.haze.cyl([]); this.haze.front(0);
      // TIGHT guards: BEAN's face, the scientist's face (3) / the FOLLOW sign (5), the camera's screen (3), the clock face
      const sci = id === 3 ? headAt(id, t, "scientist") : null, sg = id === 5 ? signAt(id, t) : null;
      this.haze.guard([g4(hb, -0.3), sci ? g4(sci, -0.26) : g4(sg, -0.36), id === 3 ? g4([HOME[0] + SCREEN_C[0], HOME[1] + SCREEN_C[1], HOME[2] + SCREEN_C[2]], -0.3) : [0, 0, 0, 0],
        g4([HOME[0] + CLOCK_C[0], HOME[1] + CLOCK_C[1], HOME[2] + CLOCK_C[2]], -(CLOCK_R + 0.06))]);
      // QA fix B10: half the afternoon haze in THE MEME close-up (it milked his face + arms)
      const memeK = pm && f >= 566 ? 1 - 0.5 * smooth((f - 566) / 10) : 1;
      this.haze.look(C(pm ? "#ffd890" : "#ffc898"), (pm ? 1.9 : 1.6) * (K.haze / (pm ? 0.45 : 0.7)) * day * memeK, T);
      this.motes.follow(this.haze); this.motes.look(C(pm ? "#fff4c8" : "#fff0d0"), (pm ? 1.3 : 1.0) * (K.motes / (pm ? 1.1 : 0.8)) * day, T);
    } else { this.haze.look(C("#000000"), 0, T); this.motes.look(C("#000000"), 0, T); }
    this.winPool.set(WH(ROOM_X1 - 0.7, 0.01, WIN_C[2] + 0.75), pm ? 0.75 : 0.55, pm ? 2.1 : 1.5, C(pm ? "#ffc860" : "#ffa868"), (pm ? 0.3 : 0.2) * day);
    yawPool(this.winPool, d.x, d.z);
  }
}

// ============================================================================ THE CELL
/** THE CELL (2): THE FURNACE's fire (a warm flickering halo at its mouth + a pool on the floor; FLICKER = slow smooth sines, never a strobe;
 *  THE ROAR on "light" 119 flushes the whole room warm; the apple's flare 141), the two portholes' feathered sun beams + haze + motes (along the
 *  cell sun, fading out before the lens), the porthole halos on the wall, the sun's halo through the left porthole, the hanging bulb's warm
 *  glow, the sky light in the roof hatch. Guards: the workers' faces. */
export class CellFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private firePool = new Pool(this.root); private roarPool = new Pool(this.root); private bulbPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 170, 53, 0.9);
    const m = WC(...FURNACE_MOUTH);
    this.glows = new Glows(this.root, [
      ...PORT_C.map((c) => ({ p: WC(c[0], c[1], CL_BACK_Z + 0.06), s: PORT_D * 1.9, bias: 0.02 })),                  // 0, 1 the porthole halos
      { p: WC(...CELL_BULB), s: 0.35, bias: 0.1 }, { p: WC(...CELL_BULB), s: 1.6, bias: 0.1 },                         // 2, 3 the bulb
      { p: WC(CELL_SUN_P.x, CELL_SUN_P.y, CELL_SUN_P.z), s: 2 * 300 * Math.tan(THREE.MathUtils.degToRad(8)) },        // 4 the sun's halo (through the left porthole)
      { p: m, s: 0.55, bias: 0.12 }, { p: m, s: 1.7, bias: 0.1 }, { p: m, s: 4.2, bias: 0.1 },                        // 5, 6, 7 the fire: core, halo, THE ROAR
      { p: WC(CHIMNEY_TOP[0], CL_CEIL + 0.45, CHIMNEY_TOP[2]), s: HATCH_R * 2.6, bias: 0 },                             // 8 the sky light in the hatch
    ], 0.5, true);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, cs = cellAt(id, t);
    // the flicker: smooth slow sines (>= 14 frames per swing), never a strobe
    const fl = 0.86 + 0.08 * Math.sin(t * 2 * Math.PI * 1.3) + 0.05 * Math.sin(t * 2 * Math.PI * 2.1 + 1.7) + 0.03 * Math.sin(t * 2 * Math.PI * 0.7 + 0.4);
    const fire = cs.fire * fl * K.fire, roar = cs.roar * K.fire;
    for (let i = 0; i < 2; i++) g.col(i, C("#ffd8b0"), 0.1 * K.ports);
    g.col(2, C("#fff2d0"), 0.75 * K.bulb); g.col(3, C("#ffc070"), 0.28 * K.bulb);
    g.col(4, C("#ffc080"), 0.35 * K.ports);
    g.col(5, C("#fff0b0"), 0.55 * fire); g.col(6, C("#ff9a3a"), 0.32 * fire); g.col(7, C("#ffb050"), 0.42 * roar);
    g.col(8, C("#ffe0c8"), 0.16 * K.ports);
    g.commit(true);
    const [A, B] = PORT_C, d = V(...sunTravel("cell"));
    this.haze.windows(WC((A[0] + B[0]) / 2, A[1], CL_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), PORT_D * 0.92, PORT_D * 0.92, 2, B[0] - A[0], d, 4.8, 0.6);
    this.haze.room([CELL[0] + CL_X0, CELL[1] + 0.02, CELL[2] + CL_BACK_Z - 0.35], [CELL[0] + CL_X1, CELL[1] + CL_CEIL, CELL[2] + CL_FRONT_Z], [CELL[0], 0, CELL[2]]);
    this.haze.shape([0.3, 0.8], 0.06, 0.22, 0.55);
    const ha = headAt(id, t, "workerA"), hb = headAt(id, t, "workerB");
    this.haze.cyl([]); this.haze.front(0);
    this.haze.guard([g4(ha, -0.24), g4(hb, -0.24)]);
    this.haze.look(C("#ffd8b8"), 2.0 * K.haze * K.ports, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.ports, t);
    // the fire's pool on the floor in front of the mouth (+ THE ROAR's wide flush), the bulb's faint pool
    this.firePool.set(WC(FURNACE_MOUTH[0], 0.012, FURNACE_MOUTH[2] + 0.75), 0.95, 1.1, C("#ffa050"), 0.32 * fire);
    this.roarPool.set(WC(FURNACE_MOUTH[0], 0.014, FURNACE_MOUTH[2] + 1.2), 2.4, 2.2, C("#ffb060"), 0.22 * roar);
    this.bulbPool.set(WC(CELL_BULB[0], 0.01, CELL_BULB[2]), 0.9, 0.9, C("#ffd8a0"), 0.06 * K.bulb);
  }
}
