// OWNER: agent b (interior / props + overlays). The PROPS of "Hotel", pure functions of (id, t). The spec (lead):
//   THE HOTEL ROOM (shots 1 + 3, local to ROOM; loop-safe: still):
//     THE BED (BED_X0..BED_X1 along x, BED_Z0..BED_Z1 in z; the head end at -x against the back wall): a generic hotel bed: a TALL PADDED
//     HEADBOARD (headboard / headboardDk, vertical channel tufting, HEADBOARD_H), a low dark walnut frame + base, the mattress side, a crisp
//     WHITE DUVET's FAR part (from QUILT_EDGE_X to the foot: duvet / duvetDk, a teal bed RUNNER across the foot: runner) so BEAN's card's
//     quilt (agent c draws it in his card, in the SAME duvet colours) continues seamlessly onto it; extra hotel pillows stacked against the
//     headboard BEHIND his card's pillow (never in front of his face). THE NIGHTSTAND (NIGHTSTAND_C, NIGHTSTAND_W, top NIGHTSTAND_TOP: a
//     walnut cabinet, a drawer line + a FLAT round knob) with THE BEDSIDE LAMP (LAMP_C, LAMP_H: a round brass base, a short straight stem, a
//     cream drum shade; ON low: its glow is a's), a small water bottle WITHOUT any label + a glass (no straw); the KEY lies here (body's). A
//     luggage rack with a small closed suitcase at the bed's foot (screen-right, clear of the window + door), a pair of hotel slippers by
//     the bed. Nothing between the lens and BEAN's face, the clock, the fob or the hanger; nothing in the watermark corner; nothing long +
//     rounded near BEAN. No logos, brand names or text anywhere.
//   THE BRAIN HOUSE (shot 2, local to BRAIN):
//     THE DESK (DESK_C, DESK_W x DESK_D, top DESK_TOP = Lefty's chest: a chunky wooden office desk, a closed front panel (the "WAKE UP" plate
//     is body's on its front), NO drawers with handles), LEFTY's CHAIR (CHAIR_C: a round-backed office chair, mostly hidden behind him),
//     LEFTY's own little EMPTY BED (LBED_C: a neat small cot, blue blanket folded, a pillow: he's on duty), a round rug; RIGHTY's BED (RBED_C,
//     RBED_W x RBED_D, mattress top RMATTRESS_Y: a cosy small bed with a round headboard + a pink patchwork quilt's FAR part; Righty's card
//     (agent c) draws its own quilt top + pillow), RIGHTY's bedside table + LAMP (RLAMP_C: OFF all shot, a dark shade), the tiny night-light
//     (RNIGHT_C: a little round plug-in light; its glow is a's). NO levers, joysticks, handles, cables, pipes or hoses; nothing in front of
//     the gable plates, "WAKE UP", the meter or the faces in C2house / C2desk.
//   OVERLAYS (yours, ov_*.tsx): THE HEAD WIPE (ov_wipe.tsx, wipeAt), THE FASTER STAMP + speed lines (ov_faster.tsx, jumpAt), THE GUARD
//     INSERT (ov_insert.tsx, saluteAt); all wired in Hotel.tsx under the hook text.
// Rules: nothing pops; no words (the labels are body's); nothing in the watermark corner.
// BUILT (agent b): vertex-coloured Batch primitives (body_mat) + painted maps (body_ht_art). The left room's rug is a's (sets_brain), so none
// here. All still (no update work beyond the place switch).
import * as THREE from "three";
import {
  SHOTS, ROOM, BRAIN, Place, V3, HT_PAL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_H, QUILT_EDGE_X, QUILT_Y,
  NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP, LAMP_C, LAMP_H, DESK_C, DESK_W, DESK_D, DESK_H, DESK_TOP, CHAIR_C, LBED_C,
  RBED_C, RBED_W, RBED_D, RMATTRESS_Y, RLAMP_C, RNIGHT_C, BH_FLOOR_Y, BH_BACK_Z,
} from "./story";
import { Batch, cylY, cylZ, sph, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, colMat, texMat, hotMat, extrude, lathe } from "./body_dm_kit";
import { tuftTex, duvetTex, pinkQuiltTex } from "./body_ht_art";

