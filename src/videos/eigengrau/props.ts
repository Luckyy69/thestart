// OWNER: agent b (interior / props). The PROPS of "Own Grey" (pure functions of (id, t); world coordinates; frustumCulled = false).
// Meshes + canvases: props_eg.ts. Technique: swallow's props (crisp painted canvases), body_mat Batch (merged vertex-coloured parts).
//   THE BEDROOM (1, 3, 5-8):
//     THE PAINT-CHIP STAND (standAt): a generic wooden display stand screen-right of BEAN at STAND_L (a base, a post, a pegboard head, a
//       header with a fan of colour chips: no words), holding paint-chip CARDS (cream, ink, a push-pin each): the BLACK chip
//       (CHIP_BLACK_L, CHIP_W square, PURE BLACK, its label band "BLACK" ABOVE the swatch) in EVERY bedroom shot; the GREY swatch
//       (CHIP_GREY_L, the fuzzy eigengrau grey, its label "GREY" BELOW it: the two labels never touch) SLAMS down from above out of the
//       frame top (201-205, ease-in, a squash on impact 205 + a little rebound; the dust puff = fx) and stays in 3 (from 205), 5, 6, 7; NOT
//       in 1 + 8 (THE LOOP). THE "TOTAL DARKNESS" TAG (turnAt.darkTag 932-938) swings in on a string under the GREY card (never over the
//       swatch). A chrome J-hook under the board (STAND_HOOK_L) holds THE BLACK TEE in 1, 3, 5 (until 862) + 8.
//     THE BLACK TEE (shirtAt): a plain BLACK tee (no print) on a wooden hanger: lifted off the hook (862-872: BEAN's RIGHT hand ON
//       shirtAt().grip = the hanger hook's top), swung LOW across in front of his belly (never past his face), and up IN THE BEAM at
//       SHIRT_UP_L (872-884, overshoot 880), held to 983. It swings like a pendulum after each move (a deterministic damped sim). TRUE
//       BLACK (a near-zero albedo, no shade lift, no fog, a tight warm sheen; charcoal seams so the shape reads). THE "SHIRT IN SUN" TAG
//       (turnAt.sunTag 902-908) hangs from a clothes-peg on the tee's hem (screen-right corner, toward BEAN), never over the chest.
//   THE EYELID VIEW (2):
//     THE LIDS CHIP (lidsChipAt): the BLACK chip card ("BLACK" under it) on a thin wooden stick, sliding in from screen-right (lidsAt.chip
//       50-62, overshoot 58; a little tilt that settles) to CHIP_PARK_L. The hand on the stick is CAST's, ON lidsChipAt().grip.
//   OVERLAYS (screen space, Eigengrau.tsx composes them): ov_prompt.tsx (THE PROMPT "CLOSE + / COVER": story PROMPT / popAt).
import * as THREE from "three";
import {
  SHOTS, HOME, LIDS, V3, Place, FPS, STAND_L, CHIP_BLACK_L, CHIP_GREY_L, CHIP_W, STAND_HOOK_L, SHIRT_UP_L, CHIP_IN_L, CHIP_PARK_L, hookAt,
  turnAt, lidsAt, inRoom, clamp01, smooth,
} from "./story";
import { spr, wig } from "./body_kit";
import { Batch } from "./body_mat";
import { stand, BOARD, chipCardTex, cardMesh, CARD, CARD_SWY, pin, teeGroup, TEE, hangTag, tagTex, lidsChip } from "./props_eg";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const bez = (a: V3, b: V3, c: V3, u: number): V3 => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * c[0], v * v * a[1] + 2 * v * u * b[1] + u * u * c[1], v * v * a[2] + 2 * v * u * b[2] + u * u * c[2]]; };
// ---------------- CONTRACTS (world metres) ----------------
/** THE PAINT-CHIP STAND (bedroom): base, black (the BLACK chip's centre), grey (the GREY swatch's centre, where it rests), greyOn (0..1 the
 *  stamp: 0 = not there, 1 = stuck on), hit (the stamp envelope), darkTag (0..1 the "TOTAL DARKNESS" tag), hook (the tee's hook), on */
