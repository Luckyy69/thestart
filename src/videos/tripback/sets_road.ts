// OWNER: agent a (sets). THE COUNTRY ROAD (every shot; world = local to FARM = the origin): a winding country road through rolling LAVENDER +
// SUNFLOWER hills at golden hour, lit by the world rig + lightfx (see sets_layout ROADD).
//   THE ROAD      warm grey-violet tarmac (fine speckle, soft wheel-worn tracks) with soft cream EDGE LINES only (no centre text) + sandy
//                 verges, continued straight past both ends of the drive (it never visibly stops); the two round gravel TURNAROUNDS (THE ARROW
//                 ROCK's at ROCK_S, the lay-by at UTURN_S) + HOME's round gravel DRIVEWAY, each with a soft grass-blended rim.
//   THE GROUND    sets_tbfield: one field map -> the flat valley floor (y = 0 along the road + round HOME), low rolling fields WEST (toward
//                 THE SUN), taller hills EAST, a painted patchwork of LAVENDER rows / SUNFLOWERS / golden WHEAT / green MEADOW, grass strips
//                 between, grass verges; real 3D lavender rows + sunflowers near the ridden stretches.
//   HOME          sets_tbhome HomeSet: the squat round farmhouse (dome roof of scalloped tiles, round windows glowing warm under the cloud).
//   THE WINDMILL  sets_tbhome WindmillSet: round tower on its hill, 4 chunky round-tipped sails turning windmillAt(t).
//   THE SKY DRESS sets_tbsky SkySet: far hill rings (low in the west), THE SUN DISC + THE CLOUD (cloudPt / cloudAt, gold lining).
//   CLOUD SHADE   (story dusk(t)): the fields + hills cool toward a bright BLUE-VIOLET (a gentle material tint; the look rig does the rest).
// The trees, hay bales, arrow rock + mailbox are props'; the car car's; characters cast's; dust fx's; glows + pools + haze lightfx's.
import * as THREE from "three";
import { FARM, roadPt, roadYaw, rightOf, fwdOf, rockPt, UTURN_S, TURN_R, LANE, dusk, ROAD_S0, ROAD_S1, TB_SUN_BEARING } from "./story";
import { ROADD } from "./sets_layout";
import { hm } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { groundMesh, groundMat, groundH, buildSunflowers, buildLavender, FIELD_COL } from "./sets_tbfield";
import { HomeSet, WindmillSet } from "./sets_tbhome";
import { SkySet } from "./sets_tbsky";

const H = ROADD;
/** ground height (m) at a world point (props seat their trees / bales on it) */
export const hillH = (x: number, z: number) => groundH(x, z);

