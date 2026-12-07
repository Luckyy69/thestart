// OWNER: agent b (interior). THE GAG MACHINES of THE THROAT (shot 3) + THE BABY THROAT (shot 5) (pure functions of (id, t); place =
// SHOTS[id - 1].place). Technique: hum's FINAL body.ts + body_air.ts (THE AIR CROWD: ONE InstancedMesh of cut-out cloud-bean cards from a
// Canvas2D atlas: march / tiptoe / squashed / banging cells; a deterministic PILE filled in a fixed order), body_mat Batch (vertex-coloured
// merged painted parts, a self-glow so they read in every look), body_art crisp canvases, body_glyph (chunky extruded 3D letters: "AIR" /
// "FOOD" could be 3D), blind's body_proj.ts (a hinged lever: the model for THE TRAPDOOR). Copy what you reuse (read-only sources:
// src/videos/hum/*, src/videos/blind/*) under your own prefix (body_sw*.ts). Everything in WORLD coordinates. frustumCulled = false.
// THE THROAT (shot 3):
//   THE AIR CROWD (the hero of shot 3): FLUFFY CLOUD BEANS (white-blue puffy little beans with dot eyes, ~0.28 m tall: big enough to READ
//     in C3wide), instanced cards marching along AIR_PATH (story) in a steady stream (throatAt.flow / aph): in at the nostril, along the
//     nose tunnel, down the back wall, across the crossing, down into the windpipe hole and away down the AIR pipe. From the SLAM (455) the
//     stream STOPS at the STOP LINE (STOP_LINE_L / AIR_STOP_U): the beans still on the lane walk on until they reach their QUEUE SLOT (rank
//     order: never a jump) and THE PILE grows back up the lane (throatAt.pile: the COUNT + the squash only GROW, never flicker back; a
//     fixed fill order), bumping into each other; 510-540 EVERY bean freezes mid-step holding its breath (throatAt.hold: cheeks puffed,
//     eyes squeezed, faces going BLUE with throatAt.blue: cumulative); from 546 they RUSH down the windpipe (throatAt.rush: relief faces,
//     a gasp). The crossing-guard bean with the STOP sign is CAST's (GUARD_L).
//   THE TRAPDOOR (trapAt): a chunky pink wooden flap (SW_PAL trap, ink rim, painted planks, a red-and-white striped edge like a crossing
//     barrier, a hinge with big bolts) hinged at TRAP_HINGE_L with its axis along z (the SLAM reads in PROFILE): OPEN = standing up beside
//     the hole (throatAt.trap 0), a small anticipation lift (444-450: -0.1), SLAMS shut over the windpipe hole (450-455: accelerating,
//     lying flat back over it at 1), a squash + a damped bounce on slamHit (455), held shut, springs back open 540-548.
//   THE CROSSING (lampsAt): a classic level-crossing post at CROSSBUCK_L (in FRONT, at the cut face, beside the hole: never over the
//     action): a white X CROSSBUCK (no words) on a striped post + TWO round red lamps (unlit dark red; ALTERNATE on throatAt.lamps 410-540:
//     emissive + bloom, 4-frame steps, never a per-frame strobe) + a little bell; the crossbuck POPS up at 360 (throatAt.cross / crossHit:
//     scale 0 -> 1.15 -> 1 from 352, never a pop from nothing). In shot 5 the SAME post stands beside the rock with both lamps GREEN
//     (babyAt.green 826-884).
//   THE CRUMB (shot 3, 328-350): a little bread-crumb bean sliding down the FOOD pipe (throatAt.crumb: along FOOD_PATH from the hole down).
// THE BABY THROAT (shot 5):
//   THE VOICE BOX ROCK (story rockAt): a big round smooth river ROCK (SW_PAL rock, mossy cartoon top, ink) with a CHIMNEY on top (a short
//     round tube with a little door, reaching up to the nose tunnel when HIGH) and a tunnel through it down to the windpipe; it RISES on
//     babyAt.rise (684-700, overshoot) from ROCK_LOW_L to ROCK_HIGH_L (a little elevator "ding" puff is fx's); the dotted GHOST outline
//     at ROCK_LOW_L (babyAt.ghost 690-760: a dashed ink circle, NO text).
//   THE TEAT (teatAt): the giant generic bottle TEAT (silicone-peach, glossy, no brand) poking in through the lips at TEAT_L, gently
//     pulsing with the baby's sucks (period 10); the MILK DROP hanging at its tip 660-700 (babyAt.drip: the match cut lands on it: a round
//     white drop the size + screen spot of 659's milk gulp), dripping into the stream 700-712.
//   THE MILK RIVER (milkAt): a glossy white flowing river (SW_PAL milk: scrolling ripples + foam flecks, a soft cream shade, NEVER grey)
//     pouring from the teat down the tongue and SPLITTING around BOTH sides of the rock (MILK_PATH_F + MILK_PATH_B), rejoining behind it
//     and pouring into the food pipe like a little waterfall. Its FRONT advances 719-745 (babyAt.milk: only grows), then it flows on
//     (mph). Never through the rock, never into the chimney.
//   THE DUCK (duckAt): a generic yellow rubber duck bobbing down the FRONT channel round the rock (babyAt.duck 748-800), then out of frame.
//   THE BABY AIR BEANS: the same instanced crowd (smaller, sleepier, the same cloud beans as shot 3) strolling along
//     BAIR_PATH (babyAt.air / aph): from the nose tunnel down INTO the rock's chimney and out of its bottom into the windpipe, untouched by
//     the milk on both sides; one waves at the duck (babyAt.wave: cast may draw a hero bean instead).
// Generic, no logos or brands. NOTHING pops: every change eases. Every cumulative thing (pile, blue, milk front) only GROWS.
// BUILT (agent b): body_swair.ts (THE AIR CROWD + THE PILE), body_swthr.ts (THE TRAPDOOR, THE HANGING CROSSING SIGNAL, THE AIR / FOOD
// LANES that visibly CROSS on the back wall), body_swbab.ts (THE ROCK + chimney + lamps, THE GHOST, THE TEAT + DROP, THE MILK RIVER,
// THE DUCK), body_swkit.ts (shared: stripes, crossbuck, LampHead, Liquid).
import * as THREE from "three";
import { SHOTS, THROAT, V3, Place, FPS, TRAP_HINGE_L, throatAt, babyAt, rockAt } from "./story";
import { applyDbg } from "./body_kit";
import { AirCrowd, PILE_N as AIR_PILE_N, pileSlot as airPileSlot, pileCount } from "./body_swair";
import { ThroatMachines } from "./body_swthr";
import { BabyMachines, TEAT_TIP, ROCK_LAMP_OFF, duckPoint } from "./body_swbab";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE TRAPDOOR (world): hinge, ang (rad about +z from the shut position: PI/2 = open standing up, 0 = shut flush in the hole; the
 *  anticipation leans it a little past vertical 444-450), shut (0..1 = throatAt.trap), hit (the slam envelope at 455). The SLAM itself
 *  ACCELERATES (450-455: u^2, impact exactly at 455), then a damped bounce 455-470. */
