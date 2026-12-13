// OWNER: agent b (interior / props). The DRESSING of "Earworm"'s three places (props.ts holds the Props class). Local to each place's group.
// All still (loop-safe), generic, no words / logos, nothing long + rounded near anyone's hips, nothing in the watermark corner.
//   kitchenDress  a cream retro RADIO on the counter (round grille, a dial with ticks, two knobs, a carry handle: the "music source" nod), a
//                 chrome TOASTER with two golden slices peeking out, a round teal TEAPOT, a round braided RUG under BEAN's feet
//   headDress     a wooden CRATE of record sleeves (colour squares, no text) + a fallen sleeve and a spare record, THE WORKER's red LUNCHBOX
//   stageDress    a blue PROP TRUNK (brass corners, a domed lid) + two lumpy SANDBAGS tied with rope (both ride the stage bounce)
import * as THREE from "three";
import { EW_PAL, COUNTER_H, ROOM_BACK_Z, COUNTER_D } from "./story";
import { Batch, cylY, sph, torusZ, rod3 } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { mk, texMat } from "./body_ewkit";
import { radioTex, rugTex } from "./body_ewart";

const CZ = ROOM_BACK_Z + COUNTER_D * 0.42;   // the counter's middle depth (items stand on the worktop)
export const RADIO_C: [number, number, number] = [-0.86, COUNTER_H, CZ], TOASTER_C: [number, number, number] = [-1.45, COUNTER_H, CZ + 0.02], TEAPOT_C: [number, number, number] = [-1.95, COUNTER_H, CZ];
export const RUG_C: [number, number, number] = [-0.05, 0.004, 0.18], RUG_R = 0.5;

export const kitchenDress = () => {
  const g = new THREE.Group(), B = new Batch(0.18);
  // the radio
  const radio = new THREE.Group(); radio.position.set(...RADIO_C); radio.rotation.y = 0.28; g.add(radio);
  const Br = new Batch(0.2);
  Br.add(place(rbox(0.32, 0.19, 0.13, 0.04), 0, 0.095, 0), "#f0dcb0", "gloss");
  Br.add(place(rbox(0.33, 0.02, 0.135, 0.008), 0, 0.012, 0), "#c86a4a", "paint");
  Br.add(torusZ(0.09, 0.012, 0, 0.19, 0, 24, 8), "#c86a4a", "gloss");   // the carry handle (an arch)
  for (const sx of [-0.12, 0.12]) Br.add(cylY(0.015, 0.015, sx, 0.008, 0.04, 10), "#3a2a3e", "rubber");
  Br.build(radio);
  const face = mk(new THREE.PlaneGeometry(0.29, 0.163), texMat(radioTex(), 0.22), false); face.position.set(0, 0.098, 0.0655); radio.add(face);
  // the toaster + two golden slices
  const [tx, ty, tz] = TOASTER_C;
  B.add(place(rbox(0.27, 0.17, 0.16, 0.05), tx, ty + 0.085, tz), EW_PAL.chrome, "chrome");
  for (const dz of [-0.035, 0.035]) { B.add(place(rbox(0.19, 0.012, 0.035, 0.006), tx, ty + 0.172, tz + dz), "#2a2030", "matte"); B.add(place(rbox(0.13, 0.08, 0.022, 0.018), tx, ty + 0.19, tz + dz), "#e0a050", "paint"); }
  B.add(place(rbox(0.03, 0.02, 0.04, 0.008), tx + 0.15, ty + 0.12, tz), "#3a2a3e", "gloss");
  for (const sx of [-0.1, 0.1]) B.add(place(rbox(0.04, 0.012, 0.03, 0.005), tx + sx, ty + 0.006, tz), "#3a2a3e", "rubber");
  // the teapot (round body, a short stubby spout, a loop handle)
  const [px, py, pz] = TEAPOT_C;
  B.add(sph(0.095, px, py + 0.08, pz, 1, 0.82, 1, 22), "#3ac0b0", "gloss");
  B.add(cylY(0.05, 0.025, px, py + 0.158, pz, 18), "#3ac0b0", "gloss"); B.add(sph(0.02, px, py + 0.18, pz, 1, 1, 1, 10), "#ffd23a", "paint");
  B.add(rod3([px + 0.075, py + 0.07, pz], [px + 0.15, py + 0.125, pz], 0.022, 12, 0.013), "#3ac0b0", "gloss");
  B.add(torusZ(0.045, 0.012, px - 0.1, py + 0.09, pz, 20, 8), "#3ac0b0", "gloss");
  B.build(g);
  // the round braided rug under BEAN's feet
  const rug = mk(new THREE.CircleGeometry(RUG_R, 64).rotateX(-Math.PI / 2), texMat(rugTex(), 0.1), false); rug.receiveShadow = true; rug.position.set(...RUG_C); g.add(rug);
  return g;
};

