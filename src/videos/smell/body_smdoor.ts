// OWNER: agent b (interior / props). THE FRONT DOOR of "Home Smell" (shot 3's THE TURN; closed in 1, 4, 5) + its DOORBELL CHIME box.
//   FrontDoor  a chunky cartoon panel door (teal, raised mouldings both faces), a reeded FROSTED PANE at the top glowing warm from the sun
//              outside (the friend's soft silhouette + daisy behind it in shot 3 before the turn), a brass LEVER handle (turns down 474-478
//              = turnAt.handle; the grip point is body doorAt.handle), a brass letterbox whose flap flips on the yank, a CAT FLAP that
//              swings on the yank (a secondary gag), three brass hinge knuckles on the hinge edge. The group's origin = DOOR_HINGE; the
//              leaf runs along local -z, its room face at local x = 0 (+x = into the room). Swings by rotation.y = -doorAt.ang.
//   Chime      the little doorbell chime box on the wall (two brass tubes + a dome): it shudders on turnAt.bell (463, 471).
import * as THREE from "three";
import { SM_PAL, DOOR_W, DOOR_H, DOOR_HANDLE, DOOR_HINGE, wob } from "./story";
import { Batch, cylX, cylY, cylZ, sph } from "./body_mat";
import { rbox } from "./body_kit";
import { frostedTex } from "./body_smart";
import { basic, mk, paint } from "./body_smgeo";

export const DOOR_T = 0.05;
/** the lever: its rose (pivot) in door-local coords, the lever length from the rose to the grip (the grip = DOOR_HANDLE when closed) */
export const LEVER = { rz: DOOR_HANDLE[2] - DOOR_HINGE[2] - 0.05, len: 0.05, x: DOOR_HANDLE[0] - DOOR_HINGE[0], drop: 0.62 };
const PANE = { y0: 1.3, y1: 1.92, z0: -0.2, z1: -0.8 };
const FLAP = { y0: 0.07, y1: 0.33, zc: -0.5, w: 0.28 };
const BOX = { y: 1.17, zc: -0.5, w: 0.3, h: 0.075 };

