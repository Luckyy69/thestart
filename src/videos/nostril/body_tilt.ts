// OWNER: agent b (interior). THE TILTED NOSE HQ's gravity-correct machines (LOCAL to TILT): the two UPRIGHT time clocks.
//   TimeClock    a standing post time-recorder: a foot plate, a post, a cream cabinet with a round dial, a brass CARD SLOT (exactly at
//                body.ts punchOutSlot / punchInSlot), a side PRESS LEVER swinging in the picture plane that DROPS on the ka-chunk, a
//                card rack holding three time cards, and the big plate on top: "OUT" (red) / "IN" (green), text UPRIGHT. On the
//                ka-chunk the whole clock shudders (a small decaying rock).
import * as THREE from "three";
import { V3, FPS } from "./story";
import { Batch, tmat, cylY, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox, wig } from "./body_kit";
import { punchPlateTex, punchDialTex, timeCardTex } from "./body_art";
import { plane } from "./body_hq";

/** the slot (local to the clock's base): 1.2 m up, 0.18 in front */
export const SLOT_Y = 1.2, SLOT_DZ = 0.18;
export const PUNCHPLATE = { OUT: { w: 1.18, h: 0.645 }, IN: { w: 1.15, h: 0.627 } };   // (QA-B fix B1) OUT / IN letters >= 6 % in C10tilt
export class TimeClock {
  root = new THREE.Group();
  private body = new THREE.Group(); private lever = new THREE.Group();
  constructor(readonly word: "OUT" | "IN", base: V3, readonly kick: number) {
    const R = this.root; R.position.set(...base); R.add(this.body);
    const Bo = this.body, B = new Batch(0.28), crew = word === "OUT" ? "#e0404a" : "#2fb85a";
    B.add(cylY(0.2, 0.04, 0, 0.02, 0, 24), "#3a3440", "gloss");
    B.add(rbox(0.13, 0.95, 0.13, 0.03).translate(0, 0.5, 0), "#6a7080", "gloss");
    B.add(rbox(0.52, 0.6, 0.3, 0.05).translate(0, 1.26, 0), "#f4ead0", "gloss");
    B.add(rbox(0.56, 0.06, 0.34, 0.02).translate(0, 1.57, 0), crew, "gloss");
    B.add(rbox(0.56, 0.05, 0.34, 0.02).translate(0, 0.96, 0), "#6a7080", "gloss");
    // the brass card slot bezel (the slit is a dark inset)
    B.add(rbox(0.28, 0.08, 0.05, 0.015).translate(0, SLOT_Y, 0.15 + 0.012), "#e2b04a", "brass");
    B.add(boxG(0.22, 0.018, 0.012, 0, SLOT_Y, SLOT_DZ), "#1a1418", "matte");
    // the plate posts + frame on top of the cabinet
    const P = PUNCHPLATE[word], py = 1.6 + 0.06 + P.h / 2;
    for (const s of [-1, 1]) B.add(cylY(0.016, 0.1, s * (P.w / 2 - 0.12), 1.63, -0.02, 8), "#9aa0ac", "chrome");
    B.add(rbox(P.w + 0.05, P.h + 0.05, 0.03, 0.025).translate(0, py, -0.03), "#3a3440", "gloss");
    // the card rack on the post's side + three cards standing in it
    B.add(rbox(0.16, 0.24, 0.08, 0.02).translate(-0.18, 0.72, 0.04), "#9aa0ac", "chrome");
    // the lever's pivot boss on the cabinet's right side
    B.add(cylZ(0.04, 0.05, 0.27, 1.38, 0.0, 16), "#3a3440", "gloss");
    B.build(Bo);
    const pl = plane(P.w, P.h, punchPlateTex(word), 0.42, "gloss", 0.5); pl.position.set(0, py, -0.012); Bo.add(pl);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.105, 40), tmat(punchDialTex(true), "matte", 0.4)); dial.position.set(0, 1.41, 0.158); Bo.add(dial);
    for (let k = 0; k < 3; k++) { const c = plane(0.06, 0.12, timeCardTex(k + (word === "IN" ? 1 : 0)), 0.3, "matte"); c.position.set(-0.22 + k * 0.04, 0.82, 0.09 + k * 0.005); c.rotation.z = (k - 1) * 0.08; Bo.add(c); }
    // the PRESS LEVER (in the picture plane): an arm out to the right with a red knob
    const L = this.lever; L.position.set(0.27, 1.38, 0.035); Bo.add(L);
    const Bl = new Batch(0.32);
    Bl.add(rod3([0, 0, 0], [0.26, 0, 0], 0.018, 10), "#3a3440", "gloss");
    Bl.add(sph(0.045, 0.28, 0, 0, 1, 1, 1, 16), crew, "gloss");
    Bl.build(L);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** punch 0..1(.05) (story tiltAt.punchOut / punchIn): the lever rides down with the card, ka-chunk at the kick frame */
  update(punch: number, f: number) {
    this.lever.rotation.z = 0.55 - 1.0 * Math.min(1.05, punch);
    const j = f >= this.kick && f < this.kick + 18 ? wig((f - this.kick) / FPS, 34, 0.12) : 0;
    this.body.rotation.z = 0.025 * j; this.body.position.y = 0.006 * Math.abs(j);
  }
}