export const standAt = (id: number, t: number): { base: V3; black: V3; grey: V3; greyOn: number; hit: number; darkTag: number; hook: V3; on: boolean } => {
  const H = hookAt(id, t), Tn = turnAt(id, t);
  const greyOn = id === 3 ? H.stamp : id === 5 || id === 6 || id === 7 ? 1 : 0;
  return { base: at(HOME, ...STAND_L), black: at(HOME, ...CHIP_BLACK_L), grey: at(HOME, ...CHIP_GREY_L), greyOn, hit: id === 3 ? H.stampHit : 0, darkTag: Tn.darkTag, hook: at(HOME, ...STAND_HOOK_L), on: inRoom(id) };
};
/** the chip / swatch size (m, square) */
export const CHIP = CHIP_W;
/** the tee's hanger-hook top while carried (world), 862-884: off the hook, LOW across in front of BEAN's belly, up into the beam */
const shirtPath = (f: number): V3 => {
  const hook = at(HOME, ...STAND_HOOK_L), up = at(HOME, ...SHIRT_UP_L), mid = at(HOME, 0.16, 0.96, 0.34);
  const a = smooth((f - 862) / 10);
  let b = 0;
  if (f >= 884) b = 1; else if (f > 872) { const i = f < 880 ? 0 : 1, K = [[872, 0], [880, 1.06], [884, 1]], A = K[i], B = K[i + 1]; b = A[1] + (B[1] - A[1]) * smooth((f - A[0]) / (B[0] - A[0])); }
  if (f < 872) return bez(hook, at(HOME, STAND_HOOK_L[0] + 0.02, STAND_HOOK_L[1] + 0.14, 0.06), mid, a);
  return bez(mid, at(HOME, -0.66, 0.9, 0.3), up, b);
};
/** THE BLACK TEE (bedroom): P (the hanger hook's top, world), grip (BEAN's right hand ON it while held), held (0..1: 0 on the stand hook,
 *  1 up in the beam), sunTag (0..1 the "SHIRT IN SUN" tag), on */