export class FrontDoor {
  root = new THREE.Group();
  private lever = new THREE.Group(); private letter = new THREE.Group(); private cat = new THREE.Group();
  private paneIn: THREE.Mesh; private paneOut: THREE.Mesh;
  private texA = frostedTex(false); private texB = frostedTex(true);
  constructor() {
    const R = this.root, B = new Batch(0.2), M = new Batch(0.25);   // B: painted wood, M: brass
    const T = DOOR_T, W = DOOR_W, H = DOOR_H - 0.012, door = SM_PAL.door, dk = SM_PAL.doorDk, hi = "#3aa898";
    // the slab
    const slab = rbox(T, H, W - 0.006, 0.012, 2); slab.translate(-T / 2, 0.012 + H / 2, -W / 2); B.add(slab, door);
    // raised mouldings on BOTH faces (x = 0 room side, x = -T outside)
    for (const side of [1, -1]) {
      const fx = side > 0 ? 0.008 : -T - 0.008;
      const bar = (y0: number, y1: number, z0: number, z1: number, col = hi) => { const g = rbox(0.022, Math.abs(y1 - y0), Math.abs(z1 - z0), 0.004, 1); g.translate(fx, (y0 + y1) / 2, (z0 + z1) / 2); B.add(g, col); };
      const frame = (y0: number, y1: number, z0: number, z1: number, t = 0.045) => {
        bar(y0, y0 + t, z0, z1); bar(y1 - t, y1, z0, z1); bar(y0 + t, y1 - t, z0, z0 - t); bar(y0 + t, y1 - t, z1 + t, z1);
      };
      frame(PANE.y0 - 0.04, PANE.y1 + 0.04, PANE.z0 + 0.04, PANE.z1 - 0.04, 0.045);   // the pane's moulding
      frame(0.42, 1.04, -0.12, -0.46); frame(0.42, 1.04, -0.54, -0.88);               // two tall lower panels
      const pan = (y0: number, y1: number, z0: number, z1: number) => { const g = rbox(0.008, y1 - y0 - 0.08, Math.abs(z1 - z0) - 0.08, 0.004, 1); g.translate(fx - side * 0.002, (y0 + y1) / 2, (z0 + z1) / 2); B.add(g, dk); };
      pan(0.42, 1.04, -0.12, -0.46); pan(0.42, 1.04, -0.54, -0.88);
      // cat flap surround
      frame(FLAP.y0 - 0.02, FLAP.y1 + 0.02, FLAP.zc + FLAP.w / 2 + 0.02, FLAP.zc - FLAP.w / 2 - 0.02, 0.03);
    }
    // THE FROSTED PANE (self-lit, both faces)
    const pw = Math.abs(PANE.z1 - PANE.z0), ph = PANE.y1 - PANE.y0;
    this.paneIn = mk(new THREE.PlaneGeometry(pw, ph), basic(this.texA), R, 0.007, (PANE.y0 + PANE.y1) / 2, (PANE.z0 + PANE.z1) / 2);
    this.paneIn.rotation.y = Math.PI / 2; this.paneIn.castShadow = false;
    this.paneOut = mk(new THREE.PlaneGeometry(pw, ph), basic(this.texA), R, -T - 0.006, (PANE.y0 + PANE.y1) / 2, (PANE.z0 + PANE.z1) / 2);
    this.paneOut.rotation.y = -Math.PI / 2; this.paneOut.castShadow = false;
    // three brass hinge knuckles on the hinge edge (local z = 0)
    for (const y of [0.28, 1.05, 1.82]) M.add(cylY(0.013, 0.1, -T / 2, y, 0.004, 12), SM_PAL.handle, "brass");
    // the letterbox plate (room face) + its flap (a child group pivoting on the top edge)
    { const g = rbox(0.012, BOX.h + 0.03, BOX.w + 0.03, 0.006, 2); g.translate(0.008, BOX.y, BOX.zc); M.add(g, SM_PAL.handle, "brass"); }
    const lf = mk(rbox(0.01, BOX.h - 0.01, BOX.w - 0.02, 0.004, 1), paint("#c8902a", { spec: 0.8, shin: 90 }), this.letter, 0, -(BOX.h - 0.01) / 2, 0);
    void lf; this.letter.position.set(0.017, BOX.y + BOX.h / 2 - 0.006, BOX.zc); R.add(this.letter);
    // the outside: a matching letterbox slot plate
    { const g = rbox(0.012, BOX.h + 0.02, BOX.w + 0.02, 0.006, 2); g.translate(-T - 0.008, BOX.y, BOX.zc); M.add(g, SM_PAL.handle, "brass"); }
    // THE CAT FLAP: a dark frame recess + a smoky flap hanging from its top edge (both faces see it)
    { const g = rbox(0.004, FLAP.y1 - FLAP.y0, FLAP.w, 0.004, 1); g.translate(0.002, (FLAP.y0 + FLAP.y1) / 2, FLAP.zc); B.add(g, "#1a2a2a"); }
    { const g = rbox(0.004, FLAP.y1 - FLAP.y0, FLAP.w, 0.004, 1); g.translate(-T - 0.002, (FLAP.y0 + FLAP.y1) / 2, FLAP.zc); B.add(g, "#1a2a2a"); }
    mk(rbox(0.012, FLAP.y1 - FLAP.y0 - 0.02, FLAP.w - 0.03, 0.01, 2), paint("#5a8a8a", { spec: 0.5, shin: 60 }), this.cat, 0, -(FLAP.y1 - FLAP.y0 - 0.02) / 2, 0);
    mk(cylZ(0.008, FLAP.w - 0.02, 0, 0, 0, 10), paint(SM_PAL.handle, { spec: 0.9, shin: 90 }), this.cat);
    this.cat.position.set(0.012, FLAP.y1 - 0.012, FLAP.zc); R.add(this.cat);
    // THE LEVER HANDLE (room face): a backplate, a rose, the lever (child group rotating about the rose's x axis); a knob outside
    { const g = rbox(0.012, 0.2, 0.05, 0.008, 2); g.translate(0.006, DOOR_HANDLE[1] - 0.04, LEVER.rz); M.add(g, SM_PAL.handle, "brass"); }
    { const g = rbox(0.012, 0.2, 0.05, 0.008, 2); g.translate(-T - 0.006, DOOR_HANDLE[1] - 0.04, LEVER.rz); M.add(g, SM_PAL.handle, "brass"); }
    M.add(sph(0.024, -T - 0.035, DOOR_HANDLE[1], LEVER.rz, 1, 1, 1, 16), SM_PAL.handle, "brass");                      // the outside knob
    M.add(cylX(0.011, 0.03, -T - 0.02, DOOR_HANDLE[1], LEVER.rz, 10), SM_PAL.handle, "brass");
    M.add(sph(0.008, 0.01, DOOR_HANDLE[1] - 0.11, LEVER.rz, 1, 1, 0.5, 10), "#3a2a1a", "matte");                       // the keyhole
    const lm = paint(SM_PAL.handle, { spec: 0.95, shin: 100, glow: 0.22 });
    mk(cylX(0.02, LEVER.x - 0.008, (LEVER.x - 0.008) / 2, 0, 0, 16), lm, this.lever);                                     // the rose post
    mk(cylZ(0.014, LEVER.len + 0.05, LEVER.x, 0, (LEVER.len + 0.05) / 2 - 0.012, 14), lm, this.lever);                   // the lever bar
    mk(sph(0.019, LEVER.x, 0, LEVER.len + 0.035, 1, 0.85, 1.2, 14), lm, this.lever);                                     // its rounded end
    this.lever.position.set(0, DOOR_HANDLE[1], LEVER.rz); R.add(this.lever);
    B.build(R); M.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** id = the shot, f = frame, ang = doorAt.ang, handle = turnAt.handle (0..1) */
  update(id: number, f: number, ang: number, handle: number) {
    this.root.rotation.y = -ang;
    this.lever.rotation.x = LEVER.drop * handle * (1 - smoothRel(f, 484, 6));   // springs back up once BEAN lets go
    // the yank: the letterbox flap + the cat flap swing (damped), the flap rattles again on the stop (494)
    const y = id === 3 ? wob(f, 480, 1, 7) * Math.sin(Math.max(0, f - 480) * 0.9) + wob(f, 494, 0.45, 5) * Math.sin(Math.max(0, f - 494) * 1.1) : 0;
    this.letter.rotation.z = 0.55 * Math.abs(y);
    this.cat.rotation.z = 0.3 * y;   // (QA-B #14) a small hinged rattle (a wide swing read as a loose panel)
    const friend = id === 3 && f < 486;
    const tx = friend ? this.texB : this.texA;
    for (const p of [this.paneIn, this.paneOut]) { const m = p.material as THREE.MeshBasicMaterial; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } }
  }
}
const smoothRel = (f: number, f0: number, d: number) => { const u = Math.max(0, Math.min(1, (f - f0) / d)); return u * u * (3 - 2 * u); };