const VERGE = 0.75;
const roadTex = () => ctex("tbRoad2", 256, 512, (g, r) => {
  // u across: 0 = the left verge's outer edge .. 1 = the right's; v along (one tile = 6 m)
  const W = 256, vw = (VERGE / (H.roadW + 2 * VERGE)) * W;
  g.fillStyle = "#857e8a"; g.fillRect(0, 0, W, 512);
  // fine speckle + soft worn wheel tracks
  for (let i = 0; i < 2600; i++) { const v = r(); g.fillStyle = v < 0.5 ? "rgba(40,34,48,0.12)" : "rgba(255,246,236,0.1)"; g.fillRect(r() * W, r() * 512, 1.5 + r() * 2, 1.5 + r() * 2); }
  for (const u of [0.32, 0.42, 0.58, 0.68]) { const gr = g.createLinearGradient(u * W - 10, 0, u * W + 10, 0); gr.addColorStop(0, "rgba(60,52,70,0)"); gr.addColorStop(0.5, "rgba(60,52,70,0.12)"); gr.addColorStop(1, "rgba(60,52,70,0)"); g.fillStyle = gr; g.fillRect(u * W - 10, 0, 20, 512); }
  // the soft cream edge lines
  for (const x of [vw + 7, W - vw - 7 - 6]) { g.fillStyle = "rgba(255,244,220,0.85)"; g.fillRect(x, 0, 6, 512); }
  // the sandy verges (a soft blend into the tarmac, grass flecks toward the outside)
  for (const [x0, dir] of [[0, 1], [W, -1]] as const) {
    const gr = g.createLinearGradient(x0, 0, x0 + dir * (vw + 4), 0);
    gr.addColorStop(0, FIELD_COL.verge); gr.addColorStop(0.82, "#d8c08c"); gr.addColorStop(1, "rgba(200,180,140,0)");
    g.fillStyle = gr; g.fillRect(Math.min(x0, x0 + dir * (vw + 4)), 0, vw + 4, 512);
    for (let i = 0; i < 160; i++) { const u = r() * vw * 0.55; g.fillStyle = r() < 0.6 ? "rgba(120,170,70,0.5)" : "rgba(255,240,200,0.4)"; g.fillRect(x0 + dir * u - 1, r() * 512, 2.5, 2.5 + r() * 4); }
  }
});
const gravelTex = () => ctex("tbGravel2", 256, 256, (g, r) => {
  g.fillStyle = "#e6d8be"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { const l = r(); g.fillStyle = l < 0.4 ? "rgba(150,124,96,0.35)" : l < 0.8 ? "rgba(255,250,240,0.45)" : "rgba(120,110,130,0.3)"; g.beginPath(); g.arc(r() * 256, r() * 256, 1 + r() * 2.2, 0, 7); g.fill(); }
});
/** a round gravel pad (radius rad) whose outer rim fades to the verge grass colour (vertex colour x the gravel texture) */
const pad = (rad: number, uvS = 0.25) => {
  const rings = [0, 0.7, 0.88, 1], seg = 56, pos: number[] = [], col: number[] = [], uv: number[] = [], idx: number[] = [];
  const white = new THREE.Color("#ffffff"), grass = new THREE.Color(FIELD_COL.grass), c = new THREE.Color();
  for (let i = 0; i < rings.length; i++) for (let j = 0; j <= seg; j++) {
    const a = (j / seg) * Math.PI * 2, rr = rad * (rings[i] + (i === 3 ? 0.04 * Math.sin(a * 7) : 0)), x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    pos.push(x, 0, z); uv.push(x * uvS, z * uvS);
    c.copy(white).lerp(grass, i === 3 ? 0.85 : i === 2 ? 0.25 : 0); col.push(c.r, c.g, c.b);
  }
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + 1, d = a + seg + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class RoadShell {
  root = new THREE.Group();
  private groundM: THREE.MeshLambertMaterial; private vegTint: THREE.Material[] = [];
  private home: HomeSet; private mill: WindmillSet; private sky: SkySet;
  constructor() {
    const R = this.root;
    R.position.set(...FARM);
    // ---- THE GROUND (field map) + the 3D fields near the ridden road ----
    R.add(groundMesh()); this.groundM = groundMat();
    const veg = new THREE.Group(); R.add(veg);
    buildLavender(veg); buildSunflowers(veg, TB_SUN_BEARING);
    veg.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m && !this.vegTint.includes(m)) this.vegTint.push(m); });
    // ---- THE ROAD: a tarmac ribbon + sandy verges, continued straight past both ends ----
    {
      const pos: number[] = [], uv: number[] = [], idx: number[] = [], half = H.roadW / 2 + VERGE, TW = H.roadW + 2 * VERGE;
      const across = [-half, -H.roadW / 2, 0, H.roadW / 2, half];
      const at = (s: number): [number, number, number] => {
        if (s >= ROAD_S0 && s <= ROAD_S1) { const p = roadPt(s); return [p[0], p[2], roadYaw(s)]; }
        const e = s < ROAD_S0 ? ROAD_S0 : ROAD_S1, p = roadPt(e), y = roadYaw(e - Math.sign(s - e) * 0.8), f = fwdOf(y), k = s - e;
        return [p[0] + f[0] * k, p[2] + f[2] * k, y];
      };
      let n = 0;
      for (let s = -400; s <= 720; s += 0.7) {
        const [px, pz, y] = at(s), r = rightOf(y);
        for (const o of across) { pos.push(px + r[0] * o, 0.02, pz + r[2] * o); uv.push((o + half) / TW, s / 6); }
        if (n > 0) for (let j = 0; j < across.length - 1; j++) { const a = (n - 1) * across.length + j, b = a + 1, d = a + across.length, e = d + 1; idx.push(a, d, b, b, d, e); }
        n++;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const t = roadTex(); t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16;
      const m = new THREE.Mesh(g, hm("tbRoad2", { map: t, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      m.receiveShadow = true; m.frustumCulled = false; R.add(m);
    }
    // ---- the round gravel TURNAROUNDS + THE DRIVEWAY (under the road's level, above the ground) ----
    {
      const gm = hm("tbGravelPad", { map: gravelTex(), vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const rk = rockPt(), ut = roadPt(UTURN_S), ur = rightOf(roadYaw(UTURN_S));
      const add = (x: number, z: number, rad: number) => { const m = new THREE.Mesh(pad(rad), gm); m.position.set(x, 0.008, z); m.receiveShadow = true; m.frustumCulled = false; R.add(m); };
      add(rk[0], rk[2], TURN_R + 0.5);
      add(ut[0] + ur[0] * LANE, ut[2] + ur[2] * LANE, TURN_R + 0.5);
      add(H.driveC[0], H.driveC[2], H.driveR + 1.5);
      // the driveway's mouth onto the road (a gravel apron between the round driveway and the road verge)
      add(-2.2, 2.2, 3.0);
    }
    // ---- HOME, THE WINDMILL, THE SKY DRESS ----
    this.home = new HomeSet(); R.add(this.home.root);
    this.mill = new WindmillSet(); R.add(this.mill.root);
    this.sky = new SkySet(); R.add(this.sky.root);
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    const D = dusk(t);
    // the cloud shade: the fields cool toward blue-violet (gentle: the look rig carries most of it; faces + fields stay bright)
    const cool = new THREE.Color("#ffffff").lerp(new THREE.Color("#c4bcf4"), 0.55 * D);
    this.groundM.color.copy(cool);
    for (const m of this.vegTint) (m as THREE.MeshLambertMaterial).color?.copy(cool);
    this.home.update(D);
    this.mill.update(t);
    this.sky.update(t, cam);
  }
}
