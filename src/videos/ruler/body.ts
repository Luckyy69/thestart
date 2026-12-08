// OWNER: agent b (interior). THE GAG MACHINES of THE HEART ROOM (shot 5; pure functions of (id, t); place = SHOTS[id - 1].place).
// Technique: eigengrau's FINAL body.ts + body_eghq.ts (the monitor / siren / can: painted parts with a self-glow), body_mat Batch
// (vertex-coloured merged painted parts, a self-glow so they read in every look), body_art crisp canvases, body_glyph (chunky extruded 3D
// letters + DIGITS), body_kit. Read-only sources: src/videos/eigengrau/*, src/videos/hangry/* + chili/* (gauges, counters). Copy what you
// reuse under body_rl*.ts. Everything in WORLD coordinates. frustumCulled = false.
// THE HEART ROOM:
//   THE BEAT COUNTER (odoAt): a chunky brass-and-plum ODOMETER on the back wall at ODO_L (ODO_W wide, facing +z): a cream plaque "BEATS"
//     (ink caps, spelled exactly) over a row of 10 rolling digit WHEELS with comma separators (cream wheels, ink digits) showing
//     roomAt().count (a number in the BILLIONS: 1,043,xxx,xxx; it only grows). The wheels ROLL (a continuous vertical roll between digits,
//     never a pop); on "nonstop" (roomAt.spin 765-790) the low wheels blur into a fast spin (motion-blurred digit strips), then settle into
//     a steady tick in time with the beat (heartAt: the units wheel clicks on each lub). Readable at phone size in C5heart (digits >= 3 %
//     of the frame height, "BEATS" >= 4 %); NEVER in the watermark corner (top-left).
//   THE PIPES (pipesAt): two big cartoon pipes from the heart's shoulders (PIPE_L blue: in, PIPE_R red: out) curving up into the arches,
//     with glass windows showing little blobs flowing; they BULGE + glow on each beat (pipesAt.pulse = heartAt().beat, a travelling bulge
//     along each pipe), shiny, inked. Cute plumbing, never anatomical. The heart (cast) sits between their mouths.
//   (optional background gags: a tiny "ba-dum" metronome on the wall ticking with the beat; a little rack of spare valves.)
// Generic, no logos or brands. NOTHING pops: every change eases. The counter only GROWS.
// BUILT (agent b): body_rl.ts holds the Odometer + Pipe builders; this file keeps the contracts + drives them per frame.
import * as THREE from "three";
import { SHOTS, CHEST, V3, Place, ODO_L, PIPE_L, PIPE_R, RL_PAL, heartAt, HEART_0, HEART_P, HEART_BRK, BEAT, FPS, smooth } from "./story";
import { applyDbg } from "./body_kit";
import { Odometer, Pipe, ODO_WIDTH } from "./body_rl";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** THE SHOWN COUNT (real, continuous; only grows): the billions base + one click per LUB since HEART_0 (each click rolls over 3 frames)
 *  + the "nonstop" SPIN (765-790: +900,000 on an eased curve, like roomAt) */
const ODO_BASE = 1043268000;
export const odoCount = (f: number) => {
  const k = f - HEART_0, beats = k < 0 ? 0 : Math.floor(k / HEART_P) + smooth((k % HEART_P) / 3);
  return ODO_BASE + beats + 900000 * smooth((f - 765) / 25);
};
// ---------------- CONTRACTS (world metres) ----------------
/** THE BEAT COUNTER (world): P (its face centre), w (its width), count (the integer shown: BILLIONS, only grows), spin (0..1 the fast
 *  spin), on */
export const odoAt = (id: number, t: number): { P: V3; w: number; count: number; spin: number; on: boolean } => {
  const f = t * FPS, r = odoCount(f + 0.5) - odoCount(f - 0.5);
  return { P: at(CHEST, ...ODO_L), w: ODO_WIDTH * ODO_K, count: Math.floor(odoCount(f)), spin: Math.max(0, Math.min(1, r / 40000)), on: id === 5 };
};
/** THE PIPES (world): the mouths of the blue in-pipe (L) + the red out-pipe (R) at the heart's shoulders, pulse (= heartAt().beat), on */
export const pipesAt = (id: number, t: number): { L: V3; R: V3; pulse: number; on: boolean } =>
  ({ L: at(CHEST, ...PIPE_L), R: at(CHEST, ...PIPE_R), pulse: heartAt(Math.round(t * 30)).beat, on: id === 5 });

