// OWNER: agent b (interior / props). The GAG MACHINES of "Muscle Rumble", pure functions of (id, t) keyed off story fibreAt / twitchK /
// humAt / canalAt / stageAt. BUILT (agent b): body_mrrope (ropes), body_mrseis (seismograph), body_mrear (thumb + eardrum), body_mrmeter
// (the VU meter head; the amp stack + meter cabinet under it are sets_stage's), body_mrtex (paintings). The spec:
//   THE ROPES (2, THE MUSCLE HALL, local to ARM; story ROPE_* + ropeGrip): ROPE_COLS long fibre-ropes running down the hall (-z) from the
//     tendon wall (z ROPE_Z0) to the far haze (ARM_FAR_Z): thick braided pink-red ropes (MR_PAL.fibre / fibreHi / fibreDk, a glossy sheath
//     stripe), one per column at x = col * ROPE_DX, y ROPE_Y, radius ROPE_R. TAUT the whole shot; from 482 each rope KINKS forward where its
//     team yanks (ropeAt(col, f).yank = twitchK: a sharp 3-frame pull + an ease back, every rope on its OWN offset: OUT OF STEP: the hall
//     must SHIMMER, never march). The near ropes are the hero ropes in C2one (a crisp braid texture, never a flat tube).
//   THE SEISMOGRAPH (3, THE HUM LAB, local to LAB; story DRUM_*, penAt): a brass-and-wood drum recorder on the desk: the paper drum turns
//     (f), the needle arm scribbles a fast jagged line (penAt(f): the ink trail = the PAST pen positions wrapped round the drum, dense, ~20
//     peaks a second at ~ 1.5 drum-widths per second), little brass feet, a tiny lamp. The ink line is the "twenty a second" picture.
//   THE EARDRUM + THE GIANT THUMB (4, THE EAR CANAL, local to EAR; story CANAL_*, EARDRUM_*, canalPt, thumbTip): the eardrum = a taut
//     glossy pink-cream membrane in a ring at the canal's top end (EARDRUM_L, radius EARDRUM_R): it BOOMS on the wave (canalAt.hit 746: a
//     ripple ring outward + a bulge) and wobbles (drum) to the cut. THE THUMB: a giant cartoon thumb (MR_PAL.thumb, a nail, a knuckle
//     crease, a little ink) pushed into the canal mouth like a CORK (canalAt.plug 700-711: overshoot + settle; its tip at thumbTip(plug)),
//     trembling slightly from 726 (the rumble). ONLY the thumb: never other fingers in view.
//   THE VU METER (5, THE STAGE, local to STAGE; story METER_C, METER_W x METER_H): a huge vintage VU meter on an amp stack at stage-right:
//     a cream face, a green -> yellow -> red arc (no numbers, NO words except nothing: tick marks only), a black needle at meterAt().needle,
//     a red PEAK lamp above (stageAt.red 885-932: bright red glow, never a strobe), the amp stack below (a dark box, a grille cloth, knobs:
//     NO brand name). The needle SLAMS into the red on "louder" (888) and falls to zero on "let go" (924-940).
// Rules: nothing pops (scale / ease in); text spelled exactly; nothing in the watermark corner; no fx over faces.
import * as THREE from "three";
import { SHOTS, ARM, LAB, EAR, STAGE, V3, Place, ROPE_DX, ROPE_Y, ROPE_R, ROPE_Z0, ARM_FAR_Z, twitchK, fibreAt, humAt, canalAt, stageAt, memeAt,
  DRUM_L, DRUM_R, DRUM_W, penAt, EARDRUM_L, EARDRUM_R, thumbTip, METER_C, METER_W, METER_H } from "./story";
import { Ropes } from "./body_mrrope";
import { Seismograph } from "./body_mrseis";
import { EarMachines } from "./body_mrear";
import { Meter } from "./body_mrmeter";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** a fibre ROPE (2): its column x (world), y, the near / far z (world; the knotted front end sits 0.34 past ROPE_Z0 and the whole rope
 *  slides +z by 0.06 * yank with its team's hands = ropeGrip), radius, yank (0..1 = twitchK of its team), taut */
export const ropeAt = (id: number, t: number, col: number) => {
  const f = t * 30, yank = twitchK(col, 0, f);
  return { x: ARM[0] + col * ROPE_DX, y: ARM[1] + ROPE_Y, z0: ARM[2] + ROPE_Z0 + 0.06 * yank, z1: ARM[2] + ARM_FAR_Z, r: ROPE_R, yank, taut: fibreAt(id, t).taut };
};
/** THE SEISMOGRAPH (3): C the drum centre, r, w (its length), spin (the clockwork gear, radians), pen (the needle tip, world), on */
export const drumAt = (id: number, t: number) => {
  const f = t * 30, P = penAt(f);
  return { C: at(LAB, ...DRUM_L), r: DRUM_R, w: DRUM_W, spin: f * 0.09, pen: at(LAB, ...P), on: humAt(id, t).scribble };
};
/** THE EARDRUM (4): C its centre, r, hit (envelope), wobble (0..1) */
export const eardrumAt = (id: number, t: number) => { const K = canalAt(id, t); return { C: at(EAR, ...EARDRUM_L), r: EARDRUM_R, hit: K.hit, wobble: K.drum }; };
/** THE GIANT THUMB (4): tip (world), plug (0..1.06) */
export const thumbPlugAt = (id: number, t: number) => { const K = canalAt(id, t); return { tip: at(EAR, ...thumbTip(K.plug)), plug: K.plug }; };
/** THE VU METER (5 + 6): C its face centre, w / h, needle (radians from straight up: -0.9 = zero .. +0.9 = the top of the red), red (the
 *  peak lamp). Shot 5: stageAt.meter + a faint strain buzz while he squeezes (815-921). Shot 6 (THE MEME): pinned in the red, kicking on
 *  every strum, the lamp held on. */
export const meterAt = (id: number, t: number) => {
  const f = t * 30, C = at(STAGE, ...METER_C);
  if (id === 6) { const M = memeAt(id, t); return { C, w: METER_W, h: METER_H, needle: -0.9 + 1.8 * (0.9 + 0.12 * M.strum), red: 1 }; }
  const S = stageAt(id, t), buzz = id === 5 ? S.squeeze * (0.018 * Math.sin(f * 2.9) + 0.011 * Math.sin(f * 4.7 + 1.3)) : 0;
  return { C, w: METER_W, h: METER_H, needle: -0.9 + 1.8 * S.meter + buzz, red: S.red };
};

export class Body {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { arm: new THREE.Group(), lab: new THREE.Group(), ear: new THREE.Group(), stage: new THREE.Group() };
  private ropes = new Ropes(); private seis = new Seismograph(); private ear = new EarMachines(); private meter = new Meter();
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g!);
    this.groups.arm!.add(this.ropes.group); this.groups.lab!.add(this.seis.group); this.groups.ear!.add(this.ear.group); this.groups.stage!.add(this.meter.group);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * 30;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === place;
    if (place === "arm") this.ropes.update(f);
    if (place === "lab") this.seis.update(f, drumAt(id, t).spin);
    if (place === "ear") { const K = canalAt(id, t); this.ear.update(f, K.plug, K); }
    if (place === "stage") { const M = meterAt(id, t); this.meter.update(M.needle, M.red); }
  }
}