export const trapAt = (id: number, t: number): { hinge: V3; ang: number; shut: number; hit: number } => {
  const S = throatAt(id, t), f = t * FPS;
  let k = S.trap;
  if (id === 3 && f >= 450 && f < 455) { const u = (f - 450) / 5; k = -0.1 + 1.1 * u * u; }
  if (k < 0) k *= 0.5;
  const bounce = id === 3 && f >= 455 && f < 478 ? 0.24 * Math.abs(Math.sin((Math.PI * (f - 455)) / 5.5)) * Math.exp(-(f - 455) / 4) : 0;
  return { hinge: at(THROAT, ...TRAP_HINGE_L), ang: (Math.PI / 2) * (1 - k) + bounce, shut: S.trap, hit: S.slamHit };
};
/** THE HANGING CROSSING SIGNAL (shot 3): its ceiling mount + its lamp head centre (world) */
export const SIGNAL_MOUNT: V3 = at(THROAT, 0.75, 3.36, -0.05), SIGNAL_LAMPS: V3 = at(THROAT, 0.75, 2.85, -0.05);
/** THE CROSSING LAMPS (world): the lamps' centre, red (-1 / 0 / +1: which lamp is lit), green (0..1, shot 5), pop (the signal's scale
 *  0..1.15..1), on. Shot 3: the hanging signal over the crossing; shot 5: on a bracket on the rock's front shoulder (rides with it). */
