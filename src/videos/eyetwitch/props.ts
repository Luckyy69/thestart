// OWNER: agent b (interior / props + overlays). The FURNITURE + THINGS of "Eyetwitch", pure functions of (id, t). The spec (lead):
//   THE CAFE (every shot, local to CAFE; loop-safe):
//     THE ROUND TABLE (TABLE_C, top TABLE_Y, radius TABLE_R): a warm wooden round top with a rounded lip, on a FAT round DRUM pedestal
//       (TABLE_PED_R: a thick solid round body, never a thin column) + a wide round foot disc. In front of BEAN + PAL (their laps half behind
//       it). Nothing stick-shaped at belly height.
//     THE CHAIRS: fat round DRUM chairs (STOOL_R, a plump cushion (chairPad) at SEAT_Y, a solid drum body to the floor, a ROUND back pad
//       behind the sitter's shoulders: never legs, poles or knobs at hip height) at BEAN_SEAT + PAL_SEAT (the seated cards sit on them).
//     PAL's CUP (CUP_PAL: a round cream cup + saucer on the table, always) + BEAN's CUP ON THE TABLE (CUP_BEAN_T: only while sipAt.held = 0,
//       i.e. shot 4; otherwise BEAN holds it (cast)). Round, cream, no text, no straw; a soft coffee-brown top.
//     THE COUNTER (COUNTER_C = its front-left floor corner, COUNTER_W x COUNTER_H x COUNTER_D): a rounded wooden counter with a cream top, a
//       glass CAKE DOME (a round pink cake inside), a stack of 3 cups, a round cookie jar. NO coffee machine, NO wand / pipes / taps.
//     THE WALL DIAL (DIAL_C, DIAL_R; dialAt): a big round BRASS dial on the back wall: a cream face with a SUN icon (left) and a MOON icon
//       (right) (icons only, no text), a fat round KNOB-POINTER (never a thin needle / stick) that turns sun -> moon (turn 0..1 = -60 deg ->
//       +60 deg), a little glow + wobble ON the click (392 / 746). THE BARISTA's open mitten reaches it (cast).
// Rules: nothing pops on one frame; NO words anywhere (no menu text, no cup print); nothing in the watermark corner; nothing tube-, hose-,
// stick-, straw- or pipe-shaped anywhere; nothing at belly height that reads as a stick or knob.
// LEAD PLACEHOLDER: agent b BUILDS + tunes every prop (shapes, paint, the dial's icons + pointer, the cake dome).
import * as THREE from "three";
import {
  SHOTS, CAFE, ET_PAL, SEAT_Y, STOOL_R, BEAN_SEAT, PAL_SEAT, TABLE_C, TABLE_Y, TABLE_R, TABLE_PED_R, CUP_PAL, CUP_BEAN_T, CUP_R, CUP_H,
  COUNTER_C, COUNTER_W, COUNTER_H, COUNTER_D, DIAL_C, DIAL_R, sipAt, dialAt, cyc,
} from "./story";
import { Batch, T, rbox, lathe, sph, ringY, canvasTex, mesh, tmat } from "./props_kit";

const P = ET_PAL;
/** a fat round drum (a chair / the pedestal): a wide foot, a thick body, a rounded top lip (no stick anywhere) */
const drumProf = (r: number, h: number, foot = 1.12): [number, number][] => [
  [0, 0], [r * foot, 0], [r * foot, 0.03], [r * 0.96, 0.08], [r * 0.92, h * 0.5], [r * 0.96, h - 0.05], [r, h - 0.02], [r * 0.9, h], [0, h],
];
/** a cup's lathe profile (base at 0) */
const cupProf: [number, number][] = [[0, 0], [CUP_R * 0.7, 0], [CUP_R * 0.8, 0.01], [CUP_R, CUP_H * 0.85], [CUP_R * 1.04, CUP_H], [CUP_R * 0.94, CUP_H], [CUP_R * 0.9, CUP_H * 0.9], [0, CUP_H * 0.9]];
/** the dial face (512 px, R = 256): a cream face, an arc TRACK over the top (gold on the sun side -> blue on the moon side) with round tick
 *  dots, a big SUN icon at -60 deg (upper-left) and a big crescent MOON at +60 deg (upper-right) OUTSIDE the pointer's reach, two brass screw
 *  dots below (no text) */