/** THE DOORBELL CHIME (on the room wall, its back on the wall plane; local +x = into the room) */
export class Chime {
  root = new THREE.Group(); private body = new THREE.Group(); private tubes: THREE.Object3D[] = [];
  constructor() {
    const B = new Batch(0.22);
    { const g = rbox(0.05, 0.24, 0.18, 0.02, 3); g.translate(0.025, 0, 0); B.add(g, "#8a5a32"); }
    { const g = rbox(0.012, 0.2, 0.14, 0.01, 2); g.translate(0.052, 0.0, 0); B.add(g, "#fff4dc"); }
    B.add(sph(0.034, 0.06, 0.055, 0, 1, 1, 1, 16), SM_PAL.handle, "brass");          // the little dome bell
    B.add(sph(0.012, 0.08, 0.055, 0, 1, 1, 1, 10), "#fff4c8", "gloss");
    B.build(this.body);
    const tm = paint(SM_PAL.handle, { spec: 0.95, shin: 100, glow: 0.2 });
    for (const [i, z] of [-0.035, 0.035].entries()) {
      const t = mk(cylY(0.011, 0.12 - i * 0.02, 0, 0, 0, 12), tm, undefined, 0.07, -0.05 - i * 0.01, z); this.body.add(t); this.tubes.push(t);
    }
    this.root.add(this.body); this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(bell: number, f: number) {
    const s = bell * Math.sin(f * 2.6);
    this.body.rotation.x = 0.12 * s; this.body.position.x = 0.004 * Math.abs(s);
    this.tubes.forEach((t, i) => { t.rotation.x = 0.35 * bell * Math.sin(f * 3.1 + i * 1.7); });
  }
}
