// OWNER: agent a (sets + looks). "Pitbull": SEVEN places (world offsets 1000 m apart, story PLACE_O), one shell each (sets_pb.ts):
//   isle    THE TINY SNOWY ISLAND (shots 1 + 11): the snowy island dome, THE ICY SEA to the horizon (soft waves, ice floes), far snowy mountain
//           islands, the generic BLUE big-box STORE (glows in the sunset: storeGlowAt), the sky (looks).
//   map     THE GIANT MAP terrain (shots 2, 4, 5): the glossy painted sea + the raised land (the US mainland, pale Canada, snowy Alaska, the
//           tiny KODIAK island), inked coastlines, painted relief. (The pins, counters, path + trophy ON it are props.)
//   den     THE WRITER'S DEN (shots 3 + 7): walls, floor, the sunny WINDOW (screen-left: the ticket flies in through it), a shelf, a plant.
//   miami   THE MIAMI BALCONY (shot 6): the terrace floor, a SOLID parapet, palms, the ocean, a generic skyline (no signs), the golden sky.
//   kodiak  THE RUNWAY (shot 8): snowy ground, the runway + markings, snowy mountains, the sea.
//   hangar  THE COAST GUARD HANGAR (shot 9): the arched hangar, THE STAGE (a solid low platform, a lit skirt), the light truss + lamps.
//   town    THE TOWN SQUARE (shot 10): snowy ground, the generic BLUE big-box STORE, little snowy wooden houses, mountains.
// It lights itself with the world rig (looks.ts). Rules: NO brand logos, NO text except the word "STORE" on the store band (or none), no
// signs on poles, nothing stick-shaped at hip height near a character, no hard light-shaft lines.
import * as THREE from "three";
import { SHOTS, V3, Place, PLACE_O } from "./story";
import { IsleShell, MapShell, DenShell, MiamiShell, KodiakShell, HangarShell, TownShell } from "./sets_pb";
import { getInputProps } from "remotion";

type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [
    ["isle", new IsleShell()], ["map", new MapShell()], ["den", new DenShell()], ["miami", new MiamiShell()], ["kodiak", new KodiakShell()],
    ["hangar", new HangarShell()], ["town", new TownShell()],
  ];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;
    if (dbg && dbg.length >= 7) {
      const o: V3 = PLACE_O[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