// (QA-B B15) the upper runs swing wider: clear of the bigger counter's wheels
const PL: V3[] = [[0, 0, 0], [-0.08, 0.37, -0.1], [-0.42, 0.85, -0.45], [-0.78, 1.45, -0.85], [-0.92, 2.3, -1.1], [-0.96, 3.35, -1.2]];
// (cam pass) the red out-pipe now rises up-RIGHT (mirroring the blue one): the counter sits centred above the heart, between them
const PR: V3[] = [[0, 0, 0], [0.08, 0.37, -0.1], [0.42, 0.85, -0.45], [0.78, 1.45, -0.85], [0.92, 2.3, -1.1], [0.96, 3.35, -1.2]];
/** (cam pass) the counter's scale: ODO_WIDTH * ODO_K == story ODO_W (the plaque behind it) */
const ODO_K = 1.25; // (QA-B B15) bigger
/** the last / next LUB frame (the grid HEART_0 + k * HEART_P, except the off-grid span: 708 + 732 dropped, ONE lub on "heart" 719) */
const lubs = (f: number) => { const g = HEART_0 + Math.floor((f - HEART_0) / HEART_P) * HEART_P, L: number[] = [];
  for (let x = g - 3 * HEART_P; x <= g + 3 * HEART_P; x += HEART_P) if (!(x >= HEART_BRK[0] && x < HEART_BRK[1])) L.push(x);
  L.push(BEAT.heart); return L.sort((a, b) => a - b); };
const lubBefore = (f: number) => { let r = -1e9; for (const x of lubs(f)) if (x <= f) r = x; return r; };
const lubAfter = (f: number) => { for (const x of lubs(f)) if (x > f) return x; return 1e9; };
export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), chest: new THREE.Group() };
  private odo: Odometer; private pipeL: Pipe; private pipeR: Pipe;
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    const O = at(CHEST, ...ODO_L), A = at(CHEST, ...PIPE_L), B = at(CHEST, ...PIPE_R);
    this.odo = new Odometer(G.chest); this.odo.grp.position.set(O[0], O[1], O[2] + 0.2); this.odo.grp.scale.setScalar(ODO_K);
    this.pipeL = new Pipe(G.chest, PL.map((p) => new THREE.Vector3(A[0] + p[0], A[1] + p[1], A[2] + p[2])), 0.1, RL_PAL.pipeBlue);
    this.pipeR = new Pipe(G.chest, PR.map((p) => new THREE.Vector3(B[0] + p[0], B[1] + p[1], B[2] + p[2])), 0.1, RL_PAL.pipeRed);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place !== "chest") return;
    const C = odoCount(f), rate = odoCount(f + 0.5) - odoCount(f - 0.5), beat = heartAt(f).beat;
    const k = f - HEART_0, beats = k < 0 ? 0 : Math.floor(k / HEART_P) + smooth((k % HEART_P) / 3);
    this.odo.set(C, rate, beat, Math.PI * 2 * (beats * 0.25 + 7 * smooth((f - 765) / 25)));
    // the travelling bulges: the red out-pipe squirts UP from the heart on each lub; the blue in-pipe's bulge arrives AT the heart on it
    // (cam pass) the bulges follow the beat: in the off-grid span [708, 756) the lub is on "heart" (719), not on 708 / 732
    const kr = f - lubBefore(f), kb = 13 - (lubAfter(f) - f);
    this.pipeR.set(kr < 16 ? kr / 13 : -1, Math.exp(-kr / 12)); this.pipeL.set(kb < 13 ? 1 - kb / 13 : -1, 1);
    this.pipeR.glow(beat); this.pipeL.glow(heartAt(f).dub > 0 ? heartAt(f).dub : beat * 0.6);
  }
}