export const shirtAt = (id: number, t: number): { P: V3; grip: V3; held: number; sunTag: number; on: boolean } => {
  const Tn = turnAt(id, t), hook = at(HOME, ...STAND_HOOK_L), f = t * FPS;
  if (!inRoom(id) || id === 7) return { P: hook, grip: hook, held: 0, sunTag: 0, on: inRoom(id) && id !== 7 };
  const moving = (id === 5 || id === 6) && f >= 862;
  const P = moving ? shirtPath(f) : hook;
  return { P, grip: at(P, 0, 0.02, 0.01), held: id === 5 || id === 6 ? Tn.shirt : 0, sunTag: Tn.sunTag, on: true };
};
/** (QA-B 2) the tee's draw scale: 0.92 on the stand hook, 1.02 once lifted (862-872: held up IN the beam, it reads bigger) */
export const teeScale = (id: number, f: number) => (id === 5 || id === 6 ? 0.92 + 0.1 * smooth((f - 862) / 10) : 0.92);
/** the tee's pendulum swing (rad about z, rad about x) at frame f: a damped pendulum driven by the hook's acceleration (deterministic) */
const swingAt = (f: number): [number, number] => {
  if (f < 862) return [0, 0];
  const L = 0.3, g = 9.8, dt = 1 / FPS, c = 4.2;
  let az = 0, vz = 0, ax = 0, vx = 0;
  const n = Math.min(Math.floor(f), 990);
  for (let k = 862; k <= n; k++) {
    const A = shirtPath(k - 1), B = shirtPath(k), Cc = shirtPath(k + 1);
    const accX = (Cc[0] - 2 * B[0] + A[0]) / (dt * dt), accZ = (Cc[2] - 2 * B[2] + A[2]) / (dt * dt);
    vz += (-(g / L) * Math.sin(az) + (accX / L) * Math.cos(az) - c * vz) * dt; az += vz * dt;
    vx += (-(g / L) * Math.sin(ax) - (accZ / L) * Math.cos(ax) - c * vx) * dt; ax += vx * dt;
  }
  const cl = (v: number) => Math.max(-0.3, Math.min(0.3, v)); // (QA-B 2) a smaller swing: the held-up tee stays inside the frame
  return [cl(az), cl(ax)];
};
/** THE LIDS CHIP (eyelid view): P (the chip's centre, world), grip (the hand on the stick end), on */
export const lidsChipAt = (id: number, t: number): { P: V3; grip: V3; on: boolean } => {
  const L = lidsAt(id, t), P = lerp3(at(LIDS, ...CHIP_IN_L), at(LIDS, ...CHIP_PARK_L), L.chip);
  return { P, grip: at(P, 0.06, -0.42, 0.02), on: id === 2 && L.chip > 0.001 };
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), lids: new THREE.Group(), eye: new THREE.Group() };
  private grey = new THREE.Group(); private darkTag: THREE.Group; private tee: THREE.Group; private teeBody: THREE.Group; private teeRim!: THREE.Mesh; private teeSheen!: THREE.Mesh; private sunTag: THREE.Group;
  private chip: THREE.Group; private cardZ: number; private blackChip!: THREE.Group;
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    const S = at(HOME, ...STAND_L);
    // THE STAND (local to STAND_L); the cards sit 1.75 cm in front of the board face
    const st = stand([STAND_HOOK_L[0] - STAND_L[0], STAND_HOOK_L[1], STAND_HOOK_L[2] - STAND_L[2]]); st.position.set(...S); G.home.add(st);
    const cardZ = (this.cardZ = S[2] + BOARD.z + 0.008 + 0.0175);
    // (QA-B 13) the BLACK chip lives in its own group: off the stand in the sun (5-7), so the only true black there is THE TEE
    const bk = (this.blackChip = new THREE.Group()); G.home.add(bk);
    const black = cardMesh(CARD.w, CARD.h, chipCardTex("black", true), 0.2, 0.004); black.position.set(CHIP_BLACK_L[0], CHIP_BLACK_L[1] + CARD_SWY, cardZ); bk.add(black);
    const pins = new Batch(0.3); for (const s of [-1, 1]) pin(pins, CHIP_BLACK_L[0] + s * (CARD.w / 2 - 0.0175), CHIP_BLACK_L[1], cardZ + 0.003); pins.build(bk, true);
    // THE GREY swatch card (its own group: the stamp animates it; local origin = the swatch centre at rest)
    // (QA B5) a brighter self-glow: the GREY reads as grey at dusk (and stays far lighter than the tee in the sun)
    const gc = cardMesh(CARD.w, CARD.h, chipCardTex("grey", false), 0.42, 0.004); gc.position.set(0, -CARD_SWY, 0); this.grey.add(gc);
    const gp = new Batch(0.3); for (const s of [-1, 1]) pin(gp, s * (CARD.w / 2 - 0.0175), 0, 0.003, "#3a8ae8"); gp.build(this.grey, true);
    this.grey.position.set(CHIP_GREY_L[0], CHIP_GREY_L[1], cardZ + 0.002); G.home.add(this.grey);
    // THE "TOTAL DARKNESS" tag: hangs from the GREY card's bottom edge (string 2.5 cm), clear of the hook below
    /* (QA-B 14) 1.6x: reads at phone size */ const dt = hangTag(tagTex("dark", "TOTAL", "DARKNESS"), 0.48, 0.075); this.darkTag = dt.grp;
    this.darkTag.position.set(CHIP_GREY_L[0], CHIP_GREY_L[1] - CARD_SWY - CARD.h / 2 + 0.012, cardZ + 0.07); G.home.add(this.darkTag);
    // THE BLACK TEE (+ the "SHIRT IN SUN" tag on a clothes-peg at its hem)
    const T = teeGroup(); T.grp.traverse((o) => { o.receiveShadow = false; }); this.tee = T.grp; this.teeBody = T.body; this.teeRim = T.rim; this.teeSheen = T.sheen; G.home.add(this.tee);
    /* (QA-B 14) 1.5x */ const sg = hangTag(tagTex("sun", "SHIRT", "IN SUN"), 0.46, 0.02); this.sunTag = sg.grp;
    const peg = new Batch(0.3); peg.add(new THREE.BoxGeometry(0.018, 0.05, 0.016).translate(0, 0.012, 0.0), "#e8c890", "paint"); peg.add(new THREE.BoxGeometry(0.02, 0.008, 0.02), "#c0c0cc", "chrome"); peg.build(this.sunTag, true);
    this.sunTag.position.set(0.0, -TEE.top - 0.53, 0.06); this.teeBody.add(this.sunTag);
    // THE LIDS CHIP
    this.chip = lidsChip(chipCardTex("black", false), [0.06, -0.42, 0.02]); G.lids.add(this.chip);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "home") {
      const St = standAt(id, t);
      this.blackChip.visible = !(id === 5 || id === 6 || id === 7);
      // THE STAMP: an ease-in slam from above the frame top (201-205), squash 205, a small rebound
      const u = id === 3 ? clamp01((f - 201) / 4) : St.greyOn;
      this.grey.visible = id === 3 ? f >= 201 : St.greyOn > 0.5;
      const reb = id === 3 && f >= 205 ? 0.012 * Math.max(0, wig((f - 205) / FPS, 22, 0.12)) : 0;
      // (QA C17) it slams in from screen-RIGHT + a little above (never across the BLACK chip or the fan sign)
      this.grey.position.x = St.grey[0] + 0.85 * (1 - u * u);
      this.grey.position.y = St.grey[1] + 0.12 * (1 - u * u) + reb;
      this.grey.position.z = this.cardZ + 0.002 + 0.05 * (1 - u);
      this.grey.scale.set(1 + 0.1 * St.hit, 1 - 0.16 * St.hit, 1);
      // THE "TOTAL DARKNESS" tag: a spring pop about its string top + a swing that settles
      const tau = (f - 932) / FPS, dkS = id === 7 ? 0 : id === 6 && f >= 932 ? Math.min(1.08, spr(tau, 6, 18)) : 0;
      this.darkTag.visible = dkS > 0.01; this.darkTag.scale.setScalar(Math.max(0.01, dkS)); this.darkTag.rotation.z = id === 6 ? 0.22 * wig(tau, 9, 0.5) : 0;
      // THE TEE
      const Sh = shirtAt(id, t); this.tee.visible = Sh.on; this.tee.position.set(...Sh.P); this.tee.scale.setScalar(teeScale(id, f));
      // (QA-B 2) the sunlit rim while the tee is up in the beam (shot 6 + the lift at the end of 5)
      const rk = (id === 5 || id === 6) ? Math.max(0, Math.min(1, Sh.held)) * smooth((f - 870) / 8) : 0;
      this.teeRim.visible = rk > 0.01; (this.teeRim.material as THREE.MeshBasicMaterial).opacity = 0.95 * rk;
      this.teeSheen.visible = rk > 0.01; (this.teeSheen.material as THREE.MeshBasicMaterial).opacity = rk;
      const [sz, sx] = id === 5 || id === 6 ? swingAt(f) : [0, 0];
      this.teeBody.rotation.set(sx, 0, sz);
      const sT = id === 6 && f >= 902 ? Math.min(1.08, spr((f - 902) / FPS, 6, 18)) : 0;
      this.sunTag.visible = sT > 0.01; this.sunTag.scale.setScalar(Math.max(0.01, sT)); this.sunTag.rotation.z = id === 6 ? 0.2 * wig((f - 902) / FPS, 9, 0.5) - sz * 0.5 : 0;
    }
    if (place === "lids") {
      const C = lidsChipAt(id, t), L = lidsAt(id, t); this.chip.visible = C.on; this.chip.position.set(...C.P);
      this.chip.rotation.z = -0.22 * (1 - Math.min(1, L.chip)) + 0.05 * wig((f - 58) / FPS, 14, 0.25);
    }
  }
}