const P = HT_PAL;
const T = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g;
};
const tiled = (t: THREE.Texture, rx: number, ry: number) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); return c; };
/** a round-topped board in the zy plane (width w along z, height h), thickness d along x */
const roundBoard = (w: number, h: number, d: number) => {
  const s = new THREE.Shape(), k = Math.min(w / 2, h * 0.5);
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - k); s.quadraticCurveTo(w / 2, h, 0, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - k); s.closePath();
  const g = extrude(s, d, 0.015); g.rotateY(Math.PI / 2); return g;
};

/** THE HOTEL ROOM furniture */
const room = (r: THREE.Group) => {
  const B = new Batch(0.22);
  const bx = (BED_X0 + BED_X1) / 2, bl = BED_X1 - BED_X0, bz = (BED_Z0 + BED_Z1) / 2, bd = BED_Z1 - BED_Z0;
  // ---- THE BED: a low walnut base on short feet, the white mattress side ----
  B.add(T(rbox(bl + 0.02, 0.26, bd, 0.03), bx, 0.08 + 0.13, bz), P.walnut, "paint");
  B.add(T(rbox(bl + 0.04, 0.03, bd + 0.02, 0.012), bx, 0.335, bz), P.walnutDk, "paint");
  for (const x of [BED_X0 + 0.06, BED_X1 - 0.06]) for (const z of [BED_Z0 + 0.06, BED_Z1 - 0.06]) B.add(cylY(0.04, 0.08, x, 0.04, z, 14, 0.03), P.walnutDk, "paint");
  B.add(T(rbox(bl - 0.02, 0.17, bd - 0.02, 0.05), bx, MATTRESS_Y - 0.085, bz), "#f4f0f6", "matte");
  // THE HEADBOARD: a walnut frame + 5 tall padded vertical channels (tufted)
  const hbx = BED_X0 - 0.04, hw = bd + 0.14;
  B.add(T(rbox(0.09, HEADBOARD_H - 0.08, hw, 0.03), hbx - 0.03, 0.08 + (HEADBOARD_H - 0.08) / 2, bz), P.walnut, "paint");
  B.add(T(rbox(0.13, 0.05, hw + 0.04, 0.02), hbx - 0.02, HEADBOARD_H + 0.01, bz), P.walnutDk, "paint");
  const nCh = 5, cw = (hw - 0.08) / nCh, ch0 = MATTRESS_Y - 0.06, ch1 = HEADBOARD_H - 0.04;
  const tuft = texMat(tiled(tuftTex(), 0.5, 1), 0.2);
  for (let i = 0; i < nCh; i++) {
    const z = bz - (hw - 0.08) / 2 + cw * (i + 0.5);
    r.add(mk(T(rbox(0.09, ch1 - ch0, cw - 0.012, 0.04, 4), hbx + 0.05, (ch0 + ch1) / 2, z), tuft));
  }
  // extra hotel pillows leaning on the headboard, BEHIND BEAN's card pillow (z well behind his card plane)
  B.add(T(rbox(0.14, 0.34, 0.5, 0.07, 4), BED_X0 + 0.14, MATTRESS_Y + 0.15, BED_Z0 + 0.3, 0, 0, 0.32), "#ffffff", "matte");
  B.add(T(rbox(0.14, 0.32, 0.46, 0.07, 4), BED_X0 + 0.15, MATTRESS_Y + 0.14, BED_Z0 + 0.74, 0, 0, 0.3), "#f6f3fa", "matte");
  B.add(T(rbox(0.1, 0.22, 0.24, 0.05, 4), BED_X0 + 0.26, MATTRESS_Y + 0.11, BED_Z0 + 0.52, 0, 0, 0.26), P.htAccent, "matte");
  // ---- THE DUVET's far part (white, quilted) from QUILT_EDGE_X to the foot, with front + foot drapes ----
  const qx0 = QUILT_EDGE_X, qx1 = BED_X1 + 0.04, qw = qx1 - qx0, qz0 = BED_Z0 + 0.01, qz1 = BED_Z1 + 0.06, qd = qz1 - qz0;
  const duv = texMat(tiled(duvetTex(), qw / 0.6, qd / 0.6), 0.26);
  r.add(mk(T(rbox(qw, 0.2, qd, 0.08, 4), (qx0 + qx1) / 2, QUILT_Y - 0.1, (qz0 + qz1) / 2), duv));
  r.add(mk(T(rbox(qw - 0.02, 0.26, 0.06, 0.03, 3), (qx0 + qx1) / 2, QUILT_Y - 0.25, qz1 - 0.01), duv));
  r.add(mk(T(rbox(0.06, 0.26, qd - 0.02, 0.03, 3), qx1 + 0.005, QUILT_Y - 0.25, (qz0 + qz1) / 2), duv));
  // the teal RUNNER across the foot (over the top + down the front)
  const rx = qx1 - 0.34;
  B.add(T(rbox(0.32, 0.03, qd + 0.04, 0.012), rx, QUILT_Y + 0.005, (qz0 + qz1) / 2), P.runner, "matte");
  B.add(T(rbox(0.32, 0.27, 0.03, 0.012), rx, QUILT_Y - 0.13, qz1 + 0.03), P.runner, "matte");
  for (const sd of [-1, 1]) {
    B.add(T(rbox(0.025, 0.032, qd + 0.05, 0.008), rx + sd * 0.12, QUILT_Y + 0.008, (qz0 + qz1) / 2), P.runnerDk, "matte");
    B.add(T(rbox(0.025, 0.27, 0.034, 0.008), rx + sd * 0.12, QUILT_Y - 0.13, qz1 + 0.032), P.runnerDk, "matte");
  }
  // ---- THE NIGHTSTAND: a walnut cabinet on short feet, a top slab, a drawer line + a FLAT round brass knob ----
  const nx = NIGHTSTAND_C[0], nz = NIGHTSTAND_C[2], nw = NIGHTSTAND_W, nd = 0.44, nt = NIGHTSTAND_TOP;
  B.add(T(rbox(nw - 0.02, nt - 0.12, nd - 0.02, 0.03), nx, 0.08 + (nt - 0.12) / 2, nz), P.walnut, "paint");
  B.add(T(rbox(nw + 0.03, 0.045, nd + 0.03, 0.015), nx, nt - 0.0225, nz), P.walnutDk, "paint");
  B.add(T(rbox(nw - 0.08, 0.014, 0.012, 0.005), nx, nt - 0.17, nz + nd / 2 - 0.004), P.walnutDk, "paint");
  B.add(cylZ(0.03, 0.014, nx, nt - 0.1, nz + nd / 2 + 0.002, 20), P.lampBrass, "brass");
  for (const x of [nx - nw / 2 + 0.05, nx + nw / 2 - 0.05]) for (const z of [nz - nd / 2 + 0.05, nz + nd / 2 - 0.05]) B.add(cylY(0.025, 0.08, x, 0.04, z, 12, 0.02), P.walnutDk, "paint");
  // THE BEDSIDE LAMP: a round brass base, a short straight stem, a cream drum shade (lit low: self-glow)
  const lx = LAMP_C[0], ly = LAMP_C[1], lz = LAMP_C[2];
  B.add(T(lathe([[0, 0], [0.085, 0], [0.08, 0.025], [0.04, 0.06], [0.02, 0.07], [0, 0.07]], 28), lx, ly, lz), P.lampBrass, "brass");
  B.add(cylY(0.014, LAMP_H * 0.5, lx, ly + 0.07 + LAMP_H * 0.25, lz, 12), P.lampBrass, "brass");
  const shade = mk(new THREE.CylinderGeometry(0.1, 0.13, 0.17, 32, 1, true), colMat(P.lampShade, { side: THREE.DoubleSide }, 0.55));
  shade.position.set(lx, ly + LAMP_H * 0.78, lz); r.add(shade);
  // a water bottle (NO label) + a glass (no straw), on the nightstand's back right
  r.add(glassMesh(T(lathe([[0, 0], [0.032, 0], [0.034, 0.02], [0.034, 0.13], [0.016, 0.17], [0.014, 0.19], [0, 0.19]], 20), nx + 0.17, nt, nz - 0.13), "#bfe4f4", 0.45));
  B.add(cylY(0.016, 0.025, nx + 0.17, nt + 0.2, nz - 0.13, 14), "#3a8ac8", "gloss");
  r.add(glassMesh(T(lathe([[0, 0], [0.028, 0], [0.034, 0.09], [0.0, 0.09]], 20), nx + 0.08, nt, nz - 0.16), "#d8f0fa", 0.38));
  // ---- the LUGGAGE RACK + a closed SUITCASE (screen-right, in front of the door's lower half) ----
  const sx = 1.72, sz = -0.62;
  B.add(T(rbox(0.66, 0.05, 0.42, 0.015), sx, 0.42, sz), P.walnut, "paint");
  for (const ex of [-0.28, 0.28]) B.add(T(rbox(0.05, 0.4, 0.4, 0.015), sx + ex, 0.2, sz), P.walnutDk, "paint");
  for (const ez of [-0.12, 0, 0.12]) B.add(T(rbox(0.68, 0.012, 0.05, 0.004), sx, 0.45, sz + ez), "#2a3466", "matte");
  B.add(T(rbox(0.6, 0.36, 0.34, 0.06, 4), sx, 0.45 + 0.19, sz), "#e0703a", "paint");
  for (const ex of [-0.16, 0.16]) B.add(T(rbox(0.05, 0.37, 0.35, 0.01), sx + ex, 0.45 + 0.19, sz), "#8a3a1e", "paint");
  B.add(T(rbox(0.2, 0.035, 0.07, 0.016), sx, 0.45 + 0.39, sz), "#5a2a14", "paint");
  // ---- a pair of fluffy white hotel slippers by the bed ----
  for (const [x, a] of [[-0.42, 0.12], [-0.22, -0.1]] as [number, number][]) {
    B.add(T(sph(0.07, 0, 0, 0, 0.75, 0.3, 1.6, 18), x, 0.03, 0.12, 0, a, 0), "#fbf6f0", "matte");
    B.add(T(sph(0.07, 0, 0, 0, 0.8, 0.42, 0.7, 16), x - Math.sin(a) * 0.04, 0.05, 0.08, 0, a, 0), "#e8e0ea", "matte");
  }
  B.build(r);
};