const dialTex = () => canvasTex("etDialFace2", 512, 512, (g) => {
  const C = 256, R = 250, ink = "#2a1c3a";
  g.fillStyle = P.dialFace; g.beginPath(); g.arc(C, C, R, 0, 7); g.fill();
  // the arc track (thick, round-capped): gold -> blue
  const gr = g.createLinearGradient(C - R, 0, C + R, 0); gr.addColorStop(0.2, P.dialSun); gr.addColorStop(0.5, "#f0c890"); gr.addColorStop(0.8, P.dialMoon);
  g.lineCap = "round"; g.lineWidth = 30; g.strokeStyle = ink; g.beginPath(); g.arc(C, C, R * 0.58, (-150 * Math.PI) / 180, (-30 * Math.PI) / 180); g.stroke();
  g.lineWidth = 20; g.strokeStyle = gr; g.beginPath(); g.arc(C, C, R * 0.58, (-150 * Math.PI) / 180, (-30 * Math.PI) / 180); g.stroke();
  // icon centres (-60 / +60 deg from up, radius 0.74 R... pulled in to stay on the face)
  const at = (deg: number, rr: number): [number, number] => [C + Math.sin((deg * Math.PI) / 180) * rr, C - Math.cos((deg * Math.PI) / 180) * rr];
  const [sx, sy] = at(-62, R * 0.7), [mx, my] = at(62, R * 0.7);
  // THE SUN: a round disc + 8 round ray dots, ink-rimmed
  g.lineWidth = 7; g.strokeStyle = ink; g.fillStyle = P.dialSun;
  for (let i = 0; i < 8; i++) { const q = (i / 8) * Math.PI * 2; g.beginPath(); g.arc(sx + Math.cos(q) * 50, sy + Math.sin(q) * 50, 11, 0, 7); g.fill(); g.stroke(); }
  g.beginPath(); g.arc(sx, sy, 32, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#fff3c0"; g.beginPath(); g.arc(sx - 10, sy - 10, 9, 0, 7); g.fill();
  // THE MOON: a fat crescent + a tiny round star dot
  g.fillStyle = P.dialMoon; g.beginPath(); g.arc(mx, my, 42, 0, 7); g.arc(mx + 22, my - 14, 34, 0, 7, true); g.fill("evenodd");
  g.save(); g.beginPath(); g.arc(mx, my, 42, 0, 7); g.clip(); g.fillStyle = P.dialFace; g.beginPath(); g.arc(mx + 22, my - 14, 34, 0, 7); g.fill(); g.restore();
  g.lineWidth = 7; g.beginPath(); g.arc(mx, my, 42, 0, 7); g.stroke();
  g.fillStyle = P.dialFace; g.beginPath(); g.arc(mx + 22, my - 14, 34, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.arc(mx + 22, my - 14, 34, Math.PI * 0.42, Math.PI * 1.38); g.stroke();
  g.fillStyle = "#ffe27a"; g.beginPath(); g.arc(mx + 40, my + 34, 9, 0, 7); g.fill(); g.lineWidth = 4; g.stroke();
  // round tick dots between
  g.fillStyle = ink; for (let i = 1; i < 6; i++) { const [x, y] = at(-60 + i * 20, R * 0.4); g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }
  // two brass screw dots + the inner rim line
  g.fillStyle = P.dial; for (const dx of [-0.42, 0.42]) { g.beginPath(); g.arc(C + dx * R, C + R * 0.55, 14, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.lineWidth = 10; g.strokeStyle = ink; g.beginPath(); g.arc(C, C, R - 5, 0, 7); g.stroke();
});

export class Props {
  root = new THREE.Group();
  private cafe = new THREE.Group();
  private beanCup = new THREE.Group();
  private pointer = new THREE.Group();
  private dialGrp = new THREE.Group();
  /** soft ROUND steam puffs over the table cups (PAL's always, BEAN's while it stands on the table): 3 puffs each, rising + fading on the
   *  loop-safe cyc grid (never wavy tubes) */
  private puffs: { m: THREE.Mesh; base: number[]; i: number; cup: "pal" | "bean" }[] = [];
  private puffMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.steam), transparent: true, opacity: 0.6, depthWrite: false });
  private dialGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.dialSun), transparent: true, opacity: 0, depthWrite: false });
  constructor() {
    this.root.add(this.cafe); this.cafe.position.set(...CAFE);
    const L = this.cafe;
    const B = new Batch(0.25);
    // ---- THE ROUND TABLE on a fat drum pedestal ----
    B.add(T(lathe(drumProf(TABLE_PED_R, TABLE_Y - 0.04, 1.9), 40), TABLE_C[0], 0, TABLE_C[2]), P.tableDk, "paint");
    B.add(T(new THREE.CylinderGeometry(TABLE_R, TABLE_R * 0.96, 0.05, 56), TABLE_C[0], TABLE_Y - 0.025, TABLE_C[2]), P.tableTop, "paint");
    B.add(ringY(TABLE_R * 0.99, 0.02, TABLE_C[0], TABLE_Y - 0.03, TABLE_C[2], 56, 8), P.table, "soft");
    // ---- THE CHAIRS (fat drums + a round back pad) ----
    for (const s of [BEAN_SEAT, PAL_SEAT]) {
      B.add(T(lathe(drumProf(STOOL_R, SEAT_Y - 0.06), 40), s[0], 0, s[2] - 0.06), P.chair, "paint");
      B.add(sph(STOOL_R * 1.02, s[0], SEAT_Y - 0.05, s[2] - 0.06, 1, 0.3, 1, 28), P.chairPad, "soft");
      B.add(sph(0.2, s[0], SEAT_Y + 0.38, s[2] - 0.2, 1, 1, 0.35, 24), P.chairPad, "soft");
    }
    // ---- PAL's CUP + saucer (always on the table) ----
    const cup = (b: Batch, c: number[]) => {
      b.add(T(new THREE.CylinderGeometry(CUP_R * 1.7, CUP_R * 1.5, 0.012, 32), c[0], c[1] + 0.006, c[2]), P.saucer, "gloss");
      b.add(T(lathe(cupProf, 28), c[0], c[1] + 0.012, c[2]), P.cup, "gloss");
      b.add(T(new THREE.CylinderGeometry(CUP_R * 0.88, CUP_R * 0.88, 0.004, 28), c[0], c[1] + 0.012 + CUP_H * 0.86, c[2]), P.coffee, "paint");
      b.add(T(new THREE.TorusGeometry(CUP_R * 0.45, CUP_R * 0.16, 10, 20), c[0] + CUP_R * 1.2, c[1] + 0.012 + CUP_H * 0.55, c[2]), P.cup, "gloss");
    };
    cup(B, CUP_PAL);
    // ---- THE COUNTER + the cake dome + cups + the cookie jar ----
    const cx = COUNTER_C[0] + COUNTER_W / 2, cz = COUNTER_C[2] + COUNTER_D / 2;
    B.add(T(rbox(COUNTER_W, COUNTER_H - 0.05, COUNTER_D, 0.05), cx, (COUNTER_H - 0.05) / 2, cz), P.counter, "paint");
    B.add(T(rbox(COUNTER_W + 0.08, 0.05, COUNTER_D + 0.08, 0.02), cx, COUNTER_H - 0.025, cz), P.counterTop, "paint");
    // (QA A6) the cake dome at the FAR (right) end of the counter: never in front of THE BARISTA's face
    B.add(T(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 28), cx + 0.45, COUNTER_H + 0.04, cz), P.cake, "paint");
    B.add(sph(0.17, cx + 0.45, COUNTER_H, cz, 1, 1, 1, 28), P.dome, "gloss");
    for (let i = 0; i < 3; i++) B.add(T(lathe(cupProf, 24), cx - 0.15, COUNTER_H + i * CUP_H * 0.8, cz), P.cup, "gloss");
    B.add(T(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 24), cx + 0.15, COUNTER_H + 0.09, cz), P.dome, "gloss");
    // ---- THE WALL DIAL: a brass ring + the cream face (icons) + the fat knob-pointer ----
    B.add(T(new THREE.CylinderGeometry(DIAL_R + 0.035, DIAL_R + 0.045, 0.05, 48), DIAL_C[0], DIAL_C[1], DIAL_C[2], Math.PI / 2), P.dial, "gloss");
    B.add(T(new THREE.TorusGeometry(DIAL_R + 0.03, 0.018, 12, 48), DIAL_C[0], DIAL_C[1], DIAL_C[2] + 0.026), P.dial, "gloss");
    B.build(L);
    const face = mesh(new THREE.CircleGeometry(DIAL_R, 48), tmat(dialTex(), 0.35), false); face.position.set(DIAL_C[0], DIAL_C[1], DIAL_C[2] + 0.027); L.add(face);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(DIAL_R * 1.45, 40), this.dialGlow); glow.position.set(DIAL_C[0], DIAL_C[1], DIAL_C[2] + 0.004); L.add(glow);
    this.dialGrp.position.set(DIAL_C[0], DIAL_C[1], DIAL_C[2]); L.add(this.dialGrp);
    this.pointer.position.set(0, 0, 0.045); this.dialGrp.add(this.pointer);
    // THE KNOB-POINTER: a fat round knob + a fat rounded paddle (a squashed sphere, never a needle) reaching 0.5 R toward the icon
    const Bp = new Batch(0.25);
    Bp.add(sph(DIAL_R * 0.26, 0, 0, 0.012, 1, 1, 0.55, 24), P.dialKnob, "gloss");
    Bp.add(sph(DIAL_R * 0.13, 0, DIAL_R * 0.3, 0.004, 1, 1.55, 0.45, 20), P.dialKnob, "gloss");
    Bp.add(sph(DIAL_R * 0.07, -DIAL_R * 0.08, DIAL_R * 0.08, DIAL_R * 0.13, 1, 1, 0.4, 12), "#ff9a7a", "gloss");
    Bp.build(this.pointer);
    // ---- BEAN's cup ON THE TABLE (shot 4 only) ----
    const Bc = new Batch(0.25); cup(Bc, [0, 0, 0]); Bc.build(this.beanCup);
    this.beanCup.position.set(CUP_BEAN_T[0], CUP_BEAN_T[1], CUP_BEAN_T[2]); L.add(this.beanCup);
    const pg = new THREE.SphereGeometry(1, 16, 10);
    for (const [cup, c] of [["pal", CUP_PAL], ["bean", CUP_BEAN_T]] as const) for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(pg, this.puffMat.clone()); m.renderOrder = 3; m.frustumCulled = false; L.add(m);
      this.puffs.push({ m, base: [c[0], c[1] + 0.012 + CUP_H, c[2]], i, cup });
    }
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    this.cafe.visible = SHOTS[id - 1].place === "cafe";
    this.beanCup.visible = sipAt(t).held < 0.5;
    for (const p of this.puffs) {
      const u = cyc(_f, 1) + p.i / 3, v = u - Math.floor(u), on = p.cup === "pal" || this.beanCup.visible;
      p.m.visible = on;
      if (!on) continue;
      const r = 0.012 + 0.016 * v, sd = p.i % 2 ? 1 : -1;
      p.m.position.set(p.base[0] + sd * 0.012 * Math.sin(v * Math.PI * 1.5), p.base[1] + 0.02 + 0.17 * v, p.base[2]);
      p.m.scale.setScalar(r);
      (p.m.material as THREE.MeshBasicMaterial).opacity = 0.75 * Math.sin(Math.PI * Math.min(1, v * 1.15)) ** 1.3;
    }
    // THE WALL DIAL: the knob-pointer turns sun (-60 deg) -> moon (+60 deg); a soft glow + a wobble ON the click
    const D = dialAt(t);
    this.pointer.rotation.z = THREE.MathUtils.degToRad(62 - 124 * D.turn) + 0.1 * D.click * Math.sin(_f * 1.9);
    this.dialGlow.opacity = 0.5 * D.click;
    this.pointer.scale.setScalar(1 + 0.12 * D.click);
  }
}
