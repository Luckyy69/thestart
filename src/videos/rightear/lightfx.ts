// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / spot pool fades
// out softly at its borders (no hard light-shaft or LASER lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a
// face, "RIGHT", the tags, "RIGHT EAR" / "LEFT EAR", the plates, the "YES" neon's letters, the card, "YES!" or the FOLLOW sign):
//   STREET (1, 4; lightfx_place StreetFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C4meme / C1pair), warm haze down the side avenue + over the far skyline, soft warm rims,
//       motes drifting in the low light (cyc() phases, equal at 0 and 709), the club's neon music note's soft pink halo (breathing on cyc()),
//       the RIGHT ARROW SIGN's soft warm glow + bulb halos (story arrowAt.lit: dims "favor?" 6-14, back ON by 63; 1 at 0 + 709).
//   CLUB (2; ClubFx):
//     "club": the neon signs' soft halos (note, star, the wall trim), soft COLOURED POOLS on the floor + walls (magenta / cyan / lime, slowly
//       drifting on the beat), a FEW ROUND SOFT SPOTS (feathered discs on the floor, never beams), the mirror ball's soft speckles (small
//       feathered dots drifting over the walls), the dance floor's up-glow, a light haze; THE SCOREBOARD's bulb glow (story yesAt: the RIGHT
//       EAR column glows rHi, the LEFT lHi). Never a laser line, never a strobe.
//   HEAD (3; HeadFx):
//     "headdim" (389): two faint FEATHERED glows in through the small eye windows + a little haze; the crossing bridge's faint glow.
//     THE TURN (389-397, story neonAt + LOOK_RAMPS): THE "YES" NEON: a bright pink-gold bloom round its letters (neonAt.yes: one soft dip at
//       392-393, never a strobe) + a warm POOL flooding the LEFT room (walls, carpet, the worker's face) and spilling over the partition into
//       the right room; the crossing bridge glows brighter while the card crosses (pathAt.cross); the neon pulses on the stamp (neonAt.pulse).
// Never over the faces, the labels or the hook-text band (top 12-37 % in C1hook 0-80).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { StreetFx, ClubFx, HeadFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; neon: number; pools: number; spots: number; yes: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, neon: 0, pools: 0, spots: 0, yes: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, neon: 0.5, practicals: 0.6 },
  club: { ...Z, haze: 0.5, motes: 0.3, neon: 1, pools: 1, spots: 1, practicals: 1 },
  headdim: { ...Z, haze: 0.3, motes: 0.2, beams: 0.4, practicals: 0.3 },
  yesneon: { ...Z, haze: 0.5, motes: 0.5, beams: 0.4, practicals: 1, neon: 1, yes: 1 },
};
const mixK = (a: FK, b: FK, k: number): FK => { const o = { ...a }; for (const key of Object.keys(a) as (keyof FK)[]) o[key] = a[key] + (b[key] - a[key]) * k; return o; };
export const fkAt = (id: number, f: number): FK => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let K = FXK[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) K = mixK(K, FXK[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) K = mixK(FXK[r[0]], K, g);
  }
  return K;
};
/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;

type PlaceFx = { root: THREE.Group; update: (id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) => void; hide: () => void };
export class LightFx {
  root = new THREE.Group();
  private fxs: [Place, PlaceFx][] = [["street", new StreetFx()], ["club", new ClubFx()], ["head", new HeadFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