/** THE BRAIN HOUSE furniture */
const brain = (b: THREE.Group) => {
  const B = new Batch(0.24), fy = BH_FLOOR_Y;
  // ---- THE DESK: a chunky wooden office desk, a closed front panel (the "WAKE UP" plate is body's), a top lip, a dark plinth ----
  const dx = DESK_C[0], dz = DESK_C[2];
  B.add(T(rbox(DESK_W, DESK_H - 0.08, DESK_D, 0.04), dx, fy + 0.03 + (DESK_H - 0.08) / 2, dz), P.desk, "paint");
  B.add(T(rbox(DESK_W + 0.1, 0.07, DESK_D + 0.1, 0.025), dx, DESK_TOP - 0.035, dz), P.deskDk, "paint");
  B.add(T(rbox(DESK_W - 0.06, 0.05, DESK_D - 0.06, 0.015), dx, fy + 0.025, dz), P.deskDk, "paint");
  for (const sd of [-1, 1]) B.add(T(rbox(0.05, DESK_H - 0.16, 0.02, 0.01), dx + sd * (DESK_W / 2 - 0.06), fy + 0.04 + (DESK_H - 0.1) / 2, dz + DESK_D / 2 + 0.005), P.deskDk, "paint");
  // ---- LEFTY's round-backed office CHAIR (mostly hidden behind him) ----
  const cx = CHAIR_C[0], cz = CHAIR_C[2];
  B.add(cylY(0.27, 0.09, cx, fy + 0.34, cz, 28), "#3a4a8a", "matte");
  B.add(cylY(0.06, 0.26, cx, fy + 0.17, cz, 14), "#2a2a3a", "paint");
  B.add(cylY(0.2, 0.04, cx, fy + 0.02, cz, 24), "#2a2a3a", "paint");
  B.add(T(rbox(0.62, 0.56, 0.09, 0.08, 4), cx, fy + 0.82, cz - 0.24), "#3a4a8a", "matte");
  B.add(T(rbox(0.66, 0.06, 0.1, 0.03), cx, fy + 1.1, cz - 0.24), "#2a3466", "matte");
  // ---- LEFTY's own little EMPTY cot (neatly made, blue blanket folded at the foot, a pillow) ----
  const lx = LBED_C[0], lz = LBED_C[2], ll = 0.56, lw = 0.42;
  B.add(T(rbox(ll, 0.12, lw, 0.03), lx, fy + 0.1, lz), P.bhWood, "paint");
  for (const x of [lx - ll / 2 + 0.04, lx + ll / 2 - 0.04]) for (const z of [lz - lw / 2 + 0.04, lz + lw / 2 - 0.04]) B.add(cylY(0.022, 0.05, x, fy + 0.025, z, 10), P.bhWoodDk, "paint");
  B.add(T(rbox(ll - 0.02, 0.06, lw - 0.02, 0.025), lx, fy + 0.19, lz), "#f8f4fa", "matte");
  B.add(T(rbox(ll * 0.5, 0.08, lw + 0.01, 0.03), lx - ll * 0.2, fy + 0.235, lz), P.bedBlue, "matte");
  B.add(T(rbox(ll * 0.5, 0.012, lw + 0.02, 0.005), lx - ll * 0.2, fy + 0.27, lz), "#6a90d0", "matte");
  B.add(T(rbox(0.16, 0.07, 0.3, 0.03, 4), lx + ll / 2 - 0.11, fy + 0.25, lz), "#ffffff", "matte");
  B.add(T(rbox(0.06, 0.34, lw + 0.04, 0.02), lx + ll / 2 + 0.01, fy + 0.17, lz), P.bhWoodDk, "paint");
  // ---- RIGHTY's BED: a wooden frame on short legs, the mattress, a ROUND headboard (+x end), a low footboard, the pink quilt's FAR part ----
  const rx = RBED_C[0], rz = RBED_C[2], rmy = RMATTRESS_Y;
  B.add(T(rbox(RBED_W, rmy - fy - 0.14, RBED_D, 0.03), rx, fy + 0.04 + (rmy - fy - 0.14) / 2, rz), P.bhWood, "paint");
  for (const x of [rx - RBED_W / 2 + 0.05, rx + RBED_W / 2 - 0.05]) for (const z of [rz - RBED_D / 2 + 0.05, rz + RBED_D / 2 - 0.05]) B.add(cylY(0.03, 0.05, x, fy + 0.025, z, 12), P.bhWoodDk, "paint");
  B.add(T(rbox(RBED_W - 0.03, 0.1, RBED_D - 0.03, 0.035), rx, rmy - 0.05, rz), "#fbf8f2", "matte");
  b.add(mk(T(roundBoard(RBED_D + 0.08, 0.92, 0.07), rx + RBED_W / 2 + 0.03, fy, rz), colMat(P.bhWood, {}, 0.16)));
  b.add(mk(T(roundBoard(RBED_D + 0.06, 0.5, 0.06), rx - RBED_W / 2 - 0.03, fy, rz), colMat(P.bhWood, {}, 0.16)));
  const pq = texMat(tiled(pinkQuiltTex(), 1.6, 1), 0.26), qx0 = rx - RBED_W / 2 + 0.02, qx1 = rx + RBED_W / 2 - 0.3;
  b.add(mk(T(rbox(qx1 - qx0, 0.08, RBED_D + 0.04, 0.035, 3), (qx0 + qx1) / 2, rmy + 0.02, rz), pq));
  b.add(mk(T(rbox(qx1 - qx0, 0.2, 0.04, 0.018, 3), (qx0 + qx1) / 2, rmy - 0.07, rz + RBED_D / 2 + 0.03), pq));
  // RIGHTY's bedside table + its LAMP (OFF all shot: a dim dusty-lilac shade)
  const tx = RLAMP_C[0], tz = Math.min(RLAMP_C[2], rz - RBED_D / 2 - 0.16);
  B.add(cylY(0.15, 0.04, tx, fy + 0.4, tz, 24), P.bhWood, "paint");
  B.add(cylY(0.11, 0.38, tx, fy + 0.19, tz, 20, 0.12), P.bhWoodDk, "paint");
  B.add(T(lathe([[0, 0], [0.06, 0], [0.05, 0.03], [0.015, 0.05], [0, 0.05]], 20), tx, fy + 0.42, tz), P.lampBrass, "brass");
  B.add(cylY(0.012, 0.16, tx, fy + 0.5, tz, 10), P.lampBrass, "brass");
  b.add(mk(T(new THREE.CylinderGeometry(0.08, 0.11, 0.14, 28, 1, true), tx, fy + 0.62, tz), colMat("#6a6488", { side: THREE.DoubleSide }, 0.05)));
  // the tiny NIGHT-LIGHT: a little round plug-in light on the back wall (its glow is a's)
  const nz = Math.max(RNIGHT_C[2], BH_BACK_Z + 0.03);
  B.add(T(rbox(0.1, 0.12, 0.03, 0.02), RNIGHT_C[0], RNIGHT_C[1], nz + 0.015), "#fff4e0", "paint");
  b.add(mk(T(new THREE.SphereGeometry(0.04, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), RNIGHT_C[0], RNIGHT_C[1], nz + 0.03, Math.PI / 2), hotMat("#ffd890", 0.85), false));
  B.build(b);
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { room: new THREE.Group(), brain: new THREE.Group() };
  constructor() {
    const r = this.groups.room, b = this.groups.brain;
    this.root.add(r, b); r.position.set(...ROOM); b.position.set(...BRAIN);
    room(r); brain(b);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}