export const headDress = () => {
  const g = new THREE.Group(), B = new Batch(0.18);
  // the record crate (open top, sleeves standing in it)
  const cx = -0.98, cz = -0.98, cw = 0.46, cd = 0.36, ch = 0.3;
  B.add(place(rbox(cw, 0.03, cd, 0.008), cx, 0.015, cz), EW_PAL.plankDk, "paint");
  for (const sx of [-1, 1]) B.add(place(rbox(0.03, ch, cd, 0.008), cx + sx * (cw / 2 - 0.015), ch / 2, cz), EW_PAL.plank, "paint");
  for (const sz of [-1, 1]) B.add(place(rbox(cw, ch * 0.8, 0.03, 0.008), cx, ch * 0.4, cz + sz * (cd / 2 - 0.015)), EW_PAL.plank, "paint");
  const cols = ["#ff8a3a", "#3a6ad8", "#8ae03a", "#ff4aa0", "#ffd23a", "#2ad0ff"];
  cols.forEach((c, i) => B.add(place(rbox(0.3, 0.3, 0.012, 0.01), cx + 0.01 * (i - 2.5), 0.17 + 0.006 * (i % 2), cz - cd / 2 + 0.06 + i * 0.045, -0.12 + 0.05 * i, 0, 0.03 * (i - 2.5)), c, "paint"));
  B.add(place(rbox(0.3, 0.012, 0.3, 0.01), cx + 0.36, 0.006, cz + 0.22, 0, 0.5, 0), "#ff4aa0", "paint");                       // a fallen sleeve
  B.add(cylY(0.13, 0.008, cx + 0.38, 0.016, cz + 0.24, 32), "#1a1620", "gloss"); B.add(cylY(0.04, 0.01, cx + 0.38, 0.018, cz + 0.24, 16), EW_PAL.label, "paint");
  // THE WORKER's lunchbox
  const lx = -0.84, lz = -0.42;
  B.add(place(rbox(0.24, 0.15, 0.13, 0.025), lx, 0.075, lz, 0, 0.35, 0), "#e0303a", "gloss");
  B.add(torusZ(0.05, 0.01, 0, 0, 0, 20, 8).translate(0, 0, 0).rotateY(0.35).translate(lx, 0.16, lz), "#3a2a3e", "gloss");
  B.add(place(rbox(0.03, 0.03, 0.01, 0.005), lx + 0.045, 0.1, lz + 0.065, 0, 0.35, 0), EW_PAL.chrome, "chrome");
  B.build(g);
  return g;
};

export const stageDress = () => {
  const g = new THREE.Group(), B = new Batch(0.18);
  // the prop trunk (screen-left, back)
  const tx = -1.0, tz = -1.18;
  B.add(place(rbox(0.62, 0.34, 0.36, 0.03), tx, 0.17, tz), "#3a6ad8", "paint");
  B.add(cylY(0.18, 0.62, 0, 0, 0, 24).rotateZ(Math.PI / 2).scale(1, 0.45, 1).translate(tx, 0.34, tz), "#2e58b8", "paint");
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(sph(0.03, tx + sx * 0.3, 0.33, tz + sz * 0.17, 1, 1, 1, 10), EW_PAL.brass, "brass");
  B.add(place(rbox(0.07, 0.07, 0.02, 0.01), tx, 0.3, tz + 0.185), EW_PAL.brass, "brass");
  // the sandbags (screen-right, behind the curtain: revealed when it whips open)
  for (const [x, z, s] of [[1.32, -1.05, 1], [1.5, -0.9, 0.85]] as [number, number, number][]) {
    B.add(sph(0.16 * s, x, 0.12 * s, z, 1.15, 0.75, 1, 18), "#d8c08a", "matte");
    B.add(sph(0.06 * s, x, 0.25 * s, z, 1, 1.1, 1, 12), "#d8c08a", "matte");
    B.add(torusZ(0.045 * s, 0.01, 0, 0, 0, 16, 6).rotateX(Math.PI / 2).translate(x, 0.215 * s, z), "#8a5a32", "matte");
  }
  B.build(g);
  return g;
};
