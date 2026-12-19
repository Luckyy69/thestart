// OWNER: agent a (sets). THE STAIRWAY (local to STAIRS; every shot): a hillside town's OUTDOOR stone stairway at golden hour lit by the world
// rig + lightfx (see sets_layout STAIRSD). It must NOT look like the Eyetwitch cafe or the Lemon market (no interior, no awnings, no string
// lights, no cobbled street between two house rows: ONE house wall, ONE parapet, a HUGE open view down to the sea):
//   THE LANDING   warm stone paving at the top (groundY, z 0 .. frontZ behind every camera), big soft-cornered flags, a sunlit sheen toward
//                 the sun; the paving where THE GHOST STEP appears (STAIRSD.ghost) stays plain (fx draws the slab there).
//   THE STEPS     WIDE SHALLOW worn stone treads (story floorY: step i's top at -i x rise, tread deep) with ROUNDED NOSINGS (a sunlit lip on
//                 every nosing, a soft blue shadow under it), dropping toward the sea; LONG warm shadows up the steps toward the lens.
//   THE HOUSE WALL (screen-left, houseX) pastel plaster house fronts stepping down with the stairs: doorways (round knobs high up), shutters,
//                 flower boxes, bougainvillea as ROUND leaf + bloom clusters (no vines as tubes); THE LANTERNS (STAIRSD.lanterns): ROUND
//                 lanterns on short wall brackets (no poles, no chains, no cables): pale glass OFF -> warm glowing ON per lantern (story
//                 lanternOn(t, i)): they POP ON one by one 293-309 (THE TURN's cause, with the sun dipping) and OFF 616-626 (THE LOOP).
//   THE PARAPET   (screen-right, wallX0 .. wallX1, top wallH above the floor: chest-high on BEAN) chunky stone blocks + a smooth coping,
//                 stepping down with the stairs; PAL sits on it at STAIRSD.pal (cast). Flower pots on it are props'.
//   THE VIEW      beyond the parapet + below the steps: the terraced roofs of the town (round trees, fat round chimney pots), THE SEA (seaY)
//                 to the horizon (a sun glitter path), THE RIDGE (a soft layered headland at ridgeZ whose crest sits ridgeEl deg up near the
//                 sun's bearing) and THE SUN DISC (story sunDiscPt(t): a hot cream core + a crisp warm rim; it SLIDES DOWN BEHIND THE RIDGE CREST
//                 286-300 (sunDipAt) = THE TURN's visible cause, and climbs back 620-638 for THE LOOP; the crest must occlude it cleanly).
//                 DUSK (story dusk(t)): the sea + ridge + far town cool to a bright BLUE, the town windows light up warm (litWin).
// The flower pots + planters are props'; the characters cast's; THE GHOST STEP + dust + bursts fx's; glows + pools lightfx's. The watermark
// corner (inWatermark) = plain sky / a plain house wall.
// LEAD PLACEHOLDER (a blockout: flat boxes + planes in the right places so every camera reads): agent a BUILDS the stairway.
import * as THREE from "three";
import { STAIRS, SP_PAL, STAIR_N, LANTERN_N, floorY, dusk, lanternOn, sunDiscPt } from "./story";
import { STAIRSD } from "./sets_layout";
import { hm, um } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = STAIRSD, P = SP_PAL;
const box = (R: THREE.Object3D, mat: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = true; m.receiveShadow = true; R.add(m);
  return m;
};
const sunTex = () => ctex("spSun", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,236,1)"); gr.addColorStop(0.5, "rgba(255,240,180,1)"); gr.addColorStop(0.58, "rgba(255,170,70,1)"); gr.addColorStop(0.64, "rgba(255,170,80,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

export class StairsShell {
  root = new THREE.Group();
  private sun: THREE.Mesh; private seaM: THREE.MeshBasicMaterial; private ridgeM: THREE.MeshBasicMaterial;
  private lamps: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...STAIRS);
    const stone = hm("spStone", { color: P.stoneA }), stoneB = hm("spStoneB", { color: P.stoneB }), wallM = hm("spWall", { color: P.wall }), house = hm("spHouse", { color: P.houseA });
    // ---- THE LANDING + THE STEPS (each step a solid block reaching well below the view) ----
    box(R, stone, H.x0 - 0.2, -3, 0, H.x1 + 0.4, H.groundY, H.frontZ);
    for (let i = 1; i <= STAIR_N; i++) { const y = floorY(-(i - 0.5) * H.tread); box(R, i % 2 ? stoneB : stone, H.x0 - 0.2, y - 3, -i * H.tread, H.x1 + 0.4, y, -(i - 1) * H.tread); }
    // ---- THE HOUSE WALL (screen-left): one block per 4 steps, stepping down ----
    for (let z = H.frontZ; z > -STAIR_N * H.tread; z -= 4 * H.tread) {
      const y = floorY(Math.min(z, 0) - 0.01);
      box(R, house, H.houseX - 1.2, y - 3, z - 4 * H.tread, H.houseX, y + 4.2, z);
    }
    // ---- THE PARAPET (screen-right): one block per tread, stepping down with the floor ----
    for (let z = H.frontZ; z > -STAIR_N * H.tread; z -= H.tread) {
      const y = floorY(Math.min(z, 0) - 0.01);
      box(R, wallM, H.wallX0, y - 3, z - H.tread, H.wallX1, y + H.wallH, z);
    }
    // ---- THE SEA, THE RIDGE, THE SUN DISC (unlit planes, far away) ----
    this.seaM = um("spSea", { color: P.sea, fog: false });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1400), this.seaM); sea.rotation.x = -Math.PI / 2; sea.position.set(0, H.seaY, H.ridgeZ + 400); sea.layers.set(NOINK); R.add(sea);
    this.ridgeM = um("spRidge", { color: P.ridge, fog: false });
    const s0 = sunDiscPt(0), crestY = H.seaY + (s0[1] - H.seaY) * 0.72;
    const ridge = new THREE.Mesh(new THREE.PlaneGeometry(220, crestY - H.seaY), this.ridgeM); ridge.position.set(s0[0] - 40, (crestY + H.seaY) / 2, H.ridgeZ + 2); ridge.layers.set(NOINK); R.add(ridge);
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshBasicMaterial({ map: sunTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false }));
    this.sun.layers.set(NOINK); this.sun.renderOrder = -1; R.add(this.sun);
    // ---- THE LANTERNS (round glass globes on short brackets on the house wall) ----
    for (let i = 0; i < LANTERN_N; i++) {
      const m = new THREE.MeshBasicMaterial({ color: P.lanternOff, toneMapped: false }), L = H.lanterns[i];
      const g = new THREE.Mesh(new THREE.SphereGeometry(H.lanternR, 20, 14), m); g.position.set(...L); R.add(g);
      box(R, hm("spLantern", { color: P.lantern }), H.houseX, L[1] + H.lanternR * 0.8, L[2] - 0.03, L[0], L[1] + H.lanternR * 1.2, L[2] + 0.03);
      this.lamps.push(m);
    }
  }
  update(_id: number, t: number, _f: number) {
    const D = dusk(t), s = sunDiscPt(t);
    this.sun.position.set(s[0] - STAIRS[0], s[1] - STAIRS[1], s[2] - STAIRS[2]);
    this.seaM.color.set(P.sea).lerp(new THREE.Color(P.seaDusk), D);
    this.ridgeM.color.set(P.ridge).lerp(new THREE.Color(P.ridgeDusk), D);
    this.lamps.forEach((m, i) => { const k = lanternOn(t, i); m.color.set(P.lanternOff).lerp(new THREE.Color(P.lanternOn), Math.min(1, k)).multiplyScalar(1 + 0.8 * k); });
  }
}
