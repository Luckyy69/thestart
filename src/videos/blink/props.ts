// OWNER: agent b (interior / props + overlays). The PROPS of "Blink Blackout", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE PROMENADE (1, 2, 4; all loop-safe: still, or cyc()-phased): dressing that sells "a sunny seaside promenade at golden hour": a slatted
//     bench (screen-left, never behind BEAN's head), a round bucket + a flat spade lying on the sand below (at ground level, far from anyone),
//     a striped windbreak on the beach, potted geraniums by the beach huts, a round litter bin, life-ring on the railing, a few gulls far off
//     (tiny V-shapes, loop-safe glide), bunting triangles (a loop-safe flutter). NEVER between the front cameras and a face, nothing in the
//     watermark corner (top-left), nothing long + rounded near anyone (no ice-cream cones held, no bottles, no baguettes, no bananas), clear
//     of BEAN's zone (incl. the "whoa" hands, the CLICKER + the BLACKOUT / FOLLOW boards screen-right of his head) and THE DAY CLOCK (body's).
//   THE EDITING ROOM (3): cosy cutting-room dressing: stacks of round flat FILM CANS on shelves, a reel rack, a hanging rail of short flat
//     film strips clipped at HEAD height on the side wall (flat, never dangling tubes), an old swivel chair pushed aside (empty), a desk lamp
//     with a round shade on the side bench, a little potted fern. Nothing between the lens and the screen, the editor's face, the desk, the
//     bin or the projector + its beam path.
//   OVERLAYS (yours): **ov_shutter.tsx = THE EYELID SHUTTERS** (story shutterAt): two cartoon eyelids (top + bottom) sliding in from the frame
//     edges, deep NAVY (BL_PAL.lid, a soft inner shade toward the edge, a thin darker rim line), a fringe of 5-7 cute ink LASHES along each lid
//     edge (curling outward), a gently CURVED (almond) edge; together they cover `cover` (<= 0.88) of the frame height at the deepest, so a
//     warm bright slit always remains (NEVER a full-black frame); 3-5 frames per blink (shutterAt.k). Drawn UNDER the hook text, the captions
//     and the watermark (Blink.tsx order). Sizes in 1080 x 1920 comp units (scale-independent).
// Rules: nothing pops; no words; nothing in the watermark corner.
// BUILT (agent b): the promenade dressing (a slatted bench, a round litter bin, potted geraniums, a life-ring on the railing, a bucket + a flat
// spade + a striped windbreak on the sand, three far gulls gliding on a loop-safe cyc() path), the editing-room dressing (film-can shelves +
// round flat cans, a hanging rail of short FLAT film strips at head height on the right wall, a side bench with a round-shade desk lamp, a
// potted fern, an empty swivel chair pushed aside) + BEAN's HELD PROPS (props_blheld.ts: THE CLICKER, the BLACKOUT + FOLLOW signs on poles).
import * as THREE from "three";
import { SHOTS, PROM, EDIT, Place, BL_PAL, RAIL_Z, BEACH_Y, ED_X0, ED_X1, ED_BACK_Z, cyc, cycSin } from "./story";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { Batch, tmat, cylY, cylZ, cylX, torusZ, sph, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { clampTex, frameTex } from "./body_bltex";
import { HeldProps } from "./props_blheld";

const gullTex = () => clampTex(ctex("bl_gull", 128, 64, (g) => {
  g.strokeStyle = "#3a2a40"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(10, 40); g.quadraticCurveTo(36, 10, 64, 38); g.quadraticCurveTo(92, 10, 118, 40); g.stroke();
}));
const stripeTex = (key: string, a: string, b: string, n = 6) => clampTex(ctex(`bl_stripe_${key}`, 256, 128, (g) => {
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * 256) / n, 0, 256 / n + 1, 128); }
}));

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { prom: new THREE.Group(), edit: new THREE.Group() };
  private gulls: THREE.Mesh[] = [];
  private held = new HeldProps();
  constructor() {
    const p = this.groups.prom, e = this.groups.edit;
    this.root.add(p, e); p.position.set(...PROM); e.position.set(...EDIT);
    this.buildProm(p);
    this.buildEdit(e);
    this.root.add(this.held.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private buildProm(p: THREE.Group) {
    const B = new Batch(0.2);
    // a slatted bench (screen-left, against the railing)
    const bx = -3.7, bz = RAIL_Z + 0.42;
    for (let i = 0; i < 4; i++) B.add(rbox(1.5, 0.035, 0.09, 0.012).translate(bx, 0.45, bz - 0.15 + i * 0.1), BL_PAL.wood, "paint");
    for (let i = 0; i < 3; i++) B.add(rbox(1.5, 0.08, 0.03, 0.012).translate(bx, 0.62 + i * 0.11, bz - 0.24), BL_PAL.wood, "paint");
    for (const sx of [-0.65, 0.65]) { B.add(boxG(0.05, 0.45, 0.05, bx + sx, 0.225, bz + 0.12), BL_PAL.railDk, "paint"); B.add(boxG(0.05, 0.85, 0.05, bx + sx, 0.425, bz - 0.25), BL_PAL.railDk, "paint"); B.add(boxG(0.05, 0.05, 0.42, bx + sx, 0.47, bz - 0.06), BL_PAL.railDk, "paint"); }
    // a round litter bin (screen-right, far)
    B.add(cylY(0.2, 0.7, 3.7, 0.35, RAIL_Z + 0.4, 24, 0.18), BL_PAL.rail, "paint");
    B.add(cylY(0.215, 0.06, 3.7, 0.71, RAIL_Z + 0.4, 24), BL_PAL.railDk, "paint");
    // potted geraniums (screen-left, beyond the bench)
    for (const [x, s] of [[-5.0, 1], [-5.5, 0.85]] as [number, number][]) {
      B.add(cylY(0.18 * s, 0.32 * s, x, 0.16 * s, RAIL_Z + 0.35, 20, 0.13 * s), "#d0704a", "paint");
      B.add(sph(0.22 * s, x, 0.38 * s, RAIL_Z + 0.35, 1, 0.7, 1, 12), "#4a9a4a", "paint");
      for (let i = 0; i < 5; i++) B.add(sph(0.07 * s, x + Math.cos(i * 1.3) * 0.13 * s, 0.48 * s + (i % 2) * 0.04, RAIL_Z + 0.35 + Math.sin(i * 1.3) * 0.13 * s, 1, 1, 1, 8), "#ff3a5a", "paint");
    }
    // a life-ring hung on the railing (screen-left)
    B.add(torusZ(0.24, 0.07, -6.2, 0.62, RAIL_Z + 0.06, 32, 10), "#ff6a3a", "gloss");
    for (let i = 0; i < 4; i++) B.add(torusZ(0.24, 0.074, 0, 0, 0, 6, 10).rotateZ((i / 4) * Math.PI * 2 + 0.3).translate(-6.2, 0.62, RAIL_Z + 0.06), "#ffffff", "gloss");
    // on the sand below: a round bucket + a flat spade lying down + a striped windbreak
    B.add(cylY(0.16, 0.24, -2.2, BEACH_Y + 0.12, -4.2, 20, 0.12), "#ffd23a", "gloss");
    B.add(torusZ(0.15, 0.012, 0, 0, 0, 20, 6).rotateX(Math.PI / 2).translate(-2.2, BEACH_Y + 0.24, -4.2), "#e0a020", "gloss");
    B.add(boxG(0.16, 0.012, 0.2, -1.8, BEACH_Y + 0.006, -4.0), "#3ab0e0", "gloss");
    B.add(boxG(0.04, 0.02, 0.3, -1.8, BEACH_Y + 0.01, -3.75), "#3ab0e0", "gloss");
    for (let i = 0; i < 5; i++) B.add(cylY(0.022, 1.2, -8.7 + i * 0.6, BEACH_Y + 0.55, -6.2, 8), BL_PAL.woodDk, "paint");
    B.build(p);
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.95), tmat(stripeTex("wind", "#ff5a6a", "#ffffff", 8), "paint", 0.3, { side: THREE.DoubleSide }));
    wb.position.set(-7.5, BEACH_Y + 0.6, -6.19); wb.castShadow = true; p.add(wb);
    // three gulls far out over the sea (tiny V's, NOINK, a loop-safe glide)
    const gm = new THREE.MeshBasicMaterial({ map: gullTex(), transparent: true, depthWrite: false, fog: false });
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), gm); m.layers.set(NOINK); m.renderOrder = 1; p.add(m); this.gulls.push(m); }
  }
  private buildEdit(e: THREE.Group) {
    const B = new Batch(0.25);
    // the film-can shelves on the LEFT wall (round flat tins)
    const wx = ED_X0 + 0.16;
    for (const y of [1.15, 1.6, 2.05]) {
      B.add(boxG(0.3, 0.035, 1.3, wx, y, -1.1), BL_PAL.woodDk, "paint");
      for (let i = 0; i < 4; i++) {
        const z = -1.6 + i * 0.32 + ((y * 7) % 0.1), n = 1 + ((i + Math.round(y * 3)) % 3);
        for (let k = 0; k < n; k++) B.add(cylY(0.12, 0.045, wx, y + 0.04 + k * 0.05, z, 24), k % 2 ? "#c8ccd8" : "#b0b8c8", "chrome");
      }
    }
    for (const z of [-1.75, -0.45]) B.add(boxG(0.3, 1.05, 0.035, wx, 1.6, z), BL_PAL.woodDk, "paint");
    // a side bench (left, front) with a desk lamp (round shade) + a potted fern
    B.add(rbox(0.5, 0.75, 0.8, 0.02).translate(ED_X0 + 0.3, 0.375, 1.1), BL_PAL.wood, "paint");
    B.add(cylY(0.09, 0.03, ED_X0 + 0.32, 0.765, 1.25, 20), BL_PAL.brass, "brass");
    B.add(rod3([ED_X0 + 0.32, 0.77, 1.25], [ED_X0 + 0.32, 1.12, 1.18], 0.014, 8), BL_PAL.brass, "brass");
    B.add(cylY(0.13, 0.12, ED_X0 + 0.36, 1.12, 1.12, 24, 0.07), "#2e7a5a", "gloss");
    B.add(cylY(0.12, 0.2, ED_X0 + 0.3, 0.85, 0.85, 18, 0.09), "#c86a4a", "paint");
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; B.add(sph(0.11, 0, 0, 0, 1.4, 0.5, 0.7, 8).rotateY(a).translate(ED_X0 + 0.3 + Math.cos(a) * 0.1, 1.04 + (i % 2) * 0.05, 0.85 + Math.sin(a) * 0.1), "#4aa860", "paint"); }
    // an empty swivel chair pushed aside (right, back)
    const cx = 1.75, cz = -1.4;
    B.add(cylY(0.26, 0.08, cx, 0.5, cz, 24), BL_PAL.velvet, "paint");
    B.add(rbox(0.46, 0.5, 0.08, 0.04).translate(cx + 0.06, 0.82, cz - 0.24), BL_PAL.velvet, "paint");
    B.add(cylY(0.03, 0.42, cx, 0.25, cz, 10), BL_PAL.chrome, "chrome");
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; B.add(rod3([cx, 0.05, cz], [cx + Math.cos(a) * 0.28, 0.03, cz + Math.sin(a) * 0.28], 0.02, 6), BL_PAL.chrome, "chrome"); }
    // the hanging rail on the RIGHT wall (head height): short FLAT strips clipped flat to the wall
    const rx = ED_X1 - 0.05;
    B.add(cylZ(0.015, 1.4, rx, 2.05, -1.3, 8), BL_PAL.brass, "brass");
    for (let i = 0; i < 6; i++) B.add(boxG(0.02, 0.05, 0.04, rx - 0.012, 2.02, -1.9 + i * 0.24), BL_PAL.ink, "matte");
    B.build(e);
    const ft = tmat(frameTex(false), "paint", 0.3);
    for (let i = 0; i < 6; i++) {
      const L = 0.36 + ((i * 37) % 3) * 0.06;
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.13, L), ft);
      s.position.set(rx - 0.02, 2.0 - L / 2, -1.9 + i * 0.24); s.rotation.y = -Math.PI / 2; e.add(s);
    }
    void ED_BACK_Z; void cylX;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "prom") {
      // the gulls: a slow loop-safe drift + wing flap (cyc phases: 708 -> 0 seamless)
      this.gulls.forEach((m, i) => {
        const u = cyc(f, 0.125) + i * 0.33;
        m.position.set(-30 + 10 * Math.sin(u * Math.PI * 2) + i * 9, 9 + i * 1.6 + 0.8 * cycSin(f, 2, i * 0.2), -60 - i * 8);
        m.scale.set(1.4, 1.4 * (0.7 + 0.3 * cycSin(f, 6, i * 0.3)), 1);
        m.quaternion.copy(cam.quaternion);
      });
    }
    this.held.update(id, t, f, cam);
  }
}
