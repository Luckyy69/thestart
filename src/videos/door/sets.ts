// OWNER: agent a (sets + looks). "The Door Did It": every place's SHELL + dressing. LivingRoom = asleep's finished living
// room (sets_room.ts, reused; shot 5 at dusk). LEAD PLACEHOLDERS (grey boxes at the exact contract positions) for the
// HOUSE (hallway + doorway + kitchen + cupboard, shots 1 + 3), the EDITING ROOM shell (shot 2) and the LAB (shot 4):
// replace them with real sets (sets_house.ts, sets_edit.ts, sets_lab.ts ...); KEEP the exported names/types (props.ts,
// edit.ts, cast.ts, fx.ts, lightfx.ts and the cameras in story.ts rely on them). Layout: the story.ts header.
// Each place lights itself with its OWN shader rig where it pays off (sets_kit.ts imat, as sets_room.ts does: the frozen
// world sun of the shot reaches the room only through its windows and reads the world shadow map there).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { SHOTS, HOUSE, EDIT, LAB, ROOM, V3, LAB_DOOR_L, TV_N, TV_R } from "./story";
import { LivingRoom } from "./sets_room";
import { Bat, TRS, MM, imat } from "./sets_kit";
import * as DX from "./sets_dtex";
import { House } from "./sets_house";
import { EditShell } from "./sets_edit";
import { Lab } from "./sets_lab";
import { getInputProps } from "remotion";
import { EDITD, LABD, LANES, SPOON_PADS, WINDOWS, BOWL_AT, TV_STAND_AT } from "./sets_layout";
export { ROOMD, SOFA, RUG, type Win, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, BOWL_AT, HALLD, PARTITION, KITD, CUPBOARD, EDITD, LABD, LANES, SPOON_PADS, LAB_BAYS } from "./sets_layout";

// ---------------- placeholder helpers ----------------
const mat = (c: string) => twoTone(new THREE.MeshLambertMaterial({ color: c }));
const box = (g: THREE.Object3D, c: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, o: V3) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat(c));
  m.position.set(o[0] + (x0 + x1) / 2, o[1] + (y0 + y1) / 2, o[2] + (z0 + z1) / 2);
  m.castShadow = m.receiveShadow = true; g.add(m); return m;
};
const glow = (g: THREE.Object3D, c: string, p: V3, w: number, h: number, k = 1.6, ry = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false }));
  m.position.set(...p); m.rotation.y = ry; g.add(m); return m;
};
/** a back wall (front face z) with rectangular holes [x0, x1, y0, y1] (local) */
const wallZ = (g: THREE.Object3D, c: string, x0: number, x1: number, y1: number, z: number, holes: number[][], o: V3) => {
  const xs = [x0, x1, ...holes.flatMap((h) => [h[0], h[1]])].sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], h = holes.find((q) => q[0] <= a && q[1] >= b);
    if (b - a < 1e-4) continue;
    if (!h) box(g, c, a, 0, z - 0.12, b, y1, z, o);
    else { box(g, c, a, 0, z - 0.12, b, h[2], z, o); box(g, c, a, h[3], z - 0.12, b, y1, z, o); }
  }
};

// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private room = new LivingRoom();
  private house = new House();
  private edit = new EditShell();
  private lab = new Lab();
  constructor() {
    this.root.add(this.room.root, this.house.root, this.edit.root, this.lab.root);
    this.extras();
  }
  /** shot 5 dressing: the cereal BOWL with NO spoon (+ the empty napkin outline), a game case on the rug, a LEVEL 3 note on the TV stand */
  private extras() {
    const S = this.room.S, b = new Bat(), sh = new Bat();
    const ceramic = imat(S, { spec: 60, specK: 0.5, rim: 0.15 }), paper = imat(S, { spec: 20, specK: 0.1 });
    const [bx, by, bz] = BOWL_AT;
    sh.lathe(ceramic, [[0.001, 0], [0.05, 0], [0.095, 0.05], [0.1, 0.075], [0.094, 0.077], [0.09, 0.055], [0.001, 0.02]], TRS(bx, by, bz), 24, "#f4f0e8");
    b.add(new THREE.CircleGeometry(0.087, 28), imat(S, { map: DX.bowlTopTex() }), MM(TRS(bx, by + 0.052, bz), TRS(0, 0, 0, 0, -Math.PI / 2)));
    // the napkin where a spoon should be: a clean fold with a faint spoon-shaped grease outline
    b.box(paper, bx + 0.13, by + 0.001, bz - 0.06, bx + 0.26, by + 0.0025, bz + 0.1, "#f2e6c8", TRS(0, 0, 0, 0.12));
    b.add(new THREE.CircleGeometry(0.014, 12), imat(S, { col: "#c8b890" }), MM(TRS(bx + 0.195, by + 0.0032, bz + 0.0), TRS(0, 0, 0, 0, -Math.PI / 2, 0, [1, 1.7, 1])));
    b.add(new THREE.PlaneGeometry(0.008, 0.07), imat(S, { col: "#c8b890" }), MM(TRS(bx + 0.195, by + 0.0032, bz + 0.065), TRS(0, 0, 0, 0, -Math.PI / 2)));
    // a game case lying on the rug + a controller cable lying loose
    sh.box(paper, -0.09, 0.0, -0.13, 0.09, 0.016, 0.13, "#243a8a", TRS(-0.95, 0.012, -0.2, 0.5));
    b.add(new THREE.PlaneGeometry(0.17, 0.24), imat(S, { map: DX.gameCaseTex() }), MM(TRS(-0.95, 0.0295, -0.2, 0.5), TRS(0, 0, 0, 0, -Math.PI / 2)));
    // the LEVEL 3 sticky note on the TV stand's front
    const nx = TV_STAND_AT[0] + TV_N[0] * 0.205 - TV_R[0] * 0.26, nz = TV_STAND_AT[2] + TV_N[2] * 0.205 - TV_R[2] * 0.26, yaw = Math.atan2(TV_N[0], TV_N[2]);
    b.add(new THREE.PlaneGeometry(0.1, 0.1), imat(S, { map: DX.levelNoteTex() }), TRS(nx, 0.2, nz, yaw, 0, 0.08));
    b.build(this.room.root); sh.build(this.room.root, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o: V3 = place === "house" ? HOUSE : place === "edit" ? EDIT : place === "lab" ? LAB : ROOM;
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room";
    this.house.root.visible = place === "house";
    this.edit.root.visible = place === "edit";
    this.lab.root.visible = place === "lab";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.house.root.visible) this.house.update(id, t, f);
    if (this.edit.root.visible) this.edit.update(id, t, f);
    if (this.lab.root.visible) this.lab.update(id, t, f);
  }
}