export const lampsAt = (id: number, t: number): { c: V3; red: number; green: number; pop: number; on: boolean } => {
  if (id === 5) { const r = rockAt(id, t); return { c: at(r.c, ...ROCK_LAMP_OFF), red: 0, green: babyAt(id, t).green, pop: 1, on: true }; }
  const S = throatAt(id, t);
  return { c: SIGNAL_LAMPS, red: S.lamps, green: 0, pop: S.cross * (1 + 0.15 * S.crossHit), on: id === 3 && S.cross > 0.001 };
};
/** THE AIR PILE (world): PILE_N slots behind the stop line (slot 0 at the line, three squashed interleaved columns climbing back up the air
 *  lane); n = the beans that have arrived in it (only grows 447-546; 0 after the release) */
export const PILE_N = AIR_PILE_N;
export const pileSlot = (i: number): V3 => airPileSlot(i);
export const pileAt = (id: number, t: number): { n: number } => ({ n: id === 3 ? pileCount(t * FPS) : 0 });
/** THE TEAT (world): its tip (the milk pours from here; the match-cut drop hangs under it), suck (0..1, period 10), drop (0..1) */
export const teatAt = (id: number, t: number): { tip: V3; suck: number; drop: number } =>
  ({ tip: TEAT_TIP, suck: id === 5 ? 0.5 - 0.5 * Math.cos((t * FPS * Math.PI * 2) / 10) : 0, drop: babyAt(id, t).drip });
/** THE MILK RIVER (world): front (0..1 along each channel: only grows), ph (the flow phase, s) */
export const milkAt = (id: number, t: number): { front: number; ph: number } => { const B = babyAt(id, t); return { front: B.milk, ph: B.mph }; };
/** THE DUCK (world): its centre on the milk + on (748 -> the cut 884: it floats in from off-frame right under the teat, round the rock,
 *  and bobs in its eddy just past the rock) */
export const duckAt = (id: number, t: number): { P: V3; on: boolean } => {
  return { P: duckPoint(babyAt(id, t).duck), on: id === 5 && t * FPS >= 748 };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), throat: new THREE.Group(), nursery: new THREE.Group(), baby: new THREE.Group() };
  private air = new AirCrowd();
  private thr = new ThroatMachines(at(THROAT, ...TRAP_HINGE_L), SIGNAL_MOUNT, SIGNAL_LAMPS);
  private bab = new BabyMachines();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    this.root.add(this.air.mesh); G.throat.add(this.thr.root); G.baby.add(this.bab.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    this.air.update(id, t);
    if (id === 3) { const Tr = trapAt(id, t), L = lampsAt(id, t); this.thr.update(id, t, Tr.ang, Tr.hit, L.red, L.pop); }
    if (id === 5) {
      const R = rockAt(id, t), L = lampsAt(id, t), Te = teatAt(id, t), M = milkAt(id, t), B = babyAt(id, t);
      this.bab.update(id, t, R.c, L.green, Te.suck, Te.drop, M.front, M.ph, B.duck, duckAt(id, t).on);
    }
  }
}
